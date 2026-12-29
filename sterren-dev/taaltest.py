# Zet het spel op Engels, loopt elk scherm na en zoekt Nederlandse resten. python3 sterren-dev/taaltest.py [app] [uitmap] [deel,deel]   delen: hemel, info, basis, landing, reis, staan
# Hoe hij Nederlands herkent: elk woord dat in de tweetalige tabellen (BT.N) wel in het Nederlands en nooit in het Engels voorkomt, plus een lijst gewone woorden. Eén zo'n woord is genoeg.
import subprocess,time,sys,os,json,re
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else ['hemel','info','basis','landing','reis','staan'];F=[];FOUT=[]
P=str(8740+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
# namen en woorden die in beide talen kunnen: eigennamen van plaatsen, missies en mensen
MAG=set('''van der den het de la loon thijmen wierden huygens hubble allen augustus v al bent begin monster lied gruis net oven spin o halley partner u'''.split())
GEWOON='''de het een niet je jouw jij naar wordt worden zijn staat deze hier maar ook dan geen nog kun kunt bij voor uit aan als dat die dit wat waar hoe veel meer minder tussen boven onder ongeveer graden lichtjaar kilometer doorsnede helderste geen hoog zuid oost noord noorden zuiden oosten westen ster sterren maan aarde zon planeet manen nooit altijd vandaag morgen gisteren uur minuten dagen jaar maand terug sluiten verder klaar lees voor wijs toon nu zo ja nee weet leer gemeten berekend verzonnen echt zwakke felle heldere grote kleine'''.split()
SAVE={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'zuurstof':20,'titaan':12,'goud':4},'sch':{'schild':2,'motor':2,'ruim':1},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum keuken lab werkplaats'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':9000,'bh':1,'welkom':1,'leer':9,'sp':{'plaat':8,'glas':6},'les2':9,'kn':19,'mon':{'pekel':1},'ut':{'seismo':1},'ger':{'schaduw':1,'spiegel':1},'rel':{'Moon':1,'Mercury':1,'Callisto':1,'Venus':1},'min':{}}
VANG="""()=>{const N=BT.N,R=/[a-zà-ÿ]+(?:[’'-][a-zà-ÿ]+)*/gi,en=new Set,nl=new Set,w=(s,g)=>{for(const q of String(s).replace(/<[^>]*>|\\{\\w+\\}/g,' ').match(R)||[])g.add(q.toLowerCase())};for(const k in N)if(Array.isArray(N[k])){w(N[k][0],nl);w(N[k][1],en)}for(const q of en)nl.delete(q);window.__nl=nl;
 window.__zie=(waar,sel)=>{const U=[];const doe=(s,e)=>{s=s.trim();if(s.length>1)U.push(s)};const W=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;while(n=W.nextNode()){if(n.nodeType===3){const e=n.parentElement;if(!e||/^(SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName)||!n.data.trim())continue;if(e.checkVisibility())doe(n.data,e)}else for(const a of['aria-label','title','placeholder','alt']){const v=n.getAttribute(a);if(v&&n.checkVisibility())doe(v,n)}}return U};
 return[...nl]}"""
