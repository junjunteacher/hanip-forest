p='index.html';s=open(p,encoding='utf-8').read()
js=open('tools/nut_chat.js',encoding='utf-8').read().replace("[2,/(만졌|만지|집었|손으로|포크로)/]","[2,/(만졌|만져|만지|집었|손으로|포크로)/]")
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:70],s.count(a))
    s=s.replace(a,b)
rep("/* ---------- 공통 UI ---------- */",js+"\n/* ---------- 공통 UI ---------- */")
rep("const APPVER='1.0.0';","const APPVER='1.1.0';")
rep("let TAB='home',","let TAB='chat',")
rep("const views={home:vHome,","const views={chat:vChat,home:vHome,")
rep("""<button class="kid" onclick="pickKid()">""","""<button class="kid" onclick="go('kid')">""")
rep("""    ${navBtn('home','오늘')}${navBtn('ladder','한입 도전')}
    <button onclick="go('record')" aria-label="식사 기록"><span class="plus">${IC.plus}</span><span style="color:${TAB==='record'?'var(--green)':''}">기록</span></button>
    ${navBtn('report','영양')}${navBtn('kid','우리 아이')}""","""    ${navBtn('chat','그릇이')}${navBtn('home','오늘')}
    <button onclick="go('record')" aria-label="식사 기록"><span class="plus">${IC.plus}</span><span style="color:${TAB==='record'?'var(--green)':''}">기록</span></button>
    ${navBtn('ladder','한입 도전')}${navBtn('report','영양')}""")
rep("""  hydratePhotos();window.scrollTo(0,0);
}""","""  hydratePhotos();if(TAB==='chat')renderChatBody(true);else window.scrollTo(0,0);
}""")
rep("const ic={home:IC.home,ladder:IC.ladder,report:IC.chart,kid:IC.kid}[t]","const ic={chat:IC.chat,home:IC.home,ladder:IC.ladder,report:IC.chart,kid:IC.kid}[t]")
rep("const IC={","const IC={\n  chat:'<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 10h.01M12 10h.01M16 10h.01\"/></svg>',")
rep("""  <div class="sec-t"><h2>이번 주 기록</h2>""","""  ${todayNutCard(ch)}
  <div class="sec-t"><h2>이번 주 기록</h2>""")
rep("function mealCard(m){","""function todayNutCard(ch){const t=ymd();const ms=mealsOf(ch.id,t,t);const ref=refIntake(ch);const v=dayNut(ch.id,t);const low=lowNuts(v,ref,2);
  return `<div class="sec-t"><h2>🥗 오늘의 영양소</h2><small>${ref.band} 하루 참고량 대비</small></div>
  <div class="card nutcard">${ms.length?`<div class="nhead"><div><div class="big">${Math.round(v.kcal)}<small> kcal</small></div><div class="muted" style="font-size:12.5px">${ms.length}끼 기록 · 하루 ${ref.kcal}kcal 중 ${pctOf(v,ref,'kcal')}%</div></div><div class="lowbox">가장 비어 있어요<br><b>${low.map(o=>o.x.e+' '+o.x.n).join(' · ')}</b></div></div>${nutBars(v,ref)}
  <div class="row" style="margin-top:10px"><button class="btn sm grow" onclick="TAB='chat';render();setTimeout(()=>chatSend('${low[0]?low[0].x.n:'칼슘'} 많은 음식 알려줘'),50)">${low[0]?low[0].x.e+' '+low[0].x.n:''} 채울 음식 묻기</button><button class="btn sm ghost" onclick="go('report')">자세히</button></div>`:`<div class="empty" style="padding:8px">오늘 기록을 남기면 7가지 영양소가 바로 계산돼요<br><button class="btn sm pri" style="margin-top:8px" onclick="go('chat')">그릇이에게 말로 기록하기</button></div>`}</div>`}
function mealCard(m){""")
rep("""${m.note?`<div class="muted" style="font-size:13px;margin-top:4px">📝 ${esc(m.note)}</div>`:''}</div></div>`}""","""${m.note?`<div class="muted" style="font-size:13px;margin-top:4px">📝 ${esc(m.note)}</div>`:''}${(()=>{const v=sumNut(m.items);return `<div class="nchips">${NUTS.slice(0,4).map(x=>`<span>${x.e} ${fmtN(v[x.k],x.k)}${x.u}</span>`).join('')}</div>`})()}</div></div>`}""")
rep("""  <label class="lb">메모 (선택)</label>
  <textarea rows="2\"""","""  ${d.items.length?(()=>{const v=sumNut(d.items);const ref=refIntake(ch);return `<div class="card nutcard" style="margin-top:10px"><div class="row"><b>이번 끼니 영양</b><span class="grow"></span><span class="muted" style="font-size:12.5px">하루 참고량 대비</span></div>${nutBars(v,ref)}</div>`})():''}
  <label class="lb">메모 (선택)</label>
  <textarea rows="2\"""")
