// ettore-mail: every customer email for ETTORE, sent through Resend from "ETTORE <hello@ettorehouse.com>".
//   POST /stripe/webhook   Stripe-signed: checkout.session.completed / async_payment_succeeded -> order confirmation,
//                          checkout.session.expired -> abandoned checkout (consent only), charge.refunded -> refund / cancellation
//   POST /printify/webhook Printify-signed (X-Pfy-Signature): order:sent-to-production, order:shipment:created, order:shipment:delivered
//   cron (every 10 min)    retries unsent mail; sends care guide (+5d), review request (+10d), win-back (+150d) after delivery
//   POST /admin/simulate   (Bearer ADMIN_TOKEN) sends any email type with sample data to an @ettorehouse.com address
//   POST /api/report       error report from the site (CORS, rate-limited per IP and per message) -> "ETTORE site error: ..." email
//   POST /api/alert        (Bearer ALERT_TOKEN) server-side failure from the checkout function -> alert email
// This worker never creates or changes a Printify order. Nothing is sent without RESEND_API_KEY: rows wait as "pending".
import * as T from "./templates.js";
import { orderFromSession, shipmentInfo } from "./order.js";
import { sampleSession } from "./fixture.js";
import { sendAlert, shortLine } from "./alerts.js";

const json = (status, body) => new Response(JSON.stringify(body, null, 2), { status, headers: { "content-type": "application/json" } });
const MARKETING = new Set(["abandoned", "review", "winback", "backinstock"]); // need a consenting, not-unsubscribed List signup
const nowSql = (ms = 0) => new Date(Date.now() + ms).toISOString().replace("T", " ").slice(0, 19);
const isoOf = (sql) => (sql ? String(sql).replace(" ", "T") + (String(sql).endsWith("Z") ? "" : "Z") : new Date().toISOString());
const DAY = 86400000;
const SITE = "https://ettorehouse.com";
const vars = (env) => ({ orgNo: env.ORG_NO || "", vatNo: env.VAT_NO || "" });

// ---------- signatures ----------
async function hmacHex(secret, msg) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg)))].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const safeEqual = (a, b) => { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };
export async function verifyStripe(raw, header, secret, tol = 300, now = Date.now()) {
  if (!header || !secret) return false;
  const t = Number((header.split(",").find((x) => x.trim().startsWith("t=")) || "").trim().slice(2));
  const sigs = header.split(",").filter((x) => x.trim().startsWith("v1=")).map((x) => x.trim().slice(3));
  if (!t || !sigs.length || Math.abs(now / 1000 - t) > tol) return false;
  const exp = await hmacHex(secret, t + "." + raw);
  return sigs.some((s) => safeEqual(s, exp));
}
export async function verifyPrintify(raw, header, secret) {
  if (!header || !secret) return false;
  return safeEqual(header.trim().replace(/^sha256=/i, "").toLowerCase(), await hmacHex(secret, raw));
}

// ---------- render ----------
export function render(ctx, unsub, v) {
  const o = ctx.order;
  switch (ctx.kind) {
    case "confirmation": return T.orderConfirmation(o, v);
    case "production": return T.inProduction(o, v);
    case "shipped": return T.shipped(o, ctx.shipment, v);
    case "delivered": return T.delivered(o, { deliveredAt: ctx.deliveredAt }, v);
    case "refund": return T.refund({ order: o, amount: ctx.amount, cancelled: ctx.cancelled }, v);
    case "abandoned": return T.abandonedCheckout(o, unsub, v);
    case "care": return T.careGuide(o, unsub, v);
    case "review": return T.reviewRequest(o, unsub, v);
    case "winback": return T.winBack(o, unsub, v);
    case "backinstock": return T.backInStock(ctx.back, unsub, v);
    case "withdrawal": return T.withdrawalAck(ctx.withdrawal, v);
    case "withdrawal_copy": return T.withdrawalAck({ ...ctx.withdrawal, copy: true }, v);
    default: throw new Error("unknown_kind " + ctx.kind);
  }
}

