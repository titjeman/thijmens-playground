# Komt een nieuwe versie bij spelers aan, zonder ooit oude en nieuwe scripts te mengen, en werkt het zonder bereik? python3 swtest.py [app] [uitmap] [deel van een naam]
# Speelt na wat er met een echte telefoon gebeurt: in één browserprofiel eerst versie 69 (uit git, met zijn oude sw.js), dan deze app op hetzelfde adres, dan nog een nieuwere.
# Elk script krijgt in de proefkopie een regel erbij die zijn versie opschrijft. Na elke start moeten alle scripts en index.html dezelfde versie hebben.
import sys,os,re,io,time,json,gzip,shutil,tarfile,tempfile,threading,subprocess,hashlib
from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler
from mimetypes import guess_type
from email.utils import formatdate
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=os.path.realpath(sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'..','sterren'));ALLEEN=sys.argv[3] if len(sys.argv)>3 else ''
OUD='2f7af54' # versie 69, de laatste met de oude sw.js
W=tempfile.mkdtemp(prefix='swtest');F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x if not v or x!='' else '',flush=True)
 if not v:F.append(n)
def merk(d,v):
 for f in os.listdir(d):
  if f.endswith('.js') and f not in('sw.js','three.module.min.js'):open(f'{d}/{f}','a',encoding='utf-8').write(f"\n;(self.__v??=[]).push('{v}');\n")
 t=open(d+'/index.html',encoding='utf-8').read();t=re.sub(r'\?v=\d+',f'?v={v}',t).replace('</style>',f'</style><script>self.__i="{v}"</script>',1);open(d+'/index.html','w',encoding='utf-8').write(t)
 t=open(d+'/sw.js',encoding='utf-8').read();t,n=re.subn(r"K='sterren-\d+'",f"K='sterren-{v}'",t);assert n==1;open(d+'/sw.js','w',encoding='utf-8').write(t);return d
def git69():
 for m in(H,os.getcwd(),os.path.join(D,'..')):
  r=subprocess.run(['git','-C',m,'archive',OUD,'sterren'],capture_output=True)
  if r.returncode==0:tarfile.open(fileobj=io.BytesIO(r.stdout)).extractall(W+'/oud',**({'filter':'data'} if hasattr(tarfile,'data_filter') else {}));return W+'/oud/sterren'
 sys.exit('versie 69 niet gevonden in git (nodig: volledige geschiedenis)')
M={'69':merk(git69(),'69')}
for v in('970','971'):M[v]=merk(shutil.copytree(D,f'{W}/{v}'),v)

class Server: # doet als GitHub Pages: ingepakt, tien minuten houdbaar, ETag. Kan traag zijn, wegvallen, en per bestand een andere versie geven
 def __init__(s):
  s.v='69';s.per={};s.traag={};s.dood=False;s.log=[];s.fout={};z=s
  class Q(BaseHTTPRequestHandler):
   protocol_version='HTTP/1.1';version_string=lambda s:'GitHub.com' # zelfde kop, en Last-Modified is net als daar het moment van publiceren
   def log_message(s,*a):pass
   def handle(s):
    try:super().handle()
    except(ConnectionError,OSError):pass
   def do_GET(s):
    n=s.path.split('?')[0].lstrip('/') or 'index.html'
    if z.dood:s.close_connection=True;s.connection.close();return
    z.log.append(s.path)
    for k,t in z.traag.items():
     if re.search(k,n):time.sleep(t)
    f=f"{M[next((v for k,v in z.per.items() if re.search(k,n)),z.v)]}/{n}";st=next((c for k,c in z.fout.items() if re.search(k,n)),200)
    if not os.path.isfile(f):st=404
    b=open(f,'rb').read() if st==200 else b'';e='"'+hashlib.md5(b).hexdigest()+'"'
    if st==200 and s.headers.get('If-None-Match')==e:st=304;b=b''
    s.send_response(st);s.send_header('Last-Modified',formatdate(1.8e9+int(f[len(W)+1:].split('/')[0].replace('oud','69'))*3600,usegmt=True));s.send_header('ETag',e);s.send_header('Cache-Control','max-age=600');s.send_header('Vary','Accept-Encoding')
    if st==200:
     s.send_header('Content-Type','text/javascript' if n.endswith('.js') else guess_type(n)[0] or 'application/octet-stream')
     if re.search(r'\.(js|css|html)$',n):b=gzip.compress(b,1);s.send_header('Content-Encoding','gzip')
    if st!=304:s.send_header('Content-Length',str(len(b)))
    s.end_headers();s.wfile.write(b)
  class T(ThreadingHTTPServer):request_queue_size=256;daemon_threads=True
  s.srv=T(('127.0.0.1',0),Q);threading.Thread(target=s.srv.serve_forever,daemon=True).start();s.url=f'http://localhost:{s.srv.server_address[1]}/'
 def goed(s):s.traag={};s.per={};s.fout={};s.dood=False
