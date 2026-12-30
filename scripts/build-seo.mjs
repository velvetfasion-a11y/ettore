#!/usr/bin/env node
// Static SEO build for ETTORE (GitHub Pages).
// Generates a real, crawlable entry file per route (product/<slug>/index.html, collection/men/index.html, ...),
// each with its own <title>, description, canonical, Open Graph tags and JSON-LD, plus sitemap.xml, robots.txt and 404.html.
// The storefront (app.js) routes from the path, so these files only differ in <head> and a small crawlable <main>.
//
//   node scripts/build-seo.mjs          (run after editing products.json or index.html, then commit the output)
//
// index.html is both the template and the home page output: the blocks between the seo / seo-tail / main markers are regenerated.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { ARTICLES, PUBLISHED } from "./journal-data.mjs";

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = (process.env.SITE_URL || "https://ettorehouse.com/").replace(/\/?$/, "/");
const SITE_PATH = new URL(SITE).pathname;
const read = (f) => fs.readFileSync(path.join(DIR, f), "utf8");
const data = JSON.parse(read("products.json"));
const products = data.products.filter((p) => !p.hidden);
const LASTMOD = data.updated || new Date().toISOString().slice(0, 10);
const LEGAL = (() => { const w = {}; vm.runInNewContext(read("legal.js"), { window: w }); return w.ETTORE_LEGAL; })();

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ldJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const abs = (u) => new URL(u, SITE).href;
const kr = (n) => new Intl.NumberFormat("sv-SE").format(n) + " kr";
const clip = (s, n = 158) => { s = s.replace(/\s+/g, " ").trim(); if (s.length <= n) return s; const c = s.slice(0, n - 1); return c.slice(0, c.lastIndexOf(" ")).replace(/[,.;:\s]+$/, "") + "…"; };
const catLabel = (id) => (data.categories.find((c) => c.id === id) || {}).label || id;
const audLabel = (id) => id[0].toUpperCase() + id.slice(1);
const matches = (p, a) => a === "all" || p.audience === a || p.audience === "all";
const OG_DEFAULT = { url: abs("assets/brand/og.jpg"), w: 1200, h: 630, alt: "ETTORE: quiet luxury essentials" };
// first candidate that fits a snippet-friendly length (no mid-sentence ellipsis)
const fit = (...c) => { const t = c.map((x) => x.replace(/\s+/g, " ").trim()); return t.find((x) => x.length <= 158) || clip(t[t.length - 1]); };
const TYPES = [[/perugia/i, "Straight Trouser"], [/merano/i, "Women's Knit Cardigan"], [/livorno/i, "Pique Polo"], [/padova/i, "Chore Jacket"], [/siracusa/i, "Women's Rib Tank"], [/bologna/i, "Organic Jogger"], [/ferrara/i, "Polo Collar Crewneck"], [/ravenna/i, "Fleece Sweatpant"], [/sanremo/i, "Corduroy Cap"], [/viterbo/i, "Women's Garment-Dyed Cropped Tee"], [/tivoli/i, "Women's Boxy Tee"], [/pesaro/i, "Fleece Zip Hoodie"], [/savona/i, "Cotton Twill Cap"], [/arezzo/i, "Super Heavyweight Tee"], [/pistoia/i, "Garment-Dyed Tee"], [/brescia/i, "Cotton Knit Beanie"], [/rimini/i, "Fleece Crewneck Sweatshirt"], [/aosta/i, "Fleece Hoodie"], [/cremona/i, "Organic Cotton Tote Bag"], [/vicenza/i, "Women's Fleece Crewneck"], [/trieste/i, "Three-Quarter Sleeve Raglan Tee"], [/modena/i, "Cotton Pique Mock Neck Tee"], [/urbino/i, "Cotton Henley Tee"], [/pavia/i, "Pocket Tee"], [/bergamo/i, "Organic Cotton Side-Pocket Hoodie"], [/treviso/i, "Garment-Dyed Boxy Tee"], [/parma/i, "Garment-Dyed Long Sleeve Tee"], [/mantova/i, "Organic Cotton Tee"], [/volterra/i, "Organic Cotton Hoodie"], [/ribbed tee/i, "Organic Ribbed-Neck Tee"], [/chiavari/i, "Organic V-Neck Tee"], [/cortona/i, "Organic Cotton Hoodie"], [/gubbio/i, "Organic Cotton Crewneck"], [/pienza/i, "Organic Cotton Tee"], [/fiesole/i, "Organic Cotton Zip Hoodie"], [/rapallo/i, "Organic Cotton Tee"], [/lerici/i, "Heavyweight Cotton Tee"], [/camogli/i, "Organic Rib Baby Tee"], [/procida/i, "Organic Cotton Crewneck"], [/sirmione/i, "Garment-Dyed Zip Hoodie"], [/tropea/i, "Garment-Dyed Sweatpants"], [/sestriere/i, "Fleece Sweatpants"], [/taormina/i, "Heavyweight Cotton Tee"], [/varenna/i, "Organic Long Sleeve"], [/cervinia/i, "Pigment-Dyed Hoodie"], [/ischia/i, "Cotton Bucket Hat"], [/stresa/i, "Organic Cotton Cap"], [/corduroy cap/i, "Cotton Corduroy Cap"], [/shorts/i, "Fleece Sweat Shorts"], [/polo/i, "Organic Cotton Polo"], [/quarter-zip/i, "Quarter-Zip Pullover"], [/sweatpant/i, "Organic Cotton Sweatpants"], [/beanie/i, "Rib-Knit Beanie"], [/tee/i, "Organic Cotton T-Shirt"], [/zip jacket/i, "Zip Jacket"], [/crewneck/i, "Crewneck Sweatshirt"], [/hoodie/i, "Organic Cotton Hoodie"], [/tote/i, "Organic Cotton Tote Bag"]];
const typeFor = (p) => (TYPES.find(([re]) => re.test(p.name)) || [, ""])[1];
// Keep product <title> tags at 68 characters or fewer (search results truncate longer titles).
const TITLE_TYPE_SHORT = { "Women's Garment-Dyed Cropped Tee": "Cropped Tee", "Three-Quarter Sleeve Raglan Tee": "Raglan Tee", "Organic Cotton Side-Pocket Hoodie": "Organic Cotton Hoodie", "Garment-Dyed Long Sleeve Tee": "Relaxed Long Sleeve Tee" };
const titleFor = (p) => { const base = p.name + ", " + p.colour; const t = typeFor(p); const full = base + (t ? " · " + t : "") + " · ETTORE"; if (full.length <= 68 || !t) return full; return base + " · " + (TITLE_TYPE_SHORT[t] || t) + " · ETTORE"; };
const EU = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE"];
const crumbLd = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
const SHIP = "Finished to order, free shipping within the EU.";
// Return policy exactly as the Returns page states it: 14 days, by mail, the customer pays the return shipping (so no fee amount is needed).
const RETURN_POLICY = { "@type": "MerchantReturnPolicy", applicableCountry: EU, returnPolicyCountry: "SE", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: 14,
  returnMethod: "https://schema.org/ReturnByMail", returnFees: "https://schema.org/ReturnFeesCustomerResponsibility", refundType: "https://schema.org/FullRefund", merchantReturnLink: abs("legal/returns/") };

