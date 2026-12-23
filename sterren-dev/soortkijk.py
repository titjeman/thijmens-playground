# Beelden van dieren, aanlopen en de tonenpuzzel op hun eigen wereld. python3 soortkijk.py [app] [uitmap] [dieren|aanloop|toon|puls] [naam,naam]
import subprocess,time,shutil,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1];U=sys.argv[2];WAT=sys.argv[3];KIES=sys.argv[4].split(',') if len(sys.argv)>4 else None;os.makedirs(U,exist_ok=True)
K=f'/tmp/sk{os.getpid()}';shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)}','window.__teken&&ren.render(s.S,s.cam)}').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__ren=()=>ren;window.__T=()=>T;window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t);P=str(8300+os.getpid()%90)
srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
OPEN="""([w,vl])=>{Smid.s.tk=150;Smid.s.vl=vl;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1};const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});Tocht.kies('verzamel');A.veld(p,{zaad:7})}"""
HULP="""()=>{window.N=Veld.v.t;window.st=(k,f)=>{for(let i=0;i<k;i++){f?.(Veld.v);__stap(N+=1000/60)}};window.foto=(cx,cy,cz,x,y,z,fov=50)=>{const s=Veld.v,c=s.cam;c.fov=fov;c.position.set(cx,Math.max(cy,s.H(cx,cz)+.5),cz);c.lookAt(x,y,z);c.updateProjectionMatrix();s.zon.target.position.set(x,y,z);s.zon.position.copy(s.zon.target.position).addScaledVector(s.zd,42);s.land.volg(x,z);__ren().render(s.S,c)}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def land(w,vl=9,maat=(760,430)):
   c=b.new_context(viewport={'width':maat[0],'height':maat[1]},locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True));g.on('console',lambda m:m.type=='warning' and 'GL' not in m.text and print('let op',m.text[:200],flush=True));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.evaluate(OPEN,[w,vl]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v&&laad.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.evaluate(HULP);return g
  if WAT=='dieren':
   for k,w in {'stofpluis':'p:Moon','dobber':'m:Titan','sneeuwneus':'x:enceladus','krukel':'x:ceres','gapper':'s:71683'}.items():
    if KIES and k not in KIES:continue
    g=land(w)
    r=g.evaluate("""()=>{const s=Veld.v,D=s.dieren;document.getElementById('vhud').style.visibility='hidden';s.komt=0;const A=D.l[0];if(D.k==='sneeuwneus'){D.l[1].x=A.x+1.5;D.l[1].z=A.z+.4}st(90,s=>{s.x=A.x+6;s.z=A.z+3});s.ik.visible=false;const h=Math.atan2(s.x-A.x,s.z-A.z);for(const a of D.l){a.h=h+.35;a.kijk=-.2;a.kn=2;a.blij=0}const zet=(h2,r,y)=>foto(A.x+Math.sin(h2)*r,s.H(A.x,A.z)+y,A.z+Math.cos(h2)*r,A.x,s.H(A.x,A.z)+.55*A.sch,A.z,40);for(const a of D.l){a.g.rotation.y=a.h}zet(h,4.6,1.5);let n=0;for(const a of D.l)a.g.traverse(o=>{if(o.isMesh){const q=o.geometry;n+=(q.index?q.index.count:q.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)}});return Math.round(n)}""")
    g.screenshot(path=f'{U}/dier_{k}.png');g.evaluate("""()=>{const s=Veld.v,D=s.dieren,A=D.l[0];s.ik.visible=true;s.x=A.x+3;s.z=A.z+2.2;s.y=s.cy=s.H(s.x,s.z);for(const a of D.l)a.blij=1;st(6);for(const a of D.l)a.blij=1;const h=Math.atan2(s.x-A.x,s.z-A.z)+1.1;foto(A.x+Math.sin(h)*6.5,s.H(A.x,A.z)+2,A.z+Math.cos(h)*6.5,A.x+1,s.H(A.x,A.z)+.9,A.z+.8,45)}""");g.screenshot(path=f'{U}/dier_{k}2.png');print(k,'driehoeken',r,flush=True);g.context.close()
  if WAT=='toon':
   g=land('m:Callisto',9,(393,700));g.evaluate("""()=>{const s=Veld.v,W=s.W;s.komt=0;window.__teken=1;const K=W.koep;const t=s.dk.filter(q=>q.id==='toon').sort((a,b)=>a.nr-b.nr);window.TT=t;s.x=K.x+9;s.z=K.z+13;s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=Math.atan2(K.x-s.x,K.z-s.z);st(3)}""");g.screenshot(path=U+'/toon0.png')
   g.evaluate("""()=>{const s=Veld.v;s.ex.v0=1e9;window.__teken=0;for(const q of TT){s.bij=q;Expeditie.doe(s,q);st(30)}window.__teken=1}""")
   for i in range(1,8):
    g.evaluate("()=>{window.__teken=0;st(75);window.__teken=1;st(1)}");g.screenshot(path=f'{U}/toon{i}.png')
   print(g.evaluate("[Veld.v.W.klaar,Veld.v.dk.filter(q=>q.m==='klokijs'&&!q.weg).length,vmeld.innerText]"));g.context.close()
  if WAT=='aanloop':
   W={'maaiwagen':'x:siriusb','snuffel':'p:Mars','zonnerad':'p:Mercury','drukkrab':'p:Venus','klemspin':'x:bennu','zwavelgloeier':'m:Io','ijsduiker':'m:Europa','lichtkwal':'m:Ganymede','wachter':'m:Callisto','scherfzwerm':'x:psyche','vorstganger':'p:Pluto','roedel':'s:27989','spiegelman':'s:65474','stormrog':'s:24436'}
   for k,w in W.items():
    if KIES and k not in KIES:continue
    g=land(w,9,(393,700));r=g.evaluate("""()=>{const s=Veld.v,e=s.ex;s.komt=0;e.v0=0;e.stijl=Aanloop.WIE[e.sid][0];let t=0;s.x=0;s.z=14;st(2);while(!e.ao&&t++<300)st(1);window.LOOP=s=>{s.houd=true;s.o2=1;s.ov.cond=1;s.jy=e.ao&&['spoor','nadoen','lokt'].includes(e.ao.k)?.6:.25;s.jx=0};return e.ao?.k}""")
    for i,tel in enumerate([5.5,4,3]):
     q=g.evaluate("""([t])=>{const s=Veld.v,e=s.ex;window.__teken=0;for(let u=0;u<t*60&&e.fz<3;u++)st(1,LOOP);const o=e.ao;if(o){const T=(o.k==='spoor'&&o.lx!=null?[o.lx,o.lz]:o.p&&o.k!=='kaart'?[o.x??o.p[0],o.z??o.p[1]]:o.x!=null&&o.k!=='schaduw'&&o.k!=='trilling'?[o.x,o.z]:o.k==='schaduw'?[o.m.geometry.attributes.position.getX(40),o.m.geometry.attributes.position.getZ(40)]:o.k==='trilling'&&o.lx!=null?[o.lx,o.lz]:o.r?.length?[o.r[0],o.r[1]]:null);if(T&&isFinite(T[0])&&T[0]>-90)s.yaw=Math.atan2(T[0]-s.x,T[1]-s.z)}window.__teken=1;st(1);window.__teken=0;return[o?.k,o&&+o.t.toFixed(1),e.fz,+(e.gez||0).toFixed(1)]}""",[tel])
     g.screenshot(path=f'{U}/aan_{k}{i}.png')
    print(k,r,q,flush=True);g.context.close()
  if WAT=='puls':
   for w in ['m:Io','x:psyche','p:Pluto']:
    g=land(w,9,(393,700));q=g.evaluate("""()=>{const s=Veld.v,e=s.ex;s.komt=0;s.x=0;s.z=24;Jagers.vrijlaten(s,e);let u=0;while(!(e.mp?.f===2)&&u++<3000){s.o2=1;s.ov.cond=1;st(1)}window.__teken=1;st(8);return[u,e.mp?.f,e.mp?.r]}""");g.screenshot(path=f"{U}/puls_{w[2:]}.png");print(w,q,flush=True);g.context.close()
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
