// ETTORE email templates. Pure functions: (data) -> { subject, preheader, html, text }. No network, no Cloudflare APIs,
// so scripts/render-previews.mjs can run them in Node. One layout for every email: white, one column, serif text,
// the ETTORE wordmark, hairline rules. At most one photograph (order emails show the ordered pieces as small thumbnails).
export const SITE = "https://ettorehouse.com";
export const FROM = "ETTORE <hello@ettorehouse.com>";
export const REPLY_TO = "hello@ettorehouse.com";
export const SELLER_NAME = "Rensé Advisory (sole proprietorship, enskild firma)";
export const SELLER_ADDRESS = "Brommavägen 7, 872 30 Kramfors, Sweden";
const INK = "#111111", MUTED = "#767676", RULE = "#e6e6e6";
const SERIF = "Georgia,'Times New Roman',serif", SANS = "Arial,Helvetica,sans-serif";

export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const money = (n, cur = "SEK") => {
  const v = Number(n) || 0, txt = v.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 });
  return cur === "SEK" ? txt + " kr" : txt + " " + cur;
};
export const dateLong = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Stockholm" });
export const addDays = (iso, n) => new Date(new Date(iso).getTime() + n * 86400000).toISOString();

// ---- building blocks ----
const p = (s, extra = "") => '<p style="margin:0 0 18px;font-family:' + SERIF + ";font-size:16px;line-height:1.7;color:" + INK + ";" + extra + '">' + s + "</p>";
const h1 = (s) => '<h1 style="margin:0 0 24px;font-family:' + SERIF + ";font-size:26px;line-height:1.3;font-weight:normal;color:" + INK + ';">' + esc(s) + "</h1>";
const label = (s) => '<p style="margin:0 0 8px;font-family:' + SANS + ";font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:" + MUTED + ';">' + esc(s) + "</p>";
const rule = '<tr><td style="padding:0;"><div style="border-top:1px solid ' + RULE + ';height:1px;line-height:1px;font-size:1px;">&nbsp;</div></td></tr>';
const section = (inner, pad = "28px 8px") => '<tr><td style="padding:' + pad + ';">' + inner + "</td></tr>";
export const button = (href, text) => '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 8px;"><tr><td style="background:' + INK + ';"><a href="' + esc(href) + '" style="display:inline-block;padding:14px 30px;font-family:' + SERIF + ";font-size:14px;letter-spacing:.08em;color:#ffffff;text-decoration:none;\">" + esc(text) + "</a></td></tr></table>";
const link = (href, text) => '<a href="' + esc(href) + '" style="color:' + INK + ';text-decoration:underline;">' + esc(text) + "</a>";
const small = (s, extra = "") => '<p style="margin:0 0 10px;font-family:' + SANS + ";font-size:12px;line-height:1.7;color:" + MUTED + ";" + extra + '">' + s + "</p>";

export function layout({ title, preheader, body, footer }) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>' + esc(title) + "</title></head>" +
    '<body style="margin:0;padding:0;background:#ffffff;">' +
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#ffffff;">' + esc(preheader) + "&#847;&zwnj;&nbsp;".repeat(30) + "</div>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;"><tr><td align="center" style="padding:0 16px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">' +
    '<tr><td align="center" style="padding:48px 0 40px;"><a href="' + SITE + '/" style="font-family:Georgia,\'Times New Roman\',serif;font-size:22px;letter-spacing:.46em;padding-left:.46em;color:' + INK + ';text-decoration:none;">ETTORE</a></td></tr>' +
    body + rule + '<tr><td style="padding:28px 8px 56px;">' + footer + "</td></tr></table></td></tr></table></body></html>";
}