// ---------- routes ----------
const routes = [];
const add = (r) => routes.push({ index: true, type: "website", image: OG_DEFAULT, ld: [], ...r });

add({
  path: "", title: "ETTORE · Quiet luxury kläder i ekologisk bomull",
  desc: "Quiet luxury kläder för dam och herr i ekologisk bomull: hoodies, sweatshirts, polotröjor och mjukisbyxor. Quiet luxury essentials. Fri frakt inom EU.",
  main: () => mainList("ETTORE", "Quiet, considered essentials, finished to order.", products, [["collection/men/", "Men"], ["collection/women/", "Women"], ["collection/", "The collection"], ["lookbook/", "Lookbook"], ["house/", "The house"], ["journal/", "Journal"]]) + "<section aria-label=\"ETTORE campaign\"><img src=\"assets/editorial/campaign-travertine.jpg\" alt=\"ETTORE campaign: a woman in an espresso quarter-zip and ivory sweatpants beside a man in an ivory polo and sand trousers, against a travertine wall\" width=\"1122\" height=\"1402\" loading=\"lazy\"><img src=\"assets/editorial/campaign-signature.jpg\" alt=\"ETTORE campaign, The Signature Collection: a woman in a natural raw crewneck seated beside a man in a desert dust tee\" width=\"1122\" height=\"1402\" loading=\"lazy\"></section>",
  preload: "assets/editorial/worn-men-positano-tee.jpg", // the Men photograph is the first image in the home screen (the hero has no product image)
});

const collDesc = (label, n) => fit(label + " from ETTORE: " + n + " considered " + (n === 1 ? "piece" : "pieces") + " in quiet colours, finished to order, with free shipping within the EU.", label + " from ETTORE: " + n + " pieces in quiet colours. Free shipping within the EU.");
const COLL_TITLES = { "": "Quiet luxury kläder · Hoodies, sweatpants, tees", men: "Quiet luxury kläder för herr · Men’s essentials", women: "Quiet luxury kläder för dam · Women’s essentials", tops: "Hoodies, sweatshirts, tees · Tröjor i ekologisk bomull", bottoms: "Mjukisbyxor i ekologisk bomull · Sweatpants", accessories: "Mössa, keps, tygkasse · Beanie, cap, tote" };
const COLL_DESCS = {
  "": "Quiet luxury kläder för dam och herr i ekologisk bomull: hoodies, sweatshirts, tees och mjukisbyxor. Fri frakt inom EU, tillverkade på beställning.",
  men: "Quiet luxury kläder för herr: hoodies, sweatshirts, tees, quarter-zip och mjukisbyxor i ekologisk bomull. Lugn palett, fri frakt inom EU.",
  women: "Quiet luxury kläder för dam: polotröja, quarter-zip, mjukisbyxor och hoodies i mjuk bomull. Ivory, cocoa och latte. Fri frakt inom EU.",
  tops: "Hoodies, sweatshirts, tees, polotröjor och quarter-zip i ekologisk bomull, i latte, desert dust och natural raw. Fri frakt inom EU.",
  bottoms: "Mjukisbyxor i borstad ekologisk bomull, 350 g/m², i ivory och latte. Quiet luxury sweatpants för dam och herr. Fri frakt inom EU.",
  accessories: "Mössa, keps och tygkasse: Cortina Beanie, Bormio Corduroy Cap och Firenze Tote. Quiet luxury accessoarer, fri frakt inom EU.",
};
const collLd = (title, p, list) => {
  const prices = list.map((x) => x.price).filter(Boolean);
  return [
    crumbLd([["ETTORE", SITE], [title, abs(p)]]),
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title + " · ETTORE", url: abs(p), isPartOf: { "@type": "WebSite", name: "ETTORE", url: SITE },
      ...(prices.length ? { offers: { "@type": "AggregateOffer", priceCurrency: "SEK", lowPrice: String(Math.min(...prices)), highPrice: String(Math.max(...prices)), offerCount: String(prices.length) } } : {}),
      mainEntity: { "@type": "ItemList", numberOfItems: list.length, itemListElement: list.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: abs("product/" + x.slug + "/"), name: x.name + ", " + x.colour, ...(x.images && x.images[0] ? { image: abs(x.images[0]) } : {}) })) } },
  ];
};
function addCollection(p, audience, cat, indexable) {
  const list = products.filter((x) => matches(x, audience) && (!cat || x.category === cat));
  if (!list.length) return;
  const h1 = cat ? catLabel(cat) : audience === "all" ? "The Collection" : audLabel(audience);
  const label = cat ? catLabel(cat) : audience === "all" ? "The full collection" : audLabel(audience);
  add({
    path: p, index: indexable,
    title: COLL_TITLES[cat || (audience !== "all" ? audience : "")] + " · ETTORE",
    desc: (COLL_DESCS[cat || (audience !== "all" ? audience : "")] && !(cat && audience !== "all")) ? COLL_DESCS[cat || (audience !== "all" ? audience : "")] : collDesc(cat && audience !== "all" ? audLabel(audience) + " " + catLabel(cat).toLowerCase() : label, list.length),
    ld: collLd(h1, p, list),
    image: list[0].images[0] ? { url: abs(list[0].images[0]), w: 1200, h: 1600, alt: "ETTORE " + list[0].name + " in " + list[0].colour } : OG_DEFAULT,
    main: () => mainList(h1, "Considered essentials, finished to order.", list, [["collection/", "The collection"], ["collection/men/", "Men"], ["collection/women/", "Women"]]),
  });
}
addCollection("collection/", "all", null, true);
for (const a of (data.audiences || []).filter((x) => x.id !== "all")) addCollection("collection/" + a.id + "/", a.id, null, true);
for (const c of data.categories) addCollection("collection/" + c.id + "/", "all", c.id, true);
for (const a of (data.audiences || []).filter((x) => x.id !== "all")) for (const c of data.categories) addCollection("collection/" + a.id + "/" + c.id + "/", a.id, c.id, false);

function mainList(h1, intro, list, links) {
  return "<h1>" + esc(h1) + "</h1><p>" + esc(intro) + "</p>" +
    "<nav aria-label=\"Shop\">" + links.map(([h, t]) => "<a href=\"" + h + "\">" + esc(t) + "</a>").join(" · ") + "</nav>" +
    "<ul>" + list.map((p) => "<li><a href=\"product/" + esc(p.slug) + "/\"><img src=\"" + esc(p.thumb || p.images[0]) + "\" alt=\"" + esc("ETTORE " + p.name + " in " + p.colour) + "\" width=\"150\" height=\"188\" loading=\"lazy\"><span>" + esc(p.name + ", " + p.colour) + (p.price ? " · " + esc(kr(p.price)) : "") + "</span></a></li>").join("") + "</ul>";
}

