import subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8129','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
S=[];P='/home/claude/shots/'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.5,has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL')
  g=c.new_page();g.on('pageerror',lambda e:print('ERR',e))
  def sh(n): g.screenshot(path=P+'u_'+n+'.png');S.append(n)
  g.add_init_script("localStorage.setItem('sterren.gevraagd','1')");g.goto('http://localhost:8129/');g.wait_for_timeout(900);g.tap('#zonder');g.wait_for_timeout(700);sh('vrij')
  g.evaluate("oTijd.value=11.5;oTijd.oninput({target:oTijd})");g.wait_for_timeout(900);sh('dag');print(g.inner_text('#tipkop'))
  g.evaluate("oTijd.value=0;oTijd.oninput({target:oTijd})")
  for q in ['titan','steelpan','zwart gat','aarde','pluto']:
   g.tap('#zoek');g.wait_for_timeout(400);g.fill('#q',q);g.wait_for_timeout(200);print(q,'->',g.inner_text('#rijen').replace('\n',' ')[:90]);g.evaluate("document.querySelector('#lijst .sluit').click()");g.wait_for_timeout(400)
  g.tap('#zoek');g.wait_for_timeout(700);sh('lijst');g.evaluate("document.querySelector('#lijst .sluit').click()");g.wait_for_timeout(500)
  g.evaluate("__sterren.open(__sterren.obj['p:Jupiter'])");g.wait_for_timeout(800);g.evaluate("document.querySelector('#d-manen').scrollIntoView()");g.wait_for_timeout(900);sh('manen')
  g.tap('#d-manen button');g.wait_for_timeout(1800);sh('io');print('na io',g.inner_text('#tekst h2'));g.go_back();g.wait_for_timeout(700);print('terug',g.inner_text('#tekst h2'));g.go_back();g.wait_for_timeout(700);print('dicht',g.evaluate("!document.querySelector('#info').classList.contains('open')"),g.url)
  g.evaluate("__sterren.open(__sterren.obj['m:Earth'])");g.wait_for_timeout(1800);sh('aarde');g.evaluate("__sterren.open(__sterren.obj['p:Sun'])");g.wait_for_timeout(1500);sh('zon')
  g.evaluate("__sterren.open(__sterren.obj['p:Saturn'])");g.wait_for_timeout(1500);g.tap('#keuze button:nth-child(2)');g.wait_for_timeout(1000);sh('satnu')
  g.evaluate("document.querySelector('.luister').scrollIntoView({block:'center'})");g.tap('.luister');g.wait_for_timeout(800);sh('luister')
  b.close()
finally: srv.kill()
s=Image.new('RGB',(5*400,2*800))
for i,n in enumerate(S): s.paste(Image.open(P+'u_'+n+'.png').convert('RGB').resize((390,780)),(i%5*400,i//5*800))
s.save(P+'ui.jpg',quality=87)
