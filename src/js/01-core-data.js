/* ===================== CORE DATA ===================== */
const D = window.GAME_DATA,
  LB = window.buildLabyrinth();
LB.entrance = { x: LB.entrance.x, y: LB.entrance.y + 60 };
const N = 40,
  GATE_POS = [3, 6, 10, 13, 16, 20, 23, 26, 30, 33, 36, 39];
const PCOLS = ["#2849a8", "#c0263a", "#2f8f5b", "#e2702a", "#7d4fb3", "#e79bb5", "#1a8a8a"];
const D2 = window.GAME_DATA2 || {};
if (D2.gates && D2.gates.length === 12) D.gates = D2.gates;
const DK = D.decks;
if (D2.shine)
  DK.shine = {
    name: "High Vibration",
    color: "#e8c13a",
    cards: D2.shine.map((w) => ({
      title: w.word,
      text: "Share one thing you are grateful for that relates to this word. Then everyone may share theirs.",
      prompt: "Create your own affirmation – or speak: “" + w.affirmation + "”",
    })),
  };
if (D2.gratitude)
  DK.gratitude = {
    name: "Moments of Gratitude",
    color: "#e79bb5",
    cards: D2.gratitude.map((g) => ({
      title: g.title,
      text: g.text,
      prompt: "When did you last feel this – and whom would you like to thank?",
    })),
  };
if (D2.planets)
  DK.planets = {
    name: "Jump & Learn · Planets",
    color: "#3b5bb5",
    cards: D2.planets.map((x) => ({ title: x.name, sub: x.gift, text: x.text, effect: x.effect })),
  };
const D3 = window.GAME_DATA3 || {};
{
  const w = (D3.wings || [])
    .map((x) => ({ title: x.title, sub: "Spread your wings", text: x.text, effect: x.effect }))
    .concat((D2.wings || []).map((x) => ({ title: x.title, sub: x.verb, text: x.text, effect: "minute" })));
  if (w.length) DK.wings = { name: "Flap of Wings", color: "#2bb3b1", cards: w };
}
if (D3.prayers && DK.prayers) DK.prayers.cards = DK.prayers.cards.concat(D3.prayers);
if (D3.bridge) DK.bridge = { name: "Bridge of Light · Here & There", color: "#8fa8ff", cards: D3.bridge };
if (D3.treasures) DK.treasures = { name: "Treasures of the Path", color: "#f2cf6b", cards: D3.treasures };
if (D3.elevator) DK.elevator = { name: "Lifted by Light", color: "#f6d77e", cards: D3.elevator };
if (D3.film) DK.film = { name: "Director's Chair · The Film of Your Life", color: "#d98a5a", cards: D3.film };
if (D3.helping) DK.helping = { name: "Helping Hands & Open Doors", color: "#8fd0a8", cards: D3.helping };
if (D3.held) DK.held = { name: "Held & Guided · Words of Light", color: "#f6e3a8", cards: D3.held };
if (D3.communication) DK.comm = { name: "Clear Communication", color: "#7fc8f0", cards: D3.communication };
if (D3.radiate) DK.radiate = { name: "Radiate Your Light", color: "#fff1b0", cards: D3.radiate };
// Sacred numbers: one deck per number, each with as many cards as its number.
const SACRED = D3.sacredNumbers || [];
SACRED.forEach((s) => (DK["num" + s.n] = { name: s.name, color: s.color, cards: s.cards, n: s.n }));
if (D3.numbers2) DK.numwis = { name: "Number Wisdom", color: "#e6c463", cards: D3.numbers2 };
if (D3.switch)
  DK.switch = {
    name: "The Switch",
    color: "#c9952e",
    cards: D3.switch.map((c) => ({ ...c, title: c.from + " → " + c.to })),
  };
