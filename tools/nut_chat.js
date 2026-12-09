/* ---------- 영양소 ---------- */
/* 1회 제공량(아이 기준) 대략값: 에너지kcal, 단백질g, 칼슘mg, 철mg, 비타민A μgRAE, 비타민C mg, 식이섬유g */
const NUT_RAW=`흰쌀밥|200,3.5,5,0.3,0,0,0.5
주먹밥|170,3.5,10,0.4,5,0,0.6
김밥|250,7,40,1,80,3,1.5
볶음밥|300,8,30,1,60,3,1.2
누룽지|110,2,3,0.2,0,0,0.3
흰죽|110,2,4,0.2,0,0,0.2
오트밀|115,4,15,1.3,0,0,3
식빵|95,3,15,0.4,0,0,0.8
토스트|120,3,15,0.4,30,0,0.8
모닝빵|100,3,15,0.4,10,0,0.6
크래커|90,1.5,5,0.3,0,0,0.5
팬케이크|180,5,80,0.8,40,0,0.6
가래떡|230,4,5,0.3,0,0,0.5
떡국|280,9,30,1,40,1,1
궁중떡볶이|280,8,25,1,40,2,1.2
잔치국수|300,9,30,1,20,2,1.5
우동|280,8,25,0.8,10,1,1.2
토마토스파게티|320,10,40,1.8,60,8,3
크림파스타|400,11,120,1,80,1,2
시리얼|115,2,5,3.5,150,10,1
찐감자|75,2,5,0.4,0,15,1.8
감자튀김|210,2.5,8,0.5,0,7,2.2
감자전|180,2.5,8,0.5,5,8,1.8
찐고구마|130,1.4,25,0.5,200,15,2.5
군고구마|140,1.5,25,0.6,200,15,2.8
고구마튀김|200,1.5,25,0.6,180,10,2.5
찐옥수수|110,3.5,3,0.5,10,5,2.5
만두|200,8,25,1.2,20,3,1.5
군만두|240,8,25,1.2,20,2,1.5
달걀프라이|100,6.5,30,0.9,85,0,0
스크램블에그|120,8,45,1,100,0,0
삶은달걀|75,6.5,28,0.9,80,0,0
달걀찜|80,7,35,0.9,85,0,0
달걀말이|110,7,35,1,95,1,0.2
치킨너겟|200,10,10,0.6,5,0,0.6
닭강정|260,13,12,0.8,10,1,0.5
닭가슴살|70,14,4,0.3,5,0,0
닭다리구이|180,16,10,0.9,20,0,0
돈가스|300,14,20,1,10,0,1
불고기|150,12,10,1.6,5,2,0.4
소고기구이|170,14,6,1.8,0,0,0
떡갈비|200,12,15,1.5,5,1,0.5
동그랑땡|150,8,20,1,30,2,0.6
미트볼|180,10,20,1.2,15,3,0.6
햄|70,4,5,0.3,0,0,0
소시지|150,6,10,0.5,0,0,0
생선까스|220,11,20,0.6,15,0,0.8
고등어구이|160,12,8,0.9,20,0,0
연어구이|130,13,8,0.3,20,0,0
참치|80,8,5,0.5,5,0,0
멸치볶음|60,5,190,1,5,0,0.2
새우튀김|180,8,40,0.5,10,0,0.5
어묵볶음|120,6,20,0.6,5,1,0.3
두부|65,7,100,1.2,0,0,0.5
두부부침|110,7,100,1.2,0,0,0.5
순두부|80,7,80,1,20,1,0.4
콩자반|60,4,30,1.2,0,0,2
구운김|8,0.8,6,0.2,40,1,0.6
오이|7,0.5,8,0.1,5,4,0.4
오이피클|15,0.3,8,0.1,3,1,0.3
당근스틱|20,0.4,15,0.2,350,3,1.4
당근볶음|40,0.5,15,0.2,350,2,1.3
브로콜리|15,1.5,25,0.4,20,35,1.5
시금치나물|25,1.5,50,1.2,200,10,1.4
콩나물무침|20,2,15,0.3,5,3,1.2
애호박볶음|30,0.7,15,0.2,10,5,0.6
애호박전|70,2.5,20,0.4,30,3,0.5
양배추|12,0.6,20,0.2,2,18,0.9
양배추찜|15,0.7,22,0.2,2,12,1
방울토마토|15,0.6,7,0.2,30,13,0.8
파프리카|15,0.5,5,0.2,70,75,0.8
버섯볶음|30,1.5,3,0.3,0,1,1.2
단호박찜|55,1.2,15,0.4,250,15,1.8
가지볶음|40,0.8,10,0.2,5,1,1.3
백김치|10,0.6,20,0.2,2,8,0.8
미역국|45,3,40,0.6,30,1,1.2
무국|40,3,20,0.5,2,5,0.6
채소전|120,3,25,0.6,60,5,1
상추|3,0.3,10,0.2,70,4,0.4
옥수수콘|25,0.8,1,0.2,3,1,0.8
사과|55,0.2,5,0.1,3,4,1.8
구운사과|70,0.2,5,0.1,3,2,1.8
사과칩|55,0.2,3,0.1,0,1,1.3
바나나|55,0.7,3,0.2,2,5,1
딸기|28,0.7,13,0.3,1,50,1.1
귤|35,0.6,15,0.1,40,25,0.8
포도|50,0.5,5,0.2,2,3,0.4
배|45,0.3,3,0.1,0,4,1.4
수박|45,0.9,10,0.3,40,12,0.5
블루베리|28,0.4,3,0.2,2,5,1.2
키위|45,0.9,25,0.2,4,60,2
복숭아|40,0.8,4,0.2,15,6,1.4
멜론|35,0.8,8,0.2,100,25,0.8
망고|50,0.6,8,0.1,40,30,1.3
건포도|60,0.6,10,0.4,0,0,0.7
흰우유|130,6.5,220,0.1,110,2,0
따뜻한우유|130,6.5,220,0.1,110,2,0
바나나우유|160,5,180,0.1,60,1,0
딸기우유|160,5,180,0.1,60,1,0
떠먹는요구르트|85,3,110,0.1,25,1,0
마시는요구르트|110,4,140,0.1,40,1,0
그릭요거트|100,9,110,0.1,30,0,0
슬라이스치즈|55,3.5,130,0.1,50,0,0
스트링치즈|60,5,150,0.1,45,0,0
구운치즈|70,5,160,0.1,50,0,0
치즈스틱|150,6,120,0.4,30,0,0.4
푸딩|110,3,90,0.2,30,0,0
아이스크림|140,2.5,90,0.1,70,0,0`;
const NUTS=[
  {k:'kcal',n:'에너지',u:'kcal',e:'⚡',c:'#E9B949'},
  {k:'pro',n:'단백질',u:'g',e:'💪',c:'#E08E6D'},
  {k:'ca',n:'칼슘',u:'mg',e:'🦴',c:'#8FB0D6'},
  {k:'fe',n:'철분',u:'mg',e:'🩸',c:'#C9776E'},
  {k:'va',n:'비타민A',u:'μg',e:'🥕',c:'#F0A35E'},
  {k:'vc',n:'비타민C',u:'mg',e:'🍊',c:'#F2C14E'},
  {k:'fib',n:'식이섬유',u:'g',e:'🌾',c:'#7FB77E'}
];
const NK=NUTS.map(x=>x.k);
const NMAP={};NUTS.forEach(x=>NMAP[x.k]=x);
NUT_RAW.split('\n').forEach(l=>{const [n,v]=l.split('|');const f=FMAP[n];if(f){const a=v.split(',').map(Number);f.n={};NK.forEach((k,i)=>f.n[k]=a[i])}});
const GROUP_AVG={};GK.forEach(g=>{const fs=FOODS.filter(f=>f.g===g&&f.n);const o={};NK.forEach(k=>o[k]=fs.reduce((a,f)=>a+f.n[k],0)/fs.length);GROUP_AVG[g]=o});
function fn(name){const f=food(name);if(f.n)return f.n;if(GROUP_AVG[f.g])return GROUP_AVG[f.g];const o={};NK.forEach(k=>o[k]=0);return o}
/* 2020 한국인 영양소 섭취기준을 바탕으로 한 하루 참고량(대략값) */
function refIntake(ch){const b=ch&&ch.birth;let age=6;if(b){const [y,m]=b.split('-').map(Number);const n=new Date();age=Math.floor(((n.getFullYear()-y)*12+(n.getMonth()+1-m))/12)}
  const F=ch&&ch.sex==='여';
  if(age<3)return{kcal:900,pro:20,ca:500,fe:6,va:250,vc:40,fib:15,band:'1~2세'};
  if(age<6)return{kcal:1400,pro:25,ca:600,fe:7,va:300,vc:45,fib:20,band:'3~5세'};
  if(age<9)return{kcal:F?1500:1700,pro:F?30:35,ca:700,fe:9,va:F?400:450,vc:50,fib:F?20:25,band:'6~8세'};
  if(age<12)return{kcal:F?1800:2000,pro:F?45:50,ca:800,fe:F?10:11,va:F?550:600,vc:70,fib:25,band:'9~11세'};
  if(age<15)return{kcal:F?2000:2500,pro:F?55:60,ca:F?900:1000,fe:F?16:14,va:F?650:750,vc:90,fib:F?25:30,band:'12~14세'};
  return{kcal:F?2000:2700,pro:F?55:65,ca:F?800:900,fe:14,va:F?650:850,vc:F?95:100,fib:F?25:30,band:'15~18세'}}
