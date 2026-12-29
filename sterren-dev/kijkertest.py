# De kijker klopt voor iedereen: plek, sterren, kompas, zoeken, dag en nacht, rood licht, plat, oude opslag.
# Vergelijkt met PyEphem (los van Astronomy Engine). pip install ephem. python3 kijkertest.py [app] [uitmap]
import subprocess,time,sys,os,math,json,datetime,re
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/kijker';os.makedirs(U,exist_ok=True)
try:import ephem
except ImportError:ephem=None;print('LET OP: ephem ontbreekt, de vergelijking van de sterren wordt overgeslagen')
P='8184';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
STAD={'Sydney':(-33.8688,151.2093,'Australia/Sydney'),'New York':(40.7128,-74.0060,'America/New_York'),'Wierden':(52.3592,6.5933,'Europe/Amsterdam')}
OBJ={'Jupiter':'p:Jupiter','Sirius':'s:32349','Betelgeuze (Orion)':'s:27989','Rigel (Orion)':'s:24436'}
def eph(lat,lon,ms):
 o=ephem.Observer();o.lat,o.lon=str(lat),str(lon);o.elevation=10;o.pressure=0;o.date=ephem.Date(datetime.datetime(1970,1,1)+datetime.timedelta(milliseconds=ms));r={}
 for n,b in(('Jupiter',ephem.Jupiter()),('Sirius',ephem.star('Sirius')),('Betelgeuze (Orion)',ephem.star('Betelgeuse')),('Rigel (Orion)',ephem.star('Rigel'))):b.compute(o);r[n]=(math.degrees(b.az),math.degrees(b.alt))
 return r
def boog(a,b):
 a1,h1,a2,h2=map(math.radians,(*a,*b));return math.degrees(math.acos(max(-1,min(1,math.sin(h1)*math.sin(h2)+math.cos(h1)*math.cos(h2)*math.cos(a1-a2)))))
STAND="([u,o])=>{const A=__sterren.App;A.zetTijd(u);const r={ms:+A.nu()};for(const k in o){const q=A.azalt(A.obj[o[k]].v);r[k]=[q.az,q.alt]}return r}"
def vergelijk(g,naam,lat,lon,wat):
 if not ephem:return
 erg=0
 for u in(0,7.5,24*91,24*200+5):
  r=g.evaluate(STAND,[u,OBJ]);e=eph(lat,lon,r['ms'])
  for k in OBJ:
   d=boog(r[k],e[k]);erg=max(erg,d)
   if u==0:print(f"      {naam:9} {k:19} app az {r[k][0]:6.1f} h {r[k][1]:6.1f}   ephem az {e[k][0]:6.1f} h {e[k][1]:6.1f}   verschil {d:.3f}°")
 ok(f'{naam}, {wat}: Jupiter, Sirius en Orion binnen 1 graad (4 tijdstippen)',erg<1,f'grootste verschil {erg:.3f}°');g.evaluate("__sterren.App.zetTijd(0)")