// ---------- queue + send ----------
async function enqueue(env, key, ctx, to) {
  const r = await env.DB.prepare("INSERT OR IGNORE INTO mail_log (key, kind, session_id, to_email, status, attempts, ctx, created_at, updated_at) VALUES (?1,?2,?3,?4,'pending',0,?5,?6,?6)")
    .bind(key, ctx.kind, ctx.order?.sessionId || null, String(to).toLowerCase(), JSON.stringify(ctx), nowSql()).run();
  return r.meta.changes === 1;
}
async function setStatus(env, key, status, extra = {}) {
  await env.DB.prepare("UPDATE mail_log SET status=?2, error=?3, resend_id=COALESCE(?4,resend_id), sent_at=?5, updated_at=?6 WHERE key=?1").bind(key, status, extra.error || null, extra.id || null, extra.sent ? nowSql() : null, nowSql()).run();
}
export async function attempt(env, key) {
  const row = await env.DB.prepare("SELECT * FROM mail_log WHERE key=?1").bind(key).first();
  if (!row || !["pending", "failed"].includes(row.status) || row.attempts >= 5) return row ? row.status : "missing";
  if (!env.RESEND_API_KEY) return "pending:no_sender"; // wait until the key exists; the cron picks it up
  const ctx = JSON.parse(row.ctx), v = vars(env);
  let unsub = "mailto:" + T.REPLY_TO + "?subject=Unsubscribe";
  if (!ctx.sim && (MARKETING.has(ctx.kind) || ctx.kind === "care")) {
    const c = await env.DB.prepare("SELECT token, unsubscribed_at FROM list_signups WHERE email=?1").bind(row.to_email).first();
    if (c && c.unsubscribed_at) { await setStatus(env, key, "skipped", { error: "unsubscribed" }); return "skipped"; }
    if (MARKETING.has(ctx.kind) && !c) { await setStatus(env, key, "skipped", { error: "no_consent" }); return "skipped"; }
    if (c) unsub = (env.LIST_BASE || "https://list.ettorehouse.com") + "/unsubscribe?t=" + c.token;
  } else if (ctx.sim) unsub = (env.LIST_BASE || "https://list.ettorehouse.com") + "/unsubscribe?t=preview";
  const claimed = await env.DB.prepare("UPDATE mail_log SET status='sending', attempts=attempts+1, updated_at=?2 WHERE key=?1 AND status IN ('pending','failed')").bind(key, nowSql()).run();
  if (!claimed.meta.changes) return "busy";
  try {
    const m = render(ctx, unsub, v);
    const headers = {};
    if (MARKETING.has(ctx.kind) || ctx.kind === "care") { headers["List-Unsubscribe"] = "<" + unsub + ">"; if (unsub.startsWith("http")) headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click"; }
    const res = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json", "idempotency-key": key.slice(0, 250) },
      body: JSON.stringify({ from: T.FROM, to: [row.to_email], reply_to: T.REPLY_TO, subject: (ctx.sim ? "[Test] " : "") + m.subject, html: m.html, text: m.text, headers }) });
    const body = await res.text();
    if (!res.ok) throw new Error("resend_" + res.status + " " + body.slice(0, 200));
    let id = null; try { id = JSON.parse(body).id; } catch {}
    await setStatus(env, key, "sent", { id, sent: true });
    return "sent";
  } catch (e) {
    await setStatus(env, key, "failed", { error: String(e.message || e).slice(0, 300) });
    if (row.attempts + 1 >= 5 && !MARKETING.has(ctx.kind) && !ctx.sim) {
      await sendAlert(env, "ETTORE ORDER FAILURE: " + ctx.kind + " email could not be sent after 5 tries", { "Mail key": key, Error: String(e.message || e).slice(0, 500), "Order": ctx.order?.sessionId || "" });
    }
    return "failed";
  }
}
const sendAsync = (ctx_, env, key) => ctx_.waitUntil(attempt(env, key).catch((e) => console.error("attempt", key, e.message)));

