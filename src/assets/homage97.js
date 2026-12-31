// The assistant of the birthday page (src/homage97.mjs). Without this script the page is a plain letter with its links.
(() => {
  const $ = (s) => document.querySelector(s);
  const assistant = $("[data-assistant]"), balloon = $("[data-balloon]"), letter = $("[data-letter]"), yours = $("[data-yours]");
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

  // what it says: a question with links and answers, or a tip
  const quiet = ["Just look around without help", () => say()];
  const hello = () => say("It looks like you're visiting a programming language. Would you like help?", [
    ["Download fire", "download.html"], ["Read the docs", "docs/index.html"], ["See what's new", "news.html"], quiet]);
  // (a phone has no room beside the letter: a short question first)
  const greet = () => matchMedia("(max-width: 999px)").matches ? say("It looks like you're visiting a programming language.", [["Get help", hello], quiet]) : hello();
  const tips = [
    "I'm Sparky. In spark, the IDE of fire, I'm a small flame. Today I'm in costume.",
    "In fire, 42km divided by 3.5h is 12km/h. The unit is part of the number.",
    "\"Hello world\" is about 60 kB as a native Linux program. A floppy disk holds 24 of them.",
    "Every object in fire has exactly one owner. When the owner goes, the object goes.",
    "fire still builds programs for 16 bit Windows. That was already old when Office 97 came out.",
    "In spark you find me with Flint, a stone, and Wick, a candle. We stay off until you switch us on.",
  ];
  let next = 0;
  const tip = () => { say(tips[next], [["Next tip", tip], ["Thanks, that's enough", () => say()], ["Hide the assistant", hide]], true); next = (next + 1) % tips.length; };

  function say(text, answers = [], plain = false) {
    balloon.replaceChildren();
    balloon.hidden = !text;
    if (!text) return;
    const p = document.createElement("p");
    p.textContent = text;
    if (plain) p.className = "plain";
    balloon.append(p, ...answers.map(([label, to]) => {
      const el = document.createElement(typeof to === "string" ? "a" : "button");
      el.textContent = label;
      if (typeof to === "string") el.href = to; else { el.type = "button"; el.addEventListener("click", to); }
      return el;
    }));
  }
  function hop() { assistant.classList.remove("hop"); void assistant.offsetWidth; assistant.classList.add("hop"); }
  function show() { assistant.hidden = false; store.set("homage97", "on"); hop(); }
  function hide() { assistant.hidden = true; store.set("homage97", "off"); }

  $("[data-poke]").addEventListener("click", () => { hop(); tip(); });
  const acts = { show: () => { show(); hello(); }, hide, tip: () => { show(); tip(); } };
  document.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => acts[b.dataset.act]()));

  // menus close with a click elsewhere, with Escape and after a choice
  const closeMenus = () => document.querySelectorAll(".menus [open]").forEach((d) => { d.open = false; });
  document.addEventListener("click", (e) => { if (!e.target.closest(".menus summary")) closeMenus(); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = $(".menus [open] summary");
    if (open) { closeMenus(); open.focus(); } else say();
  });

  // the toolbar formats the letter
  $("[data-font]").addEventListener("change", (e) => {
    letter.style.fontFamily = e.target.value;
    if (e.target.value.includes("Comic")) say("A bold choice. Everybody will read it.", [["Thanks", () => say()]], true);
  });
  $("[data-size]").addEventListener("change", (e) => { letter.style.fontSize = `${Math.round(e.target.value * 17 / 12)}px`; });
  const looks = { bold: ["fontWeight", "bold"], italic: ["fontStyle", "italic"], underline: ["textDecoration", "underline"] };
  document.querySelectorAll("[data-mark]").forEach((b) => b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true", [key, value] = looks[b.dataset.mark];
    b.setAttribute("aria-pressed", on);
    letter.style[key] = on ? value : "";
  }));

  // the moment it has been waiting for
  const seen = new Set();
  const once = (key, text, answers) => { if (seen.has(key) || assistant.hidden) return; seen.add(key); hop(); say(text, answers); };
  yours.addEventListener("input", () => {
    const text = yours.innerText, lines = text.replace(/\n$/, "").split("\n");
    $("[data-pos]").textContent = `Ln ${lines.length}  Col ${lines.at(-1).length + 1}`;
    if (/\b(dear|hello|hi|liebe[rs]?|hallo)\b/i.test(text)) once("letter", "It looks like you're writing a letter. Would you like help?", [
      ["Yes. I have waited 30 years for this", () => { say("Start with \"Dear\". You did that already. You are good at this.", [["Thanks", () => say()]], true); hop(); }], ["Just type the letter without help", () => say()]]);
    if (/\b(print|var|class)\b|[{};]/.test(text)) once("code", "It looks like you're writing a program. You will want a compiler.", [["Download fire", "download.html"], ["First steps", "docs/start/first-steps.html"], quiet]);
  });

  // the eyes follow the pointer
  const pupils = $(".pupils");
  addEventListener("pointermove", (e) => {
    const r = pupils.ownerSVGElement.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 120) * 5;
    pupils.style.transform = `translate(${dx / d * k}px, ${dy / d * k}px)`;
  }, { passive: true });

  if (store.get("homage97") !== "off") { assistant.hidden = false; say(); setTimeout(() => { if (balloon.hidden && !assistant.hidden) { hop(); greet(); } }, 900); }
})();
