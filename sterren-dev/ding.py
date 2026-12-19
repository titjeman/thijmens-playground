import subprocess,time,base64,os
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8126','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
open('/home/claude/app/_t.html','w').write('<body style="margin:0;background:#000"><canvas id=c style="width:390px;height:330px"></canvas><script src=landschap.js></script>')
L=[('Moon',1,7),('Moon',2,4),('Mars',3,5),('Mars',7,3),('Venus',4,5),('Titan',5,3),('Europa',6,5),('Jupiter',0,5),('Jupiter',-1,5)];s=Image.new('RGB',(1500,1290))
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  g=b.new_page(viewport={'width':390,'height':330},device_scale_factor=1.6);g.on('console',lambda m:print(m.text[:900]) if 'GPU' not in m.text else 0);g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8126/_t.html');g.evaluate('window.m=Landschap.maak(c)')
  for i,(n,k,z) in enumerate(L):
   d=g.evaluate("async([n,k,z])=>{m.toon(Landschap.W[n]);m.loop({x:0,z:0,y:0,duik:k==-1?.5:k==0?.15:0},k>0?[{x:.6,z,k,d:.12}]:[]);await new Promise(r=>setTimeout(r,300));m.stop();m.vast();m.beeld(9);return[c.toDataURL('image/jpeg',.92),m.meet(.6,z)]}",[n,k,z])
   print(n,k,round(d[1],2));open('/tmp/l.jpg','wb').write(base64.b64decode(d[0].split(',')[1]));s.paste(Image.open('/tmp/l.jpg').resize((500,425)),(i%3*500,i//3*430))
  b.close()
finally: srv.kill();os.remove('/home/claude/app/_t.html')
s.save('/home/claude/shots/ding.jpg',quality=90)
