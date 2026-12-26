# Speelt Enceladus (spuit) en Ceres (tuin) helemaal uit zoals een speler loopt, en meet per plek hoe lang het duurt. Tekent niets.
# python3 ijsbot.py [app] [spuit,tuin]          alle plekken en monsters langs
# python3 ijsbot.py [app] spel 20               de verstopte spelletjes: 20 pogingen per niveau, met een onhandige en een goede bot
import subprocess,time,sys,os,shutil,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';W=(sys.argv[2] if len(sys.argv)>2 else 'spuit,tuin').split(',');N=int(sys.argv[3]) if len(sys.argv)>3 else 20
WAAR={'spuit':'enceladus','tuin':'ceres','diep':71683,'nacht':71683};K=f'/tmp/ib{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','}'));P=str(8600+os.getpid()%90)
srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);seen=set()
  def app():
   g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(60000);g.on('pageerror',lambda e:str(e) not in seen and (seen.add(str(e)),print('FOUT',str(e)[:600],flush=True)))
   g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}");g.evaluate(open(H+'/ijsbot.js').read());g.evaluate(open(H+'/diepbot.js').read());return g
  def land(g,w,kans='',sleutel=0,niv=0):
   g.evaluate("""([w,wn,kans,sl,niv])=>{const L=Rijk.L[w].kansen;for(const i in L)L[i]={p:kans.includes(i)?1:-1,na:99};const Q=Monster.S();Q.nv={geiserspel:niv,tuinspel:niv,kwal:niv,zwerm:niv,vloed:niv,loper:niv};Q.ks={};if(sl)Q.sl={ijshart:1,nachtknop:1,dp_gordijn:1,nw_poort:1};Smid.s.vl++;Smid.s.tk=150;Tocht.kies('blij');window.STERWERELD=()=>w;const A=__sterren.App,o=A.obj['s:'+wn];A.veld(Smid.plek(o?{n:o.naam,ster:o,o}:{bron:wn,n:wn}),{})}""",[w,WAAR[w],kans.split(','),sleutel,niv]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("()=>{window.N=Veld.v.t+20;for(let i=0;i<60;i++)__stap(N+=16)}")
  def dicht(g):g.evaluate("()=>{Veld.v.bl.fase='vrij';Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(300)
  if W[0][:4]=='spel':
   for w,sp in (('spuit','geiserspel'),('tuin','tuinspel'),('spuit','kwal'),('tuin','zwerm'),('diep','vloed'),('nacht','loper')):
    if W[0][4:] and sp not in W[0]:continue
    g=app()
    for niv in (0,1,2):
     land(g,w,sp,0,niv);print(w,sp,'niveau',niv+1,{q:g.evaluate("([id,q,n])=>IJSBOT.spel(id,q,n)",[sp,q,N]) for q in ('onhandig','goed')},flush=True);dicht(g)
    g.close()
  else:
   for w in W:
    g=app();land(g,w,{'spuit':'vissen,ster_e','tuin':'ei,ster_c','diep':'uittocht,geode','nacht':'stelten,bloei'}[w],1)
    for _ in range(400):
     r=g.evaluate("w=>IJSBOT.toer(w,1500)",w)
     if r['klaar']:break
    print(w,'\n '.join(r['log']));print(' monsters',r['mon'],'| tijd',r['t'],flush=True);print(' plekken',g.evaluate("Rijk.gebeurd.map(q=>q.t+' '+q.wat+' '+q.id).join(' | ')"));g.close()
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
