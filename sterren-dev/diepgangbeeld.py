# Fotostrook van een landing: python3 diepgangbeeld.py [app] [uitmap] [wereld] [deel,deel]  -> strook.jpg
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1];U=sys.argv[2];W=sys.argv[3] if len(sys.argv)>3 else 'p:Mars';os.makedirs(U,exist_ok=True);P=8500+os.getpid()%80;N=[]
srv=subprocess.Popen(['python3','-m','http.server',str(P),'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def app(bw,bh,grk):
   c=b.new_context(viewport={'width':bw,'height':bh},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True))
   g.add_init_script("localStorage.setItem('sterren.smid',JSON.stringify(%s))"%json.dumps({'m':{'ijs':60,'ijzer':20},'vl':6,'leer':9,'welkom':1,'grk':grk,'geb':{'zon':1},'uitl':{k:1 for k in('lucht','warmte','hitte','stroom','ader','wMars','wEuropa')}}));g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');return g
  def sh(g,n): g.screenshot(path=f'{U}/{n}.png');N.append(n)
  for bw,bh in((844,390),(393,700)):
   g=app(bw,bh,['lading','ballon']);g.evaluate("Opening.nodig=()=>false");g.tap('#metbasis');g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc&&laad.hidden");g.evaluate("Basis.paneel('pad')");g.wait_for_timeout(600);g.evaluate("Plan.kies('Mars')");g.wait_for_timeout(900);sh(g,f'plan{bw}');g.context.close()
  g=app(844,390,['lading','ballon']);w_=W
  g.evaluate("w=>{zonder.click();Smid.s.tk=150;const A=__sterren.App,o=A.obj[w];Tocht.kies('expeditie');A.veld(o?Smid.plek(o.soort==='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}):Smid.plek({bron:w.slice(2),n:w.slice(2)}),{zaad:4242})}",W);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0;Veld.v.ov.weer=1e9;Veld.v.ex.v0=1e9;Veld.v.duur=1e5;window.zet=(x,z,X,Z)=>{const s=Veld.v;s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.op=true;s.yaw=s.draai=Math.atan2(X-x,Z-z);s.pit=.12;s.af_=5.4};window.bij=(q,d,r=0)=>{const h=Math.atan2(q.x,q.z)+r;zet(q.x-Math.sin(h)*d,q.z-Math.cos(h)*d,q.x,q.z)};0")
  R=g.wait_for_timeout;L="Veld.v.pr.l";R(1500);g.evaluate(f"(q=>{{const s=Veld.v;s.yaw=s.draai=Math.atan2(q.x-s.x,q.z-s.z)}})({L}[0])");R(900);sh(g,'1land')
  g.evaluate("vscan.click()");R(2600);sh(g,'2scan')
  g.evaluate(f"window.q={L}.find(q=>q.st==='dicht'&&q.i)||{L}[1];bij(q,17)");R(1200);sh(g,'3spoor');g.evaluate("bij(q,5)");R(900);sh(g,'4dicht')
  g.evaluate("vger.children[0].click();const h=Math.atan2(q.x,q.z);bij(q,11)");R(1500);g.wait_for_function("q.st!=='dicht'");R(700);sh(g,'5knal');R(4500);g.evaluate("bij(q,5)");R(900);sh(g,'6open')
  g.evaluate("bij(q,2)");R(700);g.tap('#vdoe');R(900);sh(g,'7rug');g.evaluate("vger.children[1].click()");R(3500);g.evaluate("(()=>{const s=Veld.v,o=s.ger.o.find(o=>o.k==='ballon');if(o){zet(o.x-9,o.z-9,o.x,o.z);s.pit=-.1}})()");R(1500);sh(g,'8ballon')
  g.evaluate(f"Veld.v.pr.t=60;(q=>bij(q,34))({L}[2])");R(2500);sh(g,'9schemer')
  g.evaluate("(()=>{const s=Veld.v;const o=s.ger.o.find(o=>o.k==='ballon');if(o){o.x=o.z=1;o.t=9}s.weggeweest=true;zet(3,10,0,0)})()");R(3000);sh(g,'10lander');g.evaluate("zet(0,5.5,0,0)");R(900);g.tap('#vdoe');R(500);g.tap('#vkaart .vk button');R(5000);sh(g,'11thuis');b.close()
finally: srv.kill()
I=[Image.open(f'{U}/{n}.png').convert('RGB') for n in N if n!='plan393'];w,h=640,296;S=Image.new('RGB',(w*3,h*((len(I)+2)//3)))
for i,m in enumerate(I): S.paste(m.resize((w,h),Image.LANCZOS),(w*(i%3),h*(i//3)))
S.save(f'{U}/strook.jpg',quality=88)