function sumNut(items){const o={};NK.forEach(k=>o[k]=0);items.forEach(i=>{if(i.amt<=0)return;const n=fn(i.food);NK.forEach(k=>o[k]+=n[k]*i.amt/100)});return o}
function dayNut(cid,date){const it=[];mealsOf(cid,date,date).forEach(m=>it.push(...m.items));return sumNut(it)}
function avgNut(cid,days){const to=ymd(),from=addDays(to,-(days-1));const ms=mealsOf(cid,from,to);const dset=[...new Set(ms.map(m=>m.date))];const o={};NK.forEach(k=>o[k]=0);
  dset.forEach(d=>{const n=dayNut(cid,d);NK.forEach(k=>o[k]+=n[k])});const c=Math.max(1,dset.length);NK.forEach(k=>o[k]/=c);return{v:o,days:dset.length}}
function pctOf(v,ref,k){return ref[k]?Math.round(v[k]/ref[k]*100):0}
function nutWord(p){return p>=75?['충분해요','#2E8463']:p>=40?['조금 부족','#B08A2E']:['많이 부족','#C0603F']}
function fmtN(v,k){return k==='kcal'||k==='va'||k==='ca'?Math.round(v):Math.round(v*10)/10}
function nutBars(v,ref,opt){opt=opt||{};return `<div class="nbars">${NUTS.map(x=>{const p=pctOf(v,ref,x.k);const [w,c]=nutWord(p);return `<div class="nb"><div class="nl"><span>${x.e}</span><b>${x.n}</b></div><div class="nt"><i style="width:${Math.min(100,p)}%;background:${p>=75?x.c:p>=40?x.c+'CC':'#E7A08F'}"></i>${p>100?'<em>+</em>':''}</div><div class="nv"><b style="color:${c}">${p}%</b>${opt.full?`<small>${fmtN(v[x.k],x.k)}/${ref[x.k]}${x.u}</small>`:''}</div></div>`}).join('')}</div>`}
function lowNuts(v,ref,n){return NUTS.map(x=>({x,p:pctOf(v,ref,x.k)})).filter(o=>o.x.k!=='kcal').sort((a,b)=>a.p-b.p).slice(0,n||2)}
/* 영양소 채우기 후보: ① 이미 잘 먹는 음식 중 많은 것 ② 잘 먹는 음식과 닮은 새 음식 */
function richFoods(ch,k,limit){const ref=refIntake(ch);const safe=(ch.safe||[]).map(food).filter(f=>f.g!=='?');
  const mine=(ch.safe||[]).map(n=>({name:n,v:fn(n)[k]})).filter(o=>o.v/ref[k]>=.06).sort((a,b)=>b.v-a.v).slice(0,3);
  const cand=[];FOODS.forEach(f=>{if(!f.n||blocked(ch,f)||(ch.safe||[]).includes(f.name))return;const r=f.n[k]/ref[k];if(r<.08)return;
    let best=null;safe.forEach(b=>{const same=ATTR.filter(a=>f[a]===b[a]);if(!best||same.length>best.same.length)best={base:b.name,same}});
    const sc=r*12+(best?best.same.length*1.6:0)+senseScore(ch,f);cand.push({f,r,base:best&&best.base,same:best?best.same:[],sc})});
  cand.sort((a,b)=>b.sc-a.sc);return{mine,cand:cand.slice(0,limit||3)}}

