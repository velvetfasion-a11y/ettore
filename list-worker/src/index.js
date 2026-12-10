// ettore-list: The List signups (D1) + 3-email welcome sequence + unsubscribe.
// Routes: POST /api/list, GET|POST /unsubscribe, GET /health. Cron (every 10 min): sends due sequence emails via Resend.
// Copy: /ettore-marketing/welcome-emails.md (English, unchanged). Email 1 straight after sign-up, Email 2 three days after
// Email 1 was sent, Email 3 seven days after Email 1 was sent.
const SITE = "https://ettorehouse.com";
const FROM = "ETTORE <hello@ettorehouse.com>";
const REPLY_TO = "hello@ettorehouse.com";
const ALLOWED_ORIGINS = new Set(["https://ettorehouse.com", "https://www.ettorehouse.com", "https://velvetfasion-a11y.github.io"]);
const SELLER = "Rensé Advisory (sole proprietorship, enskild firma), Brommavägen 7, 872 30 Kramfors, Sweden";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAY = 86400; // seconds

const cors = (req) => {
  const o = req.headers.get("origin");
  return { "access-control-allow-origin": ALLOWED_ORIGINS.has(o) ? o : "https://ettorehouse.com", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type", "vary": "origin" };
};
const json = (status, body, extra = {}) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...extra } });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const token = () => [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");
const unsubUrl = (env, t) => (env.PUBLIC_BASE || "https://list.ettorehouse.com") + "/unsubscribe?t=" + t;

// ---------- the three welcome emails ----------
// hero: one real photo from the site for each email (no generated or composited imagery)
export const EMAILS = {
  1: {
    subject: "Welcome to ETTORE",
    preview: "Quiet, considered essentials, finished to order.",
    hero: { src: "/assets/editorial/worn-men-positano-tee.jpg", alt: "ETTORE Positano Tee" },
    blocks: [
      { t: "p", s: "Welcome." },
      { t: "p", s: "ETTORE is a small house for quiet, considered essentials. One monogram. A palette of warm neutrals taken from stone, milk coffee and dry earth: Ivory, Latte, Natural Raw, Desert Dust, Heritage Brown, Cocoa and Espresso." },
      { t: "p", s: "We keep the range small on purpose. Each piece is named for a place we return to (Amalfi, Positano, Capri, Milano, Portofino, Como, Verona, Firenze), and each is finished to order." },
      { t: "p", s: "You will hear from us twice more in the coming days: once about the fabric and the monogram, and once about where to begin. After that, only when there is something worth saying." },
    ],
  },
  2: {
    subject: "The fabric, and the mark",
    preview: "Brushed organic cotton, and one small monogram.",
    hero: { src: "/assets/products/positano-tee-latte-detail.jpg", alt: "Detail of the ETTORE collar and monogram" },
    blocks: [
      { t: "p", s: "Two details, and little else." },
      { t: "p", s: "The fabric. The Amalfi Crewneck and the Milano Hoodie are cut from brushed organic cotton at 350 g/m², with a ribbed neckline, cuffs and hem and a relaxed, medium fit. The Positano Tee is a loose-knit single jersey in organic cotton at 215 g/m², panel-washed for a soft, stable finish." },
      { t: "p", s: "The mark. A single small monogram on the left chest of the Amalfi Crewneck and the Milano Hoodie, in gold. On the Verona Zip Jacket it is brown. On the Positano Tee, the ETTORE wordmark sits at the chest in brown, with the label printed inside the neck." },
      { t: "p", s: "Care is simple. Wash similar colours together, inside out, and follow the care label inside the garment." },
    ],
  },
  3: {
    subject: "Where to begin",
    preview: "Four pieces to start from, and how an order arrives.",
    hero: { src: "/assets/catalog/seated.jpg", alt: "ETTORE, worn" },
    blocks: [
      { t: "p", s: "If you would like a place to begin, we would start here." },
      { t: "paras", items: [
        "Positano Tee, Latte or Natural Raw. 990 kr. The simplest piece in the house.",
        "Amalfi Crewneck, in four tones. 1,690 kr. The one most people reach for first.",
        "Capri Sweatpant, Ivory or Latte. 1,790 kr. Brushed organic cotton, the wordmark on the left leg.",
        "Milano Hoodie, in four tones. 1,990 kr. The same cloth, with a double-layered hood.",
      ] },
      { t: "p", s: "How an order arrives. Every piece is finished to order, which takes one to three weeks. We would rather say so plainly than promise otherwise. Returns are accepted within 14 days, and the size guide on each piece uses real measurements." },
      { t: "link", s: "View the collection", href: SITE + "/collection/" },
      { t: "p", s: "If you have a question about fit, simply reply to this email." },
    ],
  },
};

const SERIF = "font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.7;color:#2b2420;";
export function buildEmail(env, n, t) {
  const e = EMAILS[n];
  const u = unsubUrl(env, t);
  const html_ = (b) => {
    if (b.t === "paras") return b.items.map((s) => '<p style="margin:0 0 14px;' + SERIF + '">' + esc(s) + "</p>").join("");
    if (b.t === "link") return '<p style="margin:4px 0 24px;' + SERIF + '"><a href="' + b.href + '" style="color:#2b2420;text-decoration:underline;text-underline-offset:4px;">' + esc(b.s) + "</a></p>";
    return '<p style="margin:0 0 20px;' + SERIF + '">' + esc(b.s) + "</p>";
  };
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' + esc(e.subject) + '</title></head>' +
    '<body style="margin:0;padding:0;background:#ffffff;">' +
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#ffffff;">' + esc(e.preview) + "&#847;&zwnj;&nbsp;".repeat(30) + "</div>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;"><tr><td align="center" style="padding:0 16px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">' +
    '<tr><td align="center" style="padding:44px 0 32px;"><img src="' + SITE + '/assets/brand/ettore-wordmark-brown.png" width="180" alt="ETTORE" style="display:block;border:0;width:180px;height:auto;"></td></tr>' +
    '<tr><td><img src="' + SITE + e.hero.src + '" width="600" alt="' + esc(e.hero.alt) + '" style="display:block;border:0;width:100%;height:auto;"></td></tr>' +
    '<tr><td style="padding:40px 8px 8px;">' + e.blocks.map(html_).join("") +
    '<p style="margin:12px 0 8px;' + SERIF + '">With care,<br>ETTORE</p></td></tr>' +
    '<tr><td style="padding:40px 8px 48px;border-top:1px solid #eee7e0;"><p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:#8a7f76;">You are receiving this because you joined the ETTORE list. <a href="' + u + '" style="color:#8a7f76;text-decoration:underline;">Unsubscribe</a> at any time.<br>' + esc(SELLER) + "</p></td></tr>" +
    "</table></td></tr></table></body></html>";
  const textBlocks = e.blocks.map((b) => b.t === "paras" ? b.items.join("\n") : b.t === "link" ? b.s + ": " + b.href : b.s);
  const text = textBlocks.join("\n\n") + "\n\nWith care,\nETTORE\n\n--\nYou are receiving this because you joined the ETTORE list. Unsubscribe at any time: " + u + "\n" + SELLER + "\n";
  return { subject: e.subject, html, text };
}
export const welcomeEmail = (env, t) => buildEmail(env, 1, t); // kept for previews

// ---------- sending: Resend only, and only when RESEND_API_KEY is set ----------
async function sendViaResend(env, to, t, n) {
  if (!env.RESEND_API_KEY) throw new Error("no_sender_configured");
  const m = buildEmail(env, n, t);
  const headers = { "List-Unsubscribe": "<" + unsubUrl(env, t) + ">, <mailto:" + REPLY_TO + "?subject=unsubscribe>", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" };
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json", "Idempotency-Key": "list-" + n + "-" + t.slice(0, 32) },
    body: JSON.stringify({ from: FROM, to: [to], reply_to: REPLY_TO, subject: m.subject, html: m.html, text: m.text, headers }) });
  if (!r.ok) throw new Error("resend_" + r.status + " " + (await r.text()).slice(0, 200));
  return "resend";
}

