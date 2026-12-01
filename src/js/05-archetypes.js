/* ===================== ARCHETYPE FIGURES ===================== */
let LIGHT = true;
try {
  LIGHT = localStorage.getItem("gp-theme") !== "dark";
} catch (e) {}
if (location.hash === "#light") LIGHT = true;
if (location.hash === "#midnight") LIGHT = false;
if (LIGHT) {
  document.documentElement.classList.add("light");
}
const ARCH_DARK0 = {
  seeker: { robe: ["#8a5ae0", "#2a1060"], glow: "#d8c0ff", bg: "#5a3a9a" },
  healer: { robe: ["#2fb874", "#063a22"], glow: "#9cf0c0", bg: "#1f7a4a" },
  creator: { robe: ["#f0a23a", "#6a2c08"], glow: "#ffe08a", bg: "#a8601a" },
  guide: { robe: ["#36c8d8", "#06304a"], glow: "#b8f6ff", bg: "#1a7a90" },
};
const ARCH_GOLD = {
  seeker: { robe: ["#2f6ae8", "#0a1e5a"], glow: "#8fc0ff", bg: "#cfe0ff" },
  healer: { robe: ["#2fb874", "#064a2a"], glow: "#9cf0c0", bg: "#d4f4e0" },
  creator: { robe: ["#d8262a", "#6a0a12"], glow: "#ffd27a", bg: "#ffe0b0" },
  guide: { robe: ["#fff8e6", "#d6ab4a"], glow: "#f6d77e", bg: "#f8e6b8" },
};
const ARCH_LOOK = LIGHT ? ARCH_GOLD : ARCH_DARK0;
const ARCH_PERSON = {
  seeker: { skin: ["#fbe2c8", "#e8b892", "#c49070"], eye: "#6a4a2a", hair: "#9a6a3a", len: 24 },
  healer: { skin: ["#fde8d6", "#f0c8a8", "#d4a282"], eye: "#6a8aa8", hair: "#5a3a24", len: 20 },
  creator: {
    skin: ["#fff0e4", "#f6d2bc", "#dcaa90"],
    eye: "#6a9aa0",
    hair: "#a8301a",
    len: 24,
    wavy: true,
    freckles: true,
  },
  guide: {
    skin: ["#fbe0c6", "#e8b892", "#c69070"],
    eye: "#6a5a3a",
    hair: "#4a3424",
    short: true,
    glasses: true,
    beard: "#3a2a1e",
  },
};
const FIG = {
  seeker: {
    name: "The Seeker",
    robe: ["#3d74e0", "#14306e"],
    trim: "#f2cf6b",
    cloak: ["#1e3f8a", "#0c1d4a"],
    skin: ["#f7dcc2", "#e6b996", "#c78f6c"],
    hair: "#7a4e2a",
    hairHi: "#b07a48",
    eye: "#5a3a1e",
    style: "wave",
    sym: "compass",
    glow: "#ffe9a8",
  },
  healer: {
    name: "The Healer",
    robe: ["#36b87c", "#0f5a36"],
    trim: "#f6e3a8",
    cloak: null,
    skin: ["#fbe4d2", "#eec3a2", "#d29e7e"],
    hair: "#4a2e1c",
    hairHi: "#7a5236",
    eye: "#5a7a96",
    style: "long",
    sym: "heart",
    glow: "#b8f6d0",
  },
  creator: {
    name: "The Creator",
    robe: ["#e0362e", "#7a0e14"],
    trim: "#f6cf5a",
    cloak: null,
    skin: ["#fdeee2", "#f4d0b8", "#d8a88c"],
    hair: "#b0381c",
    hairHi: "#e0703a",
    eye: "#4f8a8c",
    style: "curl",
    sym: "brush",
    glow: "#ffd27a",
    freckles: true,
  },
  alchemist: {
    name: "The Alchemist",
    robe: ["#8a5ad8", "#3a1a6e"],
    trim: "#f2cf6b",
    cloak: ["#5a2e9a", "#2a0e4a"],
    skin: ["#f6dcc6", "#e2b496", "#c08a6a"],
    hair: "#d8d4cc",
    hairHi: "#ffffff",
    eye: "#4a5a7a",
    style: "bun",
    sym: "chalice",
    glow: "#f6dc8a",
  },
  lantern: {
    name: "The Lantern Bearer",
    robe: ["#f0a040", "#9a4a10"],
    trim: "#fff0b8",
    cloak: ["#c86a20", "#6a2a08"],
    skin: ["#fbe6d4", "#f0c8a8", "#d0a080"],
    hair: "#c89a52",
    hairHi: "#f2d08a",
    eye: "#6a5a3a",
    style: "wave",
    sym: "lanternHigh",
    glow: "#ffe08a",
  },
  magician: {
    name: "The Magician",
    robe: ["#9a7ad0", "#4e3388"],
    trim: "#f2cf6b",
    cloak: ["#1e2e86", "#0a1242"],
    skin: ["#f8dcc8", "#eab89a", "#c8907a"],
    hair: "#7a5836",
    hairHi: "#a8845a",
    eye: "#5a6a7a",
    style: "slick",
    sym: "wand",
    glow: "#e0d0ff",
    beard: "#7a5836b8",
    cape: true,
  },
  teacher: {
    name: "The Teacher",
    robe: ["#c8507a", "#6a1a3a"],
    trim: "#f2cf6b",
    cloak: null,
    skin: ["#f6dcc4", "#e6b898", "#c69072"],
    hair: "#4a2e1e",
    hairHi: "#7a5236",
    eye: "#5a4a32",
    style: "wave",
    sym: "book",
    glow: "#ffd8e4",
    glasses: true,
  },
  child: {
    name: "The Playful Child",
    robe: ["#f6c838", "#e0901a"],
    trim: "#ffffff",
    cloak: null,
    skin: ["#fde6d4", "#f4c8a8", "#dca482"],
    hair: "#c87a3a",
    hairHi: "#f0a860",
    eye: "#4a7aa8",
    style: "curl",
    sym: "balloon",
    glow: "#fff0a8",
    scale: 0.8,
    freckles: true,
  },
  guardian: {
    name: "The Guardian",
    robe: ["#2a8a9a", "#0c3a4a"],
    trim: "#e8c66a",
    cloak: ["#1a4a6a", "#081e30"],
    skin: ["#c08a62", "#9a6440", "#6e4228"],
    hair: "#1a120c",
    hairHi: "#4a3a2a",
    eye: "#2a1a0e",
    style: "crop",
    sym: "shield",
    glow: "#a8f0f0",
  },
  guide: {
    name: "The Guide",
    robe: ["#fffaf0", "#d9b65e"],
    trim: "#c9952e",
    cloak: ["#e8d4a0", "#b8862e"],
    skin: ["#f6d8bc", "#e2b28c", "#c28a66"],
    hair: "#3e2c1e",
    hairHi: "#6a5038",
    eye: "#5a4a32",
    style: "short",
    sym: "staff",
    glow: "#fff3b8",
    beard: "#3a2a1c",
    glasses: true,
  },
};
let FUID = 0;

