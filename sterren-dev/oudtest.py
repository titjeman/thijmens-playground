# Stap 1.2: oude save met zeezout en stikstofijs laadt zonder verlies. python3 oudtest.py <app>
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');P=str(8700+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page();fout=[];g.on('pageerror',lambda e:fout.append(str(e)))
  g.goto(f'http://localhost:{P}/sw.js');g.evaluate("localStorage.setItem('sterren.smid',JSON.stringify({vl:3,m:{zout:4,stikstof:2,silicium:1,ijzer:7},sch:{koel:3,energie:2}}))")
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(1500)
  r=g.evaluate("({m:Smid.s.m,k:JSON.stringify(Smid.SCHIP.koel.k[3])+JSON.stringify(Smid.SCHIP.energie.k[2])})")
  ok('zout wordt silicium, stikstof wordt vluchtig ijs',r['m'].get('silicium')==5 and r['m'].get('vluchtig')==2 and 'zout' not in r['m'] and 'stikstof' not in r['m'],r['m'])
  ok('pak vraagt geen zout of stikstof meer','zout' not in r['k'] and 'stikstof' not in r['k'] and 'vluchtig' in r['k'],r['k'])
  g.evaluate("document.getElementById('metbasis').click()");g.wait_for_function("!basis.hidden",timeout=90000);g.wait_for_timeout(1500)
  ok('wie al gevlogen heeft, krijgt geen uitleg van de eerste keer',g.evaluate("bvinger.hidden&&Smid.s.les2===9"));ok('en een passend niveau',g.evaluate("Niveau.nu()>1&&!Niveau.volgende()"))
  ok('geen fouten',not fout,fout[:3]);b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
