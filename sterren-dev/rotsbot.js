// Bot voor rotstest.py: loopt, springt, glijdt en drukt op knoppen zoals een speler
(()=>{const {sin,cos,PI,min,max,hypot,atan2,abs,random}=Math,n_=v=>max(-1,min(1,v)),hk=a=>atan2(sin(a),cos(a));let s,b,R,y0_,T0=0,t=0,was=0;
const pas=(jx=0,jy=0,druk=0)=>{s=Veld.v;b=s.bl;s.jx=jx;s.jy=jy;s.druk=!!druk;if(druk&&!was)Blij.druk(s);was=druk;t+=1/60;__stap(N+=1000/60)};
const wacht=(k,f)=>{for(let i=0;i<k*60;i++){if(f&&f())return true;pas()}return !f||f()};
const heb=id=>(b.mon||[]).includes(id),af=(x,z)=>hypot(x-s.x,z-s.z);
// loop naar een plek; loopt hij vast, dan een stukje opzij en een sprong
function loop(x,z,{r=1.2,max_=60,als,jump=0,v=1}={}){let vast=0,ox=s.x,oz=s.z,zij=0,k=0;for(let i=0;i<max_*60;i++){if(als?.())return true;if(b.han){pas(0,0,1);pas()}if(b.J?.weg&&s.y<-4&&s.op&&b.kt==='klimop'&&(y0_=1)){pas(0,0,1);for(let j=0;j<900&&b.klim;j++)pas(0,1);continue}if(af(x,z)<r)return true;const w=atan2(x-s.x,z-s.z)+(zij>0?(k%2?1.3:-1.3):0);zij-=1/60;pas(sin(s.yaw-w)*v,cos(s.yaw-w)*v,jump&&i%80<6);if(i%30===29){if(hypot(s.x-ox,s.z-oz)<.6&&b.st!=='glij'){vast++;zij=.9;k++}ox=s.x;oz=s.z}}return af(x,z)<r}
// druk op de knop zodra die k zegt
const druk=(k,m=4)=>{for(let i=0;i<m*60;i++){if(b.kt===k){pas(0,0,1);pas();return true}pas()}return false};
// spring over een gat naar een vloer
function hop(x,z,r,y){for(let p=0;p<4;p++){loop(s.x,s.z,{r:.1,max_:.2});pas();for(let i=0;i<60&&!s.op;i++)pas();const w0=()=>atan2(x-s.x,z-s.z);if(s.op){pas(sin(s.yaw-w0()),cos(s.yaw-w0()),1)}for(let i=0;i<600;i++){const d=af(x,z),v=min(1,d/2.5);pas(sin(s.yaw-w0())*v,cos(s.yaw-w0())*v);if(s.op)break}if(af(x,z)<r+1&&abs(s.y-y)<1.2){loop(x,z,{r:r*.35,max_:3});return true}if(s.y<y-6)return false}return false}
const pluk=(id,m=30)=>{const q=R.bronnen.find(q=>q.id===id);if(!q)return heb(id);for(let i=0;i<4&&!heb(id);i++){loop(q.x,q.z,{r:q.hoe==='tik'?max(1.4,q.r*.7):.6,max_:m,als:()=>heb(id)||q.hoe==='tik'&&b.kt===q.kn&&af(q.x,q.z)<q.r});if(q.hoe==='tik')druk(q.kn);else wacht(q.hoe==='stil'?3:.5,()=>heb(id))}return heb(id)};
const glij=(route,stop)=>{for(let i=0;i<70*60;i++){if(b.st==='loop'||stop?.())return;let jx=0,jy=.2,d=0;if(b.st==='glij'){if(s.z<-60&&s.z>-200)jx=route===1?1:route===2?-1:0;else{const q=[...b.X.map(q=>({...q,r:0})),...b.X2].find(q=>q.r===b.rt&&!q.weg&&q.z>s.z+1);if(q)jx=n_(-(q.d-b.d)*.5)}}if(b.st==='vlucht')d=1;pas(jx,jy,d)}};
const slee=()=>{for(let i=0;i<5;i++){const q=b.sp;if(!q){pas();continue}loop(q.x,q.z,{r:2.4,max_:20});if(druk('slee',1))return true}return false};
const route={
 klif:{
  rijptuin(){wacht(2);const a=pluk('mi_rijp');loop(...b.kijker,{r:2,max_:20});druk('kijk');wacht(3.8);return a},
  naar_grot(){if(!slee())return 0;glij(1,()=>b.rt===1&&s.z>-34);druk('af',2);wacht(.6);return b.st==='loop'&&b.rt===1},
  ijsgrot(){const a=pluk('mi_varen'),c=pluk('mi_pekel');loop(b.ei.x+3,b.ei.z,{r:2.5,max_:20});druk('dicht');wacht(4);return a&&c},
  sprong(){if(!slee())return 0;glij(0);return s.z>200},
  ijspijpen(){for(const q of b.pijp){loop(q.x,q.z+1.5,{r:1.2,max_:20});druk('tikt',2);wacht(.3)}wacht(3.5);return pluk('mi_blauw')},
  lenzen(){for(const q of b.lens)for(let i=0;i<9&&!q.ok;i++){loop(q.x,q.z+2,{r:1.4,max_:25});druk('draai',2);wacht(.5)}wacht(1);return pluk('mi_gas')},
  kanon(){loop(b.kan.x,b.kan.z+5,{r:1.5,max_:30});druk('kanon');for(let i=0;i<14*60&&b.st==='schiet';i++){const u=b.u,doel=u<.2?0:u<.29?6:u<.39?-5:u<.47?3:u<.58?9:u<.68?-8:u<.78?2:0;pas(n_((doel-b.lx)*.4-b.lv*.08),0)}return heb('mi_ring')},
  schansen(){if(!slee())return 0;const k0=b.kris;glij(2,()=>s.z>150&&b.st==='glij');druk('af',1);wacht(.8);return b.kris-k0>4},
  ijstoren(){loop(8,180,{r:1.5,max_:30});loop(22.4,225,{r:1.2,max_:30});return pluk('mi_ammo')},
  sprong2(){loop(38,250,{r:3,max_:12});wacht(6,()=>s.op);return s.z>200&&s.y<-90}},
 bak:{
  holle_rots(){const [p,q]=b.extra;loop(p.x-3,p.z,{r:3,max_:30,als:()=>b.kt==='til'&&b.W.bij(s,b)===p});druk('til');wacht(1);loop(30,45,{r:2,max_:10});druk('gooi');wacht(2.5);const a=pluk('bn_klei');loop(q.x,q.z-2,{r:3.4,max_:30,als:()=>b.kt==='til'});druk('til');wacht(1);loop(34,57,{r:2,max_:10});druk('gooi');wacht(4);return pluk('bn_kristal')&&a},
  springveld(){const q=b.pads[0];loop(q.x,q.z,{r:1.2,max_:40});let k=0;for(let i=0;i<70*60&&!heb('bn_gruis');i++){const d=af(q.x,q.z),w=atan2(q.x-s.x,q.z-s.z),v=min(1,d);pas(sin(s.yaw-w)*v,cos(s.yaw-w)*v)}return heb('bn_gruis')},
  aders(){const q=b.extra[3];loop(q.x,q.z+2,{r:3.4,max_:40,als:()=>b.kt==='til'});druk('til');wacht(1);druk('gooi');wacht(3);return pluk('bn_ader')},
  nightingale(){loop(b.tag.x,b.tag.z,{r:2,max_:40});for(let i=0;i<9*60&&!heb('bn_zout');i++)pas(0,0,b.kt==='blaas'||was);wacht(3);return heb('bn_zout')},
  slapend_ei(){loop(b.ei.x+9,b.ei.z,{r:2,max_:30});druk('dicht');wacht(3);return true},
  eilandjes(){for(let p=0;p<6;p++){let i=0;loop(b.V[0].x,b.V[0].z,{r:4.5,max_:40});for(;i<11;i++){const q=b.V[i];if(!hop(q.x,q.z,q.r,q.y))break}window.EI=(window.EI||'')+i+' ';if(i===11)break}return pluk('bn_suiker')||(console.log(EI),0)},
  varende_rots(){for(let p=0;p<4&&!heb('bn_magneet');p++){loop(44,55,{r:3,max_:50});let q=null;wacht(40,()=>q=b.boot.find(q=>af(q.x,q.z)<9&&q.y-s.H0(q.x,q.z)<3&&sin(.67)*q.x+cos(.67)*q.z>60));if(!q)continue;loop(q.x,q.z,{r:1,max_:1});for(let i=0;i<9*60;i++){const w=atan2(q.x-s.x,q.z-s.z),d=af(q.x,q.z);pas(sin(s.yaw-w)*min(1,d),cos(s.yaw-w)*min(1,d),!((s.y>q.y-.4)||i%90>5));if(s.op&&s.y>q.y-.5&&d<2)break}for(let i=0;i<45*60&&af(b.hoog[0],b.hoog[2])>12;i++){const w=atan2(q.x-s.x,q.z-s.z),d=af(q.x,q.z);pas(sin(s.yaw-w)*min(1,d*.5),cos(s.yaw-w)*min(1,d*.5));if(s.y<q.y-3)break}if(af(b.hoog[0],b.hoog[2])<14)hop(b.hoog[0],b.hoog[2],4.5,b.hoog[1]);wacht(1,()=>heb('bn_magneet'))}return heb('bn_magneet')}},
 lied:{
  veld(){for(let i=0;i<14;i++){const q=b.F[(i*17)%b.F.length];loop(q.x,q.z,{r:.9,max_:8})}return true},
  waterval(){const q=b.drup,p=b.valp;loop(p[0]-sin(atan2(-6,94))*9,p[2]-9,{r:2,max_:40});loop(q.x,q.z,{r:2.6,max_:20});druk('raak');wacht(1);loop(p[0],p[2]-10,{r:2,max_:20});return !b.brug.uit},
  regenboog(){loop(b.voet[0],b.voet[2],{r:1.6,max_:40});const e=[b.brug.x*2-b.voet[0],b.brug.z*2-b.voet[2]];loop(...e,{r:2,max_:40});return pluk('ln_dauw')},
  duik(){loop(b.valp[0],b.valp[2]-8,{r:4,max_:20});wacht(5,()=>s.op);return s.y<20},
  bos(){for(const q of b.bomen){if(b.gezongen>=20)break;if(!q.groot&&!q.w)loop(q.x,q.z,{r:3,max_:12})}wacht(2);return pluk('ln_hars')},
  meertjes(){const [a,c]=b.meren;loop(a.x,a.z,{r:a.r,max_:40});druk('schep');loop(b.kom.x,b.kom.z,{r:4,max_:20});druk('giet');wacht(1);loop(c.x,c.z,{r:c.r,max_:20});druk('schep');loop(b.kom.x,b.kom.z,{r:4,max_:20});druk('giet');wacht(2);const q=b.spd[0];loop(q.x,q.z,{r:.8,max_:12,jump:1});wacht(5);return heb('ln_blauw')&&heb('ln_rood')&&heb('ln_paars')},
  zilverknop(){loop(b.ei.x,b.ei.z+9,{r:2,max_:40});druk('dicht');wacht(3);return true},
  zangbloemen(){const m=[s.x,s.z];loop(b.zk.position.x+3,b.zk.position.z+3,{r:2,max_:40});for(let i=0;i<80*60&&b.z_.st!=='open';i++){const z=b.z_;if(z.st==='na'){const q=b.zf[b.zlied[z.i]];loop(q.x,q.z,{r:1.7,max_:6});if(b.z_===z)loop(b.zk.position.x+(q.x-b.zk.position.x)*.5,b.zk.position.z+(q.z-b.zk.position.z)*.5,{r:1,max_:2})}else pas()}wacht(1.5);return pluk('ln_nectar')},
  zweefzaden(){const q=b.pb[0];for(let p=0;p<4&&b.sterren<5;p++){loop(q.x,q.z,{r:3,max_:40});druk('hang');for(let i=0;i<40*60&&b.hang;i++){let m=null,md=1e9;for(const e of b.ster)if(!e.weg){const d=hypot(e.x-s.x,e.z-s.z)+20*abs(hk(atan2(e.x-s.x,e.z-s.z)-s.yaw));if(d<md){md=d;m=e}}const w=m?hk(atan2(m.x-s.x,m.z-s.z)-s.yaw):0;pas(n_(-w*2),.4)}wacht(1)}heb('ln_pluis')||console.log('zaad',JSON.stringify({s:[s.x,s.y,s.z].map(Math.round),g:Math.round(s.H0(s.x,s.z)),n:b.sterren,hang:!!b.hang,pb:b.pb.map(q=>[q.x,q.z].map(Math.round)),bl:s.blok.filter(q=>af(q[0],q[1])<9).map(q=>q.slice(0,5).map(v=>+(+v).toFixed(1))),st:b.ster.map(q=>[q.x,q.y,q.z,q.weg||0].map(Math.round).join())}));return heb('ln_pluis')}}};
// jungle: over wortels en takken, slingeren, door de holle boom
const wp=(x,z)=>RijkBos.wp(x,z);const lijnloop=(pts,o={})=>{for(const p of pts.map(p=>wp(...p)))if(!loop(p[0],p[1],{r:.8,max_:14,...o}))return false;return true};
route.jungle={
  moederboom(){loop(...wp(0,18),{r:2.5});loop(...wp(1,33),{r:2});const M=b.J,q=M.weg[0];loop(q[0].x+(q[0].x-q[2].x)*.8,q[0].z+(q[0].z-q[2].z)*.8,{r:1.5,max_:30});loop(q[0].x,q[0].z,{r:1.2,max_:30});for(const p of q.slice(1,6))loop(p.x,p.z,{r:.7,max_:8});const a=pluk('ju_hars');for(const p of q.slice(6))loop(p.x,p.z,{r:.7,max_:8});return a&&s.y>12},
  takkenweg(){for(const p of b.J.weg[1])loop(p.x,p.z,{r:.8,max_:8});return pluk('ju_orchi')&&s.y>12},
  uitkijk(){for(const k of[2,3])for(const p of b.J.weg[k])loop(p.x,p.z,{r:.9,max_:9});const ok=druk('kabel',3);wacht(9,()=>!b.kab);wacht(1);return ok&&s.y<-6},
  ketel(){return pluk('ju_ketel')},
  boomvaren(){lijnloop([[-43,57],[-25,46],[-20,38],[-34,19]],{r:2,max_:30});loop(b.J.bv[0].x,b.J.bv[0].z,{r:2,max_:20});druk('schud');wacht(1);return heb('ju_spoor')},
  poel(){lijnloop([[-50,-16]],{r:2,max_:30});const q=b.J.vlp;loop(q.x+3.2,q.z,{r:1,max_:30,v:.5});wacht(9,()=>heb('ju_vleugel'));return heb('ju_vleugel')},
  bekers(){lijnloop([[-26,-4],[6,-6],[28,-14],[55,-35]],{r:2,max_:40});return pluk('ju_beker')},
  holle_reus(){lijnloop([[40,2],[14,38],[20,41]],{r:1.5,max_:40});const a=pluk('ju_mos');lijnloop([[31,67]],{r:1.5});return a},
  wurgvijg(){lijnloop([[24,86],[12,99]],{r:1.5,max_:30});druk('dicht');wacht(2);return true},
  slingeren(){lijnloop([[24,86],[31,68]],{r:2,max_:30});let ok=0;for(const q of b.J.sl.L){for(const k of[1,-1]){loop(q.x+q.dx*8.6*k,q.z+q.dz*8.6*k,{r:1.2,max_:45,als:()=>b.kt==='pakl'});if(b.kt!=='pakl')continue;druk('pakl');const z0=Math.sign((s.x-q.x)*q.dx+(s.z-q.z)*q.dz);for(let i=0;i<500&&b.han;i++){const v=q.om,w=atan2(q.dx,q.dz)+(v<0?PI:0);pas(sin(s.yaw-w),cos(s.yaw-w),q.th*-z0>.62&&v*-z0>.02)}wacht(3,()=>s.op);if(s.y>-4&&Math.sign((s.x-q.x)*q.dx+(s.z-q.z)*q.dz)===-z0)ok++;break}}window.LOS=ok;return ok>=2},
  roepers(){wacht(5,()=>s.op);for(let i=0;i<14;i++){const p=R.reeksen[0].p.filter(p=>!p.aan).sort((a,c)=>af(a.x,a.z)-af(c.x,c.z))[0];if(!p)return true;const noord=(X,Z)=>{const [x,z]=RijkBos.lp(X,Z);return Math.hypot(x-24,z-86)<26||z>70};if(noord(p.x,p.z)&&!noord(s.x,s.z))lijnloop([[14,38],[20,41],[31,67],[24,84]],{r:1.6,max_:40});else if(!noord(p.x,p.z)&&noord(s.x,s.z))lijnloop([[24,84],[31,67],[20,41],[14,38]],{r:1.6,max_:40});loop(p.x,p.z,{r:2.2,max_:45});if(s.y<-4){const k=b.J.kw.slice().sort((a,c)=>af(a.a[0],a.a[2])-af(c.a[0],c.a[2]))[0];loop(k.a[0],k.a[2],{r:1.2,max_:30,als:()=>s.y>-4})}}return !R.reeksen[0].p.some(p=>!p.aan)}};
// kloof: zweven van richel naar richel, klimmen langs wortels
const doel=(x,y,z,m=60)=>{for(let i=0;i<m*60&&b.zw_;i++){const w=hk(atan2(x-s.x,z-s.z)-s.yaw),d=af(x,z);pas(n_(-w*2),s.y-y>d*.3?1:s.y<y+d*.2?-.6:.1)}return af(x,z)<9&&abs(s.y-y)<5};
const zweefvan=i=>{const q=b.J.bl[i];loop(q[0],q[2],{r:1.8,max_:40});return druk('bladz',2)};
const klimop=(i)=>{const k=b.J.kw[i];loop(k.a[0],k.a[2],{r:1.6,max_:40});if(!druk('klimop',2))return 0;for(let j=0;j<1500&&b.klim;j++)pas(0,1);wacht(.5);return s.y>k.b[1]-1.5};
const naast=(z,y)=>b.J.kw.map((k,i)=>[i,abs(k.a[1]-y)*3+af(k.a[0],k.a[2])]).sort((a,c)=>a[1]-c[1])[0][0];
route.kloof={
  korst(){return pluk('kl_korst')},
  naald(){if(!zweefvan(0)&&!zweefvan(1))return 0;const N=b.J.nest;doel(N[0]+1.4,N[1],N[2]+1.4);wacht(2,()=>s.op);window.NA=[s.x,s.y,s.z];return pluk('kl_veer',6)},
  warme_lucht(){pas(0,1);const p=b.J.op_[0];for(let i=0;i<120&&s.op;i++)pas(0,1);druk('bladz',2);doel(p[0],p[2],p[1]);for(let i=0;i<30*60&&b.zw_&&!heb('kl_zaad');i++){const w=hk(atan2(p[0]-s.x,p[1]-s.z)-s.yaw);pas(n_(-w*2),-.8)}return heb('kl_zaad')},
  hoge_richel(){const q=R.bronnen.find(q=>q.id==='kl_mos');if(!q)return heb('kl_mos');doel(q.x,q.y,q.z);wacht(3,()=>s.op);return pluk('kl_mos')},
  bodem(){if(!zweefvan(2))return 0;const q=R.bronnen.find(q=>q.id==='kl_laag');doel(q.x,q.y,q.z);wacht(3,()=>s.op);if(s.y<q.y-4){klimop(b.J.kw.map((k,i)=>[i,af(k.b[0],k.b[2])*0+Math.hypot(k.b[0]-q.x,k.b[2]-q.z)+3*abs(k.b[1]-q.y)]).sort((a,c)=>a[1]-c[1])[0][0])}return pluk('kl_laag')},
  klim(){return klimop(naast(s.z,s.y))},
  wandwater(){const q=R.bronnen.find(q=>q.id==='kl_wand');return pluk('kl_wand',60)},
  val(){const q=R.bronnen.find(q=>q.id==='kl_nevel');return pluk('kl_nevel',90)}};
// de slapende lampen: steeds naar de dichtstbijzijnde die nog slaapt
const lamp=()=>{pas();wacht(12,()=>s.op&&s.y-s.H0(s.x,s.z)<1);const q=R.reeksen.find(q=>q.id==='lampen');for(let i=0;i<14;i++){const p=q.p.filter(p=>!p.aan).sort((a,c)=>af(a.x,a.z)-af(c.x,c.z))[0];if(!p)return true;if(i===13)console.log('lamp',[p.x,p.y,p.z,s.x,s.y,s.z].map(q=>q.toFixed(1)).join(),q.n);if(!loop(p.x,p.z,{r:2.4,max_:40}))p.x+=0}return!q.p.some(p=>!p.aan)};route.bak.lampen=lamp;route.lied.lampen=lamp;
window.Bot={route,begin(){s=Veld.v;b=s.bl;R=b.rijk;t=0;was=0;for(let i=0;i<30;i++)pas()},
 doe(w,n){const t0=t,m0=(b.mon||[]).length;let ok=0;ok=!!route[w][n]();return{t:t-t0,ok,m:(b.mon||[]).slice(m0),w:[s.x,s.y,s.z].map(q=>q.toFixed(1)).join()+' '+(b.til?'til'+b.til.i+b.til.st+b.til.u:'')+b.kt+' '+(b.st||'')}},
 geheim(w){const id={klif:'mi_hart',bak:'bn_hart',lied:'ln_zaad',jungle:'ju_zaad',kloof:'kl_hart'}[w],e=b.ei||{...(b.J||b.KL_).kl,r:w==='kloof'?1:4};s.x=e.x+(w==='klif'?6:0);s.z=e.z+(w==='klif'?3:12);if(w==='kloof'){const q=b.J.op(e.z+9,-RijkBos.VAR.sp,-20);s.x=q[0];s.z=q[2]}s.y=s.cy=s.H0(s.x,s.z);if(w==='klif')b.sp={x:s.x+9,z:s.z};pas();loop(e.x,e.z,{r:e.r+3,max_:10});const a=druk('open');wacht(3.5);return[a,pluk(id)]},
 vallende_ster(w){const id={klif:'mi_ster',bak:'bn_ster',lied:'ln_ster'}[w];wacht(42);return pluk(id,80)},
 verdwaald(w){const a=b.leefG.find(g=>g.wat==='verdwaald'),q=a.l[0],t0=t;s.x=q.x+12;s.z=q.z;s.y=s.cy=s.H0(s.x,s.z);if(b.st)b.st='loop';wacht(.5);loop(q.x,q.z,{r:3,max_:20});for(let i=0;i<8&&q.st!==2;i++)loop(...a.thuis,{r:3,max_:25});return[q.st===2,(b.mon||[]).join(),Math.round(t-t0),q.st,[q.x,q.z,s.x,s.z,...a.thuis].map(Math.round).join()]},
 spel(w,id,niv,k,n){let g=0;const S=R.spellen.find(q=>q.id===id),Q=Monster.S(),goed=k==='goed';for(let p=0;p<n;p++){Q.nv[id]=niv-1;S.rust=0;b.fase='vrij';b.mon=[];s.x=S.x;s.z=S.z;s.y=s.cy=s.H0(s.x,s.z);s.vy=0;if(b.st)b.st='loop';S.st='wacht';R.bezig=null;S.start();const m0=Rijk.gebeurd.filter(q=>q.wat==='gehaald').length;let rt=0,jx=0,jy=0,dr=0,wv=0,mv=0,ox,oz;for(let i=0;i<150*60&&S.st==='speel';i++){rt-=1/60;
   if(id==='schansen'){if(rt<0){rt=goed?.05:.3;const q=(S.L||[]).find(q=>!q.st&&q.z>s.z+1);const f=q?q.x-s.x+(goed?0:(random()-.5)*4.5):0;jx=n_(-f*.45);dr=0}pas(jx,.2,dr)}
   else if(id==='toren'){if(b.til){if(b.til.u>=1&&af(b.S0[0],b.S0[1])<16){const l=1.1+af(b.S0[0],b.S0[1])*.035,v=[1.25,1.55,1.9][niv-1];wv+=1/60;const uit=!goed||abs(b.uitw)<[1.3,1.1,.9][niv-1]*(.9+.25*random());if(uit&&wv>.6&&random()<.06)pas(0,0,1);else pas()}else{const q=atan2(b.S0[0]-s.x,b.S0[1]-s.z);pas(sin(s.yaw-q),cos(s.yaw-q))}}else{wv=0;const q=b.R.slice(0,6).filter(q=>q.st==='ligt').sort((a,c)=>af(a.x,a.z)-af(c.x,c.z))[0];if(!q){pas();continue}loop(q.x,q.z,{r:q.r+1,max_:5,als:()=>b.kt==='til'||S.st!=='speel'});if(b.kt==='til'){pas(0,0,1);pas()}}}
   else if(id==='lianen'){if(b.han){const q=b.han.q,w=atan2(q.dx,q.dz)+(q.om<0?PI:0);if(!S.dt||q!==S.dq){S.dq=q;S.dt=goed?.5+.16*(random()-.5):.12+.95*random()}pas(sin(s.yaw-w),cos(s.yaw-w),q.om>0&&q.th>S.dt)}else{const q=b.J.ls.L[S.i+1]||{x:s.x,z:s.z+1},w=atan2(q.x-s.x,q.z-s.z);pas(sin(s.yaw-w)*(goed?1:.6),cos(s.yaw-w)*(goed?1:.6))}}
   else if(id==='duik'){const D=S.p,g=b.zw_;if(!g){pas(0,0,b.kt==='bladz'&&i%4<2);continue}if(rt<0){rt=goed?.12:.5;const w=hk(atan2(D.p[0]-s.x,D.p[2]-s.z)-s.yaw)+(goed?0:(random()-.5)*1),d=hypot(D.p[0]-s.x,D.p[2]-s.z),e=s.y-D.p[1];jx=n_(-w*2);jy=goed?n_(([7.4,8,8.6][niv-1]-8+(d-7)*.4)/3.5):random()*1.3-.3}pas(jx,jy)}
   else{const q=id==='dwaallicht'?S.p:S.nu?.();if(!q){pas();continue}if(rt<0){rt=goed?.1:.45;const w=atan2(q.x-s.x,q.z-s.z)+(goed?0:(random()-.5)*1.5),v=id==='dwaallicht'&&af(q.x,q.z)<2?.3:goed?1:.82;jx=sin(s.yaw-w)*v;jy=cos(s.yaw-w)*v}if(i%20===0){mv=hypot(s.x-(ox??0),s.z-(oz??0))<.5;ox=s.x;oz=s.z}pas(jx,jy,mv&&i%20<3)}}
  if(id==='schansen'&&goed&&p<2)console.log(niv,S.L.map(q=>q.raak?1:0).join(''),b.st);if(Rijk.gebeurd.filter(q=>q.wat==='gehaald').length>m0)g++;b.fase='vrij';document.getElementById('vblijk')?.remove();b.kaart=0;for(let i=0;i<20;i++)pas()}return g}};})()
