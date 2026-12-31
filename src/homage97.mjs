// The home page for the 30th birthday of Office 97 (released to manufacturing on 19 November 1996, available
// from 16 January 1997). It takes the place of index.html until `homage.until` (src/site.config.mjs); the usual
// home page is home.html meanwhile. To remove it: this file, assets/homage97.*, `homage` and its lines in build.mjs.
// Everything is drawn here; nothing is taken from Microsoft.
import fs from "node:fs";
import { site } from "./site.config.mjs";
import { esc } from "./templates.mjs";

const read = (f) => fs.readFileSync(new URL(`./snippets/${f}`, import.meta.url), "utf8").trimEnd();

// small toolbar pictures, 16 x 16
const pic = (d) => `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">${d}</svg>`;
const PICS = {
  page: pic('<path d="M3.5 1.5h6l3 3v10h-9z" fill="#fff" stroke="#000"/><path d="M9.5 1.500v3h3" fill="none" stroke="#000"/>'),
  book: pic('<path d="M1.5 3.500h5l1.5 1 1.5-1h5v9h-5l-1.5 1-1.5-1h-5z" fill="#ffe680" stroke="#000"/><path d="M8 4.500v9" stroke="#000"/>'),
  disk: pic('<path d="M1.5 1.500h13v13h-11l-2-2z" fill="#4a4ab8" stroke="#000"/><path d="M4 2h8v5H4z" fill="#fff"/><path d="M5 10h6v4H5z" fill="#c0c0c0"/><path d="M6 11h2v3H6z" fill="#000"/>'),
  news: pic('<path d="M1.5 3.500h13v10h-13z" fill="#fff" stroke="#000"/><path d="M3 5.500h10M3 8h4M3 10h4M3 12h4" stroke="#000"/><path d="M8.5 7.500h4v4h-4z" fill="#ff4070" stroke="#000"/>'),
  home: pic('<path d="M3.5 7.500v7h9v-7" fill="#fff" stroke="#000"/><path d="M1 8l7-6 7 6z" fill="#ff4070" stroke="#000"/><path d="M7 10h2.500v4H7z" fill="#7a10b8"/>'),
  bug: pic('<path d="M2 5l3 2M14 5l-3 2M1 9.500h4M15 9.500h-4M2 14l3-2M14 14l-3-2" stroke="#000"/><ellipse cx="8" cy="9.5" rx="3.5" ry="4.5" fill="#d02020" stroke="#000"/><circle cx="8" cy="4" r="2" fill="#000"/>'),
};

// Sparky, spark's assistant, in costume: a wire bent into a paper clip, with a flame on top
const figure = `<svg class="clip" viewBox="0 0 120 170" width="120" height="170" aria-hidden="true">
  <defs>
    <linearGradient id="wire" x1="0" y1="1" x2=".5" y2="0"><stop offset="0" stop-color="#7a10b8"/><stop offset=".4" stop-color="#ff4070"/><stop offset="1" stop-color="#f8a820"/></linearGradient>
  </defs>
  <ellipse cx="60" cy="163" rx="34" ry="5" fill="#000" opacity=".18"/>
  <g class="body">
    <g class="flame"><path d="M61 0c4 13 17 17 14 31-2 9-9 12-15 12s-14-4-15-13c-1-11 13-15 16-30z" fill="#e8562a"/><path d="M60 17c2 7 9 10 7 17-1 5-4 7-7 7s-7-2-7-7c0-6 6-9 7-17z" fill="#ffd45c"/></g>
    <path d="M76 66v62a16 16 0 0 1-32 0V62a25 25 0 0 1 50 0v66a33 33 0 0 1-66 0V74" fill="none" stroke="#3a0a4a" stroke-width="10" stroke-linecap="round"/>
    <path d="M76 66v62a16 16 0 0 1-32 0V62a25 25 0 0 1 50 0v66a33 33 0 0 1-66 0V74" fill="none" stroke="url(#wire)" stroke-width="7" stroke-linecap="round"/>
    <g class="eyes"><ellipse cx="46" cy="82" rx="12" ry="14" fill="#fff" stroke="#3a0a4a" stroke-width="2"/><ellipse cx="77" cy="82" rx="12" ry="14" fill="#fff" stroke="#3a0a4a" stroke-width="2"/>
      <g class="pupils"><circle cx="46" cy="83" r="6" fill="#2a2a2a"/><circle cx="77" cy="83" r="6" fill="#2a2a2a"/><circle cx="48" cy="80.5" r="2" fill="#fff"/><circle cx="79" cy="80.5" r="2" fill="#fff"/></g></g>
    <path d="M52 106q9 8 19 0" fill="none" stroke="#3a0a4a" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`;

