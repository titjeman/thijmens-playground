# bekijk één plek: python3 kijk.py uitmap "wereld|js die de camera zet|naam" ...
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
U=sys.argv[1];os.makedirs(U,exist_ok=True);srv=subprocess.Popen(['python3','-m','http.server','8177','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('FOUT',str(e)[:400]));g.goto('http://localhost:8177/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(300)
  for a in sys.argv[2:]:
   w,js,n=a.split('|');g.evaluate("""w=>{Smid.s.tk=100;Smid.s.sch.motor=3;Smid.s.vl=9;const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});A.veld(p,{})}""",w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.wait_for_timeout(500)
   g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.kwal=1.5;Veld.v.komt=0");g.evaluate("(()=>{const s=Veld.v;"+js+";s.y=Math.max(s.y,s.H(s.x,s.z))})()");g.wait_for_timeout(1800);g.screenshot(path=f'{U}/{n}.png');g.evaluate("__sterren.App.terug();document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(300);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(500)
  b.close()
finally:srv.kill()
