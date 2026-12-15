/* ETTORE: "Withdraw from contract" (EU Directive 2023/2673, the online withdrawal function).
   Two steps on one page: 1) the statement (name, order number, email, items optional) 2) review + "Confirm withdrawal".
   The confirmed statement goes to the ettore-mail Worker (POST /api/withdraw), which logs it in D1 and emails an
   acknowledgement of receipt to the customer, with a copy to hello@ettorehouse.com.
   The storefront app (app.js) renders "Not found" for unknown routes, so this file runs after it and draws this page itself. */
(() => {
  const ENDPOINT = "https://ettore-mail.velvetfasion.workers.dev/api/withdraw";
  const main = document.getElementById("main");
  if (!main) return;
  const root = new URL(document.baseURI).pathname;
  const isWithdraw = () => {
    const p = location.pathname.startsWith(root) ? location.pathname.slice(root.length) : location.pathname;
    return p.split("/").filter((x) => x && x !== "index.html").join("/") === "withdraw";
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let draft = null;

  const intro = `
    <div class="eyebrow">Returns &amp; withdrawal</div>
    <h1>Withdraw from contract</h1>
    <p class="lead">You may withdraw from your purchase within 14 days of receiving it, without giving a reason.</p>`;

  const formStep = () => `
    <article class="prose fade wd wd-live">
      ${intro}
      <form class="form wd-form" id="wd-form" novalidate>
        <label class="field">Name <input name="name" autocomplete="name" required maxlength="120" value="${esc(draft?.name)}"></label>
        <label class="field">Order number <input name="order" autocomplete="off" required maxlength="80" value="${esc(draft?.order)}" placeholder="For example ET-1A2B3C4D"></label>
        <p class="wd-hint">You find your order number in your order confirmation email.</p>
        <label class="field">Email <input name="email" type="email" autocomplete="email" required maxlength="254" value="${esc(draft?.email)}"></label>
        <p class="wd-hint">We send the confirmation of receipt to this address.</p>
        <label class="field">Items <span class="wd-opt">(optional)</span> <textarea name="items" rows="3" maxlength="500">${esc(draft?.items)}</textarea></label>
        <label class="wd-hp" aria-hidden="true">Website <input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="wd-error" role="alert" hidden></p>
        <div><button class="btn btn-dark" type="submit">Continue</button></div>
      </form>
      <p class="wd-note">You can also withdraw by email to <a href="mailto:hello@ettorehouse.com">hello@ettorehouse.com</a>, or with the model withdrawal form on the <a href="legal/returns/">Returns &amp; withdrawal</a> page.</p>
    </article>`;

  const reviewStep = () => `
    <article class="prose fade wd wd-live">
      ${intro}
      <h2 class="wd-h2">Please check your withdrawal</h2>
      <dl class="wd-review">
        <dt>Name</dt><dd>${esc(draft.name)}</dd>
        <dt>Order number</dt><dd>${esc(draft.order)}</dd>
        <dt>Email</dt><dd>${esc(draft.email)}</dd>
        ${draft.items ? `<dt>Items</dt><dd>${esc(draft.items)}</dd>` : ""}
      </dl>
      <p>By confirming, you withdraw from the contract of sale for this order.</p>
      <p class="wd-error" role="alert" hidden></p>
      <div class="wd-actions">
        <button class="btn btn-dark" type="button" id="wd-confirm">Confirm withdrawal</button>
        <button class="wd-back" type="button" id="wd-back">Change details</button>
      </div>
    </article>`;

  const doneStep = (when) => `
    <article class="prose fade wd wd-live">
      <div class="eyebrow">Returns &amp; withdrawal</div>
      <h1>We have received your withdrawal.</h1>
      <p class="lead">Thank you${draft.name ? ", " + esc(draft.name.split(/\s+/)[0]) : ""}.</p>
      <p>Your withdrawal from the contract for order ${esc(draft.order)} was submitted on ${esc(when)}.</p>
      <p>We are sending a confirmation of receipt to ${esc(draft.email)}, with the content of your withdrawal and the date and time it was submitted.</p>
      <p>Please send the goods back, unworn and unwashed, without undue delay and no later than 14 days after today, to Rensé Advisory, Brommavägen 7, 872 30 Kramfors, Sweden. How to return a piece: <a href="legal/returns/">Returns &amp; withdrawal</a>.</p>
      <a class="btn btn-dark" href="./">Back to ETTORE</a>
    </article>`;

  const showError = (msg) => { const e = main.querySelector(".wd-error"); if (e) { e.textContent = msg; e.hidden = false; } };
  const top = () => window.scrollTo(0, 0);

  function bindForm() {
    const f = main.querySelector("#wd-form");
    f.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const d = new FormData(f);
      const v = { name: String(d.get("name") || "").trim(), order: String(d.get("order") || "").trim(), email: String(d.get("email") || "").trim(), items: String(d.get("items") || "").trim(), website: String(d.get("website") || "") };
      if (!v.name) return showError("Please enter your name.");
      if (!v.order) return showError("Please enter your order number.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return showError("Please enter a valid email address.");
      draft = v;
      main.innerHTML = reviewStep();
      bindReview();
      top();
    });
  }
  function bindReview() {
    main.querySelector("#wd-back").addEventListener("click", () => { main.innerHTML = formStep(); bindForm(); top(); });
    main.querySelector("#wd-confirm").addEventListener("click", async (ev) => {
      const b = ev.currentTarget;
      b.disabled = true; b.textContent = "Sending…";
      try {
        const r = await fetch(ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(draft) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.ok) throw new Error(j.error || "failed");
        main.innerHTML = doneStep(j.submitted || "");
        top();
      } catch (e) {
        b.disabled = false; b.textContent = "Confirm withdrawal";
        if (window.ettoreError) window.ettoreError("Withdrawal form could not be sent", e);
        else showError("We could not send your withdrawal just now. Please try again, or write to hello@ettorehouse.com.");
      }
    });
  }
  function draw() {
    if (!isWithdraw()) return;
    if (main.querySelector(".wd-live")) return;
    document.title = "Withdraw from contract · ETTORE";
    main.innerHTML = formStep();
    bindForm();
  }
  window.addEventListener("ettore:route", () => { if (isWithdraw()) { document.title = "Withdraw from contract · ETTORE"; if (!main.querySelector(".wd-live")) { main.innerHTML = formStep(); bindForm(); } } });
  const t = setInterval(() => { if (isWithdraw() && !main.querySelector(".wd-live")) draw(); }, 250);
  setTimeout(() => clearInterval(t), 20000);
  draw();
})();