// Per-step columns. Step 1 = the original welcome_* columns.
const COLS = {
  1: { status: "welcome_status", attempts: "welcome_attempts", sent: "welcome_sent_at" },
  2: { status: "email2_status", attempts: "email2_attempts", sent: "email2_sent_at" },
  3: { status: "email3_status", attempts: "email3_attempts", sent: "email3_sent_at" },
};

// Claim-then-send so two runs can never send the same step twice. Returns a short result string.
async function deliverStep(env, row, n) {
  const c = COLS[n];
  const claimed = await env.DB.prepare("UPDATE list_signups SET " + c.status + "='sending', " + c.attempts + "=" + c.attempts + "+1 WHERE id=?1 AND " + c.status + " IN ('pending','failed') AND unsubscribed_at IS NULL").bind(row.id).run();
  if (!claimed.meta.changes) return "skipped";
  try {
    const via = await sendViaResend(env, row.email, row.token, n);
    await env.DB.prepare("UPDATE list_signups SET " + c.status + "='sent', " + c.sent + "=datetime('now'), last_error=NULL WHERE id=?1").bind(row.id).run();
    return "sent:" + via;
  } catch (e) {
    const noSender = String(e.message).startsWith("no_sender");
    await env.DB.prepare("UPDATE list_signups SET " + c.status + "=?2, " + c.attempts + "=" + c.attempts + "-?3, last_error=?4 WHERE id=?1").bind(row.id, noSender ? "pending" : "failed", noSender ? 1 : 0, ("email" + n + ": " + String(e.message)).slice(0, 300)).run();
    return "error:" + String(e.message).slice(0, 80);
  }
}