rep("""  ${!n?`<div class="card empty" style="margin-top:10px">${mascot(56,'sleep')}<div>이 기간에는 기록이 없어요</div></div>`:GK.map(""","""  ${n?reportNut(ch):''}
  ${n?`<div class="sec-t"><h2>🍽️ 식품군별로 보기</h2></div>`:''}
  ${!n?`<div class="card empty" style="margin-top:10px">${mascot(56,'sleep')}<div>이 기간에는 기록이 없어요</div></div>`:GK.map(""")
rep("function everEatenBefore(","""function reportNut(ch){const ref=refIntake(ch);const av=avgNut(ch.id,PERIOD);const low=lowNuts(av.v,ref,2);
  return `<div class="sec-t"><h2>🥗 하루 평균 영양소</h2><small>기록한 ${av.days}일 평균 · ${ref.band} 참고량</small></div>
  <div class="card nutcard">${nutBars(av.v,ref,{full:1})}<div class="muted" style="font-size:11.5px;margin-top:8px">음식별 1회 제공량 대략값으로 계산해요. 기록하지 않은 간식·음료는 빠져 있어요.</div></div>
  ${low.map(o=>{const rf=richFoods(ch,o.x.k,3);return `<div class="card" style="margin-top:10px"><div class="row"><span class="gicon" style="width:38px;height:38px;font-size:19px;background:${o.x.c}33">${o.x.e}</span><div class="grow"><b>${o.x.n} 채우기</b><div class="muted" style="font-size:12.5px">하루 평균 ${fmtN(av.v[o.x.k],o.x.k)}${o.x.u} · 참고량의 ${o.p}%</div></div></div>
   ${rf.mine.length?`<div style="margin-top:8px;font-size:13.5px">🌳 <b>이미 잘 먹는 음식</b>으로: ${rf.mine.map(m=>`<span class="chip soft" style="font-size:12.5px;padding:3px 9px">${food(m.name).e} ${esc(m.name)} ${fmtN(m.v,o.x.k)}${o.x.u}</span>`).join('')}</div>`:''}
   ${rf.cand.map(c=>`<div class="cand"><div class="row"><span style="font-size:22px">${c.f.e}</span><div class="grow"><b>${esc(c.f.name)}</b> <small class="muted">${o.x.e} ${fmtN(c.f.n[o.x.k],o.x.k)}${o.x.u}</small><div class="why">${c.base?'「'+esc(c.base)+'」와 '+(c.same.filter(a=>a!=='g').map(a=>ANAME[a]).join('·')||'조리')+' 닮음':''}</div></div><button class="btn sm" onclick="NT={base:'${esc(c.base||'')}',dim:'g'};makeTrial('${esc(c.f.name)}')">도전으로</button></div></div>`).join('')}</div>`}).join('')}`}
function everEatenBefore(""")
rep("""  <h2>1. 식품군별 섭취</h2>""","""  <h2>0. 하루 평균 영양소 (기록한 날 평균, 대략값)</h2>${(()=>{const ref=refIntake(ch);const av=avgNut(ch.id,PERIOD);return `<table><tr><th>영양소</th><th>하루 평균</th><th>참고량(${ref.band})</th><th>비율</th></tr>${NUTS.map(x=>`<tr><td>${x.n}</td><td>${fmtN(av.v[x.k],x.k)} ${x.u}</td><td>${ref[x.k]} ${x.u}</td><td>${pctOf(av.v,ref,x.k)}%</td></tr>`).join('')}</table>`})()}
  <h2>1. 식품군별 섭취</h2>""")
rep("※ 보호자가 직접 기록한 내용을 정리한 참고 자료이며 의학적 진단이 아닙니다. 식품군 분류와 회분은 대략값입니다.","※ 보호자가 직접 기록한 내용을 정리한 참고 자료이며 의학적 진단이 아닙니다. 식품군 분류·회분·영양소는 1회 제공량 기준 대략값이며, 참고량은 2020 한국인 영양소 섭취기준을 바탕으로 했습니다.")
css=open('tools/chat.css',encoding='utf-8').read()
rep("/* print */",css+"\n/* print */")
open(p,'w',encoding='utf-8').write(s)
s2=open('sw.js').read().replace("hanipsup-v1.0.0","hanipsup-v1.1.0");open('sw.js','w').write(s2)
print('ok')
