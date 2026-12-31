// The campfire (src/campfire.mjs): one canvas. The world has its origin on the ground in the middle, y goes up into the
// negative, one unit is a pixel at scale 1. Heap on the left, the paper clip in the middle, the fire on the right.
(() => {
  const camp = document.querySelector("[data-camp]"), canvas = camp?.querySelector("canvas"), c = canvas?.getContext("2d");
  if (!c) return;
  const $ = (s) => camp.querySelector(s);
  const bubble = $("[data-bubble]"), copy = $(".camp-copy"), counter = $("[data-count]"), own = $("[data-own]"), input = $("[data-file]"), pause = $("[data-pause]"), foot = $(".camp-foot");
  const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k);

  // ---- the documents
  const KINDS = {
    word: { letter: "W", ext: ".doc", color: "#2f62c9", names: ["Letter1.doc", "final_FINAL_v7.doc", "Minutes.doc", "Dear Sir or Madam.doc", "Resume 1997.doc"],
      lines: ["It looks like you're writing a letter. Not anymore.", "Do you want to save the changes? Too late.", "Spelling and grammar check complete.", "Track changes: gone. All of them."] },
    excel: { letter: "X", ext: ".xls", color: "#1f8f50", names: ["Budget.xls", "Budget (2).xls", "Macros.xls", "Vacation plan.xls", "Database.xls"],
      lines: ["Good news: the budget is going up. In smoke.", "Hear the cells pop? Almost done.", "#REF! means it's crispy.", "A circular reference. Turn it slowly."] },
    power: { letter: "P", ext: ".ppt", color: "#d9552b", names: ["Synergy.ppt", "Kickoff.ppt", "Strategy 2000.ppt", "84 slides.ppt", "Q3 review.ppt"],
      lines: ["Next slide, please.", "84 slides. That lasts the whole evening.", "Watch this transition.", "Nobody will ask about slide 47."] },
    other: { letter: "?", ext: "", color: "#7a6b92", names: ["Unknown"], lines: ["I don't know this format. Smells good, though."] },
  };
  const KIND_OF = { doc: "word", docx: "word", dot: "word", rtf: "word", odt: "word", txt: "word", xls: "excel", xlsx: "excel", csv: "excel", ods: "excel", ppt: "power", pptx: "power", pps: "power", odp: "power" };
  const POKES = ["Would you like help with that? No? Then pass me the next one.", "Thirty years I asked. Nobody wanted help.", "Don't show me this tip again? Don't worry.", "I'm still helping. Tidying up counts."];
  const file = (kind = pick(["word", "excel", "power"]), name = pick(KINDS[kind].names)) => ({ kind, name, x: 0, y: 0, rot: 0, drop: 0, v: 0, turn: 0, toast: 0, burn: 0, jag: Array.from({ length: 9 }, () => rnd(-4, 4)) });
  const PILE = -232, FIRE = 192;
  let pile = [], lastKind = "";
  function heap() {
    for (let row = 0; row < 4; row++) for (let i = 0; i < 4 - row; i++) {
      let kind; do kind = pick(["word", "excel", "power"]); while (kind === lastKind); lastKind = kind;
      pile.push(Object.assign(file(kind), { x: PILE + (i - (3 - row) / 2) * 38 + rnd(-5, 5), y: -27 - row * 27, rot: rnd(-.45, .45), drop: 520 + pile.length * 70 }));
    }
  }

  // ---- what happens: one phase after the other
  let phase = "ready", at = 0, held = null, count = 0, said = 0, hop = 9, flare = 0, time = 0;
  const LONG = { ready: .7, stab: .16, hold: .2, carry: 1.15, roast: 3.6, burn: 1.5, done: .5, back: .9, refill: 2.2 };
  const L = 172, aim = (hx, hy, tx, ty) => { const a = Math.atan2(ty - hy, tx - hx); return a < 0 ? a + TAU : a; };
  const over = { hx: 46, hy: -96, a: TAU - .3 };
  function atPile(back) { // the stick with its tip `back` away from the uppermost document
    const f = pile.at(-1) ?? { x: PILE, y: -40 }, a = aim(-78, -92, f.x, f.y);
    return { hx: f.x - Math.cos(a) * (L + back), hy: f.y - Math.sin(a) * (L + back), a };
  }
  const between = (p, q, k, lift = 0) => ({ hx: mix(p.hx, q.hx, k), hy: mix(p.hy, q.hy, k) - Math.sin(k * Math.PI) * lift, a: mix(p.a, q.a, k) });
  let from = over;
  function pose() {
    const k = clamp(at / LONG[phase]);
    if (phase === "ready") return between(atPile(26), atPile(48), ease(k));
    if (phase === "stab") return between(atPile(48), atPile(-4), k * k);
    if (phase === "hold") return from;
    if (phase === "carry") return between(from, over, ease(k), 34);
    if (phase === "back") return between(over, atPile(26), ease(k), 34);
    if (phase === "refill") return { ...over, a: over.a - .5 * ease(clamp(k * 5)) };
    return { hx: over.hx, hy: over.hy + Math.sin(time * 2.3) * 2.5, a: over.a + Math.sin(time * 1.7) * .035 };
  }
  function go(next) {
    phase = next; at = 0;
    if (next === "hold") { from = atPile(-4); held = pile.pop(); held.drop = 0; held.swing = held.rot; }
    if (next === "roast") say(held.own ? `${held.name.length > 26 ? held.name.slice(0, 25) + "…" : held.name}? How would you like it done?` : pick(KINDS[held.kind].lines), LONG.roast + 1);
    if (next === "burn") flare = 1;
    if (next === "done") { held = null; count++; counter.textContent = `Documents helped: ${count}`; hop = 0; }
    if (next === "back" && !pile.length) { heap(); phase = "refill"; say("You have new mail.", 2); }
  }
  const NEXT = { ready: "stab", stab: "hold", hold: "carry", carry: "roast", roast: "burn", burn: "done", done: "back", back: "ready", refill: "back" };

  // ---- fire, sparks, and what is left of the documents
  let blobs = [], bits = [], blobDue = 0, sparkDue = 0;
  function crumble(f, tip) {
    const x = tip.x + rnd(-20, 20), y = tip.y + 30 - f.burn * 60;
    bits.push({ kind: "ash", x, y, vx: rnd(-14, 14), vy: rnd(-70, -30), life: rnd(1, 2), r: rnd(1.5, 3.5), rot: 0, vr: 0 });
    if (Math.random() < .5) return;
    if (f.kind === "excel") bits.push({ kind: "pop", x, y, vx: rnd(-130, 130), vy: rnd(-330, -190), g: 520, life: 1.6, r: rnd(5, 8), rot: rnd(0, 3), vr: rnd(-9, 9) });
    else if (f.kind === "power") bits.push({ kind: "star", x, y, vx: rnd(-110, 110), vy: rnd(-150, -40), life: 1.2, r: rnd(5, 11), rot: rnd(0, 3), vr: rnd(-6, 6), color: pick(["#ff4070", "#f8a820", "#c41ac4", "#8fd0ff"]) });
    else bits.push({ kind: "text", x, y, vx: rnd(-26, 26), vy: rnd(-95, -50), life: 2, r: rnd(11, 17), rot: rnd(-.4, .4), vr: rnd(-1, 1), text: pick([..."ABCabcRSTe&§¶?!"]) });
  }
  function step(dt) {
    time += dt; at += dt; hop += dt; flare = Math.max(0, flare - dt * .7);
    if (at >= LONG[phase]) go(NEXT[phase]);
    pile.forEach((f) => { if (f.drop > 0) { f.v += 1500 * dt; f.drop = Math.max(0, f.drop - f.v * dt); } });
    const p = pose(), tip = { x: p.hx + Math.cos(p.a) * L, y: p.hy + Math.sin(p.a) * L };
    if (held) {
      const vx = (tip.x - (held.px ?? tip.x)) / dt; held.px = tip.x;
      held.swing = mix(held.swing, clamp(-vx * .0016, -.9, .9) + (phase === "roast" ? Math.sin(time * 2.6) * .07 : 0), clamp(dt * 7));
      if (phase === "roast") { held.turn += dt * 1.75; held.toast = clamp(at / LONG.roast); if (Math.random() < dt * 9 * held.toast) bits.push({ kind: "smoke", x: tip.x + rnd(-12, 12), y: tip.y - 26, vx: rnd(-6, 6), vy: rnd(-42, -26), life: 2, r: rnd(4, 8), rot: 0, vr: 0 }); }
      if (phase === "burn") { held.turn = mix(held.turn, Math.round(held.turn / TAU) * TAU, clamp(dt * 6)); held.burn = clamp(at / (LONG.burn - .1)); for (let n = Math.random() < dt * 48 ? 1 : 0; n > 0; n--) crumble(held, tip); }
    }
    for (blobDue += dt * (62 + flare * 50); blobDue > 1; blobDue--) { const off = rnd(-1, 1), life = rnd(.55, .95) * (1 + flare * .3); blobs.push({ x: FIRE + off * 40, y: -12, off, vy: rnd(-150, -85) * (1.15 - Math.abs(off) * .5), life, max: life, r: rnd(15, 25) * (1.1 - Math.abs(off) * .35) }); }
    for (sparkDue += dt * (5 + flare * 45); sparkDue > 1; sparkDue--) bits.push({ kind: "spark", x: FIRE + rnd(-26, 26), y: rnd(-90, -40), vx: rnd(-26, 26), vy: rnd(-170, -80), life: rnd(.9, 2), r: rnd(1, 2.3), rot: 0, vr: 0 });
    blobs = blobs.filter((b) => { b.life -= dt; b.y += b.vy * dt; b.x += (-b.off * 46 + Math.sin(time * 6 + b.off * 9) * 12) * dt; return b.life > 0; });
    bits = bits.filter((b) => { b.life -= dt; b.vy += (b.g ?? 0) * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; return b.life > 0 && b.y < 30; });
    if (said > 0 && (said -= dt) <= 0) bubble.hidden = true;
  }

  // ---- drawing
  let W = 0, H = 0, S = 1, OX = 0, OY = 0;
  const stars = Array.from({ length: 130 }, () => [Math.random(), Math.random() ** 1.4, rnd(.4, 1.5), rnd(0, 6)]);
  const trees = Array.from({ length: 46 }, (_, i) => [(i - 23) * 62 + rnd(-18, 18), rnd(90, 210), rnd(.3, .4)]);
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2); W = camp.clientWidth; H = camp.clientHeight;
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); c.setTransform(d, 0, 0, d, 0, 0);
    const top = copy.offsetTop + copy.offsetHeight, room = H - top - foot.offsetHeight;
    S = Math.min(W / 640, room / 400, 1.55); OX = W / 2 + 12 * S;
    OY = H - foot.offsetHeight - 30 * S - Math.max(0, room - 400 * S) * .45; // (a phone has height to spare: not all of it above)
    draw();
  }
  const line = (pts, w, color) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.lineWidth = w; c.strokeStyle = color; c.stroke(); };
  function log(x, y, len, r, a = 0) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = "#4a2b1c"; c.beginPath(); c.roundRect(-len / 2, -r, len, r * 2, r * .5); c.fill();
    c.fillStyle = "#5f3a25"; c.fillRect(-len / 2 + 6, -r * .6, len - 20, 3); c.fillRect(-len / 2 + 22, r * .2, len - 50, 2);
    c.fillStyle = "#b98555"; c.beginPath(); c.ellipse(len / 2 - 2, 0, r * .55, r, 0, 0, TAU); c.fill();
    c.strokeStyle = "#7d5232"; c.lineWidth = 1.5; c.beginPath(); c.ellipse(len / 2 - 2, 0, r * .28, r * .55, 0, 0, TAU); c.stroke(); c.restore();
  }
  function doc(f, x, y, rot, big = 1) {
    const w = 50, h = 64, K = KINDS[f.kind], flip = Math.cos(f.turn);
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(big * (Math.abs(flip) < .06 ? .06 : flip), big); c.translate(-w / 2, -h / 2);
    const edge = f.burn ? h * (1 - f.burn) : h, jag = f.jag.map((j, i) => [i * w / 8, edge + j]);
    if (f.burn) { c.beginPath(); c.moveTo(-3, -3); c.lineTo(w + 3, -3); [...jag].reverse().forEach(([a, b]) => c.lineTo(a, b)); c.closePath(); c.clip(); }
    const page = new Path2D(`M0 3a3 3 0 0 1 3-3h${w - 16}l13 13v${h - 16}a3 3 0 0 1-3 3h-${w - 6}a3 3 0 0 1-3-3z`);
    c.fillStyle = "#f6f2fa"; c.fill(page); c.strokeStyle = "rgba(20,10,30,.55)"; c.lineWidth = 1; c.stroke(page);
    if (flip > 0) {
      c.fillStyle = "#cfc6dc"; c.beginPath(); c.moveTo(w - 13, 0); c.lineTo(w, 13); c.lineTo(w - 13, 13); c.fill();
      c.fillStyle = K.color; c.beginPath(); c.roundRect(5, 7, 25, 25, 4); c.fill();
      c.fillStyle = "#fff"; c.font = "800 18px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(K.letter, 17.5, 20.5);
      c.strokeStyle = c.fillStyle = K.color; c.globalAlpha = .55; c.lineWidth = 2;
      if (f.kind === "excel") { c.lineWidth = 1.3; c.strokeRect(6, 38, 38, 19); c.beginPath(); for (const gx of [18.5, 31]) { c.moveTo(gx, 38); c.lineTo(gx, 57); } for (const gy of [44, 50.5]) { c.moveTo(6, gy); c.lineTo(44, gy); } c.stroke(); }
      else if (f.kind === "power") { [9, 16, 12, 20].forEach((b, i) => c.fillRect(8 + i * 9, 58 - b, 6, b)); }
      else { c.beginPath(); [39, 45, 51, 57].forEach((b, i) => { c.moveTo(6, b); c.lineTo(i === 3 ? 28 : 44, b); }); c.stroke(); }
      c.globalAlpha = 1;
    }
    if (f.toast) {
      const g = c.createRadialGradient(w / 2, h * .8, 2, w / 2, h * .6, 46);
      g.addColorStop(0, `rgba(92,40,6,${f.toast * .9})`); g.addColorStop(1, `rgba(205,120,30,${f.toast * .7})`); c.fillStyle = g; c.fill(page);
    }
    if (f.burn) { line(jag, 11, "rgba(30,12,8,.9)"); line(jag, 5, "#ff6a2a"); line(jag, 2, "#ffe08a"); }
    c.restore();
  }
  const WIRE = new Path2D("M76 66v62a16 16 0 0 1-32 0V62a25 25 0 0 1 50 0v66a33 33 0 0 1-66 0V74");
  const FLAMES = [[new Path2D("M61 0c4 13 17 17 14 31-2 9-9 12-15 12s-14-4-15-13c-1-11 13-15 16-30z"), "#e8562a"], [new Path2D("M60 17c2 7 9 10 7 17-1 5-4 7-7 7s-7-2-7-7c0-6 6-9 7-17z"), "#ffd45c"]];
  let wire;
  const CX = -20;
  function limb(x0, y0, x1, y1, bend) { // an arm or a leg of thinner wire
    const p = new Path2D(); p.moveTo(x0, y0); p.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + bend, x1, y1);
    c.lineCap = "round"; c.strokeStyle = "#3a0a4a"; c.lineWidth = 8; c.stroke(p); c.strokeStyle = "#e23a7c"; c.lineWidth = 5; c.stroke(p);
  }
  function clip(p, tip) {
    const joy = phase === "burn" || phase === "done" || hop < .6, up = hop < .6 ? Math.sin(hop / .6 * Math.PI) * 16 : 0, base = -30 - up;
    const lean = (p.hx - CX) * .0011 + Math.sin(time * 2) * .012;
    limb(CX - 10, base - 4, CX - 22, -3 - up * .5, -10); limb(CX + 12, base - 4, CX + 24, -3 - up * .5, -10);
    c.save(); c.translate(CX, base); c.rotate(lean); c.scale(1, 1 + Math.sin(time * 2.2) * .012); c.translate(-60, -163);
    c.save(); c.translate(60, 42); c.transform(1, 0, Math.sin(time * 5) * .13 - lean, 1 + Math.sin(time * 7.3) * .07 + flare * .25, 0, 0); c.translate(-60, -42); FLAMES.forEach(([d, col]) => { c.fillStyle = col; c.fill(d); }); c.restore();
    if (!wire) { wire = c.createLinearGradient(30, 160, 90, 40); [["0", "#7a10b8"], [".4", "#ff4070"], ["1", "#f8a820"]].forEach(([o, col]) => wire.addColorStop(+o, col)); }
    c.lineCap = "round"; c.lineWidth = 10; c.strokeStyle = "#3a0a4a"; c.stroke(WIRE); c.lineWidth = 7; c.strokeStyle = wire; c.stroke(WIRE);
    // the eyes watch the tip of the stick, or the sky when the next heap comes
    const look = phase === "refill" ? [PILE, -500] : [tip.x, tip.y], a = Math.atan2(look[1] - base + 81, look[0] - CX), shut = time % 4.3 < .12;
    for (const ex of [46, 77]) {
      c.beginPath(); c.ellipse(ex, 82, 12, shut ? 1.5 : 14, 0, 0, TAU); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 2; c.strokeStyle = "#3a0a4a"; c.stroke();
      if (shut) continue;
      const px = ex + Math.cos(a) * 5, py = 82 + Math.sin(a) * 6;
      c.fillStyle = "#2a2a2a"; c.beginPath(); c.arc(px, py, 6, 0, TAU); c.fill();
      c.fillStyle = joy || phase === "roast" ? "#ffb347" : "#fff"; c.beginPath(); c.arc(px + 2, py - 2.5, 2, 0, TAU); c.fill();
    }
    c.beginPath();
    if (joy) { c.moveTo(49, 104); c.quadraticCurveTo(61, 107, 74, 104); c.quadraticCurveTo(72, 121, 61, 121); c.quadraticCurveTo(50, 121, 49, 104); c.fillStyle = "#4a0a30"; c.fill(); }
    else { c.moveTo(52, 106); c.quadraticCurveTo(61, 114, 71, 106); c.lineWidth = 3; c.stroke(); }
    c.restore();
    return base;
  }
  function bit(b) {
    c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.globalAlpha = clamp(b.life * 1.6);
    if (b.kind === "smoke") { c.globalAlpha = clamp(b.life / 2) * .22; c.fillStyle = "#cfc6dc"; c.beginPath(); c.arc(0, 0, b.r + (2 - b.life) * 7, 0, TAU); c.fill(); }
    else if (b.kind === "pop") { c.fillStyle = "#fff6dc"; for (const [x, y] of [[-.5, -.3], [.5, -.4], [0, .5]]) { c.beginPath(); c.arc(x * b.r, y * b.r, b.r * .62, 0, TAU); c.fill(); } c.strokeStyle = "#1f8f50"; c.lineWidth = 1.5; c.strokeRect(-b.r * .4, -b.r * .4, b.r * .8, b.r * .8); }
    else if (b.kind === "star") { c.fillStyle = b.color; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? b.r * .45 : b.r; c.lineTo(Math.sin(i * TAU / 10) * r, -Math.cos(i * TAU / 10) * r); } c.fill(); }
    else if (b.kind === "text") { c.fillStyle = "#ffc46b"; c.font = `700 ${b.r}px "Times New Roman", Tinos, serif`; c.textAlign = "center"; c.fillText(b.text, 0, 0); }
    else { c.fillStyle = b.kind === "ash" ? "#6a5f66" : "#ffb347"; c.beginPath(); c.arc(0, 0, b.r, 0, TAU); c.fill(); }
    c.restore();
  }
  function draw() {
    const flick = 1 + Math.sin(time * 11) * .03 + Math.sin(time * 17.3) * .025 + flare * .35;
    const sky = c.createLinearGradient(0, 0, 0, OY); sky.addColorStop(0, "#0f0c15"); sky.addColorStop(.7, "#1d1530"); sky.addColorStop(1, "#33193d"); c.fillStyle = sky; c.fillRect(0, 0, W, H);
    c.fillStyle = "#fff"; stars.forEach(([x, y, r, o]) => { c.globalAlpha = .35 + .3 * Math.sin(time * 1.3 + o); c.beginPath(); c.arc(x * W, y * OY * .85, r, 0, TAU); c.fill(); }); c.globalAlpha = 1;
    c.save(); c.translate(OX, OY); c.scale(S, S); c.lineJoin = "round";
    c.fillStyle = "#150f1f"; c.fillRect(-2600, -44, 5200, 60); trees.forEach(([x, h, w]) => { for (let i = 0; i < 3; i++) { const y = -h * .24 * i, s = 1 - i * .24; c.beginPath(); c.moveTo(x - h * w * s, y); c.lineTo(x + h * w * s, y); c.lineTo(x, y - h * .5); c.fill(); } });
    c.fillStyle = "#1c1420"; c.beginPath(); c.ellipse(0, 320, 2600, 336, 0, 0, TAU); c.fill();
    const light = (x, y, r, a, sy) => { c.save(); c.translate(x, y); c.scale(1, sy); const g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,140,50,${a})`); g.addColorStop(1, "rgba(255,90,40,0)"); c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore(); };
    light(FIRE, 14, 430 * flick, .5, .2); light(FIRE, -60, 330 * flick, .34, 1);
    // the heap
    c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.ellipse(PILE, 6, 104, 11, 0, 0, TAU); c.fill();
    pile.forEach((f) => doc(f, f.x, f.y - f.drop, f.rot));
    // the seat, and who sits on it
    c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.ellipse(CX, 5, 92, 9, 0, 0, TAU); c.fill(); log(CX, -13, 150, 16);
    const p = pose(), tip = { x: p.hx + Math.cos(p.a) * L, y: p.hy + Math.sin(p.a) * L };
    // the fire
    c.fillStyle = "#4b4352"; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(FIRE - 72 + i * 18, 6 - Math.sin(i / 8 * Math.PI) * 7, 12, 8, 0, 0, TAU); c.fill(); }
    log(FIRE - 4, -9, 112, 9, .2);
    for (const [k, col] of [[1, "#e8432a"], [.68, "#f98a20"], [.38, "#ffd96b"]]) { c.fillStyle = col; blobs.forEach((b) => { const age = b.life / b.max, r = b.r * k * Math.min(1, age * 1.25) * (1 + flare * .25); if (r > .5) { c.beginPath(); c.arc(b.x, b.y + (1 - k) * 14, r, 0, TAU); c.fill(); } }); }
    log(FIRE + 4, -5, 116, 9, -.17);
    c.fillStyle = "#5c5264"; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(FIRE - 68 + i * 19.5, 10 + Math.sin(i / 7 * Math.PI) * 8, 13, 9, 0, 0, TAU); c.fill(); }
    // the paper clip, its stick and what is on it
    const base = clip(p, tip), sx = CX + clamp((p.hx - CX) * .5, -24, 26), sy = base - 52;
    limb(CX - 26, sy + 2, CX - 48, base + 2, 16);
    c.lineCap = "round"; const butt = [p.hx - Math.cos(p.a) * 22, p.hy - Math.sin(p.a) * 22], end = [tip.x + Math.cos(p.a) * 13, tip.y + Math.sin(p.a) * 13];
    if (held) { line([butt, end], 6, "#2a160c"); line([butt, end], 3.5, "#9a6a40"); doc(held, tip.x, tip.y, held.swing ?? 0, 1.12); line([[tip.x + Math.cos(p.a) * 2, tip.y + Math.sin(p.a) * 2], end], 4, "#9a6a40"); }
    else { line([butt, end], 6, "#2a160c"); line([butt, end], 3.5, "#9a6a40"); }
    limb(sx, sy, p.hx, p.hy, 26); c.fillStyle = "#ff7a5c"; c.strokeStyle = "#3a0a4a"; c.lineWidth = 2; c.beginPath(); c.arc(p.hx, p.hy, 7, 0, TAU); c.fill(); c.stroke();
    if (held && (phase === "roast" || phase === "burn")) { c.font = "600 12px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.globalAlpha = 1 - held.burn; c.fillStyle = "#e6deef"; c.fillText(held.name.length > 26 ? held.name.slice(0, 25) + "…" : held.name, Math.min(tip.x, 300 - 80), tip.y - 48); c.globalAlpha = 1; }
    bits.forEach(bit);
    c.restore();
    if (!bubble.hidden) { const w = bubble.offsetWidth, x = Math.max(8, OX + (CX + 4) * S - w + 41), y = OY - 212 * S - bubble.offsetHeight - 12; bubble.style.transform = `translate(${x}px, ${y}px)`; }
  }
  function say(text, seconds) { bubble.textContent = text; bubble.hidden = false; said = seconds; }

  // ---- the visitor
  function bring(name) {
    const kind = KIND_OF[name.split(".").at(-1).toLowerCase()] ?? "other", top = pile.at(-1);
    pile.push(Object.assign(file(kind, name), { own: true, x: PILE + rnd(-12, 12), y: Math.max((top?.y ?? 0) - 24, -150), rot: rnd(-.2, .2), drop: 400 }));
    if (phase === "stab" || phase === "ready") { phase = "ready"; at = 0; LONG.ready = 1; }
    say("For me? Nobody ever brings me anything.", 2.5);
    if (still) draw();
  }
  own.hidden = false;
  input.addEventListener("change", () => { if (input.files[0]) bring(input.files[0].name); input.value = ""; });
  own.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
  let depth = 0;
  const carries = (e) => e.dataTransfer?.types.includes("Files");
  camp.addEventListener("dragenter", (e) => { if (carries(e)) { depth++; camp.classList.add("drop"); } });
  camp.addEventListener("dragleave", (e) => { if (carries(e) && --depth <= 0) { depth = 0; camp.classList.remove("drop"); } });
  camp.addEventListener("dragover", (e) => { if (carries(e)) e.preventDefault(); });
  camp.addEventListener("drop", (e) => { if (!carries(e)) return; e.preventDefault(); depth = 0; camp.classList.remove("drop"); [...e.dataTransfer.files].slice(0, 5).forEach((f) => bring(f.name)); });
  const what = (e) => { const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left - OX) / S, y = (e.clientY - r.top - OY) / S; return Math.abs(x - CX) < 50 && y > -210 && y < 10 ? "clip" : Math.abs(x - FIRE) < 75 && y > -130 && y < 30 ? "fire" : ""; };
  canvas.addEventListener("pointermove", (e) => { canvas.style.cursor = what(e) ? "pointer" : ""; });
  canvas.addEventListener("click", (e) => { const w = what(e); if (w === "clip") { hop = 0; say(pick(POKES), 3.5); } if (w === "fire") flare = 1; if (w && still) draw(); });

  // ---- time: it stands still with "Pause", when nobody sees it, and at first for those who want less motion
  let still = false, seen = true, last = 0, raf = 0;
  const frame = (now) => { raf = 0; if (still || !seen) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; step(dt); draw(); raf = requestAnimationFrame(frame); };
  const wake = () => { if (!raf && !still && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const setStill = (on) => { still = on; pause.textContent = on ? "Play" : "Pause"; pause.setAttribute("aria-pressed", on); wake(); };
  pause.hidden = false; pause.addEventListener("click", () => setStill(!still));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(canvas);
  heap(); pile.forEach((f) => { f.drop = 0; }); phase = "back"; counter.textContent = "Documents helped: 0";
  for (let i = 0; i < 60; i++) step(1 / 60); // the fire burns already
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { while (!(phase === "roast" && at > 1.9)) step(1 / 60); setStill(true); }
  new ResizeObserver(resize).observe(camp); resize(); document.fonts?.ready.then(resize);
})();
