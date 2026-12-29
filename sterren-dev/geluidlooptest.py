# Loopt het geluid door zoals het hoort? Achtergrond op elke soort wereld, in de basis en in de gasreuzen; dempen, pauze, wisselen van app, en de regel van de iPhone (geluid pas na een tik).
# python3 geluidlooptest.py [app] [uitmap]   Werkt op een kopie zonder beeld
import subprocess,time,shutil,sys,os,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/geluidloop';os.makedirs(U,exist_ok=True);K=U+'/blind';shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
F=[]
def ok(n,v,x=''):print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True);v or F.append(n)
# iPhone nagebootst: resume() telt alleen binnen een losgelaten tik
IOS=r"""(()=>{let tik=0;for(const e of['touchend','click','pointerup','keydown'])addEventListener(e,()=>{tik=1;setTimeout(()=>tik=0,0)},{capture:true});const R=window.AudioContext;window.__n=0;window.AudioContext=class extends R{constructor(){super();window.__n++;this.vrij=!!tik;if(!tik)super.suspend()}resume(){if(tik)this.vrij=true;return this.vrij?super.resume():new Promise(()=>0)}get state(){return this.vrij?super.state:'suspended'}}})()"""
SAVE={'m':{'ijzer':60,'ijs':20,'koolstof':12,'silicium':20,'zuurstof':12,'waterstof':20},'sch':{'schild':4,'motor':3},'geb':{'zon':1,'keuken':1,'smelter':1},'klaar':{},'vl':5,'leer':5,'welkom':1,'les2':9,'bas':2,'kr':80,'be0':1,'tk':100}
srv=subprocess.Popen(['python3','-m','http.server','8261','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
WL={'p:Moon':'Moon','p:Mercury':'Mercury','p:Venus':'Venus','p:Mars':'Mars','m:Io':'Io','m:Europa':'Europa','m:Ganymede':'Ganymede','m:Callisto':'Callisto','m:Titan':'Titan','p:Pluto':'Pluto','x:enceladus':'enceladus','x:ceres':'ceres','x:psyche':'psyche','x:bennu':'puin','x:halley':'komeet','x:trappist':'ster','x:pulsar':'rest','s:21421':'rood','s:91262':'ster','s:65474':'blauw'}
LAND="([w,k])=>{const A=__sterren.App,o=A.obj[w],P=w[0]==='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort==='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});A.veld(P,{zaad:7})}"
VELD="laad.hidden&&!!Veld.v&&vwacht.hidden";ST="()=>[Geluid.nu,Geluid.loopt,Klank.toestand,Klank.W?.bodem,Klank.W?.lucht]"
weg="v=>{Object.defineProperty(document,'hidden',{configurable:true,value:v});document.dispatchEvent(new Event('visibilitychange'))}"
def start(p,ios=False,extra=[]):
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage']+([] if ios else ['--autoplay-policy=no-user-gesture-required']))
 c=b.new_context(viewport={'width':393,'height':700},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]));g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(SAVE)))
 if ios:g.add_init_script(IOS)
 g.goto('http://localhost:8261/');g.wait_for_selector('#start:not([hidden])');return b,g
def loopt(g,ms=15000):
 try:g.wait_for_function('Geluid.loopt',timeout=ms);return True
 except Exception:return False
