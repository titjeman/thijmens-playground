// Netwerk eerst, anders de bewaarde kopie: zo werkt de app ook zonder bereik
const K='sterren-2',B=['./','index.html','astronomy.js','sterren.js','teksten.js','texturen.js','render.js','app.js'];
addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(B)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sterren-')&&n!==K).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(K).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
