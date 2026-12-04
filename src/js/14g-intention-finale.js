function askIntention(i) {
  if (!S || i >= S.players.length) return;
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
  const paved = pavedCount();
  const html =
    (paved
      ? `<div class="paved"><span aria-hidden="true">💛</span> Together you paved ${paved} steps with love.<br><i>When Barbara was twelve, she asked her father why we are here. His answer was one word: Love. It is the greatest gift we receive – and the greatest gift we can give.</i></div>`
      : "") +
    sky +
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
    ${q.insight ? `<div style="font-family:var(--serif);font-style:italic;font-size:1.1rem;margin-top:4px">“${esc(q.insight)}”</div>` : ""}${coinRow(q)}${(q.pack || []).length ? `<div class="fin-pack"><div style="font-family:var(--caps);letter-spacing:.12em;font-size:.72rem;color:var(--ac)">🎒 From ${esc(q.name)}’s backpack – share one pearl</div>${q.pack.map((x) => `<div>✦ <b>${String(x.title).replace(/<[^>]*>/g, "")}</b></div>`).join("")}</div>` : ""}</div>`,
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
