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
const OG_DEFAULT = { url: abs("assets/brand/og.jpg"), w: 1200, h: 630 };
const SHIP = "Finished to order, free shipping within the EU.";

// ---------- routes ----------
const routes = [];
const add = (r) => routes.push({ index: true, type: "website", image: OG_DEFAULT, ld: [], ...r });

add({
  path: "", title: "ETTORE · The Signature Collection",
  desc: "ETTORE: quiet, considered essentials in cream, sand, latte and espresso. Monogram pieces, finished to order, with free shipping within the EU.",
  main: () => mainList("ETTORE", "Quiet, considered essentials, finished to order.", products, [["collection/men/", "Men"], ["collection/women/", "Women"], ["collection/", "The collection"], ["lookbook/", "Lookbook"], ["house/", "The house"]]),
  preload: products[0] && products[0].images[0] ? products[0].images[0] : null,
});

const collDesc = (label, n) => clip(label + " from ETTORE: " + n + " considered " + (n === 1 ? "piece" : "pieces") + " in quiet colours, each marked with the monogram. " + SHIP);
const collLd = (title, p, list) => [
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "ETTORE", item: SITE }, { "@type": "ListItem", position: 2, name: title, item: abs(p) }] },
  { "@context": "https://schema.org", "@type": "CollectionPage", name: title + " · ETTORE", url: abs(p), isPartOf: { "@type": "WebSite", name: "ETTORE", url: SITE },
    mainEntity: { "@type": "ItemList", numberOfItems: list.length, itemListElement: list.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: abs("product/" + x.slug + "/") })) } },
];
function addCollection(p, audience, cat, indexable) {
  const list = products.filter((x) => matches(x, audience) && (!cat || x.category === cat));
  if (!list.length) return;
  const h1 = cat ? catLabel(cat) : audience === "all" ? "The Collection" : audLabel(audience);
  const label = cat ? catLabel(cat) : audience === "all" ? "The full collection" : audLabel(audience);
  add({
    path: p, index: indexable,
    title: (cat ? catLabel(cat) : audience !== "all" ? audLabel(audience) : "Collection") + " · ETTORE",
    desc: collDesc(cat && audience !== "all" ? audLabel(audience) + " " + catLabel(cat).toLowerCase() : label, list.length),
    ld: collLd(h1, p, list),
    image: list[0].images[0] ? { url: abs(list[0].images[0]) } : OG_DEFAULT,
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
  desc: "The ETTORE lookbook: five ways to wear the collection. Every piece shown is in the shop.",
  main: () => "<h1>Lookbook</h1><p>Five ways to wear the collection. Every piece shown is in the shop.</p><p><a href=\"collection/\">Shop the collection</a></p>",
});
add({
  path: "house/", title: "The house · ETTORE",
  desc: "ETTORE is a small label from Sweden built on a single idea: well-cut essentials in a quiet palette, marked with one monogram. Finished to order, never in excess.",
  main: () => "<h1>A uniform for modern icons.</h1><p>ETTORE is a small label from Sweden built on a single idea: well-cut essentials in a quiet palette, marked with one monogram. Two E’s, set back to back.</p><p><a href=\"collection/\">Shop the collection</a> · <a href=\"care/\">Client care</a></p>",
});
add({
  path: "care/", title: "Client care · ETTORE",
  desc: "ETTORE client care: write to us, and read how a piece travels, how to return it and how to look after it.",
  main: () => "<h1>Client care</h1><p>Write to us, or read how a piece travels and how to look after it.</p><p><a href=\"legal/returns/\">Returns &amp; withdrawal</a> · <a href=\"legal/terms/\">Terms of sale</a> · <a href=\"legal/privacy/\">Privacy</a></p>",
});
for (const [id, pg] of Object.entries(LEGAL.pages)) {
  add({
    path: "legal/" + id + "/", title: pg.title + " · ETTORE",
    desc: clip("ETTORE " + pg.title.toLowerCase() + ". " + (pg.intro || "")),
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
  const ld = [{
    "@context": "https://schema.org", "@type": "Product",
    name: p.name, sku: p.slug, color: p.colour, description: summary, url,
    image: images.map(abs), brand: { "@type": "Brand", name: "ETTORE" },
    ...(p.price ? { offers: {
      "@type": "Offer", url, priceCurrency: p.currency || "SEK", price: String(p.price),
      availability: buyable ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: LEGAL.SELLER.name },
    } } : {}),
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "ETTORE", item: SITE },
      { "@type": "ListItem", position: 2, name: crumbFirst[0], item: abs(crumbFirst[1]) },
      { "@type": "ListItem", position: 3, name: p.name + ", " + p.colour, item: url },
    ],
  }];
  add({
    path: "product/" + p.slug + "/", title: p.name + ", " + p.colour + " · ETTORE",
    desc: clip(summary + (p.price ? " " + kr(p.price) + ". " : " ") + SHIP),
    type: "product", price: p.price, image: { url: abs(images[0]) }, images, ld,
    main: () => "<article><h1>" + esc(p.name + ", " + p.colour) + "</h1><img src=\"" + esc(images[0]) + "\" alt=\"" + esc("ETTORE " + p.name + " in " + p.colour) + "\" width=\"480\" height=\"600\">" +
      "<p>" + esc(summary) + "</p>" + (p.price ? "<p>" + esc(kr(p.price)) + " · free shipping within the EU</p>" : "") +
      ((p.details || []).length ? "<ul>" + p.details.map((d) => "<li>" + esc(d) + "</li>").join("") + "</ul>" : "") +
      "<p><a href=\"" + crumbFirst[1] + "\">" + esc(crumbFirst[0]) + "</a> · <a href=\"collection/\">The collection</a></p></article>",
  });
}

