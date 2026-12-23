/* 아프리카 지도: 말풍선(인구통계)과 국가 소개 화면 (#country-ISO3) */
(()=>{
const ST={NGA:['n',['주 생산 거점 (예정)','Planned main hub']],GHA:['g',['시범 사업 거점 (예정)','Planned pilot hub']]};
if(LANG=='km'&&Intl.DisplayNames){const R=new Intl.DisplayNames(['km'],{type:'region'});Object.values(CTY).forEach(d=>{const c=[...d.flag].map(x=>String.fromCharCode(x.codePointAt(0)-127397)).join('');if(/^[A-Z]{2}$/.test(c))d.n[1]=R.of(c)})}
const ids=Object.keys(CTY),T=(a,b)=>L([a,b]),nm=i=>L(CTY[i].n);
const fmtPop=v=>{if(!v)return T('자료 없음','No data');const n=v[0];
if(EN)return n>=1e6?(n/1e6).toFixed(1)+L(['',' million']):n.toLocaleString();
if(n<1e4)return n.toLocaleString()+'명';
const man=Math.round(n/1e4),eok=Math.floor(man/1e4),r=man%1e4;
return '약 '+(eok?eok+'억 ':'')+(r?r.toLocaleString()+'만':'')+' 명'};
const val=(v,u)=>v?v[0].toLocaleString()+u:T('자료 없음','No data');
const yr=v=>v&&v[1]?` <small>(${v[1]})</small>`:'';
const stats=d=>[[T('인구','Population'),fmtPop(d.pop),d.pop],[T('중위연령','Median age'),val(d.age,T('세',' yrs')),d.age],
[T('0~14세 비율','Aged 0-14'),val(d.young,'%'),d.young],[T('인구증가율','Population growth'),val(d.grow,'%'),d.grow],
[T('도시 인구','Urban'),val(d.urban,'%'),d.urban],[T('기대수명','Life expectancy'),val(d.life,T('세',' yrs')),d.life],
[T('합계출산율','Fertility rate'),val(d.tfr,T('명','')),d.tfr],[T('인터넷 이용률','Internet users'),val(d.net,'%'),d.net]];

document.head.insertAdjacentHTML('beforeend',`<style>
:root{--af:#3b4477;--afh:#5a66a8;--cm:#8fa2ff;--cn:#f2b134;--cg:#2fbf8f}.day{--af:#cdd2e8;--afh:#a9b0d6;--cm:#5468e0;--cn:#e39a00;--cg:#0f9d6c}
#atlas .box{position:relative;max-width:820px;margin:auto}
#atlas svg{max-width:none;width:100%;height:auto;aspect-ratio:425/385;display:block;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#atlas svg.z{touch-action:none;cursor:grab}
#atlas .co{fill:var(--af);stroke:var(--bg);stroke-width:.8;vector-effect:non-scaling-stroke;cursor:pointer;outline:none}
#atlas .co:hover,#atlas .co.on{fill:var(--afh)}
#atlas .co.m{fill:var(--cm)}#atlas .co.n{fill:var(--cn)}#atlas .co.g{fill:var(--cg)}
#atlas .co.m.on,#atlas .co.n.on,#atlas .co.g.on,#atlas .co.on,#atlas .co:focus-visible{stroke:var(--tx);stroke-width:2}
#atlas .co[data-i=ESH]{stroke:var(--sub);stroke-dasharray:4 3}
#atlas text{fill:var(--tx);stroke:var(--bg);paint-order:stroke;stroke-linejoin:round;text-anchor:middle;dominant-baseline:middle;pointer-events:none;font-weight:600}
#atlas .zm{display:flex;justify-content:center;gap:6px;margin-top:8px}#atlas .zm button{min-width:52px;padding:6px 10px}
.tip{position:absolute;z-index:4;width:232px;background:var(--card);border:1px solid #8888;border-radius:14px;padding:10px 12px;box-shadow:0 8px 24px #0007;font-size:.85rem;line-height:1.55;pointer-events:none}
.tip[hidden]{display:none}.tip.t{pointer-events:auto;cursor:pointer}
.tip:after{content:'';position:absolute;left:var(--ax);bottom:-7px;width:12px;height:12px;background:var(--card);border:solid #8888;border-width:0 1px 1px 0;transform:translateX(-50%) rotate(45deg)}
.tip.b:after{bottom:auto;top:-7px;border-width:1px 0 0 1px}
.tip b{font-size:1rem}.tip dl{display:grid;grid-template-columns:auto 1fr;gap:0 10px;margin:6px 0}.tip dt{color:var(--sub)}.tip dd{margin:0;text-align:right}
.badge{display:inline-block;border-radius:20px;padding:2px 10px;font-size:.78rem;font-weight:700;color:#08102a;margin:4px 0}
.badge.m{background:#8fa2ff}.badge.n{background:#f2b134}.badge.g{background:#2fbf8f}
.lg{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;justify-content:center}.lg button{display:flex;align-items:center;gap:7px;font-size:.88rem}
.lg i{width:14px;height:14px;border-radius:4px}
#cpage{max-width:980px;margin:auto;padding:16px 16px 130px}#cpage[hidden],main[hidden]{display:none}
#cpage .st{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(145px,1fr))}#cpage .st .c b{font-size:1.25rem;display:block}
</style>`);

/* ---------- 지도 ---------- */
const FULL=[-36,-4,425,385];let v=[...FULL];
const root=document.getElementById('atlas'),isl=['GMB','CPV','COM','MUS','STP','SYC'];
const ORDER=[...MAP].sort((a,b)=>(a[0] in ST)-(b[0] in ST));
root.innerHTML=`<div class="lg">${Object.entries(ST).map(([i,[c]])=>`<button data-go="${i}"><i style="background:var(--c${c})"></i>${nm(i)} · ${c=='m'?T('거점','hub'):T('거점','hub')}</button>`).join('')}</div>
<div class="box"><svg role="group" aria-label="${T('아프리카 지도','Map of Africa')}">${ORDER.map(([i,d])=>`<path class="co ${ST[i]?ST[i][0]:''}" data-i="${i}" d="${d}" tabindex="0" role="link" aria-label="${nm(i)}"/>`).join('')}${isl.map(i=>`<circle class="co" data-i="${i}" cx="${CTY[i].xy[0]}" cy="${CTY[i].xy[1]}" r="5" fill-opacity=".85"/>`).join('')}<g></g></svg>
<div class="zm"><button data-z="in" aria-label="${T('확대','Zoom in')}">＋</button><button data-z="out" aria-label="${T('축소','Zoom out')}">－</button><button data-z="all">${T('전체','All')}</button><button data-z="wa">${T('서부','West')}</button></div><div class="tip" hidden></div></div>
<p><small>${T('PC: 마우스를 올리면 인구통계, 누르면 소개 화면. 휴대전화: 한 번 누르면 말풍선, 한 번 더 누르거나 말풍선을 누르면 소개 화면.','Hover for figures and click to open. On phones tap once for figures, then tap again (or tap the bubble) to open.')}</small></p>
<label>${T('나라 이름으로 바로 가기','Jump to a country')}<select><option value="">${T('선택하세요','Choose')}</option>${ids.slice().sort((a,b)=>nm(a).localeCompare(nm(b),EN?'en':'ko')).map(i=>`<option value="${i}">${nm(i)}</option>`).join('')}</select></label>`;
const svg=root.querySelector('svg'),g=svg.querySelector('g'),tip=root.querySelector('.tip');
let cur=null;
const go=i=>{hide();location.hash='country-'+i};
function labels(){const w=svg.clientWidth||700,k=v[2]/w;
g.innerHTML=ids.filter(i=>ST[i]||CTY[i].s/k>(EN?48:38)).map(i=>`<text x="${CTY[i].xy[0]}" y="${CTY[i].xy[1]}" font-size="${(ST[i]?12:10)*k}" stroke-width="${3*k}">${nm(i)}</text>`).join('')}
function view(){svg.setAttribute('viewBox',v.join(' '));svg.classList.toggle('z',v[2]<FULL[2]-1);labels()}
function zoom(f){const w=Math.min(FULL[2],Math.max(70,v[2]*f)),h=w*FULL[3]/FULL[2];v=[v[0]+(v[2]-w)/2,v[1]+(v[3]-h)/2,w,h];if(w==FULL[2])v=[...FULL];clamp();hide();view()}
const clamp=()=>{v[0]=Math.max(FULL[0],Math.min(v[0],FULL[0]+FULL[2]-v[2]));v[1]=Math.max(FULL[1],Math.min(v[1],FULL[1]+FULL[3]-v[3]))};
function hide(){tip.hidden=true;cur=null;svg.querySelectorAll('.on').forEach(e=>e.classList.remove('on'))}
function show(i,touch){hide();cur=i;const d=CTY[i],st=ST[i];
svg.querySelectorAll(`[data-i="${i}"]`).forEach(e=>e.classList.add('on'));
tip.innerHTML=`<b>${d.flag} ${nm(i)}</b><br>${st?`<span class="badge ${st[0]}">${L(st[1])}</span>`:''}<dl>${stats(d).filter((_,n)=>[0,1,4,5,6].includes(n)).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><b style="font-size:.85rem">${touch?T('여기를 누르면 소개 보기 →','Tap here to open →'):T('누르면 소개 보기 →','Click to open →')}</b>`;
tip.classList.toggle('t',!!touch);tip.hidden=false;place()}
function place(){const d=CTY[cur],m=svg.getScreenCTM(),b=tip.parentNode.getBoundingClientRect();
const x=m.a*d.xy[0]+m.e-b.left,y=m.d*d.xy[1]+m.f-b.top,W=tip.offsetWidth,H=tip.offsetHeight;
const left=Math.max(0,Math.min(x-W/2,b.width-W)),below=y-H-18<0;
tip.classList.toggle('b',below);tip.style.left=left+'px';tip.style.top=(below?y+16:y-H-16)+'px';
tip.style.setProperty('--ax',Math.max(14,Math.min(x-left,W-14))+'px')}
const id=e=>e.target.closest&&e.target.closest('[data-i]')?.dataset.i;
let down=null,dragged=false,ptype='mouse';
svg.addEventListener('pointerdown',e=>{ptype=e.pointerType;down=[e.clientX,e.clientY,v[0],v[1]];dragged=false});
svg.addEventListener('pointermove',e=>{
if(down&&v[2]<FULL[2]-1){const dx=e.clientX-down[0],dy=e.clientY-down[1];
if(dragged||Math.hypot(dx,dy)>6){if(!dragged){dragged=true;svg.setPointerCapture(e.pointerId);hide()}const k=v[2]/svg.clientWidth;v[0]=down[2]-dx*k;v[1]=down[3]-dy*k;clamp();view();return}}
if(e.pointerType=='mouse'&&!down){const i=id(e);if(!i)hide();else if(i!=cur)show(i)}});
addEventListener('pointerup',()=>down=null);addEventListener('pointercancel',()=>down=null);
svg.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse')hide()});
svg.addEventListener('click',e=>{if(dragged){dragged=false;return}const i=id(e);if(!i){hide();return}
if(ptype=='mouse'||cur==i)go(i);else show(i,true)});
svg.addEventListener('focusin',e=>{const i=id(e);if(i&&e.target.matches(':focus-visible'))show(i)});
svg.addEventListener('keydown',e=>{const i=id(e);if(i&&(e.key=='Enter'||e.key==' ')){e.preventDefault();go(i)}if(e.key=='Escape')hide()});
tip.onclick=()=>cur&&go(cur);
document.addEventListener('click',e=>{if(!root.querySelector('.box').contains(e.target))hide()});
root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
root.querySelector('select').onchange=e=>{if(e.target.value)go(e.target.value);e.target.value=''};
root.querySelector('.zm').onclick=e=>{const z=e.target.dataset.z;if(z=='in')zoom(.65);else if(z=='out')zoom(1/.65);else if(z=='all')zoom(99);else if(z=='wa'){v=[0,100,190,190*FULL[3]/FULL[2]];clamp();hide();view()}};
new ResizeObserver(()=>{hide();view()}).observe(svg);view();

/* ---------- 국가 소개 화면 ---------- */
const main=document.querySelector('main'),page=document.createElement('div');page.id='cpage';page.hidden=true;main.after(page);
const ranked=ids.filter(i=>CTY[i].pop&&i!='ESH').sort((a,b)=>CTY[b].pop[0]-CTY[a].pop[0]);
const note=i=>['NGA','GHA'].includes(i)?`<h2>${T('아리랑 사업 계획','Arirang plan')}</h2><div class="warn">${T('계획 단계입니다. 허가와 법률 검토 전에는 판매·모집·선입금을 하지 않습니다.','Planning stage. No sales, recruiting or deposits before permits and legal review.')}</div><p><a class="btn" href="#d-${i=='NGA'?'nigeria':'ghana'}">${T('생활·경제·문화·특산물 자세히','Life, economy, culture')}</a> <a class="btn" href="#farm">${T('농장','Farm')}</a> <a class="btn" href="#products">${T('상품','Products')}</a> <a class="btn" href="#ramen">${T('라면','Ramen')}</a> <a class="btn" href="#contact">${T('문의','Contact')}</a></p>`:`<div class="warn">${T('아리랑의 거점 국가가 아닙니다.','Not an Arirang hub country.')}</div>`;
function render(i){const d=CTY[i],st=ST[i],t=L([d.ko,d.en]),r=ranked.indexOf(i);
page.innerHTML=`<button id="back">← ${T('지도로 돌아가기','Back to map')}</button><h1>${d.flag} ${nm(i)}</h1>${st?`<span class="badge ${st[0]}">${L(st[1])}</span>`:''}<p>${t[4]}</p>
<h2>${T('인구통계','Demographics')}</h2><div class="st">${stats(d).map(([a,b,raw])=>`<div class="c"><small>${a}</small><b>${b}</b>${yr(raw)}</div>`).join('')}</div>
${r<0?'':`<p>${T(`아프리카 ${ranked.length}개국 중 인구 ${r+1}위`,`Population rank ${r+1} of ${ranked.length} African countries`)}</p>`}
<h2>${T('나라 기본 정보','Country basics')}</h2>`+tbl([[T('수도','Capital'),t[0]],[T('주요 언어','Languages'),t[1]],[T('종교','Religion'),t[2]],[T('주요 산업·수출','Economy'),t[3]],[T('면적','Area'),d.area.toLocaleString()+' km²'],[T('1인당 GDP (구매력 기준)','GDP per capita (PPP)'),d.gdp?'$'+d.gdp[0].toLocaleString()+yr(d.gdp):T('자료 없음','No data')]].map(a=>a.join('|')))
+note(i)+`<p><small>${T('통계: CIA World Factbook 추정치 (괄호는 기준연도). 면적: world-countries 자료. 소개 문구는 요약이므로 방송·발표에 쓰기 전 원자료를 확인하세요.','Figures: CIA World Factbook estimates (year in brackets). Area: world-countries dataset. Verify summaries before publishing.')}</small></p>`;
page.querySelector('#back').onclick=()=>{if(inApp)history.back();else location.hash='africa'}}
let inApp=false,lastY=0;
addEventListener('scroll',()=>{if(!main.hidden)lastY=scrollY},{passive:true});
let fromHash='';
function detail(k){const d=DETAIL[k];page.innerHTML=`<button id="back">← ${T('돌아가기','Back')}</button><h1>${L(d.t)}</h1>`+d.h();
page.querySelector('#back').onclick=()=>{if(inApp)history.back();else location.hash='home'}}
function route(first,e){const h=location.hash.slice(1),m=h.match(/^country-([A-Z]{3})$/),dm=h.match(/^d-(\w+)$/),was=!page.hidden;
if(first&&first.oldURL&&!was)fromHash=(first.oldURL.split('#')[1]||'');
if(dm&&DETAIL[dm[1]]){if(first!==true)inApp=true;detail(dm[1]);main.hidden=true;page.hidden=false;scrollTo({top:0,behavior:'instant'});return}
if(m&&CTY[m[1]]){if(first!==true)inApp=true;render(m[1]);main.hidden=true;page.hidden=false;scrollTo({top:0,behavior:'instant'})}
else if(was){page.hidden=true;main.hidden=false;
requestAnimationFrame(()=>{if(h==fromHash&&lastY)scrollTo({top:lastY,behavior:'instant'});else document.getElementById(h||'africa')?.scrollIntoView({behavior:'instant'})})}}
addEventListener('hashchange',route);route(true);
addEventListener('keydown',e=>{if(e.key!='Escape'||e.isComposing)return;const nav=document.getElementById('nav');if(nav.classList.contains('o')){nav.classList.remove('o');return}if(!page.hidden)page.querySelector('#back')?.click()});
const hd=document.querySelector('header'),setTop=()=>document.documentElement.style.setProperty('--hh',hd.offsetHeight+'px');new ResizeObserver(setTop).observe(hd);setTop();
})();
