# Robot die op elk scherm op elke zichtbare knop tikt, telkens vanuit een schone start. Meldt: fouten, een venster dat achter iets anders opent, en knoppen waar je niet bij kunt.
# python3 tiktest.py [app] [uitmap] [alleen dit scherm]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/tik';os.makedirs(U,exist_ok=True);ALLEEN=sys.argv[3].split(',') if len(sys.argv)>3 else None
srv=subprocess.Popen(['python3','-m','http.server','8203','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];n=0
KNOP="""()=>{const u=[];document.querySelectorAll('button,[role=button],summary').forEach((e,i)=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(e.disabled||r.width<4||c.visibility==='hidden'||c.pointerEvents==='none')return;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return;const t=document.elementFromPoint(x,y);if(!t||!(e===t||e.contains(t)))return;u.push({i,x,y,n:(e.id||e.dataset.m||e.dataset.tab||e.className||'').toString().slice(0,18)+' '+(e.textContent.trim()||e.getAttribute('aria-label')||'').slice(0,28)})});return u}"""
# wat open is, moet ook bovenop liggen
BOVEN="""()=>{const u=[];for(const e of document.querySelectorAll('.vel.open,#menu.open,#bpan:not([hidden]),#bplan:not([hidden]),#bkaart:not([hidden]),#pauze:not([hidden])')){if(!e.getClientRects().length||getComputedStyle(e).visibility==='hidden')continue;const r=e.getBoundingClientRect(),l=Math.max(0,r.left),t=Math.max(0,r.top),R=Math.min(innerWidth,r.right),B=Math.min(innerHeight,r.bottom);if(R-l<20||B-t<20)continue;let g=0,m=0,w='';for(const fx of[.15,.5,.85])for(const fy of[.12,.4,.7,.92]){const q=document.elementFromPoint(l+(R-l)*fx,t+(B-t)*fy);m++;if(q&&(e.contains(q)||q.closest('.vel.open,#laad,#bkaart,#pauze,#melding,#bplan')))g++;else w=q?.id||q?.className||q?.tagName}if(g/m<.6)u.push('#'+e.id+' ligt achter '+w)}return u}"""
SAVE={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'titaan':12},'geb':{k:1 for k in'zon kas garage haven smelter telescoop'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':900,'bh':1,'welkom':1,'leer':9}
BS="(Opening.nodig=()=>false,__sterren.App).basis()"
SCHERM={'start':None,'hemel':"zonder.click()",'menu':"zonder.click();App_sl();menuknop.click()",'basis':BS,'plan':BS+";Basis.paneel('pad')",'werkplaats':BS+";Basis.kies('werkplaats')",'tafel':BS+";Basis.kies('tafel')",'tank':BS+";Basis.kies('tank')",'boek':BS+";Basis.paneel('verz')",'kist':BS+";Basis.paneel('kist')",'lucht':BS+";Basis.paneel('hemel')"}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def open_(s):
   c=b.new_context(viewport={'width':393,'height':700},has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block',geolocation={'latitude':52.36,'longitude':6.59});g=c.new_page();g.set_default_timeout(60000);g.fouten=[];g.on('pageerror',lambda e:g.fouten.append(str(e)[:200]))
   g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s);localStorage.setItem('sterren.plek',JSON.stringify({lat:52.36,lon:6.59,naam:'Wierden',tz:'Europe/Amsterdam',bron:'gps'}))"%json.dumps(json.dumps(SAVE)))
   g.goto('http://localhost:8203/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");W=g.wait_for_timeout
   for d in(SCHERM[s] or '').split(';'):
    if not d:continue
    if d=='App_sl()':g.evaluate("document.querySelector('.vel.open')&&__sterren.App.sluit()")
    else:g.evaluate(d)
    if d==BS:g.wait_for_function("laad.hidden&&!!Basis.sc");g.evaluate("bwelkom.hidden=true;Basis.g?.kaartDicht?.()")
    W(500)
   W(400);return c,g
  for s in SCHERM:
   if ALLEEN and s not in ALLEEN:continue
   c,g=open_(s);K=g.evaluate(KNOP);g.screenshot(path=f'{U}/{s}.png');vers=True
   for j,k in enumerate(K):
    if not vers:c.close();c,g=open_(s)
    vers=False;n+=1;voor=g.evaluate(BOVEN)
    try:
     nu=[q for q in g.evaluate(KNOP) if q['n']==k['n']] or [k];q=min(nu,key=lambda q:abs(q['x']-k['x'])+abs(q['y']-k['y']));g.touchscreen.tap(q['x'],q['y']);g.wait_for_timeout(1100)
     m=[x for x in g.evaluate(BOVEN) if x not in voor]+['fout: '+x for x in g.fouten]+(['pagina verlaten'] if 'localhost:8203' not in g.url else [])
    except Exception as e:m=['robot: '+str(e)[:140]]
    if m:F.append((s,k['n'],m));print('MIS ',s,'|',k['n'],'|',m,flush=True);g.screenshot(path=f'{U}/mis_{s}_{j}.png')
   c.close();print('ok  ' if not any(f[0]==s for f in F) else 'MIS ',s,len(K),'knoppen',flush=True)
  b.close()
finally:srv.kill()
print('KLAAR, knoppen:',n,'fouten:',len(F));sys.exit(1 if F else 0)
