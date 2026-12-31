// The page before the home page while Office 97 has its 30th birthday (released to manufacturing on 19 November 1996,
// available from 16 January 1997): its paper clip sits at a campfire and roasts documents. Satire; everything is drawn
// here (assets/campfire.js), nothing is taken from Microsoft. It is index.html until `homage.until`
// (src/site.config.mjs), the home page is home.html meanwhile.
import { layout, icon } from "./templates.mjs";

export function campfire() {
  const body = `
<script>/* links to a section of the home page */ if (location.hash.length > 1 && location.hash !== "#main") location.replace("home.html" + location.hash)</script>
<section class="camp" data-camp>
  <canvas role="img" aria-label="At night, a paper clip with eyes and a small flame on its head sits at a campfire. It spears documents from a heap with a stick and roasts them, one after the other."></canvas>
  <div class="camp-copy">
    <h1>30 years of <em>helping</em>.</h1>
    <p>Office 97 turns 30, and so does its paper clip. It looks like it found a new home.</p>
    <div class="camp-actions">
      <a class="btn btn-primary" href="home.html">Continue to fire ${icon("arrow")}</a>
      <label class="btn btn-ghost" tabindex="0" data-own hidden>Bring your own file<input type="file" tabindex="-1" data-file></label>
    </div>
  </div>
  <p class="camp-bubble" data-bubble aria-hidden="true" hidden></p>
  <div class="camp-foot">
    <p>Satire. fire has nothing to do with Microsoft, and the drawings are our own. No file is read or uploaded: a file of yours only lends its name.</p>
    <span data-count aria-hidden="true"></span>
    <button type="button" data-pause aria-pressed="false" hidden>Pause</button>
  </div>
</section>`;
  return layout({
    out: "index.html", title: "fire: 30 years of helping", bodyClass: "page-camp", body,
    description: "Office 97 turns 30. Its paper clip has found a new home.",
    head: `<link rel="stylesheet" href="assets/campfire.css">\n<script src="assets/campfire.js" defer></script>`,
  });
}