/* ---------- 그릇이와 대화 ---------- */
const ALIAS={'밥':'흰쌀밥','쌀밥':'흰쌀밥','공기밥':'흰쌀밥','죽':'흰죽','빵':'식빵','우유':'흰우유','요구르트':'떠먹는요구르트','요거트':'떠먹는요구르트','치즈':'슬라이스치즈','너겟':'치킨너겟','치킨':'치킨너겟','닭':'닭가슴살','계란':'달걀프라이','달걀':'달걀프라이','계란후라이':'달걀프라이','계란프라이':'달걀프라이','계란찜':'달걀찜','계란말이':'달걀말이','김':'구운김','감튀':'감자튀김','감자':'찐감자','고구마':'찐고구마','옥수수':'찐옥수수','당근':'당근스틱','토마토':'방울토마토','시금치':'시금치나물','콩나물':'콩나물무침','호박':'애호박볶음','버섯':'버섯볶음','파스타':'토마토스파게티','스파게티':'토마토스파게티','국수':'잔치국수','떡볶이':'궁중떡볶이','떡':'가래떡','생선':'고등어구이','고등어':'고등어구이','연어':'연어구이','새우':'새우튀김','어묵':'어묵볶음','멸치':'멸치볶음','고기':'불고기','소고기':'소고기구이','돼지고기':'돈가스','미역':'미역국','김치':'백김치','귤':'귤','오렌지':'귤','시리얼':'시리얼','과자':'크래커','쿠키':'크래커','아이스크림':'아이스크림','푸딩':'푸딩','두유':'흰우유'};
const NUTWORD={'칼슘':'ca','철분':'fe','철':'fe','단백질':'pro','비타민a':'va','비타민 a':'va','비타민c':'vc','비타민 c':'vc','섬유':'fib','식이섬유':'fib','칼로리':'kcal','열량':'kcal','에너지':'kcal'};
const STEPWORD=[[7,/(많이|한 그릇|다\s*먹|싹)/],[6,/(조금\s*먹|몇\s*입|두\s*입|삼켰)/],[5,/(한\s*입|입에\s*넣|뱉|씹)/],[4,/(핥|입술|혀)/],[3,/(냄새|킁킁|코)/],[2,/(만졌|만지|집었|손으로|포크로)/],[1,/(봤|보기만|쳐다|구경)/]];
function findFoods(t){const out=[];let s=t.replace(/\s+/g,' ');
  const names=FOODS.map(f=>f.name).concat(Object.keys(ALIAS)).sort((a,b)=>b.length-a.length);
  names.forEach(n=>{let i;while((i=s.indexOf(n))>=0){const real=FMAP[n]?n:ALIAS[n];if(real&&!out.includes(real))out.push(real);s=s.slice(0,i)+' '.repeat(n.length)+s.slice(i+n.length)}});return out}
