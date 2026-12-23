/* 카드 상세 화면 (#d-키) */
const DETAIL={}; /* 키: {t:[ko,en], h:()=>html} */
const P=(a,b)=>`<p>${L([a,b||a])}</p>`,H2=(a,b)=>`<h2>${L([a,b||a])}</h2>`,UL=(a,b)=>li(L([a,b||a])),
NOTE=(a,b)=>`<div class="warn">${L([a,b||a])}</div>`,TB=(a,b)=>tbl(L([a,b||a])),
SRC=a=>'<p>'+a.map(([h,t])=>`<a class="btn" target="_blank" rel="noopener" href="${h}">${t}</a>`).join(' ')+'</p>';
