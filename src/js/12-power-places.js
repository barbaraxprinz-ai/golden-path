/* ===================== BEAM-ON · POWER PLACES & SPECIAL OCCASI-ONS ===================== */
const POWER = [
  {
    id: "island",
    icon: "🏝",
    on: "Vacati-ON",
    name: "The Island of Stillness",
    text: "Waves come and go. Breathe in with the wave, breathe out with the wave – and let everything go.",
    q: "What can you let go of today?",
    deep: "Who are you when you no longer need to do anything?",
    col: "#3aa8c8",
  },
  {
    id: "lake",
    icon: "🛶",
    on: "Reflecti-ON",
    name: "The Silver Lake",
    text: "You row out onto the silver lake. Place one worry on the water and watch it drift away.",
    q: "Which worry do you place on the water?",
    deep: "If your soul could look at your life like a reflection in still water – what would it see?",
    col: "#7a9ac8",
  },
  {
    id: "cave",
    icon: "🕯",
    on: "Meditati-ON",
    name: "The Crystal Cave",
    text: "Deep inside the earth, crystals glow in the dark. Whisper a wish into the cave – and listen as the echo carries it back to you.",
    q: "What is your wish?",
    deep: "What does your inner voice know that your mind does not yet want to hear?",
    col: "#8a6ad0",
  },
  {
    id: "mountain",
    icon: "⛰",
    on: "Elevati-ON",
    name: "The Mountain of Vision",
    text: "From the summit you see the whole labyrinth below you. From up here, every turn makes sense.",
    q: "Seen from above – what really matters?",
    deep: "Which experience in your life looked like a detour, but was really part of your path?",
    col: "#8a8a9a",
  },
  {
    id: "hill",
    icon: "🌿",
    on: "Relaxati-ON",
    name: "The Green Hill",
    text: "Lie down in the soft grass and watch the clouds drift by. Nothing to do, nowhere to go.",
    q: "Which shape do you see in the clouds?",
    deep: "What would change if you trusted that life is carrying you?",
    col: "#5aae5a",
  },
  {
    id: "waterfall",
    icon: "🌊",
    on: "Purificati-ON",
    name: "The Waterfall",
    text: "Stand beneath the clear, sparkling water and let it wash away everything heavy.",
    q: "What does the water wash away?",
    deep: "Which old belief about yourself are you ready to let go of?",
    col: "#3a8ad8",
  },
  {
    id: "castle",
    icon: "🏰",
    on: "Protecti-ON",
    name: "The Castle of Courage",
    text: "Behind strong walls you are safe. Here you remember your strength and your courage.",
    q: "What do you want to protect in your life?",
    deep: "What is the true strength that no one can ever take from you?",
    col: "#b0804a",
  },
  {
    id: "temple",
    icon: "🛕",
    on: "Devoti-ON",
    name: "The Temple of Light",
    text: "In the quiet temple a thousand candles burn. Light one more – for someone you love.",
    q: "For whom do you light your candle?",
    deep: "What do all great spiritual teachers have in common – Jesus, Gandhi, Yogananda and so many others? And how much of it already lives in you?",
    col: "#e0a040",
  },
  {
    id: "pyramid",
    icon: "🔺",
    on: "Activati-ON",
    name: "The Golden Pyramid",
    text: "Sit at the heart of the pyramid. Feel the energy rise from the earth, through your body, up to the sky.",
    q: "Where in your body do you feel the energy now?",
    deep: "If your energy were a light, where would you want it to shine in the world?",
    col: "#d8a82e",
  },
  {
    id: "goldegg",
    icon: "🌟",
    on: "Regenerati-ON",
    name: "The Golden Egg",
    text: "You step inside a great golden egg. Golden rays wrap around you from every side – warm, safe and whole. Here you are held while you renew.",
    q: "What in you wants to be born anew?",
    deep: "If you were wrapped in golden light all day long – how would you meet the world?",
    col: "#e8b830",
  },
  {
    id: "whiteroom",
    icon: "🤍",
    on: "Restorati-ON",
    name: "The White Room",
    text: "A quiet room of pure white light. Nothing to hold, nothing to carry. With every breath the light grows clearer – and so do you.",
    q: "What becomes clear in the white light?",
    deep: "What remains of you when everything heavy has dissolved in the light?",
    col: "#c8d4e0",
  },
  {
    id: "rainbowegg",
    icon: "🌈",
    on: "Vibrati-ON",
    name: "The Rainbow Egg",
    text: "Inside the rainbow egg, pure rainbow light twirls around you – red, orange, gold, green, blue, indigo, violet. Every colour finds its place in you.",
    q: "Which colour does your soul need today?",
    deep: "If every colour were a gift of your soul – which one would you share with the world?",
    col: "#b06ad0",
  },
  {
    id: "sparkroom",
    icon: "💫",
    on: "Jubilati-ON",
    name: "The Sparkling Room",
    text: "The room sparkles with a thousand tiny lights. Absolute joy and warmth flow right through the cells of your body – you may laugh, you may glow.",
    q: "Where do you feel the joy in your body?",
    deep: "What would your life look like if joy were your natural state?",
    col: "#f08ab0",
  },
  {
    id: "secret",
    icon: "✨",
    on: "Revelati-ON",
    name: "The Hidden Sanctuary",
    text: "You have found the most secret place of the Golden Path. Few travellers ever see it. Golden light flows from every direction – and you hear the softest voice of your own heart.",
    q: "What does your heart whisper to you?",
    deep: "What did your soul come here to learn – and to give?",
    col: "#f2cf6b",
    secret: true,
  },
];
const PLACE_SVG = {
  goldegg: `<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><defs><radialGradient id="geg" cx="45%" cy="38%" r="65%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#f2c94c"/><stop offset="1" stop-color="#b8862a"/></radialGradient></defs><g stroke="#e8b830" stroke-width="2" stroke-linecap="round" opacity=".8">${Array.from(
    { length: 16 },
    (_, i) => {
      const a = (i * Math.PI) / 8;
      return `<line x1="${60 + Math.cos(a) * 42}" y1="${64 + Math.sin(a) * 46}" x2="${60 + Math.cos(a) * 56}" y2="${64 + Math.sin(a) * 58}"/>`;
    },
  ).join(
    "",
  )}</g><path d="M60 22C80 22 92 52 92 72a32 32 0 0 1-64 0C28 52 40 22 60 22z" fill="url(#geg)" stroke="#b8862a" stroke-width="1.5"/><ellipse cx="50" cy="48" rx="7" ry="11" fill="#fff" opacity=".55"/></svg>`,
  rainbowegg: `<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><defs><clipPath id="reg"><path d="M60 22C80 22 92 52 92 72a32 32 0 0 1-64 0C28 52 40 22 60 22z"/></clipPath></defs><g clip-path="url(#reg)"><g class="regspin" style="transform-origin:60px 66px">${["#e5484d", "#f08a3e", "#e0b030", "#5aae5a", "#3a8ad8", "#5a4ab8", "#9a5ad0"].map((c, i) => `<path d="M60 66L${60 + Math.cos(i * 0.8976) * 80} ${66 + Math.sin(i * 0.8976) * 80}A80 80 0 0 1 ${60 + Math.cos((i + 1) * 0.8976) * 80} ${66 + Math.sin((i + 1) * 0.8976) * 80}z" fill="${c}"/>`).join("")}</g></g><path d="M60 22C80 22 92 52 92 72a32 32 0 0 1-64 0C28 52 40 22 60 22z" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/><ellipse cx="50" cy="48" rx="7" ry="11" fill="#fff" opacity=".45"/></svg>`,
  whiteroom: `<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><defs><radialGradient id="wrg"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f4f8ff"/><stop offset="1" stop-color="#d8e2ee" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="60" r="56" fill="url(#wrg)"/><path d="M38 96V40h44v56" fill="#fff" stroke="#c8d4e0" stroke-width="1.5"/><path d="M48 96V54a12 12 0 0 1 24 0v42" fill="#fffdf6" stroke="#d8c890" stroke-width="1.2"/></svg>`,
  sparkroom: `<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><defs><radialGradient id="spg"><stop offset="0" stop-color="#fff2c8"/><stop offset="1" stop-color="#f08ab0" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="60" r="54" fill="url(#spg)"/>${[
    [60, 30, 9],
    [34, 52, 6],
    [86, 50, 7],
    [46, 82, 5],
    [78, 84, 6],
    [60, 62, 11],
    [26, 80, 4],
    [94, 76, 4],
  ]
    .map(
      ([x, y, r], i) =>
        `<path class="spk" style="animation-delay:${i * 0.25}s" d="M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}z" fill="${i % 2 ? "#f2c94c" : "#fff"}" stroke="#e0a82e" stroke-width=".6"/>`,
    )
    .join("")}</svg>`,
};
const SYNC_MSG = [
  "The universe winks at you. You are exactly where you are meant to be.",
  "A golden moment: the numbers line up – and so does your path.",
  "Pause. Smile. This moment was waiting for you.",
  "Your guides are near. Keep walking with an open heart.",
  "Everything is connected – even this very minute.",
];
function secretOpen() {
  return !!(S && (S.secretOpen || (S.moonLeft || 0) > 0));
}
function powerMap(p, view) {
  const can = !view && p && !p.done && !p.beamUsed && !S.rolled && !S.busy && S.players[S.turn] === p;
  if (can && !S._secretRoll) {
    S._secretRoll = 1;
    if (Math.random() < (window.SECRET_P || 0.05)) S.secretOpen = true;
  }
  const open = secretOpen();
  const tiles = POWER.map((pl) => {
    const lock = pl.secret && !open;
    return `<button class="pptile${lock ? " locked" : ""}" style="--pc:${pl.col}" ${can && !lock ? `onclick="beamTo('${pl.id}')"` : "disabled"}><span class="ppi">${lock ? "🔒" : pl.icon}</span><b>${pl.on}</b><small>${lock ? "Opens only on rare occasions" : pl.name}</small></button>`;
  }).join("");
  openCard({
    th: { gem: "#3aa8c8" },
    deck: "Beam-ON",
    title: "✨ The Power Places",
    emb: "",
    html: `<p class="hint" style="margin:0 0 8px">${can ? "Where would you like to recharge? You may beam yourself to one place – once per journey." : p && p.beamUsed ? esc(p.name) + " has already used the beam on this journey. Sometimes a beam of light carries travellers away unexpectedly …" : "Beam-ON before you roll the dice – once per journey."}</p><div class="ppgrid">${tiles}</div>${open ? `<p class="hint" style="margin-top:8px">✨ The Hidden Sanctuary is open right now!</p>` : ""}`,
    acts: [
      [
        "Close",
        () => {
          closeCard();
          refresh();
        },
        "ghost",
      ],
    ],
  });
}
function beamTo(id) {
  const p = cur();
  p.beamUsed = true;
  beamCard(
    p,
    POWER.find((x) => x.id === id),
    false,
    () => {
      closeCard();
      refresh();
    },
  );
}
function beamCard(p, pl, surprise, after) {
  if (pl.secret) {
    S.secretOpen = false;
    S.secretFound = p.name;
  }
  chime("heart");
  sfx("sign");
  const fx = document.createElement("div");
  fx.className = "beamfx";
  document.body.appendChild(fx);
  setTimeout(() => fx.remove(), 1600);
  log(
    "✨ " +
      p.name +
      (surprise ? " is carried away by a beam of light to " : " beams to ") +
      pl.name +
      " – " +
      pl.on +
      ".",
  );
  openCard({
    sfx: "none",
    th: { gem: pl.col },
    deck: (surprise ? "A beam of light – unexpected! · " : "Beam-ON · ") + pl.on,
    title: pl.icon + " " + pl.name,
    emb: `<div class="ppbig">${PLACE_SVG[pl.id] || pl.icon}</div>`,
    text: `<span class="lyrics" style="font-size:1.15rem;line-height:1.5">${pl.text}</span>`,
    prompt: pl.q,
    html: `<details class="rhint"><summary>✧ Ascensi-ON · a question of higher wisdom</summary><p>${pl.deep}</p><p class="hint" style="margin-top:4px">Only if you wish – take your time.</p></details>`,
    timer: 30,
    timerLabel: "30 seconds to recharge",
    reward: pl.secret ? "+5 " + HSUN + " for you · everyone +1 pearl and +1 energy" : "+3 " + HSUN + " energy",
    acts: [
      [
        "I am recharged ✦",
        () => {
          if (pl.secret) {
            energy(p, 5);
            S.players.forEach((q) => {
              q.pearls++;
              energy(q, 1);
            });
          } else energy(p, 3);
          sfx("pearl");
          if (pl.secret) addVal(p, "Revelation");
          after();
        },
        "gold",
      ],
    ],
  });
}
function tunnelCard(p) {
  const to = S.tunnels[p.pos];
  openCard({
    th: { gem: "#6a4a2a" },
    deck: "Transformati-ON",
    title: "🚇 A hidden passage",
    emb: `<div class="ppbig">🕳</div>`,
    text: `<span class="lyrics" style="font-size:1.15rem">Sometimes the way leads underground before it rises into the light.</span>`,
    prompt: "What is waiting beneath your surface?",
    html: `<p class="hint">This passage leads to field ${to}${to < p.pos ? " – a step back that may bring something new" : ""}.</p>`,
    acts: [
      [
        "Go through the passage 🚇",
        () => {
          closeCard();
          log("🚇 " + p.name + " walks through a hidden passage: field " + p.pos + " → " + to + ".");
          p.pos = to;
          sfx("sign");
          drawBoard();
          setTimeout(() => resolve(p.pos), 500);
        },
        "gold",
      ],
      [
        "Stay on this field",
        () => {
          closeCard();
          resolve(p.pos);
        },
        "ghost",
      ],
    ],
  });
}
function placeCross() {
  const bad = new Set([
    ...GATE_POS,
    ...TURN_FIELDS,
    ...Object.keys(S.hidden || {}).map(Number),
    ...Object.keys(S.tunnels || {}).map(Number),
  ]);
  const c = [];
  for (let i = 4; i <= 36; i++) if (!bad.has(i)) c.push(i);
  S.cross = [];
  for (let k = 0; k < 3 && c.length; k++) S.cross.push(c.splice((Math.random() * c.length) | 0, 1)[0]);
}
function placeTunnels() {
  const bad = new Set([...GATE_POS, ...TURN_FIELDS, ...Object.keys(S.hidden || {}).map(Number)]);
  const c = [];
  for (let i = 5; i <= 37; i++) if (!bad.has(i)) c.push(i);
  S.tunnels = {};
  for (let k = 0; k < 2 && c.length > 3; k++) {
    const a = c.splice((Math.random() * c.length) | 0, 1)[0];
    const far = c.filter((x) => Math.abs(x - a) >= 6);
    if (!far.length) break;
    const b = far[(Math.random() * far.length) | 0];
    c.splice(c.indexOf(b), 1);
    S.tunnels[a] = b;
    S.tunnels[b] = a;
  }
}
function connectiOn(p, q) {
  S.connect = (S.connect || 0) + 1;
  chime("heart");
  openCard({
    th: { gem: "#e05a8a" },
    deck: "Special Occasi-ON",
    title: "🤝 Connecti-ON",
    emb: `<div class="ppbig">🤝</div>`,
    text: `<span class="lyrics" style="font-size:1.15rem">${esc(p.name)} and ${esc(q.name)} – two paths cross.</span>`,
    prompt: "Tell each other one thing you truly appreciate about the other.",
    reward: "+1 pearl and +1 energy for both",
    acts: [
      [
        "Thank you ✦",
        () => {
          [p, q].forEach((x) => {
            x.pearls++;
            energy(x, 1);
          });
          closeCard();
          log("🤝 Connecti-ON: " + p.name + " & " + q.name + ".");
          resolve(p.pos);
        },
        "gold",
      ],
    ],
  });
}
function occasion() {
  if (!S || S.over) return false;
  const n = S.turnNo || 0;
  const d = new Date(),
    hm = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"),
    key = d.toDateString() + hm;
  if ((window.SYNC_FORCE || ["11:11", "02:22", "14:22", "22:22"].includes(hm)) && S.syncAt !== key) {
    S.syncAt = key;
    S.secretOpen = true;
    chime("heart");
    const m = SYNC_MSG[(Math.random() * SYNC_MSG.length) | 0];
    S.players.forEach((q) => q.pearls++);
    log("🕰 Synchronizati-ON at " + hm + ".");
    openCard({
      th: "gold",
      deck: "Special Occasi-ON",
      title: "🕰 Synchronizati-ON",
      sub: hm,
      emb: `<div class="ppbig">🕰</div>`,
      text: `<span class="lyrics" style="font-size:1.2rem">${m}</span>`,
      html: '<p class="hint">✨ The Hidden Sanctuary has opened its door …</p>',
      reward: "Everyone +1 pearl",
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
  if (!S.fog && (S.fogs || 0) < 2 && n > 5 && Math.random() < (window.FOG_P || 0.06)) {
    const act = S.players.filter((q) => !q.done);
    if (act.length) {
      const mid = act.map((q) => Math.floor(q.pos)).sort((a, b) => a - b)[act.length >> 1];
      const from = Math.max(2, Math.min(N - 7, mid + 2));
      S.fogs = (S.fogs || 0) + 1;
      S.fog = { from, to: from + 5, need: Math.max(3, S.players.length + 1), left: S.players.length * 2 + 2 };
      log("🌫 Fog rolls over fields " + from + "–" + (from + 5) + ".");
      sfx("silence");
      fogCard();
      return true;
    }
  }
  const ML = [60, 130, 200];
  S.celebrated = S.celebrated || 0;
  if (S.celebrated < ML.length && light() >= ML[S.celebrated]) {
    S.celebrated++;
    S.players.forEach((q) => energy(q, 1));
    confetti(110);
    log("🎶 Celebrati-ON – the shared light shines brighter.");
    openCard({
      th: "gold",
      deck: "Special Occasi-ON",
      title: "🎶 Celebrati-ON",
      emb: `<div class="ppbig">🎉</div>`,
      text: `<span class="lyrics" style="font-size:1.2rem">Your shared light has grown so bright – it is time to celebrate!</span>`,
      prompt: "Stand up and dance together – a whole song long, or just a little.",
      reward: "Everyone +1 energy",
      acts: [
        [
          "Play a song by Barbara ♪",
          () => {
            const P = playable().filter((i) => Music.songs[i].builtin);
            if (P.length) musicPlay(P[(Math.random() * P.length) | 0]);
            closeCard();
            refresh();
          },
          "gold",
        ],
        [
          "We celebrate in silence ✦",
          () => {
            closeCard();
            refresh();
          },
          "ghost",
        ],
      ],
    });
    return true;
  }
  if (!S.moonDone && n > 8 && Math.random() < (window.MOON_P || 0.03)) {
    S.moonDone = 1;
    S.moonLeft = S.players.length + 1;
    document.body.classList.add("moon");
    log("🌕 Full Moon Night begins.");
    openCard({
      th: { gem: "#3a4a8a" },
      deck: "Special Occasi-ON",
      title: "🌕 Full Moon Night",
      emb: `<div class="ppbig">🌕</div>`,
      text: `<span class="lyrics" style="font-size:1.15rem">For one round, the labyrinth lies in silver moonlight. Every card now also asks about your dreams.</span>`,
      html: '<p class="hint">✨ Under the full moon, the Hidden Sanctuary opens its door.</p>',
      acts: [
        [
          "Into the night ✦",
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
  if ((S.stars || 0) < 2 && n > 3 && Math.random() < (window.STAR_P || 0.025)) {
    S.stars = (S.stars || 0) + 1;
    const st = document.createElement("div");
    st.className = "shootstar";
    document.body.appendChild(st);
    setTimeout(() => st.remove(), 2200);
    chime("gate");
    setTimeout(() => {
      S.players.forEach((q) => q.pearls++);
      log("🌠 Inspirati-ON – a shooting star.");
      openCard({
        th: { gem: "#2a3a7a" },
        deck: "Special Occasi-ON",
        title: "🌠 Inspirati-ON",
        emb: `<div class="ppbig">🌠</div>`,
        text: `<span class="lyrics" style="font-size:1.2rem">A shooting star crosses the sky!</span>`,
        prompt: "Everyone closes their eyes and makes a silent wish.",
        reward: "Everyone +1 pearl",
        acts: [
          [
            "Wished ✦",
            () => {
              closeCard();
              refresh();
            },
            "gold",
          ],
        ],
      });
    }, 1400);
    return true;
  }
  return false;
}
function earthLights() {
  let r = 7;
  const rnd = () => {
    r = (r * 9301 + 49297) % 233280;
    return r / 233280;
  };
  let dots = "";
  for (let i = 0; i < 90; i++) {
    const a = rnd() * Math.PI * 2,
      d = Math.sqrt(rnd()) * 68;
    dots += `<circle cx="${(80 + Math.cos(a) * d).toFixed(1)}" cy="${(80 + Math.sin(a) * d).toFixed(1)}" r="${(0.6 + rnd() * 1.1).toFixed(1)}" fill="#ffe9a8" opacity="${(0.25 + rnd() * 0.5).toFixed(2)}"/>`;
  }
  const P = S.players
    .map((q, i) => {
      const a = (i / S.players.length) * Math.PI * 2 + 0.6,
        d = 30 + (i % 3) * 14;
      return `<circle cx="${(80 + Math.cos(a) * d).toFixed(1)}" cy="${(80 + Math.sin(a) * d).toFixed(1)}" r="4.2" fill="#fff3c4" style="filter:drop-shadow(0 0 5px #ffd76a)"><animate attributeName="r" values="3.4;5;3.4" dur="${2.4 + i * 0.3}s" repeatCount="indefinite"/></circle>`;
    })
    .join("");
  return `<div style="margin:6px 0 2px;font-family:var(--caps);letter-spacing:.14em;font-size:.75rem;color:var(--ac)">Dots of light</div><svg viewBox="0 0 160 160" style="width:100%;max-width:240px;display:block;margin:4px auto"><defs><radialGradient id="eGl" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#22346e"/><stop offset="1" stop-color="#050a1e"/></radialGradient></defs><circle cx="80" cy="80" r="76" fill="url(#eGl)" stroke="#3a5aa8" stroke-width="1.2"/><g fill="none" stroke="#2c4180" stroke-width=".6" opacity=".7"><ellipse cx="80" cy="80" rx="76" ry="26"/><ellipse cx="80" cy="80" rx="76" ry="52"/><ellipse cx="80" cy="80" rx="26" ry="76"/><ellipse cx="80" cy="80" rx="52" ry="76"/></g>${dots}${P}</svg><div style="font-family:var(--serif);font-size:1.3rem;color:var(--ac);margin:2px 0 4px">Light is life, life is love.</div><div class="lyrics" style="font-size:1rem;line-height:1.5;margin-bottom:8px">Imagine the Earth at night, seen from above. Here and there, tiny dots of light are shining – every heart that lives in love is one of them. Each kind thought, each loving step makes your light brighter – and helps another light begin to glow.</div>`;
}

