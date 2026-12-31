# Test van de sterrenstelsels (stelsel.js). Opent alle elf stelsels, slaat het vertrek over met een echte tik, vliegt met een echte vinger,
# vindt en voltooit elk ding met echte aanrakingen, sluit, en telt of er niets achterblijft op de tekenkaart. Ook Engels, liggend en een gewone reis.
# Sinds versie 63: stilstaan blijft stilstaan, uitleg in lagen, en landen bij willekeurige sterren (geen tweelingen, altijd hetzelfde, tekst klopt met de gegevens).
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
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'")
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
    v(g,'pointerdown',W*.5,H*.2);v(g,'pointermove',W*.5+12,H*.2)
    for i in range(900):
     if i%6==0 and g.evaluate("Stelsel.st.to.k>=1"):break
     if s=='bots':a=i*.06;x=W*(.5+.33*math.cos(a));y=H*(.5+.24*math.sin(a))
     else:x=W*(.5+.42*math.sin(i*.55));y=H*(.5+.34*math.cos(i*.071))
     v(g,'pointermove',x,y);g.evaluate("Stelsel.proef(.05)")
    v(g,'pointerup',x,y);g._i=i
  STER="""i=>{const s=Stelsel.st,q=[...s.w.S].reverse().find(q=>q.nr0<=i);return Stelsel.sterVan(q,i-q.nr0)}"""
  CHECK="""i=>{const o=(%s)(i),Z=Sterzicht,d=Z.maak(o.q),e=Z.maak(o.q),u=[],s=d.sterren[0],W=Z.STER[s.s];if(JSON.stringify(d)!==JSON.stringify(e))u.push('niet hetzelfde');if(s.T<W[0]||s.T>W[1])u.push('temperatuur');if(Math.abs(s.L/(s.R**2*(s.T/5772)**4)-1)>.001)u.push('licht');const L=d.sterren.reduce((a,x)=>a+x.L,0);if(Math.abs(L/d.a**2/d.S-1)>.001)u.push('afstand');const M=d.sterren.reduce((a,x)=>a+x.M,0);if(Math.abs((d.jaar/365.25)**2/(d.a**3/M)-1)>.001)u.push('jaar');if(Math.abs(d.groot-2*Math.asin(Math.min(.6,s.R*.00465/d.a))/.0093)>.01)u.push('breedte');if(d.a*215<s.R)u.push('in de ster');const z=Z.zinnen(d).dag,t=z+Z.rijen(d).map(q=>q[1]).join(' ');if(/undefined|NaN|\\{|uz|!/.test(t))u.push('tekst '+t.slice(0,80));if(!z.includes(BT.t('uzk_'+d.kleur)))u.push('kleur ontbreekt');if(d.l==='geen'&&d.kleur!=='zwart')u.push('zwart');if(d.w==='lava'&&d.S<150)u.push('lava');if(d.grond==='zee'&&(d.S<.4||d.S>1.05))u.push('zee');return[JSON.stringify([d.w,d.l,d.vorm,d.zaad.toFixed(3),s.T.toFixed(0)]),u,d.l,d.kleur]}"""%STER
  c,g=nieuw();tel="()=>{const m=Reis.ren.info.memory;return[m.geometries,m.textures]}";basis=None
  for i in KIES:
   t0=time.time();op(g,i);ok(g.evaluate("Stelsel.st.fase==='weg'&&reis.classList.contains('instelsel')"),i+' begint met het vertrek')
   ok(g.evaluate("getComputedStyle(ronder).display==='none'&&getComputedStyle(rtop).display==='none'"),i+' geen kaarten van de rondvlucht')
   g.evaluate("Stelsel.proef(.5)");tik(g,200,400);ok(g.evaluate("Stelsel.st.fase==='komt'"),i+' tik slaat het vertrek over');tik(g,200,400);g.evaluate("Stelsel.proef(.1)");ok(g.evaluate("Stelsel.st.fase==='vlieg'"),i+' tik slaat de aankomst over')
   a=g.evaluate("[Stelsel.st.dc,Stelsel.st.np]");ok(a[0]<=60 and a[1]<=120000,f'{i} te zwaar: {a}')
   # stilstaan blijft stilstaan: 10 tellen zonder aanraking
   PLEK="JSON.stringify([Stelsel.st.w.cam.position.toArray(),Stelsel.st.w.cam.quaternion.toArray()])";p0=g.evaluate(PLEK);g.evaluate("Stelsel.proef(10)");ok(g.evaluate(PLEK)==p0 and g.evaluate("Stelsel.st.fase==='vlieg'"),i+' staat stil')
   # slepen draait, loslaten remt binnen een tel, en je blijft op dezelfde plek
   q=g.evaluate("[...Stelsel.st.w.cam.quaternion.toArray(),...Stelsel.st.w.cam.position.toArray()]");v(g,'pointerdown',200,400);v(g,'pointermove',215,400);v(g,'pointermove',290,360);g.evaluate("Stelsel.proef(.1)");v(g,'pointerup',290,360);r=g.evaluate("[...Stelsel.st.w.cam.quaternion.toArray(),...Stelsel.st.w.cam.position.toArray()]");ok(sum(x*y for x,y in zip(q[:4],r[:4]))**2<.998 and q[4:]==r[4:],i+' slepen is rondkijken')
   g.evaluate("Stelsel.proef(1)");p0=g.evaluate(PLEK);g.evaluate("Stelsel.proef(3)");ok(g.evaluate(PLEK)==p0,i+' stil na slepen')
   # de knop is vooruit, loslaten is stoppen
   knop="t=>stvoor.dispatchEvent(new PointerEvent(t,{pointerId:3,bubbles:true}))";g.evaluate(knop,'pointerdown');a0=g.evaluate("Stelsel.st.w.cam.position.toArray()");g.evaluate("Stelsel.proef(1.5)");a1=g.evaluate("Stelsel.st.w.cam.position.toArray()");g.evaluate(knop,'pointerup');g.evaluate("Stelsel.proef(1.1)");p0=g.evaluate(PLEK);g.evaluate("Stelsel.proef(3)");ok(math.dist(a0,a1)>3 and g.evaluate(PLEK)==p0,i+' vooruit en stoppen')
   # knijpen brengt dichterbij
   if i==KIES[0]:
    vv="([t,i,x,y])=>rcv.dispatchEvent(new PointerEvent(t,{pointerId:i,clientX:x,clientY:y,bubbles:true}))";a0=g.evaluate("Stelsel.st.w.cam.position.toArray()")
    for z in(['pointerdown',21,150,400],['pointerdown',22,250,400],['pointermove',22,330,400]):g.evaluate(vv,z)
    g.evaluate("Stelsel.proef(.1)")
    for z in(['pointerup',21,150,400],['pointerup',22,330,400]):g.evaluate(vv,z)
    ok(math.dist(a0,g.evaluate("Stelsel.st.w.cam.position.toArray()"))>8,'knijpen brengt dichterbij');g.evaluate("Stelsel.proef(.5)")
   # tik op een ster: erheen, stoppen, landen
   for x,y in((200,430),(150,380),(240,470),(120,520),(280,330)):
    tik(g,x,y);g.evaluate("Stelsel.proef(3.2)")
    if g.evaluate("!!Stelsel.st.ster"):break
   ok(g.evaluate("!!Stelsel.st.ster&&stknop.textContent.length>5"),i+' tik op een ster geeft een kaartje');p0=g.evaluate(PLEK);g.evaluate("Stelsel.proef(2)");ok(g.evaluate(PLEK)==p0,i+' stopt bij de ster')
   g.evaluate("stknop.querySelector('[data-k=land]')?.click();Stelsel.proef(9)");ok(g.evaluate("Stelsel.st.fase==='uz'"),i+' geland');zin=g.evaluate("[stzin.textContent,Sterzicht.zinnen(Stelsel.st.uz.d).dag]");ok(zin[0]==zin[1] and len(zin[0])>20,i+' zin bij het uitzicht');ok(g.evaluate("(()=>{const r=stonder.getBoundingClientRect();return innerHeight-r.bottom>=62})()"),i+' knoppen boven de rand')
   K0="JSON.stringify([Stelsel.st.uz.ya,Stelsel.st.uz.pi])";k0=g.evaluate(K0);g.evaluate("Stelsel.proef(10)");ok(g.evaluate(K0)==k0,i+' uitzicht staat stil');a=g.evaluate("[Stelsel.st.dc,Stelsel.st.np]");ok(a[0]<=60 and a[1]<=120000,f'{i} uitzicht te zwaar {a}')
   g.evaluate("stknop.querySelector('[data-k=bewaar]').click()");ok(g.evaluate("i=>Stelsel.kaarten(i).length",i)==1,i+' ansichtkaart bewaard');g.evaluate("Stelsel.terug();Stelsel.proef(1.5)");ok(g.evaluate("Stelsel.st.fase==='vlieg'"),i+' terug van de ster')
   lijst=g.evaluate("i=>Stelsel.L[i].d.map(q=>q[0])",i);ok(3<=len(lijst)<=5,i+' heeft drie tot vijf dingen')
   for s in lijst:
    if not g.evaluate("s=>Stelsel.st.fase==='toon'&&Stelsel.st.ding.s===s",s):
     g.evaluate("if(Stelsel.st.fase==='duik')Stelsel.proef(3);if(Stelsel.st.fase==='toon'){Stelsel.terug();Stelsel.proef(2)}")
     g.evaluate("s=>{const q=Stelsel.st.w.D.find(d=>d.s===s),w=Stelsel.st.w.cam.position.clone();q.g.getWorldPosition(w);Stelsel.vliegNaar(w,{web:60,bots:22}[s]||11);Stelsel.proef(4)}",s);p0=g.evaluate(PLEK);g.evaluate("Stelsel.proef(2)");ok(g.evaluate(PLEK)==p0 and g.evaluate("Stelsel.st.fase==='vlieg'"),f'{i} {s} stopt ervoor, geen vanzelf naar binnen');ok(g.evaluate("s=>Stelsel.st.bij?.s===s&&!!stknop.querySelector('[data-k=ga]')",s),f'{i} {s} kaartje');g.evaluate("stknop.querySelector('[data-k=ga]')?.click();Stelsel.proef(2)")
    ok(g.evaluate("s=>Stelsel.st.fase==='toon'&&Stelsel.st.ding.s===s",s),f'{i} {s} bereikt');g.evaluate("Stelsel.proef(1.2)");erv=g.evaluate("Smid.s.erv||0");speel(g,s,393,852);g.evaluate("Stelsel.proef(2)")
    ok(g.evaluate("Stelsel.st.to?.k>=1"),f'{i} {s} gelukt, stand {g.evaluate("Stelsel.st.to?.k")}');b_=g.evaluate("[Smid.s.erv,Niveau.BRON.scan,stzin.querySelector('em')?.textContent||'']");ok(b_[1]>0 and b_[0]==erv+b_[1] and b_[2]==f'+{b_[1]} ervaring',f'{i} {s} geeft ervaring, en dat staat in beeld {erv} {b_}')
    w=g.evaluate("s=>[stzin.textContent,typeof Stelsel.heeft(Stelsel.st.g,s)]",s);ok(len(w[0])>20 and 'sf_' not in w[0] and '!' not in w[0],f'{i} {s} zin: {w[0][:40]}');ok(w[1]=='string',f'{i} {s} beeld bewaard')
    ok(g.evaluate("(()=>{const r=stonder.getBoundingClientRect();return innerHeight-r.bottom>=62&&r.left>=0&&r.right<=innerWidth})()"),f'{i} {s} tekst binnen de randen')
    if s==lijst[0]:g.screenshot(path=f'{U}/{i}.png')
    g.evaluate("Stelsel.proef(20)");ok(g.evaluate("Stelsel.st.fase==='toon'"),f'{i} {s} blijft tot je zelf gaat');g.evaluate("stknop.querySelector('[data-k=meer]').click()");b_=g.evaluate("[stblad.classList.contains('dicht_'),stblad.innerText.length,/undefined|sw_|NaN|!/.test(stblad.innerText)]");ok(not b_[0] and b_[1]>250 and not b_[2],f'{i} {s} uitleg {b_}');g.evaluate("Stelsel.terug()");g.evaluate("stknop.querySelector('[data-k=weg]').click();Stelsel.proef(3)");ok(g.evaluate("Stelsel.st.fase==='vlieg'"),f'{i} {s} terug naar het stelsel')
   uit=g.evaluate("()=>{const f=%s,t=Stelsel.st.w.S.reduce((a,q)=>a+q.geometry.attributes.position.count,0),z={},u=[];for(let k=1;k<=150;k++){const i=(k*48271*13+37)%%t,r=f(i);if(r[1].length)u.push([i,r[1]]);if(z[r[0]])u.push('tweeling '+i);z[r[0]]=1}return u.slice(0,4)}"%CHECK);ok(not uit,f'{i} 150 sterren nagerekend: {uit}')
   ok(g.evaluate("strij.querySelectorAll('i.ja').length")==len(lijst),i+' rijtje vol')
   g.evaluate("i=>__sterren.App.terug()",i);g.wait_for_timeout(400);ok(g.evaluate("reis.hidden&&!Stelsel.st&&!document.getElementById('stl')&&!reis.classList.contains('instelsel')"),i+' dicht')
   m=g.evaluate(tel);basis=basis or m;ok(m[0]<=basis[0] and m[1]<=basis[1],f'{i} resten op de tekenkaart {m}, eerst {basis}');print('ok  ' if not any(i in f for f in F) else 'MIS ',i,a,m,f'{time.time()-t0:.0f}s',flush=True)
  # veertig willekeurige sterren in het eerste stelsel: geen fouten, geen tweelingen, altijd hetzelfde, en de tekst klopt met de gegevens
  op(g,KIES[0]);g.evaluate("Stelsel.proef(.1);Stelsel.sla();Stelsel.sla();Stelsel.proef(.3)")
  tot=g.evaluate("Stelsel.st.w.S.reduce((a,q)=>a+q.geometry.attributes.position.count,0)");gez={};nrs=[(k*48271*7+911)%tot for k in range(1,41)]
  for k,x in enumerate(nrs):
   r=g.evaluate(CHECK,x);ok(not r[1],f'ster {x}: {r[1]}');ok(r[0] not in gez,f'tweeling {x}');gez[r[0]]=1
   if k<40:
    g.evaluate("""i=>{Stelsel.land((%s)(i));Stelsel.proef(1.5,.1);Stelsel.st.uz.op=1;Stelsel.st.uz.wacht=0;Stelsel.proef(2.5,.25)}"""%STER,x);ok(g.evaluate("Stelsel.st.fase==='uz'"),f'uitzicht {x}')
    # de kleur in beeld is de kleur in de zin (gemeten op het scherm, hoog in de lucht, aan de kant waar de gloed van de ster niet stoort)
    if r[2]!='geen':
     kl=g.evaluate("""()=>{const z=Stelsel.st.uz,c=document.createElement('canvas');c.width=c.height=1;z.ya=z.d.kijk[0];z.naar=null;z.pi=.12;const L=z.sc.children.filter(q=>q.renderOrder===2);L.forEach(q=>q.visible=false);Stelsel.proef(.05);const x=c.getContext('2d'),e=rcv;x.drawImage(e,e.width*(z.d.sterren[0].az>0?.14:.86)-4,e.height*.27,8,8,0,0,1,1);return[...x.getImageData(0,0,1,1).data].slice(0,3)}""");m=g.evaluate("([d,c])=>{const z=Stelsel.st.uz.d;const k=z.d,q=[0,0,0];const S=Sterzicht;return S.naamKleur(c.map(v=>v/255))}".replace("const k=z.d,q=[0,0,0];",""),[0,kl]);BUUR={'oranje':'bruin geel rood','bruin':'oranje rood','rood':'roze bruin oranje','roze':'paars rood wit oranje','paars':'roze blauw rood','blauw':'lichtblauw wit groenblauw paars','lichtblauw':'blauw wit groenblauw','groenblauw':'groen blauw lichtblauw wit','groen':'groenblauw geel wit','geel':'oranje wit groen','wit':'geel oranje lichtblauw roze groen bruin'};ok(m==r[3] or m in BUUR[r[3]].split() ,f'ster {x} {r[2]}: tekst zegt {r[3]}, beeld is {m} {kl}');kl_=globals().setdefault('KL',[0,0]);kl_[0]+=1;kl_[1]+=m==r[3]
    g.evaluate("Stelsel.terug();Stelsel.proef(1.2,.1)")
  # rondkijken door de telefoon te draaien: rechtop is recht vooruit, tien graden linksom is tien graden linksom
  if i:
   g.evaluate("""i=>{Stelsel.land((%s)(i));Stelsel.proef(1.5,.1);Stelsel.st.uz.op=1;Stelsel.proef(3,.1);stknop.querySelector('[data-k=draai]')?.click()}"""%STER,nrs[0]);g.wait_for_timeout(200)
   ME="""([a,b])=>{for(let i=0;i<40;i++)dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:a,beta:b,gamma:0}));Stelsel.proef(.1);const e=Stelsel.st.uz.cam.matrixWorld.elements;return[Math.atan2(e[8],e[10])*57.2958,Math.asin(-e[9])*57.2958,-Stelsel.st.uz.ya*57.2958]}"""
   e0=g.evaluate(ME,[40,90]);e1=g.evaluate(ME,[50,90]);e2=g.evaluate(ME,[50,110]);ok(abs(e0[0]-e0[2])<1.5 and abs(e0[1])<1.5,f'telefoon recht vooruit {e0}');ok(abs((e1[0]-e0[0]+180)%360-180-10)<1.5,f'telefoon draaien {e0} {e1}');ok(abs(e2[1]-20)<1.5,f'telefoon omhoog {e2}');g.evaluate("Stelsel.terug();Stelsel.proef(1.2,.1)")
  ok(KL[1]>=KL[0]*.6,f'te vaak een buurkleur {KL}');print('uitzichten:',len(gez),'verschillend; kleur in beeld gelijk aan tekst:',KL[1],'van',KL[0],'(de rest een buurkleur)')
  m=g.evaluate(tel);g.evaluate("__sterren.App.terug()");g.wait_for_timeout(400);m=g.evaluate(tel);ok(m[0]<=basis[0] and m[1]<=basis[1],f'uitzichten laten resten achter {m} {basis}')
  # bewaard na herladen, en op het blad van het stelsel
  g.reload();g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("i=>__sterren.App.open(__sterren.App.obj['d:'+i])",KIES[0]);g.wait_for_timeout(700);ok(g.evaluate("document.querySelectorAll('.stalbum i.ja').length")>=3,'album op het blad na herladen');g.screenshot(path=f'{U}/album.png')
  # een bewaard uitzicht openen: je staat er meteen weer
  g.evaluate("document.querySelector('[data-stk]').click()");g.wait_for_function("laad.hidden&&Stelsel.st?.fase==='uz'");k=g.evaluate("[Stelsel.st.uz.d.i,Stelsel.kaarten(Stelsel.st.g)[0].q.i,Stelsel.st.uz.d.id]");ok(k[0]==k[1],f'ansichtkaart {k}');g.evaluate("Stelsel.proef(3);Stelsel.terug();Stelsel.proef(2)");ok(g.evaluate("Stelsel.st.fase==='vlieg'"),'van ansichtkaart terug naar het stelsel');g.evaluate("__sterren.App.terug()");g.wait_for_timeout(700)
  # een ander doel houdt zijn gewone reis
  g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(500);g.evaluate(start,'M42');g.wait_for_function("laad.hidden&&!!Reis.st");ok(g.evaluate("!Stelsel.st&&getComputedStyle(ronder).display!=='none'"),'gewone reis ongewijzigd');c.close()
  # halverwege sluiten terwijl het laadt, en tijdens een toneel
  c,g=nieuw();g.evaluate(start,'M31');g.wait_for_timeout(250);g.evaluate("__sterren.App.terug()");g.wait_for_timeout(2500);ok(g.evaluate("!Stelsel.st&&reis.hidden"),'sluiten tijdens het laden');c.close()
  # de echte klok, zonder hulp: het vertrek duurt hooguit 15 tellen
  c,g=nieuw(300,400);op(g,'M33');g.wait_for_timeout(2500);a=g.evaluate("[Stelsel.st.t,Stelsel.st.fase]");ok(a[0]>.3,f'loopt vanzelf {a}');g.evaluate("Stelsel.proef(.01);window.k_=0;while(Stelsel.st.fase!=='vlieg'&&k_<400){Stelsel.proef(.1,.05);k_++}");k=a[0]+g.evaluate('k_')*.1;ok(k<=15.2,f'vertrek duurt {k:.1f}');print('vertrek',round(k,1),'tellen');c.close()
  # Engels en liggend
  c,g=nieuw(844,390,'en');en=g.evaluate("BT.t('stStuur')");ok(en=='Drag to steer','Engels: '+en);op(g,'M33');g.evaluate("Stelsel.sla();Stelsel.sla();Stelsel.proef(1)");g.wait_for_timeout(1200);ok('Triangulum' in g.evaluate("stnaam.textContent"),'Engelse naam');ok(g.evaluate("(()=>{const r=stonder.getBoundingClientRect();return innerHeight-r.bottom>=62})()"),'liggend boven de rand');g.screenshot(path=f'{U}/engels.png')
  g.evaluate("Stelsel.duik(Stelsel.st.w.D[0]);Stelsel.proef(4)");g.wait_for_timeout(1000);ok(g.evaluate("sttip.textContent")=='Touch the dark knots','Engelse aanwijzing');k=g.evaluate("Object.entries(BT.N).filter(([k,v])=>/^(s[tfw][A-Z_]|swg_|uz)/.test(k)&&(v.length<2||!v[0]||!v[1]||/!/.test(v[0]+v[1]))).length");ok(k==0,'alle teksten in twee talen');c.close();b.close()
finally:srv.kill()
print('KLAAR, controles:',n,'fouten:',len(F));sys.exit(1 if F else 0)