if (D3.family) DK.family = { name: "Family & Togetherness", color: "#e07a5f", cards: D3.family };
if (D3.birds) DK.birds = { name: "Birds of the Sky", color: "#6aa8d8", cards: D3.birds };
if (D3.flowers) DK.flowers = { name: "Flower Garden", color: "#e88aa8", cards: D3.flowers };
if (D3.recharge) DK.recharge = { name: "Recharge Station", color: "#7ad08a", cards: D3.recharge };
if (D3.lightEnergy) DK.lightenergy = { name: "Light & Energy", color: "#f2c94c", cards: D3.lightEnergy };
if (D3.beyond) DK.beyond = { name: "Connected Beyond", color: "#9ab8e0", cards: D3.beyond };
if (D3.talents) DK.talents = { name: "Hidden Talents", color: "#7ac8d8", cards: D3.talents };
if (D3.oneLight) DK.onelight = { name: "One Light, Many Paths", color: "#f2d98a", cards: D3.oneLight };
if (D3.rooms) DK.rooms = { name: "Rooms of Imagination", color: "#e07ab0", cards: D3.rooms };
if (D3.riddles) DK.riddles = { name: "Riddles of the Path", color: "#8a6ad0", cards: D3.riddles };
if (D3.moments) DK.moments = { name: "Moments of Life · Ups & Downs", color: "#c86a8a", cards: D3.moments };
if (D3.breath) DK.breath = { name: "Ruach · Breath of Wind", color: "#a8d4e8", cards: D3.breath };
if (D3.chalice) DK.chalice = { name: "The Chalice", color: "#4aa0c8", cards: D3.chalice };
if (D3.guides) DK.guides = { name: "Your Guides", color: "#c8a8e8", cards: D3.guides };
if (D3.teachersAround) DK.teachersAround = { name: "Teachers All Around", color: "#d8a050", cards: D3.teachersAround };
if (D3.teacher) DK.teacher = { name: "Become the Teacher", color: "#d8a050", cards: D3.teacher };
if (D3.again) DK.again = { name: "Walk It Again", color: "#8ab890", cards: D3.again };
if (D3.colors40 && DK.colors) {
  DK.colors.cards = D3.colors40;
  DK.colors.name = "40 Colours of Life";
}
if (D3.animalsPlus && DK.animals) {
  const have = new Set(DK.animals.cards.map((c) => c.title));
  DK.animals.cards = DK.animals.cards.concat(D3.animalsPlus.filter((c) => !have.has(c.title)));
}
if (D3.crystals) DK.crystals = { name: "Crystal Pocket", color: "#9ad0e8", cards: D3.crystals };
if (D3.wings2) DK.wings2 = { name: "Spinning Wings", color: "#2ac0d8", cards: [{ title: "Spinning Wings" }] };
if (D3.wheel) DK.wheel = { name: "Wheel of Growth", color: "#e02aa0", cards: [{ title: "Wheel of Growth" }] };
DK.balance = { name: "Two Energies", color: "#b89ae0", cards: [{ title: "Two Energies" }] };
if (D3.onwords)
  DK.onwords = { name: "Shine-ON", color: "#d9a520", cards: D3.onwords.map((c) => ({ ...c, title: c.word })) };
if (D3.laws) DK.laws = { name: "Universal Laws", color: "#8a7a5a", cards: D3.laws };
DK.rise = { name: "R.I.S.E.", color: "#e0a020", cards: [{ title: "Where are you on the path?" }] };
if (D3.living) DK.living = { name: "The Honest Step", color: "#d0a040", cards: D3.living };
if (D3.archetypesPlus && !D.archetypes.some((a) => a.id === "alchemist")) D.archetypes.push(...D3.archetypesPlus);
if (D3.sun) DK.sun = { name: "Rays of the Sun", color: "#ffc83a", cards: D3.sun };
if (D3.walk) DK.walk = { name: "Walk Your Path", color: "#e0b070", cards: D3.walk };
if (D3.emotions)
  DK.emotions = { name: "Alchemy of Feelings", color: "#b880d0", cards: [{ title: "Alchemy of Feelings" }] };
