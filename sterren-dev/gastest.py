import sys,os
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/gas';os.makedirs(U,exist_ok=True)
import subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image
s=subprocess.Popen(['python3','-m','http.server','8183','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,service_workers='block');g=c.new_page();g.on('pageerror',lambda e:print('FOUT',str(e)[:300]));W=g.wait_for_timeout
  def sh(n): g.screenshot(path=f'{U}/g_{n}.png');Image.open(f'{U}/g_{n}.png').rotate(90,expand=True).save(f'{U}/g_{n}.png')
  g.add_init_script("localStorage.setItem('sterren.gevraagd','1')");g.goto('http://localhost:8183/');W(900);g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("document.getElementById('zonder').click();(Opening.nodig=()=>false,__sterren.App).basis()");g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc&&laad.hidden");g.evaluate("Basis.paneel('pad')");g.wait_for_timeout(300);g.evaluate("Plan.kies('Neptunus')");W(400);sh('lijst')
  for n in['Jupiter','Saturn','Uranus','Neptune']:
   g.evaluate(f"Basis.paneel('pad');Plan.kies({dict(Saturn='Saturnus',Neptune='Neptunus').get(n,n)!r});document.querySelector('#bplan [data-ga]').click()");W(2500);sh(n);g.evaluate("lduik.value=lduik.max*.5;lduik.dispatchEvent(new Event('input'))");W(1800);sh(n+'2');g.tap('#lterug');W(900);print(n,'terug op basis',g.evaluate("loop.hidden&&!basis.hidden&&!document.body.classList.contains('kantel')"))
  b.close()
finally:s.kill()
