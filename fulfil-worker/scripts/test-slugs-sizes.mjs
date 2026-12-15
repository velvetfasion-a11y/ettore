// Local unit test (no network, no orders): retired slugs resolve to the current slug, and a payment-link
// session whose metadata has a slug but no size gets its size from client_reference_id or the Size field.
// Usage: node scripts/test-slugs-sizes.mjs   (bundles src/index.js with esbuild if available, else uses node directly)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import os from "node:os";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, "..", "src", "index.js");
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "ettore-fulfil-")), "bundle.mjs");
const candidates = ["esbuild", "/mnt/bot/box/.local/lib/node_modules/netlify-cli/node_modules/esbuild/bin/esbuild"];
let bundled = false;
for (const bin of candidates) {
  try { execFileSync(bin, [src, "--bundle", "--format=esm", "--outfile=" + out, "--log-level=error"], { stdio: "ignore" }); bundled = true; break; } catch {}
}
const mod = await import(pathToFileURL(bundled ? out : src).href);
const { itemsFromSession, mapItems, fulfil } = mod;

const OLD = "mono" + "gram";
const RETIRED = {
  "-cap": "cortina-beanie",
  "-zip-jacket-desert-dust": "verona-zip-jacket-desert-dust",
  "-quarter-zip-desert-dust": "como-quarter-zip-desert-dust",
  "-crewneck-natural-raw": "amalfi-crewneck-natural-raw",
  "-hoodie-natural-raw": "milano-hoodie-natural-raw",
  "-crewneck-latte": "amalfi-crewneck-latte",
  "-hoodie-latte": "milano-hoodie-latte",
  "-crewneck-desert-dust": "amalfi-crewneck-desert-dust",
  "-hoodie-desert-dust": "milano-hoodie-desert-dust",
  "-crewneck-heritage-brown": "amalfi-crewneck-heritage-brown",
  "-hoodie-heritage-brown": "milano-hoodie-heritage-brown",
  "-cap-ivory": "lucca-cap-ivory",
};
const results = [];
const check = (name, ok, info) => { results.push(ok); console.log((ok ? "PASS " : "FAIL ") + name + (ok || info === undefined ? "" : "  " + JSON.stringify(info))); };
const sizeField = (v) => [{ key: "size", label: { custom: "Size", type: "custom" }, dropdown: { value: v } }];

// 1) every retired slug resolves to the current slug, from metadata, from metadata.items and from client_reference_id
for (const [suffix, current] of Object.entries(RETIRED)) {
  const old = OLD + suffix;
  const a = itemsFromSession({ metadata: { slug: old, size: "M" } })[0];
  const b = itemsFromSession({ metadata: { items: JSON.stringify([{ slug: old, size: "L", qty: 1 }]) } })[0];
  const c = itemsFromSession({ metadata: {}, client_reference_id: old + "_S" })[0];
  check("retired slug -> " + current, a?.slug === current && b?.slug === current && c?.slug === current, { a, b, c });
}
// current slugs are unchanged
check("current slug unchanged", itemsFromSession({ metadata: { slug: "milano-hoodie-latte", size: "M" } })[0]?.slug === "milano-hoodie-latte");

// 2) size parsing for payment-link sessions (metadata slug copied from the link, no metadata size)
let it = itemsFromSession({ metadata: { brand: "ETTORE", slug: "sorrento-tee-black" }, client_reference_id: "sorrento-tee-black_L", custom_fields: sizeField(null) })[0];
check("metadata slug without size -> size from client_reference_id", it?.size === "L", it);
it = itemsFromSession({ metadata: { brand: "ETTORE", slug: OLD + "-crewneck-desert-dust" }, client_reference_id: OLD + "-crewneck-desert-dust_S" })[0];
check("old payment-link session: retired slug + size from client_reference_id", it?.slug === "amalfi-crewneck-desert-dust" && it?.size === "S", it);
it = itemsFromSession({ metadata: { slug: "sorrento-tee-black" }, client_reference_id: null, custom_fields: sizeField("xl") })[0];
check("metadata slug without size, no client_reference_id -> size from Size field", it?.size === "XL", it);
it = itemsFromSession({ metadata: { slug: "cortina-beanie" }, client_reference_id: "cortina-beanie_one" })[0];
check("one-size piece via client_reference_id _one", it?.size === "One size", it);
it = itemsFromSession({ metadata: { slug: "signature-tote-natural" } })[0];
check("no size anywhere -> One size", it?.size === "One size", it);
it = itemsFromSession({ metadata: { slug: "sorrento-tee-black", size: "M" }, client_reference_id: "sorrento-tee-black_L" })[0];
check("metadata size still wins when present", it?.size === "M", it);

// 3) mapping: an old payment-link order for a Printify piece now maps to a Printify variant
const mapped = mapItems(itemsFromSession({ metadata: { brand: "ETTORE", slug: OLD + "-crewneck-desert-dust" }, client_reference_id: OLD + "-crewneck-desert-dust_S" }));
check("old Amalfi Desert Dust payment-link order maps to Printify", mapped.printify.length === 1 && mapped.unmapped.length === 0, mapped);
const mappedCap = mapItems(itemsFromSession({ metadata: { brand: "ETTORE", slug: OLD + "-cap" }, client_reference_id: "cortina-beanie_one" }));
check("old beanie payment-link order maps to Printify", mappedCap.printify.length === 1 && mappedCap.unmapped.length === 0, mappedCap);

// 4) Caspar/Shirtigo pieces are reported as unmapped (manual ordering), never silently dropped
for (const slug of ["sculpt-shoulder", "pleat-trouser", "wordmark-tee-latte", "signature-sweatpants-latte", "milano-hoodie-latte", "amalfi-crewneck-latte", "verona-zip-jacket-desert-dust", "como-quarter-zip-desert-dust"]) {
  const o = await fulfil({}, { id: "cs_test_manual", metadata: { slug, size: "M", items: JSON.stringify([{ slug, size: "M", qty: 1 }]) } }, { dryRun: true });
  check("not on Printify -> unmapped (manual alert) " + slug, o.items.length === 1 && o.unmapped.length === 1 && !o.order, o.unmapped);
}
const none = await fulfil({}, { id: "cs_test_empty", metadata: {} }, { dryRun: true });
check("session with no readable item -> items empty (webhook alerts)", none.items.length === 0, none.items);

console.log(results.every(Boolean) ? "ALL PASS (" + results.length + ")" : "SOME FAILED " + results.filter((x) => !x).length + "/" + results.length);
process.exit(results.every(Boolean) ? 0 : 1);
