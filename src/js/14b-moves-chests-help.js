function moveText(e) {
  return (
    {
      fly3: "Fly 3 fields forward",
      walk2: "Walk 2 fields forward",
      toGate: "Fly to the next gate",
      lucky: "Choose your lucky number: walk 1 to 6 fields",
      bring: "A companion behind you joins you on your field · +1 Knowledge Token",
      meet: "Fly to a companion ahead of you – walk together",
      again: "Roll the dice once more",
      rest: "Stay and rest · +2 pearls",
      insight: "Draw an Insight Card",
      energy: "Healing energy: everyone +1 pearl",
      allForward: "Everyone on the path moves 1 field forward",
      detour: "Step back 2 fields and gain 2 pearls of wisdom",
      detourLight: "Step back 1 field and gain 2 pearls",
      double: "Your next roll counts double",
      giftStep: "Give 2 steps to a companion · +1 Knowledge Token",
      key: "Receive a Core Key",
      music: "Play a song – everyone +1 pearl",
      cardinal: "You and a companion +1 pearl",
      coin: "+2 pearls",
      allPearl: "Everyone +1 pearl",
      pullUp: "Everyone behind you moves 1 field forward · +1 Knowledge Token",
      lift5: "The elevator lifts you 5 fields up!",
      lift7: "The elevator lifts you 7 fields toward the light!",
      liftAll: "You rise 3 fields – and lift everyone else 1 field",
      rise: "+1 energy · see your path from above",
      riseAll: "+1 energy for everyone · see your path from above",
      mars3: "Walk 3 fields – then 1 step back is given",
      bridgeCard: "Cross the Bridge of Light: draw a Bridge card",
      swap: "Swap places with a companion if you both agree · +1 Knowledge Token each",
      minute: "+1 pearl · +1 shared light",
    }[e] || "+1 pearl"
  );
}
const EMAX = 5;
function energy(q, dv) {
  if (q.energy == null) q.energy = 3;
  q.energy = Math.max(0, Math.min(EMAX, q.energy + dv));
}
function battery(q) {
  const e = q.energy == null ? 3 : q.energy;
  const col = e <= 1 ? "#e0604a" : e <= 2 ? "#e6b04a" : "#6ad08a";
  return `<span class="stat" title="Energy">${HSUN}<svg width="30" height="12" viewBox="0 0 30 12" style="vertical-align:-1px;margin-left:3px"><rect x=".5" y=".5" width="26" height="11" rx="2.5" fill="none" stroke="#f6edd6aa"/><rect x="27" y="3.5" width="2.5" height="5" rx="1" fill="#f6edd6aa"/>${[...Array(EMAX)].map((_, i) => `<rect x="${2 + i * 5}" y="2.3" width="4" height="7.4" rx="1" fill="${i < e ? col : "#ffffff18"}"/>`).join("")}</svg></span>`;
}
function moveTo(q, np) {
  const i = S.players.indexOf(q);
  np = Math.max(0, Math.min(N + 1, np));
  q.half = false;
  if (np === q.pos) return;
  sfx(np > q.pos ? "fly" : "back");
  S.trail = { from: Math.min(q.pos, np), to: Math.max(q.pos, np), color: q.color, who: i };
  q.pos = np;
  if (np > 0 && np <= N) (S.lit = S.lit || {})[np] = 1;
  if (np > N && i !== S.turn) {
    q.pos = N;
  }
  drawBoard();
}
function applyMove(e) {
  const p = cur(),
    me = S.turn,
    trav = S.players.map((q, i) => i).filter((i) => i !== me && !S.players[i].done);
  const fin = () => {
    chime("pearl");
    if (p.pos > N && !p.done) {
      goldenGate(me);
      return;
    }
    nextTurn();
  };
  const nextGate = () => {
    const g = GATE_POS.find((x) => x > p.pos);
    return g || N + 1;
  };
  switch (e) {
    case "fly3":
      moveTo(p, p.pos + 3);
      return fin();
    case "walk2":
      moveTo(p, p.pos + 2);
      return fin();
    case "toGate": {
      const g = nextGate();
      moveTo(p, g);
      if (g <= N) {
        S.trail && 0;
        return setTimeout(() => resolve(g), 400);
      }
      return fin();
    }
    case "lucky":
      openCard({
        th: "wings",
        deck: "Your lucky number",
        title: "Choose 1 – 6",
        emb: emblem("sym", "✦"),
        text: "Which number feels right today?",
        acts: [1, 2, 3, 4, 5, 6].map((n) => [
          String(n),
          () => {
            closeCard();
            moveTo(p, p.pos + n);
            log(p.name + " chooses lucky number " + n + ".");
            fin();
          },
          "opt",
        ]),
      });
      return;
    case "bring": {
      const b = trav.filter((i) => S.players[i].pos < p.pos);
      if (!b.length) {
        p.pearls++;
        return fin();
      }
      return pick("Who joins you on your field?", b, (i) => {
        moveTo(S.players[i], p.pos);
        p.tokens++;
        log(S.players[i].name + " joins " + p.name + ".");
        fin();
      });
    }
    case "meet": {
      const a = trav.filter((i) => S.players[i].pos > p.pos);
      if (!a.length) {
        p.pearls++;
        return fin();
      }
      return pick("Whom do you fly to?", a, (i) => {
        moveTo(p, S.players[i].pos);
        log(p.name + " flies to " + S.players[i].name + " – walking together.");
        fin();
      });
    }
    case "again":
      S.rolled = 0;
      S.busy = false;
      chime("gate");
      refresh();
      toast("✦ Roll the dice once more!");
      return;
    case "rest":
      p.pearls += 2;
      return fin();
    case "insight":
      return drawDeck("insight");
    case "energy":
    case "allPearl":
      S.players.forEach((q) => q.pearls++);
      return fin();
    case "music":
      momentMusic();
      S.players.forEach((q) => q.pearls++);
      return fin();
    case "allForward":
      S.players.forEach((q) => {
        if (!q.done && q.pos < N) q.pos++;
      });
      drawBoard();
      return fin();
    case "detour":
      moveTo(p, p.pos - 2);
      p.pearls += 2;
      return fin();
    case "detourLight":
      moveTo(p, p.pos - 1);
      p.pearls += 2;
      return fin();
    case "double":
      p.double = true;
      p.pearls++;
      return fin();
    case "giftStep":
      if (!trav.length) {
        p.pearls++;
        return fin();
      }
      return pick("Who receives 2 of your steps?", trav, (i) => {
        moveTo(S.players[i], S.players[i].pos + 2);
        p.tokens++;
        log(p.name + " gives 2 steps to " + S.players[i].name + ".");
        fin();
      });
    case "key":
      return giveKey(p);
    case "lift5":
      moveTo(p, p.pos + 5);
      return fin();
    case "lift7":
      moveTo(p, p.pos + 7);
      return fin();
    case "liftAll":
      moveTo(p, p.pos + 3);
      S.players.forEach((q) => {
        if (q !== p && !q.done && q.pos < N) q.pos = Math.min(N, q.pos + 1);
      });
      drawBoard();
      p.tokens++;
      return fin();
    case "mars3":
      moveTo(p, p.pos + 3);
      setTimeout(() => {
        moveTo(p, p.pos - 1);
        toast("✦ Mars: 3 forward – and 1 step back is given.");
        fin();
      }, 700);
      return;
    case "bridgeCard":
      return DK.bridge ? drawDeck("bridge") : fin();
    case "swap": {
      if (!trav.length) {
        p.pearls++;
        return fin();
      }
      return pick("Swap places with (if you both agree):", trav, (i) => {
        const q = S.players[i],
          a = p.pos;
        p.pos = q.pos;
        q.pos = a;
        S.trail = null;
        drawBoard();
        p.tokens++;
        q.tokens++;
        log(p.name + " and " + q.name + " swap places – a bridge appears.");
        fin();
      });
    }
    case "cardinal":
      if (!trav.length) {
        p.pearls++;
        return fin();
      }
      return pick("Who shares the greeting with you?", trav, (i) => {
        S.players[i].pearls++;
        p.pearls++;
        fin();
      });
    case "coin":
      p.pearls += 2;
      return fin();
    case "pullUp": {
      let n = 0;
      S.players.forEach((q) => {
        if (!q.done && q !== p && q.pos < p.pos) {
          q.pos++;
          n++;
        }
      });
      if (n) p.tokens++;
      drawBoard();
      return fin();
    }
    default:
      p.pearls++;
      S.bonus++;
      return fin();
  }
}
function chestSVG(open) {
  return `<svg class="emb ${open ? "chest-open" : "chest-closed"}" viewBox="0 0 120 120"><defs><linearGradient id="cg${open ? 1 : 0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d77e"/><stop offset="1" stop-color="#a8702a"/></linearGradient></defs>
  ${
    open
      ? `<g class="chest-rays" opacity=".9">${[...Array(9)].map((_, i) => `<line x1="60" y1="58" x2="${60 + 48 * Math.cos(Math.PI + (i * Math.PI) / 8)}" y2="${58 + 48 * Math.sin(Math.PI + (i * Math.PI) / 8)}" stroke="#ffe7a0" stroke-width="2"/>`).join("")}</g><circle cx="60" cy="56" r="10" fill="#fff6d2"/>${[
          [44, 40, 2.2],
          [72, 34, 1.8],
          [58, 26, 2.6],
          [82, 46, 1.6],
          [36, 48, 1.6],
        ]
          .map(
            ([x, y, r], i) =>
              `<circle class="chest-spark" style="animation-delay:${(0.15 * i).toFixed(2)}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`,
          )
          .join("")}`
      : ""
  }
  <rect x="24" y="58" width="72" height="40" rx="6" fill="url(#cg${open ? 1 : 0})" stroke="#5a3a10" stroke-width="2"/>
  ${open ? `<path class="chest-lid" d="M24 58 L30 30 H90 L96 58" fill="#7a4a18" stroke="#5a3a10" stroke-width="2"/>` : `<path d="M24 60 Q24 34 60 34 Q96 34 96 60 Z" fill="url(#cg0)" stroke="#5a3a10" stroke-width="2"/>`}
  <rect x="54" y="62" width="12" height="14" rx="2" fill="#3a2508"/><path d="M24 76 H96" stroke="#5a3a10" stroke-width="2"/></svg>`;
}
function openChest(card, swap) {
  const p = cur();
  sfx("sign");
  playRole("chest");
  const opts = shuffle([{ t: card.good, ok: true }, { t: card.others[0] }, { t: card.others[1] }]);
  openCard({
    sfx: "none",
    th: "treasures",
    deck: "Treasure Chest · a riddle from life",
    title: esc(card.title),
    emb: chestSVG(false),
    text: esc(card.situation),
    prompt: "What brings more meaning and the little happiness?",
    acts: opts
      .map((o) => [
        esc(o.t),
        () => {
          closeCard();
          if (o.ok) {
            chime("gate");
            p.pearls += 2;
            log(p.name + " finds the little happiness: “" + card.title + "”.");
            openCard({
              th: "treasures",
              deck: "The chest opens ✦",
              title: "You found it!",
              emb: chestSVG(true),
              text: esc(card.joy),
              reward: "+2 pearls · " + moveText(card.effect),
              acts: [
                [
                  "Take the treasure ✦",
                  () => {
                    closeCard();
                    applyMove(card.effect);
                  },
                ],
              ],
            });
          } else {
            p.pearls++;
            log(p.name + " opens a chest and learns: “" + card.title + "”.");
            openCard({
              th: "treasures",
              deck: "The chest opens",
              title: vary("look", ["Look again…", "A second look…", "Turn it around…", "The hidden gift…"]),
              emb: chestSVG(true),
              text: "The little happiness here would be:<br><b>" + esc(card.good) + "</b>",
              prompt: esc(card.joy),
              reward: "+1 pearl of wisdom – every insight counts",
              acts: [
                [
                  "Thank you, I see it now",
                  () => {
                    closeCard();
                    nextTurn();
                  },
                ],
              ],
            });
          }
        },
        "opt",
      ])
      .concat(swap || []),
  });
}
function askHelp() {
  const p = cur();
  S.helpedThisTurn.ask = 1;
  p.heartRest = 3;
  sfx("silence");
  const POOL = (D3.askHelp || ["Trust."]).concat(D3.whispers || []);
  const ans = POOL[(Math.random() * POOL.length) | 0];
  openCard({
    sfx: "none",
    th: "bridge",
    deck: "Stillness · the inner voice",
    title: "Listen to your heart",
    emb: emblem("heart"),
    text: "Close your eyes. Breathe slowly. Place your hand on your heart and ask silently:<br><i>What do I need to know? What do I do next? What may I learn on my path?</i>",
    html: songLine("slow"),
    timer: 20,
    timerLabel: "Start 20 seconds of stillness",
    acts: [
      [
        "I listened ✦",
        () => {
          closeCard();
          log(p.name + " listens to the heart.");
          energy(p, 1);
          openCard({
            th: "bridge",
            deck: "Your inner voice",
            title: "What your heart says",
            emb: emblem("sym", "♡"),
            text: esc(ans),
            prompt: "What did you feel or hear in the stillness? Share it if you like.",
            reward: "+1 pearl of trust",
            acts: [
              [
                "Thank you, heart",
                () => {
                  closeCard();
                  p.pearls++;
                  chime("pearl");
                  refresh();
                },
              ],
            ],
          });
        },
      ],
      [
        "🪶 Ask your angels for a sign",
        () => {
          closeCard();
          angelSign(p);
        },
        "ghost",
      ],
      [
        "Not now",
        () => {
          S.helpedThisTurn.ask = 0;
          p.heartRest = 0;
          closeCard();
          refresh();
        },
        "ghost",
      ],
    ],
  });
}

