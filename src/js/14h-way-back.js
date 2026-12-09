/* ===================== THE WAY BACK – a path of stillness (Barbara, 1 Aug 2022 / 2 Dec 2026) =====================
   After everyone has arrived in the Golden Heart, the travellers walk back out of the labyrinth together –
   calmly, without dice – to carry their insights into everyday life. Five stations, each using an existing deck,
   then the fairy at the entrance welcomes everyone to their "new beginning". Afterwards: finale().
   The moving group of travellers is drawn in the overlay SVG (#boardTop), so the big board does not repaint. */

const WB_STOPS = [30, 22, 15, 9, 4, 0];
const wbSolo = () => S.players.length === 1;
const NEXT_TIP = {
  seeker: "Keep asking – your curiosity is your compass.",
  healer: "Care for yourself as gently as you care for others.",
  creator: "Make something with your hands – it shows you the way.",
  guide: "Share what you learned – teaching deepens it.",
  guardian: "Protect your quiet time – it protects your light.",
  magician: "Small changes in thinking change a whole day.",
  alchemist: "Turn one difficulty into a lesson this week.",
  teacher: "Listen first – then speak from experience.",
  lantern: "Your calm is a light for others.",
  child: "Play – joy opens doors.",
}; // fields where the group pauses on the way out (0 = entrance)

