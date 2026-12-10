# ettore-list (Cloudflare Worker)

The List signup, welcome email and unsubscribe.

- Public URL: https://list.ettorehouse.com (also https://ettore-list.velvetfasion.workers.dev)
- `POST /api/list` JSON `{email, consentText, source, website}` -> `{status:"joined"|"exists"}`. `website` is a honeypot.
- `GET /unsubscribe?t=TOKEN` shows a confirm button; `POST /unsubscribe?t=TOKEN` unsubscribes (also serves List-Unsubscribe one-click).
- D1 `ettore-fulfil`, table `list_signups` (schema.sql): unique lower-cased email, unsubscribe token, consent text, welcome status.
- Cron every 10 min sends welcome emails still `pending`/`failed` (max 5 attempts, signups from the last 7 days).
- Email 1 of /workspace/ettore-marketing/welcome-emails.md, copy unchanged. From "ETTORE <hello@ettorehouse.com>", Reply-To hello@ettorehouse.com.

## Sending
The worker uses the first one that exists:
1. `EMAIL` binding (Cloudflare Email Service, `[[send_email]] name = "EMAIL"`). Needs the domain onboarded under Compute > Email Service > Email Sending, and the Workers Paid plan to email anyone other than verified destination addresses.
2. Secret `RESEND_API_KEY` (Resend; domain ettorehouse.com must be verified there).
With neither, signups are stored with welcome_status = pending and sent as soon as a sender is added.

Deploy: `wrangler deploy` from this folder (deployed so far through the Cloudflare API).
