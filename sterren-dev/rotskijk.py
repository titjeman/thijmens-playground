# Beelden van plekken op een rijke wereld. python3 rotskijk.py <app> <uitmap> <wereld> '<naam>:<x>,<z>,<kijkx>,<kijkz>[,<hoogte>[,<js vooraf>]];;...'   Tekent alleen het moment zelf, en meet driehoeken en opdrachten.
import subprocess,time,sys,os,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D,U,W=sys.argv[1:4];os.makedirs(U,exist_ok=True)
WAAR={'klif':'x:miranda','bak':'x:bennu','lied':'s:71683'};waar=WAAR.get(W,W)
K=f'/tmp/rk{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','if(window.__teken)ren.render(s.S,s.cam)}'))
P=str(8900+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(150000);g.on('pageerror',lambda e,z=[0]:z.__setitem__(0,z[0]+1) or z[0]<4 and print('FOUT',str(e)[:300],str(getattr(e,'stack','') or '')[:500],flush=True));g.on('console',lambda m:m.type in('warning','error') and 'GL' not in m.text and 'fetch' not in m.text and 'ERR_' not in m.text and print('let op',m.text[:1400]))
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}");os.environ.get('VOOR') and g.evaluate(os.environ['VOOR'])
  os.environ.get("KANS") and g.evaluate("k=>{for(const i of k.split(','))Rijk.dwing[i]=true}",os.environ["KANS"])
  g.evaluate("""w=>{window.__teken=0;Smid.s.tk=150;Tocht.kies('blij');const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",waar)
  g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("()=>{window.N=Veld.v.t+20;for(let i=0;i<60;i++)__stap(N+=16)}")
  for q in sys.argv[4].split(';;'):
   n,r=q.split(':',1);r=r.split(',',5) if r else []
   if r:g.evaluate("([x,z,a,c,h])=>{const s=Veld.v;if(s.bl.st!=null)s.bl.st='loop';s.x=x;s.z=z;s.y=h?h:s.H(x,z);s.cy=s.y;s.vy=0;s.wx=s.wz=0;s.op=!h;s.yaw=s.draai=Math.atan2(a-x,c-z);s.pit=.1}",[float(v) for v in (r[:5]+['0'])[:5]])
   if len(r)>5:g.evaluate(r[5])
   T=int(os.environ.get('TIK','50'));g.evaluate("T=>{for(let i=0;i<T;i++)__stap(N+=16)}",T);m=g.evaluate("()=>{const ren=Veld.ren;__teken=1;ren.info.autoReset=false;ren.info.reset();__stap(N+=16);const r=ren.info.render;__teken=0;return[Math.round(r.triangles/1000),r.calls]}");g.wait_for_timeout(120);g.evaluate("()=>{__teken=1;__stap(N+=1);__teken=0}");g.screenshot(path=f'{U}/{n}.png');print(n,'driehoeken/opdrachten',m,flush=True)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