function personSVG(k, S) {
  const P = FIG[k],
    u = "pf" + ++FUID,
    cx = 60,
    hy = 36,
    light = S === "light";
  const robeA = light ? "#ffffff" : P.robe[0],
    robeB = light ? P.robe[0] : P.robe[1];
  const defs = `<defs>
   <linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${robeA}" stop-opacity="${light ? 0.95 : 1}"/><stop offset="1" stop-color="${robeB}" stop-opacity="${light ? 0.55 : 1}"/></linearGradient>
   <linearGradient id="${u}sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="${light ? 0.05 : 0.32}"/><stop offset=".38" stop-color="#fff" stop-opacity="${light ? 0.35 : 0.16}"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${light ? 0.05 : 0.34}"/></linearGradient>
   ${P.cloak ? `<linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light ? "#fff" : P.cloak[0]}"/><stop offset="1" stop-color="${light ? P.cloak[0] : P.cloak[1]}" stop-opacity="${light ? 0.5 : 1}"/></linearGradient>` : ""}
   <radialGradient id="${u}sk" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="${P.skin[0]}"/><stop offset=".62" stop-color="${P.skin[1]}"/><stop offset="1" stop-color="${P.skin[2]}"/></radialGradient>
   <radialGradient id="${u}g"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${P.glow}"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>
   <radialGradient id="${u}au" cx="50%" cy="45%"><stop offset="0" stop-color="${P.glow}" stop-opacity=".75"/><stop offset=".6" stop-color="${P.glow}" stop-opacity=".12"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>
   <linearGradient id="${u}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4c0"/><stop offset=".5" stop-color="#f2c85a"/><stop offset="1" stop-color="#a8761e"/></linearGradient>
   <linearGradient id="${u}hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.hairHi}"/><stop offset=".55" stop-color="${P.hair}"/><stop offset="1" stop-color="${P.hair}"/></linearGradient>
   <clipPath id="${u}el"><path d="M${cx - 7.4} ${hy} Q${cx - 4.6} ${hy - 2.7} ${cx - 1.8} ${hy} Q${cx - 4.6} ${hy + 1.9} ${cx - 7.4} ${hy}Z"/></clipPath>
   <clipPath id="${u}er"><path d="M${cx + 1.8} ${hy} Q${cx + 4.6} ${hy - 2.7} ${cx + 7.4} ${hy} Q${cx + 4.6} ${hy + 1.9} ${cx + 1.8} ${hy}Z"/></clipPath>
   <filter id="${u}bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>`;

  // ---- hair behind head
  const H = P.style;
  let hairBack = "";
  if (H === "wave")
    hairBack = `<path d="M${cx - 12.6} ${hy - 3} C${cx - 15} ${hy + 8} ${cx - 14.5} ${hy + 17} ${cx - 11} ${hy + 22} Q${cx - 7} ${hy + 20} ${cx - 7.5} ${hy + 12} L${cx + 7.5} ${hy + 12} Q${cx + 7} ${hy + 20} ${cx + 11} ${hy + 22} C${cx + 14.5} ${hy + 17} ${cx + 15} ${hy + 8} ${cx + 12.6} ${hy - 3}Z" fill="url(#${u}hair)"/>`;
  if (H === "long")
    hairBack = `<path d="M${cx - 12.8} ${hy - 4} C${cx - 15.5} ${hy + 10} ${cx - 15} ${hy + 28} ${cx - 12} ${hy + 36} Q${cx - 8} ${hy + 33} ${cx - 7.6} ${hy + 14} L${cx + 7.6} ${hy + 14} Q${cx + 8} ${hy + 33} ${cx + 12} ${hy + 36} C${cx + 15} ${hy + 28} ${cx + 15.5} ${hy + 10} ${cx + 12.8} ${hy - 4}Z" fill="url(#${u}hair)"/>`;
  if (H === "slick")
    hairBack = `<path d="M${cx - 12.2} ${hy - 5} C${cx - 13.2} ${hy + 1} ${cx - 12.8} ${hy + 4} ${cx - 11} ${hy + 6} Q${cx} ${hy + 8} ${cx + 11} ${hy + 6} C${cx + 12.8} ${hy + 4} ${cx + 13.2} ${hy + 1} ${cx + 12.2} ${hy - 5}Z" fill="url(#${u}hair)"/>`;
  if (H === "curl")
    hairBack =
      `<path d="M${cx - 13} ${hy - 4} C${cx - 18} ${hy + 8} ${cx - 17} ${hy + 24} ${cx - 13} ${hy + 32} Q${cx - 8} ${hy + 28} ${cx - 7.6} ${hy + 14} L${cx + 7.6} ${hy + 14} Q${cx + 8} ${hy + 28} ${cx + 13} ${hy + 32} C${cx + 17} ${hy + 24} ${cx + 18} ${hy + 8} ${cx + 13} ${hy - 4}Z" fill="url(#${u}hair)"/>` +
      [-1, 1]
        .map((d) =>
          [0, 1, 2, 3, 4]
            .map(
              (i) =>
                `<circle cx="${cx + d * (14 - i * 0.3)}" cy="${hy + 2 + i * 6}" r="3.1" fill="${i % 2 ? P.hair : P.hairHi}" opacity=".9"/>`,
            )
            .join(""),
        )
        .join("");

  // ---- body
  const sh = 57; // shoulder y
  const robe = `<path d="M${cx - 15} ${sh} Q${cx - 20} ${sh + 4} ${cx - 21} ${sh + 16} L${cx - 28} 182 Q${cx} 190 ${cx + 28} 182 L${cx + 21} ${sh + 16} Q${cx + 20} ${sh + 4} ${cx + 15} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 15} ${sh}Z" fill="url(#${u}r)"/>
   <path d="M${cx - 15} ${sh} Q${cx - 20} ${sh + 4} ${cx - 21} ${sh + 16} L${cx - 28} 182 Q${cx} 190 ${cx + 28} 182 L${cx + 21} ${sh + 16} Q${cx + 20} ${sh + 4} ${cx + 15} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 15} ${sh}Z" fill="url(#${u}sh)"/>
   <path d="M${cx - 9} 118 Q${cx - 12} 150 ${cx - 16} 184 M${cx + 3} 120 Q${cx + 4} 152 ${cx + 6} 187 M${cx + 13} 116 Q${cx + 17} 150 ${cx + 20} 184" stroke="#000" stroke-opacity="${light ? 0.06 : 0.16}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
   <path d="M${cx - 28} 182 Q${cx} 190 ${cx + 28} 182" stroke="${P.trim}" stroke-width="2.4" fill="none"/>
   <path d="M${cx - 8} ${sh - 3} Q${cx} ${sh + 6} ${cx + 8} ${sh - 3}" stroke="${P.trim}" stroke-width="2" fill="none"/>
   <path d="M${cx - 20} 108 Q${cx} 113 ${cx + 20} 108" stroke="${P.trim}" stroke-width="3" fill="none" stroke-linecap="round"/>
   <circle cx="${cx}" cy="111.5" r="2.6" fill="url(#${u}gold)"/>`;
  const cloak = P.cloak
    ? `<path d="M${cx - 15} ${sh} Q${cx - 26} ${sh + 10} ${cx - 31} 181 Q${cx - 26} 185 ${cx - 22} 183 Q${cx - 20} 120 ${cx - 12} ${sh + 4}Z M${cx + 15} ${sh} Q${cx + 26} ${sh + 10} ${cx + 31} 181 Q${cx + 26} 185 ${cx + 22} 183 Q${cx + 20} 120 ${cx + 12} ${sh + 4}Z" fill="url(#${u}c)"/>
   <path d="M${cx - 31} 181 Q${cx - 26} 185 ${cx - 22} 183 M${cx + 31} 181 Q${cx + 26} 185 ${cx + 22} 183" stroke="${P.trim}" stroke-width="1.6" fill="none"/>`
    : "";
  // ---- storybook outfits: lifelike clothing and a walking pose
  let storyBody = "";
  if (S === "story") {
    const legs = (
      col,
      shoe,
      top,
    ) => `<path d="M${cx - 11} ${top} L${cx - 11.5} 183 L${cx - 2.5} 183 L${cx - 1} ${top}Z" fill="${col}"/><path d="M${cx + 1} ${top} L${cx + 9} 184 L${cx + 18} 182 L${cx + 11} ${top}Z" fill="${col}"/><path d="M${cx - 9} ${top} L${cx - 10} 183" stroke="#000" stroke-opacity=".15" stroke-width="1.4"/>
      <path d="M${cx - 12.5} 181 Q${cx - 12} 187 ${cx - 6} 187.6 L${cx - 1.5} 187.6 Q${cx - 1} 183 ${cx - 3} 181Z" fill="${shoe}"/><path d="M${cx + 8} 181 Q${cx + 8} 188 ${cx + 15} 188.6 L${cx + 21} 188 Q${cx + 21} 183 ${cx + 17} 180.6Z" fill="${shoe}"/>`;
    const shade = (d) => `<path d="${d}" fill="url(#${u}sh)"/>`;
    if (k === "seeker") {
      const coat = `M${cx - 15} ${sh} Q${cx - 20} ${sh + 4} ${cx - 21} ${sh + 16} L${cx - 25} 146 Q${cx} 152 ${cx + 25} 146 L${cx + 21} ${sh + 16} Q${cx + 20} ${sh + 4} ${cx + 15} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 15} ${sh}Z`;
      storyBody =
        legs("#6a4a2e", "#4a2e18", 140) +
        `<path d="${coat}" fill="url(#${u}r)"/>` +
        shade(coat) +
        `<path d="M${cx} ${sh - 2} L${cx} 150" stroke="#0c1d4a" stroke-opacity=".5" stroke-width="1"/>${[80, 94, 108, 122].map((y) => `<circle cx="${cx + 2.6}" cy="${y}" r="1.3" fill="url(#${u}gold)"/>`).join("")}
         <path d="M${cx - 25} 146 Q${cx} 152 ${cx + 25} 146" stroke="${P.trim}" stroke-width="2" fill="none"/>
         <path d="M${cx - 13} ${sh - 2} Q${cx - 20} ${sh + 2} ${cx - 17} ${sh + 12} Q${cx} ${sh + 18} ${cx + 17} ${sh + 12} Q${cx + 20} ${sh + 2} ${cx + 13} ${sh - 2}" fill="#1e3f8a" stroke="${P.trim}" stroke-width="1"/>
         <path d="M${cx + 13} ${sh + 2} L${cx - 18} 120" stroke="#7a4a22" stroke-width="2.6"/><rect x="${cx - 27}" y="116" width="15" height="13" rx="3" fill="#8a5a2a"/><path d="M${cx - 27} 120 L${cx - 12} 120" stroke="#6a4018" stroke-width="1"/><circle cx="${cx - 19.5}" cy="123" r="1.4" fill="url(#${u}gold)"/>`;
    }
    if (k === "healer") {
      const dress = `M${cx - 14} ${sh} Q${cx - 19} ${sh + 6} ${cx - 17} ${sh + 24} Q${cx - 14} 104 ${cx - 15} 108 L${cx - 26} 184 Q${cx} 191 ${cx + 26} 184 L${cx + 15} 108 Q${cx + 14} 104 ${cx + 17} ${sh + 24} Q${cx + 19} ${sh + 6} ${cx + 14} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 14} ${sh}Z`;
      storyBody =
        `<path d="${dress}" fill="url(#${u}r)"/>` +
        shade(dress) +
        `<path d="M${cx - 10} 120 Q${cx - 14} 152 ${cx - 18} 186 M${cx + 2} 122 Q${cx + 3} 156 ${cx + 5} 189 M${cx + 12} 118 Q${cx + 16} 152 ${cx + 19} 186" stroke="#000" stroke-opacity=".14" stroke-width="1.4" fill="none"/>
         <path d="M${cx - 15} 106 Q${cx} 110 ${cx + 15} 106" stroke="${P.trim}" stroke-width="2.6" fill="none"/>
         <path d="M${cx - 26} 184 Q${cx} 191 ${cx + 26} 184" stroke="${P.trim}" stroke-width="2" fill="none"/>
         <path d="M${cx - 16} ${sh - 1} Q${cx - 24} ${sh + 14} ${cx - 22} ${sh + 40} Q${cx - 16} ${sh + 44} ${cx - 12} ${sh + 38} Q${cx - 14} ${sh + 16} ${cx} ${sh + 10} Q${cx + 14} ${sh + 16} ${cx + 12} ${sh + 38} Q${cx + 16} ${sh + 44} ${cx + 22} ${sh + 40} Q${cx + 24} ${sh + 14} ${cx + 16} ${sh - 1} Q${cx} ${sh + 4} ${cx - 16} ${sh - 1}Z" fill="#c8f0d8" fill-opacity=".85" stroke="#eafff2" stroke-width=".8"/>
         <ellipse cx="${cx - 6}" cy="188" rx="5" ry="2.2" fill="#a8763a"/><ellipse cx="${cx + 8}" cy="189.6" rx="5.4" ry="2.4" fill="#a8763a"/>`;
    }
    if (k === "creator") {
      const dress = `M${cx - 14} ${sh} Q${cx - 19} ${sh + 6} ${cx - 17} ${sh + 24} Q${cx - 14} 104 ${cx - 15} 108 L${cx - 24} 166 Q${cx} 172 ${cx + 24} 166 L${cx + 15} 108 Q${cx + 14} 104 ${cx + 17} ${sh + 24} Q${cx + 19} ${sh + 6} ${cx + 14} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 14} ${sh}Z`;
      const apron = `M${cx - 12} 100 Q${cx} 104 ${cx + 12} 100 L${cx + 17} 158 Q${cx} 163 ${cx - 17} 158Z`;
      storyBody =
        `<path d="M${cx - 8} 160 L${cx - 8.5} 183 L${cx - 3.5} 183 L${cx - 3} 160Z M${cx + 4} 160 L${cx + 10} 184 L${cx + 15} 183 L${cx + 9} 160Z" fill="${P.skin[1]}"/>
         <path d="M${cx - 12} 181 Q${cx - 12} 187 ${cx - 6} 187.4 L${cx - 1.5} 187.4 Q${cx - 1} 183 ${cx - 3.4} 181Z M${cx + 8} 181 Q${cx + 8} 188 ${cx + 15} 188.6 L${cx + 20.5} 188 Q${cx + 20.5} 183 ${cx + 16} 180.6Z" fill="#7a1a14"/>` +
        `<path d="${dress}" fill="url(#${u}r)"/>` +
        shade(dress) +
        `<path d="M${cx - 24} 166 Q${cx} 172 ${cx + 24} 166" stroke="${P.trim}" stroke-width="2" fill="none"/>
         <path d="${apron}" fill="#fff4e0"/><path d="M${cx - 12} 100 Q${cx - 6} 92 ${cx - 9} ${sh + 6} M${cx + 12} 100 Q${cx + 6} 92 ${cx + 9} ${sh + 6}" stroke="#fff4e0" stroke-width="2.4" fill="none"/>
         ${[
           ["#2f7fd0", -6, 120],
           ["#f6c838", 5, 128],
           ["#3fae5a", -3, 140],
           ["#c8288a", 8, 146],
           ["#e0362e", 0, 112],
         ]
           .map(([c, dx, y]) => `<circle cx="${cx + dx}" cy="${y}" r="2.2" fill="${c}" opacity=".85"/>`)
           .join("")}
         <path d="M${cx - 6} 132 h12 v8 h-12z" fill="none" stroke="#e0c890" stroke-width="1"/>`;
    }
    if (k === "alchemist" || k === "lantern" || k === "guardian" || k === "teacher") {
      const robeD = `M${cx - 15} ${sh} Q${cx - 20} ${sh + 4} ${cx - 21} ${sh + 16} L${cx - 26} ${k === "guardian" ? 156 : 184} Q${cx} ${k === "guardian" ? 162 : 191} ${cx + 26} ${k === "guardian" ? 156 : 184} L${cx + 21} ${sh + 16} Q${cx + 20} ${sh + 4} ${cx + 15} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 15} ${sh}Z`;
      const hood =
        k === "lantern"
          ? `<path d="M${cx - 13} ${sh - 1} Q${cx - 22} ${sh + 4} ${cx - 19} ${sh + 14} Q${cx} ${sh + 20} ${cx + 19} ${sh + 14} Q${cx + 22} ${sh + 4} ${cx + 13} ${sh - 1}" fill="#c86a20" stroke="${P.trim}" stroke-width="1"/>`
          : "";
      const capeD = `M${cx - 15} ${sh} Q${cx - 31} ${sh + 10} ${cx - 39} 184 Q${cx - 33} 189 ${cx - 26} 186 L${cx - 22} ${sh + 14}Z M${cx + 15} ${sh} Q${cx + 31} ${sh + 10} ${cx + 39} 184 Q${cx + 33} 189 ${cx + 26} 186 L${cx + 22} ${sh + 14}Z`;
      const star = (x, y, r) =>
        `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}Z" fill="url(#${u}gold)"/>`;
      const cape = P.cape
        ? `<path d="${capeD}" fill="url(#${u}c)"/><path d="M${cx - 39} 184 Q${cx - 33} 189 ${cx - 26} 186 M${cx + 39} 184 Q${cx + 33} 189 ${cx + 26} 186" stroke="${P.trim}" stroke-width="1.6" fill="none"/>` +
          [
            [-25, 92, 2.4],
            [-30, 122, 3],
            [-33, 152, 2.6],
            [-30, 176, 2.2],
            [25, 92, 2.4],
            [30, 122, 3],
            [33, 152, 2.6],
            [30, 176, 2.2],
            [-27, 106, 1.4],
            [27, 138, 1.5],
            [-28, 164, 1.4],
            [32, 166, 1.4],
          ]
            .map(([dx, y, r]) => star(cx + dx, y, r))
            .join("")
        : "";
      const stars =
        k === "magician"
          ? [
              [-12, 130, 1.8],
              [10, 146, 1.6],
              [-6, 166, 1.8],
              [14, 176, 1.5],
            ]
              .map(([dx, y, r]) => star(cx + dx, y, r))
              .join("")
          : "";
      const sash =
        k === "alchemist"
          ? `<path d="M${cx - 14} ${sh + 2} L${cx + 16} 110 L${cx + 12} 116 L${cx - 18} ${sh + 8}Z" fill="#f2cf6b" opacity=".9"/>${["☉", "☽", "△", "▽"].map((g, i) => `<text x="${cx - 10 + i * 7}" y="${sh + 14 + i * 9}" font-size="5" fill="#5a2e9a">${g}</text>`).join("")}`
          : "";
      const belt =
        k === "guardian"
          ? `<path d="M${cx - 20} 106 Q${cx} 112 ${cx + 20} 106" stroke="#6a4018" stroke-width="4" fill="none"/><rect x="${cx - 3}" y="105" width="6" height="6" rx="1" fill="url(#${u}gold)"/>`
          : `<path d="M${cx - 20} 108 Q${cx} 113 ${cx + 20} 108" stroke="${P.trim}" stroke-width="2.6" fill="none"/>`;
      storyBody =
        cape +
        (k === "guardian"
          ? legs("#2a2a34", "#3a2412", 150)
          : `<ellipse cx="${cx - 7}" cy="188" rx="5.4" ry="2.4" fill="#5a3a22"/><ellipse cx="${cx + 8}" cy="189.6" rx="5.8" ry="2.6" fill="#5a3a22"/>`) +
        (P.cloak && !P.cape
          ? `<path d="M${cx - 15} ${sh} Q${cx - 27} ${sh + 10} ${cx - 31} 181 Q${cx - 26} 185 ${cx - 22} 183 Q${cx - 20} 120 ${cx - 12} ${sh + 4}Z M${cx + 15} ${sh} Q${cx + 27} ${sh + 10} ${cx + 31} 181 Q${cx + 26} 185 ${cx + 22} 183 Q${cx + 20} 120 ${cx + 12} ${sh + 4}Z" fill="url(#${u}c)"/>`
          : "") +
        `<path d="${robeD}" fill="url(#${u}r)"/><path d="${robeD}" fill="url(#${u}sh)"/><path d="M${cx - 10} 120 Q${cx - 13} 150 ${cx - 17} 180 M${cx + 12} 118 Q${cx + 15} 150 ${cx + 18} 180" stroke="#000" stroke-opacity=".14" stroke-width="1.3" fill="none"/>` +
        hood +
        sash +
        stars +
        belt +
        `<path d="M${cx - 26} ${k === "guardian" ? 156 : 184} Q${cx} ${k === "guardian" ? 162 : 191} ${cx + 26} ${k === "guardian" ? 156 : 184}" stroke="${P.trim}" stroke-width="2" fill="none"/>`;
    }
    if (k === "child") {
      const tee = `M${cx - 14} ${sh} Q${cx - 17} ${sh + 3} ${cx - 16} ${sh + 14} Q${cx - 14} ${sh + 30} ${cx - 13} 112 L${cx - 15} 136 Q${cx} 140 ${cx + 15} 136 L${cx + 13} 112 Q${cx + 14} ${sh + 30} ${cx + 16} ${sh + 14} Q${cx + 17} ${sh + 3} ${cx + 14} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 14} ${sh}Z`;
      storyBody =
        legs("#3a7ad8", "#e0362e", 132) +
        `<path d="${tee}" fill="url(#${u}r)"/>` +
        shade(tee) +
        `<path d="M${cx - 15} 136 Q${cx} 140 ${cx + 15} 136" stroke="#fff" stroke-width="1.6" fill="none"/>` +
        [
          [-7, 90, "#e0362e"],
          [6, 100, "#2f7fd0"],
          [-4, 116, "#3fae5a"],
          [8, 124, "#c8288a"],
        ]
          .map(([dx, y, c]) => `<circle cx="${cx + dx}" cy="${y}" r="2.6" fill="${c}" opacity=".9"/>`)
          .join("");
    }
    if (k === "magician") {
      const capeD = `M${cx - 16} ${sh - 1} Q${cx - 32} ${sh + 10} ${cx - 39} 184 Q${cx} 194 ${cx + 39} 184 Q${cx + 32} ${sh + 10} ${cx + 16} ${sh - 1} Q${cx} ${sh - 6} ${cx - 16} ${sh - 1}Z`;
      const star = (x, y, r) =>
        `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}Z" fill="url(#${u}gold)"/>`;
      const tunic = `M${cx - 16} ${sh} Q${cx - 19} ${sh + 3} ${cx - 18} ${sh + 14} Q${cx - 15} ${sh + 34} ${cx - 12} 108 L${cx - 15} 150 Q${cx} 154 ${cx + 15} 150 L${cx + 12} 108 Q${cx + 15} ${sh + 34} ${cx + 18} ${sh + 14} Q${cx + 19} ${sh + 3} ${cx + 16} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 16} ${sh}Z`;
      storyBody =
        `<path d="${capeD}" fill="url(#${u}c)"/><path d="M${cx - 39} 184 Q${cx} 194 ${cx + 39} 184" stroke="${P.trim}" stroke-width="1.8" fill="none"/>` +
        [
          [-24, 90, 2.4],
          [-29, 118, 3],
          [-32, 148, 2.6],
          [-30, 174, 2.2],
          [24, 90, 2.4],
          [29, 118, 3],
          [32, 148, 2.6],
          [30, 174, 2.2],
          [-26, 104, 1.4],
          [27, 134, 1.5],
          [-27, 162, 1.4],
          [31, 162, 1.4],
          [-20, 180, 1.8],
          [0, 168, 2.2],
          [20, 180, 1.8],
          [-19, 160, 1.4],
          [19, 158, 1.5],
          [0, 186, 1.4],
        ]
          .map(([dx, y, r]) => star(cx + dx, y, r))
          .join("") +
        legs("#1c2440", "#3a2416", 146) +
        `<path d="${tunic}" fill="url(#${u}r)"/>` +
        shade(tunic) +
        `<path d="M${cx - 15} 150 Q${cx} 154 ${cx + 15} 150" stroke="${P.trim}" stroke-width="1.8" fill="none"/><path d="M${cx - 8} ${sh - 3} Q${cx} ${sh + 5} ${cx + 8} ${sh - 3}" stroke="${P.trim}" stroke-width="1.8" fill="none"/>` +
        `<path d="M${cx - 13} 107 Q${cx} 111 ${cx + 13} 107" stroke="${P.trim}" stroke-width="3" fill="none"/><circle cx="${cx}" cy="109.5" r="2.4" fill="url(#${u}gold)"/>` +
        `<path d="M${cx - 16} ${sh} Q${cx - 10} ${sh + 6} ${cx - 6} ${sh + 2} M${cx + 16} ${sh} Q${cx + 10} ${sh + 6} ${cx + 6} ${sh + 2}" stroke="${P.trim}" stroke-width="1.4" fill="none"/><circle cx="${cx - 13}" cy="${sh + 1}" r="2.4" fill="url(#${u}gold)"/><circle cx="${cx + 13}" cy="${sh + 1}" r="2.4" fill="url(#${u}gold)"/>` +
        [
          [-6, 126, 1.5],
          [7, 136, 1.4],
        ]
          .map(([dx, y, r]) => star(cx + dx, y, r))
          .join("");
    }
    if (k === "guide") {
      const coat = `M${cx - 15} ${sh} Q${cx - 21} ${sh + 4} ${cx - 22} ${sh + 16} L${cx - 27} 172 Q${cx - 16} 176 ${cx - 6} 172 L${cx - 4} ${sh + 10} L${cx + 4} ${sh + 10} L${cx + 6} 172 Q${cx + 16} 176 ${cx + 27} 172 L${cx + 22} ${sh + 16} Q${cx + 21} ${sh + 4} ${cx + 15} ${sh} Q${cx + 8} ${sh - 4} ${cx} ${sh - 4} Q${cx - 8} ${sh - 4} ${cx - 15} ${sh}Z`;
      storyBody =
        legs("#3a3a48", "#2a1a10", 150) +
        `<path d="M${cx - 8} ${sh} L${cx - 8} 152 L${cx + 8} 152 L${cx + 8} ${sh}Z" fill="#fffdf6"/><path d="M${cx - 6} 104 L${cx + 6} 104" stroke="#8a6a3a" stroke-width="3"/>` +
        `<path d="${coat}" fill="url(#${u}r)"/>` +
        shade(coat) +
        `<path d="M${cx - 27} 172 Q${cx - 16} 176 ${cx - 6} 172 M${cx + 6} 172 Q${cx + 16} 176 ${cx + 27} 172" stroke="${P.trim}" stroke-width="1.8" fill="none"/>
         <path d="M${cx - 6} ${sh - 2} Q${cx} ${sh + 4} ${cx + 6} ${sh - 2} L${cx + 5} ${sh + 30} L${cx + 1} ${sh + 30} L${cx} ${sh + 6} L${cx - 1} ${sh + 44} L${cx - 5} ${sh + 44}Z" fill="${P.trim}"/>`;
    }
  }
  // feet (walking: right foot forward)
  const feet = `<ellipse cx="${cx - 8}" cy="186.5" rx="6" ry="2.6" fill="#5a3a22"/><ellipse cx="${cx + 9}" cy="188.5" rx="6.4" ry="2.8" fill="#6a4628"/>`;
  // neck
  const neck = `<path d="M${cx - 4} ${hy + 11} L${cx - 4.6} ${sh - 1} Q${cx} ${sh + 2} ${cx + 4.6} ${sh - 1} L${cx + 4} ${hy + 11}Z" fill="url(#${u}sk)"/><path d="M${cx - 4} ${hy + 12} Q${cx} ${hy + 15} ${cx + 4} ${hy + 12}" stroke="#8a5a3a" stroke-opacity=".18" stroke-width="1.4" fill="none"/>`;

  // ---- arms (sleeve as tapered path) & hands
  const sleeve = (x1, y1, x2, y2, x3, y3, w) => {
    const sleeveCol = S === "story" && P.shirt ? P.shirt : `url(#${u}r)`;
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${sleeveCol}" stroke-width="${w + 2}" stroke-linecap="round"/>
      <path d="M${x2} ${y2} L${x3} ${y3}" stroke="${sleeveCol}" stroke-width="${w - 0.5}" stroke-linecap="round"/>
      <path d="M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}" stroke="#000" stroke-opacity="${light ? 0.04 : 0.13}" stroke-width="${w * 0.4}" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="translate(1.8,.6)"/>
      <path d="M${x2} ${y2} L${x3} ${y3}" stroke="#fff" stroke-opacity=".18" stroke-width="1.2" stroke-linecap="round" transform="translate(-2,0)"/>
      <circle cx="${x3}" cy="${y3}" r="${(w - 0.5) / 2 + 0.2}" fill="none" stroke="${P.trim}" stroke-width="1.5" opacity=".95"/>`;
  };
  const hand = (x, y, r = 4.2) => `<ellipse cx="${x}" cy="${y + 1.2}" rx="${r}" ry="${r * 1.15}" fill="url(#${u}sk)"/>
    <path d="M${x - r * 0.75} ${y + 1.6} l-.3 ${r * 0.9} M${x - r * 0.25} ${y + 2.2} l-.1 ${r * 1.05} M${x + r * 0.25} ${y + 2.2} l.1 ${r * 1.05} M${x + r * 0.7} ${y + 1.6} l.3 ${r * 0.85}" stroke="#9a6a4a" stroke-opacity=".3" stroke-width=".55" stroke-linecap="round"/>
    <ellipse cx="${x - r * 0.9}" cy="${y + 0.6}" rx="${r * 0.38}" ry="${r * 0.7}" fill="url(#${u}sk)" transform="rotate(-25 ${x - r * 0.9} ${y + 0.6})"/>`;
  let arms = "",
    symBack = "",
    symFront = "";
  if (P.sym === "compass") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 20, sh + 22, cx - 7, sh + 30, 9) +
      sleeve(cx + 13.5, sh + 5, cx + 20, sh + 22, cx + 7, sh + 30, 9);
    const ox = cx,
      oy = sh + 30;
    symFront =
      `<circle cx="${ox}" cy="${oy}" r="16" fill="url(#${u}g)" opacity=".7"/><circle cx="${ox}" cy="${oy}" r="7.4" fill="url(#${u}gold)" stroke="#8a5a14" stroke-width=".8"/><circle cx="${ox}" cy="${oy}" r="5.6" fill="#fffaf0"/><path d="M${ox} ${oy - 4.8} L${ox + 1.4} ${oy} L${ox} ${oy + 4.8} L${ox - 1.4} ${oy}Z" fill="#c8302a"/><path d="M${ox} ${oy} L${ox + 1.4} ${oy} L${ox} ${oy + 4.8} L${ox - 1.4} ${oy}Z" fill="#3a3a4a"/><circle cx="${ox}" cy="${oy}" r=".8" fill="url(#${u}gold)"/>` +
      hand(cx - 7.5, sh + 31) +
      hand(cx + 7.5, sh + 31);
  }
  if (P.sym === "chalice") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 21, sh + 22, cx - 7, sh + 30, 9) +
      sleeve(cx + 13.5, sh + 5, cx + 21, sh + 22, cx + 7, sh + 30, 9);
    const qx = cx,
      qy = sh + 22;
    symFront =
      `<circle cx="${qx}" cy="${qy}" r="20" fill="url(#${u}g)"/><path d="M${qx - 8} ${qy - 6} Q${qx - 8} ${qy + 5} ${qx} ${qy + 6} Q${qx + 8} ${qy + 5} ${qx + 8} ${qy - 6}Z" fill="url(#${u}gold)" stroke="#8a5a14" stroke-width=".7"/><ellipse cx="${qx}" cy="${qy - 6}" rx="8" ry="2" fill="#fff4c0" stroke="#a8761e" stroke-width=".6"/><path d="M${qx - 1.4} ${qy + 6} L${qx - 1.2} ${qy + 10} L${qx + 1.2} ${qy + 10} L${qx + 1.4} ${qy + 6}Z" fill="url(#${u}gold)"/><ellipse cx="${qx}" cy="${qy + 10.6}" rx="5" ry="1.6" fill="url(#${u}gold)"/><path d="M${qx - 3} ${qy - 7} q1.5 -5 0 -8 M${qx + 2} ${qy - 7} q-1.4 -4 .6 -7" stroke="#fff6c8" stroke-width="1" fill="none" opacity=".9"/><circle cx="${qx - 5}" cy="${qy - 1}" r="1" fill="#fff" opacity=".7"/>` +
      hand(cx - 7.5, sh + 31) +
      hand(cx + 7.5, sh + 31);
  }
  if (P.sym === "lanternHigh") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 21, sh + 24, cx - 20, sh + 44, 9) +
      hand(cx - 20, sh + 48) +
      sleeve(cx + 13.5, sh + 5, cx + 25, sh - 4, cx + 25, sh - 18, 9);
    const lx = cx + 26,
      ly = sh - 30;
    symBack = [
      [14, 30],
      [100, 40],
      [22, 82],
      [104, 92],
      [92, 6],
      [30, 6],
    ]
      .map(
        ([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="${5 - (i % 2)}" fill="url(#${u}g)"/><circle cx="${x}" cy="${y}" r="1.2" fill="#fff"/>`,
      )
      .join("");
    symFront =
      hand(cx + 25, sh - 19, 4.2) +
      `<circle cx="${lx}" cy="${ly}" r="22" fill="url(#${u}g)" opacity=".9"/><path d="M${lx} ${sh - 21} L${lx} ${ly + 10}" stroke="#a8761e" stroke-width="1.2"/><path d="M${lx - 5} ${ly - 9} L${lx + 5} ${ly - 9} L${lx + 6.5} ${ly - 6} L${lx - 6.5} ${ly - 6}Z" fill="url(#${u}gold)"/><rect x="${lx - 5.5}" y="${ly - 6}" width="11" height="13" rx="2" fill="#fff8dc" fill-opacity=".85" stroke="url(#${u}gold)" stroke-width="1.6"/><path d="M${lx} ${ly + 4} q-2.8 -3.6 0 -7.6 q2.8 4 0 7.6Z" fill="#ffb238"/><path d="M${lx} ${ly + 3.4} q-1.3 -2 0 -4.2 q1.3 2.2 0 4.2Z" fill="#fff6c0"/><path d="M${lx - 6.5} ${ly + 7} L${lx + 6.5} ${ly + 7} L${lx + 4.5} ${ly + 10} L${lx - 4.5} ${ly + 10}Z" fill="url(#${u}gold)"/><path d="M${lx - 3} ${ly - 9} Q${lx} ${ly - 14} ${lx + 3} ${ly - 9}" stroke="url(#${u}gold)" stroke-width="1.2" fill="none"/>`;
  }
  if (P.sym === "shield") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 22, sh + 22, cx - 12, sh + 34, 9.5) +
      sleeve(cx + 13.5, sh + 5, cx + 22, sh + 24, cx + 22, sh + 44, 9.5) +
      hand(cx + 22, sh + 48);
    const gx = cx - 8,
      gy = sh + 40;
    symFront = `<circle cx="${gx}" cy="${gy}" r="26" fill="url(#${u}g)" opacity=".85"/><circle cx="${gx}" cy="${gy}" r="15" fill="url(#${u}gold)" stroke="#8a5a14" stroke-width="1"/><circle cx="${gx}" cy="${gy}" r="12" fill="#0c3a4a" stroke="#f6dc8a" stroke-width="1"/><path d="M${gx} ${gy + 6} C${gx - 8} ${gy + 1} ${gx - 6} ${gy - 6} ${gx - 3} ${gy - 5.6} C${gx - 1.4} ${gy - 5.4} ${gx} ${gy - 4} ${gx} ${gy - 3} C${gx} ${gy - 4} ${gx + 1.4} ${gy - 5.4} ${gx + 3} ${gy - 5.6} C${gx + 6} ${gy - 6} ${gx + 8} ${gy + 1} ${gx} ${gy + 6}Z" fill="url(#${u}gold)"/><path d="M${gx - 10} ${gy - 6} Q${gx - 6} ${gy - 11} ${gx} ${gy - 12}" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" fill="none"/>`;
  }
  if (P.sym === "lantern") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 20, sh + 26, cx - 22, sh + 46, 9) +
      hand(cx - 22, sh + 50) +
      sleeve(cx + 13.5, sh + 5, cx + 23, sh + 22, cx + 22, sh + 36, 9) +
      hand(cx + 21, sh + 39);
    const lx = cx + 21,
      ly = sh + 52;
    symFront = `<circle cx="${lx}" cy="${ly}" r="20" fill="url(#${u}g)" opacity=".85"/><path d="M${lx} ${sh + 41} L${lx} ${ly - 9}" stroke="#a8761e" stroke-width="1.2"/><path d="M${lx - 5} ${ly - 9} L${lx + 5} ${ly - 9} L${lx + 6.5} ${ly - 6} L${lx - 6.5} ${ly - 6}Z" fill="url(#${u}gold)"/><rect x="${lx - 5.5}" y="${ly - 6}" width="11" height="13" rx="2" fill="#fff8dc" fill-opacity=".85" stroke="url(#${u}gold)" stroke-width="1.6"/><path d="M${lx} ${ly + 4} q-2.8 -3.6 0 -7.6 q2.8 4 0 7.6Z" fill="#ffb238"/><path d="M${lx} ${ly + 3.4} q-1.3 -2 0 -4.2 q1.3 2.2 0 4.2Z" fill="#fff6c0"/><path d="M${lx - 6.5} ${ly + 7} L${lx + 6.5} ${ly + 7} L${lx + 4.5} ${ly + 10} L${lx - 4.5} ${ly + 10}Z" fill="url(#${u}gold)"/>`;
  }
  if (P.sym === "heart") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 21, sh + 22, cx - 7, sh + 30, 9) +
      sleeve(cx + 13.5, sh + 5, cx + 21, sh + 22, cx + 7, sh + 30, 9);
    const hx = cx,
      hyy = sh + 24;
    symFront =
      `<circle cx="${hx}" cy="${hyy}" r="22" fill="url(#${u}g)" opacity=".9"/><path d="M${hx} ${hyy + 8} C${hx - 12} ${hyy} ${hx - 9} ${hyy - 9} ${hx - 4.5} ${hyy - 8.5} C${hx - 2} ${hyy - 8.2} ${hx} ${hyy - 6} ${hx} ${hyy - 4.5} C${hx} ${hyy - 6} ${hx + 2} ${hyy - 8.2} ${hx + 4.5} ${hyy - 8.5} C${hx + 9} ${hyy - 9} ${hx + 12} ${hyy} ${hx} ${hyy + 8}Z" fill="#3fd48a" stroke="#eafff2" stroke-width="1.2"/><path d="M${hx - 5} ${hyy - 5} q-2.4 1.6 -2 4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".8"/>` +
      hand(cx - 7, sh + 31) +
      hand(cx + 7, sh + 31);
  }
  if (P.sym === "brush") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 22, sh + 22, cx - 18, sh + 38, 9) +
      sleeve(cx + 13.5, sh + 5, cx + 25, sh + 12, cx + 30, sh - 2, 9);
    // palette in left hand
    symBack = "";
    symFront =
      `<g transform="rotate(-18 ${cx - 19} ${sh + 42})"><ellipse cx="${cx - 19}" cy="${sh + 42}" rx="11" ry="7.5" fill="#e8c890" stroke="#a8763a" stroke-width="1"/>${["#e0362e", "#f6c838", "#3fae5a", "#2f7fd0", "#c8288a"].map((c, i) => `<circle cx="${cx - 26 + i * 3.6}" cy="${sh + 40 + (i % 2) * 2}" r="1.7" fill="${c}"/>`).join("")}</g>` +
      hand(cx - 18, sh + 41) +
      `<path d="M${cx + 30} ${sh - 3} L${cx + 42} ${sh - 26}" stroke="#7a4a22" stroke-width="2.6" stroke-linecap="round"/><path d="M${cx + 41} ${sh - 24} L${cx + 44} ${sh - 30} L${cx + 46} ${sh - 29} L${cx + 43.5} ${sh - 22.5}Z" fill="url(#${u}gold)"/><path d="M${cx + 44.5} ${sh - 30} q2.5 -4 1.5 -7 q-3 2 -3.5 6.5Z" fill="#e0362e"/>` +
      [
        [52, 0],
        [56, -4],
        [50, -8],
      ]
        .map(
          ([dx, dy], i) =>
            `<circle cx="${cx + dx}" cy="${sh - 38 + dy}" r="${10 - i * 3}" fill="url(#${u}g)" opacity=".85"/>`,
        )
        .join("") +
      `<path d="M${cx + 50} ${sh - 44} l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2Z" fill="#fff"/>` +
      hand(cx + 30, sh - 3);
  }
  if (P.sym === "book") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 21, sh + 22, cx - 9, sh + 32, 9) +
      sleeve(cx + 13.5, sh + 5, cx + 21, sh + 22, cx + 9, sh + 32, 9);
    const bx = cx,
      by = sh + 30;
    symFront =
      `<circle cx="${bx}" cy="${by - 4}" r="20" fill="url(#${u}g)" opacity=".8"/><path d="M${bx} ${by - 9} Q${bx - 8} ${by - 12} ${bx - 15} ${by - 9} L${bx - 15} ${by + 4} Q${bx - 8} ${by + 1} ${bx} ${by + 4}Z" fill="#fffaf0" stroke="#a8761e" stroke-width=".8"/><path d="M${bx} ${by - 9} Q${bx + 8} ${by - 12} ${bx + 15} ${by - 9} L${bx + 15} ${by + 4} Q${bx + 8} ${by + 1} ${bx} ${by + 4}Z" fill="#fffaf0" stroke="#a8761e" stroke-width=".8"/><path d="M${bx} ${by - 9} L${bx} ${by + 4}" stroke="#a8761e" stroke-width=".8"/>` +
      [0, 1, 2]
        .map(
          (i) =>
            `<path d="M${bx - 12} ${by - 6 + i * 3} Q${bx - 7} ${by - 7.5 + i * 3} ${bx - 3} ${by - 6 + i * 3} M${bx + 3} ${by - 6 + i * 3} Q${bx + 7} ${by - 7.5 + i * 3} ${bx + 12} ${by - 6 + i * 3}" stroke="#c8a870" stroke-width=".6" fill="none"/>`,
        )
        .join("") +
      `<path d="M${bx} ${by - 12} q-2 -6 0 -10 q2 4 0 10Z M${bx - 7} ${by - 13} l-2 -6 M${bx + 7} ${by - 13} l2 -6" stroke="#f2cf6b" stroke-width="1" fill="#f6dc8a" opacity=".8"/>` +
      hand(cx - 10, sh + 33) +
      hand(cx + 10, sh + 33);
  }
  if (P.sym === "balloon") {
    arms =
      sleeve(cx - 12.5, sh + 5, cx - 22, sh + 14, cx - 30, sh + 4, 8) +
      sleeve(cx + 12.5, sh + 5, cx + 22, sh - 4, cx + 24, sh - 18, 8);
    const ax = cx + 30,
      ay = sh - 62;
    symBack =
      `<path d="M${cx + 24} ${sh - 20} Q${cx + 20} ${sh - 40} ${ax} ${ay + 13}" stroke="#a8761e" stroke-width=".8" fill="none"/>` +
      [
        [10, 40],
        [100, 120],
        [16, 110],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="url(#${u}gold)"/>`)
        .join("");
    symFront =
      hand(cx - 30, sh + 3, 3.8) +
      hand(cx + 24, sh - 19, 3.8) +
      `<circle cx="${ax}" cy="${ay}" r="20" fill="url(#${u}g)" opacity=".9"/><path d="M${ax} ${ay + 12} C${ax - 16} ${ay + 2} ${ax - 12} ${ay - 12} ${ax - 6} ${ay - 11} C${ax - 3} ${ay - 10.6} ${ax} ${ay - 8} ${ax} ${ay - 6} C${ax} ${ay - 8} ${ax + 3} ${ay - 10.6} ${ax + 6} ${ay - 11} C${ax + 12} ${ay - 12} ${ax + 16} ${ay + 2} ${ax} ${ay + 12}Z" fill="url(#${u}gold)" stroke="#a8761e" stroke-width=".7"/><path d="M${ax - 7} ${ay - 7} q-3 2 -2 6" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M${ax - 1.5} ${ay + 12} l1.5 2 1.5 -2Z" fill="#a8761e"/>`;
  }
  if (P.sym === "wand") {
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 22, sh + 22, cx - 14, sh + 34, 9) +
      sleeve(cx + 13.5, sh + 5, cx + 25, sh + 12, cx + 30, sh - 2, 9);
    const wx = cx + 43,
      wy = sh - 26,
      gx = cx - 14,
      gy = sh + 40;
    symBack = [
      [18, 24],
      [98, 14],
      [106, 52],
      [14, 70],
    ]
      .map(
        ([x, y], i) =>
          `<path d="M${x} ${y - 4} l1.2 2.8 2.8 1.2 -2.8 1.2 -1.2 2.8 -1.2 -2.8 -2.8 -1.2 2.8 -1.2Z" fill="url(#${u}gold)" opacity="${0.9 - i * 0.12}"/>`,
      )
      .join("");
    symFront =
      `<circle cx="${gx}" cy="${gy}" r="14" fill="url(#${u}g)" opacity=".9"/><rect x="${gx - 5}" y="${gy - 3}" width="10" height="8" rx="1.2" fill="#8a5ad8" stroke="#f6dc8a" stroke-width=".8"/><path d="M${gx} ${gy - 3} v8 M${gx - 5} ${gy + 1} h10" stroke="#f6dc8a" stroke-width="1.2"/><path d="M${gx} ${gy - 3} q-4 -4 -5 -1 q1 2 5 1 q4 -4 5 -1 q-1 2 -5 1Z" fill="#f6dc8a"/>` +
      hand(cx - 14, sh + 35) +
      `<path d="M${cx + 30} ${sh - 3} L${wx} ${wy}" stroke="#1a1430" stroke-width="2.8" stroke-linecap="round"/><path d="M${wx - 2} ${wy + 4} L${wx} ${wy}" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>` +
      `<circle cx="${wx}" cy="${wy}" r="13" fill="url(#${u}g)"/><path d="M${wx} ${wy - 7} l1.8 4.6 4.8 .4 -3.7 3 1.2 4.8 -4.1 -2.6 -4.1 2.6 1.2 -4.8 -3.7 -3 4.8 -.4Z" fill="url(#${u}gold)" stroke="#fff6c8" stroke-width=".6"/>` +
      [
        [8, -12, 1.6],
        [12, 2, 1.2],
        [-6, -14, 1.3],
        [16, -6, 1],
      ]
        .map(([dx, dy, r]) => `<circle cx="${wx + dx}" cy="${wy + dy}" r="${r}" fill="#fff"/>`)
        .join("") +
      hand(cx + 30, sh - 3);
  }
  if (P.sym === "staff") {
    const sx = cx + 26;
    symBack =
      `<path d="M${sx} ${sh - 36} L${sx + 1} 187" stroke="#8a5a2a" stroke-width="3.4" stroke-linecap="round"/><path d="M${sx - 0.6} ${sh - 30} L${sx} 187" stroke="#c8925a" stroke-width="1" opacity=".7"/>` +
      `<circle cx="${sx}" cy="${sh - 42}" r="18" fill="url(#${u}g)"/><path d="M${sx} ${sh - 52} l2.6 6.8 7.2 .4 -5.6 4.6 1.9 7 -6.1 -4 -6.1 4 1.9 -7 -5.6 -4.6 7.2 -.4Z" fill="url(#${u}gold)" stroke="#fff6c8" stroke-width=".8"/>`;
    arms =
      sleeve(cx - 13.5, sh + 5, cx - 22, sh + 22, cx - 26, sh + 34, 9) +
      sleeve(cx + 13.5, sh + 5, cx + 22, sh + 16, cx + 26, sh + 28, 9);
    symFront =
      hand(cx + 26, sh + 30, 4.4) +
      `<g transform="rotate(-25 ${cx - 27} ${sh + 37})"><ellipse cx="${cx - 27}" cy="${sh + 38}" rx="4.4" ry="5" fill="url(#${u}sk)"/><path d="M${cx - 30} ${sh + 35} l-.6 -4 M${cx - 27.6} ${sh + 34} l-.2 -4.4 M${cx - 25.2} ${sh + 34.4} l.4 -4" stroke="url(#${u}sk)" stroke-width="2" stroke-linecap="round"/></g>`;
  }

  // ---- head & face
  const face = `<path d="M${cx - 10.6} ${hy - 3} C${cx - 11} ${hy - 12} ${cx - 6} ${hy - 15.5} ${cx} ${hy - 15.5} C${cx + 6} ${hy - 15.5} ${cx + 11} ${hy - 12} ${cx + 10.6} ${hy - 3} C${cx + 10.4} ${hy + 3} ${cx + 9.2} ${hy + 7} ${cx + 6.6} ${hy + 10} C${cx + 4.6} ${hy + 12.4} ${cx + 2.4} ${hy + 13.6} ${cx} ${hy + 13.6} C${cx - 2.4} ${hy + 13.6} ${cx - 4.6} ${hy + 12.4} ${cx - 6.6} ${hy + 10} C${cx - 9.2} ${hy + 7} ${cx - 10.4} ${hy + 3} ${cx - 10.6} ${hy - 3}Z" fill="url(#${u}sk)"/>
   <ellipse cx="${cx - 10.8}" cy="${hy + 1}" rx="1.8" ry="3" fill="${P.skin[1]}"/><ellipse cx="${cx + 10.8}" cy="${hy + 1}" rx="1.8" ry="3" fill="${P.skin[1]}"/>`;
  const eye = (
    ex,
    cl,
  ) => `<path d="M${ex - 2.8} ${hy} Q${ex} ${hy - 2.7} ${ex + 2.8} ${hy} Q${ex} ${hy + 1.9} ${ex - 2.8} ${hy}Z" fill="#fffaf4"/>
   <g clip-path="url(#${u}${cl})"><circle cx="${ex}" cy="${hy - 0.3}" r="1.75" fill="${P.eye}"/><circle cx="${ex}" cy="${hy - 0.3}" r=".85" fill="#1a0e06"/><circle cx="${ex + 0.6}" cy="${hy - 0.9}" r=".45" fill="#fff"/><path d="M${ex - 3} ${hy - 2.2} Q${ex} ${hy - 3.4} ${ex + 3} ${hy - 2.2} L${ex + 3} ${hy - 1.2} Q${ex} ${hy - 2.2} ${ex - 3} ${hy - 1.2}Z" fill="#5a2e14" opacity=".22"/></g>
   <path d="M${ex - 2.8} ${hy} Q${ex} ${hy - 2.7} ${ex + 2.8} ${hy}" stroke="#2a160a" stroke-width=".75" fill="none" stroke-linecap="round"/>`;
  const brows = `<path d="M${cx - 7.6} ${hy - 4.4} Q${cx - 4.6} ${hy - 5.9} ${cx - 1.8} ${hy - 4.6}" stroke="${P.hair}" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M${cx + 1.8} ${hy - 4.6} Q${cx + 4.6} ${hy - 5.9} ${cx + 7.6} ${hy - 4.4}" stroke="${P.hair}" stroke-width="1" fill="none" stroke-linecap="round"/>`;
  const nose = `<path d="M${cx - 0.2} ${hy + 1} Q${cx - 1.6} ${hy + 4.8} ${cx - 0.6} ${hy + 5.6} Q${cx + 0.6} ${hy + 6.1} ${cx + 1.4} ${hy + 5.4}" stroke="#a8704c" stroke-opacity=".55" stroke-width=".7" fill="none" stroke-linecap="round"/>`;
  const mouth = `<path d="M${cx - 3.6} ${hy + 8.2} Q${cx} ${hy + 11.2} ${cx + 3.6} ${hy + 8.2} Q${cx} ${hy + 9.6} ${cx - 3.6} ${hy + 8.2}Z" fill="#c8605a"/><path d="M${cx - 3.6} ${hy + 8.2} Q${cx} ${hy + 9.2} ${cx + 3.6} ${hy + 8.2}" stroke="#8a3a34" stroke-width=".5" fill="none"/>`;
  const blush = `<ellipse cx="${cx - 6.4}" cy="${hy + 5}" rx="2.6" ry="1.6" fill="#f08a80" opacity=".28"/><ellipse cx="${cx + 6.4}" cy="${hy + 5}" rx="2.6" ry="1.6" fill="#f08a80" opacity=".28"/>`;
  const freck = P.freckles
    ? [
        [-6, 3],
        [-5, 4.4],
        [-7.2, 4.2],
        [6, 3],
        [5, 4.4],
        [7.2, 4.2],
        [-1, 3.4],
        [1, 3.4],
      ]
        .map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${hy + dy}" r=".42" fill="#b06a3a" opacity=".6"/>`)
        .join("")
    : "";
  const glasses = P.glasses
    ? `<g fill="none" stroke="#5a4a3a" stroke-width=".7"><circle cx="${cx - 4.6}" cy="${hy - 0.2}" r="3.6"/><circle cx="${cx + 4.6}" cy="${hy - 0.2}" r="3.6"/><path d="M${cx - 1} ${hy - 0.6} Q${cx} ${hy - 1.4} ${cx + 1} ${hy - 0.6} M${cx - 8.2} ${hy - 0.6} L${cx - 10.4} ${hy - 1.4} M${cx + 8.2} ${hy - 0.6} L${cx + 10.4} ${hy - 1.4}"/></g>`
    : "";
  const beard = P.beard
    ? `<path d="M${cx - 9.6} ${hy + 2} C${cx - 9.4} ${hy + 9} ${cx - 5} ${hy + 15.4} ${cx} ${hy + 15.6} C${cx + 5} ${hy + 15.4} ${cx + 9.4} ${hy + 9} ${cx + 9.6} ${hy + 2} Q${cx + 8} ${hy + 7} ${cx + 4.2} ${hy + 7.4} Q${cx} ${hy + 6.2} ${cx - 4.2} ${hy + 7.4} Q${cx - 8} ${hy + 7} ${cx - 9.6} ${hy + 2}Z" fill="${P.beard}" opacity=".92"/><path d="M${cx - 3.4} ${hy + 9} Q${cx} ${hy + 11} ${cx + 3.4} ${hy + 9}" stroke="#c8605a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
    : "";

  // ---- hair front
  let hairFront = "";
  if (H === "wave")
    hairFront = `<path d="M${cx - 11.4} ${hy - 2} C${cx - 12.6} ${hy - 14} ${cx - 5} ${hy - 18.6} ${cx + 1} ${hy - 17.8} C${cx + 8} ${hy - 17.6} ${cx + 12.6} ${hy - 12} ${cx + 11.4} ${hy - 2} Q${cx + 10} ${hy - 8} ${cx + 6} ${hy - 10.6} Q${cx} ${hy - 9.2} ${cx - 4} ${hy - 11.6} Q${cx - 8.6} ${hy - 9} ${cx - 11.4} ${hy - 2}Z" fill="url(#${u}hair)"/><path d="M${cx - 6} ${hy - 15} Q${cx - 1} ${hy - 17} ${cx + 4} ${hy - 15.6}" stroke="#fff" stroke-opacity=".3" stroke-width=".9" fill="none" stroke-linecap="round"/>`;
  if (H === "long")
    hairFront = `<path d="M${cx - 11.4} ${hy - 1} C${cx - 12.6} ${hy - 14} ${cx - 5.6} ${hy - 18} ${cx} ${hy - 17.6} C${cx + 5.6} ${hy - 18} ${cx + 12.6} ${hy - 14} ${cx + 11.4} ${hy - 1} Q${cx + 9.6} ${hy - 9} ${cx + 1} ${hy - 12.4} L${cx} ${hy - 15} L${cx - 1} ${hy - 12.4} Q${cx - 9.6} ${hy - 9} ${cx - 11.4} ${hy - 1}Z" fill="url(#${u}hair)"/><path d="M${cx - 1} ${hy - 16} Q${cx - 6} ${hy - 15} ${cx - 9} ${hy - 9} M${cx + 1} ${hy - 16} Q${cx + 6} ${hy - 15} ${cx + 9} ${hy - 9}" stroke="#fff" stroke-opacity=".25" stroke-width=".8" fill="none"/><circle cx="${cx - 11}" cy="${hy - 8}" r="2.4" fill="#f6e3a8"/><circle cx="${cx - 11}" cy="${hy - 8}" r="1" fill="#ffb8c8"/>`;
  if (H === "curl")
    hairFront =
      `<path d="M${cx - 12} ${hy - 1} C${cx - 14} ${hy - 15} ${cx - 6} ${hy - 19.4} ${cx} ${hy - 18.6} C${cx + 6} ${hy - 19.4} ${cx + 14} ${hy - 15} ${cx + 12} ${hy - 1} Q${cx + 10.6} ${hy - 9} ${cx + 5} ${hy - 11} Q${cx + 1} ${hy - 8.6} ${cx - 3} ${hy - 11.4} Q${cx - 9.4} ${hy - 9.6} ${cx - 12} ${hy - 1}Z" fill="url(#${u}hair)"/>` +
      [
        [-9, -14],
        [-4, -17.4],
        [2, -18],
        [7.6, -15.6],
        [11, -10],
        [-11.6, -8],
      ]
        .map(([dx, dy], i) => `<circle cx="${cx + dx}" cy="${hy + dy}" r="3" fill="${i % 2 ? P.hairHi : P.hair}"/>`)
        .join("");
  if (H === "bun")
    hairFront = `<circle cx="${cx}" cy="${hy - 17}" r="6.6" fill="url(#${u}hair)"/><path d="M${cx - 11} ${hy - 2} C${cx - 12} ${hy - 14} ${cx - 6} ${hy - 17.4} ${cx} ${hy - 17} C${cx + 6} ${hy - 17.4} ${cx + 12} ${hy - 14} ${cx + 11} ${hy - 2} Q${cx + 9} ${hy - 10} ${cx} ${hy - 11.6} Q${cx - 9} ${hy - 10} ${cx - 11} ${hy - 2}Z" fill="url(#${u}hair)"/><path d="M${cx - 8} ${hy - 12} Q${cx - 2} ${hy - 16} ${cx + 6} ${hy - 13}" stroke="#a8a49c" stroke-width=".6" fill="none"/><path d="M${cx - 4} ${hy - 20} l8 4" stroke="#c9952e" stroke-width="1.2"/>`;
  if (H === "slick")
    hairFront = `<path d="M${cx - 11.2} ${hy - 3} C${cx - 12.6} ${hy - 15} ${cx - 5} ${hy - 19.4} ${cx + 1} ${hy - 19} C${cx + 8} ${hy - 18.8} ${cx + 12.8} ${hy - 13} ${cx + 11.4} ${hy - 3} Q${cx + 10.8} ${hy - 9.6} ${cx + 7.4} ${hy - 12.2} Q${cx + 2} ${hy - 13.6} ${cx - 3.4} ${hy - 12.8} Q${cx - 9} ${hy - 11.2} ${cx - 11.2} ${hy - 3}Z" fill="url(#${u}hair)"/><path d="M${cx - 3} ${hy - 13} Q${cx + 3} ${hy - 17.6} ${cx + 10} ${hy - 12} M${cx - 6} ${hy - 12} Q${cx - 1} ${hy - 17.4} ${cx + 7} ${hy - 16.4} M${cx - 9} ${hy - 9} Q${cx - 7} ${hy - 16} ${cx - 1} ${hy - 18}" stroke="${P.hairHi}" stroke-opacity=".7" stroke-width=".7" fill="none" stroke-linecap="round"/>`;
  if (H === "crop")
    hairFront =
      `<path d="M${cx - 10.8} ${hy - 3} C${cx - 11.6} ${hy - 14} ${cx - 6} ${hy - 16.6} ${cx} ${hy - 16.4} C${cx + 6} ${hy - 16.6} ${cx + 11.6} ${hy - 14} ${cx + 10.8} ${hy - 3} Q${cx + 10} ${hy - 9} ${cx + 6} ${hy - 10.4} Q${cx} ${hy - 11.6} ${cx - 6} ${hy - 10.4} Q${cx - 10} ${hy - 9} ${cx - 10.8} ${hy - 3}Z" fill="url(#${u}hair)"/>` +
      [
        [-8, -12],
        [-4, -14.4],
        [0, -15],
        [4, -14.4],
        [8, -12],
        [-10, -7],
        [10, -7],
      ]
        .map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${hy + dy}" r="2" fill="${P.hair}"/>`)
        .join("");
  if (H === "short")
    hairFront = `<path d="M${cx - 11} ${hy - 3} C${cx - 12} ${hy - 14} ${cx - 6} ${hy - 17.6} ${cx} ${hy - 17.2} C${cx + 6} ${hy - 17.6} ${cx + 12} ${hy - 14} ${cx + 11} ${hy - 3} Q${cx + 10.4} ${hy - 9} ${cx + 7} ${hy - 11} Q${cx + 1} ${hy - 12.6} ${cx - 4} ${hy - 11.6} Q${cx - 8.6} ${hy - 10.2} ${cx - 11} ${hy - 3}Z" fill="url(#${u}hair)"/><path d="M${cx - 10.8} ${hy - 3} L${cx - 11} ${hy + 2.6} L${cx - 9.6} ${hy + 1.4}Z M${cx + 10.8} ${hy - 3} L${cx + 11} ${hy + 2.6} L${cx + 9.6} ${hy + 1.4}Z" fill="${P.hair}"/><path d="M${cx - 6} ${hy - 15} q4 -1.8 8 -1 M${cx + 3} ${hy - 15.6} q3 .2 5 2" stroke="#9a8a7a" stroke-opacity=".7" stroke-width=".6" fill="none"/>`;

  const head =
    face +
    eye(cx - 4.6, "el") +
    eye(cx + 4.6, "er") +
    brows +
    nose +
    blush +
    freck +
    beard +
    mouth +
    glasses +
    hairFront;

  // ---- style-specific framing
  let pre = "",
    post = "";
  if (S === "mini") {
    // painted miniature on a gold base
    pre = `<ellipse cx="60" cy="192" rx="40" ry="9" fill="#000" opacity=".25" filter="url(#${u}bl)"/><ellipse cx="60" cy="190" rx="36" ry="9.5" fill="#7a5418"/><rect x="24" y="184" width="72" height="6" fill="#a8761e"/><ellipse cx="60" cy="184" rx="36" ry="9.5" fill="url(#${u}gold)"/><ellipse cx="60" cy="184" rx="30" ry="7" fill="none" stroke="#fff4c0" stroke-opacity=".6" stroke-width=".8"/>`;
  }
  if (S === "story") {
    // storybook: soft aura + ground shadow
    pre = `<ellipse cx="60" cy="96" rx="58" ry="90" fill="url(#${u}au)"/><ellipse cx="62" cy="189" rx="34" ry="4.6" fill="#5a4020" opacity=".22"/>`;
  }
  if (S === "light") {
    // light being: glowing outline, sparkles
    pre = `<ellipse cx="60" cy="100" rx="58" ry="96" fill="url(#${u}au)"/><g filter="url(#${u}bl)" opacity=".9"><path d="M${cx - 15} ${sh} Q${cx - 20} ${sh + 4} ${cx - 21} ${sh + 16} L${cx - 28} 182 Q${cx} 190 ${cx + 28} 182 L${cx + 21} ${sh + 16} Q${cx + 20} ${sh + 4} ${cx + 15} ${sh}Z" fill="${P.glow}"/><circle cx="${cx}" cy="${hy}" r="16" fill="${P.glow}"/></g>`;
    post = [
      [14, 40, 2.2],
      [104, 60, 1.8],
      [20, 130, 1.6],
      [100, 150, 2.4],
      [30, 90, 1.2],
      [96, 104, 1.3],
      [60, 8, 2],
    ]
      .map(
        ([x, y, r]) =>
          `<path d="M${x} ${y - r * 2.4} L${x + r * 0.5} ${y - r * 0.5} L${x + r * 2.4} ${y} L${x + r * 0.5} ${y + r * 0.5} L${x} ${y + r * 2.4} L${x - r * 0.5} ${y + r * 0.5} L${x - r * 2.4} ${y} L${x - r * 0.5} ${y - r * 0.5}Z" fill="#fff" opacity=".9"/>`,
      )
      .join("");
  }
  const body = `${symBack}${hairBack}${S === "story" ? storyBody : cloak + robe + feet}${neck}${arms}${head}${symFront}`;
  return `<svg viewBox="0 -12 120 214" xmlns="http://www.w3.org/2000/svg">${defs}${pre}${P.scale ? `<g transform="translate(60 190) scale(${P.scale}) translate(-60 -190)">${body}</g>` : body}${post}</svg>`;
}

function archSVG(id, size) {
  const st = LIGHT ? "story" : "light";
  let svg = personSVG(FIG[id] ? id : "seeker", st);
  const small = size && size < 80;
  const w = size || 140,
    h = small ? w : Math.round((w * 214) / 120);
  if (small) svg = svg.replace('viewBox="0 -12 120 214"', 'viewBox="32 6 56 56"');
  return svg.replace(
    "<svg ",
    `<svg width="${w}" height="${h}" style="display:block;margin:4px auto;${small ? "border-radius:50%;" : ""}" `,
  );
}
