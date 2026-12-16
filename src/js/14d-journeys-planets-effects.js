function startJourney() {
  const p = cur();
  sfx("sign");
  const opts = shuffle(DK.journeys.cards).slice(0, 3);
  openCard({
    sfx: "none",
    th: { gem: "#7d4fb3" },
    deck: "Portal · a journey begins",
    title: "A portal opens",
    emb: portalSVG("#9a6ae0", "◎"),
    text: "Shimmering light, a soft hum – the path invites you to step into another place for a few steps. Where does your heart want to go?",
    acts: opts
      .map((j) => [
        j.icon + " " + esc(j.title),
        () => {
          closeCard();
          journeyStep(j, 0);
        },
        "opt",
      ])
      .concat([
        [
          "Stay on the path",
          () => {
            closeCard();
            nextTurn();
          },
          "ghost",
        ],
      ]),
  });
}
function journeyStep(j, k) {
  const p = cur();
  if (k === 0) {
    sfx("wings");
    log(p.name + " steps through a portal: " + j.title + ".");
    openCard({
      sfx: "none",
      th: { gem: j.color },
      deck: "Journey · " + esc(j.title),
      title: j.icon + " " + esc(j.title),
      emb: portalSVG(j.color, j.icon),
      text: esc(j.intro),
      acts: [
        [
          "Step in ✦",
          () => {
            closeCard();
            journeyStep(j, 1);
          },
        ],
      ],
    });
    return;
  }
  if (k <= 3) {
    const sc = j.scenes[k - 1];
    sfx("step");
    openCard({
      sfx: "none",
      th: { gem: j.color },
      deck: esc(j.title) + " · step " + k + " of 3",
      title: ["The first step", "Deeper in", "The heart of the journey"][k - 1],
      emb: portalSVG(j.color, j.icon),
      text: esc(sc.text),
      prompt: esc(sc.q),
      acts: [
        [
          k < 3 ? "Walk on ✦" : "Return to the path ✦",
          () => {
            closeCard();
            journeyStep(j, k + 1);
          },
        ],
      ],
    });
    return;
  }
  chime("gate");
  p.pearls += 2;
  energy(p, 1);
  (p.journeys = p.journeys || []).push(j.icon + " " + j.title);
  openCard({
    th: "treasures",
    deck: "Back on the Golden Path",
    title: "You return with a gift",
    emb: portalSVG(j.color, "🎁"),
    text: "<b>" + esc(j.gift) + "</b><br>" + esc(j.giftText),
    prompt: "What do you take from this journey into your life?",
    reward: "+2 pearls · +1 energy · the portal carries you 2 fields forward",
    acts: [
      [
        "Thank you, journey ✦",
        () => {
          closeCard();
          log(p.name + " returns from " + j.title + " with " + j.gift.toLowerCase() + ".");
          moveTo(p, p.pos + 2);
          if (p.pos > N && !p.done) {
            goldenGate(S.turn);
            return;
          }
          nextTurn();
        },
      ],
    ],
  });
}
const PAINTS = [
  ["Red", "#d8323a", "Courage", "walk2", "Walk 2 fields with courage"],
  ["Orange", "#f08a2a", "Creativity", "lucky", "Choose your lucky number"],
  ["Yellow", "#f2c83a", "Joy", "allPearl", "Joy for everyone: all +1 pearl"],
  ["Green", "#3aa868", "Growth", "energy", "Growth: everyone +1 pearl · you +energy"],
  ["Blue", "#3a6ad8", "Calm", "rest", "Calm: stay and receive +2 pearls"],
  ["Violet", "#8a5ad8", "Intuition", "insight", "Intuition: draw an Insight Card"],
  ["Gold", "#d4a63a", "Love", "giftStep", "Love: give 2 steps to a companion"],
];
function paintSVG(cols) {
  return `<svg class="emb" viewBox="0 0 120 120"><rect x="22" y="18" width="76" height="62" rx="3" fill="#fffdf8" stroke="#c9952e" stroke-width="2"/>
  ${(cols || []).map((c, i) => `<path d="M${30 + i * 9} ${64 - ((i * 17) % 30)} q8 -10 16 0" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`).join("")}
  <path d="M60 80 L48 104 M60 80 L72 104" stroke="#a8782a" stroke-width="2"/><path d="M92 92 L104 70" stroke="#8a5a2a" stroke-width="3" stroke-linecap="round"/><path d="M104 70 l3 -6 l-5 3z" fill="#d8323a"/></svg>`;
}
function possCard(card, swap) {
  const p = cur();
  openCard({
    th: { gem: "#e8b83a" },
    deck: "Field of Possibilities",
    title: esc(card.title),
    emb: emblem("sym", "✺"),
    html: `<div class="prompt" style="opacity:.75;font-style:normal"><b>In fear you think:</b><br>${esc(card.fear)}</div><div class="prompt" style="font-style:normal;border-width:2px"><b>With an open heart you see:</b><br>${esc(card.open)}</div><div class="songline" style="margin-top:10px">${esc(card.prompt)}</div>`,
    acts: [
      [
        "✺ I choose possibility",
        () => {
          closeCard();
          sfx("sign");
          p.pearls++;
          log(p.name + " chooses possibility: " + card.title + ".");
          applyMove(card.effect);
        },
      ],
      [
        "I notice my fear – and breathe",
        () => {
          closeCard();
          energy(p, 1);
          log(p.name + " notices the fear and breathes.");
          nextTurn();
        },
        "ghost",
      ],
    ].concat(swap || []),
  });
}
function canvasCard(card, swap) {
  const p = cur();
  p.palette = p.palette || [];
  openCard({
    th: "canvas",
    deck: "The Blank Canvas · a new beginning",
    title: esc(card.title),
    emb: paintSVG(p.palette.map((x) => PAINTS.find((q) => q[0] === x)[1])),
    text: esc(card.text),
    prompt: esc(card.prompt),
    html: `<div class="hint" style="margin-top:10px">Which colour do you choose for your next step?</div>`,
    acts: PAINTS.map(([n, col, q, eff, txt]) => [
      `<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${col};margin-right:8px;vertical-align:-2px;border:1px solid #0003"></span><b>${n}</b> · ${q} <span style="opacity:.7;font-size:.85em">– ${txt}</span>`,
      () => {
        closeCard();
        if (!p.palette.includes(n)) p.palette.push(n);
        sfx("pearl");
        log(p.name + " paints the canvas " + n.toLowerCase() + " – " + q.toLowerCase() + ".");
        applyMove(eff);
      },
      "opt",
    ]).concat(swap || []),
  });
}
function fiveElementCard() {
  const L = D3.fiveElements;
  S._fe = ((S._fe == null ? (Math.random() * L.length) | 0 : S._fe) + 1) % L.length;
  const e = L[S._fe],
    p = cur();
  chime("pearl");
  openCard({
    th: "pearls",
    deck: "Five Elements of Healing · an impulse",
    title: e.icon + " " + esc(e.name),
    sub: esc(e.season) + " · " + esc(e.gift),
    emb: emblem("sym", e.icon),
    text: esc(e.balance),
    prompt: esc(e.impulse),
    html: '<p style="font-size:.9rem;opacity:.85">Explore further – an impulse. The world is full of healing ways, and every person is unique.</p>',
    reward: "+1 pearl",
    acts: [
      [
        "I take this impulse with me ◯",
        done(() => {
          p.pearls++;
          log(p.name + " receives an impulse of the element " + e.name + ".");
        }),
      ],
    ],
  });
}
function showSign() {
  sfx("sign");
  const p = cur(),
    card = DK.signs.cards[draw("signs")];
  openCard({
    th: "sign",
    deck: "A surprise for " + esc(p.name),
    title: esc(card.title),
    sub:
      card.kind === "good"
        ? "A sign toward good things"
        : card.kind === "lesson"
          ? "A sign toward a lesson"
          : "Signs from the Universe",
    emb: emblem("sym", /^\d|^Number/.test(card.title) ? "✶" : "✧"),
    text: esc(card.text),
    html: songLine("trust"),
    prompt: card.prompt ? esc(card.prompt) : "",
    reward: moveText(card.effect),
    acts: [
      [
        "Thank you for the sign ✦",
        () => {
          closeCard();
          log("A sign for " + p.name + ": " + card.title + ".");
          applyMove(card.effect);
        },
      ],
    ],
  });
}
function planetText(e) {
  return (
    {
      guideOther: "Guide a teammate one step forward · +1 Knowledge Token",
      helpDecide: "Help a teammate decide · +1 Knowledge Token",
      marsEnergy: "Share energy: a teammate +1 pearl, you move 1 more step",
      shuffle: "All decks are shuffled · +1 pearl",
      shareStory: "Share a life experience · +1 pearl",
      givePearl: "Share a pearl with a teammate · +1 Knowledge Token",
      breatheAll: "Everyone breathes together · everyone +1 pearl",
      rollTwice: "Stay independent: roll again right now",
      neptune: "Invite a teammate: you both +1 pearl",
      passion: "Talk for one minute about your passion · +1 pearl",
    }[e] || "+1 pearl"
  );
}
function applyPlanet(card) {
  const p = cur(),
    trav = S.players.map((q, i) => i).filter((i) => i !== S.turn && !S.players[i].done);
  const fin = () => {
    chime("gate");
    nextTurn();
  };
  const withPick = (title, cb) => {
    if (!trav.length) {
      p.pearls++;
      fin();
      return;
    }
    pick(title, trav, (i) => {
      cb(S.players[i]);
      fin();
    });
  };
  switch (card.effect) {
    case "guideOther":
      return withPick("Whom does the Sun guide one step forward?", (q) => {
        q.pos = Math.min(N, q.pos + 1);
        p.tokens++;
        log(p.name + " brings sunlight: " + q.name + " steps forward.");
      });
    case "helpDecide":
      return withPick("Whom do you help with a decision?", (q) => {
        p.tokens++;
        q.pearls++;
        log(p.name + " helps " + q.name + " decide (Moon).");
      });
    case "marsEnergy":
      return withPick("With whom do you share your Mars energy?", (q) => {
        q.pearls++;
        p.pos = Math.min(N, p.pos + 1);
        log(p.name + " shares Mars energy with " + q.name + " and moves one more step.");
      });
    case "shuffle":
      S.piles = {};
      p.pearls++;
      log("Mercury: all cards are shuffled.");
      return fin();
    case "givePearl":
      return withPick("Venus: who receives a pearl?", (q) => {
        q.pearls++;
        p.tokens++;
        log(p.name + " shares a pearl with " + q.name + " (Venus).");
      });
    case "breatheAll":
      S.players.forEach((q) => q.pearls++);
      log("Saturn: everyone breathes deeply – everyone +1 pearl.");
      return fin();
    case "rollTwice":
      p.pearls++;
      log(p.name + " visits Uranus and rolls again.");
      S.rolled = 0;
      chime("gate");
      refresh();
      toast("✦ Uranus: roll once more!");
      return;
    case "neptune":
      return withPick("Whom do you invite to Neptune?", (q) => {
        q.pearls++;
        p.pearls++;
        log(p.name + " and " + q.name + " visit Neptune together.");
      });
    default:
      p.pearls++;
      log(p.name + " visits " + card.title + ".");
      return fin();
  }
}
function effectText(e) {
  return (
    {
      allPearl: "Everyone +1 pearl",
      give: "Gift a pearl to someone still far from the Heart · +1 Knowledge Token",
      move2: "Someone walks you 2 fields forward",
      helpLast: "The traveller with the fewest pearls walks 2 fields · +1 Knowledge Token",
      pullUp: "Everyone behind you moves 1 field forward · +1 Knowledge Token",
      light: "+1 pearl and +1 shared light",
      token: "You helped someone · +1 Knowledge Token",
    }[e] || "+1 pearl"
  );
}
function applyEffect(card) {
  const p = cur(),
    idx = S.turn,
    trav = S.players.map((q, i) => i).filter((i) => i !== idx && !S.players[i].done);
  switch (card.effect) {
    case "allPearl":
      S.players.forEach((q) => q.pearls++);
      log("Togetherness – everyone +1 pearl.");
      break;
    case "give":
      if (trav.length) {
        const i = trav.sort((a, b) => S.players[a].pos - S.players[b].pos)[0];
        if (p.pearls > 0) p.pearls--;
        S.players[i].pearls++;
        p.tokens++;
        log(p.name + " gifts a pearl to " + S.players[i].name + " (+1 Knowledge Token).");
      } else p.pearls++;
      break;
    case "move2":
      p.pos = Math.min(N, p.pos + 2);
      log(p.name + " is walked 2 fields forward.");
      break;
    case "helpLast": {
      const all = S.players
        .map((q, i) => i)
        .filter((i) => !S.players[i].done)
        .sort((a, b) => S.players[a].pearls - S.players[b].pearls);
      const i = all[0];
      S.players[i].pos = Math.min(N, S.players[i].pos + 2);
      if (i !== idx) p.tokens++;
      log(S.players[i].name + " walks 2 fields forward.");
      break;
    }
    case "pullUp": {
      let n = 0;
      S.players.forEach((q) => {
        if (!q.done && q !== p && q.pos < p.pos) {
          q.pos++;
          n++;
        }
      });
      if (n) p.tokens++;
      log("Everyone behind " + p.name + " moves 1 field forward.");
      break;
    }
    case "token":
      p.tokens++;
      log(p.name + " earns a Knowledge Token for helping.");
      break;
    default:
      p.pearls++;
      S.bonus++;
  }
  chime("pearl");
  nextTurn();
}
/* Before the centre: a clear decision – "Here I am. This is what I want. This is what I do."
   (inspired by Gernot Candolini: the way in means deciding – drawing the sword from its sheath) */
