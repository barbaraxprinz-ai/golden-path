"""Performance budget check on a simulated phone (4x slower CPU, 390 px, DPR 3).

Usage (repo root): python3 tools/perf_check.py
Fails (exit 1) if a budget is broken. Run it after every change to animations, the board or the start page.

Budgets:
  - load (night and day)             < 3 s
  - board redraw per walking step    < 250 ms
  - infinite animations on screen    <= 16
"""
import os, sys, time
from playwright.sync_api import sync_playwright

URL = "file://" + os.path.abspath("index.html")
fails = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for theme in ("dark", "light"):
        ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=3, is_mobile=True)
        pg = ctx.new_page()
        cdp = ctx.new_cdp_session(pg)
        cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.add_init_script(f"localStorage.setItem('gp-theme','{theme}')")
        t = time.time()
        pg.goto(URL, wait_until="load", timeout=60000)
        load = time.time() - t
        pg.wait_for_timeout(1000)
        anims = pg.evaluate("document.getAnimations().filter(a=>a.effect.getComputedTiming().iterations===Infinity).length")
        pg.click("#startBtn")
        pg.wait_for_timeout(600)
        for _ in range(5):
            pg.evaluate("try{closeCard()}catch(e){}")
            pg.wait_for_timeout(200)
        steps = pg.evaluate("""(async()=>{const t=[];for(let k=0;k<6;k++){const a=performance.now();S.players[0].pos=k+1;
            S.trail={from:k,to:k+1,color:'#c33',who:0};drawBoard();
            await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));t.push(performance.now()-a)}
            return Math.round(t.slice(1).reduce((a,b)=>a+b,0)/5)})()""")
        print(f"{theme:5s} load {load:.2f}s · infinite animations {anims} · board step {steps} ms · errors {errs}")
        if load > 3: fails.append(f"{theme}: load {load:.1f}s > 3s")
        if steps > 250: fails.append(f"{theme}: board step {steps}ms > 250ms")
        if anims > 16: fails.append(f"{theme}: {anims} infinite animations > 16")
        if errs: fails.append(f"{theme}: JS errors {errs}")
        ctx.close()
    b.close()
print("OK" if not fails else "BUDGET BROKEN:\n  " + "\n  ".join(fails))
sys.exit(1 if fails else 0)