// ---- footers ----
const legalLine = (v = {}) => esc(SELLER_NAME) + ", " + esc(SELLER_ADDRESS) + (v.orgNo ? "<br>Organisation number: " + esc(v.orgNo) : "") + (v.vatNo ? "<br>VAT number: " + esc(v.vatNo) : "");
const legalText = (v = {}) => SELLER_NAME + ", " + SELLER_ADDRESS + (v.orgNo ? "\nOrganisation number: " + v.orgNo : "") + (v.vatNo ? "\nVAT number: " + v.vatNo : "");
const siteLinks = () => link(SITE + "/legal/terms/", "Terms of sale") + " · " + link(SITE + "/legal/returns/", "Returns & withdrawal") + " · " + link(SITE + "/legal/privacy/", "Privacy");
export const footerService = (v) => small("You are receiving this because you placed an order at ETTORE. Questions: reply to this email or write to " + link("mailto:" + REPLY_TO, REPLY_TO) + ".") + small(siteLinks()) + small(legalLine(v));
export const footerMarketing = (v, unsub, why) => small(esc(why || "You are receiving this because you joined the ETTORE list.") + " " + link(unsub, "Unsubscribe") + " at any time.") + small(siteLinks()) + small(legalLine(v));
const textFooterService = (v) => "--\nYou are receiving this because you placed an order at ETTORE. Questions: reply to this email or write to " + REPLY_TO + ".\n" + legalText(v) + "\n";
const textFooterMarketing = (v, unsub, why) => "--\n" + (why || "You are receiving this because you joined the ETTORE list.") + " Unsubscribe at any time: " + unsub + "\n" + legalText(v) + "\n";

// ---- order blocks ----
export const itemName = (it) => it.name + (it.colour ? ", " + it.colour : "");
const itemRows = (o, { prices = true, thumbs = true } = {}) => o.items.map((it) =>
  '<tr>' + (thumbs && it.image ? '<td width="84" valign="top" style="padding:0 16px 20px 0;"><a href="' + esc(it.url) + '"><img src="' + esc(it.image) + '" width="72" alt="' + esc(it.name) + '" style="display:block;border:0;width:72px;height:auto;"></a></td>' : "") +
  '<td valign="top" style="padding:0 0 20px;font-family:' + SERIF + ";font-size:15px;line-height:1.6;color:" + INK + ';">' + esc(itemName(it)) + '<br><span style="color:' + MUTED + ";font-family:" + SANS + ';font-size:12px;">Size ' + esc(it.size) + " · Quantity " + it.qty + "</span></td>" +
  (prices && o.priced ? '<td valign="top" align="right" style="padding:0 0 20px 12px;font-family:' + SERIF + ";font-size:15px;color:" + INK + ';white-space:nowrap;">' + money(it.unit * it.qty, o.currency) + "</td>" : "") + "</tr>").join("");
const itemsTable = (o, opts) => '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + itemRows(o, opts) + "</table>";
const itemsText = (o, prices = true) => o.items.map((it) => "- " + itemName(it) + ", size " + it.size + ", quantity " + it.qty + (prices && o.priced ? ", " + money(it.unit * it.qty, o.currency) : "")).join("\n");
const totalRow = (l, v, strong) => '<tr><td style="padding:4px 0;font-family:' + SERIF + ";font-size:" + (strong ? 17 : 15) + "px;color:" + INK + ';">' + esc(l) + '</td><td align="right" style="padding:4px 0;font-family:' + SERIF + ";font-size:" + (strong ? 17 : 15) + "px;color:" + INK + ';">' + v + "</td></tr>";
const totalsTable = (o) => '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ' + RULE + ';padding-top:12px;">' +
  totalRow("Subtotal", money(o.subtotal, o.currency)) + (o.discount > 0 ? totalRow("Discount", "−" + money(o.discount, o.currency)) : "") +
  totalRow("Shipping", o.shipping > 0 ? money(o.shipping, o.currency) : "Complimentary") + (o.tax > 0 ? totalRow("Of which VAT", money(o.tax, o.currency)) : "") +
  totalRow("Total", money(o.total, o.currency), true) + "</table>" + small("All prices are in Swedish kronor and include VAT. Shipping within the EU is free.", "margin-top:10px;");
