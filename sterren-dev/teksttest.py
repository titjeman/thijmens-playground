# Speurt naar rare tekst in het spel: ontbrekende tekstsleutels, {x}, undefined, NaN, [object, lege sterrenbeelden, een kale sleutel op het scherm. In het Nederlands en in het Engels.
# python3 sterren-dev/teksttest.py [app] [uitmap] [nl|en]     Nederlandse resten in het Engels zoekt taaltest.py
import subprocess,time,sys,os,shutil,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';TALEN=[sys.argv[3]] if len(sys.argv)>3 else ['nl','en'];FOUT=[];MIS=set();gevonden={}
K=f'/tmp/tt{os.getpid()}';shutil.copytree(D,K);f=K+'/basistekst.js';t=open(f,encoding='utf-8').read()
a="const t = (k, o = {}) => (N[k]?.[taal] ?? geen(String(k)))";assert a in t,'basistekst.js is veranderd, pas deze test aan'
open(f,'w',encoding='utf-8').write(t.replace(a,"const t = (k, o = {}) => ((N[k]?.[taal] ?? ((window.__mis ??= new Set).add(String(k)), geen(String(k)))))"))
if 'ZONDERBEELD' not in open(K+'/index.html',encoding='utf-8').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)   # deze test leest, hij kijkt niet
P=str(8930+os.getpid()%60);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
SAVE={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'zuurstof':20,'titaan':12,'goud':4},'sch':{'schild':3,'motor':2,'ruim':2},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum keuken lab werkplaats'.split()},'begonnen':20400,'vl':9,'kr':9000,'leer':9,'les2':9,'bas':2,'bh':1,'welkom':1,'nvl':9,'nvq':[],'uitl':{'lucht':1,'warmte':1,'hitte':1,'stroom':1}}
SCAN=r"""()=>{const out=[],W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=W.nextNode()){const s=n.textContent.trim(),e=n.parentElement;if(!s||!e||/^(SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName)||!e.checkVisibility())continue;
 if(/\{\w+\}|undefined|NaN|\bnull\b|\[object|Infinity|sterrenbeeld \.|constellation \.|^[a-z]+(_[a-zA-Z0-9]+)+$|^[a-z]+[A-Z][a-zA-Z0-9]*$/.test(s))out.push(s.slice(0,110))}return out}"""