S=None;EERSTE='^'+re.search(r'<!-- SPEL -->\s*<script src="([\w-]+)\.js',open(D+'/index.html',encoding='utf-8').read())[1]+r'\.js' # het eerste script van het spel: de rest wacht daarop
STAND="{vl:3,m:{ijzer:7,ijs:5},geb:{kas:1},les2:9,op1:2,rel:{Moon:1}}"
# wacht tot de pagina rust heeft (ook na een herstart uit zichzelf) en vertel wat er draait
def stand(g):
 for _ in range(150):
  try:
   r=g.evaluate("()=>document.readyState==='complete'&&typeof Smid!=='undefined'?{i:self.__i,v:[...new Set(self.__v)],start:!document.getElementById('start').hidden,sm:Smid.s.m?.ijzer,geb:Smid.s.geb?.kas}:null")
   if r:
    g.wait_for_timeout(700);q=g.evaluate("()=>document.readyState==='complete'&&self.__i")
    if q==r['i']:return r
  except Exception:pass
  g.wait_for_timeout(200)
 return{'i':None,'v':[],'start':False}
def start(g):
 try:g.goto(S.url,wait_until='commit',timeout=20000)
 except Exception as e:return{'i':None,'v':[],'start':False,'e':str(e)[:80]}
 return stand(g)
heel=lambda r:len(r['v'])==1 and r['v'][0]==r['i'] and r['start']
VAKKEN="async()=>{const o={};for(const k of await caches.keys())o[k]=(await(await caches.open(k)).keys()).length;return o}"
def sw_klaar(g,v,t=40):
 k=('sterren-' if v=='69' else 'sterrensmid-')+v
 for _ in range(t*2):
  try:
   if g.evaluate("""async([k,n])=>{const r=await navigator.serviceWorker.getRegistration();if(!r?.active||r.installing||r.waiting||r.active.state!=='activated'||!navigator.serviceWorker.controller||!await caches.has(k))return false;const c=await caches.open(k);return!!(await c.match('index.html')||await c.match('./'))&&(await c.keys()).length>n}""",[k,160]):return True
  except Exception:pass
  g.wait_for_timeout(500)
 return False
def deel(naam):
 def d(f):
  if ALLEEN and ALLEEN not in naam:return
  global S;S=Server();print('\n==',naam,flush=True);c=B.new_context(viewport={'width':393,'height':700},locale='nl-NL');g=c.new_page();fout=[];g.on('pageerror',lambda e:fout.append(str(e)[:200]))
  try:f(g,fout)
  except Exception as e:ok(naam+': liep vast',False,str(e)[:300])
  c.close();S.srv.shutdown()
 return d
# een voortgang klaarzetten buiten het spel om. Een draaiend spel bewaart een paar tellen na het openen zelf ook (tips), en op een traag toestel schreef dat hieroverheen: herhaal tot het spel hem zelf geladen heeft
def zet(g):
 for _ in range(5):
  g.evaluate(f"localStorage.setItem('sterren.smid',JSON.stringify({STAND}))");r=start(g)
  if zelfde(r):break
 return r
def eerst(g,v):
 S.v=v;r=start(g);ok(f'versie {v} start',heel(r) and r['i']==v,r);k=sw_klaar(g,v);r=zet(g);ok(f'versie {v} staat op het toestel',k and heel(r),(k,r,g.evaluate(VAKKEN)) if not k else '')
def zelfde(r):return r.get('sm')==7 and r.get('geb')==1
def zonder(g,v,n='zonder bereik'):
 S.dood=True;r=start(g);ok(f'{n}: versie {v} start, geen mengsel, opslag blijft',heel(r) and r['i']==v and zelfde(r),r);
 if r['start']:ok(f'{n}: 3D kan openen',g.evaluate("Reis.doos().then(b=>!!b.T,e=>String(e))")==True)
 S.dood=False
def over(g,fout,van,naar,traag={},per={},n=''):
 S.v=naar;S.traag=traag;S.per=per;L=[]
 for i in(1,2):
  r=start(g);L.append(r['i']);ok(f'{n}start {i} na de nieuwe versie: heel, opslag blijft (draait {r["i"]})',heel(r) and zelfde(r),r)
  if i==1:S.goed();k=sw_klaar(g,naar)
 ok(f'{n}uiterlijk bij de tweede start nieuw',L[1]==naar,L);ok(f'{n}nieuwe service worker heeft alles',k,g.evaluate(VAKKEN));g.wait_for_timeout(9500);v=g.evaluate(VAKKEN);ok(f'{n}oude kopieën opgeruimd',[q for q in v if re.match(r'sterren(smid)?-\d',q)]==['sterrensmid-'+naar],v);zonder(g,naar,n+'zonder bereik');ok(n+'geen fouten in de scripts',not fout,fout[:3]);return L
