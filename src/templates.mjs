import path from "node:path";
import hljs from "highlight.js";
import fs from "node:fs";
import { site, nav, toolchain, hero, chapters, alsoInside, crossSection, sparkSection, simulationSection, circuitSection, newsOnHome, pitch, whyFire, platforms, platformFootnote, honest, buildWhat, targets, screenshots } from "./site.config.mjs";
import { biscuitSvg } from "./biscuit.mjs";

export const esc = (s = "") => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// relative link from one output file to another (keeps the site host-agnostic)
export const rel = (from, to) => {
  const r = path.posix.relative(path.posix.dirname(from), to);
  return r || path.posix.basename(to);
};
const root = (out) => (out.includes("/") ? "../".repeat(out.split("/").length - 1) : "");

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const fmtSize = (b) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} kB`);

const ICONS = {
  units: '<path d="M3 17h18M6 17v-3M10 17v-5M14 17v-3M18 17v-5"/>',
  own: '<circle cx="12" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M11 8.2 7 15.8M13 8.2l4 7.6"/>',
  threads: '<path d="M4 6h10a4 4 0 0 1 0 8H8M4 18h16"/><path d="m11 11-3 3 3 3"/>',
  native: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  embed: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
  devices: '<rect x="3" y="7" width="13" height="10" rx="1.5"/><path d="M16 10h3l2 2-2 2h-3M7 17v3M12 17v3"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  download: '<path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/>',
  windows: '<path d="M3 5.5 10.5 4.5v7H3zM12 4.3 21 3v8.5h-9zM3 12.5h7.5v7L3 18.5zM12 12.5h9V21l-9-1.3z"/>',
  linux: '<path d="M12 3c-2.2 0-3.5 1.8-3.5 4.5 0 1.6-.4 2.6-1.5 4S5 14.6 5 16.5C5 19 7 21 12 21s7-2 7-4.5c0-1.9-.9-3.6-2-5s-1.5-2.4-1.5-4C15.5 4.8 14.2 3 12 3z"/><circle cx="10.5" cy="8" r=".6"/><circle cx="13.5" cy="8" r=".6"/>',
  macos: '<path d="M16.5 12.6c0-2.6 2.1-3.5 2.2-3.6a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9A5 5 0 0 0 3.4 9.6c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5s1.7-.8 3.3-.8 2 .8 3.4.8 2.2-1.3 3-2.5a10.5 10.5 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.4-4.4zM14 5.2A4.2 4.2 0 0 0 15 2a4.4 4.4 0 0 0-2.9 1.5 4.1 4.1 0 0 0-1 3.1A3.6 3.6 0 0 0 14 5.2z"/>',
  file: '<path d="M14 3H6v18h12V7zM14 3v4h4"/>',
  news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2h-1M7.5 9h6M7.5 12.5h6M7.5 16h4"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  bug: '<path d="M8 8V6a4 4 0 0 1 8 0v2"/><rect x="7" y="8" width="10" height="12" rx="5"/><path d="M12 12v8M3 13h4M17 13h4M4 19l3-2M20 19l-3-2M4 7l3 2M20 7l-3 2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  desktop: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M3 8h18"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="m7 9 3 3-3 3M12 15h5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
  cube: '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
  wave: '<path d="M2 12h3l2-6 3 12 3-9 2 6 2-3h5"/>',
  floppy: '<path d="M4 4h13l3 3v13H4z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
};
export const icon = (name, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] ?? ""}</svg>`;

// ---------------------------------------------------------------- layout
let homeHref = "index.html";
export const setHome = (href) => { homeHref = href; };

