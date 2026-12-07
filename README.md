# ETTORE

Static storefront for **ETTORE**, a quiet-luxury label for Sweden. Hosted on GitHub Pages.

- `index.html`, `styles.css`, `app.js`: the site (hash routes: `#/`, `#/collection/<category>`, `#/product/<slug>`, `#/house`, `#/care`, `#/thanks`, `#/about`).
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
- Printify: product titles, mockup references and (if `sync_prices` is ticked) retail prices are pulled per product.
- Caspar Create's public API (`https://casparcreate.com/api`, spec at `/api/openapi.yml`) currently covers **orders only**, so Caspar products are kept by hand in `products.json`; the script just verifies the credentials.

Never commit secrets.


## Checkout (this branch only)

The public site on `main` / GitHub Pages still has no checkout. This `stripe-checkout` branch wires **test-mode** Stripe Payment Links for the four priced pieces. Do not merge these test links to `main`, and do not point GitHub Pages at this branch.

- Product pages use `stripe_link` when present (for later live links). Until then they fall back to `stripe_test_link` in `products.json`.
- The Buy button opens the Stripe Payment Link. Size is collected on the product page and again on Stripe for apparel (the beanie is one size). After payment, Stripe redirects to `#/thanks`.
- Test cards: use Stripe’s test numbers (for example `4242 4242 4242 4242`). No real payment is taken.
- To go live later: complete Stripe onboarding, authorise live mode, create live Payment Links, put those URLs in `stripe_link`, and only then merge to `main`.

Never commit Stripe secret keys.

## What this merge keeps

The home, cream header, product-page layout and typography follow the GitHub Pages site Julia screenshotted. The hamburger opens her Grok house drawer (Women, Accessories, Tops, Trousers, The house, Client care; Men and Sets hide while those lines are empty). House, Care and Legal pages, her lifestyle photographs, and her priced pieces (Polo, Curve Quarter Zip, Sweatpant, Beanie) are taken from her source. Stock model photos (Arc Tee, The Ivory Set, the men’s Cocoa Quarter Zip) are not in the shop. Extra Caspar/Printify pieces stay in the collection as Coming soon. `products.json` still carries supplier ids; `scripts/sync-products.mjs` and `ci/sync-products.yml` are unchanged. The previous published site is on the `rebuild-v1` branch.
