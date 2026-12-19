import subprocess,time,sys,math
from playwright.sync_api import sync_playwright
from PIL import Image
MAP=sys.argv[1] if len(sys.argv)>1 else '/home/claude/app2'
srv=subprocess.Popen(['python3','-m','http.server','8152','-d',MAP],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);S=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_context(viewport={'width':360,'height':700},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:600]));W=g.wait_for_timeout
  def sh(n): g.screenshot(path=f'/tmp/r_{n}.png');S.append(n)
  st=lambda:g.evaluate("JSON.stringify([document.body.className,veld.hidden,basis.hidden,vkaart.hidden,history.state,Smid.s.m,Smid.s.open])")
  J=g.evaluate
  g.goto('http://localhost:8152/');W(900);sh('start');g.tap('#metbasis');W(4500);sh('kaart');print(g.inner_text('#vkaart'));g.tap('#vkaart button');W(500);J("Veld.v.kwal=.8;Veld.v.komt=0;dispatchEvent(new Event('resize'))");W(500);sh('loop')
  J("(()=>{const s=Veld.v,q=s.noor;s.x=q.x-2;s.z=q.z-1})()");W(600);print('knop',J("vdoe.textContent"));g.tap('#vdoe');W(900);sh('noor');print('ondertitel',J("vsub.textContent"),'knop weg',J("vdoe.hidden"))
  J("(()=>{const s=Veld.v,q=s.dk.find(q=>q.ader);s.x=q.x-2;s.z=q.z;})()");W(900);sh('ader');g.tap('#vdoe');W(700);print(J("vmeld.textContent"),J("[Veld.v.kg,Veld.v.o2,Veld.v.krap]"));J("Veld.v.o2=.2");W(400);sh('krap');print(J("vmeld.textContent"))
  print('open',st());g.go_back();W(700);sh('vraag');print(st(),g.inner_text('#vkaart'));g.tap('#vkaart .leeg');W(300);g.reload();W(900);print('na sluiten app',J("JSON.stringify(Smid.s.m)"))
  J("document.querySelector('#zonder').click()")
  def land(js):
   J("Smid.s.op=0");J("async js=>{const A=__sterren.App;A.veld(Smid.plek(eval('('+js+')')),{})}",js);W(3800);J("document.querySelector('#vkaart .vk button')?.click();Veld.v.kwal=.8;Veld.v.komt=0;dispatchEvent(new Event('resize'))");W(500)
  land("{n:'Planetoïde Bennu',bron:'bennu'}");J("(()=>{const s=Veld.v,q=s.dk.find(q=>q.hoog);s.x=q.x-6;s.z=q.z-6;s.yaw=.78})()");W(800);sh('bennu');J("(()=>{const s=Veld.v,q=s.dk.find(q=>q.hoog);s.x=q.x-2.3;s.z=q.z})()");g.tap('#vspring');W(2500);print('hoog pakken',J("vdoe.textContent+vdoe.hidden"),J("Veld.v.y-Veld.v.H(Veld.v.x,Veld.v.z)"));J("Veld.dicht()");g.go_back();W(600)
  land("{n:'Mars',w:'Mars',o:__sterren.obj['p:Mars']}");J("(()=>{const s=Veld.v,q=s.dk.find(q=>q.s=='keus');s.x=q.x-5;s.z=q.z-5;s.yaw=.78})()");W(800);sh('mars');g.go_back();W(400);g.tap('#vkaart button');W(500);sh('uit');g.tap('[data-u=basis]');W(1800);print('naar basis',st());sh('basis')
  J("Smid.s.spoor=11");g.go_back();W(500);land("{n:'Maan',w:'Moon',o:__sterren.obj['p:Moon']}");J("(()=>{const s=Veld.v,q=s.noor;s.x=q.x-2;s.z=q.z-1})()");W(600);g.tap('#vdoe');W(300);J("window.setTimeout=(f=>(a,t)=>f(a,t>1000?t*.1:t))(setTimeout)");W(16000);sh('slot');print('slot',J("vsub.textContent"),J("[Veld.v.kijkop,Veld.v.op_]"))
  b.close()
finally: srv.kill()
k=6;u=Image.new('RGB',(k*304,((len(S)+k-1)//k)*586))
for i,n in enumerate(S):u.paste(Image.open(f'/tmp/r_{n}.png').resize((298,580)),((i%k)*304,(i//k)*586))
u.save('/home/claude/shots/ronde3.jpg',quality=88)