add({
  path: "lookbook/", title: "Lookbook · ETTORE",
  desc: "The ETTORE lookbook: five ways to wear the collection. Every piece shown is in the shop.", ld: [crumbLd([["ETTORE", SITE], ["Lookbook", abs("lookbook/")]])],
  main: () => "<h1>Lookbook</h1><p>Five ways to wear the collection. Every piece shown is in the shop.</p><p><a href=\"collection/\">Shop the collection</a></p>" + "<img src=\"assets/editorial/campaign-travertine.jpg\" alt=\"ETTORE campaign: a woman in an espresso quarter-zip and ivory sweatpants beside a man in an ivory polo and sand trousers, against a travertine wall\" width=\"1122\" height=\"1402\" loading=\"lazy\"><img src=\"assets/editorial/campaign-signature.jpg\" alt=\"ETTORE campaign, The Signature Collection: a woman in a natural raw crewneck seated beside a man in a desert dust tee\" width=\"1122\" height=\"1402\" loading=\"lazy\">",
});
add({
  path: "house/", title: "The house · ETTORE",
  desc: "ETTORE is a small label from Sweden built on one idea: well-cut essentials in a quiet palette, marked with the ETTORE logo. Finished to order, never in excess.", ld: [crumbLd([["ETTORE", SITE], ["The house", abs("house/")]])],
  main: () => "<h1>A uniform for modern icons.</h1><p>ETTORE is a small label from Sweden built on a single idea: well-cut essentials in a quiet palette, marked with the ETTORE logo. Two E’s, set back to back.</p><p><a href=\"collection/\">Shop the collection</a> · <a href=\"care/\">Client care</a></p>",
});
add({
  path: "care/", title: "Client care · ETTORE",
  desc: "ETTORE client care: write to us, and read how a piece travels, how to return it and how to look after it.", ld: [crumbLd([["ETTORE", SITE], ["Client care", abs("care/")]])],
  main: () => "<h1>Client care</h1><p>Write to us, or read how a piece travels and how to look after it.</p><p><a href=\"legal/returns/\">Returns &amp; withdrawal</a> · <a href=\"legal/terms/\">Terms of sale</a> · <a href=\"legal/privacy/\">Privacy</a></p>",
});
for (const [id, pg] of Object.entries(LEGAL.pages)) {
  add({
    path: "legal/" + id + "/", title: pg.title + " · ETTORE",
    desc: clip("ETTORE " + pg.title.toLowerCase() + ". " + (pg.intro || "")),
    ld: [crumbLd([["ETTORE", SITE], ["Client care", abs("care/")], [pg.title, abs("legal/" + id + "/")]])],
    main: () => "<h1>" + esc(pg.title) + "</h1><p>" + esc(pg.intro || "") + "</p>",
  });
}
add({ path: "archive/", title: "The archive · ETTORE", desc: "The ETTORE archive.", index: false, main: () => "<h1>The archive</h1><p><a href=\"collection/\">Shop the collection</a></p>" });
add({ path: "thanks/", title: "Thank you · ETTORE", desc: "Thank you for your order.", index: false, main: () => "<h1>Thank you</h1>" });
add({ path: "checkout/bag/", title: "Checkout · ETTORE", desc: "Secure checkout.", index: false, main: () => "<h1>Checkout</h1>" });

for (const p of products) {
  const url = abs("product/" + p.slug + "/");
  const images = (p.images && p.images.length ? p.images : [p.thumb]).filter(Boolean);
  const crumbFirst = p.audience === "men" ? ["Men", "collection/men/"] : p.audience === "women" ? ["Women", "collection/women/"] : ["Collection", "collection/"];
  const summary = p.summary || p.description || "";
  const buyable = Boolean(p.price) && p.status !== "coming-soon";
  const allSoldOut = Array.isArray(p.sizes) && p.sizes.length > 0 && Array.isArray(p.sold_out_sizes) && p.sizes.every((s) => p.sold_out_sizes.includes(s));
  const ld = [{
    "@context": "https://schema.org", "@type": "Product",
    name: p.name + ", " + p.colour, sku: p.slug, mpn: p.slug, color: p.colour, category: "Apparel > " + catLabel(p.category), description: summary, url,
    image: images.map(abs), brand: { "@type": "Brand", name: "ETTORE" },
    audience: { "@type": "PeopleAudience", suggestedGender: p.audience === "women" ? "female" : p.audience === "men" ? "male" : "unisex" },
    ...(p.price ? { offers: {
      "@type": "Offer", url, priceCurrency: p.currency || "SEK", price: String(p.price),
      availability: !buyable ? "https://schema.org/PreOrder" : allSoldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: LEGAL.SELLER.name },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "SEK" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: EU },
        deliveryTime: { "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 7, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 7, unitCode: "DAY" } },
      },
      hasMerchantReturnPolicy: RETURN_POLICY,
    } } : {}),
  }, crumbLd([["ETTORE", SITE], crumbFirst.length ? [crumbFirst[0], abs(crumbFirst[1])] : null, [p.name + ", " + p.colour, url]].filter(Boolean))];
  add({
    path: "product/" + p.slug + "/", title: titleFor(p),
    desc: (() => {
      const base = fit(summary + (p.price ? " " + kr(p.price) + ". " : " ") + SHIP, summary + (p.price ? " " + kr(p.price) + ". " : " ") + "Free shipping in the EU.", summary + (p.price ? " " + kr(p.price) + "." : ""), summary);
      if (p.colour && !base.toLowerCase().includes(p.colour.toLowerCase())) return clip(p.name + " in " + p.colour + ". " + summary);
      return base;
    })(),
    type: "product", price: p.price, image: { url: abs(images[0]), w: 1200, h: 1600, alt: "ETTORE " + p.name + " in " + p.colour }, images, ld,
    main: () => "<article><h1>" + esc(p.name + ", " + p.colour) + "</h1><img src=\"" + esc(images[0]) + "\" alt=\"" + esc("ETTORE " + p.name + " in " + p.colour) + "\" width=\"480\" height=\"600\">" +
      "<p>" + esc(summary) + "</p>" + (p.price ? "<p>" + esc(kr(p.price)) + " · free shipping within the EU</p>" : "") +
      ((p.details || []).length ? "<ul>" + p.details.map((d) => "<li>" + esc(d) + "</li>").join("") + "</ul>" : "") +
      "<p><a href=\"" + crumbFirst[1] + "\">" + esc(crumbFirst[0]) + "</a> · <a href=\"collection/\">The collection</a></p></article>",
  });
}

