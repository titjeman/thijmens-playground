# Hoe een landing afloopt. python3 sterren-dev/uitslagtest.py [app] [uitmap]
# goed: opstijgen bij de lander geeft het uitslagscherm; wat daar staat klopt met wat er in je silo komt, en alles past in beeld (rechtop, plat en klein plat, in twee talen).
# stop: ver van de lander stoppen brengt je meteen naar je basis, zonder uitslagscherm; je rugzak blijft liggen. dood: nooit een uitslagscherm, je wordt wakker op je basis met een kaartje, je rugzak ligt er nog en je lander is thuis.
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/uitslag';os.makedirs(U,exist_ok=True);F=[]
K=f'/tmp/ut{os.getpid()}';shutil.copytree(D,K)
if 'ZACHT' in os.environ and 'ZONDERBEELD' not in open(K+'/index.html').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)   # zonder grafische kaart: alles behalve het tekenen
P=str(8830+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else json.dumps(x,ensure_ascii=False)[:900],flush=True)
 if not v:F.append(n)
SAVE={'m':{'ijzer':20,'ijs':20,'koolstof':10},'sch':{'schild':2,'motor':2,'ruim':2},'geb':{'zon':1,'kas':1},'begonnen':20400,'vl':9,'kr':300,'leer':9,'les2':9,'bas':2,'bh':1,'welkom':1,'nvl':9,'nvq':[],'uitl':{'lucht':1,'warmte':1,'hitte':1,'stroom':1}}
# valt er tekst buiten het scherm of zijn vak, ligt een knop achter iets, of staat er iets raars?
PAST="""sel=>{const V=document.querySelector(sel),W=Scherm.W?.()??innerWidth,B=innerHeight,uit=[];for(const e of V.querySelectorAll('button')){const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(r.width&&(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>B+1||!e.contains(h)))uit.push('knop '+e.innerText)}
 for(const e of V.querySelectorAll('h3,h4,p,b,span,dt,dd,li,button')){if(!e.offsetWidth)continue;const r=e.getBoundingClientRect();if(r.left<-1||r.right>innerWidth+1)uit.push('buiten beeld: '+e.innerText.slice(0,40));if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible')uit.push('afgesneden: '+e.innerText.slice(0,40))}
 if(/undefined|NaN|\\{\\w+\\}|\\[object|\\bnull\\b/.test(V.innerText))uit.push('rare tekst: '+V.innerText.slice(0,200));return uit}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(w=844,h=390,en=0):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='en-GB' if en else 'nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:F.append('fout '+str(e)[:200]) or print('FOUT',str(e)[:300],flush=True))
   g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s);localStorage.setItem('sterren.taal','%s')"%(json.dumps(json.dumps(SAVE)),'en' if en else 'nl'))
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Veld!=='undefined'");g.evaluate("Opening.nodig=()=>false;Klank.zet(false);Hemel.gebeurtenis=()=>null;__sterren.App.basis()");g.wait_for_function("laad.hidden&&!!Basis.sc");return g
  def land(g,w):
   g.evaluate("w=>{const A=__sterren.App,o=A.obj[w];Smid.s.tk=200;Tocht.kies('expeditie');window.__vuit=0;new MutationObserver(()=>setTimeout(()=>{if(vuit.checkVisibility())window.__vuit=1},250)).observe(vuit,{attributes:true});A.veld(Smid.plek({n:o.naam,w:o.b,o}),{zaad:7})}",w);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("()=>{document.querySelector('#vkaart:not([hidden]) .vk button')?.click();const s=Veld.v;s.komt=0;s.ex.klaarV=1;if(s.ov)s.ov.weer=1e9;for(const j of s.ex.J||[])j.weg=1}");g.wait_for_timeout(400)
  # buit in je rugzak en in de lander; geeft terug wat er in de silo bij hoort te komen
  VUL="""()=>{const s=Veld.v;s.ruim={ijs:2};s.tas={};s.kg=0;Veld.pak({hematiet:3,opaal:2});s.duurt=412;window.__voor={...Smid.s.m};window.__kr=Smid.s.kr;const u={...s.ruim},m=Mineralen.naarStof(s.tas);for(const k in m)u[k]=(u[k]||0)+m[k];return{u,tas:{...s.tas}}}"""
  ER="()=>{const u={};for(const k in Smid.s.m){const d=Smid.s.m[k]-(window.__voor[k]||0)-(k==='ijs'&&Smid.geb('kas')?2:0);/* je kas geeft bij elke thuiskomst 2 water, los van je buit */if(d)u[k]=d}return u}"
  # ---- goed
  for w,h,en,wereld in((844,390,0,'p:Mars'),(390,844,0,'p:Mars'),(667,375,1,'m:Europa')):
   n=f'{w}x{h} {"en" if en else "nl"}';g=nieuw(w,h,en);land(g,wereld);wil=g.evaluate(VUL);g.evaluate("()=>{const s=Veld.v;s.x=0;s.z=5.5;s.y=s.cy=s.H(0,5.5)}");g.wait_for_timeout(300);g.tap('#vterug');g.wait_for_timeout(250);g.tap('#pauze [data-d=stop]');g.wait_for_selector('#vkaart:not([hidden]) .vk button');g.wait_for_timeout(250);ok(f'{n}: de vraag bij de lander past in beeld',not(r:=g.evaluate(PAST,'#vkaart')),r);g.screenshot(path=f'{U}/{w}-vraag.png')
   g.evaluate("document.querySelector('#vkaart .vk button').click()")
   try:g.wait_for_selector('#vuit:not([hidden])',timeout=60000)
   except Exception:ok(f'{n}: uitslag verschijnt na het opstijgen',False,g.evaluate("vkaart.innerText+' | '+vmeld.innerText"));g.screenshot(path=f'{U}/{w}-mis.png');g.close();continue
   g.wait_for_timeout(4200);g.screenshot(path=f'{U}/{w}-goed.png');r=g.evaluate("()=>({k:vuit.className,u:Object.fromEntries([...document.querySelectorAll('#vuit .ur section:not(.nw):not(.kwijt) .ud')].map(e=>[e.querySelector('span').textContent,+e.querySelector('b').dataset.n])),tel:[...document.querySelectorAll('#vuit .ud b')].every(e=>parseInt(e.textContent)===+e.dataset.n),knop:[...document.querySelectorAll('#vuit [data-u]')].map(e=>e.dataset.u)})");er=g.evaluate(ER);naam=g.evaluate("u=>Object.fromEntries(Object.entries(u).map(([k,n])=>[BT.t(k),n]))",er)
   ok(f'{n}: uitslagscherm van een goede tocht',r['k']=='goed' and 'basis' in r['knop'],r);ok(f'{n}: wat er in de lander en je rugzak zat, is in de silo',all(er.get(k,0)>=v for k,v in wil['u'].items()),[wil,er]);ok(f'{n}: het scherm noemt precies wat erbij kwam, en is klaar met tellen',r['u']==naam and r['tel'],[r,naam]);ok(f'{n}: alles past in beeld',not(q:=g.evaluate(PAST,'#vuit')),q)
   g.tap('#vuit [data-u=basis]');g.wait_for_function("veld.hidden&&!basis.hidden&&laad.hidden");ok(f'{n}: de knop brengt je naar je basis',g.evaluate("!Veld.v&&!Smid.s.open"));g.close()
  # ---- stoppen ver van de lander: rugzak blijft liggen, lander is veilig
  g=nieuw();land(g,'p:Mars');g.evaluate(VUL);g.evaluate("()=>{const s=Veld.v;s.x=40;s.z=20;s.y=s.cy=s.H(40,20)}");g.wait_for_timeout(300);g.tap('#vterug');g.wait_for_timeout(250);g.tap('#pauze [data-d=stop]');g.wait_for_selector('#vkaart:not([hidden]) .vk button');g.wait_for_timeout(250);g.screenshot(path=f'{U}/stop-vraag.png');ok('stoppen: de vraag past in beeld',not(r:=g.evaluate(PAST,'#vkaart')),r);g.get_by_role('button',name=g.evaluate("BT.t('stopJa')")).tap();g.wait_for_function("veld.hidden&&!basis.hidden&&laad.hidden");g.wait_for_timeout(900);g.screenshot(path=f'{U}/stop.png')
  r=g.evaluate("()=>({vuit:window.__vuit,graf:Object.values(Smid.s.graf||{}).map(q=>q.tas)})");er=g.evaluate(ER);ok('stoppen: je bent meteen thuis, je rugzak blijft liggen, en wat in de lander lag is thuis',not r['vuit'] and r['graf']==[{'hematiet':3,'opaal':2}] and er.get('ijs') in(2,4),[r,er])
  # ---- dood: wakker op de basis, zonder uitslagscherm
  for w,h,en,naam,js in((844,390,0,'lucht',"s.flessen=0;s.ov.v={};s.o2=.0001"),(390,844,1,'kou',"s.ov.oorzaak='kou';s.ov.cond=-9"),(667,375,0,'hitte',"s.ov.oorzaak='hitte';s.ov.cond=-9")):
   g.close();g=nieuw(w,h,en);land(g,'p:Mars');g.evaluate(VUL);g.evaluate("()=>{const s=Veld.v;s.x=40;s.z=20;s.y=s.cy=s.H(40,20);"+js+"}");g.wait_for_function("!basis.hidden&&veld.hidden&&!!document.getElementById('owk')&&!Ontwaak.bezig");g.wait_for_timeout(900);g.screenshot(path=f'{U}/dood-{naam}.png');er=g.evaluate(ER)
   r=g.evaluate("()=>{const k=owk.getBoundingClientRect(),d=[...document.querySelectorAll('#bhud button,#bhoek button,#bbar button,#bloop,#bspring,#bdoe,#bstok')].filter(e=>e.checkVisibility()).filter(e=>{const r=e.getBoundingClientRect();return r.left<k.right-1&&r.right>k.left+1&&r.top<k.bottom-1&&r.bottom>k.top+1}).map(e=>e.id||e.innerText);return{t:owk.innerText,vuit:window.__vuit,graf:Object.values(Smid.s.graf||{}).map(q=>q.tas),past:k.left>=0&&k.right<=innerWidth&&k.bottom<=innerHeight,over:d}}")
   ok(f'dood door {naam}: geen uitslagscherm, wel een kaartje op je basis',not r['vuit'] and len(r['t'])>15 and len(r['t'])<240 and not any(q in r['t'] for q in('undefined','NaN','{')),r);ok(f'dood door {naam}: het kaartje past en ligt over geen knop',r['past'] and not r['over'],r);ok(f'dood door {naam}: rugzak ligt er nog, lander is thuis',r['graf']==[{'hematiet':3,'opaal':2}] and er.get('ijs') in(2,4),[r,er])
  g.close();b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR' if not F else f'{len(F)} MIS: '+'; '.join(F));sys.exit(bool(F))
