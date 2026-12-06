/* ===================== AUDIO ===================== */
let AC = null;
const ENCOURAGE = [
  "Every step counts – even the small ones.",
  "You are growing with every move.",
  "You are not alone on this path.",
  "Detours are part of the journey.",
  "Your light makes the whole circle brighter.",
  "Help is always closer than you think.",
  "Everything is connected – including you.",
  "Life is inviting you forward.",
  "Breathe. Smile. Walk on.",
  "Joy is a way of walking.",
  "What you share comes back as light.",
  "Trust the path – it is walking with you.",
  "Each turn of the labyrinth brings you nearer to the heart.",
  "You are exactly where your next lesson is.",
  "Someone in this circle is cheering for you.",
  "Your Golden Heart already knows the way.",
];
if (D3.vibes) ENCOURAGE.push(...D3.vibes);
if (D3.dreams) ENCOURAGE.push(...D3.dreams);
ENCOURAGE.push("Source is with you – you never walk alone.");
function encourage(next) {
  const others = S.players.filter((q) => q !== next);
  const pool = ENCOURAGE.concat(D3.quotes || []);
  if (others.length) {
    const o = others[(Math.random() * others.length) | 0];
    pool.push(o.name + " walks with you, " + next.name + ".", "You and " + o.name + " share the same path.");
  }
  return pool[(Math.random() * pool.length) | 0];
}
function sparkle(kind) {
  const n = kind === "heart" ? 42 : kind === "gate" ? 26 : 12,
    cols =
      kind === "pearl"
        ? ["#fff", "#f3e3b0", "#e2c46f"]
        : ["#e2c46f", "#fff1c2", "#c0263a", "#e2702a", "#e8c13a", "#2f8f5b", "#2bb3b1", "#2849a8", "#7d4fb3"];
  for (let i = 0; i < n; i++) {
    const d = document.createElement("i");
    d.className = "spark";
    const a = Math.random() * Math.PI * 2,
      r = 80 + Math.random() * (kind === "heart" ? 260 : 160);
    d.style.cssText = `left:50%;top:45%;background:${cols[i % cols.length]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px;animation-delay:${Math.random() * 0.15}s;width:${4 + Math.random() * 7}px;height:${4 + Math.random() * 7}px`;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 1600);
  }
}
/* ---------- Sound effects (synthesized, no files) ---------- */
let SFX_ON = true;
try {
  SFX_ON = localStorage.getItem("gp-sfx") !== "0";
} catch (e) {}
function ac() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
    return AC;
  } catch (e) {
    return null;
  }
}
function tone(f, t0, dur, type = "sine", vol = 0.1, slide) {
  const a = ac();
  if (!a) return;
  const o = a.createOscillator(),
    g = a.createGain();
  o.type = type;
  const t = a.currentTime + t0;
  o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}
