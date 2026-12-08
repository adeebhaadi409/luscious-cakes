(function () {
  const B = window.BAKERY, MENU = window.MENU, T = window.TESTIMONIALS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const money = n => B.currency + n.toLocaleString("en-IN");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Order list (saved in the browser) ---------- */
  const load = () => { try { return JSON.parse(localStorage.getItem("lc_order")) || {}; } catch { return {}; } };
  const save = o => { localStorage.setItem("lc_order", JSON.stringify(o)); updateBadge(); };
  const count = () => Object.values(load()).reduce((a, b) => a + b, 0);
  function updateBadge() {
    $$(".cart-count").forEach(el => { const c = count(); el.textContent = c; el.hidden = !c; });
  }

  /* ---------- Header & footer ---------- */
  const links = [["index.html", "Home", "home"], ["menu.html", "Menu", "menu"], ["about.html", "Our Story", "about"], ["contact.html", "Contact", "contact"]];
  const header = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap bar">
      <a class="brand" href="index.html" aria-label="Luscious Cakes home"><img src="assets/logo.svg" alt="Luscious Cakes, home bakery" width="200" height="55"></a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>
      <nav id="nav" aria-label="Main">
        <ul>${links.map(([h, t, k]) => `<li><a href="${h}" ${page === k ? 'aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul>
        <a class="btn btn-primary nav-cta" href="book.html">Book an Order <span class="cart-count" hidden>0</span></a>
      </nav>
    </div>
  </header>`;
  const footer = `
  <footer class="site-footer">
    <div class="wrap foot-grid">
      <div>
        <img src="assets/logo-mark.svg" alt="" width="56" height="56">
        <p class="foot-tag">${esc(B.tagline)}. Baked in small batches with whole grains, natural sweeteners and no preservatives.</p>
      </div>
      <div><h3>Explore</h3><ul>${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}<li><a href="book.html">Book an Order</a></li></ul></div>
      <div><h3>Visit & Talk</h3><ul>
        <li>${esc(B.address)}</li>
        <li><a href="tel:${B.phone.replace(/[^+\d]/g, "")}">${esc(B.phone)}</a></li>
        <li><a href="mailto:${B.email}">${esc(B.email)}</a></li>
        <li><a href="${B.instagram}" target="_blank" rel="noopener">Instagram</a></li></ul></div>
      <div><h3>Hours</h3><ul>${B.hours.map(([d, t]) => `<li><span>${d}</span> ${t}</li>`).join("")}</ul></div>
    </div>
    <div class="wrap foot-bottom">© ${new Date().getFullYear()} ${B.name}. Made with love in a home kitchen.</div>
  </footer>`;
  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  const toggle = $(".nav-toggle"), nav = $("#nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  window.addEventListener("scroll", () => $(".site-header").classList.toggle("scrolled", scrollY > 8), { passive: true });
  updateBadge();

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".reveal").forEach(el => io.observe(el));
  } else $$(".reveal").forEach(el => el.classList.add("in"));

  /* ---------- Menu card ---------- */
  const card = m => `
    <article class="card" data-cat="${m.cat}">
      <div class="card-art" style="background:${m.art.a}22">${window.drawArt(m.art)}</div>
      <div class="card-body">
        <div class="tags">${m.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <h3>${esc(m.name)}</h3>
        <p>${esc(m.desc)}</p>
        <div class="card-foot">
          <div class="price">${money(m.price)} <small>${esc(m.unit)}</small></div>
          <button class="btn btn-small add" data-id="${m.id}" aria-label="Add ${esc(m.name)} to my order">Add +</button>
        </div>
      </div>
    </article>`;

  function bindAdd(root) {
    $$(".add", root).forEach(b => b.addEventListener("click", () => {
      const o = load(); o[b.dataset.id] = (o[b.dataset.id] || 0) + 1; save(o);
      const old = b.textContent; b.textContent = "Added ✓"; b.classList.add("done");
      setTimeout(() => { b.textContent = old; b.classList.remove("done"); }, 1200);
      toast("Added to your order list");
    }));
  }
  function toast(msg) {
    let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 1800);
  }

  /* ---------- Home: featured + testimonials ---------- */
  const featured = $("#featured");
  if (featured) { featured.innerHTML = ["choc-truffle", "beet-velvet", "sourdough", "ragi-almond"].map(id => card(MENU.find(m => m.id === id))).join(""); bindAdd(featured); }

  const slider = $("#testimonials");
  if (slider) {
    slider.innerHTML = T.map((t, i) => `<figure class="quote ${i ? "" : "active"}"><blockquote>“${esc(t.quote)}”</blockquote><figcaption><strong>${esc(t.name)}</strong><span>${esc(t.note)}</span></figcaption></figure>`).join("");
    const dots = $("#dots"); dots.innerHTML = T.map((_, i) => `<button aria-label="Show testimonial ${i + 1}" class="${i ? "" : "on"}"></button>`).join("");
    let cur = 0, timer;
    const show = i => { cur = (i + T.length) % T.length; $$(".quote", slider).forEach((q, j) => q.classList.toggle("active", j === cur)); $$("button", dots).forEach((d, j) => d.classList.toggle("on", j === cur)); };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 6000); };
    $$("button", dots).forEach((d, i) => d.addEventListener("click", () => { show(i); auto(); }));
    $("#prevQ").addEventListener("click", () => { show(cur - 1); auto(); });
    $("#nextQ").addEventListener("click", () => { show(cur + 1); auto(); });
    auto();
  }

  /* ---------- Menu page ---------- */
  const grid = $("#menuGrid");
  if (grid) {
    grid.innerHTML = MENU.map(card).join(""); bindAdd(grid);
    const cats = { all: "All", cakes: "Cakes", cupcakes: "Cupcakes", cookies: "Cookies & Brownies", breads: "Breads & Loaves" };
    const bar = $("#filters"); let cat = "all", diet = "";
    bar.innerHTML = Object.entries(cats).map(([k, v]) => `<button class="chip ${k === "all" ? "on" : ""}" data-cat="${k}">${v}</button>`).join("");
    const dsel = $("#diet");
    const allTags = [...new Set(MENU.flatMap(m => m.tags))].sort();
    dsel.innerHTML = `<option value="">Any dietary need</option>` + allTags.map(t => `<option>${t}</option>`).join("");
    const apply = () => {
      let n = 0;
      $$(".card", grid).forEach((c, i) => { const m = MENU[i]; const ok = (cat === "all" || m.cat === cat) && (!diet || m.tags.includes(diet)); c.hidden = !ok; if (ok) n++; });
      $("#empty").hidden = n > 0;
    };
    bar.addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; cat = b.dataset.cat; $$(".chip", bar).forEach(x => x.classList.toggle("on", x === b)); apply(); });
    dsel.addEventListener("change", () => { diet = dsel.value; apply(); });
  }

  /* ---------- Booking page ---------- */
  const book = $("#bookForm");
  if (book) {
    const list = $("#orderList");
    const render = () => {
      const o = load(), ids = Object.keys(o).filter(id => MENU.some(m => m.id === id));
      if (!ids.length) { list.innerHTML = `<p class="muted">Nothing added yet. <a href="menu.html">Browse the menu</a> or describe a custom order below.</p>`; $("#total").textContent = ""; return; }
      let total = 0;
      list.innerHTML = ids.map(id => { const m = MENU.find(x => x.id === id), q = o[id]; total += m.price * q;
        return `<div class="row"><div><strong>${esc(m.name)}</strong><small>${money(m.price)} ${esc(m.unit)}</small></div>
        <div class="qty"><button type="button" data-d="-1" data-id="${id}" aria-label="Fewer">−</button><span>${q}</span><button type="button" data-d="1" data-id="${id}" aria-label="More">+</button></div></div>`; }).join("");
      $("#total").textContent = "Estimated total: " + money(total) + " (final price confirmed on WhatsApp/phone)";
    };
    list.addEventListener("click", e => { const b = e.target.closest("button[data-id]"); if (!b) return; const o = load(); o[b.dataset.id] = (o[b.dataset.id] || 0) + Number(b.dataset.d); if (o[b.dataset.id] <= 0) delete o[b.dataset.id]; save(o); render(); });
    render();

    const d = $("#date"), min = new Date(); min.setDate(min.getDate() + B.leadDays);
    d.min = min.toISOString().slice(0, 10);
    $("#leadnote").textContent = `Please order at least ${B.leadDays} days ahead.`;
    const fm = $("#method"), addr = $("#addrField");
    fm.addEventListener("change", () => { const del = fm.value === "Delivery"; addr.hidden = !del; $("#address").required = del; });

    book.addEventListener("submit", e => {
      e.preventDefault();
      if (!book.reportValidity()) return;
      const f = new FormData(book), o = load();
      const items = Object.keys(o).map(id => { const m = MENU.find(x => x.id === id); return m ? `- ${m.name} x${o[id]} (${money(m.price)} ${m.unit})` : ""; }).filter(Boolean);
      const msg = [`Hi ${B.name}! I'd like to place an order.`, "",
        `Name: ${f.get("name")}`, `Phone: ${f.get("phone")}`, f.get("email") ? `Email: ${f.get("email")}` : "",
        `Occasion: ${f.get("occasion")}`, `Date needed: ${f.get("date")} (${f.get("slot")})`,
        `Pickup/Delivery: ${f.get("method")}${f.get("address") ? " - " + f.get("address") : ""}`,
        `Servings/size: ${f.get("size") || "not specified"}`,
        items.length ? "\nItems:\n" + items.join("\n") : "",
        f.get("notes") ? `\nCustom requests / message on cake: ${f.get("notes")}` : "", f.get("diet") ? `Dietary needs: ${f.get("diet")}` : ""].filter(x => x !== "").join("\n");
      send(msg, "Order request from " + f.get("name"), "#bookDone", book);
    });
  }

  /* ---------- Contact page ---------- */
  const contact = $("#contactForm");
  if (contact) contact.addEventListener("submit", e => {
    e.preventDefault(); if (!contact.reportValidity()) return;
    const f = new FormData(contact);
    send(`Hi ${B.name}!\n\nName: ${f.get("name")}\nContact: ${f.get("email")}\nTopic: ${f.get("topic")}\n\n${f.get("message")}`, `${f.get("topic")}: enquiry from ${f.get("name")}`, "#contactDone", contact);
  });

  function send(msg, subject, doneSel, form) {
    const done = $(doneSel); $("pre", done).textContent = msg;
    form.hidden = true; done.hidden = false; done.scrollIntoView({ behavior: "smooth", block: "center" });
    const wa = B.whatsapp ? `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}` : "";
    const mail = `mailto:${B.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    const w = $(".send-wa", done), m = $(".send-mail", done);
    if (wa) { w.href = wa; w.hidden = false; } else w.hidden = true;
    m.href = mail;
    $(".copy", done).onclick = async ev => { try { await navigator.clipboard.writeText(msg); ev.target.textContent = "Copied ✓"; } catch { ev.target.textContent = "Select and copy the text above"; } };
    $(".again", done).onclick = () => { done.hidden = true; form.hidden = false; };
  }
})();
