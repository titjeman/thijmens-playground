# Basis rechtop of plat: de keuze in Instellingen werkt meteen, blijft bewaard en een landing kantelt altijd. python3 standtest.py [app] [uitmap]
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/stand';os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8203','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:F.append(str(e)[:200]))
  K="document.body.classList.contains('kantel')"
  def basis():g.goto('http://localhost:8203/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Smid.s.les2=9;Smid.s.bh=1;Smid.bewaar()");g.evaluate('Opening.nodig=()=>false');g.tap('#metbasis');g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc&&laad.hidden");g.wait_for_timeout(1500)
  basis();ok('standaard rechtop',not g.evaluate(K));g.evaluate("Instel.toon(false)");g.wait_for_timeout(300);g.evaluate("document.querySelector('#pauze [data-i=plat]').scrollIntoView({block:'center'})");g.tap('#pauze label:has([data-i=plat])');g.wait_for_timeout(600);ok('meteen plat',g.evaluate(K));g.evaluate("Instel.dicht()");g.wait_for_timeout(1200);g.screenshot(path=U+'/plat.png')
  basis();ok('blijft plat na herstart',g.evaluate(K));g.evaluate("Basis.paneel('winkel')");g.wait_for_timeout(700);g.screenshot(path=U+'/winkel.png');g.evaluate("Basis.paneel('');Instel.toon(false)");g.wait_for_timeout(300);g.evaluate("document.querySelector('#pauze [data-i=plat]').click()");g.wait_for_timeout(600);ok('en weer rechtop',not g.evaluate(K));b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