const FEATHER_SVG = `<svg class="emb feather-float" viewBox="0 0 130 164" style="width:130px;height:164px"><defs><linearGradient id="qfg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fff3cc"/><stop offset=".5" stop-color="#f2c95e"/><stop offset="1" stop-color="#c98f22"/></linearGradient><radialGradient id="qfglow" cx=".6" cy=".4" r=".6"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></radialGradient></defs><ellipse cx="72" cy="66" rx="58" ry="66" fill="url(#qfglow)"/><path d="M56.9 130.8 L56.9 130.8 L68.5 119.8 L73.8 113.3 L77.0 108.3 L80.4 103.2 L83.4 98.4 L87.1 93.2 L88.4 89.6 L92.2 84.4 L93.8 80.6 L96.9 75.9 L97.8 72.5 L96.1 70.8 L97.7 67.0 L98.0 64.0 L100.4 59.8 L100.5 56.9 L98.9 54.9 L101.5 50.6 L100.1 48.5 L100.6 45.4 L101.5 41.9 L99.4 40.2 L99.9 37.0 L99.9 34.0 L100.0 31.0 L97.7 29.2 L96.3 26.9 L95.3 24.4 L95.8 21.2 L94.8 18.6 L93.3 16.3 L91.8 14.0 L90.5 11.6 L88.4 9.5 L86.0 8.0 L83.6 8.6 L81.1 9.9 L79.0 12.0 L76.8 13.7 L74.9 16.1 L72.7 17.8 L70.6 19.8 L68.9 22.3 L66.7 24.1 L65.6 27.7 L63.7 29.9 L61.1 31.1 L59.9 34.3 L58.1 36.7 L57.2 40.5 L55.2 42.6 L54.1 46.0 L53.2 49.6 L52.2 53.2 L50.5 55.6 L49.0 58.3 L47.6 61.1 L48.2 66.8 L47.1 70.1 L47.0 74.7 L45.9 77.8 L44.6 80.6 L45.9 86.9 L44.9 90.1 L46.5 96.7 L46.6 101.1 L47.5 106.5 L49.1 112.8 L51.5 120.0 L56.9 130.8 Z" fill="url(#qfg)" opacity=".92"/><g fill="none" stroke="#a8761a" stroke-width=".7" stroke-linecap="round" opacity=".55"><path d="M57.4 127.4 Q60.3 123.5 68.5 119.8 M57.4 127.4 Q56.2 124.0 51.5 120.0 M57.9 124.1 Q62.2 118.4 73.8 113.3 M57.9 124.1 Q56.1 119.0 49.1 112.8 M58.5 120.7 Q63.7 113.8 77.0 108.3 M58.5 120.7 Q56.3 114.5 47.5 106.5 M59.0 117.3 Q65.1 109.4 80.4 103.2 M59.0 117.3 Q56.6 110.1 46.6 101.1 M59.6 113.9 Q66.4 105.2 83.4 98.4 M59.6 113.9 Q56.9 105.9 46.5 96.7 M60.2 110.5 Q67.6 101.2 87.1 93.2 M60.2 110.5 Q57.4 101.9 44.9 90.1 M60.8 107.1 Q68.8 97.2 88.4 89.6 M60.8 107.1 Q57.9 97.9 45.9 86.9 M61.5 103.7 Q69.8 93.4 92.2 84.4 M61.5 103.7 Q58.5 94.1 44.6 80.6 M62.1 100.2 Q70.8 89.7 93.8 80.6 M62.1 100.2 Q59.1 90.3 45.9 77.8 M62.8 96.8 Q59.8 86.6 47.0 74.7 M63.5 93.3 Q60.5 83.0 47.1 70.1 M64.3 89.8 Q73.6 78.9 96.1 70.8 M64.3 89.8 Q61.2 79.4 48.2 66.8 M65.0 86.3 Q74.4 75.5 97.7 67.0 M65.0 86.3 Q62.0 75.9 47.6 61.1 M65.8 82.9 Q75.2 72.0 98.0 64.0 M65.8 82.9 Q62.9 72.4 49.0 58.3 M66.6 79.3 Q76.0 68.7 100.4 59.8 M66.6 79.3 Q63.7 69.0 50.5 55.6 M67.4 75.8 Q76.7 65.4 100.5 56.9 M67.4 75.8 Q64.6 65.6 52.2 53.2 M68.3 72.3 Q77.4 62.1 98.9 54.9 M68.3 72.3 Q65.6 62.2 53.2 49.6 M69.1 68.8 Q78.1 58.8 101.5 50.6 M69.1 68.8 Q66.5 58.9 54.1 46.0 M70.0 65.2 Q78.7 55.6 100.1 48.5 M70.0 65.2 Q67.5 55.7 55.2 42.6 M70.9 61.7 Q79.4 52.4 100.6 45.4 M70.9 61.7 Q68.5 52.4 57.2 40.5 M71.8 58.1 Q80.0 49.3 101.5 41.9 M71.8 58.1 Q69.6 49.2 58.1 36.7 M72.7 54.6 Q80.6 46.1 99.4 40.2 M72.7 54.6 Q70.6 46.1 59.9 34.3 M73.6 51.0 Q71.7 42.9 61.1 31.1 M74.6 47.4 Q81.7 39.9 99.9 34.0 M74.6 47.4 Q72.8 39.8 63.7 29.9 M75.6 43.8 Q82.2 36.8 100.0 31.0 M75.6 43.8 Q73.9 36.7 65.6 27.7 M76.6 40.2 Q82.7 33.8 97.7 29.2 M76.6 40.2 Q75.1 33.6 66.7 24.1 M77.6 36.6 Q83.2 30.7 96.3 26.9 M77.6 36.6 Q76.2 30.6 68.9 22.3 M78.6 33.0 Q83.7 27.7 95.3 24.4 M78.6 33.0 Q77.4 27.5 70.6 19.8 M79.6 29.4 Q84.2 24.7 95.8 21.2 M79.6 29.4 Q78.6 24.5 72.7 17.8 M80.7 25.7 Q84.6 21.7 94.8 18.6 M80.7 25.7 Q79.8 21.6 74.9 16.1 M81.8 22.1 Q85.0 18.8 93.3 16.3 M81.8 22.1 Q81.0 18.6 76.8 13.7 M82.8 18.4 Q85.4 15.8 91.8 14.0 M82.8 18.4 Q82.3 15.7 79.0 12.0 M83.9 14.8 Q85.8 13.0 90.5 11.6 M83.9 14.8 Q83.5 12.9 81.1 9.9 M85.0 11.1 Q86.0 10.1 88.4 9.5 M85.0 11.1 Q84.8 10.1 83.6 8.6"/></g><g fill="none" stroke="#e9cf8e" stroke-width=".8" stroke-linecap="round" opacity=".8"><path d="M55.4 142.1 q5.1 -4.1 8.4 4.6 M55.4 142.1 q-9.0 -4.5 -15.0 3.1 M55.6 140.4 q6.4 -4.0 10.7 2.1 M55.6 140.4 q-6.7 -2.5 -11.2 2.5 M55.8 138.7 q5.0 -4.3 8.4 2.5 M55.8 138.7 q-5.8 -3.2 -9.7 5.5 M56.1 137.0 q5.1 -3.3 8.6 4.2 M56.1 137.0 q-8.5 -4.5 -14.2 5.5 M56.3 135.3 q6.0 -3.2 9.9 3.4 M56.3 135.3 q-8.5 -4.9 -14.2 2.6 M56.5 133.6 q5.5 -2.7 9.2 2.9 M56.5 133.6 q-6.8 -3.8 -11.4 3.1 M56.8 131.9 q4.8 -3.3 8.0 3.5 M56.8 131.9 q-7.2 -4.9 -12.0 4.8 M57.0 130.2 q7.0 -3.9 11.6 4.7 M57.0 130.2 q-5.0 -4.7 -8.4 5.1 M57.2 128.5 q8.5 -4.4 14.1 3.6 M57.2 128.5 q-6.5 -2.3 -10.8 4.5"/></g><path d="M54.0 156.0 54.3 152.5 54.7 149.1 55.0 145.6 55.4 142.1 55.9 138.6 56.3 135.0 56.8 131.5 57.3 127.9 57.9 124.4 58.4 120.8 59.0 117.2 59.7 113.6 60.3 110.0 61.0 106.3 61.7 102.7 62.4 99.0 63.1 95.3 63.9 91.7 64.7 88.0 65.5 84.2 66.3 80.5 67.2 76.8 68.1 73.1 69.0 69.3 69.9 65.6 70.8 61.8 71.8 58.0 72.8 54.2 73.8 50.4 74.8 46.6 75.9 42.8 76.9 38.9 78.0 35.1 79.1 31.3 80.2 27.4 81.3 23.5 82.5 19.7 83.6 15.8 84.8 11.9 86.0 8.0" fill="none" stroke="#b88a2a" stroke-width="1.6" stroke-linecap="round"/></svg>`;
// the golden feather glows: a soft halo pulses behind it (opacity/transform only)
const GOLD_FEATHER = `<span class="gfeather" aria-hidden="true"><span class="gfhalo"></span>${FEATHER_SVG}</span>`;
function feathersGet() {
  try {
    return JSON.parse(localStorage.getItem("gp_feathers") || "[]");
  } catch (e) {
    return [];
  }
}
function feathersSave(a) {
  try {
    localStorage.setItem("gp_feathers", JSON.stringify(a.slice(-40)));
  } catch (e) {}
}
function goldenFeather(p) {
  S.feather = p.name;
  chime("heart");
  sfx("sign");
  openCard({
    th: "gold",
    deck: "A rare, unique find",
    title: "The Golden Feather",
    emb: GOLD_FEATHER,
    text: `<span class="lyrics" style="font-size:1.15rem;line-height:1.5">A golden feather lies on your path. Whoever finds it may write a card of their own – one sentence from the heart. One thought creates life.</span>`,
    html: `<input id="fTitle" maxlength="40" placeholder="Title of your card" style="width:100%;font-size:1.05rem;padding:10px;border-radius:10px;border:1px solid #c9952e88;margin:6px 0"><textarea id="fText" rows="3" maxlength="200" placeholder="Your words of light …" style="width:100%;font-family:var(--serif);font-size:1.1rem;padding:10px;border-radius:10px;border:1px solid #c9952e88"></textarea><p class="hint" style="margin:4px 0 0">Your card stays in the game on this device – and may appear on future journeys.</p>`,
    reward: "+2 " + HSUN + " · everyone +1 pearl",
    acts: [
      [
        "Write it with the Golden Feather 🪶",
        () => {
          const t = ($("#fTitle").value || "").trim(),
            x = ($("#fText").value || "").trim();
          if (x) {
            const a = feathersGet();
            a.push({ title: t || "Words of Light", text: x, by: p.name, date: new Date().toLocaleDateString() });
            feathersSave(a);
            log("🪶 " + p.name + " writes a card with the Golden Feather: “" + (t || x.slice(0, 30)) + "”.");
          }
          S.players.forEach((q) => q.pearls++);
          energy(p, 2);
          closeCard();
          confetti(60);
          resolve(p.pos);
        },
        "gold",
      ],
      [
        "Keep the feather and walk on",
        () => {
          S.players.forEach((q) => q.pearls++);
          energy(p, 2);
          closeCard();
          resolve(p.pos);
        },
        "ghost",
      ],
    ],
  });
}
/* The Quiet Feather: a pale feather (guidance feels far away) becomes bright again after a pause */
function quietFeather(after) {
  const p = cur();
  const card = DK.quietFeathers.cards[draw("quietFeathers")];
  sfx("sign");
  openCard({
    th: "gold",
    deck: "The Quiet Feather",
    title: esc(card.title),
    emb: `<span class="qfeather pale" aria-hidden="true">${FEATHER_SVG}</span>`,
    text: esc(card.text),
    prompt: esc(card.prompt),
    acts: [
      [
        "I listened ✓",
        () => {
          closeCard();
          chime("heart");
          openCard({
            th: "gold",
            deck: "The Quiet Feather",
            title: "The Feather Shines Again",
            emb: `<span class="qfeather bright">${GOLD_FEATHER}</span>`,
            text: `<span class="lyrics" style="font-size:1.2rem">Your guidance is here.<br>It never left you.<br>Trust your next step.</span>`,
            reward: "+1 energy",
            acts: [
              [
                "Thank you ✦",
                () => {
                  energy(p, 1);
                  log(p.name + " listened – the quiet feather shines again.");
                  closeCard();
                  after();
                },
              ],
            ],
          });
        },
      ],
    ],
  });
}
function featherCard(after) {
  const a = feathersGet();
  const c = a[(Math.random() * a.length) | 0];
  openCard({
    th: "gold",
    deck: "Written with the Golden Feather",
    title: "🪶 " + esc(c.title),
    emb: GOLD_FEATHER,
    text: `<span class="lyrics" style="font-size:1.25rem;line-height:1.5">${esc(c.text)}</span>`,
    html: `<p class="hint">– ${esc(c.by)}${c.date ? ", " + esc(c.date) : ""}</p>`,
    reward: "+1 " + HSUN,
    acts: [
      [
        "Thank you ✦",
        () => {
          energy(cur(), 1);
          closeCard();
          after();
        },
        "gold",
      ],
    ],
  });
}
function goldenBoxHTML() {
  const w = S.players.filter((q) => q.intention);
  if (!w.length) return "";
  return (
    `<div style="margin:6px 0 2px;font-family:var(--caps);letter-spacing:.14em;font-size:.75rem;color:var(--ac)">The Golden Box opens</div><svg viewBox="0 0 120 80" style="width:150px;display:block;margin:2px auto;filter:drop-shadow(0 0 12px rgba(242,207,107,.8))"><defs><linearGradient id="gbx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#c9952e"/></linearGradient></defs><path d="M20 22 L60 4 L100 22" fill="none" stroke="#fff6c8" stroke-width="2" opacity=".8"/><path d="M14 30 L106 30 L100 74 L20 74 Z" fill="url(#gbx)" stroke="#8a6414" stroke-width="1.6"/><path class="gbox-lid" d="M10 18 L110 18 L106 30 L14 30 Z" fill="url(#gbx)" stroke="#8a6414" stroke-width="1.6" transform="rotate(-12 14 30)"/><rect x="54" y="30" width="12" height="44" fill="#e0465a" opacity=".85"/><path d="M60 36 C52 30 54 22 58 24 C59 24.6 60 26 60 27 C60 26 61 24.6 62 24 C66 22 68 30 60 36Z" fill="#fff6c8"/></svg>` +
    w
      .map(
        (q) =>
          `<div class="lyrics" style="font-size:1.05rem;margin:2px 0">✨ ${esc(q.name)}: “${esc(q.intention)}”</div>`,
      )
      .join("") +
    `<div class="hint" style="margin:4px 0 10px">Between a wish and its fulfilment lies the whole path.</div>`
  );
}