const totalsText = (o) => "Subtotal: " + money(o.subtotal, o.currency) + (o.discount > 0 ? "\nDiscount: -" + money(o.discount, o.currency) : "") + "\nShipping: " + (o.shipping > 0 ? money(o.shipping, o.currency) : "Complimentary") + (o.tax > 0 ? "\nOf which VAT: " + money(o.tax, o.currency) : "") + "\nTotal: " + money(o.total, o.currency) + "\nAll prices are in Swedish kronor and include VAT. Shipping within the EU is free.";
export const addressLines = (a) => [a.name, a.line1, a.line2, [a.postal, a.city].filter(Boolean).join(" "), [a.state, a.countryName || a.country].filter(Boolean).join(", ")].filter(Boolean);
const addressHtml = (a) => addressLines(a).map(esc).join("<br>");
const kv = (pairs) => '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + pairs.map(([k, v]) => '<tr><td style="padding:3px 0;font-family:' + SANS + ";font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:" + MUTED + ';width:150px;" valign="top">' + esc(k) + '</td><td style="padding:3px 0;font-family:' + SERIF + ";font-size:15px;color:" + INK + ';">' + v + "</td></tr>").join("") + "</table>";
const sign = p("With care,<br>ETTORE", "margin-bottom:0;");

// ---- the withdrawal information (confirmation of the contract: Konsumentverket / Directive 2011/83 art. 8(7), Annex I) ----
const WITHDRAW = [
  "You may withdraw from your purchase within 14 days without giving a reason. The 14 days start on the day you, or a person you name, receive the goods.",
  "To withdraw, tell us clearly, for example by email to " + REPLY_TO + ", or use the online form " + SITE + "/withdraw/ (Withdraw from contract). You can also use the model withdrawal form below; you do not have to use it. The details are on the page " + SITE + "/legal/returns/.",
  "Send the goods back to us without undue delay and no later than 14 days after you tell us that you withdraw, to: " + SELLER_NAME + ", " + SELLER_ADDRESS + ". You pay the direct cost of returning the goods. Pieces must be unworn, unwashed and in the condition you received them.",
  "We refund the price you paid, including the standard delivery cost (which is free), within 14 days of receiving your notice, to the payment method you used. We may wait until we have received the goods back, or until you show that you have sent them.",
  "If a piece is faulty or not what you ordered, you have the rights given to consumers by Swedish law (konsumentköplagen). They are described in our Terms of sale: " + SITE + "/legal/terms/.",
];
const FORM = [
  "To: " + SELLER_NAME + ", " + SELLER_ADDRESS + ", " + REPLY_TO,
  "I/We [*] hereby give notice that I/We [*] withdraw from my/our [*] contract of sale of the following goods [*]:",
  "Ordered on [*] / received on [*]:",
  "Name of consumer(s):",
  "Address of consumer(s):",
  "Signature of consumer(s) (only if this form is notified on paper):",
  "Date:",
  "[*] Delete as appropriate.",
];
const withdrawHtml = () => label("Your right to withdraw (14 days)") + WITHDRAW.map((t) => small(esc(t), "color:" + INK + ";font-size:13px;")).join("") +
  '<p style="margin:18px 0 8px;font-family:' + SANS + ";font-size:12px;font-weight:bold;color:" + INK + ';">Model withdrawal form</p>' + small("(Complete and return this form only if you wish to withdraw from the contract.)") + FORM.map((t) => small(esc(t), "color:" + INK + ";font-size:13px;")).join("");
const withdrawText = () => "YOUR RIGHT TO WITHDRAW (14 DAYS)\n" + WITHDRAW.join("\n\n") + "\n\nMODEL WITHDRAWAL FORM\n(Complete and return this form only if you wish to withdraw from the contract.)\n" + FORM.join("\n") + "\n";

const make = ({ subject, preheader, body, footer, text }) => ({ subject, preheader, html: layout({ title: subject, preheader, body, footer }), text });
const first = (o) => (o.name || "").trim().split(/\s+/)[0];

