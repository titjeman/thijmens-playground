import subprocess,time,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8123','-d','/home/claude/thijmens-playground/sterren'],stderr=subprocess.DEVNULL);time.sleep(1)
O='/home/claude/shots/';import os;os.makedirs(O,exist_ok=True)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',permissions=['camera','geolocation','accelerometer','gyroscope','magnetometer'],geolocation={'latitude':52.36,'longitude':6.59})
  g=c.new_page();g.on('console',lambda m:print('C',m.type,m.text[:300]) if 'ERR_' not in m.text else 0);g.on('pageerror',lambda e:print('ERR',e))
  g.goto('http://localhost:8123/');g.wait_for_timeout(1500);g.screenshot(path=O+'1start.png')
  print(json.dumps(g.evaluate("""()=>['p:Moon','p:Mars','p:Jupiter','p:Saturn','p:Venus','b:UMa','b:Ori','s:11767','s:32349'].map(i=>{const o=__sterren.obj[i],k=__sterren.azalt(o.v);return[o.naam,k.az.toFixed(1),k.alt.toFixed(1),o.m.toFixed(1)]})"""),ensure_ascii=False))
  g.tap('#zonder');g.wait_for_timeout(700);g.screenshot(path=O+'2vrij.png')
  g.tap('#tips button:nth-child(3)');g.wait_for_timeout(1800);g.screenshot(path=O+'3doel.png')
  g.tap('#scan');g.wait_for_timeout(2500);g.screenshot(path=O+'4scan.png')
  for i in ['p:Moon','p:Mars','p:Jupiter','p:Saturn','p:Uranus','p:Mercury','s:27989','s:91262','d:M42','d:M31','d:M45','d:M13','b:UMa','b:Ori']:
    g.evaluate(f"__sterren.open(__sterren.obj['{i}'])");g.wait_for_timeout(1100);g.screenshot(path=O+'o_'+i.replace(':','_')+'.png')
  g.evaluate("document.querySelector('#info .sluit').click()");g.wait_for_timeout(400);g.tap('#zoek');g.wait_for_timeout(600);g.screenshot(path=O+'5lijst.png');g.fill('#q','beer');g.wait_for_timeout(200);print(g.inner_text('#rijen'))
  # iOS-nabootsing: relatieve alpha, 70 graden verdraaid, kompas alleen plat
  h=c.new_page();h.on('pageerror',lambda e:print('ERR',e));h.goto('http://localhost:8123/');h.wait_for_timeout(600)
  h.evaluate("""()=>{window.S={true_a:0,b:5,g:0};setInterval(()=>{const e=new Event('deviceorientation');e.alpha=(S.true_a+70)%360;e.beta=S.b;e.gamma=S.g;e.webkitCompassHeading=(360-S.true_a+(S.b>90?180:0))%360;e.webkitCompassAccuracy=10;dispatchEvent(e)},16)}""")
  h.tap('#metcam');h.wait_for_timeout(700);h.screenshot(path=O+'6plat.png');h.wait_for_timeout(2500)
  # richt op Sirius/Jupiter: az->alpha=360-(az-decl), beta=90+alt
  for i in ['p:Jupiter','b:Ori','s:11767']:
    r=h.evaluate("""async i=>{const o=__sterren.obj[i],k=__sterren.azalt(o.v);S.true_a=(360-(k.az-(1.1+.28*6.59))+360)%360;S.b=90+k.alt;await new Promise(r=>setTimeout(r,2500));const z=__sterren.azalt(__sterren.F);return[o.naam,k,z,__sterren.mode,__sterren.vang?.naam]}""",i);print(r)
    h.screenshot(path=O+'7ar_'+i[2:]+'.png')
  h.tap('#uitlijn');h.wait_for_timeout(300);h.screenshot(path=O+'8lijn.png')
  b.close()
finally: srv.kill()
