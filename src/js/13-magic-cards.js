/* ===== Magic Recharge Cards: collect up to 3, play them when needed ===== */
function giveMagic(q, silent) {
  const M = D3.magicCards || [];
  if (!M.length || (S && S.level === 1)) return false; // First Light: magic cards open on the next journey
  q.magic = q.magic || [];
  if (q.magic.length >= 3) return false;
  const i = (Math.random() * M.length) | 0;
  q.magic.push(i);
  if (!silent) toast("✨ " + q.name + " receives a magic card: " + M[i].icon + " " + M[i].title);
  log("✨ " + q.name + " receives the magic card " + M[i].title + ".");
  return true;
}
function magicHand(p, onUse, ctx, onCancel) {
  const M = D3.magicCards || [];
  const h = p.magic || [];
  openCard({
    sfx: "none",
    th: { gem: "#7a5ad8" },
    deck: "Magic Recharge Cards",
    title: "✨ Your magic cards",
    emb: "",
    html: h.length
      ? `<p class="hint" style="margin:0 0 8px">${ctx || "Play a card when you need it – each one is a solution for a special moment."}</p><div class="ppgrid" style="grid-template-columns:1fr">${h.map((i, k) => `<button class="pptile" style="--pc:#9a7ae0;min-height:0;flex-direction:row;gap:10px;text-align:left;justify-content:flex-start" onclick="playMagic(${k})"><span class="ppi">${M[i].icon}</span><span><b>${esc(M[i].title)}</b><br><small>${esc(M[i].helps)}</small></span></button>`).join("")}</div>`
      : `<p class="lyrics">You have no magic cards yet. You receive them at Recharge Stations – or as a gift from a fellow traveller.</p>`,
    acts: [
      [
        onCancel ? "Back" : "Close",
        () => {
          closeCard();
          window._magicUse = null;
          if (onCancel) onCancel();
          else refresh();
        },
        "ghost",
      ],
    ],
  });
  window._magicUse = onUse || null;
}
function playMagic(k) {
  const p = cur(),
    M = D3.magicCards,
    i = p.magic[k],
    c = M[i];
  p.magic.splice(k, 1);
  closeCard();
  chime("heart");
  sparkle("pearl");
  log("✨ " + p.name + " plays the magic card " + c.title + ".");
  openCard({
    th: { gem: "#7a5ad8" },
    deck: "Magic Recharge Card",
    title: c.icon + " " + esc(c.title),
    emb: `<div class="ppbig">${c.icon}</div>`,
    text: `<span class="lyrics" style="font-size:1.25rem;line-height:1.45">${esc(c.text)}</span>`,
    prompt: esc(c.helps),
    reward: "+2 " + HSUN + " · ◯ a pearl may come",
    acts: [
      [
        "The magic works ✦",
        () => {
          energy(p, 2);
          maybePearl(p);
          closeCard();
          const f = window._magicUse;
          window._magicUse = null;
          if (f) f();
          else refresh();
        },
        "gold",
      ],
    ],
  });
}