/* ===== Smart energy management (Barbara, 1 Dec 2026) =====
   Occasional "energy check" on landing: energy drainers (−1, with a recharge tip) when the battery is
   fairly full, the "Smart Energy" choice (+1) when it is low. Knob: window.ENERGY_P */
const DRAINERS = [
  [
    "☁️",
    "Worry Cloud",
    "You worried about tomorrow all day. Worry eats energy.",
    "Come back to now – take one slow breath.",
  ],
  ["🙊", "Yes, But No", "You said yes, but your heart said no.", "A kind “no” protects your light."],
  ["📱", "Screen Glow", "Hours on the screen – your eyes and your heart are tired.", "Look at the sky for one minute."],
  [
    "🐢",
    "Hurry, Hurry",
    "You hurried from one thing to the next and forgot to breathe.",
    "Slow down. Keep it simple – just walk.",
  ],
  [
    "🪨",
    "Heavy Words",
    "Someone said unkind words, and you carry them with you.",
    "Put them down – they are not yours to carry.",
  ],
  ["🌙", "No Rest", "You forgot to rest today.", "Even the sun sets every evening."],
];
const CHARGERS = [
  ["🌳", "Nature"],
  ["🎵", "A song"],
  ["🤗", "A hug"],
  ["😴", "Rest"],
  ["😂", "Laughing"],
  ["🙏", "A prayer"],
];
function batterySVG(e, big) {
  const w = big ? 120 : 24,
    h = big ? 54 : 11,
    pad = big ? 5 : 1.5,
    segW = (w - 6 - pad * 2) / EMAX;
  const col = e <= 1 ? "#e0604a" : e <= 2 ? "#e6b04a" : "#5cc07e";
  let segs = "";
  for (let i = 0; i < EMAX; i++)
    segs += `<rect x="${pad + 0.5 + i * segW + (big ? 1.5 : 0.4)}" y="${pad + 0.5}" width="${segW - (big ? 3 : 0.8)}" height="${h - pad * 2 - 1}" rx="${big ? 3 : 1}" fill="${i < e ? col : "rgba(150,130,90,.18)"}"/>`;
  return `<svg class="batt" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect x=".5" y=".5" width="${w - 6}" height="${h - 1}" rx="${big ? 8 : 2.5}" fill="none" stroke="#b8862a" stroke-width="${big ? 2.5 : 1.2}"/><rect x="${w - 5}" y="${h * 0.3}" width="4.5" height="${h * 0.4}" rx="1.5" fill="#b8862a"/>${segs}</svg>`;
}
function energyCheck(p, next) {
  const e = p.energy == null ? 3 : p.energy;
  if (e >= 3 && Math.random() < 0.7) {
    const d = DRAINERS[Math.floor(Math.random() * DRAINERS.length)];
    energy(p, -1);
    log("🔋 " + p.name + ": " + d[1] + " (−1 energy).");
    openCard({
      th: "gold",
      deck: "Smart Energy · an energy drainer",
      title: d[0] + " " + d[1],
      emb: `<div style="text-align:center">${batterySVG(p.energy, true)}</div>`,
      text: d[2],
      prompt: "Recharge tip: " + d[3],
      reward: "−1 energy · you know now what drains you",
      acts: [
        [
          "I take care of my battery ✦",
          () => {
            closeCard();
            refresh();
            next && next();
          },
          "gold",
        ],
      ],
    });
    return;
  }
  openCard({
    th: "gold",
    deck: "Smart Energy",
    title: "🔋 What fills your battery?",
    emb: `<div style="text-align:center">${batterySVG(e, true)}</div>`,
    text: "What fills your battery? What drains it? Choose one thing today that gives you light.",
    prompt: "Do it for real today – even for one minute.",
    acts: CHARGERS.map(([ic, t]) => [
      ic + " " + t,
      () => {
        energy(p, 1);
        log("🔋 " + p.name + " recharges: " + t + " (+1 energy).");
        closeCard();
        toast("🔋 +1 energy – " + t.toLowerCase() + " fills your battery");
        refresh();
        next && next();
      },
    ]),
  });
}

/* ===== Seek the flow =====
   When a traveller does not feel able to go on – an obstacle, a hard moment, a low battery – they never stay stuck:
   like water around a stone, the Golden Stream carries them on. */
function seekFlow(p, after, opts) {
  opts = opts || {};
  openCard({
    sfx: "none",
    th: { gem: "#d9a532" },
    deck: "≈ The Golden Stream",
    title: "Seek the flow",
    sub: "You don't have to push",
    emb: emblem("sym", "≈"),
    text:
      opts.text ||
      "When the way feels hard, breathe. Soften your shoulders. Like water around a stone, let the Golden Stream carry you on.",
    prompt: "Nothing to solve right now. Simply flow on – the answer may come later.",
    reward: opts.reward || "+1 energy · the stream carries you on",
    acts: [
      [
        "I let the stream carry me ✦",
        () => {
          energy(p, opts.energy || 1);
          chime("pearl");
          log(p.name + " seeks the flow and moves on.");
          closeCard();
          after && after();
        },
      ],
    ],
  });
}
