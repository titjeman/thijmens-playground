# Rendert alle symbolen: python3 maak.py <map met modellen.mjs, maak.html, three.module.min.js> <uitvoermap>
import sys,subprocess,time,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
D,U=sys.argv[1],sys.argv[2];srv=subprocess.Popen(['python3','-m','http.server','8199','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page();g.on('pageerror',lambda e:print('FOUT',e));g.on('console',lambda m:print(m.text[:200]) if m.type=='error' else 0);g.goto('http://localhost:8199/maak.html');g.wait_for_function('window.klaar',timeout=60000)
  L=g.evaluate('namen');t=0
  for n in L:
   im=Image.open(io.BytesIO(base64.b64decode(g.evaluate('n=>maak(n)',n).split(',')[1]))).resize((128,128),Image.LANCZOS);im.save(f'{U}/{n}.webp',quality=88,method=6);im.save(f'/tmp/i_{n}.png')
  W=Image.new('RGB',(8*140,((len(L)+7)//8)*190),(255,246,230))
  for i,n in enumerate(L):
   im=Image.open(f'/tmp/i_{n}.png');x,y=(i%8)*140+6,(i//8)*190+4;W.paste(im,(x,y),im)
   for k,(s,dx) in enumerate([(34,0),(26,44),(20,80)]):q=im.resize((s,s),Image.LANCZOS);W.paste(q,(x+dx,y+136),q)
  W.save('/tmp/iconen.png');b.close()
finally:srv.kill()