// ---------- journal ----------
const byProduct = Object.fromEntries(products.map((p) => [p.slug, p]));
const artBySlug = Object.fromEntries(ARTICLES.map((a) => [a.slug, a]));
const TOKEN = /\{\{(p|c):([^|}]+)\|([^}]+)\}\}/g;
const inline = (t) => esc(t).replace(/\{\{(p|c):([^|}]+)\|([^}]+)\}\}/g, (m, k, target, text) => {
  if (k === "p") { if (!byProduct[target]) throw new Error("journal: unknown product " + target); return "<a href=\"product/" + target + "/\">" + text + "</a>"; }
  return "<a href=\"" + target + "\">" + text + "</a>";
});
const plain = (t) => t.replace(TOKEN, (m, k, target, text) => text);
for (const a of ARTICLES) {
  for (const sl of a.products) if (!byProduct[sl]) throw new Error("journal: unknown product " + sl);
  for (const sl of a.related) if (!artBySlug[sl]) throw new Error("journal: unknown related " + sl);
  for (const im of [a.hero, ...a.sections.map((s) => s.fig).filter(Boolean)]) if (!fs.existsSync(path.join(DIR, im.src))) throw new Error("journal: missing image " + im.src);
  a.text = [a.lede, ...a.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || [])])].map(plain).join(" ");
  a.minutes = Math.max(2, Math.round(a.text.split(/\s+/).length / 210));
  for (const m of JSON.stringify(a).matchAll(TOKEN)) if (m[1] === "c" && !routes.some((r) => r.path === m[2]) && !/^journal\//.test(m[2])) throw new Error("journal: unknown path " + m[2]);
  if (new RegExp("embroider|chapter|coming soon|" + "mono" + "gram", "i").test(a.text + a.title + a.desc)) throw new Error("journal: banned wording in " + a.slug);
}
const pubOf = (a) => a.published || PUBLISHED;
const LABELS = { en: { journal: "Journal", read: "min read", by: "By ETTORE", pieces: "The pieces in this article", more: "Keep reading", all: "All journal articles", locale: "en-GB" }, sv: { journal: "Journal", read: "min läsning", by: "Av ETTORE", pieces: "Plaggen i artikeln", more: "Läs vidare", all: "Alla artiklar i journalen", locale: "sv-SE" } };
const labelsOf = (a) => LABELS[a.lang || "en"];
const longDate = (d, loc = "en-GB") => new Date(d + "T12:00:00Z").toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const productCard = (p) => "<li><a href=\"product/" + esc(p.slug) + "/\"><img src=\"" + esc(p.thumb || p.images[0]) + "\" alt=\"" + esc("ETTORE " + p.name + " in " + p.colour) + "\" width=\"300\" height=\"375\" loading=\"lazy\" decoding=\"async\"><span class=\"jr-card-name\">" + esc(p.name) + "</span><span class=\"jr-card-meta\">" + esc(p.colour + (p.price ? " · " + kr(p.price) : "")) + "</span></a></li>";
const crumbs = (items) => "<nav class=\"jr-crumbs\" aria-label=\"Breadcrumb\">" + items.map(([h, t]) => h ? "<a href=\"" + h + "\">" + esc(t) + "</a>" : "<span aria-current=\"page\">" + esc(t) + "</span>").join("<i aria-hidden=\"true\">/</i>") + "</nav>";
// Additional invitations to The ETTORE Archive on related Journal articles.
const archiveStories = {
  "what-to-wear-winter-weekend-cortina": "<aside class=\"jr-archive-story\" aria-label=\"The ETTORE Archive\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:24px;align-items:center;max-width:760px;margin:4rem auto 0;padding:24px;background:#fff;border-top:1px solid #ddd;border-bottom:1px solid #ddd;box-sizing:border-box\"><img src=\"dossier/assets/cafe-chair-bag.jpg\" alt=\"An ivory linen garment bag on a café chair beside a window\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\" style=\"display:block;width:220px;max-width:100%;aspect-ratio:4/5!important;height:auto!important;max-height:none!important;object-fit:contain!important;object-position:center;transform:none;justify-self:center\"><div><p style=\"font-size:11px;letter-spacing:.2em;text-transform:uppercase;margin:0 0 12px\">The ETTORE Archive · A fiction by ETTORE</p><h2 style=\"font-family:var(--serif,Georgia,serif);font-size:clamp(28px,4vw,38px);font-weight:400;line-height:1.12;margin:0 0 14px\">Cortina, off-season.</h2><p style=\"font-size:15px;line-height:1.7;margin:0 0 18px\">The lifts were closed. E. had bought a lift ticket anyway. Follow the trail from an unmarked garment bag in Stockholm to fresh snow in Cortina, and open each file with the clue hidden in the one before.</p><a href=\"dossier/?utm_source=journal&amp;utm_medium=editorial&amp;utm_campaign=archive_leak&amp;utm_content=what-to-wear-winter-weekend-cortina\" style=\"color:inherit;font-size:12px;letter-spacing:.14em;text-transform:uppercase;text-decoration:underline;text-underline-offset:6px\">Open the Archive</a></div></aside>",
  "how-to-care-for-knitwear-and-sweatshirts": "<aside class=\"jr-archive-story\" aria-label=\"The ETTORE Archive\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:24px;align-items:center;max-width:760px;margin:4rem auto 0;padding:24px;background:#fff;border-top:1px solid #ddd;border-bottom:1px solid #ddd;box-sizing:border-box\"><img src=\"dossier/assets/cafe-chair-bag.jpg\" alt=\"An ivory linen garment bag on a café chair beside a window\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\" style=\"display:block;width:100%;max-width:220px;aspect-ratio:auto;height:auto;object-fit:contain;justify-self:center\"><div><p style=\"font-size:11px;letter-spacing:.2em;text-transform:uppercase;margin:0 0 12px\">The ETTORE Archive · A fiction by ETTORE</p><h2 style=\"font-family:var(--serif,Georgia,serif);font-size:clamp(28px,4vw,38px);font-weight:400;line-height:1.12;margin:0 0 14px\">“You are folding them wrong.”</h2><p style=\"font-size:15px;line-height:1.7;margin:0 0 18px\">An unmarked garment bag was left on a café chair in Stockholm. Inside, the Archive found a hoodie, a hotel folio and the beginning of a very particular mystery. Watch, examine the evidence and decide who Ettore is.</p><a href=\"dossier/?utm_source=journal&amp;utm_medium=editorial&amp;utm_campaign=archive_leak&amp;utm_content=how-to-care-for-knitwear-and-sweatshirts\" style=\"color:inherit;font-size:12px;letter-spacing:.14em;text-transform:uppercase;text-decoration:underline;text-underline-offset:6px\">Open the Archive</a></div></aside>",
  "quiet-luxury-accessories-caps-beanies-and-totes": "<aside class=\"jr-archive-story\" aria-label=\"The ETTORE Archive\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:24px;align-items:center;max-width:760px;margin:4rem auto 0;padding:24px;background:#fff;border-top:1px solid #ddd;border-bottom:1px solid #ddd;box-sizing:border-box\"><img src=\"dossier/assets/cafe-chair-bag.jpg\" alt=\"An ivory linen garment bag on a café chair beside a window\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\" style=\"display:block;width:100%;max-width:220px;aspect-ratio:auto;height:auto;object-fit:contain;justify-self:center\"><div><p style=\"font-size:11px;letter-spacing:.2em;text-transform:uppercase;margin:0 0 12px\">The ETTORE Archive · A fiction by ETTORE</p><h2 style=\"font-family:var(--serif,Georgia,serif);font-size:clamp(28px,4vw,38px);font-weight:400;line-height:1.12;margin:0 0 14px\">Someone left a bag at table four.</h2><p style=\"font-size:15px;line-height:1.7;margin:0 0 18px\">No name. No note. Only a leather luggage tag with a single instruction. The ETTORE Archive follows that bag from Stockholm to Verona and Cortina through six interactive files.</p><a href=\"dossier/?utm_source=journal&amp;utm_medium=editorial&amp;utm_campaign=archive_leak&amp;utm_content=quiet-luxury-accessories-caps-beanies-and-totes\" style=\"color:inherit;font-size:12px;letter-spacing:.14em;text-transform:uppercase;text-decoration:underline;text-underline-offset:6px\">Open the Archive</a></div></aside>",
  "straight-cotton-twill-trousers-fine-knit-cardigans-and-pique-polos": "<aside class=\"jr-archive-story\" aria-label=\"The ETTORE Archive\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:24px;align-items:center;max-width:760px;margin:4rem auto 0;padding:24px;background:#fff;border-top:1px solid #ddd;border-bottom:1px solid #ddd;box-sizing:border-box\"><img src=\"dossier/assets/cafe-chair-bag.jpg\" alt=\"An ivory linen garment bag on a café chair beside a window\" width=\"720\" height=\"1280\" loading=\"lazy\" decoding=\"async\" style=\"display:block;width:100%;max-width:220px;aspect-ratio:auto;height:auto;object-fit:contain;justify-self:center\"><div><p style=\"font-size:11px;letter-spacing:.2em;text-transform:uppercase;margin:0 0 12px\">The ETTORE Archive · A fiction by ETTORE</p><h2 style=\"font-family:var(--serif,Georgia,serif);font-size:clamp(28px,4vw,38px);font-weight:400;line-height:1.12;margin:0 0 14px\">Margot returns everything.</h2><p style=\"font-size:15px;line-height:1.7;margin:0 0 18px\">Umbrellas, compliments and, once, a chair she was sitting on. Meet Margot in The ETTORE Archive, where a second garment bag raises a question: who is Ettore?</p><a href=\"dossier/?utm_source=journal&amp;utm_medium=editorial&amp;utm_campaign=archive_leak&amp;utm_content=straight-cotton-twill-trousers-fine-knit-cardigans-and-pique-polos\" style=\"color:inherit;font-size:12px;letter-spacing:.14em;text-transform:uppercase;text-decoration:underline;text-underline-offset:6px\">Open the Archive</a></div></aside>"
};
const articleHtml = (a, L = labelsOf(a)) => "<div class=\"jr\" data-journal=\"article\"><article class=\"jr-article\">" +
  crumbs([["./", "ETTORE"], ["journal/", L.journal], [null, a.title]]) +
  "<header class=\"jr-head\"><p class=\"eyebrow\">" + L.journal + "</p><h1>" + esc(a.title) + "</h1><p class=\"jr-lede\">" + esc(a.lede) + "</p>" +
  "<p class=\"jr-meta\"><time datetime=\"" + pubOf(a) + "\">" + longDate(pubOf(a), L.locale) + "</time> · " + a.minutes + " " + L.read + " · " + L.by + "</p></header>" +
  "<figure class=\"jr-hero\"><img src=\"" + esc(a.hero.src) + "\" alt=\"" + esc(a.hero.alt) + "\" width=\"" + a.hero.w + "\" height=\"" + a.hero.h + "\" fetchpriority=\"high\" decoding=\"async\"></figure>" +
  "<div class=\"jr-body\">" + a.sections.map((s) => "<section><h2>" + esc(s.h) + "</h2>" + (s.fig ? "<figure class=\"jr-fig\"><img src=\"" + esc(s.fig.src) + "\" alt=\"" + esc(s.fig.alt) + "\" width=\"" + s.fig.w + "\" height=\"" + s.fig.h + "\" loading=\"lazy\" decoding=\"async\"></figure>" : "") + (s.p || []).map((t) => "<p>" + inline(t) + "</p>").join("") + (s.list ? "<ul>" + s.list.map((t) => "<li>" + inline(t) + "</li>").join("") + "</ul>" : "") + "</section>").join("") + "</div>" +
  (archiveStories[a.slug] || "") + "<aside class=\"jr-shop\" aria-labelledby=\"jr-shop-h\"><h2 id=\"jr-shop-h\">" + L.pieces + "</h2><ul class=\"jr-cards\">" + a.products.map((s) => productCard(byProduct[s])).join("") + "</ul></aside>" +
  "<nav class=\"jr-more\" aria-label=\"More from the journal\"><h2>" + L.more + "</h2><ul>" + a.related.map((s) => "<li><a href=\"journal/" + s + "/\">" + esc(artBySlug[s].title) + "</a></li>").join("") + "<li><a href=\"journal/\">" + L.all + "</a></li></ul></nav>" +
  "</article></div>";