if (D3.love) DK.love = { name: "The Web of Love", color: "#e88aa8", cards: D3.love };
if (D3.magic) DK.magic = { name: "Magic from Within", color: "#f0c860", cards: D3.magic };
if (D3.herenow) DK.herenow = { name: "Here & Now", color: "#7ab8d8", cards: D3.herenow };
if (D3.stream) DK.stream = { name: "The Golden Stream", color: "#e0b040", cards: D3.stream };
if (D3.possibilities) DK.possibilities = { name: "Field of Possibilities", color: "#f2c83a", cards: D3.possibilities };
if (D3.canvas) DK.canvas = { name: "The Blank Canvas", color: "#e8c13a", cards: D3.canvas };
if (D3.funny) DK.funny = { name: "Funny Moments & Happy Coincidences", color: "#ffb84a", cards: D3.funny };
if (D3.obstacles) DK.obstacles = { name: "Obstacles & Closed Doors", color: "#8a7a6a", cards: D3.obstacles };
if (D3.chambers) DK.chambers = { name: "Hidden Chambers", color: "#b89a5a", cards: D3.chambers };
if (D3.quietFeathers) DK.quietFeathers = { name: "The Quiet Feather", color: "#cbb98a", cards: D3.quietFeathers };
if (D3.extraSenses) DK.extraSenses = { name: "Your Extra Senses", color: "#9f7fd8", cards: D3.extraSenses };
if (D3.carOfLife) DK.carOfLife = { name: "The Car of Life", color: "#e0a83a", cards: D3.carOfLife };
if (D3.empathy) DK.empathy = { name: "Heart to Heart", color: "#e88aa8", cards: D3.empathy };
if (D3.journeys) DK.journeys = { name: "Journeys & Portals", color: "#b07ae0", cards: D3.journeys };
if (D3.chests) DK.chests = { name: "Treasure Chests", color: "#e6a83a", cards: D3.chests };
if (D3.signs)
  DK.signs = {
    name: "Signs, Numbers & Messages",
    color: "#6aa9e0",
    cards: D3.signs.concat(D3.numbers || [], D3.messages || [], D3.signs2 || []),
  };
DK.core.name = "Golden Values";
DK.core.cards = [
  {
    title: "Creation",
    key: "Creation",
    text: "You are a creator. Out of your own creation, new worlds begin.",
    affirmation: "I create my life with joy.",
  },
  {
    title: "Motivation",
    key: "Motivation",
    text: "Find the spark that lights your inner fire. Keep your vision in sight.",
    affirmation: "I am moved by my heart's vision.",
  },
  {
    title: "Connection",
    key: "Connection",
    text: "Everything is connected in a golden web. You are never alone.",
    affirmation: "I am connected to all that is.",
  },
  {
    title: "Devotion",
    key: "Devotion",
    text: "Where you put your devotion, your path begins to shine.",
    affirmation: "I give my heart to what I love.",
  },
  {
    title: "Celebration",
    key: "Celebration",
    text: "Celebrate every step – the small ones too. Life is a gift.",
    affirmation: "I celebrate my life today.",
  },
  {
    title: "Illumination",
    key: "Illumination",
    text: "When the inner light awakens, the Golden Path appears.",
    affirmation: "My light shines for me and for others.",
  },
  {
    title: "Elevation",
    key: "Elevation",
    text: "Rise above old patterns. Your soul is growing with every experience.",
    affirmation: "I rise into my highest potential.",
  },
];
function values(q) {
  return [
    ...new Set(
      q.gems
        .map((g) => D.gates[g].quality)
        .concat(
          q.keys.map((k) => DK.core.cards[k].key),
          q.extra || [],
        ),
    ),
  ];
}
const DECKVAL = {
  together: "Congregation",
  sun: "Illumination",
  herenow: "Observation",
  stream: "Animation",
  possibilities: "Expansion",
  canvas: "Manifestation",
  breath: "Revelation",
  chalice: "Restoration",
  guides: "Invitation",
  teacher: "Expression",
  again: "Reflection",
  love: "Appreciation",
  emotions: "Liberation",
  walk: "Dedication",
};
function addVal(q, v) {
  if (!q || !v) return;
  q.extra = q.extra || [];
  if (q.extra.includes(v)) return;
  q.extra.push(v);
  log(q.name + " reaches the value of " + v + ".");
  try {
    toast("✦ " + q.name + " reaches " + v);
  } catch (e) {}
}
const ALLVALUES = D.gates
  .map((g) => g.quality)
  .concat(
    DK.core.cards.map((c) => c.key),
    (D3.newValues || []).filter(
      (v) => !D.gates.some((g) => g.quality === v) && !DK.core.cards.some((c) => c.key === v),
    ),
  );
const ELEMENTS =
  D2.elements && D2.elements.length
    ? D2.elements
    : [
        {
          id: "air",
          name: "Air",
          gift: "Inspiration",
          text: "Air gives you inspiration, a clear mindset and new ideas from deep within.",
        },
        {
          id: "fire",
          name: "Fire",
          gift: "Energy",
          text: "Fire clears your pathway, gives you energy to move forward and protection.",
        },
        {
          id: "earth",
          name: "Earth",
          gift: "Rooting",
          text: "Earth connects you to the sacred ground of Mother Earth and recharges body, mind and soul.",
        },
        {
          id: "water",
          name: "Water",
          gift: "Intuition",
          text: "Water helps you trust your intuition and release emotions that no longer serve you.",
        },
      ];
