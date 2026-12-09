// Local test against `wrangler dev` (DRY_RUN=true). Usage: node scripts/test-local.mjs [baseUrl] [webhookSecret] [adminToken]
import crypto from "node:crypto";
const [,, base = "http://localhost:8788", secret = "whsec_localtest123", admin = "localadmin"] = process.argv;
const sign = (body, t = Math.floor(Date.now() / 1000)) => `t=${t},v1=${crypto.createHmac("sha256", secret).update(`${t}.${body}`).digest("hex")}`;
const session = (id, extra) => ({
  id, object: "checkout.session", payment_status: "paid", status: "complete",
  customer_details: { email: "test@example.com", phone: "+46701234567", name: "Test Kund", address: null },
  collected_information: { shipping_details: { name: "Test Kund", address: { line1: "Testgatan 1", line2: "", city: "Stockholm", postal_code: "11122", state: "", country: "SE" } } },
  ...extra,
});
const post = async (path, body, headers = {}) => {
  const raw = JSON.stringify(body);
  const r = await fetch(base + path, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: raw });
  return [r.status, await r.json()];
};
const hook = async (obj, type = "checkout.session.completed", badSig = false) => {
  const raw = JSON.stringify({ id: "evt_test", type, data: { object: obj } });
  const r = await fetch(base + "/stripe/webhook", { method: "POST", headers: { "stripe-signature": badSig ? "t=1,v1=00" : sign(raw) }, body: raw });
  return [r.status, await r.json()];
};
const run = Math.random().toString(36).slice(2, 8);
const results = [];
const check = (name, ok, info) => { results.push(ok); console.log(`${ok ? "PASS" : "FAIL"} ${name}${info ? "  " + JSON.stringify(info) : ""}`); };

let [s, b] = await hook(session(`cs_test_bad_${run}`, { metadata: { slug: "monogram-crewneck-desert-dust", size: "M" } }), undefined, true);
check("bad signature rejected", s === 400, b);
[s, b] = await hook(session(`cs_test_a_${run}`, { metadata: { slug: "monogram-crewneck-desert-dust", size: "M" } }));
check("paid session, mapped item -> dry_run", s === 200 && b.status === "dry_run", b);
[s, b] = await hook(session(`cs_test_a_${run}`, { metadata: { slug: "monogram-crewneck-desert-dust", size: "M" } }));
check("same session again -> duplicate (idempotent)", s === 200 && b.duplicate, b);
[s, b] = await hook(session(`cs_test_b_${run}`, { metadata: { slug: "monogram-hoodie-latte", size: "L" } }));
check("unmapped item (Caspar piece) -> manual_only", s === 200 && b.status === "manual_only" && b.unmapped === 1, b);
[s, b] = await hook(session(`cs_test_c_${run}`, { payment_status: "unpaid", metadata: { slug: "curve-quarter-zip", size: "L" } }));
check("unpaid (async) session waits", s === 200 && b.waiting, b);
[s, b] = await hook(session(`cs_test_d_${run}`, { metadata: {} , client_reference_id: "curve-quarter-zip_L" }));
check("payment-link fallback via client_reference_id", s === 200 && b.status === "dry_run", b);
[s, b] = await hook({ id: "x" }, "payment_intent.succeeded");
check("other event types ignored", s === 200 && b.ignored, b);
[s, b] = await post("/admin/dry-run", session(`cs_test_e_${run}`, { metadata: { items: JSON.stringify([{ slug: "monogram-crewneck-desert-dust", size: "S", qty: 2 }, { slug: "curve-quarter-zip", size: "XS" }, { slug: "wordmark-cap-espresso", size: "One size" }]) } }));
check("admin dry-run without token -> 401", s === 401);
[s, b] = await post("/admin/dry-run?quote=1", session(`cs_test_e_${run}`, { metadata: { items: JSON.stringify([{ slug: "monogram-crewneck-desert-dust", size: "S", qty: 2 }, { slug: "curve-quarter-zip", size: "XS" }, { slug: "wordmark-cap-espresso", size: "One size" }]) } }), { authorization: `Bearer ${admin}` });
check("multi-item dry-run payload built (XS quarter-zip unmapped)", s === 200 && b.order?.line_items?.length === 2 && b.unmapped?.length === 1, { line_items: b.order?.line_items, unmapped: b.unmapped });
console.log("ORDER PAYLOAD:", JSON.stringify(b.order, null, 1));
check("Printify accepted the payload for a shipping quote (no order created)", b.printify_shipping_quote?.status === 200, b.printify_shipping_quote);
console.log(results.every(Boolean) ? "ALL PASS" : "SOME FAILED");
