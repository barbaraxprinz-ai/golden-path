/* ===================== NAV ===================== */
function go(v) {
  document.querySelectorAll(".view").forEach((x) => x.classList.toggle("on", x.id === "v-" + v));
  document.querySelectorAll("nav.tabs button").forEach((b) => b.classList.toggle("on", b.dataset.v === v));
  if (v === "home") renderHome();
  if (v === "play") renderPlay();
  if (v === "cards") renderCards();
  if (v === "rules") renderRules();
  if (typeof musicPill === "function") musicPill();
  window.scrollTo({ top: 0 });
}
document.querySelectorAll("nav.tabs button").forEach(
  (b) =>
    (b.onclick = () => {
      if (b.dataset.v === "play" && !S) {
        const s = loadS();
        if (s && s.players) {
          S = s;
          S.busy = false;
        }
      }
      go(b.dataset.v);
    }),
);
renderHome();
songsLoad();
