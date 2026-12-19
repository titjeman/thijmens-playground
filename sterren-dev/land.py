import subprocess,time,base64,os,sys
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8126','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
open('/home/claude/app/_t.html','w').write('<body style="margin:0;background:#000"><canvas id=c style="width:390px;height:330px"></canvas><script src=landschap.js></script>')
L='Io Pluto Mars'.split();s=Image.new('RGB',(1500,430))
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  g=b.new_page(viewport={'width':390,'height':330},device_scale_factor=1.6);g.on('console',lambda m:print(m.text[:900]) if 'GPU stall' not in m.text else 0);g.goto('http://localhost:8126/_t.html');g.evaluate('window.m=Landschap.maak(c)')
  for i,n in enumerate(L):
   d=g.evaluate("async n=>{m.toon(Landschap.W[n]);m.vast&&m.vast();await new Promise(r=>setTimeout(r,500));m.stop();m.vast();m.beeld(9);return c.toDataURL('image/jpeg',.92)}",n)
   open('/tmp/l.jpg','wb').write(base64.b64decode(d.split(',')[1]));s.paste(Image.open('/tmp/l.jpg').resize((500,425)),(i%3*500,i//3*430))
  b.close()
finally: srv.kill();os.remove('/home/claude/app/_t.html')
s.save('/home/claude/shots/land.jpg',quality=90)
