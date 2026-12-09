/* ===== motion kit: confetti, flying letters, moving animals ===== */
const RM = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function confetti(n) {
  if (RM()) return;
  n = n || 70;
  const cols = ["#f2cf6b", "#fff1c2", "#e0465a", "#2bb3b1", "#7d4fb3", "#2f8f5b", "#e2702a", "#2849a8", "#ffffff"];
  for (let i = 0; i < n; i++) {
    const d = document.createElement("i");
    d.className = "confetti";
    d.style.cssText = `left:${Math.random() * 100}vw;background:${cols[i % cols.length]};width:${6 + Math.random() * 6}px;height:${8 + Math.random() * 10}px;animation-delay:${Math.random() * 0.6}s;animation-duration:${2.2 + Math.random() * 1.6}s;--rx:${(Math.random() * 2 - 1) * 120}px;--rot:${(Math.random() * 4 - 2) * 360}deg;border-radius:${Math.random() < 0.3 ? "50%" : "2px"}`;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 4600);
  }
  sfx("pop");
}
const LETTER_SVG = `<svg viewBox="30 180 964 470" width="260" height="127"><defs><radialGradient id="lhalo"><stop offset="0" stop-color="#fff6c8" stop-opacity=".85"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs><ellipse cx="512" cy="420" rx="480" ry="230" fill="url(#lhalo)"/><g stroke="#c9a73f" stroke-width="14" stroke-linecap="round"><line x1="412" y1="363" x2="375" y2="338"/><line x1="446" y1="330" x2="422" y2="292"/><line x1="482" y1="314" x2="471" y2="270"/><line x1="512" y1="310" x2="512" y2="265"/><line x1="542" y1="314" x2="553" y2="270"/><line x1="578" y1="330" x2="603" y2="292"/><line x1="612" y1="363" x2="649" y2="338"/></g><g class="lw-l" style="transform-origin:370px 470px"><image href="${WING_L}" x="66" y="271" width="311" height="286"/></g><g class="lw-r" style="transform-origin:654px 470px"><image href="${WING_R}" x="649" y="271" width="311" height="286"/></g><rect x="392" y="392" width="240" height="160" rx="18" fill="#fffaf0" stroke="#c9952e" stroke-width="7"/><path d="M392 402 L512 490 L632 402" fill="none" stroke="#c9952e" stroke-width="7"/><path d="M512 520 C482 497 482 470 502 473 C507 474 512 480 512 485 C512 480 517 474 522 473 C542 470 542 497 512 520Z" fill="#e0465a"/></svg>`;
function flyLetter(dir) {
  if (RM()) return;
  const d = document.createElement("div");
  d.className = "flyletter " + (dir === "out" ? "fl-out" : "fl-in");
  d.innerHTML = LETTER_SVG;
  document.body.appendChild(d);
  sfx("wings");
  setTimeout(() => d.remove(), 2600);
}
const ANMOVE = {
  fly: [
    "Robin",
    "Swallow",
    "Kingfisher",
    "Crane",
    "Nightingale",
    "Sparrow",
    "Blackbird",
    "Stork",
    "Eagle",
    "Owl",
    "Hummingbird",
    "Raven",
    "Swan",
    "Falcon",
    "Hawk",
    "Peacock",
  ],
  swim: ["Dolphin", "Koi Fish", "Turtle", "Seal", "Otter", "Penguin"],
  flutter: ["Butterfly", "Bee", "Dragonfly", "Ladybug", "Bat"],
  hop: ["Frog", "Hare", "Squirrel", "Deer", "Elk"],
  slither: ["Snake", "Chameleon", "Spider", "Mole"],
};
function animalEmb(title) {
  const e = AEMOJI[title] || "🐾";
  let k = "walk";
  for (const t in ANMOVE) if (ANMOVE[t].includes(title)) k = t;
  return `<div class="anim-emb an-${k}" aria-hidden="true"><span>${e}</span></div>`;
}
function goldenTicket(p) {
  setTimeout(() => confetti(90), 300);
  S.ticket = p.name;
  chime("heart");
  sfx("sign");
  S.players.forEach((q) => {
    q.pearls++;
    energy(q, 1);
  });
  log("🎫 " + p.name + " finds the Golden Ticket! Everyone receives a pearl and +1 energy.");
  refresh();
  openCard({
    th: "gold",
    deck: "A rare treasure",
    title: "You found it!",
    emb: ticketHTML(p.name),
    text: `<span class="lyrics" style="font-size:1.12rem;line-height:1.55">This is for you – for daring to walk, to grow, to share your pearls and to choose love, again and again.<br><br>A red thread runs through every life. But the golden thread is woven from what you learn, share and love along the way.<br><br>Life's little gold is everywhere. Today, it found you.<br><br><b>Shine on.</b><br><i>– Barbara</i></span>`,
    prompt: esc(p.name) + ", make one wish for the whole circle – something you would love to do together.",
    reward: "For everyone: +1 pearl · +1 energy",
    acts: [
      [
        "Thank you ✦ – we walk on",
        () => {
          closeCard();
          resolve(p.pos);
        },
      ],
    ],
  });
}
function done(fn) {
  return () => {
    closeCard();
    if (fn) fn();
    nextTurn();
  };
}
function resolve(pos) {
  {
    const q = cur();
    if (q && q.lessons && q.lessons.includes(pos) && S._lesson !== pos && DK.pearls) {
      S._lesson = pos;
      q.lessons = q.lessons.filter((x) => x !== pos);
      const c = DK.pearls.cards[draw("pearls")];
      chime("pearl");
      openCard({
        th: "pearls",
        deck: "A lesson meant for you · " + esc(q.name),
        title: esc(c.title),
        sub: "Golden Pearl of Wisdom",
        emb: emblem("pearl"),
        text: esc(c.text),
        prompt: "This field was waiting for you since the journey began.",
        reward: "◯ +2 pearls",
        acts: [
          [
            "I receive my pearl ◯",
            () => {
              closeCard();
              q.pearls += 2;
              log(q.name + " receives a golden pearl meant only for them: " + c.title + ".");
              resolve(pos);
            },
          ],
        ],
      });
      return;
    }
  }
  S._lesson = null;
  if (S.hidden && S.hidden[pos] && S._chamber !== pos) {
    S._chamber = pos;
    openChamber(pos, () => resolve(pos));
    return;
  }
  const p = cur(),
    c = curMap()[pos - 1];
  DOTCTX = pos;
  if (c === "G") {
    const gi = GATE_POS.indexOf(pos),
      g = D.gates[gi],
      has = p.gems.includes(gi);
    chime("gate");
    momentMusic();
    openCard({
      th: { gem: g.color },
      deck: "Gate " + (gi + 1) + " of 13 · a gift",
      title: g.gem + " Gate",
      sub: g.quality,
      emb: emblem("gate", g.color),
      text: g.line,
      prompt: g.question,
      html:
        `<p style="font-size:.92rem;color:#e9d9ae">“${esc(g.affirmation)}”</p>` +
        (D3.gateWisdom && D3.gateWisdom[gi]
          ? `<div class="gatedeep"><div class="gd-h">${esc(D3.gateWisdom[gi].angel)} · Gate of the ${esc(D3.gateWisdom[gi].dir)}${D3.gateWisdom[gi].element ? " · " + esc(D3.gateWisdom[gi].element) : ""}</div>${esc(D3.gateWisdom[gi].deep)}<div class="gd-s">${esc((D3.gateBlessings || [])[gi] || "A gate that is never shut.")}</div></div>`
          : "") +
        (D3.pathLaws && D3.pathLaws[gi]
          ? `<p class="lawline">✦ Law of the Path · ${esc(D3.pathLaws[gi][0])}<br><i>${esc(D3.pathLaws[gi][1])}</i></p>`
          : "") +
        songLine("gate"),
      reward: has
        ? "You already carry " + g.quality + ": +1 pearl"
        : "You reach the value of " + g.quality + " · " + g.gem,
      acts: [
        [
          "Enter the gate – the lights guide you ✦",
          done(() => {
            if (has) p.pearls++;
            else p.gems.push(gi);
            log(p.name + " reaches " + g.quality + " at the " + g.gem + " Gate.");
          }),
        ],
      ],
    });
    return;
  }
  if (c === "R") {
    momentMusic();
    const solo = S.players.length === 1;
    openCard({
      th: "pearls",
      deck: "Stillness Round",
      title: "Listen to the silence",
      emb: newNote("still", "the Stillness Round"), // no emblem: timer, word and button stay on one page
      text: "Close your eyes. Breathe slowly. For 30 seconds simply listen – inside you and around you.",
      prompt: solo
        ? "Then write down <b>one word</b> that came to you – an image, a feeling, a colour, a name."
        : "Then each of you says <b>one word</b> that came – an image, a feeling, a colour, a name. No explaining. Simply receive each word.",
      timer: 30,
      timerLabel: "Start 30 seconds of stillness",
      input: solo ? "My word …" : "The words that came (optional) …",
      reward: "Everyone +1 pearl · +1 energy",
      acts: [
        [
          solo ? "I listened ✦" : "We listened ✦",
          done(() => {
            const w = (($("#cardInput") || {}).value || "").trim().slice(0, 120);
            if (w) (S.stillWords = S.stillWords || []).push(w);
            S.players.forEach((q) => {
              q.pearls++;
              energy(q, 1);
            });
            chime("pearl");
            log("Stillness round – everyone +1 pearl · +1 energy" + (w ? " · words: " + w : "") + ".");
          }),
        ],
      ],
    });
    return;
  }
  if (c === "D") {
    steppingStones();
    return;
  }
  if (c === "~") {
    startJourney();
    return;
  }
  if (c === "L") {
    openCard({
      th: "loops",
      deck: "Crossing",
      title: "A turning point",
      sub: "Do you need time?",
      emb: emblem("sym", "↺"),
      text: vary("turn", [
        "Here the path turns. You may step into the Loop of Reflection: pause for one turn, rethink a decision, and receive a pearl.",
        "The path bends back on itself. Would you like to pause in the Loop of Reflection for one turn and look at a decision again? A pearl waits for you.",
        "A quiet bend in the labyrinth. Step into the Loop of Reflection if you need time: one turn of stillness, one pearl of wisdom.",
        "At every turn you may choose again. Rest in the Loop of Reflection for one turn – and receive a pearl.",
      ]),
      acts: [
        [
          "Take the loop",
          () => {
            closeCard();
            takeLoop();
          },
        ],
        ["Continue on the path", done(), "ghost"],
      ],
    });
    return;
  }
  if (c === "S") {
    if (!playRole("dream")) momentMusic();
    const card = DK.steps.cards[draw("steps")];
    sfx("stairs");
    openCard({
      sfx: "none",
      th: "steps",
      deck: DK.steps.name,
      title: esc(card.title),
      emb: coinStairs(),
      text: esc(card.text),
      prompt: esc(card.prompt),
      reward: "Reward: +1 pearl and a Golden Value",
      acts: [
        [
          "My heart has decided",
          () => {
            closeCard();
            p.pearls++;
            giveKey(p);
          },
        ],
      ].concat(
        S.players.some((q, i) => i !== S.turn && !q.done)
          ? [
              [
                "Free Will: let someone step forward instead",
                () => {
                  closeCard();
                  pick(
                    "Who steps forward instead of you?",
                    S.players.map((q, i) => i).filter((i) => i !== S.turn && !S.players[i].done),
                    (i) => {
                      const q = S.players[i];
                      q.pos = Math.min(N, q.pos + 1);
                      p.tokens++;
                      p.pearls++;
                      chime("pearl");
                      log(p.name + " uses Free Will: " + q.name + " steps forward (+1 Knowledge Token).");
                      nextTurn();
                    },
                  );
                },
                "opt",
              ],
            ]
          : [],
      ),
    });
    return;
  }
  drawDeck(T[c].deck);
}
function takeLoop() {
  const p = cur(),
    card = DK.loops.cards[draw("loops")];
  p.skip = true;
  openCard({
    th: "loops",
    deck: DK.loops.name,
    title: esc(card.title),
    emb: emblem("sym", "↺"),
    text: esc(card.text),
    reward: "You pause one turn. Next turn: +1 pearl",
    acts: [["I take my time", done(() => log(p.name + " steps into a Loop of Reflection."))]],
  });
}
function giveKey(p) {
  const free = DK.core.cards.map((_, i) => i).filter((i) => !p.keys.includes(i));
  if (!free.length) {
    p.pearls++;
    log(p.name + " already holds all 7 keys (+1 pearl).");
    nextTurn();
    return;
  }
  const k = free[(Math.random() * free.length) | 0],
    card = DK.core.cards[k];
  p.keys.push(k);
  chime("gate");
  openCard({
    th: "gold",
    deck: "Golden Value · reached",
    title: esc(card.title),
    sub: esc(card.key),
    emb: emblem("heart"),
    text: esc(card.text),
    prompt: "“" + esc(card.affirmation) + "”",
    acts: [["I embrace " + esc(card.key) + " ✦", done(() => log(p.name + " reaches the value of " + card.key + "."))]],
  });
}
