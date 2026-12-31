// fire website — small progressive enhancements. The site works without it.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.body.dataset.root || "";
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  };

  // theme toggle
  $("[data-theme-toggle]")?.addEventListener("click", () => {
    const el = document.documentElement;
    const dark = el.dataset.theme ? el.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
    el.dataset.theme = dark ? "light" : "dark";
    store.set("theme", el.dataset.theme);
  });

  // mobile menus
  const menuBtn = $("[data-menu]");
  menuBtn?.addEventListener("click", () => {
    const open = $("#mainnav").classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $("[data-docnav]")?.addEventListener("click", () => $(".docnav").classList.toggle("open"));

  // copy buttons on code blocks
  $$(".code .copy").forEach((btn) => btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.parentElement.querySelector("pre").innerText);
      btn.textContent = "Copied"; btn.classList.add("done");
      setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1500);
    } catch { /* clipboard blocked */ }
  }));

  // table of contents: highlight the section in view
  const tocLinks = $$(".toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    const byId = new Map(tocLinks.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        tocLinks.forEach((a) => a.classList.remove("active"));
        byId.get(e.target.id)?.classList.add("active");
      });
    }, { rootMargin: "-70px 0px -70% 0px" });
    byId.forEach((_, id) => { const h = document.getElementById(id); if (h) io.observe(h); });
  }

  // screenshot lightbox
  const lb = $("#lightbox");
  if (lb) {
    const shots = $$(".shot");
    let i = 0;
    const show = (n) => {
      i = (n + shots.length) % shots.length;
      const img = $("img", shots[i]);
      $("img", lb).src = img.src; $("img", lb).alt = img.alt;
      $("figcaption", lb).innerHTML = $("figcaption", shots[i]).innerHTML;
    };
    $$("[data-lightbox]").forEach((b) => b.addEventListener("click", () => { show(+b.dataset.lightbox); lb.showModal(); }));
    $("[data-lb-close]", lb).addEventListener("click", () => lb.close());
    $("[data-lb-prev]", lb).addEventListener("click", () => show(i - 1));
    $("[data-lb-next]", lb).addEventListener("click", () => show(i + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
  }

  // home page: mark the feature in view in the list beside the chapters
  const tour = $("[data-tour]");
  if (tour && "IntersectionObserver" in window) {
    const links = new Map($$("a", tour).map((a) => [a.hash.slice(1), a]));
    const list = $("ul", tour);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a, id) => { if (id === e.target.id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      // on a phone the list is a strip that scrolls sideways
      const a = links.get(e.target.id);
      list.scrollLeft = a.offsetLeft - (list.clientWidth - a.offsetWidth) / 2;
    }), { rootMargin: "-35% 0px -60% 0px" });
    links.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  // home page: a small pixel fire at the foot of the hero, in the colours of the logo.
  // Heat rises from the bottom row, cools down and drifts. It rests when it is out of
  // sight, and stands still for people who prefer reduced motion.
  const fire = $("[data-fire]");
  if (fire) {
    const COLORS = ["#4a1270", "#6a0d91", "#7a10b8", "#8a1080", "#c41ac4", "#ff4070", "#d03a60", "#f06830", "#f8a820", "#f8e050"];
    const CELL = 8, MAX = 30;
    const ctx = fire.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let cols = 0, rows = 0, heat = new Float32Array(0), visible = true, last = 0, running = false;
    const step = () => {
      for (let x = 0; x < cols; x++) heat[(rows - 1) * cols + x] = MAX * (0.55 + Math.random() * 0.45);
      for (let y = 0; y < rows - 1; y++) for (let x = 0; x < cols; x++) {
        const from = Math.min(cols - 1, Math.max(0, x + ((Math.random() * 3) | 0) - 1));
        heat[y * cols + x] = Math.max(0, heat[(y + 1) * cols + from] - Math.random() * (MAX / rows) * 2.6);
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, cols, rows);
      for (let i = 0; i < heat.length; i++) {
        const c = Math.floor((heat[i] / MAX) * COLORS.length);
        if (c < 1) continue;
        ctx.fillStyle = COLORS[Math.min(c, COLORS.length) - 1];
        ctx.fillRect(i % cols, (i / cols) | 0, 1, 1);
      }
    };
    const loop = (now) => {
      if (!visible || document.hidden || reduced.matches) { running = false; return; }
      if (now - last > 70) { last = now; step(); draw(); }
      requestAnimationFrame(loop);
    };
    const start = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
    const size = () => {
      const c = Math.ceil(fire.clientWidth / CELL), r = Math.ceil(fire.clientHeight / CELL);
      if (c === cols && r === rows) return;
      cols = fire.width = c; rows = fire.height = r;
      heat = new Float32Array(cols * rows);
      for (let i = 0; i < rows * 2; i++) step();
      draw();
    };
    size();
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(fire);
  }

  // docs search over a static JSON index (built at deploy time)
  const dlg = $("#search");
  const input = $("[data-search-input]");
  const list = $("[data-search-results]");
  let index = null;
  let sel = 0;
  const load = async () => {
    if (index) return index;
    try { index = await (await fetch(root + "assets/search-index.json")).json(); } catch { index = []; }
    return index;
  };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const render = async () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { list.innerHTML = ""; return; }
    const hits = [];
    for (const p of await load()) {
      if (p.t.toLowerCase().includes(q)) hits.push({ score: 0, title: p.t, sub: p.s, url: p.u });
      for (const h of p.h) {
        if (h.toLowerCase().includes(q)) {
          const id = h.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
          hits.push({ score: 1, title: h, sub: `${p.s} › ${p.t}`, url: `${p.u}#${id}` });
        }
      }
    }
    hits.sort((a, b) => a.score - b.score);
    sel = 0;
    list.innerHTML = hits.length
      ? hits.slice(0, 30).map((h, n) => `<li><a href="${root}${h.url}"${n === 0 ? ' class="sel"' : ""}>${esc(h.title)}<small>${esc(h.sub)}</small></a></li>`).join("")
      : `<li class="empty">Nothing found for “${esc(q)}”.</li>`;
  };
  const open = () => { dlg.showModal(); input.select(); load(); };
  $$("[data-search-open]").forEach((b) => b.addEventListener("click", open));
  input?.addEventListener("input", render);
  input?.addEventListener("keydown", (e) => {
    const links = $$("a", list);
    if (!links.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      links[sel].classList.remove("sel");
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links[sel].classList.add("sel"); links[sel].scrollIntoView({ block: "nearest" });
    }
    if (e.key === "Enter") { e.preventDefault(); location.href = links[sel].href; }
  });
  dlg?.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key === "k")) { e.preventDefault(); open(); }
  });
})();
