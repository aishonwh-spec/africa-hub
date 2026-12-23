/* 모든 카드를 눌러 상세 화면으로. [제목, 설명(| 로 항목 구분), 영어 요약] */
(()=>{
const C=[
['네트워크 판매','쓰던 생활비의 일부를 아리랑 제품에 쓰고, 써 본 것을 이웃에게 소개하는 방식입니다|광고비와 중간 유통 단계를 줄여 생긴 몫을 소매 마진과 직급수당으로 돌려줍니다|예: 판매 회원이 라면 5개 묶음을 이웃에게 팔면 소매 마진을 받고, 팀의 실소비가 늘면 직급수당 풀에 참여합니다|사람을 가입시키는 것만으로는 수당이 없습니다. 재고를 떠안지 않습니다','Spending shifts to Arirang goods; savings on advertising and middlemen return to sellers and teams. Recruiting alone pays nothing.'],
['특산물 상품','나이지리아: 카카오·캐슈·참깨·생강·히비스커스|가나: 카카오·시어·캐슈·팜·파인애플|라면은 마진이 작으므로 차, 코코아, 시어 크림, 참기름을 함께 팔아 판매자 소득을 보탭니다|원료 구매 → 가공 → 품질검사 → FDA·NAFDAC 등록 → 판매 순서로 한 품목씩 늘립니다|첫 후보: 히비스커스 차, 구운 캐슈, 생강차 (설비가 단순함)','Cocoa, shea, cashew, sesame, ginger and hibiscus; bundle with noodles and add one registered product at a time.'],
['아리랑 라면','두 라인: 대중용(현지 맛, 카사바 혼합 시험)과 프리미엄(밀 100%, 한국식 맛)|가나에서 시험 생산 후 나이지리아 본공장을 검토합니다|나이지리아에는 강한 기존 브랜드가 있으므로 맛·작은 포장·동네 배달로 승부합니다|순서: 맛 조사 → 시제품 → 허가 → 위탁생산 → 자체 공장','Mass-market local flavours and premium Korean style; pilot in Ghana, then Nigeria.'],
['공정 플랜','매출 100 중 직급수당 20, 소매 마진 10, 마을 기금 5가 설계안입니다|직급은 실제 소비자 수와 재구매율로 정합니다|가입비·의무구매 없음, 환불과 환매 보장|자세한 7단계는 직급·수당 메뉴에 있습니다','Draft: 20 rank pool, 10 retail, 5 village fund per 100 of sales.'],
['이름','아리랑은 네트워크 마케팅(다단계 판매) 방식의 사업 브랜드입니다|한국 민요 아리랑처럼 어려운 고개를 함께 넘는다는 뜻을 담습니다|아프리카와 한국이 함께 부를 수 있는 이름을 지향합니다|출범 전에 상표 조사와 등록을 마칩니다','Arirang means crossing hard hills together. Trademark search and registration come first.'],
['농장에서 식탁까지','1단계 농장: 협력농가가 팜·카사바·참깨·생강을 기릅니다|2단계 수매: 최저 매입가와 품질 기준을 미리 정합니다|3단계 공장: 착유·분말·스프·제면|4단계 판매: 네트워크 회원과 동네 가게를 통해 식탁으로|효과: 중간 비용을 줄이고 마을에 일이 남습니다. 단, 밀가루는 수입에 의존합니다','Farm, fixed-price buying, processing, then network sales. Wheat is still imported.'],
['토지','나이지리아: 토지이용법에 따라 주 정부가 관리하므로 점유권 증명(C of O)을 확인합니다|가나: 전통 토지가 많아 족장·가문 동의와 토지위원회 등록이 필요합니다|계약 전 측량, 중복 매매 확인, 주민 설명회를 합니다|처음에는 사들이기보다 임차와 계약재배가 위험이 적습니다','Check title and customary consent; prefer leases and outgrowing at first.'],
['주민 참여','마을 설명회를 현지어로 열고 반대할 권리를 보장합니다|여성·청년 대표가 결정에 참여합니다|강제 이주 금지, 농민이 먹을 작물 밭은 남깁니다|불만 접수 전화와 처리 기한을 정합니다','Local-language consultation, right to refuse, women and youth included, grievance line.'],
['지속가능','산림을 베어 팜을 심지 않습니다|팜 사이에 콩·채소를 함께 심어 초기 수입을 만듭니다|팜 착유 찌꺼기는 연료·퇴비로 씁니다|폐수 처리와 포장 쓰레기 수거를 공장 계획에 넣습니다','No deforestation, intercropping, reuse residues, treat wastewater.'],
['자금','농장 지분, 확정 수익, 코인, 선입금을 팔지 않습니다|초기 자금 후보: 창업자 자본, 정식 투자자(법에 맞는 절차), 개발기관 보조·대출, 위탁생산으로 작게 시작|회원의 구매 대금은 제품 값이며 투자가 아닙니다|증권법 위반은 형사처벌 대상이 될 수 있습니다','No shares, fixed returns or deposits from members.'],
['시장','나이지리아 라면 소비는 2025년 약 31억 식분으로 세계 10위입니다 (WINA 자료 인용)|기존 브랜드의 가격·용량·맛을 동네 가게에서 직접 조사합니다|첫 고객: 학생, 직장인, 도시 가정, 노점 조리상|목표 가격은 조사 뒤에 정합니다','Nigeria about 3.1bn servings in 2025; survey prices and tastes first.'],
['제품 라인','얼큰 국물 (한국식, 페퍼 수프 취향과 연결)|졸로프·수야·에구시 볶음면|가나 시토 매운맛|할랄 인증, 채식 스프|처음에는 두세 가지만 출시하고 반응을 보고 늘립니다','Start with two or three flavours.'],
['원료','85g 봉지 기준 밀가루 약 82%, 팜유 약 17%를 가정합니다|팜유·생강·고추·참깨는 현지 협력농가에서 조달합니다|팜이 자라는 동안에는 팜유를 구매합니다|밀가루는 라고스·테마 항 인근 제분소에서 삽니다','Local oil and spices; flour from port mills.'],
['허가','나이지리아: CAC 법인 등록, NAFDAC 제품·시설 등록|가나: 법인 등록, 가나 FDA 제품·시설 등록, 외국인 투자(GIPC) 확인|라벨: 성분, 알레르기(밀·대두), 제조일, 유효기간|할랄 인증과 표준기관 인증도 준비합니다','CAC, NAFDAC, Ghana FDA, GIPC, labelling and halal.'],
['권고','1. 한국·현지 위탁생산으로 맛 시험|2. 팔리는 양이 확인되면 소형 라인|3. 월 판매가 생산능력의 70%를 꾸준히 넘으면 증설 검토|시험 결과가 나쁘면 멈추는 기준도 미리 정합니다','Test by contract production, scale only on proven sales.'],
['입지','가나 테마, 나이지리아 라고스·오군 주 산업단지를 후보로 봅니다|확인 항목: 전력, 용수, 항만 거리, 도로, 치안, 인력|발전기·보일러·정수 설비 비용을 반드시 넣습니다|현장 방문과 최소 두 곳의 견적 비교를 합니다','Tema or Lagos/Ogun zones; budget for power and water.'],
['농장 연결','소형 공장은 팜 약 145 ha와 카사바 약 100 ha를 추정합니다|팜은 첫 수확까지 3~4년 정도 걸립니다|수확 전에는 카사바·생강·참깨로 협력농가 관계를 만듭니다|수확량은 지역 시험 재배로 다시 계산합니다','About 145 ha palm for a small plant; palms take years.'],
['가입과 구매','가입비 0, 연회비 0, 의무구매 0|스타터 키트 강매 없음|신분 확인 후 성인만 가입|언제든 탈퇴할 수 있고 미개봉 제품은 환매합니다','Free to join, no quota, adults only.'],
['모집 수당 없음','새 회원이 가입만 하면 누구에게도 돈이 가지 않습니다|수당은 최종 소비자가 제품을 산 금액에서만 계산합니다|자가 소비는 직급 조건의 30%까지만 인정합니다|실소비자 확인은 전화번호·주문기록 표본 조사로 합니다','Pay comes only from end-customer purchases.'],
['환불·환매','14일 이내 환불|12개월 이내 미개봉 제품은 구매가의 90% 환매|유통기한이 지난 식품은 조건을 따로 안내합니다|환불 요청은 모바일머니로 처리하고 기록을 남깁니다','14-day refund, 90% buyback.'],
['투명성','직급별 인원, 평균·중간 소득, 소득이 0인 비율을 매년 공개합니다|비용(교통·통신)을 빼면 손해일 수 있음을 알립니다|과장된 차·돈뭉치 자랑 광고를 금지합니다|교육을 마치기 전에는 소득 이야기를 할 수 없습니다','Publish incomes including zero earners.'],
['상한','한 사람이 재원을 독차지하지 않도록 월 지급 상한을 둡니다|상한 금액은 시험 운영 자료로 정합니다|상한 초과분은 마을 기금으로 보냅니다|규칙 변경은 사전 공지 후 적용합니다','Monthly cap set after pilot; excess goes to village fund.'],
['검증','변호사: 다단계·피라미드·증권·소비자법 검토|회계사: 최악의 경우에도 지급률이 한도를 넘지 않는지 모의 계산|식품 전문가: 안전과 라벨 검토|검토 결과가 부정적이면 시작하지 않습니다','Legal, accounting and food review before launch.'],
['장학·교육','매출의 5% 기금(농가·장학) 일부를 사용합니다|식품가공, 농업, 회계, 위생 교육|장학생 선발은 가입·구매 여부와 무관합니다|선발 기준과 지출 내역을 공개합니다','Courses and scholarships without purchase conditions.'],
['K-비즈니스','K-라면 시식 카페로 맛 반응을 조사합니다|한식 조리 교실과 영상 콘텐츠로 홍보합니다|식품 영업 허가를 따로 받습니다|네트워크 회원에게 창업 투자를 권하지 않습니다','Separate licensed tasting cafes.'],
['일이 생기는 곳','농가: 원료 판매 대금|공장: 생산·품질·정비 급여|물류: 배달원·삼륜차 기사 운송비|픽업 거점: 처리 수수료|판매 회원: 소매 마진과 직급수당|교육: 강사 수당','Farmers, factory, logistics, hubs, sellers and trainers.'],
['소비의 균형','필요한 만큼만 사고 재고를 쌓지 않습니다|월 구매가 비정상적으로 큰 회원은 상담합니다|빚을 내서 사는 것을 금지합니다|가격은 시장 가격과 비교해 공개합니다','No stockpiling or borrowing to buy.'],
['지역 순환','원료·임금·수당을 현지 통화로 지급합니다|그 돈이 다시 동네 가게와 제품 소비로 돕니다|마을 기금 사용처를 주민이 함께 정합니다|외환이 필요한 것은 설비와 밀 수입이므로 환율 위험을 따로 관리합니다','Local currency keeps money circulating.'],
['이진형의 문제','좌우 중 작은 쪽을 기준으로 해 한쪽만 커지면 수당이 적습니다|직급을 맞추려 직접 많이 사는 유혹이 생길 수 있습니다|교육센터 비용이 리더에게 부담이 될 수 있습니다|아리랑은 좌우 균형 조건을 두지 않습니다','No weaker-leg condition in Arirang.'],
['단계 독립형의 문제','하위 팀이 독립하면 내 실적에서 빠져 새 팀을 계속 만들어야 합니다|매월 초기화는 막판 사재기를 부를 수 있습니다|초보자가 첫 수당까지 오래 걸립니다|아리랑은 분기 평가와 소매 마진 즉시 지급으로 보완합니다','Quarterly review and immediate retail margin.'],
['아리랑 조합','가져오는 것: 무가입비, 상한, 누적 실적, 독립 승급, 제품 시연|버리는 것: 약한 쪽 의존, 월 초기화, 의무구매|아프리카형 추가: 모바일 정산, 마을 팀, 농부 트랙|1년 시험 운영 뒤 숫자를 고칩니다','Take the strengths, add mobile payout, village teams and a farmer track.'],
['큰 시장','인구 약 2.4억 명, 중위연령 19.4세의 젊은 시장입니다|간편식 수요가 큰 도시가 많습니다|인구가 많다고 구매력이 큰 것은 아니므로 작은 포장이 중요합니다|경쟁 브랜드의 점유율을 먼저 조사합니다','Large young market; small packs matter.'],
['수입 장벽','2016년 USDA 보고서 기준 완제품 국수류 수입 금지가 기록돼 있습니다|현재 규정은 나이지리아 세관·NAFDAC에 확인해야 합니다|원료와 설비의 관세도 따로 확인합니다','Confirm the current import rule.'],
['원료 기반','카사바 약 5,900만 t로 세계 1위|팜유·참깨·생강 생산이 있습니다|식품 등급 원료는 품질 편차가 있어 수분·위생 검사가 필요합니다|공급자를 최소 두 곳 둡니다','Strong raw materials; test quality and use two suppliers.'],
['밀 공급망','연 약 600만 t 수입 (2022/23 추정)|라고스 제분소 장기 공급 계약을 검토합니다|환율에 따라 가격이 움직이므로 재고와 가격 조항을 둡니다','Long-term mill contracts with price clauses.'],
['한계','환율·정전·치안이 원가를 올립니다|대형 제분 그룹이 이미 라면을 만들어 가격 경쟁이 셉니다|대책: 지역 맛, 직접 배달, 작은 시험 투자|손실 한도를 정하고 시작합니다','Set a loss limit before starting.'],
['자체 부족','동아프리카 주요국은 밀을 대부분 수입합니다|남는 밀가루가 적어 서아프리카에 안정 공급하기 어렵습니다|라고스·테마 항 인근 제분소를 씁니다','East Africa lacks surplus flour.'],
['거리와 경로','해상 운송은 환적과 대기 시간이 깁니다|육로는 여러 국경과 도로 상태가 문제입니다|이 판단은 지리 여건에 근거한 검토이며 운송사 견적으로 확인해야 합니다','Confirm with freight quotes.'],
['국경과 단속','통관 지연은 보관비를 늘립니다|서류 미비와 비공식 비용 위험이 있습니다|정식 통관 대행사를 씁니다','Use licensed clearing agents.'],
['관세와 원산지','동아프리카산이라도 원산지 인정이 필요합니다|AfCFTA 특혜는 품목별 원산지 규정을 확인해야 합니다|세율은 선적 전에 다시 확인합니다','Check AfCFTA origin rules.'],
['제품 특성','습기와 벌레를 막는 창고와 포대가 필요합니다|선입선출로 관리합니다|우기에는 재고 기간을 줄입니다','Dry storage, first in first out.'],
['권고 제품','대중용: 현지 맛, 작은 봉지, 카사바 10%부터|프리미엄: 밀 100%, 얼큰한 맛, 선물 묶음|두 제품의 원가와 판매량을 따로 기록합니다','Two lines tracked separately.'],
['시험 순서','배합별로 끊김, 불음, 튀김 기름 흡수, 식감을 잽니다|현지 소비자 눈가림 시식을 합니다|6개월 보관 시험을 합니다|통과한 배합만 다음 단계로 올립니다','Blind tasting and shelf tests.'],
['계약 조건','최저 매입가와 시장가 상승 시 조정 방법|종자·비료 지원은 원가를 공개하고 이자를 붙이지 않는 것을 원칙으로 합니다|흉년에는 상환을 미룹니다|현지어 계약서와 분쟁 조정 절차','Written price floor, fair inputs, drought relief.'],
['규모 환산','평균 2 ha 기준 소형 약 50, 중형 약 295, 대형 약 450가구|실제 농지는 더 작을 수 있어 가구 수가 늘 수 있습니다|담당 지도원 1명당 약 50가구를 가정해 봅니다|마을 협동조합 단위로 계약합니다','Contract through village co-ops.'],
['농가 소득','판로가 고정돼 팔지 못하는 위험이 줄어듭니다|품질 가산금을 모바일머니로 지급합니다|한 작물에만 의존하지 않도록 식량 작물을 함께 심습니다','Fixed buyer and quality bonus.'],
['일자리','공장: 생산, 품질, 정비, 포장, 창고|현지인 채용과 기술 교육을 우선합니다|여성 근로 환경과 산업안전 장비를 갖춥니다|인원 수는 설비 견적 뒤에 확정합니다','Hire and train locally.'],
['소비자','작은 봉지로 부담을 줄입니다|철분·비타민 강화를 검토합니다|라면만으로는 영양이 부족하므로 채소·콩·달걀을 넣는 조리법을 알립니다|나트륨 함량을 표시하고 줄이도록 노력합니다','Fortify, show sodium, promote adding vegetables and protein.'],
['판매 회원','첫 목표는 가까운 단골 5명입니다|주문을 먼저 받고 물건을 가져갑니다|교통비와 통신비를 적어 실제 이익을 계산합니다|많은 사람이 부수입 수준이거나 소득이 없을 수 있습니다','Take orders first; track real profit.'],
['지역 기금','매출의 5%를 농가·장학·마을 기금으로 둡니다 (설계안)|우선순위: 교육, 물, 학교 급식, 긴급 지원|주민 대표와 회사가 함께 결정합니다|분기마다 사용 내역을 공개합니다','5% village fund with quarterly reporting.']];
const ul=a=>'<ul>'+a.map(t=>`<li>${t}</li>`).join('')+'</ul>';
const missed=[];
document.querySelectorAll('main [data-k]').forEach(el=>{
const k=el.dataset.k;let href;
if(k=='나이지리아')href='#d-nigeria';else if(k=='가나')href='#d-ghana';
else{const i=C.findIndex(c=>c[0]==k);if(i<0){missed.push(k);return}
href='#d-card'+i;
DETAIL['card'+i]={t:[C[i][0],el.querySelector('h3').textContent],h:()=>P(el.querySelector('p').textContent,el.querySelector('p').textContent)+H2('자세히','Details')+L([ul(C[i][1].split('|')),ul([C[i][2]])])+NOTE('본 내용은 계획안이며, 실행 전에 현지 확인과 전문가 검토를 거칩니다.','A proposal, subject to local verification and expert review.')}}
const a=document.createElement('a');a.className='c rk';a.href=href;a.innerHTML=el.innerHTML;el.replaceWith(a)});
if(missed.length)console.error('상세 없는 카드',missed);
})();
