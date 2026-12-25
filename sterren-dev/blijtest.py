# Blije werelden: elke wereld gespeeld met echte vingers (twee tegelijk: stok en knop), de gave op de basis, twee keer spelen, oude opslag, en geen jager of gevaar.
# python3 blijtest.py [app] [uitmap] [delen]   delen: vlieg spuit tuin klif bak lied gaven oud plan verdeling. Zonder te tekenen: een kopie die alleen rekent.
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/blij';os.makedirs(U,exist_ok=True)
DEEL=(sys.argv[3] if len(sys.argv)>3 else 'vlieg,spuit,tuin,klif,bak,lied,gaven,oud,plan,verdeling').split(',')
K=f'/tmp/bl{os.getpid()}';shutil.copytree(D,K);subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
P=str(8700+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else str(x)[:700],flush=True)
 if not v:F.append(n)
WAAR={'vlieg':'m:Titan','spuit':'x:enceladus','tuin':'x:ceres','klif':'x:miranda','bak':'x:bennu','lied':'s:71683'};GAVE={'vlieg':'vlucht','spuit':'water','tuin':'kas','klif':'oven','bak':'bouw','lied':'plein'}
PL="const pl=w=>{const A=__sterren.App,o=A.obj[w];return w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o})};"
# waar een kind heen zou sturen: naar de pijl toe, en op de knop als die iets doet
BOT="""()=>{const s=Veld.v,b=s?.bl;if(!b||s.af)return null;const n=v=>Math.max(-1,Math.min(1,v)),h=a=>Math.atan2(Math.sin(a),Math.cos(a)),d=b.fase==='spel'?b.W.doel(s,b):null,r={jx:0,jy:0,druk:0,fase:b.fase,n:b.n,max:b.max,t:s.duurt,kaart:!!document.getElementById('vblijk')};if(b.fase!=='spel')return r;
const naar=(x,z,v=1)=>{const t=Math.atan2(x-s.x,z-s.z);r.jx=Math.sin(s.yaw-t)*v;r.jy=Math.cos(s.yaw-t)*v},T=performance.now()/1000;
if(b.w==='vlieg'){if(!b.vlucht){r.druk=T%1<.4;r.jy=.6}else{const w=h(Math.atan2(d[0]-s.x,d[2]-s.z)-s.yaw);r.jx=n(-w*1.6);r.jy=.2;r.druk=d[1]-2.4>s.y}}
if(b.w==='spuit'){naar(d?.[0]??s.x,d?.[2]??s.z,d?1:0)}
if(b.w==='tuin'&&d){const e=Math.hypot(d[0]-s.x,d[2]-s.z);if(e>5)naar(d[0],d[2]);else{const t=Math.atan2(d[0]-s.x,d[2]-s.z)+1.25;r.jx=Math.sin(s.yaw-t);r.jy=Math.cos(s.yaw-t)}r.druk=e<8}
if(b.w==='klif'){if(b.st==='klaar')r.druk=T%1<.3;if(b.st==='glij'){const q=b.X.find(q=>!q.weg&&q.z>s.z+1);if(q)r.jx=n(-(q.d-b.d)*.5);r.druk=q&&q.h>2&&q.z-s.z<4}if(b.st==='vlucht')r.druk=1}
if(b.w==='bak'){if(b.til)r.druk=T%.8<.3;else if(d){naar(d[0],d[2]);r.druk=b.kt==='til'&&T%.8<.3}}
if(b.w==='lied'&&d){naar(d[0],d[2]);r.druk=T%2.2<.25}return r}"""
class Hand: # twee vingers: een op de stok, een op de knop
 def __init__(s,g):
  s.g=g;s.c=g.context.new_cdp_session(g);q=g.evaluate("()=>['vstok','vspring'].map(i=>{const r=document.getElementById(i).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,r.width]})");s.st,s.kn=q;s.aan={}
 def zet(s,jx,jy,druk):
  stok=abs(jx)+abs(jy)>.05;w={}
  if stok:w[1]=(s.st[0]+jx*s.st[2]*.42,s.st[1]-jy*s.st[2]*.42)
  if druk:w[2]=(s.kn[0],s.kn[1])
  T=lambda d:[{'x':x,'y':y,'id':i} for i,(x,y) in d.items()]
  for i in list(s.aan):
   if i not in w:del s.aan[i];s.c.send('Input.dispatchTouchEvent',{'type':'touchEnd' if not s.aan else 'touchMove','touchPoints':T(s.aan)}) if not s.aan else s.c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':T(s.aan)})
  for i in w:
   if i not in s.aan:
    q=(s.st[0],s.st[1]) if i==1 else w[i];s.aan[i]=q;s.c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':T(s.aan)})
  if s.aan and any(s.aan[i]!=w[i] for i in w):s.aan.update(w);s.c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':T(s.aan)})
 def los(s):s.zet(0,0,0)
