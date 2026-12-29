#!/usr/bin/env node
// Regression test for the stock-only sync (no network): node scripts/test-sync-products.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import assert from "node:assert/strict";
import { applyPrintifyStock, assertOnlyStockChanged } from "./stock-sync-core.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const real = JSON.parse(readFileSync(path.join(ROOT, "products.json"), "utf8"));
const map = JSON.parse(readFileSync(path.join(ROOT, "fulfil-worker/src/printify-map.json"), "utf8"));
let passed = 0;
const ok = (name) => { passed++; console.log("ok -", name); };

// Fake Printify: every mapped variant in stock, with DIFFERENT mockup images than
// products.json holds (this is what used to overwrite supplier_images).
function fakeRemote({ soldOut = {} } = {}) {
  const byId = new Map();
  for (const [slug, m] of Object.entries(map.products)) {
    const r = byId.get(m.product_id) || { id: m.product_id, title: "REMOTE " + m.product_id, visible: false, variants: [],
      images: [{ src: "https://images-api.printify.com/mockup/" + m.product_id + "/999999/1/other.jpg", is_default: true, position: "front" }] };
    for (const [size, v] of Object.entries(m.sizes || {})) {
      r.variants.push({ id: v.variant_id, is_enabled: true, is_available: !(soldOut[slug] || []).includes(size), price: 99900 });
    }
    byId.set(m.product_id, r);
  }
  return [...byId.values()];
}

// 1. All in stock: only sold_out_sizes may change; images and everything else identical.
{
  const before = structuredClone(real), data = structuredClone(real);
  applyPrintifyStock(data, fakeRemote(), map);
  assertOnlyStockChanged(before, data);
  for (let i = 0; i < data.products.length; i++) {
    const a = before.products[i], b = data.products[i];
    for (const k of ["images", "thumb", "thumb2", "supplier_images", "supplier_title", "supplier_visible", "description", "summary", "price", "status", "hidden", "name", "image_alts", "stripe_link"]) {
      assert.deepEqual(b[k], a[k], a.slug + "." + k + " changed");
    }
    if (map.products[b.slug] && String(b.supplier).toLowerCase() === "printify") assert.equal(b.sold_out_sizes, undefined, b.slug + " should be fully in stock");
  }
  ok("full sync keeps images, supplier_images, text, prices, status and hidden flags for all " + data.products.length + " products");
}

// 2. Sold-out sizes are set and cleared correctly, including on the newer products.
{
  const soldOut = { "padova-chore-jacket-black": ["M", "2XL"], "merano-knit-cardigan-birch": ["S"], "livorno-pique-polo-white": ["XL"], "curve-quarter-zip": [] };
  const data = structuredClone(real);
  data.products.find((p) => p.slug === "curve-quarter-zip").sold_out_sizes = ["S"]; // stale flag must clear
  const before = structuredClone(data);
  const { changes } = applyPrintifyStock(data, fakeRemote({ soldOut }), map);
  assertOnlyStockChanged(before, data);
  const get = (s) => data.products.find((p) => p.slug === s);
  assert.deepEqual(get("padova-chore-jacket-black").sold_out_sizes, ["M", "2XL"]);
  assert.deepEqual(get("merano-knit-cardigan-birch").sold_out_sizes, ["S"]);
  assert.deepEqual(get("livorno-pique-polo-white").sold_out_sizes, ["XL"]);
  assert.equal(get("curve-quarter-zip").sold_out_sizes, undefined);
  assert.ok(changes.some((c) => c.slug === "curve-quarter-zip" && c.field === "sold_out_sizes"));
  for (const s of ["padova-chore-jacket-black", "merano-knit-cardigan-birch", "livorno-pique-polo-white"]) {
    assert.deepEqual(get(s).images, before.products.find((p) => p.slug === s).images);
    assert.deepEqual(get(s).supplier_images, before.products.find((p) => p.slug === s).supplier_images);
  }
  ok("sold-out sizes set on Padova/Merano/Livorno and cleared on Bellagio Cocoa, images unchanged");
}

// 3. Caspar/Shirtigo and products missing remotely (retired/hidden) are untouched.
{
  const data = structuredClone(real);
  for (const p of data.products) if (String(p.supplier).toLowerCase() !== "printify") p.sold_out_sizes = ["S"];
  const hidden = data.products.filter((p) => p.hidden);
  for (const p of hidden) p.sold_out_sizes = ["ZZ"];
  const before = structuredClone(data);
  applyPrintifyStock(data, fakeRemote().filter((r) => !hidden.some((h) => h.supplier_product_id === r.id)), map);
  for (const p of data.products) {
    const b = before.products.find((x) => x.slug === p.slug);
    if (String(p.supplier).toLowerCase() !== "printify") assert.deepEqual(p, b, p.slug + " (other maker) changed");
  }
  for (const h of hidden) { const p = data.products.find((x) => x.slug === h.slug); assert.equal(p.hidden, true); assert.deepEqual(p.sold_out_sizes, ["ZZ"]); }
  ok("Caspar/Shirtigo products and retired/hidden pieces untouched (" + hidden.length + " hidden)");
}

// 4. Guard refuses non-stock edits.
{
  const before = structuredClone(real), data = structuredClone(real);
  data.products.find((p) => p.supplier_images).supplier_images = ["https://example.com/x.jpg"];
  assert.throws(() => assertOnlyStockChanged(before, data), /non-stock/);
  const d2 = structuredClone(real); d2.products.find((p) => p.hidden).hidden = false;
  assert.throws(() => assertOnlyStockChanged(before, d2), /non-stock/);
  ok("write guard blocks image and hidden-flag changes");
}
console.log(`\n${passed}/4 passed`);
