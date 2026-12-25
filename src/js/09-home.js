/* ===================== HOME ===================== */
let setup = {
  setId: "wisdom",
  die: "classic",
  players: [
    { name: "", color: PCOLS[0], arch: "seeker", el: "air" },
    { name: "", color: PCOLS[1], arch: "healer", el: "fire" },
  ],
};
function renderHome() {
  if (SONG3 && $("#hymn") && !$("#hymn").textContent) {
    $("#hymn").textContent = SONG3.chorus;
  }
  if (SONG2 && $("#heroLyrics") && !$("#heroLyrics").textContent) {
    $("#heroLyrics").textContent = SONG2.intro;
    $("#heroSong").onclick = () => welcomeSong();
  }
  if (!SONG2 && $(".h2song")) $(".h2song").style.display = "none";
  if (D2.intro && !$("#intro2")) {
    const pEl = document.createElement("p");
    pEl.id = "intro2";
    pEl.className = "lyrics";
    pEl.style.fontSize = "1.05rem";
    pEl.textContent = D2.intro;
    $("#welcomePanel .h2onway").parentNode.after(pEl);
  }
  $("#thumb").setAttribute("viewBox", LB.viewBox);
  const keep = S,
    kn = NIGHT;
  S = null;
  S = { setId: setup.setId };
  if (LIGHT) NIGHT = false;
  $("#thumb").innerHTML = boardSVG(false, "t");
  NIGHT = kn;
  S = keep;
  if (HERO_STYLE !== "rays") lightPath();
  {
    const h = document.querySelector(".hero2");
    if (h && ["sun", "fine", "golden"].includes(HERO_STYLE)) h.classList.add(HERO_STYLE);
  }
  $("#setcards").innerHTML = SETS.map((s) => {
    const cnt = {};
    s.map.forEach((c) => (cnt[c] = (cnt[c] || 0) + 1));
    return `<button class="setcard ${s.id === setup.setId ? "on" : ""}" data-s="${s.id}"><div class="caps hint" style="font-size:.62rem">40 fields</div><h4>${s.name}</h4><div class="hint">${s.desc}</div>
    </button>`;
  }).join("");
  $("#setcards")
    .querySelectorAll("[data-s]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          setup.setId = b.dataset.s;
          renderHome();
        }),
    );
  const box = $("#prows");
  box.innerHTML = "";
  setup.players.forEach((p, i) => {
    const r = document.createElement("div");
    r.className = "prow";
    r.innerHTML = `<div class="pawn" style="background:${p.color}"></div><input placeholder="Traveller ${i + 1}" value="${esc(p.name)}">
     <select>${D.archetypes.map((a) => `<option value="${a.id}" ${a.id === p.arch ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select>
     <select class="sgsel fx" data-open="1" style="grid-column:2/4"><option value="">✧ Star sign (optional)</option>${SIGNS.map((x) => `<option value="${x[0]}" ${x[0] === p.sign ? "selected" : ""}>${x[2]} ${x[1]} · ${ELICON[x[3]]} ${x[3][0].toUpperCase() + x[3].slice(1)}</option>`).join("")}</select>
     <select class="elsel fx" data-open="1" style="grid-column:2/4">${ELEMENTS.map((e) => `<option value="${e.id}" ${e.id === p.el ? "selected" : ""}>${ELICON[e.id] || ""} Home element: ${esc(e.name)} – ${esc(e.gift)}</option>`).join("")}</select>
     <button class="btn ghost small" ${setup.players.length <= 1 ? "disabled" : ""} aria-label="Remove">✕</button>
     <div class="swatches" style="grid-column:2/4">${PCOLS.map((c) => `<button class="sw ${c === p.color ? "on" : ""}" style="background:${c}" data-c="${c}" aria-label="color"></button>`).join("")}</div>`;
    r.querySelector("input").oninput = (e) => (p.name = e.target.value);
    r.querySelector("select").onchange = (e) => (p.arch = e.target.value);
    r.querySelector(".elsel").onchange = (e) => (p.el = e.target.value);
    r.querySelector(".sgsel").onchange = (e) => {
      p.sign = e.target.value;
      const x = SIGNS.find((z) => z[0] === p.sign);
      if (x) p.el = x[3];
      renderHome();
    };
    r.querySelector(".btn.ghost").onclick = () => {
      setup.players.splice(i, 1);
      renderHome();
    };
    r.querySelectorAll(".sw").forEach(
      (b) =>
        (b.onclick = () => {
          p.color = b.dataset.c;
          renderHome();
        }),
    );
    box.appendChild(r);
  });
  $("#addP").disabled = setup.players.length >= 7;
  $("#dieSel").innerHTML = [
    ["classic", "Classic dice: 1–6"],
    ["wisdom", "Wisdom dice: ✕ pause · −1 step back · 1 · 2 · 3 · 4"],
  ]
    .map(([v, t]) => `<option value="${v}" ${setup.die === v ? "selected" : ""}>${t}</option>`)
    .join("");
  $("#dieSel").onchange = (e) => (setup.die = e.target.value);
  $("#shufChk").checked = !!setup.shufDots;
  $("#shufChk").onchange = (e) => (setup.shufDots = e.target.checked);
  $("#beyondChk").checked = !!setup.beyond;
  $("#beyondChk").onchange = (e) => (setup.beyond = e.target.checked);
  if (setup.short == null) setup.short = journeysDone() === 0; // first journey on this device: short and gentle
  $("#pathSel").value = setup.baby ? "80" : setup.short ? "20" : "40";
  $("#pathSel").onchange = (e) => {
    setup.baby = e.target.value === "80";
    setup.short = e.target.value === "20";
  };
  $("#archLib").innerHTML = D.archetypes
    .map(
      (a) =>
        `<div class="mcard arch"><div class="in" style="${LIGHT ? `background:radial-gradient(circle at 50% 30%,${(ARCH_LOOK[a.id] || {}).bg || FIG[a.id].glow} 0,#fffdf6 55%,#f8f0dc 100%);--tx:#1b1712;--ac:#a8782a` : `background:radial-gradient(circle at 50% 30%,${(ARCH_LOOK[a.id] || {}).bg || FIG[a.id].glow || "#3a3a7a"} 0,#16255a 45%,#0b1433 75%,#070c22 100%);--tx:#fbf3dc;--ac:#f2cf6b`}"><div class="corner" aria-hidden="true">A</div><div class="k">Archetype</div><h4>${esc(a.name)}</h4>${archSVG(a.id, 160)}<div class="t"><i>${esc(a.essence)}</i></div>${(D3.archMantra || {})[a.id] ? `<div class="t" style="font-family:var(--serif);font-size:1.1rem;margin:4px 0"><b>“${esc(D3.archMantra[a.id])}”</b></div>` : ""}<div class="p" style="font-size:.85rem">${esc(a.ability)}</div></div></div>`,
    )
    .join("");
  const sv = loadS();
  $("#resumeBtn").style.display = sv && sv.players && !sv.over ? "inline-block" : "none";
  if ($("#heroCont")) $("#heroCont").style.display = $("#resumeBtn").style.display;
  if ($("#heroQuick")) $("#heroQuick").style.display = $("#resumeBtn").style.display === "none" ? "" : "none";
  applyOpen();
}
$("#addP").onclick = () => {
  const used = setup.players.map((p) => p.color);
  setup.players.push({
    name: "",
    color: PCOLS.find((c) => !used.includes(c)) || PCOLS[0],
    arch: D.archetypes[setup.players.length % D.archetypes.length].id,
    el: ["air", "fire", "earth", "water"][setup.players.length % 4],
  });
  renderHome();
};
$("#startBtn").onclick = () => {
  S = {
    setId: setup.setId,
    die: setup.die,
    baby: !!setup.baby,
    short: !!setup.short && !setup.baby,
    beyond: !!setup.beyond,
    dotOrder: setup.shufDots && D2.dots ? shuffle(D2.dots.map((d, i) => i + 1)) : null,
    turn: 0,
    bonus: 0,
    piles: {},
    log: [],
    over: false,
    busy: false,
    rolled: 0,
    helpedThisTurn: {},
    players: setup.players.map((p, i) => ({
      name:
        p.name.trim() ||
        [
          "Seeker of Light",
          "Morning Star",
          "Silver Moon",
          "River Song",
          "Golden Leaf",
          "Quiet Flame",
          "Bright Feather",
        ][i],
      color: p.color,
      arch: p.arch,
      el: p.el || "air",
      sign: p.sign || "",
      pos: 0,
      energy: 3,
      pearls: 0,
      gems: [],
      keys: [],
      animals: [],
      tokens: 0,
      choices: [],
      insight: "",
      rerolls: p.arch === "creator" ? 3 : 0,
      standLeft: p.arch === "guardian" ? 3 : 0,
      magicLeft: p.arch === "magician" ? 3 : 0,
      skip: false,
      done: false,
    })),
  };
  S.learn = { on: !!($("#learnChk") && $("#learnChk").checked), step: 0 };
  $("#v-home").classList.remove("first");
  S.seed = 1 + ((Math.random() * 2147483000) | 0);
  S.level = +(($("#levelSel") && $("#levelSel").value) || 3);
  applyLevel(S.level);
  S.map = buildMap(setObj(), S.seed, S.level);
  {
    const cand = [];
    for (let i = 4; i <= 38; i++) if (!GATE_POS.includes(i)) cand.push(i);
    S.players.forEach((q) => {
      const c = cand.slice();
      q.lessons = [];
      for (let k = 0; k < 3; k++) q.lessons.push(c.splice((Math.random() * c.length) | 0, 1)[0]);
      q.lessons.sort((a, b) => a - b);
    });
  }
  placeChambers();
  if (S.level > 1) {
    placeTunnels();
    placeCross();
  } else {
    S.tunnels = {};
    S.cross = [];
  }
  if (S.level > 1) S.players.forEach((q) => giveMagic(q, true));
  document.body.classList.remove("moon");
  log("The journey begins: “" + setObj().name + "”.");
  if (S.players.length === 1)
    setTimeout(
      () =>
        openCard({
          th: "gold",
          deck: "Walking alone today",
          title: "🚶 A solo journey",
          emb: emblem("heart"),
          text: `<span class="lyrics" style="font-size:1.15rem;line-height:1.5">A quiet evening, a free weekend – just you and the Golden Path. Explore, learn and enjoy.</span>`,
          html: S.learn.on
            ? ""
            : `<p style="margin:6px 0 0;font-size:1rem;line-height:1.6"><b>Your daily routine</b><br>Breathe · Ground yourself · Rise into higher awareness<br>Explore · Understand · Write it down<br>Rest · Start anew 🌱</p>`,
          prompt: S.learn.on
            ? "When a card speaks of the circle, think of someone you love."
            : "Whenever a card speaks of the circle, think of someone you love – or write your answer in a little journal.",
          acts: [
            [
              "Let the journey begin ✦",
              () => {
                closeCard();
                refresh();
              },
              "gold",
            ],
          ],
        }),
      700,
    );
  save();
  go("play");
  setTimeout(() => {
    const first = esc(cur().name);
    openCard({
      th: "gold",
      deck: "The Golden Path",
      title: "Welcome, traveler",
      emb: emblem("heart"),
      html:
        `<div class="lyrics" style="font-size:1.15rem">Nobody wins this game.<br>We walk it – and we all arrive together.<br><br>The treasure is within you.</div>` +
        (SONG && !S.learn.on
          ? `<div class="songline" style="margin-top:12px">♪ ${esc(SONG.chorus).replace(/\n/g, "<br>")}</div>`
          : ""),
      text:
        "<i>The journey begins… with one step, and then another step.</i><br><br>Take one breath together. Then " +
        first +
        " holds the dice first.",
      acts: (themeSong() >= 0 && !S.learn.on
        ? [
            [
              "♪ Play my song &amp; begin",
              () => {
                playTheme();
                closeCard();
                setTimeout(() => askIntention(0), 250);
              },
            ],
          ]
        : []
      )
        .concat(SONG2 && !S.learn.on ? [["🎵 Listen to the welcome song", () => welcomeSong(), "ghost"]] : [])
        .concat(
          D3.initiation && !S.learn.on
            ? [
                [
                  "✦ Read the Initiation",
                  () => {
                    try {
                      speechSynthesis.cancel();
                    } catch (e) {}
                    stopWelcome();
                    closeCard();
                    openCard({
                      th: "gold",
                      deck: "The Golden Path",
                      title: "Initiation",
                      emb: emblem("heart"),
                      html: `<div class="lyrics" style="font-size:1.08rem;line-height:1.55;text-align:center">${esc(D3.initiation).replace(/\n\n/g, "<br><br>").replace(/\n/g, "<br>")}</div>`,
                      acts: [
                        [
                          "Begin ✦",
                          () => {
                            closeCard();
                            setTimeout(() => askIntention(0), 250);
                          },
                          "gold",
                        ],
                      ],
                    });
                  },
                  "ghost",
                ],
              ]
            : [],
        )
        .concat([
          [
            "Let the game begin ✦",
            () => {
              try {
                speechSynthesis.cancel();
              } catch (e) {}
              stopWelcome();
              closeCard();
              setTimeout(() => askIntention(0), 250);
            },
            themeSong() >= 0 ? "ghost" : "gold",
          ],
        ]),
    });
  }, 300);
};
$("#resumeBtn").onclick = () => {
  S = loadS();
  S.busy = false;
  go("play");
};
$("#heroCont").onclick = () => $("#resumeBtn").click();
if ($("#heroRules")) $("#heroRules").onclick = () => go("rules");
if ($("#heroQuick")) $("#heroQuick").onclick = () => $("#startBtn").click();
if ($("#levelSel")) $("#levelSel").value = String(suggestedLevel());
document.querySelectorAll(".h2nav [data-go],#setupPanel [data-go],#setupPanel2 [data-go]").forEach(
  (b) =>
    (b.onclick = () => {
      const t = document.getElementById(b.dataset.go);
      if (!t) return;
      if (t.tagName === "DETAILS") t.open = true;
      if (hShow(t)) return;
      t.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    }),
);
$("#heroStart").onclick = () => {
  if ($("#v-home").classList.contains("first")) {
    $("#v-home").classList.remove("first");
    if ($("#learnChk")) $("#learnChk").checked = learnDefault();
    if ($("#levelSel")) $("#levelSel").value = String(suggestedLevel());
  }
  applyOpen();
  hGo(1);
};
/* ---- Step by step: new players see little; options open with every finished journey ---- */
let SHOW_ALL = false;
try {
  SHOW_ALL = localStorage.getItem("gp-showall") === "1";
} catch (e) {}
function applyOpen() {
  const n = journeysDone(),
    home = $("#v-home");
  let hid = 0;
  home.querySelectorAll("[data-open]").forEach((el) => {
    const c = !SHOW_ALL && +el.dataset.open > n;
    el.classList.toggle("closed", c);
    if (c && el.closest("#setupPanel2")) hid++;
  });
  const b = $("#showAll");
  if (b) b.parentNode.style.display = hid ? "" : "none";
}
function learnDefault() {
  let seen = false;
  try {
    seen = localStorage.getItem("gp-learned") === "1";
  } catch (e) {}
  return !seen;
}
$("#heroFirst").onclick = () => {
  $("#v-home").classList.add("first");
  setup.short = true;
  setup.baby = false;
  if ($("#learnChk")) $("#learnChk").checked = true;
  if ($("#levelSel")) $("#levelSel").value = "1";
  renderHome();
  hGo(2);
};
$("#showAll").onclick = () => {
  SHOW_ALL = true;
  try {
    localStorage.setItem("gp-showall", "1");
  } catch (e) {}
  applyOpen();
};

hInit();
{
  const sky = $("#h2sky");
  if (sky) {
    let r = 11;
    const rnd = () => {
      r = (r * 9301 + 49297) % 233280;
      return r / 233280;
    };
    const G = ["", "", "", ""];
    for (let i = 0; i < (HERO_STYLE !== "rays" ? 130 : 46); i++) {
      const sz = (1 + rnd() * 2.2).toFixed(1);
      G[i % 4] +=
        `<span style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 100).toFixed(1)}%;width:${sz}px;height:${sz}px;opacity:${(0.45 + rnd() * 0.55).toFixed(2)}"></span>`;
      rnd();
      rnd();
    }
    /* perf: 4 composited groups twinkle instead of 130 separately animated stars */
    sky.innerHTML = G.map(
      (g, k) => `<div class="h2twg" style="animation-duration:${4 + k * 1.3}s;animation-delay:-${k * 1.7}s">${g}</div>`,
    ).join("");
  }
}
$("#newGame").onclick = () =>
  openCard({
    deck: "New journey",
    title: "Begin again?",
    text: "The current journey will end. Your journal will be cleared.",
    acts: [
      [
        "Yes, start fresh",
        () => {
          closeCard();
          try {
            localStorage.removeItem(KEY);
          } catch (e) {}
          S = null;
          go("home");
        },
      ],
      ["Keep walking", closeCard, "ghost"],
    ],
  });
$("#musicQuick").onclick = () => go("music");
{
  const tt = $("#themeTop");
  if (tt) {
    tt.textContent = LIGHT ? "☾" : "☀";
    tt.title = LIGHT ? "Midnight & Gold" : "Gold & White";
    tt.setAttribute("aria-label", tt.title);
    tt.onclick = () => {
      try {
        localStorage.setItem("gp-theme", LIGHT ? "dark" : "light");
      } catch (e) {}
      if (location.hash) history.replaceState(null, "", location.pathname);
      location.reload();
    };
  }
}
{
  const tb = $("#themeBtn");
  if (tb) {
    tb.textContent = LIGHT ? "☾ Midnight & Gold" : "☀ Gold & White";
    tb.onclick = () => {
      try {
        localStorage.setItem("gp-theme", LIGHT ? "dark" : "light");
      } catch (e) {}
      if (location.hash) history.replaceState(null, "", location.pathname);
      location.reload();
    };
  }
}
function syncSfx() {
  $("#sfxBtn").textContent = SFX_ON ? "🔊 Sound" : "🔇 Sound off";
  $("#sfxBtn").classList.toggle("on", !SFX_ON);
}
$("#sfxBtn").onclick = () => {
  SFX_ON = !SFX_ON;
  try {
    localStorage.setItem("gp-sfx", SFX_ON ? "1" : "0");
  } catch (e) {}
  syncSfx();
  if (SFX_ON) sfx("pearl");
};
syncSfx();
document.addEventListener("click", (e) => {
  if (e.target.closest(".chips button,nav.tabs button,.sw")) sfx("tap");
});
function syncNight() {
  $("#nightBtn").classList.toggle("on", NIGHT);
  $("#nightBtn").textContent = NIGHT ? "☀ Daylight" : "☾ Night sky";
  $(".boardwrap").classList.toggle("night", NIGHT);
}
$("#nightBtn").onclick = () => {
  NIGHT = !NIGHT;
  try {
    localStorage.setItem(LIGHT ? "gp-night-l" : "gp-night2", NIGHT ? "1" : "0");
  } catch (e) {}
  syncNight();
  drawBoard();
};
syncNight();
$("#zoomBtn").onclick = () => {
  ZOOM = !ZOOM;
  $("#zoomBtn").classList.toggle("on", ZOOM);
  $("#zoomBtn").textContent = ZOOM ? "⌕ Whole board" : "⌕ Zoom";
  drawBoard();
};

{
  const c = $("#learnChk");
  if (c) {
    let seen = false;
    try {
      seen = localStorage.getItem("gp-learned") === "1";
    } catch (e) {}
    c.checked = !seen;
  }
}
