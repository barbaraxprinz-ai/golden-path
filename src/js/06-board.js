/* ===================== BOARD ===================== */
let PATHMEAS = null;
/* Pure-JS polyline measurer. LB.pathPts is the densely sampled board path (thousands of points);
   SVGPathElement point lookups are O(n) per call, which made the board build
   quadratic (about 30 s on phones in night mode). Here: cumulative lengths + binary search. */
function pathMeasure() {
  if (PATHMEAS) return PATHMEAS;
  const X = LB.pathPts.map((p) => p[0]),
    Y = LB.pathPts.map((p) => p[1]),
    C = [0];
  for (let n = 1; n < X.length; n++) C.push(C[n - 1] + Math.hypot(X[n] - X[n - 1], Y[n] - Y[n - 1]));
  const Ltot = C[C.length - 1];
  const at = (t) => {
    t = Math.max(0, Math.min(Ltot, t));
    let lo = 0,
      hi = C.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (C[m] <= t) lo = m;
      else hi = m;
    }
    const seg = C[hi] - C[lo] || 1,
      f = (t - C[lo]) / seg;
    return { x: X[lo] + (X[hi] - X[lo]) * f, y: Y[lo] + (Y[hi] - Y[lo]) * f };
  };
  const near = (f) => {
    let best = 0,
      bd = 1e18;
    for (let k = 0; k < X.length - 1; k++) {
      const dx = X[k + 1] - X[k],
        dy = Y[k + 1] - Y[k],
        l2 = dx * dx + dy * dy || 1;
      let u = ((f.x - X[k]) * dx + (f.y - Y[k]) * dy) / l2;
      u = u < 0 ? 0 : u > 1 ? 1 : u;
      const px = X[k] + u * dx - f.x,
        py = Y[k] + u * dy - f.y,
        d = px * px + py * py;
      if (d < bd) {
        bd = d;
        best = C[k] + u * (C[k + 1] - C[k]);
      }
    }
    return best;
  };
  const s1 = near(LB.fields[0]),
    s40 = near(LB.fields[N - 1]);
  PATHMEAS = { at, Ltot, s1, step: (s40 - s1) / (N - 1) };
  return PATHMEAS;
}
let RAINBOW_CACHE = null;
const RB7 = ["#7d4fb3", "#2849a8", "#2bb3b1", "#2f8f5b", "#e8c13a", "#e2702a", "#c0263a"];
function rainbowBands() {
  if (RAINBOW_CACHE) return RAINBOW_CACHE;
  const M = pathMeasure(),
    C = LB.center;
  let out = "",
    cur = null,
    pts = [];
  const flush = () => {
    if (pts.length > 1)
      out += `<polyline points="${pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ")}" stroke="${RB7[cur]}"/>`;
  };
  for (let s = 0; s <= M.Ltot; s += 6) {
    const q = M.at(s);
    const d = Math.hypot(q.x - C.x, q.y - C.y);
    const k = Math.max(0, Math.min(6, Math.floor((d - C.r - 12) / 40)));
    if (k !== cur) {
      if (pts.length) pts.push({ x: q.x, y: q.y });
      flush();
      cur = k;
      pts = [];
    }
    pts.push({ x: q.x, y: q.y });
  }
  flush();
  RAINBOW_CACHE = out;
  return out;
}
let BABY = null;
function babyPoints() {
  if (BABY) return BABY;
  const M = pathMeasure();
  BABY = [];
  for (let k = 0; k < N; k++) {
    const sAt = k === 0 ? M.s1 / 2 : M.s1 + (k - 0.5) * M.step;
    const q = M.at(sAt);
    BABY.push({ x: q.x, y: q.y });
  }
  return BABY;
}
function babyInfo(i) {
  openCard({
    th: "gold",
    deck: "Baby step " + i,
    title: "A tiny step",
    emb: emblem("sym", "·"),
    text: "Between the big fields lie little baby steps: a breath, a smile, a tiny pause. Small steps count too.",
    acts: [["Close", closeCard]],
  });
}
function babyStep() {
  const p = cur();
  const list = D3.babysteps || ["Breathe."];
  const t = list[(Math.random() * list.length) | 0];
  energy(p, 1);
  sfx("step");
  openCard({
    sfx: "none",
    th: "gold",
    deck: "Baby step",
    title: esc(t),
    emb: emblem("sym", "·"),
    text: "A baby step or a giant leap – every step counts.",
    reward: "+1 energy",
    acts: [
      [
        "Step taken ✦",
        () => {
          closeCard();
          log(p.name + " takes a baby step: " + t);
          nextTurn();
        },
      ],
    ],
  });
}
function pathBetween(a, b) {
  const M = pathMeasure();
  const S_ = (q) => (q <= 0 ? 0 : q > N ? M.Ltot : M.s1 + (q - 1) * M.step);
  const sa = S_(a),
    sb = S_(b),
    pts = [];
  const n = Math.max(2, Math.ceil((sb - sa) / 8));
  for (let i = 0; i <= n; i++) {
    const q = M.at(sa + ((sb - sa) * i) / n);
    pts.push({ x: q.x, y: q.y });
  }
  return pts;
}
function boardSVG(withTokens, X) {
  X = X || "b";
  return (
    boardBg(X, withTokens || X === "t") +
    (withTokens ? boardTrail(X) : "") +
    boardFields(X) +
    (withTokens ? boardTokens(X) : "")
  );
}
function boardBg(X, rainbow) {
  let h = `<defs>
   <radialGradient id="${X}hg" cx="50%" cy="35%"><stop offset="0" stop-color="#fff6d2"/><stop offset=".55" stop-color="#e6c463"/><stop offset="1" stop-color="#9c7a2c"/></radialGradient>
   <radialGradient id="${X}glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
   <linearGradient id="${X}wg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8bb6c"/><stop offset=".5" stop-color="#b4954a"/><stop offset="1" stop-color="#d4b562"/></linearGradient>
   <radialGradient id="${X}sky" cx="50%" cy="50%"><stop offset="0" stop-color="#1d2f5e"/><stop offset=".7" stop-color="#101a3a"/><stop offset="1" stop-color="#0a1027"/></radialGradient>
   <radialGradient id="${X}rh" cx="45%" cy="30%">${LIGHT ? `<stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#f6d77e"/><stop offset="1" stop-color="#b8862a"/></radialGradient><radialGradient id="${X}rhx">` : ""}<stop offset="0" stop-color="#ffd27a"/><stop offset=".35" stop-color="#f0603c"/><stop offset=".8" stop-color="#c0263a"/><stop offset="1" stop-color="#7d1224"/></radialGradient>
   <filter id="${X}sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".35"/></filter></defs>`;
  const C = LB.center;
  if (NIGHT) {
    h += `<circle cx="400" cy="400" r="398" fill="url(#${X}sky)"/>` + STARS;
  }
  (LB.rays || []).forEach((r, i) => {
    h += `<line x1="${r.x1}" y1="${r.y1}" x2="${r.x2}" y2="${r.y2}" stroke="#e7d5a4" stroke-width="1" stroke-dasharray="2 5"/>`;
    const g = D.gates[i];
    if (g) {
      const a = Math.atan2(r.y2 - C.y, r.x2 - C.x),
        mx = C.x + Math.cos(a) * 386,
        my = C.y + Math.sin(a) * 386;
      {
        const dl = ((i * 0.73) % 5).toFixed(2);
        h += `<g><circle cx="${mx}" cy="${my}" r="13" fill="${NIGHT ? "#0f1733" : "#fffaf0"}" stroke="url(#${X}wg)" stroke-width="2.5"/><g transform="translate(${mx},${my + 1}) scale(.42)">${gemSVG(g.color)}</g><path class="gemflash" style="animation-delay:${dl}s" transform="translate(${mx + 5},${my - 6})" d="M0 -5 Q.4 -.4 5 0 Q.4 .4 0 5 Q-.4 .4 -5 0 Q-.4 -.4 0 -5Z" fill="#fff"/></g>`;
      }
    }
  });
  h += `<circle cx="${C.x}" cy="${C.y}" r="${C.r * 1.6}" fill="url(#${X}glow)"/>`;
  if (rainbow && !LIGHT) {
    h += `<g fill="none" stroke-width="27" stroke-linecap="round" stroke-linejoin="round" opacity="${NIGHT ? 0.16 : 0.2}">${rainbowBands()}</g>`;
  }
  h += `<path d="${LB.wallsD}" fill="none" stroke="#8f7130" stroke-opacity=".25" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" transform="translate(0,1.5)"/>`;
  h += `<path d="${LB.wallsD}" fill="none" stroke="url(#${X}wg)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  h += `<path d="${LB.wallsD}" fill="none" stroke="#fbeec4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>`;
  h += `<path d="${LB.pathD}" fill="none" stroke="#f2cf6b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="${NIGHT ? 0.22 : 0.18}"/>`;
  h += `<path d="${LB.pathD}" fill="none" stroke="#ffe7a0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".85" stroke-dasharray="1 7"/>`;
  return h;
}
function boardTrail(X) {
  let h = "";
  const C = LB.center;
  if (S && S.lit) {
    const mx = Math.max(0, ...Object.keys(S.lit).map(Number));
    if (mx > 0) {
      const d = pathBetween(0, mx)
        .map((t, i) => (i ? "L" : "M") + t.x.toFixed(1) + " " + t.y.toFixed(1))
        .join("");
      h += `<path d="${d}" fill="none" stroke="#e8b830" stroke-width="2.2" opacity=".8" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
  }
  if (S && S.lit)
    for (const f in S.lit) {
      const P = LB.fields[f - 1];
      if (!P) continue;
      h += `<circle cx="${P.x}" cy="${P.y}" r="27" fill="url(#${X}glow)" opacity=".95"/><circle cx="${P.x}" cy="${P.y}" r="24" fill="none" stroke="${LIGHT ? "#e0a020" : "#ffe28a"}" stroke-width="3" opacity=".85"/>`;
    }
  if (S && S.trail && S.trail.to !== S.trail.from) {
    const pt = (q) => (q <= 0 ? LB.entrance : q > N ? { x: C.x, y: C.y } : LB.fields[q - 1]);
    const pts = pathBetween(S.trail.from, Math.min(S.trail.to, N + 1));
    const d = pts.map((p, i) => (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1)).join("");
    h += `<path d="${d}" fill="none" stroke="${S.trail.color}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".18"/>`;
  }
  return h;
}
/* Animated part of the trail ("the Golden Stream") – lives in the overlay SVG (#boardTop), so its animation
   does not force the big board SVG (filters, ~100 KB) to repaint every frame. */
/* Paved with Love (inspired by Lorna Byrne): every field and baby step a traveller has walked on
   keeps a small golden heart – together the travellers pave the whole path with love. Static, no animation. */
function boardPaved() {
  if (!S || !S.paved) return "";
  const H = "M0 3.2C-6.5-1.8-3.4-7.4 0-3.6 3.4-7.4 6.5-1.8 0 3.2Z";
  let h = "";
  for (const k in S.paved) {
    const n = +k.slice(1);
    const P = k[0] === "f" ? LB.fields[n - 1] : S.baby ? babyPoints()[n] : null;
    if (!P) continue;
    const x = k[0] === "f" ? P.x - 18 : P.x,
      y = k[0] === "f" ? P.y - 16 : P.y,
      sc = k[0] === "f" ? 2 : 1.3;
    h += `<path d="${H}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc})" fill="#ff8fa8" stroke="#b03a5a" stroke-width=".6"/>`;
  }
  return h;
}
function pavedCount() {
  return S && S.paved ? Object.keys(S.paved).length : 0;
}
function boardTrailFx(X) {
  if (!(S && S.trail && S.trail.to !== S.trail.from)) return "";
  const C = LB.center;
  let h = "";
  const pt = (q) => (q <= 0 ? LB.entrance : q > N ? { x: C.x, y: C.y } : LB.fields[q - 1]);
  const d = pathBetween(S.trail.from, Math.min(S.trail.to, N + 1))
    .map((p, i) => (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1))
    .join("");
  // The Golden Stream: life force flowing through the steps just walked (golden, whoever walks)
  h += `<path d="${d}" fill="none" stroke="${LIGHT ? "#c8901c" : "#ffe28a"}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 9" opacity=".95"><title>The Golden Stream</title><animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="4"/></path>`;
  const tp = pt(Math.min(S.trail.to, N + 1));
  h += `<circle cx="${tp.x}" cy="${tp.y}" r="27" fill="none" stroke="${S.trail.color}" stroke-width="3" opacity=".8"><animate attributeName="r" values="24;31;24" dur="1.4s" repeatCount="4"/></circle>`;
  return h;
}
function entranceGate(X) {
  const E = LB.entrance,
    x = E.x,
    tx = NIGHT ? "#fff3cf" : "#1b1712",
    ac = NIGHT ? "#e6c463" : "#a8782a",
    wait = S && S.players.some((q) => q.pos <= 0 && !q.done);
  const hp = `<path transform="translate(${x - 9},${E.y - 80}) scale(.75)" d="${HEART}" fill="url(#${X}rh)" stroke="#e6c463" stroke-width="1"/>`;
  return `<g class="gate${wait ? " gate-wait" : ""}" role="button" aria-label="The entrance: here, begin your path" style="cursor:pointer">
  <ellipse class="gate-glow" cx="${x}" cy="${E.y - 6}" rx="86" ry="58" fill="url(#${X}glow)"/>
  <path d="M${x - 40} ${E.y + 44} V${E.y - 38} A40 40 0 0 1 ${x + 40} ${E.y - 38} V${E.y + 44}" fill="none" stroke="url(#${X}wg)" stroke-width="10" stroke-linecap="round"/>
  <path d="M${x - 40} ${E.y - 38} A40 40 0 0 1 ${x + 40} ${E.y - 38}" fill="none" stroke="#fff3cf" stroke-width="2" opacity=".7"/>
  <rect x="${x - 52}" y="${E.y + 40}" width="24" height="9" rx="3" fill="url(#${X}wg)"/><rect x="${x + 28}" y="${E.y + 40}" width="24" height="9" rx="3" fill="url(#${X}wg)"/>
  ${hp}
  <g class="gate-arrows" fill="none" stroke="${ac}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M${x - 11} ${E.y - 26} l11 -10 l11 10"/><path d="M${x - 11} ${E.y - 12} l11 -10 l11 10" opacity=".6"/></g>
  <text x="${x - 64}" y="${E.y + 4}" text-anchor="end" font-size="31" font-family="Golden Serif,Georgia,serif" font-weight="700" fill="${tx}">Here – begin</text>
  <text x="${x - 64}" y="${E.y + 40}" text-anchor="end" font-size="31" font-family="Golden Serif,Georgia,serif" font-weight="700" fill="${tx}">your path</text>
  <text x="${x + 64}" y="${E.y + 4}" font-size="24" font-style="italic" font-family="Golden Serif,Georgia,serif" fill="${ac}">Each step brings you</text>
  <text x="${x + 64}" y="${E.y + 36}" font-size="24" font-style="italic" font-family="Golden Serif,Georgia,serif" fill="${ac}">closer to your Golden Heart ♥</text></g>`;
}
function entranceInfo() {
  openCard({
    th: "gold",
    deck: "The Entrance",
    title: "Here – begin your path",
    emb: emblem("heart"),
    text: "<i>Your first step – and the next one – brings you closer to your Golden Heart Center.</i><br><br>Every journey begins right here. You do not need to be ready. You only need to begin.",
  });
}
function boardFields(X) {
  let h = "";
  const C = LB.center,
    m = curMap();
  if (S && S.baby)
    babyPoints().forEach((b, i) => {
      h += `<g class="field" data-b="${i + 1}"><circle cx="${b.x}" cy="${b.y}" r="6.5" fill="#f2cf6b" opacity=".9" stroke="#8a6a22" stroke-width="1"/><circle cx="${b.x}" cy="${b.y}" r="2.2" fill="#fff6d2"/></g>`;
    });
  // loop petals at loop fields
  m.forEach((c, i) => {
    if (c !== "L") return;
    const f = LB.fields[i];
    h += `<circle cx="${f.x}" cy="${f.y}" r="25" fill="none" stroke="${ringCol("L")}" stroke-width="1.6" stroke-dasharray="4 4" opacity=".8"/>`;
  });
  m.forEach((c, i) => {
    const f = LB.fields[i],
      pos = i + 1,
      x = f.x,
      y = f.y;
    if (c === "G") {
      const g = D.gates[GATE_POS.indexOf(pos)];
      h += `<g class="field" data-f="${pos}" filter="url(#${X}sh)"><path d="M${x - 17} ${y + 17}V${y - 3}a17 17 0 0 1 34 0V${y + 17}Z" fill="${g.color}" stroke="#1b1712" stroke-width="1.6"/>
      <path d="M${x - 9} ${y + 17}V${y}a9 9 0 0 1 18 0V${y + 17}Z" fill="#fff" opacity=".88"/><text x="${x}" y="${y + 14}" font-size="14" text-anchor="middle" font-weight="700" fill="#1b1712" font-family="Georgia,serif">${pos}</text></g>`;
      return;
    }
    if (c === "S") {
      let s = `<g class="field" data-f="${pos}" filter="url(#${X}sh)">`;
      for (let k = 0; k < 3; k++)
        s += `<ellipse cx="${x}" cy="${y + 8 - k * 7}" rx="18" ry="8" fill="${k === 2 ? "#e6c463" : "#c9a44c"}" stroke="#8a6a22" stroke-width="1"/>`;
      h +=
        s +
        `<text x="${x}" y="${y - 9}" font-size="14" text-anchor="middle" font-weight="700" fill="#3a2a0a" font-family="Georgia,serif">${pos}</text></g>`;
      return;
    }
    if (c === "~") {
      h += `<g class="field" data-f="${pos}"><circle cx="${x}" cy="${y}" r="21" fill="#2a1a5a" stroke="#c9a0ff" stroke-width="2"/>
      <circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#f6d77e" stroke-width="1.6" stroke-dasharray="5 3"><animateTransform attributeName="transform" type="rotate" from="0 ${x} ${y}" to="360 ${x} ${y}" dur="10s" repeatCount="3"/></circle>
      <circle cx="${x}" cy="${y}" r="8" fill="#c9a0ff" opacity=".55"/><text x="${x}" y="${y + 5}" font-size="13" font-weight="700" text-anchor="middle" fill="#fff6d2" font-family="Georgia,serif">${pos}</text></g>`;
      return;
    }
    if (c === "D") {
      h += `<g class="field" data-f="${pos}"><circle cx="${x}" cy="${y}" r="20" fill="#1f4a8a" stroke="#8fc0f0" stroke-width="2"/>
      <ellipse cx="${x - 7}" cy="${y + 6}" rx="6" ry="3" fill="#c9b48a"/><ellipse cx="${x + 3}" cy="${y - 1}" rx="5.5" ry="2.7" fill="#c9b48a"/><ellipse cx="${x + 10}" cy="${y - 8}" rx="5" ry="2.4" fill="#f2cf6b" opacity=".6"/>
      <text x="${x}" y="${y + 18}" font-size="10" font-weight="700" text-anchor="middle" fill="#fff6d2" font-family="Georgia,serif">${pos}</text></g>`;
      return;
    }
    if (c === "Q") {
      h += `<g class="field" data-f="${pos}" filter="url(#${X}sh)"><circle cx="${x}" cy="${y}" r="22" fill="#f2cf6b" opacity=".25"><animate attributeName="r" values="19;25;19" dur="2.4s" repeatCount="3"/></circle>
      <path d="M${x - 16} ${y - 2} Q${x - 16} ${y - 17} ${x} ${y - 17} Q${x + 16} ${y - 17} ${x + 16} ${y - 2} Z" fill="#e6b04a" stroke="#5a3a10" stroke-width="1.6"/>
      <rect x="${x - 16}" y="${y - 3}" width="32" height="18" rx="3" fill="#c98a2e" stroke="#5a3a10" stroke-width="1.6"/>
      <rect x="${x - 3.5}" y="${y - 5}" width="7" height="8" rx="1.5" fill="#3a2508"/>
      <text x="${x}" y="${y + 12}" font-size="11" font-weight="700" text-anchor="middle" fill="#fff6d2" font-family="Georgia,serif">${pos}</text></g>`;
      return;
    }
    h += `<g class="field" data-f="${pos}"><circle cx="${x}" cy="${y}" r="20.5" fill="#fffaf0" stroke="#d9b85f" stroke-width="1"/><circle cx="${x}" cy="${y}" r="18" fill="#15120e" stroke="${c === "P" ? "#15120e" : ringCol(c)}" stroke-width="${c === "P" ? 0 : 4}"/>
      <text x="${x}" y="${y + 6}" font-size="17" font-weight="700" text-anchor="middle" fill="#ecd185" font-family="Georgia,serif">${pos}</text></g>`;
  });
  // golden gate + heart
  let rays = "";
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12,
      r1 = C.r * 0.62,
      r2 = C.r * (i % 2 ? 0.82 : 0.95);
    rays += `<line x1="${C.x + r1 * Math.cos(a)}" y1="${C.y + r1 * Math.sin(a)}" x2="${C.x + r2 * Math.cos(a)}" y2="${C.y + r2 * Math.sin(a)}"/>`;
  }
  h += `<g class="field" data-f="41"><circle cx="${C.x}" cy="${C.y}" r="${C.r}" fill="${NIGHT ? "#1a2347" : "#fff8e6"}" stroke="url(#${X}wg)" stroke-width="3"/>
    <circle cx="${C.x}" cy="${C.y}" r="${C.r * 0.9}" fill="url(#${X}glow)"><animate attributeName="r" values="${C.r * 0.8};${C.r * 0.98};${C.r * 0.8}" dur="3s" repeatCount="3"/></circle>
    <g stroke="#e6c463" stroke-width="2" stroke-linecap="round" opacity=".85">${rays}</g>
    <path transform="translate(${C.x - C.r * 0.5},${C.y - C.r * 0.46}) scale(${(C.r * 1.0) / 24})" d="${HEART}" fill="url(#${X}rh)" stroke="#e6c463" stroke-width=".7"/>
    <ellipse cx="${C.x - C.r * 0.2}" cy="${C.y - C.r * 0.18}" rx="${C.r * 0.1}" ry="${C.r * 0.06}" fill="#fff" opacity=".55" transform="rotate(-30 ${C.x - C.r * 0.2} ${C.y - C.r * 0.18})"/></g>`;
  if (X === "b") h += entranceGate(X);
  h += coinStairsBoard();
  return h;
}
function tokenXY(p) {
  const C = LB.center,
    E = LB.entrance;
  if (p.pos <= 0 && !p.half) return E;
  if (p.pos > N) return { x: C.x, y: C.y };
  if (p.half) return babyPoints()[p.pos] || E;
  return LB.fields[p.pos - 1];
}
function boardTokens(X) {
  let h = "";
  const C = LB.center,
    E = LB.entrance;
  if (S && S.fog)
    for (let f = S.fog.from; f <= S.fog.to; f++) {
      const P = LB.fields[f - 1];
      if (P)
        h += `<circle cx="${P.x}" cy="${P.y}" r="34" fill="#dfe6ec" opacity=".8" style="pointer-events:none;filter:blur(7px)"/>`;
    }
  if (S && S.fog) {
    const P = LB.fields[Math.min(S.fog.from + 2, N) - 1];
    if (P)
      h += `<text x="${P.x}" y="${P.y + 8}" font-size="26" text-anchor="middle" style="pointer-events:none">🌫</text>`;
  }
  if (S && S.cross)
    S.cross.forEach((f) => {
      const P = LB.fields[f - 1];
      if (P)
        h += `<g style="pointer-events:none"><circle cx="${P.x + 16}" cy="${P.y + 16}" r="9" fill="#fffbe8" stroke="#5a8a5a" stroke-width="1.6"/><text x="${P.x + 16}" y="${P.y + 20}" font-size="10" text-anchor="middle">🔀</text></g>`;
    });
  if (S && S.tunnels)
    for (const f in S.tunnels) {
      const P = LB.fields[f - 1];
      if (!P) continue;
      h += `<g style="pointer-events:none"><ellipse cx="${P.x - 15}" cy="${P.y + 16}" rx="9" ry="6" fill="#2a1a0e" stroke="#c9952e" stroke-width="1.4"/><text x="${P.x - 15}" y="${P.y + 19.5}" font-size="8" text-anchor="middle" fill="#f2cf6b">${S.tunnels[f]}</text></g>`;
    }
  if (S)
    [
      ["🏝", 46, 52],
      ["🏰", 46, 770],
      ["🔺", 754, 770],
    ].forEach(([ic, x, y]) => {
      h += `<g class="ppcorner" onclick="powerMap(cur())" style="cursor:pointer"><circle cx="${x}" cy="${y - 8}" r="24" fill="rgba(255,250,235,.75)" stroke="#c9952e" stroke-width="1.6"/><text x="${x}" y="${y}" font-size="24" text-anchor="middle">${ic}</text></g>`;
    });
  if (S && S.hidden)
    for (const f in S.hidden) {
      const hh = S.hidden[f];
      if (!hh.found) continue;
      const P = LB.fields[f - 1];
      h += `<g style="pointer-events:none"><circle cx="${P.x + 15}" cy="${P.y - 15}" r="10" fill="#fffbe8" stroke="#c9952e" stroke-width="1.6"/><text x="${P.x + 15}" y="${P.y - 11}" font-size="11" text-anchor="middle">${CHAMBER_ICON[hh.kind]}</text></g>`;
    }
  if (S)
    S.players.forEach((q, qi) =>
      (q.lessons || []).forEach((f) => {
        const P = LB.fields[f - 1];
        if (!P) return;
        const a = (qi / S.players.length) * Math.PI * 2;
        h += `<circle cx="${(P.x + 21 * Math.cos(a)).toFixed(1)}" cy="${(P.y + 21 * Math.sin(a)).toFixed(1)}" r="5" fill="#fffaf0" stroke="${q.color}" stroke-width="2.4" style="pointer-events:none"/>`;
      }),
    );
  if (S && S.players.length) {
    const pp = S.players.map(tokenXY);
    pp.forEach((a, i) => {
      const p = S.players[i];
      if (!p.done)
        h += `<circle cx="${a.x}" cy="${a.y}" r="62" fill="url(#${X}glow)" opacity=".55" style="pointer-events:none"/>`;
      h += `<path d="M${C.x} ${C.y} L ${a.x} ${a.y}" stroke="#ffd45a" stroke-width="9" opacity="${LIGHT ? 0.22 : 0.16}" stroke-linecap="round" style="pointer-events:none"/><path d="M${C.x} ${C.y} L ${a.x} ${a.y}" stroke="#fff3b0" stroke-width="2" opacity=".5" stroke-linecap="round" style="pointer-events:none"/>`;
      h += `<path d="M${a.x} ${a.y} Q ${(a.x + C.x) / 2 + (a.y - C.y) * 0.18} ${(a.y + C.y) / 2 - (a.x - C.x) * 0.18} ${C.x} ${C.y}" fill="none" stroke="${p.color}" stroke-width="1.6" opacity=".35" stroke-dasharray="1 6" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="14" to="0" dur="2.2s" repeatCount="3"/></path>`;
      const b = pp[(i + 1) % pp.length];
      if (pp.length > 1 && !(pp.length === 2 && i === 1)) {
        const wl = Math.min(1, (S.web || 0) * 0.06 + S.players.reduce((t, q) => t + q.tokens, 0) * 0.03);
        h += `<path d="M${a.x} ${a.y} Q ${C.x} ${C.y} ${b.x} ${b.y}" fill="none" stroke="#e2c46f" stroke-width="${(1.2 + wl * 3).toFixed(1)}" opacity="${(0.35 + wl * 0.5).toFixed(2)}"/>`;
      }
    });
  }
  if (S) {
    const groups = {};
    S.players.forEach((p, i) => {
      const k = p.pos + (p.half ? 0.5 : 0);
      (groups[k] = groups[k] || []).push(i);
    });
    for (const pos in groups) {
      const g = groups[pos];
      const P = +pos > N ? { x: C.x, y: C.y + C.r * 0.15 } : tokenXY(S.players[g[0]]);
      g.forEach((pi, k) => {
        const p = S.players[pi];
        const n = g.length;
        const R = n > 1 ? (+pos > N ? C.r * 0.62 : 17) : 0;
        const a = (k / n) * 2 * Math.PI - Math.PI / 2;
        const tx = P.x + R * Math.cos(a),
          ty = P.y + R * Math.sin(a) - (+pos > 0 && +pos <= N && !p.half ? 4 : 0);
        {
          const e = (p.energy == null ? 3 : p.energy) + (p.shine || 0) * 0.5 + stage(p) * 0.6;
          if (e > 0)
            h += `<circle cx="${tx}" cy="${ty}" r="${18 + e * 3}" fill="url(#${X}glow)" opacity="${Math.min(1, 0.45 + e * 0.12)}" style="pointer-events:none"/>`;
        }
        const me = pi === S.turn && !S.over,
          rr = me ? 24 : 14;
        if (me)
          h += `<circle cx="${tx}" cy="${ty}" r="30" fill="none" stroke="#f2cf6b" stroke-width="4" opacity=".9" style="pointer-events:none"><animate attributeName="r" values="30;56;30" dur="2s" repeatCount="3"/><animate attributeName="opacity" values=".95;0;.95" dur="2s" repeatCount="3"/></circle><circle cx="${tx}" cy="${ty}" r="34" fill="#fff6c8" opacity=".6" stroke="#c99a2a" stroke-width="3" style="pointer-events:none"/>`;
        h += `<g class="${me ? "tok-me" : "tok"}" filter="url(#${X}sh)" style="pointer-events:none"><ellipse cx="${tx}" cy="${ty + rr - 1}" rx="${rr - 3}" ry="3.5" fill="#000" opacity=".18"/><circle cx="${tx}" cy="${ty}" r="${rr}" fill="${p.color}" stroke="${me ? "#f2cf6b" : "#fff"}" stroke-width="${me ? 4.5 : 3.5}"/><circle cx="${tx - rr * 0.3}" cy="${ty - rr * 0.35}" r="${rr * 0.28}" fill="#fff" opacity=".35"/><text x="${tx}" y="${ty + rr * 0.36}" font-size="${me ? 24 : 14}" font-weight="700" text-anchor="middle" fill="#fff" font-family="Golden Sans,sans-serif">${esc((p.name || "?")[0].toUpperCase())}</text></g>`;
        if (me) {
          const nm = esc(p.name || "");
          const w = Math.max(90, nm.length * 15 + 36),
            ly = ty - rr - 58;
          const lx = Math.min(800 - w / 2 - 6, Math.max(w / 2 + 6, tx));
          h += `<g class="tok-pin" style="pointer-events:none"><path d="M${tx - 11} ${ly + 38} L${tx} ${ly + 52} L${tx + 11} ${ly + 38}Z" fill="#1b1712"/><rect x="${lx - w / 2}" y="${ly}" width="${w}" height="40" rx="20" fill="#1b1712" stroke="#f2cf6b" stroke-width="3"/><text x="${lx}" y="${ly + 27}" font-size="24" font-weight="700" text-anchor="middle" fill="#fff3cf" font-family="Golden Sans,sans-serif">${nm}</text></g>`;
        }
      });
    }
  }
  return h;
}
let ZOOM = false,
  NIGHT = !LIGHT;
