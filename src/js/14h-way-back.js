/* ===================== THE WAY BACK – a path of stillness (Barbara, 1 Aug 2022 / 2 Dec 2026) =====================
   After everyone has arrived in the Golden Heart, the travellers walk back out of the labyrinth together –
   calmly, without dice – to carry their insights into everyday life. Five stations, each using an existing deck,
   then the fairy at the entrance welcomes everyone to their "new beginning". Afterwards: finale().
   The moving group of travellers is drawn in the overlay SVG (#boardTop), so the big board does not repaint. */

const WB_STOPS = [30, 20, 12, 5, 0]; // fields where the group pauses on the way out (0 = entrance)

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
  ${[[30, 24], [100, 60], [20, 80], [96, 94], [40, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#f2c94c"/>`).join("")}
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
  setTimeout(() => {
    sfx("step");
    done();
  }, (showBoardForMove._wait || 0) + dur * 1000 + 350);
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
    text: `<span class="lyrics" style="font-size:1.12rem;line-height:1.55">You have arrived – together.<br>Be still for one breath. Feel the power of the centre.</span>`,
    prompt:
      "Whoever reaches the centre cannot stay there forever. The way back is a quiet path – it carries what you found into your everyday life.",
    acts: [["Begin the way back ✦", () => { closeCard(); wbStep(0, after); }, "gold"]],
  });
}

function wbStep(i, after) {
  const from = i === 0 ? N + 1 : WB_STOPS[i - 1];
  const to = WB_STOPS[i];
  wbMove(from, to, () => {
    S.wayBack = i + 1;
    save();
    const st = i + 2;
    const next = () => { closeCard(); i + 1 < WB_STOPS.length ? wbStep(i + 1, after) : null; };
    if (i === 0) {
      // Pearls – what do I take home?
      const list = S.players.map((q) => `<div>${esc(q.name)} · ◯ ${q.pearls || 0} pearls</div>`).join("");
      wbCard(st, {
        title: "◯ Your pearls of wisdom",
        emb: emblem("sym", "◯"),
        html: `<div class="wb-list">${list}</div>`,
        text: "Look at the pearls you gathered on your way in.",
        prompt: "Each traveller: which ONE insight do you take home with you?",
        acts: [["We take it with us ✦", next, "gold"]],
      });
    } else if (i === 1) {
      // The birds give advice
      const c = DK.birds ? DK.birds.cards[draw("birds")] : { title: "A little bird", icon: "🐦", text: "Listen – the answer is often simple.", prompt: "What advice does your heart give you?" };
      wbCard(st, {
        title: (c.icon || "🐦") + " The birds' advice · " + c.title,
        emb: `<div class="ppbig">${c.icon || "🐦"}</div>`,
        text: c.text,
        prompt: "Ask the bird for advice for your everyday life: " + (c.prompt || ""),
        acts: [["Thank you, little bird ✦", next, "gold"]],
      });
    } else if (i === 2) {
      // Sharing
      const c = DK.family ? DK.family.cards[draw("family")] : { title: "Share", text: "What is shared grows.", icon: "🤝" };
      wbCard(st, {
        title: "🤝 Sharing · " + c.title,
        emb: `<div class="ppbig">${c.icon || "🤝"}</div>`,
        text: c.text,
        prompt: "Sharing: each traveller gives the person on their left one kind word – something they saw in them on this journey.",
        acts: [["We shared ✦", next, "gold"]],
      });
    } else if (i === 3) {
      // Caring
      const c = DK.helping ? DK.helping.cards[draw("helping")] : { title: "Care", text: "Look after each other." };
      wbCard(st, {
        title: "🌿 Caring · " + c.title,
        emb: emblem("sym", "🌿"),
        text: c.text,
        prompt: "Caring: whom will you look after this week – and how will you care for yourself, too?",
        acts: [["We care ✦", next, "gold"]],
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
      confetti(60);
      chime("gate");
      wbCard(st, {
        title: "🧚 Welcome to your new beginning",
        emb: fairySVG(),
        text: `<span class="lyrics" style="font-size:1.1rem;line-height:1.55">At the entrance a fairy is waiting for you.<br>“You went in as a seeker – you come out as a light.<br>Here is a seed for your everyday life.”</span>`,
        html: `<div class="wb-list">${gifts}</div>`,
        prompt: "Plant your seed: do one small thing with it tomorrow.",
        acts: [["Into the closing circle ✦", () => { closeCard(); const g = $("#wbGroup"); if (g) g.remove(); after(); }, "gold"]],
      });
    }
  });
}
