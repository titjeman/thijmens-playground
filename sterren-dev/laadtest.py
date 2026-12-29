# Laadschermen, pauze, instellingen, beeldverlies, kapotte opslag en foutscherm. python3 laadtest.py <app>
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
P=str(8600+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',sys.argv[1]],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
LAND="w=>{Smid.s.vl=9;Smid.s.leer=9;Smid.s.kernen=3;Smid.s.tk=150;const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek({n:o.naam,w:o.b,o}),{})}"
KLAAR="laad.hidden&&!!Veld.v&&vwacht.hidden"
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':844,'height':390},service_workers='block');g=c.new_page();fout=[];g.on('pageerror',lambda e:fout.append(str(e)))
  ext=[];g.on('request',lambda r:ext.append(r.url) if 'localhost' not in r.url and not r.url.startswith(('blob','data')) else 0)
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(1500);ok('opstartscherm gaat weg',g.evaluate("!document.getElementById('opstart')"));ok('geen letters van Google',not any('google' in u for u in ext),ext[:3])
  g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.evaluate(LAND,'p:Moon');g.wait_for_timeout(300);ok('laadscherm ligt bovenop',g.evaluate("!laad.hidden&&document.elementFromPoint(400,200).closest('#laad')!=null&&ldtip.textContent.length>10"));g.wait_for_function(KLAAR,timeout=60000)
  g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(500);g.click('#vterug');a=g.evaluate("Veld.v.o2");g.wait_for_timeout(1500);ok('pauze zet alles stil',a==g.evaluate("Veld.v.o2"))
  g.evaluate("(()=>{const e=document.querySelector('[data-i=gev]');e.value=1.6;e.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-k=zuinig]').click()})()");g.evaluate("__sterren.App.terug()");g.wait_for_timeout(500);ok('terugknop sluit de pauze, niet de landing',g.evaluate("pauze.hidden&&!veld.hidden"));ok('zuinig zonder schaduw',g.evaluate("!Veld.v.zon.castShadow"))
  g.evaluate("()=>{const x=vcv.getContext('webgl2').getExtension('WEBGL_lose_context');x.loseContext();setTimeout(()=>x.restoreContext(),600)}");g.wait_for_timeout(6500);ok('beeld kwijt en weer terug',g.evaluate("mis.hidden&&!vcv.getContext('webgl2').isContextLost()"))
  g.evaluate("Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))");g.wait_for_timeout(200);g.evaluate("delete document.hidden");ok('andere app openen pauzeert',g.evaluate("!pauze.hidden"));g.evaluate("Instel.dicht()")
  g.evaluate("(()=>{const s=Veld.v;s.kg=0;s.x=0;s.z=6;s.ex.klaarV=1;vterug.click();document.querySelector('[data-d=stop]').click()})()");g.evaluate("document.querySelector('#vkaart .vk button').click()");g.wait_for_timeout(400);ok('stoppen via pauze',g.evaluate("!vuit.hidden"));g.evaluate("(document.querySelector('[data-u=verder]')??document.querySelector('[data-u=basis]')).click()");g.wait_for_timeout(700)
  g.evaluate(LAND,'m:Europa');g.wait_for_timeout(250);g.evaluate("__sterren.App.terug()");g.wait_for_timeout(5000);ok('terug tijdens het laden',g.evaluate("laad.hidden&&veld.hidden&&!Veld.v"))
  r=g.evaluate("[localStorage['sterren.smid.kopie']?.length>50,JSON.parse(localStorage['sterren.instel'])]");ok('reservekopie en instellingen bewaard',r[0] and r[1]['gev']==1.6 and r[1]['kwal']=='zuinig',r)
  g.goto(f'http://localhost:{P}/sw.js');v=g.evaluate("(()=>{const k=JSON.parse(localStorage['sterren.smid.kopie']).vl;localStorage['sterren.smid']='{kapot';return k})()");g.goto(f'http://localhost:{P}/');g.wait_for_timeout(1200);ok('kapotte opslag hersteld uit kopie',g.evaluate("Smid.s.vl")==v)
  ok('geen fouten',not fout,fout[:3]);g.evaluate("for(let k=0;k<30;k++)setTimeout(()=>{throw Error('proef')},0)");g.wait_for_timeout(500);ok('foutscherm bij herhaalde fouten',g.evaluate("!mis.hidden"))
  # een script dat niet laadt
  c2=b.new_context(service_workers='block');h=c2.new_page();h.route('**/veld.js*',lambda r:r.abort());h.goto(f'http://localhost:{P}/');h.wait_for_timeout(800);ok('uitleg als laden mislukt',h.evaluate("!document.querySelector('#opstart button')?.hidden"))
  b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
