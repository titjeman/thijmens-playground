# Beelden van de basis in vaste standen. python3 thuisbeeld.py <app> <uitmap> [standen] [maten] [proef]
import subprocess,time,sys,os
import thuisstand as T
from playwright.sync_api import sync_playwright
D,U=sys.argv[1:3];os.makedirs(U,exist_ok=True);ST=(sys.argv[3] if len(sys.argv)>3 else 'nieuw,half,vol').split(',');MA=(sys.argv[4] if len(sys.argv)>4 else '393x700,844x390').split(',');PR='proef' in sys.argv[5:]
srv=subprocess.Popen(['python3','-m','http.server','8302','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for n in ST:
   for m in MA:
    w,h=map(int,m.split('x'));c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,service_workers='block',locale='nl-NL',timezone_id='Europe/Amsterdam');T.zet(c,n,PR);g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300]));g.goto('http://localhost:8302/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate(T.START);g.evaluate("Opening.nodig=()=>false;metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(2600);g.evaluate("bkaart.hidden||bkaart.querySelector('[data-ok]')?.click()");g.wait_for_timeout(900);g.screenshot(path=f'{U}/{n}_{w}.png')
    c.close()
  b.close()
finally:srv.kill()
