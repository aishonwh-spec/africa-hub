let EN=0;try{EN=localStorage.lang=='en'}catch(e){}
const L=x=>x[EN?1:0],li=s=>'<ul>'+s.split('/').map(t=>`<li>${t}</li>`).join('')+'</ul>';
$('header').insertBefore(Object.assign(document.createElement('button'),{textContent:EN?'한국어':'EN',onclick(){try{localStorage.lang=EN?'':'en';location.reload()}catch(e){}}}),$('#mode'));
if(EN){document.documentElement.lang='en';document.title='Arirang Africa';$('header b').firstChild.textContent='Arirang Africa';$('#st').textContent='Arirang Network · West Africa business plan';$('#mb').textContent='☰ Menu'}
