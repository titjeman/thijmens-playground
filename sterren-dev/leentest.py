# Test van Veld.leen (tekenvenster uitlenen) en Uitzicht.bol. python win.py leentest
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/leentest';os.makedirs(U,exist_ok=True)
P='8493';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);fout=[];ok=[]
def eis(n,w,x=''):
 (ok if w else fout).append(n);print('goed ' if w else 'FOUT ',n,x,flush=True)
LAND="()=>{Smid.s.vl=9;Smid.s.leer=9;Smid.s.tk=150;const A=__sterren.App,o=A.obj['p:Mars'];A.veld(Smid.plek({n:o.naam,w:o.b,o}),{})}"
TEKEN="""async()=>{const l=window.L=await Veld.leen();if(!l)return null;const {T,ren,cv}=l,S=new T.Scene(),c=new T.PerspectiveCamera(50,innerWidth/innerHeight,.1,900);document.body.append(cv);cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:99;display:block';ren.setSize(innerWidth,innerHeight,false);
const zon=new T.Vector3(-.7,.2,-.6).normalize();window.B=Uitzicht.bol({tex:'jupiter',breed:19},60,zon,1,false);B.position.set(-90,10,-300);S.add(B);const m=Uitzicht.bol({soort:2,breed:4,kl:[[.5,.47,.44],[.24,.22,.21],[.6,.56,.5]]},30,zon,1);m.position.set(90,10,-300);S.add(m);await Laden.plaatjes();ren.render(S,c);const g=ren.getContext(),p=new Uint8Array(4),lees=(x)=>{const v=new T.Vector3(x,10,-300).project(c);g.readPixels((v.x+1)/2*cv.width|0,(v.y+1)/2*cv.height|0,1,1,g.RGBA,g.UNSIGNED_BYTE,p);return p[0]+p[1]+p[2]};const r=[lees(-90),lees(90)];zon.set(0,0,-1);ren.render(S,c);r.push(lees(-90));zon.set(-.5,.2,.8).normalize();ren.render(S,c);r.push(lees(-90));window.S_=S;return r}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda e:fout.append(str(e)[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_function("document.readyState==='complete'&&typeof Meet!=='undefined'");g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(400)
  r=g.evaluate(TEKEN);eis('lenen voor de eerste landing, twee bollen getekend',bool(r) and r[0]>30 and r[1]>20,r);eis('de zonrichting loopt mee',bool(r) and r[2]<r[0] and r[3]>r[2]+60,r);g.screenshot(path=U+'/leen.jpg',type='jpeg',quality=70)
  eis('geen tweede lening tegelijk',g.evaluate("async()=>await Veld.leen()===null"))
  g.evaluate("()=>{L.weg=()=>{window.gezien=1;Kwaliteit.ruim(S_,L.T)}}");g.evaluate(LAND);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden")
  eis('een landing neemt het venster terug',g.evaluate("window.gezien===1&&vcv.parentNode===veld&&!vcv.style.position"));g.wait_for_timeout(700);g.screenshot(path=U+'/landing.jpg',type='jpeg',quality=70)
  eis('tijdens een landing: null',g.evaluate("async()=>await Veld.leen()===null"))
  g.evaluate("()=>{document.querySelector('#vkaart .vk button')?.click();const s=Veld.v;s.kg=0;s.tas={};Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(700)
  r=g.evaluate(TEKEN);eis('na een landing weer te leen',bool(r) and r[0]>30,r);g.evaluate("L.terug()");eis('netjes terug',g.evaluate("vcv.parentNode===veld&&!vcv.style.position"));eis('een tekenvenster in totaal',g.evaluate("async()=>{const l=await Veld.leen(),r=l.ren===L.ren;l.terug();return r}"))
  b.close()
finally:srv.kill()
print(f'{len(ok)} goed, {len(fout)} fout',fout);sys.exit(1 if fout else 0)
