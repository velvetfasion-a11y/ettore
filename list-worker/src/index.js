// ettore-list: The List signups (D1) + welcome email + unsubscribe.
// Routes: POST /api/list, GET|POST /unsubscribe, GET /health. Cron: retries unsent welcome emails.
const SITE = "https://ettorehouse.com";
const FROM = "ETTORE <hello@ettorehouse.com>";
const REPLY_TO = "hello@ettorehouse.com";
const ALLOWED_ORIGINS = new Set(["https://ettorehouse.com", "https://www.ettorehouse.com", "https://velvetfasion-a11y.github.io"]);
const SELLER = "Rensé Advisory (sole proprietorship, enskild firma), Brommavägen 7, 872 30 Kramfors, Sweden";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const cors = (req) => {
  const o = req.headers.get("origin");
  return { "access-control-allow-origin": ALLOWED_ORIGINS.has(o) ? o : "https://ettorehouse.com", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type", "vary": "origin" };
};
const json = (status, body, extra = {}) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...extra } });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const token = () => [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");

// ---------- the welcome email (copy: /ettore-marketing/welcome-emails.md, Email 1, unchanged) ----------
const unsubUrl = (env, t) => (env.PUBLIC_BASE || "https://list.ettorehouse.com") + "/unsubscribe?t=" + t;
const SUBJECT = "Welcome to ETTORE";
const PREVIEW = "Quiet, considered essentials, finished to order.";
const PARAS = [
  "Welcome.",
  "ETTORE is a small house for quiet, considered essentials. One monogram. A palette of warm neutrals taken from stone, milk coffee and dry earth: Ivory, Latte, Natural Raw, Desert Dust, Heritage Brown, Cocoa and Espresso.",
  "We keep the range small on purpose. Each piece is named for a place we return to (Amalfi, Positano, Capri, Milano, Portofino, Como, Verona, Firenze), and each is finished to order.",
  "You will hear from us twice more in the coming days: once about the fabric and the monogram, and once about where to begin. After that, only when there is something worth saying.",
];
export function welcomeEmail(env, t) {
  const u = unsubUrl(env, t);
  const p = (s) => '<p style="margin:0 0 20px;font-family:Georgia,\'Times New Roman\',serif;font-size:16px;line-height:1.7;color:#2b2420;">' + esc(s) + "</p>";
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' + SUBJECT + '</title></head>' +
    '<body style="margin:0;padding:0;background:#ffffff;">' +
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#ffffff;">' + esc(PREVIEW) + "&#847;&zwnj;&nbsp;".repeat(30) + "</div>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;"><tr><td align="center" style="padding:0 16px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">' +
    '<tr><td align="center" style="padding:44px 0 32px;"><img src="' + SITE + '/assets/brand/ettore-wordmark-brown.png" width="180" alt="ETTORE" style="display:block;border:0;width:180px;height:auto;"></td></tr>' +
    '<tr><td><img src="' + SITE + '/assets/products/monogram-crewneck-latte.jpg" width="600" alt="Amalfi Crewneck in Latte" style="display:block;border:0;width:100%;height:auto;"></td></tr>' +
    '<tr><td style="padding:40px 8px 8px;">' + PARAS.map(p).join("") +
    '<p style="margin:0 0 8px;font-family:Georgia,\'Times New Roman\',serif;font-size:16px;line-height:1.7;color:#2b2420;">With care,<br>ETTORE</p></td></tr>' +
    '<tr><td style="padding:40px 8px 48px;border-top:1px solid #eee7e0;"><p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:#8a7f76;">You are receiving this because you joined the ETTORE list. <a href="' + u + '" style="color:#8a7f76;text-decoration:underline;">Unsubscribe</a> at any time.<br>' + esc(SELLER) + "</p></td></tr>" +
    "</table></td></tr></table></body></html>";
  const text = PARAS.join("\n\n") + "\n\nWith care,\nETTORE\n\n--\nYou are receiving this because you joined the ETTORE list. Unsubscribe at any time: " + u + "\n" + SELLER + "\n";
  return { subject: SUBJECT, html, text };
}

// ---------- sending: Cloudflare Email Service binding (EMAIL) first, Resend (RESEND_API_KEY) second ----------
async function sendMail(env, to, token_) {
  const m = welcomeEmail(env, token_);
  const headers = { "List-Unsubscribe": "<" + unsubUrl(env, token_) + ">, <mailto:" + REPLY_TO + "?subject=unsubscribe>", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" };
  if (env.EMAIL) {
    await env.EMAIL.send({ to, from: FROM, replyTo: REPLY_TO, subject: m.subject, html: m.html, text: m.text, headers });
    return "cloudflare";
  }
  if (env.RESEND_API_KEY) {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [to], reply_to: REPLY_TO, subject: m.subject, html: m.html, text: m.text, headers }) });
    if (!r.ok) throw new Error("resend_" + r.status + " " + (await r.text()).slice(0, 200));
    return "resend";
  }
  throw new Error("no_sender_configured");
}