gezien={}
def main():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(save=SAVE,w=390,h=844):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='en-GB',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:FOUT.append(str(e)[:300]))
   for n,v in(('smid',save),('plek',{'lat':52.3592,'lon':6.5933,'naam':'Wierden','bron':'stad'}),('tip1',1)):g.add_init_script("if(!localStorage.getItem('sterren.%s'))localStorage.setItem('sterren.%s',%s)"%(n,n,json.dumps(json.dumps(v))))
   g.add_init_script("localStorage.setItem('sterren.taal','en')");g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");W=g.wait_for_timeout;W(500);NL.update(g.evaluate(VANG));g.evaluate("Klank.zet(false);Opening.nodig=()=>false");return g
  NL=set(GEWOON)
  def zie(g,waar):
   try:
    for s in g.evaluate("w=>__zie(w)",waar):gezien.setdefault(s,waar)
   except Exception as e:FOUT.append(f'{waar}: {str(e)[:160]}')
  def js(g,s,waar,ms=350):
   try:g.evaluate(s)
   except Exception as e:FOUT.append(f'{waar}: {str(e)[:160]}');return
   g.wait_for_timeout(ms);zie(g,waar)
  g=nieuw();zie(g,'start')
  if 'hemel' in DEEL or 'info' in DEEL:
   g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(2500);zie(g,'hemel')
   if 'hemel' in DEEL:
    for v in('menu','lijst','plekv','kompasv','ondv','avond','logboek','kalender','tijdm','opties'):js(g,f"document.querySelectorAll('.vel.open').forEach(e=>0);__sterren.App.vel('{v}')",'vel '+v,700)
    # elke knop van het menu, zoals een speler hem opent
    n=g.evaluate("[...document.querySelectorAll('#menu button')].map(b=>b.id||b.textContent)")
    for i,k in enumerate(n):js(g,f"__sterren.App.sluit();__sterren.App.vel('menu');document.querySelectorAll('#menu button')[{i}].click()",'menu '+k,900);g.evaluate("()=>{if(document.querySelector('.scherm:not([hidden])'))__sterren.App.terug();else __sterren.App.sluit()}");g.wait_for_timeout(500)
   if 'info' in DEEL:
    ids=g.evaluate("(()=>{const o=__sterren.App.obj,k=Object.keys(o),n={};return k.filter(i=>{const s=i.slice(0,2);n[s]=(n[s]||0)+1;return s!=='s:'||typeof STERTEKST!=='undefined'&&STERTEKST[i.slice(2)]||n[s]%400===0})})()");print('infopagina’s',len(ids),flush=True)
    for i in ids:js(g,f"__sterren.App.open(__sterren.App.obj[{json.dumps(i)}]);document.querySelectorAll('#info details').forEach(d=>d.open=true)",'info '+i,60)
   g.close()
  if 'basis' in DEEL or 'landing' in DEEL:
   g=nieuw(w=844,h=390);g.evaluate("__sterren.App.basis()");g.wait_for_function("laad.hidden&&typeof Basis!=='undefined'&&!!Basis.sc");g.wait_for_timeout(1500);zie(g,'basis')
   if 'basis' in DEEL:
    g.evaluate("Hemel.gebeurtenis=()=>null;for(const i of Mineralen.alle)(Smid.s.min??={})[i]=2;Smid.s.erv=Niveau.TOT[24];Smid.s.nvl=25;Smid.s.nvq=[];Basis.g.kaartDicht()")
    for k in g.evaluate('Basis.TABS'):
     js(g,f"Basis.g.kaartDicht();Basis.paneel('{k}')",'paneel '+k)
     for i in range(min(40,g.evaluate("document.querySelectorAll('#bpan [data-tab],#bpan [data-wk],#bpan summary').length"))):js(g,f"document.querySelectorAll('#bpan [data-tab],#bpan [data-wk],#bpan summary')[{i}]?.click()",f'paneel {k} {i}',120)
    for k in g.evaluate('Basis.KIESBAAR'):js(g,f"Basis.g.kaartDicht();Basis.paneel('');Basis.kies('{k}')",'kies '+k)
    js(g,"Basis.g.kaartDicht();Basis.paneel('');Basis.kies('');Basis.sier(true)",'versieren');js(g,"Basis.sier(false);bbouw.click()",'bouwen')
    for i in range(g.evaluate("Smid.bekend().length")):js(g,f"Basis.g.kaartDicht();Basis.kies('');Basis.paneel('pad');Plan.kies(Smid.bekend()[{i}].naam)",f'plan {i}',500)
    g.evaluate("Plan.dicht()");js(g,"Basis.g.kaartDicht();binstel.click()",'instellingen',500)
    # alle berichten en teksten die het spel kan zeggen
    for k,s in g.evaluate("Object.entries(BT.N).filter(([k,v])=>Array.isArray(v)&&typeof v[1]==='string').map(([k,v])=>[k,v[1]])"):gezien.setdefault(s,'tabel '+k)
   if 'landing' in DEEL:
    for w in('p:Mars','m:Titan','m:Europa','x:bennu','s:37279'):
     g.evaluate("w=>{Basis.g?.kaartDicht?.();const A=__sterren.App,o=A.obj[w];Smid.s.tk=300;A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(w[0]=='s'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}",w);g.wait_for_timeout(500);zie(g,'laden '+w);g.wait_for_function("laad.hidden&&!!Veld.v&&!Veld.v.af&&vwacht.hidden");g.wait_for_timeout(700);zie(g,'landing '+w)
     js(g,"document.querySelector('#vkaart:not([hidden]) .vk button')?.click();Veld.v.komt=0;Veld.v.ov&&(Veld.v.ov.weer=1e9)",'landing los '+w,1500);js(g,"vscan.click()",'scan '+w,1500)
     for i in range(min(40,g.evaluate("Veld.v.dk.length"))):
      js(g,f"(()=>{{const s=Veld.v,q=s.dk[{i}];if(!q||q.weg)return;s.o2=1;s.x=q.x+1;s.z=q.z+.5;s.y=s.cy=s.H(s.x,s.z);s.op=true;s.vy=0}})()",f'{w} bij {i}',160);js(g,"!vdoe.hidden&&vdoe.click()",f'{w} doe {i}',200);g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button:last-child')?.click()")
     js(g,"vtas_.click()",'tas '+w,400);js(g,"document.querySelector('#vzak .dichtk')?.click();vpakk.click()",'pak '+w,400);js(g,"document.querySelector('#vkaart:not([hidden]) .vk button:last-child')?.click();vterug.click()",'pauze '+w,400);js(g,"document.querySelector('[data-d=instel]')?.click()",'instel '+w,400)
     g.evaluate("(()=>{const s=Veld.v;if(!s.af)Veld.einde(true)})()");g.wait_for_timeout(9000);zie(g,'uitslag '+w);g.evaluate("(()=>{Veld.v&&Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(700)
   g.close()
  if 'reis' in DEEL:
   g=nieuw();g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(1500);js(g,"Tour.start()",'tour',900)
   for i in range(6):js(g,"[...document.querySelectorAll('#tour button')].at(-1)?.click()",f'tour {i}',700)
   for w in('p:Moon','p:Mars','p:Saturn','s:32349','d:M31','r:25544','x:ceres'):
    g.evaluate("()=>{const A=__sterren.App;if(document.body.classList.contains('laag'))A.terug();else A.sluit()}");g.wait_for_timeout(900)
    js(g,f"(()=>{{const A=__sterren.App,o=A.obj[{json.dumps(w)}];o&&A.reis(o)}})()",'reis '+w,1500)
    for i in range(12):
     g.wait_for_timeout(1200);zie(g,'reis '+w)
     if i%4==3:js(g,"document.querySelector('#rknop button')?.click()",'reis knop '+w,300)
   g.evaluate("()=>{if(document.body.classList.contains('laag'))__sterren.App.terug()}");g.wait_for_timeout(900);js(g,"Smid.s.tk=300;__sterren.App.reus('Jupiter')",'reus',1500)
   for i in range(12):g.wait_for_timeout(1500);zie(g,'reus')
   g.close()
  if 'staan' in DEEL:
   g=nieuw()
   for w in('p:Moon','p:Mars','m:Titan','m:Io','s:32349','s:71683'):
    g.evaluate("w=>{const A=__sterren.App,o=A.obj[w];A.sta(o.b||o.id)}",w);g.wait_for_timeout(1200);zie(g,'laden staan '+w);g.wait_for_function("laad.hidden");g.wait_for_timeout(2500);zie(g,'staan '+w)
    for i in range(min(30,g.evaluate("[...document.querySelectorAll('button')].filter(b=>b.checkVisibility()).length"))):
     js(g,f"(()=>{{const b=[...document.querySelectorAll('button')].filter(b=>b.checkVisibility())[{i}];if(b&&!/close|back|^$/i.test((b.getAttribute('aria-label')||'')+b.textContent))b.click()}})()",f'staan {w} knop {i}',350)
    g.evaluate("__sterren.App.terug()");g.wait_for_timeout(700)
   g.close()
  b.close()
  ZEKER=set(GEWOON)-{'die','of','we','want','bad','hoe','of','over','wat','zon','ja','bij','je','de','het'};fout=0
  # Engelse woorden die toevallig in de Nederlandse lijst staan
  for s,waar in gezien.items():
   ws=[q.lower() for q in re.findall(r"[a-zA-ZÀ-ÿ]+(?:[’'-][a-zA-ZÀ-ÿ]+)*",s)];nl=[q for q in ws if q in NL and q not in MAG and q not in OOK]
   if nl:fout+=1;F.append(s);print('NL ',waar,'|',repr(s[:150]),nl[:6],flush=True)
  os.makedirs(sys.argv[2],exist_ok=True) if len(sys.argv)>2 else 0
  if len(sys.argv)>2:json.dump(gezien,open(sys.argv[2]+'/taal.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
  print(len(gezien),'teksten bekeken,',fout,'met Nederlands')
OOK=set('''die hoe want bad of over a an'''.split())
try:main()
finally:srv.kill()
for e in dict.fromkeys(FOUT):print('FOUT',e)
print('KLAAR' if not F and not FOUT else f'MIS {len(F)} Nederlands, {len(FOUT)} fouten');sys.exit(bool(F or FOUT))
