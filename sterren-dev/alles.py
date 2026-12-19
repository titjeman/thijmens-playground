import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8128','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  g=b.new_page(viewport={'width':360,'height':700},timezone_id='Europe/Amsterdam',locale='nl-NL');n=[0]
  g.on('console',lambda m:print('C',m.type,m.text[:200]) if not('ERR_' in m.text or 'GPU stall' in m.text) else 0);g.on('pageerror',lambda e:print('ERR',e))
  g.on('response',lambda r:print(r.status,r.url) if r.status>=400 else 0)
  g.goto('http://localhost:8128/');g.wait_for_timeout(600);g.click('#zonder')
  print(g.evaluate("""async()=>{const f=[],o=__sterren.obj;let n=0;for(const k in o){try{__sterren.open(o[k]);const t=document.querySelector('#info').innerText;if(/NaN|undefined|Infinity|null/.test(t))f.push([k,t.match(/.{30}(NaN|undefined|Infinity|null).{20}/s)?.[0]]);const w=document.querySelector('#info').scrollWidth;if(w>360)f.push([k,'breed',w]);n++}catch(e){f.push([k,e.message])}if(n%12==0)await new Promise(r=>setTimeout(r,30))}return[n,f.slice(0,20)]}"""))
  g.evaluate("__sterren.open(__sterren.obj['p:Mars'])");g.wait_for_timeout(1500)
  g.evaluate("document.querySelector('#pl').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");g.wait_for_timeout(2500);g.screenshot(path='/home/claude/shots/verloren.png')
  g.evaluate("document.querySelector('.cLand').scrollIntoView()");g.wait_for_timeout(1500);g.screenshot(path='/home/claude/shots/mars2.png')
  b.close()
finally: srv.kill()
