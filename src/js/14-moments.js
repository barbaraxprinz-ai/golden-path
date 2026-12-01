/* ===== motion kit: confetti, flying letters, moving animals ===== */
const RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function confetti(n){if(RM())return;n=n||70;const cols=["#f2cf6b","#fff1c2","#e0465a","#2bb3b1","#7d4fb3","#2f8f5b","#e2702a","#2849a8","#ffffff"];
  for(let i=0;i<n;i++){const d=document.createElement("i");d.className="confetti";d.style.cssText=`left:${Math.random()*100}vw;background:${cols[i%cols.length]};width:${6+Math.random()*6}px;height:${8+Math.random()*10}px;animation-delay:${Math.random()*.6}s;animation-duration:${2.2+Math.random()*1.6}s;--rx:${(Math.random()*2-1)*120}px;--rot:${(Math.random()*4-2)*360}deg;border-radius:${Math.random()<.3?"50%":"2px"}`;document.body.appendChild(d);setTimeout(()=>d.remove(),4600)}sfx("pop")}
const LETTER_SVG=`<svg viewBox="30 180 964 470" width="260" height="127"><defs><radialGradient id="lhalo"><stop offset="0" stop-color="#fff6c8" stop-opacity=".85"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs><ellipse cx="512" cy="420" rx="480" ry="230" fill="url(#lhalo)"/><g stroke="#c9a73f" stroke-width="14" stroke-linecap="round"><line x1="412" y1="363" x2="375" y2="338"/><line x1="446" y1="330" x2="422" y2="292"/><line x1="482" y1="314" x2="471" y2="270"/><line x1="512" y1="310" x2="512" y2="265"/><line x1="542" y1="314" x2="553" y2="270"/><line x1="578" y1="330" x2="603" y2="292"/><line x1="612" y1="363" x2="649" y2="338"/></g><g class="lw-l" style="transform-origin:370px 470px"><image href="${WING_L}" x="66" y="271" width="311" height="286"/></g><g class="lw-r" style="transform-origin:654px 470px"><image href="${WING_R}" x="649" y="271" width="311" height="286"/></g><rect x="392" y="392" width="240" height="160" rx="18" fill="#fffaf0" stroke="#c9952e" stroke-width="7"/><path d="M392 402 L512 490 L632 402" fill="none" stroke="#c9952e" stroke-width="7"/><path d="M512 520 C482 497 482 470 502 473 C507 474 512 480 512 485 C512 480 517 474 522 473 C542 470 542 497 512 520Z" fill="#e0465a"/></svg>`;
function flyLetter(dir){if(RM())return;const d=document.createElement("div");d.className="flyletter "+(dir==="out"?"fl-out":"fl-in");d.innerHTML=LETTER_SVG;document.body.appendChild(d);sfx("wings");setTimeout(()=>d.remove(),2600)}
const ANMOVE={fly:["Robin","Swallow","Kingfisher","Crane","Nightingale","Sparrow","Blackbird","Stork","Eagle","Owl","Hummingbird","Raven","Swan","Falcon","Hawk","Peacock"],swim:["Dolphin","Koi Fish","Turtle","Seal","Otter","Penguin"],flutter:["Butterfly","Bee","Dragonfly","Ladybug","Bat"],hop:["Frog","Hare","Squirrel","Deer","Elk"],slither:["Snake","Chameleon","Spider","Mole"]};
function animalEmb(title){const e=AEMOJI[title]||"🐾";let k="walk";for(const t in ANMOVE)if(ANMOVE[t].includes(title))k=t;return `<div class="anim-emb an-${k}" aria-hidden="true"><span>${e}</span></div>`}
function goldenTicket(p){setTimeout(()=>confetti(90),300);S.ticket=p.name;chime("heart");sfx("sign");S.players.forEach(q=>{q.pearls++;energy(q,1)});log("🎫 "+p.name+" finds the Golden Ticket! Everyone receives a pearl and +1 energy.");refresh();
  openCard({th:"gold",deck:"A rare treasure",title:"You found it!",emb:ticketHTML(p.name),
    text:`<span class="lyrics" style="font-size:1.12rem;line-height:1.55">This is for you – for daring to walk, to grow, to share your pearls and to choose love, again and again.<br><br>A red thread runs through every life. But the golden thread is woven from what you learn, share and love along the way.<br><br>Life's little gold is everywhere. Today, it found you.<br><br><b>Shine on.</b><br><i>– Barbara</i></span>`,
    prompt:esc(p.name)+", make one wish for the whole circle – something you would love to do together.",reward:"For everyone: +1 pearl · +1 energy",
    acts:[["Thank you ✦ – we walk on",()=>{closeCard();resolve(p.pos)}]]})}
function done(fn){return()=>{closeCard();if(fn)fn();nextTurn()}}
function resolve(pos){
  {const q=cur();if(q&&q.lessons&&q.lessons.includes(pos)&&S._lesson!==pos&&DK.pearls){S._lesson=pos;q.lessons=q.lessons.filter(x=>x!==pos);const c=DK.pearls.cards[draw("pearls")];chime("pearl");
    openCard({th:"pearls",deck:"A lesson meant for you · "+esc(q.name),title:esc(c.title),sub:"Golden Pearl of Wisdom",emb:emblem("pearl"),text:esc(c.text),prompt:"This field was waiting for you since the journey began.",reward:"◯ +2 pearls",
      acts:[["I receive my pearl ◯",()=>{closeCard();q.pearls+=2;log(q.name+" receives a golden pearl meant only for them: "+c.title+".");resolve(pos)}]]});return}}
  S._lesson=null;
  if(S.hidden&&S.hidden[pos]&&S._chamber!==pos){S._chamber=pos;openChamber(pos,()=>resolve(pos));return}
  const p=cur(),c=curMap()[pos-1];DOTCTX=pos;
  if(c==="G"){const gi=GATE_POS.indexOf(pos),g=D.gates[gi],has=p.gems.includes(gi);chime("gate");momentMusic();
    openCard({th:{gem:g.color},deck:"Gate "+(gi+1)+" of 13 · a gift",title:g.gem+" Gate",sub:g.quality,emb:emblem("gate",g.color),text:g.line,prompt:g.question,html:`<p style="font-size:.92rem;color:#e9d9ae">“${esc(g.affirmation)}”</p>`+(D3.gateWisdom&&D3.gateWisdom[gi]?`<div class="gatedeep"><div class="gd-h">${esc(D3.gateWisdom[gi].angel)} · Gate of the ${esc(D3.gateWisdom[gi].dir)}</div>${esc(D3.gateWisdom[gi].deep)}<div class="gd-s">${esc((D3.gateBlessings||[])[gi]||"A gate of a single pearl – never shut.")}</div></div>`:"")+(D3.pathLaws&&D3.pathLaws[gi]?`<p class="lawline">✦ Law of the Path · ${esc(D3.pathLaws[gi][0])}<br><i>${esc(D3.pathLaws[gi][1])}</i></p>`:"")+songLine("gate"),
      reward:has?"You already carry "+g.quality+": +1 pearl":"You reach the value of "+g.quality+" · "+g.gem,acts:[["Enter the gate – the lights guide you ✦",done(()=>{if(has)p.pearls++;else p.gems.push(gi);log(p.name+" reaches "+g.quality+" at the "+g.gem+" Gate.")})]]});return}
  if(c==="R"){momentMusic();openCard({th:"pearls",deck:"Stillness",title:"Field of Stillness",emb:emblem("pearl"),text:"In stillness the path becomes visible. Everyone closes their eyes and breathes together.",timer:30,reward:"Everyone +1 pearl",
      acts:[["We kept the silence",done(()=>{S.players.forEach(q=>{q.pearls++;energy(q,1)});chime("pearl");log("Shared stillness – everyone +1 pearl · +1 energy.")})]]});return}
  if(c==="D"){steppingStones();return}
  if(c==="~"){startJourney();return}
  if(c==="L"){openCard({th:"loops",deck:"Crossing",title:"A turning point",sub:"Do you need time?",emb:emblem("sym","↺"),text:vary("turn",["Here the path turns. You may step into the Loop of Reflection: pause for one turn, rethink a decision, and receive a pearl.","The path bends back on itself. Would you like to pause in the Loop of Reflection for one turn and look at a decision again? A pearl waits for you.","A quiet bend in the labyrinth. Step into the Loop of Reflection if you need time: one turn of stillness, one pearl of wisdom.","At every turn you may choose again. Rest in the Loop of Reflection for one turn – and receive a pearl."]),
      acts:[["Take the loop",()=>{closeCard();takeLoop()}],["Continue on the path",done(),"ghost"]]});return}
  if(c==="S"){if(!playRole("dream"))momentMusic();const card=DK.steps.cards[draw("steps")];
    sfx("stairs");openCard({sfx:"none",th:"steps",deck:DK.steps.name,title:esc(card.title),emb:coinStairs(),text:esc(card.text),prompt:esc(card.prompt),reward:"Reward: +1 pearl and a Golden Value",
      acts:[["My heart has decided",()=>{closeCard();p.pearls++;giveKey(p)}]].concat(S.players.some((q,i)=>i!==S.turn&&!q.done)?[["Free Will: let someone step forward instead",()=>{closeCard();pick("Who steps forward instead of you?",S.players.map((q,i)=>i).filter(i=>i!==S.turn&&!S.players[i].done),i=>{const q=S.players[i];q.pos=Math.min(N,q.pos+1);p.tokens++;p.pearls++;chime("pearl");log(p.name+" uses Free Will: "+q.name+" steps forward (+1 Knowledge Token).");nextTurn()})},"opt"]]:[])});return}
  drawDeck(T[c].deck);
}
function takeLoop(){const p=cur(),card=DK.loops.cards[draw("loops")];p.skip=true;
  openCard({th:"loops",deck:DK.loops.name,title:esc(card.title),emb:emblem("sym","↺"),text:esc(card.text),reward:"You pause one turn. Next turn: +1 pearl",
    acts:[["I take my time",done(()=>log(p.name+" steps into a Loop of Reflection."))]]})}
