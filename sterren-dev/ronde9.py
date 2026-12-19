import subprocess,time,datetime
from playwright.sync_api import sync_playwright
exec(open('/home/claude/src/nieuw.py').read().split("P='/home")[0].split('srv=')[0])
srv=subprocess.Popen(['python3','-m','http.server','8142','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def om(n,i,inc,mm,ra,ma,ep): return dict(OBJECT_NAME=n,OBJECT_ID='1998-067A',EPOCH=ep,MEAN_MOTION=mm,ECCENTRICITY=.0005,INCLINATION=inc,RA_OF_ASC_NODE=ra,ARG_OF_PERICENTER=90,MEAN_ANOMALY=ma,EPHEMERIS_TYPE=0,CLASSIFICATION_TYPE='U',NORAD_CAT_ID=i,ELEMENT_SET_NO=999,REV_AT_EPOCH=1,BSTAR=.0001,MEAN_MOTION_DOT=.0001,MEAN_MOTION_DDOT=0)
ep=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000000')
OM=[om('ISS (ZARYA)',25544,51.63,15.49,120,10,ep),om('CSS',48274,41.47,15.6,40,100,ep)]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 def nieuw(klok=None,plek=None):
  c=b.new_context(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
  if klok:g.clock.install(time=klok)
  g.route('**/celestrak.org/**',lambda r:r.fulfill(json=OM,headers={'Access-Control-Allow-Origin':'*'}))
  g.goto('about:blank');g.goto('http://localhost:8142/');(g.clock.run_for(1500) if klok else g.wait_for_timeout(1200));return g
 g=nieuw();W=g.wait_for_timeout;g.tap('#zonder');W(600)
 url=lambda:(g.url[-6:],g.evaluate("[tour,eeuwen,dag].map(e=>e.hidden?0:1).join('')+' hd='+JSON.stringify(history.state)"))
 def menu(k): g.tap('#menuknop');W(500);g.tap(f'[data-m={k}]');W(900)
 menu('tour');print('tour open',url());g.go_back();W(500);print('terug',url())
 menu('tour');g.tap('#tstop');W(600);print('tour stop',url())
 menu('tijd');g.tap('#tmeeuw');W(900);print('eeuw',url());menu('tour');print('eeuw→tour',url());g.tap('#tmeer');W(900);print('meer',url());g.go_back();W(600);print('terug1',url());g.go_back();W(600);print('terug2',url())
 menu('tijd');g.tap('#tmsnel button');W(900);print('maanlanding',url(),g.inner_text('#tipkop')[:60]);g.go_back();W(600);print('terug',url())
 l=g.evaluate("Ruimte.overkomsten().map(v=>[(v.van-Date.now())/864e5,v.top])");print('overkomsten',[(round(a,1),round(h)) for a,h in l][-4:])
 if l: g.evaluate("Ruimte.toon(Ruimte.overkomsten().at(-1))");W(900);print('laatste hoogte',g.evaluate("Ruimte.sats[0].q.alt"))
 g.evaluate("const o=JSON.parse(localStorage['sterren.sat']);o.t-=40*864e5;localStorage['sterren.sat']=JSON.stringify(o)");g.unroute('**/celestrak.org/**');g.reload();W(1500);g.tap('#zonder');W(500);g.tap('#menuknop');W(500);print('oud',g.inner_text('#miss'));g.tap('[data-m=iss]');W(900);print(g.inner_text('#diep')[:120])
 for k in ['2026-12-14T17:00:00Z','2026-12-22T22:00:00Z','2027-09-01T10:00:00Z']:
  g=nieuw(k);print(k,g.evaluate("Kalender.maak().filter(q=>q.kop!='Maan'&&q.kop!='Seizoen').map(q=>q.d.toLocaleString('nl-NL',{timeZone:'Europe/Amsterdam',dateStyle:'short',timeStyle:'short'})+' '+q.n+(q.kop=='Verduistering'?' | '+q.t.slice(0,110):'')).join('\\n  ')"))
 g=nieuw();print(g.evaluate("(()=>{const r={};for(const[n,z]of[['Orioniden',4],['Leoniden',4],['Quadrantiden',4]]){const q=Kalender.maak().find(q=>q.n==n);r[n]=[q.d.toString().slice(0,21)]}return JSON.stringify(r)})()"))
srv.kill()