function findAmt(t){if(/(안\s*먹|거부|손도|입도\s*안|못\s*먹|하나도)/.test(t))return 0;if(/(대부분|거의\s*다)/.test(t))return 75;if(/(반|절반)/.test(t))return 50;if(/(조금|한두\s*입|몇\s*입|남겼)/.test(t))return 25;return 100}
function findSlot(t){for(const s of SLOTS)if(t.includes(s))return s;if(t.includes('아점'))return'점심';const h=new Date().getHours();return h<10?'아침':h<15?'점심':h<20?'저녁':'간식'}
function chatLog(ch){S.chats=S.chats||{};S.chats[ch.id]=S.chats[ch.id]||[];return S.chats[ch.id]}
function botSay(ch,t,k,d){const L=chatLog(ch);L.push({r:'b',t,k:k||'',d:d||null,ts:Date.now()});if(L.length>120)L.splice(0,L.length-120)}
function greetIfNeeded(ch){const L=chatLog(ch);const t=ymd();if(L.some(m=>m.r==='b'&&m.day===t))return;
  const todays=mealsOf(ch.id,t,t);const ref=refIntake(ch);const av=avgNut(ch.id,7);const low=av.days?lowNuts(av.v,ref,2):[];
  const tr=S.trials.find(x=>x.childId===ch.id&&x.status==='진행');
  let msg=`안녕하세요! 오늘도 ${ch.name}의 식탁을 함께 볼게요 🍚`;
  if(!S.meals.some(m=>m.childId===ch.id))msg+=`\n\n먹은 걸 편하게 말로 알려 주세요. 예를 들면 「점심에 밥이랑 너겟 다 먹었어」처럼요. 제가 정리해서 기록해 둘게요.`;
  else if(!todays.length)msg+=`\n\n오늘은 아직 기록이 없어요. 아침이나 점심은 뭐 먹었어요?`;
  else msg+=`\n\n오늘 ${todays.length}끼를 기록했어요.`;
  if(low.length)msg+=`\n최근 7일은 ${low.map(o=>o.x.e+' '+o.x.n).join(', ')}이(가) 가장 비어 있어요.`;
  if(tr)msg+=`\n「${tr.target}」 한입 도전은 어땠는지도 알려 주세요. 「생선까스 만졌어」처럼요.`;
  L.push({r:'b',t:msg,day:t,ts:Date.now(),k:'quick'});save()}
