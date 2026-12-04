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

const FEATHER_SVG = `<svg class="emb feather-float" viewBox="0 0 120 120" style="width:130px;height:130px;filter:drop-shadow(0 0 14px rgba(242,207,107,.8))"><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset=".5" stop-color="#f2cf6b"/><stop offset="1" stop-color="#b8861e"/></linearGradient></defs><path d="M88 14 C58 22 38 46 32 78 C40 70 48 66 56 64 C50 70 44 76 40 84 C58 78 76 62 86 40 C90 30 90 20 88 14Z" fill="url(#fg)" stroke="#8a6414" stroke-width="1.2"/><path d="M86 18 C70 40 50 66 26 104" stroke="#8a6414" stroke-width="1.6" fill="none" stroke-linecap="round"/><g stroke="#fff8dc" stroke-width=".8" opacity=".8"><path d="M78 30 L66 30"/><path d="M72 40 L58 42"/><path d="M66 50 L50 54"/><path d="M80 34 L84 44"/><path d="M72 46 L78 56"/></g><circle cx="26" cy="104" r="2.4" fill="#8a6414"/><path d="M22 100 l-6 6 M28 108 l-2 6" stroke="#c9952e" stroke-width="1.2" stroke-linecap="round"/></svg>`;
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
    emb: FEATHER_SVG,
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
            emb: `<span class="qfeather bright" aria-hidden="true">${FEATHER_SVG}</span>`,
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
    emb: FEATHER_SVG,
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
