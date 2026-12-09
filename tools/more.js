/* =========================================================
   v1.2 추가 기능: 음식 카드 · 급식 · 영양 이야기 · 식단/장보기 · 잘 먹던 음식 알림
   노출 횟수 · 컨디션 · 이상 반응 · 식사 설명서 · 아이 메뉴판 · 그림 이야기
   ========================================================= */
const qa=v=>esc(JSON.stringify(v));
function ensureS(){S.days=S.days||{};S.reactions=S.reactions||[];S.plans=S.plans||{};S.choices=S.choices||[];S.lunchCache=S.lunchCache||{};S.grocery=S.grocery||{}}
ensureS();

/* ---------- 알레르기 유발 식품(학교 급식 표시 번호와 같음) ---------- */
const ALG=['','난류','우유','메밀','땅콩','대두','밀','고등어','게','새우','돼지고기','복숭아','토마토','아황산류','호두','닭고기','쇠고기','오징어','조개류','잣'];
const ALG_SYN={'달걀':'난류','계란':'난류','알':'난류','유제품':'우유','치즈':'우유','소고기':'쇠고기','닭':'닭고기','돼지':'돼지고기','콩':'대두','밀가루':'밀','글루텐':'밀','갑각류':'새우'};
const ALG_RULE=[[1,/달걀|계란|에그|마요|팬케이크|동그랑땡|채소전|애호박전|감자전|돈가스|생선까스|김밥|볶음밥/],[2,/우유|치즈|요구르트|요거트|아이스크림|푸딩|크림|팬케이크|모닝빵/],[4,/땅콩/],[5,/두부|콩|된장|간장|불고기|떡갈비/],[6,/빵|토스트|크래커|팬케이크|국수|우동|스파게티|파스타|만두|돈가스|너겟|까스|튀김|시리얼|닭강정|어묵|동그랑땡|채소전|애호박전|치즈스틱|떡볶이|떡국/],[7,/고등어/],[9,/새우/],[10,/햄|소시지|돈가스|동그랑땡|만두|미트볼/],[11,/복숭아/],[12,/토마토|스파게티/],[15,/닭|치킨|너겟/],[16,/소고기|불고기|떡갈비|미트볼/]];
function foodAlg(name){const out=[];ALG_RULE.forEach(([n,re])=>{if(re.test(name))out.push(n)});return out}
function childAlgNums(ch){const set=new Set();(ch.allergy||[]).forEach(w=>{w=w.trim();if(!w)return;const syn=ALG_SYN[w]||w;ALG.forEach((a,i)=>{if(i&&(a===syn||a.includes(syn)||syn.includes(a)))set.add(i)})});return set}
function algBlocked(ch,f){const mine=childAlgNums(ch);return foodAlg(f.name).some(n=>mine.has(n))}

/* ---------- 노출 횟수 ---------- */
function exposure(cid,name){let offered=0,eaten=0,last=null,lastEat=null;S.meals.filter(m=>m.childId===cid).forEach(m=>m.items.forEach(i=>{if(i.food!==name)return;offered++;if(!last||m.date>last)last=m.date;if(i.amt>0){eaten++;if(!lastEat||m.date>lastEat)lastEat=m.date}}));
  const steps=S.trials.filter(t=>t.childId===cid&&t.target===name).reduce((a,t)=>a+t.steps.length,0);return{offered,eaten,steps,total:offered+steps,last,lastEat}}
const daysBetween=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5);

/* ---------- 잘 먹던 음식이 사라질 때 ---------- */
function fadingFoods(ch){const t=ymd();const rec14=new Set(mealsOf(ch.id,addDays(t,-13),t).map(m=>m.date)).size;const out=[];
  (ch.safe||[]).forEach(n=>{const hist=[];S.meals.filter(m=>m.childId===ch.id).forEach(m=>m.items.forEach(i=>{if(i.food===n)hist.push({d:m.date,a:i.amt})}));hist.sort((a,b)=>a.d<b.d?-1:1);
    const eaten=hist.filter(h=>h.a>0);const last3=hist.slice(-3);
    if(last3.length===3&&last3.every(h=>h.a===0)){out.push({name:n,why:'최근 3번 연달아 먹지 않았어요'});return}
    if(eaten.length>=2&&rec14>=5){const ds=daysBetween(eaten[eaten.length-1].d,t);if(ds>=14)out.push({name:n,why:`${ds}일째 먹지 않았어요`})}});return out}

/* ---------- 컨디션 ---------- */
const COND={sleep:{n:'잠',e:'😴',o:['잘 잤어요','보통','못 잤어요']},poo:{n:'배변',e:'🚽',o:['했어요','안 했어요','딱딱했어요']},mood:{n:'기분',e:'🙂',o:['좋아요','보통','힘들어요']}};
const MEALC={dur:{n:'식사 시간',o:['10분 안','10~30분','30분 넘게']},sit:{n:'앉아 있기',o:['잘 앉아 있음','자주 일어남','앉기 어려움']},mood:{n:'식사 분위기',o:['편안함','보통','힘들었음']}};
function dayLog(cid,d){S.days[cid]=S.days[cid]||{};return S.days[cid][d]=S.days[cid][d]||{}}
function getDay(cid,d){return (S.days[cid]||{})[d]||{}}
function setCond(k,v,d){const ch=kid();const L=dayLog(ch.id,d||ymd());L[k]=L[k]===v?undefined:v;save();render()}
function condCard(ch){const d=getDay(ch.id,ymd());
  return `<div class="sec-t"><h2>🌙 오늘 컨디션</h2><small>먹는 양과 함께 살펴봐요</small></div><div class="card">${Object.entries(COND).map(([k,c])=>`<div class="crow"><span>${c.e} ${c.n}</span><div class="tri">${c.o.map(o=>`<button class="${d[k]===o?'on v'+(c.o.indexOf(o)===0?2:c.o.indexOf(o)===1?1:0):''}" onclick="setCond('${k}','${o}')">${o}</button>`).join('')}</div></div>`).join('')}${pooTip(ch)}</div>`}
function pooTip(ch){const t=ymd();let logged=0,none=0;for(let i=0;i<4;i++){const v=getDay(ch.id,addDays(t,-i)).poo;if(v){logged++;if(v!=='했어요')none++}}
  return logged>=3&&none>=3?`<div class="hint" style="margin-top:10px">🚽 며칠째 배변이 편하지 않았어요. 물과 🌾 식이섬유(과일·고구마·채소)를 조금씩 늘려 보고, 계속되거나 배가 아파하면 소아청소년과와 상의해 주세요. <button class="btn sm" style="margin-top:6px" onclick="storyCard('fib')">식이섬유 이야기</button></div>`:''}
function condInsight(ch,days){const to=ymd(),from=addDays(to,-(days-1));const g={};
  for(let i=0;i<days;i++){const d=addDays(from,i);const s=getDay(ch.id,d).sleep;if(!s)continue;const ms=mealsOf(ch.id,d,d);const it=[];ms.forEach(m=>it.push(...m.items));if(!it.length)continue;const avg=it.reduce((a,x)=>a+x.amt,0)/it.length;(g[s]=g[s]||[]).push(avg)}
  const a=g['잘 잤어요']||[],b=g['못 잤어요']||[];if(a.length<2||b.length<2)return '<div class="muted" style="font-size:13px">잠·기분을 며칠 더 기록하면 「잘 잔 날 더 잘 먹는지」 같은 흐름을 보여 드려요.</div>';
  const av=x=>Math.round(x.reduce((p,q)=>p+q,0)/x.length);return `<div style="font-size:14px">😴 잘 잔 날은 평균 <b>${av(a)}%</b>, 못 잔 날은 <b>${av(b)}%</b>를 먹었어요.${av(a)-av(b)>=15?' 잠이 식사에 영향을 주는 것 같아요. 못 잔 날엔 잘 먹는 음식 위주로 편하게 차려 주세요.':''}</div>`}

