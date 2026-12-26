# Het wereldkristal: ligt op elke enge wereld, loshakken, alleen van jou als je zelf opstijgt, hooguit drie, en je basis wordt er beter van. python3 wereldkristaltest.py [app] [uitmap]
import subprocess,time,sys,shutil,json,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else 'sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/wereldkristal';os.makedirs(U,exist_ok=True);F=[];P=8500+os.getpid()%80;K=f'/tmp/wkrtest{P}'
shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(f,'w').write(t.replace('ren.render(s.S,s.cam)','0').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
srv=subprocess.Popen(['python3','-m','http.server',str(P),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''): print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True);v or F.append(n)
HULP="""window.st=(t,f)=>{const s=Veld.v;s.nn??=s.t;for(let i=0;i<t*30&&!s.af;i++){f?.(s,i/30);__stap(s.nn+=1000/30)}};window.zet=(x,z,X,Z)=>{const s=Veld.v;s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.op=true;s.wx=s.wz=0;if(X!=null)s.yaw=s.draai=Math.atan2(X-x,Z-z);s.jx=s.jy=0};
window.bij=(q,d=2.6)=>{const s=Veld.v,h=Math.atan2(q.x,q.z);zet(q.x-Math.sin(h)*d,q.z-Math.cos(h)*d,q.x,q.z)};window.rust=()=>{const s=Veld.v;s.komt=0;s.ov.weer=1e9;if(s.ex)s.ex.v0=1e9;if(s.e)s.e.w=1e9;Overleven.raak=()=>{window.__raak=(window.__raak||0)+1};s.duur=1e6};window.knopt=()=>vdoe.hidden?'':vdoe.textContent;window.vind=st=>Veld.v.pr.l.find(q=>q.st===st)"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'])
  def app(S,w='p:Mars',k='expeditie',zaad=4242,rustig=True):
   c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append('fout '+str(e)[:80]),print('FOUT',str(e)[:300],(e.stack or '')[:500],flush=True)))
   g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',JSON.stringify(%s))"%json.dumps({'m':{'ijs':40},'leer':9,'welkom':1,**S}));g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.evaluate("zonder.click()");land(g,w,k,zaad,rustig);return g
  def land(g,w,k='expeditie',zaad=4242,rustig=True):
   g.evaluate("([w,k,z])=>{Smid.s.tk=150;const A=__sterren.App,o=A.obj[w];Tocht.kies(k);A.veld(w[0]==='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort==='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{zaad:z})}",[w,k,zaad]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=120000);g.evaluate(HULP+";document.querySelector('#vkaart .vk button')?.click();"+('rust()' if rustig else ''));g.evaluate("st(.5)")
  PAK="(()=>{const s=Veld.v,o=s.wkr;bij(o.q,2);const uit=[];for(let i=0;i<3;i++){st(.4);uit.push(knopt());vdoe.click()}st(.5);return{uit,mee:!!o.mee,weg:!!o.q.weg,al:Smid.s.wkr?.[o.k]||0}})()"
  STIJG="(()=>{zet(0,5.5);st(.4);vdoe.click();[...document.querySelectorAll('#vkaart .vk button')].find(q=>/Opstijgen/.test(q.textContent)).click()})()"
  UIT="document.getElementById('vuit').textContent"
  g=app({'vl':1,'op1':1});ok('eerste landingen: nog geen kristal',g.evaluate("!Veld.v.wkr"));g.context.close()
  g=app({'vl':6});r=g.evaluate("(()=>{const s=Veld.v,q=s.wkr?.q;return q&&{d:Math.hypot(q.x,q.z),rand:s.rand,vrij:s.blok.every(b=>Math.hypot(b[0]-q.x,b[1]-q.z)>b[2])}})()");ok('Mars: kristal ligt binnen bereik en vrij',bool(r) and 30<r['d']<r['rand'] and r['vrij'],r)
  g.evaluate("(()=>{zet(3,9);vscan.disabled=false;Veld.v.scan=0;vscan.click();st(1)})()");ok('de scan wijst het kristal aan',g.evaluate("!!Veld.v.pr.ar?.l.some(q=>q.q===Veld.v.wkr.q)"))
  r=g.evaluate(PAK);ok('drie keer hakken en je hebt hem',r['uit']==['Loshakken']*3 and r['mee'] and r['weg'],r);ok('nog niet van jou voor je opstijgt',r['al']==0,r)
  g.evaluate(STIJG);g.wait_for_selector('#vuit:not([hidden])');ok('na opstijgen telt hij mee en staat het op het scherm',g.evaluate("Smid.s.wkr.Mars===1") and 'smelterij 6% sneller' in g.evaluate(UIT),g.evaluate(UIT)[:400]);ok('het blijft bewaard',g.evaluate("JSON.parse(localStorage.getItem('sterren.smid')).wkr.Mars===1"))
  # wat de basis eraan heeft
  r=g.evaluate("""(()=>{const S=Smid.s,m=()=>[Productie.duur('plaat'),Productie.duur('soep'),Werf.duur('kas'),Productie.cap(),Smid.vlucht({wereld:'Mars'})];S.wkr={};const a=m();S.wkr={Mars:3,Io:3,Pluto:3,Callisto:3};const c=m();S.wkr={Mars:99,Io:'x',Pluto:-4};const raar=[Wereldkristal.aantal('Mars'),Wereldkristal.aantal('Io'),Wereldkristal.aantal('Pluto')];S.wkr=7;const kapot=Wereldkristal.maal('smelter');S.wkr={Mars:1};return{a,c,raar,kapot}})()""")
  a,c=r['a'],r['c'];ok('smelterij 18% sneller, keuken niet',abs(c[0]/a[0]-.82)<.01 and c[1]==a[1],r);ok('bouwen sneller, silo 45 groter, vlucht goedkoper',abs(c[2]/a[2]-.82)<.01 and c[3]==a[3]+45 and c[4]<a[4],r);ok('kapotte opslag geeft geen onzin',r['raar']==[3,0,0] and r['kapot']==1,r);g.context.close()
  # dood of opgehaald: niet van jou
  for n,hoe in(('doodgaan','Veld.dood("test")'),('opgehaald worden','Veld.opgehaald()')):
   g=app({'vl':6});r0=g.evaluate(PAK);g.evaluate("()=>{%s}"%hoe);g.wait_for_timeout(1500);r=g.evaluate("[!!Veld.v?.af||!Veld.v,Smid.s.dn|0,Smid.s.wkr?.Mars|0]");ok(n+': kristal kwijt',r0['mee'] and r[0] and r[1]==(1 if n=='doodgaan' else 0) and r[2]==0,[r0,r]);g.context.close()
  g=app({'vl':6,'wkr':{'Mars':3}});ok('na drie ligt er geen meer',g.evaluate("!Veld.v.wkr"));g.context.close()
  for w in ('p:Venus','p:Mercury','m:Io','m:Europa','m:Ganymede','m:Callisto','p:Pluto','x:psyche'):
   g=app({'vl':6},w);r=g.evaluate("(()=>{const s=Veld.v,q=s.wkr?.q;return q?[s.wkr.k,Math.round(Math.hypot(q.x,q.z)),s.decor.heet?Math.round(s.decor.heet(q.x,q.z)):0]:null})()");ok(w+': kristal op een goede plek',bool(r) and r[2]<=50,r);g.context.close()
  g=app({'vl':6},'m:Titan','blij');ok('vrolijke wereld: geen wereldkristal',g.evaluate("!Veld.v.wkr"));g.context.close()
finally: srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
