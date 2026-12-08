/* ETTORE storefront — merged from the current GitHub Pages look and her Grok house. */
(() => {
  const main = document.getElementById("main");
  // Public values only: the backend URL and the live publishable key. The secret key lives in the backend's env.
  const CHECKOUT_API = "https://ettore-checkout.netlify.app/api/checkout";
  const STRIPE_PK = "pk_live_51Uk6l3Pc80AOEZ95TF3oyxjBfJ9vXEjbuxInvTXNwzYV53eH7SyqmhD8sdC22Z1yhpjVfTFQY9qdzEDD5f418FKi00lpf8gCYl";
  // Waitlist storage: Firestore (EU, eur3) in the Firebase project "rense-shop". The web API key is public by design;
  // the Firestore rules only allow CREATING a /waitlist/{sha256(email)} document with exactly four fields. Nothing can be read back.
  const WAITLIST = {
    endpoint: "https://firestore.googleapis.com/v1/projects/rense-shop/databases/(default)/documents/waitlist",
    key: "AIzaSyBHs2RDEZDFb6VK1hLwfnDuI07G2Z8Iosc",
    consentText: "waitlist-v1: agreed to store email for first access to the next ETTORE drop",
  };
  const menuBtn = document.querySelector(".menu-btn");
  const drawerRoot = document.getElementById("drawer-root");
  const SWATCH = {
    Brown: "#4A3226", Cocoa: "#4A3226", "Desert Dust": "#C5B5A3",
    "Natural Raw": "#EFE8D8", Latte: "#D7A97C", "Heritage Brown": "#9A5440", Espresso: "#5A4C49",
    Coffee: "#5B4636", Ivory: "#F3EBD6", Natural: "#EDE4D0",
  };
  let DATA = null;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catLabel = (id) => (DATA.categories.find((c) => c.id === id) || {}).label || "";
  const priced = (p) => Boolean(p.price);
  const payLink = (link, slug, size) => {
    if (!link) return link;
    const ref = `${slug || "item"}_${String(size || "one").replace(/[^A-Za-z0-9]/g, "")}`;
    return link + (link.includes("?") ? "&" : "?") + "client_reference_id=" + encodeURIComponent(ref);
  };
  const priceText = (p) => `${new Intl.NumberFormat("sv-SE").format(p.price)} kr`;
  const bySlug = (slug) => DATA.products.find((p) => p.slug === slug);

  // One card per piece: colourways of the same piece are grouped under the first colour.
  const groupByName = (list) => {
    const map = new Map();
    list.forEach((p) => { if (map.has(p.name)) map.get(p.name).all.push(p); else map.set(p.name, { p, all: [p] }); });
    return [...map.values()];
  };
  const swatchDot = (colour) => `<i style="background:${SWATCH[colour] || "#E8DFD0"}" title="${esc(colour)}"></i>`;
  const altFor = (p) => `ETTORE ${p.name} in ${p.colour}`;
  const card = (g, eager) => {
    const p = g.p;
    const prices = g.all.map((x) => x.price).filter(Boolean);
    const from = prices.length > 1 && Math.min(...prices) !== Math.max(...prices);
    const priceLabel = prices.length ? `${from ? "From " : ""}${new Intl.NumberFormat("sv-SE").format(Math.min(...prices))} kr` : "";
    const multi = g.all.length > 1;
    return `
    <a class="card" href="#/product/${esc(p.slug)}">
      <div class="ph">
        <img src="${esc(p.thumb)}" srcset="${esc(p.thumb)} 600w, ${esc(p.images[0])} 1200w" sizes="(min-width:900px) 25vw, 50vw"
             alt="${esc(altFor(p))}" width="600" height="750" ${eager ? "" : 'loading="lazy"'} decoding="async">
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
  // Lookbook: outfits built only from pieces in the shop, shown as the real product photos side by side.
  const LOOKS = [
    { n: "01", title: "Latte, head to toe", slugs: ["monogram-hoodie-latte", "signature-sweatpants-latte", "signature-tote-natural"] },
    { n: "02", title: "Ivory, worn quietly", slugs: ["sculpt-shoulder", "pleat-trouser", "monogram-cap"] },
    { n: "03", title: "Desert dust", slugs: ["monogram-zip-jacket-desert-dust", "wordmark-tee-natural-raw", "pleat-trouser"] },
    { n: "04", title: "Heritage", slugs: ["monogram-crewneck-heritage-brown", "signature-sweatpants-latte"] },
    { n: "05", title: "Cocoa evening", slugs: ["curve-quarter-zip", "pleat-trouser", "monogram-cap"] },
  ];
  const lookItems = (look) => look.slugs.map(bySlug).filter(Boolean);
  const lookTile = (look) => {
    const items = lookItems(look);
    if (!items.length) return "";
    return `
      <figure class="look">
        <div class="look-photos n${items.length}">
          ${items.map((x) => `<a href="#/product/${esc(x.slug)}"><img src="${esc(x.images[0])}" alt="${esc(altFor(x))}" loading="lazy" decoding="async"></a>`).join("")}
        </div>
        <figcaption>
          <span class="look-n">Look ${look.n}</span>
          <strong>${esc(look.title)}</strong>
          <span class="look-list">${items.map((x) => `<a href="#/product/${esc(x.slug)}">${esc(x.name)}, ${esc(x.colour)}</a>`).join("")}</span>
        </figcaption>
      </figure>`;
  };
  function lookbook() {
    return `
    <section class="section"><div class="wrap">
      <div class="section-head"><div class="eyebrow">ETTORE</div><h2>Lookbook</h2><div class="rule"></div></div>
      <p class="look-intro">Five ways to wear the collection. Every piece shown is in the shop.</p>
      <div class="look-grid all">${LOOKS.map(lookTile).join("")}</div>
    </div></section>
    ${waitlistSection()}`;
  }

  function home() {
    const sig = DATA.products;
    return `
    <section class="hero">
      <div class="hero-grid">
        <div class="hero-copy fade">
          <img class="hero-mono" src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273">
          <div class="eyebrow">Autumn · Winter</div>
          <h1>The Signature<br><em>Collection</em></h1>
          <div class="rule"></div>
          <p>Quiet essentials in cream, ivory, latte and cocoa. Each piece carries a small ETTORE monogram, and nothing more.</p>
          <a class="btn btn-dark" href="#/collection">Discover the collection</a>
        </div>
        <a class="hero-media" href="#/product/sculpt-shoulder">
          <img src="assets/products/sculpt-shoulder.jpg" alt="ETTORE Portofino Polo in Ivory" width="1200" height="1500" fetchpriority="high">
          <span class="hero-tag">Portofino Polo · Ivory</span>
        </a>
      </div>
    </section>
    <section class="section"><div class="wrap">
      <div class="section-head"><div class="eyebrow">Curated</div><h2>Signature pieces</h2><div class="rule"></div></div>
      <div class="grid">${groupByName(sig).map((g) => card(g)).join("")}</div>
      <div class="center" style="margin-top:44px"><a class="btn btn-ghost" href="#/collection">View the collection</a></div>
    </div></section>
    <section class="band"><div class="band-inner">
      <div class="band-media"><img src="assets/products/curve-quarter-zip.jpg" alt="ETTORE Bellagio Quarter-Zip in Cocoa" width="1200" height="1500" loading="lazy"></div>
      <div class="band-copy">
        <div class="eyebrow" style="color:var(--gold-soft)">The Bellagio Quarter-Zip</div>
        <h2>Structured, never loud.</h2>
        <div class="rule"></div>
        <p>The Bellagio Quarter-Zip in cocoa: a tall collar, a fine gold zip and a monogram you notice up close.</p>
        <a class="btn" href="#/product/curve-quarter-zip">View the Bellagio</a>
      </div>
    </div></section>
    <section class="section"><div class="wrap values">
      <div><h3>Embroidered detail</h3><p>A small double-E monogram, stitched rather than shouted.</p></div>
      <div><h3>A quiet palette</h3><p>Ivory, latte, cocoa and espresso. Everything works together.</p></div>
      <div><h3>Finished to order</h3><p>Each piece is finished when you order it, so nothing waits in a warehouse and nothing is made in excess.</p></div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="section-head"><div class="eyebrow">Lookbook</div><h2>Styled</h2><div class="rule"></div></div>
      <div class="look-grid">${LOOKS.slice(0, 3).map(lookTile).join("")}</div>
      <div class="center" style="margin-top:44px"><a class="btn btn-ghost" href="#/lookbook">View the lookbook</a></div>
    </div></section>
    ${waitlistSection()}
    <section class="section"><div class="wrap" style="text-align:center;display:flex;flex-direction:column;align-items:center">
        <div class="eyebrow">The world of</div>
        <h2 style="font-size:clamp(40px,6vw,60px);letter-spacing:.12em;margin-top:12px">ETTORE</h2>
        <div class="rule"></div>
        <a class="btn btn-ghost" href="#/house">Discover the house</a>
    </div></section>
    `;
  }

  function waitlistSection() {
    return `
    <section class="waitlist" aria-labelledby="wl-title">
      <p class="eyebrow">The next drop</p>
      <h2 id="wl-title">Join the list for first access</h2>
      <p class="lead">Be the first to know when the next ETTORE drop opens.</p>
      <form class="wl-form" novalidate>
        <label class="skip" for="wl-email">Email address</label>
        <div class="wl-row">
          <input id="wl-email" type="email" name="email" placeholder="Your email address" autocomplete="email" required>
          <button type="submit" class="btn btn-dark">Join the list</button>
        </div>
        <div class="wl-hp" aria-hidden="true"><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></div>
        <label class="wl-consent">
          <input type="checkbox" name="consent" required>
          <span>I agree that Rensé Advisory stores my email address to send me first access to the next ETTORE drop. I can withdraw my consent at any time by writing to ${esc(LEGAL.SELLER.email)}. See the <a href="#/legal/privacy">privacy notice</a>.</span>
        </label>
        <p class="wl-msg" role="status" aria-live="polite"></p>
      </form>
    </section>`;
  }

  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function bindWaitlist() {
    main.querySelectorAll("form.wl-form").forEach((form) => {
      const msg = form.querySelector(".wl-msg");
      const btn = form.querySelector("button[type=submit]");
      const done = (text) => { form.innerHTML = `<p class="wl-done">${esc(text)}</p>`; };
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = String(form.elements.email.value || "").trim().toLowerCase();
        msg.textContent = "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) { msg.textContent = "Please enter a valid email address."; return; }
        if (!form.elements.consent.checked) { msg.textContent = "Please tick the box to agree before joining."; return; }
        if (form.elements.website.value) return done("You are on the list. We will write when the next drop opens."); // bot trap
        btn.disabled = true;
        try {
          const id = await sha256Hex(email);
          const res = await fetch(`${WAITLIST.endpoint}?documentId=${id}&key=${WAITLIST.key}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fields: {
              email: { stringValue: email },
              consent: { booleanValue: true },
              consentText: { stringValue: WAITLIST.consentText },
              source: { stringValue: "site" },
            } }),
          });
          if (res.ok) return done("You are on the list. We will write when the next drop opens.");
          if (res.status === 409) return done("You are already on the list. We will write when the next drop opens.");
          throw new Error("http_" + res.status);
        } catch (e) {
          btn.disabled = false;
          msg.innerHTML = `Sorry, that did not work. Please try again, or write to <a href="mailto:${esc(LEGAL.SELLER.email)}">${esc(LEGAL.SELLER.email)}</a>.`;
        }
      });
    });
  }

  function hrefFor(audience, cat) {
    if (audience === "all" && !cat) return "#/collection";
    if (audience === "all") return `#/collection/${cat}`;
    if (!cat) return `#/collection/${audience}`;
    return `#/collection/${audience}/${cat}`;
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
    if (audience === "men") return p.audience === "men";
    return p.audience === audience || p.audience === "all";
  }

  function collection(a, b) {
    const { audience, cat } = parseFilters(a, b);
    const list = DATA.products.filter((p) => matchesAudience(p, audience) && (!cat || p.category === cat));
    const audChips = (DATA.audiences || []).filter((x) => x.id === "all" || DATA.products.some((p) => p.audience === x.id)).map((x) =>
      `<a class="chip ${audience === x.id ? "active" : ""}" href="${hrefFor(x.id, cat)}">${esc(x.label)}</a>`).join("");
    const visibleCats = DATA.categories.filter((c) => DATA.products.some((p) => p.category === c.id));
    const catChips = [`<a class="chip ${cat ? "" : "active"}" href="${hrefFor(audience, null)}">All</a>`]
      .concat(visibleCats.map((c) => `<a class="chip ${cat === c.id ? "active" : ""}" href="${hrefFor(audience, c.id)}">${esc(c.label)}</a>`)).join("");
    const title = cat ? catLabel(cat) : audience === "women" ? "Women" : audience === "men" ? "Men" : "The Collection";
    return `
    <section class="page-head"><div class="wrap fade">
      <div class="eyebrow">ETTORE</div><h1>${esc(title)}</h1>
      <p>Considered essentials, finished to order.</p>
    </div></section>
    <div class="filters-wrap">
      <nav class="filters-row" aria-label="Audience">${audChips}</nav>
      <nav class="filters-row" aria-label="Categories">${catChips}</nav>
    </div>
    <section class="coll"><div class="wrap">${
      list.length
        ? `<div class="grid">${groupByName(list).map((g, i) => card(g, i < 4)).join("")}</div>`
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
          <a href="#/product/${esc(p.slug)}">
            <img src="${esc(p.thumb)}" srcset="${esc(p.thumb)} 600w, ${esc(p.images[0])} 1200w" sizes="(min-width:768px) 30vw, 50vw" alt="${esc(altFor(p))}" class="${cover.trim()}" width="600" height="800">
          </a>
          ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
          <button type="button" class="heart" data-save="${esc(p.slug)}" aria-pressed="${on}" aria-label="Save ${esc(p.name)}">${heartSvg()}</button>
        </div>
        <a class="meta" href="#/product/${esc(p.slug)}">
          <h3>${esc(p.name)}</h3>
          <p class="sum">${esc(priceText(p))}</p>
        </a>
      </article>`;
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
    const look = [...rest.filter((x) => x.category === p.category), ...rest.filter((x) => x.category !== p.category)].slice(0, 5);
    const crumbFirst = p.audience === "men" ? ["Men", "#/collection/men"] : p.audience === "women" ? ["Women", "#/collection/women"] : ["Collection", "#/collection"];
    const details = (p.details && p.details.length) ? p.details : [p.decoration, p.colour && `Colour: ${p.colour}`].filter(Boolean);
    const summary = p.summary || p.description || "";
    const chart = p.chart && DATA.size_charts && DATA.size_charts[p.chart];
    const sizeTable = chart ? `
                <table class="pdp-table" data-size-table>
                  <thead><tr><th>Size</th>${chart.columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
                  <tbody>${sizes.filter((s) => chart.rows[s]).map((s) => `<tr data-size-row="${esc(s)}"><th>${esc(s)}</th>${chart.rows[s].map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
                </table>
                <p class="pdp-fine">Measurements are in cm, taken flat on the finished garment, and are approximate.</p>` : "";
    const sizeBlock = (p.fit || chart || oneSize) ? `
            <div class="pdp-acc-item" data-acc="size">
              <button type="button" class="acc" aria-expanded="false">Size &amp; fit ${plusSvg()}</button>
              <div class="pdp-acc-body">
                ${p.fit ? `<p>${esc(p.fit)}${chart ? " Between two sizes? Take the larger for a roomier fall." : ""}</p>` : ""}
                ${oneSize ? `<p>One size.</p>` : ""}
                ${sizeTable}
              </div>
            </div>` : "";
    const checkoutUrl = p.stripe_link || "";
    const swatches = siblings.length
      ? siblings.map((s) => {
          const href = s.slug === p.slug ? "" : `href="#/product/${esc(s.slug)}"`;
          const tag = s.slug === p.slug ? "span" : "a";
          return `<${tag} class="pdp-chip${s.slug === p.slug ? " on" : ""}" ${href} title="${esc(s.colour)}" aria-label="${esc(s.colour)}" style="background:${SWATCH[s.colour] || "#E8DFD0"}"></${tag}>`;
        }).join("")
      : `<span class="pdp-chip on" style="background:${SWATCH[p.colour] || "#E8DFD0"}" aria-hidden="true"></span>`;

    const galleryBtns = images.length > 1 ? `
      <button type="button" class="pdp-nav prev" data-step="-1" aria-label="Previous photo">${chevron("left")}</button>
      <button type="button" class="pdp-nav next" data-step="1" aria-label="Next photo">${chevron("right")}</button>` : "";
    const dots = images.length > 1 ? `<div class="pdp-dots" aria-hidden="true">${images.map((_, i) => `<button type="button" data-index="${i}" class="${i === 0 ? "on" : ""}" aria-label="Photo ${i + 1}"></button>`).join("")}</div>` : "";

    const lookSlide = look[0] ? `
      <section class="look" data-look>
        <h2 class="gp-display">Shop the look</h2>
        <p class="count"><span data-look-index>1</span> / ${look.length}</p>
        <div class="look-frame">
          <a data-look-link href="#/product/${esc(look[0].slug)}">
            <img data-look-img src="${esc(look[0].images[0])}" alt="${esc(look[0].name)}" class="${isCover(look[0]) ? "cover" : ""}">
          </a>
          <button type="button" class="look-nav prev" data-look-step="-1" aria-label="Previous piece">${chevron("left")}</button>
          <button type="button" class="look-nav next" data-look-step="1" aria-label="Next piece">${chevron("right")}</button>
        </div>
        <div class="look-meta">
          <a data-look-name href="#/product/${esc(look[0].slug)}">${esc(look[0].name)}</a>
          
        </div>
      </section>` : "";

    return `
    <div class="pdp-page" data-product data-images='${esc(JSON.stringify(images))}' data-look='${esc(JSON.stringify(look.map((x) => ({ slug: x.slug, name: x.name, image: x.images[0], cover: isCover(x) }))))}'>
      <div class="pdp-shell">
        <div class="pdp-gallery" data-gallery>
          <img data-main-img src="${esc(images[0])}" alt="${esc(altFor(p))}" width="1200" height="1500">
          ${p.badge ? `<span class="pdp-new">${esc(p.badge)}</span>` : ""}
          <button type="button" class="pdp-heart" data-save="${esc(p.slug)}" aria-pressed="${saved.has(p.slug) ? "true" : "false"}" aria-label="Save ${esc(p.name)}">${heartSvg()}</button>
          ${galleryBtns}
        </div>
        <div class="pdp-info">
          ${dots}
          <h1>${esc(p.name)}</h1>
          <p class="pdp-sum">${esc(priceText(p))}</p>
          <div class="pdp-row">
            <span>Colour</span>
            <span class="pdp-swatches"><span>${esc(p.colour)}</span>${swatches}</span>
          </div>
          <div class="pdp-size open" id="size-row">
            <p class="pdp-size-label"><span data-size-label>${oneSize ? `Size: ${esc(sizes[0])}` : "Size"}</span></p>
            <div class="pdp-sizes" role="group" aria-label="Size">
              ${sizes.map((sz) => `<button type="button" class="size" aria-pressed="${oneSize && sz === sizes[0] ? "true" : "false"}">${esc(sz)}</button>`).join("")}
            </div>
          </div>
          ${checkoutUrl
            ? `<button type="button" class="pdp-cta" data-checkout="${esc(checkoutUrl)}" data-slug="${esc(p.slug)}" data-need-size="${oneSize ? "false" : "true"}" data-cta-label>${oneSize ? "Buy now" : "Choose size"}</button>`
            : ``}
          <div class="pdp-express">
            ${checkoutUrl
              ? `<button type="button" class="pdp-apple" data-checkout="${esc(checkoutUrl)}" data-slug="${esc(p.slug)}" data-need-size="${oneSize ? "false" : "true"}" aria-label="Buy with Apple Pay">${appleMark()} Pay</button>`
              : `<button type="button" class="pdp-apple" disabled aria-disabled="true" tabindex="-1">${appleMark()} Pay</button>`}
          </div>
          ${checkoutUrl ? `<p class="pdp-note">Secure checkout with Stripe: card, Apple Pay, Klarna and Link.</p>` : ""}
          <div class="pdp-acc">
            <div class="pdp-acc-item open" data-acc="details">
              <button type="button" class="acc" aria-expanded="true">Product details ${plusSvg()}</button>
              <div class="pdp-acc-body">
                ${summary ? `<p>${esc(summary)}</p>` : ""}
                <ul>${details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
                <p class="pdp-fine">Product images are studio renders or product photographs. Embroidery position and thread tone may vary slightly.</p>
              </div>
            </div>${sizeBlock}
            <div class="pdp-acc-item" data-acc="care">
              <button type="button" class="acc" aria-expanded="false">Care ${plusSvg()}</button>
              <div class="pdp-acc-body"><p>${esc(DATA.care || LEGAL.COPY.care)}</p></div>
            </div>
            <div class="pdp-acc-item" data-acc="shipping">
              <button type="button" class="acc" aria-expanded="false">Delivery &amp; returns ${plusSvg()}</button>
              <div class="pdp-acc-body">
                <p>${esc(LEGAL.COPY.shipping)}</p>
                <p style="margin-top:.5rem">${esc(LEGAL.COPY.timing)}</p>
                <p style="margin-top:.5rem">${esc(LEGAL.COPY.returns)} <a href="#/legal/returns">How to return</a></p>
              </div>
            </div>
            <div class="pdp-acc-item" data-acc="contact">
              <button type="button" class="acc" aria-expanded="false">Contact us ${plusSvg()}</button>
              <div class="pdp-acc-body">
                <p>Client care replies within two working days.</p>
                <a href="#/care">Write to us</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      ${lookSlide}
      ${look.length ? `
      <section class="also">
        <h2>You may also like</h2>
        <span class="rule"></span>
        <div class="also-grid">${look.map((x) => alsoCard(x, saved)).join("")}</div>
      </section>` : ""}
      <nav class="pdp-crumbs" aria-label="Breadcrumb">
        <a href="${crumbFirst[1]}">${esc(crumbFirst[0])}</a>
        <span aria-hidden="true">|</span>
        <a href="${hrefFor("all", p.category)}">${esc(catLabel(p.category))}</a>
        <span aria-hidden="true">|</span>
        <span class="here">${esc(p.name)}</span>
      </nav>
      ${waitlistSection()}
      <div class="pdp-sticky">
        ${checkoutUrl
          ? `<button type="button" data-checkout="${esc(checkoutUrl)}" data-slug="${esc(p.slug)}" data-need-size="${oneSize ? "false" : "true"}" data-cta-label>${oneSize ? "Buy now" : "Choose size"}</button>`
          : ``}
      </div>
    </div>`;
  }

  function house() {
    const pal = [["#FAF7F1", "Ivory"], ["#F4EFE6", "Cream"], ["#EAE1D3", "Oatmeal"], ["#D9CBB5", "Sand"], ["#C2A587", "Latte"], ["#A89A86", "Stone"], ["#3B2A20", "Espresso"]];
    return `
    <div class="fade">
      <section class="house-split">
        <a href="#/product/sculpt-shoulder"><img src="assets/products/sculpt-shoulder.jpg" alt="ETTORE Portofino Polo in Ivory"></a>
        <div class="house-copy">
          <div class="eyebrow">The house</div>
          <h1 style="font-size:clamp(40px,6vw,60px);margin-top:12px">A uniform for modern icons.</h1>
          <p class="body">Quiet essentials in ivory, latte and cocoa, each finished with one embroidered monogram. Two E’s, set back to back. Nothing else is needed.</p>
        </div>
      </section>
      <section class="house-story">
        <div>
          <h2>One mark. Nothing else.</h2>
          <p>ETTORE is a small label from Sweden built on a single idea: well-cut essentials in a quiet palette, marked with one monogram. Two E’s, set back to back, embroidered where you would look for a label.</p>
        </div>
        <div>
          <h2>Made with care, finished to order</h2>
          <p>Most pieces are cut from organic cotton, in jersey, piqué and brushed fleece, with the weights and fit listed on each product page. We finish each piece when it is ordered, which is why delivery takes 1–3 weeks and why nothing is produced in excess.</p>
        </div>
        <div>
          <h2>Straight about the details</h2>
          <p>Free shipping within the EU, 14 days to change your mind, and size measurements in centimetres on every piece. Questions go to a real inbox: <a href="#/care">write to client care</a>.</p>
        </div>
      </section>
      <section class="house-figs">
        <figure>
          <a href="#/product/curve-quarter-zip"><img src="assets/products/curve-quarter-zip.jpg" alt="ETTORE Bellagio Quarter-Zip in Cocoa"></a>
          <figcaption>The Bellagio Quarter-Zip, in cocoa.</figcaption>
        </figure>
        <figure>
          <a href="#/product/pleat-trouser"><img src="assets/products/pleat-trouser.jpg" alt="ETTORE Capri Sweatpant in Ivory"></a>
          <figcaption>The Capri Sweatpant, in ivory.</figcaption>
        </figure>
        <figure>
          <a href="#/product/monogram-cap"><img src="assets/products/monogram-cap.jpg" alt="ETTORE Cortina Beanie in Ivory"></a>
          <figcaption>The Cortina Beanie, in ivory.</figcaption>
        </figure>
      </section>
      <section class="about" style="padding-top:10px;padding-bottom:40px">
        <div class="palette">${pal.map(([c]) => `<span style="background:${c}"></span>`).join("")}</div>
        <div class="pal-names">${pal.map(([, n]) => `<span>${n}</span>`).join("")}</div>
      </section>
      <section class="house-end">
        <p>Cut to be worn as one line.</p>
        <div style="margin-top:32px"><a class="btn btn-dark" href="#/collection">Shop the signature collection</a></div>
      </section>
    </div>`;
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
      <section id="seller">
        <h2>Seller</h2>
        <p class="box">${esc(S.name)} (${esc(S.form)})<br>${esc(LEGAL.addressLine)}<br>${legalText("Email: {email}")}${S.orgNo ? `<br>Organisation number: ${esc(S.orgNo)}` : ""}${S.vatNo ? `<br>VAT number: ${esc(S.vatNo)}` : ""}</p>
      </section>
    </article>`;
  }

  const LEGAL = window.ETTORE_LEGAL;
  const legalText = (s) => esc(s)
    .replace(/\{email\}/g, `<a href="mailto:${esc(LEGAL.SELLER.email)}">${esc(LEGAL.SELLER.email)}</a>`)
    .replace(/\{returns\}/g, '<a href="#/legal/returns">Returns &amp; withdrawal</a>')
    .replace(/\{terms\}/g, '<a href="#/legal/terms">terms of sale</a>')
    .replace(/\{privacy\}/g, '<a href="#/legal/privacy">privacy notice</a>');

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

  const notFound = () => `<section class="about"><h1>Not found</h1><div class="rule" style="margin:26px auto"></div><p>This page has moved.</p><a class="btn btn-dark" href="#/collection">Back to the collection</a></section>`;
  const thanks = () => `<section class="about"><h1>Thank you</h1><div class="rule" style="margin:26px auto"></div><p data-thanks-msg>We have your order. A confirmation arrives by email from Stripe.</p><p>Each piece is finished to order, so please allow 1–3 weeks. You will get tracking details by email when it ships.</p><a class="btn btn-dark" href="#/collection">Back to the collection</a></section>`;

  const checkoutView = (slug, size) => {
    const p = bySlug(slug);
    if (!p || !p.stripe_link) return notFound();
    const isOne = !size || size === "one" || /^one size$/i.test(size);
    const sizeText = isOne ? "One size" : size;
    return `
    <section class="co-page">
      <a class="co-back" href="#/product/${esc(p.slug)}">${chevron("left")} Back to ${esc(p.name)}</a>
      <div class="co-shell">
        <aside class="co-summary">
          <img src="${esc(p.images[0])}" alt="${esc(altFor(p))}">
          <div>
            <h1>${esc(p.name)}</h1>
            <p>${esc(p.colour)}</p>
            <p class="co-size">${isOne ? `One size` : `Size <strong>${esc(sizeText)}</strong> · <a href="#/product/${esc(p.slug)}">Change</a>`}</p>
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
      el.hidden = !DATA.products.some((p) => p.audience === id);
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

    const images = JSON.parse(page.dataset.images || "[]");
    let imgIndex = 0;
    const mainImg = page.querySelector("[data-main-img]");
    const dots = [...page.querySelectorAll(".pdp-dots button")];
    function show(i) {
      if (!images.length) return;
      imgIndex = (i + images.length) % images.length;
      mainImg.src = images[imgIndex];
      dots.forEach((d, n) => d.classList.toggle("on", n === imgIndex));
    }
    page.querySelectorAll("[data-step]").forEach((btn) => btn.addEventListener("click", () => show(imgIndex + Number(btn.dataset.step))));
    dots.forEach((d) => d.addEventListener("click", () => show(Number(d.dataset.index))));
    const gallery = page.querySelector("[data-gallery]");
    let touchX = 0;
    if (gallery && images.length > 1) {
      gallery.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
      gallery.addEventListener("touchend", (e) => {
        const delta = e.changedTouches[0].clientX - touchX;
        if (delta > 48) show(imgIndex - 1);
        if (delta < -48) show(imgIndex + 1);
      }, { passive: true });
    }

    const sizeLabel = page.querySelector("[data-size-label]");
    page.querySelectorAll(".pdp-sizes .size").forEach((btn) => {
      btn.addEventListener("click", () => {
        page.querySelectorAll(".pdp-sizes .size").forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        if (sizeLabel) sizeLabel.textContent = "Size: " + btn.textContent;
        page.querySelectorAll("[data-size-row]").forEach((r) => r.classList.toggle("on", r.dataset.sizeRow === btn.textContent.trim()));
        updateCtaLabels();
      });
    });

    function updateCtaLabels() {
      const chosen = Boolean(selectedSize());
      page.querySelectorAll("[data-cta-label]").forEach((b) => {
        b.textContent = b.dataset.needSize === "true" && !chosen ? "Choose size" : "Buy now";
      });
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
            row.classList.remove("nudge");
            void row.offsetWidth;
            row.classList.add("nudge");
          }
          if (sizeLabel) sizeLabel.textContent = "Choose a size";
          const first = row && row.querySelector(".pdp-sizes .size");
          if (first) first.focus({ preventScroll: true });
          return;
        }
        const goEmbedded = () => { location.hash = `#/checkout/${btn.dataset.slug}/${encodeURIComponent(selectedSize() || "one")}`; };
        const goLink = () => window.location.assign(payLink(btn.dataset.checkout, btn.dataset.slug, selectedSize()));
        if (!(CHECKOUT_API && STRIPE_PK && btn.dataset.slug)) return goLink();
        btn.disabled = true;
        checkoutReady().then((ok) => { btn.disabled = false; ok ? goEmbedded() : goLink(); });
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

    const look = JSON.parse(page.dataset.look || "[]");
    let lookIndex = 0;
    const lookRoot = page.querySelector("[data-look]");
    if (lookRoot && look.length) {
      const img = lookRoot.querySelector("[data-look-img]");
      const name = lookRoot.querySelector("[data-look-name]");
      const link = lookRoot.querySelector("[data-look-link]");
      const idx = lookRoot.querySelector("[data-look-index]");
      function showLook(i) {
        lookIndex = (i + look.length) % look.length;
        const item = look[lookIndex];
        img.src = item.image;
        img.alt = item.name;
        img.classList.toggle("cover", !!item.cover);
        name.textContent = item.name;
        name.setAttribute("href", "#/product/" + item.slug);
        link.setAttribute("href", "#/product/" + item.slug);
        if (idx) idx.textContent = String(lookIndex + 1);
      }
      lookRoot.querySelectorAll("[data-look-step]").forEach((btn) => {
        btn.addEventListener("click", () => showLook(lookIndex + Number(btn.dataset.lookStep)));
      });
    }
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
  let readyCache = null;
  function checkoutReady() {
    if (readyCache) return readyCache;
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 3000);
    readyCache = fetch(`${CHECKOUT_API}?health=1`, { signal: ctl.signal })
      .then((r) => r.json()).then((d) => Boolean(d.ready)).catch(() => false)
      .finally(() => clearTimeout(t));
    readyCache.then((ok) => { if (!ok) readyCache = null; });
    return readyCache;
  }
  function destroyCheckout() {
    if (embedded) { try { embedded.destroy(); } catch (e) {} embedded = null; }
  }
  async function mountCheckout() {
    const box = document.getElementById("checkout");
    if (!box) return;
    const fallback = box.dataset.coFallback;
    const slug = box.dataset.coSlug;
    const size = box.dataset.coSize === "one" ? "" : box.dataset.coSize;
    const showFallback = () => {
      const target = document.getElementById("checkout");
      if (!fallback || !target) return;
      const label = box.dataset.coSize === "one" ? "" : `Size ${esc(box.dataset.coSize)}. `;
      target.innerHTML = `<p class="co-loading">Secure checkout opens on Stripe. ${label}Your size is passed on with your order.</p><p><a class="btn btn-dark" href="${esc(payLink(fallback, slug, size))}">Continue to secure payment</a></p>`;
    };
    try {
      await loadStripeJs();
      const stripe = window.Stripe(STRIPE_PK);
      const fetchClientSecret = async () => {
        try {
          const res = await fetch(CHECKOUT_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ slug, size }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.clientSecret) throw new Error(data.error || "checkout_unavailable");
          return data.clientSecret;
        } catch (err) { showFallback(); throw err; }
      };
      const instance = await stripe.createEmbeddedCheckoutPage({ fetchClientSecret });
      if (!document.getElementById("checkout")) { instance.destroy(); return; }
      embedded = instance;
      box.innerHTML = "";
      instance.mount("#checkout");
    } catch (e) {
      // Embedded checkout unavailable: fall back to the Stripe-hosted payment link.
      showFallback();
    }
  }
  async function showOrderStatus() {
    const id = new URLSearchParams(location.search).get("session_id");
    if (!id || !CHECKOUT_API) return;
    history.replaceState(null, "", location.pathname + location.hash);
    try {
      const res = await fetch(`${CHECKOUT_API}?session_id=${encodeURIComponent(id)}`);
      const data = await res.json();
      const msg = document.querySelector("[data-thanks-msg]");
      if (!msg) return;
      if (data.status === "complete") {
        msg.textContent = data.email
          ? `We have your order. A confirmation is on its way to ${data.email}.`
          : "We have your order. A confirmation arrives by email from Stripe.";
      } else if (data.status === "open") {
        msg.textContent = "Your payment did not go through. Please return to the piece and try again.";
      }
    } catch (e) {}
  }

  // Product JSON-LD for the page being shown (removed again on other pages).
  function structuredData(p) {
    let el = document.getElementById("ld-product");
    if (!p || !priced(p)) { if (el) el.remove(); return; }
    const base = location.origin + location.pathname.replace(/[^/]*$/, "");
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
        url: `${base}#/product/${p.slug}`,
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

  function render() {
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
    const [page, arg, arg2] = parts;
    let html, title = "ETTORE · The Signature Collection";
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
    document.title = title;
    structuredData(page === "product" ? bySlug(arg) : null);
    closeDrawer();
    bindUi();
    updateNavAvailability();
    if (page === "checkout") mountCheckout();
    if (page === "thanks") showOrderStatus();
    if (page === "care" && arg) {
      document.getElementById(arg)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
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
    ul.innerHTML = items.map((p) => `<li><a href="#/product/${esc(p.slug)}"><img src="${esc(p.thumb)}" alt="" width="44" height="55"><span><strong>${esc(p.name)}</strong><br>${esc(p.colour)}${priced(p) ? " · " + esc(priceText(p)) : ""}</span></a></li>`).join("");
    ul.querySelectorAll("a").forEach((l) => l.addEventListener("click", closeDrawer));
    foot.appendChild(ul);
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawerRoot.hidden) closeDrawer();
  });
  window.addEventListener("hashchange", render);
  document.getElementById("yr").textContent = new Date().getFullYear();
  fetch("products.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => { DATA = d; DATA.products = d.products.filter((p) => !p.hidden); render(); })
    .catch(() => { main.innerHTML = `<section class="about"><h1>ETTORE</h1><p>The collection is loading. Please refresh.</p></section>`; });
})();
