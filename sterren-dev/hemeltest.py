# De echte hemel en het spel aan elkaar (blok 6). Vaste datums en plekken, echte tikken, sterrenkunde vergeleken met PyEphem (los van Astronomy Engine).
# python3 hemeltest.py [app] [uitmap]     pip install ephem
import subprocess,time,sys,os,json,math,datetime,re
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/hemel';os.makedirs(U,exist_ok=True)
try:import ephem
except ImportError:ephem=None;print('LET OP: ephem ontbreekt, de vergelijking met de echte hemel wordt overgeslagen')
P='8186';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x if not v else '',flush=True)
 if not v:F.append(n)
VOL={'k2':1,'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'zuurstof':20,'titaan':12,'goud':4},'sch':{'schild':2,'motor':2,'ruim':1},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':900,'les2':9,'nvl':12,'erv':5000,'nvq':[]}
W={'lat':52.3592,'lon':6.5933,'naam':'Wierden','bron':'stad'};S={'lat':-33.8688,'lon':151.2093,'naam':'Sydney','bron':'stad'}
DT="new Date(Date.now()).toISOString()"
def eph(plek,ms):
 o=ephem.Observer();o.lat,o.lon=str(plek['lat']),str(plek['lon']);o.elevation=10;o.pressure=0;o.date=ephem.Date(datetime.datetime(1970,1,1)+datetime.timedelta(milliseconds=ms));r={}
 for n in('Moon','Venus','Mars','Jupiter','Saturn','Mercury'):b=getattr(ephem,n)();b.compute(o);r[n]=math.degrees(b.alt)
 m=ephem.Moon();m.compute(o);r['zonlengte']=90-math.degrees(m.colong);r['zonbreed']=math.degrees(m.subsolar_lat);return r
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--use-fake-device-for-media-stream'])
  # een plek in het spel naar een plek op het scherm: met de telefoon rechtop ligt de basis een kwartslag gedraaid
  echt=lambda g,q:(lambda k:[k-q[1],q[0]] if k else q[:2])(g.evaluate("document.body.classList.contains('kantel')&&innerWidth"))
  def nieuw(nu,plek=W,save=VOL,log=None,w=390,h=844,init='',**k):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale=k.pop('locale','nl-NL'),timezone_id='Australia/Sydney' if plek is S else 'Europe/Amsterdam',service_workers='block',**k);g=c.new_page();g.set_default_timeout(90000);g.clock.install(time=nu);g.route(re.compile('celestrak|wheretheiss'),lambda r:r.abort())
   g.on('pageerror',lambda e:(F.append('fout '+str(e)[:80]),print('FOUT',(e.stack or str(e))[:500])))
   if init:g.add_init_script(init)
   for n,v in(('smid',save),('log',log),('plek',plek),('tip1',1)):
    if v:g.add_init_script("if(!localStorage.getItem('sterren.%s'))localStorage.setItem('sterren.%s',%s)"%(n,n,json.dumps(json.dumps(v))))
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.wait_for_timeout(400);return g
  sh=lambda g,n:g.screenshot(path=f'{U}/{n}.png');E=lambda g,s:g.evaluate(s)
  def klaar(g):g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(700)
  def vrij(g,s):
   # op een echte sterrenregendag komt er een feestkaart, soms pas laat: sluit hem zoals een speler en tik dan
   for i in range(8):
    E(g,"Basis.g?.kaartDicht?.()")
    try:return g.tap(s,timeout=4000)
    except Exception:
     # te laat gemeld maar wel gelukt: dan is de knop al weg, en kijkt de test hierna wat er opende
     if g.evaluate("s=>!document.querySelector(s)?.getClientRects().length",s):return
     if i==7:raise
  def tik(g,s):
   g.evaluate("s=>[...document.querySelectorAll(s)].find(e=>e.offsetParent)?.scrollIntoView({block:'center',inline:'center'})",s);g.wait_for_timeout(350);g.locator(s+':visible').first.tap()
  # ---- 1. klopt het met de echte hemel?
  for naam,plek,nu in(('Wierden',W,'2026-12-22T21:30:00Z'),('Wierden',W,'2027-06-10T21:30:00Z'),('Sydney',S,'2026-08-12T10:00:00Z')):
   g=nieuw(nu,plek);r=E(g,"({ms:Date.now(),h:Object.fromEntries(['Moon','Venus','Mars','Jupiter','Saturn','Mercury'].map(b=>[b,Hemel.stand(__sterren.obj['p:'+b]).alt])),z:Hemel.maanzon(),v:Hemel.vanavond().map(q=>[q.o.b,q.nu,q.van,q.top.t]),x:Object.fromEntries(Smid.bekend().filter(p=>p.wereld).map(p=>[p.wereld,Hemel.dubbel(p)])),uur:Avond.avondtijd()})")
   if ephem:
    e=eph(plek,r['ms']);d=max(abs(e[k]-r['h'][k]) for k in r['h']);ok(f'{naam} {nu[:10]}: maan en planeten staan goed (binnen 0,7 graad)',d<.7,(r['h'],e))
    dl=abs((e['zonlengte']-r['z']['lengte']+180)%360-180);ok('   de zon staat goed boven de maan (binnen een halve graad)',dl<.5 and abs(e['zonbreed']-r['z']['breed'])<.2,(e['zonlengte'],r['z']['lengte'],e['zonbreed'],r['z']['breed']))
    van,tot=r['uur'];mee={n for n in('Moon','Venus','Mars','Jupiter','Saturn','Mercury') if any(eph(plek,van+i*6e5)[n]>10.6 for i in range(int((tot-van)/6e5)+1))};niet={n for n in('Moon','Venus','Mars','Jupiter','Saturn','Mercury') if all(eph(plek,van+i*6e5)[n]<9.4 for i in range(int((tot-van)/6e5)+1))};app={q[0] for q in r['v']}
    ok('   vanavond boven je huis: dezelfde werelden als PyEphem',mee<=app and not(niet&app),(mee,app,niet))
   O={'Io':'Jupiter','Europa':'Jupiter','Ganymede':'Jupiter','Callisto':'Jupiter','Titan':'Saturn'};bv={q[0] for q in r['v']};ok('   halve brandstof precies bij wat boven je staat',all(v==(O.get(k,k) in bv) for k,v in r['x'].items()),(r['x'],bv));g.context.close()
  # ---- 2. van "scan Jupiter" in drie tikken op Europa landen, en zien waarom het loont
  g=nieuw('2026-12-22T21:30:00Z',save={**VOL,'hm':{'gv':20809}});g.tap('#zonder');g.wait_for_timeout(500);E(g,"__sterren.naar(__sterren.obj['p:Jupiter'])");g.wait_for_timeout(1300);sterk=E(g,"Smid.heb('licht')");g.tap('#scan');g.wait_for_timeout(1500);sh(g,'2a_jupiter')
  t=g.inner_text('.hstrook');ok('scan Jupiter: je ziet meteen dat zijn manen vandaag dichterbij zijn','boven jouw huis' in t and 'halve brandstof' in t.lower() and 'Europa' in t,t);ok('   en alleen kijken geeft geen beloning',E(g,"Smid.heb('licht')")==sterk and E(g,"!document.querySelector('.hbuit')"))
  r=E(g,"(()=>{const r=document.querySelector('.hstrook [data-hm=\"plan:Europa\"]').getBoundingClientRect();return[r.top,r.bottom,innerHeight,r.height]})()");ok('   zonder schuiven te bereiken, en groot genoeg',r[0]>0 and r[1]<r[2] and r[3]>=44,r)
  g.tap('.hstrook [data-hm="plan:Europa"]');g.wait_for_function("laad.hidden&&!!Basis.sc&&Plan.aan");g.wait_for_timeout(900);sh(g,'2b_plan');t=g.inner_text('#bplan');ok('tik 1: het planscherm staat op Europa, met de reden','Halve brandstof' in g.inner_text('.hplan') and E(g,"(()=>{bplan.querySelector('[data-tab=\"2\"]').click();const t=bplan.querySelector('.wdub').textContent;bplan.querySelector('[data-tab=\"0\"]').click();return /Jupiter/.test(t)&&/de helft/i.test(t)})()") and E(g,"Hemel.dubbel(Plan.lijst.find(p=>p.wereld==='Europa'))"),t[:200])
  E(g,"document.querySelector('#bplan [data-ga]').click()");g.wait_for_function("!veld.hidden&&!!Veld.v&&vwacht.hidden",timeout=150000);ok('tik 2: je landt op Europa',E(g,"Veld.v.p.wereld==='Europa'&&Hemel.dubbel(Veld.v.p)"));sh(g,'2c_europa');g.context.close()
  # ---- 3. iemand zonder camera kijkt met zijn eigen ogen: beloning, basis, bord in lichtjes, en terug
  g=nieuw('2026-12-22T21:30:00Z',save={**VOL,'hm':{'gv':20809}},w=375,h=667);g.tap('#zonder');g.wait_for_timeout(500);E(g,"__sterren.open(__sterren.obj['s:27989'])");g.wait_for_timeout(900);v=E(g,"Niveau.begin(),[Smid.heb('licht'),Smid.s.erv]");tik(g,'[data-hm^="zie:"]');g.wait_for_timeout(1500);sh(g,'3a_gevonden')
  r=E(g,"[Smid.heb('licht'),Smid.s.erv,Hemel.heeft('st_Ori'),Hemel.heeft('h_kijker'),Avond.heeft('c:s:27989'),Avond.heeft('c:b:Ori'),Avond.log.zoek.klaar]");ok('zelf gezien: ervaring, Orion en een sterrenkijker',r[1]>v[1] and all(r[2:6]),(v,r));ok('   het was ook het zoekdoel van vanavond',r[6] is True)
  ok('   kaart met knop naar je basis','Naar je basis' in g.inner_text('.hbuit') and 'Orion' in g.inner_text('.hbuit'));E(g,"Hemel.vond(__sterren.obj['s:27989'])");ok('   tweede keer op dezelfde avond telt niet',E(g,"Smid.heb('licht')")==r[0])
  tik(g,'.hbuit [data-hm="basis:"]');klaar(g);g.wait_for_timeout(5200);sh(g,'3b_basis');ok('je basis laat het zien',E(g,"Mooi.staat().some(q=>q.k==='st_Ori')&&Mooi.staat().some(q=>q.k==='h_kijker')&&Smid.s.hm.nw.length===0"));vrij(g,'#bterug');g.wait_for_timeout(900);ok('terug: dezelfde pagina staat nog open',E(g,"document.getElementById('basis').hidden&&info.classList.contains('open')&&__sterren.App.open_()?.id==='s:27989'"))
  E(g,"__sterren.App.sluit()");g.wait_for_timeout(400);g.tap('#basisknop');g.wait_for_function("!document.getElementById('basis').hidden");g.wait_for_timeout(900);E(g,"Basis.g.kaartDicht()");pt=E(g,"(()=>{const q=Mooi.staat().find(q=>q.k==='st_Ori');Basis.kijk(q.x,q.z,30);return[q.x,q.z]})()");g.wait_for_timeout(1500);xy=E(g,"([x,z])=>Basis.g.punt(x,1.2,z)") if False else g.evaluate("([x,z])=>Basis.g.punt(x,1.2,z)",pt);cam=E(g,"[Basis.C.dx,Basis.C.dz]")
  g.touchscreen.tap(*echt(g,xy));g.wait_for_timeout(600);sh(g,'3c_bord');ok('tik op het bord: Orion, met de weg naar de hemel',E(g,"!bkaart.hidden") and 'Orion' in g.inner_text('#bkaart'));g.tap('#bkaart [data-hm^="kaartkijk"]');g.wait_for_timeout(2300);sh(g,'3d_hemel');ok('de kijker wijst Orion aan',E(g,"document.getElementById('basis').hidden&&__sterren.App.doel()?.id==='b:Ori'"));ok('   met een knop terug naar je basis',g.locator('#tips .hterug').is_visible())
  g.tap('#tips .hterug');g.wait_for_timeout(1500);r=E(g,"[Basis.C.dx,Basis.C.dz,document.getElementById('basis').hidden]");ok('terug op de basis, op dezelfde plek',not r[2] and abs(r[0]-cam[0])<.5 and abs(r[1]-cam[1])<.5,(r,cam));g.context.close()
  # ---- 4. overdag en binnen: eerlijk, zonder straf
  g=nieuw('2026-12-22T11:00:00Z',save={**VOL,'hm':{'gv':20809}});g.tap('#zonder');g.wait_for_timeout(500);E(g,"__sterren.open(__sterren.obj['s:27989'])");g.wait_for_timeout(900);t=g.inner_text('.hkaart');ok('overdag kun je Betelgeuze niet als gezien opgeven',not g.locator('[data-hm^="zie:"]').count() and 'vanaf' in t,t);r=E(g,"[Smid.heb('licht'),Hemel.vond(__sterren.obj['s:27989'],'cam').nee,Smid.heb('licht')]");ok('   ook niet via de camera (een lamp is geen ster)',r[1] in('dag','laag') and r[0]==r[2],r)
  ok('de zon levert nooit iets op',E(g,"Hemel.vond(__sterren.obj['p:Sun']).nee==='zon'"));E(g,"__sterren.App.sluit()");g.wait_for_timeout(400);E(g,"__sterren.App.basis()");klaar(g);E(g,"Basis.g.kaartDicht()");vrij(g,'#bhemel');g.wait_for_timeout(600);sh(g,'4a_paneel');v=E(g,"Smid.s.erv");tik(g,'#binh [data-hm="binnen:"]');g.wait_for_timeout(2300);sh(g,'4b_binnen');ok('bewolkt of binnen: zoeken in de getekende hemel',E(g,"document.getElementById('basis').hidden") and 'getekende hemel' in g.inner_text('#melding'))
  id=E(g,"Avond.zoekDoel().id");E(g,"(()=>{const A=__sterren.App,o=Avond.zoekDoel(),k=A.azalt(o.v);A.draaiNaar(k.az,k.alt)})()");g.wait_for_timeout(1300);g.tap('#ring') if False else g.touchscreen.tap(195,E(g,"parseInt(getComputedStyle(document.documentElement).getPropertyValue('--my'))"));g.wait_for_timeout(1800);sh(g,'4c_binnenraak');r=E(g,"[__sterren.App.open_()?.id,Smid.s.erv,Avond.heeft('c:'+Avond.zoekDoel().id),Avond.log.zoek.klaar]");ok('   gevonden: ook ervaring, maar geen stempel voor echt gezien',r[0]==id and r[1]>v and not r[2] and r[3],(id,r));g.context.close()
  # ---- 5. een avond waarop bijna niets te zien is
  g=nieuw('2027-06-26T21:45:00Z',save={**VOL,'hm':{'gv':1}});r=None
  for d in range(0,40):
   nu=f'{datetime.date(2028,6,1)+datetime.timedelta(days=d)}T21:45:00Z';g.clock.set_fixed_time(nu);E(g,"Hemel.vergeet()");r=E(g,"[Hemel.vanavond().filter(q=>q.o.b!=='Pluto').map(q=>q.o.b),1]")
   if not r[0] and r[1]:break
  print('     stilste avond boven Wierden:',nu[:10],r);g.context.close();g=nieuw(nu,save={**VOL,'hm':{'gv':1},'be0':1,'be':[{'w':'Europa','z':0,'v':{'zuurstof':3},'kr':100,'e':8}]});E(g,"Opening.nodig=()=>false;metbasis.click()");klaar(g);g.wait_for_timeout(800);E(g,"Basis.g.kaartDicht()");vrij(g,'#bhemel');g.wait_for_timeout(600);sh(g,'5_stil');t=g.inner_text('#binh');ok('stille avond: het paneel legt het uit',re.search('[Gg]een (planeet|wereld)',t) or E(g,"Hemel.vanavond().length>0"),t[:300]);ok('   er is altijd iets om te zoeken en een bestemming',E(g,"!!Avond.zoekDoel()&&!!Avond.bestemming(Avond.dag())&&Hemel.kijkbeurt()"));g.context.close()
  # ---- 6. gebeurtenissen: op de goede dag, en eerlijk over wat je op jouw plek ziet
  for naam,plek,nu,wil,zin in(('Perseiden in Wierden',W,'2026-08-12T22:00:00Z',('zonv','zon'),''),('Perseiden in Wierden, avond erna',W,'2026-08-13T22:00:00Z',('zwerm','per'),'vallende sterren'),('Perseiden in Sydney',S,'2026-08-13T10:00:00Z',('zwerm','per'),'Vanaf jouw plek zie je ze niet'),('Geminiden in Wierden',W,'2026-12-14T20:00:00Z',('zwerm','gem'),'vallende sterren'),('volle maan dichtbij',W,'2026-12-24T20:00:00Z',('super','super'),'dichtbij'),('verduistering in Sydney',S,'2026-03-03T09:00:00Z',('maanv','totaal'),'Kijk dus ook buiten'),('gewone dag',W,'2026-11-05T20:00:00Z',None,'')):
   g=nieuw(nu,plek);r=E(g,"(()=>{const q=Hemel.gebeurtenis();return q&&[q.s,q.k]})()");ok('gebeurtenis: '+naam,(tuple(r) if r else None)==wil,r)
   if naam in('Perseiden in Sydney','volle maan dichtbij','verduistering in Sydney'):
    E(g,"Opening.nodig=()=>false;metbasis.click()");klaar(g);g.wait_for_function("!bkaart.hidden",timeout=30000);t=g.inner_text('#bkaart');sh(g,'6_'+naam.split()[0]+('s' if plek is S else ''));ok('   bericht op je basis klopt voor deze plek',zin in t or zin in g.inner_text('#bkaart h2'),t);g.tap('#bkaart button');g.wait_for_timeout(1500)
    if naam=='volle maan dichtbij':
     n0=E(g,"Smid.heb('kristal')")
     for i in range(5):
      E(g,f"(()=>{{Basis.g.kaartDicht();const q=Hemel.stof().l[{i}];Basis.kijk(q.x,q.z,30)}})()");g.wait_for_timeout(1500);PT=f"(()=>{{const q=Hemel.stof().l[{i}];return Basis.g.punt(q.x,.6,q.z)}})()";xy=E(g,PT)
      # een trage machine doet langer over de camerabeweging: tik pas als het beeld stilstaat, net als een speler
      for _ in range(40):
       g.wait_for_timeout(400);nw=E(g,PT);stil=abs(nw[0]-xy[0])+abs(nw[1]-xy[1])<1;xy=nw
       if stil:break
      if i==1:sh(g,'6_glinster')
      ex=echt(g,xy);wat=E(g,f"(e=>e&&(e.id||e.className||e.tagName)+' '+(e.closest('[data-k]')?.dataset.k||''))(document.elementFromPoint({ex[0]},{ex[1]}))");g.touchscreen.tap(*echt(g,xy));g.wait_for_timeout(500);print('     glinster',i,wat,[round(v) for v in ex],E(g,f"(q=>[q.x,q.z,q.af])(Hemel.stof().l[{i}])"))
     r=E(g,"[Hemel.stof().l.filter(q=>!q.af).length,Smid.heb('kristal'),Hemel.heeft('h_volle')]");ok('   vijf glinsters aangetikt: een kristal en een maanlamp',r[0]==0 and r[1]>n0 and r[2],r)
   if plek is S and wil[0]=='zwerm':ok('   kalender noemt ze in Sydney niet',not E(g,"Kalender.maak().some(k=>k.n==='Perseïden')"))
   g.context.close()
  # ---- 7. dag en nacht op de maan
  g=nieuw('2027-01-08T20:00:00Z',save={**VOL,'hm':{'gv':20826}});r=E(g,"[Hemel.maanzon().dag,1,Hemel.wissel().t-Date.now(),Hemel.kijkLicht()]");ok('maannacht: telescoop dubbel',r[0] is False and r[1]==1 and r[3]==2 and 0<r[2]<15.5*864e5,r)
  if ephem:
   def zon(ms):
    q=eph(W,ms);la,lo,sl,sb=map(math.radians,(7.08,-64.37,q['zonlengte'],q['zonbreed']));return math.degrees(math.asin(math.sin(la)*math.sin(sb)+math.cos(la)*math.cos(sb)*math.cos(sl-lo)))
   t=E(g,"Hemel.wissel().t");ok('   zonsopkomst op je basis klopt met PyEphem (binnen een paar uur)',zon(t-4*36e5)<0<zon(t+4*36e5),(zon(t-4*36e5),zon(t+4*36e5)))
  E(g,"Opening.nodig=()=>false;metbasis.click()");klaar(g);E(g,"Basis.kijk(0,-3,60)");g.wait_for_timeout(1300);sh(g,'7_nacht');l0=E(g,"Smid.s.erv");E(g,"(q=>Basis.kijk(q[0],q[1],34))(BasisWereld.PLAATS.telescoop)");g.wait_for_timeout(1500);g.tap('#bmerk [data-k=telescoop]');g.wait_for_timeout(700);sh(g,'7_telescoop');g.locator('#bdok [data-kijk]').tap();g.wait_for_timeout(600);ok('   blik door de telescoop: ervaring, één keer per avond',E(g,"Smid.s.erv")>l0 and not E(g,"Hemel.kijkbeurt()"));g.context.close()
  # ---- 8. oude opslag: eerder gescande sterren tellen alsnog, niets gaat verloren
  oud={'m':{'ijzer':7,'licht':3},'sch':{'schild':1},'geb':{'kas':1},'vl':4,'kr':50,'mo':[{'k':'lantaarn','x':3,'z':13,'d':0,'c':0}],'bas':2,'les2':9};g=nieuw('2026-11-05T20:00:00Z',save=oud,log={'g':{'c:s:27989':20600,'c:p:Saturn':20601,'w:m:Europa':20602},'av':[20600]});E(g,"Opening.nodig=()=>false;metbasis.click()");klaar(g);g.wait_for_timeout(1000);r=E(g,"[Smid.heb('licht'),Mooi.staat().some(q=>q.k==='lantaarn'),Hemel.heeft('st_Ori'),Hemel.heeft('h_saturnus'),Hemel.stempels(__sterren.obj['p:Saturn'])[0],Hemel.stempels(__sterren.obj['m:Europa'])[1],Smid.heb('ijzer')>=7]");ok('oude save: alles is er nog, en eerdere vondsten tellen mee',r[1:]==[True,True,True,1,1,True] and E(g,"Smid.s.m.licht")==3,r)
  E(g,"Basis.g.kaartDicht();Basis.paneel('boek')");g.wait_for_timeout(500);sh(g,'8_boek');ok('sterrenboek: 88 sterrenbeelden',E(g,"document.querySelectorAll('#binh .hvak button').length")==88);tik(g,'#binh [data-hm="groep:planeet"]');g.wait_for_timeout(300);ok('   en 8 planeten',E(g,"document.querySelectorAll('#binh .hvak button').length")==8);tik(g,'#binh [data-hm="info:p:Saturn"]');g.wait_for_timeout(1500);sh(g,'8_over');ok('   tik opent de uitleg boven je basis',E(g,"document.body.classList.contains('over')&&__sterren.App.open_()?.id==='p:Saturn'"));E(g,"__sterren.App.sluit()");g.wait_for_timeout(600);ok('   sluiten brengt je terug in het boek',E(g,"!document.getElementById('basis').hidden&&Basis.tab==='boek'"));g.context.close()
  # ---- 9. nieuwe speler zonder opslag: de kijker blijft een kijker, en alle uitleg is open
  g=nieuw('2026-12-22T21:30:00Z',save=None);g.tap('#zonder');g.wait_for_timeout(500);E(g,"__sterren.open(__sterren.obj['p:Jupiter'])");g.wait_for_timeout(900);ok('nieuwe speler: geen spelstrook boven de uitleg, wel de knoppen eronder',E(g,"!document.querySelector('.hstrook')&&document.querySelectorAll('.hkaart .hchips button').length===4"));sh(g,'9_nieuw')
  E(g,"info.scrollTop=1e6");g.wait_for_timeout(900);ok('verhaal uitgelezen: stempel',E(g,"Hemel.stempels(__sterren.obj['p:Jupiter'])[2]===1"));g.context.close()
  # ---- 10. Engels
  g=nieuw('2026-12-22T21:30:00Z',save={**VOL,'hm':{'gv':1}},locale='en-GB',init="localStorage.setItem('sterren.taal','en')");en=E(g,"BT.en")
  if en:
   E(g,"Opening.nodig=()=>false;metbasis.click()");klaar(g);g.wait_for_timeout(500);E(g,"Basis.g.kaartDicht()");vrij(g,'#bhemel');g.wait_for_timeout(600);sh(g,'10_en');t=g.inner_text('#binh');ok('Engels: geen Nederlands in het paneel',not re.search(r'\b(de|het|een|jouw|vanavond|buit)\b',t),t[:400])
  mis=E(g,"Object.entries(BT.N).filter(([k,v])=>/^(he[A-Z]|hb|hg|hv_|m_h_)/.test(k)&&(v.length!==2||!v[0]!==!v[1]||/!/.test(v.join('')))).map(q=>q[0])");ok('alle teksten in twee talen, zonder uitroepteken',not mis,mis);g.context.close();b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
