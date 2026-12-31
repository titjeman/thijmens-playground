# De basis ligt altijd: met de telefoon rechtop draait het spel zelf, draai je hem echt dan staat alles gewoon goed, en een oude keuze in Instellingen doet niets meer. python3 standtest.py [app] [uitmap]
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
  P="(()=>{const r=Scherm.vak(bpan);return[Math.round(r.left),Math.round(r.right),Math.round(r.top),Math.round(r.height),Scherm.W(),Scherm.H()]})()"
  goed=lambda r:r[0]>r[4]*.4 and abs(r[1]-r[4])<3 and abs(r[2])<3 and abs(r[3]-r[5])<3
  for oud in(None,'{"plat":0}','{"plat":1}'):
   if oud:g.evaluate("o=>localStorage.setItem('sterren.instel',o)",oud)
   basis();ok(f'de basis ligt, oude instelling {oud}',g.evaluate(K))
  g.evaluate("Instel.toon(false)");g.wait_for_timeout(300);ok('geen keuze meer in Instellingen',g.evaluate("!document.querySelector('#pauze [data-i=plat]')&&!!document.querySelector('#pauze [data-i=links]')"));g.evaluate("Instel.dicht()")
  g.evaluate("Basis.paneel('niveau')");g.wait_for_timeout(700);g.screenshot(path=U+'/paneel.png');r=g.evaluate(P);ok('paneel aan de rechterkant',goed(r),r)
  # echt draaien, en weer terug: geen kwartslag te veel en het paneel blijft goed staan
  for w,h,k in((844,390,False),(390,844,True),(844,390,False)):
   g.set_viewport_size({'width':w,'height':h});g.wait_for_timeout(900);r=g.evaluate(P);ok(f'gedraaid naar {w}x{h}',g.evaluate(K)==k and goed(r),[g.evaluate(K),r])
  g.screenshot(path=U+'/plat.png');b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
