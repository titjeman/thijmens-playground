# Nieuwe klussen: boren, verse inslag, wrak met zwarte doos, en de accu neerleggen. python3 klustest.py <app>
import subprocess,time,sys,os,shutil
from playwright.sync_api import sync_playwright
D=sys.argv[1];P=str(8800+os.getpid()%90);K=f'/tmp/kt{P}';shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)','0').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];gezien=set()
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
INIT="""window.__st=k=>{const s=Veld.v;let n=s.t;for(let i=0;i<k*60&&!s.af;i++)__stap(n+=1000/60)};window.__goed=()=>{const s=Veld.v,o=s.ov;s.o2=1;o.cond=1;o.ti=21;o.dosis=0;o.heel=1;o.lek=0;o.e=1};
window.__naar=(x,z)=>{const s=Veld.v;s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.op=true;s.vy=0;s.jx=s.jy=0};window.__klik=()=>{__st(.3);if(Veld.v.bij)vdoe.click()};0"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});fout=[];g.on('pageerror',lambda e:fout.append(str(e)))
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.evaluate(INIT)
  for k in range(6):
   if gezien>={'boor','inslag','wrak'}:break
   g.evaluate("()=>{Smid.s.vl=9;Smid.s.tk=150;Smid.s.kernen=5;const A=__sterren.App,o=A.obj['m:Europa'];A.veld(Smid.plek({n:o.naam,w:o.b,o}),{})}");g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=90000);g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0;for(const j of Veld.v.ex.J||[])j.st='rust',j.t=1e9;Veld.v.ov.weer=1e9")
   V=g.evaluate("Veld.v.ex.K.V");print('mix',V);gezien|=set(V)
   if 'boor' in V:
    r=g.evaluate("""()=>{const s=Veld.v,K=s.ex.K,q=K.boor,kr=+Smid.s.erv||0;__goed();__naar(q.x+1.5,q.z);__klik();for(let i=0;i<12;i++){__goed();__st(1)}__naar(q.x+30,q.z);__st(1);const stil=K.bt;__naar(q.x+1.5,q.z);for(let i=0;i<30&&!q.weg;i++){__goed();__st(1)}return{stil,weg:!!q.weg,kr:(+Smid.s.erv||0)-kr}}""")
    ok('boren: stopt als je wegloopt, klaar na 21 tellen',r['stil']<1 and r['weg'] and r['kr']>0,r)
   if 'inslag' in V:
    r=g.evaluate("""()=>{const s=Veld.v,K=s.ex.K;K.it=0;__goed();__st(.2);const q=K.ins?.q;if(!q)return{q:0};__naar(q.x+1,q.z);__klik();return{q:1,weg:q.weg,tas:s.tas.meteorijzer||0}}""")
    ok('verse inslag verschijnt en levert meteorietijzer',r.get('q') and r.get('weg') and r.get('tas')>0,r)
   if 'wrak' in V:
    r=g.evaluate("""()=>{const s=Veld.v,K=s.ex.K,q=K.wrak;__goed();__naar(q.x+2.8,q.z);__klik();const zwaar=s.zwaar;__st(.4);const knop=vneer.textContent;vneer.click();const neer=!s.zwaar;const d=s.dk.find(o=>o.id==='doosL'&&!o.weg);__naar(d.x+1,d.z);__klik();const weer=s.zwaar;__naar(2,2);__st(.3);vdoe.click();return{zwaar,knop,neer,weer,in:K.doosIn,ch:Productie.heb('chip')}}""")
    ok('zwarte doos: oppakken, neerleggen, weer oppakken, naar je lander',r['zwaar'] and r['neer'] and r['weer'] and r['in'] and r['knop']=='Neerleggen',r)
   if 'post' in V:
    r=g.evaluate("""()=>{const s=Veld.v,K=s.ex.K,q=s.dk.find(o=>o.id==='accu'&&!o.weg);__naar(q.x+1,q.z);__klik();const z=s.zwaar;__st(.4);vneer.click();return{z,neer:!s.zwaar&&!s.ex.accu}}""")
    ok('accu neerleggen',r['z'] and r['neer'],r)
   g.evaluate("(()=>{const s=Veld.v;s.kg=0;s.tas={};Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(500)
  ok('alle drie de nieuwe klussen gezien',gezien>={'boor','inslag','wrak'},gezien)
  ok('geen fouten',not fout,fout[:3])
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
