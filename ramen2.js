(()=>{
const T=(a,b)=>L([a,b||a]),H=(a,b)=>`<h2>${T(a,b)}</h2>`,h3=(a,b)=>`<h3>${T(a,b)}</h3>`,W=(a,b)=>`<div class="warn">${T(a,b)}</div>`,
cd=a=>'<div class="grid">'+a.map(([h,he,t,te])=>`<div class="c" data-k="${h}"><h3>${T(h,he)}</h3><p>${T(t,te)}</p></div>`).join('')+'</div>',
A=(h,t)=>`<a class="btn" target="_blank" rel="noopener" href="${h}">${t}</a> `;
const s=document.createElement('section');s.id='ramen2';
s.innerHTML=H('라면 사업 심화 분석','Ramen business: deeper analysis')+
h3('1. 왜 나이지리아에 공장을 짓나','1. Why build in Nigeria')+
cd([['큰 시장','Big market','인구가 약 2.4억 명으로 서아프리카 최대입니다. 수요가 커야 공장 투자를 회수할 수 있습니다.','The largest population in West Africa.'],
['수입 장벽','Import barrier','2016년 미국 농무부 보고서는 면·파스타·국수 완제품의 수입이 금지돼 있다고 기록했습니다. 완제품을 수출할 수 없어 현지 생산이 필요하지만, 지금도 같은지 반드시 확인해야 합니다.','A 2016 USDA report said imports of noodles were banned; confirm the current rule.'],
['원료 기반','Raw materials','카사바 생산 세계 1위(약 5,900만 t), 팜유·참깨 대형 생산국입니다.','World No.1 in cassava; major palm oil and sesame producer.'],
['밀 공급망','Wheat chain','연 약 600만 t(2022/23 추정)의 밀을 수입하고 라고스 항구 인근 제분소가 납품합니다.','About 6 million t of wheat imported; mills near Lagos ports.'],
['한계','Limits','환율, 정전, 치안, 그리고 제분소 대기업이 이미 라면을 만든다는 경쟁이 큽니다. 밀 수입 관세는 5%에 부담금 15%입니다.','FX, power cuts, security, and millers already make noodles; wheat duty is 5% plus 15% levy.']])+
W('결론: 최종 공장은 나이지리아가 맞고, 첫 시험 공장은 안정적인 가나(테마)에서 시작해 나이지리아로 넓히는 순서가 위험이 적습니다.','Conclusion: the main plant belongs in Nigeria, but a pilot in stable Ghana (Tema) then Nigeria carries less risk.')+
h3('2. 동아프리카 밀가루 수송의 어려움','2. Difficulties moving East African flour')+
cd([['자체 부족','Own shortage','케냐는 밀의 약 86%, 탄자니아는 90% 이상을 수입합니다. 에티오피아만 약 82%를 자급해 수출할 여유가 작습니다.','Kenya imports about 86% and Tanzania over 90% of its wheat.'],
['거리와 경로','Distance','동아프리카에서 서아프리카까지 수천 km이고 두 지역을 잇는 효율적인 육상 회랑이 부족해 대부분 해로로 돌아갑니다. 지리 여건을 바탕으로 한 검토 의견입니다.','Thousands of km with no efficient overland corridor (our assessment).'],
['국경과 단속','Borders','북부 회랑의 말라바 국경은 통관에 중앙값 6시간이 걸리고, 계량소 지연과 비공식 비용이 보고됐습니다.','Malaba border clearance median six hours; weighbridge delays.'],
['관세와 원산지','Tariff','동아프리카공동체는 밀에 35% 공통관세가 있고 원산지 분쟁이 있었습니다.','EAC 35% common tariff and origin disputes.'],
['제품 특성','Product','밀가루는 습기·벌레에 약해 장거리 보관이 어렵고 정전 속 창고 비용이 듭니다.','Flour spoils from moisture and pests on long hauls.']])+
`<p>${T('결론: 동아프리카산 밀가루는 찾지 않고, 라고스나 테마 항구 인근 제분소의 수입 밀가루나 밀을 사는 편이 쌉니다.','Conclusion: buy from mills near Lagos or Tema rather than East Africa.')}</p>`+
h3('3. 밀과 카사바 배합 기준','3. Wheat-cassava blend')+
tbl(['카사바 비율|현실성|조치','0%|기준|한국식 맛 라인에 사용','10%|시작점, 품질 변화 적음|나이지리아 정책도 10%에서 시작','15~20%|시험 필요|변성 카사바 전분과 글루텐·알칼리염 등 보강','30~40%|비권장|정부 목표지만 제분업계는 반죽 품질 문제로 반대, 보강제 수입 필요'])+
tbl(['카사바 가격 ÷ 밀가루 가격|10% 혼합 절감률|20% 혼합 절감률','0.8|2%|4%','1.0|0%|0%','1.2|-2% (손해)|-4% (손해)'])+
W('절감률 = 배합률 × (1 − 가격비). 2006년에는 카사바 가루가 밀가루보다 비쌌습니다. 현재 가격을 조사하기 전에는 원가 절감을 약속할 수 없습니다.','Saving = blend × (1 − price ratio). In 2006 cassava flour cost more than wheat flour; check current prices.')+
cd([['권고 제품','Recommendation','두 라인으로 갑니다. 대중용은 카사바 10~20%와 현지 맛으로 낮은 가격을, 프리미엄은 밀 100%와 한국식 맛으로 갑니다.','Two lines: mass-market blended local flavours, and premium Korean-style wheat-only.'],['시험 순서','Test steps','0%, 10%, 15%, 20% 순으로 끊김·불음·식감·보관 시험을 통과한 비율만 올립니다.','Raise the blend only after breakage, texture and shelf tests pass.']])+
h3('4. 공장 규모별 필요 작물','4. Crops needed by plant size')+
tbl(['작물|소형 (3,000만 봉)|중형 (1.15억 봉)|대형 (1.5억 봉)','팜 (성숙기)|약 145 ha|약 550 ha|약 725 ha','카사바 (20% 혼합)|약 100 ha|약 375 ha|약 490 ha','참깨·생강·고추 등 양념|약 10~20 ha|약 40~80 ha|약 50~100 ha','합계|약 260~270 ha|약 970~1,000 ha|약 1,270~1,320 ha','직영 농장 비중|60%|40%|30%'])+
`<p><small>${T('가정: 카사바 생뿌리 3.5 t이 가루 1 t, 수확 15 t/ha (전국 평균은 약 6~14 t/ha), 팜 성숙기 3 t/ha. 양념 면적은 대략 추정입니다. 팜은 수확까지 수년이 걸립니다.','Assumes 3.5 t fresh root per t flour, 15 t/ha cassava (national average about 6-14), mature palm 3 t/ha; spice area is rough.')}</small></p>`+
h3('5. 협력농가 비중','5. Contract-farmer share')+
tbl(['규모|직영|협력농가|이유','소형|60%|40%|직영으로 품질을 만들고 협력농가와 관계를 쌓습니다','중형|40%|60%|직영은 시범과 기준 역할, 규모는 협력농가','대형|30%|70%|토지 위험을 줄이고 지역 소득을 넓힙니다'])+
cd([['계약 조건','Terms','최저 매입가, 종자·비료 선지원과 수확 후 정산, 품질 가산, 분쟁 해결 절차를 서면으로 정합니다.','Price floor, inputs advanced, quality bonus, dispute process in writing.'],['규모 환산','Scale','협력농가 평균 2 ha로 가정하면 소형 약 50가구, 중형 약 295가구, 대형 약 450가구입니다.','At 2 ha each: about 50, 295 and 450 households.']])+
h3('6. 아리랑 네트워크를 통한 주민 혜택','6. Direct benefits to residents')+
cd([['농가 소득','Farmers','최저 매입가와 고정 판로로 가격 하락 위험이 줄고, 투입재 지원으로 수확이 오를 수 있습니다.','Price floors and fixed buyers cut risk.'],['일자리','Jobs','공장 인원은 소형 약 60~100명, 중형 약 250~400명으로 추정합니다. 직영 농장 일손은 면적과 기계화에 따라 수백 명 수준입니다.','Factory jobs estimated 60-100 (small), 250-400 (medium); farm labour in the hundreds.'],['소비자','Consumers','작은 봉지와 낮은 가격, 비타민 강화 옵션으로 영양을 높일 수 있습니다.','Small packs, low price, fortification option.'],['판매 회원','Sellers','구매액 100당 소매 마진 최대 10, 직급수당 20, 농가·장학 기금 5입니다. 라면은 마진이 작아 시어·카카오·차와 함께 팔아야 소득이 의미가 있습니다.','Per 100 of sales: up to 10 retail margin, 20 team bonus, 5 fund; ramen margin is thin so bundle products.'],['지역 기금','Fund','기금으로 농업·식품 교육과 장학금을 운영합니다.','Fund finances agri-food training and scholarships.']])+
W('일자리와 가구 수는 가정에서 나온 추정입니다. 대다수 판매 회원이 큰 소득을 얻지 못할 수 있으니 회사는 소득을 약속하지 않습니다.','Job and household counts are assumptions. Most sellers may earn little; the company promises no income.')+
'<p>'+A('https://world-grain.com/articles/13288-revamping-east-africas-grain-trade','East Africa grain')+A('https://docs.wfp.org/api/documents/WFP-0000151887/download/','WFP wheat')+A('https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Grain+and+Feed+Update_Lagos_Nigeria_NI2022-0008.pdf','USDA Nigeria 2022')+A('https://apps.fas.usda.gov/newgainapi/api/report/downloadreportbyfilename?filename=Grain+and+Feed+Annual_Lagos_Nigeria_4-21-2016.pdf','USDA Nigeria 2016')+A('https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Annual_Lagos_Nigeria_05-02-2006.pdf','USDA 2006')+'</p>';
document.getElementById('ramen').after(s);
const a=document.createElement('a');a.href='#ramen2';a.textContent=T('라면 심화','Ramen+');document.querySelector('nav a[href="#ramen"]').after(a);
})();