export function layout({ out, title, description = site.tagline, body, active = "", bodyClass = "", rootPrefix, head = "" }) {
  const r = rootPrefix ?? root(out);
  const links = nav.map((n) => {
    const on = active && n.href.startsWith(active);
    return `<a href="${r}${n.href}"${on ? ' aria-current="page"' : ""}>${n.label}</a>`;
  }).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#16131c">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${r}assets/banner.png">
<link rel="icon" href="${r}assets/logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="${r}assets/style.css">${head && `\n${head}`}
<script>try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
</head>
<body class="${bodyClass}" data-root="${r}">
<a class="skip" href="#main">Skip to content</a>
<header class="topbar">
  <div class="topbar-inner">
    <a class="brand" href="${r}${homeHref}"><img src="${r}assets/logo.svg" alt="" width="18" height="24"><span>fire</span></a>
    <nav class="mainnav" id="mainnav">${links}</nav>
    <div class="topbar-tools">
      <button class="search-btn" type="button" data-search-open aria-label="Search docs">${icon("search")}<span>Search</span><kbd>/</kbd></button>
      <a class="bug-btn" href="${site.bugUrl}" title="Report a bug on GitHub">${icon("bug")}<span>Report bug</span></a>
      <button class="theme-btn" type="button" data-theme-toggle aria-label="Toggle colour theme"><span class="sun">☀</span><span class="moon">☾</span></button>
      <a class="gh" href="${site.repoUrl}" aria-label="fire on GitHub">${icon("github")}</a>
      <button class="menu-btn" type="button" data-menu aria-label="Menu" aria-controls="mainnav" aria-expanded="false">${icon("menu")}</button>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand"><img src="${r}assets/logo.svg" alt="" width="15" height="20"> fire · ${site.license} licensed · © ${new Date().getFullYear()} ${esc(site.author)}</div>
    <nav>
      <a href="${r}docs/index.html">Docs</a>
      <a href="${r}download.html">Download</a>
      <a href="${site.repoUrl}">GitHub</a>
      <a href="${r}news.html">News</a>
      <a href="${site.repoUrl}/issues">Issues</a>
    </nav>
  </div>
</footer>
<dialog class="search" id="search">
  <form method="dialog" class="search-box">
    ${icon("search")}<input type="search" placeholder="Search the docs…" autocomplete="off" aria-label="Search the docs" data-search-input>
    <button class="search-close" value="close" aria-label="Close">Esc</button>
  </form>
  <ul class="search-results" data-search-results></ul>
</dialog>
<script src="${r}assets/main.js" defer></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------- home
// keywords of fire that C# does not have; only plain code text is touched, not strings or comments
const FIRE_KEYWORDS = /\b(take|taking|handover|sync|defined|trust|record|actor|func|until|fire(?= with\b)|changed|changing|silence|process(?= \w)|leave|terminate|delete|unit|prefixed|unprefixed|coerce|probe|selector|destruct|construct)\b/g;
export function fireKeywords(html) {
  let depth = 0;
  // a unit belongs to its number: 42km, 5min
  html = html.replace(/(<span class="hljs-number">[^<]*)<\/span>([a-zµΩ]+\d?)/gi, "$1$2</span>");
  return html.split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith("</")) { depth--; return part; }
    if (part.startsWith("<")) { depth++; return part; }
    return depth ? part : part
      .replace(/\bfire(?=\s+(?:taking\b|\{|[A-Z]\w*\())/g, "\u0000fire\u0001")
      .replace(FIRE_KEYWORDS, '<span class="hljs-keyword">$1</span>')
      .replace(/\u0000fire\u0001/g, '<span class="hljs-keyword">fire</span>');
  }).join("");
}

const flame = (title) => esc(title).replace(/\{(.+?)\}/, "<em>$1</em>");
const highlight = (code, language = "csharp") => {
  const html = hljs.highlight(code, { language }).value;
  return language === "csharp" ? fireKeywords(html) : html;
};
const windowBar = (file) => `<div class="window-bar"><span></span><span></span><span></span><em>${esc(file)}</em></div>`;

// a program of src/snippets with what it prints
const SNIPPETS = new URL("./snippets/", import.meta.url);
function program(name) {
  const read = (ext) => fs.readFileSync(new URL(name + ext, SNIPPETS), "utf8").trimEnd();
  return `<div class="window">${windowBar(`${name}.fire`)}
    <pre tabindex="0"><code class="hljs">${highlight(read(".fire"))}</code></pre>
    <div class="output"><span>Output</span><pre tabindex="0">${esc(read(".out"))}</pre></div>
  </div>`;
}

