// ETTORE fulfilment worker.
// Stripe webhook (checkout.session.completed / async_payment_succeeded) -> idempotency in D1
// -> map slug + size to Printify product/variant -> create a Printify order (a draft: it is NOT sent
// to production unless SEND_TO_PRODUCTION === "true").
// Secrets (wrangler secret put): STRIPE_WEBHOOK_SECRET, PRINTIFY_API_TOKEN, ADMIN_TOKEN, RESEND_API_KEY (alert emails), optional ALERT_WEBHOOK_URL.
// Vars: PRINTIFY_SHOP_ID, SEND_TO_PRODUCTION ("false"), DRY_RUN ("false").
import MAP from "./printify-map.json";
import { sendAlert } from "../../mail-worker/src/alerts.js";

// Retired slugs (orders placed before the rename) resolve to the current entry.
for (const [oldSlug, newSlug] of [
  ["mono" + "gram" + "-cap", "cortina-beanie"],
  ["mono" + "gram" + "-crewneck-desert-dust", "amalfi-crewneck-desert-dust"],
  ["mono" + "gram" + "-cap-ivory", "lucca-cap-ivory"],
]) if (MAP.products[newSlug] && !MAP.products[oldSlug]) MAP.products[oldSlug] = MAP.products[newSlug];

const PRINTIFY = "https://api.printify.com/v1";
const SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "One size"];
const json = (status, body) => new Response(JSON.stringify(body, null, 2), { status, headers: { "content-type": "application/json" } });

// ---------- Stripe signature (t=..., v1=...) ----------
async function hmacHex(secret, msg) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
export async function verifyStripe(raw, header, secret, toleranceSec = 300, now = Date.now()) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map((kv) => kv.split("=")).filter((x) => x.length === 2).map(([k, v]) => [k.trim(), v]));
  const t = Number(parts.t);
  const sigs = header.split(",").filter((x) => x.trim().startsWith("v1=")).map((x) => x.trim().slice(3));
  if (!t || !sigs.length) return false;
  if (Math.abs(now / 1000 - t) > toleranceSec) return false;
  const expected = await hmacHex(secret, `${t}.${raw}`);
  return sigs.some((s) => safeEqual(s, expected));
}

// ---------- items from the session ----------
const normSize = (s) => {
  const x = String(s || "").trim();
  if (!x || /^one ?size$/i.test(x)) return "One size";
  const u = x.toUpperCase().replace(/^XXL$/, "2XL").replace(/^XXXL$/, "3XL");
  return SIZES.includes(u) ? u : x;
};
export function itemsFromSession(s) {
  const md = s.metadata || {};
  // 1) future multi-item bag: metadata.items = JSON [{slug,size,qty}]
  if (md.items) {
    try {
      const arr = JSON.parse(md.items);
      if (Array.isArray(arr) && arr.length) return arr.map((x) => ({ slug: String(x.slug), size: normSize(x.size), quantity: Math.max(1, Number(x.qty || x.quantity || 1)) }));
    } catch { /* fall through */ }
  }
  // 2) current embedded checkout: metadata.slug + metadata.size
  if (md.slug) return [{ slug: md.slug, size: normSize(md.size), quantity: 1 }];
  // 3) payment-link fallback: client_reference_id = "<slug>_<size>", size may also be a custom field
  const ref = s.client_reference_id || "";
  const m = ref.match(/^(.+)_([A-Za-z0-9]+)$/);
  const custom = (s.custom_fields || []).find((f) => /size/i.test(f.key || "") || /size/i.test(f.label?.custom || ""));
  const customSize = custom?.dropdown?.value || custom?.text?.value || "";
  if (m) return [{ slug: m[1], size: normSize(customSize || (m[2] === "one" || m[2] === "Onesize" ? "One size" : m[2])), quantity: 1 }];
  return [];
}
export function addressFromSession(s) {
  const ship = s.collected_information?.shipping_details || s.shipping_details || s.shipping || {};
  const cust = s.customer_details || {};
  const a = ship.address || cust.address || {};
  const name = String(ship.name || cust.name || "").trim();
  const sp = name.lastIndexOf(" ");
  return {
    first_name: sp > 0 ? name.slice(0, sp) : name || "Customer",
    last_name: sp > 0 ? name.slice(sp + 1) : "-",
    email: cust.email || "",
    phone: cust.phone || "",
    country: a.country || "",
    region: a.state || "",
    address1: a.line1 || "",
    address2: a.line2 || "",
    city: a.city || "",
    zip: a.postal_code || "",
  };
}
export function mapItems(items, map = MAP) {
  const printify = [], unmapped = [];
  for (const it of items) {
    const p = map.products[it.slug];
    const v = p && p.sizes[it.size];
    if (!p || !v) { unmapped.push({ ...it, reason: !p ? "no Printify product for this slug" : `size ${it.size} not mapped` }); continue; }
    if (!v.enabled) { unmapped.push({ ...it, reason: `Printify variant ${v.variant_id} is disabled` }); continue; }
    printify.push({ product_id: p.product_id, variant_id: v.variant_id, quantity: it.quantity, external_id: `${it.slug}:${it.size}`, _available: v.available });
  }
  return { printify, unmapped };
}
export function buildOrder(session, lineItems) {
  return {
    external_id: session.id,
    label: `ETTORE ${session.id.slice(-10)}`,
    line_items: lineItems.map(({ _available, ...li }) => li),
    shipping_method: 1,
    is_printify_express: false,
    send_shipping_notification: false,
    address_to: addressFromSession(session),
  };
}

