/* Shared page logic: builds header, contact section and the lists
   defined in content.js. You normally don't need to edit this file. */

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isExternal = url => /^https?:\/\//.test(url);
const linkAttrs = url => isExternal(url) ? ' target="_blank" rel="noopener"' : "";

/* ---------- top bar ---------- */
function renderTopbar() {
  const el = $("#topbar");
  if (!el) return;
  el.className = "topbar";
  const cvs = SITE.cvs || [];
  const cv = cvs.length === 1
    ? `<a class="cv-btn" href="${esc(cvs[0].url)}" target="_blank" rel="noopener">My CV</a>`
    : `<details class="cv-menu">
        <summary class="cv-btn">My CV <span aria-hidden="true">▾</span></summary>
        <div class="cv-list">${cvs.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div>
      </details>`;
  el.innerHTML = `
    <a class="back-link" href="./">Back to my living room</a>
    ${cvs.length ? cv : ""}`;
  // close the CV menu when clicking elsewhere
  const menu = el.querySelector(".cv-menu");
  if (menu) document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
  // once the page scrolls, the bar floats over the light paper card: give the link a frosted backing
  const onScroll = () => el.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- contact section ---------- */
function renderContact() {
  const el = $("#contact");
  if (!el) return;
  el.className = "contact reveal";
  el.innerHTML = `
    <img class="deco tape-top" src="assets/img/decor/tape-peach.png" alt="">
    <p class="eyebrow">Contact:</p>
    <h4>Drop me a line</h4>
    <p>Want to work together? If you think I can help you with your project drop me an email at
      <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a> or leave a message below and I'll get right back to you.</p>
    <form class="form" novalidate>
      <label for="cf-name">Name*</label>
      <input id="cf-name" name="name" placeholder="Your Name" required>
      <label for="cf-email">Email*</label>
      <input id="cf-email" name="email" type="email" placeholder="Your Email" required>
      <label for="cf-msg">Message*</label>
      <textarea id="cf-msg" name="message" placeholder="Your Message" required></textarea>
      <input type="hidden" name="_subject" value="New message from your website">
      <input type="hidden" name="_template" value="table">
      <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit">Submit</button>
      <div class="form-status" role="status"></div>
    </form>`;

  const form = $("form", el);
  const status = $(".form-status", el);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name || !data.email || !data.message) { status.textContent = "Please fill in all fields 🙂"; return; }
    if (!SITE.formEndpoint) {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Hello from your website")}&body=${encodeURIComponent(body)}`;
      return;
    }
    status.textContent = "Sending…";
    try {
      const fd = new FormData(form);
      fd.set("_replyto", data.email);   // pressing Reply in the email answers the visitor
      // FormSubmit can take up to a minute to answer: reassure the visitor, and keep the
      // request alive even if they leave the page
      const slow = setTimeout(() => { status.textContent = "Still sending, this can take up to a minute ⏳"; }, 4000);
      let res, json;
      try {
        res = await fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: fd, keepalive: true });
        json = await res.json().catch(() => ({}));
      } finally { clearTimeout(slow); }
      if (!res.ok || String(json.success) === "false") throw new Error(json.message);
      form.reset();
      status.textContent = "Thank you! I'll get back to you soon 💌";
    } catch {
      status.textContent = `Something went wrong — please email me at ${SITE.email}`;
    }
  });
}

/* ---------- projects ---------- */
function renderProjects() {
  const el = $("#project-list");
  if (!el) return;
  el.innerHTML = PROJECTS.map((p, i) => {
    const num = String(i + 1).padStart(2, "0");
    const alt = `Preview: ${p.title}`;
    let media = "";
    if (p.media?.type === "monitor") {
      media = `<div class="monitor">
        ${p.media.src ? `<img class="screen" src="${esc(p.media.src)}" alt="${esc(alt)}" loading="lazy">` : `<div class="screen"></div>`}
        <img class="frame" src="assets/img/projects/monitor-frame.png" alt="" loading="lazy"></div>`;
    } else if (p.media?.src) {
      media = `<img class="shot" src="${esc(p.media.src)}" alt="${esc(alt)}" loading="lazy">`;
    }
    const live = p.live?.url
      ? `<a class="live-sticker" href="${esc(p.live.url)}"${linkAttrs(p.live.url)}>${esc(p.live.label || "live")} ↗</a>` : "";
    const cs = p.caseStudy
      ? `<a class="folder-link" href="${esc(p.caseStudy)}"${linkAttrs(p.caseStudy)}>Read the case study →</a>` : "";
    return `<article class="folder reveal" style="--folder:${esc(p.color)};--ink:${esc(p.ink || "#1c1c1c")}">
      <div class="folder-tab">${esc(p.category)}</div>
      <div class="folder-body">
        <div class="folder-meta">
          <span class="folder-num">${num}</span>
          ${p.year ? `<span class="folder-year">${esc(p.year)}</span>` : ""}
        </div>
        <div class="folder-media">${media}${live}</div>
        <h2>${esc(p.title)}</h2>
        ${cs}
      </div>
    </article>`;
  }).join("");
}

