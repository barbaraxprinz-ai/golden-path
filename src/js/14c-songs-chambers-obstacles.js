function numSVG(n, pl) {
  return `<svg class="emb" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="#c9952e" stroke-width="1.8"/><circle cx="60" cy="60" r="44" fill="#f2cf6b14" stroke="#f2cf6b55"/>
  ${[...Array(12)].map((_, i) => `<line x1="${60 + 46 * Math.cos((i * Math.PI) / 6)}" y1="${60 + 46 * Math.sin((i * Math.PI) / 6)}" x2="${60 + 52 * Math.cos((i * Math.PI) / 6)}" y2="${60 + 52 * Math.sin((i * Math.PI) / 6)}" stroke="#c9952ecc"/>`).join("")}
  <text x="60" y="${n > 9 ? 76 : 80}" text-anchor="middle" font-size="${n > 9 ? 44 : 56}" font-weight="700" fill="#b8862b" stroke="#fff3c4" stroke-width=".6" font-family="Golden Serif,Georgia,serif">${n}</text><text x="60" y="100" text-anchor="middle" font-size="10" letter-spacing="2" fill="#a8782a" font-family="Golden Serif,Georgia,serif">${(pl || "").toUpperCase()}</text></svg>`;
}
const SONG = D3.song || null;
const SONG2 = D3.song2 || null,
  SONG3 = D3.song3 || null;
