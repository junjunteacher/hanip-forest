p='index.html';s=open(p,encoding='utf-8').read()
more=open('tools/more.js',encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:90],s.count(a))
    s=s.replace(a,b)
rep("/* ---------- 공통 UI ---------- */",more+"\n/* ---------- 공통 UI ---------- */")
rep("const APPVER='1.1.0';","const APPVER='1.2.0';")
rep("function blank(){return{children:[],activeId:null,meals:[],trials:[],custom:[],v:1}}","function blank(){return{children:[],activeId:null,meals:[],trials:[],custom:[],days:{},reactions:[],plans:{},choices:[],lunchCache:{},grocery:{},v:1}}")
rep("function chatReply(ch,txt){const t=txt.toLowerCase();const ref=refIntake(ch);","function chatReply(ch,txt){const t=txt.toLowerCase();const ref=refIntake(ch);if(chatReply2(ch,txt))return;")
rep("  if(m.k==='nut'&&d){extra=","  if(m.k==='react'){extra=`<div class=\"row\" style=\"margin-top:8px\"><button class=\"btn sm pri grow\" onclick=\"reactionSheet(${qa((d&&d.food)||'')})\">⚠️ 이상 반응 기록하기</button></div>`}\n  if(m.k==='nut'&&d){extra=")
rep("function blocked(ch,f){","function blocked(ch,f){if(algBlocked(ch,f))return true;")
rep("const views={chat:vChat,home:vHome,","const views={dict:vDict,plan:vPlan,grocery:vGrocery,chat:vChat,home:vHome,")
rep("  ${todayNutCard(ch)}\n","  ${todayNutCard(ch)}${fadingCard(ch)}\n  <div class=\"sec-t\"><h2>바로가기</h2></div>${shortcuts()}\n")
rep("""  <div class="sec-t"><h2>진행 중인 한입 도전</h2>""","""  ${lunchCardShell()}${condCard(ch)}
  <div class="sec-t"><h2>진행 중인 한입 도전</h2>""")
rep("hydratePhotos();if(TAB==='chat')renderChatBody(true);else window.scrollTo(0,0);","hydratePhotos();if(TAB==='chat')renderChatBody(true);else window.scrollTo(0,0);if(TAB==='home')fillLunch();")
rep("""function mealCard(m){const f=m.items.map(i=>`<span class="chip soft">""","""function mealCard(m){const f=m.items.map(i=>`<span class="chip soft" onclick="foodCard(${qa(i.food)})">""")
rep("""  <label class="lb">메모 (선택)</label>
  <textarea rows="2\"""","""  <div class="muted" style="font-size:12.5px;margin-top:6px">💡 먹지 않았어도 식탁에 올렸다면 「안 먹음」으로 남겨 주세요. 「식탁에 올린 횟수(노출)」로 세어 드려요.</div>
  <label class="lb">식사 모습 (선택)</label><div class="card" style="padding:10px 12px">${Object.entries(MEALC).map(([k,c])=>`<div class="crow"><span>${c.n}</span><div class="tri">${c.o.map((o,oi)=>`<button class="${(d.cond||{})[k]===o?'on v'+(oi===0?2:oi===1?1:0):''}" onclick="DRAFT.cond=DRAFT.cond||{};DRAFT.cond['${k}']=DRAFT.cond['${k}']==='${o}'?undefined:'${o}';render()">${o}</button>`).join('')}</div></div>`).join('')}</div>
  <button class="btn sm ghost" style="margin-top:8px" onclick="reactionSheet()">⚠️ 먹고 나서 이상 반응이 있었어요</button>
  <label class="lb">메모 (선택)</label>
  <textarea rows="2\"""")
rep("const m={id:d.id||uid(),childId:ch.id,date:d.date,time:d.time,slot:d.slot,items:d.items,note:d.note,photoBefore:d.photoBefore,photoAfter:d.photoAfter};","const m={id:d.id||uid(),childId:ch.id,date:d.date,time:d.time,slot:d.slot,items:d.items,note:d.note,cond:d.cond||null,photoBefore:d.photoBefore,photoAfter:d.photoAfter};")
# ladder card
rep("""  ${ladderHTML(t)}
  ${t.idea?""","""  ${ladderHTML(t)}
  ${(()=>{const ex=exposure(t.childId,t.target);const n=Math.min(15,ex.total);return `<div class="expo"><span>🔁 만난 횟수 <b>${ex.total}</b>번</span><div class="et"><i style="width:${n/15*100}%"></i></div><small class="muted">${ex.total<15?'여러 번 만나야 익숙해져요':'꾸준히 만나고 있어요!'}</small></div>`})()}
  ${t.idea?""")
