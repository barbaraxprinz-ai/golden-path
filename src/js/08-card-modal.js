/* ===================== CARD MODAL ===================== */
let timerId = null;
let DOTCTX = null;
function dotHTML(n) {
  const m = (S && S.dotOrder && S.dotOrder[n - 1]) || n,
    d = (D2.dots || [])[m - 1];
  if (!d) return "";
  /* the path question stays on the card, but closed: the player chooses to open it (Barbara, 25 Dec 2026) */
  return `<details class="dot"><summary class="dt">✦ Step ${n} · ${esc(d.title)} · tap for a question</summary><div class="dq">${esc(d.question)}</div></details>`;
}
const HSUN = `<svg class="hsun" viewBox="0 0 24 24" aria-hidden="true"><g stroke="#e0a82e" stroke-width="1.6" stroke-linecap="round"><line x1="12" y1="1" x2="12" y2="3.6"/><line x1="12" y1="20.4" x2="12" y2="23"/><line x1="1" y1="12" x2="3.6" y2="12"/><line x1="20.4" y1="12" x2="23" y2="12"/><line x1="4.2" y1="4.2" x2="6" y2="6"/><line x1="18" y1="18" x2="19.8" y2="19.8"/><line x1="19.8" y1="4.2" x2="18" y2="6"/><line x1="6" y1="18" x2="4.2" y2="19.8"/></g><path d="M12 18.2c-3.6-2.6-6-4.7-6-7.3a3.1 3.1 0 0 1 6-1.2a3.1 3.1 0 0 1 6 1.2c0 2.6-2.4 4.7-6 7.3z" fill="#f2c14e" stroke="#c9952e" stroke-width=".8"/></svg>`;
const PGLYPH = {
  Sun: "☉",
  Moon: "☽",
  Earth: "♁",
  Mercury: "☿",
  Venus: "♀",
  Mars: "♂",
  Jupiter: "♃",
  Saturn: "♄",
  Uranus: "♅",
  Neptune: "♆",
  Pluto: "♇",
};
const AEMOJI = {
  Eagle: "🦅",
  Owl: "🦉",
  Wolf: "🐺",
  Bear: "🐻",
  Dolphin: "🐬",
  Butterfly: "🦋",
  Deer: "🦌",
  Turtle: "🐢",
  Fox: "🦊",
  Hummingbird: "🐦",
  Lion: "🦁",
  Horse: "🐴",
  Raven: "🐦‍⬛",
  Swan: "🦢",
  Bee: "🐝",
  Dragonfly: "🪽",
  Elephant: "🐘",
  "Koi Fish": "🐟",
  Ladybug: "🐞",
  Penguin: "🐧",
  Panda: "🐼",
  Peacock: "🦚",
  Frog: "🐸",
  Snake: "🐍",
  Chameleon: "🦎",
  Seal: "🦭",
  Tiger: "🐯",
  Badger: "🦡",
  Bat: "🦇",
  Beaver: "🦫",
  Buffalo: "🦬",
  Coyote: "🐾",
  Elk: "🫎",
  Falcon: "🦅",
  Hare: "🐇",
  Hawk: "🦅",
  Mole: "🐾",
  Otter: "🦦",
  Spider: "🕷",
  Squirrel: "🐿",
};
const STAIRS = `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 20h5v-5h5v-5h5V5h3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 3h6v6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHALICE_SVG = `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 4h14c0 5-3 8-7 8S5 9 5 4z" fill="currentColor"/><path d="M12 12v6M8 20h8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const DECKSYM_X = {
  switch: "💡",
  family: "👨‍👩‍👧",
  prayers: "🙏",
  guides: "👼",
  canvas: "🖌",
  birds: "🐦",
  flowers: "🌼",
  talents: "🎁",
  onelight: "🌟",
  rooms: "🎨",
  beyond: "🕊",
  riddles: "🔐",
  teacher: "📖",
  planets: "🔭",
  animals: "🐾",
  recharge: "🔋",
  treasures: "💎",
  shine: "✨",
  elevator: STAIRS,
  chalice: CHALICE_SVG,
  core: "🗝",
  held: "🤲",
  magic: "🪄",
  obstacles: "🪨",
  chambers: "🚪",
  journeys: "🧭",
  signs: "🪶",
};
const PEMOJI = { Earth: "🌍" };
function planetIcon(n) {
  return (
    PEMOJI[n] ||
    emblem("planet", n).replace('class="emb" viewBox="0 0 120 120"', 'viewBox="27 27 66 66" width="30" height="30"')
  );
}
function deckSym(d) {
  if (DECKSYM_X[d]) return DECKSYM_X[d];
  for (const v of Object.values(T)) if (v && v.deck === d) return v.sym;
  return "✦";
}
function cornerHTML(c, c2) {
  return (
    (c ? `<div class="corner" aria-hidden="true">${c}</div>` : "") +
    (c2 ? `<div class="corner left" aria-hidden="true">${c2}</div>` : "")
  );
}
function pageCard(t) {
  const tc = $("#modal .tcard");
  tc.classList.remove("paged");
  if (tc.scrollHeight <= tc.clientHeight + 4) return;
  const kids = [...t.children].filter(
    (n) => !n.classList.contains("acts") && !n.classList.contains("corner") && !n.classList.contains("corner2"),
  );
  const isHead = (n) =>
    n.matches(".deck,h2,.sub") ||
    n.matches("svg,.emb,.anim-emb,.dragon-ring,.wheelwrap") ||
    (n.querySelector && n.querySelector(":scope > svg.emb"));
  let i = 0;
  while (i < kids.length && isHead(kids[i])) i++;
  let p1 = kids.slice(0, i),
    rest = kids.slice(i);
  if (rest.length && rest[0].classList && rest[0].classList.contains("goldline") && rest.length > 1) {
    p1.push(rest[0]);
    rest = rest.slice(1);
  } else if (rest.length && rest[0].tagName === "P" && rest.length > 1) {
    p1.push(rest[0]);
    rest = rest.slice(1);
  }
  if (!rest.length) return;
  const wrap = document.createElement("div");
  wrap.className = "cpages";
  wrap.setAttribute("aria-label", "Card pages – swipe sideways");
  const mk = (nodes) => {
    const pg = document.createElement("div");
    pg.className = "cpage";
    nodes.forEach((n) => pg.appendChild(n));
    wrap.appendChild(pg);
    return pg;
  };
  mk(p1);
  mk(rest);
  t.insertBefore(wrap, t.querySelector(".acts"));
  const dots = document.createElement("div");
  dots.className = "cdots";
  dots.innerHTML =
    '<button type="button" class="on" aria-label="Page 1"></button><button type="button" aria-label="Page 2"></button><span class="cswipe">swipe ⟶</span>';
  wrap.after(dots);
  tc.classList.add("paged");
  const ds = dots.querySelectorAll("button");
  ds.forEach(
    (d, k) => (d.onclick = () => wrap.scrollTo({ left: k * wrap.clientWidth, behavior: RM() ? "auto" : "smooth" })),
  );
  wrap.addEventListener(
    "scroll",
    () => {
      const k = Math.round(wrap.scrollLeft / wrap.clientWidth);
      ds.forEach((d, j) => d.classList.toggle("on", j === k));
      dots.querySelector(".cswipe").style.opacity = k ? 0 : 1;
    },
    { passive: true },
  );
}
function openCard(o) {
  if (o.sfx !== "none") sfx(o.sfx || "card");
  if (S && (S.moonLeft || 0) > 0 && o.prompt && !/Full moon/.test(o.prompt))
    o = { ...o, prompt: o.prompt + "<br>🌕 <i>Full moon: what is your dream telling you?</i>" };
  let signBlock = "";
  if (S && S.pendingSign && !o.noSign) {
    signBlock = `<div class="signline">${esc(S.pendingSign)}</div>`;
    S.pendingSign = null;
  }
  let dotBlock = "";
  if (DOTCTX && !o.noDot) {
    dotBlock = dotHTML(DOTCTX);
    DOTCTX = null;
  }
  const t = $("#tin");
  const tm = theme(o.th);
  t.setAttribute("style", themeStyle(o.th));
  t.className = "tin" + (tm.light ? " light" : "") + (tm.rb ? " rb" : "");
  {
    const dc = o.dkc || (o.dk && DK[o.dk] && DK[o.dk].color);
    if (dc) {
      t.classList.add("hasdk");
      t.style.setProperty("--dk", dc);
      const h = dc.replace("#", "");
      const r = parseInt(h.slice(0, 2), 16),
        g = parseInt(h.slice(2, 4), 16),
        bl = parseInt(h.slice(4, 6), 16);
      t.style.setProperty("--dktx", 0.299 * r + 0.587 * g + 0.114 * bl > 160 ? "#2a1f0e" : "#ffffff");
    }
  }
  if (S && o.dk && !o.noLast)
    S.lastCard = {
      deck: o.deck,
      title: o.title,
      text: o.text || "",
      prompt: o.prompt || "",
      dkc: (DK[o.dk] || {}).color,
      corner: o.corner,
    };
  t.innerHTML = `${cornerHTML(o.corner, o.corner2)}<div class="deck">${esc(o.deck || "")}</div><h2 id="cardTitle">${o.title}</h2>${o.sub ? `<div class="sub">${o.sub}</div>` : ""}
   ${o.emb || ""}${o.text ? `<p>${o.text}</p>` : ""}${o.prompt ? `<div class="prompt">${o.prompt}</div>` : ""}${o.html || ""}
   ${o.timer ? `<div style="margin-top:10px"><button class="btn ghost small" id="tbtn">${o.timerLabel || "Start " + o.timer + "s of stillness"}</button></div>` : ""}
   ${o.input ? `<textarea id="cardInput" placeholder="${esc(o.input)}" style="margin-top:10px"></textarea>` : ""}
   ${signBlock}${dotBlock}${o.reward ? `<div class="reward">${o.reward}</div>` : ""}<div class="acts"></div>`;
  const A = t.querySelector(".acts");
  (o.acts || []).forEach(([lab, fn, cls]) => {
    const b = document.createElement("button");
    b.className = "btn " + (cls || "gold");
    b.innerHTML = lab;
    b.onclick = fn;
    A.appendChild(b);
  });
  if (S && !S.over && o.dk && !o.noLast && !["wheel", "wings2"].includes(o.dk) && cur()) {
    const q = cur(),
      c = S.lastCard,
      b = document.createElement("button");
    b.className = "btn ghost small packbtn";
    const inPack = () => (q.pack || []).some((x) => x.title === c.title && x.deck === c.deck);
    b.innerHTML = inPack() ? "🎒 ✓ Packed" : "🎒 Backpack";
    b.title = "Put this card in your backpack to share at the end";
    b.onclick = () => {
      if (inPack()) return;
      q.pack = q.pack || [];
      if (q.pack.length >= PACKMAX) {
        toast("Your backpack is full (" + PACKMAX + "). Only the most important pearls fit – open it to make room.");
        return;
      }
      q.pack.push({ deck: c.deck, title: c.title, text: c.text, prompt: c.prompt, dkc: c.dkc });
      b.innerHTML = "🎒 ✓ Packed";
      chime("pearl");
      toast("🎒 Packed for later sharing (" + q.pack.length + "/" + PACKMAX + ")");
      save();
      renderStatus();
    };
    A.appendChild(b);
    // Gift: a card that seems meant for someone else goes into their backpack (+1 Knowledge Token for the giver)
    const others = S.players.filter((r) => r !== q);
    if (others.length && !(S.helpedThisTurn || {}).gift) {
      const g = document.createElement("button");
      g.className = "btn ghost small packbtn";
      g.innerHTML = "🎁 Gift";
      g.title = "Give this card to another traveller";
      g.onclick = () => {
        if (A.querySelector(".giftrow")) return;
        const row = document.createElement("div");
        row.className = "giftrow";
        row.innerHTML = `<span>Who is this card meant for?</span>`;
        others.forEach((r) => {
          const gb = document.createElement("button");
          gb.className = "btn ghost small giftto";
          gb.innerHTML = `<i style="background:${r.color}"></i>${esc(r.name)}`;
          gb.onclick = () => {
            r.pack = r.pack || [];
            if (r.pack.length >= PACKMAX) {
              toast(r.name + "’s backpack is full – give it with words instead.");
              return;
            }
            r.pack.push({ deck: c.deck, title: c.title, text: c.text, prompt: c.prompt, dkc: c.dkc, from: q.name });
            q.tokens++;
            (S.helpedThisTurn = S.helpedThisTurn || {}).gift = 1;
            row.innerHTML = `<span>🎁 A gift for <b>${esc(r.name)}</b>. Tell them why this card is meant for them. <small>+1 Knowledge Token</small></span>`;
            g.remove();
            chime("pearl");
            log(q.name + " gives the card “" + String(c.title).replace(/<[^>]*>/g, "") + "” to " + r.name + ".");
            save();
            renderStatus();
          };
          row.appendChild(gb);
        });
        A.appendChild(row);
      };
      A.appendChild(g);
    }
  }
  // Every question may stay private: "I keep it in my heart"
  if (S && !S.over && o.dk && o.prompt && !o.noLast && cur()) {
    const h = document.createElement("button");
    h.className = "btn ghost small packbtn";
    h.innerHTML = "🤍 Keep in my heart";
    h.title = "You do not have to answer aloud";
    h.onclick = () => {
      const pr = t.querySelector(".prompt");
      if (pr) pr.innerHTML = "🤍 <i>Kept in the heart. That is welcome – let the stream carry you on.</i>";
      h.remove();
      log(cur().name + " keeps the answer in the heart.");
    };
    A.appendChild(h);
  }
  // introduced once on this device (in the guided first journey the lessons explain them)
  if (S && !S.over && A.querySelector(".packbtn") && typeof learning === "function" && !learning()) {
    const hasGift = [...A.querySelectorAll(".packbtn")].some((x) => /Gift/.test(x.innerText));
    if (hasGift && firstSeen("gift"))
      setTimeout(() => toast("🎁 New: give a card to the traveller it is meant for."), 600);
    else if (o.prompt && firstSeen("heart"))
      setTimeout(() => toast("🤍 New: you never have to answer aloud – keep it in your heart."), 600);
  }
  {
    const sm = [...A.querySelectorAll(".packbtn")];
    A.querySelectorAll(".btn").forEach((x) => {
      if (/^↻ Another card/.test(x.textContent)) sm.unshift(x);
    });
    if (sm.length) {
      const row = document.createElement("div");
      row.className = "subacts";
      sm.forEach((x) => {
        x.classList.add("small", "ghost");
        x.classList.remove("gold");
        row.appendChild(x);
      });
      A.appendChild(row);
    }
  }
  if (o.timer) {
    const tb = $("#tbtn");
    tb.onclick = () => {
      let s = o.timer;
      tb.disabled = true;
      clearInterval(timerId);
      timerId = setInterval(() => {
        tb.textContent = "… " + --s + " s";
        if (s <= 0) {
          clearInterval(timerId);
          tb.textContent = "✓ Time complete";
          chime("pearl");
        }
      }, 1000);
    };
  }
  $("#modal").classList.add("on");
  $("#modal").scrollTop = 0;
  {
    const tc = $("#modal .tcard");
    tc.classList.remove("flipin");
    void tc.offsetWidth;
    tc.classList.add("flipin");
  }
  if (o.dk && !o.noLast && !["wheel", "wings2"].includes(o.dk)) {
    addInk(t);
    if (o.dk !== "switch") addMorph(t);
    addSigil(t);
  }
  pageCard(t);
  setTimeout(() => {
    const b = A.querySelector("button");
    if (b)
      try {
        b.focus({ preventScroll: true });
      } catch (e) {}
  }, 60);
}
function dragonSays(then) {
  chime("heart");
  openCard({
    sfx: "none",
    th: "gold",
    deck: "A unique card · it comes only once",
    title: "Golden Heart Dragon says",
    emb: `<div class="dragon-ring" aria-hidden="true"><img src="${DRAGON_RING}" alt=""></div>`,
    text: `<span class="lyrics" style="font-size:1.25rem;line-height:1.6">Collect pearls of wisdom,<br>walk your path,<br>you are always connected to the source,<br>you are guided and protected –<br><b>trust.</b></span>`,
    prompt: "Everyone: place a hand on your heart and breathe in this blessing together.",
    reward: "◯ a pearl for everyone · 🪙 a Golden Coin for " + esc(cur().name),
    acts: [
      [
        "Thank you, Golden Heart Dragon ♥",
        () => {
          S.players.forEach((q) => q.pearls++);
          giveCoin(cur(), "dragon");
          confetti(60);
          closeCard();
          refresh();
          then && then();
        },
      ],
    ],
  });
}
const COINS = [
  ["heart", "Golden Heart"],
  ["key", "Golden Key"],
  ["chalice", "Chalice"],
  ["labyrinth", "Labyrinth"],
  ["dragon", "Golden Heart Dragon"],
  ["wings", "Wings"],
  ["pearl", "Pearl"],
  ["on", "ON"],
  ["feather", "Golden Feather"],
];
function coinSVG(k, sz) {
  const sym =
    {
      heart: `<path transform="translate(8 8) scale(1)" d="${HEART}" fill="#7a5512"/>`,
      key: `<g fill="none" stroke="#7a5512" stroke-width="2.6" stroke-linecap="round"><circle cx="20" cy="13" r="5"/><path d="M20 18v12M20 25h4M20 29h3"/></g>`,
      chalice: `<g fill="#7a5512"><path d="M12 10h16c0 6-3.5 9-8 9s-8-3-8-9z"/><rect x="18.8" y="19" width="2.4" height="7"/><rect x="14" y="26" width="12" height="2.6" rx="1.3"/></g>`,
      labyrinth: `<g fill="none" stroke="#7a5512" stroke-width="2"><path d="M20 31a11 11 0 1 1 0-22a11 11 0 0 1 11 11"/><path d="M20 27a7 7 0 1 1 7-7"/><path d="M20 23a3 3 0 1 1 3-3"/></g>`,
      dragon: `<text x="20" y="27" text-anchor="middle" font-size="19" style="filter:grayscale(1) sepia(1) saturate(2.5) brightness(.55)">🐉</text>`,
      wings: `<g fill="#7a5512"><path d="M19 22c-5 0-11-3-13-10c4 2 6 2 8 1c-2 3 1 6 5 6z"/><path d="M21 22c5 0 11-3 13-10c-4 2-6 2-8 1c2 3-1 6-5 6z"/><circle cx="20" cy="22" r="2.6"/></g>`,
      pearl: `<circle cx="20" cy="20" r="8" fill="#fff6dc" stroke="#7a5512" stroke-width="2"/><circle cx="17" cy="17" r="2.4" fill="#fff"/>`,
      on: `<text x="20" y="25.5" text-anchor="middle" font-family="Golden Serif,Georgia,serif" font-weight="700" font-size="14" fill="#7a5512">ON</text>`,
      feather: `<g fill="none" stroke="#7a5512" stroke-width="2.2" stroke-linecap="round"><path d="M12 30C16 20 22 12 30 9c-1 8-6 15-15 18"/><path d="M12 30l9-9"/></g>`,
    }[k] || "";
  return `<svg class="coin" viewBox="0 0 40 40" width="${sz || 44}" height="${sz || 44}" role="img" aria-label="${esc((COINS.find((c) => c[0] === k) || [, ""])[1])} coin"><defs><radialGradient id="cg${k}" cx="40%" cy="35%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#e6bf55"/><stop offset="1" stop-color="#a87b22"/></radialGradient></defs><circle cx="20" cy="20" r="19" fill="url(#cg${k})" stroke="#8a6418" stroke-width="1.2"/><circle cx="20" cy="20" r="15.5" fill="none" stroke="#fff3c4" stroke-width=".8" opacity=".8"/>${sym}</svg>`;
}
function giveCoin(q, k) {
  q.coins = q.coins || [];
  if (!k) {
    const left = COINS.map((c) => c[0]).filter((c) => !q.coins.includes(c));
    if (!left.length) return;
    k = left[(Math.random() * left.length) | 0];
  }
  if (q.coins.includes(k)) return;
  q.coins.push(k);
  const nm = COINS.find((c) => c[0] === k)[1];
  setTimeout(
    () => toastHTML(`${coinSVG(k, 34)} <span>A special coin for ${esc(q.name)}: <b>${esc(nm)}</b></span>`),
    700,
  );
  log("🪙 " + q.name + " receives the " + nm + " coin.");
}
function toastHTML(h) {
  const e = $("#toast");
  e.innerHTML = h;
  e.classList.add("on");
  clearTimeout(e._t);
  e._t = setTimeout(() => e.classList.remove("on"), 5200);
  e.onclick = () => e.classList.remove("on");
}
function coinRow(q) {
  return (q.coins || []).length ? `<div class="coinrow">${q.coins.map((k) => coinSVG(k, 40)).join("")}</div>` : "";
}
function underRainbow(then) {
  const q = S.players[(S.turn + 1) % S.players.length] || cur(),
    c = D3.rainbow[(Math.random() * D3.rainbow.length) | 0];
  chime("gate");
  const arc = `<svg class="emb" viewBox="0 0 120 120" aria-hidden="true">${["#d8323a", "#f08a24", "#f2c83a", "#3fa66a", "#3a6ad8", "#4b3a9a", "#8a5ad8"].map((col, k) => `<path d="M${14 + k * 5} 86a${46 - k * 5} ${46 - k * 5} 0 0 1 ${92 - k * 10} 0" fill="none" stroke="${col}" stroke-width="5" opacity="${col === c.color ? 1 : 0.55}"/>`).join("")}<circle cx="60" cy="86" r="7" fill="${c.color}"/></svg>`;
  openCard({
    sfx: "none",
    th: { gem: c.color },
    deck: "Under the Rainbow · a quick recovery",
    title: esc(c.title),
    sub: "for " + esc(q.name),
    emb: arc,
    text: esc(c.text),
    prompt: esc(c.task),
    reward: "☀ +2 energy · a quick solution",
    acts: [
      [
        "Done – I feel better 🌈",
        () => {
          q.energy = (q.energy || 0) + 2;
          log("🌈 " + q.name + " rests under the rainbow.");
          closeCard();
          refresh();
          then && then();
        },
      ],
    ],
  });
}
const HERO_STYLE = (() => {
  try {
    return new URLSearchParams(location.search).get("hero") || "fine";
  } catch (e) {
    return "fine";
  }
})();
let _litT = null;
function lightPath() {
  const svg = $("#thumb");
  if (!svg) return;
  const ns = "http://www.w3.org/2000/svg";
  document.querySelector(".hero2") && document.querySelector(".hero2").classList.add("stars");
  svg.querySelectorAll(".tlitg").forEach((e) => e.remove());
  const fs = [...svg.querySelectorAll(".field")]
    .filter((f) => +f.dataset.f >= 1 && +f.dataset.f <= 40)
    .sort((a, b) => a.dataset.f - b.dataset.f);
  const g = document.createElementNS(ns, "g");
  g.setAttribute("class", "tlitg");
  g.setAttribute("aria-hidden", "true");
  g.innerHTML =
    '<defs><radialGradient id="tlitrg"><stop offset=".35" stop-color="#ffb627" stop-opacity=".95"/><stop offset=".6" stop-color="#ffcf4a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd866" stop-opacity="0"/></radialGradient></defs>';
  const lits = fs.map((f) => {
    const b = f.getBBox(),
      c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", b.x + b.width / 2);
    c.setAttribute("cy", b.y + b.height / 2);
    c.setAttribute("r", 44);
    c.setAttribute("fill", "url(#tlitrg)");
    c.setAttribute("class", "tlit");
    g.appendChild(c);
    return c;
  });
  svg.insertBefore(g, svg.querySelector(".field"));
  clearInterval(_litT);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lits.forEach((c) => c.classList.add("on"));
    return;
  }
  let i = 0,
    rounds = 0;
  _litT = setInterval(() => {
    if (document.hidden || !lits[0].isConnected || !lits[0].closest(".view.on")) return;
    if (i < lits.length) {
      lits[i].classList.add("on");
      i++;
    } else if (i < lits.length + 8) {
      i++;
    } else if (++rounds >= 2) {
      clearInterval(_litT); /* perf: stay lit after two rounds */
    } else {
      lits.forEach((c) => c.classList.remove("on"));
      i = 0;
    }
  }, 420);
}
function openPop(id) {
  const src = document.getElementById(id);
  if (!src) return;
  const o = $("#popov");
  $("#popTitle").textContent = src.dataset.title || "";
  $("#popBody").innerHTML = src.innerHTML;
  o.hidden = false;
  requestAnimationFrame(() => o.classList.add("on"));
  o._back = document.activeElement;
  setTimeout(() => $("#popX").focus(), 50);
}
function closePop() {
  const o = $("#popov");
  o.classList.remove("on");
  setTimeout(() => {
    o.hidden = true;
  }, 250);
  if (o._back)
    try {
      o._back.focus();
    } catch (e) {}
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-pop]");
  if (b) {
    openPop(b.dataset.pop);
    return;
  }
  if (e.target.id === "popov" || e.target.id === "popX" || e.target.id === "popClose") closePop();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#popov").hidden) closePop();
});
function coinStairs() {
  let h = "";
  const cols = 5;
  for (let c = 0; c < cols; c++)
    for (let r = 0; r <= c; r++) {
      const x = 14 + c * 20,
        y = 96 - r * 11 - c * 2,
        d = (((c * (c + 1)) / 2 + r) * 0.14).toFixed(2);
      h += `<g class="cst" style="animation-delay:${d}s"><ellipse cx="${x}" cy="${y + 4}" rx="9" ry="3.4" fill="#a8782a"/><rect x="${x - 9}" y="${y}" width="18" height="4" fill="#c9952e"/><ellipse cx="${x}" cy="${y}" rx="9" ry="3.4" fill="url(#cstg)" stroke="#fff3c4" stroke-width=".5"/></g>`;
    }
  return `<svg class="emb coinstairs" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="cstg" cx="40%" cy="35%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".6" stop-color="#e6bf55"/><stop offset="1" stop-color="#b8862b"/></radialGradient></defs>${h}<path class="cst-star" transform="translate(98 22)" d="M0 -8 Q.6 -.6 8 0 Q.6 .6 0 8 Q-.6 .6 -8 0 Q-.6 -.6 0 -8Z" fill="#fff6c8"/></svg>`;
}
const HEARTPTS = [
  [50.0, 35.0],
  [50.7, 31.6],
  [55.2, 23.9],
  [64.7, 17.8],
  [77.0, 18.1],
  [87.5, 25.6],
  [91.6, 37.6],
  [87.5, 50.5],
  [77.0, 62.3],
  [64.7, 73.0],
  [55.2, 82.5],
  [50.7, 89.5],
  [50.0, 92.2],
  [49.3, 89.5],
  [44.8, 82.5],
  [35.3, 73.0],
  [23.0, 62.3],
  [12.5, 50.5],
  [8.4, 37.6],
  [12.5, 25.6],
  [23.0, 18.1],
  [35.3, 17.8],
  [44.8, 23.9],
  [49.3, 31.6],
];
function heartSky(n, big) {
  n = Math.max(0, Math.min(HEARTPTS.length, n | 0));
  let l = "",
    d = "";
  for (let i = 0; i < HEARTPTS.length; i++) {
    const [x, y] = HEARTPTS[i],
      on = i < n;
    if (i > 0 && i < n) {
      const [a, b] = HEARTPTS[i - 1];
      l += `<line x1="${a}" y1="${b}" x2="${x}" y2="${y}"/>`;
    }
    d += `<circle cx="${x}" cy="${y}" r="${on ? 1.9 : 1}" class="${on ? "hs-on" : "hs-off"}" style="animation-delay:${(i * 0.17).toFixed(2)}s"/>`;
  }
  if (n >= HEARTPTS.length) {
    const [a, b] = HEARTPTS[n - 1],
      [x, y] = HEARTPTS[0];
    l += `<line x1="${a}" y1="${b}" x2="${x}" y2="${y}"/>`;
  }
  return `<svg class="heartsky${big ? " big" : ""}" viewBox="0 0 100 92" role="img" aria-label="Heart constellation: ${n} of ${HEARTPTS.length} stars lit"><g stroke="#e6bf55" stroke-width=".5" opacity=".7">${l}</g>${d}</svg>`;
}
const SIGILS = [
  ["☀", "Sun"],
  ["☾", "Moon"],
  ["✦", "Star"],
  ["♡", "Heart"],
  ["◈", "Crystal"],
  ["∞", "Infinity"],
  ["❀", "Flower"],
];
function addSigil(t) {
  if (!S || S.over) return;
  S.sigils = S.sigils || [];
  if (S.sigils.length >= SIGILS.length || Math.random() > (window.SIGIL_P || 0.09)) return;
  const left = SIGILS.filter((g) => !S.sigils.includes(g[0]));
  const g = left[(Math.random() * left.length) | 0];
  const b = document.createElement("button");
  b.type = "button";
  b.className = "sigil";
  b.textContent = g[0];
  b.setAttribute("aria-label", "A hidden sign: " + g[1] + " – tap to collect");
  b.style.left = 12 + Math.random() * 70 + "%";
  b.style.top = 30 + Math.random() * 40 + "%";
  b.onclick = (e) => {
    e.stopPropagation();
    if (S.sigils.includes(g[0])) return;
    S.sigils.push(g[0]);
    b.classList.add("got");
    sfx("sign");
    toast("✦ Hidden sign found: " + g[1] + " (" + S.sigils.length + " of 7)");
    save();
    setTimeout(() => b.remove(), 700);
    if (S.sigils.length === SIGILS.length)
      setTimeout(() => {
        S._room = true;
      }, 50);
  };
  t.appendChild(b);
}
function secretRoom(then) {
  S.roomDone = true;
  sfx("door");
  if (!RM()) confetti(80);
  openCard({
    sfx: "none",
    th: "gold",
    deck: "All seven hidden signs",
    title: "The Secret Room Opens",
    emb: `<div aria-hidden="true" style="font-size:1.7rem;letter-spacing:.18em;color:var(--ac,#c9952e);margin:10px 0 6px">${SIGILS.map((g) => g[0]).join("")}</div>`,
    text: "You found every hidden sign. A door you never noticed swings open – inside, a quiet room full of golden light.",
    prompt: "Everyone: name one thing you have discovered about yourself on this journey.",
    reward: "◯ +2 pearls for everyone",
    acts: [
      [
        "Step inside ✦",
        () => {
          S.players.forEach((q) => (q.pearls += 2));
          log("✦ The Secret Room opened – everyone +2 pearls.");
          closeCard();
          refresh();
          then && then();
        },
      ],
    ],
  });
}
const MORPHS = [
  ["fear", "faith"],
  ["stuck", "step"],
  ["alone", "all one"],
  ["worry", "wonder"],
  ["heavy", "heart"],
  ["doubt", "dawn"],
  ["chaos", "chance"],
  ["lost", "love"],
  ["no where", "now here"],
  ["impossible", "I'm possible"],
];
function addMorph(t) {
  if (!S || S.over || Math.random() > (window.MORPH_P || 0.08)) return;
  const [a, b] = MORPHS[(Math.random() * MORPHS.length) | 0];
  const d = document.createElement("div");
  d.className = "morph";
  d.setAttribute("aria-label", a + " becomes " + b);
  d.innerHTML = `<span class="m-a" aria-hidden="true">${a}</span><span class="m-b" aria-hidden="true">${b}</span>`;
  const ac = t.querySelector(".acts");
  t.insertBefore(d, ac);
}
function addInk(t) {
  if (!S || S.over || Math.random() > (window.INK_P || 0.1)) return;
  const p = t.querySelector(":scope > p");
  if (!p) return;
  p.classList.add("ink");
  const c = document.createElement("button");
  c.type = "button";
  c.className = "inkcover";
  c.innerHTML = "✦ Invisible ink – wipe or tap to reveal";
  const go = () => {
    c.classList.add("gone");
    p.classList.add("shown");
    sfx("sign");
    setTimeout(() => c.remove(), 600);
  };
  c.onclick = go;
  c.addEventListener(
    "pointermove",
    (e) => {
      if (e.pressure > 0 || e.pointerType === "touch") go();
    },
    { passive: true },
  );
  const w = document.createElement("div");
  w.style.position = "relative";
  p.before(w);
  w.appendChild(p);
  w.appendChild(c);
}
const GATENOTES = [
  523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093, 1396.91, 1975.53,
];
function gateTone(i) {
  try {
    if (!SFX_ON || !$("#mChimes").checked) return;
    const f = GATENOTES[i % GATENOTES.length];
    tone(f, 0, 1.6, "sine", 0.08);
    tone(f * 1.5, 0.12, 1.2, "sine", 0.03);
  } catch (e) {}
}
function gateMelody() {
  const seq = S.gateSeq || [];
  if (!seq.length) return;
  try {
    if (!SFX_ON || !$("#mChimes").checked) return;
    seq.slice(0, 13).forEach((i, k) => tone(GATENOTES[i % GATENOTES.length], 1.2 + k * 0.32, 1, "sine", 0.06));
  } catch (e) {}
}
const STAIRS_MAP = {
  7: [1, 1],
  8: [2, 1],
  9: [3, 1],
  11: [2, -1],
  12: [1, -1],
  17: [1, 1],
  18: [2, 1],
  19: [3, 1],
  21: [2, -1],
  22: [1, -1],
  27: [1, 1],
  28: [2, 1],
  29: [3, 1],
  31: [2, -1],
  32: [1, -1],
};
function coinStairsBoard() {
  let h = "";
  const C = LB.center;
  for (const k in STAIRS_MAP) {
    const f = LB.fields[k - 1];
    if (!f) continue;
    const n = STAIRS_MAP[k][0];
    const a = Math.atan2(f.y - C.y, f.x - C.x),
      ox = f.x + Math.cos(a) * 22,
      oy = f.y + Math.sin(a) * 22 - 4;
    h += `<g class="bstair" aria-hidden="true">`;
    for (let i = 0; i < n; i++) {
      const y = oy + 8 - i * 5.6;
      h += `<ellipse cx="${ox}" cy="${y + 2.2}" rx="10" ry="3.6" fill="#8a6418"/><rect x="${ox - 10}" y="${y - 2.2}" width="20" height="4.4" fill="#c9952e"/><ellipse cx="${ox}" cy="${y - 2.2}" rx="10" ry="3.6" fill="#f6d77e" stroke="#fff3c4" stroke-width=".7"/>`;
    }
    h += `</g>`;
  }
  return h;
}
function stairStep(pos) {
  const st = STAIRS_MAP[pos];
  if (!st || !S) return;
  const [n, dir] = st;
  try {
    if (SFX_ON && $("#mChimes").checked) {
      const base = dir > 0 ? [659.25, 783.99, 987.77] : [987.77, 783.99, 659.25];
      for (let i = 0; i < n; i++) tone(dir > 0 ? base[i] : base[3 - n + i], 0.05 + i * 0.09, 0.45, "sine", 0.06);
      noise(0.05, 0.05, 0.03, 4200, 5);
    }
  } catch (e) {}
  if (n === 3 && dir > 0) {
    S.bonus = (S.bonus || 0) + 1;
    const p = cur();
    if (p) log("🪙 " + p.name + " climbs the golden stairs to the gate (+1 light).");
  }
}
function hPages() {
  return [...document.querySelectorAll("#hpager > .hpage")];
}
function hIdx() {
  const pg = $("#hpager");
  return pg ? Math.round(pg.scrollLeft / Math.max(1, pg.clientWidth)) : 0;
}
function hGo(k) {
  const pg = $("#hpager"),
    ps = hPages();
  k = Math.max(0, Math.min(ps.length - 1, k));
  pg.scrollTo({ left: k * pg.clientWidth, behavior: RM() ? "auto" : "smooth" });
  const top = pg.getBoundingClientRect().top + window.scrollY - 70;
  if (window.scrollY > top) window.scrollTo({ top, behavior: RM() ? "auto" : "smooth" });
}
function hSync() {
  const ps = hPages(),
    k = hIdx(),
    d = $("#hdots");
  if (!d) return;
  if (!d.children.length)
    d.innerHTML = ps
      .map((p, i) => `<button type="button" aria-label="${esc(p.dataset.t)}" title="${esc(p.dataset.t)}"></button>`)
      .join("");
  [...d.children].forEach((b, i) => {
    b.classList.toggle("on", i === k);
    b.onclick = () => hGo(i);
  });
  $("#hPrev").disabled = k === 0;
  const n = $("#hNext");
  n.textContent = k >= ps.length - 1 ? "✓" : k === ps.length - 2 ? "More →" : "Next →";
  n.disabled = k >= ps.length - 1;
  ps.forEach((p, i) => p.setAttribute("aria-hidden", i === k ? "false" : "true"));
  {
    const pg = $("#hpager");
    const h = ps[k].scrollHeight;
    pg.style.height = h + "px";
  }
}
function hInit() {
  const pg = $("#hpager");
  if (!pg || pg._init) return;
  pg._init = true;
  pg.addEventListener(
    "scroll",
    () => {
      clearTimeout(pg._t);
      pg._t = setTimeout(hSync, 80);
    },
    { passive: true },
  );
  $("#hPrev").onclick = () => hGo(hIdx() - 1);
  $("#hNext").onclick = () => hGo(hIdx() + 1);
  window.addEventListener("resize", hSync);
  new ResizeObserver(() => hSync()).observe(pg);
  hPages().forEach((p) => new ResizeObserver(() => hSync()).observe(p));
  hSync();
}
function hShow(el) {
  const p = el && el.closest(".hpage");
  if (!p) return false;
  const k = hPages().indexOf(p);
  hGo(k);
  return true;
}
const PACKMAX = 5;
function showPack() {
  const q = cur();
  if (!q) return;
  const pk = q.pack || [];
  const list = pk.length
    ? pk
        .map(
          (x, i) =>
            `<div class="packitem" style="--pc:${x.dkc || "#d9b85f"}"><div><span class="pk-deck">${esc(String(x.deck || "").replace(/<[^>]*>/g, ""))}${x.from ? ` · 🎁 from ${esc(x.from)}` : ""}</span><b>${String(x.title).replace(/<[^>]*>/g, "")}</b><span class="pk-text">${String(x.text).replace(/<(?!\/?(i|b|br)\b)[^>]*>/g, "")}</span></div><button class="btn ghost small" onclick="unpack(${i})" aria-label="Take it out of the backpack">Take out</button></div>`,
        )
        .join("")
    : `<p style="font-style:italic">Your backpack is still empty. When a card touches your heart, tap “🎒 Put it in my backpack”.</p>`;
  openCard({
    sfx: "none",
    noLast: true,
    th: "gold",
    deck: "Your backpack · " + pk.length + " of " + PACKMAX,
    html2: 0,
    title: "🎒 " + esc(q.name) + "’s backpack",
    text: "Travel light. Keep only the pearls that truly matter – you will share them with the others at the end of the path.",
    html:
      `<div class="packlist">${list}</div>` +
      ((q.coins || []).length
        ? `<div style="margin-top:12px;font-family:var(--caps);letter-spacing:.12em;font-size:.75rem;color:var(--ac)">Your special coins · ${q.coins.length} of ${COINS.length}</div>${coinRow(q)}`
        : ""),
    acts: [["Close", closeCard]],
  });
}
function unpack(i) {
  const q = cur();
  if (!q || !q.pack) return;
  q.pack.splice(i, 1);
  save();
  renderStatus();
  showPack();
}
function showLast() {
  const c = S && S.lastCard;
  if (!c) return;
  openCard({
    sfx: "none",
    noLast: true,
    th: "gold",
    dkc: c.dkc,
    corner: c.corner,
    deck: c.deck + " · read again",
    title: c.title,
    text: c.text,
    prompt: c.prompt,
    acts: [["Close", () => closeCard(), "ghost"]],
  });
}
function closeCard() {
  clearInterval(timerId);
  $("#modal").classList.remove("on");
}
function fieldInfo(pos) {
  if (pos > N) {
    const g = D.goldenGate;
    openCard({
      th: "gold",
      deck: "Gate 13",
      title: g.title,
      sub: "Before the Golden Heart",
      emb: emblem("heart"),
      text: g.line,
      prompt: g.question,
      acts: [["Close", closeCard]],
    });
    return;
  }
  const c = curMap()[pos - 1];
  if (c === "G") {
    const i = GATE_POS.indexOf(pos),
      g = D.gates[i];
    if (S) {
      S.gateSeq = S.gateSeq || [];
      if (!S.gateSeq.includes(i)) S.gateSeq.push(i);
    }
    gateTone(i);
    openCard({
      sfx: "none",
      th: { gem: g.color },
      deck: "Field " + pos + " · Gate " + (i + 1),
      title: g.gem + " Gate",
      sub: g.quality,
      emb: emblem("gate", g.color),
      text: g.line,
      acts: [["Close", closeCard]],
    });
    return;
  }
  DOTCTX = pos;
  openCard({
    th: T[c].deck || "choice",
    deck: "Field " + pos,
    title: T[c].name,
    emb: emblem("sym", T[c].sym),
    text: DESC[c],
    acts: [["Close", closeCard]],
  });
  DOTCTX = null;
}