function songLine(k) {
  const pool = [];
  if (SONG && SONG.moments[k]) pool.push(SONG.moments[k]);
  if (SONG2 && SONG2.moments[k]) pool.push(...SONG2.moments[k]);
  if (SONG3 && SONG3.moments[k]) pool.push(...SONG3.moments[k]);
  return pool.length ? `<div class="songline">♪ ${esc(pool[(Math.random() * pool.length) | 0])}</div>` : "";
}
// Soft, calm reading voice: the nicest female English voice the device has, a little slower and lower.
const VOICE_PREF = [
  /Serena.*(Premium|Enhanced)/i,
  /Kate.*(Premium|Enhanced)/i,
  /Stephanie|Martha.*(Premium|Enhanced)/i,
  /Ava.*(Premium|Enhanced)/i,
  /Zoe.*(Premium|Enhanced)/i,
  /Samantha.*(Premium|Enhanced)/i,
  /Sonia.*Natural|Libby.*Natural|Maisie.*Natural|Aria.*Natural|Jenny.*Natural|Natural.*(Sonia|Libby|Aria|Jenny)/i,
  /Google UK English Female/i,
  /Serena|Kate|Martha|Stephanie/i,
  /Moira|Karen|Tessa|Fiona/i,
  /Samantha|Ava|Allison|Susan|Zoe/i,
  /female/i,
];
function softVoice() {
  const all = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  for (const re of VOICE_PREF) {
    const v = all.find((x) => re.test(x.name));
    if (v) return v;
  }
  return all.find((v) => /en-GB|en_GB/.test(v.lang)) || all[0] || null;
}
// The welcome song "Welcome, Traveler" (Barbara's own Suno song) – one button, tap again to stop.
const WelcomeSong = { audio: null, playing: false };
function stopWelcome(gently) {
  const w = WelcomeSong;
  if (w.audio) gently ? fadeOut(w.audio) : w.audio.pause();
  w.playing = false;
}
function welcomeSong() {
  const w = WelcomeSong;
  if (w.playing) {
    stopWelcome();
    return;
  }
  if (!w.audio) {
    w.audio = new Audio("music/welcome-traveller.mp3");
    w.audio.preload = "none";
    w.audio.onended = () => (w.playing = false);
  }
  // Only ever one song at a time: stop any music-tab song first.
  try {
    if (Music.audio && !Music.audio.paused) {
      fadeOut(Music.audio);
      if ($("#nowPlaying")) $("#nowPlaying").textContent = "Paused";
    }
  } catch (e) {}
  stopFade(w.audio);
  w.audio.currentTime = 0;
  w.playing = true;
  const p = w.audio.play();
  if (p && p.catch)
    p.catch(() => {
      w.playing = false;
      toast("The song could not start – please tap again.");
    });
}
function speak(text) {
  try {
    const go = () => {
      const u = new SpeechSynthesisUtterance(
        text
          .replace(/…/g, "... ")
          .replace(/\n\s*\n/g, ". ... ")
          .replace(/\n/g, " "),
      );
      const v = softVoice();
      if (v) {
        u.voice = v;
        u.lang = v.lang;
      } else u.lang = "en-GB";
      u.rate = 0.78;
      u.pitch = 0.88;
      u.volume = 0.9;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    };
    // Phones load their voices a moment later – wait for them, otherwise a harsh default voice speaks.
    if (!speechSynthesis.getVoices().length) {
      let done = false;
      const once = () => {
        if (done) return;
        done = true;
        go();
      };
      speechSynthesis.addEventListener("voiceschanged", once, { once: true });
      setTimeout(once, 700);
    } else go();
    return true;
  } catch (e) {
    toast("Your browser cannot read aloud here.");
    return false;
  }
}
function welcomeCard(after) {
  if (!SONG2) {
    after && after();
    return;
  }
  openCard({
    th: "gold",
    deck: "The Golden Path",
    title: "Welcome, traveler",
    emb: emblem("heart"),
    html: `<div class="lyrics" style="font-size:1.12rem;text-align:center">${esc(SONG2.intro.replace(/^Welcome, traveler\.\n\n/, ""))}</div>`,
    acts: [
      ["🎵 Listen to the welcome song", () => welcomeSong(), "ghost"],
      [
        "Let the game begin ✦",
        () => {
          try {
            speechSynthesis.cancel();
          } catch (e) {}
          stopWelcome();
          closeCard();
          after && after();
        },
      ],
    ],
  });
}
function themeSong() {
  const i = Music.songs.findIndex((x) => x.theme && !x.link);
  return i;
}
function playTheme() {
  const i = themeSong();
  if (i >= 0 && $("#mMoments").checked) {
    musicPlay(i);
    return true;
  }
  return false;
}
function showHeld(after) {
  const p = cur(),
    c = DK.held.cards[draw("held")];
  S.heldCount = (S.heldCount || 0) + 1;
  openCard({
    sfx: "silence",
    th: "held",
    deck: "In between · a reminder for " + esc(p.name),
    title: "You are " + esc(c.theme.toLowerCase()),
    emb: emblem("sym", "✦"),
    html: `<p style="font-family:var(--serif);font-style:italic;font-size:1.35rem;line-height:1.35;color:#fff3cf;margin:4px 0">“${esc(c.word)}”</p><div class="prompt" style="margin-top:12px">${esc(c.affirmation)}</div>${c.task ? `<p style="margin:10px 0 0;font-size:1.02rem"><b>✦ Today:</b> ${esc(c.task)}</p>` : ""}`,
    reward: "+1 energy",
    acts: [
      [
        "I feel it ✦",
        () => {
          closeCard();
          energy(p, 1);
          log(p.name + " is reminded: you are " + c.theme.toLowerCase() + ".");
          after();
        },
      ],
    ],
  });
}
function stonesSVG(reveal) {
  return `<svg class="emb" viewBox="0 0 120 120" style="width:150px;height:110px"><defs><linearGradient id="wat${reveal ? 1 : 0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a5a9a"/><stop offset="1" stop-color="#0f2a5a"/></linearGradient><radialGradient id="sun${reveal ? 1 : 0}"><stop offset="0" stop-color="#fff6d2"/><stop offset=".5" stop-color="#f2cf6b" stop-opacity=".7"/><stop offset="1" stop-color="#f2cf6b" stop-opacity="0"/></radialGradient></defs>
  <rect x="4" y="20" width="112" height="90" rx="14" fill="url(#wat${reveal ? 1 : 0})"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${10 + i * 28} ${40 + i * 10} q8 -4 16 0" stroke="#8fc0f0" stroke-opacity=".5" fill="none"/>`).join("")}
  <ellipse cx="30" cy="96" rx="13" ry="6" fill="#c9b48a" stroke="#5a4a2a"/><ellipse cx="54" cy="80" rx="12" ry="5.5" fill="#c9b48a" stroke="#5a4a2a"/>
  ${reveal ? `<ellipse cx="36" cy="58" rx="11" ry="5" fill="#e6c463" stroke="#8a6a22"/><ellipse cx="78" cy="62" rx="11" ry="5" fill="#e6c463" stroke="#8a6a22"/><ellipse cx="96" cy="44" rx="10" ry="4.5" fill="#e6c463" stroke="#8a6a22"/>` : `<circle cx="74" cy="56" r="34" fill="url(#sun0)"/>`}
  <circle cx="98" cy="22" r="10" fill="#fff1b0"/></svg>`;
}
function steppingStones() {
  const p = cur();
  sfx("wings");
  openCard({
    sfx: "none",
    th: "loops",
    deck: "Stepping Stones in the Water",
    title: "The sunshine hides the next step",
    emb: stonesSVG(false),
    text: "You stand on a stone in the river. The water sparkles so brightly that you cannot see the next stone.",
    prompt: "Do you hurry on – or do you pause and look from another angle?",
    acts: [
      [
        "Pause & look from another angle ✦",
        () => {
          closeCard();
          sfx("silence");
          const outs = shuffle([
            ["walk2", "A stone appears just ahead – walk 2 fields."],
            ["fly3", "A whole row of stones shines up – fly 3 fields!"],
            ["toGate", "A hidden path leads straight to the next gate."],
            ["lucky", "Many stones appear – choose how far you go (1–6)."],
            ["bring", "A stone big enough for two – a companion joins you."],
            ["insight", "A new direction opens – draw an Insight Card."],
          ]).slice(0, 3);
          openCard({
            sfx: "none",
            th: "loops",
            deck: "A new angle",
            title: "Now you see new paths",
            emb: stonesSVG(true),
            text: "From another angle, three golden stones appear. Which one is calling you?",
            prompt: "Everything is possible.",
            acts: outs.map((o, k) => [
              ["◐ The stone on the left", "◉ The stone ahead", "◑ The stone on the right"][k],
              () => {
                closeCard();
                p.pearls++;
                energy(p, 1);
                log(p.name + " pauses, changes the angle and finds a new path.");
                openCard({
                  th: "loops",
                  deck: "Stepping Stones",
                  title: "A new direction",
                  emb: stonesSVG(true),
                  text: esc(o[1]),
                  reward: "+1 pearl · +1 energy for pausing",
                  acts: [
                    [
                      "Step onto it ✦",
                      () => {
                        closeCard();
                        applyMove(o[0]);
                      },
                    ],
                  ],
                });
              },
              "opt",
            ]),
          });
        },
      ],
      [
        "Step on without looking",
        () => {
          closeCard();
          moveTo(p, p.pos + 1);
          log(p.name + " steps on – one stone forward.");
          nextTurn();
        },
        "ghost",
      ],
    ],
  });
}
function portalSVG(col, icon) {
  return `<svg class="emb" viewBox="0 0 120 120"><defs><radialGradient id="pt${col.slice(1)}"><stop offset="0" stop-color="#fffbe8"/><stop offset=".35" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>
  <circle cx="60" cy="60" r="50" fill="url(#pt${col.slice(1)})"/>${[0, 1, 2].map((i) => `<ellipse cx="60" cy="60" rx="${44 - i * 10}" ry="${50 - i * 11}" fill="none" stroke="#f6d77e" stroke-width="1.4" stroke-dasharray="${6 + i * 3} ${4 + i * 2}" opacity="${0.9 - i * 0.2}"><animateTransform attributeName="transform" type="rotate" from="${i % 2 ? 360 : 0} 60 60" to="${i % 2 ? 0 : 360} 60 60" dur="${12 + i * 6}s" repeatCount="indefinite"/></ellipse>`).join("")}
  <text x="60" y="72" text-anchor="middle" font-size="34">${icon}</text></svg>`;
}
function placeChambers() {
  const m = curMap();
  const cand = [];
  for (let i = 5; i <= 38; i++) if (!"GL".includes(m[i - 1])) cand.push(i);
  const pick3 = shuffle(cand).slice(0, 3),
    kinds = shuffle(["rest", "learn", "light"]);
  S.hidden = {};
  pick3.forEach((f, i) => (S.hidden[f] = { kind: kinds[i], found: false }));
}
const CHAMBER_ICON = { rest: "🕯", learn: "📜", light: "✨" },
  CHAMBER_NAME = { rest: "Chamber of Rest", learn: "Chamber of Deep Learning", light: "Chamber of Light" };
function openChamber(pos, after) {
  const p = cur(),
    h = S.hidden[pos];
  const first = !h.found;
  h.found = true;
  sfx("sign");
  chime("gate");
  const pool = DK.chambers.cards.filter((c) => c.kind === h.kind),
    c = pool[(Math.random() * pool.length) | 0];
  const rew = {
    rest: "+3 energy · +1 pearl",
    learn: "+2 pearls · +1 Knowledge Token",
    light: "+1 pearl for you and everyone at the table",
  }[h.kind];
  openCard({
    sfx: "none",
    th: { gem: { rest: "#3a8a6a", learn: "#7d4fb3", light: "#c9952e" }[h.kind] },
    deck: (first ? "You discovered a hidden chamber!" : "A hidden chamber") + " · " + CHAMBER_NAME[h.kind],
    title: CHAMBER_ICON[h.kind] + " " + esc(c.title),
    emb: portalSVG({ rest: "#3a8a6a", learn: "#7d4fb3", light: "#e6b94a" }[h.kind], CHAMBER_ICON[h.kind]),
    text: esc(c.text),
    prompt: esc(c.q),
    timer: h.kind === "rest" ? 20 : 0,
    timerLabel: "Rest for 20 seconds",
    reward: rew,
    acts: [
      [
        "Thank you, chamber ✦",
        () => {
          closeCard();
          if (h.kind === "rest") {
            energy(p, 3);
            p.pearls++;
          } else if (h.kind === "learn") {
            p.pearls += 2;
            p.tokens++;
          } else {
            S.players.forEach((q) => q.pearls++);
            energy(p, 1);
          }
          log(p.name + (first ? " discovers " : " visits ") + "a hidden chamber: " + c.title + ".");
          after();
        },
      ],
    ],
  });
}
function showObstacle(v) {
  const p = cur(),
    o = DK.obstacles.cards[draw("obstacles")];
  S.lastObst = S.turnNo || 0;
  sfx("back");
  const trav = S.players.map((q, i) => i).filter((i) => i !== S.turn && !S.players[i].done);
  const go = (n, msg) => {
    closeCard();
    addVal(p, "Dissolution");
    if (msg) log(msg);
    S._obst = true;
    if (n > 0) walk(n);
    else {
      S.busy = false;
      S._obst = false;
      nextTurn();
    }
  };
  openCard({
    sfx: "none",
    th: { gem: "#6a5a4a" },
    deck: "An obstacle on the path",
    title: o.icon + " " + esc(o.title),
    emb: emblem("sym", o.icon),
    text: esc(o.text) + "<br><br><i>You rolled " + v + ". How do you meet this obstacle?</i>",
    html: calmBox(),
    acts: []
      .concat(
        p.shield
          ? [
              [
                "🛡 Your Guardian stands beside you – walk on",
                () => {
                  p.shield = false;
                  energy(p, 1);
                  go(v, p.name + " walks on with the Guardian past “" + o.title + "”.");
                },
                "gold",
              ],
            ]
          : !p.guardianUsed
            ? [
                [
                  "🛡 Call the Guardian (once per journey)",
                  () => {
                    p.guardianUsed = true;
                    energy(p, 2);
                    go(v, p.name + " calls the Guardian and walks on past “" + o.title + "”.");
                  },
                  "gold",
                ],
              ]
            : [],
      )
      .concat(
        (p.magic || []).length
          ? [
              [
                "🪄 Play a magic card",
                () => {
                  closeCard();
                  magicHand(
                    p,
                    () => go(v, p.name + " uses a magic card – the way opens past “" + o.title + "”."),
                    "Which magic card helps you past this obstacle?",
                    () => go(Math.ceil(v / 2), p.name + " takes another way around “" + o.title + "”."),
                  );
                },
                "gold",
              ],
            ]
          : [],
      )
      .concat(
        !p.goldShieldUsed
          ? [
              [
                "🛡 Raise your Golden Shield (once per journey)",
                () => {
                  p.goldShieldUsed = true;
                  closeCard();
                  openCard({
                    sfx: "none",
                    th: "gold",
                    deck: "A special card",
                    title: "The Golden Shield",
                    emb: SHIELD_SVG,
                    text: `<span class="lyrics" style="font-size:1.15rem">Be aware of what comes to you – thoughts, words, emotions, things. Welcome what is kind, and let the rest pass by like clouds.</span>`,
                    prompt: "I choose what I let into my heart. What do you choose not to let in today?",
                    reward: "Shielded in gold: walk " + v + " fields · +1 " + HSUN,
                    acts: [
                      [
                        "Shielded in gold ✦",
                        () => {
                          energy(p, 1);
                          chime("gate");
                          go(v, p.name + " raises the Golden Shield and walks on past “" + o.title + "”.");
                        },
                        "gold",
                      ],
                    ],
                  });
                },
                "gold",
              ],
            ]
          : [],
      )
      .concat(
        p.arch === "alchemist" && !p.alchemyUsed
          ? [
              [
                "⚗ Alchemist: turn it into light (once)",
                () => {
                  p.alchemyUsed = true;
                  p.pearls += 2;
                  go(v, p.name + " turns “" + o.title + "” into light (+2 pearls).");
                },
                "opt",
              ],
            ]
          : [],
      )
      .concat(
        S.players
          .map((q, i) => i)
          .filter(
            (i) =>
              i !== S.turn &&
              !S.players[i].done &&
              S.players[i].arch === "magician" &&
              (S.players[i].magicLeft || 0) > 0,
          )
          .map((i) => {
            const q = S.players[i];
            return [
              "🪄 " + esc(q.name) + " (Magician) brings a magic gift",
              () => {
                const g = magicObj();
                q.magicLeft--;
                q.tokens++;
                energy(p, 2);
                toast("🪄 " + g);
                go(v, q.name + " gives " + p.name + " " + g + " – and the way opens past “" + o.title + "”.");
              },
              "opt",
            ];
          }),
      )
      .concat(
        S.players
          .map((q, i) => i)
          .filter(
            (i) =>
              i !== S.turn &&
              !S.players[i].done &&
              S.players[i].arch === "guardian" &&
              (S.players[i].standLeft || 0) > 0,
          )
          .map((i) => {
            const q = S.players[i];
            return [
              "🛡 " + esc(q.name) + " (Guardian) stands beside you",
              () => {
                q.standLeft--;
                q.tokens++;
                energy(q, 1);
                energy(p, 1);
                go(v, q.name + " stands beside " + p.name + " – together past “" + o.title + "”.");
              },
              "opt",
            ];
          }),
      )
      .concat(
        [
          [
            "🗝 Find the key within",
            () => {
              closeCard();
              openCard({
                sfx: "none",
                th: { gem: "#c9952e" },
                deck: "The key within",
                title: "🗝 " + esc(o.title),
                emb: emblem("sym", "🗝"),
                text: "Every obstacle is also a teacher.",
                prompt: esc(o.key),
                reward: "Answer the question – the way opens: walk " + v + " fields · +1 pearl",
                acts: [
                  [
                    "The way opens ✦",
                    () => {
                      p.pearls++;
                      chime("gate");
                      go(v, p.name + " finds the key within and passes “" + o.title + "”.");
                    },
                  ],
                ],
              });
            },
            "opt",
          ],
        ]
          .concat(
            trav.length
              ? [
                  [
                    "🤝 Ask a companion for help",
                    () => {
                      closeCard();
                      pick("Who helps you over the obstacle?", trav, (i) => {
                        const q = S.players[i];
                        q.tokens++;
                        p.pearls++;
                        sfx("together");
                        go(v + 1, q.name + " helps " + p.name + " over “" + o.title + "” – together you walk on.");
                      });
                    },
                    "opt",
                  ],
                ]
              : [],
          )
          .concat([
            [
              "≈ Seek the flow",
              () => {
                closeCard();
                seekFlow(p, () => go(v, p.name + " flows around “" + o.title + "” like water around a stone."), {
                  text: "You don't have to fight this obstacle. Breathe. Soften. Like water around a stone, let the Golden Stream carry you on.",
                  reward: "+1 energy · walk " + v + " fields",
                });
              },
              "opt",
            ],
            [
              "↺ Take another way",
              () => go(Math.ceil(v / 2), p.name + " takes another way around “" + o.title + "”.") || (p.pearls += 2),
              "opt",
            ],
            [
              "☾ Wait and trust",
              () => {
                p.pearls++;
                energy(p, 2);
                go(0, p.name + " waits and trusts at “" + o.title + "”.");
              },
              "opt",
            ],
          ]),
      ),
  });
}
