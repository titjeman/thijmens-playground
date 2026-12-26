# Speelt Miranda, Bennu en Alfa Centauri zoals een kind: lopen, springen, knoppen. Meet per plek de speeltijd en of elk monster echt te pakken is. Rekent zonder te tekenen.
# python3 rotstest.py <app> [klif,bak,lied,geheim,spel]
import subprocess,time,sys,os,shutil,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1];DEEL=(sys.argv[2] if len(sys.argv)>2 else 'klif,bak,lied').split(',')
WAAR={'klif':'x:miranda','bak':'x:bennu','lied':os.environ.get('STER','s:71683'),'jungle':os.environ.get('STER','s:71683'),'kloof':os.environ.get('STER','s:71683')};SL={'klif':'miranda','bak':'bennu','lied':'lied','jungle':'jungle','kloof':'kloof'}
K=f'/tmp/rt{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','}'))
P=str(9000+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
BOT=open(H+'/rotsbot.js').read()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(280000);z=[0];g.on('pageerror',lambda e:(z.__setitem__(0,z[0]+1),z[0]<4 and print('FOUT',str(e)[:300],str(e.stack)[:400],flush=True)))
  g.on('console',lambda m:m.type=='log' and print('log',m.text[:900],flush=True));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}");g.evaluate(BOT);g.evaluate(open('/home/claude/wt/rots/sterren-dev/houtmeet.js').read())
  def land(w):
   g.evaluate("""w=>{Smid.s.tk=150;Smid.s.vl++;Tocht.kies('blij');const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",WAAR.get(w,w));g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("()=>{window.N=Veld.v.t+20;Bot.begin()}")
  def weg():g.evaluate("()=>{Veld.v.bl.fase='vrij';Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(400)
  for w in [q for q in DEEL if q in WAAR]:
   land(w);tot=0
   for n in g.evaluate("w=>Object.keys(Bot.route[w])",w):
    r=g.evaluate("([w,n])=>Bot.doe(w,n)",[w,n]);tot+=r['t'];print(w,n,round(r['t'],1),'tellen',r['m'],'' if r['ok'] else 'NIET GELUKT '+r['w'],flush=True)
   print('==',w,'samen',round(tot/60,1),'minuten; monsters',g.evaluate("()=>Veld.v.bl.mon||[]"),'plekken',g.evaluate("()=>Rijk.gebeurd.filter(q=>q.wat==='plek').length"),flush=True);weg()
   g.evaluate("k=>{Monster.S().sl[k]=1}",SL[w]);land(w);r=g.evaluate("w=>Bot.geheim(w)",w);print(w,'geheim',r,flush=True);weg()
  if any(q.startswith('spel') for q in DEEL):
   for w,id in (('klif','schansen'),('bak','toren'),('lied','lichtjespad'),('lied','dwaallicht'),('bak','dwaallicht'),('klif','dwaallicht'),('jungle','lianen'),('kloof','duik')):
    if 'spel' not in DEEL and 'spel_'+id not in DEEL:continue
    g.evaluate("([w,id])=>{Rijk.L[w].kansen={[id]:{p:1,na:0,eerst:1}}}",[w,id]);land(w);u=[]
    for niv in (1,2,3):
     for k in ('klungel','goed'):u.append(f"{niv}{k}:"+str(g.evaluate("([w,id,niv,k])=>Bot.spel(w,id,niv,k,8)",[w,id,niv,k])))
    print('spel',w,id,'gehaald van 8 ',' '.join(u),flush=True);weg()
  if 'geheim' in DEEL:
   for w in WAAR:
    for id in ('vallende_ster','verdwaald'):
     g.evaluate("([w,id])=>{Rijk.L[w].kansen={[id]:{p:1,na:0,eerst:1}}}",[w,id]);land(w);print(w,id,g.evaluate("([w,id])=>Bot[id](w)",[w,id]),flush=True);weg()
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