function chatQuick(ch){const tr=S.trials.find(x=>x.childId===ch.id&&x.status==='진행');const low=lowNuts(avgNut(ch.id,7).v,refIntake(ch),1)[0];
  return ['오늘 영양 어때?',low?low.x.n+' 많은 음식 알려줘':'칼슘 많은 음식 알려줘','다음 끼니 뭐 먹일까?',tr?`${tr.target} 만져 봤어`:'새 한입 도전 추천해줘','안 먹어서 속상해']}
function chatSend(txt){const ch=kid();txt=(txt||'').trim();if(!txt)return;const L=chatLog(ch);L.push({r:'u',t:txt,ts:Date.now()});
  try{chatReply(ch,txt)}catch(e){botSay(ch,'앗, 제가 잘 못 알아들었어요. 다시 한 번 말해 줄래요?')}
  save();renderChatBody(true)}
function chatReply(ch,txt){const t=txt.toLowerCase();const ref=refIntake(ch);
  // 1) 한입 도전 단계
  const trials=S.trials.filter(x=>x.childId===ch.id&&x.status!=='성공');
  const tr=trials.find(x=>t.includes(x.target.toLowerCase())||t.includes(x.target.replace(/\(.*\)/,'').trim().toLowerCase()));
  if(tr){for(const [lv,re] of STEPWORD){if(re.test(t)){botSay(ch,`「${tr.target}」 도전을 ${STEPS[lv-1].e} ${STEPS[lv-1].n}(${lv}단계)로 기록할까요?`,'trial',{id:tr.id,lv,note:txt});return}}}
  // 2) 영양소 질문
  const nk=Object.keys(NUTWORD).find(w=>t.replace(/\s/g,'').includes(w.replace(/\s/g,'')));
  if(nk&&!/오늘.*(어때|어떄|얼마)/.test(t)){const k=NUTWORD[nk];const x=NMAP[k];const rf=richFoods(ch,k,4);const av=avgNut(ch.id,7);const p=av.days?pctOf(av.v,ref,k):null;
    botSay(ch,`${x.e} ${x.n} 이야기예요.${p!==null?` 최근 7일 하루 평균은 참고량의 ${p}%(${fmtN(av.v[k],k)}${x.u} / ${ref[k]}${x.u})예요.`:''}${rf.mine.length?`\n\n이미 잘 먹는 음식 중에는 ${rf.mine.map(m=>'「'+m.name+'」').join(', ')}에 ${x.n}이(가) 많아요. 이걸 조금 더 자주 주는 것부터 시작해도 좋아요.`:''}\n\n잘 먹는 음식과 닮은 새 음식도 골라 봤어요.`,'foods',{k,list:rf.cand.map(c=>({name:c.f.name,base:c.base,same:c.same,amt:fmtN(c.f.n[k],k)}))});return}
  // 3) 오늘 영양
  if(/(영양|어때|어떄|얼마나\s*먹|오늘\s*어|균형)/.test(t)&&!findFoods(t).length){const d=ymd();const v=dayNut(ch.id,d);const low=lowNuts(v,ref,2);const ms=mealsOf(ch.id,d,d);
    if(!ms.length){botSay(ch,'오늘은 아직 기록이 없어서 영양을 계산할 수 없어요. 먹은 걸 말로 알려 주면 바로 계산해 드릴게요!');return}
    botSay(ch,`오늘 ${ms.length}끼 기준으로 정리했어요. (${ref.band} 하루 참고량 대비)\n가장 비어 있는 건 ${low.map(o=>o.x.e+' '+o.x.n).join(', ')}이에요. 저녁이나 간식에서 조금만 채워 볼까요?`,'nut',{v,ref});return}
  // 4) 다음 끼니 추천
  if(/(추천|뭐\s*먹|메뉴|뭘\s*먹|먹일까|식단)/.test(t)&&!/도전/.test(t)){const av=avgNut(ch.id,7);const low=lowNuts(av.days?av.v:dayNut(ch.id,ymd()),ref,2);
    const picks=[];low.forEach(o=>{const rf=richFoods(ch,o.x.k,2);if(rf.mine[0]&&!picks.some(p=>p.name===rf.mine[0].name))picks.push({name:rf.mine[0].name,why:o.x.e+' '+o.x.n+'이 많은 잘 먹는 음식'})});
    const base=(ch.safe||[]).find(n=>food(n).g==='G');if(base&&!picks.some(p=>p.name===base))picks.unshift({name:base,why:'든든한 기본'});
    const nw=low[0]?richFoods(ch,low[0].x.k,1).cand[0]:null;
    botSay(ch,`이런 조합은 어때요? 잘 먹는 음식으로 ${low.map(o=>o.x.n).join('·')}을(를) 채우고, 옆에 새 음식 하나를 아주 조금만 곁들이는 거예요.`,'menu',{picks,nw:nw?{name:nw.f.name,base:nw.base}:null});return}
  // 5) 새 도전
  if(/도전/.test(t)&&/(새|추천|만들|시작|뭐)/.test(t)){const safe=ch.safe||[];if(!safe.length){botSay(ch,'먼저 잘 먹는 음식을 알려 주세요. 우리 아이 화면에서 고를 수 있어요.');return}
    const low=lowNuts(avgNut(ch.id,7).v,ref,1)[0];const rf=low?richFoods(ch,low.x.k,3):{cand:[]};
    botSay(ch,`${low?low.x.n+'을(를) 채울 수 있으면서 ':''}잘 먹는 음식과 가장 닮은 후보예요. 하나를 고르면 바로 7단계 도전이 시작돼요.`,'foods',{k:low?low.x.k:'kcal',list:rf.cand.map(c=>({name:c.f.name,base:c.base,same:c.same,amt:low?fmtN(c.f.n[low.x.k],low.x.k):''}))});return}
  // 6) 속상함
  if(/(속상|힘들|안\s*먹어|걱정|짜증|지쳐|포기)/.test(t)&&!findFoods(t).length){botSay(ch,`정말 애쓰고 계세요. 오늘 안 먹었다고 뒤로 간 게 아니에요 🌱\n\n· 먹지 않아도 식탁에 놓인 걸 본 것만으로 1단계예요.\n· 원래 잘 먹는 음식은 꼭 함께 주세요. 배고픔이 걱정되면 그걸로 충분해요.\n· 한 번에 한 가지만, 아주 조금씩.\n\n체중이 줄거나 먹는 음식 가짓수가 계속 줄어든다면 소아청소년과나 영양 전문가와 꼭 상의해 주세요. 상담용 리포트는 「리포트 보여줘」라고 하면 만들어 드려요.`);return}
  // 7) 리포트·도움말
  if(/리포트|보고서|인쇄|pdf/.test(t)){botSay(ch,'상담용 리포트를 열게요. 인쇄하거나 PDF로 저장할 수 있어요.');setTimeout(printReport,400);return}
  if(/(도움|뭐\s*할\s*수|사용법|어떻게)/.test(t)){botSay(ch,'이렇게 말해 보세요 😊\n· 「아침에 빵이랑 우유 다 먹었어」 → 식사 기록\n· 「어제 저녁 너겟 반 먹었어」 → 어제 날짜로 기록\n· 「생선까스 냄새 맡았어」 → 한입 도전 단계 기록\n· 「오늘 영양 어때?」 · 「철분 많은 음식」 · 「다음 끼니 추천」\n· 「새 한입 도전 추천해줘」 · 「리포트 보여줘」');return}
  // 8) 식사 기록
  const foods=findFoods(txt);
  if(foods.length){const amt=findAmt(t);const slot=findSlot(t);const date=/어제/.test(t)?addDays(ymd(),-1):/그제|그저께/.test(t)?addDays(ymd(),-2):ymd();
    const items=foods.map(f=>({food:f,amt}));const v=sumNut(items);
    botSay(ch,`${date===ymd()?'오늘':kDate(date)} ${slot}으로 이렇게 기록할까요? 먹은 양이 다르면 눌러서 바꿀 수 있어요.`,'meal',{date,slot,items,note:txt,v});return}
  botSay(ch,'음, 제가 아는 음식 이름을 찾지 못했어요. 「밥」, 「우유」, 「너겟」처럼 음식 이름을 넣어 말해 주세요. 「도움말」이라고 하면 할 수 있는 걸 알려 드려요.')}