function noise(t0, dur, vol = 0.08, freq = 2000, q = 1) {
  const a = ac();
  if (!a) return;
  const n = a.sampleRate * dur,
    buf = a.createBuffer(1, n, a.sampleRate),
    d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(),
    f = a.createBiquadFilter(),
    g = a.createGain();
  s.buffer = buf;
  f.type = "bandpass";
  f.frequency.value = freq;
  f.Q.value = q;
  const t = a.currentTime + t0;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(a.destination);
  s.start(t);
  s.stop(t + dur);
}
function sfx(kind) {
  if (!SFX_ON || !$("#mChimes").checked) return;
  try {
    switch (kind) {
      case "dice":
        for (let i = 0; i < 7; i++) noise(i * 0.06, 0.05, 0.12, 1800 + Math.random() * 1800, 3);
        noise(0.46, 0.09, 0.14, 900, 2);
        break;
      case "step":
        tone(520 + Math.random() * 60, 0, 0.12, "triangle", 0.07);
        noise(0, 0.05, 0.04, 3000, 4);
        break;
      case "card":
        noise(0, 0.28, 0.07, 1200, 0.7);
        tone(660, 0.05, 0.25, "sine", 0.04, 990);
        break;
      case "pearl":
        tone(1318.5, 0, 0.5, "sine", 0.07);
        tone(1760, 0.08, 0.6, "sine", 0.05);
        break;
      case "gate":
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 1.5, "sine", 0.09));
        break;
      case "heart":
        [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.13, 2, "sine", 0.08));
        tone(196, 0, 2.5, "triangle", 0.05);
        break;
      case "wings":
        noise(0, 0.35, 0.1, 700, 0.6);
        noise(0.18, 0.35, 0.08, 900, 0.6);
        tone(880, 0.1, 0.5, "sine", 0.04, 1320);
        break;
      case "sign":
        [1567.98, 2093, 2637].forEach((f, i) => tone(f, i * 0.07, 0.7, "sine", 0.05));
        break;
      case "fly":
        tone(440, 0, 0.5, "sine", 0.06, 1320);
        noise(0, 0.4, 0.05, 2500, 0.8);
        break;
      case "back":
        tone(660, 0, 0.35, "triangle", 0.06, 440);
        break;
      case "silence":
        tone(261.63, 0, 3, "sine", 0.06);
        tone(392, 0, 3, "sine", 0.03);
        break;
      case "tap":
        tone(1046.5, 0, 0.06, "triangle", 0.03);
        break;
      case "together":
        tone(523.25, 0, 0.6, "sine", 0.06);
        tone(659.25, 0.12, 0.6, "sine", 0.06);
        break;
      case "pop":
        for (let i = 0; i < 6; i++) noise(i * 0.05, 0.04, 0.06, 2600 + Math.random() * 2400, 5);
        [783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.05 + i * 0.08, 0.5, "sine", 0.05));
        break;
      case "stairs":
        [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77].forEach((f, i) => {
          tone(f, i * 0.16, 0.6, "sine", 0.06);
          noise(i * 0.16, 0.05, 0.04, 4200, 5);
        });
        tone(1046.5, 1.2, 1.8, "sine", 0.07);
        break;
      case "door":
        tone(196, 0, 0.7, "triangle", 0.05, 262);
        noise(0, 0.5, 0.05, 600, 0.7);
        break;
    }
  } catch (e) {}
}
function chime(kind) {
  try {
    sparkle(kind);
  } catch (e) {}
  sfx(kind === "gate" ? "gate" : kind === "heart" ? "heart" : "pearl");
}
const BUILTIN = [
  {
    id: "builtin-1",
    name: "Life is a game… Play with Love ♥",
    src: "music/life-is-a-game.mp3",
    builtin: true,
    theme: true,
    role: "start",
  },
  {
    id: "builtin-2",
    name: "The Golden Path of Hope and Light",
    src: "music/golden-path-of-hope-and-light.mp3",
    builtin: true,
    role: "heart",
  },
  {
    id: "builtin-3",
    name: "Riddles of Life – Make Dreams Come True",
    src: "music/riddles-of-life.mp3",
    builtin: true,
    role: "chest",
  },
  { id: "builtin-4", name: "Dare to Dream", src: "music/dare-to-dream.mp3", builtin: true, role: "dream" },
  { id: "builtin-5", name: "A Grateful Heart", src: "music/a-grateful-heart.mp3", builtin: true, role: "gratitude" },
  { id: "builtin-6", name: "Connected Beyond", src: "music/connected-beyond.mp3", builtin: true, role: "bridge" },
  { id: "builtin-7", name: "Let Your Child Breathe", src: "music/let-your-child-breathe.mp3", builtin: true },
  { id: "builtin-8", name: "Born to Create", src: "music/born-to-create.mp3", builtin: true },
  { id: "builtin-9", name: "Create in Us a Golden Heart", src: "music/create-in-us-a-golden-heart.mp3", builtin: true },
  { id: "builtin-10", name: "The Path Is Already Open", src: "music/the-path-is-already-open.mp3", builtin: true },
  { id: "builtin-11", name: "The New World", src: "music/the-new-world.mp3", builtin: true },
  { id: "builtin-12", name: "Wake Up, Dear Soul", src: "music/wake-up-dear-soul.mp3", builtin: true },
  {
    id: "builtin-13",
    name: "Love Is What You Leave Behind",
    src: "music/love-is-what-you-leave-behind.mp3",
    builtin: true,
  },
];
function playRole(r) {
  if (!$("#mMoments").checked) return false;
  const i = Music.songs.findIndex((x) => x.role === r);
  if (i < 0) return false;
  if (Music.idx === i && !Music.audio.paused) return true;
  musicPlay(i);
  return true;
}
const Music = { songs: BUILTIN.slice(), idx: -1, audio: new Audio(), db: null };
/* ---------- One song at a time, fading into stillness ----------
   Barbara: "Let the song fade into stillness when another song is going to start."
   Volume fade where the browser allows it; on iPhone (volume is fixed) a Web Audio gain is used
   for our own song files only – external links would go silent through Web Audio, so those just stop. */
