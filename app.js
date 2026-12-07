/* ETTORE storefront — merged from the current GitHub Pages look and her Grok house. */
(() => {
  const main = document.getElementById("main");
  const menuBtn = document.querySelector(".menu-btn");
  const drawerRoot = document.getElementById("drawer-root");
  const SWATCH = {
    Brown: "#4A3226", Cocoa: "#4A3226", "Desert Dust": "#C5B5A3",
    "Natural Raw": "#EFE8D8", Latte: "#D7A97C", "Heritage Brown": "#9A5440",
    Coffee: "#5B4636", Ivory: "#F3EBD6", Natural: "#EDE4D0",
  };
  let DATA = null;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catLabel = (id) => (DATA.categories.find((c) => c.id === id) || {}).label || "";
  const priced = (p) => Boolean(p.price);
  const priceText = (p) => (p.price ? `${new Intl.NumberFormat("sv-SE").format(p.price)} kr` : "Coming soon");
  const bySlug = (slug) => DATA.products.find((p) => p.slug === slug);

  const card = (p, eager) => `
    <a class="card" href="#/product/${esc(p.slug)}">
      <div class="ph">
        <img src="${esc(p.thumb)}" srcset="${esc(p.thumb)} 600w, ${esc(p.images[0])} 1200w" sizes="(min-width:900px) 25vw, 50vw"
             alt="ETTORE ${esc(p.name)} in ${esc(p.colour)}" width="600" height="750" ${eager ? "" : 'loading="lazy"'} decoding="async">
      </div>
      <div class="meta">
        <h3>${esc(p.name)}</h3>
        <div class="col">${esc(p.colour)}</div>
        <div class="${priced(p) ? "price" : "soon"}">${esc(priceText(p))}</div>
      </div>
    </a>`;

  /* Home look is locked to the screenshots she liked. Labels on the four
     signature cards stay as they were, even when the linked product uses her name. */
  function home() {
    const sig = [
      { slug: "curve-quarter-zip", name: "Monogram Quarter-Zip", colour: "Brown",
        thumb: "assets/products/monogram-quarter-zip-brown-sm.jpg",
        image: "assets/products/monogram-quarter-zip-brown.jpg" },
      { slug: "sculpt-shoulder", name: "Monogram Polo", colour: "Natural Raw",
        thumb: "assets/products/monogram-polo-natural-raw-sm.jpg",
        image: "assets/products/monogram-polo-natural-raw.jpg" },
      { slug: "signature-sweatpants-latte", name: "Signature Sweatpants", colour: "Latte",
        thumb: "assets/products/signature-sweatpants-latte-sm.jpg",
        image: "assets/products/signature-sweatpants-latte.jpg" },
      { slug: "monogram-zip-jacket-desert-dust", name: "Monogram Zip Jacket", colour: "Desert Dust",
        thumb: "assets/products/monogram-zip-jacket-desert-dust-sm.jpg",
        image: "assets/products/monogram-zip-jacket-desert-dust.jpg" },
    ];
    const sigCardExact = (item) => `
      <a class="card" href="#/product/${item.slug}">
        <div class="ph">
          <img src="${item.thumb}" srcset="${item.thumb} 600w, ${item.image} 1200w" sizes="(min-width:900px) 25vw, 50vw"
               alt="ETTORE ${item.name} in ${item.colour}" width="600" height="750" decoding="async">
        </div>
        <div class="meta">
          <h3>${item.name}</h3>
          <div class="col">${item.colour}</div>
          <div class="soon">Coming soon</div>
        </div>
      </a>`;

    return `
    <section class="hero">
      <div class="hero-grid">
        <div class="hero-copy fade">
          <img class="hero-mono" src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273">
          <div class="eyebrow">Autumn · Winter</div>
          <h1>The Signature<br><em>Collection</em></h1>
          <div class="rule"></div>
          <p>Quiet essentials in cream, sand, latte and espresso. Each piece carries a small ETTORE monogram, and nothing more.</p>
          <a class="btn btn-dark" href="#/collection">Discover the collection</a>
        </div>
        <a class="hero-media" href="#/product/curve-quarter-zip">
          <img src="assets/products/monogram-quarter-zip-brown.jpg" alt="ETTORE Monogram Quarter-Zip in Brown" width="1200" height="1500" fetchpriority="high">
          <span class="hero-tag">Monogram Quarter-Zip · Brown</span>
        </a>
      </div>
    </section>
    <section class="section"><div class="wrap">
      <div class="section-head"><div class="eyebrow">Curated</div><h2>Signature pieces</h2><div class="rule"></div></div>
      <div class="grid">${sig.map(sigCardExact).join("")}</div>
      <div class="center" style="margin-top:44px"><a class="btn btn-ghost" href="#/collection">View the collection</a></div>
    </div></section>
    <section class="band"><div class="band-inner">
      <div class="band-media"><img src="assets/products/monogram-zip-jacket-desert-dust.jpg" alt="ETTORE Monogram Zip Jacket in Desert Dust" width="1200" height="1500" loading="lazy"></div>
      <div class="band-copy">
        <div class="eyebrow" style="color:var(--gold-soft)">Outerwear</div>
        <h2>Structured, never loud.</h2>
        <div class="rule"></div>
        <p>The Monogram Zip Jacket in desert dust: a stand collar, a clean zip and a monogram you notice up close.</p>
        <a class="btn" href="#/product/monogram-zip-jacket-desert-dust">View the jacket</a>
      </div>
    </div></section>
    <section class="section"><div class="wrap values">
      <div><img src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273" loading="lazy"><h3>Embroidered detail</h3><p>A small double-E monogram, stitched rather than shouted.</p></div>
      <div><img src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273" loading="lazy"><h3>A quiet palette</h3><p>Cream, ivory, oatmeal, sand, latte and espresso. Everything works together.</p></div>
      <div><img src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273" loading="lazy"><h3>Made to order</h3><p>Produced when you order, so nothing is made in excess.</p></div>
    </div></section>
    <section class="editorial">
      <img class="full" src="assets/catalog/fabric.jpg" alt="" loading="lazy">
      <div class="editorial-caption">
        <h2>Crafted for</h2>
        <h2>modern icons</h2>
        <div class="rule"></div>
      </div>
    </section>
    <section class="house-split">
      <img src="assets/catalog/seated.jpg" alt="Model wearing the sculpt shoulder top" loading="lazy">
      <div class="house-copy" style="text-align:center;align-items:center">
        <div class="eyebrow">The world of</div>
        <h2 style="font-size:clamp(40px,6vw,60px);letter-spacing:.12em;margin-top:12px">ETTORE</h2>
        <div class="rule"></div>
        <a class="btn btn-ghost" href="#/house">Discover the house</a>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <img src="assets/catalog/ivory-set.jpg" alt="The ivory set" style="width:100%;aspect-ratio:3/2;object-fit:cover" loading="lazy">
      </div>
    </section>`;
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
    return p.audience === audience || p.audience === "all";
  }

  function collection(a, b) {
    const { audience, cat } = parseFilters(a, b);
    const list = DATA.products.filter((p) => matchesAudience(p, audience) && (!cat || p.category === cat));
    const audChips = (DATA.audiences || []).map((x) =>
      `<a class="chip ${audience === x.id ? "active" : ""}" href="${hrefFor(x.id, cat)}">${esc(x.label)}</a>`).join("");
    const catChips = [`<a class="chip ${cat ? "" : "active"}" href="${hrefFor(audience, null)}">All</a>`]
      .concat(DATA.categories.map((c) => `<a class="chip ${cat === c.id ? "active" : ""}" href="${hrefFor(audience, c.id)}">${esc(c.label)}</a>`)).join("");
    const title = cat ? catLabel(cat) : audience === "women" ? "Women" : audience === "men" ? "Men" : "The Collection";
    return `
    <section class="page-head"><div class="wrap fade">
      <div class="eyebrow">ETTORE</div><h1>${esc(title)}</h1>
      <p>Considered essentials, made to order.</p>
    </div></section>
    <div class="filters-wrap">
      <nav class="filters-row" aria-label="Audience">${audChips}</nav>
      <nav class="filters-row" aria-label="Categories">${catChips}</nav>
    </div>
    <section class="coll"><div class="wrap">${
      list.length
        ? `<div class="grid">${list.map((p, i) => card(p, i < 4)).join("")}</div>`
        : `<p class="empty">Nothing in this selection yet.</p>`
    }</div></section>`;
  }

  function colourSiblings(p) {
    return DATA.products.filter((x) => x.name === p.name);
  }

  function product(slug) {
    const p = bySlug(slug);
    if (!p) return notFound();
    const siblings = colourSiblings(p);
    const related = DATA.products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
    const more = related.length ? related : DATA.products.filter((x) => x.price && x.slug !== p.slug).slice(0, 4);
    const sw = siblings.length > 1 ? `<div class="swatches">${siblings.map((s) =>
      `<a class="sw ${s.slug === p.slug ? "on" : ""}" href="#/product/${esc(s.slug)}" title="${esc(s.colour)}" aria-label="${esc(s.colour)}" style="background:${SWATCH[s.colour] || "#E8DFD0"}"></a>`).join("")}</div>
      <div class="sw-label">Colour: ${esc(p.colour)}</div>` : "";
    const sizes = (p.sizes && p.sizes.length) ? `
      <div class="size-label">Size</div>
      <div class="sizes" role="group" aria-label="Size">
        ${p.sizes.map((s) => {
          const on = p.sizes.length === 1 || s === "M";
          return `<button type="button" class="size" aria-pressed="${on ? "true" : "false"}">${esc(s)}</button>`;
        }).join("")}
      </div>` : "";
    const facts = (p.details && p.details.length)
      ? `<ul class="detail-list">${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>`
      : `<dl class="details">
          <div><dt>Detail</dt><dd>${esc(p.decoration || "")}</dd></div>
          <div><dt>Colour</dt><dd>${esc(p.colour)}</dd></div>
          <div><dt>Made</dt><dd>To order</dd></div>
        </dl>`;
    const blurb = p.summary || p.description || "";
    return `
    <article class="pdp">
      <div class="pdp-media"><img src="${esc(p.images[0])}" alt="ETTORE ${esc(p.name)} in ${esc(p.colour)}" width="1200" height="1500"></div>
      <div class="pdp-info fade">
        <div class="crumbs"><a href="#/collection">Collection</a> &nbsp;/&nbsp; <a href="${hrefFor("all", p.category)}">${esc(catLabel(p.category))}</a></div>
        <h1>${esc(p.name)}</h1>
        <div class="colour">${esc(p.colour)}</div>
        ${sw}
        <div class="${priced(p) ? "price" : "status"}">${esc(priceText(p))}</div>
        <p class="desc">${esc(blurb)}</p>
        ${sizes}
        <button class="btn btn-dark" disabled>Available soon</button>
        ${p.preview ? `<p class="preview-note">Design preview. Final placement may differ.</p>` : ""}
        ${facts}
      </div>
    </article>
    <section class="related"><div class="wrap">
      <div class="section-head"><h2>You may also like</h2><div class="rule"></div></div>
      <div class="grid">${more.map((x) => card(x)).join("")}</div>
    </div></section>`;
  }

  function house() {
    const pal = [["#FAF7F1", "Ivory"], ["#F4EFE6", "Cream"], ["#EAE1D3", "Oatmeal"], ["#D9CBB5", "Sand"], ["#C2A587", "Latte"], ["#A89A86", "Stone"], ["#3B2A20", "Espresso"]];
    return `
    <div class="fade">
      <section class="house-split">
        <img src="assets/catalog/hero.jpg" alt="A quiet portrait in the sculpt shoulder top">
        <div class="house-copy">
          <div class="eyebrow">The house</div>
          <h1 style="font-size:clamp(40px,6vw,60px);margin-top:12px">A uniform for modern icons.</h1>
          <p class="body">Ettore is cut in Stockholm from one cloth — a matte technical jersey — and finished with a single gold arc. The monogram is two E’s, set back to back. It marks the chest, the cap, the clasp. Nothing else is needed.</p>
        </div>
      </section>
      <section class="house-figs">
        <figure>
          <img src="assets/catalog/sculpt-detail.jpg" alt="Embroidered monogram">
          <figcaption>The mark, embroidered once.</figcaption>
        </figure>
        <figure>
          <img src="assets/catalog/zip-close.jpg" alt="Gold zipper on the curve quarter zip">
          <figcaption>A gold pull, and a seam that maps the body.</figcaption>
        </figure>
        <figure>
          <img src="assets/catalog/cap.jpg" alt="Ivory cap with the house monogram">
          <figcaption>The same mark, on twill.</figcaption>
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
    return `
    <article class="prose fade">
      <div class="eyebrow">Client care</div>
      <h1>We are here.</h1>
      <p>Write to the house, or read how a piece travels. This preview keeps your note on the page only.</p>
      <section id="contact">
        <h2>Contact us</h2>
        <p>Client care replies within two working days.</p>
        <form class="form" id="care-form">
          <label class="field">Name <input name="name" required></label>
          <label class="field">Email <input name="email" type="email" required></label>
          <label class="field">Note <textarea name="note" rows="4" required></textarea></label>
          <p class="form-error" style="display:none;color:#5c4033"></p>
          <button class="btn btn-dark" type="submit">Send</button>
        </form>
      </section>
      <section id="delivery">
        <h2>Delivery & returns</h2>
        <p>Complimentary shipping on every piece, worldwide. Signature packaging, tissue, and the house card.</p>
        <p>Most reservations leave the Stockholm atelier within three working days. Europe arrives in two to five days; the rest of the world in five to eight.</p>
        <p>Unworn pieces may return within thirty days.</p>
      </section>
    </article>`;
  }

  function legal(page) {
    const pages = {
      privacy: {
        title: "Privacy",
        body: [
          "Ettore keeps this preview on your device. Your bag, saved pieces, region, and reservations live in local storage in this browser. They are not sent to a server.",
          "The newsletter and contact forms confirm on the page. We do not store the address you type.",
          "If you clear your browser data, the reservation history on this device goes with it.",
        ],
      },
      terms: {
        title: "Terms",
        body: [
          "This is a private preview of the house. Reserving a piece does not take payment and does not create a binding order.",
          "Prices are shown in Swedish kronor. They can change when the line is released.",
          "The clothes, the monogram, and the name Ettore on this page are a design study. They are not an offer to sell.",
        ],
      },
    };
    const copy = pages[page];
    if (!copy) return notFound();
    return `
    <article class="prose fade">
      <div class="eyebrow">Legal</div>
      <h1>${esc(copy.title)}</h1>
      ${copy.body.map((para) => `<p>${esc(para)}</p>`).join("")}
    </article>`;
  }

  const notFound = () => `<section class="about"><h1>Not found</h1><div class="rule" style="margin:26px auto"></div><p>This page has moved.</p><a class="btn btn-dark" href="#/collection">Back to the collection</a></section>`;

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
    const saved = drawerRoot.querySelector(".saved-empty");
    if (saved) saved.remove();
  }

  function bindUi() {
    main.querySelectorAll(".size").forEach((btn) => {
      btn.addEventListener("click", () => {
        main.querySelectorAll(".size").forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
      });
    });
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
        form.outerHTML = `<p class="serif" style="font-size:28px;margin-top:24px">Received. We will write to ${esc(email)}.</p>`;
      });
    }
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
    } else if (page === "house" || page === "about") {
      html = house();
      title = "The house · ETTORE";
    } else if (page === "care") {
      html = care();
      title = "Client care · ETTORE";
    } else if (page === "legal") {
      html = legal(arg);
      title = `${arg === "terms" ? "Terms" : "Privacy"} · ETTORE`;
    } else html = notFound();
    main.innerHTML = html;
    document.title = title;
    closeDrawer();
    bindUi();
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
    if (foot.querySelector(".saved-empty")) return;
    const p = document.createElement("p");
    p.className = "saved-empty";
    p.textContent = "Nothing saved on this device yet.";
    foot.appendChild(p);
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawerRoot.hidden) closeDrawer();
  });
  window.addEventListener("hashchange", render);
  document.getElementById("yr").textContent = new Date().getFullYear();
  fetch("products.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => { DATA = d; render(); })
    .catch(() => { main.innerHTML = `<section class="about"><h1>ETTORE</h1><p>The collection is loading. Please refresh.</p></section>`; });
})();
