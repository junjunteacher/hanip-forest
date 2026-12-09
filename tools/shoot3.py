import asyncio, pathlib
from playwright.async_api import async_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        ctx=await b.new_context(viewport={'width':430,'height':932},locale='ko-KR')
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400)
        await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(400)
        await pg.evaluate("loadDemo()"); await pg.wait_for_timeout(2500)
        await pg.evaluate("go('home')"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=str(ROOT/'tools/h_full.png'),full_page=True)
        shots=[("foodCard('치킨너겟')",'fc'),("go('dict')",'dict'),("go('plan')",'plan'),("go('grocery')",'gro'),("guideEdit()",'guide'),("reactionSheet('새우튀김')",'react'),("go('ladder')",'ladder'),("go('report')",'report'),("go('kid')",'kid'),("go('record');addItem('흰쌀밥')",'record')]
        for js,n in shots:
            await pg.evaluate("closeSheet()"); await pg.evaluate(js); await pg.wait_for_timeout(450)
            await pg.screenshot(path=str(ROOT/f'tools/v_{n}.png'),full_page=n in('ladder','report','kid','record','plan'))
        await pg.evaluate("closeSheet();kidBoard(['치킨너겟','바나나','생선까스'])"); await pg.wait_for_timeout(300)
        await pg.click('.kcard >> nth=2'); await pg.wait_for_timeout(300); await pg.screenshot(path=str(ROOT/'tools/v_kid_board.png'))
        await pg.evaluate("document.getElementById('kidmode').remove();openStory(S.trials.find(t=>t.status==='진행').id)"); await pg.wait_for_timeout(300)
        await pg.click('#sn'); await pg.click('#sn'); await pg.wait_for_timeout(200); await pg.screenshot(path=str(ROOT/'tools/v_story.png'))
        await pg.evaluate("document.querySelector('.storyv').remove();go('chat')"); await pg.wait_for_timeout(300)
        for q in ['오늘 급식 어때?','철분은 왜 중요해?','두드러기 났어 새우튀김 먹고','어젯밤 잘 잤어','오늘 똥 안 쌌어','치킨너겟 정보 알려줘','이번 주 식단 짜줘']:
            await pg.evaluate(f"closeSheet();if(TAB!=='chat')go('chat');chatSend({q!r})"); await pg.wait_for_timeout(700)
        await pg.evaluate("closeSheet();go('chat')"); await pg.wait_for_timeout(300)
        log=await pg.evaluate("chatLog(kid()).slice(1).map(m=>m.r+': '+m.t.slice(0,110).replace(/\\n/g,' / '))"); print('\n'.join(log))
        await pg.screenshot(path=str(ROOT/'tools/v_chat.png'))
        await pg.evaluate("printReport()"); 
        print('ERR',errs); await b.close()
asyncio.run(main())
