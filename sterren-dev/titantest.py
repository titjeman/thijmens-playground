# Titan, gespeeld door iemand die de weg niet weet (titanbot.js). Telt in speltijd wanneer er iets nieuws gebeurt. python3 titantest.py [app] [beeldmap] [minuten] [zaden,komma]
# Eis: in minstens 12 minuten elke minuut iets nieuws of hooguit 75 tellen niets; het einddoel is te halen; geen fouten in de bladzijde.
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '';M=float(sys.argv[3]) if len(sys.argv)>3 else 20;Z=[int(q) for q in (sys.argv[4] if len(sys.argv)>4 else '11').split(',')];F=[]
def ok(n,w,x=''):print('ok  ' if w else 'MIS ',n,x,flush=True);w or F.append(n)
K=f'/tmp/titan{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','if(window.__teken)ren.render(s.S,s.cam)}'))
P=8700+os.getpid()%90;srv=subprocess.Popen(['python3','-m','http.server',str(P),'-d',K],stderr=-3,stdout=-3);time.sleep(1);E=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for z in Z:
   g=b.new_page(viewport={'width':852,'height':393},locale='nl-NL');g.set_default_timeout(200000);g.on('pageerror',lambda e:E.append(str(e)[:300]));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900)
   g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}")
   g.evaluate("""z=>{let a=z;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.__teken=0;Smid.s.tk=150;Tocht.kies('blij');const A=__sterren.App,o=A.obj['m:Titan'];A.veld(Smid.plek({n:o.naam,w:o.b,o}),{})}""",z)
   g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate(open(H+'/titanbot.js').read())
   g.evaluate("""()=>{let N=Veld.v.t+20;window.L=[];const ken=new Set;let i=0;window.T0=0;const D=Veld.v.bl.td;window.meld=(id)=>{if(!ken.has(id)){ken.add(id);L.push([+(TitanBot.K.t).toFixed(1),id])}};
    window.speel=k=>{const dt=1000/30;for(let q=0;q<k&&Veld.v&&!Veld.v.af;q++){const s=Veld.v;TitanBot.stap(s,dt/1000);__stap(N+=dt);const G=Rijk.gebeurd;for(;i<G.length;i++)meld(G[i].wat+':'+G[i].id);if(!Number.isFinite(s.x+s.y+s.z))throw Error('geen getal '+JSON.stringify([s.x,s.y,s.z]))}const s=Veld.v;return{t:TitanBot.K.t,af:!!s?.af,fase:s?.bl.fase,d:TitanBot.K.doel?.w,st:s?.bl.td.st,p:s&&[s.x,s.y,s.z].map(Math.round)}}}""")
   uit=None;n=int(M*60*30);k=0
   while k<n:
    r=g.evaluate("k=>speel(k)",600);k+=600
    if U and k%5400==0:os.makedirs(U,exist_ok=True);g.evaluate("()=>{__teken=1;Veld.ren.setSize(852,393);speel(1);__teken=0}");g.screenshot(path=f'{U}/bot_{z}_{k//1800}.png')
    if r['af'] or r['fase']=='feest':uit=r;break
   L=g.evaluate("L");print(f'   zaad {z}:',' '.join(f'{q[0]:.0f}s {q[1]};' for q in L));print('   einde:',json.dumps(r)[:400])
   tijden=[q[0] for q in L];gat=max([b-a for a,b in zip([0]+tijden,tijden)] or [999]);mn=len({int(q//60) for q in tijden});eind=tijden[-1] if tijden else 0
   print(f'   {len(L)} nieuwe dingen, laatste op {eind/60:.1f} min, in {mn} verschillende minuten, langste stilte {gat:.0f} tellen')
   ok(f'zaad {z}: minstens 12 minuten steeds iets nieuws',eind>=720 and mn>=11,f'{eind/60:.1f} min, {mn} minuten met iets nieuws');ok(f'zaad {z}: nooit langer dan 75 tellen niets',gat<=75,f'{gat:.0f}');ok(f'zaad {z}: het einddoel gehaald',r['fase']=='feest',r['st']);g.close()
  ok('geen fouten in de bladzijde',not E,E[:3]);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F));sys.exit(bool(F))
