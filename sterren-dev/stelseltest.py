# Test van de sterrenstelsels (stelsel.js). Opent alle elf stelsels, slaat het vertrek over met een echte tik, vliegt met een echte vinger,
# vindt en voltooit elk ding met echte aanrakingen, sluit, en telt of er niets achterblijft op de tekenkaart. Ook Engels, liggend en een gewone reis.
# python3 stelseltest.py [app] [uitmap] [alleen deze: M33,M31]
import subprocess,time,sys,os,math
from playwright.sync_api import sync_playwright
HIER=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else os.path.join(HIER,'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/stelsel/test';os.makedirs(U,exist_ok=True)
ALLE='M33 M31 M51 M104 M82 LMC SMC Antenne Wiel JADES Leegte'.split();KIES=sys.argv[3].split(',') if len(sys.argv)>3 else ALLE
P=8800+os.getpid()%400;srv=subprocess.Popen(['python3','-m','http.server',str(P),'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];n=0
def ok(v,t):
 global n;n+=1
 if not v:F.append(t);print('MIS ',t,flush=True)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(W=393,H=852,taal='nl'):
   c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=1,has_touch=True,is_mobile=True,locale='nl-NL' if taal=='nl' else 'en-GB',service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:ok(False,'fout: '+str(e)[:200]))
   g.on('console',lambda m:'stelsel' in m.text.lower()[:9] and ok(False,'console: '+m.text[:200]))
   if taal=='en':g.add_init_script("localStorage.setItem('sterren.taal','en')")
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])')
   if taal=='en':g.evaluate("BT.zet&&BT.zet('en')")
   return c,g
  start="i=>{const A=__sterren.App;A.reis(A.obj['d:'+i],{})}"
  def op(g,i):g.evaluate(start,i);g.wait_for_function("laad.hidden&&!!Stelsel.st?.sl")
  # echte aanrakingen via de pagina, met de klok van de test
  vinger="""([t,x,y])=>rcv.dispatchEvent(new PointerEvent(t,{pointerId:7,clientX:x,clientY:y,bubbles:true,pointerType:'touch'}))"""
  def v(g,t,x,y):g.evaluate(vinger,[t,x,y])
  def tik(g,x,y):v(g,'pointerdown',x,y);v(g,'pointerup',x,y)
  px="""v=>{const S=Stelsel.st,q=v.clone().project(S.to.cam);return[(q.x+1)/2*S.B,(1-q.y)/2*S.H]}"""
  def speel(g,s,W,H):
   if s=='kraam':
    for i in range(9):
     x,y=g.evaluate("i=>(%s)(Stelsel.st.to.kn[i].p)"%px,i);v(g,'pointerdown',x,y);g.evaluate("Stelsel.proef(.1)");v(g,'pointerup',x,y)
   elif s=='puls':
    for i in range(5):
     x,y=g.evaluate("i=>(%s)(Stelsel.st.to.S[i].p)"%px,i);v(g,'pointerdown',x,y);g.evaluate("Stelsel.proef(.1)");v(g,'pointerup',x,y)
    g.evaluate("Stelsel.proef(1.2)")
   elif s=='sn':v(g,'pointerdown',W/2,H/2);g.evaluate("Stelsel.proef(8)");v(g,'pointerup',W/2,H/2);g.evaluate("Stelsel.proef(9.5)")
   else: # vegen: heen en weer over het beeld
    v(g,'pointerdown',W*.5,H*.2)
    for i in range(900):
     if i%6==0 and g.evaluate("Stelsel.st.to.k>=1"):break
     if s=='bots':a=i*.06;x=W*(.5+.33*math.cos(a));y=H*(.5+.24*math.sin(a))
     else:x=W*(.5+.42*math.sin(i*.55));y=H*(.5+.34*math.cos(i*.071))
     v(g,'pointermove',x,y);g.evaluate("Stelsel.proef(.05)")
    v(g,'pointerup',x,y);g._i=i
  c,g=nieuw();tel="()=>{const m=Reis.ren.info.memory;return[m.geometries,m.textures]}";basis=None
  for i in KIES:
   t0=time.time();op(g,i);ok(g.evaluate("Stelsel.st.fase==='weg'&&reis.classList.contains('instelsel')"),i+' begint met het vertrek')
   ok(g.evaluate("getComputedStyle(ronder).display==='none'&&getComputedStyle(rtop).display==='none'"),i+' geen kaarten van de rondvlucht')
   g.evaluate("Stelsel.proef(.5)");tik(g,200,400);ok(g.evaluate("Stelsel.st.fase==='komt'"),i+' tik slaat het vertrek over');tik(g,200,400);g.evaluate("Stelsel.proef(.1)");ok(g.evaluate("Stelsel.st.fase==='vlieg'"),i+' tik slaat de aankomst over')
   a=g.evaluate("[Stelsel.st.dc,Stelsel.st.np]");ok(a[0]<=60 and a[1]<=120000,f'{i} te zwaar: {a}')
   # sturen
   q=g.evaluate("Stelsel.st.w.cam.quaternion.toArray()");v(g,'pointerdown',200,400);v(g,'pointermove',290,360);g.evaluate("Stelsel.proef(1.5)");v(g,'pointerup',290,360);r=g.evaluate("Stelsel.st.w.cam.quaternion.toArray()");ok(sum(x*y for x,y in zip(q,r))**2<.985,i+' slepen stuurt')
   # vanzelf komt hij iets tegen, ook als je niets doet
   g.evaluate("for(let i=0;i<240&&Stelsel.st.fase==='vlieg';i++)Stelsel.proef(.5,.05)");ok(g.evaluate("Stelsel.st.fase!=='vlieg'"),i+' drijft vanzelf ergens heen')
   lijst=g.evaluate("i=>Stelsel.L[i].d.map(q=>q[0])",i);ok(3<=len(lijst)<=5,i+' heeft drie tot vijf dingen')
   for s in lijst:
    if not g.evaluate("s=>Stelsel.st.fase==='toon'&&Stelsel.st.ding.s===s",s):
     g.evaluate("if(Stelsel.st.fase==='duik')Stelsel.proef(3);if(Stelsel.st.fase==='toon'){Stelsel.terug();Stelsel.proef(2)}")
     g.evaluate("s=>{Stelsel.st.naar=Stelsel.st.w.D.find(d=>d.s===s);Stelsel.st.dd=0}",s);g.evaluate("for(let i=0;i<120&&Stelsel.st.fase!=='toon';i++)Stelsel.proef(.5,.05)")
    ok(g.evaluate("s=>Stelsel.st.fase==='toon'&&Stelsel.st.ding.s===s",s),f'{i} {s} bereikt');g.evaluate("Stelsel.proef(1.2)");licht=g.evaluate("+Smid.s.m.licht||0");speel(g,s,393,852);g.evaluate("Stelsel.proef(2)")
    ok(g.evaluate("Stelsel.st.to?.k>=1"),f'{i} {s} gelukt, stand {g.evaluate("Stelsel.st.to?.k")}');ok(g.evaluate("+Smid.s.m.licht||0")==licht+1,f'{i} {s} geeft sterrenlicht')
    w=g.evaluate("s=>[stzin.textContent,typeof Stelsel.heeft(Stelsel.st.g,s)]",s);ok(len(w[0])>20 and 'sf_' not in w[0] and '!' not in w[0],f'{i} {s} zin: {w[0][:40]}');ok(w[1]=='string',f'{i} {s} beeld bewaard')
    ok(g.evaluate("(()=>{const r=stonder.getBoundingClientRect();return innerHeight-r.bottom>=62&&r.left>=0&&r.right<=innerWidth})()"),f'{i} {s} tekst binnen de randen')
    if s==lijst[0]:g.screenshot(path=f'{U}/{i}.png')
    tik(g,200,300);g.evaluate("Stelsel.proef(3)");ok(g.evaluate("Stelsel.st.fase==='vlieg'"),f'{i} {s} terug naar het stelsel')
   ok(g.evaluate("strij.querySelectorAll('i.ja').length")==len(lijst),i+' rijtje vol')
   g.evaluate("i=>__sterren.App.terug()",i);g.wait_for_timeout(400);ok(g.evaluate("reis.hidden&&!Stelsel.st&&!document.getElementById('stl')&&!reis.classList.contains('instelsel')"),i+' dicht')
   m=g.evaluate(tel);basis=basis or m;ok(m[0]<=basis[0] and m[1]<=basis[1],f'{i} resten op de tekenkaart {m}, eerst {basis}');print('ok  ' if not any(i in f for f in F) else 'MIS ',i,a,m,f'{time.time()-t0:.0f}s',flush=True)
  # bewaard na herladen, en op het blad van het stelsel
  g.reload();g.wait_for_selector('#start:not([hidden])');g.evaluate("i=>__sterren.App.open(__sterren.App.obj['d:'+i])",KIES[0]);g.wait_for_timeout(700);ok(g.evaluate("document.querySelectorAll('.stalbum i.ja').length")>=3,'album op het blad na herladen');g.screenshot(path=f'{U}/album.png')
  # een ander doel houdt zijn gewone reis
  g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(500);g.evaluate(start,'M42');g.wait_for_function("laad.hidden&&!!Reis.st");ok(g.evaluate("!Stelsel.st&&getComputedStyle(ronder).display!=='none'"),'gewone reis ongewijzigd');c.close()
  # halverwege sluiten terwijl het laadt, en tijdens een toneel
  c,g=nieuw();g.evaluate(start,'M31');g.wait_for_timeout(250);g.evaluate("__sterren.App.terug()");g.wait_for_timeout(2500);ok(g.evaluate("!Stelsel.st&&reis.hidden"),'sluiten tijdens het laden');c.close()
  # de echte klok, zonder hulp: het vertrek duurt hooguit 15 tellen
  c,g=nieuw(300,400);op(g,'M33');g.wait_for_timeout(2500);a=g.evaluate("[Stelsel.st.t,Stelsel.st.fase]");ok(a[0]>.3,f'loopt vanzelf {a}');g.evaluate("Stelsel.proef(.01);window.k_=0;while(Stelsel.st.fase!=='vlieg'&&k_<400){Stelsel.proef(.1,.05);k_++}");k=a[0]+g.evaluate('k_')*.1;ok(k<=15.2,f'vertrek duurt {k:.1f}');print('vertrek',round(k,1),'tellen');c.close()
  # Engels en liggend
  c,g=nieuw(844,390,'en');en=g.evaluate("BT.t('stStuur')");ok(en=='Drag to steer','Engels: '+en);op(g,'M33');g.evaluate("Stelsel.sla();Stelsel.sla();Stelsel.proef(1)");g.wait_for_timeout(1200);ok('Triangulum' in g.evaluate("stnaam.textContent"),'Engelse naam');ok(g.evaluate("(()=>{const r=stonder.getBoundingClientRect();return innerHeight-r.bottom>=62})()"),'liggend boven de rand');g.screenshot(path=f'{U}/engels.png')
  g.evaluate("Stelsel.duik(Stelsel.st.w.D[0]);Stelsel.proef(4)");g.wait_for_timeout(1000);ok(g.evaluate("sttip.textContent")=='Touch the dark knots','Engelse aanwijzing');k=g.evaluate("Object.entries(BT.N).filter(([k,v])=>/^s[tf][A-Z_]/.test(k)&&(v.length<2||!v[0]||!v[1]||/!/.test(v[0]+v[1]))).length");ok(k==0,'alle teksten in twee talen');c.close();b.close()
finally:srv.kill()
print('KLAAR, controles:',n,'fouten:',len(F));sys.exit(1 if F else 0)