// Rows due for each step. A row is due only if it is subscribed and its status is pending/failed with < 5 attempts.
async function dueRows(env) {
  const base = "unsubscribed_at IS NULL";
  const q1 = "SELECT id, email, token, 1 AS step FROM list_signups WHERE " + base + " AND welcome_status IN ('pending','failed') AND welcome_attempts < 5 AND created_at > datetime('now','-7 days')";
  const q2 = "SELECT id, email, token, 2 AS step FROM list_signups WHERE " + base + " AND email2_status IN ('pending','failed') AND email2_attempts < 5 AND welcome_status='sent' AND welcome_sent_at <= datetime('now','-3 days')";
  const q3 = "SELECT id, email, token, 3 AS step FROM list_signups WHERE " + base + " AND email3_status IN ('pending','failed') AND email3_attempts < 5 AND welcome_status='sent' AND email2_status='sent' AND welcome_sent_at <= datetime('now','-7 days')";
  const r = await env.DB.prepare(q1 + " UNION ALL " + q2 + " UNION ALL " + q3 + " ORDER BY id, step LIMIT 40").all();
  return r.results;
}

async function runSequence(env) {
  const out = [];
  for (const r of await dueRows(env)) out.push({ id: r.id, step: r.step, result: await deliverStep(env, r, r.step) });
  return out;
}

// ---------- pages ----------
const page = (title, body) => new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>' + title + '</title></head><body style="margin:0;background:#fff;color:#2b2420;font-family:Georgia,serif;"><main style="max-width:480px;margin:0 auto;padding:96px 24px;text-align:center;"><p style="letter-spacing:.32em;font-size:14px;margin:0 0 40px;">ETTORE</p>' + body + '</main></body></html>', { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
const btn = 'style="font:inherit;font-size:14px;letter-spacing:.08em;background:#2b2420;color:#fff;border:0;padding:14px 28px;cursor:pointer;"';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(request) });
    if (url.pathname === "/health") return json(200, { ok: true, sender: env.RESEND_API_KEY ? "resend" : "none" });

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
      ctx.waitUntil(deliverStep(env, row, 1));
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

  // every 10 minutes: send the welcome emails that are due (a no-op while RESEND_API_KEY is not set)
  async scheduled(event, env, ctx) {
    await runSequence(env);
  },
};
