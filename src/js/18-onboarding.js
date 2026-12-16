/* ===================== GUIDED FIRST JOURNEY (onboarding) =====================
   New players learn the game step by step over the first rounds instead of seeing everything at once.
   S.learn = {on:true, step:k}  – k = number of lessons already shown (0…5).
   One lesson at the start of each round (round = turns / players). Until the last lesson:
   - no random surprises (see learning() checks in nextTurn / walk / land),
   - the extra buttons appear only after their lesson (learnHide()).
   After lesson 5 the full game starts ("gp-learned" is remembered on this device).
*/
const LESSONS = [
  {
    icon: "🎲",
    title: "How a turn works",
    html: `<p><b>1.</b> When it is your turn, tap <b>Roll</b> at the bottom.</p><p><b>2.</b> Your figure walks along the golden path – watch the board.</p><p><b>3.</b> Where you land, a <b>card</b> opens. Read it aloud and answer from your heart. There is no right or wrong.</p><p>🤍 You never have to answer aloud. Tap <b>Keep in my heart</b> – that is always welcome.</p><p class="hint">Nobody wins – everyone arrives together in the Golden Heart.</p>`,
  },
  {
    icon: "🃏",
    title: "Fields and cards",
    html: `<p>Every field on the board has a colour and a symbol – it tells you which kind of card waits there:</p><p>✦ <b>Insight</b> – a question for your heart<br>⇄ <b>Choice</b> – you decide which way to go<br>◯ <b>Pearls of Wisdom</b> – a gift to keep<br>◆ <b>Gemstone gates</b> – a pause and a blessing</p><p class="hint">Tap “✦ Field guide” under the board to see all symbols.</p>`,
  },
  {
    icon: "☀",
    title: "Your energy and the shared light",
    html: `<p>Look at the bar at the top of the board:</p><p><b>🔋 Energy</b> is your battery. Worry, hurrying or the fog can drain it. Baby steps, power places, a hug or a song recharge it – and you can give energy away to help.</p><p><b>◯ Pearls</b> are the wisdom you collect.</p><p><b>✦ The light bar</b> belongs to everyone: every kind act makes it grow – together you fill it.</p><p class="hint">🎒 Your backpack keeps up to 5 cards to share at the end.</p>`,
  },
  {
    icon: "♡",
    title: "Your character and helping",
    html: `<p>You chose an <b>archetype</b> – Seeker, Healer, Creator or Guide. Each has its own gift.</p><p>New buttons appear now under the dice:</p><p><b>♡ Heart</b> – ask the others for help<br><b>❤ Love</b> – send light to another traveller<br><b>🤝 Together</b> – walk a step together</p><p>🎁 Does a card feel meant for someone else? Tap <b>Gift</b> – it goes into their backpack.</p><p class="hint">Helping others earns Knowledge Tokens.</p>`,
  },
  {
    icon: "✨",
    first: {
      title: "Now walk on freely",
      html: `<p>On this First Light journey everything stays simple: <b>♡ Heart</b>, <b>❤ Love</b>, <b>🤝 Together</b> and <b>☾ Silence</b>.</p><p>On your next journey new doors open: Beam-ON, the Guardian, magic cards, the Big Flap of Wings – and you may choose between two cards.</p><p>From now on little surprises may appear – gently.</p><p class="hint">Enjoy the journey ✦</p>`,
    },
    title: "Special powers – now the full journey begins",
    html: `<p>From now on you also have:</p><p><b>✨ Beam-ON</b> – once, travel to a place of power to recharge<br><b>🛡 Guardian</b> – once, protection on a hard field<br><b>🪄 Magic cards</b> – keep them for the right moment<br><b>🪽 Big Flap of Wings</b> – a great leap</p><p>And now the path opens fully: surprises, signs and little wonders may appear at any time.</p><p class="hint">Enjoy the journey ✦</p>`,
  },
];
function learning() {
  return !!(S && S.learn && S.learn.on && S.learn.step < LESSONS.length);
}
function learnHide(label) {
  if (!learning() || /Seek the flow/.test(label)) return false; // never hidden: nobody stays stuck
  const basic = /Heart|Love|Together|Silence|fog/.test(label);
  return S.learn.step < (basic ? 4 : 5);
}
/* Called by the turn pop-up before it shows. Returns true if a lesson card was opened instead. */
function learnTick() {
  if (!learning() || S.over) return false;
  const round = Math.floor((S.turnNo || 0) / Math.max(1, S.players.length));
  if (round < S.learn.step) return false;
  const k = S.learn.step,
    L = S.level === 1 && LESSONS[k].first ? { ...LESSONS[k], ...LESSONS[k].first } : LESSONS[k];
  S.learn.step++;
  save();
  const last = S.learn.step >= LESSONS.length;
  openCard({
    th: "gold",
    deck: `First journey · step ${k + 1} of ${LESSONS.length}`,
    title: L.icon + " " + L.title,
    emb: "",
    sfx: "none",
    html: `<div class="learn">${L.html}<div class="learn-dots">${LESSONS.map((_, i) => `<i class="${i <= k ? "on" : ""}"></i>`).join("")}</div></div>`,
    acts: [
      [
        last ? "Let’s go ✦" : "Got it ✦",
        () => {
          closeCard();
          if (last) {
            S.learn.on = false;
            try {
              localStorage.setItem("gp-learned", "1");
            } catch (e) {}
            confetti(40);
            toast("✦ The full journey begins – enjoy!");
          }
          refresh();
        },
        "gold",
      ],
    ].concat(
      last
        ? []
        : [
            [
              "Skip the introduction",
              () => {
                closeCard();
                S.learn.on = false;
                try {
                  localStorage.setItem("gp-learned", "1");
                } catch (e) {}
                refresh();
              },
              "ghost",
            ],
          ],
    ),
  });
  return true;
}