// the news as a timeline; `full` shows the whole text (news page), otherwise the teaser
export function newsList(entries, { full = false, out = "index.html" } = {}) {
  const newsUrl = rel(out, "news.html");
  return `<ol class="news-list">${entries.map((n) => `
    <li class="news-item" id="${esc(n.slug)}">
      <time datetime="${n.date}">${fmtDate(n.date)}</time>
      <article>
        ${n.tag ? `<span class="news-tag">${esc(n.tag)}</span>` : ""}
        <h3>${full ? "" : `<a href="${newsUrl}#${esc(n.slug)}">`}${esc(n.title)}${full ? "" : "</a>"}</h3>
        ${full ? `<div class="prose news-body">${n.html}</div>` : `<p>${esc(n.teaser)}</p>`}
      </article>
    </li>`).join("")}
  </ol>`;
}

export function home({ version, news, fireRoot }) {
  const out = "index.html";
  const latest = news[0];
  const entries = [
    { href: "download.html", icon: "download", title: "Download", text: `${version}, free and open source`, main: true },
    { href: "news.html", icon: "news", title: "News", text: latest ? latest.title : "What changed lately" },
    { href: "docs/index.html", icon: "book", title: "Docs", text: "First steps and the whole language" },
  ];
  const shot = (file) => `assets/shots/${path.basename(file)}`;
  const has = (file) => fs.existsSync(path.join(fireRoot, file));
  const shots = sparkSection.shots.filter(has);
  const circuit = has(circuitSection.biscuit) ? biscuitSvg(fs.readFileSync(path.join(fireRoot, circuitSection.biscuit), "utf8")) : "";
  const body = `
<section class="hero">
  <canvas class="hero-fire" data-fire aria-hidden="true"></canvas>
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-copy">
        <h1>${flame(hero.title)}</h1>
        <p class="lead">${esc(hero.text)}</p>
      </div>
      <div class="hero-code">${program(hero.code)}</div>
    </div>
    <nav class="entries" aria-label="Start here">${entries.map((e) => `
      <a class="entry${e.main ? " entry-main" : ""}" href="${e.href}">${icon(e.icon)}<span><strong>${e.title}</strong><small>${esc(e.text)}</small></span></a>`).join("")}
    </nav>
  </div>
</section>

<section class="tour" id="language" aria-label="The language">
  <div class="wrap tour-grid">
    <nav class="tour-nav" aria-label="Features of the language" data-tour>
      <ul>${chapters.map((c) => `<li><a href="#${c.id}">${esc(c.nav)}</a></li>`).join("")}</ul>
    </nav>
    <div class="chapters">
      <header class="section-head">
        <h2>Looks like C#. Behaves like {fire}.</h2>
        <p>Some things are designed differently on purpose. Every program below is complete, and the output is what it really prints.</p>
      </header>
      ${chapters.map((c) => `
      <article class="chapter" id="${c.id}">
        <div class="chapter-text">
          <h3>${flame(c.title)}</h3>
          <p>${esc(c.text)}</p>
          <a class="text-link" href="${c.docs}">More about ${esc(c.nav.toLowerCase())} ${icon("arrow")}</a>
        </div>
        ${program(c.code)}
      </article>`).join("")}
      <div class="also">
        <h3>Also in the language</h3>
        <ul>${alsoInside.map((a) => `<li><a href="${a.docs}"><strong>${esc(a.name)}</strong> ${esc(a.text)}</a></li>`).join("")}</ul>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt" id="cross">
  <div class="wrap split">
    <div>
      <h2>${flame(crossSection.title)}</h2>
      <p>${esc(crossSection.text)}</p>
      <ul class="platform-list" aria-label="Platforms">${platforms.map((p) => `<li>${esc(p.name)}${p.star ? "<sup>*</sup>" : ""}</li>`).join("")}</ul>
      <p class="footnote">${esc(platformFootnote)}</p>
    </div>
    <div class="window">${windowBar(crossSection.file)}
      <pre tabindex="0"><code class="hljs">${highlight(crossSection.code, "bash")}</code></pre>
    </div>
  </div>
</section>

<section class="section" id="spark">
  <div class="wrap">
    <header class="section-head">
      <h2>${flame(sparkSection.title)}</h2>
      <p>${esc(sparkSection.text)}</p>
    </header>
    <div class="spark-shots">${shots.map((f) => `
      <a href="explore.html#screenshots"><img src="${shot(f)}" alt="${esc(shotAlt(f))}" loading="lazy" width="1600" height="1000"></a>`).join("")}
    </div>
  </div>
</section>

${has(simulationSection.shot) ? `<section class="section section-alt" id="simulation">
  <div class="wrap split">
    <div>
      <h2>${flame(simulationSection.title)}</h2>
      <p>${esc(simulationSection.text)}</p>
      <a class="text-link" href="${simulationSection.docs}">More about the simulation ${icon("arrow")}</a>
    </div>
    <a class="shot-link" href="explore.html#screenshots"><img src="${shot(simulationSection.shot)}" alt="${esc(simulationSection.alt)}" loading="lazy" width="1300" height="880"></a>
  </div>
</section>` : ""}

<section class="section" id="circuits">
  <div class="wrap split">
    <div>
      <h2>${flame(circuitSection.title)}</h2>
      <p>${esc(circuitSection.text)}</p>
      <a class="text-link" href="${circuitSection.docs}">More about circuits ${icon("arrow")}</a>
    </div>
    <div class="stack">
      ${circuit ? `<div class="window">${windowBar(path.basename(circuitSection.biscuit))}<div class="inset-body">${circuit}</div></div>` : ""}
      <div class="window">${windowBar(circuitSection.file)}
        <pre tabindex="0"><code class="hljs">${highlight(circuitSection.code)}</code></pre>
      </div>
    </div>
  </div>
</section>

<section class="section news" id="news">
  <div class="wrap news-grid">
    <header class="section-head news-head">
      <h2>What changed lately.</h2>
      <p>fire moves fast right now. The details are in the commits and the docs.</p>
      <a class="btn btn-ghost" href="news.html">All news ${icon("arrow")}</a>
    </header>
    ${news.length ? newsList(news.slice(0, newsOnHome)) : `<p class="muted">No news yet.</p>`}
  </div>
</section>

<section class="honest-band">
  <div class="wrap">
    <div class="honest">
      <h2>${esc(honest.title)}</h2>
      <p>${esc(honest.text)}</p>
    </div>
  </div>
</section>`.replace("Behaves like {fire}.", "Behaves like <em>fire</em>.");
  return layout({ out, title: "fire: a language with its very own character", body, bodyClass: "page-home" });
}