rep("""<button class="btn sm ghost" onclick="trialHistory('${t.id}')">기록 보기</button></div></div>`}""","""<button class="btn sm ghost" onclick="openStory('${t.id}')">📖 그림 이야기</button><button class="btn sm ghost" onclick="trialHistory('${t.id}')">기록</button></div></div>`}""")
# report extras
rep("""  <button class="btn pri block" style="margin-top:18px" onclick="printReport()">🩺 전문가 상담용 리포트 (인쇄·PDF)</button>""","""  <div class="sec-t"><h2>🌙 컨디션과 식사</h2></div><div class="card">${condInsight(ch,PERIOD)}${choiceSummary(ch)?`<div style="margin-top:8px;font-size:14px">${choiceSummary(ch)}</div>`:''}</div>
  <div class="sec-t"><h2>⚠️ 이상 반응</h2><button class="btn sm ghost" onclick="reactionSheet()">＋ 기록</button></div><div class="card">${reactionList(ch,10)}</div>
  <div class="sec-t"><h2>📚 영양 이야기</h2><small>궁금한 카드를 눌러 보세요</small></div>${storyShelf()}
  <button class="btn pri block" style="margin-top:18px" onclick="printReport()">🩺 전문가 상담용 리포트 (인쇄·PDF)</button>""")
rep("""  <div class="note">※ 보호자가 직접 기록한 내용을""","""  <h2>6. 이상 반응</h2>${(()=>{const L=S.reactions.filter(r=>r.childId===ch.id);return L.length?`<table><tr><th>날짜</th><th>음식</th><th>반응</th><th>정도</th><th>메모</th></tr>${L.map(r=>`<tr><td>${r.date}</td><td>${esc(r.food)}</td><td>${esc(r.type)}</td><td>${r.sev}</td><td>${esc(r.note||'')}</td></tr>`).join('')}</table>`:'<p>기록 없음</p>'})()}
  <h2>7. 컨디션 기록 (기간 내)</h2>${(()=>{const rows=[];for(let i=0;i<PERIOD;i++){const d=addDays(from,i);const L=getDay(ch.id,d);if(L.sleep||L.poo||L.mood)rows.push(`<tr><td>${d}</td><td>${L.sleep||''}</td><td>${L.poo||''}</td><td>${L.mood||''}</td></tr>`)}return rows.length?`<table><tr><th>날짜</th><th>잠</th><th>배변</th><th>기분</th></tr>${rows.join('')}</table>`:'<p>기록 없음</p>'})()}
  ${Object.keys(ch.quirks||{}).length?`<h2>8. 고집 메모</h2><table>${Object.entries(ch.quirks).map(([k,v])=>`<tr><th style="width:25%">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`:''}
  <div class="note">※ 보호자가 직접 기록한 내용을""")
# kid tab
rep("""  <div class="sec-t"><h2>👪 가족·선생님과 함께 기록</h2></div>""","""  <div class="sec-t"><h2>🗒️ 식사 설명서 · 고집 메모</h2></div>
  <div class="card"><div class="muted" style="font-size:13.5px">학교·센터·조부모님께 드릴 한 장짜리 안내문을 만들어요.</div>
  ${Object.keys(ch.quirks||{}).length?`<div style="margin-top:8px">${Object.entries(ch.quirks).map(([k,v])=>`<div class="mrow" style="border-top:1px solid var(--line)"><span>${food(k).e} <b>${esc(k)}</b> <small class="muted">${esc(v)}</small></span><button class="btn sm ghost" onclick="foodCard(${qa(k)})">수정</button></div>`).join('')}</div>`:'<div class="muted" style="font-size:12.5px;margin-top:6px">음식 정보 카드에서 「○○ 브랜드만」 같은 고집 메모를 남길 수 있어요.</div>'}
  <div class="row wrap" style="margin-top:10px"><button class="btn sm pri" onclick="guideEdit()">🗒️ 설명서 만들기</button><button class="btn sm" onclick="go('dict')">📖 음식 사전</button><button class="btn sm" onclick="kidBoardSetup()">🧒 아이 메뉴판</button><button class="btn sm ghost" onclick="schoolSheet()">🏫 ${S.school?esc(S.school.name):'급식 연결'}</button></div></div>
  <div class="sec-t"><h2>👪 가족·선생님과 함께 기록</h2></div>""")
