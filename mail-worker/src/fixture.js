// A sample Stripe Checkout Session (test data only) used by previews, /admin/simulate and the end-to-end test.
export function sampleSession(over = {}) {
  return {
    id: "cs_test_a1B2c3D4e5F6g7H8i9J0kLmNoPqRsTuV", object: "checkout.session", livemode: false, created: Math.floor(Date.now() / 1000) - 60, currency: "sek", payment_status: "paid",
    payment_intent: "pi_test_3Sample0000000001", amount_subtotal: 268000, amount_total: 268000, total_details: { amount_discount: 0, amount_shipping: 0, amount_tax: 0 },
    customer_details: { email: "hello@ettorehouse.com", name: "Sample Customer", phone: "+46700000000", address: { line1: "Sample Street 1", postal_code: "111 22", city: "Stockholm", country: "SE" } },
    collected_information: { shipping_details: { name: "Sample Customer", address: { line1: "Sample Street 1", line2: "", postal_code: "111 22", city: "Stockholm", state: "", country: "SE" } } },
    metadata: { items: JSON.stringify([{ slug: "monogram-crewneck-latte", size: "M", qty: 1 }, { slug: "wordmark-tee-latte", size: "L", qty: 1 }]) },
    ...over,
  };
}