function canSetVolume(a) {
  try {
    const v = a.volume;
    a.volume = v > 0.5 ? v - 0.01 : v + 0.01;
    const ok = Math.abs(a.volume - v) > 0.001;
    a.volume = v;
    return ok;
  } catch (e) {
    return false;
  }
}
function ownFile(src) {
  return (
    /^(blob:|data:)/.test(src) || (src && new URL(src, location.href).origin === location.origin) || /^file:/.test(src)
  );
}
function gainFor(a) {
  if (a._gain) return a._gain;
  const c = ac();
  if (!c || !ownFile(a.currentSrc || a.src)) return null;
  if (a === Music.audio && Music.songs.some((x) => x.url && !ownFile(x.src))) return null;
  try {
    const n = c.createMediaElementSource(a);
    a._gain = c.createGain();
    n.connect(a._gain).connect(c.destination);
    return a._gain;
  } catch (e) {
    return null;
  }
}
function fadeOut(a, done, ms = 1600) {
  const fin = () => done && done();
  if (!a || a.paused) return fin();
  clearInterval(a._fadeT);
  const steps = 20,
    dt = ms / steps;
  let k = 0;
  if (canSetVolume(a)) {
    const v0 = a._vol != null ? a._vol : a.volume;
    a._vol = v0;
    a._fadeT = setInterval(() => {
      k++;
      a.volume = Math.max(0, v0 * (1 - k / steps));
      if (k >= steps) {
        clearInterval(a._fadeT);
        a.pause();
        a.volume = v0;
        a._vol = null;
        fin();
      }
    }, dt);
    return;
  }
  const g = gainFor(a);
  if (!g) {
    a.pause();
    return fin();
  }
  const c = ac();
  g.gain.cancelScheduledValues(c.currentTime);
  g.gain.setValueAtTime(g.gain.value || 1, c.currentTime);
  g.gain.linearRampToValueAtTime(0, c.currentTime + ms / 1000);
  a._fadeT = setTimeout(() => {
    a.pause();
    g.gain.setValueAtTime(1, ac().currentTime);
    fin();
  }, ms);
}
function stopFade(a) {
  if (!a) return;
  clearInterval(a._fadeT);
  clearTimeout(a._fadeT);
  if (a._vol != null) {
    a.volume = a._vol;
    a._vol = null;
  }
  if (a._gain) a._gain.gain.setValueAtTime(1, ac().currentTime);
}