// ---------- orders ----------
const loadOrder = async (env, sid) => { const r = await env.DB.prepare("SELECT * FROM mail_orders WHERE session_id=?1").bind(sid).first(); return r ? { row: r, order: JSON.parse(r.order_json) } : null; };
async function sessionForPrintify(env, pid, event) {
  const r = await env.DB.prepare("SELECT session_id FROM fulfil_orders WHERE printify_order_id=?1").bind(String(pid)).first().catch(() => null);
  if (r) return { sid: r.session_id };
  if (env.PRINTIFY_API_TOKEN) {
    const res = await fetch("https://api.printify.com/v1/shops/" + (env.PRINTIFY_SHOP_ID || event.resource?.data?.shop_id) + "/orders/" + pid + ".json", { headers: { authorization: "Bearer " + env.PRINTIFY_API_TOKEN, "user-agent": "ETTORE-mail" } });
    if (res.ok) { const o = await res.json(); return { sid: o.external_id, printify: o }; }
  }
  return null;
}

async function handleStripe(env, ctx_, event) {
  const obj = event.data?.object || {};
  if (event.livemode === false || obj.livemode === false) return { ignored: "test_mode" }; // test-mode events never trigger emails or production work
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    if (obj.payment_status !== "paid") return { waiting: obj.payment_status };
    const order = orderFromSession(obj);
    if (!order.email) return { skipped: "no_email" };
    await env.DB.prepare("INSERT OR IGNORE INTO mail_orders (session_id, payment_intent, email, order_json, created_at, updated_at) VALUES (?1,?2,?3,?4,?5,?5)").bind(order.sessionId, order.paymentIntent, order.email.toLowerCase(), JSON.stringify(order), nowSql()).run();
    const key = "confirmation:" + order.sessionId;
    await enqueue(env, key, { kind: "confirmation", order }, order.email);
    sendAsync(ctx_, env, key);
    return { queued: key };
  }
  if (event.type === "checkout.session.expired") {
    // Abandoned-checkout reminder: ONE email per address, ever, and only to a consenting, still-subscribed List signup.
    // Stripe's own promotional-consent checkbox is US-only, so for a Swedish shop the consent is the List sign-up (consent text stored in list_signups).
    // The session is tied to that signup by metadata.lref (opaque ref the site keeps in the visitor's browser), or by a matching email in the payload.
    const lref = String(obj.metadata?.lref || "");
    let sub = /^[a-f0-9]{32}$/.test(lref) ? await env.DB.prepare("SELECT email, unsubscribed_at FROM list_signups WHERE ref=?1").bind(lref).first() : null;
    const typed = String(obj.customer_details?.email || obj.customer_email || "").trim().toLowerCase();
    if (!sub && typed) sub = await env.DB.prepare("SELECT email, unsubscribed_at FROM list_signups WHERE email=?1").bind(typed).first();
    if (!sub) return { skipped: "no_consenting_signup" };
    if (sub.unsubscribed_at) return { skipped: "unsubscribed" };
    const order = orderFromSession(obj);
    if (!order.items.length) return { skipped: "no_items" };
    order.email = sub.email;
    order.resumeUrl = obj.after_expiration?.recovery?.url || SITE + "/collection/";
    const bought = await env.DB.prepare("SELECT 1 AS x FROM mail_orders WHERE email=?1 AND created_at > ?2").bind(sub.email, nowSql(-DAY * 2)).first();
    if (bought) return { skipped: "bought_since" };
    const key = "abandoned-addr:" + sub.email; // one per address: the key is the address, so a second abandoned bag never sends again
    const fresh = await enqueue(env, key, { kind: "abandoned", order }, sub.email);
    if (!fresh) return { skipped: "already_reminded" };
    sendAsync(ctx_, env, key);
    return { queued: "abandoned-addr" };
  }
  if (event.type === "charge.refunded") {
    const f = obj.payment_intent ? await env.DB.prepare("SELECT * FROM mail_orders WHERE payment_intent=?1").bind(typeof obj.payment_intent === "string" ? obj.payment_intent : obj.payment_intent.id).first() : null;
    if (!f) return { skipped: "unknown_payment" };
    const order = JSON.parse(f.order_json);
    const prev = Number(event.data?.previous_attributes?.amount_refunded || 0);
    const delta = (Number(obj.amount_refunded) - prev) / 100;
    if (!(delta > 0)) return { skipped: "no_amount" };
    await env.DB.prepare("UPDATE mail_orders SET refunded_cents=?2, updated_at=?3 WHERE session_id=?1").bind(f.session_id, Number(obj.amount_refunded) || 0, nowSql()).run();
    const key = "refund:" + obj.id + ":" + obj.amount_refunded;
    await enqueue(env, key, { kind: "refund", order, amount: delta, cancelled: obj.refunded === true && !f.shipped_at }, order.email);
    sendAsync(ctx_, env, key);
    return { queued: key };
  }
  return { ignored: event.type };
}