with sync_playwright() as p:
 B=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--mute-audio'])
 try:
  @deel('tellen')
  def _(g,fout):
   S.v='970';r=start(g);ok('eerste bezoek start',heel(r),r);n0=len(S.log);k=sw_klaar(g,'970');n1=len(S.log);dub=len([q for q in set(S.log) if '.js?v=' in q and S.log.count(q)>1]);ok('geen enkel script dubbel opgehaald',k and dub==0,dub);print('     verzoeken: start',n0,', met opslaan',n1)
   # niet zelf om plaatjes vragen, dat doet de app: alleen kijken of het vak vol raakt
   T=len(re.findall(r'"',g.evaluate("async()=>{const t=await(await fetch('sw.js')).text();return JSON.stringify(Function('return '+t.slice(t.indexOf('T=')+2,t.indexOf(';\\n',t.indexOf('T='))))())}")))//2;v=-1
   for _ in range(90):
    g.wait_for_timeout(1000);v=g.evaluate("async()=>(await(await caches.open('sterrensmid-970')).keys()).filter(q=>/\\.(jpg|webp|png)$/.test(q.url)).length")
    if v>=T:v=0;break
   ok('plaatjes aangevuld terwijl er niet gespeeld wordt',v==0,v);print('     met alle plaatjes',len(S.log));S.log.clear();r=start(g);g.wait_for_timeout(5000);print('     tweede bezoek',len(S.log),S.log);ok('tweede bezoek onder 10 verzoeken',heel(r) and len(S.log)<10,len(S.log));zet(g);zonder(g,'970')
  @deel('69 naar nieuw')
  def _(g,fout):eerst(g,'69');over(g,fout,'69','970')
  @deel('69 naar nieuw, index traag')
  def _(g,fout):eerst(g,'69');over(g,fout,'69','970',{r'index\.html':4})
  @deel('69 naar nieuw, scripts traag')
  def _(g,fout):eerst(g,'69');over(g,fout,'69','970',{r'(smid|veld|teksten|basis)\.js':4})
  @deel('nieuw naar nieuwer')
  def _(g,fout):
   eerst(g,'970');L=over(g,fout,'970','971');ok('nieuwe versie al bij de eerste start',L[0]=='971',L)
  @deel('nieuw naar nieuwer, index traag')
  def _(g,fout):eerst(g,'970');over(g,fout,'970','971',{r'index\.html':4})
  @deel('nieuw naar nieuwer, scripts traag')
  def _(g,fout):eerst(g,'970');over(g,fout,'970','971',{r'(smid|veld|teksten|basis)\.js':4})
  @deel('69 blijft liggen, twee versies overgeslagen')
  def _(g,fout):eerst(g,'69');over(g,fout,'69','971')
  @deel('sw.js loopt achter op index.html')
  def _(g,fout):
   eerst(g,'970');S.v='971';S.per={r'^sw\.js':'970'};r=start(g);ok('pagina 971 onder service worker 970: heel',heel(r) and r['i']=='971' and zelfde(r),r);g.wait_for_timeout(3000);zonder(g,'970','daarna zonder bereik');S.per={};start(g);ok('komt goed zodra sw.js er is',sw_klaar(g,'971'));zonder(g,'971')
  @deel('index.html loopt achter op de service worker')
  def _(g,fout):
   eerst(g,'971');S.per={r'index\.html':'970'};r=start(g);ok('oude index van een trage server telt niet',heel(r) and r['i']=='971',r)
  @deel('tussenopslag van GitHub geeft nog een oud script')
  def _(g,fout):
   # die ene start is een mengsel (niet te voorkomen), maar het mag niet bewaard blijven
   eerst(g,'970');S.v='971';S.per={r'^(smid|veld)\.js':'970'};start(g);g.wait_for_timeout(5000);ok('niet bewaard',not sw_klaar(g,'971',1));zonder(g,'970','zonder bereik');S.goed();ok('oud script niet in het vak blijven liggen',not g.evaluate("async()=>!!(await(await caches.open('sterrensmid-971')).match('smid.js?v=971'))"))
   # een nieuw tabblad, zoals een echte herstart: in hetzelfde tabblad geeft de browser scripts uit zijn eigen geheugen, buiten de service worker om
   c=g.context;h=c.new_page();g.close();g=h;r=start(g);ok('daarna heel, opslag blijft',heel(r) and r['i']=='971' and zelfde(r),r);ok('en bewaard',sw_klaar(g,'971'));zonder(g,'971')
  @deel('zelfde, bij het eerste bezoek')
  def _(g,fout):
   S.v='971';S.per={r'^(smid|veld)\.js':'970'};start(g);g.wait_for_timeout(5000);S.goed();r=start(g);k=sw_klaar(g,'971');r=start(g);ok('na de tweede start heel en bewaard',k and heel(r),r)
  @deel('opslaan mislukt halverwege')
  def _(g,fout):
   eerst(g,'970');S.v='971';S.fout={r'three\.module|plan/dieren':500};r=start(g);ok('971 draait',heel(r) and r['i']=='971',r);g.wait_for_timeout(5000);ok('service worker 970 houdt het',not sw_klaar(g,'971',1));zonder(g,'970','half opgeslagen, zonder bereik');S.goed();r=start(g);ok('daarna alsnog',sw_klaar(g,'971') and heel(r));zonder(g,'971')
  @deel('spel komt later binnen')
  def _(g,fout):
   # de scripts van het spel hangen: het beginscherm moet er staan, een tik wordt onthouden, en er gaat niets stuk
   S.v='970';S.traag={r'^(veld|basis)\.js':22};t=time.time();g.goto(S.url,wait_until='commit');g.wait_for_selector('#start:not([hidden])');t1=time.time()-t;ok('knoppen staan er voor het spel binnen is',t1<15 and g.evaluate("typeof Basis==='undefined'"),round(t1,1));lees=lambda:g.evaluate("+(/scaleX\\((.*)\\)/.exec(document.querySelector('#stlaad u')?.style.transform)?.[1]??-1)");f=lees();stil=0
   # wachten tot de balk een tel stilstaat: dan is alles binnen behalve de twee die hangen (die houden het 22 tellen vol)
   while stil<5 and time.time()-t<20:
    g.wait_for_timeout(200);n=lees();stil=stil+1 if n==f else 0;f=n
   ok('laadbalk staat bijna, niet helemaal vol',.9<f<1,f)
   g.click('#metbasis');g.wait_for_timeout(500);ok('tik onthouden, met uitleg',g.evaluate("metbasis.classList.contains('wacht')&&stlaad.innerText.trim().length>3&&!document.body.classList.contains('laag')"));g.screenshot(path=W+'/wacht.png');g.wait_for_timeout(15500);ok('geen fouten tijdens het wachten',not fout,fout[:3]);g.wait_for_function("typeof Basis!=='undefined'",timeout=40000);g.wait_for_function("document.body.classList.contains('laag')",timeout=15000);ok('daarna gaat het spel vanzelf open',g.evaluate("!opening.hidden||!basis.hidden"));ok('balk weg, geen fouten',g.evaluate("stlaad.hidden") and not fout,fout[:3])
   # een oude speler met van alles in zijn opslag, en geen enkel spelscript binnen: alles wat het beginscherm doet moet het zonder kunnen
   for wat,st in(('open tas',"{...%s,open:{ijzer:3},openG:{k:'p:Mars',x:1,z:2,tas:{ijs:2}},erv:4600,vl:40,sonde:{v:0}}"%STAND),('tocht teruggedraaid',"{...%s,vl:9}"%STAND)):
    c=B.new_context(viewport={'width':393,'height':700},service_workers='block',locale='nl-NL');h=c.new_page();mis=[];h.on('pageerror',lambda e:mis.append(str(e)[:200]));S.goed();S.traag={EERSTE:28};h.add_init_script("if(!localStorage['sterren.smid']){const s=%s;localStorage['sterren.smid']=JSON.stringify(s);if(s.vl===9)localStorage['sterren.smid.vlucht']=JSON.stringify({...s,vl:8});localStorage['sterren.avond']=JSON.stringify({av:[20000,20001],g:{'p:Mars':1}})}"%st);h.goto(S.url,wait_until='commit');h.wait_for_selector('#start:not([hidden])');h.wait_for_timeout(17000);ok(f'beginscherm zonder enig spelscript, {wat}',not mis and h.evaluate("typeof Veld==='undefined'&&!start.hidden"),mis[:3]);h.wait_for_function("typeof Basis!=='undefined'&&stlaad.hidden",timeout=60000);ok('daarna compleet',not mis,(mis[:3],h.evaluate("[Smid.s.vl,Smid.s.m.ijzer]")));c.close()
   S.goed();S.fout={r'^veld\.js':500};c=B.new_context(service_workers='block');h=c.new_page();h.goto(S.url);h.wait_for_timeout(800);ok('spelscript mislukt: uitleg met opnieuw',h.evaluate("!document.querySelector('#opstart button').hidden&&!document.getElementById('opstart').classList.contains('weg')"));c.close()
 finally:
  B.close()
  if len(sys.argv)>2 and os.path.isdir(sys.argv[2]) and os.path.exists(W+'/wacht.png'):shutil.copy(W+'/wacht.png',sys.argv[2])
  shutil.rmtree(W,ignore_errors=True)
print('\nKLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
