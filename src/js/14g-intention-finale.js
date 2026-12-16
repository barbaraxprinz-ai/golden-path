function askIntention(i) {
  if (!S) return;
  if (i >= S.players.length) {
    signsOpening();
    return;
  }
  const q = S.players[i];
  const IN = D3.intentions || [];
  openCard({
    th: "gold",
    deck: "Before you begin · " + esc(q.name),
    title: "Set your intention",
    emb: emblem("heart"),
    text: "Start your path consciously and with mindfulness. What goal are you heading for? What do you want to experience on this journey?<br><br>📦 <i>Your intention goes into the Golden Box – it opens when everyone has arrived in the Golden Heart.</i>",
    html: `<select id="intSel" class="elsel" style="width:100%;margin:8px 0;font-size:1.05rem;padding:10px">${IN.map((x) => `<option>${esc(x)}</option>`).join("")}<option value="">✎ My own words …</option></select><input id="intTxt" placeholder="…or write your own intention" style="width:100%;font-size:1.05rem;padding:10px;border-radius:10px;border:1px solid #c9952e88">`,
    prompt:
      (() => {
        const x = signOf(q),
          e = ELNATURE[q.el];
        return (
          (x ? `<b>${x[2]} ${x[1]}</b> · ` : "") +
          (e
            ? `${ELICON[q.el]} Element ${q.el[0].toUpperCase() + q.el.slice(1)}: ${e[0]}. Your stones: ${e[1]}.<br><br>`
            : "")
        );
      })() +
      "You are the master of your life – and there is also a plan you may fulfil." +
      (q.lessons
        ? "<br><br>◯ Three golden pearls – lessons meant only for you – wait on fields " + q.lessons.join(", ") + "."
        : ""),
    acts: [
      [
        "This is my intention ✦",
        () => {
          const t = (($("#intTxt") || {}).value || "").trim() || ($("#intSel") || {}).value || "";
          q.intention = t;
          if (t) addVal(q, "Initiation");
          if (t) log(q.name + " sets the intention: “" + t + "”.");
          closeCard();
          save();
          renderPlay();
          setTimeout(() => askIntention(i + 1), 220);
        },
      ],
      [
        "Walk without words",
        () => {
          closeCard();
          setTimeout(() => askIntention(i + 1), 220);
        },
        "ghost",
      ],
    ],
  });
}
function finale() {
  if (!S.counted) {
    S.counted = true;
    try {
      localStorage.setItem("gp-journeys", String(journeysDone() + 1));
    } catch (e) {}
  }
  setTimeout(gateMelody, 600);
  const L = light();
  chime("heart");
  playTheme();
  const together = [...new Set(S.players.flatMap(values))];
  const sky =
    goldenBoxHTML() +
    earthLights() +
    `<div style="margin:6px 0 2px;font-family:var(--caps);letter-spacing:.14em;font-size:.75rem;color:var(--ac)">Your heart in the sky</div>` +
    heartSky(HEARTPTS.length, true) +
    `<div style="margin:6px 0 2px;font-family:var(--caps);letter-spacing:.14em;font-size:.75rem;color:var(--ac)">Your sky of light</div><svg viewBox="${LB.viewBox}" style="width:100%;max-width:300px;display:block;margin:4px auto;border-radius:50%;background:#070c22">${(drawBoard(), $("#board").innerHTML)}</svg><div style="font-size:.9rem;font-style:italic;margin-bottom:6px">Every lit field is a star you walked together – the path became a constellation.</div>`;
  rememberCarry();
  save();
  const paved = pavedCount();
  const html =
    (paved
      ? `<div class="paved"><span aria-hidden="true">💛</span> Together you paved ${paved} steps with love – and the Golden Stream flowed through every one of them.<br><i>When Barbara was twelve, she asked her father why we are here. His answer was one word: Love. It is the greatest gift we receive – and the greatest gift we can give.</i></div>`
      : "") +
    sky +
    (S.bottle && D3.bottle
      ? `<div class="stillwords"><div class="sw-h">The message on the Golden Stream</div><span>${esc(D3.bottle[S.bottle.k])}</span></div>`
      : "") +
    ((S.stillWords || []).length
      ? `<div class="stillwords"><div class="sw-h">Words from the stillness</div>${S.stillWords.map((w) => `<span>${esc(w)}</span>`).join("")}</div>`
      : "") +
    (S.short
      ? `<div class="shortinvite">⚡ This was a short journey. The whole Golden Path waits for you – every gate, every turning point, and more time to listen.</div>`
      : "") +
    `<div style="margin:8px 0 4px;font-family:var(--caps);letter-spacing:.14em;font-size:.75rem;color:var(--ac)">Values reached together</div><div class="vals big">${ALLVALUES.map((v) => `<span class="${together.includes(v) ? "" : "off"}">${esc(v)}</span>`).join("")}</div>` +
    S.players
      .map(
        (q) => `<div style="text-align:left;margin:8px 0;padding:10px;border:1px solid #d9b85f55;border-radius:12px">
    <b style="color:var(--tx,#fff6dc)">${esc(q.name)}</b> <span style="font-style:italic;font-size:.85rem">· ★ Morning Star · ${esc(STAGES[5])}</span>${q.intention ? `<div style="font-size:.9rem;margin:2px 0">Intention: “${esc(q.intention)}”</div>` : ""} <span style="color:#d9b85f;font-size:.85rem">· ${q.pearls} pearls · ${q.gems.length} gems · ${q.keys.length} key${q.keys.length === 1 ? "" : "s"} · ${q.tokens} token${q.tokens === 1 ? "" : "s"}</span>
    <div class="vals">${values(q)
      .map((v) => `<span>${esc(v)}</span>`)
      .join(
        "",
      )}</div>${(q.journeys || []).length ? `<div style="font-size:.82rem;color:#cdbb92">Journeys: ${q.journeys.map(esc).join(", ")}</div>` : ""}${(q.crystals || []).length ? `<div style="font-size:.82rem">Crystals: ${q.crystals.map(esc).join(", ")}</div>` : ""}${q.animals.length ? `<div style="font-size:.82rem;color:#cdbb92">Companions: ${q.animals.map(esc).join(", ")}</div>` : ""}
    <div class="carry">🔭 <b>Take with you:</b> notice today ${esc(carryFor(q, S.players.indexOf(q)))}.</div>${q.insight ? `<div style="font-family:var(--serif);font-style:italic;font-size:1.1rem;margin-top:4px">“${esc(q.insight)}”</div>` : ""}${coinRow(q)}${(q.pack || []).length ? `<div class="fin-pack"><div style="font-family:var(--caps);letter-spacing:.12em;font-size:.72rem;color:var(--ac)">🎒 From ${esc(q.name)}’s backpack – share one pearl</div>${q.pack.map((x) => `<div>✦ <b>${String(x.title).replace(/<[^>]*>/g, "")}</b>${x.from ? ` <i>· 🎁 from ${esc(x.from)}</i>` : ""}</div>`).join("")}</div>` : ""}</div>`,
      )
      .join("") +
    (S.players.some((q) => (q.pack || []).length)
      ? `<div style="font-style:italic;margin:6px 0 2px">Open your backpacks: each of you shares one pearl you carried – what it taught you, and how you have changed.</div>`
      : "");
  openCard({
    th: "gold",
    deck: "The journey is complete",
    title: "The Golden Heart shines",
    sub:
      "Shared light: " +
      L +
      (S.ticket ? " · 🎫 Golden Ticket found by " + esc(S.ticket) : "") +
      (S.peace ? " · 🕊 Bridge of peace: " + esc(S.peace) : "") +
      (S.feather ? " · 🪶 Golden Feather found by " + esc(S.feather) : ""),
    emb:
      emblem("heart") +
      `<div class="goldline"><span>Bring the Golden Path to life&nbsp;–<br>let it shine, sparkle and glow.</span><span>Your Golden Path is alive in you.<br>It grows with every step you&nbsp;take.</span><span>Radiate compassion, communion and love&nbsp;–<br>for the highest good.</span></div>`,
    html2: "",
    text:
      (SONG3 ? `<span class="lyrics" style="font-size:1.1rem">${esc(SONG3.chorus)}</span><br><br>` : "") +
      '<b>The True Path:</b> deep down in our heart and soul we know the true way of living – connected, supporting, helping, guiding, serving, becoming the best person we can be. Humble, kind and loving. A conscious way of living. Pure Golden Heart wisdom.<br><br>Life does not happen against us – it invites us forward. Everything is connected, and no one walked alone. Thank you for sharing the path with joy.<br><br>Now let everything settle down. You did not run fast to the centre – you gathered your aha-moments, your pearls of wisdom. Your soul glows with your Golden Heart, and the angels bless you for your enlightening awareness.<br><br><i>Fear brings us to isolation. Love brings us together.</i><br><br>You have walked the map that leads home. <b>Above all, put on love</b> – feel infinite love for everything around you, totally free from limitation.<br><br><i>Light is life, life is love. You are unique – and you are one with the golden source of light.</i><br><br><i>What do you love doing? What does the world need? Bring your gift into the world.</i><br><br><b>Before you close the game:</b> each traveller finishes the sentence aloud – <i>“I leave the path carrying …”</i> One word is enough.<br><br>The Golden Path does not stay on the board. It continues wherever you walk with awareness.<br><br><span class="lyrics" style="font-size:1.2rem">Speak together:<br><b>I choose love. I trust the light. I walk the Golden Path.</b></span>',
    html,
    acts: (D3.hidden
      ? [
          [
            "✦ The hidden principle",
            () => {
              closeCard();
              openCard({
                th: "gold",
                deck: "Revealed at the end",
                title: "The Hidden Principle",
                emb: emblem("heart"),
                html: `<div class="lyrics" style="font-size:1.1rem;line-height:1.55;text-align:center">${esc(D3.hidden).replace(/\n\n/g, "<br><br>").replace(/\n/g, "<br>")}</div>`,
                acts: [
                  [
                    "Back to the circle",
                    () => {
                      closeCard();
                      finale();
                    },
                    "ghost",
                  ],
                ],
              });
            },
            "gold",
          ],
        ]
      : []
    ).concat([
      ["Close", closeCard, "ghost"],
      [
        "Begin a new journey",
        () => {
          closeCard();
          try {
            localStorage.removeItem(KEY);
          } catch (e) {}
          S = null;
          go("home");
        },
      ],
    ]),
  });
}

