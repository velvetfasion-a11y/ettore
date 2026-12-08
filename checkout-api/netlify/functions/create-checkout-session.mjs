// ETTORE: creates a Stripe Embedded Checkout session (ui_mode: embedded_page).
// The secret key comes ONLY from the env secret STRIPE_SECRET_KEY_ETTORE_LIVE. Never commit it.
const ORIGIN = "https://velvetfasion-a11y.github.io";
const SITE = "https://velvetfasion-a11y.github.io/ettore/";
const APPAREL = ["XS", "S", "M", "L", "XL"];
// Whitelist: slug -> live price + allowed sizes (null = one size)
const CATALOG = {
  "sculpt-shoulder":         { price: "price_1Uk9xLPc80AOEZ95qTd1iFDe", sizes: APPAREL },
  "curve-quarter-zip":       { price: "price_1Uk9xKPc80AOEZ95kPCCLuW4", sizes: APPAREL },
  "pleat-trouser":           { price: "price_1Uk9xKPc80AOEZ95F39u3jKX", sizes: APPAREL },
  "monogram-cap":            { price: "price_1Uk9xKPc80AOEZ95jHGTb2Xo", sizes: null },
  "wordmark-tee-latte":      { price: "price_1Uk9xLPc80AOEZ95UOgVulvU", sizes: APPAREL },
  "wordmark-tee-natural-raw":{ price: "price_1Uk9xLPc80AOEZ95rV3nOIiY", sizes: APPAREL },
  "signature-sweatpants-latte": { price: "price_1UkNTgPc80AOEZ95spTGe2h3", sizes: APPAREL },
  "monogram-zip-jacket-desert-dust": { price: "price_1UkNTkPc80AOEZ95eMiNBxma", sizes: APPAREL },
  "monogram-quarter-zip-desert-dust": { price: "price_1UkNToPc80AOEZ95ELCvf1mn", sizes: APPAREL },
  "cropped-zip-hoodie-coffee": { price: "price_1UkNTsPc80AOEZ95cxqRR7wO", sizes: APPAREL },
  "monogram-crewneck-natural-raw": { price: "price_1UkNTvPc80AOEZ95YaMUdGOo", sizes: APPAREL },
  "monogram-crewneck-latte": { price: "price_1UkNTzPc80AOEZ95v0E9SXBs", sizes: APPAREL },
  "monogram-crewneck-desert-dust": { price: "price_1UkNU2Pc80AOEZ95B3Y0J87o", sizes: APPAREL },
  "monogram-crewneck-heritage-brown": { price: "price_1UkNU6Pc80AOEZ953uEOTFLo", sizes: APPAREL },
  "monogram-hoodie-natural-raw": { price: "price_1UkNU9Pc80AOEZ95RGb2BQzD", sizes: APPAREL },
  "monogram-hoodie-latte": { price: "price_1UkNUCPc80AOEZ95MhIeSHpD", sizes: APPAREL },
  "monogram-hoodie-desert-dust": { price: "price_1UkNUGPc80AOEZ952PoSYagB", sizes: APPAREL },
  "monogram-hoodie-heritage-brown": { price: "price_1UkNUJPc80AOEZ95pTta0iRf", sizes: APPAREL },
  "signature-tote-natural": { price: "price_1UkNUNPc80AOEZ95nsAwT9UZ", sizes: null },
};
const COUNTRIES = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" ");
const INTEGRATION_ID = "ettore_embedded_qkvmzrta";

const cors = {
  "Access-Control-Allow-Origin": ORIGIN,
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin",
};
const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

function form(obj, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v === undefined || v === null) continue;
    if (typeof v === "object") form(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

async function stripe(method, path, params) {
  const key = process.env.STRIPE_SECRET_KEY_ETTORE_LIVE;
  if (!key) throw Object.assign(new Error("not_configured"), { status: 503 });
  const res = await fetch(`https://api.stripe.com${path}${method === "GET" && params ? "?" + form(params) : ""}`, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Stripe-Version": "2026-11-18.endive",
    },
    body: method === "POST" ? form(params) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw Object.assign(new Error(data?.error?.message || "stripe_error"), { status: 502 });
  return data;
}

export default async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (origin && origin !== ORIGIN) return json(403, { error: "origin_not_allowed" });
  try {
    if (req.method === "GET") {
      if (new URL(req.url).searchParams.has("health")) {
        return json(200, { ready: Boolean(process.env.STRIPE_SECRET_KEY_ETTORE_LIVE) });
      }
      // Session status for the thanks page: returns only status + email.
      const id = new URL(req.url).searchParams.get("session_id") || "";
      if (!/^cs_live_[A-Za-z0-9]+$/.test(id)) return json(400, { error: "bad_session" });
      const s = await stripe("GET", `/v1/checkout/sessions/${id}`);
      return json(200, { status: s.status, payment_status: s.payment_status, email: s.customer_details?.email || null });
    }
    if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
    if (origin !== ORIGIN) return json(403, { error: "origin_not_allowed" });
    let body = {};
    try { body = await req.json(); } catch { return json(400, { error: "bad_json" }); }
    const item = CATALOG[body.slug];
    if (!item) return json(400, { error: "unknown_product" });
    let size = null;
    if (item.sizes) {
      if (!item.sizes.includes(body.size)) return json(400, { error: "invalid_size" });
      size = body.size;
    }
    const meta = { slug: body.slug, size: size || "One size" };
    const params = {
      ui_mode: "embedded_page",
      mode: "payment",
      integration_identifier: INTEGRATION_ID,
      line_items: { 0: { price: item.price, quantity: 1 } },
      shipping_address_collection: { allowed_countries: Object.fromEntries(COUNTRIES.map((c, i) => [i, c])) },
      shipping_options: { 0: { shipping_rate_data: {
        type: "fixed_amount", display_name: "Complimentary shipping",
        fixed_amount: { amount: 0, currency: "sek" },
      } } },
      phone_number_collection: { enabled: true },
      billing_address_collection: "auto",
      metadata: meta,
      payment_intent_data: { metadata: meta, description: `${body.slug} / ${meta.size}` },
      return_url: `${SITE}?session_id={CHECKOUT_SESSION_ID}#/thanks`,
    };
    if (size) {
      params.custom_fields = { 0: {
        key: "size", type: "dropdown", optional: false,
        label: { type: "custom", custom: "Size" },
        dropdown: { default_value: size, options: Object.fromEntries(item.sizes.map((s, i) => [i, { label: s, value: s }])) },
      } };
    }
    const session = await stripe("POST", "/v1/checkout/sessions", params);
    return json(200, { clientSecret: session.client_secret });
  } catch (e) {
    return json(e.status || 500, { error: e.message === "not_configured" ? "not_configured" : "checkout_unavailable" });
  }
};

export const config = { path: "/api/checkout" };
