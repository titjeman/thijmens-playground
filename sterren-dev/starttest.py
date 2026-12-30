# Het eerste kwartier met echte tikken, op 393x700: van een lege opslag tot het derde gebouw, zonder dood moment. Putten door te tikken en te vegen, de doelbalk, en oude opslag.
# python3 starttest.py [app] [uitmap] [393x700]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/start';W_,H_=map(int,(sys.argv[3] if len(sys.argv)>3 else '852x393').split('x'));os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8198','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
ok=lambda n,v,x='':(print('ok  ' if v else 'MIS ',n,x,flush=True),v or F.append(n))
NU=0 # tijden in de opslag zijn ten opzichte van het moment dat de speler binnenkomt
# na de tweede landing, met een lege watervoorraad en een put die net geleegd is: precies het moment waarop een speler vastliep
NAMARS={'m':{'ijs':0,'zuurstof':4,'ijzer':9},'sch':{},'geb':{'kas':1},'klaar':{},'vl':2,'op1':2,'rel':{'Moon':1,'Mars':1},'sga':2,'les2':9,'les3':1,'bh':1,'bas':2,'erv':52,'nvl':3,'ervt':2,'robotn':'Bliep','kr':40,'bed':[],'put':NU,'bak':NU}
# een speler van een vorige versie: veel water op voorraad, put halfvol, gebouwen op niveau 3
OUD={'m':{'ijzer':30,'ijs':90,'koolstof':12},'sch':{'schild':1},'geb':{'zon':1,'kas':1,'smelter':1,'keuken':1,'werkplaats':1},'nv':{'koepel':3,'kas':3,'silo':3,'smelter':3},'klaar':{},'vl':40,'leer':5,'les2':9,'bh':1,'bas':2,'rel':{'Moon':1,'Io':1},'erv':4600,'nvl':12,'ervt':2,'robotn':'Bliep','kr':500,'put':NU-3600*1000,'bak':NU-3600*1000,'bed':[{'r':'sla','b':NU-1000,'e':NU+299000}]}
BASIS="!document.getElementById('basis').hidden&&!!Basis.sc&&laad.hidden"
# wat kan er nu? dezelfde vraag als in startbot.js, maar dan aan het echte scherm. Leeg = wachten
KAN="""()=>{const P=Productie,u=[];for(const w of P.WERK)if(Smid.geb(w)&&Werf.werkt(w)){if(P.klaar(w).length)u.push('oogst '+w);const vrij=w==='kas'?P.beds().some((q,i)=>!q&&i<P.bedden()):P.rij(w).length<P.plekken(w);if(vrij&&Object.keys(P.RECEPT).some(r=>P.RECEPT[r].w===w&&P.open_(r)&&P.kan(P.RECEPT[r].in)))u.push('maak '+w)}
if(P.teLeveren())u.push('lever');if(Object.keys(Smid.BOUW).some(k=>!Smid.geb(k)&&!Smid.BOUW[k].op&&!Werf.waarom(k)))u.push('bouw');if(P.haalKan()&&Smid.heb('ijs')<4)u.push('put');if(P.bakN()>2)u.push('robot');return u}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(save=None):
   c=b.new_context(viewport={'width':W_,'height':H_},has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],(e.stack or '')[:300],flush=True)))
   g.add_init_script("if(!localStorage.getItem('sterren.smid')&&%s){const S=%s,n=Date.now();for(const k of['put','bak'])if(k in S)S[k]+=n;for(const q of S.bed||[]){q.b+=n;q.e+=n}localStorage.setItem('sterren.smid',JSON.stringify(S))};localStorage.setItem('sterren.taal','nl')"%('true' if save else 'false',json.dumps(save or {})))
   g.goto('http://localhost:8198/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Hemel.gebeurtenis=()=>null;Klanten.gast=()=>null");g.tap('#metbasis');return c,g
  sh=lambda g,n:g.screenshot(path=f'{U}/{n}.png')
  tik=lambda g,q:g.touchscreen.tap(q[0],q[1])
  def rust(g):  # wacht tot het beeld stilstaat
   try: g.wait_for_function("Math.abs(Basis.C.R-Basis.C.dR)+Math.abs(Basis.C.x-Basis.C.dx)+Math.abs(Basis.C.z-Basis.C.dz)<.25",timeout=9000)
   except Exception: print('     let op: het beeld kwam niet tot rust',flush=True) # trage machine; de tikken hieronder moeten dan maar raak zijn
  def veeg(g,cd,pts,stap=6):
   cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':pts[0][0],'y':pts[0][1]}]})
   for a,z in zip(pts,pts[1:]):
    for i in range(1,stap+1): cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':a[0]+(z[0]-a[0])*i/stap,'y':a[1]+(z[1]-a[1])*i/stap}]});g.wait_for_timeout(16)
   cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  def kaarten(g):  # een feestkaart of naamkaart wegtikken, zoals een speler doet
   for _ in range(4):
    if g.evaluate("bkaart.hidden"): return
    g.locator('#bkaart button.vol').first.tap();g.wait_for_timeout(500)
  def pak(e):  # het paneel kan net dichtgaan of verversen: dan kijkt de speler gewoon opnieuw
   try: e.scroll_into_view_if_needed(timeout=4000);e.tap(timeout=4000)
   except Exception: print('     let op: knop was net weg',flush=True)
  dicht=lambda g:g.evaluate("!!Basis.gekozen") and (g.locator('#bdok [data-dicht]').tap(),g.wait_for_timeout(450))

  def verkoop(g):  # silo vol: verkopen waar je het meest van hebt, met de knoppen die een speler ook heeft
   dicht(g)
   if g.evaluate("bpan.hidden"): g.locator('#bsilo').tap();g.wait_for_timeout(500)
   for _ in range(4):
    k=g.evaluate("[...document.querySelectorAll('#binh [data-sk]')].sort((a,b)=>Productie.heb(b.dataset.sk)-Productie.heb(a.dataset.sk))[0]?.dataset.sk");e=g.locator(f'#binh [data-sk={k}]')
    if not k: break
    if e.get_attribute('aria-pressed')!='true': pak(e);g.wait_for_timeout(300)
    e=g.locator('#binh [data-verk]').first;e.count() and pak(e);g.wait_for_timeout(300)
   g.locator('#bpdicht').tap();g.wait_for_timeout(500)
  # ---- 1. van een lege opslag tot het derde gebouw
  c,g=nieuw();cd=c.new_cdp_session(g);g.wait_for_timeout(300);g.locator('#oover').tap();g.wait_for_function(BASIS);g.wait_for_function("!SignaalBasis.bezig&&!bdoel.hidden");rust(g);t0=time.time()
  dood=[];slecht=[];w=None;gebouwd={};n=0;water=[];foto_=set();op=[]
  def kijkt():
   global w
   k=g.evaluate(KAN)
   if k and w: (time.time()-w>20) and dood.append((round(w-t0),round(time.time()-w)));w=None
   if not k and not w: w=time.time()
   for q in g.evaluate("Object.keys(Smid.s.geb).filter(k=>Smid.s.geb[k])"): gebouwd.setdefault(q,round(time.time()-t0))
   return k
  def beeld():  # het gekozen gebouw staat voor minstens 90 procent in het vrije stuk boven het paneel, ongeveer in het midden
   if not g.evaluate("!!BasisWereld.PLAATS[Basis.gekozen]&&bkaart.hidden"): return
   rust(g);q=g.evaluate("[Basis.gekozen,Basis.zicht(Basis.gekozen)]");(q[1]<.9) and slecht.append(q)
  def plan_uit():  # de robot liep vlak bij de raket: een tik daar opent de reiskaart. Een speler gaat dan gewoon terug
   if g.evaluate("Plan.aan"): print('     let op: het plan ging open, terug',flush=True);g.evaluate("history.back()");g.wait_for_function("!Plan.aan",timeout=20000);g.wait_for_timeout(500);rust(g)
  naar=lambda k:(dicht(g),kaarten(g),g.evaluate("k=>Basis.kijk(BasisWereld.PLAATS[k][0],BasisWereld.PLAATS[k][1],36)",k),rust(g),tik(g,g.evaluate("k=>Basis.punt(k)",k)),g.wait_for_timeout(650),beeld())
  while time.time()-t0<840 and len(gebouwd)<3: # een kwartier is de belofte; deze machine doet er per handeling een paar tellen langer over dan een speler
   n+=1;k=kijkt();kaarten(g)
   if g.evaluate("!bpan.hidden||Productie.plek()<4"): op.append('verkoop');verkoop(g);continue
   for m in (20,60,120,200,300):
    if time.time()-t0>m and m not in foto_: foto_.add(m);sh(g,f'a_{m:03d}')
   if not k: g.wait_for_timeout(500);continue
   d=k[0] if not any(q=='bouw' for q in k) else 'bouw'
   if 'put' in k and g.evaluate("Smid.heb('ijs')<1"): d='put'
   if 'robot' in k and g.evaluate("Smid.heb('ijzer')<6") and op[-1:]!=['robot']: d='robot' # wie wil bouwen, haalt eerst zijn ijzer op
   ander=[q for q in k if not q.endswith(' kas') and q!='put']
   if ander and len(op)>4 and all(q.endswith(' kas') for q in op[-4:]): d=ander[0] # op een trage machine is de kas altijd weer klaar: een speler doet dan ook eens iets anders
   op.append(d);os.environ.get('KIJK') and print(round(time.time()-t0),d,g.evaluate("JSON.stringify([Niveau.nu(),Smid.s.erv,Smid.s.m,Productie.beds().map(q=>q&&Math.round((q.e-Date.now())/1000)),Basis.gekozen,Smid.s.les2])"),flush=True)
   if d=='oogst kas': dicht(g);g.evaluate("Basis.kijk(BasisWereld.PLAATS.kas[0],BasisWereld.PLAATS.kas[1],30)");rust(g);P=g.evaluate("Productie.beds().map((q,i)=>i).filter(i=>i<Productie.bedden()).map(i=>Basis.bedPunt(i).slice(0,2))");veeg(g,cd,P);g.wait_for_timeout(700)
   elif d=='maak kas':
    if g.evaluate("Basis.gekozen!=='kas'"): naar('kas')
    kaarten(g);r=g.evaluate("(()=>{const l=[...bdok.querySelectorAll('[data-rec]:not(:disabled):not(.mis_)')].map(e=>e.dataset.rec);return l.sort((a,b)=>Productie.heb(Productie.uitVan(a))-Productie.heb(Productie.uitVan(b)))[0]})()")
    if r and g.evaluate("Basis.gekozen==='kas'"): g.locator(f'#bdok [data-rec={r}]').tap();g.wait_for_timeout(200);rust(g);P=g.evaluate("Productie.beds().map((q,i)=>i).filter(i=>i<Productie.bedden()).map(i=>Basis.bedPunt(i).slice(0,2))");veeg(g,cd,P[:3]);[tik(g,q) for q in P[3:] if g.evaluate("Smid.heb('ijs')>0")];g.wait_for_timeout(400)
   elif d=='put':
    v=g.evaluate("Smid.heb('ijs')");naar('ijsput');g.wait_for_timeout(300)
    for _ in range(2):
     if g.evaluate("Productie.haalKan()&&Basis.gekozen==='ijsput'"): rust(g);tik(g,g.evaluate("Basis.punt('ijsput')"));g.wait_for_timeout(350)
    water.append((v,g.evaluate("Smid.heb('ijs')")));dicht(g)
   elif d=='lever': naar('bord');q=g.locator('#bdok [data-lev]:not(:disabled)').first;q.count() and q.is_visible() and pak(q);g.wait_for_timeout(700)
   elif d=='bouw':
    q=g.evaluate("Object.keys(Smid.BOUW).filter(k=>!Smid.geb(k)&&!Smid.BOUW[k].op&&!Werf.waarom(k))[0]");naar(q);e=g.locator(f'#bdok [data-wf={q}]');e.count() and e.is_visible() and pak(e);g.wait_for_timeout(500);dicht(g)
   elif d=='robot':  # hij loopt rond: alleen tikken als hij vrij in beeld staat, anders even wat anders kijken
    dicht(g);kaarten(g);g.evaluate("(()=>{const r=BasisWereld.robot.position;Basis.kijk(r.x,r.z,34)})()");rust(g);x,y=g.evaluate("(()=>{const r=BasisWereld.robot.position;return Basis.g.punt(r.x,.9,r.z).slice(0,2)})()")
    if g.evaluate("([x,y])=>document.elementFromPoint(x,y)?.id==='bcv'",[x,y]): tik(g,[x,y])
    g.wait_for_timeout(600);plan_uit()
   else:
    q=d.split()[1];naar(q)
    if d.startswith('maak'): e=g.locator('#bdok [data-rec=plaat]:not(:disabled)') if q=='smelter' and g.evaluate("Productie.heb('plaat')<3") else g.locator('#bdok [data-rec]:not(:disabled)').first;e.count() and e.first.is_visible() and pak(e.first);g.wait_for_timeout(300)
   kijkt()
  kijkt();sh(g,'b_derde');ok('het gekozen gebouw staat altijd in beeld',not slecht,str(slecht))
  for k in g.evaluate("['kas','ijsput','bord','koepel',...['smelter','keuken'].filter(k=>Smid.geb(k)&&Werf.werkt(k)&&!Productie.klaar(k).length)]"):
   kaarten(g);dicht(g);g.evaluate("k=>Basis.kies(k)",k);g.wait_for_timeout(500);rust(g);z=g.evaluate("k=>Basis.zicht(k)",k);sh(g,'z_'+k)
   if k!='ijsput' and k!='kas': X,Y=W_/2,190;veeg(g,cd,[[X,Y],[X-150,Y+60]]);g.wait_for_timeout(700);rust(g)
   ok(f'{k}: minstens 90 procent zichtbaar, ook na wegschuiven',z>=.9 and g.evaluate("k=>Basis.gekozen!==k||Basis.zicht(k)>=.9",k),f'{z:.2f}')
  dicht(g);g.wait_for_timeout(300);rust(g);ok('na sluiten weer overzicht',g.evaluate("Math.abs(Basis.C.dx-4)<3&&Basis.C.dR>45"));sh(g,'z_dicht')
  u_=f'{len(op)} handelingen: '+' '.join(f'{k}x{op.count(k)}' for k in dict.fromkeys(op))+f', laatste {op[-6:]}, silo {g.evaluate("[Productie.inhoud(),Productie.cap(),JSON.stringify(Smid.s.m)]")}'
  # een volle silo: de robot houdt zijn ijzer, en verkopen met de knoppen van de speler maakt weer plek
  dicht(g);kaarten(g);v_=g.evaluate("(()=>{Smid.s.m.koolstof=(+Smid.s.m.koolstof||0)+Productie.plek();Smid.s.bak=1;return Productie.bakLeeg()})()");verkoop(g);n_=g.evaluate("Productie.plek()");ok('volle silo: verkopen maakt weer plek',v_=='vol' and n_>=5,f'{v_} {n_}')
  ok('drie gebouwen in het eerste kwartier',len(gebouwd)>=3,json.dumps(gebouwd)+' tellen, '+u_);ok('geen dood moment langer dan 20 tellen',not dood,str(dood));ok('water uit de put, meteen',not water or all(z>v for v,z in water),str(water));ok('geen fout scherm open',g.evaluate("!document.getElementById('basis').hidden"));c.close()

  # ---- 2. leeg na de tweede landing: de put
  c,g=nieuw(NAMARS);cd=c.new_cdp_session(g);g.wait_for_function(BASIS);g.wait_for_function("!SignaalBasis.bezig");g.wait_for_timeout(900);kaarten(g);rust(g)
  ok('geen water, en de put heeft een teken',g.evaluate("Smid.heb('ijs')===0&&Productie.put()===0&&!!bmerk.querySelector('[data-k=ijsput]')"));ok('de doelbalk noemt iets dat nu kan',g.evaluate("!bdoel.hidden&&Begin.klopt(Begin.stap())"),g.evaluate("bdoel.innerText"));sh(g,'c1_leeg')
  g.locator('#bmerk [data-k=ijsput]').tap();g.wait_for_timeout(900);rust(g);ok('de eerste tik geeft meteen een emmer',g.evaluate("Basis.gekozen==='ijsput'&&Smid.heb('ijs')===4"),str(g.evaluate("Smid.heb('ijs')")));sh(g,'c2_put')
  tik(g,g.evaluate("Basis.punt('ijsput')"));g.wait_for_timeout(500);ok('nog een tik, nog een emmer',g.evaluate("Smid.heb('ijs')===8"))
  x,y,_=g.evaluate("Basis.punt('ijsput')");veeg(g,cd,[[x,y+35],[x,y+5]]);g.wait_for_timeout(300);ok('half vegen geeft niets',g.evaluate("Smid.heb('ijs')===8"));C0=g.evaluate("[Basis.C.dx,Basis.C.dz]")
  veeg(g,cd,[[x,y+35],[x,y-70]],10);g.wait_for_timeout(500);ok('omhoog vegen haalt een emmer, het beeld blijft staan',g.evaluate("Smid.heb('ijs')===12") and C0==g.evaluate("[Basis.C.dx,Basis.C.dz]"),str(g.evaluate("Smid.heb('ijs')")))
  veeg(g,cd,[[x,y+35],[x,y-70],[x,y+35],[x,y-70]],10);g.wait_for_timeout(500);ok('na vier emmers is je voorraad vol',g.evaluate("Smid.heb('ijs')===16&&!Productie.haalKan()"),str(g.evaluate("Smid.heb('ijs')")));tik(g,[x,y]);g.wait_for_timeout(300);ok('en dan zegt de put dat het genoeg is',g.evaluate("Smid.heb('ijs')===16&&/genoeg water/.test(bzeg.innerText)"),g.evaluate("bzeg.innerText"));sh(g,'c3_vol')
  ok('verkocht water kun je niet meteen weer putten',g.evaluate("(()=>{const k=Smid.s.kr;Productie.verkoop('ijs',5);const r=Productie.haalKan();return Smid.s.kr>k&&!r})()"))
  ok('korte tijden in het begin, de volle tijd vanaf niveau 10',g.evaluate("(()=>{const n=Smid.s.nvl,l=[];for(let i=1;i<=12;i++){Smid.s.nvl=i;l.push(Productie.duur('sla')/1000)}Smid.s.nvl=n;return l.every((t,i)=>!i||t>=l[i-1])&&l[0]<25&&l[9]===300&&l[11]===300})()"));c.close()

  # ---- 3. de balk volgen: elke stap die hij noemt, kan ook echt
  c,g=nieuw(NAMARS);g.wait_for_function(BASIS);g.wait_for_function("!SignaalBasis.bezig");g.wait_for_timeout(900);kaarten(g);fout=[];gezien=[]
  for i in range(14):
   kaarten(g);dicht(g);g.wait_for_timeout(450);g.wait_for_function("bzeg.hidden&&!!bdoel.innerText",timeout=20000);q=g.evaluate("(()=>{const s=Begin.stap();return[bdoel.innerText,s&&s.d,s&&Begin.klopt(s)]})()");gezien.append(q[0])
   if q[1] and not q[2]: fout.append(q)
   if not q[1]: ok('loopt alles, dan wijst de balk naar een tocht','toon' in q[0],q[0]);break
   if q[1]=='tocht': ok('ligt het buiten, dan noemt de balk wat en waar',q[0].startswith('Haal '),q[0]);break
   g.locator('#bdoel').tap();g.wait_for_timeout(700)
   if i==1: sh(g,'d1_balk')
   e=g.locator('#bdok [data-wf]:not(:disabled),#bdok [data-lev]:not(:disabled)') if q[1] in('bouw','lever') else g.locator('#bdok .rc [data-rec]:not(:disabled)')
   if q[1] in('bouw','lever','maak') and e.count(): e.first.scroll_into_view_if_needed();e.first.tap();g.wait_for_timeout(400)
   if q[1]=='plant' and g.evaluate("Basis.gekozen==='kas'"): rust(g);[tik(g,z) for z in g.evaluate("[0,1,2].map(i=>Basis.bedPunt(i).slice(0,2))")];g.wait_for_timeout(300)
  ok('elke stap op de balk kan meteen',not fout,str(fout));ok('de balk brengt je echt verder',len(set(gezien))>3 or gezien[-1].startswith('Haal '),' > '.join(gezien));sh(g,'d2_na');c.close()

  # ---- 4. oude opslag: niets minder dan voorheen
  c,g=nieuw(OUD);g.wait_for_function(BASIS);g.wait_for_timeout(1500);g.evaluate("SignaalBasis.bezig&&SignaalBasis.klaar()");g.wait_for_timeout(900);kaarten(g)
  ok('oude opslag: put, voorraad en tijden als voorheen',g.evaluate("Smid.heb('ijs')===90&&Productie.putMax()===20&&Productie.put()===12&&Productie.PUTT===300000&&Werf.niveau('ijsput')===1&&Niveau.nu()===12&&Productie.beds()[0].e-Productie.beds()[0].b===300000"),g.evaluate("JSON.stringify([Smid.heb('ijs'),Productie.putMax(),Productie.put(),Niveau.nu()])"))
  g.evaluate("Basis.kies('ijsput')");g.wait_for_timeout(900);ok('ook met een volle voorraad krijg je alles uit de tank',g.evaluate("Smid.heb('ijs')===102&&Productie.put()===0"),str(g.evaluate("Smid.heb('ijs')")));sh(g,'e_oud')
  ok('een pomp vult sneller en levert zelf af',g.evaluate("(()=>{const S=Smid.s;S.nv.ijsput=2;S.m.ijs=0;S.put=Date.now()-3e6;const n=Productie.put();S.nv.ijsput=3;const m=Productie.put();S.put=Date.now()-6e5;Productie.schuif();return n===20&&m>n&&Smid.heb('ijs')===6&&Productie.put()===0})()"));c.close();b.close()
finally: srv.terminate()
print('KLAAR' if not F else 'FOUTEN: '+'; '.join(map(str,F)));sys.exit(1 if F else 0)
