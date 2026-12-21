(()=>{
/* [이름, name, 본인PV, 좌우 조건, legs, 배분율, 승급보상, reward] */
const R=[
['세일즈 마스터','Sales Master','70만 PV (특약점)','좌·우 각 250만 PV (보름)','2,500,000 PV per leg per half month','10%','50만 원','KRW 500K'],
['다이아몬드 마스터','Diamond Master','150만 PV (대리점)','좌·우 각 세일즈마스터 2명','2 Sales Masters per leg','5%','150만 원','KRW 1.5M'],
['샤론로즈 마스터','Sharon Rose Master','240만 PV (총판)','좌·우 각 다이아몬드 2명','2 Diamonds per leg','2%','200만 원+여행','KRW 2M + trip'],
['스타 마스터','Star Master','240만 PV (총판)','좌·우 각 샤론로즈 2명','2 Sharon Roses per leg','1.2%','1,000만 원+여행','KRW 10M + trip'],
['로열 마스터','Royal Master','240만 PV (총판)','좌·우 각 스타 2명','2 Stars per leg','1%','5,000만 원 외','KRW 50M and more'],
['크라운 마스터','Crown Master','240만 PV (총판)','좌·우 각 로열 2명','2 Royals per leg','0.5%','3억 원 외','KRW 300M and more'],
['임페리얼 마스터','Imperial Master','240만 PV (총판)','좌·우 각 크라운 2명','2 Crowns per leg','0.3%','10억 원 외','KRW 1B and more']];
const own=['700,000','1,500,000','2,400,000'];
document.querySelectorAll('#pay .fl div').forEach((d,i)=>{const r=R[i];d.tabIndex=0;d.setAttribute('role','button');d.style.cursor='pointer';d.insertAdjacentHTML('beforeend',' ›');
d.onkeydown=e=>{if(e.key=='Enter')d.click()};
d.onclick=()=>{$('#x').textContent=L(['닫기 ✕','Close ✕']);
$('#db').innerHTML=`<h2>${L(r)}</h2>`+tbl([
L(['항목|내용','Item|Detail']),
L(['본인 누적 PV','Own PV'])+'|'+L([r[2],own[Math.min(i,2)]]),
L(['달성 조건','Condition'])+'|'+L([r[3],r[4]]),
L(['직급수당 재원 (총 PV 대비)','Rank pool (of total PV)'])+'|'+r[5],
L(['최초 승급 보상 (자료 기준)','First-time reward (per source)'])+'|'+L([r[6],r[7]])])+
`<h3>${L(['유지하려면','To keep earning'])}</h3>`+li(L([
'한 번 달성한 직급 명칭은 유지되지만 직급수당은 그 보름의 조건을 충족해야 지급/마감은 1~15일, 16일~말일'+(i==0?'/소실적이 30만 PV 이상이면 본인 구매 PV를 합산 가능':'')+(i>=3?'/스타 이상 승급은 이전 직급 3회 이상 유지 후 4회째부터':''),
'The title stays, but rank bonus needs the conditions met in that half month/Periods are 1st-15th and 16th-end'+(i==0?'/With 300,000+ PV on the weak leg, own purchases may be added':'')+(i>=3?'/From Star up, promotion comes on the 4th time after holding the previous rank 3 times':'')]))+
`<h3>${L(['챙겨야 할 자료','Records to keep'])}</h3>`+li(L(['마감별 본인 PV와 좌·우 PV 내역/하위 직급자 명단과 달성 기간/실제 재구매 고객 수/수당 명세와 사업 지출 기록/최신 회원규정과 공지','Own and left/right PV per period/Downline rank holders and dates/Number of repeat buyers/Bonus statements and expenses/Latest rules and notices']))+
`<div class="warn">${L(['첨부 문서 기준입니다. 상위 직급의 유지 판정 방식은 애터미 공식 규정으로 확인하세요.','Based on the source files. Confirm how higher ranks are assessed in official Atomy rules.'])}</div>`;
$('#dg').showModal();$('#dg').scrollTop=0}});
const sec=(t,a)=>`<h3>${L(t)}</h3><div class="grid">`+a.map(([k,ke,v,ve])=>`<div class="c"><h3>${L([k,ke])}</h3><p>${L([v,ve])}</p></div>`).join('')+'</div>';
const s=document.createElement('section');s.id='why';
s.innerHTML=`<h2>${L(['왜 아프리카인가: 이유, 비전, 문제','Why Africa: reasons, vision, problems'])}</h2><p>${L(['아래는 진출을 지지하는 측의 논리입니다. 문제와 반론도 함께 읽어 주세요.','These are the arguments of those who favour entry. Read the problems and objections too.'])}</p>`+
sec(['진출해야 한다는 이유','The case for entry'],[
['젊은 시장','Young market','인구가 빠르게 늘고 청년이 많아 장기 생활용품 수요를 기대할 수 있습니다.','A fast-growing, young population suggests long-term demand for daily goods.'],
['낮은 가입 장벽','Low entry barrier','가입비가 없어 소비자로 먼저 경험할 수 있습니다. 구매 비용은 듭니다.','No joining fee lets people try as consumers, though products cost money.'],
['공동체 문화','Community ties','가족·교회·지역 모임을 통한 입소문과 교육이 강점이 될 수 있습니다.','Family, church and local groups can support word of mouth and learning.'],
['상호 교역','Two-way trade','시어버터·카카오·모링가를 GSGS로 수출하는 길을 제안할 수 있습니다.','Shea, cocoa and moringa could be proposed for global sourcing.'],
['대륙 확장','Continental base','모로코에 이어 서아프리카를 연구할 이유가 됩니다. AfCFTA는 역내 교역의 기반입니다.','After Morocco, West Africa merits study; AfCFTA supports intra-African trade.']])+
sec(['비전 (제안)','Vision (proposed)'],[
['1단계: 신뢰','1: Trust','법을 지키며 정확한 정보를 제공합니다.','Give accurate information within the law.'],
['2단계: 소비 기반','2: Customers','현지 소득에 맞는 생필품과 픽업 거점을 만듭니다.','Affordable essentials and pickup points.'],
['3단계: 사람과 지역','3: People','교육·장학과 현지 리더 양성, 현지 제품의 세계 판매를 지향합니다.','Scholarships, local leaders and local products sold worldwide.']])+
sec(['문제와 대응','Problems and responses'],[
['공식 진출과 인허가','Legal entry','나이지리아 일정 미확인. 대응: 오픈 전 판매·모집을 하지 않습니다.','No Nigeria date confirmed. Response: no sales or recruiting before launch.'],
['가격과 환율','Price and currency','소득 대비 비싸고 환율이 흔들립니다. 대응: 가격 조사 후 소용량 생필품 건의.','Costly relative to income. Response: price research and propose small packs.'],
['물류·결제·전력','Logistics','주소, 교통, 결제 신뢰가 약합니다. 대응: 픽업, 모바일·계좌 결제.','Weak addresses and payment trust. Response: pickup and local payments.'],
['사기와 불신','Scams and distrust','다단계를 사칭한 폰지 사기가 있습니다. 대응: 수익 보장·선입금 금지.','Ponzi schemes mimic network selling. Response: no income promises or deposits.'],
['수입의 한계','Limited income','대다수 회원은 수당을 받지 못할 수 있고, 일자리를 대신한다고 말할 수 없습니다.','Most members may receive no bonus; it is no substitute for a job.'],
['반론','Objection','구매력이 낮은 곳에서 수입품 다단계는 가계 부담이 될 수 있다는 비판이 있을 수 있습니다. 가격 검증이 선행돼야 합니다.','Critics may argue imported multi-level products burden poor households. Prices must be tested first.']]);
$('#home').after(s);
const a=document.createElement('a');a.href='#why';a.textContent=L(['왜 아프리카','Why Africa']);$('nav a[href="#home"]').after(a);
})();
