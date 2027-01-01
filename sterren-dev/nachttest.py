# De stronk op de nachtvlakte (nachtgevaar.js, stap 5 van PLAN_SPANNING.md). Nog niet aan voor spelers: de test zet hem aan met RijkGevaar.dwing.
# Eisen: hij beweegt nooit terwijl hij in beeld is, verschijnt nooit in beeld, staat na elke sprong achter een boom of steen (behalve de greep),
# nooit in een boom of steen, de eerste 40 tellen niets binnen 30 meter, en pas pakken na drie keer kraken dichtbij.
# Gemeten, nog geen eis (dat is stap 6, ontkomen): hoe vaak een wandelaar en een omkijker het halen.
# python3 nachttest.py [app] [uitmap] [landingen per speler, standaard 6]
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';N=int(sys.argv[3]) if len(sys.argv)>3 else 6;STER=os.environ.get('STER','s:15863');F=[]
K=f'/tmp/nt{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
if 'ZONDERBEELD' not in open(K+'/index.html').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
P=str(8700+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
# wandel: loopt van doel naar doel en kijkt nooit om. omkijk: draait elke 7 tellen even om, en blijft dan 1,5 tel staan kijken
BOT=r"""([hoe,max])=>{const s=Veld.v,b=s.bl,G=b.gevaar,W=RijkGevaar.L.nacht;let N=s.t+20,doel=null,dt_=0,tk=0,om=0,tw=0;const uit={vroeg:1e9,dichtst:1e9,gepakt:0,fout:0,inboom:0,hops:0,open:0,kraak:0};const k0=Roep.klink;let t=0;Roep.klink=(S,id,m,p,o)=>{if(id==='stronk')uit.kraak++;return k0(S,id,m,p,o)};
 const zicht=(x,y,z)=>W.inBeeld(s,x,y,z,window.__T);
 for(let i=0;i<max*25&&!s.af;i++){t+=.04;s.ov.ti=21;s.ov.e=1;s.ov.heel=1;if(!doel||Math.hypot(doel[0]-s.x,doel[1]-s.z)<4||t>dt_){const a=Math.random()*6.28,r=20+Math.random()*80;doel=[Math.sin(a)*r,Math.cos(a)*r];dt_=t+25}
  let j=.6,w=Math.atan2(doel[0]-s.x,doel[1]-s.z);if(hoe==='omkijk'){if(t-tk>7){tk=t;om=2.2}if(om>0){om-=.04;j=0;w=tw}else tw=Math.atan2(s.x-doel[0],s.z-doel[1])}if(j){s.jx=-Math.sin(w-s.yaw)*j;s.jy=Math.cos(w-s.yaw)*j}else{s.jx=s.jy=0;const q=Math.atan2(Math.sin(w-s.yaw),Math.cos(w-s.yaw));s.yaw=s.draai=s.yaw+Math.max(-.2,Math.min(.2,q))}/* omdraaien zoals een duim: hoogstens 5 radialen per tel */
  const x0=G.x,z0=G.z,y0=G.y,was=G.g.visible&&zicht(x0,y0,z0),h0=G.sprong||0;vkaart.hidden=true;__stap(N+=40);
  if(G.g.visible&&G.st!=='rust'){const d=Math.hypot(G.x-s.x,G.z-s.z);if(t<40)uit.vroeg=Math.min(uit.vroeg,d);uit.dichtst=Math.min(uit.dichtst,d);const moved=Math.hypot(G.x-x0,G.z-z0)>.01;if(moved&&(was||zicht(G.x,G.y,G.z)))uit.fout++;if(i%5===0)for(const[bx,bz,r]of s.blok)if(Math.hypot(bx-G.x,bz-G.z)<r+.3)uit.inboom++}
  if(G.n.gepakt){uit.gepakt=1;break}}
 Roep.klink=k0;const H=G.hops||[];uit.hops=H.length;uit.open=H.filter(h=>!h[2]).length-uit.gepakt;return{...uit,dichtst:+uit.dichtst.toFixed(1),duur:Math.round(t),n:G.n,log:G.log.slice(0,10),h:H.slice(-6)}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(150000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Rijk!=='undefined'");g.evaluate("()=>{const S=Smid.s;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);Hemel.gebeurtenis=()=>null;Opening.nodig=()=>false;document.getElementById('zonder').click()}")
  def land(vl,aan=True):
   g.evaluate("([w,vl,aan])=>{const A=__sterren.App,o=A.obj[w];Smid.s.tk=150;Smid.s.vl=vl;for(const i in RijkGevaar.dwing)delete RijkGevaar.dwing[i];if(aan)RijkGevaar.dwing.nacht='nacht';Tocht.kies('blij');A.veld(Smid.plek({n:o.naam,ster:o,o}),{})}",[STER,vl,aan]);g.wait_for_function("laad.hidden&&!!Veld.v?.bl?.rijk&&!Veld.v.af&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()")
   g.evaluate("()=>{const G=Veld.v.bl.gevaar;if(G)window.__T={Vector3:G.g.position.constructor}}")
  def weg():g.evaluate("()=>{Veld.v&&!Veld.v.af&&Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(200)
  land(9,False);ok('zonder schakelaar is hier geen gevaar, en voor spelers staat alleen diep aan',g.evaluate("()=>!Veld.v.bl.gevaar&&RijkGevaar.WERELDEN.join()==='diep'"));weg()
  land(1);ok('de eerste landingen is er nooit een gevaar',g.evaluate("()=>!Veld.v.bl.gevaar"));weg()
  for hoe in('wandel','omkijk'):
   R=[]
   for i in range(N):land(9+i);R.append(g.evaluate(BOT,[hoe,240]));weg()
   goed=sum(not r['gepakt'] for r in R);print(f"   {hoe}: {goed} van {N} halen 4 minuten; dichtst {[r['dichtst'] for r in R]}; sprongen {[r['hops'] for r in R]}; gekraakt {[r['kraak'] for r in R]}; duur {[r['duur'] for r in R]}");print('     ',json.dumps(R[0]['log']),json.dumps(R[0]['h']))
   ok(f'{hoe}: beweegt nooit in beeld en verschijnt nooit in beeld',not sum(r['fout'] for r in R),[r['fout'] for r in R])
   ok(f'{hoe}: na elke sprong achter een boom of steen',not sum(r['open'] for r in R),[r['open'] for r in R])
   ok(f'{hoe}: nooit in een boom of steen',not sum(r['inboom'] for r in R),[r['inboom'] for r in R])
   ok(f'{hoe}: niets binnen 30 meter in de eerste 40 tellen',min(r['vroeg'] for r in R)>30,min(r['vroeg'] for r in R))
   ok(f'{hoe}: wie gepakt wordt, hoorde hem eerst minstens drie keer kraken',all(r['kraak']>=3 for r in R if r['gepakt']),[r['kraak'] for r in R if r['gepakt']])
   ok(f'{hoe}: hij verschijnt en springt echt',sum(r['hops'] for r in R)>=N*3,[r['hops'] for r in R])
  land(20);r=g.evaluate("""()=>{const s=Veld.v;const los=Expeditie.gepakt(s,s.ex);return[los,!!s.af]}""");ok('gepakt: één leven, meteen naar de basis',r==[False,True],r);g.wait_for_timeout(2500)
  ok('geen fouten in de bladzijde',not E,E[:2]);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR' if not F else f'{len(F)} MIS');sys.exit(bool(F))