/* ===== Signs in everyday life =====
   Opening: everyone may share a sign that life sent since the last journey.
   Closing: each traveller takes one "Notice today …" into everyday life; it is remembered on this device
   and greeted at the opening of the next journey. */
const CARRY = [
  "a bird that crosses your way",
  "a number that appears again and again",
  "a song that comes at just the right moment",
  "a word that catches your eye – on a sign, a car or a shirt",
  "a feather on your path",
  "a heart shape in nature",
  "a happy coincidence that makes you smile",
  "the colour that keeps finding you",
  "the quiet feeling inside that says: yes, this way",
  "the light – in the sky, in a window, in someone's eyes",
  "a person who helps you without being asked",
  "a kind word you can give away",
];
function lastCarry() {
  try {
    const c = JSON.parse(localStorage.getItem("gp-carry") || "null");
    return c && Array.isArray(c.items) && c.items.length ? c : null;
  } catch (e) {
    return null;
  }
}
function signsOpening() {
  if (!S || S.signsAsked || S.over) return;
  S.signsAsked = true;
  save();
  const solo = S.players.length === 1,
    last = lastCarry();
  openCard({
    th: "gold",
    deck: "Before you begin · Signs on the way",
    title: "Has life sent you a sign?",
    text: "Since your last journey – did something catch your eye? A number, a bird, a feather, a word, a song at just the right moment …",
    emb: last
      ? `<div class="carrylast"><b>Last time you took with you:</b>${last.items
          .map((x) => `<div>✧ ${esc(x.name)} · notice ${esc(x.text)}</div>`)
          .join("")}<i>Did life answer?</i></div>`
      : "",
    prompt: solo
      ? "Write it down – or simply say: <i>I am open for signs.</i>"
      : "Whoever wishes shares one sign in one or two sentences. If nothing comes, simply say: <i>I am open for signs.</i>",
    reward: "Everyone +1 energy",
    acts: [
      [
        solo ? "I am open for signs ✦" : "Our signs are shared ✦",
        () => {
          S.players.forEach((q) => energy(q, 1));
          log("Signs on the way are shared – everyone +1 energy.");
          closeCard();
          refresh();
          stageWelcome();
        },
      ],
      [
        "Walk on",
        () => {
          closeCard();
          refresh();
          stageWelcome();
        },
        "ghost",
      ],
    ],
  });
}
function carryFor(q, i) {
  S.carry = S.carry || {};
  if (S.carry[i] == null) {
    const used = Object.values(S.carry);
    const free = CARRY.map((_, k) => k).filter((k) => !used.includes(k));
    S.carry[i] = free.length ? free[(Math.random() * free.length) | 0] : (Math.random() * CARRY.length) | 0;
  }
  return CARRY[S.carry[i]];
}
function rememberCarry() {
  try {
    localStorage.setItem(
      "gp-carry",
      JSON.stringify({ items: S.players.map((q, i) => ({ name: q.name, text: carryFor(q, i) })) }),
    );
  } catch (e) {}
}