const ELICON = { air: "🌀", fire: "🔥", earth: "🌍", water: "💧" };
const SIGNS = [
  ["aries", "Aries", "♈", "fire"],
  ["taurus", "Taurus", "♉", "earth"],
  ["gemini", "Gemini", "♊", "air"],
  ["cancer", "Cancer", "♋", "water"],
  ["leo", "Leo", "♌", "fire"],
  ["virgo", "Virgo", "♍", "earth"],
  ["libra", "Libra", "♎", "air"],
  ["scorpio", "Scorpio", "♏", "water"],
  ["sagittarius", "Sagittarius", "♐", "fire"],
  ["capricorn", "Capricorn", "♑", "earth"],
  ["aquarius", "Aquarius", "♒", "air"],
  ["pisces", "Pisces", "♓", "water"],
];
const ELNATURE = {
  earth: ["stable and grounded", "rose quartz, carnelian, citrine, aquamarine, onyx, malachite"],
  air: [
    "lively, curious and communicative",
    "tiger’s eye, citrine, smoky quartz, lapis lazuli, pearls, hawk’s eye, turquoise, amazonite",
  ],
  water: [
    "kind-hearted, very intuitive and healing – a natural guide",
    "aventurine, chrysoprase, agate, carnelian, dolomite, amethyst, moonstone",
  ],
  fire: [
    "passionate, spontaneous and goal-oriented – quick to ignite",
    "carnelian, jasper, rock crystal, diamond, chalcedony, sodalite",
  ],
};
function signOf(q) {
  return SIGNS.find((x) => x[0] === q.sign);
}
const T = {
  // field types
  C: { deck: "choice", name: "Choice", sym: "⇄" },
  I: { deck: "insight", name: "Insight", sym: "✧" },
  P: { deck: "pearls", name: "Pearl of Wisdom", sym: "◯" },
  A: { deck: "animals", name: "Power Animal", sym: "❦" },
  F: { deck: "colors", name: "Color", sym: "◐" },
  B: { deck: "prayers", name: "Prayer", sym: "✦" },
  M: { deck: "together", name: "Togetherness", sym: "∞" },
  S: { deck: "steps", name: "Golden Step", sym: "▲" },
  L: { deck: "loops", name: "Loop / Crossing", sym: "↺" },
  R: { deck: null, name: "Stillness", sym: "·" },
  G: { deck: null, name: "Gemstone Gate", sym: "◆" },
  H: { deck: "shine", name: "High Vibration", sym: "☀" },
  Y: { deck: "gratitude", name: "Gratitude", sym: "♡" },
  J: { deck: "planets", name: "Jump & Learn", sym: "♃" },
  W: { deck: "wings", name: "Flap of Wings", sym: "〰" },
  K: { deck: "bridge", name: "Bridge of Light", sym: "☽" },
  Z: { deck: "treasures", name: "Treasure", sym: "✦" },
  Q: { deck: "chests", name: "Treasure Chest", sym: "❖" },
  U: { deck: "moments", name: "Moment of Life", sym: "∿" },
  E: { deck: "recharge", name: "Recharge Station", sym: "💛" },
  N: { deck: "numwis", name: "Number Wisdom", sym: "#" },
  O: { deck: "radiate", name: "Radiate Your Light", sym: "☼" },
  V: { deck: "comm", name: "Clear Communication", sym: "❝" },
  X: { deck: "helping", name: "Helping Hands", sym: "✋" },
  D: { deck: null, name: "Stepping Stones", sym: "◍" },
  T: { deck: "film", name: "Director's Chair", sym: "🎬" },
  "~": { deck: null, name: "Portal · Journey", sym: "◎" },
  "!": { deck: "funny", name: "Funny Moment", sym: "☺" },
  c: { deck: "canvas", name: "Blank Canvas", sym: "🎨" },
  h: { deck: "herenow", name: "Here & Now", sym: "◉" },
  "≈": { deck: "stream", name: "The Golden Stream", sym: "≈" },
  o: { deck: "possibilities", name: "Field of Possibilities", sym: "✺" },
  w: { deck: "breath", name: "Ruach · Breath of Wind", sym: "≋" },
  k: { deck: "chalice", name: "The Chalice", sym: "🜄" },
  g: { deck: "guides", name: "Your Guides", sym: "🕊" },
  t: { deck: "teacher", name: "Become the Teacher", sym: "✎" },
  r: { deck: "again", name: "Walk It Again", sym: "↻" },
  l: { deck: "love", name: "The Web of Love", sym: "❤" },
  v: { deck: "crystals", name: "Crystal Pocket", sym: "◇" },
  z: { deck: "wings2", name: "Spinning Wings", sym: "✣" },
  u: { deck: "wheel", name: "Wheel of Growth", sym: "✇" },
  b: { deck: "balance", name: "Two Energies", sym: "☯" },
  n: { deck: "onwords", name: "Shine-ON", sym: "ON" },
  j: { deck: "laws", name: "Universal Laws", sym: "⚖" },
  a: { deck: "rise", name: "R.I.S.E. Journey", sym: "⟡" },
  e: { deck: "living", name: "The Honest Step", sym: "⟐" },
  s: { deck: "sun", name: "Rays of the Sun", sym: "☀" },
  y: { deck: "walk", name: "Walk Your Path", sym: "👣" },
  x: { deck: "emotions", name: "Alchemy of Feelings", sym: "❂" },
  q: { deck: "lightenergy", name: "Light & Energy", sym: "⚡" },
  d: { deck: "riddles", name: "Riddle Door", sym: "🔐" },
  m: { deck: "rooms", name: "Rooms of Imagination", sym: "🎨" },
  "^": { deck: "elevator", name: "Lifted by Light", sym: "⇧" },
  p: { deck: "empathy", name: "Heart to Heart", sym: "❣" },
  f: { deck: "carOfLife", name: "The Car of Life", sym: "🚗" },
  i: { deck: "extraSenses", name: "Your Extra Senses", sym: "👁" },
};
Object.keys(T).forEach((k) => {
  if (T[k].deck && !DK[T[k].deck]) T[k].deck = "pearls";
});
const ringCol = (k) =>
  k === "R" ? "#cfd8de" : k === "G" ? "#fff" : (DK[T[k].deck] && DK[T[k].deck].color) || "#b08d3c";