const indexHtml = () => "<div class=\"jr\" data-journal=\"index\"><section class=\"jr-index\">" +
  crumbs([["./", "ETTORE"], [null, "Journal"]]) +
  "<header class=\"jr-head\"><p class=\"eyebrow\">ETTORE</p><h1>The Journal</h1><p class=\"jr-lede\">Guides on how to wear, build and look after a quiet wardrobe.</p></header>" +
  "<ul class=\"jr-list\">" + ARTICLES.map((a) => "<li><a href=\"journal/" + a.slug + "/\"><span class=\"jr-thumb\"><img src=\"" + esc(a.hero.src) + "\" alt=\"" + esc(a.hero.alt) + "\" width=\"" + a.hero.w + "\" height=\"" + a.hero.h + "\" loading=\"lazy\" decoding=\"async\"></span><span class=\"jr-item-title\">" + esc(a.title) + "</span><span class=\"jr-item-desc\">" + esc(a.desc) + "</span><span class=\"jr-item-meta\">" + a.minutes + " " + labelsOf(a).read + "</span></a></li>").join("") + "</ul>" +
  "<p class=\"jr-shoplink\"><a href=\"collection/\">Shop the collection</a></p>" +
  // One quiet link to the interactive fiction at /dossier/ (a hand-built static page, not generated here).
  "<p class=\"jr-archive\" style=\"text-align:center;margin:1.6rem 0 0;font-size:12px;letter-spacing:.16em;text-transform:uppercase\"><a href=\"dossier/\" style=\"color:inherit;opacity:.72\">The ETTORE Archive · a fiction by ETTORE</a></p></section></div>";
