// Run: node --test scripts/test-checkout-stock.mjs
// All network requests, including Stripe and owner alerts, are stubbed.
import test from "node:test";
import assert from "node:assert/strict";

const LIVE = "https://ettore-fulfil.velvetfasion.workers.dev/availability";
const SITE = "https://ettorehouse.com/products.json";
const ALERT = "https://ettore-mail.velvetfasion.workers.dev/api/alert";
const STRIPE = "https://api.stripe.com/v1/checkout/sessions";
const POLO = "livorno-pique-polo-white";
let instance = 0;

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
const live = (sold = {}) => json({ products: sold });
const site = (sold = {}) => json({ products: [{ slug: POLO, ...(sold[POLO] ? { sold_out_sizes: sold[POLO] } : {}) }, ...Object.entries(sold).filter(([k]) => k !== POLO).map(([slug, sizes]) => ({ slug, sold_out_sizes: sizes }))] });
const fail = () => { throw new Error("network failure"); };

async function setup(t, worker = false) {
  const mod = await import(new URL("../checkout-api/netlify/functions/create-checkout-session.mjs?test=" + ++instance, import.meta.url));
  const state = { live: () => live(), site: () => site(), calls: [], alerts: [], stripe: [], unexpected: [] };
  const route = async (input, init = {}) => {
    const url = String(input);
    state.calls.push(url);
    if (url === LIVE) return state.live(init);
    if (url === SITE) return state.site(init);
    if (url === ALERT) {
      state.alerts.push({ ...JSON.parse(init.body), authorization: init.headers.authorization });
      return state.alert ? state.alert() : json({ ok: true });
    }
    if (url === STRIPE) {
      state.stripe.push(new URLSearchParams(init.body));
      return json({ client_secret: "cs_test_stub_secret_stub" });
    }
    state.unexpected.push(url);
    throw new Error("Unexpected request: " + url);
  };
  t.mock.method(globalThis, "fetch", route);
  t.mock.method(console, "error", () => {});
  const env = { STRIPE_SECRET_KEY_ETTORE_LIVE: "stub-stripe", ALERT_TOKEN: "stub-alert" };
  if (worker) {
    env.FULFIL = { fetch: (url, init) => { state.calls.push("binding:FULFIL"); return route(url, init); } };
    env.MAIL = { fetch: (url, init) => { state.calls.push("binding:MAIL"); return route(url, init); } };
  }
  mod.setEnv(env);
  t.after(() => { mod.setEnv(null); assert.deepEqual(state.unexpected, []); });
  state.checkout = async (body = { items: [{ slug: POLO, size: "M", qty: 1 }] }, origin = "https://ettorehouse.com") => {
    const res = await mod.default(new Request("https://checkout.example/api/checkout", {
      method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify(body),
    }));
    return { status: res.status, body: await res.json(), cors: res.headers.get("Access-Control-Allow-Origin") };
  };
  return state;
}

for (const worker of [false, true]) {
  test((worker ? "FULFIL binding" : "HTTPS availability") + ": live stock takes precedence", async (t) => {
    const s = await setup(t, worker);
    s.live = () => live({ [POLO]: ["M"] });
    const rejected = await s.checkout();
    assert.equal(rejected.status, 409);
    assert.deepEqual(rejected.body, { error: "sold_out", slug: POLO, size: "M" });
    assert.equal(rejected.cors, "https://ettorehouse.com");
    s.live = () => live({ [POLO]: [] });
    assert.equal((await s.checkout({ slug: POLO, size: "M", price: 1, utm: { utm_source: "tiktok" } })).status, 200);
    assert.equal(s.stripe[0].get("line_items[0][price]"), "price_1Urgm3Pc80AOEZ95PebND9dq");
    assert.equal(s.stripe[0].get("metadata[utm_source]"), "tiktok");
    assert.equal((await s.checkout(undefined, "https://example.org")).status, 403);
    assert(!s.calls.includes(SITE));
    assert.equal(s.calls.includes("binding:FULFIL"), worker);
    assert.equal(s.alerts.length, 0);
  });
}

