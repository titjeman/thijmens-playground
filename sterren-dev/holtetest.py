# De twee holtes in de jungle (grot achter de waterval, wortelkamer): kun je door een wand, door de vloer, of komt de camera in de rots? python3 holtetest.py [app] [beeldmap] [sterren,komma]
# Meet tegen de driehoeken die echt getekend worden, niet tegen de rekenvorm. Rekent in eigen stappen (60 beelden per tel, en 10 per tel), dus hangt niet af van hoe snel de machine is.
import subprocess,time,sys,os,json,shutil,io
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.abspath(__file__))+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '';W=sys.argv[3].split(',') if len(sys.argv)>3 else ['71683','52727','24608'];F=[]
if U:os.makedirs(U,exist_ok=True)
def ok(n,w,x=''):print('ok  ' if w else 'MIS ',n,x,flush=True);w or F.append(n)
K=f'/tmp/holte{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
t=t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','if(window.__teken)ren.render(s.S,s.cam)}');open(K+'/veld.js','w').write(t)
P=8700+os.getpid()%90;s=subprocess.Popen(['python3','-m','http.server',str(P),'-d',K],stderr=-3,stdout=-3);time.sleep(1)
MEET=r"""()=>{const {sin,cos,min,max,hypot,atan2,abs,floor,PI}=Math;let G,s,b,R,K,J,N,DT,vorig,u;const sl=(i,j,k)=>i+','+j+','+k;
// alle vaste vlakken rond de holtes: grond, dak, wanden. m.userData.weg(x,y,z) = daar is een gat in dit vlak
function verzamel(){const T=R.T;if(b.D){const A=[0,1,2].map(()=>new T.Vector3);G=new Map;for(const o of [...b.D.huid,b.D.schacht]){const p=o.geometry.attributes.position,ix=o.geometry.index;for(let i=0;i<ix.count;i+=3){for(let j=0;j<3;j++)A[j].fromBufferAttribute(p,ix.getX(i+j));const e=[...A[0].toArray(),...A[1].toArray(),...A[2].toArray()],lo=[0,1,2].map(k=>floor(min(e[k],e[k+3],e[k+6])/2)),hi=[0,1,2].map(k=>floor(max(e[k],e[k+3],e[k+6])/2));for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++)for(let z=lo[2];z<=hi[2];z++){const q=sl(x,y,z);(G.get(q)||G.set(q,[]).get(q)).push(e)}}}return G.size}const A=[0,1,2].map(()=>new T.Vector3);G=new Map;const P=J.HOL.flatMap(q=>q.p),M=new Set;s.S.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=b.J.grond;if(o.material===g.material&&o!==g&&!o.userData.bosgrond||o.userData.bosgrond||o.userData.holte)M.add(o)});for(const q of J.HOL)for(const m of q.dak||[])M.add(m);
 for(const o of M){const p=o.geometry.attributes.position,ix=o.geometry.index,n=ix?ix.count:p.count;for(let i=0;i<n;i+=3){for(let j=0;j<3;j++)A[j].fromBufferAttribute(p,ix?ix.getX(i+j):i+j);if(!P.some(q=>hypot(A[0].x-q[0],A[0].z-q[1])<17))continue;const e=[...A[0].toArray(),...A[1].toArray(),...A[2].toArray()];e.weg=o.userData.weg;const lo=[0,1,2].map(k=>floor(min(e[k],e[k+3],e[k+6])/2)),hi=[0,1,2].map(k=>floor(max(e[k],e[k+3],e[k+6])/2));for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++)for(let z=lo[2];z<=hi[2];z++){const q=sl(x,y,z);(G.get(q)||G.set(q,[]).get(q)).push(e)}}}return G.size}
// alle snijpunten van een lijnstuk met de vlakken, als deel van de lengte
function snij(a,c){const d=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],uit=[],gez=new Set,L=hypot(...d),n=max(1,Math.ceil(L/.9));for(let i=0;i<=n;i++){const m=[0,1,2].map(k=>floor((a[k]+d[k]*i/n)/2));for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)for(const e of G.get(sl(m[0]+x,m[1]+y,m[2]+z))||[]){if(gez.has(e))continue;gez.add(e);const e1=[e[3]-e[0],e[4]-e[1],e[5]-e[2]],e2=[e[6]-e[0],e[7]-e[1],e[8]-e[2]],h=[d[1]*e2[2]-d[2]*e2[1],d[2]*e2[0]-d[0]*e2[2],d[0]*e2[1]-d[1]*e2[0]],q=e1[0]*h[0]+e1[1]*h[1]+e1[2]*h[2];if(abs(q)<1e-9)continue;const f=1/q,v=[a[0]-e[0],a[1]-e[1],a[2]-e[2]],g=f*(v[0]*h[0]+v[1]*h[1]+v[2]*h[2]);if(g<0||g>1)continue;const w=[v[1]*e1[2]-v[2]*e1[1],v[2]*e1[0]-v[0]*e1[2],v[0]*e1[1]-v[1]*e1[0]],o=f*(d[0]*w[0]+d[1]*w[1]+d[2]*w[2]);if(o<0||g+o>1)continue;const t=f*(e2[0]*w[0]+e2[1]*w[1]+e2[2]*w[2]);if(t<0||t>1)continue;if(e.weg&&e.weg(a[0]+d[0]*t,a[1]+d[1]*t,a[2]+d[2]*t))continue;uit.push(t)}}return uit}
const nul=()=>({tellen:0,wand:0,voet:0,zweef:0,cam:0,diepst:0,waar:[]});
function meet(){const kr=b.D?.kr||0,p=[s.x,s.y+1-.55*kr,s.z],w=k=>{u[k]++;const pl=K.nu.split('/')[0]+k;(u.per??={})[pl]=(u.per[pl]||0)+1;if(u.waar.length<9&&u.waar.filter(q=>q[0]===k).length<3)u.waar.push([k,K.nu,...(k==='cam'?[s.cam.position.x,s.cam.position.y,s.cam.position.z].map(v=>'c'+v.toFixed(1)):[]),...[s.x,s.y,s.z].map(v=>+v.toFixed(2))])};u.tellen++;
 if(vorig&&hypot(p[0]-vorig[0],p[1]-vorig[1],p[2]-vorig[2])<2.5&&snij(vorig,p).length)w('wand');vorig=p; // het lijf ging door een getekend vlak
 const l=snij([s.x,s.y+1.7,s.z],[s.x,s.y-1.2,s.z]).map(t=>s.y+1.7-2.9*t),top=l.length?max(...l):null;if(!(b.D?.kr>.3)&&top!=null&&top<s.y+1.5&&top>s.y+.4){w('voet');u.diepst=max(u.diepst,top-s.y)}else if(J&&s.op&&s.H(s.x,s.z)<s.H0(s.x,s.z)+.3&&J.HOL.some(q=>q.p.some(p=>hypot(s.x-p[0],s.z-p[1])<12))&&(top==null||top<s.y-.45))w('zweef');
 const c=s.cam.position;if(snij([s.x,s.cy+(b.D?kr>.02?.35:1:1.35),s.z],[c.x,c.y,c.z]).length)w('cam')}
const pas=(jx=0,jy=0,d=0)=>{const lv=b.D?.lava;if(lv){lv.cond=1;lv.hitte=0} /* anders gaat de proefpersoon dood in de vuurzaal en meet de rest niets */s.jx=jx;s.jy=jy;s.druk=!!d;if(d)Blij.druk(s);__stap(N+=1000*DT);meet()},naar_=(x,z,k=1)=>{const w=atan2(x-s.x,z-s.z);pas(sin(s.yaw-w)*k,cos(s.yaw-w)*k)};
const zet=(x,y,z)=>{s.x=x;s.z=z;s.y=s.cy=y;s.vy=0;s.wx=s.wz=0;s.op=true;s.hop=s.sp=false;vorig=null;for(let i=0;i<4;i++){s.jx=s.jy=0;__stap(N+=16)}vorig=null};
const loop=(x,z,t=12)=>{for(let i=0;i<t/DT&&hypot(x-s.x,z-s.z)>.9;i++)naar_(x,z);return hypot(x-s.x,z-s.z)<1.6};
const buiten=q=>{const [A,B]=q.p,d=hypot(B[0]-A[0],B[1]-A[1]);return[A[0]-(B[0]-A[0])/d*3.5,A[1]-(B[1]-A[1])/d*3.5]};
const klaar=()=>{const q=u;u=nul();return q};
window.Holte={begin2(){s=Veld.v;b=s.bl;R=b.rijk;K={};J=null;N=s.t+20;DT=1/60;u=nul();for(let i=0;i<20;i++)__stap(N+=16);return verzamel()},
 // Capella: van elke kant het zinkgat in lopen en naar beneden vallen
 vallen(dt){const [X,Z,r]=b.D.gat;let onder=0,n=0;for(let k=0;k<14;k++){const w=k*PI/7+.13;K.nu='val'+k;s.y=9;s.x=X+20;zet(X+sin(w)*(r+5),s.H(X+sin(w)*(r+5),Z+cos(w)*(r+5)),Z+cos(w)*(r+5));s.yaw=s.draai=w+PI+(k%3-1);DT=dt;for(let e=0;e<14/dt&&!(s.y<-36&&s.op);e++)naar_(k%2?X+sin(w+2.2)*r*.6:X,k%2?Z+cos(w+2.2)*r*.6:Z);n++;if(s.y<-30)onder++;DT=1/60}return{n,onder,...klaar()}},
 // en in elke zaal en gang tien kanten op tegen de wand
 rammen2(dt,sprong){let n=0;b.D.zalen.forEach(([x,z],j)=>{for(let k=0;k<10;k++){const w=k*PI/5+j;K.nu='zaal'+j+'/'+k;s.y=-40;s.x=x;s.z=z;zet(x,s.H(x,z),z);s.yaw=s.draai=w+(k%3-1);DT=dt;for(let e=0;e<(j<6?7:2.6)/dt;e++)pas(sin(s.yaw-w),cos(s.yaw-w),sprong&&(e*dt)%.8<dt);n++;DT=1/60}});return{n,dood:s.af?1:0,...klaar()}},
begin(){s=Veld.v;b=s.bl;R=b.rijk;K=b.KW;J=RijkBos.J;N=s.t+20;DT=1/60;u=nul();for(let i=0;i<20;i++)__stap(N+=16);for(const k of ['veer','rank','gloei','lok'])K.G.krijg(k);b.J.kud&&(s.lok_=()=>null);window.__uur=100;K.nu='begin';return verzamel()},
 // door de ingang erin, helemaal naar achteren en weer eruit
 heenweer(i,dt){DT=dt;const q=J.HOL[i],p=q.p,o=buiten(q);K.nu='heen';zet(o[0],s.H0(...o),o[1]);let ok=1;for(const a of p)ok&=loop(a[0]+(a===p.at(-1)?2.6:0),a[1]);const diep=s.y<J.boven(s.x,s.z)-2;K.nu='terug';for(const a of [...p].reverse().slice(1))ok&=loop(a[0],a[1]);ok&=loop(...o);DT=1/60;return{ok:!!ok&&diep,eind:s.y>=J.boven(s.x,s.z)-.6,...klaar()}},
 // elke 1,3 m langs de holte alle kanten op tegen de wand: rennen, en rennen met sprongen
 rammen(i,dt,sprong){const q=J.HOL[i],p=q.p;let n=0;for(let j=1;j<p.length;j++){const A=p[j-1],B=p[j],L=hypot(B[0]-A[0],B[1]-A[1]);for(let a=j===1?L*.55:0;a<L;a+=1.3){const x=A[0]+(B[0]-A[0])*a/L,z=A[1]+(B[1]-A[1])*a/L,y=s.H0(x,z);if(y>J.boven(x,z)-2.2)continue;for(let k=0;k<10;k++){const w=k*PI/5+j;K.nu='ram'+j+'/'+a.toFixed(1)+'/'+k;zet(x,y,z);s.yaw=s.draai=w+(k%3-1)*1.1;DT=dt;for(let e=0;e<1.6/dt;e++)pas(sin(s.yaw-w),cos(s.yaw-w),sprong&&(e*dt)%.55<dt);n++;DT=1/60}}}return{n,...klaar()}},
 // langs de wand schuiven: steeds schuin ertegenaan, de hele holte rond
 langs(i){const p=J.HOL[i].p.at(-1);K.nu='langs';zet(p[0]+2.6,s.H0(p[0]+2.6,p[1]),p[1]);for(let e=0;e<40*60;e++){const w=hypot(s.x-p[0],s.z-p[1])>p[3]+3?atan2(p[0]-s.x,p[1]-s.z):atan2(s.x-p[0],s.z-p[1])+1.05;pas(sin(s.yaw-w),cos(s.yaw-w),e%50===0)}return klaar()},
 // planten: van een veerzwam tegen dak en wand springen, een rank tegen de wand gooien en beklimmen
 planten(i){const G=K.G,p=J.HOL[i].p.at(-1);G.bot=1;let kl=0;for(let k=0;k<6;k++){const w=k*PI/3+.3,x=p[0]+3*sin(w),z=p[1]+3*cos(w);K.nu='veer'+k;zet(p[0]+2.6*sin(w+.9),s.H0(p[0]+2.6*sin(w+.9),p[1]+2.6*cos(w+.9)),p[1]+2.6*cos(w+.9));const q=G.veer(x,s.H0(x,z),z);for(let e=0;e<50;e++)pas();for(let e=0;e<4*60;e++){e<50?naar_(x,z):pas(sin(s.yaw-w),cos(s.yaw-w))}q.weg=.9;for(let e=0;e<10;e++)pas()}
  for(let k=0;k<5;k++){const w=k*1.26+.6,x=p[0]+2.6*sin(w),z=p[1]+2.6*cos(w);K.nu='rank'+k;zet(x,s.H0(x,z),z);s.yaw=s.draai=w;const n0=G.items.length;G.gooi(.5,'rank');for(let e=0;e<4*60;e++)pas();const q=G.items.filter(q=>q.k==='rank'&&!q.vast&&q.klim&&!q.weg).at(-1);if(q){loop(q.klim.a[0],q.klim.a[2],4);for(let e=0;e<30&&R.knop_?.k!=='klimr';e++)pas();if(R.knop_?.k==='klimr'){pas(0,0,1);kl++;for(let e=0;e<8*60&&b.klim;e++)pas(0,1);for(let e=0;e<60;e++)pas(sin(e/9),1)}q.weg=.9;for(let e=0;e<10;e++)pas()}}
  return{kl,onder:s.y<J.boven(s.x,s.z)-1.5,...klaar()}},
 // een rank door het dak van de grot: eruit klimmen, en weer in het gat vallen
 gat(){const q=J.HOL[0],p=q.p.at(-1),G=K.G;K.nu='gat';zet(p[0]+1.5,s.H0(p[0]+1.5,p[1]),p[1]);G.gooi;s.yaw=s.draai=0;if(!q.open)G.werp('rank',p[0]+.6,p[2]+2,p[1]+.6,.05,11,.05);for(const a of G.items)if(a.k==='rank'&&!a.vast)a.weg=.9;for(let e=0;e<5*60;e++)pas();verzamel();vorig=null;klaar();if(!q.open)return{ok:false,reden:'geen gat',...klaar()};const k=G.items.find(q=>q.k==='rank'&&q.leef>1e8);loop(k.klim.a[0],k.klim.a[2],6);for(let e=0;e<40&&R.knop_?.k!=='klimr';e++)pas();const kon=R.knop_?.k==='klimr';if(kon){pas(0,0,1);for(let e=0;e<20*60&&b.klim;e++)pas(0,1)}for(let e=0;e<60;e++)pas();const boven=s.y>J.boven(s.x,s.z)-.5,na=[s.x,s.y,s.z,J.boven(s.x,s.z)],g=J.gaten[0];K.nu='val';for(let e=0;e<4*60&&s.y>J.boven(s.x,s.z)-2;e++)naar_(g[0]-.3,g[1],.7);for(let e=0;e<2*60;e++)pas(sin(e/20),.8);return{na,kk:k.klim.b,p:[s.x,s.y,s.z,g,J.boven(s.x,s.z)],ok:kon&&boven&&s.y<J.boven(s.x,s.z)-2,kon,boven,...klaar()}},
 // het vangnet: zet hem in de rots of onder de vloer; binnen een tel weer op een goede plek
 vangnet(i){const p=J.HOL[i].p.at(-1),r=p[3],l=[[0,-3,0],[r+2.2,.2,0],[0,.5,-r-2.6],[-r-1.5,-2,1]],weg=[];let goed=0;for(const [x,y,z] of l){zet(p[0]+2.6,s.H0(p[0]+2.6,p[1]),p[1]);for(let e=0;e<60;e++)pas();s.x=p[0]+x;s.z=p[1]+z;s.y=p[2]+y;vorig=null;for(let e=0;e<60;e++){s.jx=s.jy=0;__stap(N+=1000/60)}const t=snij([s.x,s.y+1,s.z],[s.x,s.y-.6,s.z]).length>0,d=s.y<J.boven(s.x,s.z)-1.5;goed+=t&&d?1:0;if(!(t&&d))weg.push([x,y,z,'->',s.x-p[0],s.y-p[2],s.z-p[1],K.net,K.in].map(v=>v?.toFixed?.(1)??v).join())}klaar();return goed+'/'+l.length+' '+weg.join(' ')},
 // een beeld, zonder gloeimos: [x,z,kijk x,kijk z]
 beeld(i,j,uur,terug){const q=J.HOL[i].p,A=q[j],B=q[terug?j-1:min(q.length-1,j+1)];window.__uur=uur;K.nu='beeld';const m=j===q.length-1?2.6:0;zet(A[0]+m,s.H0(A[0]+m,A[1]),A[1]);s.yaw=s.draai=atan2(B[0]-s.x,B[1]-s.z)+(m&&!terug?-1.6:0);s.pit=.1;for(let e=0;e<70;e++){s.jx=s.jy=0;__stap(N+=16)}__teken=1;__stap(N+=1);__teken=0;klaar();return[s.x,s.y,s.z]}};return 1}"""
