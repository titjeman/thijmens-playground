// Bewaart het spel op het toestel: snel starten, en spelen zonder bereik.
// NIEUWE VERSIE? Alleen het nummer moet omhoog, hier (K) en achter elke ?v= in index.html: python3 sterren-dev/versie.py 70
// NIEUW SCRIPT? Alleen de tag in index.html. Deze lijst volgt vanzelf: alles met ?v= in index.html wordt bewaard.
// Regels die spelers beschermen (bewijs: sterren-dev/swtest.py):
//  - index.html komt eerst van het netwerk. Daar staan de versienummers in, dus een nieuwe versie is er bij de eerstvolgende start.
//  - Elke versie heeft een eigen vak. Een bestand met ?v=70 komt alleen uit vak 70, nooit uit een ander: oud en nieuw raken niet gemengd.
//  - Een nieuwe service worker neemt het pas over als alles binnen is en index.html hetzelfde nummer heeft.
const K='sterren-85',
// nodig zonder bereik, maar niet als tag in index.html
B=['plan/opening.webp','plan/dieren.webp','three.module.min.js','letter/is400.woff2','letter/is500.woff2','letter/is600.woff2','letter/ss600.woff2','letter/ss800.woff2'],
// plaatjes: worden aangevuld als er even niet gespeeld wordt (app.js vraagt erom)
T=['moon','moon-n','mercury','mercury-n','venus','venus-op','venus-n','earth','earth2','mars','mars-n','jupiter','saturn','uranus','neptune','pluto','io','europa','ganymede','callisto','titan','f-m31','f-m42','f-m45','f-m44','f-m13','f-m33','f-m8'].map(n=>'tex/'+n+'.jpg').concat(['bank','boek','boom','brandstof','glas','goud','groente','hamer','helm','ijs','ijzer','kaart','kei','kiem','koolstof','kristal','kr','kroes','licht','maaltijd','pakket','plaat','raket','silicium','slinger','sonde','titaan','veld','zuurstof','zwavel','zout','stikstof','vluchtig','staal','legering','chip'].map(n=>'ic/'+n+'.webp'),['Moon','Mercury','Venus','Mars','Io','Europa','Ganymede','Callisto','Titan','Pluto','enceladus','ceres','bennu','psyche','s21421','s27989','s65474','s24436','s32349','s91262','miranda','s71683','basis'].map(n=>'plan/'+n+'.webp'),'klank/opnames.mp3','tex/ringen.png',['moon','mercury','venus','earth','mars','jupiter','saturn','saturnbol','uranus','neptune','pluto','io','europa','ganymede','callisto','titan'].map(n=>'tex/mini-'+n+'.webp'));
const N=+K.slice(8),VAK='sterrensmid-',NU='sterrennu',MAP=new URL('./',location).pathname,vak=v=>caches.open(VAK+v),vol=u=>new URL(u,location).href,nrVan=t=>+(/src="[\w.-]+\.js\?v=(\d+)"/.exec(t)?.[1]||0),alsJs=u=>/\.js$/.test(u.pathname),UIT={ignoreVary:true};
// welke versie heeft de pagina die nu open is? Bestanden zonder ?v= horen daarbij. Ook bewaard, want een service worker wordt tussendoor gestopt
let nu_=null;const zetNu=p=>{nu_=p.then(async v=>{try{await(await caches.open(NU)).put('nu',new Response(String(v)))}catch{}return v})};
const nu=()=>nu_??=caches.open(NU).then(c=>c.match('nu')).then(async r=>r&&+await r.text()||N).catch(()=>N);
// bestand in een vak zetten. Met ?v= mag de kopie van de browser zelf: dat scheelt een tweede keer ophalen. Zonder ?v= altijd navragen of hij nog klopt
async function haal(c,u,vers){u=vol(u);if(await c.match(u,UIT))return;const v=/\?v=\d/.test(u),r=await fetch(u,{cache:v&&!vers?'force-cache':'no-cache'});if(r.status!==200)throw Error(r.status+' '+u);await c.put(u,r)}
async function samen(l,n,f){l=[...l];await Promise.all(Array.from({length:n},async()=>{while(l.length)await f(l.shift())}))}