function goldenGate(i) {
  const q = S.players[i];
  chime("gate");
  openCard({
    th: "gold",
    deck: "Before the Golden Gate",
    title: "Here I am",
    sub: esc(q.name),
    emb: emblem("sym", "✦"),
    text: "The way in has asked many decisions of you. Before you enter the centre, stand up straight and say it aloud:",
    html: `<div class="decide"><div><b>Here I am.</b></div><div><b>This is what I want:</b> …</div><div><b>This is what I do:</b> …</div></div>`,
    input: "This is what I want … and this is what I do …",
    prompt: "Short and clear – one sentence is enough.",
    acts: [
      [
        "I have decided ✦",
        () => {
          const v = ($("#cardInput") || {}).value || "";
          if (v.trim()) {
            q.decision = v.trim();
            log("✦ " + q.name + " decides: “" + q.decision + "”");
          }
          closeCard();
          setTimeout(() => goldenGateCard(i), 250);
        },
        "gold",
      ],
    ],
  });
}
function goldenGateCard(i) {
  const q = S.players[i],
    g = D.goldenGate;
  q.pos = N + 1;
  drawBoard();
  chime("heart");
  if (!playRole("heart") && !playTheme()) momentMusic();
  const hm = (D3.heartMsgs || [])[(Math.random() * ((D3.heartMsgs || []).length || 1)) | 0];
  openCard({
    th: "gold",
    deck: "Gate 13",
    title: esc(g.title),
    sub: esc(q.name),
    emb: emblem("heart"),
    text:
      esc(g.line) +
      (hm
        ? `<div class="gatedeep" style="margin-top:10px"><div class="gd-h">☀ ${esc(hm[0])}</div>${esc(hm[1])}<div class="gd-s">${esc(hm[2])}</div></div>`
        : ""),
    prompt: esc(g.question),
    html:
      `<div class="gatedeep"><div class="gd-h">★ The Morning Star</div>${esc(D3.morningStar || "")}<div class="gd-s">${esc((D3.gateBlessings || [])[12] || "")}</div></div>` +
      (D3.pathLaws && D3.pathLaws[12]
        ? `<p class="lawline">✦ Law of the Path · ${esc(D3.pathLaws[12][0])}<br><i>${esc(D3.pathLaws[12][1])}</i></p>`
        : "") +
      songLine("heart"),
    input: "Take your golden feather and write your golden wisdom…",
    reward: "★ You receive the Morning Star and become a companion of light.",
    acts: [
      [
        "Enter the Golden Heart",
        () => {
          const v = ($("#cardInput") || {}).value || "";
          q.insight = v.trim();
          q.done = true;
          q.pearls++;
          q.star = true;
          addVal(q, "Emanation");
          log(q.name + " enters the Golden Heart." + (q.insight ? " Insight: “" + q.insight + "”" : ""));
          closeCard();
          nextTurn();
        },
      ],
    ],
  });
}