/* ===== Lifted by Light – a ray lifts you inside: not faster, but higher =====
   Inspired by Barbara's stone labyrinth in South England that seemed to rise above the grass.
   The board gently rises (transform/opacity on the HTML wrapper only, finite, reduced-motion safe). */
const RAY_SVG = `<svg class="emb" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="rayG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#f2cf6b" stop-opacity="0"/></linearGradient></defs><path d="M48 6 h24 l20 104 h-64z" fill="url(#rayG)" opacity=".75"/><ellipse cx="60" cy="96" rx="34" ry="9" fill="none" stroke="#f2cf6b" stroke-width="2"/><ellipse cx="60" cy="96" rx="22" ry="5.5" fill="none" stroke="#f6d77e" stroke-width="1.5"/><ellipse cx="60" cy="96" rx="10" ry="2.6" fill="#f6d77e"/><path d="M51 70 l9-9 l9 9 M51 82 l9-9 l9 9" fill="none" stroke="#fff6d6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function liftedView(after) {
  const w = $(".boardwrap");
  if (!w || matchMedia("(prefers-reduced-motion: reduce)").matches) return after();
  S.busy = true;
  w.classList.remove("lifted");
  void w.offsetWidth;
  w.classList.add("lifted");
  toast("✦ For a moment you see your path from above.");
  setTimeout(() => {
    w.classList.remove("lifted");
    S.busy = false;
    after();
  }, 2600);
}
