(()=>{
const h=(a,b)=>`<h2>${L([a,b])}</h2>`,p=(a,b)=>`<p>${L([a,b])}</p>`;
const bars=(t,te,rows,note='')=>`<div class="c"><h3>${L([t,te])}</h3>${rows.map(([k,ke,v,s])=>`<div class="br"><span>${L([k,ke])}</span><i><b style="width:${v}%"></b></i><em>${s}</em></div>`).join('')}<small>${note}</small></div>`;
const flow=a=>'<div class="fl">'+a.map((x,i)=>`<div><b>${i+1}</b>${L(x)}</div>`).join('')+'</div>';
const faq=a=>a.map(([q,qe,t,te])=>`<details><summary>${L([q,qe])}</summary><p>${L([t,te])}</p></details>`).join('');
const node=(x,y,t,c)=>`<circle cx="${x}" cy="${y}" r="24" fill="${c}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" fill="#101436">${t}</text>`;
const tree=`<div class="c"><h3>${L(['바이너리 조직도 예시','Binary tree example'])}</h3><svg viewBox="0 0 360 230" width="100%" role="img" aria-label="binary tree"><path d="M180 30L90 110L45 190M90 110L135 190M180 30L270 110L225 190M270 110L315 190" fill="none" stroke="#888" stroke-width="2"/>${node(180,30,L(['나','You']),'#f2b134')}${node(90,110,L(['좌','L']),'#2fbf8f')}${node(270,110,L(['우','R']),'#8fa2ff')}${[45,135].map(x=>node(x,190,'PV','#2fbf8f')).join('')}${[225,315].map(x=>node(x,190,'PV','#8fa2ff')).join('')}</svg></div>`;
$('#atomy').insertAdjacentHTML('beforeend',
h('한눈에 보는 사업 흐름','How the business flows')+flow([['회원 가입','Join'],['필요한 제품 구매','Buy what you need'],['PV 누적','PV builds up'],['좌·우 실적 비교','Compare both legs'],['조건 충족 시 수당','Bonus if qualified']])+
tree+
'<div class="grid">'+
bars('등록 회원 중 수당 수령 비율 (2023)','Members who received a bonus (2023)',[['받음','Received',11.7,'11.7%'],['받지 않음','Did not',88.3,'88.3%']],L(['약 294만 명 중 약 34만 명, 첨부 자료 기준','About 340,000 of 2.94 million, per source file']))+
bars('오토 판매사: 한쪽 라인 필요 소비자','Active buyers per leg: auto Sales Master',[['월 10만 PV','100K PV/month',20,'50'],['월 5만 PV','50K PV/month',40,'100'],['월 2만 PV','20K PV/month',100,'250']],L(['한쪽 월 500만 PV 기준. 양쪽은 2배','5,000,000 PV per leg monthly; double for both']))+'</div>'+
h('구조 깊이 이해하기','Understanding the structure')+faq([
['PV란 무엇인가요?','What is PV?','제품마다 정해진 점수 값입니다. 가격과 같은 금액이 아니며, 첨부 자료는 자사 제품의 PV를 판매가의 약 40~50%로 설명합니다. 수당 계산의 기초입니다.','A value assigned to each product, not the price. The source puts it near 40-50% of price for own-brand items. Bonuses are calculated from it.'],
['본인 PV와 그룹 PV의 차이는?','Own PV vs group PV?','본인 PV는 직접 구매해 쌓는 값으로 등급을 정합니다. 그룹 PV는 좌·우 하위 조직의 구매 값으로 점수와 직급 조건에 쓰입니다.','Own PV sets your level. Group PV from both legs counts toward points and ranks.'],
['한쪽만 크면 어떻게 되나요?','What if only one leg grows?','큰 쪽이 아무리 커도 적은 쪽이 기준에 못 미치면 후원수당이 생기지 않습니다. 양쪽의 실제 소비가 필요합니다.','However large one leg is, no support bonus is paid until the weaker leg qualifies.'],
['소비회원과 사업회원은?','Consumers and business builders?','소비회원은 제품 사용이 목적이고, 사업회원은 소개와 교육 활동을 합니다. 가입했다고 소득이 생기지는 않습니다.','Consumers use products; builders also introduce and teach. Signing up alone earns nothing.'],
['나이지리아에서는 무엇이 다른가요?','What differs in Nigeria?','소득에 비해 제품 가격이 부담될 수 있고, 환율이 오르면 구매가 줄 수 있습니다. 소용량 생필품, 픽업 거점, 신뢰 형성이 과제입니다. 한국의 구매 사례를 그대로 적용하면 안 됩니다.','Prices may be high relative to income and exchange rates can cut demand. Small packs, pickup points and trust matter. Korean buying patterns should not be assumed.']]));
$('#pay').insertAdjacentHTML('beforeend',
'<div class="grid">'+
bars('PV 재원 배분 (총 PV 대비)','Share of total PV',[['후원수당','Support',44,'44%'],['직급수당','Rank',20,'20%'],['센터수당','Centre',6,'6%']])+
bars('소실적별 점수','Points by weak leg',[[30,15],[70,30],[150,60],[240,90],[600,150],[2000,250],[5000,300]].map(([v,s])=>{const k=[(v)+'만',(v*10000).toLocaleString()];return[k[0],k[1],s/3,s]}),L(['실적이 약 166배 늘 때 점수는 20배','Volume grows about 166x, points 20x']))+
bars('직급수당 배분율','Rank bonus share',[['세일즈','Sales',100,'10%'],['다이아몬드','Diamond',50,'5%'],['샤론로즈','Sharon Rose',20,'2%'],['스타','Star',12,'1.2%'],['로열','Royal',10,'1%'],['크라운','Crown',5,'0.5%'],['임페리얼','Imperial',3,'0.3%']])+'</div>'+
h('직급 성장 경로','Rank path')+flow([['세일즈','Sales'],['다이아몬드','Diamond'],['샤론로즈','Sharon Rose'],['스타','Star'],['로열','Royal'],['크라운','Crown'],['임페리얼','Imperial']])+
h('계산 사례','Worked examples')+tbl([L(['하루 상황 (PV)|기준|점수','Day (PV)|Base|Points']),'L 30만 / R 30만|30만|15','L 200만 / R 70만|70만|30','L 900만 / R 150만|150만|60'].map((r,i)=>EN&&i?r.replace(/(\d+)만/g,(_,n)=>(n*10000).toLocaleString()):r))+
p('본인 등급이 해당 점수를 받을 수 있다고 가정한 단순 예시입니다. 점수당 금액과 이월 처리는 공식 규정을 확인하세요.','Simplified, assuming your level allows these points. Check official rules for point value and carry-over.'));
document.head.insertAdjacentHTML('beforeend','<style>.br{display:grid;grid-template-columns:90px 1fr 52px;gap:8px;align-items:center;font-size:.85rem;margin:7px 0}.br i{background:#8883;border-radius:6px;height:14px}.br b{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,var(--l),var(--g))}.br em{font-style:normal;text-align:right}.fl{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.fl div{flex:1;min-width:110px;background:var(--card);border-radius:12px;padding:12px;text-align:center}.fl b{display:block;color:var(--g)}svg{max-width:480px;display:block;margin:auto}</style>');
})();
