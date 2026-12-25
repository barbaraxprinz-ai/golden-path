/* ===================== STATE ===================== */
const KEY = "golden-path-2020-v2";
let S = null;
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}
function loadS() {
  try {
    return normalize(JSON.parse(localStorage.getItem(KEY)));
  } catch (e) {
    return null;
  }
}
function normalize(st) {
  if (!st || !Array.isArray(st.players) || !st.players.length) return null;
  st.piles = st.piles || {};
  st.log = st.log || [];
  st.bonus = st.bonus || 0;
  st.helpedThisTurn = {};
  st.busy = false;
  st.rolled = 0;
  if (!SETS.some((x) => x.id === st.setId)) st.setId = SETS[0].id;
  if (st.turn >= st.players.length) st.turn = 0;
  st.level = st.level || 3;
  applyLevel(st.level);
  st._obst = false;
  st._chamber = null;
  st.players.forEach((p) => {
    p.pearls = p.pearls || 0;
    p.gems = p.gems || [];
    p.keys = (p.keys || []).filter((k) => k < 7);
    p.animals = p.animals || [];
    p.tokens = p.tokens || 0;
    p.choices = p.choices || [];
    if (p.energy == null) p.energy = 3;
    p.pos = Math.max(0, Math.min(N + 1, +p.pos || 0));
  });
  return st;
}
const setObj = () => SETS.find((s) => s.id === (S ? S.setId : "path"));
function curMap() {
  return S && S.map && S.map.length === N ? S.map : setObj().map;
}
const cur = () => S.players[S.turn];
function log(t) {
  S.log.unshift(t);
  S.log = S.log.slice(0, 120);
}
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function draw(deck) {
  if (!S.piles[deck] || !S.piles[deck].length) S.piles[deck] = shuffle(DK[deck].cards.map((_, i) => i));
  return S.piles[deck].pop();
}
function light() {
  return S.players.reduce((a, p) => a + p.pearls + p.gems.length * 2 + p.keys.length * 2 + p.tokens * 3, 0) + S.bonus;
}
function toast(t) {
  const e = $("#toast");
  e.textContent = t;
  e.classList.add("on");
  clearTimeout(e._t);
  e._t = setTimeout(() => e.classList.remove("on"), Math.min(11000, 4000 + String(t).length * 50)); // longer text stays longer
  e.onclick = () => e.classList.remove("on");
}