/* ---------- graphics ---------- */
function renderGraphics() {
  const el = $("#gallery");
  if (!el) return;
  const kindOf = g => g.kind || (g.type === "carousel" ? "Carousels" : g.type === "video" ? "Animation" : "Posters & art");
  const titleOf = g => g.title || g.caption || "";
  const kinds = ["All", ...new Set(GRAPHICS.map(kindOf))];
  const count = k => k === "All" ? GRAPHICS.length : GRAPHICS.filter(g => kindOf(g) === k).length;

  const chip = g => g.type === "carousel" ? `<span class="g-chip">⧉ ${g.slides.length} slides</span>`
    : g.type === "video" ? `<span class="g-chip">▶ Animation</span>` : "";
  const cover = g => g.type === "carousel" ? `<img src="${esc(g.slides[0])}" alt="" loading="lazy">`
    : g.type === "video" ? `<video src="${esc(g.src)}" ${g.poster ? `poster="${esc(g.poster)}"` : ""} muted loop playsinline preload="metadata"></video>`
    : `<img src="${esc(g.src)}" alt="" loading="lazy">`;

  el.innerHTML = `
    <div class="g-filters" role="group" aria-label="Filter projects">
      ${kinds.map((k, i) => `<button type="button" class="g-filter" data-kind="${esc(k)}" aria-pressed="${i === 0}">${esc(k)} <small>${count(k)}</small></button>`).join("")}
    </div>
    <div class="g-grid">
      ${GRAPHICS.map((g, i) => `
        <button type="button" class="g-card reveal${g.wide ? " wide" : ""}" data-i="${i}" data-kind="${esc(kindOf(g))}" aria-label="Open ${esc(titleOf(g) || "project")}">
          <span class="g-media">${cover(g)}${chip(g)}</span>
          ${titleOf(g) ? `<span class="g-title">${esc(titleOf(g))}</span>` : ""}
        </button>`).join("")}
    </div>
    <div class="g-viewer" role="dialog" aria-modal="true" aria-label="Project viewer" hidden>
      <div class="g-stage"></div>
      <p class="g-vtitle"></p>
      <button type="button" class="g-close" aria-label="Close">✕</button>
    </div>`;

  // filters
  const cards = [...el.querySelectorAll(".g-card")];
  el.querySelectorAll(".g-filter").forEach(b => b.addEventListener("click", () => {
    el.querySelectorAll(".g-filter").forEach(x => x.setAttribute("aria-pressed", x === b));
    cards.forEach(c => { c.hidden = !(b.dataset.kind === "All" || c.dataset.kind === b.dataset.kind); });
  }));

  // videos on cards play silently while they're on screen
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.4 }) : null;
  el.querySelectorAll(".g-card video").forEach(v => io ? io.observe(v) : v.play().catch(() => {}));

  // big viewer
  const viewer = $(".g-viewer", el), stage = $(".g-stage", viewer), vtitle = $(".g-vtitle", viewer);
  let lastCard = null;
  function open(i, card) {
    const g = GRAPHICS[i];
    lastCard = card;
    viewer.hidden = false; // show first so the carousel can measure its width
    vtitle.textContent = titleOf(g);
    if (g.type === "carousel") {
      const n = g.slides.length, alt = titleOf(g) || "Carousel post";
      stage.innerHTML = `<div class="carousel">
        <div class="car-track" tabindex="0" aria-label="${esc(alt)}">
          ${g.slides.map((s, k) => `<img src="${esc(s)}" alt="${esc(`${alt}, slide ${k + 1} of ${n}`)}">`).join("")}
        </div>
        <button type="button" class="car-btn prev" aria-label="Previous slide">‹</button>
        <button type="button" class="car-btn next" aria-label="Next slide">›</button>
        <div class="car-dots">${g.slides.map((_, k) => `<span${k ? "" : ' class="on"'}></span>`).join("")}</div>
      </div>`;
      initCarousel($(".carousel", stage));
    } else if (g.type === "video") {
      stage.innerHTML = `<video src="${esc(g.src)}" ${g.poster ? `poster="${esc(g.poster)}"` : ""} controls autoplay playsinline></video>`;
    } else {
      stage.innerHTML = `<img src="${esc(g.src)}" alt="${esc(titleOf(g) || "Graphic design work")}">`;
    }
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => viewer.classList.add("show"));
    ($(".car-track", stage) || $(".g-close", viewer)).focus();
  }
  function close() {
    viewer.classList.remove("show");
    stage.querySelector("video")?.pause();
    document.body.style.overflow = "";
    setTimeout(() => { viewer.hidden = true; stage.innerHTML = ""; }, 200);
    lastCard?.focus();
  }
  cards.forEach(c => c.addEventListener("click", () => open(+c.dataset.i, c)));
  $(".g-close", viewer).addEventListener("click", close);
  viewer.addEventListener("click", e => { if (e.target === viewer || e.target === stage) close(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !viewer.hidden) close(); });
}

