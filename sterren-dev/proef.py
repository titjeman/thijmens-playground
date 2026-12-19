import subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8144','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);I=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':300,'height':560},locale='nl-NL');g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.goto('http://localhost:8144/');g.wait_for_timeout(900);g.evaluate("document.querySelector('#zonder').click()")
  ids=g.evaluate("Onderweg.L.map(q=>q.id)")
  for i in range(0,len(ids),13):
   d=ids[i:i+13];g.evaluate("d=>__sterren.App.reis(__sterren.obj['p:Pluto'],{proef:d})",d);g.wait_for_timeout(3500)
   for k in range(1,len(d)+1):
    g.evaluate(f"rbalk.value={k};rbalk.oninput({{target:rbalk}});Reis.st.s={k};rbalk.onchange()");g.wait_for_timeout(900);f=f'/tmp/p{i+k}.png';g.screenshot(path=f);I.append(f)
   g.go_back();g.wait_for_timeout(600)
  b.close()
finally: srv.kill()
n=13;u=Image.new('RGB',(n*156,4*292))
for i,f in enumerate(I):u.paste(Image.open(f).resize((154,288)),((i%n)*156,(i//n)*292))
u.save('/home/claude/shots/proef.jpg',quality=90)