async function deliverWelcome(env, row) {
  const claimed = await env.DB.prepare("UPDATE list_signups SET welcome_status='sending', welcome_attempts=welcome_attempts+1 WHERE id=?1 AND welcome_status IN ('pending','failed') AND unsubscribed_at IS NULL").bind(row.id).run();
  if (!claimed.meta.changes) return "skipped";
  try {
    const via = await sendMail(env, row.email, row.token);
    await env.DB.prepare("UPDATE list_signups SET welcome_status='sent', welcome_sent_at=datetime('now'), last_error=NULL WHERE id=?1").bind(row.id).run();
    return "sent:" + via;
  } catch (e) {
    const noSender = String(e.message).startsWith("no_sender");
    await env.DB.prepare("UPDATE list_signups SET welcome_status=?2, welcome_attempts=welcome_attempts-?3, last_error=?4 WHERE id=?1").bind(row.id, noSender ? "pending" : "failed", noSender ? 1 : 0, String(e.message).slice(0, 300)).run();
    return "error:" + String(e.message).slice(0, 80);
  }
}

// ---------- pages ----------
const page = (title, body) => new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>' + title + '</title></head><body style="margin:0;background:#fff;color:#2b2420;font-family:Georgia,serif;"><main style="max-width:480px;margin:0 auto;padding:96px 24px;text-align:center;"><p style="letter-spacing:.32em;font-size:14px;margin:0 0 40px;">ETTORE</p>' + body + '</main></body></html>', { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
const btn = 'style="font:inherit;font-size:14px;letter-spacing:.08em;background:#2b2420;color:#fff;border:0;padding:14px 28px;cursor:pointer;"';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(request) });
    if (url.pathname === "/health") return json(200, { ok: true, sender: env.EMAIL ? "cloudflare" : env.RESEND_API_KEY ? "resend" : "none" });

    if (url.pathname === "/api/list" && request.method === "POST") {
      const h = cors(request);
      let b; try { b = await request.json(); } catch { return json(400, { error: "bad_json" }, h); }
      if (b.website) return json(200, { status: "ok" }, h); // bot trap: pretend success
      const email = String(b.email || "").trim().toLowerCase();
      if (!EMAIL_RE.test(email) || email.length > 254) return json(400, { error: "invalid_email" }, h);
      const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM list_signups WHERE created_at > datetime('now','-1 hour')").first();
      if (recent.n >= 300) return json(429, { error: "busy" }, h);
      const existing = await env.DB.prepare("SELECT id, unsubscribed_at FROM list_signups WHERE email=?1").bind(email).first();
      if (existing) {
        if (existing.unsubscribed_at) await env.DB.prepare("UPDATE list_signups SET unsubscribed_at=NULL, consent_text=?2, resubscribed_at=datetime('now') WHERE id=?1").bind(existing.id, String(b.consentText || "").slice(0, 400)).run();
        return json(200, { status: "exists" }, h);
      }
      const t = token();
      await env.DB.prepare("INSERT INTO list_signups (email, token, consent_text, source, created_at, welcome_status, welcome_attempts) VALUES (?1,?2,?3,?4,datetime('now'),'pending',0)")
        .bind(email, t, String(b.consentText || "").slice(0, 400), String(b.source || "site").slice(0, 40)).run();
      const row = await env.DB.prepare("SELECT id, email, token FROM list_signups WHERE email=?1").bind(email).first();
      ctx.waitUntil(deliverWelcome(env, row));
      return json(200, { status: "joined" }, h);
    }

    if (url.pathname === "/unsubscribe") {
      const t = (request.method === "POST" ? (url.searchParams.get("t") || (await request.formData().then((f) => f.get("t")).catch(() => null))) : url.searchParams.get("t")) || "";
      const row = t ? await env.DB.prepare("SELECT id, unsubscribed_at FROM list_signups WHERE token=?1").bind(t).first() : null;
      if (!row) return page("Unsubscribe", '<p style="line-height:1.7;">This link is not valid.</p>');
      if (request.method === "POST") {
        await env.DB.prepare("UPDATE list_signups SET unsubscribed_at=COALESCE(unsubscribed_at, datetime('now')) WHERE id=?1").bind(row.id).run();
        return page("Unsubscribed", '<p style="line-height:1.7;">You have been unsubscribed. We will not email you again.</p>');
      }
      if (row.unsubscribed_at) return page("Unsubscribed", '<p style="line-height:1.7;">You are already unsubscribed.</p>');
      return page("Unsubscribe", '<p style="line-height:1.7;margin:0 0 32px;">Unsubscribe from ETTORE emails?</p><form method="post" action="/unsubscribe?t=' + encodeURIComponent(t) + '"><button type="submit" ' + btn + '>Unsubscribe</button></form>');
    }
    return json(404, { error: "not_found" });
  },

  // every 10 minutes: send welcome emails that are still pending or failed (e.g. a sender was not configured yet)
  async scheduled(event, env, ctx) {
    const rows = await env.DB.prepare("SELECT id, email, token FROM list_signups WHERE welcome_status IN ('pending','failed') AND welcome_attempts < 5 AND unsubscribed_at IS NULL AND created_at > datetime('now','-7 days') ORDER BY id LIMIT 25").all();
    for (const r of rows.results) await deliverWelcome(env, r);
  },
};
