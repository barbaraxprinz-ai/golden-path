"""Plays one full automated game and prints the result + JS errors.
Usage (repo root): python3 tools/play_test.py [classic|full|dark|baby|solo|set2|wisdom|six|magic|power ...]
A game takes several minutes. "errors: []" is what matters."""
from playwright.sync_api import sync_playwright
import time,sys,json,os
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+os.path.abspath('index.html')); time.sleep(.6)
    pg.evaluate("localStorage.setItem('gp-showall','1')"); pg.reload(); time.sleep(.6)  # all options visible for the test
    if mode=='dark':
        pg.evaluate("localStorage.setItem('gp-theme','dark')"); pg.reload(); time.sleep(.8)
    pg.evaluate("document.querySelector('details.opts').open=true")
    if mode in('baby','wisdom'):
        if mode=='baby': pg.select_option('#pathSel','80')
        if mode=='wisdom': pg.select_option('#dieSel','wisdom')
    if mode in('full','dark','six','seven'): pg.select_option('#levelSel','3')  # stage 3 = all doors open (fresh devices start with stage 1)
    if mode=='set2': pg.click('#setcards [data-s=heart]')
    [pg.click('#addP') for _ in range({'two':0,'six':4,'seven':5,'solo':0}.get(mode,2))]
    if mode=='solo': pg.evaluate('setup.players.splice(1,1);renderHome()')
    if mode=='magic': pg.evaluate("setup.players.forEach((p,i)=>p.arch=['teacher','child','magician','guardian'][i%4])")
    pg.click('#startBtn'); time.sleep(.5)
    if mode=='peace': pg.evaluate('window.PEACE_P=.4')
    if mode=='excite': pg.evaluate('window.OPP_P=.25;window.FOG_P=.3')
    if mode=='beyond': pg.evaluate('S.beyond=true;window.BEYOND_P=.6')
    if mode=='one': pg.evaluate('window.ONE_P=.6')
    if mode=='tal': pg.evaluate('window.TAL_P=.7')
    if mode=='power': pg.evaluate('window.BEAM_P=.3;window.MOON_P=.3;window.STAR_P=.2;window.SYNC_FORCE=1;window.SECRET_P=1')
    if mode=='magic': pg.evaluate("magicGift(S.players[2],S.players[0]);closeCard();teachCircle(S.players[0]);closeCard();playMoment(S.players[1]);closeCard();S.helpedThisTurn={};S.busy=false;drawDeck('riddles');closeCard();S.busy=false")
    pg.evaluate("S.die!=='classic'||true")
    # speed up animations
    pg.evaluate("window._si=window.setInterval;window.setInterval=(f,t)=>window._si(f,Math.min(t,25));window._st=window.setTimeout;window.setTimeout=(f,t)=>window._st(f,Math.min(t||0,40))")
    t0=time.time();n=0;seen=set()
    while time.time()-t0<700:
        st=pg.evaluate("""(()=>{const m=document.querySelector('#modal.on');if(m){const d=document.querySelector('#tin .deck').innerText;const ta=document.querySelector('#cardInput');if(ta)ta.value='Joy';
            const b=[...document.querySelectorAll('#tin .acts button')].filter(x=>!/Cancel|Not now|Listen to|Play my|new journey|start fresh/i.test(x.innerText));if(b.length)b[Math.floor(Math.random()*b.length)].click();return 'M:'+d}
          if(!S||S.over)return 'OVER';const b=[...document.querySelectorAll('#actions button')].find(x=>/Roll|Complete|Send|Rest/.test(x.innerText));if(b&&!b.disabled){b.click();return 'R'}return 'W'})()""")
        if st=='OVER':break
        if st.startswith('M:'):seen.add(st[2:].split('·')[0].strip()[:24])
        n+=1;time.sleep(.12 if st!='R' else .5)
    res=pg.evaluate("S&&JSON.stringify({over:S.over,pos:S.players.map(p=>p.pos+(p.half?'.5':'')),light:light(),log:S.log.length})")
    print(mode,res,'decks:',len(seen),'errors:',errs[:3])
    b.close()
