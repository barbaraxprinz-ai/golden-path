/* ===================== PLAY ===================== */
const STAGES = [
  "Exploring",
  "Learning step by step",
  "Growing in courage",
  "Conscious and calm",
  "Walking in faith and trust",
  "Glowing with the Golden Heart",
];
function stage(q) {
  return q.done ? 5 : Math.min(4, Math.floor(((q.pos || 0) + (q.pearls || 0) + (q.gems || []).length * 3) / 11));
}
function askGuides() {
  const p = cur();
  S.helpedThisTurn.guides = 1;
  sfx("silence");
  const W = D3.whispers || ["Trust."];
  const w = W[(Math.random() * W.length) | 0];
  openCard({
    sfx: "none",
    th: { gem: "#9a7ac8" },
    deck: "Ask your guides",
    title: "What do I need next?",
    emb: emblem("sym", "🕊"),
    html: dragonflySVG(),
    text: `<span style="font-family:var(--serif);font-style:italic;font-size:1.4rem">“${esc(w)}”</span>`,
    prompt: "Your guides – humans, angels, spirit animals – are always near. Take this whisper with you.",
    acts: [
      [
        "Thank you ✦",
        () => {
          closeCard();
          log(p.name + " asks the guides: “" + w + "”");
          refresh();
        },
      ],
    ],
  });
}
function dragonflySVG() {
  return `<svg viewBox="0 0 120 70" width="150" height="88" style="display:block;margin:4px auto" aria-hidden="true"><g class="dfly"><g opacity=".75"><ellipse cx="42" cy="26" rx="34" ry="9" fill="#bfe6f2" stroke="#7ab8d8" transform="rotate(-14 60 30)"/><ellipse cx="78" cy="26" rx="34" ry="9" fill="#e6d4f6" stroke="#b89ad8" transform="rotate(14 60 30)"/><ellipse cx="44" cy="40" rx="30" ry="7.5" fill="#d4f0e0" stroke="#8ac8a8" transform="rotate(12 60 36)"/><ellipse cx="76" cy="40" rx="30" ry="7.5" fill="#f6ecc4" stroke="#d8b860" transform="rotate(-12 60 36)"/></g><rect x="57.5" y="22" width="5" height="44" rx="2.5" fill="#3a8a9a"/><circle cx="60" cy="22" r="5.5" fill="#2a6a8a"/><circle cx="58" cy="20.5" r="1.4" fill="#fff"/><circle cx="62" cy="20.5" r="1.4" fill="#fff"/></g></svg>`;
}
function arch(p) {
  return D.archetypes.find((a) => a.id === p.arch) || D.archetypes[0];
}
function renderPlay() {
  if (!S || !S.players) {
    go("home");
    return;
  }
  drawBoard();
  const p = cur();
  $("#die").innerHTML = dieSVG(S.rolled);
  setTimeout(renderDock, 0);
  $("#curName").textContent = S.over ? "Everyone has arrived" : p.name;
  $("#curName").style.color = S.over ? "var(--gold)" : p.color;
  $("#curName").style.setProperty("--pc", S.over ? "#e6c463" : p.color);
  $("#curHint").textContent = S.over
    ? "The Golden Heart shines."
    : p.done
      ? "In the Golden Heart · companion of light"
      : arch(p).name +
        " · " +
        (p.pos ? "field " + p.pos : "at the entrance") +
        " · " +
        STAGES[stage(p)] +
        (p.skip ? " · walking a loop" : "");
  const box = $("#actions");
  box.innerHTML = "";
  const add = (t, f, cls = "gold", dis) => {
    const b = document.createElement("button");
    b.className = "btn " + cls;
    b.innerHTML = t;
    b.disabled = !!dis || S.busy;
    b.onclick = f;
    box.appendChild(b);
  };
  const travellers = S.players.map((q, i) => i).filter((i) => i !== S.turn && !S.players[i].done);
  if (S.over) add("See the closing circle", finale);
  else if (p.done) {
    add(
      "Send light ✦",
      () =>
        pick("Who receives your light?", travellers, (i) => {
          S.players[i].pearls++;
          p.tokens++;
          chime("pearl");
          log(p.name + " sends light to " + S.players[i].name + " (+1 pearl · +1 Knowledge Token).");
          nextTurn();
        }),
      "gold",
      !travellers.length,
    );
    add("Rest in the Heart", nextTurn, "ghost");
  } else if (p.skip) {
    add("Complete your loop", () => {
      p.skip = false;
      p.pearls++;
      log(p.name + " completes the Loop of Reflection (+1 pearl).");
      openCard({
        th: "loops",
        deck: "Loop of Reflection",
        title: "Back on the path",
        emb: emblem("sym", "↺"),
        text: vary("back", [
          "You took the time you needed. What became clearer?",
          "Rested and reflected – you step back onto the path. What will you do differently now?",
          "The loop is complete. Which thought would you like to take with you?",
          "Stillness has done its work. What feels lighter now?",
        ]),
        reward: "+1 pearl",
        acts: [
          [
            "Continue",
            () => {
              closeCard();
              nextTurn();
            },
          ],
        ],
      });
    });
  } else {
    add(S.rolled ? "Walking…" : "Roll the dice", roll, "gold", !!S.rolled);
    if (!S.rolled && !S.busy && !learning() && p.pos < N) add("💛 A heart step", heartStep, "ghost", false);
    if (!S.rolled && !S.busy) {
      const ex = document.createElement("div");
      ex.className = "extras";
      box.appendChild(ex);
      const addX = (t, f) => {
        if (learnHide(t)) return;
        const b = document.createElement("button");
        b.className = "btn ghost";
        b.innerHTML = t;
        b.disabled = S.busy;
        b.onclick = f;
        ex.appendChild(b);
      };
      if (!S.helpedThisTurn.ask && (p.heartRest || 0) <= 0) addX("♡ Heart", askHelp);
      // a low battery is never a dead end: the Golden Stream carries you on
      if ((p.energy == null ? 3 : p.energy) <= 1 && !S.helpedThisTurn.flow && !p.done)
        addX("≈ Seek the flow", () => {
          S.helpedThisTurn.flow = 1;
          seekFlow(p, () => refresh(), {
            text: "Your battery is low – and that is all right. Breathe. Let go of what feels heavy. The Golden Stream fills you up again.",
            reward: "+2 energy",
            energy: 2,
          });
        });
      if (S.fog && !S.helpedThisTurn.fog && (p.energy || 0) > 0) addX("☀ Light into the fog", () => fogLight(p));
      const first = S.level === 1; // First Light: only Heart, Love, Together and Silence – powers open on the next journey
      if (!first && (p.magic || []).length) addX("🪄 Magic cards (" + p.magic.length + ")", () => magicHand(p));
      if (!first && !p.beamUsed) addX("✨ Beam-ON", () => powerMap(p));
      if (!first && !p.guardianUsed) addX("🛡 Guardian", () => guardianCard(p));
      if (!first && D3.bigWings && S.wingsTurn !== (S.turnNo || 0)) addX("🪽 Big Flap of Wings", () => bigWings(p));
      if (travellers.length && !S.helpedThisTurn.love) addX("❤ Love", () => loveMenu(travellers));
      if (!first && !p.steppedOut && p.pos > 0) addX("✧ Step out", stepOut);
      if (travellers.length && !S.helpedThisTurn.join)
        addX("🤝 Together", () =>
          pick("With whom do you walk this turn? Your roll moves you both.", travellers, (i) => {
            S.helpedThisTurn.join = 1;
            sfx("together");
            p.partner = i;
            p.tokens++;
            S.players[i].tokens++;
            chime("pearl");
            log(p.name + " and " + S.players[i].name + " walk together.");
            refresh();
            if (SONG2) toast("♪ " + SONG2.moments.companion[0].split(" / ").slice(2).join(" "));
          }),
        );
      addX("☾ Silence", () => {
        sfx("silence");
        energy(p, 2);
        p.skip = true;
        log(p.name + " chooses silence and pauses a round (Loop).");
        openCard({
          th: "loops",
          deck: "Silence",
          title: "A round in stillness",
          emb: emblem("sym", "☾"),
          text: "You step into the loop of silence. Breathe, listen, let your soul catch up.<br><br><i>LISTEN and SILENT are made of the same letters.</i><br><i>Two ears form a heart – listen with the ears of your heart.</i>",
          html: songLine("silence"),
          reward: "Next turn: +1 pearl",
          acts: [["I rest in silence", done()]],
        });
      });
    }
    if (p.arch === "healer" && p.pearls > 0 && !S.helpedThisTurn.healer && travellers.length)
      add(
        "Gift a pearl",
        () =>
          pick("Who receives your pearl?", travellers, (i) => {
            p.pearls--;
            S.players[i].pearls++;
            p.tokens++;
            S.helpedThisTurn.healer = 1;
            log(p.name + " gifts a pearl to " + S.players[i].name + " (+1 Knowledge Token).");
            refresh();
          }),
        "ghost small",
      );
    if (p.arch === "teacher" && DK.teacher && !S.helpedThisTurn.teach && travellers.length)
      add("📖 Share wisdom", () => teachCircle(p), "ghost small");
    if (p.arch === "child" && !S.helpedThisTurn.play) add("🎈 Let's play!", () => playMoment(p), "ghost small");
    if (p.arch === "magician" && (p.magicLeft || 0) > 0 && !S.helpedThisTurn.magic && travellers.length)
      add(
        "🪄 Magic gift (" + p.magicLeft + ")",
        () => pick("Who needs a little magic?", travellers, (i) => magicGift(p, S.players[i])),
        "ghost small",
      );
    if (p.arch === "lantern" && !S.helpedThisTurn.lantern && travellers.length)
      add(
        "🏮 Light the way",
        () =>
          pick("Whose way do you light?", travellers, (i) => {
            S.helpedThisTurn.lantern = 1;
            const q = S.players[i];
            S.lit = S.lit || {};
            const nx = [];
            for (let f = Math.floor(q.pos) + 1; f <= Math.min(N, Math.floor(q.pos) + 4); f++) {
              S.lit[f] = 1;
              nx.push(f + " " + ((T[curMap()[f - 1]] || {}).name || ""));
            }
            energy(q, 1);
            p.tokens++;
            log(p.name + " lights the way for " + q.name + ".");
            toast("🏮 " + q.name + " sees ahead: " + nx.join(" · "));
            refresh();
          }),
        "ghost small",
      );
    if (p.arch === "guide" && !S.helpedThisTurn.guide && travellers.length)
      add(
        "Guide someone +1",
        () =>
          pick("Whom do you guide one field forward?", travellers, (i) => {
            S.helpedThisTurn.guide = 1;
            const q = S.players[i];
            q.pos = Math.min(N, q.pos + 1);
            p.tokens++;
            log(p.name + " guides " + q.name + " one field forward (+1 Knowledge Token).");
            refresh();
          }),
        "ghost small",
      );
  }
  $("#plist").onclick = (e) => {
    const b = e.target.closest("[data-elp]");
    if (b) showElement(+b.dataset.elp);
  };
  $("#plist").innerHTML =
    `<h3 style="font-size:1.3rem;margin-bottom:4px">Travellers</h3>` +
    S.players
      .map(
        (q, i) => `<div class="pl ${i === S.turn && !S.over ? "cur" : ""}">
    <div style="position:relative;flex:none"><div style="width:46px;height:46px;border-radius:50%;background:#0b1433;border:2px solid ${q.color};overflow:hidden">${archSVG(q.arch, 46)}</div></div><div style="flex:1;min-width:0"><b>${esc(q.name)}</b> <span class="meta">· <button type="button" class="elchip" data-elp="${i}" aria-label="Element – read more">${ELICON[q.el] || ""}</button>${signOf(q) ? " " + signOf(q)[2] : ""} ${esc(arch(q).name)}</span>
    <div class="meta" style="font-style:italic">${esc(STAGES[stage(q)])}${q.intention ? " · intention: “" + esc(q.intention) + "”" : ""}</div><div class="meta">${q.done ? "★ ♥ in the Golden Heart" : q.pos ? "field " + q.pos : "entrance"}${(q.journeys || []).length ? " · " + q.journeys.map((x) => x.split(" ")[0]).join("") : ""}${q.animals.length ? " · " + q.animals.map(esc).join(", ") : ""}</div>
    <div class="vals">${values(q)
      .map((v) => `<span>${esc(v)}</span>`)
      .join(
        "",
      )}</div><div class="badges">${(q.palette || []).length ? `<span class="stat" title="Your colours">🎨 ${q.palette.map((n) => `<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${(PAINTS.find((x) => x[0] === n) || [])[1]}"></span>`).join(" ")}</span>` : ""}${battery(q)}<span class="stat">◯ ${q.pearls}</span><span class="stat">✧ ${values(q).length}/${ALLVALUES.length} values</span><span class="stat">✦ ${q.tokens}</span>${q.gems.map((g) => `<span class="gem" title="${esc(D.gates[g].gem)}" style="background:${D.gates[g].color}"></span>`).join("")}</div></div></div>`,
      )
      .join("");
  const L = light(),
    goal = Math.max(60, S.players.length * 30);
  $("#goal").textContent = goal;
  $("#lightNum").textContent = L;
  $("#lightBar").style.width = Math.min(100, (L / goal) * 100) + "%";
  {
    const hs = $("#heartSky");
    if (hs) {
      const n = Math.round(
        Math.min(1, S.players.reduce((a, q) => a + q.pearls, 0) / Math.max(8, S.players.length * 6)) * HEARTPTS.length,
      );
      if (hs._n !== n) {
        hs._n = n;
        hs.innerHTML =
          heartSky(n) + `<div class="hint">Every pearl lights a star – together you draw a heart in the sky.</div>`;
      }
    }
  }
  $("#log").innerHTML = S.log.map((t) => `<div>${esc(t)}</div>`).join("");
  // Field guide: only the kinds of fields that are on this journey's board
  const onBoard = new Set(curMap());
  $("#legend").innerHTML = Object.entries(T)
    .filter(([k]) => onBoard.has(k))
    .map(
      ([k, t]) =>
        `<span><svg width="16" height="16"><circle cx="8" cy="8" r="6" fill="${k === "G" ? "#7d4fb3" : k === "S" ? "#d9b85f" : k === "Q" ? "#c98a2e" : k === "E" ? "#6ad08a" : k === "N" ? "#e6c463" : k === "O" ? "#fff1b0" : k === "V" ? "#7fc8f0" : k === "X" ? "#8fd0a8" : k === "D" ? "#1f4a8a" : k === "T" ? "#d98a5a" : k === "^" ? "#f6d77e" : k === "~" ? "#9a6ae0" : k === "!" ? "#ffb84a" : k === "c" ? "#e8c13a" : k === "h" ? "#7ab8d8" : k === "o" ? "#f2c83a" : k === "w" ? "#a8d4e8" : k === "k" ? "#4aa0c8" : k === "g" ? "#c8a8e8" : k === "t" ? "#d8a050" : k === "r" ? "#8ab890" : k === "l" ? "#e88aa8" : k === "n" ? "#d9a520" : k === "b" ? "#b89ae0" : k === "e" ? "#d0a040" : k === "a" ? "#e0a020" : k === "j" ? "#8a7a5a" : k === "z" ? "#2ac0d8" : k === "u" ? "#e02aa0" : k === "v" ? "#9ad0e8" : k === "s" ? "#ffc83a" : k === "y" ? "#e0b070" : k === "x" ? "#b880d0" : "#15120e"}" stroke="${k === "P" || k === "G" || k === "S" ? "none" : ringCol(k)}" stroke-width="2.6"/></svg>${t.name}</span>`,
    )
    .join("");
}
function whereAmI() {
  const b = $("#board");
  if (!b) return;
  b.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "center",
  });
  const w = $(".boardwrap");
  w.classList.remove("flash");
  void w.offsetWidth;
  w.classList.add("flash");
}
let _sbPrev = null;
function sbFloat(txt) {
  const el = $("#statusBar");
  if (!el) return;
  const f = document.createElement("div");
  f.className = "sbfloat";
  f.textContent = txt;
  el.appendChild(f);
  setTimeout(() => f.remove(), 1700);
}
function renderStatus() {
  const el = $("#statusBar");
  if (!el || !S) return;
  const p = cur();
  if (!p) {
    el.innerHTML = "";
    return;
  }
  const L = light(),
    G = S.goal || 90;
  const key = S.turn + ":" + (p.name || "");
  const now = { e: p.energy || 0, pe: p.pearls || 0 };
  const prev = _sbPrev && _sbPrev.key === key ? _sbPrev : null;
  _sbPrev = { key, ...now };
  el.innerHTML = `<button class="sb-who" onclick="whereAmI()" aria-label="Show me where ${esc(p.name)} is on the board"><b><span class="sb-dot" style="background:${p.color}"></span>${esc(p.name)} 📍</b><span>${p.done ? "in the Golden Heart" : p.pos ? "field " + Math.floor(p.pos) + " of " + N : "at the entrance"}</span></button><div class="sb-stats"><span class="sb-batt" title="Energy (your battery)">${batterySVG(p.energy == null ? 3 : p.energy)} ${p.energy || 0}</span><span title="Pearls">◯ ${p.pearls || 0}</span>${(p.magic || []).length ? `<span title="Magic cards">🪄 ${p.magic.length}</span>` : ""}<span class="sb-light" title="Shared light"><i style="width:${Math.min(100, Math.round((L / G) * 100))}%"></i><em>✦ ${L}/${G}</em></span></div><button class="sb-last sb-pack" onclick="showPack()" aria-label="Open my backpack">🎒<small>${(p.pack || []).length}${(p.coins || []).length ? " · 🪙" + p.coins.length : ""}</small></button>${S.lastCard ? `<button class="sb-last" onclick="showLast()" aria-label="Read the last card again">📜</button>` : ""}`;
  if (prev) {
    if (now.pe > prev.pe) sbFloat("+" + (now.pe - prev.pe) + " ◯");
    else if (now.e > prev.e) sbFloat("+" + (now.e - prev.e) + " ☀");
  }
}
function renderDock() {
  const d = $("#turnDock");
  if (!d) return;
  if (!S || S.over) {
    d.classList.remove("on");
    d.innerHTML = "";
    return;
  }
  const p = cur(),
    canRoll = !p.done && !p.skip && !S.rolled && !S.busy,
    init = esc((p.name || "?").trim().charAt(0).toUpperCase());
  d.style.setProperty("--pc", p.color || "#c9952e");
  const st =
    p.skip || (p.heartRest || 0) > 0 ? ["rest", "Rest"] : S.busy || S.rolled ? ["pause", "Pause"] : ["go", "Go"];
  d.innerHTML = `<div class="td-light ${st[0]}" role="img" aria-label="${st[1]}"><i></i><i></i><i></i><small>${st[1]}</small></div><div class="td-av" aria-hidden="true">${init}</div><div class="td-who"><small>${p.done ? "Resting in the Heart" : "Your turn"}</small><b>${esc(p.name)}</b></div><button class="td-roll" type="button" ${canRoll ? "" : "disabled"} aria-label="Roll the dice">${dieSVG(S.rolled)}<span>${S.rolled ? "Walking…" : p.done ? "Next" : "Roll"}</span></button>`;
  d.querySelector(".td-roll").onclick = () => {
    const b = [...document.querySelectorAll("#actions .btn")][0];
    if (b && !b.disabled) b.click();
  };
  if (p.done || p.skip) {
    const b = d.querySelector(".td-roll");
    b.disabled = S.busy;
    b.querySelector("span").textContent = p.skip ? "Loop" : "Next";
  }
  d.classList.add("on");
  if (S._dockTurn !== S.turn + ":" + (S.turnNo || 0)) {
    S._dockTurn = S.turn + ":" + (S.turnNo || 0);
    if (!RM()) {
      d.classList.remove("pop");
      void d.offsetWidth;
      d.classList.add("pop");
    }
    turnBanner(p);
  }
}
function turnBanner(p) {
  if (!p || S.over) return;
  clearTimeout(window._tpT);
  const show = () => {
    if (S.over || cur() !== p || S.rolled || S.busy || p.done || p.skip) return;
    if (document.querySelector(".modal.on,#modal.on,.popov:not([hidden])")) {
      window._tpFree = 0;
      window._tpT = setTimeout(show, 400);
      return;
    }
    if ((window._tpFree = (window._tpFree || 0) + 1) < 3) {
      window._tpT = setTimeout(show, 300);
      return;
    }
    window._tpFree = 0;
    if (learnTick()) {
      window._tpT = setTimeout(show, 400);
      return;
    }
    let o = $("#turnPop");
    if (!o) {
      o = document.createElement("div");
      o.id = "turnPop";
      o.className = "turnpop";
      o.setAttribute("role", "dialog");
      o.setAttribute("aria-modal", "true");
      document.body.appendChild(o);
      o.addEventListener("click", (e) => {
        if (e.target === o) closeTurnPop();
      });
    }
    o.style.setProperty("--pc", p.color || "#c9952e");
    o.innerHTML = `<div class="tp-card"><div class="tp-tok" style="background:${p.color || "#c9952e"}">${esc((p.name || "?").trim()[0] || "✦").toUpperCase()}</div>
      <div class="tp-name">${esc(p.name)}</div><div class="tp-msg">✦ it’s your step! ✦</div>
      <button class="tp-roll" type="button">🎲 Roll the dice</button>${!learning() && p.pos < N ? `<button class="tp-heart" type="button">💛 A heart step</button>` : ""}<button class="tp-later" type="button">Not yet</button></div>`;
    o.querySelector(".tp-roll").onclick = () => {
      closeTurnPop();
      setTimeout(() => {
        const b = [...document.querySelectorAll("#actions .btn")][0];
        if (b && !b.disabled) b.click();
        else roll();
      }, 120);
    };
    if (o.querySelector(".tp-heart")) o.querySelector(".tp-heart").onclick = () => heartStep();
    o.querySelector(".tp-later").onclick = closeTurnPop;
    o.classList.add("on");
    if (typeof tone === "function")
      try {
        tone(659, 0, 0.18, "sine", 0.05);
        tone(988, 0.12, 0.3, "sine", 0.05);
      } catch (e) {}
    setTimeout(() => {
      const b = o.querySelector(".tp-roll");
      b && b.focus();
    }, 60);
  };
  window._tpT = setTimeout(show, 350);
}
function closeTurnPop() {
  const o = $("#turnPop");
  if (o) o.classList.remove("on");
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeTurnPop();
});
function refresh() {
  save();
  renderPlay();
  renderStatus();
  renderDock();
}
const WFACES = ["X", -1, 1, 2, 3, 4];
/* Free will: instead of rolling, a traveller may choose one slow, conscious step ("a heart step").
   The field they reach still opens its card – slower, but with full presence. */
