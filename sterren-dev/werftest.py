# Bouwtijd, niveaus, de koepel als plafond, de pakwerkbank en legeringen. python3 werftest.py <app>
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
P=str(8700+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',sys.argv[1]],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':844,'height':390},service_workers='block');g=c.new_page();fout=[];g.on('pageerror',lambda e:fout.append(str(e)))
  g.add_init_script("window.__t=0;const D=Date.now;Date.now=()=>D()+window.__t*1000")
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900)
  r=g.evaluate("""()=>{const S=Smid.s,R={};S.vl=3;S.m={ijzer:200,ijs:200,koolstof:100,silicium:100,titaan:40,goud:10,kristal:10,zuurstof:80};S.sp={plaat:30,glas:30};S.kr=0;Productie.begin();
   const v=t=>{window.__t+=t};
   R.koepel1=Werf.kop();R.kasMag=Werf.waarom('kas');
   R.bouwZon=Werf.start('zon');R.zonMeteen=Smid.geb('zon');R.robotBezig=Werf.waarom('smelter');v(301);R.zonNa=Smid.geb('zon');
   R.koepel=Werf.start('koepel');v(2699);R.k2voor=Werf.kop();v(2);Werf.check();R.k2=Werf.kop();
   Smid.bouw('smelter');v(301);Werf.check();Productie.zetAan('plaat');const e0=Productie.rij('smelter')[0].e;R.verb=Werf.start('smelter');R.stil=Productie.rij('smelter')[0].e-e0;R.recDicht=!Productie.zetAan('glas');v(1801);Werf.check();R.sm=Productie.niveau('smelter');
   R.staal=Productie.zetAan('staal');
   R.pak=Smid.verbeter('warm');R.lvlMeteen=Smid.lvl('warm');R.bank=Werf.pakWaarom('koel');v(601);Werf.check();R.lvlNa=Smid.lvl('warm');
   Smid.verbeter('warm');v(3601);Werf.check();R.w2=Smid.lvl('warm');R.cap=Werf.pakWaarom('warm');R.l3kost=Smid.SCHIP.warm.k[2];
   R.haalbaar=Werf.haalbaar().length;return R}""")
  print(r)
  ok('koepel begint op 1, kas mag niet hoger',r['koepel1']==1 and r['kasMag']=='wfKoepel')
  ok('bouwen duurt 5 minuten',r['bouwZon'] and not r['zonMeteen'] and r['robotBezig']=='wfRobot' and r['zonNa'])
  ok('koepel naar 2 duurt 45 minuten',r['koepel'] and r['k2voor']==1 and r['k2']==2)
  ok('smelterij stil tijdens verbeteren',r['verb'] and r['stil']==1800000 and r['recDicht'] and r['sm']==2)
  ok('staal pas op niveau 2',r['staal'])
  ok('pak in de werkplaats: één tegelijk, oud niveau tot klaar',r['pak'] and r['lvlMeteen']==0 and r['bank']=='wfBank' and r['lvlNa']==1)
  ok('koepel 2 laat pak tot 3, niveau 3 vraagt staal',r['w2']==2 and r['cap']!='wfKoepel' and 'staal' in r['l3kost'])
  g.evaluate("document.getElementById('zonder').click();__sterren.App.basis()");g.wait_for_function("laad.hidden&&!!Basis.sc",timeout=60000);g.wait_for_timeout(800)
  g.evaluate("Basis.paneel('winkel')");g.wait_for_timeout(700);g.screenshot(path='/tmp/wf1.png');g.evaluate("Basis.paneel('schip')");g.wait_for_timeout(900);g.screenshot(path='/tmp/wf2.png');g.evaluate("Basis.paneel('');Basis.kies('smelter')");g.wait_for_timeout(900);g.screenshot(path='/tmp/wf3.png')
  g.evaluate("Basis.kies('');Werf.start('kas')||Werf.start('koepel')");g.wait_for_timeout(900);g.screenshot(path='/tmp/wf4.png')
  ok('geen fouten',not fout,fout[:2])
  b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
