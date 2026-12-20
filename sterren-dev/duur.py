import subprocess,time,json
from playwright.sync_api import sync_playwright
exec(open('/home/claude/src/ballontest.py').read().split("srv=")[0].split("OP=")[0].split("K=")[0])
OP="""([w,pk])=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.sch={schild:pk,motor:1};const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}"""
srv=subprocess.Popen(['python3','-m','http.server','8211','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);
  for w,pk in[('p:Moon',0),('p:Mars',0),('p:Venus',1),('p:Mercury',1),('m:Europa',2),('m:Io',2),('m:Titan',2),('s:91262',4),('s:21421',4),('p:Pluto',4)]:
   g=b.new_page(viewport={'width':844,'height':390});g.goto('http://localhost:8211/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.evaluate(OP,[w,pk])
   try:
    g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=60000);print(w,pk,g.evaluate("[Math.round(Veld.v.duur),Veld.v.flessen,Veld.v.p.h,Metingen.last(Veld.v)]"),flush=True)
   except Exception as e:print(w,str(e)[:100])
   g.close()
finally:srv.kill()
