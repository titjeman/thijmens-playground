# opent objecten en maakt lange schermafbeeldingen van het hele uitlegscherm
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
ids=sys.argv[1:] or ['p:Moon','p:Mars','p:Jupiter','p:Saturn']
srv=subprocess.Popen(['python3','-m','http.server','8127','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.5,has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',service_workers='block')
  g=c.new_page();g.on('console',lambda m:print('C',m.type,m.text[:300]) if not('ERR_' in m.text or 'GPU stall' in m.text) else 0);g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8127/');g.wait_for_timeout(800);g.tap('#zonder')
  for i in ids:
   g.evaluate(f"__sterren.open(__sterren.obj['{i}'])");g.wait_for_timeout(2500)
   h=g.evaluate("document.querySelector('#info').scrollHeight");vh=g.evaluate("document.querySelector('#info').clientHeight");im=[];y=0
   while y<h:
    g.evaluate(f"document.querySelector('#info').scrollTo(0,{y})");g.wait_for_timeout(1100);g.screenshot(path='/tmp/s.png');yy=g.evaluate("document.querySelector('#info').scrollTop");im.append((yy,Image.open('/tmp/s.png').convert('RGB')));y+=vh-70
   n=len(im);s=Image.new('RGB',(n*400,800))
   for k,(yy,q) in enumerate(im): s.paste(q.resize((390,780)),(k*400,0))
   s.save('/home/claude/shots/vol_'+i.replace(':','_')+'.jpg',quality=85);print(i,h,n,g.evaluate("document.documentElement.scrollWidth"),g.evaluate("[...document.querySelectorAll('#info *')].filter(e=>e.getBoundingClientRect().right>392&&!e.closest('.hop,.weet,#keuze')).map(e=>e.className||e.tagName).slice(0,5).join()"))
  b.close()
finally: srv.kill()
