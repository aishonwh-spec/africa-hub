const C='tia-v16',F=['./','index.html','km.js','more.js','detail.js','plan.js','bizplan.js','countrydetail.js','cards.js','arirang.js','ramen2.js','network.js','map.js','countries.js','atlas.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
