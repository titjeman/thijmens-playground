# Fouten bij spelers: bewaren (max 20, met versie), melden via mail of kopie, niets gaat vanzelf weg. Versienummer in beide instellingenschermen. python3 fouttest.py [app] [uitmap]
import subprocess,time,sys,os,urllib.parse
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/fout';os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8197','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
MAAT="s=>[...document.querySelectorAll(s+' [data-fm]')].map(e=>{const r=e.getBoundingClientRect();return[Math.min(r.width,r.height),r.left>=0&&r.right<=innerWidth,e.scrollWidth<=e.clientWidth+1]})"
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for w,h in((390,844),(375,667)):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block',permissions=['clipboard-read','clipboard-write']);g=c.new_page();net=[];g.on('request',lambda r:net.append(r.url) if 'localhost' not in r.url and not r.url.startswith(('blob','data')) else 0)
   g.goto('http://localhost:8197/?geheim=1');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");v=g.evaluate("Fouten.V");ok('versie bekend',v.isdigit(),v);ok('schone start: geen fouten bewaard',g.evaluate("Fouten.lijst().length")==0,g.evaluate("Fouten.lijst()"))
   # kijker
   g.tap('#zonder');g.wait_for_timeout(500);g.evaluate("menuknop.click()");g.tap('#menu [data-m=inst]');g.wait_for_timeout(500);g.evaluate("fmeld.scrollIntoView({block:'end'})");g.wait_for_timeout(300);g.screenshot(path=f'{U}/kijker{w}.png');ok('versie onderaan instellingen van de kijker',f'Versie {v}' in g.inner_text('#fmeld'));m=g.evaluate(MAAT,'#opties');ok('knoppen groot genoeg en in beeld',len(m)==2 and all(q[0]>=44 and q[1] and q[2] for q in m),m)
   # soorten fouten
   n0=len(net);g.evaluate("setTimeout(()=>{throw Error('los')},0);Promise.reject(Error('beloofd'));console.warn('bouw',Error('opgevangen'));console.warn('gewone melding')");g.wait_for_timeout(300);l=g.evaluate("Fouten.lijst()");ok('drie soorten fouten bewaard, gewone melding niet',[q['m'] for q in l] and sorted(q['m'] for q in l)==['belofte: beloofd','bouw: opgevangen','los'],l);ok('met versie en tijd',all(q['v']==v and len(q['t'])==16 for q in l))
   g.evaluate("for(let i=0;i<9;i++)console.warn(Error('steeds'))");ok('zelfde fout wordt geteld',[q['n'] for q in g.evaluate("Fouten.lijst()") if q['m']=='steeds']==[9]);g.evaluate("for(let i=0;i<30;i++)console.warn(Error('nr '+i+' http://localhost:8197/veld.js?geheim=1:3:4'))");l=g.evaluate("Fouten.lijst()");ok('hooguit 20, de nieuwste blijven',len(l)==20 and l[-1]['m'].startswith('nr 29'),len(l));ok('geen webadres in de melding','http' not in str(l) and 'geheim' not in str(l),l[-1])
   ok('niets gaat vanzelf weg',len(net)==n0,net[n0:])
   # de link zoals hij is op het moment van tikken, zonder echt een mailprogramma te openen
   g.evaluate("document.addEventListener('click',e=>{const a=e.target.closest('a[data-fm]');if(a){e.preventDefault();window.__mail=a.href}})");g.tap('#fmeld [data-fm=mail]');k=g.evaluate("__mail");t=urllib.parse.unquote(k);ok('mail staat klaar met versie, toestel en fout',k.startswith('mailto:') and f'Versie {v}' in t and 'nr 29' in t and 'Mozilla' in t and 'Wat deed je' in t,t[:300]);ok('maillink niet te lang',len(k)<2000,len(k))
   g.tap('#fmeld [data-fm=kopie]');g.wait_for_timeout(200);ok('kopie heeft alle 20',g.evaluate("navigator.clipboard.readText()").count(' nr ')==20);ok('knop zegt dat het lukte','Gekopieerd' in g.inner_text('#fmeld'))
   g.reload();g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");ok('blijft na herstart',g.evaluate("Fouten.lijst().length")==20)
   # spel: gekanteld instellingenscherm
   g.evaluate("Smid.s.welkom=1;Opening.nodig=()=>false");g.tap('#metbasis');g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc",timeout=90000);g.wait_for_timeout(1500);g.evaluate("Instel.toon(false)");g.wait_for_timeout(400);g.evaluate("document.querySelector('#pauze .fmv').scrollIntoView({block:'end'})");g.screenshot(path=f'{U}/spel{w}.png');ok('versie in de instellingen van het spel',f'Versie {v}' in g.inner_text('#pauze'));m=g.evaluate(MAAT,'#pauze');ok('knoppen in het spel groot genoeg',len(m)==2 and all(q[0]>=44 and q[2] for q in m),m);g.evaluate("Instel.dicht();Instel.mis('proef')");g.wait_for_timeout(300);g.screenshot(path=f'{U}/mis{w}.png');ok('foutscherm heeft de meldknop',g.evaluate("!!document.querySelector('#mis [data-fm=mail]')"));ok('foutscherm staat zelf in de lijst',g.evaluate("Fouten.lijst().at(-1).m").startswith('foutscherm'))
   c.close()
  # kapotte opslag mag het bewaren niet breken
  c=b.new_context(service_workers='block');g=c.new_page();g.add_init_script("localStorage.setItem('sterren.fouten','{kapot')");g.goto('http://localhost:8197/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("console.warn(Error('na'))");ok('kapotte lijst begint opnieuw',g.evaluate("Fouten.lijst().length")==1);b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
