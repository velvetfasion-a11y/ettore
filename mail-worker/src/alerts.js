// ETTORE alerts: one short email to the owner when something fails, so it can be fixed straight away.
// Used by ettore-mail (site error reports, checkout and webhook failures) and ettore-fulfil (Printify order failures).
// Sent through Resend from the verified ettorehouse.com domain (SPF and DKIM pass).
export const ALERT_TO = ["zrvyb8re+ettore-alerts@mail.grokbot.com", "hello@ettorehouse.com"];
export const ALERT_FROM = "ETTORE Alerts <hello@ettorehouse.com>";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const shortLine = (s, n = 90) => { const x = String(s || "").replace(/\s+/g, " ").trim(); return x.length > n ? x.slice(0, n - 1) + "\u2026" : x; };

// fields: an object of label -> value (strings, or anything JSON can show). Returns { ok, id?, error? } and never throws.
export async function sendAlert(env, subject, fields) {
  const rows = Object.entries(fields || {}).filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v, null, 2)]);
  const text = rows.map(([k, v]) => k + ":\n" + v).join("\n\n");
  console.error("[ALERT] " + subject + "\n" + text.slice(0, 3000));
  if (!env.RESEND_API_KEY) return { ok: false, error: "no_sender" };
  const html = '<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;font-size:14px;color:#111">'
    + '<p style="font-size:16px;margin:0 0 16px"><strong>' + esc(subject) + "</strong></p>"
    + rows.map(([k, v]) => '<p style="margin:0 0 4px;color:#666;font-size:12px;text-transform:uppercase;letter-spacing:.06em">' + esc(k) + '</p><pre style="white-space:pre-wrap;word-break:break-word;margin:0 0 16px;font:13px/1.5 Menlo,Consolas,monospace;background:#f6f6f6;padding:10px">' + esc(v) + "</pre>").join("")
    + "</div>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ from: ALERT_FROM, to: ALERT_TO, subject: shortLine(subject, 150), text: subject + "\n\n" + text, html }),
    });
    const body = await res.text();
    if (!res.ok) { console.error("alert send failed", res.status, body.slice(0, 300)); return { ok: false, error: "resend_" + res.status }; }
    let id = null; try { id = JSON.parse(body).id; } catch {}
    return { ok: true, id };
  } catch (e) {
    console.error("alert send failed", e.message);
    return { ok: false, error: String(e.message || e) };
  }
}
