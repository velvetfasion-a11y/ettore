/* ETTORE storefront: static, data-driven from products.json */
(() => {
  const main = document.getElementById("main");
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  const SWATCH = { "Brown": "#4A3226", "Desert Dust": "#C5B5A3", "Natural Raw": "#EFE8D8", "Latte": "#D7A97C",
    "Heritage Brown": "#9A5440", "Coffee": "#5B4636", "Ivory": "#F3EBD6", "Natural": "#EDE4D0" };
  let DATA = null;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catLabel = (id) => (DATA.categories.find((c) => c.id === id) || {}).label || "";
  const priceText = (p) => p.price ? new Intl.NumberFormat("sv-SE", { style: "currency", currency: p.currency || "SEK", maximumFractionDigits: 0 }).format(p.price) : "Coming soon";

  const card = (p, eager) => `
    <a class="card" href="#/product/${esc(p.slug)}">
      <div class="ph">
        <img src="${esc(p.thumb)}" srcset="${esc(p.thumb)} 600w, ${esc(p.images[0])} 1200w" sizes="(min-width:900px) 25vw, 50vw"
             alt="ETTORE ${esc(p.name)} in ${esc(p.colour)}" width="600" height="750" ${eager ? "" : 'loading="lazy"'} decoding="async">
      </div>
      <div class="meta">
        <h3>${esc(p.name)}</h3>
        <div class="col">${esc(p.colour)}</div>
        <div class="soon">${esc(priceText(p))}</div>
      </div>
    </a>`;

  function home() {
    const sig = DATA.products.filter((p) => p.signature);
    const hero = DATA.products.find((p) => p.slug === "monogram-quarter-zip-brown");
    const band = DATA.products.find((p) => p.slug === "monogram-zip-jacket-desert-dust");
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
        <a class="hero-media" href="#/product/${esc(hero.slug)}">
          <img src="${esc(hero.images[0])}" alt="ETTORE ${esc(hero.name)} in ${esc(hero.colour)}" width="1200" height="1500" fetchpriority="high">
          <span class="hero-tag">${esc(hero.name)} · ${esc(hero.colour)}</span>
        </a>
      </div>
    </section>
    <section class="section"><div class="wrap">
      <div class="section-head"><div class="eyebrow">Curated</div><h2>Signature pieces</h2><div class="rule"></div></div>
      <div class="grid">${sig.map((p) => card(p, true)).join("")}</div>
      <div class="center" style="margin-top:44px"><a class="btn btn-ghost" href="#/collection">View the collection</a></div>
    </div></section>
    <section class="band"><div class="band-inner">
      <div class="band-media"><img src="${esc(band.images[0])}" alt="ETTORE ${esc(band.name)} in ${esc(band.colour)}" width="1200" height="1500" loading="lazy"></div>
      <div class="band-copy">
        <div class="eyebrow" style="color:var(--gold-soft)">Outerwear</div>
        <h2>Structured, never loud.</h2>
        <div class="rule"></div>
        <p>The ${esc(band.name)} in ${esc(band.colour.toLowerCase())}: a stand collar, a clean zip and a monogram you notice up close.</p>
        <a class="btn" href="#/product/${esc(band.slug)}">View the jacket</a>
      </div>
    </div></section>
    <section class="section"><div class="wrap values">
      <div><img src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273" loading="lazy"><h3>Embroidered detail</h3><p>A small double-E monogram, stitched rather than shouted.</p></div>
      <div><img src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273" loading="lazy"><h3>A quiet palette</h3><p>Cream, ivory, oatmeal, sand, latte and espresso. Everything works together.</p></div>
      <div><img src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273" loading="lazy"><h3>Made to order</h3><p>Produced when you order, so nothing is made in excess.</p></div>
    </div></section>`;
  }

  function collection(cat) {
    const valid = DATA.categories.some((c) => c.id === cat);
    const list = valid ? DATA.products.filter((p) => p.category === cat) : DATA.products;
    const chips = [`<a class="chip ${valid ? "" : "active"}" href="#/collection">All</a>`]
      .concat(DATA.categories.map((c) => `<a class="chip ${cat === c.id ? "active" : ""}" href="#/collection/${c.id}">${esc(c.label)}</a>`)).join("");
    return `
    <section class="page-head"><div class="wrap fade">
      <div class="eyebrow">ETTORE</div><h1>${valid ? esc(catLabel(cat)) : "The Collection"}</h1>
      <p>Considered essentials, made to order.</p>
    </div></section>
    <nav class="filters" aria-label="Categories">${chips}</nav>
    <section class="coll"><div class="wrap"><div class="grid">${list.map((p, i) => card(p, i < 4)).join("")}</div></div></section>`;
  }

  function product(slug) {
    const p = DATA.products.find((x) => x.slug === slug);
    if (!p) return notFound();
    const siblings = DATA.products.filter((x) => x.name === p.name);
    const related = DATA.products.filter((x) => x.category === p.category && x.name !== p.name).slice(0, 4);
    const more = related.length ? related : DATA.products.filter((x) => x.signature && x.slug !== p.slug).slice(0, 4);
    const sw = siblings.length > 1 ? `<div class="swatches">${siblings.map((s) =>
      `<a class="sw ${s.slug === p.slug ? "on" : ""}" href="#/product/${esc(s.slug)}" title="${esc(s.colour)}" aria-label="${esc(s.colour)}" style="background:${SWATCH[s.colour] || "#E8DFD0"}"></a>`).join("")}</div>
      <div class="sw-label">Colour: ${esc(p.colour)}</div>` : "";
    return `
    <article class="pdp">
      <div class="pdp-media"><img src="${esc(p.images[0])}" alt="ETTORE ${esc(p.name)} in ${esc(p.colour)}" width="1200" height="1500"></div>
      <div class="pdp-info fade">
        <div class="crumbs"><a href="#/collection">Collection</a> &nbsp;/&nbsp; <a href="#/collection/${esc(p.category)}">${esc(catLabel(p.category))}</a></div>
        <h1>${esc(p.name)}</h1>
        <div class="colour">${esc(p.colour)}</div>
        ${sw}
        <div class="status">${esc(priceText(p))}</div>
        <p class="desc">${esc(p.description)}</p>
        <button class="btn btn-dark" disabled>Available soon</button>
        ${p.preview ? `<p class="preview-note">Design preview. Final placement may differ.</p>` : ""}
        <dl class="details">
          <div><dt>Detail</dt><dd>${esc(p.decoration)}</dd></div>
          <div><dt>Colour</dt><dd>${esc(p.colour)}</dd></div>
          <div><dt>Made</dt><dd>To order</dd></div>
        </dl>
      </div>
    </article>
    <section class="related"><div class="wrap">
      <div class="section-head"><h2>You may also like</h2><div class="rule"></div></div>
      <div class="grid">${more.map((x) => card(x)).join("")}</div>
    </div></section>`;
  }

  function about() {
    const pal = [["#FAF7F1", "Ivory"], ["#F4EFE6", "Cream"], ["#EAE1D3", "Oatmeal"], ["#D9CBB5", "Sand"], ["#C2A587", "Latte"], ["#A89A86", "Stone"], ["#3B2A20", "Espresso"]];
    return `
    <section class="about fade">
      <img class="mono" src="assets/brand/ettore-monogram-gold.png" alt="" width="400" height="273">
      <div class="eyebrow">About</div>
      <h1>ETTORE</h1>
      <div class="rule" style="margin:26px auto"></div>
      <p>ETTORE is a Swedish label for quiet, considered clothing. Knits, quarter-zips, polos and soft tailoring in the colours of linen, sand and espresso.</p>
      <p>No large logos. Just a small double-E monogram, and garments chosen to be worn for years.</p>
      <div class="palette">${pal.map(([c]) => `<span style="background:${c}"></span>`).join("")}</div>
      <div class="pal-names">${pal.map(([, n]) => `<span>${n}</span>`).join("")}</div>
      <div style="margin-top:46px"><a class="btn btn-dark" href="#/collection">Explore the collection</a></div>
    </section>`;
  }

  const notFound = () => `<section class="about"><h1>Not found</h1><div class="rule" style="margin:26px auto"></div><p>This page has moved.</p><a class="btn btn-dark" href="#/collection">Back to the collection</a></section>`;

  function render() {
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
    const [page, arg] = parts;
    let html, active = page || "home", title = "ETTORE · The Signature Collection";
    if (!page) html = home();
    else if (page === "collection") { html = collection(arg); active = arg || "collection"; title = `${arg ? catLabel(arg) : "Collection"} · ETTORE`; }
    else if (page === "product") { html = product(arg); const p = DATA.products.find((x) => x.slug === arg); if (p) title = `${p.name}, ${p.colour} · ETTORE`; }
    else if (page === "about") { html = about(); title = "About · ETTORE"; }
    else html = notFound();
    main.innerHTML = html;
    document.title = title;
    nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.nav === active));
    nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }

  menuBtn.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", String(open));
  });
  window.addEventListener("hashchange", render);
  document.getElementById("yr").textContent = new Date().getFullYear();
  fetch("products.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => { DATA = d; render(); })
    .catch(() => { main.innerHTML = `<section class="about"><h1>ETTORE</h1><p>The collection is loading. Please refresh.</p></section>`; });
})();
