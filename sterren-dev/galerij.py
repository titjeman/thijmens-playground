# alle mineralen op een plaat: python3 galerij.py [map van de app]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren')
H='''<body style="margin:0;background:#12191c;color:#eee;font:13px sans-serif"><div id=g style="display:grid;grid-template-columns:repeat(8,180px)"></div><script src="mineralen.js"></script><script type=module>import*as T from'./three.module.min.js';for(const i of Mineralen.alle){const d=document.createElement('div');d.innerHTML='<img width=180 src="'+Mineralen.plaatje({T},i,360)+'"><br>'+Mineralen.L[i].n;g.append(d)}window.klaar=1</script>'''
open(D+'/_gal.html','w').write(H)
s=subprocess.Popen(['python3','-m','http.server','8171','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':1440,'height':1240});g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text[:300]) if m.type in('error','warning') and 'GPU' not in m.text and 'GL Driver' not in m.text else 0)
  g.goto('http://localhost:8171/_gal.html');g.wait_for_function('window.klaar',timeout=280000);g.screenshot(path='/home/claude/shots/galerij.png');b.close()
finally:
 s.kill();import os;os.remove(D+'/_gal.html')
