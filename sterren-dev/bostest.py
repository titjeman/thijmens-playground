# Speelt een eerste bezoek aan de jungle (bosbot.js), schrijft op wanneer er iets nieuws is, meet hout, driehoeken en maakt beelden op minuut 1, 5, 10 en 15.
# STER=s:71683 python3 bostest.py <app> <uitmap> [stap,stap,...]
import subprocess,time,sys,os,shutil,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D,U=sys.argv[1:3];os.makedirs(U,exist_ok=True);ST=os.environ.get('STER','s:71683')
VOL=(sys.argv[3] if len(sys.argv)>3 else 'veer,stuiter,rank,klimmen,gloei,bron,grot,uit_grot,lok,dieren,dierstuit,combo,wortel,uit_wortel,nest,bloei,kroon,reus,zwerm,maan,reiger,tot15').split(',')
K=f'/tmp/bt{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','if(window.__teken)ren.render(s.S,s.cam)}'))
P=str(9100+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(400000);z=[0];g.on('pageerror',lambda e:(z.__setitem__(0,z[0]+1),z[0]<5 and print('FOUT',str(e)[:300],str(e.stack)[:500],flush=True)))
  g.on('console',lambda m:m.type=='log' and print('log',m.text[:900],flush=True));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}");g.wait_for_function("typeof Meet!=='undefined'")
  for f in('rotsbot','houtmeet','bosbot'):g.evaluate(open(f'{H}/{f}.js').read())
  if os.environ.get('VOOR'):g.evaluate(os.environ['VOOR'])
  g.evaluate("""w=>{window.__teken=0;Smid.s.tk=150;Tocht.kies('blij');const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek({n:o.naam,ster:o,o}),{})}""",ST);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("()=>{window.N=Veld.v.t+20;Bos.begin()}");print(g.evaluate("()=>Hout.begin()"))
  def foto(n):
   m=g.evaluate("()=>{const ren=Veld.ren;__teken=1;ren.info.autoReset=false;ren.info.reset();__stap(N+=16);const r=ren.info.render;__teken=0;return[Math.round(r.triangles/1000),r.calls]}");g.wait_for_timeout(120);g.evaluate("()=>{__teken=1;__stap(N+=1);__teken=0}");g.screenshot(path=f'{U}/{n}.png');return m
  min_={60:'m1',300:'m5',600:'m10',900:'m15'}
  # foto's op vaste minuten: het spel wordt daar even gestopt
  g.evaluate("""()=>{window.__fm=[60,300,600,900];const o=window.__stap;window.__pos={};window.__stap=n=>{o(n);const s=Veld.v;if(s&&__fm.length&&s.duurt>__fm[0]){const t=__fm.shift();__pos[t]=1;const r=Veld.ren;__teken=1;o(N+=1);__teken=0;try{__pos[t]=r.domElement.toDataURL('image/jpeg',.85)}catch(e){__pos[t]=String(e)}}}}""")
  for n in VOL:
   r=g.evaluate("([n,k])=>{const r=Bos.doe(n);if(k)Bos.pauze(k);return[...r,Hout.klaar()]}",[n,float(os.environ.get('PAUZE','0')) if n in('stuiter','klimmen','gloei','bron','grot','uit_grot','lok','dierstuit','combo','wortel','uit_wortel','nest') else 0]);h=r[-1];print('ok ' if r[1] else 'MIS',r[0],r[2],'tellen',r[3],r[4],'hout',h['mis'],'/',h['tellen'],h['diepst'],h['waar'][:3],'cam',h['cam'],foto(n),flush=True)
  import base64
  for t,q in g.evaluate("()=>__pos").items():
   if str(q).startswith('data'):open(f'{U}/m{int(t)//60}.jpg','wb').write(base64.b64decode(q.split(',')[1]))
  L=g.evaluate("()=>Bos.log()");F=g.evaluate("()=>[...Bos.fout(),Veld.v.duurt]");print('fouten',F);T=[q[0] for q in L if q[1] in('nieuw','samenspel','doel','plek','monster','reeks')]
  print(' | '.join(f"{q[0]:.0f} {q[1]} {q[2]}" for q in L)[:3500]);T=[0]+T;gat=[(round(a),round(c)) for a,c in zip(T,T[1:]) if c-a>60];print('gaten boven 60 tellen:',gat)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
