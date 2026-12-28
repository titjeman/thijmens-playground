# Ontdek: van het beginscherm in drie tikken op Mars, het spel blijft ongemoeid, terug werkt vanaf elke stap, de getallen zijn overal gelijk en de Engelse kaart is Engels.
# python3 ontdektest.py [app] [uitmap]
import subprocess,time,sys,os,re,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/ontdek';os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8247','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else str(x)[:900],flush=True)
 if not v:F.append(n)
SMID="localStorage.getItem('sterren.smid')";STAAT="!loop.hidden||(typeof Staan!=='undefined'&&Staan.aan)";KAART="info.classList.contains('open')"
W=['p:Moon','p:Mercury','p:Venus','p:Mars','m:Io','m:Europa','m:Ganymede','m:Callisto','m:Titan','p:Pluto','m:enceladus','m:miranda','m:ceres','m:bennu']
GEB={'m':{'ijzer':60,'ijs':50},'sch':{'schild':2},'geb':{k:1 for k in'zon kas garage haven smelter museum'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':900,'les2':9,'nvl':4,'erv':200,'nvq':[],'min':{'hematiet':3}}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(w,h,init=''):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,device_scale_factor=1,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]))
   if init:g.add_init_script(init)
   g.goto('http://localhost:8247/');g.wait_for_function("typeof Meet!=='undefined'");g.wait_for_timeout(700);return c,g
  for w,h in((390,844),(375,667),(844,390)):
   m=f'{w}x{h}';c,g=nieuw(w,h);ok(m+' beide deuren in beeld',g.evaluate("[zonder,metbasis,metcam,metreis,stplek].every(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1&&r.height>=40})"))
   s0=g.evaluate(SMID);g.tap('#zonder');g.wait_for_timeout(600);ok(m+' Ontdek vraagt niets vooraf',g.evaluate("!document.querySelector('.vel.open')&&!app.hidden"))
   g.tap('#werelden [data-i="p:Mars"]');g.wait_for_timeout(900);ok(m+' Sta op de grond in beeld zonder vegen',g.evaluate("(()=>{const r=sta.getBoundingClientRect();return r.top>0&&r.bottom<=innerHeight&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===sta})()"));g.screenshot(path=f'{U}/{m}.png')
   g.tap('#sta');g.wait_for_function(STAAT);g.wait_for_timeout(1500);ok(m+' derde tik: je staat op Mars en het spel is niet veranderd',g.evaluate(STAAT) and g.evaluate(SMID)==s0,[s0,g.evaluate(SMID)])
   g.evaluate("history.back()");g.wait_for_timeout(700);ok(m+' terug: op de kaart van Mars',g.evaluate(f"!({STAAT})&&{KAART}&&/Mars/.test(tekst.innerText)"));g.evaluate("history.back()");g.wait_for_timeout(700);ok(m+' terug: aan de hemel',g.evaluate(f"!({KAART})&&!app.hidden"))
   if w==390:
    # je plek pas bij Wijs aan, één keer, en daarna gaat het vanzelf verder
    g.tap('#werelden [data-i="p:Mars"]');g.wait_for_timeout(500);g.locator('#wijsaan').tap();g.wait_for_function("plekv.classList.contains('open')");g.wait_for_timeout(500);g.locator('#plgoed').tap();g.wait_for_timeout(900);ok('Wijs aan vraagt één keer je plek en wijst daarna aan',g.evaluate("!document.querySelector('.vel.open')&&__sterren.App.doel()?.id==='p:Mars'"))
    g.tap('#werelden [data-i="p:Moon"]');g.wait_for_timeout(500);g.locator('#wijsaan').tap();g.wait_for_timeout(700);ok('de tweede keer vraagt hij niets',g.evaluate("!document.querySelector('.vel.open')&&__sterren.App.doel()?.id==='p:Moon'"))
    if g.evaluate("typeof Staan!=='undefined'"):
     # met staan.js erbij: Mars én een kleine wereld openen echt Sta op de grond, niet de terugval
     for i,n in(('p:Mars','Mars'),('m:enceladus','Enceladus')):
      g.evaluate(f"__sterren.App.open(__sterren.App.obj['{i}'])");g.wait_for_timeout(600);s1=g.evaluate(SMID);g.locator('#sta').tap();g.wait_for_function('Staan.aan');g.wait_for_timeout(1500);ok(n+': Staan opent, spel ongemoeid',g.evaluate(SMID)==s1);g.screenshot(path=f'{U}/staan-{n}.png');g.evaluate("history.back()");g.wait_for_timeout(900);ok(n+': terug op de kaart',g.evaluate(f"!({STAAT})&&{KAART}&&tekst.innerText.includes('{n}')"));g.evaluate("history.back()");g.wait_for_timeout(700)
   c.close()
  # getallen: kaart tegen het planscherm en werelden.js, vaste volgorde, en geen gat in de tekst
  c,g=nieuw(390,844)
  r=g.evaluate("""W=>{const A=__sterren.App,O=A.obj,u=[],vol=new Set;for(const i of W){const o=O[i];A.open(o);const b=o.b,z=[...tekst.querySelectorAll('.zes dd')].map(e=>e.textContent),t=[...tekst.querySelectorAll('.zes dt')].map(e=>e.textContent).join('|'),p=o.klein?Smid.plek({bron:b,n:o.naam}):Smid.plek({n:o.naam,w:b,o}),f=Object.fromEntries(Weet.van(p).f.map(q=>[q.i,q.w]));
   if(z.length!==6)u.push(b+' '+z.length+' getallen');if(f.dag&&f.dag!==z[3])u.push(b+' dag '+f.dag+' / '+z[3]);if(f.sprong&&b!=='bennu'&&!t.includes(f.sprong))u.push(b+' sprong '+f.sprong+' / '+t);for(const k of['warm','koud'])if(f[k]&&!z[0].includes(f[k]))u.push(b+' '+k+' '+f[k]+' / '+z[0]);
   const m=Metingen.van(p),w=WERELD[b];for(const q of m.slice(0,2))if(q<w.tmin-16||q>w.tmax+16)u.push(b+' landing '+q+' buiten '+w.tmin+'..'+w.tmax);
   vol.add([...diep.querySelectorAll('.dl')].map(e=>e.id).join());if(/undefined|NaN|\\{\\w+\\}|null/.test(info.textContent))u.push(b+' gat in de tekst')}A.sluit();return[u,[...vol]]}""",W)
  ok('getallen gelijk op kaart, plan en landing',not r[0],r[0]);ok('elke wereld heeft dezelfde delen in dezelfde volgorde',r[1]==['dl-grond,dl-hemel,dl-binnen,dl-missies,dl-weetjes,dl-bronnen'],r[1])
  r=g.evaluate("""async W=>{const A=__sterren.App,u=[];for(const i of W.concat(['p:Jupiter','p:Saturn','p:Uranus','p:Neptune','m:Earth'])){A.open(A.obj[i]);await new Promise(r=>setTimeout(r,60));for(const e of diep.querySelectorAll('.dl')){e.open=true;await new Promise(r=>setTimeout(r,60));if(e.scrollHeight<90)u.push(i+e.id+' leeg');for(const q of e.querySelectorAll('canvas'))if(!q.width||q.clientWidth<200)u.push(i+' '+q.className+' '+q.width)}if(info.scrollWidth>info.clientWidth+1)u.push(i+' te breed')}A.sluit();return u}""",W);ok('elk deel klapt open en tekent',not r,r);c.close()
  # Engels
  c,g=nieuw(390,844,"localStorage.setItem('sterren.taal','en')");ok('Engels: de deuren',g.inner_text('#zonder b')=='Explore' and g.inner_text('#metbasis b')=='Play')
  r=g.evaluate("""W=>{const A=__sterren.App,u=[];for(const i of W){A.open(A.obj[i]);for(const e of info.querySelectorAll('.hkaart'))e.remove();const w=document.createTreeWalker(info,4);while(w.nextNode()){const t=w.currentNode.data,e=w.currentNode.parentElement;if(e.closest('[hidden]'))continue;const m=t.match(/(^|[^\\p{L}])(de|het|een|van|niet|geen|zijn|naar|met|uur|jaar|dagen|keer|aarde|maan|zon|ijs|en|je)(?=$|[^\\p{L}])/iu);if(m)u.push(i+': '+t.slice(0,60))}}A.sluit();return u}""",W);ok('Engels: geen Nederlands op de kaarten',not r,r[:12]);g.evaluate("__sterren.App.open(__sterren.obj['m:Europa'])");g.wait_for_timeout(1200);g.screenshot(path=U+'/en.png');c.close()
  # van het planscherm naar de kaart en terug
  c,g=nieuw(390,844,"localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(GEB)));g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(1200);g.evaluate("Basis.paneel('pad');Plan.kies('Mars')");g.wait_for_timeout(700);g.screenshot(path=U+'/plan.png')
  g.locator('#bplan .pkr [data-hm="info:p:Mars"]').tap();g.wait_for_function(KAART);g.wait_for_timeout(700);g.screenshot(path=U+'/plankaart.png');ok('Bekijk deze wereld opent de kaart van Mars',g.evaluate("/Mars/.test(tekst.innerText)"));s0=g.evaluate(SMID);g.locator('#sta').tap();g.wait_for_function(STAAT);g.wait_for_timeout(1200);ok('staan vanaf het planscherm',g.evaluate(STAAT));g.evaluate("history.back()");g.wait_for_timeout(900);ok('terug: hetzelfde planscherm, nog op Mars',g.evaluate(f"!({STAAT})&&Plan.aan&&!{KAART}&&/Mars/.test(bplan.querySelector('.pk').innerText)"),g.evaluate("[Plan.aan,info.className,loop.hidden]"))
  g.locator('#bplan .pkr [data-hm="info:p:Mars"]').tap();g.wait_for_function(KAART);g.wait_for_timeout(500);g.evaluate("history.back()");g.wait_for_timeout(700);ok('kaart dicht: hetzelfde planscherm',g.evaluate(f"Plan.aan&&!{KAART}&&/Mars/.test(bplan.querySelector('.pk').innerText)"));c.close();b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
