# De basis met echte tikken en vegen: eerste keer (oogsten, planten, leveren, robot, naar de maan), daarna een speler die al alles heeft, rechtop en plat.
# python3 basistest.py [app] [uitmap]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/bt';os.makedirs(U,exist_ok=True)
# een oude opslag, van voor de niveaus: alles gebouwd, oude versieringen, Marskoepel
VOL={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'zuurstof':20,'titaan':12,'goud':4},'sch':{'schild':2,'motor':2,'ruim':1},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum mkoepel moxie'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':140,'bh':1,'de':{'kei':1,'boom':1},'nv':{'koepel':3,'kas':2,'smelter':3},'sp':{'groente':9,'maaltijd':3,'plaat':8,'glas':6},'pr':{'kas':[{'r':'lucht','b':1,'e':2},{'r':'kool','b':2,'e':3}],'smelter':[{'r':'plaat','b':1,'e':2}]}}
srv=subprocess.Popen(['python3','-m','http.server','8184','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(op,w=390,h=844):
   c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append(1),print('FOUT',(e.stack or str(e))[:500])));g.on('console',lambda m:(F.append(1),print('W',m.text[:300])) if m.type=='warning' and any(k in m.text for k in('basis','plaatje','vitrine','omgeving')) else 0)
   if op:g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(op)))
   g.goto('http://localhost:8184/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Opening.nodig=()=>false;metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(1500);return g
  sh=lambda g,n:g.screenshot(path=f'{U}/{n}.png')
  ok=lambda n,v,x='':print(('ok  ' if v else 'MIS '),n,x if not v else '',flush=True) or (0 if v else F.append(1))
  def veeg(g,pt):
   cd=g.context.new_cdp_session(g);cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':pt[0][0],'y':pt[0][1]}]})
   for a,z in zip(pt,pt[1:]):
    for i in range(1,9):cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':a[0]+(z[0]-a[0])*i/8,'y':a[1]+(z[1]-a[1])*i/8}]})
   cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});g.wait_for_timeout(300)
  bed=lambda g,i:g.evaluate(f"Basis.bedPunt({i}).slice(0,2)")
  mid=lambda g,s:g.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",s)
  # ---- 1. nieuwe speler, rechtop
  g=nieuw(None);t0=time.time();sh(g,'1nieuw');ok('blijft rechtop',g.evaluate("!document.body.classList.contains('kantel')&&innerWidth<innerHeight"));ok('drie bedden klaar en een vinger',g.evaluate("Productie.klaar('kas').length===3&&!bvinger.hidden"));ok('geen leeswerk: geen kaart of bericht',g.evaluate("bkaart.hidden&&bzeg.hidden&&bdok.hidden"))
  veeg(g,[bed(g,0),bed(g,1),bed(g,2)]);ok('vegen oogst alle drie',g.evaluate("Productie.klaar('kas').length===0&&Productie.heb('zuurstof')>=6"),g.evaluate("JSON.stringify([Smid.s.bed,Smid.s.m])"));g.wait_for_timeout(1300);sh(g,'2geoogst');ok('de plantjes komen vanzelf in beeld',g.evaluate("Basis.gekozen==='kas'"))
  g.wait_for_timeout(700);k=mid(g,'#bdok [data-rec]');veeg(g,[k,[k[0]+10,k[1]-60],bed(g,0),bed(g,1),bed(g,2)]);ok('slepen plant alle bedden',g.evaluate("Productie.rij('kas').length")==3);sh(g,'3geplant')
  g.wait_for_function("Basis.gekozen===''&&!!document.querySelector('#bmerk [data-k=bord]')&&document.querySelector('#bmerk [data-k=bord]').style.visibility!=='hidden'");g.wait_for_timeout(1200);sh(g,'4bord');g.tap('#bmerk [data-k=bord]');g.wait_for_timeout(700);sh(g,'5bestelling');g.tap('#bdok [data-lev]:not(:disabled)');g.wait_for_timeout(1100);sh(g,'6niveau')
  ok('geleverd: krediet en niveau 2',g.evaluate("Productie.heb('kr')>=20&&Niveau.nu()===2&&!bkaart.hidden"));print('     drie beloningen na',round(time.time()-t0),'tellen (met wachttijden van de test)');ok('drie beloningen binnen 60 tellen',time.time()-t0<60)
  g.tap('#bkaart [data-ok]');g.wait_for_timeout(500);g.tap('#bkaart [data-n=Bolt]');g.tap('#bkaart [data-ok]');g.wait_for_timeout(500);sh(g,'7robot');ok('robot heeft een naam',g.evaluate("Smid.s.robotn==='Bolt'&&!!BasisWereld.robot"));ok('nu wijst de vinger naar Op pad',g.evaluate("Smid.s.les2===4&&!bvinger.hidden"))
  # een bericht mag nooit over de knoppen of tellers vallen
  ok('bericht staat vrij van knoppen en tellers',g.evaluate("(()=>{const r=bzeg.getBoundingClientRect();if(bzeg.hidden)return false;return[...document.querySelectorAll('#bbar button,#bhud button,#bhoek button')].every(e=>{const q=e.getBoundingClientRect();return q.right<=r.left||q.left>=r.right||q.bottom<=r.top||q.top>=r.bottom})})()"))
  g.tap('#bpad');g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v");ok('eerste tocht is de maan, en die ligt horizontaal',g.evaluate("Veld.v.p.wereld==='Moon'&&document.body.classList.contains('kantel')"));g.evaluate("(()=>{const s=Veld.v;s.ruim={ijzer:14,ijs:6,silicium:4};s.x=0;s.z=6;Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(3200);ok('terug op de basis, weer rechtop',g.evaluate("!document.getElementById('basis').hidden&&veld.hidden&&!document.body.classList.contains('kantel')"));ok('de landing gaf ervaring',g.evaluate("(Smid.s.ervb.land||0)>0"));sh(g,'8thuis')
  g.context.close()
  # ---- 2. iemand met een oude opslag, rechtop
  g=nieuw(VOL);sh(g,'A');r=g.evaluate("({n:Niveau.nu(),q:Niveau.volgende(),b:Productie.rij('kas').length,mo:Smid.s.mo.map(o=>o.k).sort().join(),mars:Smid.geb('mkoepel')&&Smid.ruimte()===150,kr:Productie.heb('kr'),mt:Productie.heb('maaltijd'),silo:Productie.cap()>=Productie.inhoud(),les:Smid.s.les2,w:Productie.wachtend()})");ok('oude opslag: passend niveau, geen stapel feestjes',14<=r['n']<=20 and not r['q'],r);ok('oude kas wordt bedden',r['b']==2,r);ok('oude versieringen staan er nog en zijn te verplaatsen',r['mo']=='boom,kei',r);ok('Marskoepel weg uit beeld, voordeel blijft',r['mars'] and g.evaluate("!Object.keys(BasisWereld.bouw).some(k=>k.startsWith('m')&&k!=='museum')"),r);ok('groente wordt krediet, maaltijden blijven',r['kr']==167 and r['mt']==3,r);ok('silo past, geen uitleg van de eerste keer',r['silo'] and r['les']==9 and not r['w'],r)
  g.evaluate("Basis.kies('kas')");g.wait_for_timeout(900);sh(g,'Akas');g.evaluate("Basis.kies('')");g.evaluate("Basis.kies('smelter')");g.wait_for_timeout(900);ok('smelterij met spullen klaar: eerst binnenhalen',g.evaluate("Productie.klaar('smelter').length===0&&Productie.heb('plaat')===10"));g.evaluate("Basis.kies('smelter')");g.wait_for_timeout(700);sh(g,'Asmelt');g.tap('#bdok [data-rec=plaat]');g.wait_for_timeout(300);ok('platen lopen',g.evaluate("Productie.voortgang('smelter')?.r==='plaat'"));g.tap('#bdok [data-dicht]')
  # schuiven opent niets
  veeg(g,[[200,520],[200,380]]);g.wait_for_timeout(700);ok('schuiven opent niets',g.evaluate("bdok.hidden&&bpan.hidden"))
  # versieren: kiezen, slepen, neerzetten, kleuren, opbergen
  g.evaluate("Smid.s.kr=3000");g.tap('#bsierk');g.wait_for_timeout(1500);sh(g,'Bsier');g.tap('#bsier [data-m=plantenbak]');g.wait_for_timeout(700);a=g.evaluate("[Basis.V.q.x,Basis.V.q.z]");pt=g.evaluate("(()=>{const v=new (BasisWereld.sc.children[0].position.constructor)(Basis.V.q.x,0,Basis.V.q.z).project(Basis.cam);return[(v.x*.5+.5)*innerWidth,(-v.y*.5+.5)*innerHeight]})()");veeg(g,[pt,[pt[0]+50,pt[1]+30]]);z=g.evaluate("[Basis.V.q.x,Basis.V.q.z]");ok('slepen verplaatst',a!=z,(a,z,pt));g.tap('#bsier [data-c="3"]');g.tap('#bsier [data-s=draai]');g.wait_for_timeout(300);sh(g,'Bsleep')
  if not g.evaluate("Mooi.past(Basis.V.q.k,Basis.V.q.x,Basis.V.q.z)"):g.evaluate("(()=>{const p=Mooi.plek('plantenbak',0,6);Object.assign(Basis.V.q,{x:p[0],z:p[1]})})()");g.tap('#bsier [data-s=draai]')
  kr=g.evaluate("Smid.s.kr");n=g.evaluate("Mooi.staat().length");g.evaluate("document.querySelector('#bsier [data-s=zet]').disabled=false");g.tap('#bsier [data-s=zet]');g.wait_for_timeout(500);ok('neergezet en betaald',g.evaluate("Mooi.staat().length")==n+1 and g.evaluate("Smid.s.kr")==kr-50 and g.evaluate("Mooi.staat().at(-1).c")==3);g.evaluate("Basis.pakVast('plantenbak',Mooi.staat().at(-1))");g.wait_for_timeout(300);g.tap('#bsier [data-s=stop]');ok('opbergen kost niets',g.evaluate("Smid.s.mb.plantenbak")==1 and g.evaluate("Mooi.prijs('plantenbak')")==0);g.wait_for_timeout(300);g.tap('#bsier [data-s=klaar]')
  # panelen, bouwen, silo, vracht, gast
  g.tap('#bbouw');g.wait_for_timeout(1500);sh(g,'Cbouwen');g.evaluate("Smid.geef('ijzer',9)");g.evaluate("document.querySelector('#binh [data-wf=keuken]').disabled=false;Productie.geef('plaat',9);Smid.s.sp.plaat=9");g.evaluate("document.querySelector('#binh [data-wf=keuken]').click()");g.wait_for_timeout(900);ok('keuken in aanbouw, steiger staat er',g.evaluate("!!Werf.bezig('keuken')&&BasisWereld.bouw.keuken.soort==='steiger'"));sh(g,'Dsteiger');g.evaluate("Smid.s.bw.e=Date.now()-1")
  try:g.wait_for_function("Smid.geb('keuken')&&BasisWereld.bouw.keuken?.soort==='keuken'",timeout=15000);ok('keuken staat er',True)
  except Exception:ok('keuken staat er',False,g.evaluate("[Smid.s.geb,Smid.s.bw,BasisWereld.bouw.keuken?.soort]"))
  g.evaluate("Basis.paneel('silo')");g.wait_for_timeout(400);v0=g.evaluate("Smid.heb('ijzer')");g.evaluate("document.querySelector('[data-koop=ijzer]').click()");ok('krediet koopt ijzer',g.evaluate("Smid.heb('ijzer')")==v0+5);k0=g.evaluate("Smid.s.kr");g.evaluate("document.querySelector('[data-sk=ijzer]').click();document.querySelector('[data-verk=ijzer]').click()");ok('verkopen geeft krediet',g.evaluate("Smid.s.kr")>k0);sh(g,'Esilo')
  g.evaluate("Basis.paneel('');Basis.kies('vracht')");g.wait_for_timeout(600);sh(g,'Fvracht');n=g.evaluate("Klanten.vracht().k.length");ok('vrachtraket met 6 tot 9 kisten',6<=n<=9,n);g.evaluate("Klanten.vracht().k.forEach(k=>{Productie.isSpul(k.k)?Smid.s.sp[k.k]=20:Smid.s.m[k.k]=20});Basis.kies('');Basis.kies('vracht')");g.wait_for_timeout(400);[g.evaluate(f"document.querySelector('[data-kist=\"{i}\"]').click()") for i in range(n)];g.wait_for_timeout(900);ok('vol is vertrokken met bonus',g.evaluate("!!Smid.s.vr.weg"));sh(g,'Fweg')
  g.evaluate("Smid.s.gast={w:'Titan',s:'koop',k:'plaat',n:2,kr:30,e:5};Smid.s.sp.plaat=5;BasisWereld.bezoek();Basis.kies('gast')");g.wait_for_timeout(600);sh(g,'Ggast');g.tap('#bkaart [data-ja]');g.wait_for_timeout(400);ok('gast betaalt en vertrekt',g.evaluate("!Smid.s.gast&&Smid.s.sp.plaat===3"))
  for k in['schip','sonde','taak','verz','lab','niveau']:g.evaluate(f"Basis.paneel('{k}')");g.wait_for_timeout(600);sh(g,'H'+k)
  g.evaluate("__sterren.App.terug()");ok('terugknop sluit eerst het paneel',g.evaluate("!document.getElementById('basis').hidden&&bpan.hidden"));g.tap('#bpad');g.wait_for_timeout(900);sh(g,'Ipad');ok('plan open',g.evaluate('Plan.aan'));g.evaluate("Plan.dicht()")
  # rondlopen
  g.evaluate("Basis.kies('koepel')");g.wait_for_timeout(500);sh(g,'Jkoepel');g.tap('#bdok [data-wandel]');g.wait_for_timeout(1200);a=g.evaluate("Basis.ik");veeg(g,[[90,740],[90,690]]);sh(g,'Klopen');ok('rondlopen kan rechtop',g.evaluate("BasisLoop.aan&&document.getElementById('basis').classList.contains('loop')"));g.tap('#bloop');g.wait_for_timeout(300);ok('en weer overzicht',g.evaluate("!BasisLoop.aan"))
  g.tap('#bterug');g.wait_for_timeout(1200);ok('basis dicht',g.evaluate("document.getElementById('basis').hidden"));g.context.close()
  # ---- 3. dezelfde speler, plat
  g=nieuw(VOL,844,390);sh(g,'P1');ok('plat werkt ook',g.evaluate("document.body.classList.contains('liggend')"))
  for k in['kas','bord','koepel']:g.evaluate(f"Basis.kies('{k}')");g.wait_for_timeout(1100);sh(g,'P'+k)
  g.evaluate("Basis.kies('');Basis.paneel('winkel')");g.wait_for_timeout(900);sh(g,'Pwinkel');g.evaluate("Basis.paneel('');Basis.sier(true)");g.wait_for_timeout(900);sh(g,'Psier');g.context.close()
  # ---- 4. kleine telefoon
  g=nieuw(VOL,375,667);sh(g,'S1');g.evaluate("Basis.kies('bord')");g.wait_for_timeout(900);sh(g,'Sbord');g.evaluate("Basis.kies('kas')");g.wait_for_timeout(900);sh(g,'Skas');b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