rep("""  return `<div class="sec-t"><h2>${title}</h2><small>${sub}</small></div><div class="card"><div>${arr.map((n,i)=>`<span class="chip">${food(n).e} ${esc(n)} <button""","""  return `<div class="sec-t"><h2>${title}</h2><small>${sub}</small></div><div class="card"><div>${arr.map((n,i)=>`<span class="chip"><span onclick="foodCard(${qa(n)})">${food(n).e} ${esc(n)}${(ch.quirks||{})[n]?' 📝':''}</span> <button""")
# export/import
rep("trials:S.trials.filter(t=>t.childId===ch.id),custom:S.custom,photos};","trials:S.trials.filter(t=>t.childId===ch.id),reactions:S.reactions.filter(r=>r.childId===ch.id),days:S.days[ch.id]||{},choices:S.choices.filter(c=>c.childId===ch.id),custom:S.custom,photos};")
rep("  (d.custom||[]).forEach(f=>{if(!FMAP[f.name])","  (d.reactions||[]).forEach(r=>{if(!S.reactions.some(x=>x.id===r.id))S.reactions.push(r)});S.days[c.id]=Object.assign({},d.days||{},S.days[c.id]||{});(d.choices||[]).forEach(x=>S.choices.push(x));c.quirks=Object.assign({},d.child.quirks||{},c.quirks||{});\n  (d.custom||[]).forEach(f=>{if(!FMAP[f.name])")
# greeting & quick chips
rep("  if(tr)msg+=`\\n「${tr.target}」 한입 도전은","  const fd=fadingFoods(ch);if(fd.length)msg+=`\\n🔔 잘 먹던 「${fd[0].name}」을(를) 요즘 안 먹고 있어요. 살펴봐 주세요.`.replace('「'+fd[0].name+'」을(를)',J('「'+fd[0].name+'」','을'));\n  if(tr)msg+=`\\n「${tr.target}」 한입 도전은")
rep("  return ['오늘 영양 어때?',","  return [...((S.school||S.lunchCache['manual'+ymd()])?['오늘 급식 어때?']:[]),'오늘 영양 어때?',")
rep("tr?`${tr.target} 만져 봤어`:'새 한입 도전 추천해줘','안 먹어서 속상해']","tr?`${tr.target} 만져 봤어`:'새 한입 도전 추천해줘','철분은 왜 중요해?','이번 주 식단 짜줘','어젯밤 잘 잤어','안 먹어서 속상해']")
# demo extras
rep("  c.safe.push('사과칩');save();TAB='home';render();toast('예시 데이터를 불러왔어요')}","""  c.safe.push('사과칩','시리얼');[-26,-24,-21,-19].forEach(o=>S.meals.push({id:uid(),childId:c.id,date:addDays(t,o),time:'08:00',slot:'아침',items:[{food:'시리얼',amt:100}],note:''}));
  c.quirks={'흰우유':'빨대 컵으로만 마셔요','치킨너겟':'○○ 브랜드, 반으로 자르면 안 먹어요','식빵':'테두리를 잘라 줘야 해요'};c.helps=['식사 전에 오늘 메뉴를 그림으로 미리 보여 주세요','새 음식은 원래 음식 옆에 아주 조금만 놓아 주세요','「먹어 봐」 대신 「여기 둘게」라고 말해 주세요'];c.donts=['억지로 입에 넣기','음식을 섞어서 주기'];c.calm='조용한 자리에서 좋아하는 컵으로 물 마시기';
  const DL=S.days[c.id]={};for(let i=0;i<10;i++){const d=addDays(t,-i);DL[d]={sleep:['잘 잤어요','잘 잤어요','못 잤어요','보통'][i%4],poo:['했어요','안 했어요','했어요','했어요','딱딱했어요'][i%5],mood:i%3?'좋아요':'보통'}}
  S.reactions.push({id:uid(),childId:c.id,date:addDays(t,-3),food:'생선까스',type:'헛구역질',sev:'가벼움',note:'한 입 넣고 바로 뱉음'});
  S.lunchCache['manual'+t]=[{meal:'오늘 식단(예시)',dishes:parseDishes('잡곡밥\\n미역국(5.6.)\\n돈육장조림(5.6.10.)\\n달걀말이(1.)\\n시금치나물(5.)\\n배추김치(9.)\\n우유(2.)')}];
  save();TAB='home';render();toast('예시 데이터를 불러왔어요')}""")
css=open('tools/more.css',encoding='utf-8').read()
rep("/* print */",css+"\n/* print */")
open(p,'w',encoding='utf-8').write(s)
s2=open('sw.js').read().replace("hanipsup-v1.1.0","hanipsup-v1.2.0");open('sw.js','w').write(s2)
print('ok')