function chatAct(i,act,arg){const ch=kid();const L=chatLog(ch);const m=L[i];if(!m||m.done)return;
  if(m.k==='meal'){if(act==='amt'){const [ix,v]=arg;m.d.items[ix].amt=v;m.d.v=sumNut(m.d.items);save();renderChatBody();return}
    if(act==='no'){m.done='취소했어요';save();renderChatBody();return}
    if(act==='ok'){const eatenBefore=everEaten(ch.id);const firstNew=m.d.items.filter(x=>x.amt>0&&!eatenBefore.has(x.food)&&!(ch.safe||[]).includes(x.food)).map(x=>x.food);
      S.meals.push({id:uid(),childId:ch.id,date:m.d.date,time:new Date().toTimeString().slice(0,5),slot:m.d.slot,items:m.d.items,note:'',photoBefore:null,photoAfter:null});m.done='기록했어요 ⭐';
      const day=dayNut(ch.id,m.d.date);const ref=refIntake(ch);const low=lowNuts(day,ref,1)[0];
      botSay(ch,`기록했어요! 이 끼니로 ${NUTS.filter(x=>x.k!=='kcal').map(x=>({x,p:pctOf(m.d.v,ref,x.k)})).sort((a,b)=>b.p-a.p).slice(0,2).map(o=>o.x.e+' '+o.x.n+' '+o.p+'%').join(', ')}를 채웠어요.${firstNew.length?`\n🌱 「${firstNew.join('」, 「')}」은(는) 처음 먹어 본 음식이에요! 대단해요.`:''}${low?`\n오늘 남은 끼니에서는 ${low.x.e} ${low.x.n}을(를) 조금 채워 보면 좋겠어요.`:''}`);
      const tr=S.trials.find(t=>t.childId===ch.id&&t.status==='진행'&&m.d.items.some(x=>x.food===t.target));if(tr)botSay(ch,`「${tr.target}」은 한입 도전 중인 음식이에요. 오늘은 어디까지 갔는지 「${tr.target} 한 입 먹었어」처럼 알려 주세요.`);
      save();renderChatBody(true);if(firstNew.length)celebrate('새로 먹어 본 음식이 생겼어요!','먹어 본 것만으로도 숲에 새싹이 돋았어요.',firstNew);return}}
  if(m.k==='trial'){if(act==='no'){m.done='취소했어요';save();renderChatBody();return}
    const t=S.trials.find(x=>x.id===m.d.id);if(!t)return;LOGSEL=m.d.lv;m.done=STEPS[m.d.lv-1].n+' 기록 완료';
    const fake=document.createElement('input');fake.id='tnote';fake.value=m.d.note;fake.style.display='none';document.body.appendChild(fake);saveTrialLog(t.id);fake.remove();
    if(t.status==='성공')botSay(ch,`🌳 「${t.target}」이(가) 숲의 나무가 됐어요! 정말 멋져요.`);else botSay(ch,`${STEPS[m.d.lv-1].e} 기록했어요. 다음 걸음은 「${STEPS[Math.min(6,m.d.lv)].n}」이에요. 서두르지 않아도 돼요.`);save();if(TAB==='chat')renderChatBody(true);return}
  if(m.k==='foods'&&act==='trial'){const [name,base]=arg;NT={base:base||(kid().safe||[])[0],dim:'g'};makeTrial(name);botSay(ch,`「${name}」 한입 도전을 만들었어요 🌱 처음에는 「${base}」 옆에 아주 조금만 놓아 주세요.`);TAB='chat';save();render();return}}
