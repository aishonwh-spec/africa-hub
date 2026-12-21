(()=>{
const XY=(x,y)=>[(x+19)*5,(39-y)*5];
const draw=(box,dots,a)=>`<svg viewBox="${box}" width="100%" role="img" aria-label="${a}">${MAP.map(([i,d])=>`<path d="${d}" fill="${{NGA:'#f2b134',GHA:'#2fbf8f',MAR:'#8fa2ff'}[i]||'#7778'}" stroke="var(--bg)" stroke-width=".4"/>`).join('')}${dots.map(([x,y,t,te])=>{const[X,Y]=XY(x,y);return`<circle cx="${X}" cy="${Y}" r="1" fill="var(--tx)"/><text x="${X+1.5}" y="${Y}" font-size="3.5" fill="var(--tx)">${L([t,te])}</text>`}).join('')}</svg>`;
const sec=(t,a)=>`<h3>${L(t)}</h3><div class="grid">`+a.map(x=>`<div class="c"><h3>${L(x)}</h3><p>${L(x.slice(2))}</p></div>`).join('')+'</div>';
const rows=a=>tbl(a.map(L));
const s=document.createElement('section');s.id='africa';
s.innerHTML=`<h2>${L(['아프리카 지도','Map of Africa'])}</h2><p>${L(['애터미가 진출한 모로코와, 진출을 준비하기로 선택한 나이지리아·가나를 색으로 구분했습니다.','Colours separate Morocco, where Atomy has entered, from Nigeria and Ghana, chosen for preparation.'])}</p><div id="atlas"></div><h3>${L(['나이지리아·가나 주요 도시','Main cities in Nigeria and Ghana'])}</h3>`+
draw('72 108 100 65',[[7.5,9.1,'아부자','Abuja'],[3.4,6.5,'라고스','Lagos'],[8.5,12,'카노','Kano'],[-.2,5.6,'아크라','Accra'],[-1.6,6.7,'쿠마시','Kumasi']],'Nigeria and Ghana')+
sec(['나이지리아: 생활·경제·문화','Nigeria: life, economy, culture'],[
['나라','Country','서아프리카의 인구 대국. 약 2.4억 명(2025년 추정), 공용어 영어, 수도 아부자, 최대 도시 라고스, 통화 나이라.','About 244 million people (2025 est.); English; capital Abuja, largest city Lagos; naira.'],
['사람','People','하우사-풀라니, 요루바, 이보 등 250개 이상 민족. 북부는 이슬람, 남부는 기독교 비중이 큽니다.','250+ groups including Hausa-Fulani, Yoruba and Igbo; Islam mostly north, Christianity south.'],
['생활','Daily life','교통 체증과 정전이 잦아 발전기를 쓰는 곳이 많습니다. 시장과 소규모 장사가 생활의 중심입니다.','Traffic and power cuts are common; markets and small trading are central.'],
['경제','Economy','원유·가스, 당고테 정유소, 농업, 통신·핀테크. 물가 상승과 나이라 가치 하락이 부담입니다.','Oil and gas, Dangote refinery, farming, telecom and fintech; inflation and a weak naira hurt.'],
['음식·문화','Food and culture','졸로프, 에구시 수프, 수야. 놀리우드, 아프로비츠, 성대한 잔치.','Jollof, egusi soup, suya; Nollywood, Afrobeats, big celebrations.'],
['예절·거래','Manners','직함을 존중하고 협상이 직설적입니다. 오른손을 사용합니다.','Titles matter, bargaining is direct, use the right hand.']])+
sec(['가나: 생활·경제·문화','Ghana: life, economy, culture'],[
['나라','Country','영어 공용, 수도 아크라, 통화 세디. AfCFTA 사무국이 있습니다.','English; capital Accra; cedi; hosts the AfCFTA Secretariat.'],
['사람','People','아칸, 몰레-다그바니, 에웨, 가 등 다양한 민족. 기독교와 이슬람, 전통 지도자 문화가 공존합니다.','Akan, Mole-Dagbani, Ewe, Ga and others; churches, mosques and chiefs.'],
['생활','Daily life','인사를 중시하는 온화한 분위기. 모바일 머니가 널리 쓰이고 생활비 상승이 과제입니다.','Greetings matter; mobile money is widespread; living costs are a concern.'],
['경제','Economy','금, 카카오, 석유, 서비스업. 최근 부채 위기와 고물가를 겪었습니다.','Gold, cocoa, oil and services; recent debt crisis and high inflation.'],
['음식·문화','Food and culture','졸로프, 푸푸, 와케, 땅콩 수프. 켄테 천, 하이라이프 음악, 장례·축제 문화.','Jollof, fufu, waakye, groundnut soup; kente, highlife, festivals.']])+
`<h3>${L(['다른 아프리카 국가와 비교','Compared with other countries'])}</h3>`+rows([
['나라|강점|문제','Country|Strength|Problem'],['나이지리아|시장 규모|환율·치안·전력','Nigeria|Market size|Currency, security, power'],['가나|안정성·영어|시장 규모·물가','Ghana|Stability, English|Small market, prices'],['모로코|항만·유럽 연결|아랍·불어 대응','Morocco|Ports, Europe link|Arabic and French'],['남아공|유통·금융 기반|실업·범죄·전력','South Africa|Retail and finance|Jobs, crime, power'],['에티오피아|큰 인구|외환·분쟁','Ethiopia|Large population|Foreign exchange, conflict'],['코트디부아르|성장·항만|불어 대응','Côte d’Ivoire|Growth, port|French']])+
sec(['발전 가능성과 조건','Potential and conditions'],[
['가능성','Potential','청년 인구, 도시화, 휴대전화 결제, 역내 교역 확대.','Youth, urbanisation, mobile payments, regional trade.'],
['조건','Conditions','전력·도로, 일자리, 통화 안정, 치안, 교육이 함께 나아져야 합니다. 인구만으로 구매력이 생기지는 않습니다.','Power, roads, jobs, stable money, safety and schooling must improve; population alone is not purchasing power.']])+
sec(['왜 애터미가 필요할 수 있나 (회원 측 제안)','Why Atomy could help (a member’s proposal)'],[
['나이지리아','Nigeria','믿을 수 있는 생필품, 소비자 참여, 교육 모임이 도움이 될 수 있습니다. 현지 제품보다 싸고 좋은지 검증해야 합니다.','Reliable essentials and study groups may help, if price and quality beat local options.'],
['가나','Ghana','안정된 환경에서 가격·물류를 시험하고 시어버터·카카오 소싱을 연구할 수 있습니다.','A place to study pricing, logistics and shea or cocoa sourcing.']])+
sec(['애터미의 아프리카 현황과 본사의 방향','Atomy in Africa and the company’s direction'],[
['열린 곳','Where open','확인된 곳은 모로코이며 2026년 10월 소프트 론칭이 안내됐습니다. 나이지리아·가나는 확인되지 않았습니다.','Morocco, with a soft launch announced for October 2026. Nigeria and Ghana are not confirmed.'],
['모로코 이유','Why Morocco','박한길 회장은 제품 소비자가 먼저 생긴 나라에 법인을 세운다고 설명하며, 법인 전 약 10만 소비자가 있던 모로코를 예로 들었습니다. 유럽 연결은 첨부 자료의 분석입니다.','The chairman says entities follow demand, citing about 100,000 consumers in Morocco beforehand. The Europe link is the source file’s analysis.'],
['본사 방향','Direction','절대품질·절대가격, GSGS(현지 우수 제품의 세계 판매). 2030년까지 아프리카 확대 계획이 보도됐습니다. 나이지리아에 대한 본사 발표는 찾지 못했습니다.','Quality and price first, plus global sourcing; wider African expansion by 2030 has been reported. No company statement on Nigeria was found.']])+
`<p><a class="btn" href="https://www.consumernews.co.kr/news/articleView.html?idxno=766313" target="_blank" rel="noopener">${L(['회장 발언 기사 (한국어)','Chairman interview (Korean)'])}</a></p>`;
$('main').prepend(s);
const a=document.createElement('a');a.href='#africa';a.textContent=L(['지도·국가','Map']);$('nav a').before(a);
})();