// ---------- templating ----------
const tpl = read("index.html");
const SEO_RE = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const TAIL_RE = /<!--seo-tail:start-->[\s\S]*?<!--seo-tail:end-->/;
const MAIN_RE = /<main id="main" tabindex="-1">[\s\S]*?<\/main>/;
const BASE_RE = /<base href="[^"]*">/;
for (const re of [SEO_RE, TAIL_RE, MAIN_RE, BASE_RE]) if (!re.test(tpl)) throw new Error("index.html is missing a template marker: " + re);

const ORG = { "@context": "https://schema.org", "@type": "Organization", name: "ETTORE", legalName: "Rensé Advisory", url: SITE, logo: abs("assets/brand/favicon.png"), email: "hello@ettorehouse.com" };
const WEBSITE = { "@context": "https://schema.org", "@type": "WebSite", name: "ETTORE", url: SITE };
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
    meta("og:type", r.type === "product" ? "product" : "website", "property"),
    meta("og:site_name", "ETTORE", "property"),
    meta("og:url", url, "property"),
    meta("og:image", img.url, "property"),
    img.w ? meta("og:image:width", String(img.w), "property") + meta("og:image:height", String(img.h), "property") : "",
    r.type === "product" && r.price ? meta("product:price:amount", String(r.price), "property") + meta("product:price:currency", "SEK", "property") : "",
    meta("twitter:card", "summary_large_image"),
    meta("twitter:title", r.title),
    meta("twitter:description", r.desc),
    meta("twitter:image", img.url),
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
    .replace(BASE_RE, () => "<base href=\"" + base + "\">")
    .replace(SEO_RE, () => seo)
    .replace(TAIL_RE, () => tail)
    .replace(MAIN_RE, () => "<main id=\"main\" tabindex=\"-1\">" + (mainHtml && r.main ? r.main() : "") + "</main>");
}

const outFile = (p) => path.join(DIR, p, "index.html");
const GENERATED_DIRS = ["product", "collection", "legal", "lookbook", "house", "care", "archive", "thanks", "checkout"];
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
  sm.push("  <url><loc>" + esc(abs(r.path)) + "</loc><lastmod>" + LASTMOD + "</lastmod>" +
    (r.type === "product" ? (r.images || []).map((i) => "<image:image><image:loc>" + esc(abs(i)) + "</image:loc></image:image>").join("") : "") + "</url>");
}
sm.push("</urlset>", "");
fs.writeFileSync(path.join(DIR, "sitemap.xml"), sm.join("\n"));
fs.writeFileSync(path.join(DIR, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "sitemap.xml\n");
// ---------- Google Merchant Center feed (products.xml) ----------
// One item per size (item_group_id = the piece), same prices, images and links as the site. Shipping and tax are set in Merchant Center.
const GPC = { tops: "212", bottoms: "204", accessories: "173" };
const gpcFor = (p) => /tote/.test(p.slug) ? "6551" : /jacket/.test(p.slug) ? "5598" : GPC[p.category] || "1604";
const GENDER = { women: "female", men: "male", all: "unisex" };
const items = [];
for (const p of products.filter((x) => x.price)) {
  const images = (p.images && p.images.length ? p.images : [p.thumb]).filter(Boolean);
  const buyable = p.status !== "coming-soon";
  const desc = (p.summary || p.description || p.name).replace(/\s+/g, " ").trim();
  const apparel = p.category !== "accessories";
  for (const size of (p.sizes && p.sizes.length ? p.sizes : [null])) {
    const one = !size || /one size/i.test(size);
    const t = (k, v) => v ? "      <g:" + k + ">" + esc(v) + "</g:" + k + ">" : "";
    items.push([
      "    <item>",
      t("id", p.slug + (one ? "" : "-" + size.toLowerCase())),
      t("item_group_id", p.slug),
      "      <title>" + esc(p.name + ", " + p.colour + (one ? "" : ", " + size)) + "</title>",
      "      <description>" + esc(desc) + "</description>",
      "      <link>" + esc(abs("product/" + p.slug + "/")) + "</link>",
      t("image_link", abs(images[0])),
      ...images.slice(1, 10).map((i) => t("additional_image_link", abs(i))),
      t("price", p.price + ".00 " + (p.currency || "SEK")),
      t("availability", buyable ? "in_stock" : "preorder"),
      t("brand", "ETTORE"),
      t("condition", "new"),
      t("identifier_exists", "no"),
      t("color", p.colour),
      one ? "" : t("size", size),
      t("gender", GENDER[p.audience] || "unisex"),
      t("age_group", "adult"),
      t("google_product_category", gpcFor(p)),
      t("product_type", "Apparel > " + catLabel(p.category)),
      "    </item>",
    ].filter(Boolean).join("\n"));
  }
}
fs.writeFileSync(path.join(DIR, "products.xml"), ["<?xml version=\"1.0\" encoding=\"UTF-8\"?>", "<rss version=\"2.0\" xmlns:g=\"http://base.google.com/ns/1.0\">", "  <channel>", "    <title>ETTORE</title>", "    <link>" + SITE + "</link>", "    <description>ETTORE products</description>", ...items, "  </channel>", "</rss>", ""].join("\n"));
console.log("feed items: " + items.length);
console.log("pages written: " + routes.length + " (+404.html); in sitemap: " + indexable.length + " (" + indexable.filter((r) => r.type === "product").length + " products)");
