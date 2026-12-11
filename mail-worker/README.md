# ettore-mail (Cloudflare Worker)

All customer email for ETTORE, sent through Resend from `ETTORE <hello@ettorehouse.com>` (Reply-To hello@ettorehouse.com). Customers only ever see ETTORE:
this worker never calls Printify to create or change an order, Printify's own customer notifications are off (`send_shipping_notification: false` in fulfil-worker),
and tracking links are built from the carrier code and number to the carrier's own page (`src/order.js`), never a Printify page.

Research and sources: /workspace/ettore-work/emails/RESEARCH.md (copy in this folder: RESEARCH.md). Previews: /workspace/ettore-work/emails/previews/.

## Emails

| Email | Trigger | Consent |
|---|---|---|
| Order confirmation (items, sizes, prices, totals, address, 14-day withdrawal text + model form) | Stripe `checkout.session.completed` (paid) / `async_payment_succeeded` | no (contract confirmation) |
| In production | Printify webhook `order:sent-to-production` | no |
| Shipped, with carrier + tracking | Printify `order:shipment:created` | no |
| Delivered (states the last day to withdraw) | Printify `order:shipment:delivered` | no |
| Refund / cancellation | Stripe `charge.refunded` | no |
| Abandoned checkout | Stripe `checkout.session.expired` (live mode only) | List signup only; ONE reminder per address, ever |
| Care guide | cron, 5 days after delivery | skipped if unsubscribed |
| Review request | cron, 10 days after delivery | List signup only |
| Win-back | cron, 150 days after delivery, no newer order | List signup only |
| Back in stock | template only (nothing triggers it yet) | List signup only |

Marketing emails carry `List-Unsubscribe` (one-click) headers and the list.ettorehouse.com unsubscribe link of the ettore-list worker.

## Routes
- `POST /stripe/webhook`: own Stripe endpoint and signing secret (`STRIPE_WEBHOOK_SECRET`); the fulfilment endpoint is untouched.
- `POST /printify/webhook`: Printify webhooks, HMAC-SHA256 in `X-Pfy-Signature` (`PRINTIFY_WEBHOOK_SECRET`).
- `POST /admin/simulate` {kind, to}: Bearer ADMIN_TOKEN; sends sample data to an @ettorehouse.com address only.
- `GET /admin/log` Bearer ADMIN_TOKEN; `GET /health`.
- cron every 10 min: retry unsent mail, then lifecycle emails.

## Data
Shared D1 `ettore-fulfil`: reads `fulfil_orders` (Printify order id -> Stripe session) and `list_signups` (consent); owns `mail_orders` and `mail_log` (schema.sql). `mail_log.key` makes every email idempotent. Without `RESEND_API_KEY` rows wait as `pending`.

## Secrets / vars
Secrets: RESEND_API_KEY, STRIPE_WEBHOOK_SECRET, PRINTIFY_WEBHOOK_SECRET, PRINTIFY_API_TOKEN, ADMIN_TOKEN (box files under /workspace/ettore-work/secrets/). Vars: ORG_NO and VAT_NO (shown in every footer once filled in; empty until Julia confirms them).

## Build / test
`node scripts/build-catalog.mjs` (src/catalog.json from ../products.json), `node scripts/render-previews.mjs <dir> --png`, `node --no-warnings scripts/test-local.mjs` (in-memory SQLite, mocked fetch, no network).
Bundle: `npx esbuild src/index.js --bundle --format=esm --platform=neutral --outfile=/workspace/ettore-work/mail-build/index.js`, uploaded through the Cloudflare API.

## Abandoned-checkout reminder (11 Dec 2026)
- Stripe's own promotional-consent checkbox (consent_collection.promotions) is US-only, so it is NOT used. The legal basis is the explicit List opt-in (consent text stored in list_signups).
- The site keeps an opaque ref in the visitor's browser (localStorage ettore_lref, returned once by ettore-list when someone joins) and sends it with checkout; it is stored as session metadata.lref. On expiry the webhook finds the signup by that ref (or by a matching email in the payload). No signup, or unsubscribed: nothing is sent.
- Sessions are created with after_expiration.recovery (enabled, promotion codes allowed); the email's button uses recovery.url (reopens a copy of the bag), else the shop.
- mail_log key = abandoned-addr:<email>: one reminder per address ever. Skipped if the address ordered in the last 2 days. Test-mode events (livemode false) are ignored.
