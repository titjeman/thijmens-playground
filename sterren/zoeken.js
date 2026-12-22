// Slim zoeken: gewone onderwerpen (noorderlicht, vallende sterren) en typefouten (jupitr)
const Zoek=(()=>{
const t_=BT.t,$=i=>document.getElementById(i),norm=s=>Plek.norm(s);let App=null,woorden=null;
// hoeveel letters scheelt het? Twee letters omgedraaid telt als één fout
function afstand(a,b,max=2){const n=a.length,m=b.length;if(Math.abs(n-m)>max)return 9;let p2=null,p=Array.from({length:m+1},(_,i)=>i);for(let i=1;i<=n;i++){const r=[i];let k=i;for(let j=1;j<=m;j++){let v=Math.min(p[j]+1,r[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(p2&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);r[j]=v;if(v<k)k=v}if(k>max)return 9;p2=p;p=r}return p[m]}
const mag=n=>n<4?0:n<6?1:2;
// hoe goed lijkt het? 0 is raak. Ook als je nog niet klaar bent met typen
function fout(q,w){const m=mag(q.length);if(!m||w.length<4)return 9;let d=afstand(q,w,m);if(d>m&&w.length>q.length+1&&q.length>5&&q[0]===w[0])d=Math.min(afstand(q,w.slice(0,q.length),1)+.5,afstand(q,w.slice(0,q.length+1),1)+.5);return d<=m?d+(q[0]===w[0]?0:.6):9}
const lijkt=(q,w)=>fout(q,w)<2.6;
// ---- onderwerpen
const O=[
{id:'noorder',w:'noorderlicht poollicht aurora zuiderlicht northernlights borealis zonnestorm',blad:1},
{id:'vallend',w:'vallendesterren vallendester meteoor meteoren meteorieten sterrenregen wensster shootingstar perseiden geminiden leoniden lyriden orioniden quadrantiden ursiden',doe:()=>App.kalender('zwerm')},
{id:'maanv',w:'maansverduistering bloedmaan verduistering lunareclipse eclips',doe:()=>App.kalender('maanv')},
{id:'zonv',w:'zonsverduistering verduistering eclips eclipse solareclipse',doe:()=>App.kalender('zonv')},
{id:'volle',w:'vollemaan maanstand maankalender supermaan nieuwemaan fullmoon',doe:()=>App.kalender('maan')},
{id:'melk',w:'melkweg milkyway sterrenstelsel galaxy',blad:1},
{id:'licht',w:'bewegendlichtje lichtje ufo vliegtuig satelliet satellieten starlink drone lichtpuntje',blad:1},
{id:'komeet',w:'komeet kometen staartster comet halley',blad:1},
{id:'planeten',w:'planeten planeet zonnestelsel planets',doe:()=>App.soort('hier')},
{id:'tour',w:'avondtour rondleiding tour',doe:()=>Tour.start()},
{id:'kal',w:'kalender hemelkalender agenda datum',doe:()=>App.kalender()},
{id:'tijd',w:'tijdmachine geboortedag geboortenacht verjaardag verleden toekomst',doe:()=>App.toonVel('tijdm')},
{id:'plek',w:'locatie plek stad plaats land gps',doe:()=>Plek.toon()}];
for(const o of O)o.l=o.w.split(' ');
function onderwerpen(q){const n=norm(q);if(n.length<3)return[];return O.filter(o=>o.l.some(w=>w.startsWith(n)||n.length>4&&w.includes(n)))}
const alles=()=>woorden??=Object.values(App.obj).filter(o=>o.soort!=='ster'||o.eigen).map(o=>({o,w:[...new Set([norm(o.naam.replace(/ \(.*/,'')),...o.naam.split(/[\s()'’-]+/).map(norm),norm(o.la||''),...(ZOEKWOORD[o.id]||'').split(' ').map(norm)])].filter(w=>w.length>3)}));
// alleen als gewoon zoeken niets oplevert
function bijna(q){const n=norm(q);if(n.length<4)return{ond:[],obj:[]};const b=l=>Math.min(...l.map(w=>fout(n,w)));const ond=O.map(o=>[b(o.l),o]).filter(a=>a[0]<2.6).sort((a,b)=>a[0]-b[0]),ob=alles().map(a=>[a.w.length?b(a.w):9,a.o]).filter(a=>a[0]<2.6).sort((a,b)=>a[0]-b[0]||a[1].m-b[1].m),k=Math.min(ond[0]?.[0]??9,ob[0]?.[0]??9);return{ond:ond.filter(a=>a[0]<=k+.6).map(a=>a[1]),obj:ob.filter(a=>a[0]<=k+.6).slice(0,8).map(a=>a[1])}}
const TEKEN={noorder:'M3 18c3-9 5-9 6-3s3 5 4-3 4-6 8 2M3 21h18',vallend:'M20 4L9 15M14 4l-6 6M20 10l-6 6M6 21l1-3 3-1-3-1-1-3-1 3-3 1 3 1z',maanv:'M12 3a9 9 0 100 18 9 9 0 000-18M15 5a8 8 0 000 14',zonv:'M12 6a6 6 0 100 12 6 6 0 000-12M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',volle:'M12 4a8 8 0 100 16 8 8 0 000-16M9 9h.1M14 13h.1M10 15h.1',melk:'M4 20C8 14 14 12 20 4M5 13h.1M9 9h.1M14 17h.1M18 12h.1M12 6h.1',licht:'M4 14c5-7 11-8 16-6M4 14h.1M19 8a1 1 0 102 0 1 1 0 00-2 0',komeet:'M7 17a3 3 0 100-.1M9 14L20 4M11 16l9-6M8 12l6-8'};
const beeld=id=>`<svg class="ondt" viewBox="0 0 24 24" aria-hidden="true"><path d="${TEKEN[id]||'M5 12h13M12 6l6 6-6 6'}"/></svg>`;
const rij=o=>`<button data-o="${o.id}">${beeld(o.id)}<div>${t_('o_'+o.id)}<span>${t_('os_'+o.id)}</span></div><em>${t_(o.blad?'oLees':'oOpen')}</em></button>`;
function open(id){const o=O.find(q=>q.id===id);if(!o)return;document.activeElement?.blur?.();o.blad?blad(o):o.doe()}
// ---- korte uitlegpagina's voor dingen zonder vaste plek aan de hemel
function blad(o){const p=App.plek(),st=n=>`<p>${t_(n)}</p>`,k=(n,...l)=>`<h3>${t_(n)}</h3>${l.map(st).join('')}`;let h='',kn='';
 if(o.id==='noorder'){const m=Plek.magneet(p),a=Math.abs(m),z=p.lat<0?'z':'n';h=st('no1')+`<p class="herken"><b>${Plek.titel(p)}.</b> ${t_(a>62?'noA':a>50?'noB':a>38?'noC':'noD',{w:t_(z==='z'?'plZuid':'plNoord')})}</p>`+k('noK1','no2')+k('noK2','no3')+k('noK3','no4')}
 if(o.id==='melk'){const k0=90-Math.abs(p.lat+29);h=st('me1')+`<p class="herken"><b>${Plek.titel(p)}.</b> ${t_(k0<5?'meA':k0<30?'meB':'meC',{n:Math.round(k0)})}</p>`+k('meK1','me2')+k('meK2','me3');kn=`<button class="vol" data-w="d:GC">${t_('meW')}</button>`}
 if(o.id==='licht'){h=st('li1')+`<dl class="soortl">${[1,2,3,4,5].map(i=>`<div><dt>${t_('liK'+i)}</dt><dd>${t_('liT'+i)}</dd></div>`).join('')}</dl>`;kn=`<button class="vol" data-w="r:25544">${t_('liW')}</button>`}
 if(o.id==='komeet')h=st('ko1')+k('koK1','ko2')+k('koK2','ko3');
 $('ondin').innerHTML=`${beeld(o.id)}<h2>${t_('o_'+o.id)}</h2>${h}${kn}`;App.toonVel('ondv')}
function begin(a){App=a;$('ondin').onclick=e=>{const b=e.target.closest('[data-w]');if(b)App.open(App.obj[b.dataset.w])}}
return{begin,afstand,lijkt,onderwerpen,bijna,rij,open,O}})();