function fairySVG() {
  return `<svg viewBox="0 0 120 120" width="110" height="110" aria-hidden="true"><defs><radialGradient id="fyg"><stop offset="0" stop-color="#fff8dc"/><stop offset="1" stop-color="#f2c94c" stop-opacity="0"/></radialGradient></defs>
  <circle cx="60" cy="58" r="52" fill="url(#fyg)"/>
  <path d="M60 52 C40 30 18 34 22 52 C26 66 46 62 60 56 Z" fill="#e8f4ff" stroke="#c9952e" stroke-width="1.2" opacity=".9"/>
  <path d="M60 52 C80 30 102 34 98 52 C94 66 74 62 60 56 Z" fill="#e8f4ff" stroke="#c9952e" stroke-width="1.2" opacity=".9"/>
  <path d="M60 58 C50 64 48 70 52 76 C46 74 44 68 50 60" fill="#f6e3ff" stroke="#c9952e" stroke-width="1" opacity=".8"/>
  <path d="M60 58 C70 64 72 70 68 76 C74 74 76 68 70 60" fill="#f6e3ff" stroke="#c9952e" stroke-width="1" opacity=".8"/>
  <circle cx="60" cy="40" r="9" fill="#fde7c8" stroke="#b8862a" stroke-width="1.2"/>
  <path d="M52 50 Q60 46 68 50 L72 92 Q60 98 48 92 Z" fill="#fff6d6" stroke="#c9952e" stroke-width="1.3"/>
  <line x1="70" y1="62" x2="92" y2="34" stroke="#b8862a" stroke-width="2" stroke-linecap="round"/>
  <path d="M92 26 L94.5 32 L101 32 L96 36 L98 42 L92 38.5 L86 42 L88 36 L83 32 L89.5 32 Z" fill="#f2c94c" stroke="#b8862a" stroke-width=".8"/>
  ${[
    [30, 24],
    [100, 60],
    [20, 80],
    [96, 94],
    [40, 104],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#f2c94c"/>`)
    .join("")}
  </svg>`;
}

/* Move the little group of travellers along the path from field a down to field b (a > b). */
function wbMove(a, b, done) {
  const top = $("#boardTop");
  if (!top) return done();
  showBoardForMove();
  const old = $("#wbGroup");
  if (old) old.remove();
  const pts = pathBetween(b, a).reverse();
  const d = pts.map((p, i) => (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1)).join("");
  const dur = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.01 : 1.8;
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.id = "wbGroup";
  const dots = S.players
    .map((q, i) => {
      const ang = (i / S.players.length) * Math.PI * 2;
      return `<circle cx="${(Math.cos(ang) * 11).toFixed(1)}" cy="${(Math.sin(ang) * 11).toFixed(1)}" r="9" fill="${q.color}" stroke="#fff" stroke-width="2.5"/>`;
    })
    .join("");
  g.innerHTML = `<g><circle r="26" fill="none" stroke="#f2cf6b" stroke-width="3" opacity=".8"/>${dots}<animateMotion dur="${dur}s" fill="freeze" path="${d}"/></g>`;
  top.appendChild(g);
  setTimeout(
    () => {
      sfx("step");
      done();
    },
    (showBoardForMove._wait || 0) + dur * 1000 + 350,
  );
}

function wbCard(step, o) {
  openCard({
    th: "gold",
    deck: `The Way Back · step ${step} of ${WB_STOPS.length + 1}`,
    sfx: "none",
    ...o,
  });
}

function wayBack(after) {
  if (S.wbDone) return after();
  S.wayBack = 0;
  save();
  wbCard(1, {
    title: "💛 In the Golden Heart",
    emb: emblem("heart"),
    text: wbSolo()
      ? "You have reached the centre. Stay for one breath."
      : "You have all reached the centre. Stay for one breath.",
    prompt:
      "Nobody stays in the centre forever. The way back is quiet: it is where you sort out what you found – and take it into everyday life.",
    acts: [
      [
        "Begin the way back ✦",
        () => {
          closeCard();
          wbStep(0, after);
        },
        "gold",
      ],
    ],
  });
}

function wbStep(i, after) {
  const from = i === 0 ? N + 1 : WB_STOPS[i - 1];
  const to = WB_STOPS[i];
  wbMove(from, to, () => {
    S.wayBack = i + 1;
    save();
    const st = i + 2;
    const next = () => {
      closeCard();
      i + 1 < WB_STOPS.length ? wbStep(i + 1, after) : null;
    };
    if (i === 0) {
      // Pearls – what do I take home?
      const list = S.players.map((q) => `<div>${esc(q.name)} · ◯ ${q.pearls || 0} pearls</div>`).join("");
      wbCard(st, {
        title: "What did you recognise?",
        emb: emblem("sym", "◯"),
        html: `<div class="wb-list">${list}</div>`,
        text: "Your pearls stand for the lessons on your way in.",
        prompt: wbSolo()
          ? "Write down ONE thing you recognised on this journey – in one sentence."
          : "Each traveller: say ONE thing you recognised on this journey – in one sentence.",
        acts: [["Noted ✦", next, "gold"]],
      });
    } else if (i === 1) {
      // The birds give advice
      const c = DK.birds
        ? DK.birds.cards[draw("birds")]
        : {
            title: "A little bird",
            icon: "🐦",
            text: "Listen – the answer is often simple.",
            prompt: "What advice does your heart give you?",
          };
      wbCard(st, {
        title: "What helps on your next path?",
        emb: `<div class="ppbig">${c.icon || "🐦"}</div>`,
        text: c.text,
        prompt:
          (c.icon || "🐦") +
          " " +
          c.title +
          " – " +
          (c.prompt || "") +
          " Think of one situation next week where this will help.",
        acts: [["I'll remember ✦", next, "gold"]],
      });
    } else if (i === 2) {
      // Sharing
      const c = DK.family
        ? DK.family.cards[draw("family")]
        : { title: "Share", text: "What is shared grows.", icon: "🤝" };
      wbCard(st, {
        title: wbSolo() ? "Whom will you tell?" : "Sharing",
        emb: `<div class="ppbig">${c.icon || "🤝"}</div>`,
        text: c.text,
        prompt: wbSolo()
          ? "Who in your life would like to hear about this journey? Plan one conversation."
          : "Each traveller tells the person on their left one thing they noticed about them on this journey.",
        acts: [[wbSolo() ? "Planned ✦" : "Shared ✦", next, "gold"]],
      });
    } else if (i === 3) {
      // Caring
      const c = DK.helping ? DK.helping.cards[draw("helping")] : { title: "Care", text: "Look after each other." };
      wbCard(st, {
        title: "Caring",
        emb: emblem("sym", "🌿"),
        text: c.text,
        prompt: "Whom will you look after this week – and how will you look after yourself?",
        acts: [["Decided ✦", next, "gold"]],
      });
    } else if (i === 4) {
      // The table of love – love for yourself (inspired by Gernot Candolini: humility, trust, compassion, gratitude)
      wbCard(st, {
        title: "The table of love",
        emb: emblem("sym", "♡"),
        text: "Love stands on four legs: humility, trust, compassion and gratitude. The hardest place to give them is often to yourself.",
        html: `<div class="decide"><div>I honour my life.</div><div>I trust my gifts.</div><div>I am kind to my weaknesses.</div><div>I thank myself.</div></div>`,
        prompt: wbSolo()
          ? "Say the four sentences quietly to yourself. Which one is the hardest – and why?"
          : "Each traveller says the four sentences quietly to themselves. Which one is the hardest?",
        acts: [["I said them ✦", next, "gold"]],
      });
    } else {
      // The fairy at the entrance – a new beginning
      const gifts = S.players
        .map((q) => {
          const w = DK.onwords ? DK.onwords.cards[draw("onwords")] : { word: "Love", text: "" };
          q.seed = w.word || w.title;
          return `<div class="wb-gift"><b style="color:${q.color}">${esc(q.name)}</b> · your seed: <b>${esc(w.word || w.title)}</b><br><small>${esc(w.text || "")}</small></div>`;
        })
        .join("");
      S.wbDone = true;
      save();
      chime("gate");
      wbCard(st, {
        title: "Which word stays with you?",
        emb: fairySVG(),
        text: "At the entrance a fairy waits with one question – and a seed word for your new beginning.",
        html: `<div class="wb-list">${gifts}</div>`,
        prompt: "Which word from this journey stays with you – the seed, or a word of your own?",
        acts: [
          [
            "See my harvest ✦",
            () => {
              closeCard();
              const g = $("#wbGroup");
              if (g) g.remove();
              harvest(0, after);
            },
            "gold",
          ],
        ],
      });
    }
  });
}

/* Your harvest – one clear review card per traveller: recognised · collected · treasures · next path · the word */
function harvest(k, after) {
  const q = S.players[k];
  if (!q) return after();
  const row = (label, val) => (val ? `<div class="hv-row"><b>${label}</b><span>${val}</span></div>` : "");
  const list = (a) =>
    (a || [])
      .filter(Boolean)
      .map((x) => esc(typeof x === "string" ? x : x.title || x.name || ""))
      .filter(Boolean)
      .join(", ");
  const collected = [
    `◯ ${q.pearls || 0} pearls`,
    (q.gems || []).length ? `◆ ${q.gems.length} gemstones` : "",
    (q.keys || []).length ? `🗝 ${q.keys.length} keys` : "",
    q.tokens ? `✦ ${q.tokens} knowledge tokens` : "",
    (q.crystals || []).length ? `💎 ${list(q.crystals)}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const treasures = [
    (q.journeys || []).length ? "Journeys: " + list(q.journeys) : "",
    (q.pack || []).length ? "Backpack: " + list(q.pack) : "",
    S.ticket === q.name ? "🎫 the Golden Ticket" : "",
    S.feather === q.name ? "🪶 the Golden Feather" : "",
  ]
    .filter(Boolean)
    .join("<br>");
  const fig = (typeof FIG !== "undefined" && FIG[q.arch]) || {};
  const html = `<div class="harvest">
    ${row("You set out with", q.intention ? "“" + esc(q.intention) + "”" : "")}
    ${row("You decided", q.decision ? "“" + esc(q.decision) + "”" : "")}
    ${row("You recognised", q.insight ? "“" + esc(q.insight) + "”" : "")}
    ${row("You collected", collected)}
    ${row("Treasures you found", treasures)}
    ${row("For your next path", (fig.name ? fig.name + ": " : "") + (NEXT_TIP[q.arch] || "Take one small step every day.") + ` Your battery: ${q.energy == null ? 3 : q.energy}/${EMAX}.`)}
    ${row("The word that stays", q.seed ? "<b>" + esc(q.seed) + "</b>" : "")}
  </div>`;
  const last = k + 1 >= S.players.length;
  openCard({
    th: "gold",
    deck: S.players.length > 1 ? `Your harvest · ${k + 1} of ${S.players.length}` : "Your harvest",
    title: esc(q.name),
    sfx: "none",
    emb: "",
    html,
    prompt: "Which of these will you still remember in a month?",
    acts: [
      [
        last ? "To the closing circle ✦" : "Next traveller ✦",
        () => {
          closeCard();
          last ? after() : harvest(k + 1, after);
        },
        "gold",
      ],
    ],
  });
}