// ================= TRANSACTIONAL =================
export function orderConfirmation(o, v = {}) {
  const subject = "Your ETTORE order " + o.ref;
  const preheader = "Thank you. Here is everything about your order, and how to change your mind.";
  const body = section(h1("Thank you" + (first(o) ? ", " + first(o) : "") + ".") + p("We have received your order and your payment. Each piece is finished to order, which takes one to three weeks. We will write to you when it goes into production and again when it ships, with tracking.")) + rule +
    section(kv([["Order", esc(o.ref)], ["Date", esc(dateLong(o.createdAt))], ["Email", esc(o.email)]])) + rule +
    section(label("Your order") + itemsTable(o) + totalsTable(o)) + rule +
    section(label("Delivery address") + p(addressHtml(o.address), "margin-bottom:6px;") + (o.phone ? small(esc(o.phone)) : "") + small("If anything here is wrong, reply to this email as soon as you can.")) + rule +
    section(withdrawHtml()) + rule + section(p("Questions about your order? Reply to this email and we will answer personally.") + sign);
  const text = "Thank you" + (first(o) ? ", " + first(o) : "") + ".\n\nWe have received your order and your payment. Each piece is finished to order, which takes one to three weeks. We will write to you when it goes into production and again when it ships, with tracking.\n\nOrder: " + o.ref + "\nDate: " + dateLong(o.createdAt) + "\nEmail: " + o.email + "\n\nYOUR ORDER\n" + itemsText(o) + "\n\n" + totalsText(o) + "\n\nDELIVERY ADDRESS\n" + addressLines(o.address).join("\n") + (o.phone ? "\n" + o.phone : "") + "\nIf anything here is wrong, reply to this email as soon as you can.\n\n" + withdrawText() + "\nQuestions about your order? Reply to this email and we will answer personally.\n\nWith care,\nETTORE\n\n" + textFooterService(v);
  return make({ subject, preheader, body, footer: footerService(v), text });
}

export function inProduction(o, v = {}) {
  const subject = "Your ETTORE order is being made";
  const preheader = "Order " + o.ref + " has gone into production.";
  const body = section(h1("Your order is being made.") + p("Order " + esc(o.ref) + " has gone into production. Each piece is finished to order, so it takes a little time. We will write again the moment it ships, with tracking.") + itemsTable(o, { prices: false, thumbs: false }) + p("Nothing is needed from you.", "margin-top:8px;margin-bottom:0;")) + rule + section(sign);
  const text = "Your order is being made.\n\nOrder " + o.ref + " has gone into production. Each piece is finished to order, so it takes a little time. We will write again the moment it ships, with tracking.\n\n" + itemsText(o, false) + "\n\nNothing is needed from you.\n\nWith care,\nETTORE\n\n" + textFooterService(v);
  return make({ subject, preheader, body, footer: footerService(v), text });
}

export function shipped(o, s, v = {}) {
  const subject = "Your ETTORE order is on its way";
  const preheader = "Order " + o.ref + " has shipped with " + s.carrierName + ".";
  const body = section(h1("Your order is on its way.") + p("Order " + esc(o.ref) + " has left us and is with " + esc(s.carrierName) + ". The carrier's page shows where it is and when it will arrive.") +
      kv([["Carrier", esc(s.carrierName)], ["Tracking number", esc(s.number)]]) + (s.url ? button(s.url, "Track your parcel") : "")) + rule +
    section(label("Delivering to") + p(addressHtml(o.address), "margin-bottom:0;")) + rule +
    section(label("In this parcel") + itemsTable(o, { prices: false, thumbs: false }) + small("You have 14 days from the day you receive it to change your mind. The details are in your order confirmation and at " + link(SITE + "/legal/returns/", "ettorehouse.com/legal/returns"), "margin-top:6px;")) + rule + section(sign);
  const text = "Your order is on its way.\n\nOrder " + o.ref + " has left us and is with " + s.carrierName + ". The carrier's page shows where it is and when it will arrive.\n\nCarrier: " + s.carrierName + "\nTracking number: " + s.number + (s.url ? "\nTrack your parcel: " + s.url : "") + "\n\nDELIVERING TO\n" + addressLines(o.address).join("\n") + "\n\nIN THIS PARCEL\n" + itemsText(o, false) + "\n\nYou have 14 days from the day you receive it to change your mind. Details: " + SITE + "/legal/returns/\n\nWith care,\nETTORE\n\n" + textFooterService(v);
  return make({ subject, preheader, body, footer: footerService(v), text });
}