async function handlePrintify(env, ctx_, event) {
  const type = event.type, rid = event.resource?.id, data = event.resource?.data || {};
  if (!["order:sent-to-production", "order:shipment:created", "order:shipment:delivered"].includes(type)) return { ignored: type };
  const found = await sessionForPrintify(env, rid, event);
  const mo = found && (await loadOrder(env, found.sid));
  if (!mo) return { skipped: "order_not_in_mail_db", printify_order: rid }; // e.g. placed before this worker existed
  const { order, row } = mo;
  if (type === "order:sent-to-production") {
    const key = "production:" + order.sessionId;
    await enqueue(env, key, { kind: "production", order }, order.email); sendAsync(ctx_, env, key); return { queued: key };
  }
  if (type === "order:shipment:created") {
    let carrier = data.carrier?.code || data.carrier?.name, number = data.carrier?.tracking_number;
    if (!number) { // fall back to the order's shipments list (we use only carrier + number, never Printify's own url)
      const po = found.printify || (await (await fetch("https://api.printify.com/v1/shops/" + env.PRINTIFY_SHOP_ID + "/orders/" + rid + ".json", { headers: { authorization: "Bearer " + env.PRINTIFY_API_TOKEN, "user-agent": "ETTORE-mail" } })).json().catch(() => ({})));
      const sh = (po.shipments || []).slice(-1)[0]; if (sh) { carrier = sh.carrier; number = sh.number; }
    }
    if (!number) return { skipped: "no_tracking_number" };
    await env.DB.prepare("UPDATE mail_orders SET shipped_at=COALESCE(shipped_at,?2), updated_at=?2 WHERE session_id=?1").bind(order.sessionId, nowSql()).run();
    const key = "shipped:" + order.sessionId + ":" + number;
    await enqueue(env, key, { kind: "shipped", order, shipment: shipmentInfo(carrier, number) }, order.email); sendAsync(ctx_, env, key); return { queued: key };
  }
  const when = data.delivered_at ? nowSql(new Date(data.delivered_at).getTime() - Date.now()) : nowSql();
  await env.DB.prepare("UPDATE mail_orders SET delivered_at=COALESCE(delivered_at,?2), updated_at=?2 WHERE session_id=?1").bind(order.sessionId, when).run();
  const key = "delivered:" + order.sessionId;
  await enqueue(env, key, { kind: "delivered", order, deliveredAt: isoOf(row.delivered_at || when) }, order.email); sendAsync(ctx_, env, key); return { queued: key };
}