const DESC = {
  C: "Draw a Choice Card. Decide from the heart – or take the loop to think it over. +1 pearl",
  I: "Draw an Insight Card and reflect on its lesson. +1 pearl",
  P: "Draw a Pearl of Wisdom and share a piece of your story. +1 pearl",
  A: "A Power Animal joins you as a companion. +1 pearl",
  F: "Draw a Color and feel its quality. +1 pearl",
  B: "Speak a prayer or blessing together. +2 shared light",
  M: "A Togetherness task for the whole circle.",
  S: "A conscious pause and a decision from the heart. Reward: +1 pearl and a Core Key",
  L: "A crossing: take the Loop of Reflection (pause one turn, Loop card, +1 pearl) or continue.",
  R: "Stillness round: everyone closes their eyes for 20 seconds – then each says one word that came. Everyone +1 pearl",
  G: "A gemstone gate of higher consciousness: answer its question and take the crystal.",
  H: "High Vibration: read the word, share a gratitude, create an affirmation. Everyone +1 pearl",
  Y: "A moment of gratitude: share when you felt it. +1 pearl",
  J: "Jump & Learn: visit a planet and bring back its special power or wisdom.",
  K: "Bridge of Light: feel the connection between here and there – then move on.",
  w: "Ruach · Breath of Wind: wind, breath and spirit. Stillness, conscious breathing, listening to whispers, watching for signs.",
  k: "The Chalice: like a pond fed by a living spring – let wisdom flow in and out. Keep the balance between receiving and giving.",
  g: "Your Guides: humans, angels, spirit animals and the dragonfly give you strength on your path.",
  t: "Become the Teacher: share a lesson from your life – everyone +1 pearl, you +1 Knowledge Token.",
  v: "Crystal Pocket: you find a crystal – a short message and a playful task. Keep it in your pocket.",
  z: "Spinning Wings: spin the wings – straight ahead, right, left, up, stop and listen, or meet someone. Which impulse guides you?",
  u: "Wheel of Growth: spiritual growth is a cycle – quietness, impulse, creating, overcoming, celebrating. Spin the wheel!",
  b: "Two Energies: the feminine way (receive, listen, rest) and the masculine way (act, move, finish) – best of all, both in harmony.",
  n: "Shine-ON: one golden word ending in “-on” – a short message and a playful task. Switch yourself ON!",
  j: "Universal Laws: oneness, detachment, polarity, rhythm, cause and effect, correspondence, inspired action – one law and one question.",
  a: "R.I.S.E. Journey: where are you on the path today – Remembrance, Integration, Service or Expression?",
  e: "The Honest Step: you don’t move because you drew a card – you move because you live it. Apply it now (walk 2) or admit you’re not ready yet (stay).",
  s: "Rays of the Sun: the sun gives warmth, love and light to each and every body – without judgement or distinction.",
  y: "Walk Your Path: a short guiding word for your next step – curious, courageous, open-hearted, aware.",
  x: "Alchemy of Feelings: name the feeling that is here – and discover the gift inside it. Every emotion can be transformed.",
  l: "The Web of Love: love yourself first, forgive, choose a clear yes – every thread of love lights up the web.",
  r: "Walk It Again: you may stop, go back, or begin again – until you understand the lesson.",
  h: "Here & Now: stay in this moment. Walk this one step consciously and observe.",
  "≈": "The Golden Stream: life force flows through every step. Go with the guiding flow – discover the light in every motion.",
  o: "Field of Possibilities: look at a situation through fear – and then with an open heart. Choose openness.",
  c: "The Blank Canvas: your life is not a finished story. Choose a colour and paint your next step.",
  "!": "A funny moment or a happy coincidence – laugh together and enjoy the little gift of life.",
  "~": "A portal opens: choose a journey – a forest path, a crystal cave, the stars … – and live three magical steps there. You return with a gift.",
  "^": "Lifted by Light: a ray of light lifts you – not faster, but higher. Your energy rises, and for a moment you see your path from above.",
  T: "Director's Chair: you are producer, director, author and actor of the film of your life. Who do you want to be?",
  D: "Stepping stones in the water: the sunshine hides the next step. Pause, change your angle – and a new path appears. Everything is possible.",
  X: "Helping Hands & Open Doors: a mentor, a kind word, a song, a symbol, a door that opens – help is always near.",
  V: "Clear Communication: What is said? What is heard? What does the other person need right now? Is it clear and obvious?",
  O: "Radiate Your Light: how to shine your own light in every step – content, steady, honest, loving, caring, reflecting. Your light lifts everyone.",
  N: "Number Wisdom: learn the meaning of a number (0 Pluto · 1 Sun · 2 Moon · 3 Mars · 4 Mercury · 5 Faith · 6 Venus · 7 Saturn · 8 Uranus · 9 Jupiter · 10 Medium).",
  E: "A recharge station: a tiny pause to fill your energy battery. +2 energy",
  U: "A moment of life – up or down. Learn how to transform it, and see the support that appears.",
  Q: "A treasure chest with a little riddle from real life: find the little happiness!",
  Z: "A treasure of the path: discover, reflect and move on.",
  i: "Your Extra Senses: we are more than five senses – clear seeing, hearing, feeling, knowing and more",
  f: "The Car of Life: your body is the car, your soul is the driver – check up, refuel, switch your headlights ON",
  p: "Heart to Heart: feel with each other – guess what a fellow traveller feels right now. Everyone +1 pearl",
  W: "Flap of Wings: a one-minute action to create, change, open up or serve. +1 pearl",
};
const SETS = [
  {
    id: "wisdom",
    name: "Game ©WISDOM 2020",
    desc: "Barbara's original journey: pearls of wisdom, high vibration words, planets, Flap of Wings and golden steps.",
  },
  {
    id: "path",
    name: "The Golden Path",
    desc: "The balanced journey: choices, insights, pearls, animals, prayers and togetherness.",
  },
  {
    id: "animals",
    name: "Power Animal Journey",
    desc: "More power animals and colors – each traveller gathers a family of companions.",
  },
  { id: "heart", name: "Heart Circle", desc: "For groups & workshops: more togetherness, prayers and stillness." },
];
const TURN_FIELDS = [...new Set((LB.turns || []).map((t) => t.field))].filter(
  (f) => f >= 2 && f <= N - 1 && !GATE_POS.includes(f),
);
const MIX = {
  wisdom: "P!HW~JCTYSSQ~U!EEDD^OVXK",
  path: "C!IT~PAMBSSQ!E~DD^OVXFWK",
  animals: "AA~F!CTPSSQ~U!EDD^OVXWMB",
  heart: "M!~BBRCTYSSQU~!ED^NOVXKP",
};
const CORE = "QQQSSE~!pfihsFneddm",
  ROTATE = "cowkgtrlyyxvubzjaq";
