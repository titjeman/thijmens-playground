import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8149','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);S=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':375,'height':740},has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:600]));g.on('console',lambda m:print('C',m.text[:300]) if m.type in('error','warning') and not any(k in m.text for k in('GPU','ERR_','CelesTrak','ISS','Service')) else 0);W=g.wait_for_timeout
  def sh(n): g.screenshot(path=f'/tmp/w_{n}.png');S.append(n)
  def kaart(): g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()")
  g.goto('http://localhost:8149/');W(900);g.tap('#zonder');W(500);sh('thuis');g.tap('#basisknop');W(2600);sh('taken')
  g.evaluate("document.querySelector('[data-t=pad]').click()");W(300);sh('pad');g.evaluate("document.querySelector('[data-l=\"0\"]').click()");W(4500);sh('maan0');kaart();g.evaluate("Veld.v.kwal=1");g.tap('#vscan');W(2600);sh('maan1')
  # loop naar het dichtstbijzijnde
  g.evaluate("""(()=>{window.naar=(f)=>{const s=Veld.v,q=s.dk.filter(f).sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z))[0];if(!q)return 0;const a=Math.atan2(q.x-s.x,q.z-s.z);s.x=q.x-Math.sin(a)*2.9-(q.s=='stof'?0:Math.sin(a)*1.4);s.z=q.z-Math.cos(a)*2.9-(q.s=='stof'?0:Math.cos(a)*1.4);s.yaw=a;s.draai=a;return q.n||q.k||q.q.n}})()""")
  print(g.evaluate("naar(q=>q.s=='stof'&&!q.weg)"));W(900);sh('maan2');g.evaluate("vdoe.click()");W(700);g.evaluate("Veld.v.jy=.8");W(2500);g.evaluate("Veld.v.jy=0");sh('maan3');print(g.evaluate("naar(q=>q.s=='plaats')"));W(900);sh('maan4')
  print(g.evaluate("naar(q=>q.s=='keus')"));W(900);g.evaluate("vdoe.click()");W(500);sh('keus');kaart();W(400);sh('keus2');kaart();g.evaluate("Veld.v.x=0;Veld.v.z=8");W(800);g.evaluate("Veld.v.z=5.5");W(800);g.evaluate("vterug.click()");W(300);kaart();W(500);sh('uit');print(g.inner_text('#vuit'));g.evaluate("document.querySelector('[data-u=basis]').click()");W(1500);sh('terug');print(g.evaluate("JSON.stringify([document.body.className,veld.hidden,basis.hidden,Smid.s.m,history.state,Smid.taken()])"))
  for w in ['p:Mars','m:Europa','m:Titan','p:Venus','s:65474','s:21421','x:bennu','a']:
   g.evaluate("""w=>{const A=__sterren.App,o=A.obj[w];let p=w[0]=='x'?Smid.plek({bron:'bennu',n:'Planetoïde Bennu'}):w=='a'?Smid.plek({n:'De botsing van 2017',o:{alarm:'kilo',v:[1,0,0]}}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});if(w=='a')p.alarm={...Smid.ALARM[0]};A.veld(p,{})}""",w);W(3800);kaart();W(1500);g.evaluate("Veld.v.yaw=.2;Veld.v.x=-7;Veld.v.z=9");W(900);sh('w_'+w.replace(':','_'));g.go_back();W(700)
  b.close()
finally: srv.kill()
k=7;u=Image.new('RGB',(k*290,((len(S)+k-1)//k)*566))
for i,n in enumerate(S):u.paste(Image.open(f'/tmp/w_{n}.png').resize((284,560)),((i%k)*290,(i//k)*566))
u.save('/home/claude/shots/veld.jpg',quality=88)