// ---------- cron ----------
async function lifecycle(env) {
  const REF = "COALESCE(delivered_at, datetime(shipped_at,'+7 days'))";
  const plans = [
    ["care", "SELECT * FROM mail_orders WHERE refunded_cents=0 AND " + REF + " <= ?1 AND " + REF + " > ?2 AND NOT EXISTS (SELECT 1 FROM mail_log WHERE key='care:'||session_id) LIMIT 20", nowSql(-5 * DAY), nowSql(-45 * DAY)],
    ["review", "SELECT * FROM mail_orders WHERE refunded_cents=0 AND " + REF + " <= ?1 AND " + REF + " > ?2 AND NOT EXISTS (SELECT 1 FROM mail_log WHERE key='review:'||session_id) LIMIT 20", nowSql(-10 * DAY), nowSql(-45 * DAY)],
    ["winback", "SELECT * FROM mail_orders m WHERE refunded_cents=0 AND " + REF + " <= ?1 AND " + REF + " > ?2 AND NOT EXISTS (SELECT 1 FROM mail_orders n WHERE n.email=m.email AND n.created_at>m.created_at) AND NOT EXISTS (SELECT 1 FROM mail_log WHERE key='winback:'||session_id) LIMIT 20", nowSql(-150 * DAY), nowSql(-210 * DAY)],
  ];
  const out = {};
  for (const [kind, sql, a, b] of plans) {
    const rows = await env.DB.prepare(sql).bind(a, b).all();
    for (const r of rows.results) {
      const key = kind + ":" + r.session_id;
      await enqueue(env, key, { kind, order: JSON.parse(r.order_json) }, r.email);
      const res = await attempt(env, key);
      out[res] = (out[res] || 0) + 1;
    }
  }
  return out;
}
async function sweep(env) {
  await env.DB.prepare("UPDATE mail_log SET status='failed', updated_at=?1 WHERE status='sending' AND updated_at < ?2").bind(nowSql(), nowSql(-10 * 60000)).run();
  const rows = await env.DB.prepare("SELECT key FROM mail_log WHERE status IN ('pending','failed') AND attempts<5 AND created_at > ?1 ORDER BY created_at LIMIT 25").bind(nowSql(-3 * DAY)).all();
  for (const r of rows.results) await attempt(env, r.key);
}


// ---------- withdrawal function (Directive 2023/2673) ----------
const WD_ORIGINS = new Set(["https://ettorehouse.com", "https://www.ettorehouse.com", "https://velvetfasion-a11y.github.io"]);
const wdCors = (req) => { const o = req.headers.get("origin"); return { "access-control-allow-origin": WD_ORIGINS.has(o) ? o : "https://ettorehouse.com", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type", vary: "origin" }; };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
async function withdrawRoute(request, env, ctx_) {
  const cors = wdCors(request);
  const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...cors } });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.method !== "POST") return reply(405, { error: "method_not_allowed" });
  let b; try { b = await request.json(); } catch { return reply(400, { error: "bad_json" }); }
  if (b.website) return reply(200, { ok: true, submitted: T.stockholmTime(new Date().toISOString()) }); // bot trap
  const w = { name: String(b.name || "").trim().slice(0, 120), order: String(b.order || "").trim().slice(0, 80), email: String(b.email || "").trim().toLowerCase().slice(0, 254), items: String(b.items || "").trim().slice(0, 500) };
  if (!w.name) return reply(400, { error: "name_required" });
  if (!w.order) return reply(400, { error: "order_required" });
  if (!EMAIL_RE.test(w.email)) return reply(400, { error: "invalid_email" });
  const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM withdrawals WHERE created_at > ?1").bind(nowSql(-3600000)).first();
  if (recent.n >= 200) return reply(429, { error: "busy" });
  // same statement again within 10 minutes: answer with the first one, do not email twice
  const dup = await env.DB.prepare("SELECT id, submitted_at FROM withdrawals WHERE email=?1 AND order_ref=?2 AND name=?3 AND created_at > ?4 ORDER BY created_at DESC LIMIT 1").bind(w.email, w.order, w.name, nowSql(-600000)).first();
  if (dup) return reply(200, { ok: true, id: dup.id, submitted: T.stockholmTime(isoOf(dup.submitted_at)), duplicate: true });
  const id = crypto.randomUUID();
  const at = nowSql();
  w.submittedAt = isoOf(at);
  await env.DB.prepare("INSERT INTO withdrawals (id, name, email, order_ref, items, submitted_at, created_at) VALUES (?1,?2,?3,?4,?5,?6,?6)").bind(id, w.name, w.email, w.order, w.items, at).run();
  await enqueue(env, "withdrawal:" + id, { kind: "withdrawal", withdrawal: w }, w.email);
  if (w.email !== T.REPLY_TO) await enqueue(env, "withdrawal-copy:" + id, { kind: "withdrawal_copy", withdrawal: w }, T.REPLY_TO);
  const ack = await attempt(env, "withdrawal:" + id);
  if (w.email !== T.REPLY_TO) ctx_.waitUntil(attempt(env, "withdrawal-copy:" + id).catch(() => {}));
  await env.DB.prepare("UPDATE withdrawals SET ack_status=?2 WHERE id=?1").bind(id, ack).run();
  return reply(200, { ok: true, id, submitted: T.stockholmTime(w.submittedAt), acknowledgement: ack });
}

