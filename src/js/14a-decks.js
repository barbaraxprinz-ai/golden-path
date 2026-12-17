function drawDeck(deck) {
  if (deck === "teacher" && DK.teachersAround && Math.random() < 0.6) deck = "teachersAround";
  if (
    S &&
    DK.talents &&
    ["treasures", "chests", "canvas", "teacher"].includes(deck) &&
    Math.random() < (window.TAL_P || 0.3)
  )
    deck = "talents";
  if (
    S &&
    DK.onelight &&
    ["prayers", "love", "herenow", "radiate"].includes(deck) &&
    Math.random() < (window.ONE_P || 0.2)
  )
    deck = "onelight";
  if (
    S &&
    S.beyond &&
    deck !== "beyond" &&
    DK.beyond &&
    ["signs", "love", "insight", "pearls", "gratitude", "held", "herenow"].includes(deck) &&
    Math.random() < (window.BEYOND_P || 0.3)
  )
    deck = "beyond";
  if (S && DK.birds && ["animals", "signs"].includes(deck) && Math.random() < (window.BIRD_P || 0.3)) deck = "birds";
  if (
    S &&
    DK.switch &&
    ["emotions", "calmFirst", "love", "walk", "herenow", "breath"].includes(deck) &&
    Math.random() < (window.SWITCH_P || 0.2)
  )
    deck = "switch";
  if (
    S &&
    DK.family &&
    ["love", "together", "gratitude", "helping", "shine", "colors"].includes(deck) &&
    Math.random() < (window.FAMILY_P || 0.22)
  )
    deck = "family";
  if (
    S &&
    DK.flowers &&
    ["colors", "gratitude", "pearls", "love"].includes(deck) &&
    Math.random() < (window.FLOWER_P || 0.25)
  )
    deck = "flowers";
  if (S && deck === "numwis" && SACRED.length && Math.random() < (window.SACRED_P || 0.5))
    deck = "num" + SACRED[Math.floor(Math.random() * SACRED.length)].n;
  const p = cur();
  let swapped = false;
  const show = (idx) => {
    const card = DK[deck].cards[idx];
    if (DECKVAL[deck]) addVal(p, DECKVAL[deck]);
    const swap =
      p.arch === "seeker" && !swapped && !p.swapUsed
        ? [
            [
              "↻ Another card",
              () => {
                swapped = true;
                p.swapUsed = true;
                show(draw(deck));
              },
              "ghost",
            ],
          ]
        : [];
    const base = {
      th: deck === "colors" ? { col: card.hex } : deck,
      deck: DK[deck].name,
      title: esc(card.title),
      corner: deckSym(deck),
      dk: deck,
    };
    if (deck === "choice") {
      openCard({
        ...base,
        emb: emblem("sym", "⇄"),
        text: esc(card.text),
        html: songLine("choice"),
        reward: "◯ a pearl may come for a decision from the heart",
        acts: [
          [
            "A · " + esc(card.a),
            done(() => {
              maybePearl(p);
              p.choices.push(card.title + ": " + card.a);
              log(p.name + " chooses: “" + card.a + "”");
              chime("pearl");
            }),
            "opt",
          ],
          [
            "B · " + esc(card.b),
            done(() => {
              maybePearl(p);
              p.choices.push(card.title + ": " + card.b);
              log(p.name + " chooses: “" + card.b + "”");
              chime("pearl");
            }),
            "opt",
          ],
          [
            "↺ I need time – take the loop",
            () => {
              closeCard();
              takeLoop();
            },
            "ghost",
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "colors") {
      openCard({
        ...base,
        emb: emblem("color", card.hex),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "◯ a pearl may come",
        acts: [
          [
            "Shared ✓",
            done(() => {
              maybePearl(p);
              chime("pearl");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "switch") {
      const sw = `<svg class="emb swsvg" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="swg"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs><circle class="sw-glow" cx="60" cy="60" r="56" fill="url(#swg)"/><rect x="38" y="22" width="44" height="76" rx="10" fill="#fffaf0" stroke="#c9952e" stroke-width="3"/><rect x="48" y="34" width="24" height="52" rx="6" fill="#1b1712"/><g class="sw-lever"><rect x="50" y="62" width="20" height="22" rx="5" fill="#c9952e"/></g><text class="sw-off" x="60" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#7a5a14">OFF</text><text class="sw-on" x="60" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#c9952e">ON ✦</text></svg>`;
      openCard({
        ...base,
        th: "gold",
        title: `<span class="swfrom">${esc(card.from)}</span> → <span class="swto">${esc(card.to)}</span>`,
        emb: sw,
        text: `<b>Feel it.</b> ${esc(card.feel)}`,
        prompt: `<b>Switch ON.</b> ${esc(card.switch)}`,
        reward: "☀ +1 energy · ◯ a pearl may come",
        acts: [
          [
            "💡 I switch ON",
            () => {
              const e = document.querySelector(".swsvg");
              if (e) e.classList.add("on");
              sfx("tap");
              setTimeout(() => sfx("pearl"), 160);
              setTimeout(
                done(() => {
                  energy(p, 1);
                  maybePearl(p);
                  log(p.name + " switches from " + card.from + " to " + card.to + ".");
                }),
                RM() ? 0 : 900,
              );
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "family") {
      openCard({
        ...base,
        th: { gem: "#e07a5f" },
        corner2: card.icon,
        emb: `<div class="anim-emb an-hop" aria-hidden="true"><span>${card.icon}</span></div>`,
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "☀ +1 energy for everyone · laughter heals",
        acts: [
          [
            "Together ♥",
            done(() => {
              S.players.forEach((q) => (q.energy = (q.energy || 0) + 1));
              log(p.name + ": " + card.title + " – everyone +1 energy.");
              chime("pearl");
              if (!RM()) confetti(30);
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "birds") {
      openCard({
        ...base,
        th: { gem: "#6aa8d8" },
        sub: "A bird of the sky",
        corner2: card.icon,
        emb: `<div class="anim-emb an-fly" aria-hidden="true"><span>${card.icon}</span></div>`,
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "◯ a pearl may come",
        acts: [
          [
            "Thank you, " + esc(card.title),
            done(() => {
              maybePearl(p);
              log(p.name + " hears the " + card.title + ".");
              chime("pearl");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "flowers") {
      openCard({
        ...base,
        th: { gem: "#e88aa8" },
        sub: "A flower for your path",
        corner2: card.icon,
        emb: `<div class="anim-emb an-sway" aria-hidden="true"><span>${card.icon}</span></div>`,
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "◯ a pearl may come",
        acts: [
          [
            "I take it with me ✿",
            done(() => {
              maybePearl(p);
              log(p.name + " picks a " + card.title + ".");
              chime("pearl");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "animals") {
      openCard({
        ...base,
        title: esc(card.place || card.title),
        sub: "Power Animal · " + esc(card.title),
        corner2: AEMOJI[card.title] || "🐾",
        emb: animalEmb(card.title),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "The " + esc(card.title) + " walks with you · ◯ a pearl may come",
        acts: [
          [
            "Welcome, " + esc(card.title),
            done(() => {
              maybePearl(p);
              if (!p.animals.includes(card.title)) p.animals.push(card.title);
              log(p.name + " is joined by the " + card.title + ".");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "prayers") {
      momentMusic();
      openCard({
        ...base,
        sub: card.intro ? esc(card.intro) : base.sub, // a few words before the prayer
        emb: emblem("heart"),
        html: songLine("prayer"),
        text: `<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(card.text)}</span>`,
        prompt: esc(card.how),
        reward: "+2 shared light",
        acts: [
          [
            "Amen · So be it",
            done(() => {
              S.bonus += 2;
              log("A prayer is spoken: “" + card.title + "”.");
              chime("heart");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "planets") {
      openCard({
        ...base,
        th: "planet",
        corner2: planetIcon(card.title),
        sub: esc(card.sub || ""),
        emb: emblem("planet", card.title),
        text: esc(card.text),
        reward: planetText(card.effect),
        acts: [
          [
            "Bring back the wisdom ✓",
            () => {
              closeCard();
              applyPlanet(card);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "wings") {
      const mn = card.effect === "minute";
      openCard({
        sfx: "wings",
        ...base,
        sub: esc(card.sub || ""),
        emb: emblem("sym", "〰"),
        text: esc(card.text),
        prompt: card.prompt ? esc(card.prompt) : "",
        timer: mn ? 60 : 0,
        timerLabel: "Start the 1-minute hourglass",
        reward: moveText(card.effect),
        acts: [
          [
            mn ? "Wings flapped ✓" : "Spread my wings ✦",
            () => {
              closeCard();
              log(p.name + " draws Flap of Wings: “" + card.title + "”.");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "elevator") {
      openCard({
        ...base,
        th: "elevator",
        title: esc(card.title),
        sub: "Ray of Light " + card.n + " of 10 · Not faster – higher",
        emb: RAY_SVG,
        text: esc(card.text),
        prompt: "“" + esc(card.affirmation) + "”",
        reward: moveText(card.effect),
        acts: [
          [
            "Lift me up ✦",
            () => {
              closeCard();
              chime("heart");
              if (card.effect === "riseAll") S.players.forEach((q) => !q.done && energy(q, 1));
              else energy(p, 1);
              log(p.name + " is lifted by light: " + card.title + ".");
              liftedView(() => nextTurn());
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "film") {
      openCard({
        ...base,
        th: "film",
        sub: "The Film of Your Life",
        emb: emblem("sym", "🎬"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: moveText(card.effect),
        acts: [
          [
            "Action! ✦",
            () => {
              closeCard();
              log(p.name + " in the director's chair: " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "helping") {
      if (card.kind === "Helping Dreams") playRole("dream");
      openCard({
        ...base,
        th: "helping",
        sub: esc(card.kind),
        emb: emblem(
          "sym",
          {
            "Helping Hand": "✋",
            "Helping Words": "❝",
            "Helping Music": "♪",
            "Helping Symbols": "✧",
            "Helping Doors": "⌂",
            "Helping Nature": "❀",
            "Helping Challenges": "▲",
            "Helping Dreams": "☾",
          }[card.kind] || "✦",
        ),
        text: esc(card.text),
        prompt: esc(card.prompt),
        html: songLine("trust"),
        reward: moveText(card.effect),
        acts: [
          [
            "Thank you for the help ✦",
            () => {
              closeCard();
              log(p.name + " receives help: " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "comm") {
      const nb = S.players.map((q, i) => i).filter((i) => i !== S.turn);
      openCard({
        ...base,
        th: "comm",
        sub: "What is said? · What is heard? · What is needed?",
        emb: emblem("sym", "❝"),
        text: esc(card.exercise),
        prompt: esc(card.question),
        reward: "Both partners +1 Knowledge Token · +1 pearl",
        acts: [
          [
            "We communicated clearly ✦",
            () => {
              closeCard();
              if (!nb.length) {
                p.pearls++;
                p.tokens++;
                nextTurn();
                return;
              }
              pick("Who was your partner in this exercise?", nb, (i) => {
                const q = S.players[i];
                p.tokens++;
                q.tokens++;
                p.pearls++;
                q.pearls++;
                sfx("together");
                log(p.name + " and " + q.name + " practise clear communication: “" + card.title + "”.");
                nextTurn();
              });
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "canvas") {
      canvasCard(card, swap);
      return;
    }
    if (deck === "possibilities") {
      possCard(card, swap);
      return;
    }
    if (deck === "breath") {
      momentMusic();
      openCard({
        ...base,
        th: { gem: "#7ab8d8" },
        sub: "Wind · Breath · Spirit",
        emb: emblem("sym", "≋"),
        html: `<div class="breathe"><div class="bcirc"></div><div class="blab">breathe in … and out …</div></div>`,
        text: esc(card.text),
        prompt: esc(card.prompt),
        timer: 15,
        timerLabel: "15 seconds of conscious breathing",
        reward: HSUN + " +1 energy · " + moveText(card.effect),
        acts: [
          [
            "I breathed consciously ≋",
            () => {
              closeCard();
              energy(p, 1);
              log(p.name + " breathes with the wind: " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "chalice") {
      const others = S.players.map((q, i) => i).filter((i) => i !== S.turn && !S.players[i].done);
      openCard({
        ...base,
        th: { gem: "#3a8ab8" },
        sub: "Receive · Cleanse · Share",
        emb: emblem("sym", "🜄"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "Keep the balance: receive or share",
        acts: [
          [
            "🜄 I open up and receive",
            () => {
              closeCard();
              p.pearls++;
              p.recv = (p.recv || 0) + 1;
              log(p.name + " receives from the Chalice: " + card.title + ".");
              applyMove(card.effect);
            },
          ],
          [
            "♡ I share with someone",
            () => {
              closeCard();
              pick("Whom do you share your water with?", others, (i) => {
                S.players[i].pearls++;
                p.tokens++;
                p.gave = (p.gave || 0) + 1;
                chime("pearl");
                log(p.name + " shares the Chalice with " + S.players[i].name + " (+1 pearl · +1 Knowledge Token).");
                nextTurn();
              });
            },
            others.length ? "ghost" : "ghost hide",
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "guides") {
      const ic =
        { Human: "🤝", Angel: "👼", "Spirit Animal": "🦅", Dragonfly: "🪽", "Loved Ones": "♡" }[card.kind] || "🕊";
      openCard({
        ...base,
        th: { gem: "#9a7ac8" },
        sub: "Your guide: " + esc(card.kind),
        emb: emblem("sym", card.kind === "Dragonfly" ? "✧" : ic),
        html: card.kind === "Dragonfly" ? dragonflySVG() : "",
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: moveText(card.effect),
        acts: [
          [
            "Thank you, my guide ✦",
            () => {
              closeCard();
              p.guides = p.guides || [];
              if (!p.guides.includes(card.title)) p.guides.push(card.title);
              log(p.name + " is supported by " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "emotions") {
      const E = D3.emotions;
      openCard({
        ...base,
        th: { gem: "#9a60b8" },
        title: "Alchemy of Feelings",
        sub: "Transform every emotion",
        emb: emblem("sym", "❂"),
        text: `<span class="lyrics" style="font-size:1.12rem">Every feeling is welcome. <b>Accept it, acknowledge it, feel it</b> – then step forward and <b>switch ON the light within</b>.</span><br><br>Transforming energy is your own power – a gift we all carry, connecting us to the Universe.<br><br>Which feeling is here right now?`,
        acts: E.map((e) => [
          esc(e.feel),
          () => {
            closeCard();
            openCard({
              th: { gem: "#9a60b8" },
              deck: "Alchemy of Feelings",
              title: esc(e.feel) + " → " + esc(e.gift),
              emb: emblem("sym", "❂"),
              text: esc(e.text),
              prompt:
                "Accept · acknowledge · feel – breathe in the feeling, breathe out the gift, and switch ON your light.",
              timer: 10,
              reward: "+1 energy · ◯ a pearl may come",
              acts: [
                [
                  "Transformed ✦",
                  done(() => {
                    maybePearl(p);
                    energy(p, 1);
                    log(p.name + " transforms " + e.feel.toLowerCase() + " into " + e.gift.toLowerCase() + ".");
                  }),
                ],
              ],
            });
          },
          "opt",
        ]),
      });
      return;
    }
    if (deck === "living") {
      openCard({
        ...base,
        th: { gem: "#c89030" },
        sub: "Look honestly – then choose",
        emb: emblem("sym", "⟐"),
        text: `<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(card.inv)}</span>`,
        prompt: "<b>" + esc(card.refl) + "</b><br><br>" + esc(card.act),
        html: `<div class="gd-s" style="text-align:center;margin-top:6px">→ ${esc(card.line)}</div>`,
        reward: "You move because you live it – not because you drew it.",
        acts: [
          [
            "✦ I apply this now (walk 2 · +1 pearl)",
            () => {
              closeCard();
              p.pearls++;
              addVal(p, "Dedication");
              log(p.name + " applies “" + card.title + "” – and moves on.");
              applyMove("walk2");
            },
            "gold",
          ],
          [
            "I’m not ready yet – I stay",
            () => {
              closeCard();
              log(p.name + " is honest: not ready yet for “" + card.title + "”.");
              toast("✦ Honesty is also a step. Awareness comes first.");
              nextTurn();
            },
            "ghost",
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "rise") {
      openCard({
        ...base,
        th: { gem: "#e0a020" },
        title: "Where are you on the path?",
        sub: "The Golden Path is a living labyrinth",
        emb: emblem("sym", "⟡"),
        text: "Sometimes we are remembering. Sometimes integrating. Sometimes serving. Sometimes expressing and expanding. Which movement is calling you today?",
        prompt: "I trust the unfolding of my path.",
        acts: [
          [
            "R · Remembrance – reconnect with your inner truth",
            done(() => {
              maybePearl(p);
              energy(p, 1);
              log(p.name + " is in Remembrance.");
            }),
            "opt",
          ],
          [
            "I · Integration – live the wisdom you have",
            () => {
              closeCard();
              log(p.name + " is in Integration.");
              applyMove("insight");
            },
            "opt",
          ],
          [
            "S · Service – give to others (a pearl may come for everyone)",
            done(() => {
              maybeAll();
              p.tokens++;
              log(p.name + " is in Service.");
            }),
            "opt",
          ],
          [
            "E · Expression – create and expand (walk 2)",
            () => {
              closeCard();
              log(p.name + " is in Expression.");
              applyMove("walk2");
            },
            "opt",
          ],
        ],
      });
      return;
    }
    if (deck === "laws") {
      openCard({
        ...base,
        th: { gem: "#8a7a5a" },
        sub: "A Universal Law",
        emb: emblem("sym", "⚖"),
        text: `<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(card.text)}</span>`,
        prompt: esc(card.prompt),
        reward: moveText(card.effect),
        acts: [
          [
            "I take this in ✦",
            () => {
              closeCard();
              log(p.name + " draws the " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "onwords") {
      const w = card.word,
        i = w.toLowerCase().lastIndexOf("on");
      const big = esc(w.slice(0, i)) + `<b style="color:#c9952e">${esc(w.slice(i).toUpperCase())}</b>`;
      openCard({
        ...base,
        th: { gem: "#d9a520" },
        title: big,
        sub: "Switch yourself ON",
        emb: emblem("sym", "ON"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: moveText(card.effect),
        acts: [
          [
            "Switched ON ✦",
            () => {
              closeCard();
              log(p.name + " draws the word " + w + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "balance") {
      openCard({
        ...base,
        th: { gem: "#9a7ad0" },
        title: "Two Energies",
        sub: "Which way do you walk today?",
        emb: emblem("sym", "☯"),
        html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0;text-align:left;font-size:.95rem"><div class="gatedeep" style="margin:0"><div class="gd-h">🌙 Feminine way</div>Follow your inner self, calm down, embrace the impulses you receive.</div><div class="gatedeep" style="margin:0"><div class="gd-h">☀ Masculine way</div>Act, move forward with power and strength, finish what you started.</div></div>`,
        text: "There are many possibilities – and you may choose. Both ways are fine. Best of all: let both energies mingle within you. Talk and listen, act and rest, move and relax.",
        acts: [
          [
            "🌙 I listen and rest (+2 energy)",
            done(() => {
              energy(p, 2);
              log(p.name + " walks the feminine way: listening and resting.");
            }),
            "opt",
          ],
          [
            "☀ I act and move forward (walk 2)",
            () => {
              closeCard();
              log(p.name + " walks the masculine way: acting with strength.");
              applyMove("walk2");
            },
            "opt",
          ],
          [
            "☯ Both in harmony (a pearl may come for everyone)",
            done(() => {
              maybeAll();
              addVal(p, "Expression");
              log(p.name + " lets both energies flow in harmony.");
            }),
            "opt",
          ],
        ],
      });
      return;
    }
    if (deck === "wheel" || deck === "wings2") {
      const W = deck === "wheel" ? D3.wheel : D3.wings2,
        n = W.length,
        a = 360 / n,
        WN = deck === "wheel" ? "Wheel of Growth" : "Spinning Wings";
      let seg = "";
      W.forEach((w, i) => {
        const a0 = ((i * a - 90) * Math.PI) / 180,
          a1 = (((i + 1) * a - 90) * Math.PI) / 180,
          am = (((i + 0.5) * a - 90) * Math.PI) / 180;
        seg += `<path d="M100 100L${(100 + 95 * Math.cos(a0)).toFixed(1)} ${(100 + 95 * Math.sin(a0)).toFixed(1)}A95 95 0 0 1 ${(100 + 95 * Math.cos(a1)).toFixed(1)} ${(100 + 95 * Math.sin(a1)).toFixed(1)}Z" fill="${w.col}" stroke="#fff" stroke-width="2"/><text x="${(100 + 60 * Math.cos(am)).toFixed(1)}" y="${(100 + 60 * Math.sin(am) + 4).toFixed(1)}" font-size="11" font-weight="700" fill="${/^#f/i.test(w.col) ? "#3a2a06" : "#fff"}" text-anchor="middle" transform="rotate(${((i + 0.5) * a).toFixed(0)} ${(100 + 60 * Math.cos(am)).toFixed(1)} ${(100 + 60 * Math.sin(am)).toFixed(1)})">${esc(w.name)}</text>`;
      });
      const k = (Math.random() * n) | 0,
        spin = 360 * 5 + (360 - (k + 0.5) * a);
      openCard({
        ...base,
        th: { gem: deck === "wheel" ? "#c8288a" : "#2a9ac0" },
        title: WN,
        sub: deck === "wheel" ? "Growth is a cycle – go with the flow" : "Which impulse guides you?",
        emb: "",
        html: `<div class="wheelwrap" style="position:relative;width:210px;margin:6px auto"><svg id="wheelSvg" viewBox="0 0 200 200" width="210" height="210" style="transition:transform 2.6s cubic-bezier(.17,.67,.2,1);display:block">${seg}<circle cx="100" cy="100" r="97" fill="none" stroke="#fff3c4" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="100" cy="100" r="14" fill="#fffaf0" stroke="#c9952e" stroke-width="3"/><path transform="translate(100 100) scale(.4)" d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4Z" fill="#e0a82e"/></svg><div style="position:absolute;left:50%;top:-6px;transform:translateX(-50%);width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:20px solid #c9952e"></div></div>`,
        text:
          deck === "wheel"
            ? "Spiritual growth doesn’t happen in one day. It turns like a wheel: quietness, impulses, creating, overcoming – and celebrating."
            : "The wings spin: straight ahead, right, left, up – or stop and listen. Are you guided straight to your purpose, or on a little detour to learn more?",
        acts: [
          [
            deck === "wheel" ? "✇ Spin the wheel" : "〰 Spin the wings",
            () => {
              const el = $("#wheelSvg");
              if (!el || el._spun) return;
              el._spun = 1;
              sfx("dice");
              el.style.transform = `rotate(${spin}deg)`;
              setTimeout(() => {
                closeCard();
                const w = W[k];
                openCard({
                  th: { gem: w.col },
                  deck: WN,
                  title: esc(w.name),
                  emb: emblem("color", w.col),
                  text: esc(w.task),
                  reward: moveText(w.effect),
                  acts: [
                    [
                      "Done ✦",
                      () => {
                        closeCard();
                        log(p.name + " spins the " + WN + ": " + w.name + ".");
                        applyMove(w.effect);
                      },
                    ],
                  ],
                });
              }, 2800);
            },
          ],
        ],
      });
      return;
    }
    if (deck === "crystals") {
      openCard({
        ...base,
        th: { col: card.hex },
        sub: "You find a crystal",
        emb: emblem("color", card.hex),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "◇ The crystal goes in your pocket · ◯ a pearl may come",
        acts: [
          [
            "Into my pocket ◇",
            done(() => {
              maybePearl(p);
              p.crystals = p.crystals || [];
              if (!p.crystals.includes(card.title)) p.crystals.push(card.title);
              log(p.name + " finds a " + card.title + ".");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "sun") {
      openCard({
        ...base,
        th: { gem: "#f0b020" },
        sub: "Warmth · love · light – for everyone",
        emb: emblem("sym", "☀"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "☀ +1 shared light · " + moveText(card.effect),
        acts: [
          [
            "☀ Thank you, sun",
            () => {
              closeCard();
              S.bonus += 1;
              log(p.name + " receives the rays of the sun: " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "walk") {
      openCard({
        ...base,
        th: { gem: "#c89040" },
        sub: "How to walk your path",
        emb: emblem("sym", "👣"),
        text: `<span style="font-family:var(--serif);font-size:1.45rem;font-style:italic">${esc(card.text)}</span>`,
        html: card.full
          ? `<details class="rhint"><summary>✧ Read the whole text</summary><p style="white-space:pre-line;font-family:var(--serif);font-style:italic">${esc(card.full)}</p></details>`
          : "",
        prompt: esc(card.prompt),
        reward: moveText(card.effect),
        acts: [
          [
            "Step forward ✦",
            () => {
              closeCard();
              log(p.name + ": “" + card.title + "”.");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "love") {
      openCard({
        ...base,
        th: { gem: "#d86a8a" },
        sub: "Every thread of love lights up the web",
        emb: emblem("heart"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "❤ +1 shared light · " + moveText(card.effect),
        acts: [
          [
            "❤ I choose love",
            () => {
              closeCard();
              S.bonus += 1;
              S.web = (S.web || 0) + 1;
              log(p.name + " chooses love: " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "teachersAround") {
      openCard({
        ...base,
        th: { gem: "#c88a3a" },
        sub: "Everyone can be your teacher",
        emb: emblem("sym", card.icon || "✎"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "◯ a pearl may come",
        acts: [
          [
            "Thank you, teacher ✎",
            done(() => {
              maybePearl(p);
              chime("pearl");
              log(p.name + " remembers a teacher: " + card.title + ".");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "teacher") {
      openCard({
        ...base,
        th: { gem: "#c88a3a" },
        sub: "Learn · question · teach",
        emb: emblem("sym", "✎"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "A pearl may come for everyone · you +1 Knowledge Token",
        acts: [
          [
            "I shared my lesson ✎",
            done(() => {
              maybeAll();
              p.tokens++;
              chime("pearl");
              log(p.name + " becomes the teacher: " + card.title + ".");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "again") {
      openCard({
        ...base,
        th: { gem: "#5a9a6a" },
        sub: "Stop · go back · begin again",
        emb: emblem("sym", "↻"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "Every choice is allowed",
        acts: [
          [
            "↶ Walk it again (2 back · +2 pearls)",
            () => {
              closeCard();
              log(p.name + " walks the lesson again.");
              applyMove("detour");
            },
            "opt",
          ],
          [
            "◯ Stop and let it settle (+1 energy · maybe a pearl)",
            done(() => {
              maybePearl(p);
              energy(p, 1);
              log(p.name + " pauses and lets it settle.");
            }),
            "opt",
          ],
          [
            "✦ Begin again from here (maybe a pearl)",
            done(() => {
              maybePearl(p);
              log(p.name + " begins anew.");
            }),
            "opt",
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "stream") {
      openCard({
        ...base,
        th: { gem: "#d9a532" },
        sub: "Go with the guiding flow",
        emb: emblem("sym", "≈"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "≈ +1 energy · " + moveText(card.effect),
        acts: [
          [
            "I flow on ✦",
            () => {
              closeCard();
              energy(p, 1);
              log(p.name + " flows with the Golden Stream: " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "herenow") {
      openCard({
        ...base,
        th: { gem: "#5a9ac8" },
        sub: "Stay in this moment",
        emb: emblem("sym", "◉"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        timer: 10,
        timerLabel: "10 seconds of presence",
        reward: "◉ " + moveText(card.effect),
        acts: [
          [
            "I am here ✦",
            () => {
              closeCard();
              energy(p, 1);
              log(p.name + " is here and now: " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "funny") {
      openCard({
        ...base,
        th: { gem: "#e6902a" },
        sub: "Funny Moments & Happy Coincidences",
        title: card.icon + " " + esc(card.title),
        emb: `<svg class="emb" viewBox="0 0 120 120"><circle cx="60" cy="60" r="44" fill="#ffd27a33" stroke="#f6d77e" stroke-width="1.5"/><text x="60" y="78" text-anchor="middle" font-size="50">${card.icon}</text></svg>`,
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "😊 " + moveText(card.effect),
        acts: [
          [
            "Ha! Life is wonderful ✦",
            () => {
              closeCard();
              sfx("sign");
              log(p.name + " – " + card.title + " " + card.icon);
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "radiate") {
      openCard({
        ...base,
        th: "radiate",
        title: esc(card.title).replace(/\n/g, "<br>"),
        sub: esc(card.quality),
        emb: emblem("sym", "☼"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        html:
          `<p style="font-family:var(--serif);font-style:italic;font-size:1.15rem;color:#fff1b0">“${esc(card.affirmation)}”</p>` +
          songLine("radiate"),
        reward: "Your light lifts everyone · a pearl may come for all · you +1 energy",
        acts: [
          [
            "I radiate my light ☼",
            done(() => {
              maybeAll();
              energy(p, 1);
              p.shine = (p.shine || 0) + 1;
              chime("heart");
              log(
                p.name +
                  " radiates " +
                  (card.quality || card.title.replace(/\n/g, " · ")) +
                  " – everyone receives light.",
              );
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (/^num\d+$/.test(deck)) {
      const n = DK[deck].n;
      openCard({
        ...base,
        th: { gem: DK[deck].color },
        sub: "The number " + n,
        emb: emblem("sym", String(n)),
        text: `<span class="lyrics" style="font-size:1.25rem;line-height:1.45">${esc(card.text)}</span>`,
        prompt: esc(card.prompt),
        reward: "+1 energy · ◯ a pearl may come",
        acts: [
          [
            "✦ I feel the " + n,
            done(() => {
              maybePearl(p);
              energy(p, 1);
              log(p.name + " receives the light of the number " + n + ": " + card.title + ".");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "numwis") {
      openCard({
        ...base,
        th: "numwis",
        title: esc(card.n + " · " + card.planet),
        sub: esc(card.keywords),
        emb: numSVG(card.n, card.planet),
        text: esc(card.text),
        html: card.line ? `<p class="numline">✦ ${esc(card.line)} ✦</p>` : "",
        prompt: esc(card.prompt),
        reward: moveText(card.effect),
        acts: [
          [
            "I understand the number " + card.n + " ✦",
            () => {
              closeCard();
              log(p.name + " learns the wisdom of " + card.n + " – " + card.planet + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "talents") {
      openCard({
        ...base,
        th: { gem: "#4aa8c0" },
        deck: "Hidden Talents",
        title: card.icon + " " + esc(card.title),
        emb: emblem("sym", "💎"),
        text: `<span class="lyrics" style="font-size:1.25rem;line-height:1.45">${esc(card.text)}</span>`,
        prompt: esc(card.prompt),
        reward: "+1 " + HSUN + " · ◯ a pearl may come",
        acts: [
          [
            "I discovered something ✦",
            done(() => {
              energy(p, 1);
              maybePearl(p);
              log(p.name + " discovers a hidden talent: “" + card.title + "”.");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "onelight") {
      openCard({
        ...base,
        th: { gem: "#e8c46a" },
        deck: "One Light, Many Paths",
        title: card.icon + " " + esc(card.title),
        emb: emblem("sym", "🌟"),
        text: `<span class="lyrics" style="font-size:1.3rem;line-height:1.45">${esc(card.text)}</span>`,
        html: `<p style="margin:10px 0 0;font-size:1.02rem"><b>✦ Today:</b> ${esc(card.task)}</p>`,
        reward: "+1 " + HSUN,
        acts: [
          [
            "I carry it with me ✦",
            done(() => {
              energy(p, 1);
              maybePearl(p);
              log(p.name + " receives a wisdom shared by many paths: “" + card.title + "”.");
            }),
          ],
        ],
      });
      return;
    }
    if (deck === "rooms") {
      const R = shuffle(DK.rooms.cards).slice(0, 3);
      openCard({
        ...base,
        th: { gem: "#e07ab0" },
        deck: "Fields of choice · choose your way",
        title: "🎨 Rooms of Imagination",
        emb: `<div class="ppbig">🎪</div>`,
        text: `<span class="lyrics" style="font-size:1.15rem">Life is an invitation to explore. To create.<br>Three doors open on the adventure playground – which one do you choose?</span>`,
        acts: R.map((r) => [
          r.icon + " " + r.name,
          () => {
            closeCard();
            openCard({
              ...base,
              th: { gem: "#e07ab0" },
              deck: "Rooms of Imagination",
              title: r.icon + " " + esc(r.name),
              emb: `<div class="ppbig">${r.icon}</div>`,
              text: `<span class="lyrics" style="font-size:1.15rem">${esc(r.text)}</span>`,
              prompt: esc(r.prompt),
              timer: r.timer || 0,
              timerLabel: "One minute of imagination",
              reward: "+1 " + HSUN + " · ◯ a pearl may come",
              acts: [
                [
                  "I played ✦",
                  done(() => {
                    energy(p, 1);
                    maybePearl(p);
                    log(p.name + " visits " + r.name + ".");
                  }),
                ],
              ],
            });
          },
          "opt",
        ]),
      });
      return;
    }
    if (deck === "beyond") {
      window._cmfDone = done(() => {
        energy(p, 1);
        maybePearl(p);
        log(p.name + " writes a comfort card: “" + card.title + "”.");
      });
      const song = Music.songs.findIndex((x) => x.name === "Connected Beyond");
      openCard({
        ...base,
        th: { gem: "#9ab8e0" },
        deck: "Transiti-ON · Connected Beyond",
        title: card.icon + " " + esc(card.title),
        emb: emblem("sym", "🕊"),
        text: `<span class="lyrics" style="font-size:1.2rem;line-height:1.5">${esc(card.text)}</span>`,
        prompt: esc(card.prompt),
        timer: card.timer || 0,
        timerLabel: "A quiet moment of connection",
        html:
          (card.comfort
            ? `<button class="btn ghost small" onclick="comfortCard(1)">🤍 Write a comfort card</button> `
            : "") +
          (song >= 0 && card.timer && !(Music.audio && !Music.audio.paused)
            ? `<button class="btn ghost small" onclick="musicPlay(${song})">♪ Play “Connected Beyond” for this quiet moment</button>`
            : "") +
          `<p class="hint" style="margin-top:8px;font-size:.85rem">Grief needs space and time. If this feels heavy, take a breath, pass gently – and talk to someone you trust.</p>`,
        reward: "Love connects · +1 " + HSUN,
        acts: [
          [
            "Shared with love 🕊",
            done(() => {
              energy(p, 1);
              maybePearl(p);
              log(p.name + " shares a moment of connection: “" + card.title + "”.");
            }),
          ],
          [
            "Pass gently ♡",
            done(() => {
              log(p.name + " passes gently.");
            }),
            "ghost",
          ],
        ],
      });
      return;
    }
    if (deck === "riddles") {
      const rid = card.kind === "riddle";
      const det = (l, t) => `<details class="rhint"><summary>${l}</summary><p>${esc(t)}</p></details>`;
      openCard({
        ...base,
        th: { gem: "#8a6ad0" },
        sub: rid ? "A locked door · solve it together" : "A team challenge · open the door together",
        title: card.icon + " " + esc(card.title),
        emb: emblem("sym", "🔐"),
        text: `<span style="font-family:var(--serif);font-size:1.3rem">${esc(card.text)}</span>`,
        html: rid
          ? det("💡 Hint 1", card.hint1) + det("💡 Hint 2", card.hint2) + det("🗝 Show the answer", card.answer)
          : det("💡 A little tip", card.hint1),
        timer: rid ? 120 : 0,
        timerLabel: "Two minutes to open the door",
        reward: "Solved together: everyone +1 pearl",
        acts: [
          [
            rid ? "We solved it together 🔑" : "We did it together 🔑",
            done(() => {
              S.players.forEach((q) => q.pearls++);
              energy(p, 1);
              sfx("together");
              chime("pearl");
              confetti();
              log("Together the circle opens a riddle door: " + card.title + ".");
            }),
          ],
          [
            rid ? "We peeked – the door still opens ✦" : "We tried with love ✦",
            done(() => {
              maybeAll();
              log("The riddle door opens with a smile: " + card.title + ".");
            }),
            "ghost",
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "lightenergy") {
      openCard({
        ...base,
        th: { gem: "#e0a82e" },
        sub: "A question of light",
        title: card.icon + " " + esc(card.title),
        emb: emblem("sym", "⚡"),
        text: `<span style="font-family:var(--serif);font-size:1.3rem">${esc(card.text)}</span>`,
        html: '<p style="font-size:.85rem;opacity:.8">Everything is energy – even you. Light you cannot see is still light.</p>',
        reward: "+1 energy",
        acts: [
          [
            "Shared ⚡",
            done(() => {
              energy(p, 1);
              sfx("pearl");
              log(p.name + " shares a light question: " + card.title + ".");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "recharge") {
      openCard({
        ...base,
        th: "recharge",
        sub: "Recharge Station",
        emb: HSUN.replace('class="hsun"', 'class="emb hsunbig"'),
        text: esc(card.text),
        prompt: "How do I charge my own battery in this moment? What do I need to re-charge or re-balance?",
        reward: S.level === 1 ? "+2 energy" : "+2 energy · ✨ a magic card",
        acts: [
          [
            "Recharged " + HSUN,
            done(() => {
              energy(p, 2);
              sfx("pearl");
              log(p.name + " recharges: " + card.title + ".");
              giveMagic(p);
            }),
          ],
          [
            "Let the whole circle recharge with me",
            done(() => {
              S.players.forEach((q) => energy(q, 1));
              energy(p, 1);
              sfx("together");
              log("Everyone recharges together: " + card.title + ".");
            }),
            "ghost",
          ],
        ],
      });
      return;
    }
    if (deck === "chests") {
      openChest(card, swap);
      return;
    }
    if (deck === "moments") {
      const up = card.mood === "Up";
      openCard({
        ...base,
        th: "moments",
        sub: up ? "☀ An up of life" : "☁ A down of life",
        emb: emblem("sym", up ? "☀" : "☁"),
        text: esc(card.situation),
        html: `<div class="dot"><div class="dt">✦ How to transform it</div><p>${esc(card.tool)}</p><div class="dt" style="margin-top:8px">✦ The support that appeared</div><div class="dq">${esc(card.help)}</div></div>`,
        prompt: up
          ? "When did you feel like this? Share it!"
          : "When did you go through something similar – and what helped you?",
        reward: moveText(card.effect),
        acts: [
          [
            "There is always support ✦",
            () => {
              closeCard();
              log(p.name + " walks through a moment of life: “" + card.title + "”.");
              energy(p, up ? 1 : -1);
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "bridge") playRole("bridge");
    if (deck === "gratitude" || deck === "shine") playRole("gratitude");
    if (deck === "bridge" || deck === "treasures") {
      openCard({
        ...base,
        sub: deck === "bridge" ? "Here & There" : "A treasure for you",
        emb: emblem("sym", deck === "bridge" ? "☽" : "✦"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: moveText(card.effect),
        acts: [
          [
            deck === "bridge" ? "I feel the connection ✦" : "I take the treasure ✦",
            () => {
              closeCard();
              log(p.name + " – " + card.title + ".");
              applyMove(card.effect);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "shine") {
      openCard({
        ...base,
        sub: "High Vibration",
        emb: emblem("sym", "☀"),
        text: esc(card.text),
        html: songLine("gratitude"),
        prompt: esc(card.prompt),
        reward: "Gratitude Circle · a pearl may come for everyone",
        acts: [
          [
            "We shared our gratitude ✓",
            done(() => {
              maybeAll();
              chime("heart");
              log("High Vibration “" + card.title + "” – a circle of gratitude.");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "extraSenses") {
      openCard({
        ...base,
        th: { gem: "#9f7fd8" },
        sub: "We are more than five senses",
        emb: emblem("sym", card.icon || "👁"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        html: `<p class="hint" style="font-style:italic">✦ Trust the very first thing that comes into your mind – a word, a name, a person, a picture.</p>`,
        reward: "◯ a pearl may come",
        acts: [
          [
            "I noticed ✓",
            done(() => {
              maybePearl(p);
              chime("pearl");
              log(p.name + " explores an extra sense: " + card.title + ".");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "carOfLife") {
      openCard({
        ...base,
        sub: "A driving school for the soul",
        emb: emblem("sym", "🚗"),
        text: esc(card.text),
        prompt: esc(card.prompt),
        reward: "+1 energy",
        acts: [
          [
            "Drive ON ✓",
            done(() => {
              energy(p, 1);
              log(p.name + " – The Car of Life: “" + card.title + "”.");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "empathy") {
      const solo = S.players.filter((q) => !q.done).length < 2;
      const txt = (solo ? card.solo : card.text).replace(/\{name\}/g, p.name);
      openCard({
        ...base,
        sub: solo ? "for you" : "feel with each other",
        emb: emblem("sym", "❣"),
        text: esc(txt),
        reward: solo ? "+1 pearl" : "Everyone +1 pearl",
        acts: [
          [
            solo ? "Felt ✓" : "Felt together ✓",
            done(() => {
              (solo ? [p] : S.players).forEach((q) => q.pearls++);
              chime("pearl");
              log(p.name + " – Heart to Heart: “" + card.title + "”.");
            }),
          ],
        ].concat(swap),
      });
      return;
    }
    if (deck === "together") {
      openCard({
        ...base,
        sub: "for the whole circle",
        emb: emblem("sym", "∞"),
        text: esc(card.text),
        reward: effectText(card.effect),
        acts: [
          [
            "Done together ✓",
            () => {
              closeCard();
              applyEffect(card);
            },
          ],
        ].concat(swap),
      });
      return;
    }
    // insight / pearls
    if (deck === "gratitude")
      window._cmfDone = done(() => {
        maybePearl(p);
        log(p.name + " sends a thank-you card.");
      });
    openCard({
      ...base,
      emb: deck === "pearls" ? emblem("pearl") : emblem("sym", "✧"),
      text: esc(card.text),
      prompt: card.prompt ? esc(card.prompt) : "",
      reward: "◯ a pearl may come",
      html:
        deck === "gratitude"
          ? `<button class="btn ghost small" onclick="comfortCard(1,'thanks')">💛 Send a thank-you card</button>`
          : "",
      acts: [
        [
          "Shared ✓",
          done(() => {
            maybePearl(p);
            chime("pearl");
            log(p.name + " shares: “" + card.title + "”.");
          }),
        ],
      ].concat(swap),
    });
  };
  // Free choice (from the second stage on): two cards wait – the traveller chooses the one that calls.
  const i1 = draw(deck);
  const pile = S.piles[deck] || [];
  if (
    (S.level || 3) > 1 &&
    !learning() &&
    pile.length &&
    DK[deck].cards.length >= 3 &&
    !["choice", "chests", "journeys", "wheel", "wings2", "balance", "rise", "emotions"].includes(deck)
  ) {
    const i2 = pile.pop();
    const pickOne = (a, b) => () => {
      closeCard();
      pile.unshift(b); // the other card waits at the bottom of the pile
      show(a);
    };
    openCard({
      th: deck === "colors" ? { col: DK[deck].cards[i1].hex } : deck,
      dkc: DK[deck].color,
      deck: DK[deck].name,
      title: "Two cards wait for you",
      sub: "Which one calls you?",
      corner: deckSym(deck),
      emb: newNote("choose", "two cards to choose from") || emblem("sym", "⇄"),
      text: "Take one breath. Then choose the card that speaks to your heart.",
      acts: [
        ["✦ " + esc(DK[deck].cards[i1].title), pickOne(i1, i2), "opt"],
        ["✦ " + esc(DK[deck].cards[i2].title), pickOne(i2, i1), "opt"],
      ],
    });
    return;
  }
  show(i1);
}
