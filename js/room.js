/* Living room interactions. Text lives in content.js (ROOM). */
(() => {
  const W = 1440, H = 900;
  const ZOOM = 0.9; // 1 = room fills the screen; lower = zoomed out (soft blurred room around the edges)
  const body = document.body;
  const vp = document.getElementById("viewport");
  const stage = document.getElementById("stage");

  /* ---------- scale the 1440×900 room to the screen ---------- */
  function fit() {
    const vw = innerWidth, vh = innerHeight;
    const cover = Math.max(vw / W, vh / H);
    // On tall/narrow screens, cropping would hide most of the room → fill height and allow panning.
    const pan = vw / vh < 1.1;
    const s = pan ? vh / H : cover * ZOOM;
    stage.style.transform = `scale(${s})`;
    vp.classList.toggle("pan", pan);
    body.classList.toggle("pan-mode", pan);
    if (pan) {
      stage.style.left = "0px"; stage.style.top = "0px";
      vp.style.width = "100%";
      stage.parentElement.style.setProperty("--w", W * s + "px");
      spacer.style.width = W * s + "px";
    } else {
      stage.style.left = (vw - W * s) / 2 + "px";
      stage.style.top = (vh - H * s) / 2 + "px";
      spacer.style.width = "0px";
    }
    // Let the fixed intro box / moon sit inside the room's border (not the screen edge)
    const r = stage.getBoundingClientRect();
    const root = document.documentElement.style;
    root.setProperty("--room-left", pan ? "0px" : Math.max(0, r.left) + "px");
    root.setProperty("--room-top", pan ? "0px" : Math.max(0, r.top) + "px");
    root.setProperty("--room-w", pan ? vw + "px" : Math.min(vw, r.width) + "px");
    return pan;
  }
  const spacer = document.createElement("div");
  spacer.style.cssText = "height:1px;pointer-events:none";
  vp.appendChild(spacer);
  const startPan = fit();
  if (startPan) vp.scrollLeft = (vp.scrollWidth - vp.clientWidth) * 0.35;
  addEventListener("resize", fit);
  vp.addEventListener("scroll", () => document.querySelector(".hint")?.classList.add("hide"), { once: true });

  /* ---------- "My CV" menu (CVs are listed in content.js → SITE.cvs) ---------- */
  (function renderCv() {
    const el = document.getElementById("room-cv");
    const cvs = (typeof SITE !== "undefined" && SITE.cvs) || [];
    if (!el || !cvs.length) return;
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    if (cvs.length === 1) {
      el.innerHTML = `<a class="cv-btn" href="${esc(cvs[0].url)}" target="_blank" rel="noopener">My CV</a>`;
      return;
    }
    el.innerHTML = `<details class="cv-menu">
      <summary class="cv-btn">My CV <span aria-hidden="true">▾</span></summary>
      <div class="cv-list">${cvs.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div>
    </details>`;
    const menu = el.querySelector(".cv-menu");
    document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
  })();

  /* ---------- day / night ---------- */
  const swapImgs = [...document.querySelectorAll("[data-night]")];
  swapImgs.forEach(img => { img.dataset.day = img.getAttribute("src"); });
  let night = false;
  try { night = localStorage.getItem("room-mode") === "night"; } catch {}
  if (!localStorageAvailable() && location.hash === "#night") night = true;

  function setMode(isNight, animate = true) {
    night = isNight;
    body.classList.toggle("night", night);
    body.classList.remove("tv-off");
    swapImgs.forEach(img => { img.src = night ? img.dataset.night : img.dataset.day; });
    document.getElementById("knob").textContent = night ? "🌛" : "🌞";
    try { localStorage.setItem("room-mode", night ? "night" : "day"); } catch {}
    watered = false;
    renderPlant();
    typeIntro((night ? ROOM.night : ROOM.day).intro, animate);
  }
  function localStorageAvailable() { try { localStorage.setItem("_t", "1"); localStorage.removeItem("_t"); return true; } catch { return false; } }

  document.getElementById("toggle").addEventListener("click", () => setMode(!night));
  document.getElementById("lamp").addEventListener("click", () => setMode(!night));

  // preload night images so the switch is instant
  addEventListener("load", () => swapImgs.forEach(i => { const p = new Image(); p.src = i.dataset.night; }));

  /* ---------- typewriter intro ---------- */
  const introEl = document.getElementById("intro");
  const introText = document.getElementById("intro-text");
  let typing;
  function typeIntro(lines, animate = true) {
    clearTimeout(typing);
    const full = lines.join("\n");
    introEl.classList.remove("done");
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches) { introText.textContent = full; introEl.classList.add("done"); return; }
    const chars = [...full]; // handles emoji correctly
    let i = 0;
    (function step() {
      introText.textContent = chars.slice(0, ++i).join("");
      if (i < chars.length) typing = setTimeout(step, chars[i - 1] === "\n" ? 350 : 28);
      else setTimeout(() => introEl.classList.add("done"), 1500);
    })();
  }

  /* ---------- plant ---------- */
  let watered = false;
  const plant = document.getElementById("plant");
  const bubble = document.getElementById("plant-bubble");
  function renderPlant() {
    bubble.textContent = watered ? ROOM.plantHappy : (night ? ROOM.night : ROOM.day).plantThirsty;
  }
  document.getElementById("water").addEventListener("click", () => {
    const drops = document.getElementById("drops");
    for (let i = 0; i < 7; i++) {
      const d = document.createElement("span");
      d.style.left = (Math.random() * 60 - 20) + "px";
      d.style.animationDelay = i * 0.08 + "s";
      drops.appendChild(d);
      setTimeout(() => d.remove(), 1600);
    }
    watered = true;
    renderPlant();
    plant.classList.remove("happy"); void plant.offsetWidth; plant.classList.add("happy");
  });

  /* ---------- phone ---------- */
  const phone = document.getElementById("phone");
  const phoneBubble = document.getElementById("phone-bubble");
  // Old-telephone bell, made in code (no sound file): two "brrring"s of
  // two bell tones switched on and off very fast, like a real bell hammer.
  let audioCtx, ringOut;
  function ring() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    if (ringOut) { try { ringOut.disconnect(); } catch {} } // stop a ring that's still playing
    const t0 = audioCtx.currentTime;
    const out = ringOut = audioCtx.createGain();
    out.gain.value = 0.12; // overall volume
    out.connect(audioCtx.destination);
    [[0, 0.45], [0.6, 1.05]].forEach(([start, end]) => {
      const hammer = audioCtx.createGain(); // fast on/off = the bell rattle
      hammer.gain.setValueAtTime(0, t0);
      for (let t = start; t < end; t += 1 / 22) {
        hammer.gain.setValueAtTime(1, t0 + t);
        hammer.gain.setTargetAtTime(0.15, t0 + t + 0.012, 0.01);
      }
      hammer.gain.setValueAtTime(0, t0 + end);
      hammer.connect(out);
      [1046, 1318].forEach(f => { // two bell pitches
        const o = audioCtx.createOscillator();
        o.type = "triangle"; o.frequency.value = f;
        o.connect(hammer); o.start(t0 + start); o.stop(t0 + end + 0.05);
      });
    });
  }

  phone.addEventListener("click", () => {
    ring();
    phone.classList.remove("ringing"); void phone.offsetWidth; phone.classList.add("ringing");
    phoneBubble.classList.add("show");
    clearTimeout(phone._t);
    phone._t = setTimeout(() => phoneBubble.classList.remove("show"), 5000);
  });

  /* ---------- TV: at night a click only switches it off / on (no page change) ---------- */
  document.querySelector(".tv").addEventListener("click", e => {
    if (!night) return; // daytime: the TV opens the graphics page
    e.preventDefault();
    const off = !body.classList.contains("tv-off");
    const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    crt.className = "crt";
    if (off) {
      body.classList.add("tv-off");          // dark glass goes underneath right away
      if (animate) { void crt.offsetWidth; crt.className = "crt off"; }
      typeIntro(["Thank you 💚", "Sweet dreams 🌙"]);
    } else {
      if (animate) { void crt.offsetWidth; crt.className = "crt on"; }
      else body.classList.remove("tv-off");
      typeIntro(ROOM.night.intro);
    }
  });
  const crt = document.querySelector(".tv .crt");
  crt.addEventListener("animationend", e => {
    if (e.target !== crt) return;           // ignore the ::after flash
    if (crt.classList.contains("on")) body.classList.remove("tv-off");
    crt.className = "crt";
  });

  /* ---------- little pop-up bubbles (snack cabinet, figurine) ---------- */
  function pop(bubble, text, ms = 3500) {
    bubble.textContent = text;
    bubble.classList.add("show");
    clearTimeout(bubble._t);
    bubble._t = setTimeout(() => bubble.classList.remove("show"), ms);
  }
  const snacks = document.getElementById("snacks");
  document.getElementById("stash-bubble").textContent = ROOM.stash; // ready for hover
  function openStash() {
    snacks.classList.add("open");
    pop(document.getElementById("stash-bubble"), ROOM.stash);
    clearTimeout(snacks._t);
    snacks._t = setTimeout(() => snacks.classList.remove("open"), 3500);
  }
  snacks.addEventListener("click", openStash);
  // labels only stay while the mouse is over the item
  function hideOnLeave(el, bubble, extra) {
    el.addEventListener("mouseleave", () => { bubble.classList.remove("show"); clearTimeout(bubble._t); extra?.(); });
  }
  hideOnLeave(snacks, document.getElementById("stash-bubble"), () => snacks.classList.remove("open"));
  snacks.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStash(); } });
  const figure = document.getElementById("figure");
  figure.addEventListener("click", () => {
    figure.classList.remove("wiggle"); void figure.offsetWidth; figure.classList.add("wiggle");
    pop(document.getElementById("figure-bubble"), ROOM.figure, 2500);
  });
  hideOnLeave(figure, document.getElementById("figure-bubble"));

  /* ---------- framed certificate → lightbox ---------- */
  const certBox = document.getElementById("cert-box");
  const certBtn = document.getElementById("cert");
  function openCert() { certBox.hidden = false; requestAnimationFrame(() => certBox.classList.add("show")); document.getElementById("cert-close").focus(); }
  function closeCert() { certBox.classList.remove("show"); setTimeout(() => { certBox.hidden = true; }, 250); certBtn.focus(); }
  certBtn.addEventListener("click", openCert);
  document.getElementById("cert-close").addEventListener("click", closeCert);
  certBox.addEventListener("click", e => { if (e.target === certBox) closeCert(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !certBox.hidden) closeCert(); });

  /* ---------- record player ---------- */
  const audio = document.getElementById("jazz");
  const timeEl = document.getElementById("record-time");
  const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  document.getElementById("record").addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {}); else audio.pause();
  });
  audio.addEventListener("play", () => { body.classList.add("playing"); document.getElementById("record-ico").textContent = "♫"; });
  audio.addEventListener("pause", () => { body.classList.remove("playing"); document.getElementById("record-ico").textContent = "▶"; });
  audio.addEventListener("timeupdate", () => { timeEl.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration || 0)}`; });

  setMode(night, true);
})();
