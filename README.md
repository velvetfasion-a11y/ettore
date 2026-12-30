# ETTORE

Static storefront for **ETTORE**, a quiet-luxury label for Sweden. Hosted on GitHub Pages.

- `index.html`, `styles.css`, `app.js`: the site. Routes are real paths: `/`, `collection/`, `collection/men/`, `collection/<category>/`, `product/<slug>/`, `lookbook/`, `house/`, `care/`, `legal/<page>/`. Old `#/...` links are redirected to the path by a snippet in `<head>`.
- `scripts/build-seo.mjs`: **run `node scripts/build-seo.mjs` after changing `products.json` or `index.html`, then commit.** It writes one static entry file per route (unique title, description, canonical, Open Graph, Product JSON-LD), `404.html` (shell for dynamic paths such as checkout), `sitemap.xml` and `robots.txt`. `index.html` is also the template: only the parts between its `seo`, `seo-tail` and `<main>` markers are regenerated. The generated folders (`product/`, `collection/`, `legal/`, `lookbook/`, `house/`, `care/`, `archive/`, `thanks/`, `checkout/`) are output; do not edit them by hand.
- `products.json`: the catalogue the site renders. Every product has `supplier` (`caspar` or `printify`) and `supplier_product_id`.
- `assets/`: brand marks and cream-background product images (`tools/build_images.py` rebuilds them from the design files).
- `scripts/sync-products.mjs`: refreshes `products.json` from the supplier APIs.
- `ci/sync-products.yml`: GitHub Actions workflow that runs the sync manually (workflow_dispatch). **To activate it, move it to `.github/workflows/sync-products.yml`** (it could not be pushed there automatically because the publishing token lacks the `workflow` scope). Then: Actions → Sync products → Run workflow.

## Supplier connection

The live site never calls supplier APIs and holds no keys. To sync, add these **repository secrets**
(Settings → Secrets and variables → Actions), then run the *Sync products* workflow:

| Secret | Where to find it |
| --- | --- |
| `PRINTIFY_API_TOKEN` | Printify → My profile → Connections → API tokens |
| `PRINTIFY_SHOP_ID` | Optional; the first shop is used if empty |
| `CASPAR_APP_ID` | casparcreate.com/api-settings (looks like `APP-00001234`) |
| `CASPAR_SECRET_KEY` | casparcreate.com/api-settings |

Notes:
- Printify: the sync is **stock only**. It updates `sold_out_sizes` (and retail prices only if `sync_prices` is ticked) and never touches images, `supplier_images`, text, status, hidden pieces or Caspar/Shirtigo products; a guard refuses to write if anything else would change. Test: `node scripts/test-sync-products.mjs`.
- Caspar Create's public API (`https://casparcreate.com/api`, spec at `/api/openapi.yml`) currently covers **orders only**, so Caspar products are kept by hand in `products.json`; the script just verifies the credentials.
- Priced pieces use live Stripe Payment Links (`stripe_link` in `products.json`). Pieces without a price stay "Coming soon".

Never commit secrets.


## Checkout

### On-site checkout (Stripe Embedded Checkout)

