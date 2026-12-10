# ettore-list (Cloudflare Worker)

The List signup, 3-email welcome sequence and unsubscribe.

- Public URL: https://list.ettorehouse.com (also https://ettore-list.velvetfasion.workers.dev)
- POST /api/list JSON {email, consentText, source, website} -> {status:"joined"|"exists"}. website is a honeypot.
- GET /unsubscribe?t=TOKEN shows a confirm button; POST /unsubscribe?t=TOKEN unsubscribes (also serves List-Unsubscribe one-click).
- D1 ettore-fulfil, table list_signups (schema.sql): unique lower-cased email, unsubscribe token, consent text,
  per-step status/attempts/sent time for Email 1 (welcome_*), Email 2 (email2_*) and Email 3 (email3_*), imported_from.
- Copy: /workspace/ettore-marketing/welcome-emails.md, English, unchanged.
  Email 1 straight after sign-up; Email 2 three days after Email 1 was sent; Email 3 seven days after Email 1 was sent
  (and only after Email 2 was sent).
- A step is claimed (sending) before it is sent, so it can never go out twice. Unsubscribed people are excluded from every step.
- Cron every 10 min sends due steps. Email 1 is only (re)tried for signups from the last 7 days.
- Hero photos (real photos from the site): Email 1 assets/editorial/worn-men-positano-tee.jpg,
  Email 2 assets/products/positano-tee-latte-detail.jpg, Email 3 assets/catalog/seated.jpg.
- From "ETTORE <hello@ettorehouse.com>", Reply-To hello@ettorehouse.com.

## Sending
Resend only, and only when the secret RESEND_API_KEY is set (sending-only key "ettore-list", restricted to ettorehouse.com).
Without it nothing is sent and steps stay pending.
