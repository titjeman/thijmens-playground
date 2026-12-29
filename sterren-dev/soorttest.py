# Welke wereld en welke soort heeft elke bestemming? Vergelijkt 200 bestemmingen met de vastgelegde lijst soorttest.json, zodat een wereld nooit per ongeluk van lief naar spannend gaat (of andersom).
# python3 soorttest.py [app] [uitmap] [leg vast]    met 'vast' als derde argument schrijft hij de lijst opnieuw (alleen als een wereld met opzet wisselt)
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';VAST=len(sys.argv)>3 and sys.argv[3]=='vast';LIJST=os.environ.get('SOORTLIJST',H+'/soorttest.json');F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
P=str(8500+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(locale='nl-NL');g.set_default_timeout(90000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
  g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof RijkBos!=='undefined'")
  r=g.evaluate("""()=>{const A=__sterren.App,Q=[...Smid.bekend()];for(const k of'vesta apophis dimorphos trojaan schroot staart halley arrokoth oort chariklo eris oumuamua proxima barnard siriusb trappist zwerver pulsar krab enceladus ceres miranda bennu psyche'.split()){const p=Smid.plek({n:k,bron:k,o:{id:k}});if(p)Q.push(p)}for(const o of A.sterren){if(Q.length>=240)break;const p=Smid.plek({n:o.naam,ster:o,o});if(p)Q.push(p)}
   const u={};for(const p of Q)u[p.wereld||p.bron||'s'+p.hip]=[Blij.soort(p)||'-',Soorten.soort(p).k,Soorten.wie(p)];return u}""")
  if VAST:json.dump(r,open(LIJST,'w'),indent=0,sort_keys=True);print('vastgelegd:',len(r))
  L=json.load(open(LIJST));print('   bestemmingen',len(r),'lief',sum(v[1]=='lief' for v in r.values()))
  ok("minstens 200 bestemmingen",len(r)>=200,len(r));ok('elke bestemming heeft dezelfde wereld en soort als vastgelegd',r==L,[(k,L.get(k),r.get(k)) for k in {*L,*r} if L.get(k)!=r.get(k)][:8])
  if g.evaluate("!!Soorten.rijk"):
   ok('de vijf lieve werelden zijn lief',g.evaluate("()=>Soorten.LIEF5.every(k=>Soorten.L[k][0]==='lief')"));ok('gevaar en label horen bij elkaar: op een lieve wereld staat nooit een gevaar aan',g.evaluate("()=>!window.RijkGevaar||RijkGevaar.WERELDEN.every(w=>!Soorten.LIEF5.some(k=>Blij.VAST[k]===w))"))
  ok('geen fouten in de bladzijde',not E,E[:2]);b.close()
finally:srv.kill()
print('KLAAR' if not F else f'{len(F)} MIS');sys.exit(bool(F))