/* ===== A Message on the Golden Stream =====
   A rare surprise (once per journey): a bottle drifts by on the Golden Stream with one line of Barbara's poem
   "The Golden Stream of Life". On one device the seven messages are found one after another. */
const BOTTLE_SVG = `<svg class="emb" viewBox="0 0 100 100" style="width:110px;height:110px" aria-hidden="true"><path d="M8 78c10-5 20 5 30 0s20-5 30 0 20 5 24 0" fill="none" stroke="#e0b040" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M14 88c10-5 20 5 30 0s20-5 30 0 14 4 18 1" fill="none" stroke="#e0b040" stroke-width="2" stroke-linecap="round" opacity=".45"/><g transform="rotate(-28 50 50)"><rect x="44" y="14" width="12" height="9" rx="2" fill="#b9854a"/><path d="M45 23h10v8c8 4 11 10 11 18v20c0 5-4 8-9 8H43c-5 0-9-3-9-8V49c0-8 3-14 11-18z" fill="#fff8e1" fill-opacity=".35" stroke="#e0b040" stroke-width="2.5"/><rect x="40" y="46" width="20" height="22" rx="3" fill="#f6e7c1" stroke="#c8901c" stroke-width="1.5"/><path d="M44 52h12M44 57h12M44 62h8" stroke="#c8901c" stroke-width="1.3" stroke-linecap="round"/></g></svg>`;
function bottleMessage(p) {
  const all = D3.bottle;
  let found = [];
  try {
    found = JSON.parse(localStorage.getItem("gp-bottles") || "[]");
  } catch (e) {}
  let free = all.map((_, i) => i).filter((i) => !found.includes(i));
  if (!free.length) {
    found = [];
    free = all.map((_, i) => i);
  }
  const k = free[(Math.random() * free.length) | 0];
  found.push(k);
  try {
    localStorage.setItem("gp-bottles", JSON.stringify(found));
  } catch (e) {}
  S.bottle = { k, by: p.name };
  save();
  const solo = S.players.length === 1;
  chime("pearl");
  openCard({
    sfx: "none",
    th: { gem: "#d9a532" },
    deck: "A surprise · Message " + (k + 1) + " of " + all.length,
    title: "A message on the Golden Stream",
    sub: "A little bottle drifts towards " + esc(p.name),
    emb: BOTTLE_SVG,
    text: `<span class="lyrics" style="font-size:1.2rem">${esc(all[k])}</span>`,
    prompt: solo
      ? "Read it aloud – slowly. What touches you?"
      : "One of you reads it aloud – slowly. Then share in one word what touches you.",
    reward: "Pearls are born in water: everyone +1 pearl",
    acts: [
      [
        solo ? "I received it ✦" : "We received it ✦",
        () => {
          S.players.forEach((q) => q.pearls++);
          log(p.name + " finds a message on the Golden Stream: “" + all[k] + "”");
          closeCard();
          resolve(p.pos); // then the field itself
        },
      ],
    ],
  });
}