function renderMsg(m,i){if(m.r==='u')return `<div class="msg u"><div class="bb">${esc(m.t)}</div></div>`;
  let extra='';const d=m.d;
  if(m.k==='meal'&&d){extra=`<div class="mc">${d.items.map((it,ix)=>`<div class="mrow"><span>${food(it.food).e} <b>${esc(it.food)}</b></span><div class="amts sm">${AMTS.map(([v,l])=>`<button class="${it.amt===v?'on':''}" ${m.done?'disabled':''} onclick="chatAct(${i},'amt',[${ix},${v}])">${l}</button>`).join('')}</div></div>`).join('')}
    <div class="nchips">${NUTS.map(x=>`<span>${x.e} ${fmtN(d.v[x.k],x.k)}${x.u}</span>`).join('')}</div>
    ${m.done?`<div class="done">${m.done}</div>`:`<div class="row" style="margin-top:8px"><button class="btn sm ghost" onclick="chatAct(${i},'no')">아니에요</button><button class="btn sm pri grow" onclick="chatAct(${i},'ok')">✓ 기록하기</button></div>`}</div>`}
  if(m.k==='trial'&&d){extra=m.done?`<div class="done">${m.done}</div>`:`<div class="row" style="margin-top:8px"><button class="btn sm ghost" onclick="chatAct(${i},'no')">아니에요</button><button class="btn sm pri grow" onclick="chatAct(${i},'ok')">✓ 기록하기</button></div>`}
  if(m.k==='nut'&&d){extra=`<div class="mc">${nutBars(d.v,d.ref)}</div>`}
  if(m.k==='foods'&&d){extra=d.list.length?`<div class="mc">${d.list.map(c=>`<div class="mrow"><span>${food(c.name).e} <b>${esc(c.name)}</b>${c.amt!==''?` <small class="muted">${NMAP[d.k].e} ${c.amt}${NMAP[d.k].u}</small>`:''}<br><small class="muted">${c.base?'「'+esc(c.base)+'」와 '+(c.same.filter(a=>a!=='g').map(a=>ANAME[a]).join('·')||'조리')+' 닮음':''}</small></span><button class="btn sm" onclick="chatAct(${i},'trial',['${esc(c.name)}','${esc(c.base||'')}'])">도전으로</button></div>`).join('')}</div>`:''}
  if(m.k==='menu'&&d){extra=`<div class="mc">${d.picks.map(p=>`<div class="mrow"><span>${food(p.name).e} <b>${esc(p.name)}</b><br><small class="muted">${p.why}</small></span></div>`).join('')}${d.nw?`<div class="mrow" style="background:var(--cream);border-radius:12px;padding:8px"><span>🌱 곁들이기: ${food(d.nw.name).e} <b>${esc(d.nw.name)}</b><br><small class="muted">「${esc(d.nw.base)}」와 닮은 새 음식 · 먹지 않아도 괜찮아요</small></span></div>`:''}</div>`}
  return `<div class="msg b"><div class="av">${mascot(34)}</div><div class="bw"><div class="who">그릇이</div><div class="bb">${esc(m.t).replace(/\n/g,'<br>')}${extra}</div></div></div>`}