- **Since 15 Dec 2026 the checkout API runs on the Cloudflare Worker `ettore-checkout`** (`https://ettore-checkout.velvetfasion.workers.dev/api/checkout`, source `checkout-worker/`, which bundles the same `checkout-api/netlify/functions/create-checkout-session.mjs`). Secrets: `STRIPE_SECRET_KEY_ETTORE_LIVE`, `ALERT_TOKEN`; service bindings `FULFIL` (ettore-fulfil, live stock) and `MAIL` (ettore-mail, alerts). The Netlify function below is kept only as the fallback the site uses if the worker fails (redeployed on 30 Dec 2026 with the current catalogue, live stock checks and campaign tags; on Netlify it reads live stock over HTTPS from `https://ettore-fulfil.velvetfasion.workers.dev/availability`. Both backends fall back to `sold_out_sizes` in `https://ettorehouse.com/products.json`, then to the function instance's most recent successful stock result; if none is available, checkout continues and an alert is sent. Test: `node --test scripts/test-checkout-stock.mjs`).

- Buy / Apple Pay on a product page opens `#/checkout/<slug>/<size>`, which mounts Stripe Embedded Checkout
  (`ui_mode: embedded_page`) on the site. Apple Pay, Klarna, Link and cards show inside it
  (Apple Pay in Safari 17+ / iOS 17+). `ettorehouse.com` (and the old `velvetfasion-a11y.github.io`) must be registered as Stripe payment method domains.
- Sessions are created by the Netlify Function in `checkout-api/` (deployed at
  `https://ettore-checkout.netlify.app/api/checkout`). It only accepts the whitelisted slugs, prices and sizes,
  answers CORS only for `https://ettorehouse.com`, `https://www.ettorehouse.com` and `https://velvetfasion-a11y.github.io`, and reads the key from the Netlify env secret
  `STRIPE_SECRET_KEY_ETTORE_LIVE`. No key is in this repo.
- The size is a prefilled required "Size" field in Checkout and is also stored as `size` metadata on the session
  and the PaymentIntent. Shipping is free (SE + EU), phone is collected, and the return goes to `#/thanks`.
- Fallback: the site asks `GET /api/checkout?health=1` first. Until the backend has its key, or if anything fails,
  buttons go to the Stripe payment links in `products.json` (`stripe_link`).
- Deploy the backend: `cd checkout-api && netlify deploy --prod --site dd6afbcc-0256-47be-8c5e-548291c22b7a --dir public --functions netlify/functions --no-build`

### Bag (multi-item checkout)

- The bag icon in the header and "Add to bag" on product pages open a slide-out bag (stored in `localStorage` key `ettore_bag`).
  It has quantities, a shipping bar (`FREE_SHIP_SEK` in app.js; 0 = every EU order ships free), "Complete the look", a discount code,
  an order summary and one "Checkout securely" button. Apple Pay on a product page still buys that one piece directly.
- `POST /api/checkout` takes `{ items: [{slug, size, qty}], promo? }` (or the old `{slug, size}`), re-prices every line from the
  server-side CATALOG, writes `metadata.items` (read by the ettore-fulfil worker) and applies a promotion code or turns on
  `allow_promotion_codes`. `GET ?promo=CODE` checks a code. `GET ?health=1` reports `multi`/`promo` so the site knows.
- Until that new function is deployed, the bag falls back to checking out one piece at a time on the old function (and hides the code field).

The public site uses **live** Stripe Payment Links on the ETTORE account. The Buy button on a product page opens `stripe_link` when that product has one. Coming-soon pieces without a price stay disabled.

- Size is chosen on the product page. Stripe also asks for size on apparel links (the beanie and the wordmark cap are one size).
- Checkout collects a shipping address for Sweden and the other EU countries, and a phone number.
- Shipping is complimentary, matching the shop copy. No separate shipping fee is added.
- After payment, Stripe redirects to `#/thanks`.

Never commit Stripe secret keys.

## What this merge keeps

The home, cream header, product-page layout and typography follow the GitHub Pages site Julia screenshotted. The hamburger opens her Grok house drawer (Women, Accessories, Tops, Trousers, The house, Client care; Men and Sets hide while those lines are empty). House, Care and Legal pages, her lifestyle photographs, and her priced pieces (Polo, Curve Quarter Zip, Sweatpant, Beanie) are taken from her source. Stock model photos (Arc Tee, The Ivory Set, the men’s Cocoa Quarter Zip) are not in the shop. Extra Caspar/Printify pieces stay in the collection as Coming soon. `products.json` still carries supplier ids; `scripts/sync-products.mjs` and `ci/sync-products.yml` are unchanged. The previous published site is on the `rebuild-v1` branch.
