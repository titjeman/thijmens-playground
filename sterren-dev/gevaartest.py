# Gevaar in een rijke wereld (rijkgevaar.js), met het grijze blok op één ster. Een stille speler moet het meestal halen, wie blijft rennen meestal niet, en de eerste 40 tellen is er nooit iets.
# python3 gevaartest.py [app] [uitmap] [landingen per speler, standaard 10]
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';N=int(sys.argv[3]) if len(sys.argv)>3 else 10;STER=os.environ.get('STER','s:71683');F=[]
K=f'/tmp/gt{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
if 'ZONDERBEELD' not in open(K+'/index.html').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
P=str(8500+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
# de speler kent het gevaar niet uit de code: hij ziet of hoort hem pas binnen 26 meter. stil: slentert, en staat stil als hij dichtbij is. ren: rent altijd door
BOT="""([hoe,max])=>{const s=Veld.v,b=s.bl,G=b.gevaar;let N=s.t+20,vroeg=1e9,dichtst=1e9,doel=null,dt_=0,gepakt=0;const E0=Expeditie.gepakt;const t0=s.duurt||0;let af=0;
 for(let i=0;i<max*25&&!s.af;i++){const T=(s.duurt||0)-t0;s.ov.ti=21;s.ov.e=1;s.ov.heel=1;if(!doel||Math.hypot(doel[0]-s.x,doel[1]-s.z)<4||T>dt_){const a=Math.random()*6.28,r=20+Math.random()*70;doel=[Math.sin(a)*r,Math.cos(a)*r];dt_=T+25}
  const d=G.g.visible?Math.hypot(G.x-s.x,G.z-s.z):1e9;if(T<40)vroeg=Math.min(vroeg,d);dichtst=Math.min(dichtst,d);let j=hoe==='ren'?1:.5;if(hoe==='stil'&&d<26&&G.st!=='ver')j=0;const w=Math.atan2(doel[0]-s.x,doel[1]-s.z)-s.yaw;s.jx=-Math.sin(w)*j;s.jy=Math.cos(w)*j;vkaart.hidden=true;__stap(N+=40);if(G.n.gepakt){gepakt=1;break}}
 return{gepakt,vroeg,dichtst:+dichtst.toFixed(1),duur:Math.round((s.duurt||0)-t0),n:G.n,log:G.log.slice(0,14)}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(150000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Rijk!=='undefined'");g.evaluate("()=>{const S=Smid.s;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);Hemel.gebeurtenis=()=>null;Opening.nodig=()=>false;document.getElementById('zonder').click()}")
  def land(vl,aan=True):
   g.evaluate("([w,vl,aan])=>{const A=__sterren.App,o=A.obj[w];Smid.s.tk=150;Smid.s.vl=vl;const k=Blij.soort(Smid.plek({n:o.naam,ster:o,o}));for(const i in RijkGevaar.dwing)delete RijkGevaar.dwing[i];if(aan)RijkGevaar.dwing[k]='blok';Tocht.kies('blij');A.veld(Smid.plek({n:o.naam,ster:o,o}),{})}",[STER,vl,aan]);g.wait_for_function("laad.hidden&&!!Veld.v?.bl?.rijk&&!Veld.v.af&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()")
  def weg():g.evaluate("()=>{Veld.v&&!Veld.v.af&&Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(200)
  land(9,False);ok('zonder schakelaar is er hier geen gevaar, en alleen diep staat aan',g.evaluate("()=>!Veld.v.bl.gevaar&&RijkGevaar.WERELDEN.join()==='diep'"));weg()
  land(1);ok('de eerste landingen is er nooit een gevaar',g.evaluate("()=>!Veld.v.bl.gevaar"));weg()
  for hoe,eis in(('stil',lambda q:q>=.8*N),('ren',lambda q:q<=.3*N)):
   R=[]
   for i in range(N):land(9+i);R.append(g.evaluate(BOT,[hoe,240]));weg()
   goed=sum(not r['gepakt'] for r in R);print(f"   {hoe}: {goed} van {N} overleven 4 minuten; dichtst {[r['dichtst'] for r in R]}; jachten {[r['n'].get('jacht',0) for r in R]}; duur {[r['duur'] for r in R]}");print('     ',json.dumps(R[0]['log']))
   ok(f'{hoe}: overleving klopt',eis(goed),goed);ok(f'{hoe}: niets binnen 30 meter in de eerste 40 tellen',min(r['vroeg'] for r in R)>30,min(r['vroeg'] for r in R))
  # gepakt worden: het bestaande einde. Eerst een tweede kans, daarna wakker op je basis
  land(20);r=g.evaluate("""()=>{const s=Veld.v,G=s.bl.gevaar;const los=Expeditie.gepakt(s,s.ex),na=!s.af;s.ex.pak=9;const los2=Expeditie.gepakt(s,s.ex);return[los,na,los2,!!s.af]}""");ok('gepakt: eerst los, dan naar de basis',r==[True,True,False,True],r);g.wait_for_timeout(2500)
  ok('geen fouten in de bladzijde',not E,E[:2]);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR' if not F else f'{len(F)} MIS');sys.exit(bool(F))