function vChat(ch){greetIfNeeded(ch);return `<div class="chat"><div class="chatbg"></div><div id="chatBody" class="cbody"></div>
  <div class="cin"><div class="qchips">${chatQuick(ch).map(q=>`<button onclick="chatSend('${esc(q)}')">${esc(q)}</button>`).join('')}</div>
  <form class="row" onsubmit="event.preventDefault();const i=document.getElementById('cmsg');chatSend(i.value);i.value=''">${(window.SpeechRecognition||window.webkitSpeechRecognition)?`<button type="button" class="mic" onclick="voice()" aria-label="말로 입력">🎤</button>`:''}<input id="cmsg" type="text" placeholder="예: 점심에 밥이랑 너겟 반 먹었어" autocomplete="off"><button class="send" aria-label="보내기">↑</button></form></div></div>`}
function renderChatBody(scroll){const b=document.getElementById('chatBody');if(!b){render();return}const L=chatLog(kid());b.innerHTML=L.map(renderMsg).join('');if(scroll!==false)setTimeout(()=>{b.lastElementChild&&b.lastElementChild.scrollIntoView({behavior:'smooth',block:'end'})},30)}
function voice(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return;const r=new R();r.lang='ko-KR';r.interimResults=false;toast('🎤 말씀해 주세요');r.onresult=e=>{const t=e.results[0][0].transcript;chatSend(t)};r.onerror=()=>toast('음성을 알아듣지 못했어요');r.start()}
