/**
 * ETTORE stock sync core (pure, no I/O)
 * -------------------------------------
 * Applies live Printify stock to products.json data. By design this touches
 * ONLY stock fields: `sold_out_sizes` (and `price` when syncPrices is on).
 * Images, supplier_images, descriptions, names, status, hidden flags and every
 * other field are left exactly as they are. Caspar / Shirtigo products are
 * never touched. Products are never linked, unhidden or re-titled here.
 */

// Fields a sync run is allowed to change. Anything else is a bug and aborts the write.
export const STOCK_FIELDS = ["sold_out_sizes"];
export const PRICE_FIELDS = ["price"];

/** Sold-out sizes for one product: mapped variant missing, unavailable or disabled. */
export function soldOutSizes(product, remoteProduct, sizeMap) {
  return (product.sizes || []).filter((s) => {
    const m = sizeMap[s];
    const v = m && (remoteProduct.variants || []).find((x) => x.id === m.variant_id);
    return !v || v.is_available === false || v.is_enabled === false;
  });
}

/**
 * Mutates `data` in place. Returns { changes: [{slug, field, from, to}], notes: [] }.
 * remote: array of Printify products (as returned by /shops/{id}/products.json).
 * printifyMap: fulfil-worker/src/printify-map.json.
 */
export function applyPrintifyStock(data, remote, printifyMap, { syncPrices = false } = {}) {
  const changes = [];
  const notes = [];
  const byId = new Map((remote || []).map((r) => [r.id, r]));
  for (const p of data.products || []) {
    if (String(p.supplier || "").toLowerCase() !== "printify") continue; // Caspar, Shirtigo: untouched
    const rp = p.supplier_product_id && byId.get(p.supplier_product_id);
    if (!rp) { notes.push(`${p.slug}: Printify product ${p.supplier_product_id || "(no id)"} not found remotely, left unchanged`); continue; }
    const sizeMap = printifyMap?.products?.[p.slug]?.sizes;
    if (!sizeMap) { notes.push(`${p.slug}: no size map, stock left unchanged`); continue; }
    const sold = soldOutSizes(p, rp, sizeMap);
    const before = p.sold_out_sizes ? [...p.sold_out_sizes] : undefined;
    if (sold.length) p.sold_out_sizes = sold; else delete p.sold_out_sizes;
    if (JSON.stringify(before ?? null) !== JSON.stringify(p.sold_out_sizes ?? null)) {
      changes.push({ slug: p.slug, field: "sold_out_sizes", from: before ?? [], to: p.sold_out_sizes ?? [] });
    }
    if (syncPrices) {
      const prices = (rp.variants || []).filter((v) => v.is_enabled).map((v) => v.price).filter(Boolean);
      if (prices.length) {
        const price = Math.min(...prices) / 100; // Printify prices are minor units
        if (price !== p.price) { changes.push({ slug: p.slug, field: "price", from: p.price, to: price }); p.price = price; }
      }
    }
  }
  return { changes, notes };
}

/** Throws if anything other than the allowed fields differs between two products.json objects. */
export function assertOnlyStockChanged(beforeData, afterData, { syncPrices = false } = {}) {
  const allowed = new Set([...STOCK_FIELDS, ...(syncPrices ? PRICE_FIELDS : [])]);
  const bad = [];
  const strip = (o) => { const c = { ...o }; delete c.products; delete c.updated; return JSON.stringify(c); };
  if (strip(beforeData) !== strip(afterData)) bad.push("top-level fields changed");
  const a = beforeData.products || [], b = afterData.products || [];
  if (a.length !== b.length) bad.push(`product count ${a.length} -> ${b.length}`);
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i].slug !== b[i].slug) { bad.push(`order changed at ${i}`); continue; }
    for (const k of new Set([...Object.keys(a[i]), ...Object.keys(b[i])])) {
      if (allowed.has(k)) continue;
      if (JSON.stringify(a[i][k]) !== JSON.stringify(b[i][k])) bad.push(`${a[i].slug}.${k}`);
    }
  }
  if (bad.length) throw new Error("stock sync tried to change non-stock data: " + bad.slice(0, 20).join(", "));
}
