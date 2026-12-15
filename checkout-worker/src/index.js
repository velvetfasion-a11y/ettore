// ettore-checkout: the ETTORE checkout API on Cloudflare Workers (moved from Netlify, whose free credits ran out).
// It runs the same code as checkout-api/netlify/functions/create-checkout-session.mjs (kept there as the fallback).
//   GET  /api/checkout?health=1        -> { ready, multi, promo }
//   GET  /api/checkout?promo=CODE      -> promotion code check
//   GET  /api/checkout?session_id=cs_… -> status + email for the thanks page
//   POST /api/checkout                 -> Stripe Embedded Checkout session for a bag ({ items, promo?, lref?, email? }; email only prefills Stripe Checkout) or one piece ({ slug, size })
// Secrets: STRIPE_SECRET_KEY_ETTORE_LIVE, ALERT_TOKEN. Service bindings: FULFIL (ettore-fulfil, live stock), MAIL (ettore-mail, alerts).
import handler, { setEnv } from "../../checkout-api/netlify/functions/create-checkout-session.mjs";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/checkout" && url.pathname !== "/") return new Response(JSON.stringify({ error: "not_found" }), { status: 404, headers: { "content-type": "application/json" } });
    setEnv(env);
    return handler(request);
  },
};
