# De luisteraar onder de grond (rijkgevaar.js, wereld 'diep'). Een stille speler haalt het meestal, wie blijft rennen meestal niet, de eerste 40 tellen beneden is er niets binnen 30 meter,
# je hoort hem voor hij dichtbij is, boven de grond bestaat hij niet, en hij loopt nooit door een wand of in het water.
# python3 luistertest.py [app] [uitmap] [landingen per speler, standaard 5] [spelers: stil,ren]
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';N=int(sys.argv[3]) if len(sys.argv)>3 else 10;STER=os.environ.get('STER','s:24608');HOE=(sys.argv[4] if len(sys.argv)>4 else 'stil,ren').split(',');F=[]
K=f'/tmp/lt{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
if 'ZONDERBEELD' not in open(K+'/index.html').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
P=str(8600+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
# de speler loopt langs vakjes waar je echt kunt komen. Hij kent het gevaar niet uit de code: hij ziet of hoort hem pas binnen 26 meter. stil: slentert, en staat stil als er iets dichtbij is. ren: rent altijd door
BOT=r"""([hoe,max])=>{const s=Veld.v,b=s.bl,G=b.gevaar,M=b.D,D=window.DIEP;let N=s.t+20;const K=(x,z)=>Math.round(x)*4096+Math.round(z),L=[...M.bereik].map(k=>{const z=((k+2048)%4096+4096)%4096-2048;return[(k-z)/4096,z]}).filter(([x,z])=>!D.peil(x,z));
 s.x=-5;s.z=46;s.y=s.cy=D.VL(-5,46);s.op=true;b.touw=null;s.vy=0;const uit={vroeg:1e9,dichtst:1e9,gepakt:0,fout:0,hoort:null,ziet:null,vast:0};const k0=Roep.klink;let T=0;Roep.klink=(S,id,m,p,o)=>{if(id==='luisteraar'&&m!=='steen'&&uit.hoort==null)uit.hoort=+T.toFixed(1);return k0(S,id,m,p,o)};
 let pad=null,F=null,doel=null,dt_=0,vx=s.x,vz=s.z,vt=0,lx=s.x,lz=s.z,lt=0,los=0,lw=0;/* ren: zit hij een tel vast, dan zet hij even een andere kant op, zoals een speler. Stilstaan maakt geen geluid en telde als overleven */const kies=()=>{for(let q=0;q<50;q++){doel=L[Math.random()*L.length|0];const d=Math.hypot(doel[0]-s.x,doel[1]-s.z);if(d>18&&d<90)break}F=new Map([[K(...doel),0]]);const l=[doel];for(let i=0;i<l.length;i++){const e=F.get(K(...l[i]))+1;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=l[i][0]+a,Z=l[i][1]+c,k=K(X,Z);if(M.bereik.has(k)&&!F.has(k)&&!D.peil(X,Z)){F.set(k,e);l.push([X,Z])}}}dt_=T+40};kies();
 for(let i=0;i<max*25&&!s.af;i++){T+=.04;s.ov.ti=21;s.ov.e=1;s.ov.heel=1;const zicht=G.g.visible&&G.st!=='rust',d=zicht?Math.hypot(G.x-s.x,G.z-s.z):1e9;if(T<40)uit.vroeg=Math.min(uit.vroeg,d);uit.dichtst=Math.min(uit.dichtst,d);if(d<25&&uit.ziet==null)uit.ziet=+T.toFixed(1);if(zicht&&i%5===0){const q=D.holk(G.x,G.z),p=D.peil(G.x,G.z);if(!(q.in>.02)||p&&p.y-q.f>.7||Math.abs(G.y-q.f)>1.2)uit.fout++}
  if(Math.hypot(doel[0]-s.x,doel[1]-s.z)<3||T>dt_)kies();if(T-vt>3){if(Math.hypot(s.x-vx,s.z-vz)<.5&&(s.jx||s.jy)){uit.vast++;kies()}vx=s.x;vz=s.z;vt=T}
  if(hoe==='ren'&&T-lt>1){if(T>los&&Math.hypot(s.x-lx,s.z-lz)<.4){los=T+1.2;lw=Math.random()*6.283}lx=s.x;lz=s.z;lt=T}
  let a=[Math.round(s.x),Math.round(s.z)];for(let k=0;k<3;k++){let m=a,md=F.get(K(...a))??1e9;for(const[x,z]of[[1,0],[-1,0],[0,1],[0,-1]]){const e=F.get(K(a[0]+x,a[1]+z));if(e!=null&&e<md){md=e;m=[a[0]+x,a[1]+z]}}a=m}
  let j=hoe==='ren'?1:.5;if(hoe==='stil'&&d<26&&G.st!=='ver')j=0;const w=(T<los?lw:Math.atan2(a[0]-s.x,a[1]-s.z))-s.yaw;s.jx=-Math.sin(w)*j;s.jy=Math.cos(w)*j;vkaart.hidden=true;__stap(N+=40);if(G.n.gepakt){uit.gepakt=1;break}}
 Roep.klink=k0;return{...uit,dichtst:+uit.dichtst.toFixed(1),duur:Math.round(T),n:G.n,log:G.log.slice(0,14)}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(150000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Rijk!=='undefined'");g.evaluate("()=>{const S=Smid.s;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);Hemel.gebeurtenis=()=>null;Opening.nodig=()=>false;document.getElementById('zonder').click()}")
  def land(vl,aan=True):
   g.evaluate("([w,vl,aan])=>{const A=__sterren.App,o=A.obj[w];Smid.s.tk=150;Smid.s.vl=vl;const k=Blij.soort(Smid.plek({n:o.naam,ster:o,o}));for(const i in RijkGevaar.dwing)delete RijkGevaar.dwing[i];if(aan)Tocht.kies('blij');A.veld(Smid.plek({n:o.naam,ster:o,o}),{})}",[STER,vl,aan]);g.wait_for_function("laad.hidden&&!!Veld.v?.bl?.rijk&&!Veld.v.af&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()")
  def weg():g.evaluate("()=>{Veld.v&&!Veld.v.af&&Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(200)
  land(1);ok('de eerste landingen is er nooit een gevaar',g.evaluate("()=>!Veld.v.bl.gevaar"));weg()
  land(9);ok('op de vijf lieve werelden staat niets aan',g.evaluate("()=>RijkGevaar.WERELDEN.join()==='diep'"));r=g.evaluate("""()=>{const s=Veld.v,G=s.bl.gevaar;let N=s.t+20,zicht=0;s.jx=0;for(let i=0;i<4000;i++){s.jy=i%50<40?1:0;vkaart.hidden=true;__stap(N+=40);if(s.y<-9){s.x=5;s.z=-9;s.y=s.H(5,-9);s.op=true}if(G.g.visible)zicht++}return[zicht,G.st,+G.tijd.toFixed(1)]}""");ok('boven de grond is hij er nooit, ook niet als je rent',r[0]==0 and r[1]=='rust',r);weg()
  for hoe,eis in(('stil',lambda q:q>=.8*N),('ren',lambda q:q<=.3*N)):
   if hoe not in HOE:continue
   R=[]
   for i in range(N):land(9+i);R.append(g.evaluate(BOT,[hoe,240]));weg()
   goed=sum(not r['gepakt'] for r in R);print(f"   {hoe}: {goed} van {N} overleven 4 minuten; dichtst {[r['dichtst'] for r in R]}; jachten {[r['n'].get('jacht',0) for r in R]}; duur {[r['duur'] for r in R]}; gehoord {[r['hoort'] for r in R]}; binnen 25 m {[r['ziet'] for r in R]}; vast {[r['vast'] for r in R]}");print('     ',json.dumps(R[0]['log']))
   ok(f'{hoe}: overleving klopt',eis(goed),goed);ok(f'{hoe}: niets binnen 30 meter in de eerste 40 tellen',min(r['vroeg'] for r in R)>30,min(r['vroeg'] for r in R));ok(f'{hoe}: nooit in een wand of in diep water',not sum(r['fout'] for r in R),[r['fout'] for r in R]);ok(f'{hoe}: je hoort hem voor hij dichtbij is',all(r['ziet'] is None or r['hoort'] is not None and r['hoort']<r['ziet'] for r in R))
  # de vier uitwegen, vanuit een jacht op 20 meter: daglicht, een steen
  land(20);r=g.evaluate("""()=>{const s=Veld.v,b=s.bl,G=b.gevaar,D=window.DIEP;s.x=-5;s.z=46;s.y=s.cy=D.VL(-5,46);s.op=true;let N=s.t+20;const st=(k)=>{for(let i=0;i<k;i++){vkaart.hidden=true;__stap(N+=40)}};st(5);const zet=(x,z)=>{G.x=x;G.z=z;G.ps=null;G.st='jacht';G.t=2;G.hx=s.x;G.hz=s.z;G.stil=0;G.doof=0;G.g.visible=true};const uit={};zet(-40,50);st(40);uit.daglicht=G.st;
   s.x=-52;s.z=46;s.y=s.cy=D.VL(-52,46);st(3);zet(-70,40);G.st='dichtbij';const S=G.g.stenen.st;uit.stenen=S.length;const p=S.slice().sort((a,b)=>Math.hypot(a[0]+70,a[2]-40)-Math.hypot(b[0]+70,b[2]-40))[0];uit.ver=Math.hypot(p[0]+70,p[2]-40)|0;s.x=p[0];s.z=p[2];s.y=s.cy=p[1];s.jx=s.jy=0;st(4);uit.knop=b.kt;const y0=s.yaw;Rijk.druk(s,b);let lok=0;for(let i=0;i<60;i++){st(1);if(G.lok)lok=1}uit.lok=lok;return uit}""");ok('daglicht: hij laat je gaan',r['daglicht']=='kwijt',r);ok('een steen gooien kan en leidt hem af',r['stenen']>7 and r['knop']=='steen' and (r['lok']==1),r);weg()
  # gepakt worden: het bestaande einde. Eén leven per landing: meteen wakker op je basis
  land(20);r=g.evaluate("""()=>{const s=Veld.v,G=s.bl.gevaar;const los=Expeditie.gepakt(s,s.ex);return[los,!!s.af]}""");ok('gepakt: één leven, meteen naar de basis',r==[False,True],r);g.wait_for_timeout(2500)
  ok('geen fouten in de bladzijde',not E,E[:2]);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR' if not F else f'{len(F)} MIS');sys.exit(bool(F))