function buildMap(set, seedIn, level) {
  const m = [];
  for (let i = 1; i <= N; i++) m.push(GATE_POS.includes(i) ? "G" : "");
  TURN_FIELDS.forEach((f) => {
    if (m[f - 1] !== "G") m[f - 1] = "L";
  });
  const free = m.map((c, i) => (c ? null : i)).filter((x) => x !== null);
  let seed = (seedIn || [...set.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) % 2147483647 || 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // every journey: 3 treasure chests, 2 golden steps, one field of stillness, one Golden Stream field, a recharge station, a portal, a funny moment and a blank canvas – the rest is drawn from the set's flavour
  const flav = (MIX[set.id] || "PICAHM").split("").filter((c) => !"QS".includes(c));
  for (let i = flav.length - 1; i > 0; i--) {
    const j = (rnd() * (i + 1)) | 0;
    [flav[i], flav[j]] = [flav[j], flav[i]];
  }
  const rot = ROTATE.split("");
  for (let i = rot.length - 1; i > 0; i--) {
    const j = (rnd() * (i + 1)) | 0;
    [rot[i], rot[j]] = [rot[j], rot[i]];
  }
  // stages of the journey: 1 = First Light (only the gentle basics), 2 = Deeper (core decks), 3 = all doors open
  const lv = level || 3;
  const base = lv === 1 ? "QQQSSR≈E~!p" : lv === 2 ? "R≈" + CORE : "R≈" + CORE + [...new Set(rot)].slice(0, 4).join("");
  let pool = base
    .split("")
    .filter((c) => T[c])
    .concat(lv === 1 ? flav.filter((c) => "PICAMYHW".includes(c)) : flav)
    .slice(0, free.length);
  while (pool.length < free.length) pool.push("PICAHM"[pool.length % 6]);
  for (let t = 0; t < 200; t++) {
    const q = pool.slice();
    for (let i = q.length - 1; i > 0; i--) {
      const j = (rnd() * (i + 1)) | 0;
      [q[i], q[j]] = [q[j], q[i]];
    }
    const tmp = m.slice();
    free.forEach((idx, k) => (tmp[idx] = q[k]));
    if (tmp.every((c, i) => i === 0 || c !== tmp[i - 1] || c === "G")) {
      return tmp;
    }
  }
  free.forEach((idx, k) => (m[idx] = pool[k]));
  return m;
}
SETS.forEach((s) => (s.map = buildMap(s)));

/* ===== Stages of the journey (First Light · Deeper · Full Golden Path) ===== */
// surprise events between and inside cards – fewer on the first journeys
const LEVEL_KNOBS = {
  QFEATHER_P: 0.03,
  TICKET_P: 0.003,
  PEACE_P: 0.03,
  FEATHER_P: 0.025,
  FCARD_P: 0.04,
  OPP_P: 0.07,
  BEAM_P: 0.03,
  SECRET_P: 0.05,
  FOG_P: 0.06,
  MOON_P: 0.03,
  STAR_P: 0.025,
  WHEEL_P: 0.08,
  TAL_P: 0.3,
  ONE_P: 0.2,
  BEYOND_P: 0.3,
  BIRD_P: 0.3,
  SWITCH_P: 0.2,
  FAMILY_P: 0.22,
  FLOWER_P: 0.25,
  SACRED_P: 0.5,
};
function applyLevel(level) {
  const f = level === 1 ? 0.2 : level === 2 ? 0.6 : 1;
  Object.keys(LEVEL_KNOBS).forEach((k) => {
    if (f === 1) delete window[k];
    else window[k] = LEVEL_KNOBS[k] * f;
  });
}
function journeysDone() {
  try {
    return +localStorage.getItem("gp-journeys") || 0;
  } catch (e) {
    return 0;
  }
}
function suggestedLevel() {
  const n = journeysDone();
  return n === 0 ? 1 : n === 1 ? 2 : 3;
}