def main():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for taal in TALEN:
   c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,locale='en-GB' if taal=='en' else 'nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:FOUT.append(str(e)[:300]));n=[0]
   g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s);localStorage.setItem('sterren.taal','%s')"%(json.dumps(json.dumps(SAVE)),taal))
   def scan(waar):
    n[0]+=1
    for s in g.evaluate(SCAN):gevonden.setdefault(s,f'{taal} {waar}')
   def js(s,waar,ms=200):
    try:g.evaluate(s)
    except Exception as e:FOUT.append(f'{taal} {waar}: {str(e)[:200]}');return
    g.wait_for_timeout(ms);scan(waar)
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Veld!=='undefined'");scan('beginscherm');g.evaluate("Opening.nodig=()=>false;Klank.zet(false);Hemel.gebeurtenis=()=>null")
   # infopagina's: alle planeten, manen, sterrenbeelden en verre dingen, en een greep uit de sterren
   g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(600)
   for i in g.evaluate("(()=>{let n=0;return Object.keys(__sterren.App.obj).filter(i=>!i.startsWith('s:')||n++%900===0)})()"):js(f"__sterren.App.open(__sterren.App.obj[{json.dumps(i)}])",'info '+i,30)
   g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(400);g.evaluate("__sterren.App.basis()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(600);scan('basis');g.evaluate("Smid.s.erv=Niveau.TOT[24];Smid.s.nvl=25;Smid.s.nvq=[];Basis.g.kaartDicht()")
   for k in g.evaluate('Basis.TABS'):
    js(f"Basis.g.kaartDicht();Basis.paneel('{k}')",'paneel '+k)
    for i in range(min(30,g.evaluate("document.querySelectorAll('#bpan [data-tab],#bpan [data-wk]').length"))):js(f"document.querySelectorAll('#bpan [data-tab],#bpan [data-wk]')[{i}]?.click()",f'paneel {k} {i}',60)
   for k in dict.fromkeys(g.evaluate('Basis.KIESBAAR')+g.evaluate('Object.keys(Smid.BOUW)')):js(f"Basis.g.kaartDicht();Basis.paneel('');Basis.kies('{k}')",'gebouw '+k)
   js("Basis.g.kaartDicht();Basis.paneel('');Basis.kies('');bbouw.click()",'bouwen');js("Basis.kies('');Basis.sier(true)",'versieren');g.evaluate("Basis.sier(false)")
   for i in range(g.evaluate("Smid.bekend().length")):js(f"Basis.g.kaartDicht();Basis.kies('');Basis.paneel('pad');Plan.kies(Smid.bekend()[{i}].naam)",f'reiskaart {i}',120)
   g.evaluate("Plan.dicht();Basis.paneel('')")
   for w in(['p:Moon','p:Mars','m:Europa','m:Titan'] if taal=='nl' else ['m:Io','m:Ganymede']):
    g.evaluate("w=>{Basis.g?.kaartDicht?.();const A=__sterren.App,o=A.obj[w];Smid.s.tk=300;Tocht.kies('expeditie');A.veld(Smid.plek({n:o.naam,w:o.b,o}),{zaad:7})}",w);g.wait_for_function("laad.hidden&&!!Veld.v&&!Veld.v.af&&vwacht.hidden");g.wait_for_timeout(300);scan('landing '+w);js("document.querySelector('#vkaart:not([hidden]) .vk button')?.click();Veld.v.komt=0;Veld.v.ov&&(Veld.v.ov.weer=1e9);for(const j of Veld.v.ex?.J||[])j.weg=1",'veld '+w,500);js("vscan.click()",'scan '+w,800)
    for i in range(min(45,g.evaluate("Veld.v.dk.length"))):
     if g.evaluate("!Veld.v||Veld.v.af"):FOUT.append(f'{taal} {w}: landing stopte bij ding {i}');break
     js(f"(()=>{{const s=Veld.v,q=s.dk[{i}];s.o2=1;s.ov&&(s.ov.cond=1);if(!q||q.weg)return;s.x=q.x+1;s.z=q.z+.5;s.y=s.cy=s.H(s.x,s.z);s.op=true;s.vy=0}})()",f'{w} bij {i}',90);js("!vdoe.hidden&&vdoe.click()",f'{w} doe {i}',110);g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button:last-child')?.click()")
    js("vtas_.click()",'rugzak '+w);js("document.querySelector('#vzak .dichtk')?.click();vterug.click()",'pauze '+w,300);js("document.querySelector('#pauze [data-d=stop]')?.click()",'vraag '+w,300)
    # doodgaan: geen uitslagscherm, je wordt wakker op je basis met een kaartje
    g.evaluate("()=>{const s=Veld.v;if(!s||s.af)return;document.querySelector('#vkaart:not([hidden]) .vk button:last-child')?.click();s.flessen=0;if(s.ov)s.ov.v={};s.o2=.0001;Veld.dood?.('')}")
    try:g.wait_for_function("!basis.hidden&&veld.hidden&&!!document.getElementById('owk')&&!Ontwaak.bezig",timeout=60000)
    except Exception:FOUT.append(f'{taal} {w}: niet wakker geworden op de basis '+g.evaluate("JSON.stringify({basis:!basis.hidden,veld:!veld.hidden,o2:Veld.v?.o2,af:Veld.v?.af,fles:Veld.v?.flessen,kaart:vkaart.hidden?'':vkaart.innerText.slice(0,80),pauze:!pauze.hidden,zak:!vzak.hidden,bezig:Ontwaak.bezig,owk:!!document.getElementById('owk'),laad:!laad.hidden,tun:!!Veld.v?.tun})"));g.evaluate("Veld.v&&Veld.dicht();__sterren.App.terug()");g.wait_for_timeout(900)
    g.wait_for_timeout(300);scan('wakker na '+w)
   MIS.update(f'{taal} {k}' for k in g.evaluate("[...(window.__mis||[])]"));print(f'{taal}: {n[0]} schermen gelezen',flush=True);c.close()
  b.close()
try:main()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
for k in sorted(MIS):print('MIS  tekstsleutel ontbreekt:',k)
for s,w in gevonden.items():print('MIS  rare tekst:',repr(s),'@',w)
for e in dict.fromkeys(FOUT):print('FOUT',e)
n=len(MIS)+len(gevonden)+len(FOUT);print('KLAAR' if not n else f'{n} MIS');sys.exit(bool(n))
