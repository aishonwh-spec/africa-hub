let EN=0;try{EN=localStorage.lang=='en'}catch(e){}
const L=x=>x[EN?1:0], li=s=>'<ul>'+s.split('/').map(t=>`<li>${t}</li>`).join('')+'</ul>';
/* [제목, title, 요약, summary, [[소제목, sub, 내용, text]]] */
const A=[
['애터미의 출발과 철학','Origin and philosophy','회사·가치·문화','Company and values',[
['회사','Company','2009년 한국에서 설립/방문판매법에 따른 다단계판매업, 공제조합 가입/생활용품·화장품·건강기능식품 유통','Founded in Korea in 2009/Registered multi-level seller in Korea with mutual-aid coverage/Household goods, cosmetics and health foods'],
['문화','Culture','원칙중심: 법과 회원규정 준수/동반성장: 협력사·회원과 함께 성장/나눔: 사회공헌 실천','Principle: follow law and member rules/Shared growth with suppliers and members/Sharing: social contribution'],
['나이지리아 적용','For Nigeria','진출 전에는 학습과 조사만 진행/현지 법률이 우선','Before launch, study and research only/Local law comes first']]],
['무자본·무유지비','No entry or upkeep fee','가입과 소비의 원리','How joining works',[
['원리','Principle','가입비 없음/월 의무구매 없음/추천 자체에 대한 수당 없음/필요한 제품을 스스로 구매','No joining fee/No monthly quota/No pay for recruiting itself/Buy only what you need'],
['실제 비용','Real costs','제품 구매비, 교통비, 통신비, 모임비는 생길 수 있음/빚내서 구매하거나 재고를 쌓지 않기','Products, travel, data and meetings can cost money/Never borrow to buy or stock up']]],
['바이너리 사업계획','Binary business plan','좌·우 두 라인과 실행 단계','Two legs and action steps',[
['구조','Structure','본인 아래 좌·우 두 라인/단계 제한 없이 구매 PV 누적/수당은 적은 쪽(소실적) 기준/남은 PV는 이월','Left and right legs under you/PV accumulates at any depth/Pay follows the weaker leg/Unused PV carries over'],
['예시','Example','좌 200만 PV, 우 70만 PV라면 기준은 70만 PV/본인 등급이 특약점 이상이면 30점 구간/점수당 금액은 변동','Left 2,000,000 and right 700,000 PV: the base is 700,000/With Special Agency level or higher, this is the 30-point band/Value per point varies'],
['실행 1: 준비 (1~3개월)','Step 1: prepare (months 1-3)','회원규정과 제품 학습/생활비 지출 중 대체할 품목 정리/공식 진출 여부 확인','Learn rules and products/List purchases you could replace/Check official market status'],
['실행 2: 소비 기반 (공식 오픈 후)','Step 2: customers (after launch)','써 본 제품을 정직하게 소개/재구매 고객 기록/한쪽 라인만 키우지 않기','Share honestly what you have used/Track repeat buyers/Support both legs'],
['실행 3: 팀 성장','Step 3: team','본사 세미나와 교육 참여/팀원의 학습 지원/무리한 직급 맞추기 금지','Join company seminars/Help members learn/No forced buying for rank'],
['목표 규모','Target size','세일즈마스터는 보름에 좌·우 각 250만 PV/1인 월 10만 PV 구매라면 좌·우 각 약 50명의 활성 소비자 필요','Sales Master needs 2,500,000 PV per leg per half month/At 100,000 PV per buyer monthly, about 50 active buyers per leg']]],
['원서버','One server','국경 간 PV 연결','PV across borders',[
['작동','How','공식 진출국 회원의 구매 PV가 스폰서 라인에 반영/수당은 소속 국가 통화로 지급','PV from official markets counts in the sponsor line/Paid in the member’s home currency'],
['주의','Limits','미진출국은 소비자 가입만 가능, PV·수당 없음으로 안내/세금·송금 규정 확인','Non-launched countries: consumer sign-up only, no PV or bonus/Check tax and transfer rules']]],
['제품과 유통','Products and supply','대중명품·1품 1사·GSGS','Masstige and sourcing',[
['대표 제품','Products','헤모힘/화장품/치약·칫솔, 세제, 식품','HemoHIM/Cosmetics/Toothpaste, brushes, detergents, food'],
['유통 원칙','Supply','절대품질·절대가격/1품목 1협력사, 대량생산과 현금결제로 원가 절감','Quality and price first/One supplier per item, volume and cash payment to cut cost'],
['GSGS','GSGS','캄보디아 후추, 멕시코 아보카도 오일 등/아프리카 시어버터·카카오·모링가는 제안 단계의 아이디어','Cambodian pepper, Mexican avocado oil/African shea, cocoa and moringa are only ideas'],
['가격 주의','Price check','나이지리아에서는 환율·관세·배송비 때문에 가격이 달라짐/건강식품을 치료제로 광고 금지','Exchange rate, duty and delivery change Nigerian prices/Never claim health foods cure disease']]],
['원칙중심 규정','Rules','금지 행위와 제재','Banned acts',[
['금지','Banned','사재기·구매 강요/라인 변경·회원 빼가기/차명·도용 가입/임의 온라인 재판매/과장 수익·치료 광고/타사 모집','Forced stocking/Line switching or poaching/Fake or borrowed accounts/Unauthorised online resale/Income or cure claims/Recruiting for other firms'],
['제재','Penalties','경고, 수당정지, 자격정지, 제명','Warning, bonus hold, suspension, expulsion']]]];
const P=[
['후원수당 (44%)','Support bonus (44%)','등급별 점수','Points by level',[
['본인 누적 등급','Your level','회원(1만~30만 PV 미만): 최대 5점/에이전트(30만): 15점/특약점(70만): 30점/대리점(150만): 60점/총판(240만): 90~300점','Member (10,000 to under 300,000 PV): 5 max/Agent (300,000): 15/Special Agency (700,000): 30/Dealer (1,500,000): 60/General (2,400,000): 90 to 300'],
['정산','Settlement','일일 마감, 수~화 합산 후 다음 화요일 지급/점수당 금액 = 재원 ÷ 전체 점수로 변동','Daily close, Wed to Tue paid the next Tuesday/Point value = pool ÷ all points'],
['상한','Cap','소실적 5,000만 PV, 300점/재원이 상위에 쏠리는 것을 줄이는 장치','50,000,000 PV weak leg, 300 points/Limits concentration at the top']]],
['직급수당 (20%)','Rank bonus (20%)','7개 직급','Seven ranks',[
['마감','Period','1~15일, 16~말일 두 번. 그 기간 조건 달성자만 지급','Two halves a month; paid only when conditions are met'],
['조건과 배분','Ranks and share','세일즈: 70만 PV+좌우 각 250만 PV, 10%/다이아몬드: 150만+좌우 세일즈 2명, 5%/샤론로즈: 240만+좌우 다이아 2명, 2%/스타: 좌우 샤론로즈 2명, 1.2%/로열: 좌우 스타 2명, 1%/크라운: 좌우 로열 2명, 0.5%/임페리얼: 좌우 크라운 2명, 0.3%','Sales: 700,000 own + 2,500,000 per leg, 10%/Diamond: 1,500,000 + 2 Sales per leg, 5%/Sharon Rose: 2,400,000 + 2 Diamond per leg, 2%/Star: 2 Sharon Rose per leg, 1.2%/Royal: 2 Star per leg, 1%/Crown: 2 Royal per leg, 0.5%/Imperial: 2 Crown per leg, 0.3%']]],
['승급·세미 프로모션','Promotions','일회성·한시 보상','One-off and limited',[
['세미 세일즈마스터','Semi Sales Master','특약점 이상, 보름 소실적 150만 PV/약 20만 원(±20%)/기본 12개월(12회 미만이면 12개월 연장), 최대 12회','Special Agency+, 1,500,000 weak leg per half month/About KRW 200,000 (±20%)/12 months (+12 if under 12 times), max 12 payments'],
['최초 승급 (자료 기준, 원)','First promotion (KRW, per source)','세일즈 50만/다이아 150만/샤론로즈 200만+여행/스타 1,000만+여행/로열 5,000만/크라운 3억/임페리얼 10억','Sales 500K/Diamond 1.5M/Sharon Rose 2M + trip/Star 10M + trip/Royal 50M/Crown 300M/Imperial 1B']]],
['센터수당 (6%)와 주의','Centre fee (6%) and cautions','운영비와 위험','Costs and risk',[
['센터','Centre','소속 회원 PV의 6%/임대료·인건비를 빼면 적자 가능','6% of registered members’ PV/Rent and staff can cause a loss'],
['수입 주의','Income caution','위 금액은 높은 직급 달성 시 사례이며 보장이 아님/2023년 수당 수령 회원 약 11.7%/지역·시점별 규정 확인','Amounts apply only on reaching ranks; nothing is guaranteed/About 11.7% of members received any bonus in 2023/Rules vary by place and time']]]];
document.head.insertAdjacentHTML('beforeend','<style>.k{text-align:left;width:100%}dialog{width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;margin:0;border:0;padding:20px max(20px,calc(50vw - 380px)) 60px;background:var(--bg);color:var(--tx)}dialog form{position:sticky;top:0;text-align:right}body:has(dialog[open]){overflow:hidden}</style>');
document.body.insertAdjacentHTML('beforeend','<dialog id="dg"><form method="dialog"><button id="x"></button></form><div id="db"></div></dialog>');
const K=[...A,...P], grid=(a,o)=>'<div class="grid">'+a.map((c,i)=>`<button class="c k" data-k="${i+o}"><h3>${L(c)} ›</h3><p>${L(c.slice(2))}</p></button>`).join('')+'</div>';
if(EN){
const T={home:['Home','<h1>Why prepare Atomy for Nigeria</h1><div class="warn">As of December 2026 this app treats Nigeria and Ghana as <b>pre-launch</b>. Do not sell, import or recruit until Atomy officially opens there and local permits are confirmed. This is a member-made site, not an official Atomy site.</div>'],
ng:['Nigeria','<h2>Main hub: Nigeria</h2>'+li('About 244 million people (2025 est.), median age about 19, English-speaking/NAFDAC registration required: cosmetics about 3-6 months, supplements 6-12+/Payments: bank transfer, USSD, Paystack, Flutterwave, cash on delivery/Use pickup points where addresses and traffic are difficult/Risks: exchange rate, power, security, scam distrust, affordability')],
gh:['Ghana','<h2>Expansion hub: Ghana</h2>'+li('English-speaking, relatively stable, home of the AfCFTA Secretariat/Ghana FDA registration about 2-6 months; mobile money leads/AfCFTA does not automatically remove duty on Korean goods/Respect greetings and titles; use the right hand or both')],
road:['Roadmap','<h2>Roadmap</h2><p>Atomy announced a Morocco soft launch for October 2026. No Nigeria date is confirmed.</p>'+li('Check official status and rules/Research market and partners/After launch, join and sell only permitted products/Build customers and study groups/Apply for a centre when qualified')],
center:['Centres','<h2>Education centre (Korea rules)</h2>'+li('24 rank achievements in 12 months, no sanctions, local resident/Two Royal Leaders’ recommendations and upline consent/About 60 m², 20+ seats, commercial space/Pre-approval, apply 1st-5th, review, interview')+'<p>Lagos Ikeja centre, 12 Allen Avenue: <b>fictional example, not open</b>.</p><label>Monthly sales (KRW)<input id="sale" type="number" value="100000000"></label><label>Monthly cost (KRW)<input id="cost" type="number" value="2500000"></label><p id="bep"></p>'],
edu:['Education','<h2>Education and scholarship plan</h2>'+li('Preschool: hygiene, nutrition, language/Primary: literacy, numeracy, digital basics/Junior high: skills and character/Senior high: guidance, Korean, scholars/College: IT, beauty, health, trade and jobs/Open selection; no joining or buying required')],
kbiz:['K-Business','<h2>Separate local K-businesses (20%)</h2>'+li('K-Food and K-Cafe, with food permits/K-Convenience store, without unauthorised Atomy resale/K-Travel, with a travel licence; visas not guaranteed')],
faq:['FAQ','<h2>Questions</h2>'+li('Can I earn in Nigeria now? Not on an official basis before launch./Joining fee? None, but other costs exist./Is it a pyramid scheme? It is registered in Korea; that is not approval elsewhere./Can I import and sell? No, not without permits and company authorisation.')],
lib:['Library',LIB.length?LIB.map(([t,u])=>`<p><a class="btn" href="${u}">${t}</a></p>`).join(''):'<h2>Library</h2><p>Links will be added later.</p>'],
contact:['Contact','<h2>Contact</h2><p><a class="btn" href="tel:+855967540424">Call</a> <a class="btn" href="https://t.me/+855967540424">Telegram</a> <a class="btn" href="sms:+855967540424">Text</a></p><p>+855 96 754 0424<br>sonwonhyouck@gmail.com</p><input id="nm" placeholder="Name"><input id="ct" placeholder="Country and contact"><select id="tp"><option>Atomy</option><option>Education</option><option>K-Business</option></select><textarea id="ms" rows="4" placeholder="Message"></textarea><button id="send">Open email app</button>']};
const f=$('#send').onclick;for(const[id,[t,h]]of Object.entries(T)){$('#'+id).innerHTML=h;$(`nav a[href="#${id}"]`).textContent=t}
$('#send').onclick=f;$('nav a[href="#atomy"]').textContent='Atomy';$('nav a[href="#pay"]').textContent='Rewards';$('#mb').textContent='☰ Menu';$('#st').textContent='West Africa Market-Prep Info Hub';document.title='THE INSIDE AFRICA · West Africa Market-Prep Info Hub';document.documentElement.lang='en'}
$('#atomy').innerHTML=`<h2>${L(['애터미란 무엇인가','What is Atomy?'])}</h2><p>${L(['애터미는 생활에 필요한 제품을 회원이 직접 구매하고, 그 소비가 조직 안에서 PV로 쌓이면 조건에 따라 수당을 지급하는 한국의 직접판매 기업입니다. 핵심은 사람을 많이 가입시키는 것이 아니라 실제 소비와 재구매입니다. 아래 카드를 눌러 자세히 보세요.','Atomy is a Korean direct-selling company: members buy everyday products, purchases build PV in the network, and bonuses are paid when conditions are met. What counts is real, repeat consumption, not sign-ups. Tap a card for detail.'])}</p>`+grid(A,0);
$('#pay').innerHTML=`<h2>${L(['보상플랜','Reward plan'])}</h2><p>${L(['회사 총 PV를 기준으로 후원 44%, 직급 20%, 센터 6%를 배분합니다. 법정 한도는 매출액의 35%입니다.','Of total PV: support 44%, rank 20%, centre 6%. The legal limit is 35% of sales.'])}</p>`+grid(P,A.length)+tbl([L(['소실적 PV|점수','Weak-leg PV|Points']),...['300,000|15','700,000|30','1,500,000|60','2,400,000|90','6,000,000|150','20,000,000|250','50,000,000+|300']])+`<label>${L(['일일 소실적(만 PV), 최상위 등급 가정','Daily weak leg (unit: 10,000 PV), top level assumed'])}<input id="pv" type="number" value="150"></label><p id="pr"></p>`;
document.querySelectorAll('.k').forEach(b=>b.onclick=()=>{const c=K[b.dataset.k];$('#x').textContent=L(['닫기 ✕','Close ✕']);$('#db').innerHTML=`<h2>${L(c)}</h2>`+c[4].map(s=>`<div class="c"><h3>${L(s)}</h3>${li(L(s.slice(2)))}</div><br>`).join('');$('#dg').showModal();$('#dg').scrollTop=0});
const out=()=>{calc();if(EN){$('#pr').textContent=$('#pr').textContent.replace('예상 점수: ','Points: ').replace(/점.*$/,' (value varies)');$('#bep').textContent=$('#bep').textContent.replace('월 예상 수지(PV 45% 가정): ','Monthly balance (PV 45% assumed): KRW ').replace('원','')}};
addEventListener('input',out);out();
$('header').insertBefore(Object.assign(document.createElement('button'),{textContent:EN?'한국어':'EN',onclick(){try{localStorage.lang=EN?'':'en';location.reload()}catch(e){}}}),$('#mode'));
