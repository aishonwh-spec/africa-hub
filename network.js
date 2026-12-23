(()=>{
const T=(a,b)=>L([a,b||a]),H=(a,b)=>`<h2>${T(a,b)}</h2>`,W=(a,b)=>`<div class="warn">${T(a,b)}</div>`,
cd=a=>'<div class="grid">'+a.map(([h,he,t,te])=>`<div class="c" data-k="${h}"><h3>${T(h,he)}</h3><p>${T(t,te)}</p></div>`).join('')+'</div>',
fl=a=>'<div class="fl">'+a.map((x,i)=>`<div><b>${i+1}</b>${T(x[0],x[1])}</div>`).join('')+'</div>';
const mk=(id,html)=>{const s=document.createElement('section');s.id=id;s.innerHTML=html;document.getElementById('m').append(s)};
mk('net',H('아리랑 네트워크: 일, 소득, 소비의 균형','Arirang network: work, income, consumption in balance')+
fl([['농장','Farm'],['공장','Plant'],['상품','Products'],['회원이 쓰고 소개','Members use and share'],['회원 소득','Member income'],['재구매·새 일자리','Repeat buying and new jobs']])+
`<p>${T('라면과 농산물을 만들기만 해서는 팔 길이 없습니다. 네트워크가 주민을 소비자이자 판매자로 연결하면, 사는 사람과 파는 사람이 같은 동네에서 일과 소득을 함께 얻습니다. 이 구조가 오래가려면 소득이 모집이 아니라 실제 소비에서 나와야 합니다.','Production alone has no outlet. The network turns neighbours into consumers and sellers who share work and income, and income must come from real consumption, not recruiting.')}</p>`+
cd([['일이 생기는 곳','Where work appears','농가(재배)·공장(생산)·물류와 픽업 허브·판매 회원·교육 담당. 각자의 소득원은 매입가, 급여, 운송비, 소매 마진과 직급수당입니다.','Farmers, factory, logistics and hubs, sellers, trainers.'],['소비의 균형','Balance','월 의무구매가 없고, 소득보다 구매 부담이 큰 회원이 생기지 않도록 매년 공개해 점검합니다.','No monthly quota; publish yearly whether members earn more than they spend.'],['지역 순환','Local loop','회원이 번 돈이 다시 지역 제품 소비로 돌아오므로 현지 통화로 정산합니다.','Pay in local currency so income recirculates.']])+
tbl(['균형 점검 지표|관리 목표','실소비자 재구매율|50% 이상','자가소비 인정 비중|직급 조건의 30% 이하','소득이 구매액을 넘는 회원 비율|매년 공개, 20% 이상을 목표','환불률|5% 이하 점검','재고를 쌓은 회원|0명 (환매 보장)']));
mk('study',H('보상 방식 비교 검토','Compensation model review')+
W('네트워크 판매에서 널리 쓰이는 두 가지 보상 구조를 비교하고, 현지 여건에 맞는 요소를 선택했습니다.','Two common compensation structures compared, keeping what suits local conditions.')+
tbl(['항목|이진형|단계 독립형|아리랑의 선택','가입·유지|가입비·월 의무구매·추천 수당 없음|월 그룹 매출과 자격 조건|가입비와 의무구매 없음 채택','조직|좌·우 2줄, 단계 제한 없이 구매 포인트 누적|능력 있는 하위 그룹이 독립|2줄 제한은 버리고 독립 승급은 채택','소득 기준|적은 쪽 실적 균형|그룹 매출 구간과 독립 그룹 로열티|실소비자 수와 재구매율','상한|일일 소실적 상한으로 독식 방지|상한 없음|공개 상한 채택','후발 주자|상위를 따라잡기 어려움|하위가 상위를 앞설 수 있음|추월 가능하게 설계','압박|포인트가 사라지지 않고 누적|월 초기화와 실적 압박|누적 채택, 점검은 분기 단위','재원|후원·직급·센터 수당으로 배분|직급별 차등 지급|매출 100 중 직급수당 20, 소매 마진 10 (설계안)','제품·제조|품목당 협력사 한 곳, 현금 결제로 원가 절감|자체 농장·연구·수직 계열화|협력사 방식과 자체 농장·공장 병행','판매 방법|온라인 쇼핑과 본사 교육, 가성비 생필품|제품 시연과 체험|시연과 메신저 주문, 픽업 허브','센터|교육센터 운영, 적자 위험|-|허브 수수료를 운영비에서 지급','국가 연결|한 시스템에서 국가 간 실적 연결|-|가나·나이지리아 한 시스템, 현지 통화 정산','규정|사재기·라인 변경·차명·임의 재판매·치료 광고 금지|-|같은 금지 규정과 단계별 제재'])+
cd([['이진형의 문제','Binary problems','한쪽만 크면 소득이 적고 수당이 일부 회원에게 몰리기 쉽습니다. 센터 운영은 적자 위험이 있고, 직급을 맞추려는 사재기 유혹이 있습니다.','Weaker-leg dependence; bonuses concentrate; centres can lose money; stock-loading temptation.'],['단계 독립형의 문제','Breakaway problems','처음 소득이 나기까지 오래 걸리고, 매월 실적에 쫓기며, 독립한 팀에서 계속 새 팀을 키워야 합니다.','Slow first income, monthly pressure, constant new-team building.'],['아리랑 조합','Arirang mix','무가입비·누적·상한은 이진형에서, 독립 승급·시연·농장 직결은 단계 독립형에서 가져오고, 약한 쪽 의존과 월 초기화는 버립니다.','Take no-fee, accumulation and caps from the first; independent teams, demos and farm integration from the second.']]));
document.head.insertAdjacentHTML('beforeend','<style>.fl{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.fl div{flex:1;min-width:110px;background:var(--card);border-radius:12px;padding:12px;text-align:center}.fl b{display:block;color:var(--g)}</style>');
const order=['home','africa','net','study','plan','farm','ramen','ramen2','products','why','rules','road','faq','lib','contact'],m=document.getElementById('m'),nav=document.getElementById('nav'),names={};
nav.querySelectorAll('a').forEach(a=>names[a.getAttribute('href').slice(1)]=a.textContent);names.net=T('네트워크','Network');names.study=T('방식 연구','Models');names.farm=T('농장·공장 규모','Farm and plant');names.plan=T('직급·수당','Ranks');names.ramen=T('라면','Ramen');
order.forEach(i=>{const e=document.getElementById(i);if(e)m.append(e)});
nav.querySelectorAll('a').forEach(a=>a.remove());
nav.insertAdjacentHTML('beforeend',order.filter(i=>names[i]).map(i=>`<a href="#${i}">${names[i]}</a>`).join(''));
})();