// ---------- Printify ----------
async function printify(env, method, path, body) {
  const res = await fetch(`${PRINTIFY}${path}`, {
    method,
    headers: { Authorization: `Bearer ${env.PRINTIFY_API_TOKEN}`, "Content-Type": "application/json", "User-Agent": "ETTORE-fulfil" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data; try { data = JSON.parse(text); } catch { data = { raw: text.slice(0, 500) }; }
  return { ok: res.ok, status: res.status, data };
}

// ---------- alerts ----------
// Every order problem emails the owner ("ETTORE ORDER FAILURE: ...") so it can be fixed the same day.
async function alert(env, subject, detail) {
  await sendAlert(env, "ETTORE ORDER FAILURE: " + subject, { Detail: detail, "Customer and address": "In the Stripe dashboard (search the session id).", "Received (UTC)": new Date().toISOString() });
  if (!env.ALERT_WEBHOOK_URL) return;
  try {
    await fetch(env.ALERT_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: `ETTORE fulfilment: ${subject}`, detail }) });
  } catch (e) { console.error("alert webhook failed", e.message); }
}

// ---------- D1 ----------
async function claim(env, id, eventType) {
  const r = await env.DB.prepare("INSERT OR IGNORE INTO fulfil_orders (session_id, status, event_type, created_at, updated_at) VALUES (?1, 'processing', ?2, datetime('now'), datetime('now'))").bind(id, eventType).run();
  if (r.meta.changes === 1) return true;
  const row = await env.DB.prepare("SELECT status FROM fulfil_orders WHERE session_id = ?1").bind(id).first();
  if (row && row.status === "failed") { // allow Stripe's retry after a failure
    await env.DB.prepare("UPDATE fulfil_orders SET status='processing', updated_at=datetime('now') WHERE session_id=?1").bind(id).run();
    return true;
  }
  return false;
}
const record = (env, id, fields) => env.DB.prepare(
  "UPDATE fulfil_orders SET status=?2, printify_order_id=?3, items=?4, unmapped=?5, error=?6, updated_at=datetime('now') WHERE session_id=?1"
).bind(id, fields.status, fields.printify_order_id || null, JSON.stringify(fields.items || []), JSON.stringify(fields.unmapped || []), fields.error || null).run();

