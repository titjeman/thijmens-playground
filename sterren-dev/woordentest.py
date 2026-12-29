# Telt de woorden die op elk scherm staan en bewaakt een maximum. python3 sterren-dev/woordentest.py [app] [uitmap] [beeld] [scherm,scherm]
# Met "beeld" erbij maakt hij van elk scherm een foto op 393x852. Een woord telt vanaf twee letters; getallen tellen niet mee.
import subprocess,time,sys,os,json,re
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/tekst/woorden';os.makedirs(U,exist_ok=True)
BEELD='beeld' in sys.argv;KIES=[a for a in sys.argv[3:] if a!='beeld'];KIES=set(KIES[0].split(',')) if KIES else None
EN='en' in (os.environ.get('TAAL') or '')
# hooguit zoveel woorden, over het hele scherm met alles wat je kunt scrollen
MAX={}
try:MAX=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'woordmax.json')))
except FileNotFoundError:pass
srv=subprocess.Popen(['python3','-m','http.server','8199','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);UIT={};FOUT=[]
SAVE={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'zuurstof':20,'titaan':12,'goud':4},'sch':{'schild':2,'motor':2,'ruim':1},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':900,'bh':1,'welkom':1,'leer':9,'sp':{'plaat':8,'glas':6},'les2':9,'kn':19,'mon':{'pekel':1},'ut':{'seismo':1},'ger':{'schaduw':1,'spiegel':1},'rel':{'Moon':1,'Mercury':1,'Callisto':1,'Venus':1},'min':{}}
TEL="""q=>{const e=typeof q==='string'?document.querySelector(q):q;if(!e||!e.offsetWidth&&!e.offsetHeight)return -1;const R=/[A-Za-zÀ-ÿ'’]{2,}/g,tel=s=>(s.match(R)||[]).length;return tel(e.innerText)-[...e.querySelectorAll('.lz')].reduce((a,q)=>a+tel(q.innerText),0)}"""
def wil(n):return not KIES or any(n==k or n.startswith(k+'-') for k in KIES)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,locale='en-GB' if EN else 'nl-NL',timezone_id='Europe/Amsterdam',service_workers='block',device_scale_factor=1.5 if BEELD else 1);g=c.new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:FOUT.append(str(e)[:300]));W=g.wait_for_timeout
  g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(SAVE)))
  def meet(n,sel,js=None,wacht=350,scroll=None):
   if not wil(n):return
   try:
    if js:g.evaluate(js)
    W(wacht*(2 if BEELD else 1));UIT[n]=g.evaluate(TEL,sel)
    if BEELD:
     g.screenshot(path=f'{U}/{n}.png')
     if scroll:
      for i in range(1,4):
       if not g.evaluate(f"(()=>{{const e=document.querySelector('{scroll}');const o=e.scrollTop;e.scrollTop={i}*(e.clientHeight-60);return e.scrollTop>o+40}})()"):break
       W(350);g.screenshot(path=f'{U}/{n}~{i}.png')
   except Exception as e:FOUT.append(f'{n}: {str(e)[:200]}')
  g.goto('http://localhost:8199/?test');g.wait_for_selector('#start:not([hidden])');g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");W(900)
  for n,o in{'zon':'p:Sun','mars':'p:Mars','maan':'p:Moon','titan':'m:Titan','ster':'s:32349','nevel':'d:M42','iss':'r:25544','beeld':'b:Ori'}.items():meet('info-'+n,'#info',f"(()=>{{const o=__sterren.App.obj['{o}'];__sterren.App.open(o)}})()",700,'#info')
  if any(wil(n) for n in['paneel','dok','sier','plan','uitslag','landing']):
   g.evaluate("__sterren.App.sluit()");W(500);g.evaluate("__sterren.App.basis()");g.wait_for_function("laad.hidden&&typeof Basis!=='undefined'&&!!Basis.sc");W(2500 if BEELD else 800);g.evaluate("bwelkom.hidden=true;Hemel.gebeurtenis=()=>null;for(const i of Mineralen.alle.slice(0,9))(Smid.s.min??={})[i]=2;Smid.s.erv=Niveau.TOT[8];Smid.s.nvl=9;Smid.s.nvq=[];Basis.g.kaartDicht()")
   for k in('taak','verz','lab','winkel','silo','schip','sonde','niveau','hemel','boek'):meet('paneel-'+k,'#binh',f"Basis.g.kaartDicht();Basis.paneel('{k}')",500,'#binh')
   meet('paneel-wereld','#binh',"Basis.paneel('verz');document.querySelector('[data-wk]')?.click()",500)
   g.evaluate("Basis.paneel('')")
   for k in g.evaluate('Basis.KIESBAAR'):
    if wil('dok-'+k):
     g.evaluate(f"Basis.g.kaartDicht();Basis.paneel('');Basis.kies('{k}')");W(300);s=next((s for s in('#bkaart','#bdok','#bpan') if g.evaluate(TEL,s)>0),'#bdok');meet('dok-'+k,s)
   g.evaluate("Basis.g.kaartDicht();Basis.paneel('');Basis.kies('')")
   meet('sier','#bsier',"Basis.sier(true)");g.evaluate("Basis.sier(false)")
   meet('plan','#basis .plan, #bplan, #plan',"Basis.paneel('pad');Plan.kies('Mars')",1500);g.evaluate("Plan.dicht()")
   if wil('uitslag') or wil('landing'):
    g.evaluate("()=>{const A=__sterren.App,o=A.obj['p:Mars'];A.veld(Smid.plek({n:o.naam,w:o.b,o}),{})}");g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");meet('landing-kaart','#vkaart',None,900)
    g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click();Veld.v.komt=0");W(2000);meet('landing-beeld','#veld');MELD=g.evaluate("(()=>{const u=[];for(const k in Kort.MELD){const t=BT.t(k,{n:3,m:9,x:'goud',v:'fles'});Veld.v.meldw(t);u.push([k,t,(t.replace(/\\{\\w+\\}/g,'x').match(/[^ ]+/g)||[]).length,!!vmeld.querySelector('img,svg')])}return u})()") if g.evaluate("typeof Kort!=='undefined'") else []
    FOUT.extend(f'melding {k} te lang of zonder plaatje: {t}' for k,t,n,p in MELD if n>3 or not p);g.evaluate("Veld.v.meldw(BT.t('tasVol'))");meet('landing-melding','#vmeld',"for(let i=setTimeout(()=>0);i>0;i--)clearTimeout(i);document.querySelector('#vmeld').hidden=false")
    g.evaluate("(()=>{const s=Veld.v;for(const i of Object.keys(Mineralen.lijst(s.p)).slice(0,3))s.tas[i]=2;s.kg=4;s.x=0;s.z=6;s.ex.klaarV=1;vterug.click()})()");W(400);g.evaluate("document.querySelector('[data-d=stop]')?.click()");W(400);g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");meet('uitslag','#vuit',None,1500)
  b.close()
finally:srv.kill()
te=0
for n,w in sorted(UIT.items(),key=lambda q:-q[1]):
 m=MAX.get(n);x=m is not None and w>m;te+=x;print(f'{"MIS" if x else "ok "} {w:4} woorden  {n}'+(f'  (hooguit {m})' if m is not None else ''))
json.dump(UIT,open(f'{U}/woorden.json','w'))
for f in dict.fromkeys(FOUT):print('FOUT',f)
print('KLAAR, te veel woorden:',te,'fouten:',len(FOUT));sys.exit(1 if te or FOUT else 0)
