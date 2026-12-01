/* ===== Motion engine (perf): pause decoration under cards, occasional gem sparkle ===== */
(() => {
  const m = $("#modal");
  if (m)
    new MutationObserver(() =>
      document.documentElement.classList.toggle("modal-open", m.classList.contains("on")),
    ).observe(m, { attributes: true, attributeFilter: ["class"] });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => {
    if (document.hidden || document.documentElement.classList.contains("modal-open")) return;
    const g = [...document.querySelectorAll(".view.on .gemflash")];
    if (!g.length) return;
    const e = g[(Math.random() * g.length) | 0];
    e.classList.remove("fl");
    void e.getBBox;
    requestAnimationFrame(() => e.classList.add("fl"));
    setTimeout(() => e.classList.remove("fl"), 900);
  }, 2600);
})();
