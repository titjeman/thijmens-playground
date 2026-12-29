# Testmodus: wisselt met echte tikken, normale voortgang blijft gelijk, en op github.io bestaat hij niet
import subprocess,time,json,sys,os
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren')
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8197','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
NORM={"m":{"ijzer":7,"ijs":3},"sch":{},"geb":{"kas":1},"klaar":{},"kr":25,"tk":12,"tkt":int(time.time()*1000),"vl":4}
def ok(n,b,x=''):print('ok  ' if b else 'FOUT',n,x)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':844,'height':390},has_touch=True,service_workers='block');g=c.new_page();g.on('pageerror',lambda e:print('FOUT',str(e)[:300]))
  g.goto('http://localhost:8197/sw.js');g.evaluate("n=>{localStorage.setItem('sterren.smid',JSON.stringify(n));localStorage.setItem('sterren.log',JSON.stringify({g:{'w:p:Moon':1},av:[1],bez:{},oud:[]}))}",NORM);g.wait_for_timeout(400);g.goto('http://localhost:8197/');g.wait_for_timeout(800);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Basis.open(__sterren.App)");g.wait_for_function("!!Basis.sc",timeout=60000);g.wait_for_timeout(1500)
  st=lambda:g.evaluate("({aan:Proef.aan,ijzer:Smid.heb('ijzer'),kr:Productie.heb('kr'),tk:Smid.tank(),vond:Object.keys(Avond.log.g).length})")
  a=st();ok('start normaal',not a['aan'] and a['ijzer']==7 and a['kr']==25,a);g.screenshot(path='/tmp/pr_uit.png')
  g.tap('#binstel');g.wait_for_timeout(300);g.tap('#pauze [data-i=proef]');g.wait_for_timeout(200);g.evaluate('Instel.dicht()');g.wait_for_timeout(700);a=st();ok('testmodus aan, alles vol',a['aan'] and a['ijzer']==9999 and a['tk']>=100 and g.evaluate('Niveau.nu()===Niveau.MAX'),a);g.screenshot(path='/tmp/pr_aan.png')
  a=g.evaluate("""(()=>{const l=Smid.bekend().map(q=>[q.naam,Smid.haalt(q)]);const p=Smid.bekend().find(q=>q.wereld==='Pluto');for(let i=0;i<12;i++)Smid.start(p);Smid.verbeter('schild');for(const k in Smid.BOUW)Smid.bouw(k);Avond.zie('w:p:Mars');return{n:l.length,dicht:l.filter(q=>!q[1]).length,tk:Smid.tank(),ijs:Smid.heb('ijs'),mars:Smid.marsOpen(),geb:Object.keys(Smid.s.geb).length}})()""");ok('12 vluchten naar Pluto, alles gebouwd, tank blijft vol',a['dicht']==0 and a['tk']>=100 and a['ijs']==9999,a)
  g.evaluate("document.querySelector('[data-p=silo]').click()");g.wait_for_timeout(500);g.screenshot(path='/tmp/pr_silo.png');g.evaluate("document.getElementById('bpdicht').click()");g.wait_for_timeout(300)
  g.reload();g.wait_for_timeout(800);a=st();ok('na herladen nog aan',a['aan'] and a['ijzer']==9999,a)
  g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Basis.open(__sterren.App)");g.wait_for_function("!!Basis.sc",timeout=60000);g.wait_for_timeout(1500);g.tap('#binstel');g.wait_for_timeout(300);g.tap('#pauze [data-i=proef]');g.wait_for_timeout(200);g.evaluate('Instel.dicht()');g.wait_for_timeout(700);a=st();a['geb']=g.evaluate("Object.keys(Smid.s.geb).filter(k=>Smid.s.geb[k])");a['schild']=g.evaluate("Smid.lvl('schild')");ok('normaal spel onveranderd',not a['aan'] and a['ijzer']==7 and a['kr']==25 and a['vond']==1 and a['schild']==0 and 'raket' not in a['geb'],a)
  # doe alsof dit de echte site is
  c2=b.new_context(service_workers='block');r=c2.new_page();import os
  def route(q):
    f=D+'/'+(q.request.url.split('github.io/')[1].split('?')[0] or 'index.html');q.fulfill(path=f) if os.path.isfile(f) else q.fulfill(status=404)
  r.route('https://x.github.io/**',route);r.goto('https://x.github.io/');r.evaluate("localStorage.setItem('sterren.proef','1')");r.reload();r.wait_for_timeout(800);a=r.evaluate("({mag:Proef.mag,aan:Proef.aan,ijzer:Smid.heb('ijzer')})");ok('op de echte site bestaat hij niet',not a['mag'] and not a['aan'] and a['ijzer']==0,a)
  r.goto('https://x.github.io/?test');r.wait_for_timeout(800);a=r.evaluate("({mag:Proef.mag})");r.goto('https://x.github.io/');r.wait_for_timeout(500);c=r.evaluate('Proef.mag');r.goto('https://x.github.io/?test=0');r.wait_for_timeout(500);ok('met ?test kan het wel, met ?test=0 weer niet',a['mag'] and c and not r.evaluate('Proef.mag'),a)
  # en in een artifact-adres staat hij vanzelf aan
  def ro2(q):
    f=D+'/'+(q.request.url.split('.com/')[1].split('?')[0] or 'index.html');q.fulfill(path=f) if os.path.isfile(f) else q.fulfill(status=404)
  r.route('https://x.claudeusercontent.com/**',ro2);r.goto('https://x.claudeusercontent.com/');r.wait_for_timeout(800);a=r.evaluate("({mag:Proef.mag,aan:Proef.aan,ijzer:Smid.heb('ijzer')})");ok('in de testversie vanzelf aan',a['aan'] and a['ijzer']==9999,a)
  b.close()
finally:srv.kill()
