# maakt kleine losse plaatjes van elk model (voor vergelijkingen en lijsten) en een overzicht
import subprocess,time,base64,os
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8125','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
open('/home/claude/app/_t.html','w').write('<body style="margin:0;background:#000"><canvas id=c style="width:320px;height:320px"></canvas><script src=modellen.js></script>')
names='moon mercury venus venus-op earth mars jupiter saturn uranus neptune io europa ganymede callisto titan pluto'.split()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  g=b.new_page(viewport={'width':320,'height':320},device_scale_factor=1);g.on('console',lambda m:print(m.text[:600]));g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8125/_t.html')
  g.evaluate('window.m=Modellen.maak(c)')
  for n in names:
   extra={'stilstaan':True,'leeg':1,'licht':[-.45,.3,.85]}
   if n!='saturn': extra['S']=.97
   d=g.evaluate("async([n,x])=>{await m.toon(n,x);m.beeld(1);return c.toDataURL('image/png')}",[n,extra])
   open(f'/tmp/{n}.png','wb').write(base64.b64decode(d.split(',')[1]));im=Image.open(f'/tmp/{n}.png');im.save(f'/home/claude/app/tex/mini-{n}.webp',quality=82)
  d=g.evaluate("async()=>{await m.toon('saturn',{stilstaan:true,leeg:1,ring:0,S:.97,licht:[-.45,.3,.85]});m.beeld(1);return c.toDataURL('image/png')}");open('/tmp/q.png','wb').write(base64.b64decode(d.split(',')[1]));Image.open('/tmp/q.png').save('/home/claude/app/tex/mini-saturnbol.webp',quality=82)
  g.set_viewport_size({'width':900,'height':900});g.evaluate("c.style.width=c.style.height='900px'")
  for n in names: 
   d=g.evaluate("async n=>{await m.toon(n,{stilstaan:true});m.beeld(1);return c.toDataURL('image/jpeg',.9)}",n);open(f'/home/claude/shots/m-{n}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
  b.close()
finally: srv.kill();os.remove('/home/claude/app/_t.html')
s=Image.new('RGB',(2000,1600))
for i,n in enumerate(names): s.paste(Image.open(f'/home/claude/shots/m-{n}.jpg').resize((400,400)),(i%5*400,i//5*400))
s.save('/home/claude/shots/mod.jpg',quality=90)