function heartStep() {
  if (!S || S.busy || S.rolled) return;
  closeTurnPop();
  const p = cur();
  S.rolled = 1;
  S.busy = true;
  log(p.name + " chooses a heart step – one slow, conscious step.");
  toast("💛 " + p.name + " chooses a heart step.");
  walk(1);
  renderPlay();
}
function roll() {
  if (!S || S.busy || S.rolled) return;
  closeTurnPop();
  if (learnTick()) return;
  const p = cur(),
    wis = S.die !== "classic",
    v = wis ? WFACES[(Math.random() * 6) | 0] : 1 + ((Math.random() * 6) | 0);
  S.rolled = v;
  S.busy = true;
  sfx("dice");
  const d = $("#die");
  d.classList.remove("roll");
  void d.offsetWidth;
  d.classList.add("roll");
  let n = 0;
  const sp = setInterval(() => {
    d.innerHTML = dieSVG(wis ? WFACES[(Math.random() * 6) | 0] : 1 + ((Math.random() * 6) | 0));
    if (++n > 7) {
      clearInterval(sp);
      d.innerHTML = dieSVG(v);
      if (v === "X") {
        S.busy = false;
        log(p.name + " rolls ✕ – a pause to relax and breathe.");
        momentMusic();
        openCard({
          th: "pearls",
          deck: "Wisdom dice · ✕",
          title: "Take a break",
          emb: emblem("pearl"),
          text: "Relax and breathe for a moment. Nothing to do, nowhere to rush. Your path waits for you.",
          timer: 20,
          reward: "+1 pearl for the pause",
          acts: [
            [
              "I breathed and rested",
              done(() => {
                p.pearls++;
              }),
            ],
          ],
        });
        return;
      }
      if (v === -1) {
        S.busy = false;
        S.trail = { from: Math.max(0, p.pos - 1), to: p.pos, color: p.color, who: S.turn };
        p.pos = Math.max(0, p.pos - 1);
        drawBoard();
        log(p.name + " rolls −1 – one step back to deepen wisdom.");
        openCard({
          th: "insight",
          deck: "Wisdom dice · −1",
          title: "One step back",
          emb: emblem("sym", "↶"),
          text: "Sometimes we step back for our own learning. Look again at where you came from – what do you see now?",
          html: calmBox(),
          acts: [
            [
              "Deepen my wisdom",
              () => {
                closeCard();
                drawDeck("insight");
              },
            ],
          ],
        });
        return;
      }
      const mv = S.short ? v * 2 : v; // short journey: every roll counts double
      if (S.short && !S.shortTold) {
        S.shortTold = true;
        toast("⚡ A short journey: every roll counts double – you walk " + mv + " fields.");
      }
      if (p.arch === "creator" && p.rerolls > 0) {
        S.busy = false;
        openCard({
          deck: "Creator",
          title: "You rolled " + v,
          emb: emblem("sym", String(v)),
          text:
            (S.short ? "⚡ Short journey: every roll counts double – " + v + " × 2 = " + mv + " fields.<br><br>" : "") +
            "As a Creator you may roll again: " +
            p.rerolls +
            " time" +
            (p.rerolls > 1 ? "s" : "") +
            " left.",
          acts: [
            [
              "Walk " + mv + " fields" + (S.short ? " (" + v + " × 2)" : ""),
              () => {
                closeCard();
                S.busy = true;
                walk(mv);
              },
            ],
            [
              "Roll again",
              () => {
                closeCard();
                p.rerolls--;
                S.rolled = 0;
                roll();
              },
              "ghost",
            ],
          ],
        });
      } else walk(mv);
    }
  }, 65);
  renderPlay();
}
function walk(v) {
  const p = cur();
  if (
    typeof v === "number" &&
    v > 0 &&
    !learning() &&
    !S._obst &&
    DK.obstacles &&
    (S.turnNo || 0) >= 3 &&
    (S.turnNo || 0) - (S.lastObst == null ? -99 : S.lastObst) >= 4 &&
    Math.random() < 0.13
  ) {
    S.busy = true;
    showObstacle(v);
    return;
  }
  if (p.double && typeof v === "number" && v > 0) {
    p.double = false;
    v *= 2;
    toast("✦ Your wings double this roll: " + v + " fields!");
  }
  let left = v;
  S.trail = { from: p.pos, to: p.pos, color: p.color, who: S.turn };
  /* Make the move visible: bring the board into view first, walk a little slower, and pause on the
     landing field (with a light burst) before any card opens. */
  const RMv = matchMedia("(prefers-reduced-motion: reduce)").matches;
  S.busy = true;
  showBoardForMove();
  setTimeout(() => {
    const t = setInterval(
      () => {
        if (left <= 0 || p.pos > N) {
          clearInterval(t);
          landingFx(p);
          renderDock();
          if (firstSeen("stream")) toast("✦ The Golden Stream flows through your steps – life moving through you.");
          setTimeout(
            () => {
              S.busy = false;
              land();
            },
            RMv ? 450 : 1250,
          );
          return;
        }
        if (S.baby && !p.half && p.pos < N) {
          p.half = true;
          (S.paved = S.paved || {})["b" + p.pos] = 1; // Paved with Love: a little heart on the baby step
        } else {
          p.half = false;
          p.pos++;
          if (p.pos > 0 && p.pos <= N) (S.paved = S.paved || {})["f" + p.pos] = 1; // …and on every field
        }
        left--;
        S.trail.to = p.pos;
        if (p.pos > 0 && p.pos <= N) {
          (S.lit = S.lit || {})[p.pos] = 1;
        }
        if (STAIRS_MAP[p.pos]) stairStep(p.pos);
        else sfx("step");
        drawBoard();
      },
      S.baby ? 300 : 380,
    );
  }, showBoardForMove._wait || 0);
}
function showBoardForMove() {
  const b = $("#board");
  showBoardForMove._wait = 0;
  if (!b) return;
  const r = b.getBoundingClientRect(),
    vh = innerHeight;
  if (r.top < -r.height * 0.25 || r.bottom > vh + r.height * 0.25 || r.bottom < 80 || r.top > vh - 120) {
    b.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center",
    });
    showBoardForMove._wait = 550;
  }
}
function landingFx(p) {
  const top = $("#boardTop");
  if (!top || !p) return;
  const C = LB.center;
  const q =
    p.pos > N ? { x: C.x, y: C.y } : p.half ? babyPoints()[p.pos] : p.pos > 0 ? LB.fields[p.pos - 1] : LB.entrance;
  if (!q) return;
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "landfx");
  g.innerHTML = `<circle cx="${q.x}" cy="${q.y}" r="20" fill="none" stroke="${p.color}" stroke-width="5"><animate attributeName="r" values="20;70" dur="1s" fill="freeze"/><animate attributeName="opacity" values="1;0" dur="1s" fill="freeze"/></circle>
   <circle cx="${q.x}" cy="${q.y}" r="20" fill="none" stroke="#f2cf6b" stroke-width="4"><animate attributeName="r" values="20;52" dur="1s" begin=".25s" fill="freeze"/><animate attributeName="opacity" values="1;0" dur="1s" begin=".25s" fill="freeze"/></circle>`;
  top.appendChild(g);
  setTimeout(() => g.remove(), 1500);
  try {
    chime("pearl");
  } catch (e) {}
}
function land() {
  const p = cur();
  S._obst = false;
  if (p.partner != null) {
    const q = S.players[p.partner];
    p.partner = null;
    if (q && !q.done && typeof S.rolled === "number" && S.rolled > 0) {
      q.pos = Math.min(N, q.pos + S.rolled);
      log(q.name + " walks along " + S.rolled + " fields.");
      drawBoard();
    }
  }
  log(
    p.name +
      " rolls " +
      S.rolled +
      " → " +
      (p.pos > N ? "the Golden Gate" : p.half ? "a baby step after field " + p.pos : "field " + p.pos) +
      ".",
  );
  if (p.pos > N) {
    goldenGate(S.turn);
    return;
  }
  if (p.half) {
    babyStep();
    return;
  }
  if (D3.angelSigns && Math.random() < 0.1) {
    const a = D3.angelSigns[(Math.random() * D3.angelSigns.length) | 0];
    setTimeout(() => toast(a.icon + " " + a.text), 1400);
  }
  if (D3.traffic && Math.random() < 0.3) {
    const tl = D3.traffic[(Math.random() * 3) | 0];
    if (tl[0] === "#e8c13a") addVal(p, "Satisfaction");
    /* the traffic light is shown on the next card (calmly readable); only if no card opens, as a message */
    const msg = { "#3fae5a": "🟢", "#e8c13a": "🟡", "#d9453a": "🔴" }[tl[0]] + " " + tl[1] + " – " + tl[2];
    S.pendingSign = msg;
    setTimeout(() => {
      if (S && S.pendingSign === msg) {
        S.pendingSign = null;
        toast(msg);
      }
    }, 2500);
  }
  {
    const met = S.players.filter((q) => q !== p && !q.done && !q.half && q.pos === p.pos && p.pos > 0);
    if (met.length) {
      met.forEach((q) => energy(q, 1));
      energy(p, 1);
      log(p.name + " meets " + met.map((q) => q.name).join(" & ") + " on the path – you walk together for a while.");
      toast("✦ You meet " + met.map((q) => q.name).join(" & ") + " – you never walk alone. Everyone here +1 energy.");
      {
        const g = met.find((q) => (q.magic || []).length);
        if (g && (p.magic || []).length < 3) {
          p.magic = p.magic || [];
          const i = g.magic.shift();
          p.magic.push(i);
          const c = D3.magicCards[i];
          setTimeout(
            () => toast("🎁 " + g.name + " gives " + p.name + " a magic card: " + c.icon + " " + c.title),
            1600,
          );
          log("🎁 " + g.name + " shares the magic card " + c.title + " with " + p.name + ".");
        }
      }
    }
  }
  if (!learning() && !S.ticket && (S.turnNo || 0) > 4 && Math.random() < (window.TICKET_P || 0.003)) {
    goldenTicket(p);
    return;
  }
  if (!learning() && D3.bottle && !S.bottle && (S.turnNo || 0) > 5 && Math.random() < (window.BOTTLE_P || 0.07)) {
    bottleMessage(p);
    return;
  }
  if (!learning() && !S.peace && (S.turnNo || 0) > 6 && Math.random() < (window.PEACE_P || 0.03)) {
    peaceEvent(p);
    return;
  }
  if (!learning() && !S.feather && (S.turnNo || 0) > 5 && Math.random() < (window.FEATHER_P || 0.025)) {
    goldenFeather(p);
    return;
  }
  if (
    !learning() &&
    DK.quietFeathers &&
    (S.qfShown || 0) < 2 &&
    (S.turnNo || 0) > 3 &&
    Math.random() < (window.QFEATHER_P || 0.03)
  ) {
    S.qfShown = (S.qfShown || 0) + 1;
    quietFeather(() => resolve(p.pos));
    return;
  }
  if (
    !learning() &&
    (S.featherShown || 0) < 2 &&
    feathersGet().length &&
    (S.turnNo || 0) > 3 &&
    Math.random() < (window.FCARD_P || 0.04)
  ) {
    S.featherShown = (S.featherShown || 0) + 1;
    featherCard(() => resolve(p.pos));
    return;
  }
  if (!learning() && !p.half && (S.turnNo || 0) > 4 && Math.random() < (window.ENERGY_P || 0.06)) {
    energyCheck(p, () => resolve(p.pos));
    return;
  }
  if (typeof S.rolled === "number" && S.rolled > 0) {
    if (S.rolled >= 5 && (p.lastRoll || 0) >= 5 && !p.half) {
      p.lastRoll = 0;
      S.flowNext = S.turn;
      sfx("sign");
      setTimeout(() => {
        confetti(40);
        const w = document.createElement("div");
        w.className = "flowwave";
        document.body.appendChild(w);
        setTimeout(() => w.remove(), 1800);
      }, 500);
      log("🌊 Flow-ON! " + p.name + " is in the flow.");
      setTimeout(() => toast("🌊 Flow-ON! Doors open – you are ON your path. Roll again after this field!"), 700);
    } else p.lastRoll = S.rolled;
  }
  if (S.fog && !p.half && p.pos >= S.fog.from && p.pos <= S.fog.to) {
    energy(p, -1);
    setTimeout(() => toast("🌫 In the fog you see only one step ahead · −1 energy"), 1100);
  }
  if (!p.half && S.cross && S.cross.includes(p.pos)) {
    crossroads(p);
    return;
  }
  if ((S.turnNo || 0) > 2 && (S.opps || 0) < 5 && Math.random() < (window.OPP_P || 0.07)) {
    opportunity(p);
    return;
  }
  {
    const mt = S.players.filter((q) => q !== p && !q.done && !q.half && q.pos === p.pos && p.pos > 0);
    if (mt.length && (S.connect || 0) < 2 && Math.random() < 0.6) {
      connectiOn(p, mt[0]);
      return;
    }
  }
  if (!p.half && S.tunnels && S.tunnels[p.pos]) {
    tunnelCard(p);
    return;
  }
  if ((S.turnNo || 0) > 3 && (S.beamsRand || 0) < 3 && Math.random() < (window.BEAM_P || 0.03)) {
    S.beamsRand = (S.beamsRand || 0) + 1;
    const pool = POWER.filter((x) => !x.secret || secretOpen());
    beamCard(p, pool[(Math.random() * pool.length) | 0], true, () => {
      closeCard();
      resolve(p.pos);
    });
    return;
  }
  resolve(p.pos);
}
function ticketHTML(name) {
  const z = [];
  for (let k = 0; k <= 20; k++) z.push(`${k % 2 ? 4 : 0}% ${k * 5}%`);
  const zb = [];
  for (let k = 20; k >= 0; k--) zb.push(`${k % 2 ? 96 : 100}% ${k * 5}%`);
  return `<div class="gticket" style="clip-path:polygon(${z.join(",")},${zb.join(",")})"><div class="gt-in">
    <div class="gt-top">✦ THE GOLDEN PATH ✦</div>
    <div class="gt-big">GOLDEN<br>TICKET</div>
    <div class="gt-row"><span><small>FOR</small>${esc(name)}</span><span><small>PLACE</small>GOLDEN HEART</span><span><small>TIME</small>NOW</span></div>
    <div class="gt-foot">ADMITS ONE OPEN HEART</div></div></div>`;
}
const PEACE = {
  letter: [
    "Dear {to},\n\nI have been thinking about our conversation, and I would like to apologize. My words were not what my heart truly meant, and I am sorry if they hurt you. You matter to me.\n\nWith an open heart,\n{me}",
    "Dear {to},\n\nI realise I may have hurt you without meaning to. I did not see it in the moment, but I see it now – and I am truly sorry. I would love to listen to how it was for you.\n\nWith love,\n{me}",
    "Dear {to},\n\nI was not kind to you, and you deserved better. I am sorry. Thank you for your patience with me – I am learning, step by step.\n\nYours,\n{me}",
  ],
  card: [
    "{to}, I apologize for my words. My heart means well. 💛 {me}",
    "{to}, if I hurt you, I did not mean to. I'm sorry. Can we begin again? {me}",
    "{to}, you deserved kinder words. I'm sorry – and I'm grateful for you. {me}",
    "{to}, peace between us matters more to me than being right. {me}",
  ],
  amends: [
    "I would like to make it right. May I listen to you for a few minutes – without interrupting?",
    "I would like to invite you for a cup of tea – just the two of us, to talk.",
    "I would like to give you a hug – if it is welcome.",
    "I would like to ask you: what would make this right for you?",
    "I would like to do something kind for you this week. Let me surprise you.",
    "I would like to write your name on a Golden Heart and give it to you.",
  ],
};
const PEACE_FORM = { letter: ["✉️", "A letter"], card: ["💌", "A little card"], amends: ["🤲", "Making amends"] };
function comfortCard(inGame, mode) {
  if (!window._cmfFlew) {
    window._cmfFlew = 1;
    flyLetter("in");
    setTimeout(() => (window._cmfFlew = 0), 3000);
  }
  const well = mode === "well",
    thx = mode === "thanks",
    O = (thx ? D3.comfortThanks : well ? D3.comfortWell : D3.comfortOffers) || [],
    T = D3.comfortTips || [];
  openCard({
    sfx: "none",
    th: { gem: "#c8b8e0" },
    deck: "Being there",
    title: thx ? "💛 A thank-you card" : "🤍 A comfort card",
    emb: "",
    html: `<div class="cmftabs"><button class="${well || thx ? "" : "on"}" onclick="comfortCard(${inGame ? 1 : 0},'grief')">🕊 Loss</button><button class="${well ? "on" : ""}" onclick="comfortCard(${inGame ? 1 : 0},'well')">🌿 Not well</button><button class="${thx ? "on" : ""}" onclick="comfortCard(${inGame ? 1 : 0},'thanks')">💛 Thank you</button></div><p class="hint" style="margin:0 0 8px">${thx ? "A thank-you card – for someone who brightened your path." : well ? "For someone who is not feeling well – in body, heart or soul." : "For someone who is going through loss."} Tap the words that feel right – you can choose several.</p><div class="cmfopts">${O.map((o, i) => `<button class="cmfo" onclick="this.classList.toggle('on');comfortCompose()">${esc(o)}</button>`).join("")}</div>
      <label class="hint" style="display:block;margin:10px 0 4px">Your card – change the words until they feel like yours:</label><textarea id="cmfText" rows="7" style="width:100%;font-family:var(--serif);font-size:1.1rem;line-height:1.45">Dear …,


With love,
</textarea>
      <details class="rhint"><summary>🌿 Gentle ways to be there</summary><ul style="margin:6px 0 0;padding-left:18px;text-align:left">${T.map((t) => `<li style="margin:4px 0">${esc(t)}</li>`).join("")}</ul></details>`,
    acts: [
      [
        "📤 Send or copy it",
        () => {
          flyLetter("out");
          const t = $("#cmfText").value;
          if (navigator.share) navigator.share({ text: t }).catch(() => {});
          else if (navigator.clipboard)
            navigator.clipboard
              .writeText(t)
              .then(() => toast("📋 Copied – paste it into a message."))
              .catch(() => toast("Select the text and copy it by hand."));
        },
        "gold",
      ],
      [
        inGame ? "Back to the game ✦" : "Close",
        () => {
          closeCard();
          if (inGame && window._cmfDone) {
            const f = window._cmfDone;
            window._cmfDone = null;
            f();
          }
        },
        "ghost",
      ],
    ],
  });
}
function comfortCompose() {
  const ta = $("#cmfText");
  if (!ta) return;
  const sel = [...document.querySelectorAll(".cmfo.on")].map((b) => b.textContent);
  const m = ta.value.match(/^(Dear[^\n]*)/),
    head = m ? m[1] : "Dear …,",
    tail = (ta.value.match(/With love,[\s\S]*$/) || ["With love,\n"])[0];
  ta.value = head + "\n\n" + sel.join("\n\n") + "\n\n" + tail;
}
function peaceEvent(p) {
  chime("heart");
  sfx("sign");
  flyLetter("in");
  openCard({
    th: { gem: "#7ab8d8" },
    deck: "A rare moment",
    title: "🕊 A Message of Peace",
    emb: emblem("sym", "🕊"),
    text: `<span class="lyrics" style="font-size:1.12rem;line-height:1.55">Sometimes we say things we later wish we had said differently. Sometimes we hurt someone without meaning to – or we were simply not kind.<br><br>This rare moment invites you to build a bridge. A few honest words can heal more than you think.</span>`,
    prompt: "Is there someone – in this circle or in your life – you would like to make peace with?",
    acts: [
      ["✉️ Write a letter", () => peaceWrite(p, "letter", 0)],
      ["💌 Give a little card", () => peaceWrite(p, "card", 0), "ghost"],
      ["🤲 Make amends", () => peaceWrite(p, "amends", 0), "ghost"],
      [
        "Not today – we walk on",
        () => {
          closeCard();
          resolve(p.pos);
        },
        "ghost",
      ],
    ],
  });
}
function peaceWrite(p, kind, i) {
  const list = PEACE[kind],
    t = list[i % list.length],
    others = S.players.filter((q) => q !== p && !q.done);
  const opts =
    others.map((q) => `<option>${esc(q.name)}</option>`).join("") + `<option value="">someone in my life</option>`;
  const fill = (to) => t.replace(/\{to\}/g, to || "…").replace(/\{me\}/g, p.name);
  openCard({
    sfx: "none",
    th: { gem: "#7ab8d8" },
    deck: "A Message of Peace",
    title: PEACE_FORM[kind][0] + " " + PEACE_FORM[kind][1],
    emb: "",
    html: `<label class="hint" style="display:block;margin:4px 0">For: <select id="peaceTo" style="font-size:1rem;padding:4px 8px;border-radius:10px">${opts}</select></label><textarea id="peaceText" rows="${kind === "letter" ? 11 : 4}" style="width:100%;font-family:var(--serif);font-size:1.1rem;line-height:1.45;margin-top:6px">${esc(fill(others[0] ? others[0].name : ""))}</textarea><p class="hint" style="margin:6px 0 0">Change the words until they feel like yours.</p>`,
    reward: "Bridge of Peace · everyone +1 pearl · you and the other person +2 " + HSUN,
    acts: [
      ["Give it with love 🕊", () => peaceDone(p, kind)],
      ["📤 Send or copy it", () => peaceShare(p, kind), "ghost"],
      ["Another suggestion", () => peaceWrite(p, kind, i + 1), "ghost"],
      ["Back", () => peaceEvent(p), "ghost"],
    ],
  });
  const sel = $("#peaceTo"),
    ta = $("#peaceText");
  let last = ta.value;
  sel.onchange = () => {
    if (ta.value === last) {
      ta.value = fill(sel.value);
      last = ta.value;
    }
  };
}
function peaceShare(p, kind) {
  const txt = ($("#peaceText") || {}).value || "";
  const fin = () => peaceDone(p, kind);
  if (navigator.share) {
    navigator
      .share({ text: txt })
      .then(fin)
      .catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard
      .writeText(txt)
      .then(() => {
        toast("📋 Copied – paste it into a message.");
        fin();
      })
      .catch(() => fin());
  } else fin();
}
function peaceDone(p, kind) {
  const toName = ($("#peaceTo") || {}).value || "";
  const q = S.players.find((x) => x.name === toName && x !== p);
  S.peace = p.name + (q ? " & " + q.name : "");
  closeCard();
  flyLetter("out");
  chime("heart");
  sfx("together");
  setTimeout(() => confetti(50), 900);
  S.players.forEach((x) => x.pearls++);
  energy(p, 2);
  if (q) {
    energy(q, 2);
    q.tokens++;
  }
  p.tokens++;
  addVal(p, "Dissolution");
  log("🕊 " + p.name + " builds a bridge of peace" + (q ? " with " + q.name : "") + ". Everyone receives a pearl.");
  refresh();
  openCard({
    th: { gem: "#7ab8d8" },
    deck: "A Message of Peace",
    title: "A bridge of peace",
    emb: emblem("sym", "🕊"),
    text: `<span class="lyrics" style="font-size:1.15rem">Where words once hurt, a bridge now stands.<br>What is healed in one heart brings light to all.</span>`,
    reward: "Everyone +1 pearl",
    acts: [
      [
        "We walk on together ✦",
        () => {
          closeCard();
          resolve(p.pos);
        },
        "gold",
      ],
    ],
  });
}