const menu = (label, items) => `<details name="menu"><summary>${label}</summary><div class="drop">${items.join("")}</div></details>`;
const link = (href, text) => `<a href="${href}">${text}</a>`;
const act = (name, text) => `<button type="button" data-act="${name}">${text}</button>`;
const tool = (href, picture, title) => `<a class="tool" href="${href}" title="${title}" aria-label="${title}">${PICS[picture]}</a>`;
const mark = (cmd, html, title) => `<button class="tool" type="button" data-mark="${cmd}" aria-pressed="false" title="${title}" aria-label="${title}">${html}</button>`;

export function homage97({ version, news }) {
  const latest = news[0];
  const description = "Office 97 turns 30, and the home page of the fire language dresses up for it.";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>fire: it looks like you're visiting a language</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#000080">
<meta property="og:title" content="fire: it looks like you're visiting a language">
<meta property="og:description" content="${description}">
<meta property="og:image" content="assets/banner.png">
<link rel="icon" href="assets/logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/homage97.css">
<script>/* links to a section of the usual home page */ if (location.hash.length > 1 && location.hash !== "#page") location.replace("home.html" + location.hash)</script>
</head>
<body>
<div class="app">
  <header>
    <div class="title"><img src="assets/logo.svg" alt="" width="12" height="16"><span>fire - Letter1</span>
      <a class="close" href="home.html" title="Close: to the usual home page" aria-label="Close: to the usual home page">×</a></div>
    <nav class="menus" aria-label="Menu">
      ${menu("File", [link("download.html", "Download fire..."), link("docs/start/first-steps.html", "First steps"), link("home.html", "Close")])}
      ${menu("View", [link("home.html", "Usual home page"), link("explore.html", "Screenshots and targets"), link("news.html", "News")])}
      ${menu("Tools", [link(site.repoUrl, "Source on GitHub"), link(site.bugUrl, "Report a bug")])}
      ${menu("Help", [link("docs/index.html", "Contents and index"), act("show", "Show the assistant"), act("hide", "Hide the assistant"), act("tip", "Tip of the day")])}
    </nav>
    <div class="bar">
      ${tool("docs/start/first-steps.html", "page", "First steps")}${tool("docs/index.html", "book", "Docs")}${tool("download.html", "disk", "Download")}
      <i></i>${tool("news.html", "news", "News")}${tool("home.html", "home", "Usual home page")}${tool(site.bugUrl, "bug", "Report a bug")}
      <span class="format"><i></i>
        <select data-font aria-label="Font of the letter"><option value="">Times New Roman</option><option value="Arial, Helvetica, sans-serif">Arial</option><option value="'Comic Sans MS', 'Comic Neue', cursive">Comic Sans MS</option><option value="'Courier New', monospace">Courier New</option></select>
        <select data-size aria-label="Size of the letter"><option>10</option><option selected>12</option><option>14</option><option>18</option></select>
        ${mark("bold", "<b>B</b>", "Bold")}${mark("italic", "<i class='it'>I</i>", "Italic")}${mark("underline", "<u>U</u>", "Underline")}
      </span>
    </div>
  </header>
  <main class="desk" id="page">
    <article class="paper">
      <h1><span class="sr">Happy 30th, Office 97</span>
        <svg viewBox="0 0 640 190" aria-hidden="true"><defs>
          <linearGradient id="art" x1="0" x2="1"><stop offset="0" stop-color="#7a10b8"/><stop offset=".35" stop-color="#c41ac4"/><stop offset=".65" stop-color="#ff4070"/><stop offset="1" stop-color="#f8a820"/></linearGradient>
          <path id="arc" d="M20 150Q320 20 620 150"/></defs>
          <g font-family="Impact, 'Arial Black', 'Arial Narrow', sans-serif" font-size="68" text-anchor="middle">
            <text fill="#b9b3c4" transform="translate(7 9)"><textPath href="#arc" startOffset="50%" textLength="600" lengthAdjust="spacingAndGlyphs">Happy 30th, Office 97</textPath></text>
            <text fill="url(#art)" stroke="#3a0a4a" stroke-width="1.5"><textPath href="#arc" startOffset="50%" textLength="600" lengthAdjust="spacingAndGlyphs">Happy 30th, Office 97</textPath></text>
          </g></svg></h1>
      <div class="letter" data-letter>
        <p>Dear visitor,</p>
        <p>On 19 November 1996 Office 97 went off to manufacturing, and on 16 January 1997 you could buy it. Out of the box came a paper clip with eyes. Its name was Clippit, everybody said Clippy, and it had a feeling that you were writing a letter.</p>
        <p>We are writing one. Until the birthday is over, this is the home page of <b>fire</b>, a programming language with its own compiler, IDE and package manager. The <a href="home.html">usual home page</a> is still there.</p>
        <nav class="icons" aria-label="Start here">
          <a href="download.html">${PICS.disk}<span><b>Download</b><small>${esc(version)}, free and open source</small></span></a>
          <a href="news.html">${PICS.news}<span><b>News</b><small>${esc(latest ? latest.title : "What changed lately")}</small></span></a>
          <a href="docs/index.html">${PICS.book}<span><b>Docs</b><small>First steps and the whole language</small></span></a>
        </nav>
        <h2>Thirty years of helping</h2>
        <div class="scroll" tabindex="0" role="region" aria-label="Office 97 and fire compared"><table>
          <thead><tr><td></td><th scope="col">Office 97</th><th scope="col">fire</th></tr></thead>
          <tbody>
            <tr><th scope="row">The assistant</th><td>is there before you ask</td><td>is off until you switch it on</td></tr>
            <tr><th scope="row">It knows</th><td>the help files</td><td>the docs and your code, with a language model on your own computer</td></tr>
            <tr><th scope="row">It thinks</th><td>you are writing a letter</td><td>you are missing a bracket</td></tr>
            <tr><th scope="row">Runs on</th><td>Windows 95 and NT</td><td>Windows and Linux, and builds for the browser, DOS and 16 bit Windows, too</td></tr>
          </tbody>
        </table></div>
        <h2>A formula without a spreadsheet</h2>
        <p>In fire a number knows its unit. This is a complete program, and below it is what it prints:</p>
        <pre tabindex="0">${esc(read("hero.fire"))}</pre>
        <pre class="out" tabindex="0">${esc(read("hero.out"))}</pre>
        <p>There is more where that came from: <a href="home.html#ownership">owners instead of a garbage collector</a>, windows in <a class="typo" href="docs/ui/index.html">fxml</a>, and circuits in <a class="typo" href="docs/circuits/index.html">biscuit</a> files. The spell checker has been informed.</p>
        <h2>Your turn</h2>
        <p id="yours">Go on, write something. Nothing leaves this page.</p>
        <div class="yours" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="yours" spellcheck="false" data-yours></div>
        <p>Yours sincerely,<br>fire</p>
        <p class="ps">PS: The branch we have been working on lately happens to be called <code>clippy</code>.</p>
      </div>
      <footer>A birthday card from fans. fire has nothing to do with Microsoft; Office, Word and Windows are its trademarks. All pictures here are our own.
        <br>fire · ${esc(site.license)} licensed · © ${new Date().getFullYear()} ${esc(site.author)} · <a href="${site.repoUrl}">GitHub</a></footer>
    </article>
  </main>
  <div class="status" aria-hidden="true"><span>Page 1</span><span>Sec 1</span><span>1/1</span><span data-pos>Ln 1&nbsp;&nbsp;Col 1</span><span class="off">REC</span><span class="off">TRK</span><span class="off">EXT</span><span class="off">OVR</span></div>
</div>
<aside class="assistant" data-assistant aria-label="Assistant" hidden>
  <div class="balloon" data-balloon aria-live="polite"></div>
  <button class="figure" type="button" data-poke aria-label="Poke the assistant">${figure}</button>
</aside>
<script src="assets/homage97.js" defer></script>
</body>
</html>
`;
}
