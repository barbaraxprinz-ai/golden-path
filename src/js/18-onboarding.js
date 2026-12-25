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
    html: `<p>Tap <b>Roll</b>. Your figure walks along the golden path.</p><p>Where you land, a <b>card</b> opens. Read it aloud and answer from your heart. There is no right or wrong.</p><p class="hint">🤍 You may always tap <b>Keep in my heart</b> instead.</p>`,
  },
  {
    icon: "🃏",
    title: "Fields and cards",
    html: `<p>The symbol on a field shows which card waits there:</p><p>✦ <b>Insight</b> – a question for your heart<br>⇄ <b>Choice</b> – you choose the way<br>◯ <b>Pearl</b> – a gift of wisdom<br>◆ <b>Gate</b> – a pause and a blessing</p><p class="hint">All symbols: “✦ Field guide” under the board.</p>`,
  },
  {
    icon: "☀",
    title: "Energy and light",
    html: `<p><b>🔋 Energy</b> – your battery. Rest, songs and hugs fill it up.</p><p><b>◯ Pearls</b> – the wisdom you collect.</p><p><b>✦ Light</b> – one light for everyone. Every kind act makes it grow.</p>`,
  },
  {
    icon: "♡",
    title: "Helping each other",
    html: `<p>New buttons appear under the dice:</p><p><b>♡ Heart</b> – ask for help<br><b>❤ Love</b> – send light to someone<br><b>🤝 Together</b> – walk a step together</p><p class="hint">🎁 A card feels meant for someone else? Tap <b>Gift</b>.</p>`,
  },
  {
    icon: "✨",
    first: {
      title: "Now walk on freely",
      html: `<p>You know everything you need. Little surprises may come now – gently.</p><p class="hint">On your next journey new doors open. Enjoy ✦</p>`,
    },
    title: "Now the full journey begins",
    html: `<p>New powers: <b>✨ Beam-ON</b> · <b>🛡 Guardian</b> · <b>🪄 Magic cards</b> · <b>🪽 Big Flap of Wings</b>.</p><p>Surprises and little wonders may appear at any time now.</p><p class="hint">Enjoy the journey ✦</p>`,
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