try {
  const v = localStorage.getItem(LIGHT ? "gp-night-l" : "gp-night2");
  if (v !== null) NIGHT = v !== "0";
} catch (e) {}
const STARS = (() => {
  let s = "",
    seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 140; i++) {
    const a = rnd() * Math.PI * 2,
      r = Math.sqrt(rnd()) * 396;
    s += `<circle cx="${(400 + r * Math.cos(a)).toFixed(1)}" cy="${(400 + r * Math.sin(a)).toFixed(1)}" r="${(rnd() * 1.4 + 0.3).toFixed(2)}" fill="#fff" opacity="${(rnd() * 0.6 + 0.3).toFixed(2)}"/>`;
  }
  return s;
})();
function focusPoint() {
  if (!S) return null;
  const p = cur();
  if (!p) return null;
  const q = p.pos;
  return q <= 0 ? LB.entrance : q > N ? LB.center : LB.fields[q - 1];
}
function drawBoard() {
  const svg = $("#board");
  let vb = "0 0 800 912";
  if (ZOOM && S) {
    const f = focusPoint(),
      W = 400;
    const x = Math.max(0, Math.min(800 - W, f.x - W / 2)),
      y = Math.max(0, Math.min(912 - W, f.y - W / 2));
    vb = `${x.toFixed(0)} ${y.toFixed(0)} ${W} ${W}`;
  }
  svg.setAttribute("viewBox", vb);
  $("#boardTop").setAttribute("viewBox", vb);
  const key = (S ? S.setId + (S.seed || "") : "") + "|" + NIGHT + "|" + (S && S.baby ? 1 : 0);
  if (svg._key !== key) {
    svg.innerHTML = `<g id="Lbg">${boardBg("b", true)}</g><g id="Ltrail"></g><g id="Lfields">${boardFields("b")}</g>`;
    svg._key = key;
  }
  /* only touch the DOM when the markup really changed – every board repaint is expensive on phones */
  const setH = (el, h) => {
    if (el._h !== h) {
      el.innerHTML = h;
      el._h = h;
    }
  };
  setH($("#Ltrail"), boardTrail("b"));
  setH($("#LtrailFx"), boardPaved() + boardTrailFx("b"));
  setH($("#Ltok"), boardTokens("b"));
  {
    const lit = new Set(Object.keys((S && S.lit) || {}).map(Number));
    if (S)
      S.players.forEach((q) => {
        if (q.done) return;
        for (let k = 0; k <= 3; k++) lit.add(Math.floor(q.pos) + k);
      });
    svg.querySelectorAll(".field[data-f]").forEach((el) => {
      const on = !S || +el.dataset.f > N || lit.has(+el.dataset.f);
      const o = on ? "1" : LIGHT ? ".13" : ".12";
      if (el._o !== o) {
        el._o = o;
        el.style.opacity = o;
      }
    });
    svg.querySelectorAll(".field[data-b]").forEach((el) => {
      const b = +el.dataset.b;
      const on = !S || S.players.some((q) => !q.done && Math.abs(b - (q.pos + 1)) <= 3) || lit.has(b),
        o = on ? "1" : ".15";
      if (el._o !== o) {
        el._o = o;
        el.style.opacity = o;
      }
    });
  }
  const mb = $("#moveBadge");
  if (S && S.trail && S.trail.to !== S.trail.from) {
    const q = S.players[S.trail.who];
    mb.innerHTML = `<span style="color:${S.trail.color}">●</span> ${esc(q ? q.name : "")}: ${S.trail.from || "Start"} → ${S.trail.to > N ? "♥" : S.trail.to}`;
    mb.classList.add("on");
  } else mb.classList.remove("on");
}
document.getElementById("board").addEventListener("click", (e) => {
  if (e.target.closest(".gate")) {
    entranceInfo();
    return;
  }
  const f = e.target.closest(".field");
  if (!f) return;
  if (f.dataset.b) babyInfo(+f.dataset.b);
  else fieldInfo(+f.dataset.f);
});
function dieSVG(v) {
  const P = {
    1: [[1, 1]],
    2: [
      [0, 0],
      [2, 2],
    ],
    3: [
      [0, 0],
      [1, 1],
      [2, 2],
    ],
    4: [
      [0, 0],
      [2, 0],
      [0, 2],
      [2, 2],
    ],
    5: [
      [0, 0],
      [2, 0],
      [1, 1],
      [0, 2],
      [2, 2],
    ],
    6: [
      [0, 0],
      [2, 0],
      [0, 1],
      [2, 1],
      [0, 2],
      [2, 2],
    ],
  };
  if (!v) return `<svg width="44" height="44" viewBox="0 0 24 24"><path d="${HEART}" fill="#d9b85f"/></svg>`;
  if (v === "X")
    return `<svg width="50" height="50" viewBox="0 0 30 30"><path d="M8 8L22 22M22 8L8 22" stroke="#1b1712" stroke-width="3.2" stroke-linecap="round"/></svg>`;
  if (v === -1)
    return `<svg width="50" height="50" viewBox="0 0 30 30"><text x="15" y="21" text-anchor="middle" font-size="16" font-weight="700" fill="#c0263a" font-family="Georgia,serif">−1</text></svg>`;
  return `<svg width="50" height="50" viewBox="0 0 30 30">${P[v].map(([a, b]) => `<circle cx="${6 + a * 9}" cy="${6 + b * 9}" r="3" fill="#1b1712"/>`).join("")}</svg>`;
}