const orgRef = { "@type": "Organization", name: "ETTORE", url: SITE, logo: { "@type": "ImageObject", url: abs("assets/brand/favicon.png") } };
add({
  path: "journal/", title: "The Journal · Style and care guides · ETTORE", type: "website",
  desc: "The ETTORE Journal: guides to quiet luxury clothing, old money kläder, heavyweight hoodies, styling ETTORE, neutral colours and caring for knitwear.",
  image: { url: abs(ARTICLES[0].hero.src), w: ARTICLES[0].hero.w, h: ARTICLES[0].hero.h, alt: ARTICLES[0].hero.alt }, lastmod: ARTICLES.map(pubOf).sort().pop(),
  ld: [crumbLd([["ETTORE", SITE], ["Journal", abs("journal/")]]),
    { "@context": "https://schema.org", "@type": "CollectionPage", name: "The Journal · ETTORE", url: abs("journal/"), isPartOf: { "@type": "WebSite", name: "ETTORE", url: SITE },
      mainEntity: { "@type": "ItemList", numberOfItems: ARTICLES.length, itemListElement: ARTICLES.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: abs("journal/" + a.slug + "/"), name: a.title })) } }],
  main: indexHtml,
});
for (const a of ARTICLES) {
  const url = abs("journal/" + a.slug + "/");
  add({
    path: "journal/" + a.slug + "/", title: (a.seoTitle || a.title) + " · ETTORE", type: "article", desc: a.desc, published: pubOf(a), lastmod: pubOf(a), lang: a.lang || "en",
    image: { url: abs(a.hero.src), w: a.hero.w, h: a.hero.h, alt: a.hero.alt }, images: [a.hero, ...a.sections.map((s) => s.fig).filter(Boolean)].map((im) => im.src),
    ld: [crumbLd([["ETTORE", SITE], ["Journal", abs("journal/")], [a.title, url]]),
      { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.desc, url, mainEntityOfPage: url, image: [a.hero, ...a.sections.map((s) => s.fig).filter(Boolean)].map((im) => abs(im.src)),
        datePublished: pubOf(a), dateModified: pubOf(a), inLanguage: a.lang || "en", author: orgRef, publisher: orgRef, wordCount: a.text.split(/\s+/).length,
        about: a.products.map((s) => ({ "@type": "Product", name: byProduct[s].name + ", " + byProduct[s].colour, url: abs("product/" + s + "/") })) }],
    main: () => articleHtml(a),
  });
}
// link data for the product pages (app.js reads window.ETTORE_JOURNAL)
fs.writeFileSync(path.join(DIR, "journal-links.js"), "window.ETTORE_JOURNAL=" + JSON.stringify(ARTICLES.map((a) => ({ slug: a.slug, title: a.title, products: a.products }))) + ";\n");

// ---------- templating ----------
const tpl = read("index.html");
const SEO_RE = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const TAIL_RE = /<!--seo-tail:start-->[\s\S]*?<!--seo-tail:end-->/;
const MAIN_RE = /<main id="main" tabindex="-1">[\s\S]*?<\/main>/;
const BASE_RE = /<base href="[^"]*">/;
for (const re of [SEO_RE, TAIL_RE, MAIN_RE, BASE_RE]) if (!re.test(tpl)) throw new Error("index.html is missing a template marker: " + re);

const ORG = { "@context": "https://schema.org", "@type": "Organization", "@id": SITE + "#organization", name: "ETTORE", alternateName: ["ETTORE House", "ettorehouse.com"], legalName: LEGAL.SELLER.name, url: SITE,
  logo: { "@type": "ImageObject", url: abs("assets/brand/favicon.png"), width: 256, height: 256 }, image: abs("assets/brand/og.jpg"),
  description: "ETTORE is a small Swedish label of quiet luxury essentials in organic cotton, finished to order.", email: LEGAL.SELLER.email,
  address: { "@type": "PostalAddress", addressLocality: LEGAL.SELLER.city, addressCountry: "SE" },
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: LEGAL.SELLER.email, availableLanguage: ["English", "Swedish"], areaServed: EU }, hasMerchantReturnPolicy: RETURN_POLICY };
const WEBSITE = { "@context": "https://schema.org", "@type": "WebSite", "@id": SITE + "#website", name: "ETTORE", alternateName: ["ETTORE House", "ettorehouse.com"], url: SITE, inLanguage: "en", publisher: { "@id": SITE + "#organization" } };
const meta = (k, v, attr = "name") => "<meta " + attr + "=\"" + k + "\" content=\"" + esc(v) + "\">";

function render(r, { base, canonical = true, robots, mainHtml = true } = {}) {
  const url = abs(r.path);
  const img = r.image || OG_DEFAULT;
  const robotsVal = robots || (r.index ? "index,follow,max-image-preview:large" : "noindex,follow");
  const seo = [
    "<!--seo:start-->",
    "<title>" + esc(r.title) + "</title>",
    meta("description", r.desc),
    meta("robots", robotsVal),
    meta("theme-color", "#FFFFFF"),
    canonical ? "<link rel=\"canonical\" href=\"" + esc(url) + "\">" : "",
    meta("og:title", r.title, "property"),
    meta("og:description", r.desc, "property"),
    meta("og:type", r.type === "product" ? "product" : r.type === "article" ? "article" : "website", "property"),
    meta("og:site_name", "ETTORE", "property"),
    meta("og:locale", r.lang === "sv" ? "sv_SE" : "en_GB", "property"),
    meta("og:url", url, "property"),
    meta("og:image", img.url, "property"),
    img.w ? meta("og:image:width", String(img.w), "property") + meta("og:image:height", String(img.h), "property") : "",
    img.alt ? meta("og:image:alt", img.alt, "property") : "",
    r.type === "article" ? meta("article:published_time", r.published, "property") + meta("article:modified_time", r.published, "property") + meta("article:author", "ETTORE", "property") : "",
    r.type === "product" && r.price ? meta("product:price:amount", String(r.price), "property") + meta("product:price:currency", "SEK", "property") : "",
    meta("twitter:card", "summary_large_image"),
    meta("twitter:title", r.title),
    meta("twitter:description", r.desc),
    meta("twitter:image", img.url),
    img.alt ? meta("twitter:image:alt", img.alt) : "",
    "<!--seo:end-->",
  ].filter(Boolean).join("\n");
  const tail = [
    "<!--seo-tail:start-->",
    r.preload ? "<link rel=\"preload\" as=\"image\" href=\"" + esc(r.preload) + "\" fetchpriority=\"high\">" : "",
    "<script type=\"application/ld+json\">" + ldJson(ORG) + "</script>",
    r.path === "" ? "<script type=\"application/ld+json\">" + ldJson(WEBSITE) + "</script>" : "",
    ...r.ld.map((o, i) => "<script type=\"application/ld+json\"" + (o["@type"] === "Product" ? " id=\"ld-product\"" : "") + ">" + ldJson(o) + "</script>"),
    "<!--seo-tail:end-->",
  ].filter(Boolean).join("\n");
  return tpl
    .replace(/<html lang="[^"]*">/, () => "<html lang=\"" + (r.lang || "en") + "\">")
    .replace(BASE_RE, () => "<base href=\"" + base + "\">")
    .replace(SEO_RE, () => seo)
    .replace(TAIL_RE, () => tail)
    .replace(MAIN_RE, () => "<main id=\"main\" tabindex=\"-1\">" + (mainHtml && r.main ? r.main() : "") + "</main>");
}

