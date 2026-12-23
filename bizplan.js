/* 사업계획서 구성: 표지, 개요, 시장, 투자, 지역 기여, 장 번호 */
(()=>{
const m=document.getElementById('m'),$id=i=>document.getElementById(i);
const mk=(id,html)=>{const s=document.createElement('section');s.id=id;s.innerHTML=html;m.append(s)};

/* 메뉴 순서: [id, 메뉴(ko), menu(en), 장 번호 | 'A'=부록] */
const ORDER=[['home','표지','Cover'],['summary','사업 개요','Summary',1],['why','비전·철학','Vision',2],['market','시장 분석','Market',3],['africa','지도','Map'],['products','상품','Products',4],['ramen','라면 사업','Ramen',5],['ramen2','라면 심화','Ramen+'],['farm','농장·공장','Farm and plant',6],['net','네트워크','Network',7],['plan','직급·수당','Ranks',8],['invest','투자·자금','Funding',9],['road','추진 일정','Roadmap',10],['rules','위험·법규','Compliance',11],['community','지역 기여','Community',12],['study','보상 방식 비교','Models','A'],['faq','질문답변','FAQ','A'],['lib','참고 자료','References','A'],['contact','연락','Contact']];

$id('home').innerHTML='<div class="cover">'+
`<p class="kicker">${L(['사업계획서 · 2026년 12월','BUSINESS PLAN · DECEMBER 2026'])}</p>`+
`<h1>${L(['아리랑 아프리카','Arirang Africa'])}</h1>`+
P('농장에서 기르고, 공장에서 만들고, 이웃의 손으로 전합니다. 나이지리아와 가나에서 식품 제조와 네트워크 판매를 잇는 지역 상생 사업입니다.','Grown on farms, made in our plant, delivered by neighbours. A community business linking food manufacturing and network selling in Nigeria and Ghana.')+
`<p><a class="btn" href="#summary">${L(['사업 개요 보기','Read the summary'])}</a></p></div>`+
'<div class="grid">'+ORDER.filter(o=>typeof o[3]=='number').map(o=>`<a class="c" style="text-decoration:none;color:inherit" href="#${o[0]}"><small>${L([`제${o[3]}장`,`Chapter ${o[3]}`])}</small><h3>${L([o[1],o[2]])}</h3></a>`).join('')+'</div>'+
NOTE('본 자료는 사업 구상을 설명하는 <b>계획안</b>이며, 투자 권유나 회원 모집이 아닙니다. 법인 설립, 인허가, 법률 검토 전에는 판매·모집·선입금·투자금 접수를 하지 않습니다. 수치는 추정치를 포함하며 변경될 수 있습니다.','This is a <b>proposal</b>, not an offer of securities or a recruitment. No sales, recruiting, deposits or investment are accepted before incorporation, permits and legal review. Figures include estimates and may change.');

mk('summary',H2('사업 개요','Executive summary')+
TB(['항목|내용','사업명|아리랑 아프리카 (Arirang Africa)','사업 내용|라면·농산가공품 제조와 네트워크 마케팅 유통','대상 국가|가나 (시범 사업) → 나이지리아 (주 생산 거점)','핵심 제품|아리랑 라면, 시어·카카오·히비스커스·생강 가공품','수익 원천|최종 소비자에게 판매한 제품 대금','현재 단계|기획 단계 (법인 설립·법률 검토 전)'],['Item|Detail','Name|Arirang Africa','Business|Noodles and farm products, sold through network marketing','Countries|Ghana (pilot), then Nigeria (main plant)','Products|Arirang noodles; shea, cocoa, hibiscus and ginger goods','Revenue|Product sales to end consumers','Stage|Planning (before incorporation and legal review)'])+
H2('해결하려는 과제와 방법','Problems and answers')+
TB(['과제|아리랑의 방법','원료는 많지만 가공이 부족해 부가가치가 밖으로 나감|현지에서 재배·가공·판매','농가의 불안정한 판로와 가격|계약재배와 최저 매입가','청년 일자리 부족|공장·물류·판매·교육 일자리','부담 없는 가격의 간편식 수요|작은 포장, 현지 입맛의 라면'],['Problem|Answer','Raw materials leave unprocessed|Grow, process and sell locally','Unstable farm markets|Contracts and price floors','Youth unemployment|Jobs in plant, logistics, sales and training','Need for affordable food|Small packs, local flavours'])+
H2('단계별 규모 (추정)','Scale by stage (estimate)')+
TB(['공장|연 생산|공장 투자|공장 인원|협력농가','소형|약 3,000만 봉|약 300만~500만 달러|약 60~100명|약 50가구','중형|약 1.15억 봉|약 700만~1,500만 달러|약 250~400명|약 295가구','대형|약 1.5억 봉|약 1,500만~4,500만 달러|산정 예정|약 450가구'],['Plant|Packs a year|Plant capex|Staff|Farm households','Small|30 million|US$3–5m|60–100|about 50','Medium|115 million|US$7–15m|250–400|about 295','Large|150 million|US$15–45m|to be set|about 450'])+
P('투자액은 공개 사례와 자체 추정에 근거하며 농장 조성비와 운전자금은 별도입니다. 설비 견적과 타당성 조사로 확정합니다.','Capex rests on public cases and our estimates, excluding farm development and working capital. Quotes and a feasibility study will confirm it.')+
'<p><button id="print">'+L(['인쇄 · PDF로 저장','Print or save as PDF'])+'</button></p>');

mk('market',H2('시장 분석','Market analysis')+
TB(['구분|나이지리아|가나','인구 (2025)|약 2.4억 명|약 3,500만 명','중위연령|19.4세|21.6세','물가상승률 (2026년 11월)|13.92%|5.4%','강점|큰 소비시장, 원료 생산|비교적 안정된 환경, 모바일 머니, AfCFTA 사무국','주요 위험|환율, 전력, 지역별 치안|시장 규모, 직접판매 전용 법 불명확','역할|주 생산 거점|시범 사업 거점'],['Item|Nigeria|Ghana','Population (2025)|244 million|35 million','Median age|19.4|21.6','Inflation (Nov 2026)|13.92%|5.4%','Strengths|Large market, raw materials|Relative stability, mobile money, AfCFTA seat','Main risks|FX, power, security|Small market, unclear direct-selling law','Role|Main plant|Pilot'])+
H2('라면 시장과 경쟁','Noodle market and competition')+
P('나이지리아의 라면 소비는 2025년 약 31억 식분으로 세계 10위입니다. 이미 강한 브랜드가 있으므로 가격 경쟁만으로는 어렵습니다. 아리랑은 현지 입맛의 제품, 작은 포장, 이웃을 통한 직접 전달로 차별화합니다. 점유율과 가격대는 출시 전 시장 조사로 확인합니다.','Nigeria ate about 3.1 billion servings in 2025, 10th worldwide. Strong brands exist, so we differentiate by local taste, small packs and neighbour delivery. Shares and price points will be surveyed before launch.')+
'<p><a class="btn" href="#d-nigeria">'+L(['나이지리아 상세','Nigeria in detail'])+'</a> <a class="btn" href="#d-ghana">'+L(['가나 상세','Ghana in detail'])+'</a></p>');

mk('invest',H2('투자와 자금 계획','Investment and funding')+
TB(['단계|기간|주요 지출|규모','0 준비|0~6개월|법률 검토, 상표, 시장 조사, 현지 파트너|산정 예정','1 시범|6~18개월|시범 농장 약 30 ha, 시제품, 인허가|산정 예정','2 출시|18~36개월|위탁생산 또는 소형 라인, 픽업 거점|자체 소형 공장 시 약 300만~500만 달러','3 확장|3~5년|공장·농장 확대, 인접국 검토|중형 공장 약 700만~1,500만 달러'],['Stage|Time|Main spending|Size','0 Prepare|0–6 months|Legal, trademark, research, partners|to be set','1 Pilot|6–18 months|30 ha farm, prototypes, permits|to be set','2 Launch|18–36 months|Contract or small line, pickup hubs|US$3–5m if own small plant','3 Expand|3–5 years|Plant and farm growth|US$7–15m medium plant'])+
H2('자금 사용처','Use of funds')+UL('설비와 건물 (생산 라인, 전력, 용수, 창고)/원료·포장재 운전자금/농장 조성과 협력농가 지원/인허가, 법률, 회계, 품질검사/물류 거점과 주문·정산 시스템/환율·지연에 대비한 예비비','Plant and utilities/Working capital/Farms and outgrowers/Permits, legal, audit, testing/Hubs and ordering system/Contingency')+
H2('자금 조달 원칙','Funding principles')+UL('창업 자본과 위탁생산으로 작게 시작합니다/외부 투자는 각국 증권법이 정한 절차로만 받습니다/개발기관의 보조와 융자를 검토합니다/회원이나 소비자에게 지분·확정 수익·선입금을 판매하지 않습니다','Start small with founder capital and contract production/Outside investment only through lawful securities procedures/Explore development finance/No shares, fixed returns or deposits sold to members')+
H2('다음 단계로 가는 기준','Stage gates')+TB(['이동|충족 조건','준비 → 시범|변호사 서면 검토에서 사업 구조가 적법','시범 → 출시|제품 등록 완료, 시식·가격 조사 결과 확인','출시 → 확장|월 판매가 생산능력의 70%를 꾸준히 초과, 손익 검증'],['Gate|Condition','Prepare → Pilot|Written legal opinion that the model is lawful','Pilot → Launch|Products registered; taste and price research done','Launch → Expand|Sales steadily above 70% of capacity; profit verified'])+
NOTE('매출과 손익 전망은 현지 가격 조사와 설비 견적을 마친 뒤 제시합니다. 이 장은 투자 권유가 아닙니다.','Revenue and profit projections will follow price research and equipment quotes. This is not an investment offer.'));

mk('community',H2('지역사회 기여','Community contribution')+
TB(['분야|실천|확인 지표','일자리|현지인 채용과 기술 교육|고용 인원, 현지인 관리자 비율','농업|계약재배, 최저 매입가|참여 가구, 매입량과 매입가','식생활|작은 포장, 영양 강화 검토|제품 가격, 영양 표시','교육|장학과 직업 교육|수혜 인원, 지출 내역','환경|산림 벌채 금지, 폐수·포장재 관리|토지 이용, 처리 실적'],['Area|Action|Measure','Jobs|Local hiring and training|Staff, local managers','Farming|Contracts and price floors|Households, volumes, prices','Food|Small packs, fortification study|Prices, labelling','Education|Scholarships and vocational courses|Beneficiaries, spending','Environment|No deforestation; waste control|Land use, treatment'])+
H2('정부·관계기관에 제안하는 협력','Proposed cooperation with government')+UL('식품·법인 인허가 절차 안내/산업단지 부지와 전력·용수 협의/농업 기술 지도와 협력농가 조직 지원/직업 교육과 청년 고용 프로그램 연계','Guidance on food and company permits/Industrial land, power and water/Extension services and farmer organisation/Vocational and youth employment programmes'));

ORDER.forEach(([i,,,c])=>{const e=$id(i);if(!e)return;m.append(e);
const h=e.querySelector('h2');if(h&&c)h.insertAdjacentHTML('afterbegin',`<span class="ch">${c=='A'?L(['부록','Appendix']):L([`제${c}장`,`Chapter ${c}`])}</span>`)});
const nav=$id('nav');nav.querySelectorAll('a').forEach(a=>a.remove());
nav.insertAdjacentHTML('beforeend',ORDER.map(([i,k,e])=>`<a href="#${i}">${L([k,e])}</a>`).join(''));
$id('print').onclick=()=>print();
})();
