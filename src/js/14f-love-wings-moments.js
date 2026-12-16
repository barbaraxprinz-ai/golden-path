function loveMenu(tr) {
  const p = cur();
  openCard({
    th: { gem: "#d86a8a" },
    deck: "The Web of Love",
    title: "Send love",
    emb: emblem("heart"),
    text: "Love and light flow through the web that connects us all – and every thread lights up the more love you send from your heart.",
    acts: [
      [
        "🤗 Heart hug",
        () => {
          closeCard();
          pick("Whom do you give a heart hug? (The centres of your hearts become one.)", tr, (i) => {
            S.helpedThisTurn.love = 1;
            energy(p, 1);
            energy(S.players[i], 1);
            p.tokens++;
            S.web = (S.web || 0) + 1;
            sfx("together");
            log(p.name + " and " + S.players[i].name + " share a heart hug (+1 energy each).");
            refresh();
          });
        },
        "opt",
      ],
      [
        "✦ Send a blessing to everyone",
        () => {
          closeCard();
          S.helpedThisTurn.love = 1;
          S.bonus += 1;
          p.tokens++;
          S.web = (S.web || 0) + 1;
          chime("heart");
          log(p.name + " sends a blessing to everyone.");
          toast("✦ Speak your blessing now – then roll.");
          refresh();
        },
        "opt",
      ],
      [
        "✦ Inspire someone with a word",
        () => {
          closeCard();
          pick("Whom do you inspire with a word or an answer?", tr, (i) => {
            S.helpedThisTurn.love = 1;
            S.players[i].pearls++;
            p.tokens++;
            S.web = (S.web || 0) + 1;
            chime("pearl");
            log(p.name + " inspires " + S.players[i].name + " (+1 pearl · +1 Knowledge Token).");
            toast("✦ Share your words now – then roll.");
            refresh();
          });
        },
        "opt",
      ],
      [
        "🕊 I forgive",
        () => {
          closeCard();
          S.helpedThisTurn.love = 1;
          energy(p, 2);
          S.web = (S.web || 0) + 1;
          openCard({
            th: { gem: "#d86a8a" },
            deck: "Forgiveness",
            title: "One thread mended",
            emb: emblem("heart"),
            text: "When we hurt someone, we hurt ourselves – we are one. Forgiving frees you first. Think of someone, breathe, and let a little of the weight go.",
            timer: 20,
            reward: HSUN + " +2 energy",
            acts: [
              [
                "I let it go ✦",
                () => {
                  closeCard();
                  log(p.name + " forgives – a thread in the quilt is mended.");
                  refresh();
                },
              ],
            ],
          });
        },
        "opt",
      ],
      ["Not now", closeCard, "ghost"],
    ],
  });
}
function stepOut() {
  const p = cur();
  openCard({
    th: "planet",
    deck: "Step out of the game",
    title: "A pit stop among the stars",
    emb: emblem("sym", "✧"),
    text: "Time is only a rule of the board game. Step out for a few minutes: close your eyes, visit a planet or a shining star, breathe deeply and feel cleansed. Then choose with your free will.",
    timer: 60,
    timerLabel: "A minute among the stars",
    prompt: "Once per journey.",
    acts: [
      [
        "✧ Discover something – and tell about it",
        () => {
          closeCard();
          p.steppedOut = true;
          S.players.forEach((q) => q.pearls++);
          addVal(p, "Transition");
          log(p.name + " visits the stars and tells everyone what was discovered (everyone +1 pearl).");
          toast("✦ Tell the circle what you discovered among the stars.");
          S.rolled = 0;
          nextTurn();
        },
        "opt",
      ],
      [
        "🕊 Stay in heaven – become a winged messenger",
        () => {
          closeCard();
          openCard({
            th: "gold",
            deck: "Exit point",
            title: "A winged messenger",
            emb: emblem("heart"),
            text: "You may leave the path here and stay in heaven as a helper of light – an angel for the others. From now on you send light to those still walking. (Good when someone needs to leave the game early.)",
            acts: [
              [
                "Yes, I become a messenger of light",
                () => {
                  closeCard();
                  p.steppedOut = true;
                  p.done = true;
                  p.star = true;
                  addVal(p, "Transition");
                  log(p.name + " stays in heaven as a winged messenger of light.");
                  S.rolled = 0;
                  nextTurn();
                },
              ],
              ["No, I stay on the path", closeCard, "ghost"],
            ],
          });
        },
        "opt",
      ],
      [
        "I'm ready to jump back in ✦",
        () => {
          closeCard();
          const opts = [];
          for (let f = Math.max(1, p.pos - 2); f <= Math.min(N, p.pos + 3); f++) opts.push(f);
          openCard({
            th: "planet",
            deck: "Free will",
            title: "Where do you jump back in?",
            emb: emblem("sym", "✧"),
            text: "Choose your field. Every place on the path has something to give you.",
            acts: opts.map((f) => [
              (f === p.pos ? "Right here · " : "") + "Field " + f + " · " + (T[curMap()[f - 1]] || {}).name,
              () => {
                closeCard();
                p.steppedOut = true;
                energy(p, 2);
                addVal(p, "Transition");
                moveTo(p, f);
                S.rolled = 0;
                log(p.name + " steps out among the stars and jumps back in at field " + f + ".");
                S.busy = false;
                resolve(f);
              },
              "opt",
            ]),
          });
        },
      ],
      ["Not now", closeCard, "ghost"],
    ],
  });
}
function calmBox() {
  const c = D3.calmFirst;
  return c ? `<div class="gatedeep"><div class="gd-h">☾ ${esc(c.title)}</div>${esc(c.text)}</div>` : "";
}
function angelSign(p) {
  const A = D3.angelSigns || [];
  if (!A.length) return;
  const a = A[(Math.random() * A.length) | 0];
  chime("pearl");
  openCard({
    sfx: "none",
    th: { gem: "#c8b8f0" },
    deck: "A sign that support is near",
    title: esc(a.title),
    emb: emblem("sym", a.icon),
    text: `<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(a.text)}</span>`,
    prompt: "Angels answer when we keep in contact and ask. Watch for this sign in your life today.",
    reward: "+1 energy",
    acts: [
      [
        "Thank you, angels ✦",
        () => {
          closeCard();
          energy(p, 1);
          log(p.name + " receives a sign: " + a.title + ".");
          refresh();
        },
      ],
    ],
  });
}
function bigWings(p) {
  S.wingsTurn = S.turnNo || 0;
  refresh();
  chime("gate");
  openCard({
    th: { gem: "#2bb3b1" },
    deck: "Big Flap of Wings",
    title: "What does your heart choose?",
    sub: "Your angels keep you moving – and connected to your team",
    emb: emblem("sym", "🪽"),
    text: "Raise your own energy. You are your own alchemist – you can transform your situation in an instant. Choose: an action, a moment of gratitude – or time just for you. Every choice is right.",
    acts: [
      [
        "🪽 An action card",
        () => {
          closeCard();
          wingsAction(p);
        },
        "opt",
      ],
      [
        "♡ A moment of gratitude",
        () => {
          closeCard();
          gratMoment(p);
        },
        "opt",
      ],
      [
        "🕊 Me-time",
        () => {
          closeCard();
          meTime(p);
        },
        "opt",
      ],
      ["Not now", closeCard, "ghost"],
    ],
  });
}
function wingsAction(p) {
  const L = D3.bigWings;
  S._bwi = ((S._bwi == null ? (Math.random() * L.length) | 0 : S._bwi) + 7) % L.length;
  const t = L[S._bwi];
  openCard({
    th: { gem: "#2bb3b1" },
    deck: "Big Flap of Wings · action card",
    title: "Spread your wings",
    sub: "Ask your angels to keep you moving",
    emb: emblem("sym", "🪽"),
    text: esc(t),
    reward: "+1 pearl · +1 energy",
    acts: [
      [
        "Done – thank you, angels ✓",
        () => {
          closeCard();
          p.pearls++;
          energy(p, 1);
          chime("pearl");
          log(p.name + " spreads their wings: " + t);
          refresh();
        },
      ],
      [
        "🕊 I choose me-time instead",
        () => {
          closeCard();
          meTime(p);
        },
        "ghost",
      ],
    ],
  });
}
function gratMoment(p) {
  const c = DK.gratitude.cards[draw("gratitude")];
  openCard({
    th: "pearls",
    deck: "A moment of gratitude",
    title: esc(c.title),
    emb: emblem("sym", "♡"),
    text: esc(c.text),
    prompt: esc(c.prompt || ""),
    reward: "+1 pearl",
    acts: [
      [
        "Thank you ♡",
        () => {
          closeCard();
          p.pearls++;
          chime("pearl");
          log(p.name + " feels grateful: " + c.title + ".");
          refresh();
        },
      ],
    ],
  });
}
function meTime(p) {
  openCard({
    th: "pearls",
    deck: "Me-time",
    title: "Time just for you",
    emb: emblem("sym", "🕊"),
    text: "A pause is not laziness. It is the moment the light can work in you. Breathe, stretch, have a sip of tea – the others wait with love.",
    prompt: D3.upliftVibes ? esc(D3.upliftVibes[(Math.random() * D3.upliftVibes.length) | 0]) : "",
    timer: 60,
    reward: "+1 energy",
    acts: [
      [
        "I took my time ✓",
        () => {
          closeCard();
          energy(p, 1);
          log(p.name + " takes some me-time.");
          refresh();
        },
      ],
    ],
  });
}
function teachCircle(p) {
  S.helpedThisTurn.teach = 1;
  const c = DK.teacher.cards[draw("teacher")];
  openCard({
    th: { gem: "#c8507a" },
    deck: "The Teacher",
    corner: "A",
    title: "📖 " + esc(c.title),
    emb: "",
    html: `<div style="width:120px;margin:0 auto">${personSVG("teacher", LIGHT ? "story" : "light")}</div>`,
    text: esc(c.text),
    prompt: esc(c.prompt || ""),
    reward: "Everyone who answers: +1 pearl · +1 Knowledge Token for " + esc(p.name),
    acts: [
      [
        "Everyone answered ✦",
        () => {
          closeCard();
          S.players.forEach((q) => {
            if (q !== p) q.pearls++;
          });
          p.tokens++;
          sfx("together");
          log(p.name + " (Teacher) shares wisdom – everyone who answers receives a pearl.");
          refresh();
        },
        "gold",
      ],
      [
        "Not now",
        () => {
          S.helpedThisTurn.teach = 0;
          closeCard();
        },
        "ghost",
      ],
    ],
  });
}
function playMoment(p) {
  S.helpedThisTurn.play = 1;
  const m = D3.playMoments || ["Laugh together for ten seconds!"];
  const t = m[Math.floor(Math.random() * m.length)];
  openCard({
    th: { gem: "#f0a020" },
    deck: "The Playful Child",
    corner: "A",
    title: "🎈 Let's play!",
    emb: "",
    html: `<div style="width:120px;margin:0 auto">${personSVG("child", LIGHT ? "story" : "light")}</div><div class="lyrics" style="font-size:1.2rem">${esc(t)}</div>`,
    prompt: "Life is a game – play it with love.",
    reward: "Everyone +1 energy · +1 Knowledge Token for " + esc(p.name),
    acts: [
      [
        "We played! 🎈",
        () => {
          closeCard();
          S.players.forEach((q) => energy(q, 1));
          p.tokens++;
          sfx("together");
          chime("pearl");
          log(p.name + " (Playful Child) invites everyone to play.");
          refresh();
        },
        "gold",
      ],
      [
        "Not now",
        () => {
          S.helpedThisTurn.play = 0;
          closeCard();
        },
        "ghost",
      ],
    ],
  });
}
const SHIELD_SVG = `<svg class="emb shield-glow" viewBox="0 0 120 130" style="width:150px;height:162px;filter:drop-shadow(0 0 16px rgba(242,207,107,.75))"><defs><linearGradient id="shg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#f2cf6b"/><stop offset="1" stop-color="#b8861e"/></linearGradient><radialGradient id="shi" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#fbe9b4"/></radialGradient><radialGradient id="shp" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f4eee6"/><stop offset="1" stop-color="#cfc3b4"/></radialGradient></defs>
<path d="M60 4 L108 20 Q110 74 60 126 Q10 74 12 20 Z" fill="url(#shg)" stroke="#8a6414" stroke-width="2"/>
<path d="M60 12 L100 25 Q101 70 60 116 Q19 70 20 25 Z" fill="url(#shi)" stroke="#c9952e" stroke-width="1.2"/>
<path d="M60 112 C46 102 74 96 60 88 C47 81 72 76 60 70" fill="none" stroke="#c9952e" stroke-width="5" stroke-linecap="round" opacity=".35"/>
<path d="M60 112 C46 102 74 96 60 88 C47 81 72 76 60 70" fill="none" stroke="#e8b83a" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 4.5"/>
<path d="M43 46 Q43 64 60 66 Q77 64 77 46 Z" fill="url(#shg)" stroke="#8a6414" stroke-width="1.2"/>
<path d="M57 66 L57 71 Q52 72 50 75 L70 75 Q68 72 63 71 L63 66 Z" fill="url(#shg)" stroke="#8a6414" stroke-width="1"/>
<path d="M60 60 C52 54 54 48 57.5 49 C59 49.5 60 51 60 52 C60 51 61 49.5 62.5 49 C66 48 68 54 60 60 Z" fill="#e0465a" opacity=".85"/>
<ellipse cx="60" cy="46" rx="17" ry="3" fill="#fff6d6" stroke="#8a6414" stroke-width=".8"/>
<circle cx="45" cy="33" r="4.6" fill="url(#shp)" stroke="#bfae98" stroke-width=".6"/><circle cx="60" cy="27" r="5.2" fill="url(#shp)" stroke="#bfae98" stroke-width=".6"/><circle cx="75" cy="33" r="4.6" fill="url(#shp)" stroke="#bfae98" stroke-width=".6"/>
<path d="M60 18 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2Z" fill="#fff" opacity=".9"/></svg>`;
const MAGIC_OBJ = [
  "a silver key – a door opens",
  "a feather – lightness returns",
  "a small mirror – see your own strength",
  "a star stone – your light is still there",
  "a drop from the golden stream – life flows through you",
  "a little map – the next step becomes clear",
  "a seed – something new can grow",
  "a tiny bell – wake up, you are guided",
  "a crystal – clarity comes",
  "a warm blanket – rest, you are held",
  "a compass – your heart knows the way",
  "a candle – one small light is enough",
];
function magicObj() {
  return MAGIC_OBJ[Math.floor(Math.random() * MAGIC_OBJ.length)];
}
function magicGift(p, q) {
  const g = magicObj();
  S.helpedThisTurn.magic = 1;
  p.magicLeft--;
  p.tokens++;
  energy(q, 2);
  sfx("together");
  log(p.name + " (Magician) gives " + q.name + " " + g + ".");
  openCard({
    th: { gem: "#3a4aa8" },
    deck: "The Magician",
    corner: "A",
    title: "A magic gift",
    emb: "",
    html: `<div style="width:130px;margin:0 auto">${personSVG("magician", LIGHT ? "story" : "light")}</div><div class="lyrics" style="font-size:1.15rem">${esc(q.name)} receives ${esc(g)}.</div>`,
    prompt: "Even in a crisis, help can come in an unexpected form. What small gift would help you right now?",
    reward: "+2 " + HSUN + " energy for " + esc(q.name) + " · +1 Knowledge Token",
    acts: [
      [
        "Thank you ✦",
        () => {
          closeCard();
          refresh();
        },
        "gold",
      ],
    ],
  });
}
function guardianCard(p) {
  const st = LIGHT ? "story" : "light";
  openCard({
    th: { gem: "#2a8a9a" },
    deck: "Once per journey",
    corner: "A",
    title: "The Guardian",
    emb: "",
    html: `<div style="width:150px;margin:0 auto">${personSVG("guardian", st)}</div><div class="lyrics" style="font-size:1.15rem">“You are not alone in this. I stand beside you.”</div>`,
    text: "Call the Guardian whenever times feel hard. You receive +2 energy – and when the next obstacle comes, the Guardian stands beside you and you walk on.",
    acts: [
      [
        "🛡 Call the Guardian",
        () => {
          closeCard();
          p.guardianUsed = true;
          p.shield = true;
          energy(p, 2);
          sfx("together");
          log(p.name + " calls the Guardian – held and protected.");
          toast("🛡 The Guardian stands beside " + p.name + ".");
          refresh();
        },
        "gold",
      ],
      ["Not now", closeCard, "ghost"],
    ],
  });
}