for (const [name, response] of [
  ["network failure", fail],
  ["HTTP error", () => json({}, 503)],
  ["invalid JSON", () => new Response("not json")],
  ["invalid data", () => json({ products: [] })],
]) {
  test("products.json fallback after live " + name, async (t) => {
    const s = await setup(t);
    s.live = response;
    s.site = () => site({ [POLO]: ["M"] });
    const rejected = await s.checkout({ items: [
      { slug: "signature-tote-natural", size: "One size", qty: 1 },
      { slug: POLO, size: "M", qty: 1 },
    ] });
    assert.equal(rejected.status, 409);
    assert.equal(rejected.body.slug, POLO);
    assert.equal(s.stripe.length, 0);
    assert.equal((await s.checkout({ slug: POLO, size: "L" })).status, 200);
    assert.equal(s.alerts.length, 0);
  });
}

test("products.json fallback after live stock timeout", async (t) => {
  const s = await setup(t, true);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let signal;
  s.live = (init) => { signal = init.signal; return new Promise(() => {}); };
  s.site = () => site({ [POLO]: ["M"] });
  const pending = s.checkout();
  await new Promise((r) => setImmediate(r));
  t.mock.timers.tick(2500);
  assert.equal((await pending).status, 409);
  assert.equal(signal.aborted, true);
  assert(s.calls.includes(SITE));
});

test("memory fallback uses the most recent successful result", async (t) => {
  const s = await setup(t);
  s.live = () => live({ [POLO]: ["M"] });
  assert.equal((await s.checkout()).status, 409);

  s.live = fail;
  s.site = fail;
  assert.equal((await s.checkout()).status, 409);

  s.site = () => site({});
  assert.equal((await s.checkout()).status, 200);
  s.site = () => json({ error: "unavailable" }, 500);
  assert.equal((await s.checkout()).status, 200);

  s.site = () => site({ [POLO]: ["L"] });
  assert.equal((await s.checkout({ slug: POLO, size: "L" })).status, 409);
  s.site = () => json({ products: [] });
  assert.equal((await s.checkout({ slug: POLO, size: "L" })).status, 409);

  s.live = () => live({});
  assert.equal((await s.checkout({ slug: POLO, size: "L" })).status, 200);
  s.live = fail;
  assert.equal((await s.checkout({ slug: POLO, size: "L" })).status, 200);
  assert.equal(s.alerts.length, 0);
});

test("memory fallback after both stock requests time out", async (t) => {
  const s = await setup(t);
  s.live = () => live({ [POLO]: ["M"] });
  assert.equal((await s.checkout()).status, 409);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  s.live = () => new Promise(() => {});
  let signal;
  s.site = (init) => { signal = init.signal; return new Promise(() => {}); };
  const pending = s.checkout();
  await new Promise((r) => setImmediate(r));
  t.mock.timers.tick(2500);
  await new Promise((r) => setImmediate(r));
  assert(s.calls.includes(SITE));
  t.mock.timers.tick(2000);
  assert.equal((await pending).status, 409);
  assert.equal(signal.aborted, true);
  assert.equal(s.alerts.length, 0);
});

for (const worker of [false, true]) {
  test("no stock data (" + (worker ? "Cloudflare" : "Netlify") + "): allow checkout and send one alert", async (t) => {
    const s = await setup(t, worker);
    s.live = fail;
    s.site = fail;
    const results = await Promise.all([s.checkout(), s.checkout()]);
    assert.deepEqual(results.map((r) => r.status), [200, 200]);
    assert.equal(s.stripe.length, 2);
    assert.equal(s.alerts.length, 1);
    assert.equal(s.alerts[0].subject, "checkout stock could not be verified");
    assert.equal(s.alerts[0].authorization, "Bearer stub-alert");
    assert.equal(s.calls.includes("binding:MAIL"), worker);

    s.live = () => live({});
    assert.equal((await s.checkout()).status, 200);
    s.live = fail;
    assert.equal((await s.checkout()).status, 200);
    // The recovered result is now cached, so a new outage uses the cache.
    assert.equal(s.alerts.length, 1);
  });
}

test("no stock data: alert failure does not block checkout", async (t) => {
  const s = await setup(t);
  s.live = fail;
  s.site = fail;
  s.alert = fail;
  assert.equal((await s.checkout()).status, 200);
  assert.equal(s.alerts.length, 1);
});

test("removed hardcoded stock list no longer rejects Amalfi Crewneck M", async (t) => {
  const s = await setup(t);
  s.live = fail;
  s.site = fail;
  assert.equal((await s.checkout({ slug: "amalfi-crewneck-desert-dust", size: "M" })).status, 200);
});
