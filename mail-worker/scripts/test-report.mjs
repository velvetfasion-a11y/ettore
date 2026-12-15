// Local test of /api/report and /api/alert: in-memory SQLite for D1, mocked Resend (no real email). Run: node scripts/test-report.mjs
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import assert from "node:assert";
import worker from "../src/index.js";

const db = new DatabaseSync(":memory:");
db.exec(fs.readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
const D1 = { prepare(sql) { let args = []; const st = db.prepare(sql); const o = {
  bind(...a) { args = a; return o; },
  async run() { const r = st.run(...args); return { meta: { changes: Number(r.changes) } }; },
  async first() { return st.get(...args) ?? null; },
  async all() { return { results: st.all(...args) }; } }; return o; } };
const sent = [];
globalThis.fetch = async (url, init) => {
  if (String(url).startsWith("https://api.resend.com/emails")) { sent.push(JSON.parse(init.body)); return new Response(JSON.stringify({ id: "re_" + sent.length }), { status: 200 }); }
  throw new Error("unexpected fetch " + url);
};
const env = { DB: D1, RESEND_API_KEY: "re_test", ALERT_TOKEN: "alert_test" };
const ctx = { waitUntil() {} };
const report = (body, origin = "https://ettorehouse.com", ip = "1.2.3.4") => worker.fetch(new Request("https://x/api/report", { method: "POST", body: JSON.stringify(body), headers: { origin, "content-type": "text/plain", "cf-connecting-ip": ip } }), env, ctx);

let r = await report({ url: "https://ettorehouse.com/product/x/?email=a@b.c", message: "Checkout could not load (bag): boom", stack: "Error: boom\n at app.js:1:1", ua: "UA", time: "t", bag: [{ slug: "cortina-beanie", size: "One size", qty: 1 }] });
assert.equal(r.status, 200); assert.equal(sent.length, 1);
assert.equal(sent[0].subject, "ETTORE site error: Checkout could not load (bag): boom");
assert.deepEqual(sent[0].to, ["zrvyb8re+ettore-alerts@mail.grokbot.com", "hello@ettorehouse.com"]);
assert.ok(!sent[0].text.includes("a@b.c"), "query string stripped from page url");
assert.ok(sent[0].text.includes("1 x cortina-beanie / One size"));
assert.equal((await report({ message: "x" }, "https://evil.example")).status, 403);
for (let i = 0; i < 4; i++) assert.equal((await report({ message: "same" }, undefined, "9.9.9." + i)).status, 200);
assert.equal((await report({ message: "same" }, undefined, "8.8.8.8")).status, 200);
assert.equal((await report({ message: "same" }, undefined, "8.8.8.9")).status, 429, "per-message limit");
for (let i = 0; i < 4; i++) assert.equal((await report({ message: "ip" + i }, undefined, "7.7.7.7")).status, 200);
assert.equal((await report({ message: "ip9" }, undefined, "7.7.7.7")).status, 200);
assert.equal((await report({ message: "ip10" }, undefined, "7.7.7.7")).status, 429, "per-IP limit");
const alert = (body, tok = "alert_test") => worker.fetch(new Request("https://x/api/alert", { method: "POST", body: JSON.stringify(body), headers: { authorization: "Bearer " + tok } }), env, ctx);
assert.equal((await alert({ subject: "x" }, "wrong")).status, 401);
const n = sent.length;
assert.equal((await alert({ subject: "checkout session failed", order: true, fields: { Error: "e" } })).status, 200);
assert.equal(sent[n].subject, "ETTORE ORDER FAILURE: checkout session failed");
console.log("report/alert tests passed,", sent.length, "mocked emails");
