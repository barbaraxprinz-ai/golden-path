function pick(title, idxs, cb) {
  if (!idxs.length) {
    toast("No one else is still on the path.");
    return;
  }
  openCard({
    deck: "Choose",
    title: esc(title),
    emb: emblem("heart"),
    acts: idxs
      .map((i) => [
        `<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${S.players[i].color};margin-right:8px"></span>` +
          esc(S.players[i].name),
        () => {
          closeCard();
          cb(i);
        },
        "opt",
      ])
      .concat([["Cancel", closeCard, "ghost"]]),
  });
}
function nextTurn() {
  DOTCTX = null;
  if (S) S._chamber = null;
  if (S && S._room && !S.roomDone && !S.over) {
    S._room = false;
    S.busy = true;
    refresh();
    setTimeout(() => {
      S.busy = false;
      secretRoom(() => nextTurn());
    }, 300);
    return;
  }
  S.turnNo = (S.turnNo || 0) + 1;
  const calm = S.turnNo - (S.lastSurprise || -9) < 4 || learning();
  if (
    S &&
    !S.over &&
    !calm &&
    !S._sign &&
    DK.signs &&
    !cur().done &&
    !S.players.every((q) => q.done) &&
    Math.random() < 0.25
  ) {
    S._sign = true;
    S.lastSurprise = S.turnNo;
    S.rolled = 0;
    S.busy = true;
    refresh();
    chime("gate");
    setTimeout(() => {
      S.busy = false;
      DK.chests && Math.random() < 0.35
        ? openChest(DK.chests.cards[draw("chests")])
        : DK.funny && Math.random() < 0.3
          ? drawDeck("funny")
          : DK.helping && Math.random() < 0.4
            ? drawDeck("helping")
            : DK.elevator && Math.random() < 0.25
              ? drawDeck("elevator")
              : D3.fiveElements && Math.random() < 0.2
                ? fiveElementCard()
                : showSign();
    }, 350);
    return;
  }
  if (S) S._sign = false;
  if (S && !S.over && !calm && !S._held && DK.held && !S.players.every((q) => q.done) && Math.random() < 0.15) {
    S._held = true;
    S.lastSurprise = S.turnNo;
    S.busy = true;
    refresh();
    setTimeout(() => {
      S.busy = false;
      showHeld(() => nextTurn());
    }, 300);
    return;
  }
  if (S) S._held = false;
  if (
    S &&
    !S.over &&
    !calm &&
    !S._wheel &&
    !cur().done &&
    !S.players.every((q) => q.done) &&
    (DK.wheel || DK.wings2) &&
    Math.random() < (window.WHEEL_P || 0.08)
  ) {
    S._wheel = true;
    S.lastSurprise = S.turnNo;
    S.busy = true;
    refresh();
    chime("gate");
    toast("✨ Surprise! A bright wheel appears for " + cur().name + "…");
    setTimeout(() => {
      S.busy = false;
      drawDeck("wheel");
    }, 900);
    return;
  }
  if (S) S._wheel = false;
  if (
    S &&
    !S.over &&
    !calm &&
    D3.rainbow &&
    !S._rain &&
    !S.players.every((q) => q.done) &&
    Math.random() < ((S.players[(S.turn + 1) % S.players.length].energy || 0) <= 1 ? 0.35 : 0.06)
  ) {
    S._rain = true;
    S.lastSurprise = S.turnNo;
    S.busy = true;
    refresh();
    setTimeout(() => {
      S.busy = false;
      underRainbow(() => nextTurn());
    }, 300);
    return;
  }
  if (S) S._rain = false;
  if (
    window.KIDS_DRAGON &&
    S &&
    !S.over &&
    !S.dragonSaid &&
    !S.players.every((q) => q.done) &&
    S.turnNo >= 8 &&
    (Math.random() < 0.18 || S.players.some((q) => q.pos >= 22))
  ) {
    S.dragonSaid = true;
    S.lastSurprise = S.turnNo;
    S.busy = true;
    refresh();
    setTimeout(() => {
      S.busy = false;
      dragonSays(() => nextTurn());
    }, 300);
    return;
  }
  if (S.players.every((q) => q.done)) {
    S.over = true;
    S.rolled = 0;
    refresh();
    setTimeout(() => wayBack(finale), 500);
    return;
  }
  S.rolled = 0;
  S.helpedThisTurn = {};
  S._secretRoll = 0;
  {
    const fl = S.flowNext === S.turn && !cur().done;
    S.flowNext = null;
    if (fl) {
      log("🌊 " + cur().name + " rolls again – in the flow.");
      setTimeout(() => toast("🌊 Flow-ON – roll again!"), 300);
    } else S.turn = (S.turn + 1) % S.players.length;
  }
  {
    const n = cur();
    if (n.heartRest > 0) n.heartRest--;
  }
  if ((S.moonLeft || 0) > 0) {
    S.moonLeft--;
    if (!S.moonLeft) {
      document.body.classList.remove("moon");
      log("🌕 The full moon night ends.");
    }
  }
  refresh();
  if (!learning()) {
    if (fogTick()) return;
    if (occasion()) return;
  }
  const nx = cur();
  if (!nx.done && DK.magic && stage(nx) > (nx.stageSeen || 0)) {
    nx.stageSeen = stage(nx);
    save();
    setTimeout(() => upLevel(nx), 350);
    return;
  }
  if (!nx.done && !nx.above && nx.pos >= 20) {
    nx.above = true;
    save();
    setTimeout(() => fromAbove(nx), 350);
    return;
  }
  if (!nx.done)
    toast(
      nx.energy != null && nx.energy <= 1
        ? "💛 " + nx.name + ", your battery is low – a pause, a breath or a song will help."
        : "✦ " + encourage(nx),
    );
}
function fromAbove(q) {
  chime("gate");
  const lines = D3.above || [];
  const ln = lines[S.players.indexOf(q) % Math.max(1, lines.length)] || "";
  const pts = pathBetween(0, Math.min(q.pos, N));
  const d = pts.map((t, i) => (i ? "L" : "M") + t.x.toFixed(1) + " " + t.y.toFixed(1)).join("");
  const svg = `<svg viewBox="${LB.viewBox}" style="width:100%;max-width:330px;display:block;margin:6px auto;border-radius:50%">${$("#board").innerHTML.replace(/style="opacity:[^"]*"/g, "")}<path d="${d}" fill="none" stroke="${q.color}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/></svg>`;
  openCard({
    th: "gold",
    deck: "From high above · " + esc(q.name),
    title: "See how all is connected",
    emb: "",
    html: svg + `<div class="lyrics" style="font-size:1.08rem;margin-top:6px">${esc(ln)}</div>`,
    prompt: vary("above", [
      "From up here, what do you see about your path – and about the people who walk with you?",
      "Seen from above, which step made the biggest difference?",
      "Who walked beside you on this stretch – and what did they give you?",
    ]),
    reward: STAGES[stage(q)] + " · +1 pearl",
    acts: [
      [
        "I see it ✦",
        () => {
          closeCard();
          q.pearls++;
          log(q.name + " looks at the path from high above (+1 pearl).");
          refresh();
          toast("✦ " + encourage(q));
        },
      ],
    ],
  });
}
function upLevel(q) {
  chime("heart");
  const card = DK.magic.cards[draw("magic")];
  openCard({
    th: "gold",
    deck: "Magic from Within · you grow",
    title: esc(card.title),
    sub: `<span class="growwho"><span class="sb-dot" style="background:${q.color}"></span>${esc(q.name)} – you have grown!</span><span class="growstage">New stage: <b>${esc(STAGES[stage(q)])}</b></span>`,
    emb: emblem("heart"),
    text: `<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(card.text)}</span>`,
    prompt: "Put your hand on your heart and let these words settle.",
    reward: "✦ Your light grows brighter · +1 pearl · +1 energy",
    acts: [
      [
        "Thank you ✦",
        () => {
          closeCard();
          q.pearls++;
          energy(q, 1);
          addVal(q, "Evolution");
          log(q.name + " grows: " + STAGES[stage(q)] + " – “" + card.title + "”.");
          refresh();
          toast("✦ " + encourage(q));
        },
      ],
    ],
  });
}
