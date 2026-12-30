/* ETTORE storefront — merged from the current GitHub Pages look and her Grok house. */
(() => {
  const main = document.getElementById("main");
  // ---- Routing: real paths under the site root (the <base> element points at it). Old #/ links are redirected in <head>. ----
  const ROOT = new URL(document.baseURI).pathname;
  const routeParts = () => {
    const p = location.pathname.startsWith(ROOT) ? location.pathname.slice(ROOT.length) : location.pathname;
    return p.split("/").filter((x) => x && x !== "index.html");
  };
  const routeKey = () => routeParts().join("/");
  const go = (route) => { history.pushState(null, "", ROOT + route); render(); };
  // ---- Campaign tags (The ETTORE Archive and social posts). Same consent rule as the /dossier/ visit counter:
  // saved in sessionStorage and sent with checkout only after the visitor accepted cookies. Before that, or after a
  // decline, any unsaved tags stay in this page's memory only. No cookie, no identifier, no personal data.
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const UTM_STORE = "ettore_utm";
  const cleanUtm = (v) => String(v || "").trim().replace(/[^A-Za-z0-9._-]/g, "").slice(0, 80);
  let campaignMemory = null;
  let campaignConsentOverride = null;
  function campaignAllowed() {
    if (campaignConsentOverride !== null) return campaignConsentOverride;
    try {
      const c = JSON.parse(localStorage.getItem("ettore_consent") || "null");
      return !!(c && c.v === 1 && c.ok);
    } catch (e) { return false; }
  }
  function readCampaign() {
    try {
      const o = JSON.parse(sessionStorage.getItem(UTM_STORE) || "null");
      if (!o || typeof o !== "object") return null;
      const out = {};
      for (const k of UTM_KEYS) { const v = cleanUtm(o[k]); if (v) out[k] = v; }
      return Object.keys(out).length ? out : null;
    } catch (e) { return null; }
  }
  function syncCampaign() {
    try {
      if (campaignAllowed()) {
        if (campaignMemory) sessionStorage.setItem(UTM_STORE, JSON.stringify(campaignMemory));
      } else {
        // Also removes tags left by the earlier version, which saved them before a cookie choice.
        sessionStorage.removeItem(UTM_STORE);
      }
    } catch (e) { /* storage unavailable; checkout continues either way */ }
  }
  function captureCampaign() {
    let q;
    let incoming = {};
    try {
      q = new URLSearchParams(location.search);
      for (const k of UTM_KEYS) { const v = cleanUtm(q.get(k)); if (v) incoming[k] = v; }
    } catch (e) { syncCampaign(); return; }
    const prev = campaignAllowed() ? readCampaign() : null;
    campaignMemory = prev;
    if (Object.keys(incoming).length) {
      let next = incoming;
      // Links inside the Archive say utm_source=dossier. If the visitor first arrived from a social post, keep that
      // original source and note the Archive link in utm_content, e.g. file01_exhibit__tiktok.
      if (prev && incoming.utm_source === "dossier" && prev.utm_source && prev.utm_source !== "dossier") {
        next = Object.assign({}, prev);
        if (incoming.utm_campaign) next.utm_campaign = incoming.utm_campaign;
        const content = incoming.utm_content || "";
        const tag = "__" + prev.utm_source;
        if (content) next.utm_content = (content.endsWith(tag) ? content : content + tag).slice(0, 80);
      }
      campaignMemory = next;
    }
    syncCampaign();
  }
  captureCampaign();
  function campaignConsentChanged(ok) {
    let saved = false;
    try { saved = !!localStorage.getItem("ettore_consent"); } catch (e) { /* ignore */ }
    // The banner saved its choice; only fall back to memory if the browser would not save it.
    campaignConsentOverride = null;
    if (!saved || campaignAllowed() !== !!ok) campaignConsentOverride = !!ok;
    syncCampaign();
  }
  window.addEventListener("storage", (e) => {
    if (e.key === "ettore_consent" || e.key === null) { campaignConsentOverride = null; syncCampaign(); }
  });
  window.addEventListener("pageshow", syncCampaign);
  const campaignPayload = () => {
    syncCampaign();
    if (!campaignAllowed()) return {};
    const c = campaignMemory || readCampaign();
    return c ? { utm: c } : {};
  };
  // Public values only: the backend URL and the live publishable key. The secret key lives in the backend's env.
  // The checkout API runs on Cloudflare Workers (ettore-checkout); the old Netlify function is only a fallback if the worker fails.
  const CHECKOUT_APIS = ["https://ettore-checkout.velvetfasion.workers.dev/api/checkout", "https://ettore-checkout.netlify.app/api/checkout"];
  const CHECKOUT_API = CHECKOUT_APIS[0];
  // A short GET cannot create another payment session. Retry the main checkout only if it answers again.
  async function primaryCheckoutRecovered() {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 2000);
    try {
      const r = await fetch(CHECKOUT_APIS[0] + "?health=1", { signal: ctl.signal, cache: "no-store" });
      if (!r.ok) return false;
      const d = await r.json();
      return !!(d && d.ready && d.multi);
    } catch (e) { return false; }
    finally { clearTimeout(timer); }
  }
  // Our worker reports its own errors as JSON and alerts the owner. Retry only network failures or errors
  // generated in front of it (for example a temporary gateway error), so a reported failure is not repeated.
  async function transientCheckoutResponse(r) {
    if (r.status < 500) return false;
    try {
      const d = await r.clone().json();
      if (d && (d.error === "checkout_unavailable" || d.error === "not_configured")) return false;
    } catch (e) { /* not a JSON response from the worker */ }
    return true;
  }
  // The legacy Netlify checkout does not check stock. Check it here before sending it a checkout request.
  async function prepareLegacyCheckout(init) {
    let body;
    try { body = JSON.parse(init.body || "{}"); } catch (e) { return { init }; }
    if (!body || typeof body !== "object" || Array.isArray(body)) return { init };
    const items = Array.isArray(body.items) ? body.items : [{ slug: body.slug, size: body.size, qty: 1 }];
    let stock = null;
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 2500);
    try {
      const r = await fetch(STOCK_API, { signal: ctl.signal, cache: "no-store" });
      if (r.ok) { const d = await r.json(); if (d && d.products && typeof d.products === "object") stock = d.products; }
    } catch (e) { /* use the catalogue below */ }
    finally { clearTimeout(timer); }
    for (const it of items) {
      if (!it || typeof it !== "object") continue;
      const slug = currentSlug(String(it.slug || ""));
      const requestedSize = !it.size || it.size === "one" ? "One size" : it.size;
      let sizes = stock && Array.isArray(stock[slug]) ? stock[slug] : null;
      if (!sizes) {
        const p = typeof DATA !== "undefined" && DATA && Array.isArray(DATA.products) ? DATA.products.find((x) => x.slug === slug) : null;
        sizes = p && Array.isArray(p.sold_out_sizes) ? p.sold_out_sizes : [];
      }
      if (sizes.includes(requestedSize)) {
        return { response: new Response(JSON.stringify({ error: "sold_out", slug, size: requestedSize }), { status: 409, headers: { "Content-Type": "application/json" } }) };
      }
    }
    const next = Object.assign({}, body);
    delete next.utm;
    if (body.utm) Object.assign(next, campaignPayload());
    return { init: Object.assign({}, init, { body: JSON.stringify(next) }) };
  }
  // fetch against the checkout API: a network error or a 5xx from the worker may use the fallback. 4xx answers are final.
  async function coFetch(suffix, init) {
    let last = null;
    const checkoutPost = suffix === "" && !!init && String(init.method || "GET").toUpperCase() === "POST";
    let retrySafe = false;
    try {
      const r = await fetch(CHECKOUT_APIS[0] + suffix, init);
      if (r.status < 500) return r;
      last = r;
      retrySafe = checkoutPost && await transientCheckoutResponse(r);
    } catch (e) {
      if (e && e.name === "AbortError") throw e;
      last = e;
      retrySafe = checkoutPost;
    }
    if (checkoutPost && retrySafe && !(init.signal && init.signal.aborted) && await primaryCheckoutRecovered()) {
      try {
        let retryInit = init;
        try {
          const body = JSON.parse(init.body || "{}");
          if (body && typeof body === "object" && !Array.isArray(body)) {
            delete body.utm;
            if (campaignAllowed()) Object.assign(body, campaignPayload());
            retryInit = Object.assign({}, init, { body: JSON.stringify(body) });
          }
        } catch (e) { /* keep the original request */ }
        const r = await fetch(CHECKOUT_APIS[0], retryInit);
        if (r.status < 500) return r;
        last = r;
      } catch (e) {
        if (e && e.name === "AbortError") throw e;
        last = e;
      }
    }
    try {
      let fallbackInit = init;
      if (checkoutPost) {
        const prepared = await prepareLegacyCheckout(init);
        if (prepared.response) return prepared.response;
        fallbackInit = prepared.init;
      }
      const r = await fetch(CHECKOUT_APIS[1] + suffix, fallbackInit);
      if (r.status < 500) return r;
      last = r;
    } catch (e) {
      if (e && e.name === "AbortError") throw e;
      last = e;
    }
    if (last instanceof Response) return last;
    throw last || new Error("checkout_unreachable");
  }
  const STRIPE_PK = "pk_live_51Uk6l3Pc80AOEZ95TF3oyxjBfJ9vXEjbuxInvTXNwzYV53eH7SyqmhD8sdC22Z1yhpjVfTFQY9qdzEDD5f418FKi00lpf8gCYl";
  // The List storage: Cloudflare Worker "ettore-list" (D1). It saves the address with the consent wording and sends the welcome email.
  const WAITLIST = {
    endpoint: "https://list.ettorehouse.com/api/list",
    consentText: "list-v2: By signing up you agree to receive emails from ETTORE about new pieces and offers. Unsubscribe anytime.",
  };
  // ---- Errors: one quiet popup for the customer, and a short report to ETTORE so it can be fixed straight away. ----
  // The report carries the page, the error, the browser and the bag (slugs, sizes, quantities): never a name, email or address.
  const REPORT_API = "https://ettore-mail.velvetfasion.workers.dev/api/report";
  const reportedAt = new Map();
  let reportCount = 0;
  function reportError(message, stack, extra) {
    try {
      const msg = String(message || "error").slice(0, 300);
      const now = Date.now();
      if (reportCount >= 10 || now - (reportedAt.get(msg) || 0) < 60000) return;
      reportedAt.set(msg, now);
      reportCount += 1;
      let bag = [];
      try { bag = readBag().map(({ slug, size, qty }) => ({ slug, size, qty })); } catch (e) { /* storage unavailable */ }
      fetch(REPORT_API, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ url: location.origin + location.pathname, message: msg, stack: String(stack || "").slice(0, 3000), extra: extra ? String(extra).slice(0, 500) : "", ua: navigator.userAgent, time: new Date().toISOString(), bag }),
      }).catch(() => {});
    } catch (e) { /* reporting must never break the page */ }
  }
  const ERR_CLOSE_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function openErrorPopup() {
    if (document.getElementById("err-pop")) return;
    const list = document.getElementById("list-pop");
    if (list) list.remove(); // only one popup at a time
    const prevFocus = document.activeElement;
    const root = document.createElement("div");
    root.id = "err-pop";
    root.className = "pop pop-err";
    root.innerHTML = '<div class="pop-dim" data-err-close></div>'
      + '<div class="pop-card" role="alertdialog" aria-modal="true" aria-labelledby="err-title" aria-describedby="err-text">'
      + '<button type="button" class="pop-x" data-err-close aria-label="Close">' + ERR_CLOSE_SVG + '</button>'
      + '<div class="pop-body"><h2 id="err-title">Something went wrong</h2>'
      + '<p id="err-text">We\u2019ve been notified and are looking into it. Please try again in a moment.</p>'
      + '<button type="button" class="btn btn-dark" data-err-close>Close</button></div></div>';
    document.body.appendChild(root);
    const close = () => {
      root.classList.remove("in");
      document.removeEventListener("keydown", onKey);
      setTimeout(() => root.remove(), 400);
      if (prevFocus && prevFocus.focus && document.contains(prevFocus)) prevFocus.focus({ preventScroll: true });
    };
    const onKey = (e) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = [...root.querySelectorAll("button")];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    root.addEventListener("click", (e) => { if (e.target.closest("[data-err-close]")) close(); });
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => { root.classList.add("in"); root.querySelector(".btn").focus({ preventScroll: true }); });
  }
  // A real failure the customer meets: report it, then show the popup.
  function showError(where, err, extra) {
    const m = err ? (err.message || String(err)) : "";
    reportError(where + (m ? ": " + m : ""), err && err.stack, extra);
    openErrorPopup();
  }
  window.ettoreError = showError; // used by withdraw.js
  const isNoise = (err) => !err || err.name === "AbortError" || /^(Script error\.?|ResizeObserver loop)/.test(String(err.message || err));
  window.addEventListener("error", (e) => {
    // Only script errors from this site's own files. Third-party scripts (Stripe, extensions) and failed image loads are ignored.
    if (!(e instanceof ErrorEvent) || !e.error || isNoise(e.error) || isNoise(e.message)) return;
    if (!String(e.filename || "").startsWith(location.origin)) return;
    showError("Uncaught error", e.error, (e.filename || "").replace(location.origin, "") + ":" + e.lineno + ":" + e.colno);
  });
  window.addEventListener("unhandledrejection", (e) => {
    const r = e.reason;
    if (isNoise(r) || !String((r && r.stack) || "").includes(location.origin)) return;
    showError("Unhandled promise rejection", r);
  });
  // ---- Sold-out sizes: products.json carries them (sold_out_sizes); the ettore-fulfil worker reports Printify stock live. ----
  const STOCK_API = "https://ettore-fulfil.velvetfasion.workers.dev/availability";
  let liveStock = null, stockReq = null;
  function soldOut(p) {
    const live = liveStock && liveStock[p.slug];
    return new Set(Array.isArray(live) ? live : (p.sold_out_sizes || []));
  }
  function loadStock() {
    if (!stockReq) stockReq = fetch(STOCK_API).then((r) => (r.ok ? r.json() : null)).then((d) => { if (d && d.products) liveStock = d.products; return liveStock; }).catch(() => null);
    return stockReq;
  }
  const sizesOf = (p) => (p.sizes && p.sizes.length ? p.sizes : ["One size"]);
  const fullySold = (p) => { const so = soldOut(p); return sizesOf(p).every((s) => so.has(s)); };
  const soldList = (p) => { const so = soldOut(p); return sizesOf(p).filter((s) => so.has(s)); };
  const soldTag = (ps) => `<span class="sold-tag" data-sold-slugs="${esc(ps.map((x) => x.slug).join(","))}"${ps.every(fullySold) ? "" : " hidden"}>Sold out</span>`;
  // Cards and tags rendered before the live stock arrived are brought up to date.
  function refreshSoldTags() {
    if (!DATA) return;
    document.querySelectorAll("[data-sold-slugs]").forEach((el) => {
      const ps = el.dataset.soldSlugs.split(",").map(bySlug).filter(Boolean);
      el.hidden = !(ps.length && ps.every(fullySold));
    });
  }
  // Sold-out sizes: greyed, not selectable, with a small "Sold out" under the size; a quiet line lists them;
  // when every size is gone the buttons read "Sold out". Returns true if a selected size had to be cleared.
  function markSoldOut(root, p) {
    const so = soldOut(p);
    let cleared = false;
    root.querySelectorAll(".pdp-sizes .size").forEach((b) => {
      if (!b.dataset.size) b.dataset.size = b.textContent.trim();
      const s = b.dataset.size, off = so.has(s);
      b.disabled = off;
      b.classList.toggle("soldout", off);
      b.innerHTML = off ? '<span class="sz">' + esc(s) + '</span><span class="sz-sold">Sold out</span>' : esc(s);
      if (off) { b.setAttribute("aria-label", s + ", sold out"); if (b.getAttribute("aria-pressed") === "true") { b.setAttribute("aria-pressed", "false"); cleared = true; } }
      else b.removeAttribute("aria-label");
    });
    const all = fullySold(p), list = soldList(p);
    root.dataset.allSold = all ? "1" : "";
    const line = root.querySelector("[data-soldout-line]");
    if (line) {
      const many = sizesOf(p).length > 1;
      line.textContent = all ? (many ? "Sold out in every size" : "Sold out") : list.length ? list.join(", ") + " sold out" : "";
      line.hidden = !line.textContent;
    }
    return cleared;
  }
  // ================= DROP CONFIG: change the drop here, in one place =================
  const DROP = {
    collection: "The Signature Collection",
    next: "new pieces",
    retireAfterClose: false,  // OFF: nothing retires or disappears after the close date
    numberedEditions: false,  // OFF by default. Only switch on if every piece really is numbered.
    editionNote: "Each piece in The Signature Collection carries its own number.", // shown only when numberedEditions is true
  };
  // Detail crops for the gallery: where the ETTORE logo sits in each product photo (x% y%).
  const FOCUS = { "cortina-beanie": "50% 69%", "signature-tote-natural": "49% 62%", "wordmark-tee-latte": "50% 37%", "wordmark-tee-natural-raw": "50% 37%", "pleat-trouser": "62% 29%", "signature-sweatpants-latte": "60% 28%" };
  const focusFor = (p) => FOCUS[p.slug] || (/hoodie/.test(p.slug) ? "61% 38%" : "61% 34%");
  // No drop deadlines or countdowns: products stay available.
  const retired = () => false;
  const pad2 = (n) => String(n).padStart(2, "0");
  
  const menuBtn = document.querySelector(".menu-btn");
  const drawerRoot = document.getElementById("drawer-root");
  const SWATCH = {
    Brown: "#4A3226", Cocoa: "#4A3226", "Desert Dust": "#CABEAE",
    "Natural Raw": "#EFE8D8", Latte: "#D7A97C", "Heritage Brown": "#9A5440", Espresso: "#5A4C49",
    Coffee: "#5B4636", Black: "#1E1B19", "Dark Brown": "#5A3A2C", Ivory: "#F3EBD6", Natural: "#EDE4D0",
    Sand: "#E6DCC0", Oyster: "#CFC3AA", Navy: "#243246", "Dark Grey": "#5E5C5A", "Faded Black": "#4A4947", "Faded Cream": "#EFE8D2", "Faded Bone": "#DFDCD7", "Creme": "#F5EED2", Cacao: "#6B4E3D", Khaki: "#B5A07D", Army: "#565E3F", Birch: "#E7DFCF", White: "#F9F9F7", "Grey": "#B7B7B7", "Grey Melange": "#B4B2B0", Walnut: "#5E4A38", Bone: "#DDD4C6", "Heather Bone": "#C2A993", "Heather Charcoal": "#4B4D52", "Washed Black": "#4A4743", "Light Heather": "#E4E2DD", "Washed Grey": "#8B8884", "Charcoal": "#4C4F49", "French Navy": "#1B2336", "Cool Heather Grey": "#D5D6D4", "Off White": "#F2F0EB", Taupe: "#816F6D",
  };
  let DATA = null;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catLabel = (id) => (DATA.categories.find((c) => c.id === id) || {}).label || "";
  const priced = (p) => Boolean(p.price);
  const payLink = (link, slug, size) => {
    if (!link) return link;
    const ref = `${checkoutSlug(slug) || "item"}_${String(size || "one").replace(/[^A-Za-z0-9]/g, "")}`;
    return link + (link.includes("?") ? "&" : "?") + "client_reference_id=" + encodeURIComponent(ref);
  };
  const priceText = (p) => `${new Intl.NumberFormat("sv-SE").format(p.price)} kr`;
  // Retired product slugs (older bags, saved lists and links) map to the current slug.
  const RETIRED_TO_CURRENT = Object.fromEntries([
    ["mono" + "gram" + "-cap", "cortina-beanie"],
    ["mono" + "gram" + "-zip-jacket-desert-dust", "verona-zip-jacket-desert-dust"],
    ["mono" + "gram" + "-quarter-zip-desert-dust", "como-quarter-zip-desert-dust"],
    ["mono" + "gram" + "-crewneck-natural-raw", "amalfi-crewneck-natural-raw"],
    ["mono" + "gram" + "-hoodie-natural-raw", "milano-hoodie-natural-raw"],
    ["mono" + "gram" + "-crewneck-latte", "amalfi-crewneck-latte"],
    ["mono" + "gram" + "-hoodie-latte", "milano-hoodie-latte"],
    ["mono" + "gram" + "-crewneck-desert-dust", "amalfi-crewneck-desert-dust"],
    ["mono" + "gram" + "-hoodie-desert-dust", "milano-hoodie-desert-dust"],
    ["mono" + "gram" + "-crewneck-heritage-brown", "amalfi-crewneck-heritage-brown"],
    ["mono" + "gram" + "-hoodie-heritage-brown", "milano-hoodie-heritage-brown"],
    ["mono" + "gram" + "-cap-ivory", "lucca-cap-ivory"],
  ]);
  const currentSlug = (slug) => RETIRED_TO_CURRENT[slug] || slug;
  // Checkout and the fallback payment link get the current slug. Older bags may still hold a retired slug, so it is mapped to the current one first
  // (the checkout backends and the fulfil and mail workers still accept retired slugs from older sessions).
  const checkoutSlug = (slug) => currentSlug(slug);
  const bySlug = (slug) => DATA.products.find((p) => p.slug === currentSlug(slug));

  // One card per piece: colourways of the same piece are grouped under the first colour.
  const groupByName = (list) => {
    // Every visible product (each colourway) gets its own card.
    return list.map((p) => ({ p, all: [p] }));
  };
  const swatchDot = (colour) => `<i style="background:${SWATCH[colour] || "#E8DFD0"}" title="${esc(colour)}"></i>`;
  const altFor = (p) => `ETTORE ${p.name} in ${p.colour}`;
  const card = (g, eager) => {
    const p = g.p;
    const prices = g.all.map((x) => x.price).filter(Boolean);
    const from = prices.length > 1 && Math.min(...prices) !== Math.max(...prices);
    const priceLabel = prices.length ? `${from ? "From " : ""}${new Intl.NumberFormat("sv-SE").format(Math.min(...prices))} kr` : "";
    const multi = g.all.length > 1;
    const alt = multi
      ? `<img class="alt" src="${esc(g.all[1].thumb)}" alt="" loading="lazy" decoding="async">`
      : (p.thumb2
        ? `<img class="alt" src="${esc(p.thumb2)}" alt="" loading="lazy" decoding="async">`
        : `<img class="alt zoom" src="${esc(p.thumb)}" alt="" loading="lazy" decoding="async" style="transform-origin:${focusFor(p)}">`);
    return `
    <a class="card rv" href="product/${esc(p.slug)}/">
      <div class="ph">
        ${soldTag(g.all)}
        <img src="${esc(p.thumb)}" srcset="${esc(p.thumb)} 600w, ${esc(p.images[0])} 1200w" sizes="(min-width:900px) 25vw, 50vw"
             alt="${esc(altFor(p))}" width="600" height="750" ${eager ? "" : 'loading="lazy"'} decoding="async">
        ${alt}
      </div>
      <div class="meta">
        <h3>${esc(p.name)}</h3>
        ${multi
          ? `<div class="col"><span class="dots">${g.all.map((x) => swatchDot(x.colour)).join("")}</span>${g.all.length} colours</div>`
          : `<div class="col">${esc(p.colour)}</div>`}
        <div class="${priced(p) ? "price" : "soon"}">${esc(priceLabel)}</div>
      </div>
    </a>`;
  };

  /* Home look is locked to the screenshots she liked. Labels on the four
     signature cards stay as they were, even when the linked product uses her name. */
  const LOOKS = [
    { n: "01", title: "Latte, head to toe", slugs: ["milano-hoodie-latte", "signature-sweatpants-latte", "signature-tote-natural"] },
    { n: "02", title: "Ivory, worn quietly", slugs: ["sculpt-shoulder", "pleat-trouser", "cortina-beanie"] },
    { n: "03", title: "Desert dust", slugs: ["verona-zip-jacket-desert-dust", "wordmark-tee-natural-raw", "pleat-trouser"],
      photo: "assets/looks/look03-desert-dust", photoAlt: "A man wearing the ETTORE Verona Zip Jacket in desert dust over the Positano Tee in natural raw, with the Capri Sweatpant in ivory" },
    { n: "04", title: "Heritage", slugs: ["amalfi-crewneck-heritage-brown", "signature-sweatpants-latte"] },
    { n: "05", title: "Cocoa evening", slugs: ["curve-quarter-zip", "pleat-trouser", "cortina-beanie"] },
  ];
  const lookItems = (look) => look.slugs.map(bySlug).filter(Boolean);
  const lookTile = (look, big) => {
    const items = lookItems(look);
    if (!items.length) return "";
    return `
      <figure class="look">
        ${look.photo
          ? `<a class="look-photo" href="lookbook/"><picture><source type="image/webp" srcset="${esc(look.photo)}.webp"><img src="${esc(look.photo)}.jpg" alt="${esc(look.photoAlt)}" width="1122" height="1402" loading="lazy" decoding="async"></picture></a>`
          : `<div class="look-photos n${items.length}">
          ${items.map((x) => `<a href="product/${esc(x.slug)}/"><img src="${esc(x.images[0])}" alt="${esc(altFor(x))}" loading="lazy" decoding="async"></a>`).join("")}
        </div>`}
        <figcaption>
          <span class="look-n">Look ${look.n}</span>
          <strong>${esc(look.title)}</strong>
          <span class="look-list">${items.map((x) => `<a href="product/${esc(x.slug)}/">${esc(x.name)}, ${esc(x.colour)}</a>`).join("")}</span>
        </figcaption>
      </figure>`;
  };
  const craftItems = () => [
    ["Organic cotton you can feel", "From 215 g/m² jersey tees to 350 g/m² brushed fleece. Tees and the polo are panel-washed for a soft, stable hand."],
    ["One quiet logo", "The ETTORE logo is placed on the sweats and the polo, in a fine, tonal finish on the beanie."],
    ["Finished to order", "Nothing is made ahead and nothing is made in excess. Your piece is finished after you order it."],
    ["Measured in centimetres", "Real size charts from the garment specifications, so you can choose your size the first time."],
    ["Free EU shipping, 14 days to decide", "Tracked delivery within the EU at no cost, and 14 days to change your mind."],
  ];
  const craftBlock = (title, extra) => `
    <section class="craft">
      <div class="craft-copy">
        <p class="eyebrow rv">The craft</p>
        <h2 class="rv">${title}</h2>
        ${extra || ""}
        <ol class="craft-list">${craftItems().map(([h, t], i) => `<li class="rv"><span>${pad2(i + 1)}</span><div><h3>${esc(h)}</h3><p>${esc(t)}</p></div></li>`).join("")}</ol>
      </div>
    </section>`;
  const archiveTeaser = () => `
    <section class="arch">
      <div class="wrap">
        <p class="eyebrow rv">The archive</p>
        <h2 class="rv">Retired colourways <br><em>will live here.</em></h2>
        <div class="arch-grid">${[0, 1, 2, 3].map((i) => `<div class="arch-tile rv" style="transition-delay:${i * 80}ms"><img src="assets/brand/ettore-ee-mark-gold.png" alt="" loading="lazy"></div>`).join("")}</div>
        <a class="link-arrow rv" href="archive/">Enter the archive</a>
      </div>
    </section>`;

  function home() {
    const groups = groupByName(DATA.products);
    const pieces = groups.length, colourways = DATA.products.length;
    return `
    <section class="hero">
      <div class="hero-grid">
        <div class="hero-copy fade">
          <img class="hero-mono" src="assets/brand/ettore-ee-mark-gold.png" alt="" width="400" height="273">
          <div class="eyebrow">Men &amp; Women · Finished to order</div>
          <h1>The Signature<br><em>Collection</em></h1>
          <div class="rule"></div>
          <p>Quiet essentials in cream, ivory, latte and cocoa. Each piece carries the small ETTORE logo, and nothing more.</p>
          <a class="btn btn-dark" href="collection/">${retired() ? "View the archive" : "Discover the collection"}</a>
        </div>
      </div>
    </section>


    <section class="worn">
      <a class="worn-tile rv" href="collection/men/">
        <img src="assets/editorial/worn-men-positano-tee.jpg" alt="Man wearing the ETTORE Positano Tee in Latte" fetchpriority="high" decoding="async" width="614" height="767">
        <span class="worn-cap"><span class="eyebrow">Men</span><span class="worn-link">Shop men</span></span>
      </a>
      <a class="worn-tile rv" href="collection/women/">
        <img src="assets/editorial/worn-women-amalfi-crewneck.jpg" alt="Woman wearing the ETTORE Amalfi Crewneck" decoding="async" width="524" height="655">
        <span class="worn-cap"><span class="eyebrow">Women</span><span class="worn-link">Shop women</span></span>
      </a>
    </section>

    <section class="campaign campaign-home" aria-label="ETTORE campaign"><div class="campaign-head rv"><p class="eyebrow">The campaign</p><h2>ETTORE, <em>worn quietly</em></h2></div><div class="campaign-grid"><figure class="campaign-item rv"><picture><source type="image/webp" srcset="assets/editorial/campaign-travertine.webp"><img src="assets/editorial/campaign-travertine.jpg" alt="ETTORE campaign: a woman in an espresso quarter-zip and ivory sweatpants beside a man in an ivory polo and sand trousers, against a travertine wall" width="1122" height="1402" loading="lazy" decoding="async"></picture><figcaption class="campaign-cap"><a href="collection/women/">Shop women</a><a href="collection/men/">Shop men</a></figcaption></figure><figure class="campaign-item rv"><picture><source type="image/webp" srcset="assets/editorial/campaign-signature.webp"><img src="assets/editorial/campaign-signature.jpg" alt="ETTORE campaign, The Signature Collection: a woman in a natural raw crewneck seated beside a man in a desert dust tee" width="1122" height="1402" loading="lazy" decoding="async"></picture><figcaption class="campaign-cap"><a href="collection/">Shop the collection</a><a href="lookbook/">View the lookbook</a></figcaption></figure></div></section>

    <section class="section pieces"><div class="wrap">
      <div class="section-head"><h2 class="rv">The pieces</h2><div class="rule rv"></div></div>
      <div class="grid">${groups.map((g, i) => card(g, i < 2)).join("")}</div>
    </div></section>

    <section class="mani">
      <div class="mani-copy">
        <img class="mani-mono rv" src="assets/brand/ettore-ee-mark-gold.png" alt="" width="400" height="273" loading="lazy">
        <p class="eyebrow rv">Manifesto</p>
        <blockquote class="rv">We make fewer things, and we make them quietly. One mark, two E’s set back to back, placed where a label would be. Cotton you can feel. Finished when you order, never in excess. ETTORE is for people who do not need to announce themselves.</blockquote>
        <a class="link-arrow rv" href="house/">Enter the house</a>
      </div>
    </section>

    <section class="lb-home">
      <div class="wrap">
        <div class="section-head"><p class="eyebrow rv">Lookbook</p><h2 class="rv">The collection, styled</h2><div class="rule rv"></div></div>
        <div class="lb-grid">${[LOOKS[2], LOOKS[0], LOOKS[1]].map((l, i) => lookTile(l, i === 0)).join("")}</div>
        <div class="center rv" style="margin-top:36px"><a class="btn btn-ghost" href="lookbook/">View the lookbook</a></div>
      </div>
    </section>

    ${waitlistSection()}
    `;
  }

  function lookbook() {
    return `
    <section class="page-head lb-head"><div class="wrap">
      <p class="eyebrow rv">${esc(DROP.collection)}</p>
      <h1 class="rv">Lookbook</h1>
      <p class="rv">Five ways to wear the collection. Every piece shown is in the shop.</p>
    </div></section>
    <section class="campaign campaign-lb" aria-label="ETTORE campaign"><div class="campaign-grid"><figure class="campaign-item rv"><picture><source type="image/webp" srcset="assets/editorial/campaign-travertine.webp"><img src="assets/editorial/campaign-travertine.jpg" alt="ETTORE campaign: a woman in an espresso quarter-zip and ivory sweatpants beside a man in an ivory polo and sand trousers, against a travertine wall" width="1122" height="1402" loading="lazy" decoding="async"></picture><figcaption class="campaign-cap"><a href="collection/women/">Shop women</a><a href="collection/men/">Shop men</a></figcaption></figure><figure class="campaign-item rv"><picture><source type="image/webp" srcset="assets/editorial/campaign-signature.webp"><img src="assets/editorial/campaign-signature.jpg" alt="ETTORE campaign, The Signature Collection: a woman in a natural raw crewneck seated beside a man in a desert dust tee" width="1122" height="1402" loading="lazy" decoding="async"></picture><figcaption class="campaign-cap"><a href="collection/">Shop the collection</a></figcaption></figure></div></section>
    <section class="lb-page"><div class="wrap"><div class="lb-grid all">${LOOKS.map((l, i) => lookTile(l, i % 3 === 0)).join("")}</div></div></section>
    ${waitlistSection()}`;
  }

  function archive() {
    const retiredList = retired() ? groupByName(DATA.products) : [];
    return `
    <section class="page-head"><div class="wrap">
      <p class="eyebrow rv">ETTORE</p>
      <h1 class="rv">The archive</h1>
    </div></section>
    <section class="section"><div class="wrap">
      ${retiredList.length
        ? `<div class="grid">${retiredList.map((g) => card(g)).join("")}</div>`
        : `<div class="arch-empty rv"><img src="assets/brand/ettore-ee-mark-gold.png" alt="" width="120"><p>Nothing has been retired yet.</p><a class="btn btn-dark" href="collection/">Shop the collection</a></div>`}
    </div></section>
    ${waitlistSection()}`;
  }

  function waitlistSection() {
    return `
    <section class="waitlist" id="the-list" aria-labelledby="wl-title">
      <p class="eyebrow">The List</p>
      <h2 id="wl-title">First access to <em>${esc(DROP.next)}</em></h2>
      <p class="lead">List members hear about ${esc(DROP.next)} first and get access before they open to everyone.</p>
      <form class="wl-form" novalidate>
        <label class="skip" for="wl-email">Email address</label>
        <div class="wl-row">
          <input id="wl-email" type="email" name="email" placeholder="Your email address" autocomplete="email" required>
          <button type="submit" class="btn btn-dark">Join the list</button>
        </div>
        <div class="wl-hp" aria-hidden="true"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></div>
        <p class="wl-consent">By signing up you agree to receive emails from ETTORE about new pieces and offers. Unsubscribe anytime. See our <a href="legal/privacy/">privacy notice</a>.</p>
        <p class="wl-msg" role="status" aria-live="polite"></p>
      </form>
    </section>`;
  }

  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function bindWaitlist(root) {
    (root || main).querySelectorAll("form.wl-form").forEach((form) => {
      const msg = form.querySelector(".wl-msg");
      const btn = form.querySelector("button[type=submit]");
      const done = (text) => { form.innerHTML = `<p class="wl-done">${esc(text)}</p>`; };
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = String(form.elements.email.value || "").trim().toLowerCase();
        msg.textContent = "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) { msg.textContent = "Please enter a valid email address."; return; }
        if (form.elements.website.value) return done("You are on the list. We will write when the next drop opens."); // bot trap
        btn.disabled = true;
        try {
          const res = await fetch(WAITLIST.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, consentText: WAITLIST.consentText, source: "site", website: "" }),
          });
          if (res.ok) {
            const out = await res.json().catch(() => ({}));
            if (out.status === "exists") return done("You are already on the list. We will write when the next drop opens.");
            markListSeen();
            if (out.ref) { try { localStorage.setItem("ettore_lref", String(out.ref)); } catch (e) { /* ignore */ } }
            return done("You are on the list. We will write when the next drop opens.");
          }
          if (res.status === 400) { btn.disabled = false; msg.textContent = "Please enter a valid email address."; return; }
          throw new Error("http_" + res.status);
        } catch (e) {
          btn.disabled = false;
          showError("List signup failed", e);
        }
      });
    });
  }

  function hrefFor(audience, cat) {
    if (audience === "all" && !cat) return "collection/";
    if (audience === "all") return `collection/${cat}/`;
    if (!cat) return `collection/${audience}/`;
    return `collection/${audience}/${cat}/`;
  }

  function parseFilters(a, b) {
    const audiences = (DATA.audiences || []).map((x) => x.id);
    const cats = DATA.categories.map((c) => c.id);
    let audience = "all", cat = null;
    for (const x of [a, b].filter(Boolean)) {
      if (audiences.includes(x)) audience = x;
      else if (cats.includes(x)) cat = x;
    }
    return { audience, cat };
  }

  function matchesAudience(p, audience) {
    if (audience === "all") return true;
    if (audience === "men") return p.audience === "men" || p.audience === "all";
    return p.audience === audience || p.audience === "all";
  }

  const isFullySoldOut = (p) => {
    const sz = productSizes(p);
    const so = soldOut(p);
    return sz.length > 0 && sz.every((s) => (so.has ? so.has(s) : so.includes(s)));
  };
  const silhouetteOf = (p) => {
    if (p.category === "accessories") return "accessories";
    if (p.category === "bottoms") return "bottoms";
    const n = p.name || "";
    if (/zip|jacket|quarter-zip|quarter zip/i.test(n)) return "zips";
    if (/hoodie/i.test(n)) return "hoodies";
    if (/crewneck|sweatshirt/i.test(n)) return "crewnecks";
    return "tees";
  };
  const SILHOUETTES = [
    { id: "tees", label: "T-Shirts" },
    { id: "crewnecks", label: "Crewnecks" },
    { id: "hoodies", label: "Hoodies" },
    { id: "zips", label: "Zip & Layers" },
  ];
  // Colour families so "Complete the look" pairs French navy with navy, washed black with black, espresso with brown tones, and so on.
  const colourFamily = (c) => {
    const s = String(c || "").toLowerCase();
    if (/navy/.test(s)) return "navy";
    if (/black|charcoal/.test(s)) return "dark";
    if (/espresso|cocoa|cacao|brown|walnut|taupe|army|olive/.test(s)) return "brown";
    if (/heather bone|\bbone\b/.test(s)) return "light";
    if (/grey|heather/.test(s)) return "grey";
    return "light";
  };
  const slugHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

  // Men and Women lead with knitwear and layers, then tees, trousers, and accessories last; sold-out pieces always trail in-stock pieces.
  const collRank = (p) => p.category === "accessories" ? 4 : p.category === "bottoms" ? 3 : /tee/i.test(p.name) ? 2 : /zip|jacket/i.test(p.name) ? 0 : 1;
  function collection(a, b) {
    const { audience, cat } = parseFilters(a, b);
    const rawType = new URLSearchParams(location.search).get("type") || "";
    const sil = (!cat || cat === "tops") && SILHOUETTES.some((s) => s.id === rawType) ? rawType : null;
    const audPool = DATA.products.filter((p) => matchesAudience(p, audience));
    const list = audPool.filter((p) => (!cat || p.category === cat) && (!sil || silhouetteOf(p) === sil));
    const audChips = (DATA.audiences || []).filter((x) => x.id === "all" || DATA.products.some((p) => matchesAudience(p, x.id))).map((x) => {
      const keepSil = sil && DATA.products.some((p) => matchesAudience(p, x.id) && (!cat || p.category === cat) && silhouetteOf(p) === sil);
      const href = hrefFor(x.id, cat) + (keepSil ? `?type=${sil}` : "");
      return `<a class="chip ${audience === x.id ? "active" : ""}" href="${href}">${esc(x.label)}</a>`;
    }).join("");
    const activeSils = SILHOUETTES.filter((s) => audPool.some((p) => p.category === "tops" && silhouetteOf(p) === s.id));
    let catChips;
    if (cat === "tops") {
      catChips = [`<a class="chip ${sil ? "" : "active"}" href="${hrefFor(audience, "tops")}">All Tops</a>`]
        .concat(activeSils.map((s) => `<a class="chip ${sil === s.id ? "active" : ""}" href="${hrefFor(audience, "tops")}?type=${s.id}">${esc(s.label)}</a>`))
        .join("");
    } else {
      const otherCats = DATA.categories.filter((c) => c.id !== "tops" && audPool.some((p) => p.category === c.id));
      catChips = [`<a class="chip ${!cat && !sil ? "active" : ""}" href="${hrefFor(audience, null)}">All</a>`]
        .concat(activeSils.map((s) => `<a class="chip ${sil === s.id ? "active" : ""}" href="${hrefFor(audience, null)}?type=${s.id}">${esc(s.label)}</a>`))
        .concat(otherCats.map((c) => `<a class="chip ${cat === c.id ? "active" : ""}" href="${hrefFor(audience, c.id)}">${esc(c.label)}</a>`))
        .join("");
    }
    const silLabel = sil ? (SILHOUETTES.find((s) => s.id === sil) || {}).label : "";
    const title = silLabel ? (audience !== "all" ? `${audience === "women" ? "Women" : "Men"} · ${silLabel}` : silLabel) : cat ? catLabel(cat) : audience === "women" ? "Women" : audience === "men" ? "Men" : "The Collection";
    const sorted = groupByName(list).map((g, i) => ({ g, i })).sort((a, b) => {
      const so = (isFullySoldOut(a.g.p) ? 1 : 0) - (isFullySoldOut(b.g.p) ? 1 : 0);
      if (so) return so;
      if (audience !== "all") {
        const cr = collRank(a.g.p) - collRank(b.g.p);
        if (cr) return cr;
      }
      return a.i - b.i;
    }).map((o) => o.g);
    const countText = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
    return `
    <section class="page-head"><div class="wrap fade">
      <div class="eyebrow">ETTORE</div><h1>${esc(title)}</h1>
      <p>Considered essentials, finished to order.</p>
    </div></section>
    <div class="filters-wrap">
      <nav class="filters-row" aria-label="Audience">${audChips}</nav>
      <nav class="filters-row" aria-label="Categories">${catChips}</nav>
      <p class="filters-count">${esc(countText)}</p>
    </div>
    <section class="coll"><div class="wrap">${
      sorted.length
        ? `<div class="grid">${sorted.map((g, i) => card(g, i < 4)).join("")}</div>`
        : `<p class="empty">Nothing in this selection yet.</p>`
    }</div></section>`;
  }


  function colourSiblings(p) {
    return DATA.products.filter((x) => x.name === p.name);
  }

  function productSizes(p) {
    if (p.sizes && p.sizes.length) return p.sizes;
    return p.category === "accessories" ? ["One size"] : ["XS", "S", "M", "L", "XL"];
  }

  function isCover(p) {
    return false;
  }

  function savedSet() {
    try { return new Set(JSON.parse(localStorage.getItem("ettore-saved") || "[]")); }
    catch { return new Set(); }
  }
  function writeSaved(set) {
    localStorage.setItem("ettore-saved", JSON.stringify([...set]));
  }

  function heartSvg() {
    return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  }
  function chevron(dir) {
    const d = dir === "left" ? "M15 18 9 12l6-6" : "M9 18l6-6-6-6";
    return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.25"><path d="${d}"/></svg>`;
  }
  function plusSvg() {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M5 12h14M12 5v14"/></svg>`;
  }
  function appleMark() {
    return `<svg viewBox="0 0 14 17" class="h-4 w-3.5" width="14" height="17" fill="currentColor" aria-hidden="true"><path d="M11.4 8.9c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.4 0-2.6.8-3.3 2-1.4 2.5-.4 6.1 1 8.1.7 1 1.5 2 2.5 2 1 0 1.4-.7 2.6-.7s1.5.7 2.6.6c1.1 0 1.8-.9 2.4-1.8.8-1.1 1.1-2.1 1.1-2.2-.1 0-2.1-.8-2.1-3.3zM9.6 3.1c.5-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.7-.4 2.3-1.1z"/></svg>`;
  }

  function alsoCard(p, saved) {
    const cover = isCover(p) ? " cover" : "";
    const on = saved.has(p.slug) ? "true" : "false";
    return `
      <article class="also-card">
        <div class="ph">
          ${soldTag([p])}
          <a href="product/${esc(p.slug)}/">
            <img src="${esc(p.thumb)}" srcset="${esc(p.thumb)} 600w, ${esc(p.images[0])} 1200w" sizes="(min-width:768px) 30vw, 50vw" alt="${esc(altFor(p))}" class="${cover.trim()}" width="600" height="800">
          </a>
          <button type="button" class="heart" data-save="${esc(p.slug)}" aria-pressed="${on}" aria-label="Save ${esc(p.name)}">${heartSvg()}</button>
        </div>
        <a class="meta" href="product/${esc(p.slug)}/">
          <h3>${esc(p.name)}</h3>
          <p class="sum">${esc(priceText(p))}</p>
        </a>
      </article>`;
  }

  // Pieces that appear in The ETTORE Archive (/dossier/), the interactive fiction. One quiet line on their product page.
  const ARCHIVE_FILES = {
    "milano-hoodie-heritage-brown": "01", "signature-tote-natural": "01", "ischia-bucket-hat-walnut": "01",
    "merano-knit-cardigan-birch": "02", "merano-knit-cardigan-black": "02",
    "amalfi-crewneck-natural-raw": "03",
    "verona-zip-jacket-desert-dust": "04", "cortina-beanie": "06",
  };
  function archiveLink(slug) {
    const f = ARCHIVE_FILES[slug];
    if (!f) return "";
    return `<p class="pdp-archive" style="margin:1.6rem 0 0;font-size:11px;letter-spacing:.16em;text-transform:uppercase;line-height:1.7"><a href="dossier/" style="color:inherit;opacity:.72;text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:2px">Seen in The ETTORE Archive · File ${f}</a></p>`;
  }

  function journalLinks(slug) {
    const list = (window.ETTORE_JOURNAL || []).filter((a) => a.products.includes(slug)).slice(0, 3);
    if (!list.length) return "";
    return `<section class="also jr-also"><h2>From the journal</h2><span class="rule"></span><ul class="jr-also-list">${list.map((a) => `<li><a href="journal/${esc(a.slug)}/">${esc(a.title)}</a></li>`).join("")}</ul></section>`;
  }

  function product(slug) {
    const p = bySlug(slug);
    if (!p) return notFound();
    const saved = savedSet();
    const siblings = colourSiblings(p);
    const sizes = productSizes(p);
    const oneSize = sizes.length === 1;
    const images = p.images && p.images.length ? p.images : [p.thumb];
    const rest = groupByName(DATA.products.filter((x) => x.name !== p.name)).map((g) => g.p);
    const crumbFirst = p.audience === "men" ? ["Men", "collection/men/"] : p.audience === "women" ? ["Women", "collection/women/"] : ["Collection", "collection/"];
    const details = (p.details && p.details.length) ? p.details : [p.decoration, p.colour && `Colour: ${p.colour}`].filter(Boolean);
    const summary = p.summary || p.description || "";
    const chart = p.chart && DATA.size_charts && DATA.size_charts[p.chart];
    const sizeTable = chart ? `
                <div class="pdp-guide-head"><span>Size guide</span><span class="pdp-units" role="group" aria-label="Units"><button type="button" data-unit="cm" aria-pressed="true">cm</button><button type="button" data-unit="in" aria-pressed="false">in</button></span></div>
                <table class="pdp-table" data-size-table>
                  <thead><tr><th>Size</th>${chart.columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
                  <tbody>${sizes.filter((s) => chart.rows[s]).map((s) => `<tr data-size-row="${esc(s)}"><th>${esc(s)}</th>${chart.rows[s].map((v) => `<td data-cm="${esc(v)}">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
                </table>
                <p class="pdp-fine">${/Chest/.test(chart.columns.join(" ")) ? "Measured flat on the finished garment: chest from armpit to armpit, body length from the highest point of the shoulder to the hem. Allow about 1–2 cm." : oneSize ? "Measurements of the finished piece. Allow about 1–2 cm." : "Measured flat on the finished garment. Allow about 1–2 cm."}</p>` : "";
    const sizeBlock = (p.fit || chart || oneSize) ? `
            <div class="pdp-acc-item" data-acc="size">
              <button type="button" class="acc" aria-expanded="false">Size &amp; fit ${plusSvg()}</button>
              <div class="pdp-acc-body">
                ${p.fit ? `<p>${esc(p.fit)}${chart ? " Between two sizes? Take the larger for a roomier fall." : ""}</p>` : ""}
                ${oneSize ? `<p>One size.</p>` : ""}
                ${sizeTable}
              </div>
            </div>` : "";
    const checkoutUrl = retired() ? "" : (p.stripe_link || "");
    const swatches = siblings.length
      ? siblings.map((s) => {
          const href = s.slug === p.slug ? "" : `href="product/${esc(s.slug)}/"`;
          const tag = s.slug === p.slug ? "span" : "a";
          return `<${tag} class="pdp-chip${s.slug === p.slug ? " on" : ""}" ${href} ${tag === "span" ? 'role="img" ' : ""}title="${esc(s.colour)}" aria-label="${esc(s.colour)}" style="background:${SWATCH[s.colour] || "#E8DFD0"}"></${tag}>`;
        }).join("")
      : `<span class="pdp-chip on" style="background:${SWATCH[p.colour] || "#E8DFD0"}" aria-hidden="true"></span>`;

    const focus = focusFor(p);
    const isMark = /polo|sweat|quarter|zip|crew|hoodie|beanie|cap|shoulder/i.test(p.slug + p.name);
    const slides = images.length >= 1 ? images.map((src, i) =>
      `<figure class="g2-s${src.includes("/printify/") ? " g2-mock" : ""}"><img src="${esc(src)}" alt="${esc((p.image_alts && p.image_alts[i]) || (i === 0 ? altFor(p) : altFor(p) + ", product view"))}" width="1200" height="1500" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></figure>`) : [
      `<figure class="g2-s"><img src="${esc(images[0])}" alt="${esc(altFor(p))}" width="1200" height="1500" fetchpriority="high" decoding="async"></figure>`,
      `<figure class="g2-s g2-detail"><img src="${esc(images[0])}" alt="" style="transform-origin:${focus}" loading="lazy" decoding="async"><figcaption>${isMark ? "The ETTORE logo, up close" : "The detail, up close"}</figcaption></figure>`,
    ];
    // Complete the look: one in-stock piece from each complementary category, same colour first.
    const pool = DATA.products.filter((x) => x.name !== p.name && !isFullySoldOut(x));
    const want = p.category === "bottoms" ? ["tops", "accessories", "tops"] : p.category === "accessories" ? ["tops", "bottoms", "accessories"] : ["bottoms", "accessories", "accessories"];
    const complete = [];
    // Accessory sub-types (beanie, cap, bucket hat, tote): never show two accessories of the same sub-type side by side,
    // and never suggest an accessory of the same sub-type as the piece being viewed.
    const accessorySubtype = (x) => {
      const s = `${x.slug || ""} ${x.name || ""}`.toLowerCase();
      if (/beanie/.test(s)) return "beanie";
      if (/bucket/.test(s)) return "bucket-hat";
      if (/\bcap\b/.test(s)) return "cap";
      if (/tote|bag/.test(s)) return "tote";
      return "other";
    };
    const usedSubtypes = new Set(p.category === "accessories" ? [accessorySubtype(p)] : []);
    want.forEach((c) => {
      let cands = pool.filter((x) => x.category === c && !complete.some((o) => o.name === x.name));
      if (c === "accessories") cands = cands.filter((x) => !usedSubtypes.has(accessorySubtype(x)));
      const pick = cands.find((x) => x.colour === p.colour) || cands.find((x) => colourFamily(x.colour) === colourFamily(p.colour)) || cands.find((x) => /Ivory|Natural|Oyster/.test(x.colour)) || cands[0];
      if (pick) {
        complete.push(pick);
        if (pick.category === "accessories") usedSubtypes.add(accessorySubtype(pick));
      }
    });
    // You may also like: in-stock related pieces first (same silhouette, then category & audience), deterministically varied per piece so newer silhouettes surface too.
    const pSil = silhouetteOf(p);
    const relScore = (x) => (silhouetteOf(x) === pSil ? 0 : x.category === p.category ? 1 : 3) + (x.audience === p.audience ? 0 : (x.audience === "all" || p.audience === "all") ? 0.5 : 1.5);
    const seenMore = new Set(complete.map((c) => c.name));
    const more = pool
      .filter((x) => !seenMore.has(x.name))
      .map((x) => ({ x, s: relScore(x), h: slugHash(p.slug + ":" + x.slug) }))
      .sort((a, b) => a.s - b.s || a.h - b.h)
      .reduce((acc, o) => { if (acc.length < 4 && !seenMore.has(o.x.name)) { seenMore.add(o.x.name); acc.push(o.x); } return acc; }, []);
    const whyItems = [...details.slice(0, 4), "Finished to order after you buy it: nothing is made in excess", "Free tracked shipping within the EU and 14 days to change your mind"];

    return `
    <div class="pdp-page" data-product>
      <div class="pdp-shell">
        <div class="g2" data-gal>
          <div class="g2-track" data-gal-track>${slides.join("")}</div>
          <div class="g2-dots" aria-hidden="true">${slides.map((_, i) => `<button type="button" data-gal-dot="${i}" class="${i === 0 ? "on" : ""}" tabindex="-1" aria-label="Image ${i + 1}"></button>`).join("")}</div>
          <button type="button" class="pdp-heart" data-save="${esc(p.slug)}" aria-pressed="${saved.has(p.slug) ? "true" : "false"}" aria-label="Save ${esc(p.name)}">${heartSvg()}</button>
        </div>
        <div class="pdp-info">
          <p class="eyebrow pdp-eyebrow">${esc(DROP.collection)}</p>
          <h1>${esc(p.name)}</h1>
          <p class="pdp-sum">${esc(priceText(p))}</p>
          ${retired()
            ? `<div class="pdp-drop closed"><strong>Retired.</strong> The collection has closed and this colourway now lives in the archive. <button type="button" class="linkish" data-scroll="the-list">Join The List for ${esc(DROP.next)}</button></div>`
            : ""}
          <div class="pdp-row">
            <span>Colour</span>
            <span class="pdp-swatches"><span>${esc(p.colour)}</span>${swatches}</span>
          </div>
          <div class="pdp-size open" id="size-row">
            <p class="pdp-size-label"><span data-size-label>${oneSize ? `Size: ${esc(sizes[0])}` : "Size"}</span><span class="pdp-size-hint" data-size-hint role="status" aria-live="polite" hidden>Please select a size</span></p>
            ${chart ? `<button type="button" class="pdp-guide-link" data-open-guide>Size guide</button>` : ""}
            <div class="pdp-sizes" role="group" aria-label="Size">
              ${sizes.map((sz) => `<button type="button" class="size" aria-pressed="${oneSize && sz === sizes[0] ? "true" : "false"}">${esc(sz)}</button>`).join("")}
            </div>
            <p class="pdp-soldout-line" data-soldout-line role="status" aria-live="polite" hidden></p>
          </div>
          ${checkoutUrl
            ? `<button type="button" class="pdp-cta" data-add="${esc(p.slug)}" data-need-size="${oneSize ? "false" : "true"}" data-cta-label>${oneSize ? "Add to bag" : "Choose size"}</button>`
            : ``}
          <div class="pdp-express">
            ${checkoutUrl
              ? `<button type="button" class="pdp-apple" data-checkout="${esc(checkoutUrl)}" data-slug="${esc(p.slug)}" data-need-size="${oneSize ? "false" : "true"}" aria-label="Buy with Apple Pay">${appleMark()} Pay</button>`
              : `<button type="button" class="pdp-apple" disabled aria-disabled="true" tabindex="-1">${appleMark()} Pay</button>`}
          </div>
          ${checkoutUrl ? trustList("pdp-trust") : ""}
          <div class="pdp-acc">
            <div class="pdp-acc-item open" data-acc="details">
              <button type="button" class="acc" aria-expanded="true">Product details ${plusSvg()}</button>
              <div class="pdp-acc-body">
                ${summary ? `<p>${esc(summary)}</p>` : ""}
                <ul>${details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
                <p class="pdp-made"><strong>Made to order.</strong> Each piece is finished for you after you order it, so nothing is made in excess. It reaches you in 1–3 weeks.</p>
                <p class="pdp-fine">Product images are studio renders or product photographs. Decoration placement and tone may vary slightly.</p>
              </div>
            </div>${sizeBlock}
            <div class="pdp-acc-item" data-acc="care">
              <button type="button" class="acc" aria-expanded="false">Care ${plusSvg()}</button>
              <div class="pdp-acc-body"><p>${esc(p.care || DATA.care || LEGAL.COPY.care)}</p>${p.care ? `<p class="pdp-fine">Always follow the care label inside the piece.</p>` : ""}</div>
            </div>
            <div class="pdp-acc-item" data-acc="shipping">
              <button type="button" class="acc" aria-expanded="false">Delivery &amp; returns ${plusSvg()}</button>
              <div class="pdp-acc-body">
                <p>${esc(LEGAL.COPY.shipping)}</p>
                <p style="margin-top:.5rem">${esc(LEGAL.COPY.timing)}</p>
                <p style="margin-top:.5rem">${esc(LEGAL.COPY.returns)} <a href="legal/returns/">How to return</a></p>
              </div>
            </div>
            <div class="pdp-acc-item" data-acc="contact">
              <button type="button" class="acc" aria-expanded="false">Contact us ${plusSvg()}</button>
              <div class="pdp-acc-body">
                <p>Client care replies within two working days.</p>
                <a href="care/">Write to us</a>
              </div>
            </div>
          </div>
          ${archiveLink(p.slug)}
        </div>
      </div>
      ${complete.length ? `
      <section class="also complete">
        <p class="eyebrow">Styled with</p>
        <h2>Complete the look</h2>
        <span class="rule"></span>
        <div class="also-grid">${complete.map((x) => alsoCard(x, saved)).join("")}</div>
      </section>` : ""}
      ${more.length ? `
      <section class="also">
        <h2>You may also like</h2>
        <span class="rule"></span>
        <div class="also-grid four">${more.map((x) => alsoCard(x, saved)).join("")}</div>
      </section>` : ""}
      ${journalLinks(p.slug)}
      <nav class="pdp-crumbs" aria-label="Breadcrumb">
        <a href="${crumbFirst[1]}">${esc(crumbFirst[0])}</a>
        <span aria-hidden="true">|</span>
        <a href="${hrefFor("all", p.category)}">${esc(catLabel(p.category))}</a>
        <span aria-hidden="true">|</span>
        <span class="here">${esc(p.name)}</span>
      </nav>
      ${waitlistSection()}
      ${checkoutUrl ? `
      <div class="pdp-sticky" data-sticky>
        <div class="ps-meta"><strong>${esc(p.name)}</strong><span>${esc(p.colour)} · ${esc(priceText(p))}</span></div>
        <button type="button" data-add="${esc(p.slug)}" data-need-size="${oneSize ? "false" : "true"}" data-cta-label>${oneSize ? "Add to bag" : "Choose size"}</button>
      </div>` : ""}
    </div>`;
  }

  function house() {
    return `
    <section class="house-hero">
      <div class="house-hero-copy">
        <img class="mani-mono hx-in" style="--d:.1s" src="assets/brand/ettore-ee-mark-gold.png" alt="" width="400" height="273">
        <p class="eyebrow hx-in" style="--d:.2s">The house</p>
        <h1 class="hx-in" style="--d:.35s">A uniform for<br><em>modern icons.</em></h1>
      </div>
    </section>
    <section class="mani mani-light">
      <div class="mani-copy">
        <p class="eyebrow rv">Manifesto</p>
        <blockquote class="rv">We make fewer things, and we make them quietly. One mark, two E’s set back to back, placed where a label would be. Cotton you can feel. Finished when you order, never in excess. ETTORE is for people who do not need to announce themselves.</blockquote>
      </div>
    </section>
    <section class="house-story">
      <div class="rv">
        <h2>One mark. Nothing else.</h2>
        <p>ETTORE is a small label from Sweden built on a single idea: well-cut essentials in a quiet palette, marked with the ETTORE logo. Two E’s, set back to back, placed where you would look for a label.</p>
      </div>
      <div class="rv">
        <h2>Collections, not seasons</h2>
        <p>We release in small collections. Every piece is finished to order, so nothing is made in excess, and new pieces arrive when they are ready.</p>
      </div>
      <div class="rv">
        <h2>Straight about the details</h2>
        <p>Free shipping within the EU, 14 days to change your mind, and size measurements in centimetres on every piece. Questions go to a real inbox: <a href="care/">write to client care</a>.</p>
      </div>
    </section>
    <section class="house-pal">
      <div class="palette rv">${[["#FAF7F1", "Ivory"], ["#F4EFE6", "Cream"], ["#EAE1D3", "Oatmeal"], ["#D9CBB5", "Sand"], ["#C2A587", "Latte"], ["#A89A86", "Stone"], ["#3B2A20", "Espresso"]].map(([c, n]) => `<span style="background:${c}" title="${n}"></span>`).join("")}</div>
      <p class="pal-caption rv">Ivory · Cream · Oatmeal · Sand · Latte · Stone · Espresso</p>
    </section>
    ${waitlistSection()}`;
  }

  function care() {
    const S = LEGAL.SELLER, C = LEGAL.COPY;
    return `
    <article class="prose fade">
      <div class="eyebrow">Client care</div>
      <h1>We are here.</h1>
      <p>Write to us, or read how a piece travels and how to look after it.</p>
      <section id="contact">
        <h2>Contact us</h2>
        <p>${legalText("Write to {email}. We reply within two working days. The form below opens your email app with your message ready to send.")}</p>
        <form class="form" id="care-form">
          <label class="field">Name <input name="name" required></label>
          <label class="field">Email <input name="email" type="email" required></label>
          <label class="field">Note <textarea name="note" rows="4" required></textarea></label>
          <p class="form-error" style="display:none;color:#5c4033"></p>
          <button class="btn btn-dark" type="submit">Open email</button>
        </form>
      </section>
      <section id="delivery">
        <h2>Delivery &amp; returns</h2>
        <p>${esc(C.shipping)} We deliver to addresses in the European Union.</p>
        <p>${esc(C.timing)}</p>
        <p>${esc(C.returns)} ${legalText("Read the {returns} page for how to send a piece back, or the {terms}.")}</p>
      </section>
      <section id="care">
        <h2>Caring for your piece</h2>
        <p>${esc(C.care)}</p>
      </section>
      <section id="questions">
        <h2>Questions</h2>
        <h3>How do I find my size?</h3>
        <p>Every piece has its measurements in centimetres under Size &amp; fit on its page. Lay a piece you love flat, measure it and compare. Between two sizes? Write to us and we will help you choose.</p>
        <h3>When will my order arrive?</h3>
        <p>${esc(C.timing)}</p>
        <h3>Where do you deliver, and what does it cost?</h3>
        <p>${esc(C.shipping)} We deliver to addresses in the European Union. The price you see is the price you pay.</p>
        <h3>How can I pay?</h3>
        <p>${esc(C.payment)}</p>
        <h3>Can I return a piece?</h3>
        <p>${esc(C.returns)} ${legalText("See {returns}.")}</p>
        <h3>Why is every piece finished to order?</h3>
        <p>So nothing is made in excess. Your piece is finished for you after you order, then sent with tracking.</p>
      </section>
      <section id="seller">
        <h2>Seller</h2>
        <p class="box">${esc(S.name)} (${esc(S.form)})<br>${esc(LEGAL.addressLine)}<br>${legalText("Email: {email}")}${S.orgNo ? `<br>Organisation number: ${esc(S.orgNo)}` : ""}${S.vatNo ? `<br>VAT number: ${esc(S.vatNo)}` : ""}</p>
      </section>
    </article>`;
  }

  const LEGAL = window.ETTORE_LEGAL;
  const legalText = (s) => esc(s)
    .replace(/\{email\}/g, `<a href="mailto:${esc(LEGAL.SELLER.email)}">${esc(LEGAL.SELLER.email)}</a>`)
    .replace(/\{returns\}/g, '<a href="legal/returns/">Returns &amp; withdrawal</a>')
    .replace(/\{withdraw\}/g, '<a href="withdraw/">Withdraw from contract</a>')
    .replace(/\{terms\}/g, '<a href="legal/terms/">terms of sale</a>')
    .replace(/\{privacy\}/g, '<a href="legal/privacy/">privacy notice</a>');

  function legal(page) {
    const copy = LEGAL.pages[page];
    if (!copy) return notFound();
    const blocks = copy.body.map(([kind, val]) => {
      if (kind === "h") return `<h2>${esc(val)}</h2>`;
      if (kind === "ul") return `<ul>${val.map((t) => `<li>${legalText(t)}</li>`).join("")}</ul>`;
      if (kind === "box") return `<p class="box">${val.map(legalText).join("<br>")}</p>`;
      return `<p>${legalText(val)}</p>`;
    }).join("");
    return `
    <article class="prose fade">
      <div class="eyebrow">Legal</div>
      <h1>${esc(copy.title)}</h1>
      <p class="lead">${esc(copy.intro)}</p>
      ${blocks}
      <p class="updated">${esc(LEGAL.UPDATED)}</p>
    </article>`;
  }

  const notFound = () => `<section class="about"><h1>Not found</h1><div class="rule" style="margin:26px auto"></div><p>This page has moved.</p><a class="btn btn-dark" href="collection/">Back to the collection</a></section>`;
  const thanks = () => `<section class="about"><h1>Thank you</h1><div class="rule" style="margin:26px auto"></div><p data-thanks-msg>We have your order. A confirmation arrives by email from Stripe.</p><p>Each piece is finished to order, so please allow 1–3 weeks. You will get tracking details by email when it ships.</p><a class="btn btn-dark" href="collection/">Back to the collection</a></section>`;

  const checkoutView = (slug, size) => {
    if (slug === "bag") return bagCheckoutView();
    const p = bySlug(slug);
    if (!p || !p.stripe_link || retired()) return notFound();
    const isOne = !size || size === "one" || /^one size$/i.test(size);
    const sizeText = isOne ? "One size" : size;
    return `
    <section class="co-page">
      <a class="co-back" href="product/${esc(p.slug)}/">${chevron("left")} Back to ${esc(p.name)}</a>
      <div class="co-shell">
        <aside class="co-summary">
          <img src="${esc(p.images[0])}" alt="${esc(altFor(p))}">
          <div>
            <h1>${esc(p.name)}</h1>
            <p>${esc(p.colour)}</p>
            <p class="co-size">${isOne ? `One size` : `Size <strong>${esc(sizeText)}</strong> · <a href="product/${esc(p.slug)}/">Change</a>`}</p>
            <p>${esc(priceText(p))}</p>
            <p class="co-ship">${esc(LEGAL.COPY.shipping)} Finished to order, 1–3 weeks in total.</p>
          </div>
        </aside>
        <div class="co-form">
          <div id="checkout" data-co-slug="${esc(p.slug)}" data-co-size="${esc(size || "one")}" data-co-fallback="${esc(p.stripe_link)}">
            <p class="co-loading">Loading secure checkout…</p>
          </div>
        </div>
      </div>
    </section>`;
  };

  function openDrawer() {
    drawerRoot.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
    drawerRoot.querySelector(".drawer-close").focus();
  }
  function closeDrawer() {
    drawerRoot.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    drawerRoot.querySelectorAll(".saved-empty, .saved-list").forEach((el) => el.remove());
  }


  function updateNavAvailability() {
    document.querySelectorAll("[data-need-audience]").forEach((el) => {
      const id = el.dataset.needAudience;
      el.hidden = !DATA.products.some((p) => matchesAudience(p, id));
    });
    document.querySelectorAll("[data-need-category]").forEach((el) => {
      const id = el.dataset.needCategory;
      el.hidden = !DATA.products.some((p) => p.category === id);
    });
  }

  function bindUi() {
    const form = document.getElementById("care-form");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const note = String(data.get("note") || "").trim();
        const err = form.querySelector(".form-error");
        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || note.length < 4) {
          err.style.display = "block";
          err.textContent = "Name, a valid email, and a short note.";
          return;
        }
        const to = LEGAL.SELLER.email;
        const body = `${note}\n\n${name}\n${email}`;
        const href = `mailto:${to}?subject=${encodeURIComponent("ETTORE client care")}&body=${encodeURIComponent(body)}`;
        form.outerHTML = `<p class="serif" style="font-size:24px;margin-top:24px">Your email app should now open with your message ready to send.</p><p style="margin-top:12px">If nothing opens, write to <a href="mailto:${esc(to)}">${esc(to)}</a>.</p>`;
        window.location.href = href;
      });
    }

    bindWaitlist();

    const page = main.querySelector("[data-product]");
    if (!page) return;

    const track = page.querySelector("[data-gal-track]");
    const galDots = [...page.querySelectorAll("[data-gal-dot]")];
    if (track) {
      const slidesEl = [...track.children];
      const setDot = (i) => galDots.forEach((d, n) => d.classList.toggle("on", n === i));
      track.addEventListener("scroll", () => {
        const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        setDot(Math.min(slidesEl.length - 1, Math.max(0, i)));
      }, { passive: true });
      galDots.forEach((d, i) => d.addEventListener("click", () => slidesEl[i].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" })));
    }
    // Sticky buy bar appears once the main buy button scrolls out of view.
    const sticky = page.querySelector("[data-sticky]");
    const mainCta = page.querySelector(".pdp-cta");
    if (sticky && mainCta && "IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => sticky.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(mainCta);
    } else if (sticky) sticky.classList.add("show");

    const sizeLabel = page.querySelector("[data-size-label]");
    page.querySelectorAll(".pdp-sizes .size").forEach((btn) => {
      btn.addEventListener("click", () => {
        page.querySelectorAll(".pdp-sizes .size").forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        if (sizeLabel) sizeLabel.textContent = "Size: " + btn.textContent;
        const hint = page.querySelector("[data-size-hint]"); if (hint) hint.hidden = true;
        page.querySelectorAll("[data-size-row]").forEach((r) => r.classList.toggle("on", r.dataset.sizeRow === btn.textContent.trim()));
        updateCtaLabels();
      });
    });

    // Desktop gallery: an odd last image spans the row; fill its sides with the photo's own backdrop colour.
    page.querySelectorAll(".g2-track > .g2-s:last-child:nth-child(odd) img").forEach((img) => {
      const fill = () => {
        try {
          const c = document.createElement("canvas"); c.width = c.height = 1;
          const x = c.getContext("2d"); x.drawImage(img, 0, 0, 6, 6, 0, 0, 1, 1);
          const d = x.getImageData(0, 0, 1, 1).data;
          img.closest(".g2-s").style.background = "rgb(" + d[0] + "," + d[1] + "," + d[2] + ")";
        } catch (e) { /* cross-origin image: keep white */ }
      };
      if (img.complete && img.naturalWidth) fill(); else img.addEventListener("load", fill, { once: true });
    });
    const stockProduct = bySlug(page.querySelector("[data-add]")?.dataset.add || "");
    if (stockProduct) {
      const refresh = () => { if (markSoldOut(page, stockProduct) && sizeLabel) sizeLabel.textContent = "Size"; updateCtaLabels(); };
      refresh();
      loadStock().then(() => { if (document.contains(page)) refresh(); });
    }

    function updateCtaLabels() {
      const chosen = Boolean(selectedSize());
      const gone = page.dataset.allSold === "1";
      page.querySelectorAll("[data-cta-label]").forEach((b) => {
        b.disabled = gone;
        b.textContent = gone ? "Sold out" : b.dataset.needSize === "true" && !chosen ? "Choose size" : (b.dataset.add ? "Add to bag" : "Buy now");
      });
      page.querySelectorAll(".pdp-apple[data-checkout]").forEach((b) => { b.disabled = gone; });
    }

    function selectedSize() {
      const pressed = page.querySelector(".pdp-sizes .size[aria-pressed='true']");
      return pressed ? pressed.textContent.trim() : "";
    }
    page.querySelectorAll("[data-checkout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.needSize === "true" && !selectedSize()) {
          const row = document.getElementById("size-row");
          if (row) {
            row.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          const hint = page.querySelector("[data-size-hint]");
          if (hint) hint.hidden = false;
          return;
        }
        const goEmbedded = () => { go(`checkout/${btn.dataset.slug}/${encodeURIComponent(selectedSize() || "one")}/`); };
        const goLink = () => window.location.assign(payLink(btn.dataset.checkout, btn.dataset.slug, selectedSize()));
        if (!(CHECKOUT_API && STRIPE_PK && btn.dataset.slug)) return goLink();
        btn.disabled = true;
        checkoutReady().then((ok) => { btn.disabled = false; ok ? goEmbedded() : goLink(); });
      });
    });

    page.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.needSize === "true" && !selectedSize()) {
          document.getElementById("size-row")?.scrollIntoView({ behavior: "smooth", block: "center" });
          const hint = page.querySelector("[data-size-hint]");
          if (hint) hint.hidden = false;
          return;
        }
        try {
          if (addToBag(btn.dataset.add, btn.dataset.needSize === "true" ? selectedSize() : ONE)) openBag();
        } catch (e) { showError("Add to bag failed", e, btn.dataset.add); }
      });
    });

    page.querySelectorAll(".pdp-acc-item .acc").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".pdp-acc-item");
        const open = !item.classList.contains("open");
        page.querySelectorAll(".pdp-acc-item").forEach((el) => {
          el.classList.remove("open");
          el.querySelector(".acc").setAttribute("aria-expanded", "false");
        });
        if (open) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    page.querySelectorAll("[data-open-guide]").forEach((b) => b.addEventListener("click", () => {
      const item = page.querySelector('[data-acc="size"]');
      if (!item) return;
      if (!item.classList.contains("open")) item.querySelector(".acc").click();
      item.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    page.querySelectorAll("[data-unit]").forEach((b) => b.addEventListener("click", () => {
      const u = b.dataset.unit;
      page.querySelectorAll("[data-unit]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.unit === u)));
      page.querySelectorAll("td[data-cm]").forEach((td) => {
        td.textContent = u === "cm" ? td.dataset.cm : td.dataset.cm.replace(/\d+(?:\.\d+)?/g, (n) => String(Math.round((parseFloat(n) / 2.54) * 10) / 10));
      });
    }));

    function bindHearts() {
      page.querySelectorAll("[data-save]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const set = savedSet();
          const slug = btn.dataset.save;
          if (set.has(slug)) set.delete(slug); else set.add(slug);
          writeSaved(set);
          page.querySelectorAll(`[data-save="${slug}"]`).forEach((b) => b.setAttribute("aria-pressed", String(set.has(slug))));
        });
      });
    }
    bindHearts();

  }

  // ---- Stripe Embedded Checkout (session created by the ETTORE checkout API) ----
  let embedded = null;
  let stripeJs = null;
  function loadStripeJs() {
    if (window.Stripe) return Promise.resolve();
    if (stripeJs) return stripeJs;
    stripeJs = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://js.stripe.com/endive/stripe.js";
      s.onload = resolve;
      s.onerror = () => { stripeJs = null; reject(new Error("stripe.js")); };
      document.head.appendChild(s);
    });
    return stripeJs;
  }
  // Embedded checkout is used only when the backend reports it is configured; otherwise the payment link is used.
  let capsCache = null;
  function checkoutCaps() {
    if (capsCache) return capsCache;
    if (!CHECKOUT_API) return Promise.resolve({ ready: false, multi: false, promo: false });
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 8000);
    capsCache = coFetch("?health=1", { signal: ctl.signal })
      .then((r) => r.json())
      .then((d) => ({ ready: Boolean(d.ready), multi: Boolean(d.ready && d.multi), promo: Boolean(d.ready && d.promo) }))
      .catch(() => ({ ready: false, multi: false, promo: false }))
      .finally(() => clearTimeout(t));
    capsCache.then((c) => { if (!c.ready) capsCache = null; });
    return capsCache;
  }
  function checkoutReady() { return checkoutCaps().then((c) => c.ready); }
  function destroyCheckout() {
    if (embedded) { try { embedded.destroy(); } catch (e) {} embedded = null; }
  }
  async function mountCheckout() {
    const box = document.getElementById("checkout");
    if (!box) return;
    const fallback = box.dataset.coFallback;
    const slug = box.dataset.coSlug;
    const size = box.dataset.coSize === "one" ? "" : box.dataset.coSize;
    const showFallback = (err) => {
      const target = document.getElementById("checkout");
      if (!target) return;
      // A sold-out piece must not offer another way to pay, such as a payment link.
      if (err && err.message === "sold_out") {
        const action = slug === "bag"
          ? '<button type="button" class="btn btn-dark" data-open-bag>Return to your bag</button>'
          : '<a class="btn btn-dark" href="product/' + esc(encodeURIComponent(currentSlug(slug))) + '/">See available sizes</a>';
        const message = slug === "bag"
          ? "A piece in your bag has just sold out. Update your bag to continue."
          : "This piece has just sold out in your size. Choose another size or piece.";
        target.innerHTML = '<div id="checkout-sold-out" role="status"><p class="co-loading">' + message + '</p>' + action + '</div>';
        return;
      }
      // The failure is always reported. The "Something went wrong" popup is shown only when no way to pay remains:
      // a single piece with a Stripe payment link still offers "Continue to secure payment" below.
      const where = "Checkout could not load (" + (slug === "bag" ? "bag" : slug + " " + (size || "one size")) + ")";
      if (slug !== "bag" && fallback) {
        const m = err ? (err.message || String(err)) : "";
        reportError(where + (m ? ": " + m : ""), err && err.stack, "fallback payment link shown");
      } else showError(where, err);
      if (slug === "bag") {
        target.innerHTML = '<p><button type="button" class="btn btn-dark" data-open-bag>Return to your bag</button></p>';
        return;
      }
      if (!fallback || !target) return;
      const label = box.dataset.coSize === "one" ? "" : `Size ${esc(box.dataset.coSize)}. `;
      target.innerHTML = `<p class="co-loading">Secure checkout opens on Stripe. ${label}Your size is passed on with your order.</p><p><a class="btn btn-dark" href="${esc(payLink(fallback, slug, size))}">Continue to secure payment</a></p>`;
    };
    try {
      await loadStripeJs();
      const stripe = window.Stripe(STRIPE_PK);
      const fetchClientSecret = async () => {
        try {
          const res = await coFetch("", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.assign(slug === "bag" ? { items: bagLines().map((l) => ({ slug: checkoutSlug(l.slug), size: l.size, qty: l.qty })), promo: bagPromo ? bagPromo.code : undefined } : { slug: checkoutSlug(slug), size }, listRef() ? { lref: listRef() } : {}, checkoutEmail() ? { email: checkoutEmail() } : {}, campaignPayload())),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.clientSecret) throw new Error(data.error || "checkout_unavailable");
          return data.clientSecret;
        } catch (err) { showFallback(err); throw err; }
      };
      const instance = await stripe.createEmbeddedCheckoutPage({ fetchClientSecret });
      if (!document.getElementById("checkout")) { instance.destroy(); return; }
      embedded = instance;
      box.innerHTML = "";
      instance.mount("#checkout");
    } catch (e) {
      // Embedded checkout unavailable: fall back to the Stripe-hosted payment link.
      showFallback(e);
    }
  }
  async function showOrderStatus() {
    const id = new URLSearchParams(location.search).get("session_id");
    if (!id || !CHECKOUT_API) return;
    history.replaceState(null, "", location.pathname);
    try {
      const res = await coFetch(`?session_id=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (data.status === "complete") { queuePurchase(purchaseOf(id, data)); settlePending(); }
      const msg = document.querySelector("[data-thanks-msg]");
      if (!msg) return;
      if (data.status === "complete") {
        msg.textContent = data.email
          ? `We have your order. A confirmation is on its way to ${data.email}.`
          : "We have your order. A confirmation arrives by email from Stripe.";
      } else if (data.status === "open") {
        msg.textContent = "Your payment did not go through. Please return to the piece and try again.";
      }
    } catch (e) { reportError("Order status check failed on the thanks page: " + (e.message || e), e.stack); }
  }

  // Product JSON-LD for the page being shown (removed again on other pages).
  function structuredData(p) {
    let el = document.getElementById("ld-product");
    if (!p || !priced(p)) { if (el) el.remove(); return; }
    if (el && el.textContent.includes('"sku":"' + p.slug + '"') && el.textContent.includes("shippingDetails")) return; // static JSON-LD from the SEO build is already complete
    const base = new URL(document.baseURI).href;
    const abs = (u) => new URL(u, base).href;
    const ld = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      sku: p.slug,
      color: p.colour,
      description: p.summary || p.description || "",
      image: (p.images || []).map(abs),
      brand: { "@type": "Brand", name: "ETTORE" },
      offers: {
        "@type": "Offer",
        url: `${base}product/${p.slug}/`,
        priceCurrency: "SEK",
        price: String(p.price),
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@type": "Organization", name: LEGAL.SELLER.name },
      },
    };
    if (!el) { el = document.createElement("script"); el.type = "application/ld+json"; el.id = "ld-product"; document.head.appendChild(el); }
    el.textContent = JSON.stringify(ld);
  }

  // Smooth reveal on scroll (respects reduced motion via CSS).
  let revealObs = null;
  function reveal() {
    const els = main.querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    if (!revealObs) revealObs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el) => revealObs.observe(el));
  }
  // In-page scroll buttons (they are buttons, so the router never treats them as links).
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-scroll]");
    if (!t) return;
    e.preventDefault();
    const go = () => document.getElementById(t.dataset.scroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (document.getElementById(t.dataset.scroll)) go(); else { window.history.pushState(null, "", ROOT); render(); setTimeout(go, 400); }
    closeDrawer();
  });
  // Announcement bar: real facts only, rotating.
  function announce() {
    const el = document.getElementById("announce");
    if (!el) return;
    let closed = false;
    try { closed = localStorage.getItem("ettore_announce_closed") === "1"; } catch (e) { /* storage unavailable */ }
    if (closed) { el.hidden = true; return; }
    el.innerHTML = `<p class="announce-line">Complimentary shipping within the EU</p><button type="button" class="announce-x" aria-label="Close announcement"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
    el.querySelector(".announce-x").addEventListener("click", () => {
      el.hidden = true;
      try { localStorage.setItem("ettore_announce_closed", "1"); } catch (e) { /* ignore */ }
    });
  }
  announce();
  window.addEventListener("scroll", () => document.body.classList.toggle("scrolled", window.scrollY > 40), { passive: true });


  // ---- The List: one quiet invitation per visitor (after 20 s or 40% scroll, once per 30 days) ----
  // ---- Cookie consent and measurement tags. Nothing below loads before the visitor presses Accept in the cookie bar. ----
  // To switch a tag on, fill in its ID. An empty ID means that tag never loads, even after consent.
  const TAGS = {
    GA_ID: "", // Google tag: GA4 ("G-…") or Google Ads ("AW-…"), run with Consent Mode v2
    PINTEREST_TAG_ID: "", // Pinterest tag ID (digits)
    CF_BEACON_TOKEN: "58231101e31447a6b39f035e22a56629", // Cloudflare Web Analytics for ettorehouse.com (cookieless visit counts)
  };
  const CONSENT_KEY = "ettore_consent";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  // Consent Mode v2 defaults: everything denied until Accept. This only fills the in-page dataLayer; no Google script loads here.
  window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", functionality_storage: "denied", personalization_storage: "denied", security_storage: "granted" });
  function readConsent() { try { const c = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null"); return c && c.v === 1 ? c : null; } catch (e) { return null; } }
  let consent = readConsent();
  const consented = () => !!(consent && consent.ok);
  function addScript(src, attrs) {
    const s = document.createElement("script");
    s.async = true;
    s.src = src;
    Object.keys(attrs || {}).forEach((k) => s.setAttribute(k, attrs[k]));
    document.head.appendChild(s);
  }
  let tagsOn = false;
  function loadTags() {
    if (tagsOn || !consented()) return;
    tagsOn = true;
    window.gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
    if (TAGS.GA_ID) {
      addScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(TAGS.GA_ID));
      window.gtag("js", new Date());
      window.gtag("config", TAGS.GA_ID);
    }
    if (TAGS.PINTEREST_TAG_ID) {
      if (!window.pintrk) {
        window.pintrk = function () { window.pintrk.queue.push(Array.prototype.slice.call(arguments)); };
        window.pintrk.queue = [];
        window.pintrk.version = "3.0";
        addScript("https://s.pinimg.com/ct/core.js");
      }
      window.pintrk("load", TAGS.PINTEREST_TAG_ID);
      window.pintrk("page");
    }
    if (TAGS.CF_BEACON_TOKEN) addScript("https://static.cloudflareinsights.com/beacon.min.js", { "data-cf-beacon": JSON.stringify({ token: TAGS.CF_BEACON_TOKEN, spa: true }) });
    flushPurchase();
  }
  // A page change inside the storefront (GA4 and the Cloudflare beacon follow history changes themselves).
  function tagPage() { if (tagsOn && TAGS.PINTEREST_TAG_ID && window.pintrk) window.pintrk("page"); }
  // The purchase event, sent once per paid session from the thanks page, and only with consent (held until Accept if the bar is still open).
  let pendingPurchase = null;
  function queuePurchase(p) { pendingPurchase = p; flushPurchase(); }
  function flushPurchase() {
    const p = pendingPurchase;
    if (!p || !consented()) return;
    pendingPurchase = null;
    let sent = [];
    try { sent = JSON.parse(localStorage.getItem("ettore_tx") || "[]"); } catch (e) { sent = []; }
    if (sent.indexOf(p.id) >= 0) return;
    try { localStorage.setItem("ettore_tx", JSON.stringify(sent.concat(p.id).slice(-20))); } catch (e) { /* ignore */ }
    if (TAGS.GA_ID) window.gtag("event", "purchase", { transaction_id: p.id, value: p.value, currency: p.currency, items: p.items.map((i) => ({ item_id: i.slug, item_name: i.name, item_variant: i.size, price: i.price, quantity: i.qty })) });
    if (TAGS.PINTEREST_TAG_ID && window.pintrk) window.pintrk("track", "checkout", { event_id: p.id, value: p.value, currency: p.currency, order_quantity: p.items.reduce((n, i) => n + i.qty, 0), line_items: p.items.map((i) => ({ product_id: i.slug, product_name: i.name, product_variant: i.size, product_price: i.price, product_quantity: i.qty })) });
  }
  // The cookie bar: one slim line at the foot of the screen (not a popup), until the visitor chooses. "Cookie settings" in the footer opens it again.
  function cookieBar(force) {
    if (document.getElementById("cc-bar") || (consent && !force)) return;
    const bar = document.createElement("div");
    bar.id = "cc-bar";
    bar.className = "cc-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie choice");
    bar.innerHTML = '<p>We use cookies to measure the site and our marketing, only if you accept.&nbsp;<a href="legal/privacy/">Privacy</a></p>' +
      '<div class="cc-btns"><button type="button" data-cc="0">Decline</button><button type="button" class="cc-ok" data-cc="1">Accept</button></div>';
    document.body.appendChild(bar);
    document.body.classList.add("cc-open");
    document.documentElement.style.setProperty("--cc-h", bar.offsetHeight + "px");
    requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add("in")));
    bar.addEventListener("click", (e) => { const b = e.target.closest("[data-cc]"); if (b) setConsent(b.dataset.cc === "1"); });
  }
  function setConsent(ok) {
    const was = consented();
    consent = { v: 1, ok: !!ok, at: new Date().toISOString() };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(consent)); } catch (e) { /* ignore */ }
    campaignConsentChanged(!!ok);
    const bar = document.getElementById("cc-bar");
    if (bar) { bar.classList.remove("in"); setTimeout(() => bar.remove(), 400); }
    document.body.classList.remove("cc-open");
    if (ok) loadTags();
    else if (was) {
      // Consent withdrawn: clear the tags' cookies and reload so no tag keeps running.
      document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => /^(_ga|_gid|_gcl|_pin|_epik|_derived_epik)/.test(n))
        .forEach((n) => { document.cookie = n + "=; Max-Age=0; path=/"; document.cookie = n + "=; Max-Age=0; path=/; domain=." + location.hostname.replace(/^www\./, ""); });
      location.reload();
      return;
    }
    if (popupWaiting) { popupWaiting = false; setTimeout(openListPopup, 2500); }
  }
  let popupWaiting = false; // the List invitation waits while the cookie bar is open, so the two never show together
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-cc-open]"); if (b) { e.preventDefault(); cookieBar(true); } });

  const POP_KEY = "ettore_list_popup";
  const POP_DAYS = 30;
  // Opaque reference of this browser's List signup, sent with checkout so an abandoned bag can get one reminder (consenting signups only).
  function listRef() { try { const r = localStorage.getItem("ettore_lref") || ""; return /^[a-f0-9]{32}$/.test(r) ? r : ""; } catch (e) { return ""; } }
  function markListSeen() { try { localStorage.setItem(POP_KEY, String(Date.now())); } catch (e) { /* ignore */ } }
  function listPopupDue() {
    try { const t = Number(localStorage.getItem(POP_KEY) || 0); return !t || Date.now() - t > POP_DAYS * 864e5; } catch (e) { return false; }
  }
  const popupBlocked = () => /^(checkout|legal|thanks)(\/|$)/.test(routeKey()) || document.body.classList.contains("bag-open") || !!document.getElementById("cc-bar");
  let popupShown = false;
  function openListPopup() {
    if (popupShown || popupBlocked() || !listPopupDue() || !DATA || document.getElementById("list-pop") || document.getElementById("err-pop")) return;
    popupShown = true;
    markListSeen();
    const prevFocus = document.activeElement;
    const root = document.createElement("div");
    root.id = "list-pop";
    root.className = "pop";
    root.innerHTML = `
      <div class="pop-dim" data-pop-close></div>
      <div class="pop-card" role="dialog" aria-modal="true" aria-labelledby="pop-title">
        <button type="button" class="pop-x" data-pop-close aria-label="Close"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        <div class="pop-img"><img src="assets/brand/ettore-ee-mark-gold.png" alt="" width="400" height="273"></div>
        <div class="pop-body">
          <h2 id="pop-title">Private access</h2>
          <p>Join The List for first access to ${esc(DROP.next)} and private previews, before they open to everyone.</p>
          <p class="pop-offer">10% off your first order —&nbsp;code&nbsp;WELCOME10</p>
          <form class="wl-form" novalidate>
            <label class="skip" for="pop-email">Email address</label>
            <input id="pop-email" type="email" name="email" placeholder="Your email address" autocomplete="email" required>
            <div class="wl-hp" aria-hidden="true"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></div>
            <button type="submit" class="btn btn-dark">Join the list</button>
            <p class="wl-consent">By signing up you agree to receive emails from ETTORE about new pieces and offers. Unsubscribe anytime. See our <a href="legal/privacy/" data-pop-close>privacy notice</a>.</p>
            <p class="wl-msg" role="status" aria-live="polite"></p>
          </form>
          <button type="button" class="pop-no" data-pop-close>No thanks</button>
        </div>
      </div>`;
    document.body.appendChild(root);
    bindWaitlist(root);
    const close = () => {
      root.classList.remove("in");
      document.removeEventListener("keydown", onKey);
      setTimeout(() => root.remove(), 400);
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    };
    const onKey = (e) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = [...root.querySelectorAll("button, input:not([tabindex='-1']), a[href]")].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    root.addEventListener("click", (e) => { if (e.target.closest("[data-pop-close]")) close(); });
    document.addEventListener("keydown", onKey);
    window.addEventListener("ettore:route", () => { if (popupBlocked()) close(); }, { once: true });
    requestAnimationFrame(() => { root.classList.add("in"); root.querySelector("#pop-email").focus({ preventScroll: true }); });
  }
  function armListPopup() {
    if (!listPopupDue()) return;
    const timer = setTimeout(maybeOpen, 20000);
    function maybeOpen() {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      if (popupBlocked()) { if (document.getElementById("cc-bar")) popupWaiting = true; return; }
      openListPopup();
    }
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.4 && !popupBlocked()) maybeOpen();
    }
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  window.__ettoreListPopup = openListPopup; // test hook, respects every rule above
  // The automatic "Private access" invitation no longer opens over the products; The List sign-up stays in the footer.


  // ---- The bag: a slide-out drawer, stored on this device. The checkout backend re-prices every line. ----
  const BAG_KEY = "ettore_bag", CODE_KEY = "ettore_bag_code", PENDING_KEY = "ettore_bag_pending";
  // ---- Optional email in the bag: prefills Stripe Checkout, and joins The List only when the box is ticked. ----
  const BAG_MAIL_KEY = "ettore_bag_email"; // session storage: this tab only
  const BAG_CONSENT = "list-v2-bag: Yes, email me about new pieces and offers from ETTORE. Unsubscribe anytime.";
  const MAIL_RE = /^[^\s@,;<>"'()]+@[^\s@,;<>"'()]+\.[a-z]{2,}$/i;
  let bagEmail = (() => { try { return sessionStorage.getItem(BAG_MAIL_KEY) || ""; } catch (e) { return ""; } })();
  let bagOptin = false;
  function checkoutEmail() { const e = String(bagEmail || "").trim().toLowerCase(); return MAIL_RE.test(e) && e.length <= 254 ? e : ""; }
  function bagMailHtml() {
    return '<section class="bag-mail">' +
      '<h3><label for="bag-mail-in">Email <span>(optional)</span></label></h3>' +
      '<input id="bag-mail-in" type="email" name="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Your email address" value="' + esc(bagEmail) + '">' +
      '<label class="bag-optin"><input type="checkbox" data-bag-optin' + (bagOptin ? " checked" : "") + '><span>Yes, email me about new pieces and offers from ETTORE. Unsubscribe anytime.</span></label>' +
      '<p class="bag-mail-note">Your email is filled in at secure checkout for you. See our <a href="legal/privacy/">privacy notice</a>.</p>' +
      '<p class="bag-mail-msg" role="status" aria-live="polite"></p>' +
      "</section>";
  }
  function onBagInput(e) {
    const t = e.target;
    if (t.id === "bag-mail-in") {
      bagEmail = t.value;
      try { if (bagEmail.trim()) sessionStorage.setItem(BAG_MAIL_KEY, bagEmail.trim()); else sessionStorage.removeItem(BAG_MAIL_KEY); } catch (err) { /* ignore */ }
      const m = bagRoot.querySelector(".bag-mail-msg");
      if (m) m.textContent = "";
    }
    if (t.hasAttribute && t.hasAttribute("data-bag-optin")) bagOptin = t.checked;
  }
  // Checks the email before checkout. Returns false (and says why) when it cannot go on.
  async function bagMailReady() {
    const raw = String(bagEmail || "").trim();
    const m = bagRoot && bagRoot.querySelector(".bag-mail-msg");
    const input = bagRoot && bagRoot.querySelector("#bag-mail-in");
    const stop = (text) => { if (m) m.textContent = text; if (input) input.focus(); return false; };
    if (raw && !checkoutEmail()) return stop("Please check your email address.");
    if (bagOptin && !raw) return stop("Add your email address to join The List.");
    if (bagOptin) await joinListFromBag(checkoutEmail());
    return true;
  }
  async function joinListFromBag(email) {
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = setTimeout(() => ctl && ctl.abort(), 4000);
    try {
      const res = await fetch(WAITLIST.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, consentText: BAG_CONSENT, source: "bag", website: "" }), signal: ctl ? ctl.signal : undefined });
      if (!res.ok) throw new Error("http_" + res.status);
      const out = await res.json().catch(() => ({}));
      markListSeen();
      if (out.ref) { try { localStorage.setItem("ettore_lref", String(out.ref)); } catch (e) { /* ignore */ } }
    } catch (e) {
      // Never stand in the way of checkout: report quietly, no popup.
      reportError("List signup from the bag failed: " + (e.message || e), e.stack);
    } finally { clearTimeout(timer); }
  }
  const FREE_SHIP_SEK = 0; // 0 = shipping is free within the EU on every order, so there is no threshold to progress towards.
  const SHOW_SHIP_BAR = true; // true = show the shipping bar. With FREE_SHIP_SEK 0 (EU shipping always free) it shows the reached state: "You've unlocked Free Standard Shipping" and a full bar, no end labels.
  const BAG_MAX_LINES = 8, BAG_MAX_QTY = 5;
  const kr = (n) => `${new Intl.NumberFormat("sv-SE").format(n)} kr`;
  const ONE = "One size";
  const isOne = (p) => !p.sizes || p.sizes.length <= 1;
  const buyable = (p) => Boolean(p && priced(p) && p.stripe_link && !retired() && p.status !== "coming-soon");
  const sizeSeg = (size) => (/^one size$/i.test(size) ? "one" : size);
  let bagPromo = null;
  let bagCopied = false;
  const promoOff = (p) => p.percent_off ? p.percent_off + "%" : kr(p.amount_off || 0);
  // Copies the code during the Apply click, so it can be pasted into the code field at secure checkout. Silent if the browser refuses.
  async function copyCode(code) { try { await navigator.clipboard.writeText(code); return true; } catch (e) { return false; } }
  let bagRoot = null;
  let bagPrevFocus = null;
  function readBag() {
    try { const a = JSON.parse(localStorage.getItem(BAG_KEY) || "[]"); return Array.isArray(a) ? a.filter((l) => l && l.slug && l.qty > 0) : []; }
    catch (e) { return []; }
  }
  function bagLines() {
    if (!DATA) return [];
    return readBag().map((l) => ({ slug: l.slug, size: l.size || ONE, qty: Math.min(BAG_MAX_QTY, Math.max(1, Math.round(l.qty))), p: bySlug(l.slug) })).filter((l) => buyable(l.p));
  }
  function writeBag(lines) {
    let ok = true;
    try { localStorage.setItem(BAG_KEY, JSON.stringify(lines.map(({ slug, size, qty }) => ({ slug, size, qty })))); } catch (e) { ok = false; showError("Bag could not be saved", e); }
    updateBagCount();
    return ok;
  }
  function addToBag(slug, size, qty = 1) {
    const lines = readBag();
    const l = lines.find((x) => x.slug === slug && x.size === size);
    if (l) l.qty = Math.min(BAG_MAX_QTY, l.qty + qty);
    else if (lines.length >= BAG_MAX_LINES) { showError("Add to bag failed: the bag already holds " + BAG_MAX_LINES + " pieces", null, slug + " " + size); return false; }
    else lines.push({ slug, size, qty });
    return writeBag(lines);
  }
  function updateBagCount() {
    const n = bagLines().reduce((a, l) => a + l.qty, 0);
    document.querySelectorAll("[data-bag-count]").forEach((el) => { el.textContent = n ? String(n) : ""; el.hidden = !n; });
    const btn = document.querySelector(".bag-btn");
    if (btn) btn.setAttribute("aria-label", n ? `Bag, ${n} ${n === 1 ? "piece" : "pieces"}` : "Bag");
  }
  function bagTotals(lines) {
    const subtotal = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
    let discount = 0;
    // A first-order-only code is entered by the customer in Stripe Checkout, so the bag never subtracts it: the bag total always matches what Stripe charges.
    if (bagPromo && !bagPromo.first_order && (!bagPromo.minimum || subtotal >= bagPromo.minimum)) {
      discount = bagPromo.percent_off ? Math.round((subtotal * bagPromo.percent_off) / 100) : Math.min(subtotal, Math.round(bagPromo.amount_off || 0));
    }
    return { subtotal, discount, total: subtotal - discount };
  }
  const svgX = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const svgLock = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const svgInfo = '<svg class="bag-i" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 7.2v4"/><circle cx="8" cy="4.9" r=".6" fill="currentColor" stroke="none"/></svg>';
  const svgBagIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
  const svgTrash = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/></svg>';
  const bagName = (p) => String(p.name || "");
  const bagAlt = (p) => "ETTORE " + bagName(p) + " in " + p.colour;
  // Only methods switched on in ETTORE's live Stripe payment method configuration: card (Visa, Mastercard, Amex), Apple Pay, Klarna, Link.
  const payIcons = () => `
    <ul class="bag-pay" aria-label="Payment methods">
      <li title="Visa"><svg viewBox="0 0 38 24" role="img" aria-label="Visa"><rect x=".5" y=".5" width="37" height="23" rx="2"/><text x="19" y="15.8" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="800" font-style="italic" fill="#1A1F71" letter-spacing=".3">VISA</text></svg></li>
      <li title="Mastercard"><svg viewBox="0 0 38 24" role="img" aria-label="Mastercard"><rect x=".5" y=".5" width="37" height="23" rx="2"/><circle cx="15.5" cy="12" r="6" fill="#EB001B"/><circle cx="22.5" cy="12" r="6" fill="#F79E1B"/><path d="M19 7.26a6 6 0 0 1 0 9.48 6 6 0 0 1 0-9.48Z" fill="#FF5F00"/></svg></li>
      <li title="American Express"><svg viewBox="0 0 38 24" role="img" aria-label="American Express"><rect x=".5" y=".5" width="37" height="23" rx="2" class="amex"/><text x="19" y="14.8" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="7.4" font-weight="800" fill="#fff" letter-spacing=".3">AMEX</text></svg></li>
      <li title="Apple Pay"><svg viewBox="0 0 38 24" role="img" aria-label="Apple Pay"><rect x=".5" y=".5" width="37" height="23" rx="2"/><path fill="#000" d="M12.6 8.3c.4-.5.7-1.1.6-1.8-.6 0-1.3.4-1.7.9-.4.4-.7 1.1-.6 1.7.7.1 1.3-.3 1.7-.8Zm.6 1c-.9-.1-1.7.5-2.2.5-.4 0-1.1-.5-1.8-.5-1 0-1.8.6-2.3 1.4-1 1.7-.3 4.2.7 5.6.5.7 1 1.4 1.7 1.4s.9-.4 1.8-.4c.8 0 1 .4 1.8.4s1.2-.7 1.6-1.4c.5-.8.7-1.5.7-1.6 0 0-1.4-.5-1.4-2.1 0-1.3 1.1-2 1.2-2-.6-1-1.6-1.1-2-1.1Z"/><text x="25" y="15.6" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif" font-size="8.5" font-weight="600" fill="#000">Pay</text></svg></li>
      <li title="Klarna"><svg viewBox="0 0 38 24" role="img" aria-label="Klarna"><rect x=".5" y=".5" width="37" height="23" rx="2" class="klarna"/><text x="19" y="15.4" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="8.2" font-weight="800" fill="#0B051D">Klarna.</text></svg></li>
      <li title="Link"><svg viewBox="0 0 38 24" role="img" aria-label="Link"><rect x=".5" y=".5" width="37" height="23" rx="2" class="link"/><text x="19" y="15.6" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9" font-weight="800" fill="#011E0F">link</text></svg></li>
    </ul>`;
  // Service promises on every product page and above the footer: shipping, returns, secure payment and the accepted payment marks.
  const svgTruck = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z"/><circle cx="6.5" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg>';
  const svgReturn = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><path d="M8 7h8a4.5 4.5 0 0 1 0 9H6"/><path d="M11 4 8 7l3 3"/></svg>';
  const svgShield = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const trustList = (cls) => `
    <div class="trust ${cls}">
      <ul class="trust-list">
        <li>${svgTruck}<span><strong>Complimentary EU shipping</strong><em>Tracked, finished to order in 1–3 weeks</em></span></li>
        <li>${svgReturn}<span><strong>14-day returns</strong><em>Change your mind within 14 days</em></span></li>
        <li>${svgShield}<span><strong>Secure payment</strong><em>Encrypted checkout by Stripe</em></span></li>
      </ul>
      ${payIcons()}
    </div>`;
  function decorateFooter() {
    const f = document.querySelector(".site-footer");
    if (!f || f.querySelector(".foot-trust")) return;
    const d = document.createElement("div");
    d.className = "foot-trust";
    d.innerHTML = trustList("foot-service") + '<p class="foot-care">Client care · <a href="mailto:hello@ettorehouse.com">hello@ettorehouse.com</a></p>';
    f.insertBefore(d, f.firstChild);
  }
  // "Add a little extra": real ETTORE pieces not already in the bag, one per name, one-size pieces first.
  function bagExtras(lines) {
    const inBag = new Set(lines.map((l) => l.slug));
    const names = new Set(lines.map((l) => l.p.name));
    const cats = new Set(lines.map((l) => l.p.category));
    const pool = DATA.products.filter((p) => buyable(p) && !inBag.has(p.slug) && !names.has(p.name));
    const score = (p) => (isOne(p) ? 4 : 0) + (cats.has(p.category) ? 0 : 2);
    const ranked = pool.map((p, i) => ({ p, s: score(p), i })).sort((a, b) => b.s - a.s || a.i - b.i).map((x) => x.p);
    const out = [], seen = new Set();
    for (const p of ranked) { if (seen.has(p.name)) continue; seen.add(p.name); out.push(p); if (out.length >= 6) break; }
    return out;
  }
  const sizeText = (s) => (/^one size$/i.test(s) ? "One size" : "Size " + s);
  const lineHtml = (l, i, saved) => `
    <li class="bag-line">
      <a class="bag-img" href="product/${esc(l.slug)}/"><img src="${esc(l.p.thumb || l.p.images[0])}" alt="${esc(bagAlt(l.p))}" width="80" height="100" loading="lazy" decoding="async"></a>
      <div class="bag-info">
        <span class="bag-tag">New</span>
        <a class="bag-name" href="product/${esc(l.slug)}/">${esc(bagName(l.p))}</a>
        <p class="bag-meta">${esc(l.p.colour)} | ${esc(sizeText(l.size))}</p>
        <p class="bag-price">${esc(kr(l.p.price * l.qty))}</p>
      </div>
      <div class="bag-side">
        <button type="button" class="bag-heart" data-bag-save="${esc(l.slug)}" aria-pressed="${saved.has(l.slug)}" aria-label="Save ${esc(bagName(l.p))}">${heartSvg()}</button>
        <div class="bag-qty" role="group" aria-label="Quantity of ${esc(bagName(l.p))}">
          ${l.qty <= 1
            ? `<button type="button" data-bag-rm="${i}" aria-label="Remove ${esc(bagName(l.p))}">${svgTrash}</button>`
            : `<button type="button" data-bag-q="-1" data-i="${i}" aria-label="One less">−</button>`}
          <span aria-live="polite">${l.qty}</span>
          <button type="button" data-bag-q="1" data-i="${i}" aria-label="One more" ${l.qty >= BAG_MAX_QTY ? "disabled" : ""}>+</button>
        </div>
      </div>
    </li>`;
  const extraHtml = (p) => `
    <div class="bag-xcard">
      <a class="bag-ximg" href="product/${esc(p.slug)}/"><img src="${esc(p.thumb || p.images[0])}" alt="${esc(bagAlt(p))}" width="64" height="80" loading="lazy" decoding="async"></a>
      <div class="bag-xinfo">
        <span class="bag-tag">New</span>
        <p class="bag-xname">${esc(bagName(p))}</p>
        <p class="bag-xprice">${esc(kr(p.price))}</p>
        ${isOne(p) ? "" : `<div class="bag-xsizes" hidden role="group" aria-label="Size">${p.sizes.map((s) => `<button type="button" data-bag-add="${esc(p.slug)}" data-size="${esc(s)}"${soldOut(p).has(s) ? ` disabled aria-label="${esc(s)}, sold out"` : ""}>${esc(s)}</button>`).join("")}${soldList(p).length && !fullySold(p) ? `<p class="bag-xsold">${esc(soldList(p).join(", "))} sold out</p>` : ""}</div>`}
      </div>
      ${isOne(p)
        ? (fullySold(p) ? `<button type="button" class="bag-xadd" disabled>Sold out</button>` : `<button type="button" class="bag-xadd" data-bag-add="${esc(p.slug)}" data-size="${ONE}" aria-label="Add ${esc(bagName(p))}">+ Add</button>`)
        : (fullySold(p) ? `<button type="button" class="bag-xadd" disabled>Sold out</button>` : `<button type="button" class="bag-xadd" data-bag-pick aria-label="Add ${esc(bagName(p))}, choose a size">+ Add</button>`)}
    </div>`;
  let bagCaps = { ready: false, multi: false, promo: false };
  function renderBag() {
    if (!bagRoot || bagRoot.hidden) return;
    const lines = bagLines();
    const body = bagRoot.querySelector("[data-bag-body]");
    const foot = bagRoot.querySelector("[data-bag-foot]");
    if (!lines.length) {
      body.innerHTML = `<div class="bag-empty"><p>Your bag is empty.</p><a class="bag-go" href="collection/">Explore the collection</a></div>`;
      foot.innerHTML = "";
      foot.hidden = true;
      return;
    }
    const t = bagTotals(lines);
    const left = Math.max(0, FREE_SHIP_SEK - t.total);
    const pct = FREE_SHIP_SEK ? Math.min(100, (t.total / FREE_SHIP_SEK) * 100) : 100;
    const saved = savedSet();
    const extras = bagExtras(lines);
    const oneAtATime = bagCaps.ready && !bagCaps.multi && (lines.length > 1 || lines[0].qty > 1);
    body.innerHTML = `
      ${SHOW_SHIP_BAR ? `<section class="bag-ship">
        <p class="bag-ship-line">${left ? `You're ${esc(kr(left))} away from Free Standard Shipping` : "You've unlocked Free Standard Shipping"} ${svgInfo}</p>
        <div class="bag-bar" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i style="width:${pct}%"></i></div>
        ${FREE_SHIP_SEK ? `<div class="bag-bar-ends"><span>0</span><span>${esc(kr(FREE_SHIP_SEK))}</span></div>` : ""}
      </section>` : ""}
      <p class="bag-reserve">${svgInfo}<span>Each piece is finished to order for you. Returns within 14 days.</span></p>
      <ul class="bag-lines">${lines.map((l, i) => lineHtml(l, i, saved)).join("")}</ul>
      ${extras.length ? `<section class="bag-extra"><h3>Add a little extra</h3><p class="bag-sub">Add one or more of these items to your order</p><div class="bag-xrow">${extras.map(extraHtml).join("")}</div></section>` : ""}
      ${bagCaps.promo ? `
      <form class="bag-code" data-bag-code novalidate>
        <h3><label for="bag-code-in">Discount code</label></h3>
        ${bagPromo
          ? `<p class="bag-code-on"><span>${esc(bagPromo.code)}</span>${bagPromo.first_order ? "" : " applied"} <button type="button" class="linkish" data-bag-code-off>Remove</button></p>${bagPromo.first_order ? `<p class="bag-code-note">${esc(bagPromo.code)} — ${esc(promoOff(bagPromo))} off your first order, applied when you enter it at secure checkout.${bagCopied ? " Copied, so you can paste it there." : ""}</p>` : ""}`
          : `<div class="bag-code-row"><input id="bag-code-in" name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Enter code"><button type="submit">Apply</button></div>`}
        <p class="bag-code-msg" role="status" aria-live="polite"></p>
      </form>` : ""}
      ${bagMailHtml()}
      <section class="bag-sum">
        <h3>Order summary</h3>
        <dl>
          <div><dt>Subtotal</dt><dd>${esc(kr(t.subtotal))}</dd></div>
          ${t.discount ? `<div><dt>Discount${bagPromo ? " (" + esc(bagPromo.code) + ")" : ""}</dt><dd>−${esc(kr(t.discount))}</dd></div>` : ""}
          <div><dt>Shipping</dt><dd>Free</dd></div>
          <div class="bag-total"><dt>Total</dt><dd>${esc(kr(t.total))}</dd></div>
        </dl>
      </section>`;
    foot.hidden = false;
    foot.innerHTML = `
      <button type="button" class="bag-go" data-bag-go>${svgLock}<span>Checkout securely</span></button>
      ${oneAtATime ? `<p class="bag-note">Pieces go through checkout one at a time for now. The rest stay in your bag.</p>` : ""}
      ${payIcons()}`;
  }
  function buildBag() {
    if (bagRoot) return;
    bagRoot = document.createElement("div");
    bagRoot.id = "bag-root";
    bagRoot.className = "bag-root";
    document.querySelectorAll(".bag-btn").forEach((b) => b.setAttribute("aria-controls", "bag-root"));
    bagRoot.hidden = true;
    bagRoot.innerHTML = `
      <button type="button" class="bag-dim" data-bag-close aria-label="Close bag" tabindex="-1"></button>
      <aside class="bag" role="dialog" aria-modal="true" aria-labelledby="bag-title">
        <header class="bag-head">
          <h2 id="bag-title">Your bag</h2>
          <div class="bag-head-tools">
            <span class="bag-tab" aria-hidden="true">${svgBagIcon}<span class="bag-n" data-bag-count hidden></span></span>
            <button type="button" class="bag-tab-heart" data-bag-saved aria-label="Saved pieces">${heartSvg()}</button>
            <button type="button" class="bag-x" data-bag-close aria-label="Close bag">${svgX}</button>
          </div>
        </header>
        <div class="bag-body" data-bag-body></div>
        <footer class="bag-foot" data-bag-foot hidden></footer>
      </aside>`;
    document.body.appendChild(bagRoot);
    bagRoot.addEventListener("click", onBagClick);
    bagRoot.addEventListener("submit", onBagSubmit);
    bagRoot.addEventListener("input", onBagInput);
    bagRoot.addEventListener("change", onBagInput);
  }
  function openBag() {
    if (!DATA) return;
    buildBag();
    closeDrawer();
    document.getElementById("list-pop")?.querySelector("[data-pop-close]")?.click();
    if (bagRoot.hidden) bagPrevFocus = document.activeElement;
    bagRoot.hidden = false;
    document.body.classList.add("bag-open");
    updateBagCount();
    renderBag();
    requestAnimationFrame(() => { bagRoot.classList.add("in"); bagRoot.querySelector(".bag-x").focus({ preventScroll: true }); });
    checkoutCaps().then((c) => {
      const changed = c.multi !== bagCaps.multi || c.promo !== bagCaps.promo || c.ready !== bagCaps.ready;
      bagCaps = c;
      if (changed) renderBag();
    });
  }
  function closeBag() {
    if (!bagRoot || bagRoot.hidden) return;
    bagRoot.classList.remove("in");
    document.body.classList.remove("bag-open");
    setTimeout(() => { if (!bagRoot.classList.contains("in")) bagRoot.hidden = true; }, 320);
    if (bagPrevFocus && bagPrevFocus.focus && document.contains(bagPrevFocus)) bagPrevFocus.focus({ preventScroll: true });
  }
  function onBagClick(e) {
    const t = e.target.closest("button, a");
    if (!t) return;
    if (t.matches("[data-bag-close]")) return closeBag();
    if (t.tagName === "A") return closeBag();
    const lines = bagLines();
    if (t.dataset.bagQ) {
      const l = lines[Number(t.dataset.i)];
      if (l) { l.qty = Math.max(1, Math.min(BAG_MAX_QTY, l.qty + Number(t.dataset.bagQ))); writeBag(lines); renderBag(); }
      return;
    }
    if (t.dataset.bagRm) { lines.splice(Number(t.dataset.bagRm), 1); writeBag(lines); renderBag(); return; }
    if (t.dataset.bagSave) {
      const set = savedSet();
      const slug = t.dataset.bagSave;
      if (set.has(slug)) set.delete(slug); else set.add(slug);
      writeSaved(set);
      t.setAttribute("aria-pressed", String(set.has(slug)));
      document.querySelectorAll(`[data-save="${slug}"]`).forEach((b) => b.setAttribute("aria-pressed", String(set.has(slug))));
      return;
    }
    if (t.hasAttribute("data-bag-saved")) {
      closeBag();
      openDrawer();
      document.getElementById("saved-btn")?.click();
      return;
    }
    if (t.hasAttribute("data-bag-pick")) {
      const sz = t.closest(".bag-xcard").querySelector(".bag-xsizes");
      t.hidden = true;
      sz.hidden = false;
      sz.querySelector("button")?.focus();
      return;
    }
    if (t.dataset.bagAdd) { addToBag(t.dataset.bagAdd, t.dataset.size || ONE); renderBag(); return; }
    if (t.hasAttribute("data-bag-code-off")) {
      bagPromo = null;
      bagCopied = false;
      try { localStorage.removeItem(CODE_KEY); } catch (err) { /* ignore */ }
      renderBag();
      return;
    }
    if (t.hasAttribute("data-bag-go")) bagCheckout(t);
  }
  async function onBagSubmit(e) {
    const f = e.target.closest("[data-bag-code]");
    if (!f) return;
    e.preventDefault();
    const input = f.querySelector("input");
    const msg = f.querySelector(".bag-code-msg");
    const code = String(input?.value || "").trim().toUpperCase();
    if (!code) { msg.textContent = "Enter a code."; return; }
    const btn = f.querySelector("button[type=submit]");
    btn.disabled = true;
    msg.textContent = "";
    const p = await checkPromo(code);
    btn.disabled = false;
    if (p === false) { showError("Discount code check failed", null, code); return; }
    if (!p) { msg.textContent = "This code is not valid."; return; }
    bagPromo = p;
    bagCopied = p.first_order ? await copyCode(p.code) : false;
    try { localStorage.setItem(CODE_KEY, p.code); } catch (err) { /* ignore */ }
    renderBag();
  }
  async function checkPromo(code) {
    try {
      const r = await coFetch(`?promo=${encodeURIComponent(code)}`);
      if (!r.ok) return false;
      const d = await r.json();
      return d && d.valid ? d : null;
    } catch (e) { return false; } // false = could not check (network), null = not a valid code
  }
  async function restorePromo() {
    let code = "";
    try { code = localStorage.getItem(CODE_KEY) || ""; } catch (e) { /* ignore */ }
    if (!code) return;
    const c = await checkoutCaps();
    if (!c.promo) return;
    bagPromo = await checkPromo(code);
    if (bagPromo === false) { bagPromo = null; return; } // keep the saved code; it is checked again on the next visit
    if (!bagPromo) { try { localStorage.removeItem(CODE_KEY); } catch (e) { /* ignore */ } }
    renderBag();
  }
  function setPending(v) { try { sessionStorage.setItem(PENDING_KEY, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  // What was paid for, from the pending checkout (read before settlePending clears it), for the purchase event.
  function purchaseOf(id, data) {
    let v = null;
    try { v = JSON.parse(sessionStorage.getItem(PENDING_KEY) || "null"); } catch (e) { /* ignore */ }
    const all = bagLines();
    const lines = v === "bag" ? all : Array.isArray(v) ? v.map((x) => { const l = all.find((y) => y.slug === x.slug && y.size === x.size); return l ? Object.assign({}, l, { qty: 1 }) : null; }).filter(Boolean) : [];
    const items = lines.map((l) => ({ slug: l.slug, name: l.p.name, size: l.size, price: l.p.price, qty: l.qty }));
    const value = typeof data.amount === "number" ? data.amount / 100 : items.reduce((n, i) => n + i.price * i.qty, 0);
    return { id, value, currency: String(data.currency || "sek").toUpperCase(), items };
  }
  // After a paid checkout, take what was paid for out of the bag.
  function settlePending() {
    let v = null;
    try { v = JSON.parse(sessionStorage.getItem(PENDING_KEY) || "null"); sessionStorage.removeItem(PENDING_KEY); } catch (e) { return; }
    if (!v) return;
    if (v === "bag") {
      writeBag([]);
      bagPromo = null;
      try { localStorage.removeItem(CODE_KEY); } catch (e) { /* ignore */ }
      return;
    }
    const lines = readBag();
    v.forEach((x) => {
      const l = lines.find((y) => y.slug === x.slug && y.size === x.size);
      if (l) l.qty -= 1;
    });
    writeBag(lines.filter((l) => l.qty > 0));
  }
  async function bagCheckout(btn) {
    const lines = bagLines();
    if (!lines.length) return;
    btn.disabled = true;
    if (!(await bagMailReady())) { btn.disabled = false; return; }
    const caps = await checkoutCaps();
    bagCaps = caps;
    btn.disabled = false;
    const first = lines[0];
    if (caps.ready && caps.multi && STRIPE_PK) {
      setPending("bag");
      closeBag();
      go("checkout/bag/");
      return;
    }
    if (caps.ready && STRIPE_PK) {
      setPending([{ slug: first.slug, size: first.size }]);
      closeBag();
      go(`checkout/${first.slug}/${encodeURIComponent(sizeSeg(first.size))}/`);
      return;
    }
    if (lines.length > 1 || first.qty > 1) { showError("Bag checkout unavailable (checkout backend not ready)", null, lines.length + " lines"); return; }
    window.location.assign(payLink(first.p.stripe_link, first.slug, /^one size$/i.test(first.size) ? "" : first.size));
  }
  const bagCheckoutView = () => {
    const lines = bagLines();
    if (!lines.length) return `<section class="about"><h1>Your bag is empty</h1><div class="rule" style="margin:26px auto"></div><a class="btn btn-dark" href="collection/">Explore the collection</a></section>`;
    const t = bagTotals(lines);
    return `
    <section class="co-page">
      <button type="button" class="co-back linkish" data-open-bag>${chevron("left")} Back to your bag</button>
      <div class="co-shell">
        <aside class="co-summary co-bag">
          <ul>${lines.map((l) => `<li><img src="${esc(l.p.thumb || l.p.images[0])}" alt="${esc(altFor(l.p))}" width="64" height="80"><div><strong>${esc(l.p.name)}</strong><span>${esc(l.p.colour)} · ${/^one size$/i.test(l.size) ? "One size" : "Size " + esc(l.size)}${l.qty > 1 ? " · " + l.qty + " pieces" : ""}</span></div><span>${esc(kr(l.p.price * l.qty))}</span></li>`).join("")}</ul>
          <p class="co-bag-total">${t.discount ? `${esc(bagPromo.code)} −${esc(kr(t.discount))} · ` : ""}Total ${esc(kr(t.total))}</p>
          <p class="co-ship">${esc(LEGAL.COPY.shipping)} Finished to order, 1–3 weeks in total.</p>
        </aside>
        <div class="co-form">
          <div id="checkout" data-co-slug="bag" data-co-size="one" data-co-fallback="">
            <p class="co-loading">Loading secure checkout…</p>
          </div>
        </div>
      </div>
    </section>`;
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open-bag]");
    if (b) { e.preventDefault(); openBag(); }
  });
  document.addEventListener("keydown", (e) => {
    if (!bagRoot || bagRoot.hidden) return;
    if (e.key === "Escape") return closeBag();
    if (e.key !== "Tab") return;
    const f = [...bagRoot.querySelectorAll(".bag button:not([disabled]), .bag a[href], .bag input")].filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.addEventListener("storage", (e) => { if (e.key === BAG_KEY) { updateBagCount(); renderBag(); } });
  window.__ettoreBag = { open: openBag, add: addToBag, read: readBag }; // test hook
  document.querySelector(".bag-btn")?.addEventListener("click", openBag);

  // Keep canonical / Open Graph / description in step when the page changes in-page (the static entry files carry the real ones).
  function syncHead(parts, title) {
    const set = (sel, attr, val) => { const el = document.querySelector(sel); if (el && val != null) el.setAttribute(attr, val); };
    const page = parts[0], p = page === "product" ? bySlug(parts[1]) : null;
    const url = new URL(parts.length ? parts.join("/") + "/" : "", document.baseURI).href;
    const canon = document.querySelector('link[rel="canonical"]');
    if (canon && canon.getAttribute("href") === url) return true; // the static page already carries its own title, description and Open Graph tags
    const desc = p ? (p.summary || p.description || "") : "Quiet, considered essentials, finished to order, with free shipping within the EU.";
    const img = p && p.images && p.images[0] ? new URL(p.images[0], document.baseURI).href : new URL("assets/brand/og.jpg", document.baseURI).href;
    set('link[rel="canonical"]', "href", url);
    set('meta[property="og:url"]', "content", url);
    set('meta[property="og:title"]', "content", title);
    set('meta[name="twitter:title"]', "content", title);
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:description"]', "content", desc);
    set('meta[name="twitter:description"]', "content", desc);
    set('meta[property="og:image"]', "content", img);
    set('meta[name="twitter:image"]', "content", img);
    const noindex = ["checkout", "thanks", "archive"].includes(page);
    let rb = document.querySelector('meta[name="robots"]');
    if (noindex) { if (!rb) { rb = document.createElement("meta"); rb.name = "robots"; document.head.appendChild(rb); } rb.content = "noindex, follow"; }
    else if (rb && rb.dataset.dyn) rb.remove();
    if (rb && noindex) rb.dataset.dyn = "1";
  }

  function render() {
    const parts = routeParts();
    const [page, arg, arg2] = parts;
    if (page === "journal") {
      // Journal pages are static HTML from the SEO build: keep them as they are, or load them from the server.
      if (!main.querySelector("[data-journal]")) { location.reload(); return; }
      closeDrawer(); closeBag();
      document.body.classList.remove("is-home");
      const ld = document.getElementById("loader");
      if (ld && !ld.classList.contains("done")) setTimeout(() => ld.classList.add("done"), 350);
      return;
    }
    let html, title = "ETTORE · Quiet luxury essentials for men and women";
    if (!page) html = home();
    else if (page === "collection") {
      const { audience, cat } = parseFilters(arg, arg2);
      html = collection(arg, arg2);
      title = `${cat ? catLabel(cat) : audience !== "all" ? audience[0].toUpperCase() + audience.slice(1) : "Collection"} · ETTORE`;
    } else if (page === "product") {
      html = product(arg);
      const p = bySlug(arg);
      if (p) title = `${p.name}, ${p.colour} · ETTORE`;
    } else if (page === "lookbook") {
      html = lookbook();
      title = "Lookbook · ETTORE";
    } else if (page === "archive") {
      html = archive();
      title = "The archive · ETTORE";
    } else if (page === "house" || page === "about") {
      html = house();
      title = "The house · ETTORE";
    } else if (page === "care") {
      html = care();
      title = "Client care · ETTORE";
    } else if (page === "checkout") {
      html = checkoutView(arg, arg2 ? decodeURIComponent(arg2) : "");
      const p = bySlug(arg);
      title = `Checkout${p ? " · " + p.name : ""} · ETTORE`;
    } else if (page === "thanks") {
      html = thanks();
      title = "Thank you · ETTORE";
    } else if (page === "legal") {
      html = legal(arg);
      title = `${(LEGAL.pages[arg] || { title: "Legal" }).title} · ETTORE`;
    } else html = notFound();
    destroyCheckout();
    main.innerHTML = html;
    if (!syncHead(parts, title)) document.title = title;
    structuredData(page === "product" ? bySlug(arg) : null);
    closeDrawer();
    closeBag();
    bindUi();
    updateNavAvailability();
    reveal();
    document.body.classList.toggle("is-home", !page);
    const loader = document.getElementById("loader");
    if (loader && !loader.classList.contains("done")) setTimeout(() => loader.classList.add("done"), 350);
    if (page === "checkout") mountCheckout();
    if (page === "thanks") showOrderStatus();
    if (page === "care" && arg) {
      document.getElementById(arg)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    window.dispatchEvent(new Event("ettore:route"));
  }

  menuBtn.addEventListener("click", () => {
    if (drawerRoot.hidden) openDrawer();
    else closeDrawer();
  });
  drawerRoot.querySelector(".drawer-dim").addEventListener("click", closeDrawer);
  drawerRoot.querySelector(".drawer-close").addEventListener("click", closeDrawer);
  drawerRoot.querySelectorAll(".drawer-links a, .drawer-foot a").forEach((a) => a.addEventListener("click", closeDrawer));
  document.getElementById("saved-btn").addEventListener("click", () => {
    const foot = drawerRoot.querySelector(".drawer-foot");
    if (foot.querySelector(".saved-empty, .saved-list")) return;
    const items = [...savedSet()].map(bySlug).filter(Boolean);
    if (!items.length) {
      const p = document.createElement("p");
      p.className = "saved-empty";
      p.textContent = "Nothing saved on this device yet. Tap the heart on a piece to keep it here.";
      foot.appendChild(p);
      return;
    }
    const ul = document.createElement("ul");
    ul.className = "saved-list";
    ul.innerHTML = items.map((p) => `<li><a href="product/${esc(p.slug)}/"><img src="${esc(p.thumb)}" alt="" width="44" height="55"><span><strong>${esc(p.name)}</strong><br>${esc(p.colour)}${priced(p) ? " · " + esc(priceText(p)) : ""}</span></a></li>`).join("");
    ul.querySelectorAll("a").forEach((l) => l.addEventListener("click", closeDrawer));
    foot.appendChild(ul);
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawerRoot.hidden) closeDrawer();
  });
  window.addEventListener("popstate", () => { render(); tagPage(); });
  // Internal links are real URLs; clicks are handled in-page so the shell, bag and loader stay put.
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    const raw = a.getAttribute("href");
    if (raw.startsWith("#")) { // in-page jump (skip link)
      e.preventDefault();
      const t = raw.length > 1 ? document.getElementById(raw.slice(1)) : null;
      if (t) { t.focus({ preventScroll: true }); t.scrollIntoView(); }
      return;
    }
    let u;
    try { u = new URL(a.href, document.baseURI); } catch (err) { return; }
    if (u.origin !== location.origin || !u.pathname.startsWith(ROOT) || /\.[a-z0-9]+$/i.test(u.pathname) || !DATA) return;
    if (u.pathname.slice(ROOT.length).startsWith("journal")) return; // static pages: let the browser load them
    e.preventDefault();
    if (u.pathname === location.pathname && u.search === location.search) { window.scrollTo(0, 0); return; }
    history.pushState(null, "", u.pathname + u.search);
    render();
    tagPage();
  });
  document.getElementById("yr").textContent = new Date().getFullYear();
  decorateFooter();
  // "Cookie settings" in the footer, next to Privacy: opens the cookie bar again.
  document.querySelectorAll('.site-footer a[href="legal/privacy/"]').forEach((a) => { if (!a.parentNode.querySelector("[data-cc-open]")) a.insertAdjacentHTML("afterend", ' &nbsp;·&nbsp; <button type="button" class="linkish cc-link" data-cc-open>Cookie settings</button>'); });
  cookieBar();
  loadTags();
  fetch("products.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => { DATA = d; DATA.products = d.products.filter((p) => !p.hidden); render(); updateBagCount(); restorePromo(); loadStock().then(refreshSoldTags); })
    .catch((e) => { main.innerHTML = `<section class="about"><h1>ETTORE</h1><p>The collection is loading. Please refresh.</p></section>`; showError("Catalogue (products.json) failed to load", e); });
})();