def wacht(g,js):
 # hooguit 15 tellen langer op een trage machine; komt het niet, dan zegt de test daarna gewoon MIS
 try:g.wait_for_function(js,timeout=15000)
 except Exception:pass
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--use-fake-device-for-media-stream'])
  def nieuw(tz='Europe/Amsterdam',w=390,h=844,init='',nu=None,**k):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,timezone_id=tz,locale='nl-NL',service_workers='block',**k);g=c.new_page();g.set_default_timeout(20000)
   if nu:g.clock.install(time=nu)
   g.route(re.compile('celestrak|wheretheiss'),lambda r:r.abort())
   if init:g.add_init_script(init)
   g.on('pageerror',lambda e:(F.append('fout '+str(e)[:80]),print('FOUT',str(e)[:500])));g.goto(f'http://localhost:{P}/');g.wait_for_function("!!window.__sterren");g.wait_for_function("typeof Meet!=='undefined'");g.wait_for_timeout(700);return c,g
  bron="__sterren.plek"
  # 1. met en zonder toestemming
  for n,(la,lo,tz) in STAD.items():
   c,g=nieuw(tz,permissions=['geolocation'],geolocation={'latitude':la,'longitude':lo});g.tap('#zonder');g.wait_for_function("__sterren.plek.bron==='gps'");pl=g.evaluate(bron)
   ok(f'{n}: met toestemming de plek van de telefoon',abs(pl['lat']-la)<.001 and abs(pl['lon']-lo)<.001,g.inner_text('#plekknop').replace('\n',' '));ok('  en geen vraag vooraf als het al mag',not g.evaluate("!!document.querySelector('.vel.open')"));vergelijk(g,n,la,lo,'met toestemming');c.close()
   c,g=nieuw(tz);g.wait_for_timeout(200);start=g.inner_text('#stplek');g.tap('#zonder');g.wait_for_timeout(700);ok(f'{n}: Ontdek begint zonder vraag',not g.evaluate("!!document.querySelector('.vel.open')"));g.tap('#plekknop');g.wait_for_function("plekv.classList.contains('open')");pl=g.evaluate(bron);ok(f'{n}: zonder toestemming geschat uit de tijdzone',pl['bron']=='zone' and math.hypot(pl['lat']-la,pl['lon']-lo)<2.5,start);g.tap('#gps');g.wait_for_function("/Kies een stad/.test(pluit.textContent)")
   if n=='Wierden':
    r=g.evaluate(STAND,[0,OBJ]);
    if ephem:e=eph(la,lo,r['ms']);print('      alleen geschat (Amsterdam), echt in Wierden: hooguit',round(max(boog(r[k],e[k]) for k in OBJ),2),'graad ernaast')
   g.fill('#stadq',n);g.tap('#steden button');g.wait_for_timeout(500);ok('  stad gekozen uit de lijst',n in g.inner_text('#plekknop') and g.evaluate(bron)['bron']=='stad');q=g.evaluate(bron);vergelijk(g,n,la,lo,'zonder toestemming, stad gekozen')
   g.reload();g.wait_for_timeout(1200);ok('  en die blijft bewaard',n in g.inner_text('#stplek'));c.close()
  # 2. verkeerde tijdzone: tijden horen bij de gekozen plek
  c,g=nieuw(nu='2026-12-22T11:00:00Z');r=g.evaluate("""()=>{const A=__sterren.App,s=Plek.lijst.find(s=>s.n==='Sydney');A.zetPlek(Plek.uitStad(s));const v=__sterren.avondT();return{tz:Plek.tz,u:Plek.wand(v),kal:Kalender.maak().map(k=>k.n+' '+k.d.toISOString().slice(0,7)).filter(x=>/ste dag|Begin/.test(x))}}""");ok('Sydney gekozen in Nederland: avond is avond in Sydney',r['tz']=='Australia/Sydney' and r['u']['u'] in(21,22),r['u']);ok('seizoenen zijn omgedraaid op het zuidelijk halfrond',any('Langste dag 2027-12' in k for k in r['kal']) or any('Kortste dag 2027-06' in k for k in r['kal']),r['kal'])
  ok('oude en nieuwe namen van tijdzones',g.evaluate("""['Asia/Calcutta','Asia/Kolkata','Europe/Kiev','Pacific/Auckland','America/Argentina/Buenos_Aires','Asia/Ho_Chi_Minh','Europe/Amsterdam','America/Sao_Paulo'].map(z=>Plek.uitZone(z).naam).join()""")=='Calcutta,Calcutta,Kiev,Auckland,Buenos Aires,Ho Chi Minh City,Amsterdam,São Paulo', "" );c.close()
  # 3. oude opslag
  for oud,wil in(({'lat':52.36,'lon':6.59,'naam':'Locatie van je telefoon'},'gps'),({'lat':10,'lon':20,'naam':'Zelf ingevuld'},'zelf'),({'lat':52.09,'lon':5.12,'naam':'Utrecht (standaard)'},'zone')):
   c,g=nieuw(init="if(!localStorage.getItem('sterren.plek'))localStorage.setItem('sterren.plek',%s)"%json.dumps(json.dumps(oud)));q=g.evaluate(bron);ok('oude opslag: '+oud['naam'],q['bron']==wil,g.inner_text('#stplek'));c.close()
  # 4. steden: coördinaten tegen de tijdzone en een bekende steekproef
  c,g=nieuw(nu='2026-12-22T11:00:00Z');r=g.evaluate("""()=>{const B={Londen:[51.5074,-.1278],'New York':[40.7128,-74.006],Tokio:[35.6762,139.6503],Kaapstad:[-33.9249,18.4241],'Buenos Aires':[-34.6037,-58.3816],Reykjavik:[64.1466,-21.9426],Nairobi:[-1.2921,36.8219],Honolulu:[21.3069,-157.8583],Paramaribo:[5.852,-55.2038],Brussel:[50.8503,4.3517],Enschede:[52.2215,6.8937],Wellington:[-41.2865,174.7762],Moskou:[55.7558,37.6173],Quito:[-.1807,-78.4678],Willemstad:[12.1091,-68.9316]};
   const mis=[];for(const n in B){const s=Plek.lijst.find(s=>s.n===n);if(!s||Plek.km(s,{lat:B[n][0],lon:B[n][1]})>15)mis.push(n)}
   const scheef=Plek.lijst.filter(s=>{const f=new Intl.DateTimeFormat('en-US',{timeZone:s.tz,timeZoneName:'longOffset'}).formatToParts(new Date(Date.UTC(2026,0,15))).find(q=>q.type==='timeZoneName').value,m=/([+-])(\\d+):?(\\d+)?/.exec(f),u=m?(m[1]==='-'?-1:1)*(+m[2]+(+m[3]||0)/60):0;let d=Math.abs(s.lon-u*15)%360;d=Math.min(d,360-d);return d>50}).map(s=>s.n);
   return{n:Plek.lijst.length,mis,scheef,dubbel:Plek.lijst.length-new Set(Plek.lijst.map(s=>s.n+s.l)).size}}""");ok('steden: 15 bekende plaatsen binnen 15 km',not r['mis'],r);ok('steden: lengtegraad past bij de tijdzone',len(r['scheef'])==0,r['scheef'][:5]);ok('steden: ruim 500, geen dubbele',r['n']>=500 and r['dubbel']==0,r['n'])
  ok('stad met typefout',g.evaluate("Plek.zoek('Amstredam')[0]?.n")=='Amsterdam');ok('zoeken op land',g.evaluate("Plek.zoek('Suriname')[0]?.n")=='Paramaribo')
  # 5. beginscherm
  r=g.inner_text('#stvan');ok('beginscherm zegt wat er vanavond is',r.startswith('Vanavond: ') and 'vanaf' in r,r);g.wait_for_timeout(300);g.screenshot(path=U+'/start.png')
  # 6. overdag: keuze
  g.tap('#zonder');g.wait_for_timeout(700);t=g.inner_text('#tipkop');ok('overdag: keuze Nu of vanavond 21:00',re.search(r'Zo ziet het er vanavond om 21:00 uit',t) and 'Nu' in t,t.replace('\n',' | '))
  def lucht():
   g.screenshot(path=U+'/_l.png');i=Image.open(U+'/_l.png').convert('RGB');return i.getpixel((5,300))
  n1=lucht();g.tap('#tipkop [data-d=nu]');g.wait_for_timeout(400);n2=lucht();ok('nu is de lucht blauw, vanavond donker',n2[2]>110 and n1[2]<70,(n1,n2));g.screenshot(path=U+'/dag.png');g.tap('#tipkop [data-d=avond]');g.wait_for_timeout(300)
  # tip
  g.wait_for_timeout(700);ok('tip verschijnt één keer',not g.evaluate("tipje.hidden"),g.inner_text('#tipje').replace('\n',' '));
  # melding nooit over een knop
  def over():return g.evaluate("""()=>{const m=melding.getBoundingClientRect();if(melding.hidden)return'verborgen';return[...document.querySelectorAll('button,a,input')].filter(b=>{const r=b.getBoundingClientRect();if(!r.width||getComputedStyle(b).visibility==='hidden')return 0;const x=Math.max(m.left,r.left),X=Math.min(m.right,r.right),y=Math.max(m.top,r.top),Y=Math.min(m.bottom,r.bottom);if(X-x<=1||Y-y<=1)return 0;const e=document.elementsFromPoint((x+X)/2,(y+Y)/2).filter(e=>e.id!=='melding');return e[0]===b||b.contains(e[0])}).map(b=>b.id||b.textContent)}""")
  L='Venus staat nu onder de horizon. Komt op om 05:12 (morgen). Kijk dan laag in het zuidoosten, vlak voor de zon opkomt.'
  for maat in((390,844),(375,667),(844,390)):
   g.set_viewport_size({'width':maat[0],'height':maat[1]});g.wait_for_timeout(250);g.evaluate("t=>__sterren.App.meld(t)",L);g.wait_for_timeout(300);g.wait_for_function("!melding.getAnimations().length",timeout=4000);ov=over();ok(f'melding bedekt geen knop {maat}',ov==[],ov)
   for v in("__sterren.open(__sterren.obj['b:Ori'])","zoek.click()","menuknop.click()"):
    g.evaluate(v);g.wait_for_timeout(450);g.evaluate("t=>__sterren.App.meld(t)",L);g.wait_for_timeout(450);ok('   ook niet bij '+v[:22],over()==[],over());g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(300)
  g.set_viewport_size({'width':390,'height':844})
  # 7. zoeken
  g.tap('#zoek');W={'noorderlicht':'Noorderlicht','vallende sterren':'Vallende sterren','jupitr':'Jupiter','jupiter':'Jupiter','satrunus':'Saturnus','iss':'Ruimtestation ISS','ruimtestaton':'Ruimtestation ISS','melkweg':'Melkweg','oroin':'Orion','andromda':'Andromeda','betelgeuse':'Betelgeuze','maansverduistering':'Maansverduistering','komeet':'Kometen','aurora':'Noorderlicht','steelpan':'Grote Beer','ufo':'Een lichtje dat beweegt'}
  for q,w in W.items():
   g.fill('#q',q);t=g.evaluate("[...document.querySelectorAll('#rijen button div')].slice(0,4).map(d=>d.firstChild.textContent)");ok(f'zoeken: {q}',w in t,t[:4])
  g.fill('#q','qzxwvk');ok('zoeken: onzin geeft uitleg','Niets gevonden' in g.inner_text('#rijen'));g.fill('#q','iss');g.tap('#rijen button');g.wait_for_timeout(900);t=g.inner_text('#info');ok('ISS zonder verbinding: pagina met laatste ophaaltijd','Ruimtestation ISS' in t and 'Nog nooit opgehaald' in t);g.screenshot(path=U+'/iss.png');g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(300)
  g.tap('#zoek');g.wait_for_timeout(900);g.fill('#q','vallende sterren');g.wait_for_timeout(300);g.tap('#rijen button');g.wait_for_timeout(1500);wacht(g,"kalender.classList.contains('open')&&!!document.querySelector('#kalin .hier')&&(r=>r.top>0&&r.bottom<innerHeight+40)(document.querySelector('#kalin .hier').getBoundingClientRect())");ok('vallende sterren opent de kalender op de goede plek',g.evaluate("kalender.classList.contains('open')&&!!document.querySelector('#kalin .hier')&&(r=>r.top>0&&r.bottom<innerHeight+40)(document.querySelector('#kalin .hier').getBoundingClientRect())"));g.screenshot(path=U+'/zwerm.png');g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(300)
  for q in('noorderlicht','melkweg','ufo','komeet'):
   wacht(g,"!document.querySelector('.vel.open')");g.wait_for_timeout(300);g.tap('#zoek');wacht(g,"document.querySelector('.vel.open')?.id==='lijst'");g.wait_for_timeout(700);g.fill('#q',q);g.wait_for_timeout(300);g.tap('#rijen button[data-o]');g.wait_for_timeout(450);wacht(g,"ondv.classList.contains('open')");t=g.inner_text('#ondin');op_=g.evaluate("ondv.classList.contains('open')");fout_=re.findall(r'.{0,20}(?:\{|undefined|\b[a-z]{2}K?\d\b).{0,20}',t);ok('pagina '+q,op_ and len(t)>250 and not fout_,'' if op_ and len(t)>250 and not fout_ else [op_,len(t),fout_[:3],g.evaluate("document.querySelector('.vel.open')?.id")]);g.screenshot(path=f'{U}/o_{q}.png');g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(300)
  # sluiten en in dezelfde tel iets anders openen: 'terug' sluit dan alleen dat, en gooit je niet uit het spel
  g.evaluate("""async()=>{const o=q=>{document.getElementById('zoek').click();const i=document.getElementById('q');i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#rijen button[data-o]').click()};window.blijf=1;o('noorderlicht');await new Promise(r=>setTimeout(r,1200));__sterren.App.sluit();o('melkweg')}""");g.wait_for_timeout(1500);n=g.evaluate("ondv.classList.contains('open')");g.evaluate("setTimeout(()=>history.back(),50)");g.wait_for_timeout(1800);g.wait_for_load_state()
  try:r=g.evaluate("window.blijf===1&&!document.querySelector('.vel.open')")
  except Exception as e:r=str(e)[:80]
  ok('snel sluiten en openen: terug blijft in het spel',n and r is True,[n,r])
  # 8. sterrenbeelden
  r=g.evaluate("""()=>{const A=__sterren.App,uit=[];for(const b of A.beelden){A.open(b);uit.push({k:b.k,kort:document.querySelector('#tekst .kort').textContent,her:document.querySelector('#tekst .herken')?.textContent||'',feit:Object.fromEntries([...document.querySelectorAll('#tekst dl>div')].map(d=>[d.children[0].textContent,d.children[1].textContent])),m:__sterren.maandNr(b),v:b.v,la:b.la})}A.sluit();return uit}""")
  ok('alle 88 beelden: verhaal, herkenning, beste maand, helderste ster',len(r)==88 and all(len(x['kort'])>40 and len(x['her'])>30 and x['feit'].get('Beste maand') and x['feit'].get('Helderste ster') and not re.search('geen heldere|HIP',x['feit']['Helderste ster']) and 'officieel sterrenbeeld' not in x['kort'] for x in r),[x['k'] for x in r if not x['her'] or re.search('geen heldere|HIP',x['feit'].get('Helderste ster','geen heldere'))]);ok('geen twee dezelfde teksten',len({x['kort'] for x in r})==88)
  if ephem: # los nagerekend: op de 15e van die maand om 21 uur plaatselijke zonnetijd hoort het beeld binnen anderhalf uur van het zuiden te staan
   s=[]
   for x in r:
    o=ephem.Observer();o.lon='0';o.date=ephem.Date((2027,x['m']+1,15,21,0,0));ra=math.degrees(math.atan2(x['v'][1],x['v'][0]))%360;h=(math.degrees(o.sidereal_time())-ra+180)%360-180
    if abs(h)>17.5:s.append((x['k'],round(h/15,1)))
   ok('beste maand klopt met de sterrentijd van ephem',not s,s)
  g.evaluate("__sterren.open(__sterren.obj['b:Cyg'])");g.wait_for_timeout(500);g.screenshot(path=U+'/beeld.png')
  # 9. rood licht over alles, en donkerder
  def rood(n):
   g.screenshot(path=f'{U}/{n}.png');i=Image.open(f'{U}/{n}.png').convert('RGB');px=i.getextrema();ok('rood licht: '+n,px[1][1]<30 and px[2][1]<14 and 60<px[0][1]<=190,px)
  g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(300);g.tap('#menuknop');g.wait_for_timeout(400);g.tap('#menu [data-m=rood]');g.wait_for_timeout(200);rood('rood_menu');g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(400);rood('rood_hemel');g.evaluate("__sterren.open(__sterren.obj['p:Jupiter'])");g.wait_for_timeout(2500);rood('rood_info');g.evaluate("__sterren.App.sluit();__sterren.App.reis(__sterren.obj['p:Mars'],{})");g.wait_for_timeout(2500);rood('rood_reis');g.reload();g.wait_for_timeout(1500);rood('rood_start');c.close()
  # 10. kompas: gesimuleerde telefoon in Sydney en Wierden, rechtop gericht op het magnetische noorden
  for n,afw in(('Sydney',12.8),('Wierden',3.3),('New York',-12.5)):
   la,lo,tz=STAD[n];c,g=nieuw(tz,permissions=['geolocation','camera'],geolocation={'latitude':la,'longitude':lo},init="delete DeviceOrientationEvent.requestPermission;self.__a=0;self.__b=100;setInterval(()=>dispatchEvent(new DeviceOrientationEvent('deviceorientationabsolute',{alpha:__a,beta:__b,gamma:0,absolute:true})),40)")
   g.tap('#metcam');g.wait_for_function("__sterren.mode==='ar'&&__sterren.plek.bron==='gps'");g.wait_for_timeout(2500);k=g.evaluate("__sterren.App.kijk()");ok(f'{n}: camera kijkt naar het echte noorden, met {afw}° afwijking',abs(((k['az']-afw+180)%360)-180)<.6 and abs(k['alt']-10)<.6,k);ok('  kompas zegt eerlijk dat het niet zeker is',g.inner_text('#kompasknop').strip()=='Kompas matig')
   if n=='Sydney':
    g.screenshot(path=U+'/ar.png');g.tap('#kompasknop');g.wait_for_timeout(500);g.screenshot(path=U+'/kompas.png');ok('  uitleg met een acht','acht' in g.inner_text('#kpin'));g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(300)
    # kompas zit er 25 graden naast; zet een heldere ster in de ring
    r=g.evaluate("""()=>{const A=__sterren.App;for(const i of['s:32349','s:24436','s:30438','s:7588','s:71683','s:80763','s:91262','s:113368','s:102098','p:Jupiter']){const k=A.azalt(A.obj[i].v);if(k.alt>15&&k.alt<75)return[i,k.az,k.alt]}}""")
    if r:
     g.evaluate("([a,h,d])=>{__a=(360-(a-d-25)+720)%360;__b=90+h}",[r[1],r[2],afw]);g.wait_for_timeout(2500);voor=g.evaluate("i=>{const A=__sterren.App;return A.hoek(A.F(),A.obj[i].v)}",r[0]);g.evaluate("kompasknop.click()");g.wait_for_timeout(400);kn=g.query_selector(f'#kpin [data-i="{r[0]}"]')
     if kn:
      kn.tap();g.wait_for_timeout(400);g.screenshot(path=U+'/uitlijnen.png');g.tap('#lijnklaar');g.wait_for_timeout(900);na=g.evaluate("i=>{const A=__sterren.App;return A.hoek(A.F(),A.obj[i].v)}",r[0]);ok(f'  uitlijnen op {r[0]}: van {voor:.0f}° naar {na:.1f}° ernaast',voor>3 and na<1);ok('  daarna kompas goed',g.inner_text('#kompasknop').strip()=='Kompas goed')
     else:print('      (overdag: geen ster om op uit te lijnen, die stap overgeslagen)')
   c.close()
  c,g=nieuw(permissions=['camera'],init="delete DeviceOrientationEvent.requestPermission;setInterval(()=>dispatchEvent(new DeviceOrientationEvent('deviceorientationabsolute',{alpha:0,beta:100,gamma:0,absolute:true})),40)");g.tap('#metcam');g.wait_for_function("__sterren.mode==='ar'&&plekv.classList.contains('open')");ok('camera zonder locatie: vraagt om een stad','Kies een stad' in g.inner_text('#plekv'));c.close()
  # 11. plat
  c,g=nieuw(w=844,h=390,nu='2026-12-22T19:30:00Z');g.screenshot(path=U+'/plat_start.png');ok('plat: alles van het beginscherm in beeld',g.evaluate("[...document.querySelectorAll('#start button,#start h1')].every(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1})"));g.tap('#zonder');g.wait_for_timeout(2000);g.screenshot(path=U+'/plat.png');ok('plat: tips, zoeken, scan en camera in beeld',g.evaluate("[...document.querySelectorAll('#tips button:first-child,.knop button,#plekknop,#menuknop')].every(e=>{const r=e.getBoundingClientRect();return r.width>40&&r.top>=0&&r.bottom<=innerHeight+1&&r.right<=innerWidth})"));g.evaluate("__sterren.open(__sterren.obj['p:Jupiter'])");g.wait_for_timeout(2500);g.screenshot(path=U+'/plat_info.png');ok('plat: beeld links, tekst rechts',g.evaluate("(()=>{const a=beeld.getBoundingClientRect(),b=document.querySelector('#tekst h2').getBoundingClientRect();return a.right<=b.left&&b.top<150})()"));g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(300);g.evaluate("Tour.start()");g.wait_for_timeout(1500);g.screenshot(path=U+'/plat_tour.png');c.close()
  # 12. bijzondere plekken: poolnacht en middernachtzon, en elke tekst in het Engels
  for t,la,lo,nu in(('Spitsbergen, poolnacht',78.2,15.6,'2026-12-22T12:00:00Z'),('Tromsø, middernachtzon',69.65,18.96,'2026-06-21T12:00:00Z'),('Amsterdam, juni',52.4,4.9,'2026-06-21T12:00:00Z'),('Sydney, avond',-33.9,151.2,'2026-12-22T11:30:00Z'),('Wierden, 4 uur ’s nachts',52.36,6.6,'2026-12-22T03:00:00Z')):
   c,g=nieuw(nu=nu);r=g.evaluate("([a,o])=>{__sterren.App.zetPlek(Plek.uitGetal(a,o));return Avond.regel()+' | '+Plek.wand(__sterren.avondT()).u+' uur'}",[la,lo]);ok('randgeval '+t,not re.search('undefined|NaN|Invalid|\\{',r) and len(r)>20,r);c.close()
  c,g=nieuw(init="localStorage.setItem('sterren.taal','en')",nu='2026-12-22T19:30:00Z');ok('Engels: beginscherm',g.inner_text('#zonder b')=='Explore' and g.inner_text('#stvan').startswith(('Tonight','Visible')),g.inner_text('#stvan'));ok('elke tekst heeft twee talen',g.evaluate("Object.entries(BT.N).filter(([k,v])=>k!=='wtNl'&&(!Array.isArray(v)||v.length<2||!v[0]!==!v[1])).length")==0);ok('Engels: beeld',g.evaluate("BEELDTEKST.Lep[0]").startswith('The hare'));c.close();b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