// carousel controls: arrows/keys scroll one slide, dots follow the scroll
function initCarousel(c) {
  const track = $(".car-track", c), dots = [...c.querySelectorAll(".car-dots span")];
  const n = track.children.length;
  const idx = () => track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0;
  const go = d => track.scrollTo({ left: (idx() + d) * track.clientWidth, behavior: "smooth" });
  const update = () => {
    const i = Math.min(n - 1, Math.max(0, idx()));
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
    $(".prev", c).disabled = i === 0;
    $(".next", c).disabled = i === n - 1;
  };
  $(".prev", c).addEventListener("click", () => go(-1));
  $(".next", c).addEventListener("click", () => go(1));
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
  });
  track.addEventListener("scroll", update, { passive: true });
  update();
}

/* ---------- about ---------- */
const ICONS = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.86V21H9z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.3 2.2 1.6 3.6 3.8 3.8v3.1a7 7 0 0 1-3.8-1.2v6.1a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v3.2a2.7 2.7 0 1 0 1.9 2.6V3z"/></svg>',
  pinterest: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.5 1.9 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.3-4.4-4.3-3 0-4.8 2.3-4.8 4.6 0 .9.4 1.9.8 2.4l.1.4-.3 1.2c0 .2-.2.3-.4.2-1.3-.6-2.2-2.6-2.2-4.2 0-3.4 2.5-6.6 7.2-6.6 3.8 0 6.7 2.7 6.7 6.3 0 3.8-2.4 6.8-5.7 6.8-1.1 0-2.2-.6-2.5-1.3l-.7 2.6c-.3 1-1 2.2-1.4 2.9A10 10 0 1 0 12 2z"/></svg>',
};

function renderAbout() {
  const soc = $("#socials");
  if (soc) {
    const used = SITE.socials.filter(s => s.url); // networks without a link are hidden
    soc.style.setProperty("--cols", used.length || 1);
    soc.innerHTML = used.map(s => `
      <a class="social-card" href="${esc(s.url)}" target="_blank" rel="noopener">
        <span class="social-icon">${ICONS[s.icon] || ""}</span>
        <span class="social-text"><b>${esc(s.handle || s.icon)}</b>${s.text ? `<small>${esc(s.text)}</small>` : ""}</span>
        <span class="social-arrow" aria-hidden="true">↗</span>
      </a>`).join("");
    const ig = SITE.socials.find(s => s.icon === "instagram" && s.url);
    const tiles = SITE.instagramPreview || [];
    if (ig && tiles.length) {
      soc.insertAdjacentHTML("afterend", `
        <section class="ig-preview reveal" aria-label="Recent Instagram posts">
          <header><span>${ICONS.instagram}<b>${esc(ig.handle || "Instagram")}</b></span>
            <a class="ig-follow" href="${esc(ig.url)}" target="_blank" rel="noopener">Follow ↗</a></header>
          <div class="ig-grid">${tiles.map(src => `
            <a href="${esc(ig.url)}" target="_blank" rel="noopener" aria-label="See this post on Instagram"><img src="${esc(src)}" alt="" loading="lazy"></a>`).join("")}</div>
        </section>`);
    }
  }

  const sk = $("#skills");
  if (sk) sk.innerHTML = SKILLS.map(s => `
    <div class="skill reveal"><img src="${esc(s.image)}" alt="" loading="lazy">
      <div><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></div></div>`).join("");

  const ex = $("#experience");
  if (ex) {
    const tapes = ["tape-blue", "tape-beige", "tape-peach"];
    const cards = EXPERIENCE.map((x, i) => `
      <div class="exp-card">
        <img class="tape" src="assets/img/decor/${tapes[i % 3]}.png" alt="">
        <header><img src="assets/img/about/${esc(x.icon)}.png" alt="">
          <div><h5>${esc(x.role)}</h5><h6>${esc(x.company)}</h6>${x.dates ? `<h6 class="dates">${esc(x.dates)}</h6>` : ""}</div></header>
        <p>${esc(x.text)}</p></div>`).join("");
    ex.innerHTML = cards + cards.replace(/class="exp-card"/g, 'class="exp-card" aria-hidden="true"'); // doubled for seamless loop
  }

  const st = $("#stack");
  if (st) st.innerHTML = TECH_STACK.map(t => `<div class="stack-row"><h3>${esc(t.title)}</h3><p>${esc(t.tools)}</p></div>`).join("");

  const bh = $("#behind-text");
  if (bh) bh.innerHTML = BEHIND_THE_ROOM.map(p => `<p>${esc(p)}</p>`).join("");
}

/* ---------- scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  els.forEach(e => io.observe(e));
}

renderTopbar();
renderProjects();
renderGraphics();
renderAbout();
renderContact();
initReveal();
