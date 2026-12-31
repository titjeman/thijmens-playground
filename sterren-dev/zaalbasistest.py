# Wat geopende zalen op je basis neerzetten (plekopen2.js, basis): een oude opslag met zes zalen, later alle elf, en een opslag zonder. Tikken, beelden, tekenopdrachten. python3 zaalbasistest.py <app> [beeldmap]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1];U=sys.argv[2] if len(sys.argv)>2 else '';F=[]
OUD={'m':{'ijzer':60,'ijs':50},'sch':{'schild':2,'motor':2,'ruim':1},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum'.split()},'klaar':{},'vl':19,'kr':140,'nv':{'koepel':3,'kas':2},'sp':{'plaat':8},'les2':9,'les3':1,'op1':2,'welkom':1,'nvl':14,'robotn':'Bas','rel':{'Moon':1,'Mars':1,'Io':1},'sga':3,'sg':1,'plo':{'Moon':{'o':1,'n':31,'w':1},'Europa':{'o':1,'n':0,'w':1},'Mercury':{'o':1,'n':0,'w':0}}}
srv=subprocess.Popen(['python3','-m','http.server','8184','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(op,w=844,h=390):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',(e.stack or str(e))[:500],flush=True)))
   g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(op)));g.goto('http://localhost:8184/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Opening.nodig=()=>false;Klank.zet(false);window.Hemel&&(Hemel.gebeurtenis=()=>null);metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(1500);return g
  rust=lambda g:(g.evaluate("()=>{for(let i=0;i<9&&!bkaart.hidden;i++)Basis.g.kaartDicht()}"),g.wait_for_timeout(250))
  g=nieuw(OUD);ok('oude opslag: drie zalen, drie dingen',g.evaluate("Plekopen2.basis.l.map(q=>q.k).join()")=='Moon,Europa,Mercury',g.evaluate("Plekopen2.basis.l.map(q=>[q.k,q.x,q.z])"))
  ok('niets kwijt',g.evaluate("Smid.s.kr===140&&Smid.s.rel.Io===1&&Smid.s.plo.Moon.n===31"));ok('volgende toon na Io-eerder: gewoon de eerstvolgende',g.evaluate("Signaal.aantal()===3&&Signaal.volgende()!=='Io'"),g.evaluate("Signaal.volgende()"))
  for _ in range(40):
   if g.evaluate("!!Plekopen.boek('Moon').b"):break
   rust(g)
  ok('de eerste keer gaat de camera erheen',g.evaluate("!!Plekopen.boek('Moon').b"));g.wait_for_timeout(1800);U and g.screenshot(path=U+'/b1eerst.jpg',type='jpeg',quality=72)
  g.evaluate("for(const k in Plekopen.alle())Plekopen.zet(k,{o:1,b:1})");g.wait_for_timeout(900);rust(g);ok('alle elf',g.evaluate("Plekopen2.basis.l.length")==11,g.evaluate("Plekopen2.basis.l.map(q=>[q.k,q.x,q.z])"))
  ok('niets staat in een gebouw of versiering',g.evaluate("Plekopen2.basis.l.every(q=>Object.values(Plattegrond.PLAATS).every(P=>Math.hypot(P[0]-q.x,P[1]-q.z)>P[2]+.8)&&Mooi.staat().every(o=>Math.hypot(o.x-q.x,o.z-q.z)>1.5))"))
  k=g.evaluate("()=>{const R=Basis.ren,G=Plekopen2.basis.groep,m=()=>{R.render(Basis.sc,Basis.cam);return[R.info.render.triangles,R.info.render.calls]};Basis.kijk(0,-2.6,99);const a=m();G.visible=false;const b=m();G.visible=true;return[a[0]-b[0],a[1]-b[1],a[0],a[1]]}");ok('samen hooguit 30 tekenopdrachten',k[1]<=30,k)
  for w,h in((844,390),(390,844),(667,375)):
   g.set_viewport_size({'width':w,'height':h});g.evaluate("Basis.kijk(0,-2.6,99)");g.wait_for_timeout(1500);U and g.screenshot(path=f'{U}/b2thuis-{w}.jpg',type='jpeg',quality=78)
  g.set_viewport_size({'width':844,'height':390});g.wait_for_timeout(500)
  for i,k in enumerate(g.evaluate("Plekopen2.basis.l.map(q=>q.k)")):
   rust(g);g.evaluate("i=>{Basis.paneel('');const q=Plekopen2.basis.l[i];Basis.kijk(q.x*.8,q.z+.5,24)}",i);g.wait_for_timeout(1100);P=g.evaluate("i=>{const q=Plekopen2.basis.l[i];return Basis.g.punt(q.x,.5,q.z)}",i);g.touchscreen.tap(P[0],P[1]);g.wait_for_timeout(260);ok('tik '+k,g.evaluate("i=>Plekopen2.basis.l[i].u>0",i),[g.evaluate("bzeg.textContent"),[round(x) for x in P[:2]]]);U and g.screenshot(path=f'{U}/b3-{k}.jpg',type='jpeg',quality=72)
  # je doel op de basis wijst naar een plek die op je wacht, hooguit één opening per dag
  rust(g);d=g.evaluate("()=>{Basis.paneel('');for(const k in Plekopen.alle())Plekopen.zet(k,{o:k==='Titan'?0:1,d:0});Smid.s.ger={pluim:1};Smid.s.sch.zuurstof=3;Smid.s.nv.koepel=9;Smid.s.tk=300;Smid.s.m={};Smid.s.oz=null;Smid.s.dbk={};Smid.s.kern={};for(let v=20;v<24;v++){Smid.s.vl=v;const q=SignaalBasis.doel(null);if(/vlonder/.test(q?.t)){q.doe();return q.t}}return JSON.stringify([SignaalBasis.doel(null)?.t,Werktafel.kandidaten().slice(0,3),Plekopen.wacht()?.naam,Plekopen.raad(null)])}");g.wait_for_timeout(900);ok('het doel wijst naar Titan',d=='Naar Titan: een oude vlonder',d);ok('  en kiest daar een gewone tocht',g.evaluate("document.querySelector('#bplan [data-tocht=\"ontdek\"]')?.getAttribute('aria-checked')")=='true');U and g.screenshot(path=U+'/b4plan.jpg',type='jpeg',quality=72);ok('  vandaag al iets geopend: dan niet',g.evaluate("(Plekopen.zet('Io',{d:Plekopen.dag()}),Plekopen.wacht())")is None)
  g.context.close();O=dict(OUD);O.pop('plo');g=nieuw(O);ok('zonder zalen staat er niets',g.evaluate("Plekopen2.basis.l.length===0&&Smid.s.kr===140"));O['plo']='kapot';g.context.close();g=nieuw(O);ok('kapotte opslag breekt niets',g.evaluate("Plekopen2.basis.l.length")==0);b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
