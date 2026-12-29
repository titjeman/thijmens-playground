# Tien landingen achter elkaar: het beeldgeheugen mag niet blijven groeien. python3 geheugentest.py [app] [uitmap] [aantal]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/geheugen';N=int(sys.argv[3]) if len(sys.argv)>3 else 10;os.makedirs(U,exist_ok=True)
W=['p:Moon','m:Europa','s:21421','p:Mars','m:Titan'];P=str(9400+os.getpid()%200);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);R=[];fout=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':420,'height':194});g.on('pageerror',lambda e:fout.append(str(e)[:300]));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(700);g.evaluate("()=>{Smid.s.vl=9;Smid.s.leer=9;Smid.s.tk=150;document.getElementById('zonder').click()}");g.wait_for_function("typeof Meet!=='undefined'")
  for i in range(N):
   w=W[i%len(W)];g.evaluate("""w=>{Smid.s.tk=150;const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",w);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=120000);g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0");g.wait_for_timeout(1200);tijdens=g.evaluate("({g:Veld.ren.info.memory.geometries,t:Veld.ren.info.memory.textures,p:Veld.ren.info.programs.length})")
   g.evaluate("(()=>{const s=Veld.v;s.kg=0;s.tas={};s.x=0;s.z=6;if(s.ex)s.ex.klaarV=1;Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(400);na=g.evaluate("({g:Veld.ren.info.memory.geometries,t:Veld.ren.info.memory.textures,p:Veld.ren.info.programs.length})");R.append({'w':w,'tijdens':tijdens,'na':na});print(i+1,w,'tijdens',tijdens,'na',na,flush=True)
  b.close()
finally:srv.kill()
json.dump(R,open(U+'/geheugen.json','w'));n=len(W);ok=True
if len(R)>=2*n:
 for a,c in zip(R[n:2*n],R[-n:]) if len(R)>2*n else [(R[n-1],R[-1])]:
  if c['na']['g']>a['na']['g']+3 or c['na']['t']>a['na']['t']+2:ok=False
print('fouten',fout[:3]);print('GOED' if ok and not fout else 'GROEIT');sys.exit(0 if ok and not fout else 1)
