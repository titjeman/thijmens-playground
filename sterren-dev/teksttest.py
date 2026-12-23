# Speurt naar rare tekst in het spel (ontbrekende vertalingen, {x}, undefined, lege sterrenbeelden). python3 sterren-dev/teksttest.py <app>
# Zoekt rare tekst: ontbrekende vertalingen, {x}, undefined/NaN, lege sterrenbeelden. python3 crawl.py <app>
import subprocess,time,sys,os,shutil,json,re
from playwright.sync_api import sync_playwright
D=sys.argv[1];P='8577';K='/tmp/crawlapp';shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K)
f=K+'/basistekst.js';t=open(f).read()
a="const t = (k, o = {}) => (N[k]?.[taal] ?? geen(String(k)))"
assert a in t
t=t.replace(a,"const t = (k, o = {}) => ((N[k]?.[taal] ?? ((window.__mis ??= new Set).add(k), k)))");open(f,'w').write(t)
srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
SCAN="""()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const s=n.textContent.trim();if(!s)continue;const e=n.parentElement;if(!e||!e.offsetParent&&getComputedStyle(e).position!=='fixed')continue;if(/^(SCRIPT|STYLE)$/.test(e.tagName))continue;
 if(/\\{\\w+\\}|undefined|NaN|\\bnull\\b|\\[object|sterrenbeeld \\.|^[a-z]+(_[a-zA-Z0-9]+)+$|^[a-z]+[A-Z][a-zA-Z]*$/.test(s))out.push(s.slice(0,90))}return out}"""
gevonden={}
def scan(g,waar):
  try:
    for s in g.evaluate(SCAN): gevonden.setdefault(s,waar)
  except Exception as e: print('scanfout',waar,e)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  g=b.new_page(viewport={'width':844,'height':390});fout=[];g.on('pageerror',lambda e:fout.append(str(e)))
  g.goto(f'http://localhost:{P}/?test');g.wait_for_timeout(1500);scan(g,'beginscherm')
  g.evaluate("document.getElementById('metbasis').click()");g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc",timeout=90000);g.wait_for_timeout(2500);scan(g,'basis welkom')
  g.evaluate("Smid.s.les2=9;Smid.s.kr=99999;Smid.s.erv=Niveau.TOT[24];Smid.s.nvl=25;Smid.s.nvq=[]");
  ks=g.evaluate("Object.keys(Smid.BOUW||{})")
  for k in ks+g.evaluate('Basis.KIESBAAR')+g.evaluate('Basis.TABS'):
    try:
      g.evaluate(f"Basis.TABS.includes('{k}')?Basis.paneel('{k}'):Basis.kies('{k}')");g.wait_for_timeout(250);scan(g,'basis '+k)
      for i in range(g.evaluate("document.querySelectorAll('[data-tab]').length")):
        g.evaluate(f"document.querySelectorAll('[data-tab]')[{i}]?.click()");g.wait_for_timeout(150);scan(g,f'basis {k} tab{i}')
    except Exception as e: print('kies',k,str(e)[:80])
  g.evaluate("Basis.kies('')");g.evaluate("document.getElementById('bbouw')?.click()");g.wait_for_timeout(400);scan(g,'bouwen');g.evaluate("Basis.kies('')")
  for sel in ['#bboek','#bsierk','#bpad']:
    try: g.evaluate(f"document.querySelector('{sel}')?.click()");g.wait_for_timeout(600);scan(g,'knop '+sel)
    except Exception as e: print(sel,e)
  # planscherm: alle werelden aanklikken
  n=g.evaluate("document.querySelectorAll('[data-plan],[data-ga]').length");print('planknoppen',n)
  for i in range(min(n,40)):
    try: g.evaluate(f"(()=>{{const b=document.querySelectorAll('[data-plan],[data-ga]')[{i}];b&&b.dispatchEvent(new PointerEvent('pointerenter'))}})()");scan(g,'plan '+str(i))
    except: pass
  # landingen
  for w in ['p:Moon','p:Mars','p:Europa','p:Io','p:Titan','p:Ganymede']:
    try:
      g.evaluate(f"()=>{{const A=__sterren.App,o=A.obj['{w}']||A.obj['{w}'.replace('p:','m:')];A.veld(Smid.plek({{n:o.naam,w:o.b,o}}),{{}})}}");g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=120000);g.wait_for_timeout(800);scan(g,'landing '+w)
      g.evaluate("document.querySelector('#vkaart .vk button')?.click()");scan(g,'landing kaart '+w)
      nd=g.evaluate("Veld.v.dk.length")
      for i in range(min(nd,60)):
        g.evaluate(f"""()=>{{const s=Veld.v,q=s.dk[{i}];if(!q||q.weg)return;s.ov&&(s.o2=1);s.x=q.x+1;s.z=q.z+.5;s.y=s.cy=s.H(s.x,s.z);s.op=true;s.vy=0}}""");g.wait_for_timeout(120);scan(g,f'{w} bij {i}')
        g.evaluate("document.getElementById('vdoe')&&!vdoe.hidden&&vdoe.click()");g.wait_for_timeout(120);scan(g,f'{w} doe {i}')
        g.evaluate("document.querySelectorAll('#veld .kaart button, #vvraag button').forEach(b=>0)")
      g.evaluate("document.getElementById('vterug')?.click()");g.wait_for_timeout(400);scan(g,'pauze '+w)
      g.evaluate("document.querySelector('[data-d=instel]')?.click()");g.wait_for_timeout(300);scan(g,'instellingen '+w)
      g.evaluate("(()=>{const s=Veld.v;s.tas={};s.kg=0;Veld.dicht&&Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(800)
    except Exception as e: print('landing',w,str(e)[:160])
  mis=sorted(g.evaluate("[...(window.__mis||[])]"))
  print('ONTBREKENDE TEKSTSLEUTELS',len(mis),mis)
  print('RARE TEKST OP SCHERM',len(gevonden))
  for s,wq in gevonden.items(): print('  ',repr(s),'@',wq)
  print('paginafouten',fout[:5])
  b.close()
finally:srv.kill()
