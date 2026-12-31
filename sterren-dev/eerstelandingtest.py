# Is elke wereld als allereerste landing van een nieuwe speler te doen? python3 eerstelandingtest.py [app]
# Op 22 dec 2026 crashte dit op elke wereld met zwaarte 1 of 2: klussen.js leent Jagers.huid, maar zonder jager was three.js daar nog niet gezet.
# Controleert ook dat je brandstof terugkomt als het opbouwen van een landing mislukt.
import subprocess,time,sys
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren');F=[]
srv=subprocess.Popen(['python3','-m','http.server','8193','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
KLAAR="laad.hidden&&(!!Veld.v&&vwacht.hidden||/lukte/.test(melding.innerText))"
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def vers():
   c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.goto('http://localhost:8193/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Smid.s.welkom=1;Opening.nodig=()=>false");g.tap('#metbasis');g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc",timeout=90000);return c,g
  c,g=vers();n=g.evaluate("Smid.bekend().length");c.close()
  for i in range(n):
   c,g=vers();nm=g.evaluate("i=>{const p=Smid.bekend()[i];__sterren.App.veld(p,{});return p.naam}",i)
   try: g.wait_for_function(KLAAR,timeout=120000);ok=g.evaluate("!!Veld.v")
   except Exception: ok=False
   print('ok  ' if ok else 'MIS ',nm,flush=True);ok or F.append(nm);c.close()
  # sinds versie 54 begint een nieuwe speler met de opening: zijn eerste landing is dan zijn tweede vlucht, met alles erop en eraan
  for i in range(n):
   c,g=vers();nm=g.evaluate("i=>{Opening.klaar();const p=Smid.bekend()[i];__sterren.App.veld(p,{});return p.naam}",i)
   try: g.wait_for_function(KLAAR,timeout=120000);ok=g.evaluate("!!Veld.v&&vkaart.hidden&&(!Signaal.LIED.includes(Uitrusting.sleutel(Veld.v.p))||Uitrusting.sleutel(Veld.v.p)==='Moon'||!!Veld.v.sg||!!Veld.v.dr)")
   except Exception: ok=False
   print('ok  ' if ok else 'MIS ','na de opening:',nm,flush=True);ok or F.append('na '+nm);c.close()
  c,g=vers();r=g.evaluate("()=>{const o=Expeditie.begin;window.__t=Smid.tank();Expeditie.begin=()=>{throw Error('proef')};__sterren.App.veld(Smid.bekend()[1],{});return __t}");g.wait_for_function(KLAAR,timeout=90000);na=g.evaluate("Smid.tank()");ok=abs(na-r)<1;print('ok  ' if ok else 'MIS ','brandstof terug na mislukte landing',round(r),round(na));ok or F.append('brandstof');b.close()
finally: srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
