/* 철학 + 직급·수당 (아프리카형) + 카드 상세 내용 */
(()=>{
/* ---- 철학 ---- */
const why=document.getElementById('why');
why.querySelector('h2').insertAdjacentHTML('afterend',
`<p><b>${L(['아리랑은 네트워크 마케팅(다단계 판매) 방식의 사업 브랜드입니다.','Arirang is a business brand built on network marketing (multi-level sales).'])}</b></p>`+
P('아리랑 아프리카는 좋은 생활필수품을 합리적인 가격에 공급하고, 써 본 사람이 이웃에게 알리며, 그 성과를 함께 나누는 네트워크 기업을 지향합니다. 아프리카에 라면공장을 세워 일자리를 만들고 먹거리 문제를 풀어, 지역과 함께 성장하겠습니다.','Arirang Africa aims to be a network company that supplies good daily essentials at fair prices, lets satisfied users introduce them to neighbours, and shares the results. By building a noodle plant in Africa we intend to create jobs, help meet food needs and grow together with local communities.')+
`<blockquote>${L(['함께 만들고, 함께 먹고, 함께 나누고, 함께 일어선다.','Make together, eat together, share together, rise together.'])}</blockquote>`+
'<div class="grid">'+[
['먹거리','Food','배부르고 안전한 한 끼를 누구나 살 수 있는 값에. 공장은 이윤보다 먼저 식탁을 봅니다.','A safe, filling meal at a fair price.'],
['일자리','Work','농부·공장 직원·배달원·판매 회원. 학력과 자본이 없어도 시작할 문을 엽니다.','Farmers, workers, riders and sellers; no capital or degree needed to start.'],
['나눔','Sharing','매출에서 나온 몫을 정해진 비율로 일한 사람과 마을에 돌려주고 장부를 공개합니다.','A fixed share returns to workers and villages, with open books.'],
['공정','Fairness','“우분투(Ubuntu), 당신이 있어 내가 있습니다.” 가나의 상징 “나를 도와주오, 나도 당신을 돕겠소(Boa me na me mmoa wo)”처럼, 남을 성공시킨 사람이 함께 올라갑니다. 늦게 시작해도 정성껏 섬기면 앞설 수 있고, 보상은 머릿수가 아니라 이웃이 실제로 쓰고 다시 찾는 데서 나옵니다.','“Ubuntu: I am because you are.” In the spirit of Ghana’s symbol “Boa me na me mmoa wo” (help me and let me help you), you rise by helping others succeed. A late starter who serves well can lead, and rewards come not from headcount but from neighbours who use the goods and come back.'],
['자립','Self-reliance','원조를 기다리지 않고 현지에서 기르고 만들고 팝니다. 리더와 경영자는 현지인이 되게 합니다.','Grow, make and sell locally; local people become leaders.']
].map(([a,b,c,d])=>`<div class="c"><h3>${L([a,b])}</h3><p>${L([c,d])}</p></div>`).join('')+'</div>');

/* ---- 직급·수당 ---- */
const RANKS=[
['씨앗','Seed','실소비자 5명이 재구매|기본 교육 수료','5 repeat customers; basic training','직급수당 없음 (소매 마진)','Retail margin only','-'],
['새싹','Sprout','팀 실소비자 20명, 재구매율 50%','20 team customers, 50% repeat','새싹 풀 20%','Sprout pool 20%','첫 직급: 판매 장비(가방·우산·보냉함) 대여'],
['나무','Tree','팀 실소비자 60명, 새싹 리더 2명','60 customers, 2 Sprouts','나무 풀 20%','Tree pool 20%','자녀 학용품·교육 바우처'],
['숲','Forest','팀 실소비자 150명, 나무 리더 2명','150 customers, 2 Trees','숲 풀 20%','Forest pool 20%','자전거·삼륜차 구입 지원 (무이자)'],
['마을지기','Village keeper','팀 실소비자 400명, 숲 리더 2명, 픽업 거점 1곳 운영','400 customers, 2 Forests, 1 hub','마을 풀 15% + 거점 수수료','Village pool 15% plus hub fee','태양광 키트·냉장고 지원'],
['추장 리더','Chief leader','팀 실소비자 1,200명, 마을지기 2명, 교육 강사','1,200 customers, 2 Keepers, trainer','지역 풀 15%','Regional pool 15%','장학생 추천권, 해외 연수'],
['아리랑 동반자','Arirang partner','추장 리더 2명 육성, 2년 연속 유지','Develop 2 Chiefs, 2 years','동반자 풀 10%','Partner pool 10%','지역 협동조합 운영위원']];
const planSec=document.getElementById('plan');
planSec.innerHTML=H2('아리랑 직급과 수당 (설계안)','Arirang ranks and pay (proposed)')+
P('아프리카의 계모임(나이지리아 Ajo·Esusu, 가나 Susu)과 마을 공동체, 모바일 결제에 맞춘 7단계입니다. 직급은 “몇 명을 가입시켰나”가 아니라 “몇 명의 실제 소비자를 잘 돌보는가”로 정합니다. 아래 수치는 설계안이며 시범 운영 결과와 법률 검토를 거쳐 확정합니다.','Seven ranks shaped around savings circles, village life and mobile payments. Ranks depend on real customers served, not sign-ups. Figures are proposals, to be fixed after a pilot and legal review.')+
'<div class="grid">'+RANKS.map((r,i)=>`<a class="c rk" href="#d-rank${i}"><h3>${i+1}. ${L([r[0],r[1]])}</h3><p>${L([r[4],r[5]])}</p></a>`).join('')+'</div>'+
H2('매출 100의 배분','Split of 100 in sales')+TB(['몫|비율','제품·공장·물류·운영|55','소매 마진 (직접 판 사람)|10','직급수당 (팀 풀)|20','농가·장학·마을 기금|5','회사 이익·재투자|10'],['Share|%','Product, plant, logistics|55','Retail margin|10','Rank pools|20','Farmer, scholarship, village fund|5','Profit and reinvestment|10'])+
H2('직급수당 계산 예시','Worked example')+
P('한 달 전체 최종소비자 매출이 1억 나이라라면 직급수당 재원은 2,000만 나이라(20%)입니다. 새싹 풀은 그 20%인 400만 나이라이고, 그달 새싹이 400명이면 1인당 1만 나이라입니다. 사람이 많아지면 1인당 금액은 줄어듭니다. 예시는 계산 방식을 보여 줄 뿐 소득 약속이 아닙니다.','If monthly end-customer sales are N100m, rank pools get N20m. The Sprout pool is 20% of that, N4m; with 400 Sprouts each gets N10,000. More people means less each. Illustration only, no income promise.')+
P('각 직급 풀은 그 직급 달성자끼리 나눕니다. 한 사람은 가장 높은 직급의 풀 하나만 받고, 달성자가 없는 풀은 마을 기금으로 적립합니다. 지급 총액은 20%를 넘을 수 없습니다. 거점 수수료는 운영비 55%에서 냅니다.','Each pool is split among that rank. You draw from your highest rank only; unclaimed pools go to the village fund. Payout never exceeds 20%. Hub fees come from the 55% operating share.')+
H2('아프리카에 맞춘 7가지 장치','Seven African adaptations')+TB(['장치|내용','작은 봉지 판매|낱개·5개 묶음으로 하루 벌이 가정도 구매','모바일머니 주 1회 정산|가나 MoMo, 나이지리아 계좌·모바일 지갑','문자(USSD)·WhatsApp 주문|스마트폰이 없어도 참여','계모임형 마을 팀 (10명 안팎)|서로 배우고 돕기. 연대보증·공동 빚은 금지','농부 회원 트랙|원료 납품 농가는 판매를 하지 않아도 품질 가산금','현지어·그림 교육|글이 익숙하지 않아도 이해','건기·우기 보정|농번기에는 직급 유지 판정을 분기 평균으로'],['Device|Detail','Small packs|Singles and five-packs','Weekly mobile payout|MoMo, bank or wallet','USSD and WhatsApp orders|No smartphone needed','Village teams of about 10|No joint debt or guarantees','Farmer track|Quality bonus without selling','Local-language picture training|Low-literacy friendly','Seasonal adjustment|Quarterly averages for rank'])+
H2('지키는 약속','Rules')+UL('가입비 0원, 의무구매 0, 빚내서 사는 것 금지/모집 수당 없음. 보상은 실제 소비자 구매에서만/직급 조건의 자가 소비 인정은 30%까지/14일 환불, 12개월 안 미개봉 제품 90% 환매/직급별 실제 소득과 무소득 비율을 매년 공개/미성년자 회원 가입 금지/종교·정치 모임을 이용한 가입 강요 금지','No fee, quota or borrowing to buy/No recruiting pay/Self-use counts up to 30%/14-day refund, 90% buyback within 12 months/Annual income disclosure including zero earners/No minors/No pressure through religious or political groups')+
NOTE('시작 전에 나이지리아·가나 변호사의 서면 검토와 회계사의 지급 한도 검증이 필요합니다.','Requires written legal review in both countries and accountant verification of payout limits.');

RANKS.forEach((r,i)=>DETAIL['rank'+i]={t:[`${i+1}단계 ${r[0]}`,`Rank ${i+1}: ${r[1]}`],h:()=>
H2('달성 조건','Requirements')+UL(r[2].replace('|','/'),r[3].replaceAll('; ','/'))+
H2('받는 수당','Pay')+P(r[4]+(i?' (직급수당 전체 20% 안에서의 비율) + 직접 판매 소매 마진':''),r[5]+(i?' of the rank budget, plus retail margin':''))+
(i?H2('생활 지원 (기금 여유가 있을 때)','Support (when funds allow)')+P(r[6],'Support in kind; loans are optional and never required.'):'')+
H2('이 단계에서 하는 일','What you do')+P(['소비자 5명에게 정직하게 맛보이고 다시 주문받는 연습을 합니다.','첫 팀원을 돕고 단골 명단과 주문 장부를 관리합니다.','새싹 2명이 스스로 설 수 있게 가르칩니다.','배달 동선과 팀 모임을 조직합니다.','동네 픽업 거점을 운영하고 재고·정산을 투명하게 기록합니다.','현지어 교육 강사가 되고 분쟁과 환불을 책임집니다.','지역 기금 사용을 주민과 함께 결정하고 후계 리더를 키웁니다.'][i],['Serve 5 customers honestly','Help first members and keep order books','Teach two Sprouts','Organise delivery and meetings','Run a pickup hub','Train and handle refunds','Decide fund use with residents'][i])+
NOTE('직급은 소득 보장이 아닙니다. 분기마다 다시 확인하며 조건을 못 채우면 해당 분기 수당은 낮은 직급 기준입니다.','Rank is no income guarantee; reviewed quarterly.')+
'<p><a class="btn" href="#plan">'+L(['직급표 전체','All ranks'])+'</a></p>'});
})();
