#!/usr/bin/env node
/**
 * ETTORE product sync
 * -------------------
 * Refreshes products.json from the suppliers when API credentials exist.
 * The live site never calls supplier APIs (GitHub Pages is static and must
 * not hold secrets); it only reads products.json. Run this locally or via the
 * "Sync products" GitHub Action, review the diff, and commit.
 *
 * Env (all optional; missing keys = that supplier is skipped):
 *   PRINTIFY_API_TOKEN   Printify personal access token (Bearer)
 *   PRINTIFY_SHOP_ID     Printify shop id (if omitted, the first shop is used)
 *   CASPAR_APP_ID        Caspar Create AppId, e.g. APP-00001234 (casparcreate.com/api-settings)
 *   CASPAR_SECRET_KEY    Caspar Create secret key (same page)
 *   SYNC_PRICES=true     Copy Printify retail prices to the site (off by default)
 *   DRY_RUN=true         Print changes without writing products.json
 *
 * Node 18+ (global fetch). No dependencies.
 */
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILE = path.join(ROOT, "products.json");
const PRINTIFY_MAP = JSON.parse(await readFile(path.join(ROOT, "fulfil-worker/src/printify-map.json"), "utf8"));
const env = process.env;
const log = (...a) => console.log("[sync]", ...a);

// ---------------------------------------------------------------- Printify
// Docs: https://developers.printify.com/  (base https://api.printify.com/v1)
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
  let shopId = env.PRINTIFY_SHOP_ID;
  if (!shopId) {
    const shops = await printify("/shops.json");
    if (!shops.length) throw new Error("Printify: no shops on this account");
    shopId = String(shops[0].id);
    log(`Printify: using shop ${shopId} (${shops[0].title})`);
  }
  // Pull the full product list once (paginated) so unlinked items can be matched by title.
  const remote = [];
  for (let page = 1; ; page++) {
    const r = await printify(`/shops/${shopId}/products.json?limit=50&page=${page}`);
    remote.push(...(r.data || []));
    if (!r.next_page_url || page >= (r.last_page || page)) break;
  }
  log(`Printify: ${remote.length} remote product(s)`);
  for (const p of data.products.filter((x) => String(x.supplier || "").toLowerCase() === "printify")) {
    let rp = p.supplier_product_id && remote.find((r) => r.id === p.supplier_product_id);
    if (!rp) {
      // Try a title match, e.g. "ETTORE Cap" for the cap draft.
      const want = `${p.name}`.toLowerCase();
      rp = remote.find((r) => r.title.toLowerCase().includes(want) && (!p.colour || JSON.stringify(r.options || []).toLowerCase().includes(p.colour.toLowerCase())))
        || remote.find((r) => r.title.toLowerCase().includes(want));
      if (rp) { log(`Printify: linked ${p.slug} -> ${rp.id} ("${rp.title}") by title`); p.supplier_product_id = rp.id; }
    }
    if (!rp) { log(`Printify: ${p.slug} not found remotely, left unchanged`); continue; }
    p.supplier_title = rp.title;
    // Sold-out sizes: a mapped Printify variant that is unavailable (out of stock) or disabled.
    const sizeMap = PRINTIFY_MAP.products?.[p.slug]?.sizes;
    if (sizeMap) {
      const sold = (p.sizes || []).filter((s) => { const m = sizeMap[s]; const v = m && (rp.variants || []).find((x) => x.id === m.variant_id); return !v || v.is_available === false || v.is_enabled === false; });
      if (sold.length) p.sold_out_sizes = sold; else delete p.sold_out_sizes;
      if (sold.length) log("Printify: " + p.slug + " sold out: " + sold.join(", "));
    }
    p.supplier_visible = !!rp.visible;
    // Keep the curated cream site photos; store Printify mockups as references only.
    p.supplier_images = (rp.images || []).filter((i) => i.is_default || i.position === "front").slice(0, 4).map((i) => i.src);
    if (env.SYNC_PRICES === "true") {
      const prices = (rp.variants || []).filter((v) => v.is_enabled).map((v) => v.price).filter(Boolean);
      // Printify prices are in minor units of the shop currency.
      if (prices.length) { p.price = Math.min(...prices) / 100; log(`Printify: ${p.slug} price ${p.price}`); }
    }
  }
}

// ---------------------------------------------------------------- Caspar Create
// Public API: https://casparcreate.com/api/swager.html (spec: /api/openapi.yml)
// Base https://casparcreate.com/api. Auth = query params AppId + Signature, where
// Signature = sha1(<request query string without Signature> + <Secret Key>).
// The Caspar API currently exposes ORDERS only (/order.php, /orders.php,
// /orders/count.php); there is no product-catalogue endpoint. Caspar products
// (ids like 2172215) are therefore maintained by hand in products.json.
// TODO(caspar): when Caspar publishes a products endpoint, map it here.
// TODO(caspar): the spec wording is ambiguous ("sha1(Request url + Secret key)"
// vs "everything after the '?'"); verify against a real key and adjust sign().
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
  log(`Caspar: credentials OK (orders/count.php -> ${body.slice(0, 80)}); products remain manual (no product API)`);
}

// ---------------------------------------------------------------- main
const data = JSON.parse(await readFile(FILE, "utf8"));
const before = JSON.stringify(data);
let failed = false;
for (const [name, fn] of [["printify", () => syncPrintify(data)], ["caspar", () => checkCaspar()]]) {
  try { await fn(); } catch (e) { failed = true; console.error(`[sync] ${name} failed:`, e.message); }
}
const after = JSON.stringify(data);
if (before === after) log("No changes");
else if (env.DRY_RUN === "true") log("Changes found (dry run, not written)");
else { data.updated = new Date().toISOString().slice(0, 10); await writeFile(FILE, JSON.stringify(data, null, 2) + "\n"); log("products.json updated"); }
process.exit(failed ? 1 : 0);
