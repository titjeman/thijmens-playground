// Speelt een rijke wereld: zoekt steeds het dichtstbijzijnde dat nog niet gedaan is. Voor rijktest.py
// BOT(o): o.kijk = tellen rondkijken bij elke nieuwe plek, o.lui = 0 (goed) tot 1 (onhandig), o.spel = speel het verstopte spel als het er is
o=>{const G=window.__rb??={t:0,kijk:0,gez:new Set,mis:new Map,traag:[],wie:null,sinds:0};const s=Veld.v,b=s?.bl,R=b?.rijk;if(!R||s.af)return null;const hy=Math.hypot,n1=v=>Math.max(-1,Math.min(1,v)),h=a=>Math.atan2(Math.sin(a),Math.cos(a)),T=s.duurt||0,r={jx:0,jy:0,druk:0};if(b.fase==='feest')return r;
const vlieg=b.w==='vlieg',ga=(q,stop=0)=>{q=Rijk.L[b.w].weg?.(s,q)||q;const d=hy(q.x-s.x,q.z-s.z),w=h(Math.atan2(q.x-s.x,q.z-s.z)-s.yaw);if(d<stop)return d;if(vlieg&&(d>7||q.y-s.y>3||b.vlucht)){if(!b.vlucht)r.druk=T%.8<.3;else{r.jx=n1(-w*1.6);r.jy=Math.abs(w)>.9?-1:.3;r.druk=q.y+.6>s.y+(s.vy||0)*.4}}else{r.jx=Math.sin(-w);r.jy=Math.cos(w)}return d};
// het spel zelf: een onhandige speler ziet alles later en stuurt slordig
const S=R.bezig;if(S){const q=S.o.doel?.(S);G.traag.push(q&&[...q]);while(G.traag.length>1+(o.lui||0)*32)G.traag.shift();const p=G.traag[0]||q;if(p){const e=(o.lui||0);ga({x:p[0]+e*3*Math.sin(T*1.3),y:p[1]-1.9+e*2.2*Math.sin(T*.9),z:p[2]+e*3*Math.cos(T*1.7)});r.jx=n1(r.jx*(1-.25*e))}return S.o.bot?S.o.bot(S,r,o)||r:r}
if(G.kijk>0){G.kijk-=1/60;if(!b.vlucht)return r}
const l=[];const er=(id,q,x={})=>{if(!G.gez.has(id)&&(G.mis.get(id)||0)<T)l.push({id,x:q.x,y:q.y??s.H(q.x,q.z)+2,z:q.z,...x})};
for(const q of R.plekken)if(!q.klaar)er('p:'+q.id,{x:q.x,z:q.z,y:q.y??s.H(q.x,q.z)+4});for(const q of R.reeksen)if(q.n<q.p.length&&!(q.kan&&!q.kan(s)))for(const p of q.p)if(!p.aan)er('r:'+q.id+p.i,p,{bonus:12});
for(const q of R.bronnen)if(!q.weg&&q.r&&!(q.kan&&!q.kan(s)))er('b:'+q.id,q,{bonus:20,bron:q});for(const[i,g]of R.groepen.entries())if(g.o.beloning&&!g.beloond)er('g:'+i,{x:g.x,z:g.z},{groep:g});if(o.spel!==false&&!G.klaarspel)for(const q of R.spellen)if(q.st==='wacht'&&!q.rust)er('s:'+q.id,q,{spel:q});
const e=Rijk.L[b.w].botextra?.(s,b);if(e)for(const q of e)er(q.id,q,q);if(!l.length){r.klaar=1;return r}
let best=G.wie&&l.find(q=>q.id===G.wie);if(!best){const af=q=>hy(q.x-s.x,q.z-s.z)+1.5*Math.max(0,(q.y||0)-s.y)+14*Math.abs(h(Math.atan2(q.x-s.x,q.z-s.z)-s.yaw))-(q.bonus||0);best=l.sort((a,c)=>af(a)-af(c))[0];G.wie=best.id;G.sinds=T}
if(T-G.sinds>70){G.mis.set(best.id,T+90);G.op=(G.op||0)+1;(G.lijst??=[]).push(best.id);G.wie=null;if(G.op>14)r.klaar=1;return r}
if(best.groep){const g=best.groep,d=hy(g.x-s.x,g.z-s.z);if(d>g.r+8||b.vlucht){const a=Math.atan2(s.x-g.x,s.z-g.z);ga({x:g.x+Math.sin(a)*(g.r+6),y:s.H(g.x,g.z)-3,z:g.z+Math.cos(a)*(g.r+6)});if(b.vlucht&&d<g.r+13)r.druk=0}return r}
const q=best.bron,k=R.knop_;if(k&&(q&&q.hoe==='tik'&&hy(q.x-s.x,q.z-s.z)<q.r||best.spel||best.knop)){r.druk=T%.5<.2;return r}
if(q?.hoe==='stil'){if(ga(best,q.r*.6)<q.r*.6){r.jx=r.jy=0;r.druk=0}return r}if(q?.hoe==='schep'){ga({x:q.x+Math.sin(T*.4)*q.r*.5,y:q.y+.2,z:q.z+Math.cos(T*.4)*q.r*.5});return r}ga(best);return r}