export function delivered(o, d, v = {}) {
  const until = dateLong(addDays(d.deliveredAt, 14));
  const subject = "Your ETTORE order has arrived";
  const preheader = "We hope you love it. You can change your mind until " + until + ".";
  const body = section(h1("Your order has arrived.") + p("Order " + esc(o.ref) + " was delivered on " + esc(dateLong(d.deliveredAt)) + ". We hope it is exactly what you imagined.") +
      p("If it is not, you can change your mind until <strong>" + esc(until) + "</strong>: write to " + link("mailto:" + REPLY_TO, REPLY_TO) + " and we will take care of the rest. How it works: " + link(SITE + "/legal/returns/", "returns & withdrawal") + ". You can withdraw online: " + link(SITE + "/withdraw/", "Withdraw from contract") + ".") +
      p("In a few days we will send a short note on looking after your piece.", "margin-bottom:0;")) + rule + section(sign);
  const text = "Your order has arrived.\n\nOrder " + o.ref + " was delivered on " + dateLong(d.deliveredAt) + ". We hope it is exactly what you imagined.\n\nIf it is not, you can change your mind until " + until + ": write to " + REPLY_TO + " and we will take care of the rest. How it works: " + SITE + "/legal/returns/\nWithdraw online: " + SITE + "/withdraw/\n\nIn a few days we will send a short note on looking after your piece.\n\nWith care,\nETTORE\n\n" + textFooterService(v);
  return make({ subject, preheader, body, footer: footerService(v), text });
}

export function refund(r, v = {}) {
  const o = r.order;
  const subject = r.cancelled ? "Your ETTORE order has been cancelled" : "Your ETTORE refund";
  const preheader = "We have refunded " + money(r.amount, o.currency) + " to your original payment method.";
  const head = r.cancelled ? "Your order has been cancelled." : "Your refund is on its way.";
  const lead = r.cancelled ? "Order " + esc(o.ref) + " has been cancelled and refunded in full." : "We have refunded " + esc(money(r.amount, o.currency)) + " for order " + esc(o.ref) + ".";
  const body = section(h1(head) + p(lead + " The money goes back to the payment method you used. Your bank usually shows it within 5 to 10 business days.") + kv([["Order", esc(o.ref)], ["Refunded", esc(money(r.amount, o.currency))]]) +
      p("If you have questions, reply to this email.", "margin:18px 0 0;")) + rule + section(sign);
  const text = head + "\n\n" + (r.cancelled ? "Order " + o.ref + " has been cancelled and refunded in full." : "We have refunded " + money(r.amount, o.currency) + " for order " + o.ref + ".") + " The money goes back to the payment method you used. Your bank usually shows it within 5 to 10 business days.\n\nOrder: " + o.ref + "\nRefunded: " + money(r.amount, o.currency) + "\n\nIf you have questions, reply to this email.\n\nWith care,\nETTORE\n\n" + textFooterService(v);
  return make({ subject, preheader, body, footer: footerService(v), text });
}

