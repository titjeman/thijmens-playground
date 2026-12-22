# Rondlopen op de basis, rechtop met één hand. python3 loopbasis.py [app] [uitmap]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/lb';os.makedirs(U,exist_ok=True)
S={'vl':5,'m':{'ijs':9},'sch':{},'geb':{'kas':1,'smelter':1},'bh':1,'bas':2,'les2':9,'erv':900,'nvl':7,'nvq':[],'gt':int(time.time()*1000)};F=[]
srv=subprocess.Popen(['python3','-m','http.server','8186','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:(F.append(1),print('FOUT',str(e)[:300])));g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(S)));sh=lambda n:g.screenshot(path=f'{U}/{n}.png')
  g.goto('http://localhost:8186/');g.wait_for_selector('#start:not([hidden])');g.evaluate("metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc",timeout=90000);g.wait_for_timeout(800);g.evaluate("Basis.kies('koepel')");g.wait_for_timeout(600);g.tap('#bdok [data-wandel]');g.wait_for_timeout(1500);sh('1');ok('je staat er zelf',g.evaluate("BasisLoop.aan"));a=g.evaluate("Basis.ik")
  cd=c.new_cdp_session(g);cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':90,'y':740}]});cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':90,'y':670}]});g.wait_for_timeout(4000);sh('2');cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});z=g.evaluate("Basis.ik");ok('gelopen met je duim',abs(a[0]-z[0])+abs(a[1]-z[1])>1,(a,z))
  for k in('kas','bord','schip','silo'):
   g.evaluate(f"(()=>{{const q=BasisWereld.PLAATS['{k}'];Basis.zet(q[0]+(q[0]>0?-1:1)*(q[2]*.7),q[1]+q[2]*.95+.4,'{k}')}})()");g.wait_for_timeout(1300);sh(k);ok('knop bij '+k,g.evaluate(f"!bdoe.hidden&&bdoe.dataset.k==='{k}'"),g.evaluate("[bdoe.hidden,bdoe.dataset.k]"));g.tap('#bdoe');g.wait_for_timeout(700);ok('open bij '+k,g.evaluate("!bdok.hidden||!bpan.hidden"));g.evaluate("__sterren.App.terug()");g.wait_for_timeout(400);ok('nog aan het lopen',g.evaluate("BasisLoop.aan"))
  g.tap('#bspring');g.wait_for_timeout(300);g.tap('#bloop');g.wait_for_timeout(700);ok('weer van boven',g.evaluate("!BasisLoop.aan"));b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
