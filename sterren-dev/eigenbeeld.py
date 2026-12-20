# Plaatjes van omhoogkijken, buitenpost, grot, schrikmoment en een te zwak pak
import subprocess,time,shutil
from playwright.sync_api import sync_playwright
K='/tmp/eb';shutil.rmtree(K,ignore_errors=True);shutil.copytree('/home/claude/app',K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)','window.__tk&&ren.render(s.S,s.cam)').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
ST="k=>{const s=Veld.v;if(!s)return;window.N=Math.max(window.N||0,s.t);window.__tk=false;s.komt=0;for(let i=0;i<k-1;i++)__stap(N+=1000/60);window.__tk=true;__stap(N+=1000/60)}"
srv=subprocess.Popen(['python3','-m','http.server','8207','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('FOUT',str(e)[:300],(e.stack or '')[:400],flush=True));g.goto('http://localhost:8207/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  st=lambda k:g.evaluate(ST,k);foto=lambda n:(g.screenshot(path=f'/tmp/eb_{n}.png'),print(n,flush=True))
  def op(w,pk):
   g.evaluate("""([w,pk])=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.kernen=3;Smid.s.sch={schild:pk,motor:2};const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='b'?Smid.plek({bron:w.slice(2),n:w=='b:ceres'?'Ceres':w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",[w,pk]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);st(3)
  dicht=lambda:g.evaluate("document.querySelector('#vkaart .vk button')?.click()")
  def weg():
   g.evaluate("(()=>{const s=Veld.v;Hemelkijk.uit(s);s.kg=0;s.x=0;s.z=6;__sterren.App.terug()})()");dicht();g.wait_for_timeout(250);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(500)
  op('b:ceres',3);foto('ceres_kaart');dicht();st(20)
  weg();op('m:Ganymede',3);dicht();g.evaluate("(()=>{const s=Veld.v;s.x=s.W.x-15;s.z=s.W.z-10;s.yaw=s.draai=1})()");st(30);foto('gany1');
  for i in range(10):g.evaluate("(()=>{const s=Veld.v;s.x=s.W.x;s.z=s.W.z;s.ex.k=0})()");st(70)
  foto('gany2');weg()
  op('p:Venus',3);dicht();g.evaluate("(()=>{const s=Veld.v,p=s.W.P[0],l=Math.hypot(p.x,p.z);s.x=p.x-p.x/l*24;s.z=p.z-p.z/l*24;s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=Math.atan2(p.x-s.x,p.z-s.z);s.ex.k=0})()");st(30);foto('venus1')
  g.evaluate("(()=>{const s=Veld.v;Eigen.doe(s,s.W.post);s.druk=true})()")
  print(g.evaluate("""()=>{window.__tk=false;const s=Veld.v,r=[];for(let i=0;i<9;i++){for(let k=0;k<60;k++)__stap(N+=1000/60);r.push([s.x|0,s.z|0,+(s.y-s.W.y0).toFixed(1)].join(','))}return r.join('  ')}"""));st(2);foto('venus2')
  g.evaluate("(()=>{const s=Veld.v;s.druk=false})()");print(g.evaluate("""()=>{window.__tk=false;const s=Veld.v,r=[];for(let i=0;i<16;i++){for(let k=0;k<60;k++)__stap(N+=1000/60);r.push([s.x|0,s.z|0,+(s.y-s.W.y0).toFixed(1),!!s.W.aan].join(','))}return r.join('  ')}"""))
  g.evaluate("(()=>{const s=Veld.v,p=s.W.P[1];s.x=p.x-2.5;s.z=p.z-2.5;s.y=s.cy=s.H(s.x,s.z);s.op=true;s.yaw=s.draai=.8})()");st(40);foto('venus3');weg()
  for w in['s:91262','s:21421','m:Europa','s:24436','m:Callisto','s:32349','p:Mars','m:Io']:
   op(w,5);dicht();g.evaluate("Veld.v.x=26;Veld.v.z=-20");st(20)
   g.evaluate("(()=>{const s=Veld.v,j=s.ex.J[0];s.ex.k=90;s.kg=0;j.x=s.x+Math.sin(2)*4;j.z=s.z+Math.cos(2)*4;s.schrik={t:1.25,j,n:0};document.getElementById('veld').classList.add('schrikt')})()");st(52);foto('schrik_'+w[2:]);st(60);g.wait_for_timeout(2600);weg()
  g.evaluate("Smid.s.mon={pekel:1,schub:1};Smid.s.tech={filter:1};Smid.s.min={...(Smid.s.min||{}),ijzer:2};for(const k of Object.keys(Mineralen.lijst(Smid.plek({n:'Mars',w:'Mars',o:__sterren.App.obj['p:Mars']}))))Smid.vond(k);Smid.s.kern={Mars:1}");g.evaluate("Basis.open(__sterren.App)");g.wait_for_function("!!Basis.sc",timeout=60000);g.wait_for_timeout(1500);g.evaluate("Basis.paneel('verz')");g.wait_for_timeout(900);foto('boek');g.evaluate("document.querySelectorAll('[data-wk]')[1].click()");g.wait_for_timeout(700);foto('boek2');g.evaluate("Basis.paneel('lab')");g.wait_for_timeout(700);foto('lab');g.evaluate("document.querySelector('[data-tech=kompas],[data-tech=koeling]').click()");print(g.evaluate("JSON.stringify([Smid.s.tech,Smid.s.mon])"))
  b.close()
finally:srv.kill()
