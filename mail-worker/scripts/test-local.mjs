// Local test of the whole mail flow with an in-memory SQLite standing in for D1 and a mocked fetch (no network, no real email,
// nothing touches Printify). Run: node scripts/test-local.mjs
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import crypto from "node:crypto";
import worker from "../src/index.js";
import { sampleSession } from "../src/fixture.js";
import { shipmentInfo } from "../src/order.js";

const db = new DatabaseSync(":memory:");
db.exec(fs.readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
db.exec("CREATE TABLE fulfil_orders (session_id TEXT PRIMARY KEY, status TEXT, printify_order_id TEXT); CREATE TABLE list_signups (id INTEGER PRIMARY KEY, email TEXT UNIQUE, token TEXT, unsubscribed_at TEXT, ref TEXT);");
const D1 = { prepare(sql) { let args = []; const st = db.prepare(sql); const o = {
  bind(...a) { args = a; return o; },
  async run() { const r = st.run(...args); return { meta: { changes: Number(r.changes) } }; },
  async first() { return st.get(...args) ?? null; },
  async all() { return { results: st.all(...args) }; } }; return o; } };

const sent = [];
globalThis.fetch = async (url, init) => {
  if (String(url).startsWith("https://api.resend.com/emails")) { const b = JSON.parse(init.body); sent.push({ ...b, idem: init.headers["idempotency-key"] }); return new Response(JSON.stringify({ id: "re_" + sent.length }), { status: 200 }); }
  throw new Error("unexpected fetch " + url);
};
const env = { DB: D1, RESEND_API_KEY: "re_test", STRIPE_WEBHOOK_SECRET: "whsec_test", PRINTIFY_WEBHOOK_SECRET: "pfy_test", ADMIN_TOKEN: "adm", PRINTIFY_SHOP_ID: "1", LIST_BASE: "https://list.ettorehouse.com", VAT_NO: "", ORG_NO: "" };
const pending = []; const ctx = { waitUntil: (p) => pending.push(p) };
const flush = async () => { await Promise.all(pending.splice(0)); };
const hmac = (s, m) => crypto.createHmac("sha256", s).update(m).digest("hex");
const stripePost = async (event, secret = env.STRIPE_WEBHOOK_SECRET) => { const raw = JSON.stringify(event), t = Math.floor(Date.now() / 1000);
  const r = await worker.fetch(new Request("https://x/stripe/webhook", { method: "POST", body: raw, headers: { "stripe-signature": "t=" + t + ",v1=" + hmac(secret, t + "." + raw) } }), env, ctx); await flush(); return [r.status, await r.json()]; };
const pfyPost = async (event, secret = env.PRINTIFY_WEBHOOK_SECRET) => { const raw = JSON.stringify(event);
  const r = await worker.fetch(new Request("https://x/printify/webhook", { method: "POST", body: raw, headers: { "x-pfy-signature": "sha256=" + hmac(secret, raw) } }), env, ctx); await flush(); return [r.status, await r.json()]; };
let fails = 0; const ok = (name, cond, extra = "") => { console.log((cond ? "PASS " : "FAIL ") + name + (cond ? "" : " " + extra)); if (!cond) fails++; };

const S = sampleSession({ livemode: true }); // the fixture is test-mode data; real events are livemode
// 1. bad signature rejected
ok("stripe bad signature -> 400", (await stripePost({ type: "x" }, "wrong"))[0] === 400);
// 2. confirmation
let [st, body] = await stripePost({ id: "evt_1", type: "checkout.session.completed", data: { object: S } });
ok("confirmation queued + sent", st === 200 && sent.length === 1 && sent[0].subject.startsWith("Your ETTORE order ET-") && sent[0].to[0] === "hello@ettorehouse.com", JSON.stringify([st, body, sent.length]));
ok("confirmation has withdrawal form + total", /model withdrawal form/i.test(sent[0].text) && /Total: 2,680 kr/.test(sent[0].text));
ok("from is ETTORE and never mentions Printify", sent[0].from === "ETTORE <hello@ettorehouse.com>" && !/printify/i.test(sent[0].html + sent[0].text));
// 3. duplicate webhook -> no second email
await stripePost({ id: "evt_1b", type: "checkout.session.completed", data: { object: S } });
ok("duplicate event sends nothing", sent.length === 1);
// 4. unpaid session waits
ok("unpaid -> waiting", (await stripePost({ type: "checkout.session.completed", data: { object: { ...S, id: "cs_test_unpaid", payment_status: "unpaid" } } }))[1].waiting === "unpaid");
// 5. Printify: production / shipped / delivered (order mapped through fulfil_orders)
db.prepare("INSERT INTO fulfil_orders VALUES (?,?,?)").run(S.id, "printify_draft", "pfy_order_1");
const ev = (type, data) => ({ id: "w", type, created_at: new Date().toISOString(), resource: { id: "pfy_order_1", type: "order", data } });
ok("printify bad signature -> 400", (await pfyPost(ev("order:sent-to-production", {}), "nope"))[0] === 400);
await pfyPost(ev("order:sent-to-production", {}));
ok("in production sent", sent.length === 2 && sent[1].subject === "Your ETTORE order is being made");
await pfyPost(ev("order:shipment:created", { carrier: { code: "postnord", tracking_number: "ABC123456SE", tracking_url: "https://printify.com/track/zzz" } }));
const sh = sent[2];
ok("shipped sent with neutral carrier link", sh && /postnord\.se/.test(sh.text) && !/printify/i.test(sh.html + sh.text), sh && sh.text.slice(0, 300));
await pfyPost(ev("order:shipment:created", { carrier: { code: "postnord", tracking_number: "ABC123456SE" } }));
ok("duplicate shipment webhook sends nothing", sent.length === 3);
await pfyPost(ev("order:shipment:delivered", { delivered_at: new Date().toISOString() }));
ok("delivered sent with withdrawal date", sent.length === 4 && /change your mind until/.test(sent[3].text));
ok("unknown printify order skipped", (await pfyPost({ ...ev("order:sent-to-production", {}), resource: { id: "other", data: {} } }))[1].skipped !== undefined);
// 6. refund
const charge = { id: "ch_1", payment_intent: S.payment_intent, amount_refunded: 268000, refunded: true };
await stripePost({ id: "evt_r", type: "charge.refunded", data: { object: charge, previous_attributes: { amount_refunded: 0 } } });
ok("refund sent", sent.length === 5 && /refunded 2,680 kr/.test(sent[4].text), sent[4] && sent[4].subject);
// 7. abandoned checkout: consent only
const exp = (id, email) => ({ type: "checkout.session.expired", data: { object: { ...S, id, payment_status: "unpaid", customer_details: { email }, payment_intent: null } } });
await stripePost(exp("cs_test_exp1", "stranger@example.com"));
ok("abandoned without consent -> not sent", sent.length === 5);
db.prepare("INSERT INTO list_signups (email, token) VALUES (?, ?)").run("listmember@example.com", "tok123");
await stripePost(exp("cs_test_exp2", "listmember@example.com"));
ok("abandoned with consent -> sent with unsubscribe", sent.length === 6 && /unsubscribe\?t=tok123/.test(sent[5].text) && sent[5].headers["List-Unsubscribe-Post"], JSON.stringify(sent[5] && sent[5].headers));
db.prepare("UPDATE list_signups SET unsubscribed_at='2026-12-01 00:00:00'").run();
await stripePost(exp("cs_test_exp3", "listmember@example.com"));
ok("abandoned after unsubscribe -> not sent", sent.length === 6);
db.prepare("INSERT INTO list_signups (email, token, ref) VALUES ('lref@example.com','tok456',?)").run("a".repeat(32));
// the abandoned email for a signup is tied by metadata.lref even when the payload has no email; the recovery link is used
const lexp = (id, lref, extra = {}) => ({ type: "checkout.session.expired", data: { object: { ...S, id, payment_status: "unpaid", customer_details: null, payment_intent: null, metadata: { ...S.metadata, lref }, after_expiration: { recovery: { enabled: true, url: "https://buy.stripe.com/r/live_TEST" } }, ...extra } } });
await stripePost(lexp("cs_test_exp4", "b".repeat(32)));
ok("unknown lref -> not sent", sent.length === 6);
await stripePost({ ...lexp("cs_test_exp5", "a".repeat(32)), livemode: false });
ok("test-mode event -> ignored, nothing sent", sent.length === 6);
await stripePost(lexp("cs_test_exp6", "a".repeat(32)));
ok("lref of a consenting signup -> one reminder with the recovery link + unsubscribe", sent.length === 7 && sent[6].to[0] === "lref@example.com" && /buy\.stripe\.com\/r\/live_TEST/.test(sent[6].html) && /unsubscribe\?t=tok456/.test(sent[6].html) && !new RegExp("mono" + "gram", "i").test(sent[6].html.replace(/<[^>]*>/g, " ") + sent[6].text.replace(/https?:\/\/\S+/g, "")), JSON.stringify(sent[6] && sent[6].to));
await stripePost(lexp("cs_test_exp7", "a".repeat(32)));
ok("second abandoned bag, same address -> no second email", sent.length === 7);
sent.length = 6; db.prepare("DELETE FROM mail_log WHERE key LIKE 'abandoned-addr:%'").run(); db.prepare("DELETE FROM list_signups WHERE email='lref@example.com'").run();
// 8. no sender configured: stays pending, sent later by cron
const env2 = { ...env, RESEND_API_KEY: "" };
const S2 = sampleSession({ livemode: true, id: "cs_test_nokey00000000000000000000000000", payment_intent: "pi_2" });
const raw2 = JSON.stringify({ type: "checkout.session.completed", data: { object: S2 } }), t2 = Math.floor(Date.now() / 1000);
await worker.fetch(new Request("https://x/stripe/webhook", { method: "POST", body: raw2, headers: { "stripe-signature": "t=" + t2 + ",v1=" + hmac(env.STRIPE_WEBHOOK_SECRET, t2 + "." + raw2) } }), env2, ctx); await flush();
ok("without RESEND_API_KEY the email waits as pending", sent.length === 6 && db.prepare("SELECT status FROM mail_log WHERE key=?").get("confirmation:" + S2.id).status === "pending");
await worker.scheduled({}, env, ctx);
ok("cron sends it once the key exists", sent.length === 7 && db.prepare("SELECT status FROM mail_log WHERE key=?").get("confirmation:" + S2.id).status === "sent");
// 9. lifecycle (care +5d, review +10d consent only, win-back +150d)
db.prepare("UPDATE mail_orders SET delivered_at=datetime('now','-11 days') WHERE session_id=?").run(S2.id);
db.prepare("UPDATE list_signups SET unsubscribed_at=NULL").run();
db.prepare("INSERT INTO list_signups (email, token) VALUES ('hello@ettorehouse.com','tokH')").run();
const before = sent.length; await worker.scheduled({}, env, ctx);
const kinds = sent.slice(before).map((m) => m.subject);
ok("care guide + review request go out after delivery (consenting customer)", kinds.length === 2 && kinds.some((k) => /Looking after/.test(k)) && kinds.some((k) => /How is your/.test(k)), JSON.stringify(kinds));
const b2 = sent.length; await worker.scheduled({}, env, ctx); ok("lifecycle is idempotent", sent.length === b2);
// 10. simulate endpoint
const sim = await worker.fetch(new Request("https://x/admin/simulate", { method: "POST", body: JSON.stringify({ kind: "confirmation", to: "hello@ettorehouse.com" }), headers: { authorization: "Bearer adm" } }), env, ctx);
ok("admin simulate sends [Test] mail", (await sim.json()).result === "sent" && sent.at(-1).subject.startsWith("[Test] "));
ok("admin simulate refuses outside addresses", (await worker.fetch(new Request("https://x/admin/simulate", { method: "POST", body: JSON.stringify({ kind: "confirmation", to: "x@gmail.com" }), headers: { authorization: "Bearer adm" } }), env, ctx)).status === 400);
ok("carrier fallback is neutral", /17track/.test(shipmentInfo("someship", "1Z999").url));
console.log(fails ? fails + " FAILED" : "ALL PASSED");
process.exit(fails ? 1 : 0);