// ================= LIFECYCLE (consent for everything marketing; every one carries an unsubscribe link) =================
const one = (o) => o.items[0];
const piece = (o) => o.items.length > 1 ? "your pieces" : one(o).name;
export function abandonedCheckout(o, unsub, v = {}) {
  const subject = "Your bag at ETTORE";
  const preheader = "You left before finishing. " + (o.items.length > 1 ? "Your pieces are" : "It is") + " still here.";
  const url = o.resumeUrl || SITE + "/collection/";
  const body = section(h1("You left before finishing.") + p("You started an order and did not complete it. If you would like to return to it, " + (o.items.length > 1 ? "your pieces are" : "it is") + " here.") + itemsTable(o, { prices: false }) + button(url, "Return to your bag") +
      p("Or " + link(SITE + "/collection/", "return to the shop") + ".", "margin:12px 0 0;font-size:14px;") +
      p("If you had a question about size or delivery, reply to this email and we will answer personally.", "margin:16px 0 0;")) + rule + section(sign);
  const why = "You are receiving this one reminder because you joined the ETTORE list and started an order.";
  const text = "You left before finishing.\n\nYou started an order and did not complete it. If you would like to return to it:\n" + url + "\n\n" + itemsText(o, false) + "\n\nOr return to the shop: " + SITE + "/collection/\n\nIf you had a question about size or delivery, reply to this email and we will answer personally.\n\nWith care,\nETTORE\n\n" + textFooterMarketing(v, unsub, why);
  return make({ subject, preheader, body, footer: footerMarketing(v, unsub, why), text });
}
export function careGuide(o, unsub, v = {}) {
  const subject = "Looking after " + (o.items.length > 1 ? "your ETTORE pieces" : "your " + one(o).name);
  const preheader = "Three simple habits, so it lasts.";
  const body = section(h1("Looking after " + piece(o) + ".") + p("A few simple habits help it last.") +
      p("<strong>Wash</strong> similar colours together, inside out, and follow the care label inside the garment.") + p("<strong>Dry</strong> flat or on a line, away from direct heat, so the shape holds.") + p("<strong>Store</strong> folded, somewhere dry.") +
      p("If anything is not right, reply to this email.", "margin-bottom:0;")) + rule + section(sign);
  const text = "Looking after " + piece(o) + ".\n\nA few simple habits help it last.\n\nWash similar colours together, inside out, and follow the care label inside the garment.\nDry flat or on a line, away from direct heat, so the shape holds.\nStore folded, somewhere dry.\n\nIf anything is not right, reply to this email.\n\nWith care,\nETTORE\n\n" + textFooterMarketing(v, unsub, "You are receiving this because you placed an order at ETTORE.");
  return make({ subject, preheader, body, footer: footerMarketing(v, unsub, "You are receiving this because you placed an order at ETTORE."), text });
}
export function reviewRequest(o, unsub, v = {}) {
  const subject = "How is your " + (o.items.length > 1 ? "ETTORE order" : one(o).name) + "?";
  const preheader = "A line or two, in your own words, would mean a great deal.";
  const body = section(h1("How is it?") + p("You have had " + esc(piece(o)) + " for a little while now. We would like to know how it fits, how it feels and how you wear it.") + p("Reply to this email with a line or two. We read every one, and it helps us decide what to make next.", "margin-bottom:0;")) + rule + section(sign);
  const text = "How is it?\n\nYou have had " + piece(o) + " for a little while now. We would like to know how it fits, how it feels and how you wear it.\n\nReply to this email with a line or two. We read every one, and it helps us decide what to make next.\n\nWith care,\nETTORE\n\n" + textFooterMarketing(v, unsub);
  return make({ subject, preheader, body, footer: footerMarketing(v, unsub), text });
}
export function backInStock(b, unsub, v = {}) {
  const it = b.item, subject = it.name + " in size " + it.size + " is back";
  const preheader = itemName(it) + ", size " + it.size + ", is available again.";
  const body = section(h1("It is back.") + p("You asked us to tell you when " + esc(itemName(it)) + " in size " + esc(it.size) + " is available again. It is.") + (it.image ? '<a href="' + esc(it.url) + '"><img src="' + esc(it.image) + '" width="600" alt="' + esc(it.name) + '" style="display:block;border:0;width:100%;height:auto;margin:0 0 24px;"></a>' : "") + button(it.url, "View the piece")) + rule + section(sign);
  const text = "It is back.\n\nYou asked us to tell you when " + itemName(it) + " in size " + it.size + " is available again. It is.\n\n" + it.url + "\n\nWith care,\nETTORE\n\n" + textFooterMarketing(v, unsub, "You are receiving this because you asked to be told when this piece came back.");
  return make({ subject, preheader, body, footer: footerMarketing(v, unsub, "You are receiving this because you asked to be told when this piece came back."), text });
}
export function winBack(o, unsub, v = {}) {
  const subject = "A quiet note from ETTORE";
  const preheader = "Nothing to announce. Only a hello.";
  const body = section(h1("Hello again.") + p("It has been a while since " + esc(piece(o)) + ". We wanted to say thank you, and to let you know the house is open whenever you would like to look around.") + button(SITE + "/", "Visit ETTORE") + p("If you would rather not hear from us, you can unsubscribe below. We will not mind.", "margin:16px 0 0;")) + rule + section(sign);
  const text = "Hello again.\n\nIt has been a while since " + piece(o) + ". We wanted to say thank you, and to let you know the house is open whenever you would like to look around.\n" + SITE + "/\n\nIf you would rather not hear from us, you can unsubscribe below. We will not mind.\n\nWith care,\nETTORE\n\n" + textFooterMarketing(v, unsub);
  return make({ subject, preheader, body, footer: footerMarketing(v, unsub), text });
}

