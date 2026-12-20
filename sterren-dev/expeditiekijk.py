# Maakt plaatjes van de expeditie: kaart, peilen, boor, storm, donker, jager
import subprocess,time,shutil
from playwright.sync_api import sync_playwright
K='/tmp/expk';shutil.rmtree(K,ignore_errors=True);shutil.copytree('/home/claude/app',K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)','window.__teken&&ren.render(s.S,s.cam)').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
ST="k=>{const s=Veld.v;let n=s.t;window.__teken=false;s.komt=0;for(let i=0;i<k-1;i++)__stap(n+=1000/60);window.__teken=true;__stap(n+=1000/60)}"
srv=subprocess.Popen(['python3','-m','http.server','8196','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('FOUT',str(e)[:400]));g.goto('http://localhost:8196/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  def op(w):
   g.evaluate("""w=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.kernen=3;Smid.s.sch={schild:2,motor:1};const A=__sterren.App,o=A.obj[w],p=Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});A.veld(p,{})}""",w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000)
  def st(k):g.evaluate(ST,k)
  def foto(n):g.screenshot(path=f'/tmp/ek_{n}.png');print(n,flush=True)
  def dicht():g.evaluate("document.querySelector('#vkaart .vk button')?.click()")
  def weg():g.evaluate("(()=>{const s=Veld.v;s.kg=0;s.x=0;s.z=6;__sterren.App.terug()})()");dicht();g.wait_for_timeout(250);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(400)
  naast="(o=>{const s=Veld.v,e=s.ex;s.x=e.x+o[0];s.z=e.y+o[1];s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=Math.atan2(e.x-s.x,e.y-s.z)})"
  op('m:Europa');st(5);dicht();st(30)
  g.evaluate("(()=>{const s=Veld.v;Expeditie.scan(s);s.x=25;s.z=10;Expeditie.scan(s);s.y=s.cy=s.H(s.x,s.z)})()");st(40);foto('peil')
  g.evaluate(naast+"([3,-5])");g.evaluate("Expeditie.vind(Veld.v)");st(60);g.evaluate("Expeditie.doe(Veld.v,Veld.v.ex.q)");g.evaluate(naast+"([4,-6])");st(300);foto('boor')
  g.evaluate("Veld.v.ex.diep=.23");st(14*60);foto('waarschuwing');st(4*60);foto('storm');weg()
  op('s:91262');st(5);foto('kaart');dicht();st(30);g.evaluate("Expeditie.vind(Veld.v)");g.evaluate(naast+"([3,-6])");st(30);g.evaluate("Expeditie.doe(Veld.v,Veld.v.ex.q)");st(60*9);foto('donker')
  st(60*5);print(g.evaluate("!!Veld.v.ex.j"))
  for n,d,h in[('jager1',13,0.5),('jager2',7,2.2)]:
   g.evaluate("([d,h])=>{const s=Veld.v,j=s.ex.j;if(!j)return;s.x=s.ex.x+30;s.z=s.ex.y+20;s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=.6;j.x=s.x+Math.sin(.75)*d;j.z=s.z+Math.cos(.75)*d;j.h=h;j.st='zoekt';j.t=9;j.tx=j.x+Math.sin(h)*6;j.tz=j.z+Math.cos(h)*6;j.al=0}",[d,h]);st(50);foto(n)
  g.evaluate("(()=>{const s=Veld.v,e=s.ex;e.lampAan=false;s.S.environmentIntensity=1;for(const[o,i]of e.li)o.intensity=i;const L=new (Veld.v.S.children.find(o=>o.isHemisphereLight).constructor)(0xffffff,0x888888,3);s.S.add(L);s.S.fog.density=0})()");foto('jagerlicht')
  b.close()
finally:srv.kill()