// ---------- error reports and alerts ----------
async function sha256Hex(text) {
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)))].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}
// At most 5 a minute per IP and per message, and 60 an hour in total, so a broken page can never flood the inbox.
async function underLimit(env, kind, ipHash, msgHash) {
  const c = await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN ip_hash=?1 AND created_at > ?3 THEN 1 ELSE 0 END),0) AS ip, COALESCE(SUM(CASE WHEN msg_hash=?2 AND created_at > ?3 THEN 1 ELSE 0 END),0) AS msg, COUNT(*) AS hour FROM error_reports WHERE kind=?5 AND created_at > ?4")
    .bind(ipHash, msgHash, nowSql(-60000), nowSql(-3600000), kind).first();
  if (c.ip >= 5 || c.msg >= 5 || c.hour >= 60) return false;
  await env.DB.prepare("INSERT INTO error_reports (kind, ip_hash, msg_hash, created_at) VALUES (?1,?2,?3,?4)").bind(kind, ipHash, msgHash, nowSql()).run();
  return true;
}
const cleanBag = (bag) => (Array.isArray(bag) ? bag.slice(0, 8) : []).map((l) => String(l?.qty ?? 1).replace(/[^0-9]/g, "").slice(0, 2) + " x " + String(l?.slug || "").replace(/[^a-z0-9-]/gi, "").slice(0, 60) + " / " + String(l?.size || "").replace(/[^a-z0-9 ]/gi, "").slice(0, 12)).join("\n") || "(empty)";
async function reportRoute(request, env) {
  const cors = wdCors(request);
  const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...cors } });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.method !== "POST") return reply(405, { error: "method_not_allowed" });
  if (!WD_ORIGINS.has(request.headers.get("origin"))) return reply(403, { error: "origin_not_allowed" });
  let b; try { b = JSON.parse((await request.text()).slice(0, 20000)); } catch { return reply(400, { error: "bad_json" }); }
  const message = shortLine(b.message || "unknown error", 300);
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (!(await underLimit(env, "site", await sha256Hex("ip|" + ip), await sha256Hex("msg|" + message)))) return reply(429, { error: "rate_limited" });
  let page = String(b.url || "").slice(0, 300);
  try { const u = new URL(page); page = u.origin + u.pathname; } catch { page = shortLine(page, 200); }
  const sent = await sendAlert(env, "ETTORE site error: " + shortLine(message, 80), {
    Page: page, Error: message, Detail: shortLine(b.extra || "", 500), Stack: String(b.stack || "").slice(0, 3000),
    Bag: cleanBag(b.bag), Browser: shortLine(b.ua || request.headers.get("user-agent") || "", 300),
    "Time (browser)": shortLine(b.time || "", 40), "Received (UTC)": new Date().toISOString(), Country: request.cf?.country || "",
  });
  return reply(200, { ok: true, sent: sent.ok });
}
// Server-side failures (the Netlify checkout function). Not public: needs Bearer ALERT_TOKEN.
async function alertRoute(request, env) {
  if (request.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!env.ALERT_TOKEN || request.headers.get("authorization") !== "Bearer " + env.ALERT_TOKEN) return json(401, { error: "unauthorized" });
  const b = await request.json().catch(() => ({}));
  const subject = shortLine(b.subject || "server failure", 120);
  if (!(await underLimit(env, "alert", "server", await sha256Hex("msg|" + subject)))) return json(429, { error: "rate_limited" });
  const fields = b.fields && typeof b.fields === "object" ? b.fields : {};
  const sent = await sendAlert(env, (b.order ? "ETTORE ORDER FAILURE: " : "ETTORE site error: ") + subject, { ...fields, "Received (UTC)": new Date().toISOString() });
  return json(200, { ok: true, sent: sent.ok });
}

