/* ===================== SVG HELPERS ===================== */
function gemSVG(col, size = 1) {
  return `<g transform="scale(${size})"><path d="M0 -20 L16 -6 L0 22 L-16 -6Z" fill="${col}" stroke="#1b1712" stroke-width="1.4"/><path d="M-16 -6H16M0 -20 L-6 -6 L0 22 L6 -6Z" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1"/></g>`;
}
const HEART =
  "M12 21s-8-5.2-10.2-10C0.3 7.6 2.3 3.5 6.1 3.5c2.4 0 4 1.4 5.9 3.6 1.9-2.2 3.5-3.6 5.9-3.6 3.8 0 5.8 4.1 4.3 7.5C20 15.8 12 21 12 21z";
let EID = 0;
function emblem(kind, col) {
  const u = "e" + ++EID;
  const g = `<defs><radialGradient id="${u}" cx="50%" cy="35%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".6" stop-color="#e2bd5a"/><stop offset="1" stop-color="#9c7a2c"/></radialGradient></defs>`;
  const ring = `<circle cx="60" cy="60" r="54" fill="none" stroke="#d9b85f" stroke-width="1.2"/><circle cx="60" cy="60" r="48" fill="none" stroke="#d9b85f55" stroke-width="1"/>`;
  let inner = "";
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    inner += `<line x1="${60 + 40 * Math.cos(a)}" y1="${60 + 40 * Math.sin(a)}" x2="${60 + 47 * Math.cos(a)}" y2="${60 + 47 * Math.sin(a)}" stroke="#d9b85f88"/>`;
  }
  if (kind === "gate") {
    const h = String(col || "#e2bd5a").replace("#", ""),
      lum =
        (parseInt(h.slice(0, 2), 16) * 0.3 + parseInt(h.slice(2, 4), 16) * 0.59 + parseInt(h.slice(4, 6), 16) * 0.11) /
        255,
      glow = lum < 0.2 ? "#a89cff" : col;
    const st = [
      [22, 30, 5, "#fff"],
      [98, 28, 4, glow],
      [16, 72, 3.5, glow],
      [104, 76, 5, "#fff"],
      [60, 12, 4, "#fff"],
      [30, 104, 3, glow],
      [92, 104, 3.5, "#fff"],
    ]
      .map(
        ([x, y, r, f], k) =>
          `<g transform="translate(${x} ${y})"><path class="gs" style="animation-delay:${(k * 0.33).toFixed(2)}s" d="M0 -${r * 2} Q.6 -.6 ${r * 2} 0 Q.6 .6 0 ${r * 2} Q-.6 .6 -${r * 2} 0 Q-.6 -.6 0 -${r * 2}Z" fill="${f}"/></g>`,
      )
      .join("");
    return `<svg class="emb gate-emb" viewBox="0 0 120 120"><defs><radialGradient id="${u}" cx="50%" cy="35%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".6" stop-color="#e2bd5a"/><stop offset="1" stop-color="#9c7a2c"/></radialGradient><radialGradient id="h${u}" cx="50%" cy="55%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="${glow}" stop-opacity=".8"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient><linearGradient id="d${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${glow}" stop-opacity=".55"/><stop offset="1" stop-color="${glow}" stop-opacity=".15"/></linearGradient></defs>${ring}
    <ellipse class="gate-halo" cx="60" cy="66" rx="44" ry="46" fill="url(#h${u})"/>
    <path d="M34 98V54a26 26 0 0 1 52 0v44Z" fill="url(#d${u})"/>
    <path d="M34 98V54a26 26 0 0 1 52 0v44" fill="none" stroke="url(#${u})" stroke-width="5"/><path d="M38 98V54a22 22 0 0 1 44 0v44" fill="none" stroke="${glow}" stroke-width="1.6" opacity=".9"/>
    <g class="gate-gem" transform="translate(60,64)">${gemSVG(col, 1.2)}</g>${st}</svg>`;
  }
  if (kind === "heart")
    return `<svg class="emb" viewBox="0 0 120 120">${g}${ring}${inner}<path transform="translate(26,24) scale(2.85)" d="${HEART}" fill="url(#${u})"/></svg>`;
  if (kind === "color")
    return `<svg class="emb" viewBox="0 0 120 120">${g}${ring}${inner}<circle cx="60" cy="60" r="32" fill="${col}"/><circle cx="50" cy="50" r="9" fill="#fff" opacity=".25"/></svg>`;
  if (kind === "planet") {
    const pc = {
      Sun: ["#fff3b0", "#f2a93b"],
      Moon: ["#f4f1ea", "#9aa3ad"],
      Earth: ["#bfe6ff", "#2b6cb8"],
      Mars: ["#f2a07a", "#b5412a"],
      Mercury: ["#d9d4c7", "#8a7f6b"],
      Jupiter: ["#f3d9b1", "#b0703c"],
      Venus: ["#fbe3c0", "#d9a05b"],
      Saturn: ["#f3e0a8", "#b8913c"],
      Uranus: ["#c9f1f0", "#3fb7c4"],
      Neptune: ["#9fc0ff", "#2849a8"],
      Pluto: ["#e2cfc4", "#7a5a50"],
    }[col] || ["#fff", "#888"];
    const cp = "c" + u;
    let det = "";
    if (col === "Sun")
      det = `<g stroke="#f2b13b" stroke-width="3" stroke-linecap="round">${[...Array(12)]
        .map((_, k) => {
          const a = (k * Math.PI) / 6;
          return `<line x1="${60 + 36 * Math.cos(a)}" y1="${60 + 36 * Math.sin(a)}" x2="${60 + 44 * Math.cos(a)}" y2="${60 + 44 * Math.sin(a)}"/>`;
        })
        .join("")}</g>`;
    const inside =
      {
        Moon: `<circle cx="50" cy="52" r="6" fill="#b9bfc6"/><circle cx="70" cy="66" r="8" fill="#c4c9cf"/><circle cx="64" cy="46" r="3.5" fill="#b9bfc6"/>`,
        Earth: `<path d="M36 50c6-8 16-10 20-4s-4 10 2 14 12-2 14 6-8 12-14 10-10-10-16-8-8-10-6-18z" fill="#5bb36a"/><path d="M68 36c6 0 12 4 12 8s-8 2-10 0-6-8-2-8z" fill="#5bb36a"/><path d="M62 78c6-2 12 0 12 3s-10 5-12 2z" fill="#5bb36a"/><ellipse cx="60" cy="33" rx="12" ry="3" fill="#ffffffcc"/>`,
        Mars: `<path d="M34 54c10 4 22 2 30-2s16 0 22 4" stroke="#8e2f1d" stroke-width="3" fill="none" opacity=".6"/><circle cx="68" cy="66" r="4" fill="#9c3a23" opacity=".7"/><circle cx="50" cy="42" r="3" fill="#9c3a23" opacity=".6"/>`,
        Mercury: `<circle cx="52" cy="50" r="5" fill="#9a8f7a" opacity=".7"/><circle cx="68" cy="64" r="6" fill="#9a8f7a" opacity=".6"/><circle cx="58" cy="72" r="3" fill="#9a8f7a" opacity=".6"/><circle cx="72" cy="46" r="3" fill="#9a8f7a" opacity=".6"/>`,
        Jupiter: `<rect x="28" y="44" width="64" height="5" fill="#c2834c" opacity=".7"/><rect x="28" y="54" width="64" height="7" fill="#e8c69a" opacity=".8"/><rect x="28" y="65" width="64" height="5" fill="#b0703c" opacity=".7"/><rect x="28" y="74" width="64" height="3" fill="#c2834c" opacity=".6"/><ellipse cx="70" cy="67" rx="7" ry="4" fill="#c0502e"/>`,
        Venus: `<path d="M32 50c10-6 22 6 34 0s18-4 24 2M30 64c12-6 22 6 34 0s18-2 26 2" stroke="#f6e3bf" stroke-width="4" fill="none" opacity=".7"/>`,
        Saturn: `<rect x="28" y="50" width="64" height="4" fill="#d9b86a" opacity=".7"/><rect x="28" y="62" width="64" height="5" fill="#c9a24e" opacity=".6"/>`,
        Uranus: `<rect x="28" y="56" width="64" height="5" fill="#9fe3e6" opacity=".6"/>`,
        Neptune: `<path d="M34 52c10-4 20 4 30 0s16-2 24 2M32 68c10-4 22 4 32 0" stroke="#7ea6ff" stroke-width="3" fill="none" opacity=".7"/><ellipse cx="52" cy="60" rx="6" ry="3.5" fill="#1b3378"/>`,
        Pluto: `<path d="M58 66c-6-5-10-8-10-12a5 5 0 0 1 10-2a5 5 0 0 1 10 2c0 4-4 7-10 12z" fill="#f4e4da"/>`,
      }[col] || "";
    const front =
      {
        Saturn: `<path d="M14 72 A46 11 -15 0 0 106 50" fill="none" stroke="#e6c463" stroke-width="4"/>`,
        Uranus: `<ellipse cx="60" cy="60" rx="10" ry="44" fill="none" stroke="#bdf0f2" stroke-width="2.5" transform="rotate(-8 60 60)"/>`,
      }[col] || "";
    const back =
      { Saturn: `<path d="M14 72 A46 11 -15 0 1 106 50" fill="none" stroke="#b8913c" stroke-width="4"/>` }[col] || "";
    return `<svg class="emb" viewBox="0 0 120 120"><defs><radialGradient id="${u}" cx="35%" cy="30%"><stop offset="0" stop-color="${pc[0]}"/><stop offset="1" stop-color="${pc[1]}"/></radialGradient><clipPath id="${cp}"><circle cx="60" cy="60" r="30"/></clipPath></defs>${ring}${inner}${det}${back}<circle cx="60" cy="60" r="30" fill="url(#${u})"/><g clip-path="url(#${cp})">${inside}</g><circle cx="60" cy="60" r="30" fill="url(#${u})" opacity=".25"/>${front}</svg>`;
  }
  if (kind === "pearl")
    return `<svg class="emb" viewBox="0 0 120 120"><defs><radialGradient id="${u}" cx="38%" cy="32%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#ece6da"/><stop offset="1" stop-color="#a99f8f"/></radialGradient></defs>${ring}${inner}<circle cx="60" cy="60" r="28" fill="url(#${u})"/></svg>`;
  return `<svg class="emb" viewBox="0 0 120 120">${g}${ring}${inner}<text x="60" y="76" text-anchor="middle" font-size="46" fill="url(#${u})" font-family="Georgia,serif">${col}</text></svg>`;
}
