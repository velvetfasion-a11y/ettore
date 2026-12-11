// Stripe session -> order model; carrier tracking links. Pure functions.
import CATALOG from "./catalog.json" with { type: "json" };

// Retired slugs (orders placed before the rename) resolve to the current entry.
for (const [oldSlug, newSlug] of [
  ["mono" + "gram" + "-cap", "cortina-beanie"],
  ["mono" + "gram" + "-zip-jacket-desert-dust", "verona-zip-jacket-desert-dust"],
  ["mono" + "gram" + "-quarter-zip-desert-dust", "como-quarter-zip-desert-dust"],
  ["mono" + "gram" + "-crewneck-natural-raw", "amalfi-crewneck-natural-raw"],
  ["mono" + "gram" + "-hoodie-natural-raw", "milano-hoodie-natural-raw"],
  ["mono" + "gram" + "-crewneck-latte", "amalfi-crewneck-latte"],
  ["mono" + "gram" + "-hoodie-latte", "milano-hoodie-latte"],
  ["mono" + "gram" + "-crewneck-desert-dust", "amalfi-crewneck-desert-dust"],
  ["mono" + "gram" + "-hoodie-desert-dust", "milano-hoodie-desert-dust"],
  ["mono" + "gram" + "-crewneck-heritage-brown", "amalfi-crewneck-heritage-brown"],
  ["mono" + "gram" + "-hoodie-heritage-brown", "milano-hoodie-heritage-brown"],
  ["mono" + "gram" + "-cap-ivory", "lucca-cap-ivory"],
]) if (CATALOG[newSlug] && !CATALOG[oldSlug]) CATALOG[oldSlug] = CATALOG[newSlug];
const SITE = "https://ettorehouse.com";
const SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "One size"];
const normSize = (s) => { const x = String(s || "").trim(); if (!x || /^one ?size$/i.test(x)) return "One size"; const u = x.toUpperCase().replace(/^XXL$/, "2XL").replace(/^XXXL$/, "3XL"); return SIZES.includes(u) ? u : x; };

export function itemsFromSession(s) {
  const md = s.metadata || {};
  if (md.items) { try { const a = JSON.parse(md.items); if (Array.isArray(a) && a.length) return a.map((x) => ({ slug: String(x.slug), size: normSize(x.size), qty: Math.max(1, Number(x.qty || x.quantity || 1)) })); } catch {} }
  if (md.slug) return [{ slug: md.slug, size: normSize(md.size), qty: 1 }];
  const m = (s.client_reference_id || "").match(/^(.+)_([A-Za-z0-9]+)$/);
  return m ? [{ slug: m[1], size: normSize(m[2] === "one" ? "One size" : m[2]), qty: 1 }] : [];
}
const countryName = (c) => { try { return new Intl.DisplayNames(["en"], { type: "region" }).of(c) || c; } catch { return c; } };
export const orderRef = (sessionId) => "ET-" + String(sessionId).slice(-8).toUpperCase();

export function orderFromSession(s) {
  const ship = s.collected_information?.shipping_details || s.shipping_details || s.shipping || {};
  const cust = s.customer_details || {};
  const a = ship.address || cust.address || {};
  const items = itemsFromSession(s).map((it) => {
    const c = CATALOG[it.slug] || {};
    return { ...it, name: c.name || it.slug, colour: c.colour || "", unit: c.price ?? null, image: c.image || "", url: c.url || SITE + "/" };
  });
  const cents = (n) => (Number(n) || 0) / 100;
  const td = s.total_details || {};
  const subtotal = cents(s.amount_subtotal);
  const priced = items.length > 0 && items.every((i) => i.unit != null) && Math.abs(items.reduce((t, i) => t + i.unit * i.qty, 0) - subtotal) < 0.5;
  return {
    sessionId: s.id, paymentIntent: typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id || null,
    ref: orderRef(s.id), createdAt: new Date((s.created || Date.now() / 1000) * 1000).toISOString(),
    email: (cust.email || s.customer_email || "").trim(), name: String(ship.name || cust.name || "").trim(), phone: cust.phone || "",
    address: { name: String(ship.name || cust.name || "").trim(), line1: a.line1 || "", line2: a.line2 || "", postal: a.postal_code || "", city: a.city || "", state: a.state || "", country: a.country || "", countryName: a.country ? countryName(a.country) : "" },
    items, priced, currency: String(s.currency || "sek").toUpperCase(),
    subtotal, discount: cents(td.amount_discount), shipping: cents(td.amount_shipping), tax: cents(td.amount_tax), total: cents(s.amount_total),
    resumeUrl: items[0]?.url || SITE + "/",
  };
}

// ---- neutral tracking links: the carrier's own public page, built from carrier + number. Never a Printify page. ----
const CARRIERS = [
  [/postnord|pnl/i, "PostNord", (n) => "https://www.postnord.se/en/tracking?shipmentId=" + n],
  [/dhl\s*(paket|parcel|de)|deutsche\s*post/i, "DHL", (n) => "https://www.dhl.de/en/privatkunden/pakete-empfangen/verfolgen.html?piececode=" + n],
  [/dhl/i, "DHL", (n) => "https://www.dhl.com/global-en/home/tracking/tracking-express.html?submit=1&tracking-id=" + n],
  [/ups/i, "UPS", (n) => "https://www.ups.com/track?tracknum=" + n],
  [/fedex/i, "FedEx", (n) => "https://www.fedex.com/fedextrack/?trknbr=" + n],
  [/dpd/i, "DPD", (n) => "https://tracking.dpd.de/status/en_US/parcel/" + n],
  [/gls/i, "GLS", (n) => "https://gls-group.com/EU/en/parcel-tracking?match=" + n],
  [/royal\s*mail/i, "Royal Mail", (n) => "https://www.royalmail.com/track-your-item#/tracking-results/" + n],
  [/evri|hermes/i, "Evri", (n) => "https://www.evri.com/track-a-parcel/" + n],
  [/colissimo|la\s*poste/i, "Colissimo", (n) => "https://www.laposte.fr/outils/suivre-vos-envois?code=" + n],
  [/poste\s*italiane|sda/i, "Poste Italiane", (n) => "https://www.poste.it/cerca/index.html#/risultati-spedizioni/" + n],
  [/correos/i, "Correos", (n) => "https://www.correos.es/es/es/herramientas/localizador/envios/detalle?tracking-number=" + n],
  [/bring/i, "Bring", (n) => "https://tracking.bring.com/tracking/" + n],
  [/posti/i, "Posti", (n) => "https://www.posti.fi/en/tracking#/lahetys/" + n],
  [/usps/i, "USPS", (n) => "https://tools.usps.com/go/TrackConfirmAction?tLabels=" + n],
];
export function shipmentInfo(carrier, number) {
  const code = String(carrier || "").trim(), n = encodeURIComponent(String(number || "").trim());
  if (!n) return { carrierName: code || "the carrier", number: "", url: "" };
  for (const [re, name, f] of CARRIERS) if (re.test(code)) return { carrierName: name, number: String(number).trim(), url: f(n) };
  return { carrierName: code ? code.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "the carrier", number: String(number).trim(), url: "https://t.17track.net/en#nums=" + n };
}