export default {
  async fetch(request, env, ctx_) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return json(200, { ok: true, sender: env.RESEND_API_KEY ? "resend" : "none (emails wait as pending)", stripe_webhook_secret: Boolean(env.STRIPE_WEBHOOK_SECRET), printify_webhook_secret: Boolean(env.PRINTIFY_WEBHOOK_SECRET), org_no: Boolean(env.ORG_NO), vat_no: Boolean(env.VAT_NO) });
    const admin = env.ADMIN_TOKEN && request.headers.get("authorization") === "Bearer " + env.ADMIN_TOKEN;
    if (url.pathname === "/admin/log") {
      if (!admin) return json(401, { error: "unauthorized" });
      return json(200, (await env.DB.prepare("SELECT key, kind, to_email, status, attempts, error, created_at, sent_at FROM mail_log ORDER BY created_at DESC LIMIT 40").all()).results);
    }
    if (url.pathname === "/admin/simulate" && request.method === "POST") {
      if (!admin) return json(401, { error: "unauthorized" });
      const b = await request.json().catch(() => ({}));
      const to = String(b.to || "").toLowerCase();
      if (!/^[^\s@]+@ettorehouse\.com$/.test(to)) return json(400, { error: "to must be an @ettorehouse.com address" });
      const order = orderFromSession(sampleSession({ customer_details: { ...sampleSession().customer_details, email: to } }));
      const kinds = {
        confirmation: { kind: "confirmation", order }, production: { kind: "production", order },
        shipped: { kind: "shipped", order, shipment: shipmentInfo("postnord", "00000000000000000") },
        delivered: { kind: "delivered", order, deliveredAt: new Date().toISOString() }, refund: { kind: "refund", order, amount: order.total, cancelled: false },
        abandoned: { kind: "abandoned", order }, care: { kind: "care", order }, review: { kind: "review", order }, winback: { kind: "winback", order },
        backinstock: { kind: "backinstock", back: { item: order.items[0] } },
      };
      const c = kinds[b.kind]; if (!c) return json(400, { error: "kind must be one of " + Object.keys(kinds).join(", ") });
      const key = "sim:" + b.kind + ":" + crypto.randomUUID();
      await enqueue(env, key, { ...c, sim: true }, to);
      return json(200, { key, result: await attempt(env, key) });
    }
    if (url.pathname === "/api/withdraw") return withdrawRoute(request, env, ctx_);
    if (url.pathname === "/api/report") return reportRoute(request, env);
    if (url.pathname === "/api/alert") return alertRoute(request, env);
    if (request.method !== "POST" || !["/stripe/webhook", "/printify/webhook"].includes(url.pathname)) return json(404, { error: "not_found" });
    const raw = await request.text();
    let event; 
    if (url.pathname === "/stripe/webhook") {
      if (!(await verifyStripe(raw, request.headers.get("stripe-signature"), env.STRIPE_WEBHOOK_SECRET))) return json(400, { error: "bad_signature" });
    } else if (!(await verifyPrintify(raw, request.headers.get("x-pfy-signature"), env.PRINTIFY_WEBHOOK_SECRET))) return json(400, { error: "bad_signature" });
    try { event = JSON.parse(raw); } catch { return json(400, { error: "bad_json" }); }
    try { return json(200, url.pathname === "/stripe/webhook" ? await handleStripe(env, ctx_, event) : await handlePrintify(env, ctx_, event)); }
    catch (e) {
      console.error("webhook", url.pathname, e.message);
      ctx_.waitUntil(sendAlert(env, "ETTORE ORDER FAILURE: ettore-mail " + url.pathname + " failed (" + shortLine(e.message, 60) + ")", { Event: (event && event.type) || "", "Event id": (event && event.id) || "", Error: String(e.message || e), Stack: String(e.stack || "").slice(0, 2000), Note: "Stripe/Printify will retry this webhook." }));
      return json(500, { error: "internal" });
    } // Stripe/Printify retry
  },
  async scheduled(event, env, ctx_) {
    await env.DB.prepare("DELETE FROM error_reports WHERE created_at < ?1").bind(nowSql(-DAY)).run().catch(() => {});
    await sweep(env); await lifecycle(env);
  },
};
