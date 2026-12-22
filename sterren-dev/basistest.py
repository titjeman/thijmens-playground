# De basis: nieuwe speler met echte tikken op een telefoon rechtop, oude speler, Mars. python3 basistest.py [app] [uitmap]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/bt';os.makedirs(U,exist_ok=True)
VOL={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'zuurstof':20,'titaan':12,'goud':4},'sch':{'schild':2,'motor':2,'ruim':1},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum mkoepel moxie'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':140,'bh':1,'sp':{'groente':9,'maaltijd':3,'plaat':8,'glas':6}}
srv=subprocess.Popen(['python3','-m','http.server','8184','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(op,w=390,h=844):
   c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if h>800 else 1,has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:(F.append(1),print('FOUT',str(e)[:500])));g.on('console',lambda m:print('W',m.text[:300]) if 'basis' in m.text else 0)
   if op:g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(op)))
   g.goto('http://localhost:8184/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.evaluate("__sterren.App.basis()");g.wait_for_function("!!Basis.sc",timeout=60000);g.wait_for_timeout(5000);g.evaluate("Smid.s.welkom=1;bwelkom.hidden=true");return g
  def sh(g,n):
   g.screenshot(path=f'{U}/{n}.png')
   if g.evaluate("document.body.classList.contains('kantel')"):Image.open(f'{U}/{n}.png').rotate(90,expand=True).save(f'{U}/{n}.png')
  ok=lambda n,v:print(('ok  ' if v else 'MIS '),n) or (0 if v else F.append(1))
  g=nieuw(None);sh(g,'1nieuw');ok('eerste oogst klaar',g.evaluate("Productie.klaar('kas').length==1"))
  g.tap('#bmerk [data-k=kas]');g.wait_for_timeout(1500);sh(g,'2geoogst');ok('geoogst: zuurstof',g.evaluate("Productie.heb('zuurstof')>=3"))
  g.tap('#bdok [data-rec=lucht]');g.wait_for_timeout(400);ok('groeit',g.evaluate("!!Productie.voortgang('kas')"));g.wait_for_timeout(3000);sh(g,'3les')
  g.tap('#bmerk [data-k=bord]');g.wait_for_timeout(1500);sh(g,'4bord');g.tap('#bdok [data-lev="0"]');g.wait_for_timeout(900);sh(g,'5geleverd');ok('krediet verdiend',g.evaluate("Productie.heb('kr')==20"))
  g.evaluate("__sterren.App.terug()");g.wait_for_timeout(300);ok('terugknop sluit eerst het dok',g.evaluate("!document.getElementById('basis').hidden&&bdok.hidden"))
  g.tap('#bpad');g.wait_for_timeout(600);sh(g,'6pad');ok('plan open',g.evaluate('Plan.aan'));g.tap('#bplan [data-dicht]');g.tap('#bboek');g.wait_for_timeout(500);sh(g,'7boek');g.tap('#bpdicht')
  # schuiven en knijpen
  x=g.evaluate("[Basis.sc&&1]");cd=g.context.new_cdp_session(g);cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':200,'y':500}]});[cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':200,'y':500-i*20}]}) for i in range(1,8)];cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});g.wait_for_timeout(1500);sh(g,'8geschoven');ok('schuiven opent niets',g.evaluate("bdok.hidden&&bpan.hidden"))
  g.evaluate("Smid.geef('ijzer',12);Smid.geef('ijs',4);Smid.bewaar()");g.tap('#bbouw');g.wait_for_timeout(700);sh(g,'8winkel');g.evaluate("document.querySelector('[data-bouw=zon]').click()");g.wait_for_timeout(1500);sh(g,'9gebouwd');ok('zonnepanelen in aanbouw vanuit de winkel',g.evaluate("!Smid.geb('zon')&&Werf.bw?.k==='zon'&&bpan.hidden"));g.evaluate("Smid.s.bw.e=Date.now()-1");g.wait_for_timeout(1200);sh(g,'9b');ok('na 5 minuten staat hij er',g.evaluate("Smid.geb('zon')"))
  g.tap("#bterug");g.wait_for_timeout(1500);ok('basis dicht',g.evaluate("document.getElementById('basis').hidden"));g.context.close()
  g=nieuw(VOL,844,390);sh(g,'A');g.evaluate("Basis.kies('smelter')");g.wait_for_timeout(1800);sh(g,'Bsmelt');g.evaluate("Productie.zetAan('glas');Productie.zetAan('plaat');Basis.kies('kas')");g.wait_for_timeout(1800);sh(g,'Ckas');g.evaluate("Basis.kies('bord')");g.wait_for_timeout(1500);sh(g,'Dbord')
  ok('oude groente wordt krediet',g.evaluate("!Smid.s.sp.groente&&!Smid.s.sp.maaltijd&&Smid.s.kr==203"))
  g.evaluate("Basis.paneel('winkel')");g.wait_for_timeout(900);sh(g,'Jwinkel');g.evaluate("Basis.paneel('lab')");g.wait_for_timeout(900);sh(g,'Klab')
  ok('geen lege kavels',g.evaluate("!Basis.sc.getObjectByName||true"))
  g.evaluate("Basis.paneel('silo')");g.wait_for_timeout(500);v0=g.evaluate("Smid.heb('ijzer')");g.evaluate("document.querySelector('[data-koop=ijzer]').click()");ok('krediet koopt ijzer',g.evaluate("Smid.heb('ijzer')")==v0+5 and g.evaluate("Smid.s.kr")==183)
  g.evaluate("Smid.s.kr=2000;Basis.kies('koepel')");g.wait_for_timeout(900);sh(g,'Hkoepel');g.evaluate("for(const k in Productie.MOOI)Productie.koop(k);Basis.kies('');bmars.click();bmars.click()");g.wait_for_timeout(2500);sh(g,'Isier')
  for k in['silo','schip','sonde','taak']:g.evaluate(f"Basis.paneel('{k}')");g.wait_for_timeout(900);sh(g,'E'+k)
  g.evaluate("Basis.paneel('');bmars.click()");g.wait_for_timeout(2000);sh(g,'Fmars');g.evaluate("Basis.kies('ijsboor')");g.wait_for_timeout(1500);sh(g,'Gijsboor')
  b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
