"""Builds src/printify-map.json + research/printify-mapping.csv from a Printify products.json dump
(GET /v1/shops/{shop}/products.json). Usage: python3 scripts/build_map.py <printify-products.json> <site products.json> <csv out>"""
import json, sys, csv
pf = {p["id"]: p for p in json.load(open(sys.argv[1]))["data"]}
site = json.load(open(sys.argv[2]))["products"]

# slug -> (printify product id, colour label in Printify variant title, note)
MATCH = {
    "curve-quarter-zip": ("6b16d2359036a054c40c0339", "Brown", "Bellagio Quarter-Zip (cocoa) = Printify 'Monogram Quarter-Zip - Brown'"),
    "monogram-crewneck-desert-dust": ("6b15e5151dc2407ff9079967", "Desert Dust", "Amalfi Crewneck Desert Dust = Printify 'Monogram Crewneck' Desert Dust"),
    "wordmark-cap-espresso": ("6b1716bd2bb5cb4aa4094d6a", "Espresso", "Siena Cap (hidden on site) = Printify 'Wordmark Dad Cap' Espresso"),
    "monogram-cap-ivory": ("6b171bbc14e2ac1d7e09648d", "Ivory", "Lucca Cap (hidden on site) = Printify 'Monogram Dad Cap'; Ivory variant exists but is DISABLED in Printify"),
    "monogram-cap": ("6b1a87fcd547ab7e5e0a64a7", "Ecru", "Cortina Beanie (ivory) = Printify 'ETTORE Cortina Beanie - Ivory' (AS Colour Cuff Beanie, Ecru), Fulfill Engine"),
    "signature-tote-natural": ("6b1a8800a7eec772fe008b64", "Natural", "Firenze Tote (natural) = Printify 'ETTORE Firenze Tote - Natural' (Econscious organic canvas tote), Ink Blot"),
    "cropped-zip-hoodie-coffee": ("6b1a8804d547ab7e5e0a64c8", "Coffee", "Ravello Cropped Zip (coffee) = Printify 'ETTORE Ravello Cropped Zip - Coffee' (Lane Seven relaxed crop zip), Fulfill Engine"),
}
EXTRA_2XL = {"curve-quarter-zip", "monogram-crewneck-desert-dust"}
def size_of(v):
    for part in v["title"].split(" / "):
        if part in ("XS","S","M","L","XL","2XL","3XL","4XL","5XL","One size"): return part
    return None
out, rows = {}, []
for p in site:
    slug = p["slug"]
    sizes = p.get("sizes") or ["One size"]
    if slug in EXTRA_2XL and "2XL" not in sizes: sizes = sizes + ["2XL"]  # not sold on the site yet, but mapped so the worker can fulfil it once the checkout whitelist allows XXL
    m = MATCH.get(slug)
    if not m:
        rows.append([slug, p["name"], p["colour"], " ".join(sizes), "", "", "", "", "", "", "", "no Printify product in shop" + (" (hidden on site)" if p.get("hidden") else "")])
        continue
    pid, colour, note = m
    prod = pf[pid]
    entry = {"supplier": "printify", "product_id": pid, "printify_title": prod["title"], "blueprint_id": prod["blueprint_id"],
             "print_provider_id": prod["print_provider_id"], "note": note, "sizes": {}}
    for s in sizes:
        v = next((v for v in prod["variants"] if colour in v["title"] and size_of(v) == s), None)
        if v:
            entry["sizes"][s] = {"variant_id": v["id"], "variant_title": v["title"], "enabled": v["is_enabled"],
                                 "available": v.get("is_available"), "cost_cents": v["cost"]}
        rows.append([slug, p["name"], p["colour"], s, pid, prod["title"], v["id"] if v else "", v["title"] if v else "",
                     v["is_enabled"] if v else "", v.get("is_available") if v else "", v["cost"] if v else "",
                     note if v else f"size {s} not offered for {colour} in Printify"])
    out[slug] = entry
json.dump({"shop_id": 30049435, "generated_from": "GET /v1/shops/30049435/products.json", "cost_unit": "Printify cost in cents of the shop currency",
           "products": out}, open("src/printify-map.json", "w"), indent=2)
with open(sys.argv[3], "w", newline="") as f:
    w = csv.writer(f); w.writerow(["slug","site_name","site_colour","size","printify_product_id","printify_title","variant_id","variant_title","enabled","available","cost_cents","note"])
    w.writerows(rows)
print(json.dumps({k: {s: (v["variant_id"], v["enabled"], v["available"]) for s, v in e["sizes"].items()} for k, e in out.items()}, indent=1))