// ================= WITHDRAWAL ACKNOWLEDGEMENT (Directive 2023/2673: acknowledgement of receipt on a durable medium, with the content of the withdrawal and the date and time of submission) =================
export const stockholmTime = (iso) => {
  const d = new Date(iso);
  const day = d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Stockholm" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Stockholm" });
  return day + " at " + time + " (Stockholm time)";
};
export function withdrawalAck(w, v = {}) {
  const when = stockholmTime(w.submittedAt);
  const subject = (w.copy ? "Copy: " : "") + "We have received your withdrawal" + (w.order ? ", order " + w.order : "");
  const preheader = "Confirmation of receipt of your withdrawal from the contract, submitted " + when + ".";
  const rows = [["Submitted", esc(when)], ["Name", esc(w.name)], ["Order number", esc(w.order)], ["Email", esc(w.email)]];
  if (w.items) rows.push(["Items", esc(w.items)]);
  const lead = w.copy ? "A customer submitted a withdrawal from the contract on the website. This is the copy for ETTORE." : "We have received your withdrawal from the contract. This email confirms that we received it.";
  const body = section(h1(w.copy ? "Withdrawal received." : "We have received your withdrawal.") + p(lead) + kv(rows)) + rule +
    section(label("What happens next") + p("Please send the goods back, unworn and unwashed, without undue delay and no later than 14 days after you told us. Send them to: " + esc(SELLER_NAME) + ", " + esc(SELLER_ADDRESS) + ". You pay the direct cost of returning the goods, unless the piece is faulty or not what you ordered.") +
      p("We refund the price you paid within 14 days of receiving your withdrawal, to the payment method you used. We may wait until we have received the goods back, or until you show that you have sent them.") +
      p("How to return a piece: " + link(SITE + "/legal/returns/", "returns & withdrawal") + ".", "margin-bottom:0;")) + rule + section(sign);
  const text = (w.copy ? "A customer submitted a withdrawal from the contract on the website. This is the copy for ETTORE." : "We have received your withdrawal from the contract. This email confirms that we received it.") +
    "\n\nSubmitted: " + when + "\nName: " + w.name + "\nOrder number: " + w.order + "\nEmail: " + w.email + (w.items ? "\nItems: " + w.items : "") +
    "\n\nWHAT HAPPENS NEXT\nPlease send the goods back, unworn and unwashed, without undue delay and no later than 14 days after you told us. Send them to: " + SELLER_NAME + ", " + SELLER_ADDRESS + ". You pay the direct cost of returning the goods, unless the piece is faulty or not what you ordered.\n\nWe refund the price you paid within 14 days of receiving your withdrawal, to the payment method you used. We may wait until we have received the goods back, or until you show that you have sent them.\n\nHow to return a piece: " + SITE + "/legal/returns/\n\nWith care,\nETTORE\n\n" + textFooterService(v);
  return make({ subject, preheader, body, footer: footerService(v), text });
}
