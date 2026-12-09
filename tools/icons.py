import asyncio, pathlib
from playwright.async_api import async_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
FONT="font-family:'Noto Sans CJK KR','Noto Sans KR',sans-serif;"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page()
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(500)
        m=await pg.evaluate("mascot(100)")
        def icon(size,pad,round_):
            return f"""<html><body style="margin:0;background:transparent"><div style="width:{size}px;height:{size}px;border-radius:{round_}px;background:radial-gradient(circle at 50% 70%,#CFDAB2 0 38%,#FBF1D6 39%);display:grid;place-items:center;overflow:hidden">
            <div style="width:{size*(1-pad)}px;height:{size*(1-pad)}px">{m.replace('width="100" height="100"',f'width="100%" height="100%"')}</div></div></body></html>"""
        for name,size,pad,rnd in [('icon-512',512,.16,112),('icon-192',192,.16,42),('maskable-512',512,.34,0),('apple-touch-icon',180,.18,0)]:
            await pg.set_viewport_size({'width':size,'height':size})
            await pg.set_content(icon(size,pad,rnd))
            await pg.screenshot(path=str(ROOT/f'icons/{name}.png'),omit_background=True)
        # OG thumbnail 1200x630
        await pg.set_viewport_size({'width':1200,'height':630})
        stars=''.join(f'<i style="position:absolute;left:{(i*53)%100}%;top:{(i*29)%55}%;width:4px;height:4px;border-radius:50%;background:#FFF6D2;opacity:.7"></i>' for i in range(28))
        trees=''.join(f'<div style="width:70px;height:{70+ (i%3)*18}px;background:{["#7FB77E","#A3C98A","#6CA27C"][i%3]};border-radius:50% 50% 12px 12px;margin:0 -6px"></div>' for i in range(18))
        html=f"""<html><body style="margin:0;{FONT}"><div style="position:relative;width:1200px;height:630px;background:radial-gradient(120% 100% at 30% 0%,#33523F,#1B2B23 70%);overflow:hidden;color:#F5F1DE">{stars}
        <div style="position:absolute;bottom:-20px;left:0;right:0;display:flex;align-items:flex-end;opacity:.55">{trees}</div>
        <div style="position:absolute;left:80px;top:110px">
          <div style="font-size:30px;color:#CFDAB2;font-weight:700">자폐 스펙트럼 · 편식 아이 식단 기록</div>
          <div style="font-size:120px;font-weight:900;letter-spacing:-4px;line-height:1.15">한입숲</div>
          <div style="font-size:38px;font-weight:700;line-height:1.4;margin-top:6px">잘 먹는 음식에서 <span style="color:#F2C66B">한 가지씩만</span> 바꿔<br>한 입씩 넓혀 가요</div>
          <div style="margin-top:26px;display:flex;gap:12px;font-size:24px;font-weight:700">
            <span style="background:#F2C66B;color:#2A2B25;padding:8px 18px;border-radius:999px">7단계 한입 도전</span>
            <span style="background:rgba(255,255,255,.12);padding:8px 18px;border-radius:999px">감각 지도</span>
            <span style="background:rgba(255,255,255,.12);padding:8px 18px;border-radius:999px">설치형 앱 · APK</span></div></div>
        <div style="position:absolute;right:90px;top:120px;width:330px;height:330px;border-radius:50%;background:radial-gradient(circle,#F2C66B33,transparent 70%);display:grid;place-items:center">{m.replace('width="100" height="100"','width="290" height="290"')}</div>
        <div style="position:absolute;right:70px;top:40px;transform:rotate(-8deg);border:4px solid #E0574C;outline:2px solid #E0574C;outline-offset:4px;color:#F07A6E;border-radius:10px;padding:4px 14px;font-size:22px;font-weight:900;text-align:center;line-height:1.05;font-family:serif">made by<br>junjunT</div>
        </div></body></html>"""
        await pg.set_content(html); await pg.screenshot(path=str(ROOT/'og.png'))
        await b.close()
asyncio.run(main())