/* pearls are treasures – not every step brings one */
function maybePearl(q) {
  if (Math.random() < (window.PEARL_P || 0.45)) {
    q.pearls++;
    chime("pearl");
    toast("◯ A pearl of wisdom for " + q.name + "!");
    if (window.KIDS_COINS && Math.random() < (window.COIN_P || 0.12)) giveCoin(q);
  } else {
    S.bonus = (S.bonus || 0) + 1;
  }
}
function maybeAll() {
  if (Math.random() < (window.PEARL_P || 0.45)) {
    S.players.forEach((q) => q.pearls++);
    chime("pearl");
    toast("◯ A pearl for everyone!");
  } else {
    S.bonus = (S.bonus || 0) + 2;
    toast("✦ Your shared light grows.");
  }
}
const OPPS = [
  {
    t: "A door you have never noticed stands half open. Warm light shines through the gap.",
    ok: "You step through – and find a shortcut full of light.",
    no: "The door closes gently. Not every door is yours – but you dared to try.",
  },
  {
    t: "A boatman waves to you from the river: “I can take you a little way – if you trust me.”",
    ok: "The river carries you swiftly forward.",
    no: "The current is too strong today. You stay on the shore – and learn patience.",
  },
  {
    t: "An old map falls from a book. One path on it glows golden.",
    ok: "The map is right! You find the hidden way.",
    no: "The map leads to a dead end – but now you know the land better.",
  },
  {
    t: "A stranger asks you for help – and says they know a secret path.",
    ok: "You help – and the stranger shows you the way. Kindness opens doors.",
    no: "The secret path was overgrown. But your kindness was not wasted.",
  },
  {
    t: "A rope bridge sways over a gorge. On the other side, golden flowers bloom.",
    ok: "Step by step, you cross the bridge. What courage!",
    no: "The bridge sways too much today. You turn back – and that, too, takes courage.",
  },
  {
    t: "Someone offers you a new task. It feels a little too big – and very exciting.",
    ok: "You grow into it. Life trusts you with more.",
    no: "It was not the right moment. Yet you said yes to growth.",
  },
  {
    t: "A golden key glints in the grass. Somewhere there must be a lock …",
    ok: "Click! A secret gate opens just for you.",
    no: "You search, but find no lock today. Keep the key in your heart.",
  },
  {
    t: "A sudden wind lifts a kite high into the sky. Its string drifts right past your hand.",
    ok: "You catch it – and the wind pulls you forward!",
    no: "The string slips through your fingers. You laugh – and walk on lighter.",
  },
];
function opportunity(p) {
  S.opps = (S.opps || 0) + 1;
  const o = OPPS[(Math.random() * OPPS.length) | 0];
  chime("gate");
  openCard({
    th: { gem: "#e08a2a" },
    deck: "Opportuniti-ON",
    title: "🚪 An unexpected chance",
    emb: `<div class="ppbig">🚪</div>`,
    text: `<span class="lyrics" style="font-size:1.15rem">${o.t}</span>`,
    prompt: "Will you take the chance?",
    html: '<p class="hint">Roll the dice: 4–6 – the door opens wide. 1–3 – a lesson, and you walk on bravely.</p>',
    acts: [
      [
        "Take the chance 🎲",
        () => {
          const v = 1 + ((Math.random() * 6) | 0);
          sfx("dice");
          closeCard();
          if (v >= 4) {
            sfx("door");
            confetti(60);
            log("🚪 " + p.name + " takes a chance and rolls " + v + " – the door opens!");
            openCard({
              th: { gem: "#e08a2a" },
              deck: "Opportuniti-ON · you rolled " + v,
              title: "The door opens! ✨",
              emb: `<div class="ppbig die-spin">${["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][v]}</div>`,
              text: `<span class="lyrics" style="font-size:1.15rem">${o.ok}</span>`,
              reward: "Fly 3 fields · +1 pearl · +1 " + HSUN,
              acts: [
                [
                  "Onward ✦",
                  () => {
                    closeCard();
                    p.pearls++;
                    energy(p, 1);
                    applyMove("fly3");
                  },
                  "gold",
                ],
              ],
            });
          } else {
            log("🚪 " + p.name + " takes a chance and rolls " + v + " – a lesson in courage.");
            openCard({
              th: { gem: "#e08a2a" },
              deck: "Opportuniti-ON · you rolled " + v,
              title: "Not this time",
              emb: `<div class="ppbig die-spin">${["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][v]}</div>`,
              text: `<span class="lyrics" style="font-size:1.15rem">${o.no}</span>`,
              prompt: "What did you learn by daring?",
              reward: "+1 Knowledge Token for your courage",
              acts: [
                [
                  "I walk on bravely ✦",
                  () => {
                    closeCard();
                    p.tokens++;
                    resolve(p.pos);
                  },
                  "gold",
                ],
              ],
            });
          }
        },
        "gold",
      ],
      [
        "Not now – I trust my own pace",
        () => {
          closeCard();
          log(p.name + " lets the chance pass and trusts their own pace.");
          resolve(p.pos);
        },
        "ghost",
      ],
    ],
  });
}
function vary(k, a) {
  S.vary = S.vary || {};
  const i = (S.vary[k] || 0) % a.length;
  S.vary[k] = i + 1;
  return a[i];
}
function crossroads(p) {
  const v = 1 + ((Math.random() * 3) | 0);
  openCard({
    th: { gem: "#5a8a5a" },
    deck: "A crossroads",
    title: "🔀 Two doors",
    emb: `<div class="ppbig">🔀</div>`,
    text: `<span class="lyrics" style="font-size:1.15rem">${vary("cross", ["The path divides. One way is calm and safe. The other is wild – nobody knows what waits there.", "Two doors stand before you: one opens onto a quiet, familiar road – the other onto the unknown.", "Here the road splits. The left way is gentle and known; the right way is full of surprises.", "A fork in the path. Will you walk the steady way – or follow the call of adventure?"])}</span>`,
    prompt: vary("crossq", [
      "Which door does your heart choose?",
      "Where is your heart pulling you?",
      "What feels right – not just safe?",
    ]),
    acts: [
      [
        "🛤 The safe path · walk 1 · +1 " + HSUN,
        () => {
          closeCard();
          energy(p, 1);
          log("🔀 " + p.name + " chooses the safe path.");
          moveTo(p, p.pos + 1);
          drawBoard();
          setTimeout(() => resolve(p.pos), 400);
        },
        "opt",
      ],
      [
        "🌋 The adventure · ???",
        () => {
          closeCard();
          log("🔀 " + p.name + " chooses the adventure!");
          if (v === 1) {
            S.busy = false;
            drawDeck("riddles");
          } else if (v === 2) opportunity(p);
          else {
            const pool = POWER.filter((x) => !x.secret || secretOpen());
            beamCard(p, pool[(Math.random() * pool.length) | 0], true, () => {
              closeCard();
              resolve(p.pos);
            });
          }
        },
        "opt",
      ],
    ],
  });
}
function fogCard() {
  const f = S.fog;
  openCard({
    th: { gem: "#6a7a8a" },
    deck: "A shared challenge",
    title: "🌫 The fog rolls in",
    emb: `<div class="ppbig">🌫</div>`,
    text: `<span class="lyrics" style="font-size:1.15rem">A thick fog drifts over fields ${f.from}–${f.to}. Whoever walks there sees only one step ahead.</span>`,
    prompt: `Together you can lift it: send ${f.need} rays of light into the fog (☀ on your turn, 1 energy each) – before it has drifted for ${f.left} turns.`,
    acts: [
      [
        "We face it together ✦",
        () => {
          closeCard();
          refresh();
        },
        "gold",
      ],
    ],
  });
}
function fogTick() {
  const f = S.fog;
  if (!f) return false;
  f.left--;
  if (f.left <= 0) {
    S.fog = null;
    log("🌫 The fog drifts away by itself.");
    openCard({
      th: { gem: "#6a7a8a" },
      deck: "A shared challenge",
      title: "The fog drifts away",
      emb: `<div class="ppbig">🌤</div>`,
      text: `<span class="lyrics" style="font-size:1.15rem">Sometimes we simply wait – and the fog lifts by itself.</span>`,
      prompt: "What helps you to wait when you cannot see the way?",
      acts: [
        [
          "✦",
          () => {
            closeCard();
            refresh();
          },
          "gold",
        ],
      ],
    });
    return true;
  }
  return false;
}
function fogLight(p) {
  const f = S.fog;
  if (!f) return;
  energy(p, -1);
  f.need--;
  S.helpedThisTurn.fog = 1;
  sfx("pearl");
  log("☀ " + p.name + " sends light into the fog.");
  if (f.need <= 0) {
    S.fog = null;
    S.players.forEach((q) => {
      q.pearls++;
      energy(q, 2);
    });
    chime("heart");
    confetti(80);
    sfx("together");
    log("🌤 Together the circle lifts the fog!");
    openCard({
      th: "gold",
      deck: "A shared challenge",
      title: "🌤 The fog lifts!",
      emb: `<div class="ppbig">🌤</div>`,
      text: `<span class="lyrics" style="font-size:1.2rem">Ray by ray, the fog has lifted. The path shines clearly again.</span>`,
      reward: "Everyone +1 pearl · +2 " + HSUN,
      acts: [
        [
          "Together ✦",
          () => {
            closeCard();
            refresh();
          },
          "gold",
        ],
      ],
    });
  } else {
    toast("☀ " + f.need + " more ray" + (f.need > 1 ? "s" : "") + " to lift the fog");
    refresh();
  }
}
