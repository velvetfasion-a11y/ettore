// Renders every email to HTML + text, and (with --png) PNG previews via headless Chrome.
// Usage: node scripts/render-previews.mjs /workspace/ettore-work/emails/previews [--png]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import * as T from "../src/templates.js";
import { orderFromSession, shipmentInfo } from "../src/order.js";
import { sampleSession } from "../src/fixture.js";
const out = process.argv[2] || "previews";
const png = process.argv.includes("--png");
fs.mkdirSync(out, { recursive: true });
const o = orderFromSession(sampleSession());
const o1 = orderFromSession(sampleSession({ amount_subtotal: 169000, amount_total: 169000, metadata: { slug: "monogram-crewneck-latte", size: "M" } }));
const unsub = "https://list.ettorehouse.com/unsubscribe?t=preview";
const v = {};
const set = {
  "01-order-confirmation": T.orderConfirmation(o, v),
  "02-in-production": T.inProduction(o, v),
  "03-shipped": T.shipped(o, shipmentInfo("postnord", "00000000000000000"), v),
  "04-delivered": T.delivered(o, { deliveredAt: new Date().toISOString() }, v),
  "05-refund": T.refund({ order: o1, amount: o1.total, cancelled: false }, v),
  "05b-cancelled": T.refund({ order: o1, amount: o1.total, cancelled: true }, v),
  "06-abandoned-checkout": T.abandonedCheckout(o1, unsub, v),
  "07-care-guide": T.careGuide(o1, unsub, v),
  "08-review-request": T.reviewRequest(o1, unsub, v),
  "09-back-in-stock": T.backInStock({ item: o1.items[0] }, unsub, v),
  "10-win-back": T.winBack(o1, unsub, v),
};
const chrome = ["google-chrome", "chromium", "chromium-browser"].find((c) => { try { execFileSync("which", [c]); return true; } catch { return false; } });
for (const [name, m] of Object.entries(set)) {
  fs.writeFileSync(path.join(out, name + ".html"), m.html);
  fs.writeFileSync(path.join(out, name + ".txt"), "Subject: " + m.subject + "\nPreview: " + m.preheader + "\n\n" + m.text);
  if (png && chrome) execFileSync(chrome, ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=700,3400", "--virtual-time-budget=4000", "--screenshot=" + path.resolve(out, name + ".png"), "file://" + path.resolve(out, name + ".html")], { stdio: "ignore" });
}
console.log(Object.keys(set).length + " emails rendered to " + out + (png ? " (with PNG)" : ""));