addEventListener('install',e=>{skipWaiting();e.waitUntil((async()=>{
 const c=await vak(N),vers=async()=>{const r=await fetch(vol('index.html'),{cache:'no-cache'});if(r.status!==200)throw Error('index '+r.status);const t=await r.clone().text();if(nrVan(t)!==N)throw Error(`index.html is versie ${nrVan(t)}, deze is ${N}`);return[r,t]};
 const[i,t]=await vers(),L=[...new Set([...[...t.matchAll(/(?:src|href)="([\w.\/-]+\?v=\d+)"/g)].map(q=>q[1]),`staan.css?v=${N}`,...B])];await samen(L,8,u=>haal(c,u));
 // GitHub laat ?v= weg in zijn eigen tussenopslag: vlak na een publicatie kan daar nog een oud bestand uit komen. Alles van één publicatie heeft daar dezelfde datum,
 // dus wat ouder is dan index.html halen we opnieuw. Blijft het oud, dan bewaren we het niet en proberen we het bij een volgende start weer
 if(i.headers.get('server')==='GitHub.com'){const dag=r=>Date.parse(r?.headers.get('last-modified'))||0,oude=async()=>{const o=[];for(const u of L)if(dag(await c.match(vol(u),UIT))<dag(i)-6e4){o.push(u);await c.delete(vol(u))}return o};
  await samen(await oude(),8,u=>haal(c,u,true));const o=await oude();if(o.length)throw Error('nog een oude kopie: '+o[0])}
 // als laatste, en opnieuw opgehaald: zette iemand er intussen een nieuwere versie neer, dan telt deze niet
 await c.put(vol('index.html'),(await vers())[0])})())});
addEventListener('activate',e=>e.waitUntil(clients.claim()));

// app.js stuurt zijn versie en hoeveel plaatjes er nu bij mogen. Antwoord: hoeveel er nog ontbreken
addEventListener('message',e=>{const{v,vul}=e.data||{};if(v==null)return;e.waitUntil((async()=>{
 // draait de pagina op deze versie, dan mogen oudere weg. 'sterren-' is van versie 69 en eerder
 if(+v===N)for(const k of await caches.keys())if(k.startsWith('sterren-')||k.startsWith(VAK)&&+k.slice(VAK.length)<N)await caches.delete(k);
 const c=await vak(N),er=new Set((await c.keys()).map(q=>q.url)),mis=T.filter(u=>!er.has(vol(u)));let over=mis.length;if(vul)await samen(mis.slice(0,vul),3,u=>haal(c,u).then(()=>{over--}).catch(()=>{}));
 e.source?.postMessage({plaatjes:over})})())});

addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin!==location.origin){if(!/celestrak|wheretheiss/.test(r.url)&&r.url.startsWith('http'))e.respondWith(vreemd(r));return}
 if(!u.pathname.startsWith(MAP))return;
 e.respondWith(r.mode==='navigate'?pagina(e,u):bestand(e,u))});
const wacht=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('traag')),ms))]);

// de pagina zelf: netwerk eerst. Traag bereik? Na 2,5 seconde de bewaarde kopie, met de scripts die daarbij horen
async function pagina(e,u){
 const hoofd=u.pathname===MAP||u.pathname===MAP+'index.html',c=await vak(N),sl=hoofd?vol('index.html'):u.origin+u.pathname,oud=await c.match(sl,UIT);
 const net=(async()=>{const r=await fetch(u.href,{cache:'no-cache'});if(r.status!==200&&oud)throw Error('status '+r.status);return r})();
 if(!hoofd){const p=net.then(r=>{if(r.status===200)e.waitUntil(c.put(sl,r.clone()));return r});return wacht(p,oud?2500:3e5).catch(()=>oud||p)}
 // het nummer moet bekend zijn voor we kiezen: een index van voor deze versie (een tragere server van GitHub) slaan we over
 const klaar=net.then(async r=>{const v=nrVan(await r.clone().text());if(oud&&v<N)throw Error('ouder');return[r,v]});e.waitUntil(klaar.catch(()=>0));
 try{const[r,v]=await wacht(klaar,oud?2500:3e5);zetNu(Promise.resolve(v||N));return r}
 catch{if(!oud)return net;zetNu(Promise.resolve(N));return oud}}

// alles wat erbij hoort: eerst het eigen vak, dan pas het netwerk
async function bestand(e,u){
 const q=u.searchParams.get('v'),p=/^\d+$/.test(q||'')?+q:0,v=p||await nu(),c=await vak(v),oud=await c.match(u.href,UIT);if(oud)return oud;
 // een oudere versie die we niet meer hebben: het netwerk zou nu de nieuwe inhoud geven. Liever een foutscherm met 'opnieuw' dan een mengsel
 if(p&&p<N)return Response.error();
 try{const r=await fetch(u.href,{cache:'no-cache'});if(r.status===200)e.waitUntil(c.put(u.href,r.clone()).catch(()=>{}));return r}
 catch(x){const a=!p&&!alsJs(u)&&await caches.match(u.href,UIT);if(a)return a;throw x}}

// foto's van andere sites: netwerk eerst, anders wat we al eens zagen
async function vreemd(r){const c=await vak(N),net=fetch(r).then(a=>{if(a.status===200||a.type==='opaque')c.put(r,a.clone()).catch(()=>{});return a});return wacht(net,2500).catch(async()=>await c.match(r,UIT)||net)}
