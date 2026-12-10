# ettore-fulfil (Cloudflare Worker)

Stripe `checkout.session.completed` / `checkout.session.async_payment_succeeded` webhook → Printify **draft** order.

- Deployed: https://ettore-fulfil.velvetfasion.workers.dev (account velvetfasion@gmail.com)
- Stripe endpoint URL: `https://ettore-fulfil.velvetfasion.workers.dev/stripe/webhook`
- D1 `ettore-fulfil` (table `fulfil_orders`, see schema.sql) gives idempotency per Stripe session id.
- Orders are created as Printify drafts (`external_id` = Stripe session id, shipping_method 1).
  `send_to_production` is only called when var `SEND_TO_PRODUCTION` is `"true"` (set to `"true"` on
  10 Dec 2026, approved by Julia) **and** the Stripe event is live mode (`event.livemode === true`,
  and the session is not `livemode: false`). Test-mode events always stay Printify drafts.
- Items not in `src/printify-map.json` are recorded as `manual_only` (Caspar/Shirtigo) and logged.

## Secrets (never commit)
`PRINTIFY_API_TOKEN`, `ADMIN_TOKEN`, `STRIPE_WEBHOOK_SECRET` (whsec_… from the ETTORE Stripe account),
optional `ALERT_WEBHOOK_URL`. Set with `wrangler secret put NAME`.

## Routes
- `GET /health`
- `POST /stripe/webhook` (Stripe-signed)
- `POST /admin/dry-run[?quote=1]` (Bearer ADMIN_TOKEN, body = a Checkout Session JSON; builds the order, never creates it)
- `GET /admin/recent` (Bearer ADMIN_TOKEN)

## Regenerate map
`python3 scripts/build_map.py <printify-products.json> ../products.json <out.csv>`

## Local test
Put local values in `.dev.vars`, run `npx wrangler dev --local --port 8788`, then `node scripts/test-local.mjs`.
