# Landingsbeelden van sterren: kiest per gezicht (rijkrots.js, GEZ) een echte rustige ster en maakt er een beeld van. python3 sterkijk.py <app> <uitmap> [gezicht,...] [extra stand x,z,kijkx,kijkz]
import subprocess,time,sys,os,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D,U=sys.argv[1:3];os.makedirs(U,exist_ok=True);G=sys.argv[3].split(',') if len(sys.argv)>3 and sys.argv[3] else []
K=f'/tmp/sk{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','if(window.__teken)ren.render(s.S,s.cam)}'))
P=str(9100+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(25000);z=[0];g.on('pageerror',lambda e:(z.__setitem__(0,z[0]+1),z[0]<4 and print('FOUT',str(e)[:300],str(e.stack)[:300],flush=True)))
  g.on('console',lambda m:m.type in('error','warning') and 'GL' not in m.text and 'ERR_' not in m.text and '404' not in m.text and print('let op',m.text[:300],flush=True));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false;Smid.s.tk=150;Tocht.kies('blij')}")
  L=g.evaluate("()=>{const A=__sterren.App,u={},n={};for(const k in A.obj){const o=A.obj[k];if(k[0]!=='s'||o.soort!=='ster')continue;const p=Smid.plek({n:o.naam,ster:o,o});if(Blij.soort(p)!=='lied')continue;const z=RijkRots.gezicht(p).id;n[z]=(n[z]||0)+1;(u[z]??=[]).push([k,o.naam,o.mag??9,Math.round(Diepte.ster(o).T)])}for(const z in u)u[z]=u[z].sort((a,b)=>a[2]-b[2]).slice(0,2);return[u,n]}");print('verdeling',L[1],flush=True)
  for z in (G or L[0]):
   k,naam,_,T=[q for q in L[0][z] if q[0]!='s:71683' or z=='wei'][0];g.evaluate("""w=>{window.__teken=0;const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek({n:o.naam,ster:o,o}),{})}""",k);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("()=>{window.N=Veld.v.t+20;for(let i=0;i<70;i++)__stap(N+=16)}")
   if len(sys.argv)>4:g.evaluate("([x,z,a,c])=>{const s=Veld.v;s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.yaw=s.draai=Math.atan2(a-x,c-z);for(let i=0;i<30;i++)__stap(N+=16)}",[float(v) for v in sys.argv[4].split(',')])
   m=g.evaluate("()=>{const ren=Veld.ren;__teken=1;ren.info.autoReset=false;ren.info.reset();__stap(N+=16);const r=ren.info.render;return[Math.round(r.triangles/1000),r.calls]}");g.wait_for_timeout(120);g.screenshot(path=f'{U}/{z}.png');print(z,naam,T,'K',m,flush=True);g.evaluate("()=>{__teken=0;Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(250)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