const shotAlt = (file) => { const s = screenshots.find((x) => x.file === file); return s ? `spark: ${s.title}. ${s.text}` : "spark"; };

export function explore({ version, screenshots }) {
  const out = "explore.html";
  const shots = screenshots.map((s, i) => `
      <figure class="shot${i === 0 ? " shot-wide" : ""}">
        <button type="button" class="shot-btn" data-lightbox="${i}">
          <img src="assets/shots/${path.basename(s.file)}" alt="${esc(s.title)}" loading="lazy" width="1600" height="1000">
        </button>
        <figcaption><strong>${esc(s.title)}</strong> ${esc(s.text)}</figcaption>
      </figure>`).join("");

  const body = `
<section class="page-head">
  <div class="wrap">
    <p class="eyebrow">Explore</p>
    <h1>Build what you <em>want</em>.</h1>
    <p class="lead">A language, its compiler, an IDE and a package manager — made to work together, from a script on your desktop to a web server, a DOS game or a binary on an ESP32*.</p>
  </div>
</section>

<section class="section section-tight" id="build">
  <div class="wrap">
    <div class="features build-grid">
      ${buildWhat.map((b) => `
      <article class="feature">
        <div class="feature-icon">${icon(b.icon)}</div>
        <h3>${esc(b.title)}</h3>
        <p>${esc(b.text)}</p>
        <p class="imports">${(b.imports ?? []).map((i) => `<code>#import "${esc(i)}"</code>`).concat((b.chips ?? []).map((c) => `<code>${esc(c)}</code>`)).join(" ")}</p>
      </article>`).join("")}
    </div>
  </div>
</section>


<section class="toolchain">
  <div class="wrap toolchain-grid">
    ${toolchain.map((t) => `
    <div class="tool">
      <div class="tool-name">${esc(t.name)}</div>
      <div class="tool-role">${esc(t.role)}</div>
      <p>${esc(t.text)}</p>
    </div>`).join("")}
  </div>
</section>

<section class="section" id="why">
  <div class="wrap">
    <header class="section-head">
      <h2>${flame(pitch.title)}</h2>
      <p>${esc(pitch.text)}</p>
    </header>
    <div class="features why-grid">
      ${whyFire.map((w) => `
      <article class="feature why-card">
        <div class="feature-icon">${icon(w.icon)}</div>
        <p class="why-problem">${esc(w.problem)}</p>
        <h3>${esc(w.title)}</h3>
        <p>${esc(w.text)}</p>
      </article>`).join("")}
    </div>
  </div>
</section>

<section class="section section-alt" id="targets">
  <div class="wrap">
    <header class="section-head">
      <p class="eyebrow">Targets</p>
      <h2>One codebase, many targets.</h2>
      <p>The same program, built with <code>forge build -t &lt;target&gt;</code>. Where we have seen it run says the last column.</p>
    </header>
    <div class="table-wrap">
      <table class="targets">
        <thead><tr><th>Target</th><th>How</th><th>Seen running on</th></tr></thead>
        <tbody>${targets.map((t) => `
          <tr><td>${esc(t.name)}${t.tested === "*" ? "<sup>*</sup>" : ""}</td><td>${esc(t.how)}</td><td>${t.tested === "*" ? `<span class="muted">${esc(platformFootnote.replace(/^\* /, ""))}</span>` : esc(t.tested)}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section" id="screenshots">
  <div class="wrap">
    <header class="section-head">
      <p class="eyebrow">spark</p>
      <h2>A cute little VS-style IDE.</h2>
      <p>No setup marathon: install, open, F5. Debugger, designers, Markdown and pixel editors and a device panel in one window. spark is written in fire and built by forge.</p>
    </header>
    <div class="shots">${shots}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div>
      <p class="eyebrow">Documentation</p>
      <h2>Learn it by running it.</h2>
      <p>Every page of the language reference has examples that run as they are, plus a few exercises. Copy a block into spark and press F5.</p>
      <a class="btn btn-ghost" href="docs/index.html">Browse the docs ${icon("arrow")}</a>
    </div>
    <ol class="doc-teaser">
      <li><a href="docs/start/first-steps.html"><span>01</span>First steps</a></li>
      <li><a href="docs/language/05-units.html"><span>02</span>Units</a></li>
      <li><a href="docs/language/13-ownership.html"><span>03</span>Ownership</a></li>
      <li><a href="docs/language/15-threads-and-actors.html"><span>04</span>Threads and actors</a></li>
      <li><a href="docs/packages/script.html"><span>05</span>Scripts inside your program</a></li>
    </ol>
  </div>
</section>

<section class="cta-band">
  <div class="wrap cta-band-inner">
    <img src="assets/logo.svg" alt="" width="36" height="48">
    <div><h2>Just download it and have a look.</h2><p>Things went further than planned. 🔥 Young, honest about it, and moving fast.</p></div>
    <a class="btn btn-primary" href="download.html">${icon("download")} Download ${esc(version)}</a>
  </div>
</section>


<dialog class="lightbox" id="lightbox" aria-label="Screenshot">
  <button class="lb-close" type="button" data-lb-close aria-label="Close">×</button>
  <button class="lb-nav lb-prev" type="button" data-lb-prev aria-label="Previous">‹</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button class="lb-nav lb-next" type="button" data-lb-next aria-label="Next">›</button>
</dialog>`;
  return layout({ out, title: "Explore — fire", body, active: "explore" });
}

export function newsPage({ news }) {
  const out = "news.html";
  const body = `
<section class="page-head">
  <div class="wrap">
    <p class="eyebrow">News</p>
    <h1>What's new in fire</h1>
    <p class="lead">Changes to the language, spark and the packages, newest first. New releases are listed here automatically.</p>
  </div>
</section>
<section class="section section-tight">
  <div class="wrap news-page">
    ${news.length ? newsList(news, { full: true, out }) : `<p class="muted">No news yet.</p>`}
  </div>
</section>`;
  return layout({ out, title: "News — fire", body, active: "news" });
}

// ---------------------------------------------------------------- download
function platformOf(name) {
  const n = name.toLowerCase();
  if (/(win|\.exe$|\.msi$)/.test(n)) return "windows";
  if (/(mac|osx|darwin|\.dmg$|\.pkg$)/.test(n)) return "macos";
  if (/(linux|\.appimage$|\.deb$|\.rpm$|\.tar\.gz$)/.test(n)) return "linux";
  return "file";
}
const PLATFORM_LABEL = { windows: "Windows", macos: "macOS", linux: "Linux", file: "Other" };

export function download({ releases, version }) {
  const out = "download.html";
  const [latest, ...older] = releases;
  const releasesUrl = `${site.repoUrl}/releases`;

  const assetList = (r) => r.assets.length
    ? `<ul class="assets">${r.assets.map((a) => {
        const p = platformOf(a.name);
        return `<li><a href="${esc(a.browser_download_url)}">${icon(p)}<span class="asset-name">${esc(a.name)}</span><span class="asset-meta">${PLATFORM_LABEL[p]} · ${fmtSize(a.size)}</span>${icon("download")}</a></li>`;
      }).join("")}</ul>`
    : `<p class="muted">No binaries attached — see the release page.</p>`;

  const latestCard = latest ? `
    <article class="release release-latest">
      <header>
        <div><span class="badge">${latest.prerelease ? "Pre-release" : "Latest"}</span><h2>${esc(latest.name || latest.tag_name)}</h2></div>
        <time datetime="${latest.published_at}">${fmtDate(latest.published_at)}</time>
      </header>
      ${assetList(latest)}
      <a class="text-link" href="${esc(latest.html_url)}">Release notes on GitHub ${icon("arrow")}</a>
    </article>` : `
    <article class="release release-latest">
      <header><div><span class="badge">Latest</span><h2>${esc(version)}</h2></div></header>
      <p>Installers and archives are published as GitHub releases.</p>
      <div class="platforms">
        <span>${icon("windows")} Windows installer</span><span>${icon("linux")} Linux</span><span>${icon("macos")} macOS</span>
      </div>
      <a class="btn btn-primary" href="${releasesUrl}/latest">${icon("download")} Download ${esc(version)}</a>
    </article>`;

  const olderList = older.length ? `
    <h3 class="sub">Earlier releases</h3>
    <ul class="release-list">${older.map((r) => `
      <li><a href="${esc(r.html_url)}"><strong>${esc(r.name || r.tag_name)}</strong>${r.prerelease ? ' <span class="badge badge-dim">pre</span>' : ""}<time>${fmtDate(r.published_at)}</time></a></li>`).join("")}
    </ul>` : "";

  const body = `
<section class="page-head">
  <div class="wrap">
    <p class="eyebrow">Download</p>
    <h1>Get fire &amp; spark</h1>
  </div>
</section>
<section class="section section-tight">
  <div class="wrap download-grid">
    <div>
      ${latestCard}
      <p class="note">Native builds need a C/C++ toolchain. If none is installed, spark can install one for you on Windows.</p>
      ${olderList}
      <p class="muted all-releases"><a href="${releasesUrl}">All releases on GitHub</a></p>
    </div>
    <aside class="side-cards">
      <div class="card">
        <h3>Build from source</h3>
        <p>Needs a C compiler and make. On Windows, run build.bat with w64devkit instead.</p>
        <div class="code"><button class="copy" type="button">Copy</button><pre><code>git clone ${site.repoUrl}
cd fire
make   # everything into out/spark/</code></pre></div>
      </div>
      <div class="card card-warn">
        <h3>Heads-up</h3>
        <p>fire is young and changes quickly. Expect rough edges — and please report them.</p>
        <a class="text-link" href="${site.repoUrl}/issues">Open an issue ${icon("arrow")}</a>
      </div>
    </aside>
  </div>
</section>`;
  return layout({ out, title: "Download — fire", body, active: "download" });
}

// ---------------------------------------------------------------- docs
function sidebar(sections, current, out) {
  return `<nav class="docnav" aria-label="Documentation">
    ${sections.map((s) => `
    <details class="docnav-group" ${!current || current.section === s ? "open" : ""}>
      <summary>${esc(s.title)}</summary>
      <ul>${s.pages.map((p) => `<li><a href="${rel(out, p.out)}"${p === current ? ' aria-current="page"' : ""}>${esc(p.title)}</a></li>`).join("")}</ul>
    </details>`).join("")}
  </nav>`;
}

export function docPage({ page, body, toc, sections, prev, next, editUrl }) {
  const out = page.out;
  const tocHtml = toc.length > 1 ? `
    <aside class="toc" aria-label="On this page">
      <p class="toc-title">On this page</p>
      <ul>${toc.map((t) => `<li class="toc-${t.depth}"><a href="#${t.id}">${t.html}</a></li>`).join("")}</ul>
    </aside>` : "";
  const pager = `
    <nav class="pager">
      ${prev ? `<a class="pager-prev" href="${rel(out, prev.out)}"><span>Previous</span>${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a class="pager-next" href="${rel(out, next.out)}"><span>Next</span>${esc(next.title)}</a>` : "<span></span>"}
    </nav>`;
  const html = `
<div class="docs-layout">
  <button class="docnav-toggle" type="button" data-docnav>${icon("menu")} Menu</button>
  ${sidebar(sections, page, out)}
  <article class="prose">
    <p class="crumbs"><a href="${rel(out, "docs/index.html")}">Docs</a> / ${esc(page.section.title)}</p>
    ${body}
    <p class="edit"><a href="${editUrl}">${icon("github")} View this page on GitHub</a></p>
    ${pager}
  </article>
  ${tocHtml}
</div>`;
  return layout({ out, title: `${page.title} — fire docs`, body: html, active: "docs", bodyClass: "page-docs" });
}

export function docsIndex({ sections }) {
  const out = "docs/index.html";
  const body = `
<section class="page-head">
  <div class="wrap">
    <p class="eyebrow">Documentation</p>
    <h1>Learn fire</h1>
    <p class="lead">New here? Start with <a href="start/first-steps.html">First steps</a>, then work through the language reference.</p>
  </div>
</section>
<section class="section section-tight">
  <div class="wrap doc-sections">
    ${sections.map((s) => `
    <article class="doc-card">
      <h2>${esc(s.title)}</h2>
      <p>${esc(s.blurb ?? "")}</p>
      <ul>${s.pages.map((p) => `<li><a href="${rel(out, p.out)}">${esc(p.title)}</a></li>`).join("")}</ul>
    </article>`).join("")}
  </div>
</section>`;
  return layout({ out, title: "Docs — fire", body, active: "docs" });
}

export function notFound(base = "/") {
  const body = `
<section class="page-head center">
  <div class="wrap">
    <img src="${base}assets/logo.svg" alt="" width="54" height="72">
    <h1>404 — burnt down</h1>
    <p class="lead">This page doesn't exist (anymore).</p>
    <a class="btn btn-primary" href="${base}index.html">Back home</a>
  </div>
</section>`;
  // served for any missing path, so it links absolutely from the site root
  return layout({ out: "404.html", title: "Not found — fire", body, rootPrefix: base });
}