/* ---------- 이상 반응 ---------- */
const REACT=['헛구역질','토했어요','두드러기·발진','입 주변 빨개짐','설사','배 아파함','기타'];
function reactionSheet(foodName,mealId){const ch=kid();const foods=mealId?(S.meals.find(m=>m.id===mealId)||{items:[]}).items.map(i=>i.food):DRAFT&&DRAFT.items?DRAFT.items.map(i=>i.food):[];
  window._rx={food:foodName||foods[0]||'',type:'',sev:'가벼움'};
  sheet(`<h3>⚠️ 이상 반응 기록</h3><div class="hint" style="background:#FBE7E3"><b style="color:#9C3A31">숨쉬기 힘들어하거나, 입술·얼굴·목이 붓거나, 축 처지면 바로 119에 전화하세요.</b></div>
  <label class="lb">어떤 음식 뒤였나요?</label><input type="text" id="rxFood" value="${esc(window._rx.food)}" list="rxList"><datalist id="rxList">${[...new Set(foods.concat(FOODS.map(f=>f.name)))].map(n=>`<option value="${esc(n)}">`).join('')}</datalist>
  <label class="lb">어떤 반응이었나요?</label><div id="rxT">${REACT.map(r=>`<button class="chip" onclick="document.querySelectorAll('#rxT .chip').forEach(c=>c.classList.remove('on'));this.classList.add('on');_rx.type=this.textContent">${r}</button>`).join('')}</div>
  <label class="lb">정도</label><div class="seg" id="rxS">${['가벼움','중간','심함'].map(x=>`<button class="${x==='가벼움'?'on':''}" onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on');_rx.sev='${x}'">${x}</button>`).join('')}</div>
  <label class="lb">메모</label><input type="text" id="rxNote" placeholder="예: 먹고 10분 뒤 입 주변이 빨개짐">
  <button class="btn pri block" style="margin-top:14px" onclick="saveReaction()">저장</button>`)}
function saveReaction(){const ch=kid();const f=$('#rxFood').value.trim();if(!f||!_rx.type){toast('음식과 반응을 골라 주세요');return}
  S.reactions.push({id:uid(),childId:ch.id,date:ymd(),food:f,type:_rx.type,sev:_rx.sev,note:$('#rxNote').value});save();closeSheet();
  const same=S.reactions.filter(r=>r.childId===ch.id&&r.food===f).length;
  if(same>=2||_rx.sev==='심함')sheet(`<h3>「${esc(f)}」 반응이 ${same}번 기록됐어요</h3><p class="muted">같은 음식에서 반응이 반복되면 알레르기나 불편이 있을 수 있어요. 소아청소년과와 상의하기 전까지 추천에서 빼 둘까요?</p><div class="row"><button class="btn ghost grow" onclick="closeSheet()">그대로 두기</button><button class="btn pri grow" onclick="const c=kid();c.refuse=[...new Set([...(c.refuse||[]),${qa(f)}])];c.safe=(c.safe||[]).filter(x=>x!==${qa(f)});save();closeSheet();render();toast('추천에서 뺐어요')">추천에서 빼기</button></div>`);
  else{toast('반응을 기록했어요');render()}}
function reactionList(ch,limit){const L=S.reactions.filter(r=>r.childId===ch.id).sort((a,b)=>a.date<b.date?1:-1).slice(0,limit||20);
  return L.length?L.map(r=>`<div class="mrow" style="border-top:1px solid var(--line)"><span><b>${esc(r.food)}</b> · ${esc(r.type)} <span class="tag" style="${r.sev==='심함'?'background:#F6D9D3;color:#A3392F':''}">${r.sev}</span><br><small class="muted">${kDate(r.date)}${r.note?' · '+esc(r.note):''}</small></span><button class="muted" onclick="S.reactions=S.reactions.filter(x=>x.id!=='${r.id}');save();render()">✕</button></div>`).join(''):'<div class="muted" style="font-size:13px">기록된 이상 반응이 없어요.</div>'}

/* ---------- 음식 정보 카드 ---------- */
function foodCard(name){const ch=kid();const f=food(name);const n=fn(name);const ref=refIntake(ch);const ex=exposure(ch.id,name);const al=foodAlg(name);const mine=childAlgNums(ch);
  const isSafe=(ch.safe||[]).includes(name),isRef=(ch.refuse||[]).includes(name);const tr=S.trials.find(t=>t.childId===ch.id&&t.target===name);
  const sim=f.g&&f.g!=='?'?suggest(ch,name,'auto',4):[];const rx=S.reactions.filter(r=>r.childId===ch.id&&r.food===name);const q=(ch.quirks||{})[name]||'';
  sheet(`<div class="row"><span style="font-size:42px">${f.e||'🍽️'}</span><div class="grow"><h3 style="margin:0">${esc(name)}</h3><div class="muted" style="font-size:13px">${GROUPS[f.g]?GROUPS[f.g].e+' '+GROUPS[f.g].n:'직접 추가한 음식'}${isSafe?' · <b style="color:var(--green)">🌳 잘 먹는 음식</b>':isRef?' · ✋ 피하는 음식':tr?' · 🌱 도전 중':''}</div></div></div>
  ${f.tx?`<div class="smap" style="margin-top:10px">${['tx','tp','c','f','m'].map(a=>{const p=(ch.sense||{})[a+':'+f[a]];return `<span class="chip ${p===2?'like':p===0?'hate':''}">${ANAME[a]} · ${f[a]}</span>`}).join('')}</div>`:''}
  <div class="sec-t" style="margin-top:14px"><h2 style="font-size:15px">🥗 1회분 영양 (${ref.band} 하루 참고량 대비)</h2></div><div class="card nutcard" style="padding:12px">${nutBars(n,ref,{full:1})}</div>
  ${al.length?`<div class="hint" style="margin-top:10px;${al.some(x=>mine.has(x))?'background:#FBE7E3':''}">⚠️ 흔히 들어가는 알레르기 재료: <b>${al.map(x=>ALG[x]).join(', ')}</b>${al.some(x=>mine.has(x))?'<br><b style="color:#9C3A31">우리 아이 주의 재료가 들어 있을 수 있어요.</b>':''}<br><small class="muted">일반적인 조리 기준이에요. 실제 제품 표시를 꼭 확인해 주세요.</small></div>`:''}
  <div class="card" style="margin-top:10px"><b>📊 우리 아이 기록</b><div class="row wrap" style="margin-top:6px;gap:14px;font-size:14px"><span>식탁에 올림 <b>${ex.offered}</b>번</span><span>먹음 <b>${ex.eaten}</b>번</span><span>도전 기록 <b>${ex.steps}</b>번</span></div><div class="muted" style="font-size:12.5px;margin-top:4px">${ex.lastEat?'마지막으로 먹은 날: '+kDate(ex.lastEat):'아직 먹은 기록이 없어요'}</div>${rx.length?`<div style="margin-top:6px;color:#9C3A31;font-size:13px">⚠️ 이상 반응 ${rx.length}번: ${rx.map(r=>r.type).join(', ')}</div>`:''}</div>
  <label class="lb">📝 고집 메모 (브랜드·그릇·자르는 방법 등)</label><input type="text" id="qmemo" value="${esc(q)}" placeholder="예: ○○ 브랜드만 / 파란 그릇에만 / 반으로 잘라야 먹어요" onchange="const c=kid();c.quirks=c.quirks||{};c.quirks[${qa(name)}]=this.value.trim();if(!c.quirks[${qa(name)}])delete c.quirks[${qa(name)}];save();toast('메모했어요')">
  ${sim.length?`<div class="sec-t" style="margin-top:14px"><h2 style="font-size:15px">🔗 닮은 음식</h2></div>${sim.map(c=>`<button class="chip" onclick="foodCard(${qa(c.f.name)})">${c.f.e} ${esc(c.f.name)}</button>`).join('')}`:''}
  <div class="row wrap" style="margin-top:14px">${isSafe?'':`<button class="btn sm" onclick="const c=kid();c.safe=[...new Set([...(c.safe||[]),${qa(name)}])];c.refuse=(c.refuse||[]).filter(x=>x!==${qa(name)});save();closeSheet();render();toast('잘 먹는 음식에 넣었어요 🌳')">🌳 잘 먹는 음식에 넣기</button>`}${isSafe?`<button class="btn sm" onclick="closeSheet();newTrial(${qa(name)})">🌱 여기서 도전 시작</button>`:tr?'':`<button class="btn sm" onclick="NT={base:(kid().safe||[])[0],dim:'auto'};closeSheet();makeTrial(${qa(name)})">🌱 한입 도전 만들기</button>`}<button class="btn sm ghost" onclick="reactionSheet(${qa(name)})">⚠️ 이상 반응</button></div>`)}
function vDict(ch){const q=window._dq||'';const g=window._dg||'';
  return `<div class="sec-t" style="margin-top:10px"><div><div class="eyebrow">감각·영양·알레르기 정보를 한 장에</div><h2>📖 음식 사전</h2></div><button class="btn sm ghost" onclick="go('home')">닫기</button></div>
  <input type="search" placeholder="음식 이름 검색" value="${esc(q)}" oninput="_dq=this.value;document.getElementById('dl').innerHTML=dictList()">
  <div class="seg" style="margin-top:8px"><button class="${!g?'on':''}" onclick="_dg='';render()">전체</button>${GK.map(k=>`<button class="${g===k?'on':''}" onclick="_dg='${k}';render()">${GROUPS[k].e}</button>`).join('')}</div>
  <div id="dl" style="margin-top:10px">${dictList()}</div>`}
function dictList(){const ch=kid();const q=window._dq||'',g=window._dg||'';const safe=new Set(ch.safe||[]);
  return FOODS.filter(f=>(!g||f.g===g)&&(!q||f.name.includes(q))).map(f=>{const n=fn(f.name);return `<button class="dictrow" onclick="foodCard(${qa(f.name)})"><span style="font-size:24px">${f.e}</span><span class="grow" style="text-align:left"><b>${esc(f.name)}</b>${safe.has(f.name)?' 🌳':''}${algBlocked(ch,f)?' <span class="tag" style="background:#FBE7E3;color:#9C3A31">주의</span>':''}<br><small class="muted">${f.tx?f.tx+' · '+f.tp+' · '+f.c:''}</small></span><small class="muted" style="text-align:right">${Math.round(n.kcal)}kcal<br>단백질 ${fmtN(n.pro,'pro')}g</small></button>`}).join('')}

/* ---------- 영양 이야기 ---------- */
const STORIES={
 ca:{e:'🦴',t:'칼슘 — 뼈와 이를 만드는 재료',b:'자라는 시기에는 뼈가 계속 길어지고 단단해져서 칼슘이 꾸준히 필요해요. 우유·치즈·요구르트에 많고, 멸치·두부에도 들어 있어요. 우유를 마시지 않는다면 치즈 한 장, 요구르트처럼 모양과 식감이 다른 유제품부터 살펴보세요.'},
 fe:{e:'🩸',t:'철분 — 몸 구석구석 산소를 나르는 힘',b:'철분은 피가 산소를 나르는 데 쓰이고, 기운·집중과도 관련이 있어요. 고기·달걀노른자·콩·시금치에 들어 있고, 고기에 든 철분이 더 잘 흡수돼요. 먹는 음식 가짓수가 적은 아이는 부족해지기 쉬워서 살펴볼 만한 영양소예요.'},
 vc:{e:'🍊',t:'비타민C — 철분 흡수를 돕는 짝꿍',b:'비타민C는 몸을 지키는 일과 함께, 같이 먹은 철분이 잘 흡수되도록 도와요. 딸기·귤·키위·파프리카·브로콜리에 많고 열에 약해서 생으로 먹을 때 더 많이 남아요. 고기 반찬에 과일 한 조각을 곁들이면 좋은 짝이 돼요.'},
 va:{e:'🥕',t:'비타민A — 눈과 피부를 위한 영양소',b:'어두운 곳에서 보는 힘, 피부와 몸 안쪽 막을 건강하게 지키는 데 쓰여요. 당근·단호박·고구마처럼 주황색 음식과 달걀·우유에 들어 있어요. 주황색 음식을 어려워하면 달걀·우유 쪽에서 채울 수도 있어요.'},
 fib:{e:'🌾',t:'식이섬유와 변비',b:'식이섬유는 장이 잘 움직이도록 돕고 변을 부드럽게 해요. 과일·채소·고구마·잡곡·콩에 많고, 물을 함께 넉넉히 마셔야 제 역할을 해요. 자폐 아동은 변비를 겪는 경우가 많다고 알려져 있으니 배변 기록을 함께 남겨 두면 상담할 때 도움이 돼요.'},
 pro:{e:'💪',t:'단백질 — 몸을 짓는 벽돌',b:'근육과 몸의 여러 부분을 만들고 자라게 해요. 고기·생선·달걀·두부·우유에 많아요. 잘 먹는 단백질 음식이 하나라도 있으면 조리법을 조금씩 바꿔 가며 넓혀 갈 수 있어요.'},
 water:{e:'💧',t:'물 마시기',b:'물은 변비를 막고 몸의 온도와 기운을 지켜요. 컵 모양, 빨대, 물병 색을 바꾸면 더 잘 마시는 아이도 있어요. 단 음료로 배가 불러 밥을 덜 먹지 않도록 식사 직전엔 조금만 주세요.'},
 snack:{e:'🍪',t:'간식은 작은 식사',b:'세 끼로 다 채우기 어려운 아이에게 간식은 영양을 보충할 기회예요. 정해진 시간에, 잘 먹는 음식과 부족한 영양소 음식을 하나씩 짝지어 주면 좋아요. 아무 때나 먹으면 식사 때 배가 고프지 않을 수 있어요.'},
 expo:{e:'🔁',t:'여러 번 만나야 익숙해져요',b:'새 음식은 한두 번으로 받아들여지지 않는 경우가 많아요. 먹지 않아도 식탁에 올라온 것, 보고 만지고 냄새 맡은 것 모두가 한 번의 만남이에요. 한입숲은 그 횟수를 「노출 횟수」로 세어 드려요.'},
 jag:{e:'🔄',t:'잘 먹던 음식이 갑자기 싫어질 때',b:'같은 음식을 매일 똑같이 먹다가 어느 날 갑자기 거부하는 일이 있어요. 잘 먹는 음식도 며칠씩 돌아가며 주고, 모양·그릇을 아주 조금씩 바꿔 두면 이런 일을 줄이는 데 도움이 될 수 있어요.'},
 supp:{e:'💊',t:'영양제가 필요할까?',b:'편식이 심하면 영양제를 떠올리게 돼요. 하지만 필요한 종류와 양은 아이마다 다르고, 많이 먹으면 해가 되는 영양소도 있어요. 기록과 상담용 리포트를 가지고 소아청소년과나 영양사와 먼저 상의해 주세요.'}
};
function storyCard(k){const s=STORIES[k];if(!s)return;const tie={ca:'ca',fe:'fe',vc:'vc',va:'va',fib:'fib',pro:'pro'}[k];
  sheet(`<div style="font-size:44px">${s.e}</div><h3>${s.t}</h3><p style="line-height:1.75">${s.b}</p>${tie?`<button class="btn pri block" onclick="closeSheet();TAB='chat';render();setTimeout(()=>chatSend(${qa(NMAP[tie].n+' 많은 음식 알려줘')}),60)">우리 아이에게 맞는 ${NMAP[tie].n} 음식 보기</button>`:''}<button class="btn block" style="margin-top:8px" onclick="closeSheet()">닫기</button>`)}
function storyShelf(){return `<div class="shelf">${Object.entries(STORIES).map(([k,s])=>`<button class="story-tile" onclick="storyCard('${k}')"><span>${s.e}</span><b>${s.t.split(' — ')[0]}</b></button>`).join('')}</div>`}

/* ---------- 식단·장보기 ---------- */
function weekStart(){const t=new Date();const d=addDays(ymd(t),-((t.getDay()+6)%7));return d}
function genPlan(ch){const safe=(ch.safe||[]).filter(n=>FMAP[n]&&!blocked2(ch,n));const by=g=>safe.filter(n=>food(n).g===g);const use={};
  const pick=(g,avoid)=>{const c=by(g).filter(n=>!avoid.includes(n));if(!c.length)return null;c.sort((a,b)=>(use[a]||0)-(use[b]||0)||Math.random()-.5);const n=c[0];use[n]=(use[n]||0)+1;return n};
  const trials=S.trials.filter(t=>t.childId===ch.id&&t.status==='진행').map(t=>t.target);const ws=weekStart();const days=[];
  for(let i=0;i<7;i++){const d={date:addDays(ws,i),slots:{}};const used=[];const add=(s,arr)=>{d.slots[s]=arr.filter(Boolean).map(n=>({food:n}));arr.forEach(n=>n&&used.push(n))};
    add('아침',[pick('G',used),pick('M',used)||pick('F',used)]);
    add('점심',[pick('G',used),pick('P',used),pick('V',used)||pick('F',used)]);
    add('저녁',[pick('G',used),pick('P',used),pick('V',used)]);
    add('간식',[pick('F',used)||pick('M',used)]);
    if(trials.length&&[0,2,4].includes(i))d.slots['저녁'].push({food:trials[i/2%trials.length],trial:1});
    days.push(d)}
  S.plans[ch.id]={week:ws,days};save()}
function blocked2(ch,n){const f=food(n);return algBlocked(ch,f)}
function vPlan(ch){let P=S.plans[ch.id];if(!P||P.week!==weekStart()){genPlan(ch);P=S.plans[ch.id]}const ref=refIntake(ch);
  const dayN=P.days.map(d=>{const it=[];Object.values(d.slots).forEach(a=>a.forEach(x=>it.push({food:x.food,amt:x.trial?25:100})));return sumNut(it)});
  const avg={};NK.forEach(k=>avg[k]=dayN.reduce((a,v)=>a+v[k],0)/7);
  return `<div class="sec-t" style="margin-top:10px"><div><div class="eyebrow">잘 먹는 음식으로 짜고, 🌱 도전 음식은 조금만</div><h2>📅 이번 주 식단</h2></div><button class="btn sm ghost" onclick="go('home')">닫기</button></div>
  <div class="row"><button class="btn sm grow" onclick="genPlan(kid());render();toast('다시 짰어요')">🔀 다시 짜기</button><button class="btn sm pri grow" onclick="go('grocery')">🛒 장보기 목록</button></div>
  <div class="card nutcard" style="margin-top:10px"><b>이 식단대로 먹으면 (하루 평균 예상)</b>${nutBars(avg,ref)}${lowNuts(avg,ref,1).map(o=>`<div class="hint" style="margin-top:8px">${o.x.e} ${J(o.x.n,'이')} 계속 비어요. 잘 먹는 음식에 ${o.x.n} 음식이 적어서예요. <button class="btn sm" onclick="TAB='chat';render();setTimeout(()=>chatSend(${qa(o.x.n+' 많은 음식 알려줘')}),60)">채울 음식 묻기</button></div>`).join('')}</div>
  ${(ch.safe||[]).length<3?'<div class="hint" style="margin-top:10px">잘 먹는 음식이 3가지 이상이면 식단이 더 다양해져요. 우리 아이 화면에서 골라 주세요.</div>':''}
  ${P.days.map((d,i)=>`<div class="card" style="margin-top:10px"><div class="row"><b>${kDate(d.date)}</b>${d.date===ymd()?'<span class="tag">오늘</span>':''}</div>${SLOTS.map(s=>`<div class="prow"><span class="muted">${SLOT_E[s]} ${s}</span><div class="grow">${(d.slots[s]||[]).map((x,j)=>`<button class="chip ${x.trial?'trialc':'soft'}" onclick="planEdit(${i},'${s}',${j})">${food(x.food).e} ${esc(x.food)}${x.trial?' 🌱조금':''}</button>`).join('')}<button class="chip" style="border-style:dashed" onclick="planEdit(${i},'${s}',-1)">＋</button></div></div>`).join('')}</div>`).join('')}
  <div class="foot">「다시 짜기」를 누를 때마다 잘 먹는 음식을 고르게 돌려 가며 짜요. 같은 음식만 매일 주면 갑자기 싫어지는 일이 생길 수 있어요.</div>`}
function planEdit(i,s,j){const ch=kid();const P=S.plans[ch.id];const cur=j>=0?P.days[i].slots[s][j]:null;
  sheet(`<h3>${kDate(P.days[i].date)} ${s}</h3>${cur?`<button class="btn warn sm" onclick="S.plans[kid().id].days[${i}].slots['${s}'].splice(${j},1);save();closeSheet();render()">「${esc(cur.food)}」 빼기</button>`:''}<p class="muted" style="margin:10px 0 4px">${cur?'바꿀':'넣을'} 음식을 골라 주세요</p>
  ${GK.map(g=>{const l=(ch.safe||[]).filter(n=>food(n).g===g);return l.length?`<div><small class="muted">${GROUPS[g].e} ${GROUPS[g].n}</small><br>${l.map(n=>`<button class="chip" onclick="const sl=S.plans[kid().id].days[${i}].slots['${s}'];${cur?`sl[${j}]={food:${qa(n)}}`:`sl.push({food:${qa(n)}})`};save();closeSheet();render()">${food(n).e} ${esc(n)}</button>`).join('')}</div>`:''}).join('')}`)}
function vGrocery(ch){const P=S.plans[ch.id];if(!P){genPlan(ch);return vGrocery(ch)}const cnt={};P.days.forEach(d=>Object.values(d.slots).forEach(a=>a.forEach(x=>cnt[x.food]=(cnt[x.food]||0)+1)));
  const G=S.grocery[ch.id+P.week]=S.grocery[ch.id+P.week]||{};
  return `<div class="sec-t" style="margin-top:10px"><div><div class="eyebrow">이번 주 식단에서 자동으로</div><h2>🛒 장보기 목록</h2></div><button class="btn sm ghost" onclick="go('plan')">식단으로</button></div>
  ${GK.map(g=>{const l=Object.keys(cnt).filter(n=>food(n).g===g);return l.length?`<div class="card" style="margin-top:10px"><b>${GROUPS[g].e} ${GROUPS[g].n}</b>${l.map(n=>`<label class="gro ${G[n]?'done':''}"><input type="checkbox" ${G[n]?'checked':''} onchange="S.grocery[kid().id+S.plans[kid().id].week][${qa(n)}]=this.checked;save();this.parentNode.classList.toggle('done',this.checked)"><span>${food(n).e} ${esc(n)}</span><small class="muted">${cnt[n]}번${(ch.quirks||{})[n]?' · 📝 '+esc(ch.quirks[n]):''}</small></label>`).join('')}</div>`:''}).join('')}
  <button class="btn pri block" style="margin-top:14px" onclick="shareText('한입숲 장보기 목록',groceryText())">📤 가족에게 보내기</button>`}
function groceryText(){const ch=kid();const P=S.plans[ch.id];const cnt={};P.days.forEach(d=>Object.values(d.slots).forEach(a=>a.forEach(x=>cnt[x.food]=(cnt[x.food]||0)+1)));
  return `🛒 ${ch.name} 장보기 (${P.week} 주)\n`+GK.map(g=>{const l=Object.keys(cnt).filter(n=>food(n).g===g);return l.length?`\n[${GROUPS[g].n}]\n`+l.map(n=>`□ ${n}${(ch.quirks||{})[n]?' ('+ch.quirks[n]+')':''}`).join('\n'):''}).join('')}
async function shareText(title,text){if(navigator.share){try{await navigator.share({title,text});return}catch(e){if(e.name==='AbortError')return}}try{await navigator.clipboard.writeText(text);toast('복사했어요. 카톡에 붙여 넣어 주세요')}catch(e){sheet(`<h3>${esc(title)}</h3><textarea rows="12">${esc(text)}</textarea>`)}}

/* ---------- 학교 급식 (NEIS) ---------- */
const NEIS='https://open.neis.go.kr/hub/';
async function neis(path,params){const u=new URL(NEIS+path);u.searchParams.set('Type','json');u.searchParams.set('pIndex','1');u.searchParams.set('pSize','20');if(S.neisKey)u.searchParams.set('KEY',S.neisKey);Object.entries(params).forEach(([k,v])=>u.searchParams.set(k,v));
  const r=await fetch(u);const j=await r.json();const k=Object.keys(j).find(x=>x!=='RESULT');if(!k)return [];return (j[k][1]&&j[k][1].row)||[]}
function schoolSheet(){sheet(`<h3>🏫 학교 급식 연결</h3><p class="muted" style="margin:0 0 8px">나이스(NEIS) 급식 정보를 불러와요. 초·중·고·특수학교만 돼요. 유치원·어린이집은 아래 「식단 직접 붙여넣기」를 써 주세요.</p>
  <div class="row"><input type="text" id="schQ" placeholder="학교 이름 (예: 성덕초)"><button class="btn sm pri" onclick="schoolSearch()">찾기</button></div><div id="schR" style="margin-top:8px"></div>
  <details style="margin-top:10px"><summary class="muted" style="font-size:13px">나이스 인증키 (선택)</summary><input type="text" id="nkey" value="${esc(S.neisKey||'')}" placeholder="open.neis.go.kr에서 받은 키" onchange="S.neisKey=this.value.trim();save()"><small class="muted">키가 없어도 대부분 동작해요.</small></details>
  ${S.school?`<button class="btn sm warn" style="margin-top:10px" onclick="S.school=null;save();closeSheet();render()">연결 끊기 (${esc(S.school.name)})</button>`:''}`)}
async function schoolSearch(){const q=$('#schQ').value.trim();if(!q)return;$('#schR').innerHTML='<span class="muted">찾는 중…</span>';
  try{const rows=await neis('schoolInfo',{SCHUL_NM:q});window._sch=rows;$('#schR').innerHTML=rows.length?rows.map((r,i)=>`<button class="stepbtn" onclick="const r=_sch[${i}];S.school={atpt:r.ATPT_OFCDC_SC_CODE,code:r.SD_SCHUL_CODE,name:r.SCHUL_NM};save();closeSheet();render();toast('급식을 연결했어요')"><span class="n">🏫</span><span>${esc(r.SCHUL_NM)}<small>${esc(r.ORG_RDNMA||'')}</small></span></button>`).join(''):'<span class="muted">찾지 못했어요. 이름을 줄여서 다시 찾아 주세요.</span>'}
  catch(e){$('#schR').innerHTML='<span class="muted">나이스에 연결하지 못했어요. 인터넷 연결을 확인하거나 잠시 뒤 다시 해 주세요.</span>'}}
function parseDishes(html){return String(html||'').split(/<br\s*\/?>|\n/).map(s=>s.trim()).filter(Boolean).map(raw=>{const alg=[];const name=raw.replace(/\(([\d.\s]+)\)/g,(m,g)=>{g.split('.').map(x=>parseInt(x)).filter(Boolean).forEach(n=>alg.push(n));return''}).replace(/[*#★☆ⓢ@\-]+/g,'').replace(/\s+/g,' ').trim();return{name,alg}})}
function dishStatus(ch,d){const mine=childAlgNums(ch);const match=findFoods(d.name);const fd=match[0];const algHit=d.alg.filter(n=>mine.has(n));
  if(algHit.length)return{s:'주의',c:'#C0603F',e:'⚠️',why:'주의 재료: '+algHit.map(n=>ALG[n]).join(', '),fd};
  if(fd&&(ch.refuse||[]).includes(fd))return{s:'피하는 음식',c:'#9C6B3E',e:'✋',fd};
  if(fd&&(ch.safe||[]).includes(fd))return{s:'잘 먹어요',c:'#2E8463',e:'🌳',fd};
  if(fd&&S.trials.some(t=>t.childId===ch.id&&t.target===fd&&t.status==='진행'))return{s:'도전 중',c:'#B08A2E',e:'🌱',fd};
  return{s:fd?'낯선 음식':'처음 보는 메뉴',c:'#7D7A6D',e:'❔',fd}}
async function loadLunch(date){date=date||ymd();const key=(S.school?S.school.code:'manual')+date;if(S.lunchCache[key])return S.lunchCache[key];
  if(!S.school)return null;const rows=await neis('mealServiceDietInfo',{ATPT_OFCDC_SC_CODE:S.school.atpt,SD_SCHUL_CODE:S.school.code,MLSV_YMD:date.replace(/-/g,'')});
  const out=rows.map(r=>({meal:r.MMEAL_SC_NM,dishes:parseDishes(r.DDISH_NM),cal:r.CAL_INFO}));S.lunchCache[key]=out;const ks=Object.keys(S.lunchCache);if(ks.length>40)delete S.lunchCache[ks[0]];save();return out}
function lunchCardShell(){return `<div class="sec-t"><h2>🏫 오늘 급식</h2><button class="btn sm ghost" onclick="${S.school?'manualMenu()':'schoolSheet()'}">${S.school?'직접 입력':'연결하기'}</button></div><div class="card" id="lunchBox">${S.school||S.lunchCache['manual'+ymd()]?'<span class="muted">급식을 불러오는 중…</span>':'<div class="muted" style="font-size:13.5px">학교 급식을 연결하면 오늘 메뉴마다 「잘 먹어요 / 도전 중 / 주의」를 표시해 드려요.</div><div class="row" style="margin-top:8px"><button class="btn sm pri" onclick="schoolSheet()">🏫 학교 찾기</button><button class="btn sm ghost" onclick="manualMenu()">어린이집 식단 붙여넣기</button></div>'}</div>`}
async function fillLunch(){const box=document.getElementById('lunchBox');if(!box)return;const ch=kid();let data=S.lunchCache['manual'+ymd()];
  if(!data&&S.school){try{data=await loadLunch()}catch(e){box.innerHTML='<span class="muted">급식을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</span>';return}}
  if(!data)return;if(!data.length){box.innerHTML=`<span class="muted">오늘은 급식 정보가 없어요 (주말·방학일 수 있어요).</span>`;return}
  box.innerHTML=data.map((m,mi)=>`<div class="row"><b>${esc(m.meal||'식단')}</b><span class="grow"></span><small class="muted">${esc(m.cal||'')}</small></div>${m.dishes.map(d=>{const st=dishStatus(ch,d);return `<div class="dish"><span class="ds" style="color:${st.c}">${st.e} ${st.s}</span><span class="grow"><b>${esc(d.name)}</b>${st.why?`<br><small style="color:${st.c}">${st.why}</small>`:''}</span>${st.fd?`<button class="btn sm ghost" onclick="foodCard(${qa(st.fd)})">정보</button>`:''}</div>`}).join('')}
  <button class="btn sm block" style="margin-top:8px" onclick="lunchToDraft(${mi})">🍽️ 급식 먹은 것 기록하기</button>`).join('')}
function lunchToDraft(mi){const ch=kid();const data=S.lunchCache['manual'+ymd()]||S.lunchCache[(S.school?S.school.code:'')+ymd()];const m=data[mi];DRAFT=newDraft();DRAFT.slot='점심';
  m.dishes.forEach(d=>{const f=findFoods(d.name)[0];if(f&&!DRAFT.items.some(i=>i.food===f))DRAFT.items.push({food:f,amt:50})});DRAFT.note='급식';TAB='record';render();toast('급식 메뉴를 담았어요. 먹은 양을 골라 주세요')}
function manualMenu(){sheet(`<h3>오늘 식단 직접 넣기</h3><p class="muted" style="margin:0 0 8px">어린이집·유치원 식단표를 한 줄에 하나씩 붙여 넣어 주세요.</p><textarea id="mm" rows="7" placeholder="잡곡밥\n미역국\n돈육장조림\n시금치나물\n배추김치">${esc(((S.lunchCache['manual'+ymd()]||[{dishes:[]}])[0].dishes||[]).map(d=>d.name).join('\n'))}</textarea><button class="btn pri block" style="margin-top:10px" onclick="S.lunchCache['manual'+ymd()]=[{meal:'오늘 식단',dishes:parseDishes($('#mm').value)}];save();closeSheet();render()">저장</button>`)}

/* ---------- 식사 설명서 ---------- */
function guideEdit(){const ch=kid();sheet(`<h3>🗒️ 우리 아이 식사 설명서</h3><p class="muted" style="margin:0 0 6px">학교·센터·조부모님께 드릴 한 장짜리 안내문이에요. 아래 내용과 잘 먹는 음식·고집 메모·감각 지도가 함께 들어가요.</p>
  <label class="lb">이렇게 하면 도움이 돼요 (한 줄에 하나)</label><textarea id="gH" rows="4" placeholder="먹기 전에 오늘 메뉴를 미리 말해 주세요\n새 음식은 원래 음식 옆에 아주 조금만\n「먹어 봐」 대신 「여기 둘게」라고 말해 주세요">${esc((ch.helps||[]).join('\n'))}</textarea>
  <label class="lb">이것은 피해 주세요 (한 줄에 하나)</label><textarea id="gD" rows="3" placeholder="억지로 입에 넣기\n음식끼리 섞어서 주기">${esc((ch.donts||[]).join('\n'))}</textarea>
  <label class="lb">힘들어할 때 진정 방법</label><input type="text" id="gC" value="${esc(ch.calm||'')}" placeholder="예: 조용한 곳에서 좋아하는 컵으로 물 마시기">
  <div class="row" style="margin-top:14px"><button class="btn ghost grow" onclick="saveGuide();printGuide()">🖨️ 인쇄·PDF</button><button class="btn ghost grow" onclick="saveGuide();shareText('식사 설명서',guideText())">📤 보내기</button><button class="btn pri grow" onclick="saveGuide();closeSheet();toast('저장했어요')">저장</button></div>`)}
function saveGuide(){const ch=kid();const L=id=>$(id).value.split('\n').map(s=>s.trim()).filter(Boolean);ch.helps=L('#gH');ch.donts=L('#gD');ch.calm=$('#gC').value.trim();save()}
function guideData(){const ch=kid();const s=ch.sense||{};return{ch,likes:SENSE.filter(x=>s[x.k]===2).map(x=>x.n),hates:SENSE.filter(x=>s[x.k]===0).map(x=>x.n),q:ch.quirks||{}}}
function guideText(){const {ch,likes,hates,q}=guideData();return `🗒️ ${ch.name}의 식사 설명서 (${ageText(ch.birth)})
\n🌳 잘 먹는 음식\n${(ch.safe||[]).map(n=>'· '+n+(q[n]?' — '+q[n]:'')).join('\n')||'-'}
\n✋ 피하는 음식: ${(ch.refuse||[]).join(', ')||'-'}\n⚠️ 알레르기·주의: ${(ch.allergy||[]).join(', ')||'-'}
\n💚 좋아하는 감각: ${likes.join(', ')||'-'}\n😣 어려워하는 감각: ${hates.join(', ')||'-'}
\n👍 이렇게 하면 도움이 돼요\n${(ch.helps||[]).map(x=>'· '+x).join('\n')||'-'}\n🚫 이것은 피해 주세요\n${(ch.donts||[]).map(x=>'· '+x).join('\n')||'-'}\n🫧 힘들어할 때: ${ch.calm||'-'}\n\n— 한입숲`}
function printGuide(){const {ch,likes,hates,q}=guideData();const li=a=>a.length?'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'<p>-</p>';
  $('#print').innerHTML=`<h1>🗒️ ${esc(ch.name)}의 식사 설명서</h1><div>${ageText(ch.birth)} · 작성 ${ymd()} · 보호자가 직접 정리한 안내문입니다</div>
  <h2>🌳 잘 먹는 음식</h2><table><tr><th style="width:30%">음식</th><th>이렇게 줘야 먹어요 (고집 메모)</th></tr>${(ch.safe||[]).map(n=>`<tr><td>${esc(n)}</td><td>${esc(q[n]||'')}</td></tr>`).join('')||'<tr><td colspan=2>-</td></tr>'}</table>
  <h2>✋ 피하는 음식 · ⚠️ 알레르기·주의</h2><table><tr><th style="width:30%">피하는 음식</th><td>${esc((ch.refuse||[]).join(', ')||'-')}</td></tr><tr><th>알레르기·주의 재료</th><td><b>${esc((ch.allergy||[]).join(', ')||'-')}</b></td></tr></table>
  <h2>🧭 감각</h2><table><tr><th style="width:30%">좋아해요</th><td>${likes.join(', ')||'-'}</td></tr><tr><th>어려워해요</th><td>${hates.join(', ')||'-'}</td></tr></table>
  <h2>👍 이렇게 하면 도움이 돼요</h2>${li(ch.helps||[])}<h2>🚫 이것은 피해 주세요</h2>${li(ch.donts||[])}<h2>🫧 힘들어할 때</h2><p>${esc(ch.calm||'-')}</p>
  <div class="note">한입숲 (made by junjunT) · 이 안내문은 의학적 진단이 아닙니다.</div>`;setTimeout(()=>window.print(),100)}

/* ---------- 아이용 그림 메뉴판 ---------- */
function kidBoardSetup(){const ch=kid();window._kb=new Set((ch.safe||[]).slice(0,3));const tr=S.trials.filter(t=>t.childId===ch.id&&t.status==='진행').map(t=>t.target);
  sheet(`<h3>🧒 아이가 고르는 메뉴판</h3><p class="muted" style="margin:0 0 8px">아이에게 보여 줄 음식 2~3개를 골라 주세요. 아이가 화면을 눌러 직접 골라요. 보호자는 오른쪽 위 버튼을 2초 눌러 나와요.</p>
  <div id="kbl">${[...new Set([...(ch.safe||[]),...tr])].map(n=>`<button class="chip ${_kb.has(n)?'on':''}" onclick="if(_kb.has(${qa(n)}))_kb.delete(${qa(n)});else if(_kb.size<4)_kb.add(${qa(n)});this.classList.toggle('on',_kb.has(${qa(n)}))">${food(n).e} ${esc(n)}${tr.includes(n)?' 🌱':''}</button>`).join('')}</div>
  <button class="btn pri block" style="margin-top:12px" onclick="if(_kb.size<2){toast('2개 이상 골라 주세요');return}closeSheet();kidBoard([..._kb])">메뉴판 열기</button>`)}
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function kidBoard(list){const ch=kid();const d=document.createElement('div');d.className='kidmode';d.id='kidmode';
  d.innerHTML=`<button class="kexit" id="kexit">🔒 보호자</button><div class="ktitle">${mascot(80)}<div>무엇을 먹을까?</div></div><div class="kgrid k${list.length}">${list.map(n=>`<button class="kcard" data-n="${esc(n)}"><span>${food(n).e}</span><b>${esc(n)}</b></button>`).join('')}</div><div class="kmsg" id="kmsg"></div>`;
  document.body.appendChild(d);speak('무엇을 먹을까?');
  d.querySelectorAll('.kcard').forEach(b=>b.onclick=()=>{d.querySelectorAll('.kcard').forEach(x=>x.classList.toggle('picked',x===b));const n=b.dataset.n;$('#kmsg').textContent=`${n} 골랐어요! 👏`;speak(J(n,'을')+' 골랐어요');S.choices.push({childId:ch.id,date:ymd(),offered:list,chosen:n});save()});
  let tm;const ex=$('#kexit');const start=()=>{ex.classList.add('hold');tm=setTimeout(()=>{d.remove();toast('메뉴판을 닫았어요');render()},1500)};const stop=()=>{ex.classList.remove('hold');clearTimeout(tm)};
  ex.addEventListener('pointerdown',start);ex.addEventListener('pointerup',stop);ex.addEventListener('pointerleave',stop)}
function choiceSummary(ch){const L=S.choices.filter(c=>c.childId===ch.id);if(!L.length)return'';const c={};L.forEach(x=>c[x.chosen]=(c[x.chosen]||0)+1);return `🧒 아이가 직접 고른 음식: ${Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,k])=>esc(n)+' '+k+'번').join(', ')}`}

/* ---------- 그림 이야기 ---------- */
function storyPages(t){const ch=kid();const b=food(t.base),g=food(t.target);const same=ATTR.filter(a=>b[a]&&b[a]===g[a]&&a!=='g').map(a=>ANAME[a]);const diff=ATTR.filter(a=>b[a]&&g[a]&&b[a]!==g[a]&&a!=='g').map(a=>ANAME[a]);
  return [{e:b.e,t:`나는 ${J(t.base,'을')} 잘 먹어요.`},{e:g.e,t:`오늘 식탁에 ${J(t.target,'이')} 있을 수도 있어요.`},
   {e:b.e+' '+g.e,t:`${J(t.target,'은')} ${t.base}${hasJong(t.base)?'과':'와'} 닮았어요.${same.length?` ${J(same.join('·'),'은')} 같고`:''}${diff.length?` ${diff.slice(0,2).join('·')}만 조금 달라요.`:''}`},
   {e:'👀',t:`나는 보기만 해도 괜찮아요.`},{e:'✋👃',t:`만져 보거나 냄새를 맡아 봐도 돼요.`},{e:'🙅',t:`먹고 싶지 않으면 「괜찮아요」라고 말하면 돼요.`},
   {e:'🥄',t:`조금 궁금하면 아주 작게 한 입 먹어 볼 수도 있어요.`},{e:'🌳',t:`${ch.name}${hasJong(ch.name)?'이는':'는'} 천천히, 나만의 속도로 해요. 잘하고 있어요!`}]}
function openStory(id){const t=S.trials.find(x=>x.id===id);if(!t)return;const P=storyPages(t);let i=0;const d=document.createElement('div');d.className='storyv';
  const draw=()=>{d.innerHTML=`<button class="kexit" onclick="this.parentNode.remove()">✕ 닫기</button><div class="spage"><div class="se">${P[i].e}</div><div class="st">${esc(P[i].t)}</div></div><div class="snav"><button ${i?'':'disabled'} id="sp">◀</button><span>${i+1} / ${P.length}</span><button id="ssp">🔊</button><button id="sn">${i<P.length-1?'▶':'끝'}</button></div>`;
    d.querySelector('#sp').onclick=()=>{if(i){i--;draw()}};d.querySelector('#sn').onclick=()=>{if(i<P.length-1){i++;draw();speak(P[i].t)}else d.remove()};d.querySelector('#ssp').onclick=()=>speak(P[i].t)};
  draw();document.body.appendChild(d);speak(P[0].t)}

/* ---------- 홈 바로가기 ---------- */
function shortcuts(){return `<div class="shortcuts">${[['📖','음식 사전',"go('dict')"],['📅','식단·장보기',"go('plan')"],['🗒️','식사 설명서','guideEdit()'],['🧒','아이 메뉴판','kidBoardSetup()'],['⚠️','이상 반응','reactionSheet()'],['🏫','급식 연결','schoolSheet()']].map(([e,n,f])=>`<button onclick="${f}"><span>${e}</span>${n}</button>`).join('')}</div>`}
function fadingCard(ch){const L=fadingFoods(ch);if(!L.length)return'';return `<div class="card" style="margin-top:12px;border-color:#F1D9A8;background:#FFF8E6"><b>🔔 잘 먹던 음식을 살펴봐 주세요</b>${L.map(x=>`<div class="mrow"><span>${food(x.name).e} <b>${esc(x.name)}</b> <small class="muted">${x.why}</small></span><button class="btn sm ghost" onclick="foodCard(${qa(x.name)})">정보</button></div>`).join('')}<div class="muted" style="font-size:12.5px;margin-top:4px">잘 먹던 음식이 줄어들면 먹는 가짓수가 더 좁아질 수 있어요. 모양·그릇을 원래대로 돌려 보고, 며칠 쉬었다 다시 주세요. <a href="#" onclick="storyCard('jag');return false" style="color:var(--green)">왜 그럴까?</a></div></div>`}

/* ---------- 그릇이 대화: 추가 의도 ---------- */
function chatReply2(ch,txt){const t=txt.toLowerCase();
  if(/(숨\s*쉬|숨을|호흡|입술.*부|얼굴.*부|목.*부|부었|붓고|쳐져|의식)/.test(t)){botSay(ch,'🚨 숨쉬기 힘들어하거나 입술·얼굴·목이 붓고, 축 처지면 지금 바로 119에 전화하세요. 기록은 나중에 해도 괜찮아요.');return true}
  if(/(토했|구토|헛구역|두드러기|발진|설사|배\s*아파|빨개)/.test(t)){const f=findFoods(txt)[0]||'';botSay(ch,`많이 놀라셨죠. 이상 반응으로 기록해 둘게요.${f?` 「${f}」 먹은 뒤였나요?`:''}\n숨쉬기 힘들어하거나 얼굴·입술이 부으면 바로 119에 전화하세요.`,'react',{food:f});return true}
  if(/급식/.test(t)){if(!S.school&&!S.lunchCache['manual'+ymd()]){botSay(ch,'학교 급식을 연결하면 오늘 메뉴를 「잘 먹어요 / 도전 중 / 주의」로 나눠서 알려 드려요. 「오늘」 화면의 🏫 급식 연결을 눌러 주세요.');return true}
    botSay(ch,'급식을 확인하고 있어요…');(async()=>{try{const data=S.lunchCache['manual'+ymd()]||await loadLunch();const L=chatLog(ch);L.pop();if(!data||!data.length){botSay(ch,'오늘은 급식 정보가 없어요. 주말이나 방학일 수 있어요.')}else{const m=data.find(x=>/중식/.test(x.meal))||data[0];const st=m.dishes.map(d=>({d,s:dishStatus(ch,d)}));
      botSay(ch,`오늘 ${m.meal||'식단'}이에요.\n${st.map(o=>`${o.s.e} ${o.d.name} — ${o.s.s}${o.s.why?' ('+o.s.why+')':''}`).join('\n')}\n\n${st.some(o=>o.s.s==='주의')?'⚠️ 주의 재료가 들어간 메뉴가 있어요. 선생님께 미리 알려 주세요.\n':''}${st.filter(o=>o.s.s==='잘 먹어요').length<2?'잘 먹는 메뉴가 적은 날이에요. 하교 후 간식으로 잘 먹는 음식을 챙겨 주세요.':'잘 먹는 메뉴가 있어서 다행이에요!'}`)}}catch(e){const L=chatLog(ch);L.pop();botSay(ch,'급식 정보를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.')}save();renderChatBody(true)})();return true}
  if(/설명서/.test(t)){botSay(ch,'식사 설명서를 열게요. 학교·센터에 드릴 한 장짜리 안내문이에요.');setTimeout(guideEdit,300);return true}
  if(/(장보기|장 볼|일주일\s*식단|식단표|이번\s*주\s*식단)/.test(t)){botSay(ch,'이번 주 식단과 장보기 목록을 열게요.');setTimeout(()=>go(/장/.test(t)?'grocery':'plan'),300);return true}
  if(/(메뉴판|아이가\s*고르|직접\s*고르|아이\s*화면)/.test(t)){botSay(ch,'아이가 직접 고르는 메뉴판을 준비할게요.');setTimeout(kidBoardSetup,300);return true}
  if(/(그림\s*이야기|이야기\s*(보여|들려))/.test(t)){const tr=S.trials.find(x=>x.childId===ch.id&&x.status==='진행'&&t.includes(x.target))||S.trials.find(x=>x.childId===ch.id&&x.status==='진행');if(!tr){botSay(ch,'진행 중인 한입 도전이 있어야 그림 이야기를 만들 수 있어요.');return true}botSay(ch,`「${tr.target}」 그림 이야기를 열게요. 🔊 버튼으로 읽어 줄 수도 있어요.`);setTimeout(()=>openStory(tr.id),300);return true}
  if(/(잘\s*잤|푹\s*잤|못\s*잤|잠을\s*설|늦게\s*잤)/.test(t)){const v=/(못|설|늦게)/.test(t)?'못 잤어요':'잘 잤어요';dayLog(ch.id,ymd()).sleep=v;botSay(ch,`😴 오늘 잠을 「${v}」로 기록했어요.${v==='못 잤어요'?' 못 잔 날엔 잘 먹는 음식 위주로 편하게 차려 주세요.':''}`);return true}
  if(/(똥|응가|배변|변을|변비)/.test(t)){const v=/(안\s*쌌|안\s*했|못\s*했|변비|못\s*봤)/.test(t)?'안 했어요':/(딱딱|힘들게)/.test(t)?'딱딱했어요':'했어요';dayLog(ch.id,ymd()).poo=v;botSay(ch,`🚽 오늘 배변을 「${v}」로 기록했어요.${v!=='했어요'?' 물과 식이섬유 음식(과일·고구마·채소)을 조금씩 늘려 보세요. 며칠 계속되면 소아청소년과와 상의해 주세요.':''}`);return true}
  const nk=Object.keys(NUTWORD).find(w=>t.replace(/\s/g,'').includes(w.replace(/\s/g,'')));
  if(nk&&/(왜|중요|뭐야|역할|하는\s*일|무슨)/.test(t)){const k=NUTWORD[nk];const s=STORIES[k];if(s){botSay(ch,`${s.e} ${s.t}\n\n${s.b}`);return true}}
  if(/(영양제|비타민제)/.test(t)){botSay(ch,`${STORIES.supp.e} ${STORIES.supp.t}\n\n${STORIES.supp.b}`);return true}
  const fs=findFoods(txt);if(fs.length===1&&/(정보|알려\s*줘|어떤\s*음식|영양소는|알레르기)/.test(t)&&!/(먹었|먹음|먹어|남겼)/.test(t)){const n=fn(fs[0]);const ref=refIntake(ch);const ex=exposure(ch.id,fs[0]);
    botSay(ch,`${food(fs[0]).e} 「${fs[0]}」 1회분은 약 ${Math.round(n.kcal)}kcal예요. ${lowNuts(n,ref,7).reverse().slice(0,2).map(o=>o.x.e+' '+o.x.n+' '+o.p+'%').join(', ')}를 채워 줘요.\n지금까지 식탁에 ${ex.offered}번 올라왔고 ${ex.eaten}번 먹었어요.${foodAlg(fs[0]).length?`\n⚠️ 흔히 들어가는 알레르기 재료: ${foodAlg(fs[0]).map(x=>ALG[x]).join(', ')}`:''}`);setTimeout(()=>foodCard(fs[0]),400);return true}
  return false}
