/* ===================== CARD LIBRARY ===================== */
let libSel = "gates";
function mini(k, title, t, p, emb, th, cn) {
  const tm = theme(th);
  const ds =
    typeof libSel !== "undefined" && DK[libSel]
      ? deckSym(libSel)
      : libSel === "gates"
        ? "⛩"
        : libSel === "dots"
          ? "✦"
          : "";
  return `<div class="mcard"><div class="in ${tm.light ? "light" : ""} ${tm.rb ? "rb" : ""}" style="${themeStyle(th)}">${cornerHTML(ds, cn)}<div class="k">${k}</div><h4>${title}</h4>${emb.replace('class="emb"', "")}<div class="t">${t}</div>${p ? `<div class="p">${p}</div>` : ""}</div></div>`;
}
function renderCards() {
  const chips = [
    ...SACRED.map((s) => ["num" + s.n]),
    ["onwords"],
    ["living"],
    ["rise"],
    ["laws"],
    ["sun"],
    ["wheel"],
    ["wings2"],
    ["balance"],
    ["crystals"],
    ["magic"],
    ["walk"],
    ["emotions"],
    ["love"],
    ["herenow"],
    ["stream"],
    ["possibilities"],
    ["canvas"],
    ["breath"],
    ["chalice"],
    ["guides"],
    ["teacher"],
    ["again"],
    ["dots", "40 Questions"],
    ["funny"],
    ["journeys"],
    ["obstacles"],
    ["chambers"],
    ["gates", "13 Gates"],
    ["core", "Core Keys"],
    ["shine"],
    ["gratitude"],
    ["planets"],
    ["wings"],
    ["signs"],
    ["elevator"],
    ["film"],
    ["helping"],
    ["held"],
    ["comm"],
    ["radiate"],
    ["numwis"],
    ["recharge"],
    ["lightenergy"],
    ["riddles"],
    ["moments"],
    ["chests"],
    ["bridge"],
    ["treasures"],
    ["choice"],
    ["insight"],
    ["pearls"],
    ["animals"],
    ["switch"],
    ["family"],
    ["birds"],
    ["flowers"],
    ["colors"],
    ["prayers"],
    ["together"],
    ["empathy"],
    ["carOfLife"],
    ["extraSenses"],
    ["teachersAround"],
    ["quietFeathers"],
    ["steps"],
    ["loops"],
  ];
  const chipsOk = chips.filter(([k]) => k === "gates" || k === "core" || (k === "dots" ? D2.dots : DK[k]));
  const GROUPS = [
    [
      "✦ The Path",
      [
        "onwords",
        "living",
        "rise",
        "laws",
        "balance",
        "sun",
        "magic",
        "walk",
        "emotions",
        "herenow",
        "stream",
        "possibilities",
        "canvas",
        "breath",
        "chalice",
        "again",
        "gates",
        "core",
        "dots",
        "choice",
        "insight",
        "pearls",
        "steps",
        "loops",
        "stones",
      ],
    ],
    [
      "♡ Heart & Soul",
      [
        "prayers",
        "held",
        "onelight",
        "radiate",
        "bridge",
        "numwis",
        "colors",
        "animals",
        "switch",
        "family",
        "birds",
        "flowers",
        "shine",
        "gratitude",
        "recharge",
        "lightenergy",
      ],
    ],
    [
      "∞ Together",
      [
        "talents",
        "rooms",
        "beyond",
        "riddles",
        "love",
        "guides",
        "teacher",
        "together",
        "comm",
        "helping",
        "film",
        "moments",
      ],
    ],
    [
      "✧ Surprises & Riddles",
      [
        "wheel",
        "wings2",
        "crystals",
        "funny",
        "obstacles",
        "chambers",
        "journeys",
        "chests",
        "wings",
        "signs",
        "elevator",
        "planets",
        "treasures",
      ],
    ],
  ];
  const okSet = new Set(chipsOk.map((c) => c[0])),
    nm = Object.fromEntries(chipsOk.map(([k, n]) => [k, n]));
  const btn = (k) =>
    `<button class="${k === libSel ? "on" : ""}" data-k="${k}">${nm[k] || (DK[k] ? DK[k].name : k)} ${k !== "gates" && k !== "core" && k !== "dots" ? "<span style='opacity:.6'>" + DK[k].cards.length + "</span>" : ""}</button>`;
  const placed = new Set();
  $("#deckChips").innerHTML =
    GROUPS.map(([g, ks]) => {
      const list = ks.filter((k) => okSet.has(k));
      list.forEach((k) => placed.add(k));
      return list.length ? `<div class="chipgroup">${g}</div>` + list.map(btn).join("") : "";
    }).join("") +
    (chipsOk.some(([k]) => !placed.has(k))
      ? `<div class="chipgroup">More</div>` +
        chipsOk
          .filter(([k]) => !placed.has(k))
          .map(([k]) => btn(k))
          .join("")
      : "");
  $("#deckChips")
    .querySelectorAll("button")
    .forEach(
      (b) =>
        (b.onclick = () => {
          libSel = b.dataset.k;
          renderCards();
        }),
    );
  let h = "";
  if (libSel === "dots") {
    h = (D2.dots || [])
      .map((d) =>
        mini(
          "Step " + d.n + " · Question of the Path",
          esc(d.title),
          esc(d.question),
          "",
          emblem("sym", String(d.n)),
          "choice",
        ),
      )
      .join("");
  } else if (libSel === "gates") {
    h =
      D.gates
        .map((g, i) =>
          mini(
            "Gate " + (i + 1) + " · field " + GATE_POS[i],
            esc(g.gem) + "<br><span style='font-size:.9rem;color:var(--ac)'>" + esc(g.quality) + "</span>",
            esc(g.question),
            "“" + esc(g.affirmation) + "”",
            emblem("gate", g.color),
            { gem: g.color },
          ),
        )
        .join("") +
      mini(
        "Gate 13",
        esc(D.goldenGate.title),
        esc(D.goldenGate.question),
        "“" + esc(D.goldenGate.affirmation) + "”",
        emblem("heart"),
        "gold",
      );
  } else if (libSel === "core") {
    h = DK.core.cards
      .map((c, i) =>
        mini(
          "Core Key " + (i + 1),
          esc(c.title),
          esc(c.text),
          "“" + esc(c.affirmation) + "”",
          emblem("sym", "🗝"),
          "core",
        ),
      )
      .join("");
  } else {
    const d = DK[libSel];
    h = d.cards
      .map((c) => {
        if (libSel === "planets")
          return mini(
            d.name,
            esc(c.title) + "<br><span style='font-size:.85rem;color:var(--ac)'>" + esc(c.sub || "") + "</span>",
            esc(c.text),
            planetText(c.effect),
            emblem("planet", c.title),
            "planet",
            planetIcon(c.title),
          );
        if (libSel === "choice")
          return mini(
            d.name,
            esc(c.title),
            esc(c.text),
            "A · " + esc(c.a) + "<br>B · " + esc(c.b),
            emblem("sym", "⇄"),
            "choice",
          );
        if (libSel === "colors")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("color", c.hex), { col: c.hex });
        if (libSel === "prayers")
          return mini(
            d.name,
            esc(c.title),
            (c.intro ? esc(c.intro) + "<br><br>" : "") +
              "<i style='font-family:var(--serif);font-size:.95rem'>" +
              esc(c.text) +
              "</i>",
            esc(c.how),
            emblem("heart"),
            "prayers",
          );
        if (libSel === "together")
          return mini(d.name, esc(c.title), esc(c.text), effectText(c.effect), emblem("sym", "∞"), "together");
        const sym = {
          bridge: "☽",
          treasures: "✦",
          insight: "✧",
          animals: AEMOJI[c.title] || (c.title || "✦")[0],
          steps: "▲",
          loops: "↺",
          shine: "☀",
          gratitude: "♡",
          wings: "〰",
          signs: "✧",
        }[libSel];
        if (libSel === "elevator")
          return mini(
            "Ray of Light " + c.n + " of 10",
            esc(c.title),
            esc(c.text),
            "“" + esc(c.affirmation) + "”",
            emblem("sym", "⇧"),
            "elevator",
          );
        if (libSel === "film")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "🎬"), "film");
        if (libSel === "helping")
          return mini(esc(c.kind), esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "✋"), "helping");
        if (libSel === "held")
          return mini(
            "You are " + esc(c.theme.toLowerCase()),
            "<span style='font-size:.95rem;font-style:italic'>“" + esc(c.word) + "”</span>",
            "✦ Today: " + esc(c.task || ""),
            esc(c.affirmation),
            emblem("sym", "✦"),
            "held",
          );
        if (libSel === "comm")
          return mini(d.name, esc(c.title), esc(c.exercise), esc(c.question), emblem("sym", "❝"), "comm");
        if (libSel === "radiate")
          return mini(
            d.name,
            esc(c.title).replace(/\n/g, "<br>"),
            esc(c.text) + "<br><i>" + esc(c.prompt) + "</i>",
            "“" + esc(c.affirmation) + "”",
            emblem("sym", "☼"),
            "radiate",
          );
        if (libSel === "numwis")
          return mini(
            d.name,
            esc(c.n + " · " + c.planet),
            "<b>" + esc(c.keywords) + "</b><br>" + (c.line ? "<i>✦ " + esc(c.line) + "</i><br>" : "") + esc(c.text),
            esc(c.prompt),
            numSVG(c.n, c.planet),
            "numwis",
          );
        if (libSel === "recharge")
          return mini(
            d.name,
            esc(c.title),
            esc(c.text),
            "How do I charge my battery right now?",
            HSUN.replace('class="hsun"', 'class="emb hsunbig"'),
            "recharge",
          );
        if (libSel === "moments")
          return mini(
            d.name + " · " + esc(c.mood),
            esc(c.title),
            esc(c.situation) + "<br><i>" + esc(c.tool) + "</i>",
            "✦ " + esc(c.help),
            emblem("sym", c.mood === "Up" ? "☀" : "☁"),
            "moments",
          );
        if (libSel === "living")
          return mini(
            d.name,
            esc(c.title),
            esc(c.inv) + "<br><b>" + esc(c.refl) + "</b>",
            esc(c.act),
            emblem("sym", "⟐"),
            { gem: "#c89030" },
          );
        if (libSel === "rise")
          return mini(
            d.name,
            "Where are you on the path?",
            "Remembrance · Integration · Service · Expression",
            "I trust the unfolding of my path.",
            emblem("sym", "⟡"),
            { gem: "#e0a020" },
          );
        if (libSel === "laws")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "⚖"), { gem: "#8a7a5a" });
        if (libSel === "onwords")
          return mini(d.name, esc(c.word), esc(c.text), esc(c.prompt), emblem("sym", "ON"), { gem: "#d9a520" });
        if (libSel === "balance")
          return mini(
            d.name,
            "Feminine · Masculine · Both",
            "🌙 Follow your inner self, calm down, receive.<br>☀ Act, move forward, finish your goal.<br>☯ Let both mingle: talk and listen, act and rest.",
            "",
            emblem("sym", "☯"),
            { gem: "#9a7ad0" },
          );
        if (libSel === "wings2")
          return (D3.wings2 || [])
            .map((w) => mini(d.name, esc(w.name), esc(w.task), "", emblem("color", w.col), { col: w.col }))
            .join("");
        if (libSel === "wheel")
          return (D3.wheel || [])
            .map((w) => mini(d.name, esc(w.name), esc(w.task), "", emblem("color", w.col), { col: w.col }))
            .join("");
        if (libSel === "crystals")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("color", c.hex), { col: c.hex });
        if (libSel === "sun")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "☀"), { gem: "#f0b020" });
        if (libSel === "walk")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "👣"), { gem: "#c89040" });
        if (/^num\d+$/.test(libSel))
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", String(d.n)), { gem: d.color });
        if (libSel === "emotions")
          return (D3.emotions || [])
            .map((e) =>
              mini(d.name, esc(e.feel) + " → " + esc(e.gift), esc(e.text), "", emblem("sym", "❂"), { gem: "#9a60b8" }),
            )
            .join("");
        if (libSel === "love")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("heart"), { gem: "#d86a8a" });
        if (libSel === "magic") return mini(d.name, esc(c.title), esc(c.text), "", emblem("heart"), "gold");
        if (libSel === "breath")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "≋"), { gem: "#7ab8d8" });
        if (libSel === "chalice")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "🜄"), { gem: "#3a8ab8" });
        if (libSel === "guides")
          return mini(d.name + " · " + esc(c.kind), esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "🕊"), {
            gem: "#9a7ac8",
          });
        if (libSel === "teacher")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "✎"), { gem: "#c88a3a" });
        if (libSel === "again")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "↻"), { gem: "#5a9a6a" });
        if (libSel === "switch")
          return mini(
            d.name,
            "💡 " + esc(c.from) + " → " + esc(c.to),
            "<b>Feel it.</b> " + esc(c.feel),
            "<b>Switch ON.</b> " + esc(c.switch),
            emblem("sym", "💡"),
            "gold",
          );
        if (libSel === "family")
          return mini(d.name, c.icon + " " + esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", c.icon), {
            gem: "#e07a5f",
          });
        if (libSel === "birds")
          return mini(d.name, c.icon + " " + esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", c.icon), {
            gem: "#6aa8d8",
          });
        if (libSel === "flowers")
          return mini(d.name, c.icon + " " + esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", c.icon), {
            gem: "#e88aa8",
          });
        if (libSel === "talents")
          return mini(d.name, c.icon + " " + esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "💎"), {
            gem: "#4aa8c0",
          });
        if (libSel === "onelight")
          return mini(
            d.name,
            c.icon + " " + esc(c.title),
            esc(c.text),
            "✦ Today: " + esc(c.task),
            emblem("sym", "🌟"),
            { gem: "#e8c46a" },
          );
        if (libSel === "rooms")
          return mini(d.name, c.icon + " " + esc(c.name), esc(c.text), esc(c.prompt), emblem("sym", c.icon), {
            gem: "#e07ab0",
          });
        if (libSel === "beyond")
          return mini(d.name, c.icon + " " + esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "🕊"), {
            gem: "#9ab8e0",
          });
        if (libSel === "riddles")
          return mini(
            d.name,
            c.icon + " " + esc(c.title),
            esc(c.text),
            c.kind === "riddle" ? "Answer · " + esc(c.answer) : "Team challenge",
            emblem("sym", c.icon),
            { gem: "#8a6ad0" },
          );
        if (libSel === "lightenergy")
          return mini(d.name, c.icon + " " + esc(c.title), esc(c.text), "", emblem("sym", "⚡"), { gem: "#e0a82e" });
        if (libSel === "stream")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "≈"), { gem: "#d9a532" });
        if (libSel === "herenow")
          return mini(d.name, esc(c.title), esc(c.text), esc(c.prompt), emblem("sym", "◉"), { gem: "#5a9ac8" });
        if (libSel === "possibilities")
          return mini(
            d.name,
            esc(c.title),
            "<span style='opacity:.7'>Fear: " + esc(c.fear) + "</span><br><b>Open: " + esc(c.open) + "</b>",
            esc(c.prompt),
            emblem("sym", "✺"),
            { gem: "#e8b83a" },
          );
        if (libSel === "canvas")
          return mini(
            d.name,
            esc(c.title),
            esc(c.text),
            esc(c.prompt),
            paintSVG(["#d8323a", "#f2c83a", "#3a6ad8"]),
            "canvas",
          );
        if (libSel === "funny")
          return mini(
            d.name,
            c.icon + " " + esc(c.title),
            esc(c.text),
            esc(c.prompt),
            `<svg viewBox="0 0 120 120"><text x="60" y="80" text-anchor="middle" font-size="60">${c.icon}</text></svg>`,
            { gem: "#e6902a" },
          );
        if (libSel === "obstacles")
          return mini(d.name, c.icon + " " + esc(c.title), esc(c.text), "🗝 " + esc(c.key), emblem("sym", c.icon), {
            gem: "#6a5a4a",
          });
        if (libSel === "chambers")
          return mini(
            CHAMBER_NAME[c.kind],
            CHAMBER_ICON[c.kind] + " " + esc(c.title),
            esc(c.text),
            esc(c.q),
            emblem("sym", CHAMBER_ICON[c.kind]),
            { gem: { rest: "#3a8a6a", learn: "#7d4fb3", light: "#c9952e" }[c.kind] },
          );
        if (libSel === "journeys")
          return mini(
            "Journey",
            c.icon + " " + esc(c.title),
            esc(c.intro) + "<br><i>" + c.scenes.map((x) => esc(x.q)).join("<br>") + "</i>",
            "🎁 " + esc(c.gift),
            portalSVG(c.color, c.icon),
            { gem: c.color },
          );
        if (libSel === "chests")
          return mini(d.name, esc(c.title), esc(c.situation), "✦ " + esc(c.good), chestSVG(true), "chests");
        if (["wings", "signs", "bridge", "treasures"].includes(libSel))
          return mini(
            d.name,
            esc(c.title),
            esc(c.text) + (c.prompt ? "<br><i>" + esc(c.prompt) + "</i>" : ""),
            moveText(c.effect),
            emblem("sym", sym),
            libSel,
          );
        return mini(
          d.name,
          esc(c.place || c.title),
          esc(libSel === "empathy" ? c.text.replace(/\{name\}/g, "the traveller") : c.text),
          libSel === "empathy" ? "Alone: " + esc(c.solo) : c.prompt ? esc(c.prompt) : "",
          libSel === "pearls" ? emblem("pearl") : emblem("sym", sym),
          libSel,
          libSel === "animals" ? AEMOJI[c.title] || "🐾" : "",
        );
      })
      .join("");
  }
  $("#cardGrid").innerHTML = h;
}
$("#printBtn").onclick = () => {
  try {
    window.print();
  } catch (e) {}
  setTimeout(() => toast("If nothing opened: printing works once the game runs on your own server."), 400);
};
