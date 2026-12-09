import asyncio, pathlib
from playwright.async_api import async_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        ctx=await b.new_context(viewport={'width':430,'height':932},locale='ko-KR')
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(500)
        await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(500)
        await pg.evaluate("loadDemo()"); await pg.wait_for_timeout(2500)
        await pg.evaluate("go('chat')"); await pg.wait_for_timeout(400)
        for q in ['점심에 밥이랑 계란찜 반 먹었어','오늘 영양 어때?','칼슘 많은 음식 알려줘','생선까스 만져 봤어','다음 끼니 뭐 먹일까?','안 먹어서 속상해']:
            await pg.evaluate(f"chatSend({q!r})"); await pg.wait_for_timeout(250)
            if q.startswith('점심'):
                await pg.screenshot(path=str(ROOT/'tools/c1.png'))
                i=await pg.evaluate("chatLog(kid()).findIndex(m=>m.k==='meal')")
                await pg.evaluate(f"chatAct({i},'ok')"); await pg.wait_for_timeout(300); await pg.evaluate("closeSheet()")
        await pg.wait_for_timeout(400)
        await pg.screenshot(path=str(ROOT/'tools/c2.png'),full_page=True)
        log=await pg.evaluate("chatLog(kid()).map(m=>m.r+': '+m.t.slice(0,90).replace(/\\n/g,' '))")
        print('\n'.join(log))
        await pg.evaluate("go('home')"); await pg.wait_for_timeout(400); await pg.screenshot(path=str(ROOT/'screens/home.png'))
        await pg.evaluate("go('report')"); await pg.wait_for_timeout(400); await pg.screenshot(path=str(ROOT/'screens/report.png'))
        await pg.evaluate("go('report')"); await pg.screenshot(path=str(ROOT/'tools/r_full.png'),full_page=True)
        print('ERR',errs); await b.close()
asyncio.run(main())
