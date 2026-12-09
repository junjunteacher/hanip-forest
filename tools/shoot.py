import asyncio, sys, pathlib
from playwright.async_api import async_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        ctx=await b.new_context(viewport={'width':430,'height':932},device_scale_factor=1,locale='ko-KR')
        pg=await ctx.new_page()
        errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        # serve via http for SW/IDB
        await pg.goto('http://localhost:8765/index.html')
        await pg.wait_for_timeout(800)
        await pg.screenshot(path=str(ROOT/'tools/s_onboard.png'))
        await pg.evaluate("loadDemo()")
        await pg.wait_for_timeout(2600)
        for t in ['home','ladder','report','kid','record']:
            await pg.evaluate(f"go('{t}')")
            if t=='record': await pg.evaluate("addItem('흰쌀밥');addItem('달걀찜');DRAFT.items[1].amt=50;render()")
            await pg.wait_for_timeout(400)
            await pg.screenshot(path=str(ROOT/f'screens/{t}.png'))
        await pg.evaluate("go('ladder')"); await pg.evaluate("newTrial()"); await pg.evaluate("NT.base='흰쌀밥';NT.dim='g';ntStep()")
        await pg.wait_for_timeout(400); await pg.screenshot(path=str(ROOT/'tools/s_newtrial.png'))
        await pg.evaluate("closeSheet()")
        tid=await pg.evaluate("S.trials[0].id")
        await pg.evaluate(f"logTrial('{tid}')"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=str(ROOT/'tools/s_log.png'))
        await pg.evaluate(f"LOGSEL=6;saveTrialLog('{tid}')"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=str(ROOT/'screens/celebrate.png'))
        await pg.evaluate("closeSheet();go('record');addItem('달걀찜');addItem('흰쌀밥')"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=str(ROOT/'tools/s_record2.png'))
        await pg.evaluate("saveMeal()"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=str(ROOT/'tools/s_saved.png'))
        await pg.goto('http://localhost:8765/intro.html'); await pg.set_viewport_size({'width':1280,'height':800}); await pg.wait_for_timeout(600)
        await pg.screenshot(path=str(ROOT/'tools/intro_full.png'),full_page=True)
        await pg.set_viewport_size({'width':390,'height':844}); await pg.wait_for_timeout(300)
        await pg.screenshot(path=str(ROOT/'tools/intro_m.png'),full_page=True)
        print('ERRORS:',errs)
        await b.close()
asyncio.run(main())
