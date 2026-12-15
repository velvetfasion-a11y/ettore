/* ETTORE: seller details, shared delivery copy and the legal pages (Terms, Returns, Privacy).
   Only facts that are verified live here. orgNo and vatNo are intentionally empty until they are
   confirmed: when filled in, they appear automatically on the Terms, Returns, Privacy and Client care pages. */
(() => {
  const SELLER = {
    brand: "ETTORE",
    name: "Rensé Advisory",
    form: "sole proprietorship (enskild firma)",
    street: "Brommavägen 7",
    postcode: "872 30",
    city: "Kramfors",
    country: "Sweden",
    email: "hello@ettorehouse.com",
    orgNo: "",   // Swedish organisation number, to be confirmed by the owner
    vatNo: "",   // EU VAT number (SE…01), to be confirmed by the owner
  };

  const COPY = {
    shipping: "Free shipping within the EU.",
    timing: "Each piece is finished to order. Allow 2–7 working days for finishing and dispatch, then about 2–7 working days of tracked delivery within the EU: 1–3 weeks in total. We deliver within 30 days of your order at the latest.",
    returns: "Changed your mind? You have 14 days from receiving your order to withdraw from the purchase. Pieces must be unworn and unwashed.",
    care: "Wash similar colours together, inside out. Do not iron directly on the ETTORE logo. Follow the care label inside the garment.",
    payment: "Secure checkout with Stripe: card, Apple Pay, Klarna and the other methods shown at checkout.",
  };

  const addressLine = `${SELLER.street}, ${SELLER.postcode} ${SELLER.city}, ${SELLER.country}`;
  const sellerLines = () => {
    const l = [`${SELLER.name} (${SELLER.form})`, addressLine, `Email: {email}`];
    if (SELLER.orgNo) l.push(`Organisation number: ${SELLER.orgNo}`);
    if (SELLER.vatNo) l.push(`VAT number: ${SELLER.vatNo}`);
    return l;
  };
  const UPDATED = "Last updated 15 December 2026";

  const pages = {
    terms: {
      title: "Terms of sale",
      intro: "These terms apply when you buy from ETTORE. Please read them before you order.",
      body: [
        ["h", "1. Who you are buying from"],
        ["p", `${SELLER.brand} is a brand of ${SELLER.name}. The seller is:`],
        ["box", sellerLines()],
        ["h", "2. Prices"],
        ["p", "All prices are in Swedish kronor (SEK) and include VAT. Shipping within the EU is free, so the price you see is the price you pay. We do not add fees at checkout. The total is shown again before you pay. A price shown on the site applies to orders placed while it is shown."],
        ["h", "3. Placing an order"],
        ["p", "Choose a piece, a colour and a size, add it to your bag or buy it straight away, then pay in our secure checkout. An order can contain one or more pieces. Your order is accepted when your payment is completed and you receive an order confirmation by email. Please check your size and delivery address before you pay."],
        ["p", "Product images are studio renders or product photographs of the pieces. The position and tone of the ETTORE logo may vary slightly, and measurements are approximate."],
        ["h", "4. Payment"],
        ["p", "Payment is handled by Stripe. You can pay by card, Apple Pay, Klarna or another method shown at checkout. Payment is taken when you place the order. We never see or store your card number. If you pay with Klarna, Klarna’s own terms apply to that payment."],
        ["h", "5. Made to order, delivery and shipping"],
        ["p", "Every piece is finished to order after you place your order, so nothing is held in stock. " + COPY.timing],
        ["p", "We deliver to addresses in the European Union, and shipping is free. We do not deliver outside the EU. You receive tracking details by email when your order is dispatched. Risk of loss passes to you when you or a person you name receives the parcel."],
        ["p", "If your order has not arrived within 30 days, write to us and we will find it or refund you."],
        ["h", "6. Your right to withdraw (14 days)"],
        ["p", "You may withdraw from your purchase without giving a reason within 14 days. The 14 days start on the day you, or a person you name, receive the goods."],
        ["p", "To withdraw, tell us clearly, for example by email to {email}. You can use the model withdrawal form on the {returns} page, but you do not have to. Send the goods back to us without undue delay and no later than 14 days after you tell us. Send them to the address below."],
        ["box", [`${SELLER.name}`, `${SELLER.street}`, `${SELLER.postcode} ${SELLER.city}`, `${SELLER.country}`]],
        ["p", "You pay the direct cost of returning the goods. Pieces must be unworn, unwashed and in the condition you received them. You may try a piece on as you would in a shop, but if you handle it more than is needed to check what it is like, you are responsible for any loss in value."],
        ["p", "We refund the price you paid, including the standard delivery cost (which is free), within 14 days of receiving your notice. We may wait until we have received the goods, or until you show that you have sent them back. We refund to the payment method you used."],
        ["h", "7. Faulty or incorrect goods"],
        ["p", "If a piece is faulty or not what you ordered, you have the rights given to consumers by Swedish law (the Consumer Sales Act, konsumentköplagen). You can complain within a reasonable time of finding the problem, and a complaint made within two months of finding it is always in time. The complaint period is three years from delivery. We will repair, replace, reduce the price or cancel the purchase as the law provides. If the piece is faulty, we pay the cost of returning it."],
        ["h", "8. Complaints and contact"],
        ["p", "Write to {email}. We aim to reply within two working days. If we cannot agree, you can ask the National Board for Consumer Disputes (Allmänna reklamationsnämnden, ARN), Box 174, 101 23 Stockholm, www.arn.se. You can also get advice from Konsumentverket (Hallå konsument)."],
        ["h", "9. Personal data"],
        ["p", "How we handle your personal data is described in our {privacy}."],
        ["h", "10. Governing law"],
        ["p", "Swedish law applies to these terms. If you live in another EU country, you also keep the mandatory consumer rights of the country where you live."],
      ],
    },
    returns: {
      title: "Returns & withdrawal",
      intro: "You have 14 days from receiving your order to change your mind.",
      body: [
        ["h", "How to return a piece"],
        ["ul", [
          "Write to {email} within 14 days of receiving your order. Include your name, the email you ordered with, and the piece and size.",
          "You can also use the online form: {withdraw}.",
          "Send the piece back, unworn and unwashed, within 14 days of telling us. Please pack it carefully and keep your proof of postage.",
          "Send it to the address below. You pay the cost of returning it, unless the piece is faulty or not what you ordered.",
          "We refund the price you paid to your original payment method within 14 days of receiving your notice. We may wait until the piece has arrived.",
        ]],
        ["box", [`${SELLER.name}`, `${SELLER.street}`, `${SELLER.postcode} ${SELLER.city}`, `${SELLER.country}`]],
        ["h", "Faulty or incorrect pieces"],
        ["p", "If a piece arrives faulty or is not what you ordered, write to {email} with a photo. We will arrange a repair, replacement or refund, and we pay the return cost. Your statutory rights are described in our {terms}."],
        ["h", "Model withdrawal form"],
        ["p", "You do not have to use this form. Copy it into an email to {email} if you like."],
        ["box", [
          `To: ${SELLER.name}, ${addressLine}, {email}`,
          "I/We [*] hereby give notice that I/We [*] withdraw from my/our [*] contract of sale of the following goods:",
          "Ordered on [*] / received on [*]:",
          "Name of consumer(s):",
          "Address of consumer(s):",
          "Signature of consumer(s) (only if this form is notified on paper):",
          "Date:",
          "[*] Delete as appropriate.",
        ]],
      ],
    },
    privacy: {
      title: "Privacy",
      intro: "This explains what personal data we handle when you visit ETTORE or place an order, and why.",
      body: [
        ["h", "Who is responsible"],
        ["p", `${SELLER.name} is the data controller for the personal data described here.`],
        ["box", sellerLines()],
        ["h", "What we collect"],
        ["ul", [
          "Order details you give at checkout: name, email, phone number, delivery and billing address, the piece, colour and size you ordered.",
          "Payment details. These are entered on Stripe’s checkout. We never see or store your card number.",
          "Your email address, if you join The List, together with a record of the consent wording you agreed to.",
          "Your email address, if you choose to type it in your bag. It is passed to Stripe so it is already filled in at checkout, and it joins The List only if you tick the box for that.",
          "Measurement data, only if you accept cookies: which pages are visited and, for orders, what was bought and for how much. See Cookies below.",
          "Messages you send us, and our replies.",
          "Technical data (such as IP address) that our hosting and checkout services process when you use the site.",
          "Pieces you save with the heart icon, which are kept only in your own browser (local storage) and are not sent to us.",
        ]],
        ["h", "Why we use it"],
        ["ul", [
          "To take payment, finish and deliver your order, and handle returns and complaints. This is necessary to fulfil our contract with you.",
          "To keep accounting records, as the Swedish Bookkeeping Act requires. This is a legal obligation.",
          "To send you emails from ETTORE about new pieces and offers, including a welcome email, if you join The List. This is based on your consent, which you can withdraw at any time by unsubscribing or by writing to {email}. Withdrawing does not affect anything done before.",
          "To prevent fraud and keep the site and checkout secure. This is our legitimate interest.",
        ]],
        ["p", "We do not sell your data. We use it to measure our advertising only if you accept cookies, and never for profiling beyond that."],
        ["h", "Who receives it"],
        ["ul", [
          "Stripe, which processes payments and helps prevent fraud.",
          "Cloudflare, which hosts the service that creates your payment session. It processes technical request data and the piece and size you chose. If that service cannot be reached, Netlify handles the same step as a fallback.",
          "Our production and fulfilment partners, who finish your piece and ship it. They receive your name, delivery address, and contact details where the carrier needs them, plus the order details.",
          "Delivery carriers, who deliver the parcel.",
          "GitHub, which hosts this website (GitHub Pages) and processes technical data such as your IP address.",
          "Cloudflare, which runs our checkout, email and List services, and, if you accept cookies, counts visits with Cloudflare Web Analytics (no cookies, no personal profile).",
          "Google (Google Analytics and Google Ads) and Pinterest, only if you accept cookies and only once we switch these tags on: they measure visits and the results of our ads.",
          "Cloudflare, which stores sign-ups to The List in our database. Only we can read them.",
          "Resend, which sends our emails, including the emails to The List and order emails. It receives your email address and, for order emails, your name and order details.",
        ]],
        ["p", "Stripe, GitHub, Cloudflare, Resend and Netlify may process data outside the EU/EEA, for example in the United States. Where they do, the transfer relies on safeguards such as the EU–US Data Privacy Framework or the EU Standard Contractual Clauses."],
        ["h", "How long we keep it"],
        ["p", "Order details are kept for as long as needed to deliver your order and handle returns and complaints, and then for the period the Bookkeeping Act requires, which is the current year plus seven years. Emails you send us are kept for as long as needed to answer you and deal with any follow-up. List sign-ups are kept until you withdraw your consent."],
        ["h", "Your rights"],
        ["p", "You can ask to see the data we hold about you, to have it corrected or erased, to restrict or object to how we use it, and to receive it in a portable format. You can withdraw your consent to emails from The List at any time. Write to {email}. You can also complain to the Swedish Authority for Privacy Protection (Integritetsskyddsmyndigheten, IMY), www.imy.se."],
        ["h", "Cookies and forms"],
        ["p", "When you first visit, a slim bar at the foot of the page asks whether you accept cookies. Until you press Accept, no analytics or advertising tags load. If you accept, we load Cloudflare Web Analytics (cookieless visit counts) and, once switched on, Google Analytics, Google Ads and the Pinterest tag, which set cookies to measure visits, purchases and our advertising. This is based on your consent. You can change your choice at any time with “Cookie settings” at the foot of every page; declining removes those cookies."],
        ["p", "Stripe’s checkout may use cookies or similar technology that are strictly necessary for payment and fraud prevention. These do not need consent."],
        ["p", "Your browser keeps a few small settings on your own device (local storage): what is in your bag, pieces you save, a discount code you entered, and whether you have closed the announcement bar or the invitation to The List, and your cookie choice. They stay on your device and are only used to make the site work as you asked. Our fonts are served from this site, so browsing ETTORE sends no requests to Google."],
        ["p", "The contact form on the Client care page opens your own email app with your message ready to send. Nothing reaches us until you press send in your email app. The List form saves your email address, with a record of your consent, to our database when you press “Join the list”. We use it only to send you emails from ETTORE about new pieces and offers."],
      ],
    },
  };

  window.ETTORE_LEGAL = { SELLER, COPY, addressLine, pages, UPDATED };
})();
