// Generates src/catalog.json from ../products.json (slug -> name, colour, price, image, url, fabric). Run: node scripts/build-catalog.mjs
import fs from "node:fs";
const SITE = "https://ettorehouse.com";
const d = JSON.parse(fs.readFileSync(new URL("../../products.json", import.meta.url), "utf8"));
const out = {};
for (const p of d.products) {
  const img = (p.thumb || p.images?.[0] || "").replace(/\?.*$/, "");
  out[p.slug] = { name: p.name, colour: p.colour || "", price: p.price ?? null, image: img ? SITE + "/" + img : "", url: SITE + "/product/" + p.slug + "/", fabric: (p.details && p.details[0]) || "" };
}
fs.writeFileSync(new URL("../src/catalog.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
console.log(Object.keys(out).length + " products");