function giveKey(p){
  const free=DK.core.cards.map((_,i)=>i).filter(i=>!p.keys.includes(i));
  if(!free.length){p.pearls++;log(p.name+" already holds all 7 keys (+1 pearl).");nextTurn();return}
  const k=free[Math.random()*free.length|0],card=DK.core.cards[k];p.keys.push(k);chime("gate");
  openCard({th:"gold",deck:"Golden Value · reached",title:esc(card.title),sub:esc(card.key),emb:emblem("heart"),text:esc(card.text),prompt:"“"+esc(card.affirmation)+"”",
    acts:[["I embrace "+esc(card.key)+" ✦",done(()=>log(p.name+" reaches the value of "+card.key+"."))]]});
}
function drawDeck(deck){
  if(S&&DK.talents&&["treasures","chests","canvas","teacher"].includes(deck)&&Math.random()<(window.TAL_P||.3))deck="talents";
  if(S&&DK.onelight&&["prayers","love","herenow","radiate"].includes(deck)&&Math.random()<(window.ONE_P||.2))deck="onelight";
  if(S&&S.beyond&&deck!=="beyond"&&DK.beyond&&["signs","love","insight","pearls","gratitude","held","herenow"].includes(deck)&&Math.random()<(window.BEYOND_P||.3))deck="beyond";
  if(S&&DK.birds&&["animals","signs"].includes(deck)&&Math.random()<(window.BIRD_P||.3))deck="birds";
  if(S&&DK.switch&&["emotions","calmFirst","love","walk","herenow","breath"].includes(deck)&&Math.random()<(window.SWITCH_P||.2))deck="switch";
  if(S&&DK.family&&["love","together","gratitude","helping","shine","colors"].includes(deck)&&Math.random()<(window.FAMILY_P||.22))deck="family";
  if(S&&DK.flowers&&["colors","gratitude","pearls","love"].includes(deck)&&Math.random()<(window.FLOWER_P||.25))deck="flowers";
  const p=cur();let swapped=false;
  const show=idx=>{const card=DK[deck].cards[idx];if(DECKVAL[deck])addVal(p,DECKVAL[deck]);const swap=p.arch==="seeker"&&!swapped&&!p.swapUsed?[["↻ Another card",()=>{swapped=true;p.swapUsed=true;show(draw(deck))},"ghost"]]:[];
    const base={th:deck==="colors"?{col:card.hex}:deck,deck:DK[deck].name,title:esc(card.title),corner:deckSym(deck),dk:deck};
    if(deck==="choice"){openCard({...base,emb:emblem("sym","⇄"),text:esc(card.text),html:songLine("choice"),reward:"◯ a pearl may come for a decision from the heart",
      acts:[["A · "+esc(card.a),done(()=>{maybePearl(p);p.choices.push(card.title+": "+card.a);log(p.name+" chooses: “"+card.a+"”");chime("pearl")}),"opt"],
            ["B · "+esc(card.b),done(()=>{maybePearl(p);p.choices.push(card.title+": "+card.b);log(p.name+" chooses: “"+card.b+"”");chime("pearl")}),"opt"],
            ["↺ I need time – take the loop",()=>{closeCard();takeLoop()},"ghost"]].concat(swap)});return}
    if(deck==="colors"){openCard({...base,emb:emblem("color",card.hex),text:esc(card.text),prompt:esc(card.prompt),reward:"◯ a pearl may come",acts:[["Shared ✓",done(()=>{maybePearl(p);chime("pearl")})]].concat(swap)});return}
    if(deck==="switch"){const sw=`<svg class="emb swsvg" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="swg"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs><circle class="sw-glow" cx="60" cy="60" r="56" fill="url(#swg)"/><rect x="38" y="22" width="44" height="76" rx="10" fill="#fffaf0" stroke="#c9952e" stroke-width="3"/><rect x="48" y="34" width="24" height="52" rx="6" fill="#1b1712"/><g class="sw-lever"><rect x="50" y="62" width="20" height="22" rx="5" fill="#c9952e"/></g><text class="sw-off" x="60" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#7a5a14">OFF</text><text class="sw-on" x="60" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#c9952e">ON ✦</text></svg>`;
      openCard({...base,th:"gold",title:`<span class="swfrom">${esc(card.from)}</span> → <span class="swto">${esc(card.to)}</span>`,emb:sw,text:`<b>Feel it.</b> ${esc(card.feel)}`,prompt:`<b>Switch ON.</b> ${esc(card.switch)}`,reward:"☀ +1 energy · ◯ a pearl may come",
        acts:[["💡 I switch ON",()=>{const e=document.querySelector(".swsvg");if(e)e.classList.add("on");sfx("tap");setTimeout(()=>sfx("pearl"),160);setTimeout(done(()=>{energy(p,1);maybePearl(p);log(p.name+" switches from "+card.from+" to "+card.to+".")}),RM()?0:900)}]].concat(swap)});return}
    if(deck==="family"){openCard({...base,th:{gem:"#e07a5f"},corner2:card.icon,emb:`<div class="anim-emb an-hop" aria-hidden="true"><span>${card.icon}</span></div>`,text:esc(card.text),prompt:esc(card.prompt),reward:"☀ +1 energy for everyone · laughter heals",
      acts:[["Together ♥",done(()=>{S.players.forEach(q=>q.energy=(q.energy||0)+1);log(p.name+": "+card.title+" – everyone +1 energy.");chime("pearl");if(!RM())confetti(30)})]].concat(swap)});return}
    if(deck==="birds"){openCard({...base,th:{gem:"#6aa8d8"},sub:"A bird of the sky",corner2:card.icon,emb:`<div class="anim-emb an-fly" aria-hidden="true"><span>${card.icon}</span></div>`,text:esc(card.text),prompt:esc(card.prompt),reward:"◯ a pearl may come",
      acts:[["Thank you, "+esc(card.title),done(()=>{maybePearl(p);log(p.name+" hears the "+card.title+".");chime("pearl")})]].concat(swap)});return}
    if(deck==="flowers"){openCard({...base,th:{gem:"#e88aa8"},sub:"A flower for your path",corner2:card.icon,emb:`<div class="anim-emb an-sway" aria-hidden="true"><span>${card.icon}</span></div>`,text:esc(card.text),prompt:esc(card.prompt),reward:"◯ a pearl may come",
      acts:[["I take it with me ✿",done(()=>{maybePearl(p);log(p.name+" picks a "+card.title+".");chime("pearl")})]].concat(swap)});return}
    if(deck==="animals"){openCard({...base,sub:"Power Animal",corner2:AEMOJI[card.title]||"🐾",emb:animalEmb(card.title),text:esc(card.text),prompt:esc(card.prompt),reward:"The "+esc(card.title)+" walks with you · ◯ a pearl may come",
      acts:[["Welcome, "+esc(card.title),done(()=>{maybePearl(p);if(!p.animals.includes(card.title))p.animals.push(card.title);log(p.name+" is joined by the "+card.title+".")})]].concat(swap)});return}
    if(deck==="prayers"){momentMusic();openCard({...base,emb:emblem("heart"),html:songLine("prayer"),text:`<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(card.text)}</span>`,prompt:esc(card.how),reward:"+2 shared light",
      acts:[["Amen · So be it",done(()=>{S.bonus+=2;log("A prayer is spoken: “"+card.title+"”.");chime("heart")})]].concat(swap)});return}
    if(deck==="planets"){openCard({...base,th:"planet",corner2:planetIcon(card.title),sub:esc(card.sub||""),emb:emblem("planet",card.title),text:esc(card.text),reward:planetText(card.effect),acts:[["Bring back the wisdom ✓",()=>{closeCard();applyPlanet(card)}]].concat(swap)});return}
    if(deck==="wings"){const mn=card.effect==="minute";openCard({sfx:"wings",...base,sub:esc(card.sub||""),emb:emblem("sym","〰"),text:esc(card.text),prompt:card.prompt?esc(card.prompt):"",timer:mn?60:0,timerLabel:"Start the 1-minute hourglass",reward:moveText(card.effect),acts:[[mn?"Wings flapped ✓":"Spread my wings ✦",()=>{closeCard();log(p.name+" draws Flap of Wings: “"+card.title+"”.");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="elevator"){openCard({...base,th:"elevator",title:esc(card.title),sub:"Elevator "+card.n+" of 10 · Lift Me Up",emb:`<svg class="emb" viewBox="0 0 120 120"><rect x="30" y="14" width="60" height="92" rx="6" fill="#f2cf6b22" stroke="#f2cf6b" stroke-width="2"/><line x1="60" y1="14" x2="60" y2="106" stroke="#f2cf6b" stroke-width="1.5"/><path d="M60 36 l-14 16 h9 v22 h10 v-22 h9z" fill="#f6d77e"/><text x="60" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#f6d77e" font-family="Georgia,serif">${card.n}</text></svg>`,text:esc(card.text),prompt:"“"+esc(card.affirmation)+"”",reward:moveText(card.effect),
      acts:[["Lift me up ⇧",()=>{closeCard();sfx("fly");energy(p,1);log(p.name+" takes the elevator: "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="film"){openCard({...base,th:"film",sub:"The Film of Your Life",emb:emblem("sym","🎬"),text:esc(card.text),prompt:esc(card.prompt),reward:moveText(card.effect),
      acts:[["Action! ✦",()=>{closeCard();log(p.name+" in the director's chair: "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="helping"){if(card.kind==="Helping Dreams")playRole("dream");openCard({...base,th:"helping",sub:esc(card.kind),emb:emblem("sym",{"Helping Hand":"✋","Helping Words":"❝","Helping Music":"♪","Helping Symbols":"✧","Helping Doors":"⌂","Helping Nature":"❀","Helping Challenges":"▲","Helping Dreams":"☾"}[card.kind]||"✦"),text:esc(card.text),prompt:esc(card.prompt),html:songLine("trust"),reward:moveText(card.effect),
      acts:[["Thank you for the help ✦",()=>{closeCard();log(p.name+" receives help: "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="comm"){const nb=S.players.map((q,i)=>i).filter(i=>i!==S.turn);
      openCard({...base,th:"comm",sub:"What is said? · What is heard? · What is needed?",emb:emblem("sym","❝"),text:esc(card.exercise),prompt:esc(card.question),reward:"Both partners +1 Knowledge Token · +1 pearl",
        acts:[["We communicated clearly ✦",()=>{closeCard();if(!nb.length){p.pearls++;p.tokens++;nextTurn();return}
          pick("Who was your partner in this exercise?",nb,i=>{const q=S.players[i];p.tokens++;q.tokens++;p.pearls++;q.pearls++;sfx("together");log(p.name+" and "+q.name+" practise clear communication: “"+card.title+"”.");nextTurn()})}]].concat(swap)});return}
    if(deck==="canvas"){canvasCard(card,swap);return}
    if(deck==="possibilities"){possCard(card,swap);return}
    if(deck==="breath"){momentMusic();openCard({...base,th:{gem:"#7ab8d8"},sub:"Wind · Breath · Spirit",emb:emblem("sym","≋"),html:`<div class="breathe"><div class="bcirc"></div><div class="blab">breathe in … and out …</div></div>`,text:esc(card.text),prompt:esc(card.prompt),timer:15,timerLabel:"15 seconds of conscious breathing",reward:HSUN+" +1 energy · "+moveText(card.effect),
      acts:[["I breathed consciously ≋",()=>{closeCard();energy(p,1);log(p.name+" breathes with the wind: "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="chalice"){const others=S.players.map((q,i)=>i).filter(i=>i!==S.turn&&!S.players[i].done);
      openCard({...base,th:{gem:"#3a8ab8"},sub:"Receive · Cleanse · Share",emb:emblem("sym","🜄"),text:esc(card.text),prompt:esc(card.prompt),reward:"Keep the balance: receive or share",
      acts:[["🜄 I open up and receive",()=>{closeCard();p.pearls++;p.recv=(p.recv||0)+1;log(p.name+" receives from the Chalice: "+card.title+".");applyMove(card.effect)}],
        ["♡ I share with someone",()=>{closeCard();pick("Whom do you share your water with?",others,i=>{S.players[i].pearls++;p.tokens++;p.gave=(p.gave||0)+1;chime("pearl");log(p.name+" shares the Chalice with "+S.players[i].name+" (+1 pearl · +1 Knowledge Token).");nextTurn()})},others.length?"ghost":"ghost hide"]].concat(swap)});return}
    if(deck==="guides"){const ic={"Human":"🤝","Angel":"👼","Spirit Animal":"🦅","Dragonfly":"🪽","Loved Ones":"♡"}[card.kind]||"🕊";openCard({...base,th:{gem:"#9a7ac8"},sub:"Your guide: "+esc(card.kind),emb:emblem("sym",card.kind==="Dragonfly"?"✧":ic),html:card.kind==="Dragonfly"?dragonflySVG():"",text:esc(card.text),prompt:esc(card.prompt),reward:moveText(card.effect),
      acts:[["Thank you, my guide ✦",()=>{closeCard();p.guides=(p.guides||[]);if(!p.guides.includes(card.title))p.guides.push(card.title);log(p.name+" is supported by "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="emotions"){const E=D3.emotions;openCard({...base,th:{gem:"#9a60b8"},title:"Alchemy of Feelings",sub:"Transform every emotion",emb:emblem("sym","❂"),text:"Which feeling is here right now? Name it – every emotion carries a gift.",
      acts:E.map(e=>[esc(e.feel),()=>{closeCard();openCard({th:{gem:"#9a60b8"},deck:"Alchemy of Feelings",title:esc(e.feel)+" → "+esc(e.gift),emb:emblem("sym","❂"),text:esc(e.text),prompt:"Breathe in the feeling, breathe out the gift.",timer:10,reward:"+1 energy · ◯ a pearl may come",acts:[["Transformed ✦",done(()=>{maybePearl(p);energy(p,1);log(p.name+" transforms "+e.feel.toLowerCase()+" into "+e.gift.toLowerCase()+".")})]]})},"opt"])});return}
    if(deck==="living"){openCard({...base,th:{gem:"#c89030"},sub:"Look honestly – then choose",emb:emblem("sym","⟐"),
      text:`<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(card.inv)}</span>`,prompt:"<b>"+esc(card.refl)+"</b><br><br>"+esc(card.act),
      html:`<div class="gd-s" style="text-align:center;margin-top:6px">→ ${esc(card.line)}</div>`,reward:"You move because you live it – not because you drew it.",
      acts:[["✦ I apply this now (walk 2 · +1 pearl)",()=>{closeCard();p.pearls++;addVal(p,"Dedication");log(p.name+" applies “"+card.title+"” – and moves on.");applyMove("walk2")},"gold"],
        ["I’m not ready yet – I stay",()=>{closeCard();log(p.name+" is honest: not ready yet for “"+card.title+"”.");toast("✦ Honesty is also a step. Awareness comes first.");nextTurn()},"ghost"]].concat(swap)});return}
    if(deck==="rise"){openCard({...base,th:{gem:"#e0a020"},title:"Where are you on the path?",sub:"The Golden Path is a living labyrinth",emb:emblem("sym","⟡"),
      text:"Sometimes we are remembering. Sometimes integrating. Sometimes serving. Sometimes expressing and expanding. Which movement is calling you today?",prompt:"I trust the unfolding of my path.",
      acts:[["R · Remembrance – reconnect with your inner truth",done(()=>{maybePearl(p);energy(p,1);log(p.name+" is in Remembrance.")}),"opt"],
        ["I · Integration – live the wisdom you have",()=>{closeCard();log(p.name+" is in Integration.");applyMove("insight")},"opt"],
        ["S · Service – give to others (a pearl may come for everyone)",done(()=>{maybeAll();p.tokens++;log(p.name+" is in Service.")}),"opt"],
        ["E · Expression – create and expand (walk 2)",()=>{closeCard();log(p.name+" is in Expression.");applyMove("walk2")},"opt"]]});return}
    if(deck==="laws"){openCard({...base,th:{gem:"#8a7a5a"},sub:"A Universal Law",emb:emblem("sym","⚖"),text:`<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(card.text)}</span>`,prompt:esc(card.prompt),reward:moveText(card.effect),
      acts:[["I take this in ✦",()=>{closeCard();log(p.name+" draws the "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="onwords"){const w=card.word,i=w.toLowerCase().lastIndexOf("on");const big=esc(w.slice(0,i))+`<b style="color:#c9952e">${esc(w.slice(i).toUpperCase())}</b>`;
      openCard({...base,th:{gem:"#d9a520"},title:big,sub:"Switch yourself ON",emb:emblem("sym","ON"),text:esc(card.text),prompt:esc(card.prompt),reward:moveText(card.effect),
      acts:[["Switched ON ✦",()=>{closeCard();log(p.name+" draws the word "+w+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="balance"){openCard({...base,th:{gem:"#9a7ad0"},title:"Two Energies",sub:"Which way do you walk today?",emb:emblem("sym","☯"),
      html:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0;text-align:left;font-size:.95rem"><div class="gatedeep" style="margin:0"><div class="gd-h">🌙 Feminine way</div>Follow your inner self, calm down, embrace the impulses you receive.</div><div class="gatedeep" style="margin:0"><div class="gd-h">☀ Masculine way</div>Act, move forward with power and strength, finish what you started.</div></div>`,
      text:"There are many possibilities – and you may choose. Both ways are fine. Best of all: let both energies mingle within you. Talk and listen, act and rest, move and relax.",
      acts:[["🌙 I listen and rest (+2 energy)",done(()=>{energy(p,2);log(p.name+" walks the feminine way: listening and resting.")}),"opt"],
        ["☀ I act and move forward (walk 2)",()=>{closeCard();log(p.name+" walks the masculine way: acting with strength.");applyMove("walk2")},"opt"],
        ["☯ Both in harmony (a pearl may come for everyone)",done(()=>{maybeAll();addVal(p,"Expression");log(p.name+" lets both energies flow in harmony.")}),"opt"]]});return}
    if(deck==="wheel"||deck==="wings2"){const W=deck==="wheel"?D3.wheel:D3.wings2,n=W.length,a=360/n,WN=deck==="wheel"?"Wheel of Growth":"Spinning Wings";let seg="";W.forEach((w,i)=>{const a0=(i*a-90)*Math.PI/180,a1=((i+1)*a-90)*Math.PI/180,am=((i+.5)*a-90)*Math.PI/180;
        seg+=`<path d="M100 100L${(100+95*Math.cos(a0)).toFixed(1)} ${(100+95*Math.sin(a0)).toFixed(1)}A95 95 0 0 1 ${(100+95*Math.cos(a1)).toFixed(1)} ${(100+95*Math.sin(a1)).toFixed(1)}Z" fill="${w.col}" stroke="#fff" stroke-width="2"/><text x="${(100+60*Math.cos(am)).toFixed(1)}" y="${(100+60*Math.sin(am)+4).toFixed(1)}" font-size="11" font-weight="700" fill="${/^#f/i.test(w.col)?"#3a2a06":"#fff"}" text-anchor="middle" transform="rotate(${((i+.5)*a).toFixed(0)} ${(100+60*Math.cos(am)).toFixed(1)} ${(100+60*Math.sin(am)).toFixed(1)})">${esc(w.name)}</text>`});
      const k=Math.random()*n|0,spin=360*5+(360-(k+.5)*a);
      openCard({...base,th:{gem:deck==="wheel"?"#c8288a":"#2a9ac0"},title:WN,sub:deck==="wheel"?"Growth is a cycle – go with the flow":"Which impulse guides you?",emb:"",html:`<div class="wheelwrap" style="position:relative;width:210px;margin:6px auto"><svg id="wheelSvg" viewBox="0 0 200 200" width="210" height="210" style="transition:transform 2.6s cubic-bezier(.17,.67,.2,1);display:block">${seg}<circle cx="100" cy="100" r="97" fill="none" stroke="#fff3c4" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="100" cy="100" r="14" fill="#fffaf0" stroke="#c9952e" stroke-width="3"/><path transform="translate(100 100) scale(.4)" d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4Z" fill="#e0a82e"/></svg><div style="position:absolute;left:50%;top:-6px;transform:translateX(-50%);width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:20px solid #c9952e"></div></div>`,
        text:deck==="wheel"?"Spiritual growth doesn’t happen in one day. It turns like a wheel: quietness, impulses, creating, overcoming – and celebrating.":"The wings spin: straight ahead, right, left, up – or stop and listen. Are you guided straight to your purpose, or on a little detour to learn more?",
        acts:[[deck==="wheel"?"✇ Spin the wheel":"〰 Spin the wings",()=>{const el=$("#wheelSvg");if(!el||el._spun)return;el._spun=1;sfx("dice");el.style.transform=`rotate(${spin}deg)`;
          setTimeout(()=>{closeCard();const w=W[k];openCard({th:{gem:w.col},deck:WN,title:esc(w.name),emb:emblem("color",w.col),text:esc(w.task),reward:moveText(w.effect),acts:[["Done ✦",()=>{closeCard();log(p.name+" spins the "+WN+": "+w.name+".");applyMove(w.effect)}]]})},2800)}]]});return}
    if(deck==="crystals"){openCard({...base,th:{col:card.hex},sub:"You find a crystal",emb:emblem("color",card.hex),text:esc(card.text),prompt:esc(card.prompt),reward:"◇ The crystal goes in your pocket · ◯ a pearl may come",
      acts:[["Into my pocket ◇",done(()=>{maybePearl(p);p.crystals=(p.crystals||[]);if(!p.crystals.includes(card.title))p.crystals.push(card.title);log(p.name+" finds a "+card.title+".")})]].concat(swap)});return}
    if(deck==="sun"){openCard({...base,th:{gem:"#f0b020"},sub:"Warmth · love · light – for everyone",emb:emblem("sym","☀"),text:esc(card.text),prompt:esc(card.prompt),reward:"☀ +1 shared light · "+moveText(card.effect),
      acts:[["☀ Thank you, sun",()=>{closeCard();S.bonus+=1;log(p.name+" receives the rays of the sun: "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="walk"){openCard({...base,th:{gem:"#c89040"},sub:"How to walk your path",emb:emblem("sym","👣"),text:`<span style="font-family:var(--serif);font-size:1.45rem;font-style:italic">${esc(card.text)}</span>`,html:card.full?`<details class="rhint"><summary>✧ Read the whole text</summary><p style="white-space:pre-line;font-family:var(--serif);font-style:italic">${esc(card.full)}</p></details>`:"",prompt:esc(card.prompt),reward:moveText(card.effect),
      acts:[["Step forward ✦",()=>{closeCard();log(p.name+": “"+card.title+"”.");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="love"){openCard({...base,th:{gem:"#d86a8a"},sub:"Every thread of love lights up the web",emb:emblem("heart"),text:esc(card.text),prompt:esc(card.prompt),reward:"❤ +1 shared light · "+moveText(card.effect),
      acts:[["❤ I choose love",()=>{closeCard();S.bonus+=1;S.web=(S.web||0)+1;log(p.name+" chooses love: "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="teacher"){openCard({...base,th:{gem:"#c88a3a"},sub:"Learn · question · teach",emb:emblem("sym","✎"),text:esc(card.text),prompt:esc(card.prompt),reward:"A pearl may come for everyone · you +1 Knowledge Token",
      acts:[["I shared my lesson ✎",done(()=>{maybeAll();p.tokens++;chime("pearl");log(p.name+" becomes the teacher: "+card.title+".")})]].concat(swap)});return}
    if(deck==="again"){openCard({...base,th:{gem:"#5a9a6a"},sub:"Stop · go back · begin again",emb:emblem("sym","↻"),text:esc(card.text),prompt:esc(card.prompt),reward:"Every choice is allowed",
      acts:[["↶ Walk it again (2 back · +2 pearls)",()=>{closeCard();log(p.name+" walks the lesson again.");applyMove("detour")},"opt"],
        ["◯ Stop and let it settle (+1 energy · maybe a pearl)",done(()=>{maybePearl(p);energy(p,1);log(p.name+" pauses and lets it settle.")}),"opt"],
        ["✦ Begin again from here (maybe a pearl)",done(()=>{maybePearl(p);log(p.name+" begins anew.")}),"opt"]].concat(swap)});return}
    if(deck==="herenow"){openCard({...base,th:{gem:"#5a9ac8"},sub:"Stay in this moment",emb:emblem("sym","◉"),text:esc(card.text),prompt:esc(card.prompt),timer:10,timerLabel:"10 seconds of presence",reward:"◉ "+moveText(card.effect),
      acts:[["I am here ✦",()=>{closeCard();energy(p,1);log(p.name+" is here and now: "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="funny"){openCard({...base,th:{gem:"#e6902a"},sub:"Funny Moments & Happy Coincidences",title:card.icon+" "+esc(card.title),emb:`<svg class="emb" viewBox="0 0 120 120"><circle cx="60" cy="60" r="44" fill="#ffd27a33" stroke="#f6d77e" stroke-width="1.5"/><text x="60" y="78" text-anchor="middle" font-size="50">${card.icon}</text></svg>`,text:esc(card.text),prompt:esc(card.prompt),reward:"😊 "+moveText(card.effect),
      acts:[["Ha! Life is wonderful ✦",()=>{closeCard();sfx("sign");log(p.name+" – "+card.title+" "+card.icon);applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="radiate"){openCard({...base,th:"radiate",sub:esc(card.quality),emb:emblem("sym","☼"),text:esc(card.text),prompt:esc(card.prompt),html:`<p style="font-family:var(--serif);font-style:italic;font-size:1.15rem;color:#fff1b0">“${esc(card.affirmation)}”</p>`+songLine("radiate"),reward:"Your light lifts everyone · a pearl may come for all · you +1 energy",
      acts:[["I radiate my light ☼",done(()=>{maybeAll();energy(p,1);p.shine=(p.shine||0)+1;chime("heart");log(p.name+" radiates "+card.quality+" – everyone receives light.")})]].concat(swap)});return}
    if(deck==="numwis"){openCard({...base,th:"numwis",title:esc(card.n+" · "+card.planet),sub:esc(card.keywords),emb:numSVG(card.n,card.planet),text:esc(card.text),html:card.line?`<p class="numline">✦ ${esc(card.line)} ✦</p>`:"",prompt:esc(card.prompt),reward:moveText(card.effect),
      acts:[["I understand the number "+card.n+" ✦",()=>{closeCard();log(p.name+" learns the wisdom of "+card.n+" – "+card.planet+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="talents"){openCard({...base,th:{gem:"#4aa8c0"},deck:"Hidden Talents",title:card.icon+" "+esc(card.title),emb:emblem("sym","💎"),text:`<span class="lyrics" style="font-size:1.25rem;line-height:1.45">${esc(card.text)}</span>`,prompt:esc(card.prompt),reward:"+1 "+HSUN+" · ◯ a pearl may come",acts:[["I discovered something ✦",done(()=>{energy(p,1);maybePearl(p);log(p.name+" discovers a hidden talent: “"+card.title+"”.")})]].concat(swap)});return}
    if(deck==="onelight"){openCard({...base,th:{gem:"#e8c46a"},deck:"One Light, Many Paths",title:card.icon+" "+esc(card.title),emb:emblem("sym","🌟"),text:`<span class="lyrics" style="font-size:1.3rem;line-height:1.45">${esc(card.text)}</span>`,html:`<p style="margin:10px 0 0;font-size:1.02rem"><b>✦ Today:</b> ${esc(card.task)}</p>`,reward:"+1 "+HSUN,acts:[["I carry it with me ✦",done(()=>{energy(p,1);maybePearl(p);log(p.name+" receives a wisdom shared by many paths: “"+card.title+"”.")})]]});return}
    if(deck==="rooms"){const R=shuffle(DK.rooms.cards).slice(0,3);
      openCard({...base,th:{gem:"#e07ab0"},deck:"Fields of choice · choose your way",title:"🎨 Rooms of Imagination",emb:`<div class="ppbig">🎪</div>`,text:`<span class="lyrics" style="font-size:1.15rem">Life is an invitation to explore. To create.<br>Three doors open on the adventure playground – which one do you choose?</span>`,
        acts:R.map(r=>[r.icon+" "+r.name,()=>{closeCard();openCard({...base,th:{gem:"#e07ab0"},deck:"Rooms of Imagination",title:r.icon+" "+esc(r.name),emb:`<div class="ppbig">${r.icon}</div>`,text:`<span class="lyrics" style="font-size:1.15rem">${esc(r.text)}</span>`,prompt:esc(r.prompt),timer:r.timer||0,timerLabel:"One minute of imagination",reward:"+1 "+HSUN+" · ◯ a pearl may come",
          acts:[["I played ✦",done(()=>{energy(p,1);maybePearl(p);log(p.name+" visits "+r.name+".")})]]})},"opt"])});return}
    if(deck==="beyond"){window._cmfDone=done(()=>{energy(p,1);maybePearl(p);log(p.name+" writes a comfort card: “"+card.title+"”.")});const song=Music.songs.findIndex(x=>x.name==="Connected Beyond");
      openCard({...base,th:{gem:"#9ab8e0"},deck:"Transiti-ON · Connected Beyond",title:card.icon+" "+esc(card.title),emb:emblem("sym","🕊"),text:`<span class="lyrics" style="font-size:1.2rem;line-height:1.5">${esc(card.text)}</span>`,prompt:esc(card.prompt),timer:card.timer||0,timerLabel:"A quiet moment of connection",
        html:(card.comfort?`<button class="btn ghost small" onclick="comfortCard(1)">🤍 Write a comfort card</button> `:"")+(song>=0&&card.timer&&!(Music.audio&&!Music.audio.paused)?`<button class="btn ghost small" onclick="musicPlay(${song})">♪ Play “Connected Beyond” for this quiet moment</button>`:"")+`<p class="hint" style="margin-top:8px;font-size:.85rem">Grief needs space and time. If this feels heavy, take a breath, pass gently – and talk to someone you trust.</p>`,
        reward:"Love connects · +1 "+HSUN,
        acts:[["Shared with love 🕊",done(()=>{energy(p,1);maybePearl(p);log(p.name+" shares a moment of connection: “"+card.title+"”.")})],["Pass gently ♡",done(()=>{log(p.name+" passes gently.")}),"ghost"]]});return}
    if(deck==="riddles"){const rid=card.kind==="riddle";const det=(l,t)=>`<details class="rhint"><summary>${l}</summary><p>${esc(t)}</p></details>`;
      openCard({...base,th:{gem:"#8a6ad0"},sub:rid?"A locked door · solve it together":"A team challenge · open the door together",title:card.icon+" "+esc(card.title),emb:emblem("sym","🔐"),text:`<span style="font-family:var(--serif);font-size:1.3rem">${esc(card.text)}</span>`,
        html:rid?det("💡 Hint 1",card.hint1)+det("💡 Hint 2",card.hint2)+det("🗝 Show the answer",card.answer):det("💡 A little tip",card.hint1),timer:rid?120:0,timerLabel:"Two minutes to open the door",
        reward:"Solved together: everyone +1 pearl",
        acts:[[rid?"We solved it together 🔑":"We did it together 🔑",done(()=>{S.players.forEach(q=>q.pearls++);energy(p,1);sfx("together");chime("pearl");confetti();log("Together the circle opens a riddle door: "+card.title+".")})],[rid?"We peeked – the door still opens ✦":"We tried with love ✦",done(()=>{maybeAll();log("The riddle door opens with a smile: "+card.title+".")}),"ghost"]].concat(swap)});return}
    if(deck==="lightenergy"){openCard({...base,th:{gem:"#e0a82e"},sub:"A question of light",title:card.icon+" "+esc(card.title),emb:emblem("sym","⚡"),text:`<span style="font-family:var(--serif);font-size:1.3rem">${esc(card.text)}</span>`,html:'<p style="font-size:.85rem;opacity:.8">Everything is energy – even you. Light you cannot see is still light.</p>',reward:"+1 energy",
      acts:[["Shared ⚡",done(()=>{energy(p,1);sfx("pearl");log(p.name+" shares a light question: "+card.title+".")})]].concat(swap)});return}
    if(deck==="recharge"){openCard({...base,th:"recharge",sub:"Recharge Station",emb:HSUN.replace('class="hsun"','class="emb hsunbig"'),text:esc(card.text),prompt:"How do I charge my own battery in this moment? What do I need to re-charge or re-balance?",reward:"+2 energy · ✨ a magic card",
      acts:[["Recharged "+HSUN,done(()=>{energy(p,2);sfx("pearl");log(p.name+" recharges: "+card.title+".");giveMagic(p)})],["Let the whole circle recharge with me",done(()=>{S.players.forEach(q=>energy(q,1));energy(p,1);sfx("together");log("Everyone recharges together: "+card.title+".")}),"ghost"]]});return}
    if(deck==="chests"){openChest(card,swap);return}
    if(deck==="moments"){const up=card.mood==="Up";
      openCard({...base,th:"moments",sub:up?"☀ An up of life":"☁ A down of life",emb:emblem("sym",up?"☀":"☁"),text:esc(card.situation),
        html:`<div class="dot"><div class="dt">✦ How to transform it</div><p>${esc(card.tool)}</p><div class="dt" style="margin-top:8px">✦ The support that appeared</div><div class="dq">${esc(card.help)}</div></div>`,
        prompt:up?"When did you feel like this? Share it!":"When did you go through something similar – and what helped you?",reward:moveText(card.effect),
        acts:[["There is always support ✦",()=>{closeCard();log(p.name+" walks through a moment of life: “"+card.title+"”.");energy(p,up?1:-1);applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="bridge")playRole("bridge");
    if(deck==="gratitude"||deck==="shine")playRole("gratitude");
    if(deck==="bridge"||deck==="treasures"){openCard({...base,sub:deck==="bridge"?"Here & There":"A treasure for you",emb:emblem("sym",deck==="bridge"?"☽":"✦"),text:esc(card.text),prompt:esc(card.prompt),reward:moveText(card.effect),acts:[[deck==="bridge"?"I feel the connection ✦":"I take the treasure ✦",()=>{closeCard();log(p.name+" – "+card.title+".");applyMove(card.effect)}]].concat(swap)});return}
    if(deck==="shine"){openCard({...base,sub:"High Vibration",emb:emblem("sym","☀"),text:esc(card.text),html:songLine("gratitude"),prompt:esc(card.prompt),reward:"Gratitude Circle · a pearl may come for everyone",acts:[["We shared our gratitude ✓",done(()=>{maybeAll();chime("heart");log("High Vibration “"+card.title+"” – a circle of gratitude.")})]].concat(swap)});return}
    if(deck==="together"){openCard({...base,sub:"for the whole circle",emb:emblem("sym","∞"),text:esc(card.text),reward:effectText(card.effect),acts:[["Done together ✓",()=>{closeCard();applyEffect(card)}]].concat(swap)});return}
    // insight / pearls
    if(deck==="gratitude")window._cmfDone=done(()=>{maybePearl(p);log(p.name+" sends a thank-you card.")});
    openCard({...base,emb:deck==="pearls"?emblem("pearl"):emblem("sym","✧"),text:esc(card.text),prompt:card.prompt?esc(card.prompt):"",reward:"◯ a pearl may come",html:deck==="gratitude"?`<button class="btn ghost small" onclick="comfortCard(1,'thanks')">💛 Send a thank-you card</button>`:"",
      acts:[["Shared ✓",done(()=>{maybePearl(p);chime("pearl");log(p.name+" shares: “"+card.title+"”.")})]].concat(swap)});
  };
  show(draw(deck));
}
function moveText(e){return {fly3:"Fly 3 fields forward",walk2:"Walk 2 fields forward",toGate:"Fly to the next gate",lucky:"Choose your lucky number: walk 1 to 6 fields",bring:"A companion behind you joins you on your field · +1 Knowledge Token",meet:"Fly to a companion ahead of you – walk together",again:"Roll the dice once more",rest:"Stay and rest · +2 pearls",insight:"Draw an Insight Card",energy:"Healing energy: everyone +1 pearl",allForward:"Everyone on the path moves 1 field forward",detour:"Step back 2 fields and gain 2 pearls of wisdom",detourLight:"Step back 1 field and gain 2 pearls",double:"Your next roll counts double",giftStep:"Give 2 steps to a companion · +1 Knowledge Token",key:"Receive a Core Key",music:"Play a song – everyone +1 pearl",cardinal:"You and a companion +1 pearl",coin:"+2 pearls",allPearl:"Everyone +1 pearl",pullUp:"Everyone behind you moves 1 field forward · +1 Knowledge Token",lift5:"The elevator lifts you 5 fields up!",lift7:"The elevator lifts you 7 fields toward the light!",liftAll:"You rise 3 fields – and lift everyone else 1 field",mars3:"Walk 3 fields – then 1 step back is given",bridgeCard:"Cross the Bridge of Light: draw a Bridge card",swap:"Swap places with a companion if you both agree · +1 Knowledge Token each",minute:"+1 pearl · +1 shared light"}[e]||"+1 pearl"}
const EMAX=5;
function energy(q,dv){if(q.energy==null)q.energy=3;q.energy=Math.max(0,Math.min(EMAX,q.energy+dv))}
function battery(q){const e=q.energy==null?3:q.energy;const col=e<=1?"#e0604a":e<=2?"#e6b04a":"#6ad08a";
  return `<span class="stat" title="Energy">${HSUN}<svg width="30" height="12" viewBox="0 0 30 12" style="vertical-align:-1px;margin-left:3px"><rect x=".5" y=".5" width="26" height="11" rx="2.5" fill="none" stroke="#f6edd6aa"/><rect x="27" y="3.5" width="2.5" height="5" rx="1" fill="#f6edd6aa"/>${[...Array(EMAX)].map((_,i)=>`<rect x="${2+i*5}" y="2.3" width="4" height="7.4" rx="1" fill="${i<e?col:"#ffffff18"}"/>`).join("")}</svg></span>`}
function moveTo(q,np){const i=S.players.indexOf(q);np=Math.max(0,Math.min(N+1,np));q.half=false;if(np===q.pos)return;sfx(np>q.pos?"fly":"back");S.trail={from:Math.min(q.pos,np),to:Math.max(q.pos,np),color:q.color,who:i};q.pos=np;if(np>0&&np<=N)(S.lit=S.lit||{})[np]=1;if(np>N&&i!==S.turn){q.pos=N}drawBoard()}
function applyMove(e){
  const p=cur(),me=S.turn,trav=S.players.map((q,i)=>i).filter(i=>i!==me&&!S.players[i].done);
  const fin=()=>{chime("pearl");if(p.pos>N&&!p.done){goldenGate(me);return}nextTurn()};
  const nextGate=()=>{const g=GATE_POS.find(x=>x>p.pos);return g||N+1};
  switch(e){
    case "fly3":moveTo(p,p.pos+3);return fin();
    case "walk2":moveTo(p,p.pos+2);return fin();
    case "toGate":{const g=nextGate();moveTo(p,g);if(g<=N){S.trail&&0;return setTimeout(()=>resolve(g),400)}return fin()}
    case "lucky":openCard({th:"wings",deck:"Your lucky number",title:"Choose 1 – 6",emb:emblem("sym","✦"),text:"Which number feels right today?",acts:[1,2,3,4,5,6].map(n=>[String(n),()=>{closeCard();moveTo(p,p.pos+n);log(p.name+" chooses lucky number "+n+".");fin()},"opt"])});return;
    case "bring":{const b=trav.filter(i=>S.players[i].pos<p.pos);if(!b.length){p.pearls++;return fin()}return pick("Who joins you on your field?",b,i=>{moveTo(S.players[i],p.pos);p.tokens++;log(S.players[i].name+" joins "+p.name+".");fin()})}
    case "meet":{const a=trav.filter(i=>S.players[i].pos>p.pos);if(!a.length){p.pearls++;return fin()}return pick("Whom do you fly to?",a,i=>{moveTo(p,S.players[i].pos);log(p.name+" flies to "+S.players[i].name+" – walking together.");fin()})}
    case "again":S.rolled=0;S.busy=false;chime("gate");refresh();toast("✦ Roll the dice once more!");return;
    case "rest":p.pearls+=2;return fin();
    case "insight":return drawDeck("insight");
    case "energy":case "allPearl":S.players.forEach(q=>q.pearls++);return fin();
    case "music":momentMusic();S.players.forEach(q=>q.pearls++);return fin();
    case "allForward":S.players.forEach(q=>{if(!q.done&&q.pos<N)q.pos++});drawBoard();return fin();
    case "detour":moveTo(p,p.pos-2);p.pearls+=2;return fin();
    case "detourLight":moveTo(p,p.pos-1);p.pearls+=2;return fin();
    case "double":p.double=true;p.pearls++;return fin();
    case "giftStep":if(!trav.length){p.pearls++;return fin()}return pick("Who receives 2 of your steps?",trav,i=>{moveTo(S.players[i],S.players[i].pos+2);p.tokens++;log(p.name+" gives 2 steps to "+S.players[i].name+".");fin()});
    case "key":return giveKey(p);
    case "lift5":moveTo(p,p.pos+5);return fin();
    case "lift7":moveTo(p,p.pos+7);return fin();
    case "liftAll":moveTo(p,p.pos+3);S.players.forEach(q=>{if(q!==p&&!q.done&&q.pos<N)q.pos=Math.min(N,q.pos+1)});drawBoard();p.tokens++;return fin();
    case "mars3":moveTo(p,p.pos+3);setTimeout(()=>{moveTo(p,p.pos-1);toast("✦ Mars: 3 forward – and 1 step back is given.");fin()},700);return;
    case "bridgeCard":return DK.bridge?drawDeck("bridge"):fin();
    case "swap":{if(!trav.length){p.pearls++;return fin()}return pick("Swap places with (if you both agree):",trav,i=>{const q=S.players[i],a=p.pos;p.pos=q.pos;q.pos=a;S.trail=null;drawBoard();p.tokens++;q.tokens++;log(p.name+" and "+q.name+" swap places – a bridge appears.");fin()})}
    case "cardinal":if(!trav.length){p.pearls++;return fin()}return pick("Who shares the greeting with you?",trav,i=>{S.players[i].pearls++;p.pearls++;fin()});
    case "coin":p.pearls+=2;return fin();
    case "pullUp":{let n=0;S.players.forEach(q=>{if(!q.done&&q!==p&&q.pos<p.pos){q.pos++;n++}});if(n)p.tokens++;drawBoard();return fin()}
    default:p.pearls++;S.bonus++;return fin();
  }
}
function chestSVG(open){return `<svg class="emb ${open?"chest-open":"chest-closed"}" viewBox="0 0 120 120"><defs><linearGradient id="cg${open?1:0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d77e"/><stop offset="1" stop-color="#a8702a"/></linearGradient></defs>
  ${open?`<g class="chest-rays" opacity=".9">${[...Array(9)].map((_,i)=>`<line x1="60" y1="58" x2="${60+48*Math.cos(Math.PI+i*Math.PI/8)}" y2="${58+48*Math.sin(Math.PI+i*Math.PI/8)}" stroke="#ffe7a0" stroke-width="2"/>`).join("")}</g><circle cx="60" cy="56" r="10" fill="#fff6d2"/>${[[44,40,2.2],[72,34,1.8],[58,26,2.6],[82,46,1.6],[36,48,1.6]].map(([x,y,r],i)=>`<circle class="chest-spark" style="animation-delay:${(.15*i).toFixed(2)}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join("")}`:""}
  <rect x="24" y="58" width="72" height="40" rx="6" fill="url(#cg${open?1:0})" stroke="#5a3a10" stroke-width="2"/>
  ${open?`<path class="chest-lid" d="M24 58 L30 30 H90 L96 58" fill="#7a4a18" stroke="#5a3a10" stroke-width="2"/>`:`<path d="M24 60 Q24 34 60 34 Q96 34 96 60 Z" fill="url(#cg0)" stroke="#5a3a10" stroke-width="2"/>`}
  <rect x="54" y="62" width="12" height="14" rx="2" fill="#3a2508"/><path d="M24 76 H96" stroke="#5a3a10" stroke-width="2"/></svg>`}
function openChest(card,swap){
  const p=cur();sfx("sign");playRole("chest");
  const opts=shuffle([{t:card.good,ok:true},{t:card.others[0]},{t:card.others[1]}]);
  openCard({sfx:"none",th:"treasures",deck:"Treasure Chest · a riddle from life",title:esc(card.title),emb:chestSVG(false),text:esc(card.situation),prompt:"What brings more meaning and the little happiness?",
    acts:opts.map(o=>[esc(o.t),()=>{closeCard();
      if(o.ok){chime("gate");p.pearls+=2;log(p.name+" finds the little happiness: “"+card.title+"”.");
        openCard({th:"treasures",deck:"The chest opens ✦",title:"You found it!",emb:chestSVG(true),text:esc(card.joy),reward:"+2 pearls · "+moveText(card.effect),acts:[["Take the treasure ✦",()=>{closeCard();applyMove(card.effect)}]]})}
      else{p.pearls++;log(p.name+" opens a chest and learns: “"+card.title+"”.");
        openCard({th:"treasures",deck:"The chest opens",title:vary("look",["Look again…","A second look…","Turn it around…","The hidden gift…"]),emb:chestSVG(true),text:"The little happiness here would be:<br><b>"+esc(card.good)+"</b>",prompt:esc(card.joy),reward:"+1 pearl of wisdom – every insight counts",acts:[["Thank you, I see it now",()=>{closeCard();nextTurn()}]]})}
    },"opt"]).concat(swap||[])});
}
function askHelp(){
  const p=cur();S.helpedThisTurn.ask=1;p.heartRest=3;sfx("silence");
  const POOL=(D3.askHelp||["Trust."]).concat(D3.whispers||[]);const ans=POOL[Math.random()*POOL.length|0];
  openCard({sfx:"none",th:"bridge",deck:"Stillness · the inner voice",title:"Listen to your heart",emb:emblem("heart"),
    text:"Close your eyes. Breathe slowly. Place your hand on your heart and ask silently:<br><i>What do I need to know? What do I do next? What may I learn on my path?</i>",html:songLine("slow"),timer:20,timerLabel:"Start 20 seconds of stillness",
    acts:[["I listened ✦",()=>{closeCard();log(p.name+" listens to the heart.");energy(p,1);
      openCard({th:"bridge",deck:"Your inner voice",title:"What your heart says",emb:emblem("sym","♡"),text:esc(ans),prompt:"What did you feel or hear in the stillness? Share it if you like.",reward:"+1 pearl of trust",
        acts:[["Thank you, heart",()=>{closeCard();p.pearls++;chime("pearl");refresh()}]]})}],
      ["🪶 Ask your angels for a sign",()=>{closeCard();angelSign(p)},"ghost"],
      ["Not now",()=>{S.helpedThisTurn.ask=0;p.heartRest=0;closeCard();refresh()},"ghost"]]});
}
function numSVG(n,pl){return `<svg class="emb" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="#c9952e" stroke-width="1.8"/><circle cx="60" cy="60" r="44" fill="#f2cf6b14" stroke="#f2cf6b55"/>
  ${[...Array(12)].map((_,i)=>`<line x1="${60+46*Math.cos(i*Math.PI/6)}" y1="${60+46*Math.sin(i*Math.PI/6)}" x2="${60+52*Math.cos(i*Math.PI/6)}" y2="${60+52*Math.sin(i*Math.PI/6)}" stroke="#c9952ecc"/>`).join("")}
  <text x="60" y="${n>9?76:80}" text-anchor="middle" font-size="${n>9?44:56}" font-weight="700" fill="#b8862b" stroke="#fff3c4" stroke-width=".6" font-family="Golden Serif,Georgia,serif">${n}</text><text x="60" y="100" text-anchor="middle" font-size="10" letter-spacing="2" fill="#a8782a" font-family="Golden Serif,Georgia,serif">${(pl||"").toUpperCase()}</text></svg>`}
const SONG=D3.song||null;
const SONG2=D3.song2||null,SONG3=D3.song3||null;
function songLine(k){const pool=[];if(SONG&&SONG.moments[k])pool.push(SONG.moments[k]);if(SONG2&&SONG2.moments[k])pool.push(...SONG2.moments[k]);if(SONG3&&SONG3.moments[k])pool.push(...SONG3.moments[k]);
  return pool.length?`<div class="songline">♪ ${esc(pool[Math.random()*pool.length|0])}</div>`:""}
function speak(text){try{const u=new SpeechSynthesisUtterance(text.replace(/…/g,"... "));u.lang="en-GB";u.rate=.82;u.pitch=1;
  const v=speechSynthesis.getVoices().find(v=>/en-GB|en_GB/.test(v.lang)&&/female|Serena|Kate|Martha|Libby|Sonia/i.test(v.name))||speechSynthesis.getVoices().find(v=>/^en/.test(v.lang));if(v)u.voice=v;
  speechSynthesis.cancel();speechSynthesis.speak(u);return true}catch(e){toast("Your browser cannot read aloud here.");return false}}
function welcomeCard(after){if(!SONG2){after&&after();return}
  openCard({th:"gold",deck:"The Golden Path",title:"Welcome, traveler",emb:emblem("heart"),
    html:`<div class="lyrics" style="font-size:1.12rem;text-align:center">${esc(SONG2.intro.replace(/^Welcome, traveler\.\n\n/,""))}</div>`,
    acts:[["🔊 Listen to the welcome",()=>{speak(SONG2.intro)},"ghost"],["Let the game begin ✦",()=>{try{speechSynthesis.cancel()}catch(e){}closeCard();after&&after()}]]})}
function themeSong(){const i=Music.songs.findIndex(x=>x.theme&&!x.link);return i}
function playTheme(){const i=themeSong();if(i>=0&&$("#mMoments").checked){musicPlay(i);return true}return false}
function showHeld(after){const p=cur(),c=DK.held.cards[draw("held")];S.heldCount=(S.heldCount||0)+1;
  openCard({sfx:"silence",th:"held",deck:"In between · a reminder for "+esc(p.name),title:"You are "+esc(c.theme.toLowerCase()),emb:emblem("sym","✦"),
    html:`<p style="font-family:var(--serif);font-style:italic;font-size:1.35rem;line-height:1.35;color:#fff3cf;margin:4px 0">“${esc(c.word)}”</p><div class="prompt" style="margin-top:12px">${esc(c.affirmation)}</div>${c.task?`<p style="margin:10px 0 0;font-size:1.02rem"><b>✦ Today:</b> ${esc(c.task)}</p>`:""}`,reward:"+1 energy",acts:[["I feel it ✦",()=>{closeCard();energy(p,1);log(p.name+" is reminded: you are "+c.theme.toLowerCase()+".");after()}]]})}
function stonesSVG(reveal){return `<svg class="emb" viewBox="0 0 120 120" style="width:150px;height:110px"><defs><linearGradient id="wat${reveal?1:0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a5a9a"/><stop offset="1" stop-color="#0f2a5a"/></linearGradient><radialGradient id="sun${reveal?1:0}"><stop offset="0" stop-color="#fff6d2"/><stop offset=".5" stop-color="#f2cf6b" stop-opacity=".7"/><stop offset="1" stop-color="#f2cf6b" stop-opacity="0"/></radialGradient></defs>
  <rect x="4" y="20" width="112" height="90" rx="14" fill="url(#wat${reveal?1:0})"/>
  ${[0,1,2,3].map(i=>`<path d="M${10+i*28} ${40+i*10} q8 -4 16 0" stroke="#8fc0f0" stroke-opacity=".5" fill="none"/>`).join("")}
  <ellipse cx="30" cy="96" rx="13" ry="6" fill="#c9b48a" stroke="#5a4a2a"/><ellipse cx="54" cy="80" rx="12" ry="5.5" fill="#c9b48a" stroke="#5a4a2a"/>
  ${reveal?`<ellipse cx="36" cy="58" rx="11" ry="5" fill="#e6c463" stroke="#8a6a22"/><ellipse cx="78" cy="62" rx="11" ry="5" fill="#e6c463" stroke="#8a6a22"/><ellipse cx="96" cy="44" rx="10" ry="4.5" fill="#e6c463" stroke="#8a6a22"/>`:`<circle cx="74" cy="56" r="34" fill="url(#sun0)"/>`}
  <circle cx="98" cy="22" r="10" fill="#fff1b0"/></svg>`}
function steppingStones(){
  const p=cur();sfx("wings");
  openCard({sfx:"none",th:"loops",deck:"Stepping Stones in the Water",title:"The sunshine hides the next step",emb:stonesSVG(false),
    text:"You stand on a stone in the river. The water sparkles so brightly that you cannot see the next stone.",
    prompt:"Do you rush on – or do you pause and look from another angle?",
    acts:[["Pause & look from another angle ✦",()=>{closeCard();sfx("silence");
        const outs=shuffle([["walk2","A stone appears just ahead – walk 2 fields."],["fly3","A whole row of stones shines up – fly 3 fields!"],["toGate","A hidden path leads straight to the next gate."],["lucky","Many stones appear – choose how far you go (1–6)."],["bring","A stone big enough for two – a companion joins you."],["insight","A new direction opens – draw an Insight Card."]]).slice(0,3);
        openCard({sfx:"none",th:"loops",deck:"A new angle",title:"Now you see new paths",emb:stonesSVG(true),text:"From another angle, three golden stones appear. Which one is calling you?",prompt:"Everything is possible.",
          acts:outs.map((o,k)=>[["◐ The stone on the left","◉ The stone ahead","◑ The stone on the right"][k],()=>{closeCard();p.pearls++;energy(p,1);log(p.name+" pauses, changes the angle and finds a new path.");
            openCard({th:"loops",deck:"Stepping Stones",title:"A new direction",emb:stonesSVG(true),text:esc(o[1]),reward:"+1 pearl · +1 energy for pausing",acts:[["Step onto it ✦",()=>{closeCard();applyMove(o[0])}]]})},"opt"])})}],
      ["Step on without looking",()=>{closeCard();moveTo(p,p.pos+1);log(p.name+" steps on – one stone forward.");nextTurn()},"ghost"]]});
}
function portalSVG(col,icon){return `<svg class="emb" viewBox="0 0 120 120"><defs><radialGradient id="pt${col.slice(1)}"><stop offset="0" stop-color="#fffbe8"/><stop offset=".35" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>
  <circle cx="60" cy="60" r="50" fill="url(#pt${col.slice(1)})"/>${[0,1,2].map(i=>`<ellipse cx="60" cy="60" rx="${44-i*10}" ry="${50-i*11}" fill="none" stroke="#f6d77e" stroke-width="1.4" stroke-dasharray="${6+i*3} ${4+i*2}" opacity="${.9-i*.2}"><animateTransform attributeName="transform" type="rotate" from="${i%2?360:0} 60 60" to="${i%2?0:360} 60 60" dur="${12+i*6}s" repeatCount="indefinite"/></ellipse>`).join("")}
  <text x="60" y="72" text-anchor="middle" font-size="34">${icon}</text></svg>`}
function placeChambers(){const m=curMap();const cand=[];for(let i=5;i<=38;i++)if(!"GL".includes(m[i-1]))cand.push(i);
  const pick3=shuffle(cand).slice(0,3),kinds=shuffle(["rest","learn","light"]);S.hidden={};pick3.forEach((f,i)=>S.hidden[f]={kind:kinds[i],found:false})}
const CHAMBER_ICON={rest:"🕯",learn:"📜",light:"✨"},CHAMBER_NAME={rest:"Chamber of Rest",learn:"Chamber of Deep Learning",light:"Chamber of Light"};
function openChamber(pos,after){const p=cur(),h=S.hidden[pos];const first=!h.found;h.found=true;sfx("sign");chime("gate");
  const pool=DK.chambers.cards.filter(c=>c.kind===h.kind),c=pool[Math.random()*pool.length|0];
  const rew={rest:"+3 energy · +1 pearl",learn:"+2 pearls · +1 Knowledge Token",light:"+1 pearl for you and everyone at the table"}[h.kind];
  openCard({sfx:"none",th:{gem:{rest:"#3a8a6a",learn:"#7d4fb3",light:"#c9952e"}[h.kind]},deck:(first?"You discovered a hidden chamber!":"A hidden chamber")+" · "+CHAMBER_NAME[h.kind],title:CHAMBER_ICON[h.kind]+" "+esc(c.title),emb:portalSVG({rest:"#3a8a6a",learn:"#7d4fb3",light:"#e6b94a"}[h.kind],CHAMBER_ICON[h.kind]),
    text:esc(c.text),prompt:esc(c.q),timer:h.kind==="rest"?20:0,timerLabel:"Rest for 20 seconds",reward:rew,
    acts:[["Thank you, chamber ✦",()=>{closeCard();if(h.kind==="rest"){energy(p,3);p.pearls++}else if(h.kind==="learn"){p.pearls+=2;p.tokens++}else{S.players.forEach(q=>q.pearls++);energy(p,1)}
      log(p.name+(first?" discovers ":" visits ")+"a hidden chamber: "+c.title+".");after()}]]})}
function showObstacle(v){const p=cur(),o=DK.obstacles.cards[draw("obstacles")];S.lastObst=S.turnNo||0;sfx("back");
  const trav=S.players.map((q,i)=>i).filter(i=>i!==S.turn&&!S.players[i].done);
  const go=(n,msg)=>{closeCard();addVal(p,"Dissolution");if(msg)log(msg);S._obst=true;if(n>0)walk(n);else{S.busy=false;S._obst=false;nextTurn()}};
  openCard({sfx:"none",th:{gem:"#6a5a4a"},deck:"An obstacle on the path",title:o.icon+" "+esc(o.title),emb:emblem("sym",o.icon),text:esc(o.text)+"<br><br><i>You rolled "+v+". How do you meet this obstacle?</i>",html:calmBox(),
    acts:[].concat(p.shield?[["🛡 Your Guardian stands beside you – walk on",()=>{p.shield=false;energy(p,1);go(v,p.name+" walks on with the Guardian past “"+o.title+"”.")},"gold"]]:(!p.guardianUsed?[["🛡 Call the Guardian (once per journey)",()=>{p.guardianUsed=true;energy(p,2);go(v,p.name+" calls the Guardian and walks on past “"+o.title+"”.")},"gold"]]:[]))
      .concat((p.magic||[]).length?[["🪄 Play a magic card",()=>{closeCard();magicHand(p,()=>go(v,p.name+" uses a magic card – the way opens past “"+o.title+"”."),"Which magic card helps you past this obstacle?",()=>go(Math.ceil(v/2),p.name+" takes another way around “"+o.title+"”."))},"gold"]]:[])
      .concat(!p.goldShieldUsed?[["🛡 Raise your Golden Shield (once per journey)",()=>{p.goldShieldUsed=true;closeCard();openCard({sfx:"none",th:"gold",deck:"A special card",title:"The Golden Shield",emb:SHIELD_SVG,text:`<span class="lyrics" style="font-size:1.15rem">Be aware of what comes to you – thoughts, words, emotions, things. Welcome what is kind, and let the rest pass by like clouds.</span>`,prompt:"I choose what I let into my heart. What do you choose not to let in today?",reward:"Shielded in gold: walk "+v+" fields · +1 "+HSUN,acts:[["Shielded in gold ✦",()=>{energy(p,1);chime("gate");go(v,p.name+" raises the Golden Shield and walks on past “"+o.title+"”.")},"gold"]]})},"gold"]]:[])
      .concat(p.arch==="alchemist"&&!p.alchemyUsed?[["⚗ Alchemist: turn it into light (once)",()=>{p.alchemyUsed=true;p.pearls+=2;go(v,p.name+" turns “"+o.title+"” into light (+2 pearls).")},"opt"]]:[])
      .concat(S.players.map((q,i)=>i).filter(i=>i!==S.turn&&!S.players[i].done&&S.players[i].arch==="magician"&&(S.players[i].magicLeft||0)>0).map(i=>{const q=S.players[i];return ["🪄 "+esc(q.name)+" (Magician) brings a magic gift",()=>{const g=magicObj();q.magicLeft--;q.tokens++;energy(p,2);toast("🪄 "+g);go(v,q.name+" gives "+p.name+" "+g+" – and the way opens past “"+o.title+"”.")},"opt"]}))
      .concat(S.players.map((q,i)=>i).filter(i=>i!==S.turn&&!S.players[i].done&&S.players[i].arch==="guardian"&&(S.players[i].standLeft||0)>0).map(i=>{const q=S.players[i];return ["🛡 "+esc(q.name)+" (Guardian) stands beside you",()=>{q.standLeft--;q.tokens++;energy(q,1);energy(p,1);go(v,q.name+" stands beside "+p.name+" – together past “"+o.title+"”.")},"opt"]}))
      .concat([["🗝 Find the key within",()=>{closeCard();openCard({sfx:"none",th:{gem:"#c9952e"},deck:"The key within",title:"🗝 "+esc(o.title),emb:emblem("sym","🗝"),text:"Every obstacle is also a teacher.",prompt:esc(o.key),reward:"Answer the question – the way opens: walk "+v+" fields · +1 pearl",acts:[["The way opens ✦",()=>{p.pearls++;chime("gate");go(v,p.name+" finds the key within and passes “"+o.title+"”.")}]]})},"opt"]]
      .concat(trav.length?[["🤝 Ask a companion for help",()=>{closeCard();pick("Who helps you over the obstacle?",trav,i=>{const q=S.players[i];q.tokens++;p.pearls++;sfx("together");go(v+1,q.name+" helps "+p.name+" over “"+o.title+"” – together you walk on.")})},"opt"]]:[])
      .concat([["↺ Take another way",()=>go(Math.ceil(v/2),p.name+" takes another way around “"+o.title+"”.")||(p.pearls+=2),"opt"],
               ["☾ Wait and trust",()=>{p.pearls++;energy(p,2);go(0,p.name+" waits and trusts at “"+o.title+"”.")},"opt"]]))});
}
function startJourney(){const p=cur();sfx("sign");
  const opts=shuffle(DK.journeys.cards).slice(0,3);
  openCard({sfx:"none",th:{gem:"#7d4fb3"},deck:"Portal · a journey begins",title:"A portal opens",emb:portalSVG("#9a6ae0","◎"),
    text:"Shimmering light, a soft hum – the path invites you to step into another place for a few steps. Where does your heart want to go?",
    acts:opts.map(j=>[j.icon+" "+esc(j.title),()=>{closeCard();journeyStep(j,0)},"opt"]).concat([["Stay on the path",()=>{closeCard();nextTurn()},"ghost"]])});
}
function journeyStep(j,k){const p=cur();
  if(k===0){sfx("wings");log(p.name+" steps through a portal: "+j.title+".");
    openCard({sfx:"none",th:{gem:j.color},deck:"Journey · "+esc(j.title),title:j.icon+" "+esc(j.title),emb:portalSVG(j.color,j.icon),text:esc(j.intro),acts:[["Step in ✦",()=>{closeCard();journeyStep(j,1)}]]});return}
  if(k<=3){const sc=j.scenes[k-1];sfx("step");
    openCard({sfx:"none",th:{gem:j.color},deck:esc(j.title)+" · step "+k+" of 3",title:["The first step","Deeper in","The heart of the journey"][k-1],emb:portalSVG(j.color,j.icon),text:esc(sc.text),prompt:esc(sc.q),
      acts:[[k<3?"Walk on ✦":"Return to the path ✦",()=>{closeCard();journeyStep(j,k+1)}]]});return}
  chime("gate");p.pearls+=2;energy(p,1);(p.journeys=p.journeys||[]).push(j.icon+" "+j.title);
  openCard({th:"treasures",deck:"Back on the Golden Path",title:"You return with a gift",emb:portalSVG(j.color,"🎁"),text:"<b>"+esc(j.gift)+"</b><br>"+esc(j.giftText),prompt:"What do you take from this journey into your life?",reward:"+2 pearls · +1 energy · the portal carries you 2 fields forward",
    acts:[["Thank you, journey ✦",()=>{closeCard();log(p.name+" returns from "+j.title+" with "+j.gift.toLowerCase()+".");moveTo(p,p.pos+2);if(p.pos>N&&!p.done){goldenGate(S.turn);return}nextTurn()}]]});
}
const PAINTS=[["Red","#d8323a","Courage","walk2","Walk 2 fields with courage"],["Orange","#f08a2a","Creativity","lucky","Choose your lucky number"],["Yellow","#f2c83a","Joy","allPearl","Joy for everyone: all +1 pearl"],["Green","#3aa868","Growth","energy","Growth: everyone +1 pearl · you +energy"],["Blue","#3a6ad8","Calm","rest","Calm: stay and receive +2 pearls"],["Violet","#8a5ad8","Intuition","insight","Intuition: draw an Insight Card"],["Gold","#d4a63a","Love","giftStep","Love: give 2 steps to a companion"]];
function paintSVG(cols){return `<svg class="emb" viewBox="0 0 120 120"><rect x="22" y="18" width="76" height="62" rx="3" fill="#fffdf8" stroke="#c9952e" stroke-width="2"/>
  ${(cols||[]).map((c,i)=>`<path d="M${30+i*9} ${64-((i*17)%30)} q8 -10 16 0" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`).join("")}
  <path d="M60 80 L48 104 M60 80 L72 104" stroke="#a8782a" stroke-width="2"/><path d="M92 92 L104 70" stroke="#8a5a2a" stroke-width="3" stroke-linecap="round"/><path d="M104 70 l3 -6 l-5 3z" fill="#d8323a"/></svg>`}
function possCard(card,swap){const p=cur();
  openCard({th:{gem:"#e8b83a"},deck:"Field of Possibilities",title:esc(card.title),emb:emblem("sym","✺"),
    html:`<div class="prompt" style="opacity:.75;font-style:normal"><b>In fear you think:</b><br>${esc(card.fear)}</div><div class="prompt" style="font-style:normal;border-width:2px"><b>With an open heart you see:</b><br>${esc(card.open)}</div><div class="songline" style="margin-top:10px">${esc(card.prompt)}</div>`,
    acts:[["✺ I choose possibility",()=>{closeCard();sfx("sign");p.pearls++;log(p.name+" chooses possibility: "+card.title+".");applyMove(card.effect)}],
      ["I notice my fear – and breathe",()=>{closeCard();energy(p,1);log(p.name+" notices the fear and breathes.");nextTurn()},"ghost"]].concat(swap||[])})}
function canvasCard(card,swap){const p=cur();p.palette=p.palette||[];
  openCard({th:"canvas",deck:"The Blank Canvas · a new beginning",title:esc(card.title),emb:paintSVG(p.palette.map(x=>PAINTS.find(q=>q[0]===x)[1])),text:esc(card.text),prompt:esc(card.prompt),
    html:`<div class="hint" style="margin-top:10px">Which colour do you choose for your next step?</div>`,
    acts:PAINTS.map(([n,col,q,eff,txt])=>[`<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${col};margin-right:8px;vertical-align:-2px;border:1px solid #0003"></span><b>${n}</b> · ${q} <span style="opacity:.7;font-size:.85em">– ${txt}</span>`,()=>{closeCard();if(!p.palette.includes(n))p.palette.push(n);sfx("pearl");log(p.name+" paints the canvas "+n.toLowerCase()+" – "+q.toLowerCase()+".");applyMove(eff)},"opt"]).concat(swap||[])});
}
function fiveElementCard(){const L=D3.fiveElements;S._fe=((S._fe==null?(Math.random()*L.length|0):S._fe)+1)%L.length;const e=L[S._fe],p=cur();chime("pearl");
  openCard({th:"pearls",deck:"Five Elements of Healing · an impulse",title:e.icon+" "+esc(e.name),sub:esc(e.season)+" · "+esc(e.gift),emb:emblem("sym",e.icon),text:esc(e.balance),prompt:esc(e.impulse),
    html:'<p style="font-size:.9rem;opacity:.85">Explore further – an impulse. The world is full of healing ways, and every person is unique.</p>',reward:"+1 pearl",
    acts:[["I take this impulse with me ◯",done(()=>{p.pearls++;log(p.name+" receives an impulse of the element "+e.name+".")})]]})}
function showSign(){sfx("sign");
  const p=cur(),card=DK.signs.cards[draw("signs")];
  openCard({th:"sign",deck:"A surprise for "+esc(p.name),title:esc(card.title),sub:card.kind==="good"?"A sign toward good things":card.kind==="lesson"?"A sign toward a lesson":"Signs from the Universe",emb:emblem("sym",/^\d|^Number/.test(card.title)?"✶":"✧"),text:esc(card.text),html:songLine("trust"),prompt:card.prompt?esc(card.prompt):"",reward:moveText(card.effect),
    acts:[["Thank you for the sign ✦",()=>{closeCard();log("A sign for "+p.name+": "+card.title+".");applyMove(card.effect)}]]});
}
function planetText(e){return {guideOther:"Guide a teammate one step forward · +1 Knowledge Token",helpDecide:"Help a teammate decide · +1 Knowledge Token",marsEnergy:"Share energy: a teammate +1 pearl, you move 1 more step",shuffle:"All decks are shuffled · +1 pearl",shareStory:"Share a life experience · +1 pearl",givePearl:"Share a pearl with a teammate · +1 Knowledge Token",breatheAll:"Everyone breathes together · everyone +1 pearl",rollTwice:"Stay independent: roll again right now",neptune:"Invite a teammate: you both +1 pearl",passion:"Talk for one minute about your passion · +1 pearl"}[e]||"+1 pearl"}
function applyPlanet(card){
  const p=cur(),trav=S.players.map((q,i)=>i).filter(i=>i!==S.turn&&!S.players[i].done);
  const fin=()=>{chime("gate");nextTurn()};
  const withPick=(title,cb)=>{if(!trav.length){p.pearls++;fin();return}pick(title,trav,i=>{cb(S.players[i]);fin()})};
  switch(card.effect){
    case "guideOther":return withPick("Whom does the Sun guide one step forward?",q=>{q.pos=Math.min(N,q.pos+1);p.tokens++;log(p.name+" brings sunlight: "+q.name+" steps forward.")});
    case "helpDecide":return withPick("Whom do you help with a decision?",q=>{p.tokens++;q.pearls++;log(p.name+" helps "+q.name+" decide (Moon).")});
    case "marsEnergy":return withPick("With whom do you share your Mars energy?",q=>{q.pearls++;p.pos=Math.min(N,p.pos+1);log(p.name+" shares Mars energy with "+q.name+" and moves one more step.")});
    case "shuffle":S.piles={};p.pearls++;log("Mercury: all cards are shuffled.");return fin();
    case "givePearl":return withPick("Venus: who receives a pearl?",q=>{q.pearls++;p.tokens++;log(p.name+" shares a pearl with "+q.name+" (Venus).")});
    case "breatheAll":S.players.forEach(q=>q.pearls++);log("Saturn: everyone breathes deeply – everyone +1 pearl.");return fin();
    case "rollTwice":p.pearls++;log(p.name+" visits Uranus and rolls again.");S.rolled=0;chime("gate");refresh();toast("✦ Uranus: roll once more!");return;
    case "neptune":return withPick("Whom do you invite to Neptune?",q=>{q.pearls++;p.pearls++;log(p.name+" and "+q.name+" visit Neptune together.")});
    default:p.pearls++;log(p.name+" visits "+card.title+".");return fin();
  }
}
function effectText(e){return {allPearl:"Everyone +1 pearl",give:"Gift a pearl to someone still far from the Heart · +1 Knowledge Token",move2:"Someone walks you 2 fields forward",helpLast:"The traveller with the fewest pearls walks 2 fields · +1 Knowledge Token",pullUp:"Everyone behind you moves 1 field forward · +1 Knowledge Token",light:"+1 pearl and +1 shared light",token:"You helped someone · +1 Knowledge Token"}[e]||"+1 pearl"}
function applyEffect(card){
  const p=cur(),idx=S.turn,trav=S.players.map((q,i)=>i).filter(i=>i!==idx&&!S.players[i].done);
  switch(card.effect){
    case "allPearl":S.players.forEach(q=>q.pearls++);log("Togetherness – everyone +1 pearl.");break;
    case "give":if(trav.length){const i=trav.sort((a,b)=>S.players[a].pos-S.players[b].pos)[0];if(p.pearls>0)p.pearls--;S.players[i].pearls++;p.tokens++;log(p.name+" gifts a pearl to "+S.players[i].name+" (+1 Knowledge Token).")}else p.pearls++;break;
    case "move2":p.pos=Math.min(N,p.pos+2);log(p.name+" is walked 2 fields forward.");break;
    case "helpLast":{const all=S.players.map((q,i)=>i).filter(i=>!S.players[i].done).sort((a,b)=>S.players[a].pearls-S.players[b].pearls);const i=all[0];S.players[i].pos=Math.min(N,S.players[i].pos+2);if(i!==idx)p.tokens++;log(S.players[i].name+" walks 2 fields forward.");break}
    case "pullUp":{let n=0;S.players.forEach(q=>{if(!q.done&&q!==p&&q.pos<p.pos){q.pos++;n++}});if(n)p.tokens++;log("Everyone behind "+p.name+" moves 1 field forward.");break}
    case "token":p.tokens++;log(p.name+" earns a Knowledge Token for helping.");break;
    default:p.pearls++;S.bonus++;
  }
  chime("pearl");nextTurn();
}
function goldenGate(i){
  const q=S.players[i],g=D.goldenGate;q.pos=N+1;drawBoard();chime("heart");if(!playRole("heart")&&!playTheme())momentMusic();
  const hm=(D3.heartMsgs||[])[Math.random()*((D3.heartMsgs||[]).length||1)|0];
  openCard({th:"gold",deck:"Gate 13",title:esc(g.title),sub:esc(q.name),emb:emblem("heart"),text:esc(g.line)+(hm?`<div class="gatedeep" style="margin-top:10px"><div class="gd-h">☀ ${esc(hm[0])}</div>${esc(hm[1])}<div class="gd-s">${esc(hm[2])}</div></div>`:""),prompt:esc(g.question),html:`<div class="gatedeep"><div class="gd-h">★ The Morning Star</div>${esc(D3.morningStar||"")}<div class="gd-s">${esc((D3.gateBlessings||[])[12]||"")}</div></div>`+(D3.pathLaws&&D3.pathLaws[12]?`<p class="lawline">✦ Law of the Path · ${esc(D3.pathLaws[12][0])}<br><i>${esc(D3.pathLaws[12][1])}</i></p>`:"")+songLine("heart"),input:"Take your golden feather and write your golden wisdom…",
    reward:"★ You receive the Morning Star and become a companion of light.",
    acts:[["Enter the Golden Heart",()=>{const v=($("#cardInput")||{}).value||"";q.insight=v.trim();q.done=true;q.pearls++;q.star=true;addVal(q,"Emanation");log(q.name+" enters the Golden Heart."+(q.insight?" Insight: “"+q.insight+"”":""));closeCard();nextTurn()}]]});
}
function pick(title,idxs,cb){
  if(!idxs.length){toast("No one else is still on the path.");return}
  openCard({deck:"Choose",title:esc(title),emb:emblem("heart"),acts:idxs.map(i=>[`<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${S.players[i].color};margin-right:8px"></span>`+esc(S.players[i].name),()=>{closeCard();cb(i)},"opt"]).concat([["Cancel",closeCard,"ghost"]])});
}
function nextTurn(){DOTCTX=null;if(S)S._chamber=null;
  if(S&&S._room&&!S.roomDone&&!S.over){S._room=false;S.busy=true;refresh();setTimeout(()=>{S.busy=false;secretRoom(()=>nextTurn())},300);return}
  S.turnNo=(S.turnNo||0)+1;const calm=S.turnNo-(S.lastSurprise||-9)<4||learning();
  if(S&&!S.over&&!calm&&!S._sign&&DK.signs&&!cur().done&&!S.players.every(q=>q.done)&&Math.random()<0.25){S._sign=true;S.lastSurprise=S.turnNo;S.rolled=0;S.busy=true;refresh();chime("gate");setTimeout(()=>{S.busy=false;(DK.chests&&Math.random()<.35)?openChest(DK.chests.cards[draw("chests")]):(DK.funny&&Math.random()<.3)?drawDeck("funny"):(DK.helping&&Math.random()<.4)?drawDeck("helping"):(DK.elevator&&Math.random()<.25)?drawDeck("elevator"):(D3.fiveElements&&Math.random()<.2)?fiveElementCard():showSign()},350);return}
  if(S)S._sign=false;
  if(S&&!S.over&&!calm&&!S._held&&DK.held&&!S.players.every(q=>q.done)&&Math.random()<0.15){S._held=true;S.lastSurprise=S.turnNo;S.busy=true;refresh();setTimeout(()=>{S.busy=false;showHeld(()=>nextTurn())},300);return}
  if(S)S._held=false;
  if(S&&!S.over&&!calm&&!S._wheel&&!cur().done&&!S.players.every(q=>q.done)&&(DK.wheel||DK.wings2)&&Math.random()<(window.WHEEL_P||.08)){S._wheel=true;S.lastSurprise=S.turnNo;S.busy=true;refresh();chime("gate");toast("✨ Surprise! A bright wheel appears for "+cur().name+"…");setTimeout(()=>{S.busy=false;drawDeck("wheel")},900);return}
  if(S)S._wheel=false;
  if(S&&!S.over&&!calm&&D3.rainbow&&!S._rain&&!S.players.every(q=>q.done)&&Math.random()<((S.players[(S.turn+1)%S.players.length].energy||0)<=1?.35:.06)){S._rain=true;S.lastSurprise=S.turnNo;S.busy=true;refresh();setTimeout(()=>{S.busy=false;underRainbow(()=>nextTurn())},300);return}
  if(S)S._rain=false;
  if(window.KIDS_DRAGON&&S&&!S.over&&!S.dragonSaid&&!S.players.every(q=>q.done)&&(S.turnNo>=8&&(Math.random()<.18||S.players.some(q=>q.pos>=22)))){S.dragonSaid=true;S.lastSurprise=S.turnNo;S.busy=true;refresh();setTimeout(()=>{S.busy=false;dragonSays(()=>nextTurn())},300);return}
  if(S.players.every(q=>q.done)){S.over=true;S.rolled=0;refresh();setTimeout(finale,500);return}
  S.rolled=0;S.helpedThisTurn={};S._secretRoll=0;{const fl=S.flowNext===S.turn&&!cur().done;S.flowNext=null;if(fl){log("🌊 "+cur().name+" rolls again – in the flow.");setTimeout(()=>toast("🌊 Flow-ON – roll again!"),300)}else S.turn=(S.turn+1)%S.players.length}{const n=cur();if(n.heartRest>0)n.heartRest--}
  if((S.moonLeft||0)>0){S.moonLeft--;if(!S.moonLeft){document.body.classList.remove("moon");log("🌕 The full moon night ends.")}}
  refresh();if(!learning()){if(fogTick())return;if(occasion())return}
  const nx=cur();if(!nx.done&&DK.magic&&stage(nx)>(nx.stageSeen||0)){nx.stageSeen=stage(nx);save();setTimeout(()=>upLevel(nx),350);return}
  if(!nx.done&&!nx.above&&nx.pos>=20){nx.above=true;save();setTimeout(()=>fromAbove(nx),350);return}
  if(!nx.done)toast((nx.energy!=null&&nx.energy<=1)?"💛 "+nx.name+", your battery is low – a pause, a breath or a song will help.":"✦ "+encourage(nx));
}
function fromAbove(q){chime("gate");const lines=D3.above||[];const ln=lines[S.players.indexOf(q)%Math.max(1,lines.length)]||"";
  const pts=pathBetween(0,Math.min(q.pos,N));const d=pts.map((t,i)=>(i?"L":"M")+t.x.toFixed(1)+" "+t.y.toFixed(1)).join("");
  const svg=`<svg viewBox="${LB.viewBox}" style="width:100%;max-width:330px;display:block;margin:6px auto;border-radius:50%">${$("#board").innerHTML.replace(/style="opacity:[^"]*"/g,"")}<path d="${d}" fill="none" stroke="${q.color}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/></svg>`;
  openCard({th:"gold",deck:"From high above · "+esc(q.name),title:"See how all is connected",emb:"",html:svg+`<div class="lyrics" style="font-size:1.08rem;margin-top:6px">${esc(ln)}</div>`,
    prompt:vary("above",["From up here, what do you see about your path – and about the people who walk with you?","Seen from above, which step made the biggest difference?","Who walked beside you on this stretch – and what did they give you?"]),reward:STAGES[stage(q)]+" · +1 pearl",
    acts:[["I see it ✦",()=>{closeCard();q.pearls++;log(q.name+" looks at the path from high above (+1 pearl).");refresh();toast("✦ "+encourage(q))}]]})}
function upLevel(q){chime("heart");const card=DK.magic.cards[draw("magic")];
  openCard({th:"gold",deck:"Magic from Within · you grow",title:esc(card.title),sub:esc(q.name)+" · now: "+esc(STAGES[stage(q)]),emb:emblem("heart"),text:`<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(card.text)}</span>`,
    prompt:"Put your hand on your heart and let these words settle.",reward:"✦ Your light grows brighter · +1 pearl · +1 energy",
    acts:[["Thank you ✦",()=>{closeCard();q.pearls++;energy(q,1);addVal(q,"Evolution");log(q.name+" grows: "+STAGES[stage(q)]+" – “"+card.title+"”.");refresh();toast("✦ "+encourage(q))}]]})}
function loveMenu(tr){const p=cur();
  openCard({th:{gem:"#d86a8a"},deck:"The Web of Love",title:"Send love",emb:emblem("heart"),text:"Love and light flow through the web that connects us all – and every thread lights up the more love you send from your heart.",
    acts:[["🤗 Heart hug",()=>{closeCard();pick("Whom do you give a heart hug? (The centres of your hearts become one.)",tr,i=>{S.helpedThisTurn.love=1;energy(p,1);energy(S.players[i],1);p.tokens++;S.web=(S.web||0)+1;sfx("together");log(p.name+" and "+S.players[i].name+" share a heart hug (+1 energy each).");refresh()})},"opt"],
      ["✦ Send a blessing to everyone",()=>{closeCard();S.helpedThisTurn.love=1;S.bonus+=1;p.tokens++;S.web=(S.web||0)+1;chime("heart");log(p.name+" sends a blessing to everyone.");toast("✦ Speak your blessing now – then roll.");refresh()},"opt"],
      ["✦ Inspire someone with a word",()=>{closeCard();pick("Whom do you inspire with a word or an answer?",tr,i=>{S.helpedThisTurn.love=1;S.players[i].pearls++;p.tokens++;S.web=(S.web||0)+1;chime("pearl");log(p.name+" inspires "+S.players[i].name+" (+1 pearl · +1 Knowledge Token).");toast("✦ Share your words now – then roll.");refresh()})},"opt"],
      ["🕊 I forgive",()=>{closeCard();S.helpedThisTurn.love=1;energy(p,2);S.web=(S.web||0)+1;openCard({th:{gem:"#d86a8a"},deck:"Forgiveness",title:"One thread mended",emb:emblem("heart"),text:"When we hurt someone, we hurt ourselves – we are one. Forgiving frees you first. Think of someone, breathe, and let a little of the weight go.",timer:20,reward:HSUN+" +2 energy",acts:[["I let it go ✦",()=>{closeCard();log(p.name+" forgives – a thread in the quilt is mended.");refresh()}]]})},"opt"],
      ["Not now",closeCard,"ghost"]]})}
function stepOut(){const p=cur();
  openCard({th:"planet",deck:"Step out of the game",title:"A pit stop among the stars",emb:emblem("sym","✧"),
    text:"Time is only a rule of the board game. Step out for a few minutes: close your eyes, visit a planet or a shining star, breathe deeply and feel cleansed. Then choose with your free will.",
    timer:60,timerLabel:"A minute among the stars",prompt:"Once per journey.",
    acts:[["✧ Discover something – and tell about it",()=>{closeCard();p.steppedOut=true;S.players.forEach(q=>q.pearls++);addVal(p,"Transition");log(p.name+" visits the stars and tells everyone what was discovered (everyone +1 pearl).");toast("✦ Tell the circle what you discovered among the stars.");S.rolled=0;nextTurn()},"opt"],
      ["🕊 Stay in heaven – become a winged messenger",()=>{closeCard();openCard({th:"gold",deck:"Exit point",title:"A winged messenger",emb:emblem("heart"),text:"You may leave the path here and stay in heaven as a helper of light – an angel for the others. From now on you send light to those still walking. (Good when someone needs to leave the game early.)",acts:[["Yes, I become a messenger of light",()=>{closeCard();p.steppedOut=true;p.done=true;p.star=true;addVal(p,"Transition");log(p.name+" stays in heaven as a winged messenger of light.");S.rolled=0;nextTurn()}],["No, I stay on the path",closeCard,"ghost"]]})},"opt"],
      ["I'm ready to jump back in ✦",()=>{closeCard();const opts=[];for(let f=Math.max(1,p.pos-2);f<=Math.min(N,p.pos+3);f++)opts.push(f);
      openCard({th:"planet",deck:"Free will",title:"Where do you jump back in?",emb:emblem("sym","✧"),text:"Choose your field. Every place on the path has something to give you.",
        acts:opts.map(f=>[(f===p.pos?"Right here · ":"")+"Field "+f+" · "+(T[curMap()[f-1]]||{}).name,()=>{closeCard();p.steppedOut=true;energy(p,2);addVal(p,"Transition");moveTo(p,f);S.rolled=0;log(p.name+" steps out among the stars and jumps back in at field "+f+".");S.busy=false;resolve(f)},"opt"])})}],
      ["Not now",closeCard,"ghost"]]})}
function calmBox(){const c=D3.calmFirst;return c?`<div class="gatedeep"><div class="gd-h">☾ ${esc(c.title)}</div>${esc(c.text)}</div>`:""}
function angelSign(p){const A=D3.angelSigns||[];if(!A.length)return;const a=A[Math.random()*A.length|0];chime("pearl");
  openCard({sfx:"none",th:{gem:"#c8b8f0"},deck:"A sign that support is near",title:esc(a.title),emb:emblem("sym",a.icon),text:`<span style="font-family:var(--serif);font-size:1.3rem;font-style:italic">${esc(a.text)}</span>`,prompt:"Angels answer when we keep in contact and ask. Watch for this sign in your life today.",reward:"+1 energy",
    acts:[["Thank you, angels ✦",()=>{closeCard();energy(p,1);log(p.name+" receives a sign: "+a.title+".");refresh()}]]})}
function bigWings(p){S.wingsTurn=(S.turnNo||0);refresh();chime("gate");
  openCard({th:{gem:"#2bb3b1"},deck:"Big Flap of Wings",title:"What does your heart choose?",sub:"Your angels keep you moving – and connected to your team",emb:emblem("sym","🪽"),text:"Raise your own energy. You are your own alchemist – you can transform your situation in an instant. Choose: an action, a moment of gratitude – or time just for you. Every choice is right.",
    acts:[["🪽 An action card",()=>{closeCard();wingsAction(p)},"opt"],["♡ A moment of gratitude",()=>{closeCard();gratMoment(p)},"opt"],["🕊 Me-time",()=>{closeCard();meTime(p)},"opt"],["Not now",closeCard,"ghost"]]})}
function wingsAction(p){const L=D3.bigWings;S._bwi=((S._bwi==null?(Math.random()*L.length|0):S._bwi)+7)%L.length;const t=L[S._bwi];
  openCard({th:{gem:"#2bb3b1"},deck:"Big Flap of Wings · action card",title:"Spread your wings",sub:"Ask your angels to keep you moving",emb:emblem("sym","🪽"),text:esc(t),reward:"+1 pearl · +1 energy",
    acts:[["Done – thank you, angels ✓",()=>{closeCard();p.pearls++;energy(p,1);chime("pearl");log(p.name+" spreads their wings: "+t);refresh()}],["🕊 I choose me-time instead",()=>{closeCard();meTime(p)},"ghost"]]})}
function gratMoment(p){const c=DK.gratitude.cards[draw("gratitude")];
  openCard({th:"pearls",deck:"A moment of gratitude",title:esc(c.title),emb:emblem("sym","♡"),text:esc(c.text),prompt:esc(c.prompt||""),reward:"+1 pearl",
    acts:[["Thank you ♡",()=>{closeCard();p.pearls++;chime("pearl");log(p.name+" feels grateful: "+c.title+".");refresh()}]]})}
function meTime(p){openCard({th:"pearls",deck:"Me-time",title:"Time just for you",emb:emblem("sym","🕊"),text:"Taking time for yourself is part of the path. Breathe, stretch, have a sip of tea – the others wait with love.",prompt:(D3.upliftVibes?esc(D3.upliftVibes[Math.random()*D3.upliftVibes.length|0]):""),timer:60,reward:"+1 energy",
    acts:[["I took my time ✓",()=>{closeCard();energy(p,1);log(p.name+" takes some me-time.");refresh()}]]})}
function teachCircle(p){S.helpedThisTurn.teach=1;const c=DK.teacher.cards[draw("teacher")];
  openCard({th:{gem:"#c8507a"},deck:"The Teacher",corner:"A",title:"📖 "+esc(c.title),emb:"",html:`<div style="width:120px;margin:0 auto">${personSVG("teacher",LIGHT?"story":"light")}</div>`,text:esc(c.text),prompt:esc(c.prompt||""),reward:"Everyone who answers: +1 pearl · +1 Knowledge Token for "+esc(p.name),
    acts:[["Everyone answered ✦",()=>{closeCard();S.players.forEach(q=>{if(q!==p)q.pearls++});p.tokens++;sfx("together");log(p.name+" (Teacher) shares wisdom – everyone who answers receives a pearl.");refresh()},"gold"],["Not now",()=>{S.helpedThisTurn.teach=0;closeCard()},"ghost"]]})}
function playMoment(p){S.helpedThisTurn.play=1;const m=(D3.playMoments||["Laugh together for ten seconds!"]);const t=m[Math.floor(Math.random()*m.length)];
  openCard({th:{gem:"#f0a020"},deck:"The Playful Child",corner:"A",title:"🎈 Let's play!",emb:"",html:`<div style="width:120px;margin:0 auto">${personSVG("child",LIGHT?"story":"light")}</div><div class="lyrics" style="font-size:1.2rem">${esc(t)}</div>`,prompt:"Life is a game – play it with love.",reward:"Everyone +1 energy · +1 Knowledge Token for "+esc(p.name),
    acts:[["We played! 🎈",()=>{closeCard();S.players.forEach(q=>energy(q,1));p.tokens++;sfx("together");chime("pearl");log(p.name+" (Playful Child) invites everyone to play.");refresh()},"gold"],["Not now",()=>{S.helpedThisTurn.play=0;closeCard()},"ghost"]]})}
const SHIELD_SVG=`<svg class="emb shield-glow" viewBox="0 0 120 130" style="width:150px;height:162px;filter:drop-shadow(0 0 16px rgba(242,207,107,.75))"><defs><linearGradient id="shg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#f2cf6b"/><stop offset="1" stop-color="#b8861e"/></linearGradient><radialGradient id="shi" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#fbe9b4"/></radialGradient><radialGradient id="shp" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f4eee6"/><stop offset="1" stop-color="#cfc3b4"/></radialGradient></defs>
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
const MAGIC_OBJ=["a silver key – a door opens","a feather – lightness returns","a small mirror – see your own strength","a star stone – your light is still there","a golden thread – you are connected","a little map – the next step becomes clear","a seed – something new can grow","a tiny bell – wake up, you are guided","a crystal – clarity comes","a warm blanket – rest, you are held","a compass – your heart knows the way","a candle – one small light is enough"];
function magicObj(){return MAGIC_OBJ[Math.floor(Math.random()*MAGIC_OBJ.length)]}
function magicGift(p,q){const g=magicObj();S.helpedThisTurn.magic=1;p.magicLeft--;p.tokens++;energy(q,2);sfx("together");log(p.name+" (Magician) gives "+q.name+" "+g+".");
  openCard({th:{gem:"#3a4aa8"},deck:"The Magician",corner:"A",title:"A magic gift",emb:"",html:`<div style="width:130px;margin:0 auto">${personSVG("magician",LIGHT?"story":"light")}</div><div class="lyrics" style="font-size:1.15rem">${esc(q.name)} receives ${esc(g)}.</div>`,prompt:"Even in a crisis, help can come in an unexpected form. What small gift would help you right now?",reward:"+2 "+HSUN+" energy for "+esc(q.name)+" · +1 Knowledge Token",
    acts:[["Thank you ✦",()=>{closeCard();refresh()},"gold"]]})}
function guardianCard(p){const st=LIGHT?"story":"light";
  openCard({th:{gem:"#2a8a9a"},deck:"Once per journey",corner:"A",title:"The Guardian",emb:"",html:`<div style="width:150px;margin:0 auto">${personSVG("guardian",st)}</div><div class="lyrics" style="font-size:1.15rem">“You are not alone in this. I stand beside you.”</div>`,
    text:"Call the Guardian whenever times feel hard. You receive +2 energy – and when the next obstacle comes, the Guardian stands beside you and you walk on.",
    acts:[["🛡 Call the Guardian",()=>{closeCard();p.guardianUsed=true;p.shield=true;energy(p,2);sfx("together");log(p.name+" calls the Guardian – held and protected.");toast("🛡 The Guardian stands beside "+p.name+".");refresh()},"gold"],["Not now",closeCard,"ghost"]]})}
function askIntention(i){if(!S||i>=S.players.length)return;const q=S.players[i];const IN=D3.intentions||[];
  openCard({th:"gold",deck:"Before you begin · "+esc(q.name),title:"Set your intention",emb:emblem("heart"),
    text:"Start your path consciously and with mindfulness. What goal are you heading for? What do you want to experience on this journey?<br><br>📦 <i>Your intention goes into the Golden Box – it opens when everyone has arrived in the Golden Heart.</i>",
    html:`<select id="intSel" class="elsel" style="width:100%;margin:8px 0;font-size:1.05rem;padding:10px">${IN.map(x=>`<option>${esc(x)}</option>`).join("")}<option value="">✎ My own words …</option></select><input id="intTxt" placeholder="…or write your own intention" style="width:100%;font-size:1.05rem;padding:10px;border-radius:10px;border:1px solid #c9952e88">`,
    prompt:(()=>{const x=signOf(q),e=ELNATURE[q.el];return (x?`<b>${x[2]} ${x[1]}</b> · `:"")+(e?`${ELICON[q.el]} Element ${q.el[0].toUpperCase()+q.el.slice(1)}: ${e[0]}. Your stones: ${e[1]}.<br><br>`:"")})()+"You are the master of your life – and there is also a plan you may fulfil."+(q.lessons?"<br><br>◯ Three golden pearls – lessons meant only for you – wait on fields "+q.lessons.join(", ")+".":""),
    acts:[["This is my intention ✦",()=>{const t=(($("#intTxt")||{}).value||"").trim()||(($("#intSel")||{}).value||"");q.intention=t;if(t)addVal(q,"Initiation");if(t)log(q.name+" sets the intention: “"+t+"”.");closeCard();save();renderPlay();setTimeout(()=>askIntention(i+1),220)}],
      ["Walk without words",()=>{closeCard();setTimeout(()=>askIntention(i+1),220)},"ghost"]]})}
function finale(){setTimeout(()=>confetti(140),400);setTimeout(gateMelody,600);
  const L=light();chime("heart");playTheme();
  const together=[...new Set(S.players.flatMap(values))];
  const sky=goldenBoxHTML()+earthLights()+`<div style="margin:6px 0 2px;font-family:var(--caps);letter-spacing:.14em;font-size:.75rem;color:var(--ac)">Your heart in the sky</div>`+heartSky(HEARTPTS.length,true)+`<div style="margin:6px 0 2px;font-family:var(--caps);letter-spacing:.14em;font-size:.75rem;color:var(--ac)">Your sky of light</div><svg viewBox="${LB.viewBox}" style="width:100%;max-width:300px;display:block;margin:4px auto;border-radius:50%;background:#070c22">${(drawBoard(),$("#board").innerHTML)}</svg><div style="font-size:.9rem;font-style:italic;margin-bottom:6px">Every lit field is a star you walked together – the path became a constellation.</div>`;
  const html=sky+`<div style="margin:8px 0 4px;font-family:var(--caps);letter-spacing:.14em;font-size:.75rem;color:var(--ac)">Values reached together</div><div class="vals big">${ALLVALUES.map(v=>`<span class="${together.includes(v)?"":"off"}">${esc(v)}</span>`).join("")}</div>`+S.players.map(q=>`<div style="text-align:left;margin:8px 0;padding:10px;border:1px solid #d9b85f55;border-radius:12px">
    <b style="color:var(--tx,#fff6dc)">${esc(q.name)}</b> <span style="font-style:italic;font-size:.85rem">· ★ Morning Star · ${esc(STAGES[5])}</span>${q.intention?`<div style="font-size:.9rem;margin:2px 0">Intention: “${esc(q.intention)}”</div>`:""} <span style="color:#d9b85f;font-size:.85rem">· ${q.pearls} pearls · ${q.gems.length} gems · ${q.keys.length} key${q.keys.length===1?"":"s"} · ${q.tokens} token${q.tokens===1?"":"s"}</span>
    <div class="vals">${values(q).map(v=>`<span>${esc(v)}</span>`).join("")}</div>${(q.journeys||[]).length?`<div style="font-size:.82rem;color:#cdbb92">Journeys: ${q.journeys.map(esc).join(", ")}</div>`:""}${(q.crystals||[]).length?`<div style="font-size:.82rem">Crystals: ${q.crystals.map(esc).join(", ")}</div>`:""}${q.animals.length?`<div style="font-size:.82rem;color:#cdbb92">Companions: ${q.animals.map(esc).join(", ")}</div>`:""}
    ${q.insight?`<div style="font-family:var(--serif);font-style:italic;font-size:1.1rem;margin-top:4px">“${esc(q.insight)}”</div>`:""}${coinRow(q)}${(q.pack||[]).length?`<div class="fin-pack"><div style="font-family:var(--caps);letter-spacing:.12em;font-size:.72rem;color:var(--ac)">🎒 From ${esc(q.name)}’s backpack – share one pearl</div>${q.pack.map(x=>`<div>✦ <b>${String(x.title).replace(/<[^>]*>/g,"")}</b></div>`).join("")}</div>`:""}</div>`).join("")+(S.players.some(q=>(q.pack||[]).length)?`<div style="font-style:italic;margin:6px 0 2px">Open your backpacks: each of you shares one pearl you carried – what it taught you, and how you have changed.</div>`:"");
  openCard({th:"gold",deck:"The journey is complete",title:"The Golden Heart shines",sub:"Shared light: "+L+(S.ticket?" · 🎫 Golden Ticket found by "+esc(S.ticket):"")+(S.peace?" · 🕊 Bridge of peace: "+esc(S.peace):"")+(S.feather?" · 🪶 Golden Feather found by "+esc(S.feather):""),emb:emblem("heart")+`<div class="goldline"><span>Bring the Golden Path to life&nbsp;–<br>let it shine, sparkle and glow.</span><span>Your Golden Path is alive in you.<br>It grows with every step you&nbsp;take.</span><span>Radiate compassion, communion and love&nbsp;–<br>for the highest good.</span></div>`,html2:"",text:(SONG?`<span class="lyrics" style="font-size:1.15rem">${esc(SONG.moments.end)}</span><br><br>`:"")+(SONG3?`<span class="lyrics" style="font-size:1.15rem">${esc(SONG3.chorus)}</span><br><br>`:"")+(SONG2?`<span class="lyrics" style="font-size:1.25rem;color:#f6d77e">Walk the path… unlock the heart.</span><br><br>`:"")+"<b>The True Path:</b> deep down in our heart and soul we know the true way of living – connected, supporting, helping, guiding, serving, becoming the best person we can be. Humble, kind and loving. A conscious way of living. Pure Golden Heart wisdom.<br><br>Life does not happen against us – it invites us forward. Everything is connected, and no one walked alone. Thank you for sharing the path with joy.<br><br>Now let everything settle down. You did not run fast to the centre – you gathered your aha-moments, your pearls of wisdom. Your soul glows with your Golden Heart, and the angels bless you for your enlightening awareness.<br><br><i>Fear brings us to isolation. Love brings us together.</i><br><br>You have walked the map that leads home. <b>Above all, put on love</b> – feel infinite love for everything around you, totally free from limitation.<br><br><i>Light is life, life is love. You are unique – and you are one with the golden source of light.</i><br><br><i>What do you love doing? What does the world need? Bring your gift into the world.</i><br><br><b>Before you close the game:</b> each traveller finishes the sentence aloud – <i>“I leave the path carrying …”</i> One word is enough.<br><br>The Golden Path does not stay on the board. It continues wherever you walk with awareness.<br><br><span class=\"lyrics\" style=\"font-size:1.2rem\">Speak together:<br><b>I choose love. I trust the light. I walk the Golden Path.</b></span>",html,
    acts:(D3.hidden?[["✦ The hidden principle",()=>{closeCard();openCard({th:"gold",deck:"Revealed at the end",title:"The Hidden Principle",emb:emblem("heart"),html:`<div class="lyrics" style="font-size:1.1rem;line-height:1.55;text-align:center">${esc(D3.hidden).replace(/\n\n/g,"<br><br>").replace(/\n/g,"<br>")}</div>`,acts:[["Back to the circle",()=>{closeCard();finale()},"ghost"]]})},"gold"]]:[]).concat([["Close",closeCard,"ghost"],["Begin a new journey",()=>{closeCard();try{localStorage.removeItem(KEY)}catch(e){}S=null;go("home")}]])});
}

