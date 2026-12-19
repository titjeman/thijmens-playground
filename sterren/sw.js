// Netwerk eerst, anders de bewaarde kopie: zo werkt de app ook zonder bereik
const K='sterren-7',B=['./','index.html','astronomy.js','sterren.js','teksten.js','werelden.js','extra.js','geluid.js','render.js','modellen.js','landschap.js','diepte.js','app.js'],T=['moon','moon-n','mercury','mercury-n','venus','venus-op','venus-n','earth','mars','mars-n','jupiter','saturn','uranus','neptune','pluto','io','europa','ganymede','callisto','titan','f-m31','f-m42','f-m45','f-m44','f-m13','f-m33','f-m8'].map(n=>'tex/'+n+'.jpg').concat('tex/ringen.png',['moon','mercury','venus','earth','mars','jupiter','saturn','saturnbol','uranus','neptune','pluto','io','europa','ganymede','callisto','titan'].map(n=>'tex/mini-'+n+'.webp'));
addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(B)));skipWaiting()});
addEventListener('activate',e=>{caches.open(K).then(c=>T.forEach(u=>c.add(u).catch(()=>{})));e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sterren-')&&n!==K).map(n=>caches.delete(n)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(K).then(c=>c.put(e.request,k))}return r}),oud=()=>caches.match(e.request,{ignoreSearch:true});
 // traag bereik? na 2,5 seconde de bewaarde kopie
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,2500))]).catch(async()=>await oud()||net))});
