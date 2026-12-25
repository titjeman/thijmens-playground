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
   c=b.new_context(viewport={'width':maat[0],'height':maat[1]},locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True));g.on('console',lambda m:m.type=='warning' and not any(k in m.text for k in('GL','Service','CelesTrak','ISS')) and print('let op',m.text[:200],flush=True));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.evaluate(OPEN,[w,vl]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v&&laad.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.evaluate(HULP);return g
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
   W={'maaiwagen':'x:siriusb','snuffel':'p:Mars','zonnerad':'p:Mercury','drukkrab':'p:Venus','klemspin':'x:oumuamua','zwavelgloeier':'m:Io','ijsduiker':'m:Europa','lichtkwal':'m:Ganymede','wachter':'m:Callisto','scherfzwerm':'x:psyche','vorstganger':'p:Pluto','roedel':'s:27989','spiegelman':'s:65474','stormrog':'s:24436'}
   for k,w in W.items():
    if KIES and k not in KIES:continue
    g=land(w,9,(393,700));r=g.evaluate("""()=>{const s=Veld.v,e=s.ex;s.komt=0;e.v0=0;e.stijl=Aanloop.WIE[e.sid][0];let t=0;s.x=0;s.z=14;st(2);while(!e.ao&&t++<300)st(1);window.LOOP=s=>{s.houd=true;s.o2=1;s.ov.cond=1;s.jy=e.ao&&['spoor','nadoen','lokt'].includes(e.ao.nm)?.6:.25;s.jx=0};return e.ao?.nm}""")
    for i,tel in enumerate([5.5,4,3]):
     q=g.evaluate("""([t])=>{const s=Veld.v,e=s.ex;window.__teken=0;for(let u=0;u<t*60&&e.fz<3;u++)st(1,LOOP);const o=e.ao;if(o){const T=(o.nm==='spoor'&&o.lx!=null?[o.lx,o.lz]:o.p&&o.nm!=='kaart'?[o.x??o.p[0],o.z??o.p[1]]:o.x!=null&&o.nm!=='schaduw'&&o.nm!=='trilling'?[o.x,o.z]:o.nm==='schaduw'?[o.m.geometry.attributes.position.getX(40),o.m.geometry.attributes.position.getZ(40)]:o.nm==='trilling'&&o.lx!=null?[o.lx,o.lz]:o.r?.length?[o.r[0],o.r[1]]:null);if(T&&isFinite(T[0])&&T[0]>-90)s.yaw=Math.atan2(T[0]-s.x,T[1]-s.z)}window.__teken=1;st(1);window.__teken=0;return[o?.nm,o&&+o.t.toFixed(1),e.fz,+(e.gez||0).toFixed(1)]}""",[tel])
     g.screenshot(path=f'{U}/aan_{k}{i}.png')
    print(k,r,q,flush=True);g.context.close()
  if WAT=='puls':
   for w in ['m:Io','x:psyche','p:Pluto']:
    g=land(w,9,(393,700));q=g.evaluate("""()=>{const s=Veld.v,e=s.ex;s.komt=0;s.x=0;s.z=24;Jagers.vrijlaten(s,e);let u=0;while(!(e.mp?.f===2)&&u++<3000){s.o2=1;s.ov.cond=1;st(1)}window.__teken=1;st(8);return[u,e.mp?.f,e.mp?.r]}""");g.screenshot(path=f"{U}/puls_{w[2:]}.png");print(w,q,flush=True);g.context.close()
  if WAT=='groot':
   def shot(g,n):g.evaluate("()=>{window.__teken=1;st(1);window.__teken=0}");g.screenshot(path=f'{U}/gr_{n}.png')
   doe=KIES or ['titan','stelt','io','vega','callisto','rigel','pluto','ganymede','venus']
   if 'titan' in doe:
    g=land('m:Titan',9,(393,700));g.evaluate("()=>{const s=Veld.v,D=s.dieren,A=D.l[0];s.komt=0;const m=s.decor.meer;s.x=D.oever[0]-6*Math.sin(Math.atan2(m[0]-D.oever[0],m[1]-D.oever[1]));s.z=D.oever[1]-6*Math.cos(Math.atan2(m[0]-D.oever[0],m[1]-D.oever[1]));s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=Math.atan2(D.W.x-s.x,D.W.z-s.z);s.pit=-.05;st(60)}");shot(g,'titan0')
    print(g.evaluate("()=>{const s=Veld.v,D=s.dieren;s.tas.tholine=3;for(let i=0;i<2;i++){Dieren.doe(s,D.l[0].q);st(40)}D.vriend||0;return[D.hap,vmeld.innerText]}"));g.wait_for_timeout(1400)
    print(g.evaluate("()=>{const s=Veld.v,D=s.dieren;let u=0;while(D.W.st!=='wacht'&&u++<3000){s.o2=1;s.yaw=Math.atan2(D.W.hx-s.x,D.W.hz-s.z);st(1);if(u===200){}}s.x=D.wq.x+4;s.z=D.wq.z+4;s.yaw=s.draai=Math.atan2(D.wq.x-s.x,D.wq.z-s.z);st(30);return[u,D.W.st,D.vriend]}"));shot(g,'titan1')
    g.evaluate("()=>{const s=Veld.v,D=s.dieren;Dieren.doe(s,D.wq);st(330)}");shot(g,'titan2');g.evaluate("()=>{st(380)}");shot(g,'titan3');print(g.evaluate("()=>{const s=Veld.v,D=s.dieren;let u=0;while(D.W.st!=='wacht'&&u++<3000)st(1);st(120);return[u,D.W.st,D.gegeven,s.x,s.z,s.y-s.H(s.x,s.z)]}"));shot(g,'titan4');g.context.close()
   for k,w in {'stelt':'s:71683','vega':'s:91262','callisto':'m:Callisto','rigel':'s:24436','pluto':'p:Pluto','ganymede':'m:Ganymede','venus':'p:Venus','europa':'m:Europa','mercurius':'p:Mercury'}.items():
    if k not in doe:continue
    g=land(w,9,(393,700))
    if k=='stelt':g.evaluate("()=>{const s=Veld.v;s.komt=0;s.pit=0;s.x=6;s.z=10;s.yaw=s.draai=.47;st(120)}");shot(g,'stelt')
    else:
     print(k,g.evaluate("()=>{const s=Veld.v,e=s.ex;s.komt=0;s.pit=-.08;s.x=0;s.z=30;Jagers.vrijlaten(s,e);const j=e.J[0];let u=0;j.x=s.x+4;j.z=s.z+34;for(const o of e.J)o.diep=.6;while(j.diep>0&&u++<900){s.o2=1;s.ov.cond=1;j.moe=9;st(1)}const R=(e.soort.r1||2)+(e.soort.sc>5?3:9);const h=1.2;j.x=s.x+Math.sin(h)*R;j.z=s.z+Math.cos(h)*R;j.y=null;j.g.zet(s,j);j.st='jaagt';j.jw=j.j0=e.k;j.moe=0;j.t=3;s.yaw=s.draai=h;st(40,s=>{j.st='jaagt';j.j0=e.k;s.yaw=Math.atan2(j.x-s.x,j.z-s.z);s.o2=1});return[u,j.d,e.sid,j.diep]}"));shot(g,k)
     if k=='vega':print(g.evaluate("()=>{const s=Veld.v,j=s.ex.J[0];s.x=j.x+1;s.z=j.z+1;s.pit=.05;s.yaw=.5;st(5,s=>{j.st='ver';j.moe=9;j.tx=j.x+30});return j.d}"));shot(g,'vega2')
    g.context.close()
   if 'io' in doe:
    g=land('m:Io',9,(393,700));g.evaluate("()=>{const s=Veld.v,e=s.ex,j=e.J[0];s.komt=0;s.pit=.02;s.x=0;s.z=12;s.yaw=s.draai=Math.atan2(j.x,j.z-12);e.v0=1e9;st(60)}");shot(g,'io0')
    g.evaluate("()=>{const s=Veld.v,e=s.ex,j=e.J[0];const a=Math.atan2(j.x,j.z),d=Math.hypot(j.x,j.z)-34;s.x=Math.sin(a)*d;s.z=Math.cos(a)*d;s.yaw=s.draai=a;e.v0=0;st(300,s=>{s.o2=1;s.ov.cond=1})}");shot(g,'io1');g.evaluate("()=>{const s=Veld.v,j=s.ex.J[0];st(560,s=>{s.o2=1;s.ov.cond=1;s.ov.dosis=0;s.yaw=Math.atan2(j.x-s.x,j.z-s.z)})}");shot(g,'io2');print(g.evaluate("[Veld.v.ex.fz,Veld.v.ex.J[0].diep,Veld.v.ex.J[0].d]"));g.context.close()
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
