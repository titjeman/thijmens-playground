import subprocess,time,sys
from playwright.sync_api import sync_playwright
W=sys.argv[2].split(',');uit=sys.argv[1]
srv=subprocess.Popen(['python3','-m','http.server','8215','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for i,w in enumerate(W):
   g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('FOUT',str(e)[:300],(e.stack or '')[:300]));g.goto('http://localhost:8215/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
   g.evaluate("""w=>{Smid.s.vl=9;Smid.s.leer=9;Smid.s.sch={schild:5,motor:2};const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='b'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",w)
   g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.wait_for_timeout(1500)
   if 'kaart' in sys.argv:g.screenshot(path=f'/tmp/{uit}_{i}k.png')
   g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.evaluate("Veld.v.komt=0");g.wait_for_timeout(3500);g.screenshot(path=f'/tmp/{uit}_{i}.png');print(w,g.evaluate("Veld.v.p.naam+' '+(Veld.v.zicht?.t||'')"),flush=True);g.close()
finally:srv.kill()
from PIL import Image
n=len(W);o=Image.new('RGB',(1266,(n+2)//3*195))
for i in range(n):o.paste(Image.open(f'/tmp/{uit}_{i}.png').convert('RGB').resize((422,195)),(i%3*422,i//3*195))
o.save(f'/tmp/{uit}.png')
