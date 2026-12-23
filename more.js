let LANG='ko';try{LANG=localStorage.lang||'ko'}catch(e){}
const EN=LANG!='ko';
const L=x=>{if(LANG!='km')return x[EN?1:0];const v=x[1];
if(Array.isArray(v))return v.map(r=>KM[r]??r.split('|').map(tr).join('|'));
const c=/^Chapter (\d+)$/.exec(v);return c?'ជំពូកទី '+c[1]:tr(v)},
li=s=>'<ul>'+s.split('/').map(t=>`<li>${tr(t)}</li>`).join('')+'</ul>';
const pick=Object.assign(document.createElement('select'),{ariaLabel:'Language',innerHTML:'<option value="ko">한국어</option><option value="en">English</option><option value="km">ខ្មែរ</option>',onchange(){try{localStorage.lang=this.value;location.reload()}catch(e){}}});
pick.value=LANG;pick.style.cssText='width:auto;margin:0;padding:9px 6px';$('header').insertBefore(pick,$('#mode'));
if(EN){document.documentElement.lang=LANG;document.title=L(['','Arirang Africa']);$('header b').firstChild.textContent=document.title;$('#st').textContent=LANG=='km'?'បណ្តាញអារីរ៉ាង · ផែនការអាជីវកម្មអាហ្វ្រិកខាងលិច':'Arirang Network · West Africa business plan';$('#mb').textContent=LANG=='km'?'☰ ម៉ឺនុយ':'☰ Menu'}
