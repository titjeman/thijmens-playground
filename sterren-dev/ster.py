import subprocess,time,base64,os
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8126','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
open('/home/claude/app/_t.html','w').write('<body style="margin:0;background:#000"><canvas id=c style="width:390px;height:400px"></canvas><script src=render.js></script>')
L=[{'k':'ster','c':[1,.42,.14],'cel':1},{'k':'ster','c':[1,.62,.3],'cel':.75},{'k':'ster','c':[1,.86,.55],'cel':.3},{'k':'ster','c':[.72,.82,1],'cel':.05},{'k':'ster','c':[.85,.9,1],'cel':.08,'plat':.8},{'k':'ster','c':[.72,.82,1],'cel':.05,'bij':[.72,-.1,.02,.25],'bijkl':[.9,.95,1]},{'k':'ster','c':[1,.7,.38],'cel':.6,'bij':[.5,-.12,.12,2.5],'bijkl':[.55,.72,1]}]
s=Image.new('RGB',(1600,820))
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  g=b.new_page(viewport={'width':390,'height':400});g.on('console',lambda m:print(m.text[:500]) if 'GPU' not in m.text else 0);g.goto('http://localhost:8126/_t.html')
  for i,r in enumerate(L):
   d=g.evaluate("async r=>{Render.toon(c,r,.4);await new Promise(q=>setTimeout(q,900));Render.stop();return c.toDataURL('image/jpeg',.92)}",r);open('/tmp/l.jpg','wb').write(base64.b64decode(d.split(',')[1]));s.paste(Image.open('/tmp/l.jpg'),(i%4*400,i//4*410))
  b.close()
finally: srv.kill();os.remove('/home/claude/app/_t.html')
m=Image.open('/home/claude/shots/mod.jpg');s.paste(m.resize((400,240)),(1200,410));s.save('/home/claude/shots/ster.jpg',quality=90)