OUD={'m':{'ijzer':60},'sch':{'schild':2,'motor':2,'warmte':2},'geb':{'zon':1,'silo':1},'nv':{'koepel':3},'klaar':{},'vl':12,'leer':5,'welkom':1,'les2':9,'kr':300,'nvl':9}
def licht(png):
 from PIL import Image;im=Image.open(io.BytesIO(png)).convert('L').crop((170,70,540,390));h=im.histogram();n=sum(h);c=0;q=[]
 for v,k in enumerate(h):
  c+=k
  while len(q)<9 and c>=n*(len(q)+1)/10:q.append(v)
 return round(sum(h[:12])/n,2),q[4],q[8]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,service_workers='block',locale='nl-NL');g=c.new_page();g.set_default_timeout(400000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
  g.add_init_script("localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(OUD)));g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.evaluate("Opening.nodig=()=>false;Klank.zet(false);document.getElementById('zonder').click()")
  for w in W:
   for keer in (1,2):
    g.evaluate("""k=>{window.__teken=0;const A=__sterren.App,o=A.obj[k];for(const w of ['jungle','diep'])for(const i in Rijk.L[w].kansen||{})Rijk.dwing[i]=false;Smid.s.tk=300;Tocht.kies('blij');A.veld(Smid.plek({n:o.naam,ster:o,o}),{})}""",'s:'+w);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.evaluate(MEET);n=g.evaluate("()=>Holte.begin"+('2' if w=='24608' else '')+"()")
    H=lambda js:g.evaluate('()=>Holte.'+js)
    def lek(naam,r,meer=True,val=0):ok(f'{w} {naam}',meer and not r['wand'] and r['voet']<=(r['tellen']*.001 if w=='24608' else 0) and r['cam']<=(val or (r['tellen']*.003 if w=='24608' else 0)) and r['zweef']<=r['tellen']*.01,json.dumps(r))
    if w=='24608':
     if keer==1:
      for dt,nm in (('1/60',''),('.1',' bij 10 beelden per tel')):
       r=H(f'vallen({dt})');lek('zinkgat: van alle kanten erin'+nm,r,r['onder']==r['n'],r['n']) # in de val mag de camera een enkel beeld langs de dakrand schieten
       r=H(f'rammen2({dt},1)');lek('zalen en gangen: tegen elke wand'+nm,r,not r['dood'])
     g.evaluate("()=>{Veld.v.bl.fase='vrij';Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(500);continue
    # de tweede landing: is het na teruggaan nog steeds dicht
    for i,nm in ((0,'grot'),(1,'wortel')):
     r=H(f'heenweer({i},1/60)');lek(f'{nm} landing {keer}: erin en eruit',r,r['ok'] and r['eind'])
     if keer==2:continue
     r=H(f'heenweer({i},.1)');lek(f'{nm}: erin en eruit bij 10 beelden per tel',r,r['ok'] and r['eind'])
     r=H(f'rammen({i},1/60,0)');lek(f'{nm}: rennen tegen elke wand',r,r['n']>30)
     r=H(f'rammen({i},1/60,1)');lek(f'{nm}: springen tegen elke wand',r)
     r=H(f'rammen({i},.1,1)');lek(f'{nm}: idem bij 10 beelden per tel',r)
     lek(f'{nm}: rondje langs de wand',H(f'langs({i})'));r=H(f'planten({i})');lek(f'{nm}: veerzwam en rank',r,r['onder'])
     for nk,uur in (('dag',100),('nacht',700)):
      for j,tr in ((3,0),(3,1),(2,1)):
       H(f'beeld({i},{j},{uur},{tr})');g.wait_for_timeout(80);png=g.screenshot();d=licht(png)
       if U:open(f'{U}/{w}-{nm}-{nk}-{j}{tr}.png','wb').write(png)
       ok(f'{w} {nm} {nk} plek {j}{" naar de uitgang" if tr else ""}: vloer en wand te zien',d[0]<.2 and 22<d[1]<150 and d[2]-d[1]>12,f'zwart {d[0]}, midden {d[1]}, licht {d[2]}')
     g.evaluate("()=>{window.__uur=100}");v=H(f'vangnet({i})');ok(f'{w} {nm}: vangnet',v[:3]=='4/4',v)
    if keer==1:r=H('gat()');lek('grot: door het dak eruit en weer in het gat',r,r['ok'])
    g.evaluate("()=>{delete window.__uur;Veld.v.bl.fase='vrij';Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(500)
  ok('geen fouten in de bladzijde',not E,E[:3]);b.close()
finally:s.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
