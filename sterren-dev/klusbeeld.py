# Plaatjes van omhoogkijken, buitenpost, grot, schrikmoment en een te zwak pak
import subprocess,time,shutil
from playwright.sync_api import sync_playwright
K='/tmp/kb';shutil.rmtree(K,ignore_errors=True);shutil.copytree('/home/claude/app',K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)','window.__tk&&ren.render(s.S,s.cam)').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
ST="k=>{const s=Veld.v;if(!s)return;window.N=Math.max(window.N||0,s.t);window.__tk=false;s.komt=0;for(let i=0;i<k-1;i++)__stap(N+=1000/60);window.__tk=true;__stap(N+=1000/60)}"
srv=subprocess.Popen(['python3','-m','http.server','8206','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('FOUT',str(e)[:300],(e.stack or '')[:400],flush=True));g.goto('http://localhost:8206/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  st=lambda k:g.evaluate(ST,k);foto=lambda n:(g.screenshot(path=f'/tmp/kb_{n}.png'),print(n,flush=True))
  def op(w,pk):
   g.evaluate("""([w,pk])=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.kernen=3;Smid.s.sch={schild:pk,motor:2};const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",[w,pk]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);st(3)
  dicht=lambda:g.evaluate("document.querySelector('#vkaart .vk button')?.click()")
  def weg():
   g.evaluate("(()=>{const s=Veld.v;Hemelkijk.uit(s);s.kg=0;s.x=0;s.z=6;__sterren.App.terug()})()");dicht();g.wait_for_timeout(250);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(500)
  op('m:Europa',2);dicht();st(40)
  g.evaluate("(()=>{const s=Veld.v;s.x=20;s.z=6;Hemelkijk.aan(s)})()");st(30)
  g.evaluate("""(()=>{const s=Veld.v,q=s.st.l.filter(q=>q.w.y>.3&&q.o.eigen&&q.m<1.2)[0]||s.st.l.filter(q=>q.w.y>.3&&q.o.naam)[0];s.yaw=Math.atan2(q.w.x,q.w.z);s.hk.p=Math.asin(q.w.y)})()""");st(20);foto('hemel');g.evaluate("document.querySelector('#hkk [data-i]').click()");g.wait_for_timeout(1500);foto('hemelinfo');g.evaluate("__sterren.App.terug()");g.wait_for_timeout(700);print('terug',g.evaluate("[!!Veld.v,!!Veld.v?.hk,document.getElementById('info').classList.contains('open')]"));g.evaluate("Hemelkijk.uit(Veld.v)")
  g.evaluate("(()=>{const s=Veld.v,k=s.ex.K.st,a=k.g.rotation.y+.9;s.x=k.x+Math.sin(a)*12;s.z=k.z+Math.cos(a)*12;s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=a+Math.PI;s.ex.k=0})()");st(40);foto('post')
  g.evaluate("(()=>{const s=Veld.v,k=s.ex.K.in_;s.x=k.x*1-Math.sin(Math.atan2(k.x,k.z))*9;s.z=k.z-Math.cos(Math.atan2(k.x,k.z))*9;s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=Math.atan2(k.x-s.x,k.z-s.z)})()");st(30);foto('ingang')
  t0=time.time();g.evaluate("(()=>{const s=Veld.v;Klussen.doe(s,s.ex.K.in_)})()");g.wait_for_timeout(1500);st(60);print('grot tijd',time.time()-t0);foto('grot1')
  g.evaluate("(()=>{const s=Veld.v,G=s.tun.grot,q=s.dk.find(q=>q.id==='gk');const z=G.P.Z[G.zaal(q.x,q.z)];s.x=z.x;s.z=z.z;s.yaw=s.draai=Math.atan2(q.x-z.x,q.z-z.z)||1})()");st(30);foto('grot2')
  g.evaluate("(()=>{const s=Veld.v,G=s.tun.grot,j=s.ex.J[0],q=G.P.Z[G.P.Z[G.P.diep].b[0]];s.x=q.x;s.z=q.z;s.yaw=s.draai=1;j.x=q.x+Math.sin(1.1)*4.4;j.z=q.z+Math.cos(1.1)*4.4;j.g.zet(s,j);j.st='jaagt';j.t=5;j.al=1.6;s.ex.k=90})()");st(14);foto('grotjager');g.evaluate("(()=>{const s=Veld.v;Grot.eruit(s)})()");weg()
  op('s:21421',1);foto('kaartzwak');dicht();g.evaluate("Veld.v.x=20;Veld.v.z=20");st(60*16);foto('zwakpak');weg()
  op('s:91262',5);dicht();g.evaluate("Veld.v.x=26;Veld.v.z=-20;Veld.v.yaw=2.4");st(80);foto('vega');weg()
  for w in['s:91262','s:21421','m:Europa','s:24436','m:Callisto','s:32349']:
   op(w,5);dicht();g.evaluate("Veld.v.x=26;Veld.v.z=-20;Veld.v.yaw=2.4");st(20)
   g.evaluate("(()=>{const s=Veld.v,j=s.ex.J[0];s.ex.k=90;s.kg=0;s.yaw=s.draai=2;j.x=s.x+Math.sin(2)*1.8;j.z=s.z+Math.cos(2)*1.8;j.st='jaagt';j.al=1.6;j.t=5;j.gr=0;j.stil=false;s.yaw=s.draai=5})()");st(3);g.evaluate("Veld.v.schrik||(()=>{const s=Veld.v;s.schrik={t:1.25,j:s.ex.J[0],n:0};document.getElementById('veld').classList.add('schrikt')})()");st(50);foto('schrik_'+w[2:]);st(60);g.wait_for_timeout(2600);weg()
  b.close()
finally:srv.kill()