def speel(g,h,max_=330):
 t0=time.time();r=None
 while time.time()-t0<max_:
  r=g.evaluate(BOT)
  if not r or r['kaart']:break
  h.zet(r['jx'],r['jy'],r['druk']);g.wait_for_timeout(45)
 h.los();return r
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def app(save=None,maat=(844,390)):
   c=b.new_context(viewport={'width':maat[0],'height':maat[1]},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]));g.on('console',lambda m:m.type=='warning' and 'GL' not in m.text and 'GPU' not in m.text and print('   let op',m.text[:200]))
   if save is not None:g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(save)))
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);Opening.nodig=()=>false;document.getElementById('zonder').click()");return g
  RIJK={'vl':9,'leer':9,'tk':150,'bh':1,'bas':2,'les2':9,'m':{'ijs':40,'ijzer':40},'geb':{'kas':1,'smelter':1,'werkplaats':1},'kr':500}
  def land(g,w,soort='blij'):
   g.evaluate("([w,k])=>{"+PL+"Smid.s.tk=150;Tocht.kies(k);__sterren.App.veld(pl(w),{})}",[w,soort]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.wait_for_timeout(300)
  g=None
  for w in [q for q in WAAR if q in DEEL]:
   g=g or app(RIJK);land(g,WAAR[w]);r=g.evaluate("()=>{const s=Veld.v;return{w:s.bl?.w,j:!!s.ex.jager||!!s.ex.J,lief:Soorten.rij(s.p)[0],zones:s.ov.zones.length,kaart:!vkaart.hidden}}");ok(w+': geen jager, geen gevaarlijke grond, geen uitleg vooraf',r['w']==w and not r['j'] and r['lief']=='lief' and not r['zones'] and not r['kaart'],r)
   h=Hand(g);r=speel(g,h);ok(f"{w}: gehaald met echte vingers ({round(r['t']) if r else '?'} tellen)",r and r['kaart'],r and [r,g.evaluate("()=>{const s=Veld.v,b=s.bl;return[s.x,s.y,s.z,b.st,b.rij,b.kt].join()}")])
   if not(r and r['kaart']):g.evaluate("Veld.einde(true)");g.wait_for_timeout(300);g.evaluate("Veld.dicht()");continue
   ok(w+': 40 tellen tot 5 minuten',40<r['t']<300,r['t']);q=g.evaluate("()=>({o2:Veld.v.o2,cond:Veld.v.ov.cond,rec:Smid.s.blr[Veld.v.bl.w]})");ok(w+': je lucht en je lijf blijven vol',q['o2']>.99 and q['cond']==1,q);t1=r['t'];rec=q['rec']
   ok(w+': de gave is binnen',g.evaluate("k=>Gaven.aan(k)",GAVE[w]))
   # nog een keer, zonder opnieuw te landen
   k=g.locator('#vblijk [data-n]');k.wait_for();g.wait_for_timeout(600);k.tap();g.wait_for_timeout(300);r=speel(g,h);q=g.evaluate("()=>Smid.s.blr[Veld.v.bl.w]");ok(f"{w}: een tweede keer gaat ook, record {rec['r']} en daarna {q['r']}",r and r['kaart'] and q['n']==rec['n']+1 and q['r']>=rec['r'],[r,q])
   g.wait_for_timeout(600);g.locator('#vblijk [data-h]').tap();g.wait_for_function("!vuit.hidden",timeout=15000);r=g.evaluate("()=>({goed:vuit.className,gave:!!document.querySelector('.ugave'),mist:[...BT.mist]})");ok(w+': daarna veilig thuis, met de gave op het scherm',r['goed']=='goed' and r['gave'] and not r['mist'],r);g.evaluate("Veld.dicht();__sterren.App.terug()");g.wait_for_timeout(300)
  if 'gaven' in DEEL:
   g=app(RIJK);r=g.evaluate("""()=>{const u={},S=Smid.s,N=Date.now,L=k=>1;let t0=N();S.put=N();S.gv={};
    const mars={wereld:'Mars'},a=Smid.vlucht(mars),m=Smid.vlucht({wereld:'Moon'});Gaven.geef('vlucht');u.vlucht=[a,Smid.vlucht(mars),m,Smid.vlucht({wereld:'Moon'})];for(let i=0;i<3;i++)Gaven.gevlogen(mars);u.op=Smid.vlucht(mars);
    u.put0=Productie.put();Gaven.geef('water');u.put1=[Productie.put(),Productie.putMax()];Productie.putLeeg();u.leeg=Productie.put();
    const D=Productie.PUTT;Date.now=()=>N()+D*2.02;Gaven.water();u.snel=Productie.put();Date.now=N;
    const d=Productie.duur('sla'),p=Productie.duur('plaat');S.bed=[{r:'sla',b:N(),e:N()+3e5}];Gaven.geef('kas');u.kas=[d,Productie.duur('sla'),Math.round((S.bed[0].e-N())/1000)];Gaven.geef('oven');u.oven=[p,Productie.duur('plaat'),Productie.duur('monster')];
    const w=Werf.duur('keuken');Gaven.geef('bouw');u.bouw=[w,Werf.duur('keuken')];Gaven.gebouwd();Gaven.gebouwd();u.bouwop=Werf.duur('keuken');u.bak=S.mb.ballenbak;Gaven.geef('plein');u.plein=[Gaven.plein(),S.mb.zingbloem];
    Date.now=()=>N()+25*36e5;u.later=[Gaven.kas(),Gaven.oven('smelter'),Gaven.plein()];Date.now=()=>N()-90*864e5;u.terug=Gaven.rest('kas')<=24*36e5;Date.now=N;return u}""")
   ok('Titan: drie vluchten voor de helft, de maan blijft gelijk',r['vlucht'][1]==-(-r['vlucht'][0]//2) and r['vlucht'][2]==r['vlucht'][3] and r['op']==r['vlucht'][0],r);ok('Enceladus: put meteen vol, daarna drie keer zo snel',r['put1'][0]==r['put1'][1] and r['leeg']==0 and r['snel']>=5,r);ok('Ceres: kas dubbel zo snel, ook wat er al groeit',r['kas'][1]==r['kas'][0]/2 and 145<=r['kas'][2]<=151,r['kas']);ok('Miranda: smelterij dubbel zo snel, lab niet',r['oven'][1]==r['oven'][0]/2,r['oven']);ok('Bennu: twee gebouwen in de helft van de tijd',r['bouw'][1]==r['bouw'][0]/2 and r['bouwop']==r['bouw'][0] and r['bak']==1,r['bouw']);ok('Ster: meer krediet en een bloem',r['plein']==[1.2,1],r['plein']);ok('na een dag is het op, en een klok die terugloopt geeft niets extra',r['later']==[1,1,1] and r['terug'],r['later'])
   g.evaluate("__sterren.App.basis()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(2500);r=g.evaluate("()=>[...document.querySelectorAll('#bgaven button')].map(e=>e.innerText.trim())");ok('op je basis zie je wat er werkt',len(r)>=4,r);g.context.close()
  if 'oud' in DEEL:
   for naam,extra in [('zonder nieuwe velden',{}),('met rommel in de nieuwe velden',{'gv':[1],'blr':7,'tuin':'x','tuinn':'a','toren':None,'lied':3,'mb':[]})]:
    g=app({'vl':40,'leer':9,'tk':60,'m':{'ijs':9},'geb':{'kas':1},'schip':{},**extra});land(g,'x:ceres');a=g.evaluate("()=>{const s=Veld.v;return[s.bl.w,s.bl.F.length]}");g.evaluate("Blij.feest(Veld.v)");g.wait_for_timeout(500);g.evaluate("Veld.einde(true)");g.wait_for_timeout(400);g.evaluate("Veld.dicht();__sterren.App.terug()");r=g.evaluate("()=>[Gaven.aan('kas'),Productie.put()>=0,Smid.vlucht({wereld:'Mars'})>0,Smid.s.blr.tuin.n]");ok('oude opslag '+naam,a==['tuin',0] and r==[True,True,True,1],[a,r]);g.context.close()
  if 'plan' in DEEL:
   for maat in [(390,844),(375,667),(844,390)]:
    g=app({'op1':1,'vl':2,'tk':80,'leer':5,'m':{'ijs':10},'geb':{'kas':1},'bh':1,'bas':2},maat);g.evaluate("__sterren.App.basis()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(500);g.evaluate("Plan.open(__sterren.App,null,{})");g.wait_for_timeout(300)
    l=g.evaluate("()=>Plan.lijst.map(p=>[Uitrusting.sleutel(p),Blij.soort(p),Smid.haalt(p)])");ok(f'{maat}: na twee landingen staat er iets vrolijks klaar',any(q[1] and q[2] for q in l),l);i=[q[0] for q in l if q[1] and q[2]][0];g.evaluate("i=>Plan.kies(Plan.lijst.find(p=>Uitrusting.sleutel(p)===i).naam)",i);g.wait_for_timeout(400)
    r=g.evaluate("()=>{const e=document.querySelector('.tks .blij'),q=e?.getBoundingClientRect();return{aan:e?.getAttribute('aria-checked'),t:e?.innerText,in_:q&&q.top>=0&&q.bottom<=innerHeight&&q.right<=innerWidth,waar:!!document.querySelector('.pwaar'),mist:[...BT.mist]}}");ok(f'{maat}: wat je er doet en wat het oplevert staat er meteen',r['aan']=='true' and r['in_'] and not r['waar'] and not r['mist'],r);g.context.close()
  if 'verdeling' in DEEL:
   g=app(RIJK);r=g.evaluate("""()=>{const A=__sterren.App,vast={},ster={};const L=[...Smid.bekend(),...Smid.bijzonder()];for(const q of Onderweg.L){const p=Smid.plek({bron:q.id,n:q.n});if(p&&!L.some(o=>o.bron===q.id))L.push(p)}for(const p of L){const k=Soorten.rij(p)[0];vast[k]=(vast[k]||0)+1}const v72={};A.sterren.filter(o=>o.naam&&!/^HD|^HIP|^[0-9]/.test(o.naam)).forEach(o=>{const p=Smid.plek({n:o.naam,ster:o,o});if(p){const k=Soorten.rij(p)[0];ster[k]=(ster[k]||0)+1}});return{vast,ster}}""");print('   verdeling',r);f=lambda d:d.get('lief',0)/sum(d.values());ok(f"vaste werelden: {f(r['vast']):.0%} lief",.28<=f(r['vast'])<=.42,r['vast']);ok(f"sterren: {f(r['ster']):.0%} lief",.25<=f(r['ster'])<=.42,r['ster'])
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR' if not F else f'{len(F)} MIS');sys.exit(bool(F))