/* ===== Step by step: new things open journey by journey, and are introduced once ===== */
function firstSeen(key) {
  // true the first time a key is asked for on this device, then false
  try {
    const o = JSON.parse(localStorage.getItem("gp-seen") || "{}");
    if (o[key]) return false;
    o[key] = 1;
    localStorage.setItem("gp-seen", JSON.stringify(o));
  } catch (e) {}
  return true;
}
function newNote(key, text) {
  return firstSeen(key) ? `<div class="newnote">✦ New on your path: ${text}</div>` : "";
}
const STAGE_NEWS = {
  2: {
    deck: "Stage 2 · Deeper",
    title: "New doors are open",
    items: [
      ["⇄", "Two cards", "– choose the one that calls you"],
      ["🪄", "Magic cards", "– little gifts in your hand"],
      ["✨", "Beam-ON", "– recharge at a place of power"],
      ["🛡", "The Guardian", "– he stands beside you"],
      ["🪽", "Big Flap of Wings", "– your angels keep you moving"],
      ["✧", "Step out", "– a pit stop among the stars"],
    ],
  },
  3: {
    deck: "Stage 3 · The whole Golden Path",
    title: "All doors are open",
    items: [
      ["✦", "More cards", "– new decks on the board"],
      ["🌟", "More surprises", "– gifts, signs and wonders"],
      ["♡", "Everything you know", "stays with you"],
    ],
  },
};
function stageWelcome() {
  const lv = S && S.level;
  const n = STAGE_NEWS[lv];
  if (!n || S.over || !firstSeen("stage" + lv)) return;
  openCard({
    th: "gold",
    deck: n.deck,
    title: n.title,
    emb: "",
    html: `<div class="stagenews">${n.items.map(([i, b, t]) => `<div><span>${i}</span><p><b>${b}</b> ${t}</p></div>`).join("")}</div>`,
    sub: "Each one shows itself when its moment comes.",
    acts: [
      [
        "Let's walk ✦",
        () => {
          closeCard();
          refresh();
        },
      ],
    ],
  });
}