try:
 with sync_playwright() as p:
  bod={}
  for i,(w,k) in enumerate(WL.items()):
   b,g=start(p);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.evaluate(LAND,[w,'verzamel']);g.wait_for_function(VELD);l=loopt(g);s=g.evaluate(ST);bod[w]=s[3];ok(f'{w}: achtergrond {k}, bodem {s[3]}, lucht {s[4]}',l and s[0]==k,s)
   if w=='p:Mars':
    g.evaluate('Klank.zet(false)');g.wait_for_timeout(300);ok('dempen: alles stil',not g.evaluate('Geluid.loopt') and g.evaluate('Klank.kanaal().hoofd.gain.value')==0);ok('gedempt klinkt er niets nieuws',not g.evaluate('Klank.klaar()'));g.evaluate('Klank.zet(true)');ok('dempen eraf: achtergrond terug',loopt(g))
    g.evaluate('Veld.pauze()');g.wait_for_timeout(400);ok('pauze: stil',not g.evaluate('Geluid.loopt'));ok('een klank tijdens pauze maakt het geluid niet wakker',not g.evaluate('Klank.stap(.4)') and g.evaluate('Klank.toestand')=='suspended',g.evaluate(ST));g.click('#pauze [data-d=verder]');ok('verder: achtergrond terug',loopt(g),g.evaluate(ST))
    g.evaluate(weg,True);g.wait_for_timeout(700);ok('andere app: stil',g.evaluate('Klank.toestand')=='suspended');g.evaluate(weg,False);g.wait_for_timeout(300);g.evaluate("Instel.open&&document.querySelector('#pauze [data-d=verder]').click()");ok('terug uit een andere app: achtergrond terug',loopt(g) and g.evaluate('Geluid.nu')=='Mars',g.evaluate(ST))
    g.evaluate("Klank.zet(false)");g.evaluate("Veld.v&&Veld.sluit?.()");g.evaluate('Klank.zet(true)')
   b.close()
  ok('minstens zeven bodems klinken anders',len(set(bod.values()))>=7,bod)
  # basis, dan landen, dan terug naar de basis
  b,g=start(p);g.tap('#metbasis');g.wait_for_function('!!Basis.sc&&laad.hidden');ok('basis: rustige laag',loopt(g) and g.evaluate('Geluid.nu')=='basis',g.evaluate(ST));ok('motief bij de start',g.evaluate('Klank.teller.motief')==1,g.evaluate('Klank.teller'))
  g.evaluate(LAND,['p:Moon','verzamel']);g.wait_for_function(VELD);loopt(g);ok('van basis naar Maan',g.evaluate('Geluid.nu')=='Moon',g.evaluate(ST));g.evaluate("Veld.pauze()");g.click('#pauze [data-d=stop]');g.wait_for_selector('#vkaart:not([hidden])');g.click('#vkaart button');g.wait_for_timeout(600);g.evaluate("document.querySelector('#veld:not([hidden]) #vuit:not([hidden]) [data-u=basis]')?.click()");g.wait_for_function("veld.hidden&&!basis.hidden&&laad.hidden");g.wait_for_timeout(1500);ok('terug in de basis: rustige laag weer aan',loopt(g,9000) and g.evaluate('Geluid.nu')=='basis',g.evaluate(ST));b.close()
  for r in('Jupiter','Saturn','Uranus','Neptune'):
   b,g=start(p);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("b=>Reus.open(__sterren.App,b)",r);g.wait_for_function('!!Reus.s&&laad.hidden');ok('gasreus '+r,loopt(g) and g.evaluate('Geluid.nu')==r,g.evaluate(ST))
   if r=='Jupiter':g.evaluate('Reus.pauze()');g.wait_for_timeout(300);ok('gasreus pauze: stil',g.evaluate('Klank.toestand')!='running',g.evaluate(ST))
   b.close()
  # iPhone
  b,g=start(p,True);ok('iPhone: stil voor de eerste tik',g.evaluate('Klank.toestand')!='running');g.tap('#metbasis');g.wait_for_timeout(500);ok('iPhone: open na de eerste tik',g.evaluate('Klank.toestand')=='running',g.evaluate(ST));g.wait_for_function('!!Basis.sc&&laad.hidden');ok('iPhone: laag in de basis loopt',loopt(g),g.evaluate(ST))
  g.evaluate(LAND,['p:Mars','verzamel']);g.wait_for_function(VELD);ok('iPhone: wereldgeluid loopt zonder nieuwe tik',loopt(g),g.evaluate(ST));ok('iPhone: precies één geluidskanaal',g.evaluate('__n')==1,g.evaluate('__n'))
  g.evaluate(weg,True);g.wait_for_timeout(500);g.evaluate(weg,False);g.wait_for_timeout(300);g.tap('#pauze [data-d=verder]');ok('iPhone: terug na andere app',loopt(g),g.evaluate(ST));b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
