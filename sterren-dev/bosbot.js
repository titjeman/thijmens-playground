// Speelt een eerste bezoek aan de jungle zoals een nieuwsgierige speler: planten vinden, proberen, de vier plekken, de avond, het grote dier, de bloei. Na rotsbot.js laden.
window.Bos=(()=>{const {sin,cos,PI,min,max,hypot,atan2,abs}=Math,hk=a=>atan2(sin(a),cos(a));let s,b,R,K,G,J,fout=[];
const pas=(jx=0,jy=0,d=0)=>{s.jx=jx;s.jy=jy;s.druk=!!d;if(d)Blij.druk(s);__stap(N+=1000/60)},st=(n,f)=>{for(let i=0;i<n*60;i++){if(f?.())return true;pas()}return false};
const af=(x,z)=>hypot(x-s.x,z-s.z);
function ga(x,z,{r=1.4,t=40,als}={}){let ox=s.x,oz=s.z,zij=0,k=0;for(let i=0;i<t*60;i++){if(als?.()||af(x,z)<r)return true;const w=atan2(x-s.x,z-s.z)+(zij>0?(k%2?1.2:-1.2):0);zij-=1/60;pas(sin(s.yaw-w),cos(s.yaw-w));if(i%30===29){if(hypot(s.x-ox,s.z-oz)<.6){zij=1.1;k++;if(k%3===0&&s.op)pas(0,1,1)}ox=s.x;oz=s.z}}return false}
const via=(l,o)=>{for(const p of l)ga(...RijkBos.wp(...p),{r:2.2,t:25,...o})};
const kijk=(x,z)=>{for(let i=0;i<60;i++){s.yaw+=hk(atan2(x-s.x,z-s.z)-s.yaw)*.15;s.draai=s.yaw;pas()}};
const druk=(ks,t=2)=>{for(let i=0;i<t*60;i++){if([].concat(ks).includes(R.knop_?.k||b.kt)){pas(0,0,1);return true}pas()}return false};
// gooi zo dat hij bij dit punt landt: zoekt de beste kracht
const gooi=(k,x,y,z)=>{G.bot=1;kijk(x,z);const d=af(x,z),h=y-(s.y+1.5);let best=.3,bs=1e9;for(let u=0;u<=1;u+=.02){const v=6.4+9.6*u,e=.72+.1*u+max(-.3,min(.4,-(s.pit||0))),c=v*cos(e),q=d/c,Y=v*sin(e)*q-4.8*q*q;if(abs(Y-h)<bs){bs=abs(Y-h);best=u}}G.gooi(best,k);st(1.6);return bs};
const klim=(t=30)=>{if(!druk(['klimr','klimop','klimd']))return false;for(let i=0;i<t*60&&b.klim;i++)pas(0,1);return !b.klim};
function begin(){s=Veld.v;b=s.bl;R=b.rijk;K=b.KW;G=K.G;J=RijkBos.J;for(let i=0;i<30;i++)pas()}
const pl=i=>K.plek[i],vind=k=>{const p=G.natuur.find(q=>q.k===k);if(G.heb.includes(k))return true;ga(p.x,p.z,{r:2.2});return druk('neem')&&G.heb.includes(k)};
const D={
 veer(){return vind('veer')&&(st(1),1)},
 stuiter(){const p=G.natuur.find(q=>q.k==='veer');let h=0;for(let i=0;i<9*60;i++){const w=atan2(p.x-s.x,p.z-s.z);pas(sin(s.yaw-w),cos(s.yaw-w));h=max(h,s.y-s.H0(s.x,s.z))}D.hoog=h;return h>5},
 rank(){return vind('rank')},
 klimmen(){const q=G.items.find(q=>q.k==='rank'&&q.vast);ga(q.klim.a[0],q.klim.a[2],{r:1.2});const ok=klim();const y=s.y;st(1);D.y=y;return ok&&y>8},
 gloei(){via([[1,46],[-20,46]]);return vind('gloei')},
 bron(){via([[-44,44],[-60,43],[-71,54]]);const q=pl(0);D.o=[s.x,s.y,s.z].map(v=>v.toFixed(0)).join()+' d'+af(q.d[0],q.d[2]).toFixed(0);if(af(q.d[0],q.d[2])>20)ga(q.d[0],q.d[2],{r:16,t:10});for(let i=0;i<3&&!q.bezig;i++)gooi('rank',...q.d);return st(14,()=>q.aan)},
 grot(){const q=pl(3),P=J.HOL[0].p;via([[-60,43],[-44,48],[-43,57]]);ga(J.KT[0],J.KT[1],{r:3,t:20});ga(P[0][0],P[0][1],{r:2.2,t:25});for(const p of P.slice(1))ga(p[0],p[1],{r:2,t:12});D.o=[s.x,s.y,s.z].map(v=>v.toFixed(0)).join();G.kies('gloei');if(!q.bezig)gooi('gloei',q.x,q.d[1]-1,q.z);return st(6,()=>q.aan)},
 uit_grot(){for(const p of [...J.HOL[0].p].reverse())ga(p[0],p[1],{r:1.6,t:10});const w=J.KT;ga(w[0],w[1],{r:3,t:10});const k=b.J.kw.slice().sort((a,c)=>af(a.a[0],a.a[2])-af(c.a[0],c.a[2]))[0];ga(k.a[0],k.a[2],{r:1.2,t:25});return klim()&&s.y>-5},
 lok(){via([[-34,18],[-40,-2]]);return vind('lok')},
 dieren(){ga(...RijkBos.wp(-46,-10),{r:3});const a=b.J.kud.L[0];gooi('lok',s.x+sin(s.yaw)*7,s.y,s.z+cos(s.yaw)*7);return st(25,()=>b.J.kud.L.some(a=>a.eet))},
 dierstuit(){const q=G.items.filter(q=>q.k==='lok'&&!q.vast&&!q.weg).pop();if(!q)return 0;gooi('veer',q.x+1,q.y,q.z);return st(12,()=>G.ds)},
 combo(){ga(...RijkBos.wp(-26,-4),{r:2});const p=[s.x+sin(s.yaw)*6,s.z+cos(s.yaw)*6];gooi('veer',p[0],s.H0(...p),p[1]);const q=G.items.filter(q=>q.k==='veer'&&!q.vast).pop();if(!q)return 0;gooi('gloei',q.x,q.y+1,q.z);const a=q.gloei;gooi('rank',q.x,q.y+1,q.z);st(3);return a&&q.steel},
 wortel(){via([[-34,18],[-30,34]]);const q=pl(1),P=J.HOL[1].p;for(const p of P.slice(0,3))ga(p[0],p[1],{r:1.4,t:20});D.o=[s.x,s.y,s.z].map(v=>v.toFixed(0)).join();if(!q.bezig)gooi('lok',q.x,q.d[1],q.z);return st(12,()=>q.aan)},
 uit_wortel(){for(const p of [...J.HOL[1].p].reverse().slice(1))ga(p[0],p[1],{r:1.3,t:15});ga(...RijkBos.wp(-26,40),{r:2});return s.y>-1},
 nest(){const M=b.J,q=M.weg[0];ga(q[0].x+(q[0].x-q[2].x),q[0].z+(q[0].z-q[2].z),{r:1.5});for(const p of [...q,...M.weg[1]])ga(p.x,p.z,{r:.8,t:8});for(const p of M.weg[2]){ga(p.x,p.z,{r:.9,t:8});if(af(pl(2).x,pl(2).z)<15)break}const t=pl(2);D.o=[s.x,s.y,s.z].map(v=>v.toFixed(0)).join()+' d'+af(t.x,t.z).toFixed(0);for(let i=0;i<3&&!t.bezig;i++)gooi('lok',t.d[0],t.d[1],t.d[2]);return st(9,()=>t.aan)},
 bloei(){return st(16,()=>K.st.b)&&st(12,()=>K.kroon.g>=1)},
 kroon(){const M=b.J;for(const p of [...M.weg[2]].reverse().filter(p=>hypot(p.x-s.x,p.z-s.z)<60))0;const e=M.weg[0].at(-1);if(s.y<10){const q=M.weg[0];ga(q[0].x+(q[0].x-q[2].x),q[0].z+(q[0].z-q[2].z),{r:1.5,t:60});for(const p of q)ga(p.x,p.z,{r:.8,t:8})}else{const i=M.weg[2].map((p,i)=>[i,af(p.x,p.z)]).sort((a,c)=>a[1]-c[1])[0][0];for(const p of [...M.weg[1],...M.weg[2].slice(0,i)].reverse())ga(p.x,p.z,{r:.8,t:9})}for(const p of K.kroon.q)ga(p.x,p.z,{r:.7,t:8});ga(J.MB[0]+RijkBos.VAR.sp*3.2,J.MB[1]+2,{r:1,t:6});ga(J.MB[0]+3.4,J.MB[1],{r:1.6,t:6});druk('pluk',1);D.o=[s.x,s.y,s.z].map(v=>v.toFixed(0)).join();return s.y>36},
 reus(){const a=K.reus;if(!st(1,()=>a.aan)){let i=0;while(!a.aan&&i++<400)st(1)}const u=RijkBos.wp(0,-10);if(s.y>5){ga(J.MB[0]+14,J.MB[1]-14,{r:3,t:8});st(4)}ga(...u,{r:5,t:60});for(let k=0;k<7;k++){for(let i=0;i<60*60&&af(a.x,a.z)>18;i++){const w=atan2(a.x-s.x,a.z-s.z);pas(sin(s.yaw-w),cos(s.yaw-w))}gooi('lok',s.x+(a.x-s.x)*.35,s.y,s.z+(a.z-s.z)*.35);if(!st(16,()=>a.nek>.92))continue;const h=[a.x+sin(a.h)*10.6,a.z+cos(a.h)*10.6];ga(...h,{r:1.6,t:12});if(!klim())continue;D.o='rug '+(s.y-a.y).toFixed(1);if(!st(4,()=>K.rit))continue;let t=0;while(t++<170&&!K.lr){st(1);if(s.y<a.y+8)break}D.o+=' rots '+!!K.lr+' '+t;if(K.lr){const w=K.rots;st(3);for(let i=0;i<8*60&&af(w.x,w.z)>1.5;i++){const q=atan2(w.x-s.x,w.z-s.z);pas(sin(s.yaw-q),cos(s.yaw-q),s.op&&af(w.x,w.z)>3.9&&i%30===0)}druk('pluk',1);D.o+=' '+(s.y-w.y).toFixed(1)}return !!K.lr}return 0}};
Object.assign(D,{
 zwerm(){ga(...RijkBos.wp(4,4),{r:3,t:60});const p=[s.x+sin(s.yaw)*7,s.z+cos(s.yaw)*7];gooi('lok',p[0],s.H0(...p),p[1]);const q=G.items.filter(q=>q.k==='lok'&&!q.vast).pop();if(!q)return 0;gooi('gloei',q.x,q.y+.6,q.z);if(!q.zwerm)return 0;ga(q.x,q.z,{r:1,t:8});let h=0;st(9,()=>{h=max(h,s.y-q.y);return 0});D.o='hoogte '+h.toFixed(1);return h>5},
 maan(){const q=K.sl.filter(q=>q.o>.7).sort((a,c)=>af(a.x,a.z)-af(c.x,c.z))[0];if(!q)return 0;ga(q.x,q.z,{r:1.5,t:40});return druk('maan')},
 reiger(){const p=RijkBos.wp(-46,-10);ga(...p,{r:3,t:60});gooi('gloei',s.x+sin(s.yaw)*5,s.y,s.z+cos(s.yaw)*5);return st(40,()=>K.rg)},
 tot15(){const l=[[-26,-4],[0,8],[-14,47],[0,18]];let i=0;while(s.duurt<905&&i<60)ga(...RijkBos.wp(...l[i++%4]),{r:3,t:30}),st(3);return 1}});
const pauze=k=>{const x=s.x,z=s.z;for(let i=0;i<k*60;i++)pas(.35*sin(i/90),i%240<60&&hypot(s.x-x,s.z-z)<4&&s.y-s.H0(s.x,s.z)<1?.4:0)};
return{D,begin,pauze,doe(n){const t0=s.duurt;let ok=0;D.o='';try{ok=!!D[n]()}catch(e){fout.push(n+' '+e.message+' '+(e.stack||'').split('\n')[1])}return[n,ok,+(s.duurt-t0).toFixed(0),D.o||'',[s.x,s.y,s.z].map(v=>v.toFixed(1)).join()]},log:()=>Rijk.gebeurd.filter(q=>q.wat!=='spel').map(q=>[q.t,q.wat,q.id]),fout:()=>fout}})();
