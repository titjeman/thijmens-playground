import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
MAP=sys.argv[1] if len(sys.argv)>1 else '/home/claude/app2'
srv=subprocess.Popen(['python3','-m','http.server','8151','-d',MAP],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);S=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_context(viewport={'width':320,'height':620},locale='nl-NL',service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:600]));g.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' and 'ERR_' not in m.text else 0);W=g.wait_for_timeout
  def sh(n): g.screenshot(path=f'/tmp/k_{n}.png');S.append(n)
  def land(w):
   g.evaluate("""w=>{const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",w);W(3500);g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.kwal=.8;Veld.v.komt=0;dispatchEvent(new Event('resize'))");W(300)
  g.goto('http://localhost:8151/');W(900);g.evaluate("document.querySelector('#zonder').click();Smid.s.geb.garage=1")
  land('m:Titan');g.evaluate("Veld.v.x=-12;Veld.v.z=10;Veld.v.yaw=.4;vspring.click()");W(250)
  for i in range(6): g.evaluate("vspring.click()");W(350)
  g.evaluate("Veld.v.jy=1");W(900);print('hoogte Titan',g.evaluate("Veld.v.y-Veld.v.H(Veld.v.x,Veld.v.z)"));sh('titan');g.go_back();W(500)
  land('m:Europa');g.evaluate("(()=>{const s=Veld.v,q=s.e.l[1];s.x=q.x;s.z=q.z;q.f=6;s.o2=1})()");W(1500);print('hoogte Europa',g.evaluate("Veld.v.y-Veld.v.H(Veld.v.x,Veld.v.z)"),g.evaluate("vmeld.textContent"));sh('europa');g.go_back();W(500)
  land('p:Mars');g.evaluate("(()=>{const s=Veld.v,q=s.e.l[0];s.x=q.x-9;s.z=q.z-9;s.yaw=.78;q.m=31})()");W(900);sh('mars');print(g.evaluate("vmeld.textContent"));g.go_back();W(500)
  land('m:Io');g.evaluate("Veld.v.x=-20;Veld.v.z=20;Veld.v.e.k=20");W(1600);sh('io');W(3500);print('io',g.evaluate("vmeld.textContent"),g.evaluate("Veld.v.dk.length"));g.go_back();W(500)
  land('s:65474');g.evaluate("(()=>{const s=Veld.v,q=s.blok.find(q=>q[2]>.9);s.x=q[0]+q[2]+.6;s.z=q[1];s.e.k=99})()");W(2500);sh('vlam1');g.evaluate("Veld.v.e.k=12.8");W(1100);sh('vlam2');print(g.evaluate("vmeld.textContent"),g.evaluate("Veld.v.o2"));g.go_back();W(500)
  land('p:Moon');g.evaluate("Veld.v.x=5.6;Veld.v.z=-6.6");W(700);sh('wagen1');g.evaluate("vdoe.click();Veld.v.jy=1;Veld.v.yaw=2.4");W(5500);sh('wagen2');print('rijdt',g.evaluate("[Veld.v.x,Veld.v.z,Veld.v.vaart]"));g.evaluate("Veld.v.jy=0;vspring.click()");W(500);print('uit',g.evaluate("[Veld.v.rijdt,vspring.textContent]"));g.go_back();W(400)
  g.evaluate("App=__sterren.App;App.basis('bouw')");W(2500);sh('basis')
  b.close()
finally: srv.kill()
u=Image.new('RGB',(len(S)*226,436))
for i,n in enumerate(S):u.paste(Image.open(f'/tmp/k_{n}.png').resize((222,430)),(i*226,0))
u.save('/home/claude/shots/werk.jpg',quality=88)
