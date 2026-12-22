import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8124','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for fout,ds,wat in [(0,0,'s:59774'),(3,0,'s:59774'),(0,0,'d:M45'),(0,0,'p:Jupiter'),(7,0,'p:Jupiter'),(-9,40,'p:Jupiter'),(6,0,'s:32349'),(5,0,'s:24608'),(0,None,'p:Jupiter'),(0,'vlak','p:Jupiter')]:
   c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,permissions=['geolocation','accelerometer','gyroscope','magnetometer'],geolocation={'latitude':52.09,'longitude':5.12})
   g=c.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8124/');g.wait_for_timeout(500)
   g.evaluate("""([fout,ds])=>{const k=document.createElement('canvas');k.width=720;k.height=1280;const q=k.getContext('2d');setInterval(()=>{q.fillStyle='#0b0c10';q.fillRect(0,0,720,1280);for(let i=0;i<900;i++){q.fillStyle=`rgba(255,255,255,${Math.random()*.06})`;q.fillRect(Math.random()*720,Math.random()*1280,2,2)}
     q.fillStyle='#fffbe8';if(ds==='vlak')q.fillRect(100,300,500,700);else if(ds!==null){q.beginPath();q.arc(360+ds,640,4,0,7);q.fill()}},60);
     navigator.mediaDevices.getUserMedia=async()=>k.captureStream(15);
     window.S={a:0,b:5};setInterval(()=>{const e=new Event('deviceorientation');e.alpha=(S.a+70)%360;e.beta=S.b;e.gamma=0;e.webkitCompassHeading=((360-S.a+fout)%360+360)%360;e.webkitCompassAccuracy=10;dispatchEvent(e)},16)}""",[fout,ds])
   g.tap('#metcam');g.wait_for_timeout(3200)
   g.evaluate("""i=>{const k=__sterren.azalt(__sterren.obj[i].v);S.a=(360-(k.az-(1.1+.28*5.12))+360)%360;S.b=90+k.alt}""",wat);g.wait_for_timeout(2500)
   g.touchscreen.tap(195,390);g.wait_for_timeout(1500)
   o='document.querySelector("#info").classList.contains("open")'
   print('fout',fout,'punt',ds,wat,'->',g.evaluate(f"({o})?document.querySelector('#tekst h2').textContent+' ['+(document.querySelector('.anders')?.innerText||'').replace(/\\n/g,' ')+']'+' | cam: '+!!document.querySelector('.anders'):'niets: '+document.querySelector('#melding').textContent"),'restfout',g.evaluate("i=>{const a=__sterren.azalt(__sterren.F),b=__sterren.azalt(__sterren.obj[i].v);return [(a.az-b.az).toFixed(2),(a.alt-b.alt).toFixed(2)]}",wat))
   if fout==7: g.screenshot(path='/home/claude/shots/cam.png')
   c.close()
  b.close()
finally: srv.kill()
