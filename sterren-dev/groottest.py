# Heeft elke wereld een eigen grote vondst, en ligt die er ook echt? python3 groottest.py [app] [uitmap]
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/groot';os.makedirs(U,exist_ok=True)
W=['p:Moon','p:Mercury','p:Venus','p:Mars','m:Io','m:Europa','m:Ganymede','m:Callisto','m:Titan','p:Pluto','x:enceladus','x:ceres'];F=[]
srv=subprocess.Popen(['python3','-m','http.server','8179','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
PLEK="w=>{const o=__sterren.App.obj[w];return w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek({n:o.naam,w:o.b,o})}"
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300])));g.goto('http://localhost:8179/');g.wait_for_timeout(1000);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'")
  z={w:g.evaluate("w=>{const p=(%s)(w),k=Mineralen.zeldzaam(p);return [k,!!Mineralen.lijst(p)[k],!!Mineralen.L[k].s]}"%PLEK,w) for w in W}
  for w,(k,er,stof) in z.items():
   goed=er and stof and sum(q[0]==k for q in z.values())==1;print('ok ' if goed else 'MIS',w,k)
   if not goed:F.append(w)
  for w in ['p:Mercury','m:Ganymede','m:Callisto','m:Titan','p:Pluto','x:enceladus','x:ceres']:
   g.evaluate("w=>{Smid.s.tk=100;Smid.s.sch.motor=3;Smid.s.vl=9;__sterren.App.veld((%s)(w),{})}"%PLEK,w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.wait_for_timeout(500)
   start=g.evaluate("(()=>{document.querySelector('#vkaart .vk button')?.click();const s=Veld.v;s.kwal=1;s.komt=0;const q=s.dk.find(q=>q.ader);const r=[q.m,!!q.zicht];const a=Math.atan2(q.x-s.x,q.z-s.z);s.x=q.x-Math.sin(a)*3.4-Math.cos(a)*1.3;s.z=q.z-Math.cos(a)*3.4+Math.sin(a)*1.3;s.yaw=s.draai=a;s.y=s.H(s.x,s.z);return r})()")
   if start!=[z[w][0],False]:F.append(w)
   print('ok ' if start==[z[w][0],False] else 'MIS',w,'ligt er, pas zichtbaar na scannen',start)
   g.wait_for_timeout(1800);g.screenshot(path=f'{U}/{w.replace(":","_")}.png');g.evaluate("Veld.v.x=0;Veld.v.z=6;vterug.click()");g.wait_for_timeout(200);g.evaluate("document.querySelector('#vkaart .vk button').click()");g.wait_for_timeout(400);g.evaluate("document.querySelector('[data-u=verder]').click()");g.wait_for_timeout(700)
  b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