const outFile = (p) => path.join(DIR, p, "index.html");
const GENERATED_DIRS = ["product", "collection", "legal", "lookbook", "house", "care", "archive", "thanks", "checkout", "journal"];
for (const d of GENERATED_DIRS) fs.rmSync(path.join(DIR, d), { recursive: true, force: true });
for (const r of routes) {
  const depth = r.path.split("/").filter(Boolean).length;
  const html = render(r, { base: depth ? "../".repeat(depth) : "./" });
  fs.mkdirSync(path.dirname(outFile(r.path)), { recursive: true });
  fs.writeFileSync(outFile(r.path), html);
}
// 404.html: the same shell, so dynamic paths (checkout/<piece>/<size>) and unknown URLs still open the storefront.
fs.writeFileSync(path.join(DIR, "404.html"), render({ path: "", title: "ETTORE", desc: "ETTORE", index: false, ld: [], image: OG_DEFAULT }, { base: SITE_PATH, canonical: false, mainHtml: false }));

// ---------- sitemap + robots ----------
const indexable = routes.filter((r) => r.index);
const sm = ["<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">"];
for (const r of indexable) {
  sm.push("  <url><loc>" + esc(abs(r.path)) + "</loc><lastmod>" + (r.lastmod || LASTMOD) + "</lastmod>" +
    (r.type === "product" || r.type === "article" ? (r.images || []).map((i) => "<image:image><image:loc>" + esc(abs(i)) + "</image:loc></image:image>").join("") : "") + "</url>");
}
// /dossier/: the hand-built interactive fiction (The ETTORE Archive). It lives outside GENERATED_DIRS, so it is never deleted here.
if (fs.existsSync(path.join(DIR, "dossier", "index.html"))) sm.push("  <url><loc>" + esc(abs("dossier/")) + "</loc><lastmod>2026-12-30</lastmod></url>");
sm.push("</urlset>", "");
fs.writeFileSync(path.join(DIR, "sitemap.xml"), sm.join("\n"));
fs.writeFileSync(path.join(DIR, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "sitemap.xml\n");
// ---------- Google Merchant Center feed (products.xml) ----------
// One item per size (item_group_id = the piece), same prices, images and links as the site. Shipping is also set in Merchant Center; the feed repeats it with handling and transit times.
// Gender: female for the Portofino Polo, Bellagio Quarter-Zip and Capri Sweatpant in Ivory; unisex for every other piece.
const GPC = { tops: "212", bottoms: "204", accessories: "173" };
// Google product taxonomy ids: 212 Clothing > Shirts & Tops (tees, polos, sweatshirts, hoodies, quarter-zips), 204 Clothing > Pants (sweatpants),
// 5598 Outerwear > Coats & Jackets, 173 Clothing Accessories > Hats (beanies, caps), 3032 Handbags, Wallets & Cases > Handbags (tote bags)
const gpcFor = (p) => /tote/i.test(p.slug + " " + p.name) ? "3032" : /jacket/i.test(p.slug) ? "5598" : /beanie|cap/i.test(p.slug) ? "173" : GPC[p.category] || "1604";
const FEMALE_SLUGS = new Set(["merano-knit-cardigan-black", "merano-knit-cardigan-birch", "siracusa-organic-rib-tank-black", "siracusa-organic-rib-tank-bone", "viterbo-garment-dyed-cropped-tee-faded-black", "viterbo-garment-dyed-cropped-tee-faded-bone", "tivoli-boxy-tee-black", "tivoli-boxy-tee-creme", "vicenza-crewneck-black", "vicenza-crewneck-bone", "sculpt-shoulder", "curve-quarter-zip", "pleat-trouser", "procida-crewneck-light-heather", "procida-crewneck-navy", "procida-crewneck-black", "lerici-cropped-tee-bone", "lerici-cropped-tee-washed-black", "camogli-rib-baby-tee-black", "alba-hoodie-black", "alba-hoodie-heather-grey", "pienza-tee-natural-raw", "pienza-tee-black", "chiavari-tee-natural-raw", "chiavari-tee-navy", "salo-ribbed-tee-navy", "salo-ribbed-tee-black", "treviso-boxy-tee-ivory", "treviso-boxy-tee-black"]);
const feedGender = (p) => FEMALE_SLUGS.has(p.slug) ? "female" : "unisex";
const feedTitle = (p, one, size) => {
  let n = p.name;
  if (/ Tee$/.test(n)) n = n.replace(/ Tee$/, " T-Shirt");
  else if (/Crewneck$/.test(n)) n += " Sweatshirt";
  else if (/Quarter-Zip$/.test(n)) n += " Pullover";
  else if (/Polo$/.test(n)) n += " Shirt";
  else if (/Sweatpant$/.test(n)) n += "s";
  else if (/Tote$/.test(n)) n += " Bag";
  return "ETTORE " + n + ", " + p.colour + (one ? "" : ", " + size);
};
const feedKind = (p) => /zip hoodie/i.test(p.name) ? "zip-hoodie" : /hoodie/i.test(p.name) ? "hoodie" : /crewneck/i.test(p.name) ? "crewneck" : /tee/i.test(p.name) ? "tee" : /polo/i.test(p.name) ? "polo" : /quarter-zip/i.test(p.name) ? "quarter-zip" : /zip jacket/i.test(p.name) ? "zip-jacket" : /shorts/i.test(p.name) ? "shorts" : /sweatpant/i.test(p.name) ? "sweatpants" : /beanie/i.test(p.name) ? "beanie" : /bucket hat/i.test(p.name) ? "bucket-hat" : /cap/i.test(p.name) ? "cap" : /tote/i.test(p.name) ? "tote" : "other";
const feedMaterial = (p) => { const d = (p.details || []).join(" "); return /organic cotton/i.test(d) ? "Organic cotton" : /corduroy/i.test(d) ? "Cotton corduroy" : /acrylic/i.test(d) ? "Acrylic" : /fleece/i.test(d) ? "Cotton fleece" : /cotton/i.test(d) ? "Cotton" : ""; };
const band = (n) => n < 1000 ? "under-1000" : n < 2000 ? "1000-1999" : "2000-plus";
// Feed-only white-background versions of supplied photos whose own background is cream (the site keeps the original).
const FEED_IMAGE = { "verona-zip-jacket-desert-dust": "assets/products/feed/verona-zip-jacket-desert-dust-white.jpg" };
const items = [];
for (const p of products.filter((x) => x.price)) {
  const images = [...(FEED_IMAGE[p.slug] ? [FEED_IMAGE[p.slug]] : []), ...(p.images && p.images.length ? p.images : [p.thumb]).filter(Boolean)];
  const buyable = p.status !== "coming-soon";
  const lead = (p.summary || p.description || p.name).replace(/\s+/g, " ").trim();
  const desc = [lead, ...(p.details || [])].map((x) => x.replace(/\s+/g, " ").trim().replace(/[.\s]+$/, "")).filter(Boolean).join(". ") + ". Finished to order, free shipping within the EU.";
  for (const size of (p.sizes && p.sizes.length ? p.sizes : [null])) {
    const one = !size || /one size/i.test(size);
    const t = (k, v) => v ? "      <g:" + k + ">" + esc(v) + "</g:" + k + ">" : "";
    const id = p.slug + (one ? "" : "-" + size.toLowerCase());
    items.push([
      "    <item>",
      t("id", id),
      t("item_group_id", p.slug),
      "      <title>" + esc(feedTitle(p, one, size)) + "</title>",
      "      <description>" + esc(desc.slice(0, 4900)) + "</description>",
      "      <link>" + esc(abs("product/" + p.slug + "/")) + "</link>",
      t("image_link", abs(images[0])),
      ...images.slice(1, 10).map((i) => t("additional_image_link", abs(i))),
      t("price", p.price + ".00 " + (p.currency || "SEK")),
      t("availability", !buyable ? "preorder" : (p.sold_out_sizes || []).includes(size || "One size") ? "out_of_stock" : "in_stock"),
      t("brand", "ETTORE"),
      t("mpn", id),
      t("condition", "new"),
      t("identifier_exists", "no"),
      ...EU.map((c) => "      <g:shipping><g:country>" + c + "</g:country><g:service>Standard</g:service><g:price>0.00 SEK</g:price><g:min_handling_time>2</g:min_handling_time><g:max_handling_time>7</g:max_handling_time><g:min_transit_time>2</g:min_transit_time><g:max_transit_time>7</g:max_transit_time></g:shipping>"),
      t("color", p.colour),
      t("size", one ? "One Size" : size),
      t("size_system", "EU"),
      t("size_type", "regular"),
      t("gender", feedGender(p)),
      t("age_group", "adult"),
      t("material", feedMaterial(p)),
      ...(p.details || []).slice(0, 6).map((d) => t("product_highlight", d.replace(/\s+/g, " ").trim())),
      t("google_product_category", gpcFor(p)),
      t("product_type", "Apparel > " + catLabel(p.category) + (typeFor(p) ? " > " + typeFor(p) : "")),
      t("custom_label_0", feedKind(p)),
      t("custom_label_1", band(p.price)),
      "    </item>",
    ].filter(Boolean).join("\n"));
  }
}
fs.writeFileSync(path.join(DIR, "products.xml"), ["<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "<rss version=\"2.0\" xmlns:g=\"http://base.google.com/ns/1.0\">", "  <channel>", "    <title>ETTORE</title>", "    <link>" + SITE + "</link>", "    <description>ETTORE products</description>", ...items, "  </channel>", "</rss>", ""].join("\n"));
console.log("feed items: " + items.length);
console.log("pages written: " + routes.length + " (+404.html); in sitemap: " + indexable.length + " (" + indexable.filter((r) => r.type === "product").length + " products)");

// ---------- redirects from retired URLs (old product slugs and the old journal slug) ----------
const M = "mono" + "gram"; // retired URLs only
// Each old URL gets a small static page: instant meta refresh + canonical + noindex, pointing at the new URL.
const REDIRECTS = Object.fromEntries([
  ["product/" + M + "-cap/", "product/cortina-beanie/"],
  ["product/" + M + "-zip-jacket-desert-dust/", "product/verona-zip-jacket-desert-dust/"],
  ["product/" + M + "-quarter-zip-desert-dust/", "product/como-quarter-zip-desert-dust/"],
  ["product/" + M + "-crewneck-natural-raw/", "product/amalfi-crewneck-natural-raw/"],
  ["product/" + M + "-crewneck-latte/", "product/amalfi-crewneck-latte/"],
  ["product/" + M + "-crewneck-desert-dust/", "product/amalfi-crewneck-desert-dust/"],
  ["product/" + M + "-crewneck-heritage-brown/", "product/amalfi-crewneck-heritage-brown/"],
  ["product/" + M + "-hoodie-natural-raw/", "product/milano-hoodie-natural-raw/"],
  ["product/" + M + "-hoodie-latte/", "product/milano-hoodie-latte/"],
  ["product/" + M + "-hoodie-desert-dust/", "product/milano-hoodie-desert-dust/"],
  ["product/" + M + "-hoodie-heritage-brown/", "product/milano-hoodie-heritage-brown/"],
  ["journal/how-to-style-a-" + M + "-sweatshirt/", "journal/how-to-style-ettore/"],
  ["collection/sets/", "collection/"], // linked from the hidden Sets menu item; the build wipes collection/, so it is regenerated here
]);
for (const [from, to] of Object.entries(REDIRECTS)) {
  const target = abs(to);
  const depth = from.split("/").filter(Boolean).length;
  const html = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>ETTORE</title>\n" +
    "<meta name=\"robots\" content=\"noindex,follow\">\n<link rel=\"canonical\" href=\"" + target + "\">\n" +
    "<meta http-equiv=\"refresh\" content=\"0; url=" + "../".repeat(depth) + to + "\">\n<base href=\"" + "../".repeat(depth) + "\">\n" +
    "<script>location.replace(" + JSON.stringify("../".repeat(depth) + to) + " + location.search + location.hash);</script>\n</head>\n" +
    "<body><p><a href=\"" + to + "\">Continue to ETTORE</a></p></body>\n</html>\n";
  fs.mkdirSync(path.join(DIR, from), { recursive: true });
  fs.writeFileSync(path.join(DIR, from, "index.html"), html);
}
console.log("redirects written: " + Object.keys(REDIRECTS).length);
