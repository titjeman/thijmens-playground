import subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8153','-d','/home/claude/app2'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);S=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_context(viewport={'width':340,'height':660},locale='nl-NL',service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:600]));g.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' and 'ERR_' not in m.text else 0);W=g.wait_for_timeout;J=g.evaluate
  def sh(n): g.screenshot(path=f'/tmp/t_{n}.png');S.append(n)
  g.goto('http://localhost:8153/');W(900);J("document.querySelector('#zonder').click();Smid.s.spoor=7")
  def land(js): J("Smid.s.op=0");J("js=>__sterren.App.veld(Smid.plek(eval('('+js+')')),{})",js);W(3800);J("document.querySelector('#vkaart .vk button')?.click();Veld.v.kwal=.9;Veld.v.komt=0;dispatchEvent(new Event('resize'))");W(400)
  land("{n:'Maan',w:'Moon',o:__sterren.obj['p:Moon']}")
  J("(()=>{const s=Veld.v,k=Veld.KEUS.find(q=>q.tunnel),q=s.dk.find(q=>q.s=='keus');q.q=k;s.x=q.x-2;s.z=q.z-1.5})()");W(700);J("vdoe.click()");W(300);J("document.querySelector('#vkaart .vk button').click()");W(2200);sh('in');J("Veld.v.z=26;Veld.v.x=2000+Math.sin(26*.09)*4.2");W(800);sh('mid');J("Veld.v.z=50;Veld.v.x=2000+Math.sin(50*.09)*4.2;Veld.v.yaw=-.2");W(900);sh('ader');print(J("vdoe.textContent"),J("[Veld.v.krap,Veld.v.o2]"));J("vdoe.click()");W(500);print(J("vmeld.textContent"));J("Veld.v.z=2;Veld.v.x=2000");W(700);print(J("vdoe.textContent"));J("vdoe.click()");W(900);sh('uit');print(J("JSON.stringify([Veld.v.tun,Veld.v.tas])"));g.go_back();W(500);J("document.querySelector('#vkaart .vk button').click()");W(300);g.go_back();W(600)
  land("{n:'Aldebaran',ster:__sterren.obj['s:21421'],o:__sterren.obj['s:21421']}");J("Veld.v.yaw=.45;Veld.v.x=-8;Veld.v.z=12");W(700);sh('rood');g.go_back();W(400);J("document.querySelector('#vkaart .vk button')?.click()");W(300);g.go_back();W(600);J("__sterren.App.basis('pad')");W(2500);sh('basis');b.close()
finally: srv.kill()
u=Image.new('RGB',(len(S)*344,660))
for i,n in enumerate(S):u.paste(Image.open(f'/tmp/t_{n}.png'),(i*344,0))
u.save('/home/claude/shots/tunnel.jpg',quality=88)
