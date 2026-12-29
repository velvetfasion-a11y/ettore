#!/usr/bin/env node
/**
 * ETTORE product stock sync
 * -------------------------
 * Refreshes STOCK ONLY (sold_out_sizes) in products.json from live Printify.
 * The live site never calls supplier APIs for content; product pages and
 * checkout already read live availability from the fulfil worker. This keeps
 * the static catalogue, SEO pages and products.xml feed in step.
 *
 * It never changes images, supplier_images, names, descriptions, status,
 * hidden/retired flags or Caspar/Shirtigo products. A guard compares the file
 * before and after and refuses to write if any non-stock field changed.
 * (Before 29 Dec 2026 it also rewrote supplier_title/supplier_visible/
 * supplier_images from Printify's current mockup list, which swapped mockup
 * links on multi-colour products such as Padova, Siracusa and Bologna.)
 *
 * Env:
 *   PRINTIFY_API_TOKEN   Printify personal access token (Bearer)
 *   PRINTIFY_SHOP_ID     Printify shop id (default: shop_id in printify-map.json, else first shop)
 *   CASPAR_APP_ID / CASPAR_SECRET_KEY   optional credential check (Caspar has no product API)
 *   SYNC_PRICES=true     also copy Printify retail prices (off by default)
 *   DRY_RUN=true         print changes without writing products.json
 *   PRODUCTS_FILE        alternative products.json path (tests)
 *
 * Node 18+ (global fetch). No dependencies. Test: node scripts/test-sync-products.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { applyPrintifyStock, assertOnlyStockChanged } from "./stock-sync-core.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = process.env;
const FILE = env.PRODUCTS_FILE ? path.resolve(env.PRODUCTS_FILE) : path.join(ROOT, "products.json");
const PRINTIFY_MAP = JSON.parse(await readFile(path.join(ROOT, "fulfil-worker/src/printify-map.json"), "utf8"));
const SYNC_PRICES = env.SYNC_PRICES === "true";
const log = (...a) => console.log("[sync]", ...a);

// ---------------------------------------------------------------- Printify
const PRINTIFY = "https://api.printify.com/v1";
async function printify(pathname) {
  const res = await fetch(PRINTIFY + pathname, {
    headers: { Authorization: `Bearer ${env.PRINTIFY_API_TOKEN}`, "User-Agent": "ettore-site-sync", Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Printify ${pathname} -> HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

async function syncPrintify(data) {
  if (!env.PRINTIFY_API_TOKEN) return log("Printify: no PRINTIFY_API_TOKEN, skipped");
  let shopId = env.PRINTIFY_SHOP_ID || (PRINTIFY_MAP.shop_id && String(PRINTIFY_MAP.shop_id));
  if (!shopId) {
    const shops = await printify("/shops.json");
    if (!shops.length) throw new Error("Printify: no shops on this account");
    shopId = String(shops[0].id);
  }
  const remote = [];
  for (let page = 1; ; page++) {
    const r = await printify(`/shops/${shopId}/products.json?limit=50&page=${page}`);
    remote.push(...(r.data || []));
    if (!r.next_page_url || page >= (r.last_page || page)) break;
  }
  log(`Printify: ${remote.length} remote product(s)`);
  const { changes, notes } = applyPrintifyStock(data, remote, PRINTIFY_MAP, { syncPrices: SYNC_PRICES });
  for (const n of notes) log("Printify: " + n);
  for (const c of changes) log(`Printify: ${c.slug} ${c.field}: ${JSON.stringify(c.from)} -> ${JSON.stringify(c.to)}`);
  log(`Printify: ${changes.length} stock change(s)`);
}

// ---------------------------------------------------------------- Caspar Create
// Caspar's public API exposes orders only; Caspar products are maintained by hand.
const CASPAR = "https://casparcreate.com/api";
function casparUrl(endpoint, params = {}) {
  const qs = new URLSearchParams({ AppId: env.CASPAR_APP_ID, format: "JSON", ...params }).toString();
  const signature = createHash("sha1").update(qs + env.CASPAR_SECRET_KEY).digest("hex");
  return `${CASPAR}/${endpoint}?${qs}&Signature=${signature}`;
}
async function checkCaspar() {
  if (!env.CASPAR_APP_ID || !env.CASPAR_SECRET_KEY) return log("Caspar: no CASPAR_APP_ID / CASPAR_SECRET_KEY, skipped");
  const res = await fetch(casparUrl("orders/count.php"));
  const body = await res.text();
  if (!res.ok) throw new Error(`Caspar auth check -> HTTP ${res.status}: ${body.slice(0, 200)}`);
  log("Caspar: credentials OK; products remain manual (no product API)");
}

// ---------------------------------------------------------------- main
const original = await readFile(FILE, "utf8");
const beforeData = JSON.parse(original);
const data = JSON.parse(original);
let failed = false;
for (const [name, fn] of [["printify", () => syncPrintify(data)], ["caspar", () => checkCaspar()]]) {
  try { await fn(); } catch (e) { failed = true; console.error(`[sync] ${name} failed:`, e.message); }
}
try { assertOnlyStockChanged(beforeData, data, { syncPrices: SYNC_PRICES }); }
catch (e) { console.error("[sync] ABORT:", e.message); process.exit(2); }
if (JSON.stringify(beforeData) === JSON.stringify(data)) log("No changes");
else if (env.DRY_RUN === "true") log("Changes found (dry run, not written)");
else {
  data.updated = new Date().toISOString().slice(0, 10);
  const nl = original.endsWith("\n") ? "\n" : "";
  await writeFile(FILE, JSON.stringify(data, null, 2) + nl);
  log("products.json updated");
}
process.exit(failed ? 1 : 0);