// ---------- the flow ----------
// Production guard: the order is sent to production only when SEND_TO_PRODUCTION === "true" AND the
// Stripe event (and the session) is live mode. Test-mode (livemode=false) events always stay drafts.
export function productionAllowed(env, event) {
  if (env.SEND_TO_PRODUCTION !== "true") return false;
  if (!event || event.livemode !== true) return false;
  if (event.data?.object?.livemode === false) return false;
  return true;
}
const lineItemsOf = (out) => mapItems(out.items).printify;
export async function fulfil(env, session, { dryRun = false, allowProduction = false } = {}) {
  const items = itemsFromSession(session);
  const { printify: lineItems, unmapped } = mapItems(items);
  const order = lineItems.length ? buildOrder(session, lineItems) : null;
  const out = { session_id: session.id, items, unmapped, order };
  if (dryRun || !order) return out;
  const created = await printify(env, "POST", `/shops/${env.PRINTIFY_SHOP_ID}/orders.json`, order);
  out.printify = { status: created.status, id: created.data?.id, error: created.ok ? undefined : created.data };
  out.production_allowed = Boolean(allowProduction);
  if (created.ok && allowProduction) {
    const sent = await printify(env, "POST", `/shops/${env.PRINTIFY_SHOP_ID}/orders/${created.data.id}/send_to_production.json`);
    out.sent_to_production = sent.ok;
  }
  return out;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json(200, { ok: true, send_to_production: env.SEND_TO_PRODUCTION === "true",
        test_mode_events: "draft only (never sent to production)", dry_run: env.DRY_RUN === "true",
        configured: { stripe_webhook_secret: Boolean(env.STRIPE_WEBHOOK_SECRET), printify_token: Boolean(env.PRINTIFY_API_TOKEN), shop: env.PRINTIFY_SHOP_ID } });
    }
    const admin = env.ADMIN_TOKEN && request.headers.get("authorization") === `Bearer ${env.ADMIN_TOKEN}`;
    // Admin: build the Printify payload for a sample session without creating anything; optionally ask
    // Printify to price the shipping for it (POST orders/shipping.json creates no order).
    if (request.method === "POST" && url.pathname === "/admin/dry-run") {
      if (!admin) return json(401, { error: "unauthorized" });
      const session = await request.json();
      const out = await fulfil(env, session, { dryRun: true });
      if (out.order && url.searchParams.get("quote") === "1") {
        const q = await printify(env, "POST", `/shops/${env.PRINTIFY_SHOP_ID}/orders/shipping.json`, { line_items: out.order.line_items.map(({ external_id, ...li }) => li), address_to: out.order.address_to });
        out.printify_shipping_quote = { status: q.status, data: q.data };
      }
      return json(200, out);
    }
    if (request.method === "GET" && url.pathname === "/admin/recent") {
      if (!admin) return json(401, { error: "unauthorized" });
      const rows = await env.DB.prepare("SELECT session_id, status, printify_order_id, unmapped, error, created_at, updated_at FROM fulfil_orders ORDER BY created_at DESC LIMIT 50").all();
      return json(200, rows.results);
    }
    if (request.method !== "POST" || url.pathname !== "/stripe/webhook") return json(404, { error: "not_found" });

    const raw = await request.text();
    if (!(await verifyStripe(raw, request.headers.get("stripe-signature"), env.STRIPE_WEBHOOK_SECRET))) return json(400, { error: "bad_signature" });
    let event; try { event = JSON.parse(raw); } catch { return json(400, { error: "bad_json" }); }
    if (!["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(event.type)) return json(200, { ignored: event.type });
    const session = event.data?.object || {};
    if (session.payment_status !== "paid") return json(200, { waiting: "payment_status " + session.payment_status }); // async methods arrive later as async_payment_succeeded
    if (!(await claim(env, session.id, event.type))) return json(200, { duplicate: session.id });

    try {
      const allowProduction = productionAllowed(env, event);
      const out = await fulfil(env, session, { dryRun: env.DRY_RUN === "true", allowProduction });
      if (out.unmapped.length) await alert(env, `paid order needs manual ordering (not on Printify) ${session.id}`, out.unmapped);
      const unavailable = lineItemsOf(out).filter((li) => li._available === false);
      if (unavailable.length) await alert(env, `Printify variant out of stock in paid order ${session.id}`, unavailable);
      if (out.printify && out.printify.error) {
        await record(env, session.id, { status: "failed", items: out.items, unmapped: out.unmapped, error: JSON.stringify(out.printify.error).slice(0, 2000) });
        await alert(env, `Printify order failed for ${session.id}`, out.printify);
        return json(500, { error: "printify_failed" }); // Stripe retries; the row is reopened on retry
      }
      if (out.printify && out.production_allowed && !out.sent_to_production) await alert(env, `Printify order ${out.printify.id} created but NOT sent to production for ${session.id}`, { printify_order_id: out.printify.id, note: "Open Printify and send it to production by hand." });
      const status = out.printify ? (out.sent_to_production ? "sent_to_production" : "printify_draft") : (env.DRY_RUN === "true" && out.order ? "dry_run" : "manual_only");
      await record(env, session.id, { status, printify_order_id: out.printify?.id, items: out.items, unmapped: out.unmapped });
      return json(200, { ok: true, status, printify_order_id: out.printify?.id || null, unmapped: out.unmapped.length });
    } catch (e) {
      await record(env, session.id, { status: "failed", error: String(e.message || e) });
      await alert(env, `fulfilment crashed for ${session.id}`, { error: String(e.message || e) });
      return json(500, { error: "internal" });
    }
  },
};