Music.audio.preload = "none";
Music.audio.volume = 0.6;
Music.audio.onended = () => musicNext();
function idb() {
  return new Promise((res) => {
    try {
      const r = indexedDB.open("gp-songs", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("s", { keyPath: "id" });
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch (e) {
      res(null);
    }
  });
}
async function songsLoad() {
  Music.db = await idb();
  if (!Music.db) {
    renderSongs();
    return;
  }
  try {
    const tx = Music.db.transaction("s", "readonly").objectStore("s").getAll();
    tx.onsuccess = () => {
      const own = tx.result.map((s) => ({ ...s, src: s.blob ? URL.createObjectURL(s.blob) : s.url }));
      if (own.some((x) => x.theme)) BUILTIN.forEach((b) => (b.theme = false));
      Music.songs = BUILTIN.concat(own);
      renderSongs();
    };
  } catch (e) {
    renderSongs();
  }
}
function songPut(rec) {
  if (!Music.db) return;
  try {
    Music.db.transaction("s", "readwrite").objectStore("s").put(rec);
  } catch (e) {}
}
function songDel(id) {
  if (!Music.db) return;
  try {
    Music.db.transaction("s", "readwrite").objectStore("s").delete(id);
  } catch (e) {}
}
function isAudioUrl(u) {
  return /\.(mp3|m4a|wav|ogg|aac|flac)(\?|$)/i.test(u);
}
function renderLyrics() {
  const b = $("#lyricsBox");
  if (!b || !SONG) return;
  // titles only – the words are folded away (Barbara: all lyrics at once is too much)
  const fold = (title, credit, words) =>
    `<details class="songfold"><summary>♪ ${esc(title)} <span class="hint">– read the words</span></summary><div class="hint">${esc(credit)}</div><div class="lyrics" style="font-size:1.05rem;margin-top:6px">${esc(words)}</div></details>`;
  b.innerHTML =
    fold(SONG.title, "Words: " + SONG.author, SONG.chorus) +
    (SONG3 ? fold(SONG3.title, SONG3.credit, SONG3.chorus) : "");
}
function renderSongs() {
  try {
    renderLyrics();
  } catch (e) {}
  const L = $("#songList");
  L.innerHTML = Music.songs
    .map(
      (
        s,
        i,
      ) => `<div class="song ${i === Music.idx ? "on" : ""}"><span>${s.link ? "↗" : "♪"}</span><span class="n">${esc(s.name)}${s.builtin ? ' <span class="hint">· by Barbara</span>' : ""}</span>
    ${!s.link ? `<button class="minibtn" data-t="${i}" title="Theme song">${s.theme ? "★ Theme" : "☆ Theme"}</button>` : ""}${s.link ? `<a class="minibtn" href="${esc(s.url)}" target="_blank" rel="noopener">Open</a>` : `<button class="minibtn" data-p="${i}">▶</button>`}${s.builtin ? "" : `<button class="minibtn" data-d="${i}">✕</button>`}</div>`,
    )
    .join("");
  L.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => musicPlay(+b.dataset.p)));
  L.querySelectorAll("[data-t]").forEach(
    (b) =>
      (b.onclick = () => {
        const k = +b.dataset.t;
        Music.songs.forEach((x, j) => {
          x.theme = j === k ? !x.theme : false;
          if (!x.builtin) {
            const rec = { ...x };
            delete rec.src;
            songPut(rec);
          }
        });
        renderSongs();
        toast(
          Music.songs[k].theme
            ? "★ Theme song: it plays when the game begins and in the Golden Heart."
            : "Theme song removed",
        );
      }),
  );
  L.querySelectorAll("[data-d]").forEach(
    (b) =>
      (b.onclick = () => {
        const s = Music.songs[+b.dataset.d];
        songDel(s.id);
        Music.songs.splice(+b.dataset.d, 1);
        if (Music.idx === +b.dataset.d) {
          Music.audio.pause();
          Music.idx = -1;
        }
        renderSongs();
      }),
  );
}
const playable = () => Music.songs.map((s, i) => i).filter((i) => !Music.songs[i].link);
function musicPlay(i) {
  const P = playable();
  if (!P.length) {
    toast("Add a song in the Music tab first.");
    return;
  }
  if (i == null || Music.songs[i]?.link) i = P[0];
  if (typeof WelcomeSong !== "undefined" && WelcomeSong.playing) stopWelcome(true);
  if (!Music.audio.paused && !Music.audio._fading) {
    // the song that is playing fades into stillness first
    Music.audio._fading = true;
    $("#nowPlaying").textContent = "♪ …";
    fadeOut(Music.audio, () => {
      Music.audio._fading = false;
      musicPlay(i);
    });
    return;
  }
  stopFade(Music.audio);
  Music.idx = i;
  Music.audio.src = Music.songs[i].src;
  $("#nowPlaying").textContent = "♪ loading " + Music.songs[i].name + " …";
  Music.audio
    .play()
    .then(() => {
      $("#nowPlaying").textContent = "♪ " + Music.songs[i].name;
    })
    .catch(() => {
      $("#nowPlaying").textContent = Music.songs[i].builtin
        ? "Tap ▶ Play to start the music."
        : "This link can't be played here (try a direct .mp3 on your own server).";
    });
  renderSongs();
}
function musicNext() {
  const P = playable();
  if (!P.length) return;
  let n;
  if ($("#mShuffle").checked) n = P[(Math.random() * P.length) | 0];
  else {
    const k = P.indexOf(Music.idx);
    n = P[(k + 1) % P.length];
  }
  musicPlay(n);
}
function momentMusic() {
  if ($("#mMoments").checked && playable().length && Music.audio.paused) musicNext();
}
$("#songFile").onchange = (e) => {
  [...e.target.files].forEach((f) => {
    const rec = { id: Date.now() + "-" + Math.random(), name: f.name.replace(/\.[^.]+$/, ""), blob: f };
    songPut(rec);
    Music.songs.push({ ...rec, src: URL.createObjectURL(f) });
  });
  renderSongs();
  e.target.value = "";
  toast("Song added ♪");
};
$("#songUrlAdd").onclick = () => {
  const u = $("#songUrl").value.trim();
  if (!/^https?:\/\//.test(u)) {
    toast("Please paste a full link starting with https://");
    return;
  }
  const rec = {
    id: Date.now() + "",
    name: decodeURIComponent(u.split("/").pop().split("?")[0] || u).slice(0, 60) || u,
    url: u,
    link: !isAudioUrl(u),
  };
  songPut(rec);
  Music.songs.push({ ...rec, src: u });
  $("#songUrl").value = "";
  renderSongs();
};
$("#mPlay").onclick = () => {
  if (Music.idx >= 0 && Music.audio.src && Music.audio.paused) {
    Music.audio.play().catch(() => {});
  } else musicPlay(Music.idx >= 0 ? Music.idx : null);
};
$("#mNext").onclick = musicNext;
$("#mStop").onclick = () => {
  Music.audio.pause();
  $("#nowPlaying").textContent = "Paused";
};
$("#mVol").oninput = (e) => (Music.audio.volume = +e.target.value);
function musicPill() {
  const on = !Music.audio.paused && Music.idx >= 0;
  $("#musicPill").classList.toggle("on", on);
  document.body.classList.toggle("music-on", on);
  if (on) $("#musicPill .mp-name").textContent = "♪ " + (Music.songs[Music.idx]?.name || "Music");
  // On the board the stop button sits small in the top-right corner of the labyrinth panel.
  const pill = $("#musicPill"),
    bw = $("#v-play.on .boardwrap");
  if (bw && pill.parentNode !== bw) bw.appendChild(pill);
  else if (!bw && pill.parentNode !== document.body) document.body.appendChild(pill);
  pill.classList.toggle("inboard", !!bw);
  document.body.classList.toggle("music-on", on && !bw);
}
["play", "playing", "pause", "ended", "emptied"].forEach((ev) => Music.audio.addEventListener(ev, musicPill));
// Only ever one song at a time: when a music-tab song starts, the welcome song stops.
// (welcomeSong() in 14c pauses Music.audio the other way round.)
Music.audio.addEventListener("play", () => {
  if (typeof stopWelcome === "function" && WelcomeSong.playing) stopWelcome(true);
});
$("#musicPillStop").onclick = () => {
  Music.audio.pause();
  $("#nowPlaying").textContent = "Paused";
  musicPill();
};
