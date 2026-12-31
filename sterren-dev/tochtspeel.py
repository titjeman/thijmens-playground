# Speelt de tochten met echte tikken en kijkt of alles klopt. python3 tochtspeel.py [app] [uitmap] [375x667]
# Eerste maanlanding met keuze, planscherm, drie soorten tochten, vijf opdrachten, fotostand, rugzak per grondstof, linkshandig, thuiskomen, oude opslag.
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/tocht';BW,BH=map(int,(sys.argv[3] if len(sys.argv)>3 else '390x844').split('x'));os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8196','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
OUD={'m':{'ijzer':30,'ijs':20,'koolstof':12},'sch':{'schild':1},'geb':{'zon':1},'klaar':{},'vl':4,'leer':5,'welkom':1}
# alles wat tegelijk in beeld staat mag elkaar niet raken, geen tekst onder 14, geen knop onder 44
KIJK="""()=>{const l=[],R=e=>{const k=document.body.classList.contains('kantel'),r=e.getBoundingClientRect(),H=innerWidth;return k?[r.top,H-r.right,r.bottom,H-r.left]:[r.left,r.top,r.right,r.bottom]},zie=e=>e.offsetParent!==null&&getComputedStyle(e).visibility!=='hidden'&&+getComputedStyle(e).opacity>.05;
const q=['#vpakk','#vtas_','#vtmp','#vfoto','#vhemel','#vterug','#vscan','#vspring','#vdoe','#vneer','#vnieuws','#vlamp','#vnood','#vtaak','#vmeld','#vstok','#vkaartje','#vst b'].flatMap(s=>[...document.querySelectorAll(s)]).filter(zie).map(e=>[e.id||'chip',R(e)]).concat([...document.querySelectorAll('#vpijl div')].filter(e=>e.style.display!=='none'&&zie(e)).map(e=>['label '+(e.textContent||'stip'),R(e)]));
for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++){const a=q[i][1],b=q[j][1],w=Math.min(a[2],b[2])-Math.max(a[0],b[0]),h=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(w>2&&h>2&&!(q[i][0]=='vstok'||q[j][0]=='vstok'))l.push(q[i][0]+' x '+q[j][0]+' '+Math.round(w)+','+Math.round(h))}
for(const e of document.querySelectorAll('#veld button,#bplan button')){if(!zie(e))continue;const r=R(e);if(r[2]-r[0]<43.5||r[3]-r[1]<43.5)l.push('klein '+(e.id||e.textContent.slice(0,14)||e.className)+' '+Math.round(r[2]-r[0])+'x'+Math.round(r[3]-r[1]))}
const w=document.createTreeWalker(document.querySelector('#bplan:not([hidden])')||document.getElementById('veld'),4);while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(n.data.trim()&&zie(e)&&parseFloat(getComputedStyle(e).fontSize)<14)l.push('tekst '+n.data.trim().slice(0,16)+' '+getComputedStyle(e).fontSize)}
const lab=[...document.querySelectorAll('#vpijl div')].filter(e=>e.style.display!=='none'&&e.textContent).length;if(lab>3)l.push('labels '+lab);if(/undefined|NaN|\\{[a-z]\\}/.test(document.getElementById('veld').innerText+document.getElementById('basis').innerText))l.push('rare tekst');return[...new Set(l)]}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(oud=None,taal='nl'):
   c=b.new_context(viewport={'width':BW,'height':BH},has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],(e.stack or '')[:400],flush=True)))
   g.add_init_script("if(!localStorage.getItem('sterren.smid')&&%s)localStorage.setItem('sterren.smid',JSON.stringify(%s));localStorage.setItem('sterren.taal','%s')"%('true' if oud else 'false',json.dumps(oud or {}),taal));g.goto('http://localhost:8196/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");return c,g
  def sh(g,n):
   g.screenshot(path=f'{U}/{n}.png')
   if g.evaluate("document.body.classList.contains('kantel')"): Image.open(f'{U}/{n}.png').rotate(90,expand=True).save(f'{U}/{n}.png')
  def ok(n,v,x=''): print('ok  ' if v else 'MIS ',n,x,flush=True);v or F.append(n)
  def kijk(g,n): sh(g,n);r=g.evaluate(KIJK);ok('nette indeling '+n,not r,'; '.join(r[:6]))
  def land(g,w,t,vl,extra=''):
   g.evaluate("([w,t,vl])=>{const s=Veld.v;if(s){Veld.dicht();__sterren.App.terug()}Smid.s.tk=150;Smid.s.vl=vl;Tocht.kies(t);const A=__sterren.App,p=Smid.bekend().find(p=>(p.wereld||p.bron||'h'+p.hip)===w);setTimeout(()=>A.veld(p,{}),s?500:0)}",[w,t,vl]);g.wait_for_function("w=>laad.hidden&&!!Veld.v&&vwacht.hidden&&(Veld.v.p.wereld||Veld.v.p.bron||'h'+Veld.v.p.hip)===w",arg=w);g.wait_for_timeout(500)
  NAAR="([x,z,d])=>{const s=Veld.v,a=Math.atan2(x-s.x,z-s.z);s.x=x-Math.sin(a)*d;s.z=z-Math.cos(a)*d;s.yaw=s.draai=a;s.y=s.cy=s.H(s.x,s.z);s.weggeweest=true}"
  ga=lambda g,e,d=2:g.evaluate(f"()=>{{const q={e};({NAAR})([q.x,q.z,{d}])}}")
  W=lambda g,n:g.wait_for_timeout(n)
  weg=lambda g:g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()")
  # ---- de eerste keer op de maan
  c,g=nieuw();g.evaluate("Smid.s.welkom=1;Opening.nodig=()=>false");g.tap('#metbasis');g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc&&laad.hidden");g.evaluate("Basis.paneel('pad')");W(g,500);kijk(g,'plan0');g.tap('#bplan [data-ga]');g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");W(g,700);kijk(g,'maan1kaart')
  ok('eerste tocht',g.evaluate("Veld.v.tocht==='eerste'&&!Veld.v.ex.jager"));ok('drie getallen, één doel',g.evaluate("document.querySelectorAll('#vkaart .drie b').length===3&&!!document.querySelector('#vkaart .kdoel')"))
  g.locator('#vkaart .vk button').nth(1).tap();W(g,300);sh(g,'maan1meer');ok('meer achter een tik',g.evaluate("vkaart.innerText.length>250"));g.tap('#vkaart .vk button');W(g,2600);kijk(g,'maan2start');ok('Apollo ver weg in beeld',g.evaluate("(()=>{const s=Veld.v,q=s.site,d=Math.hypot(q.x,q.z);return d>90&&d<115&&[...vpijl.children].some(e=>/Apollo|\?/.test(e.textContent)&&e.style.display!=='none')})()"))
  g.tap('#vscan');W(g,2600);kijk(g,'maan3scan');ga(g,"Veld.v.site",9);W(g,1300);kijk(g,'maan4apollo');ga(g,"Veld.v.site",4);W(g,900);g.tap('#vdoe');W(g,500);kijk(g,'maan5keuze');ok('één keuze',g.evaluate("document.querySelectorAll('#vkaart .vk button').length===2"));g.locator('#vkaart .vk button').nth(1).tap();W(g,900);ok('oranje grond mee',g.evaluate("(Veld.v.tas.oranjeglas||0)>=4"));W(g,7000)
  for i in range(9): # op de terugweg, zodra er vrij zicht is
   if g.evaluate("Veld.v.sch_.t>.1"): break
   g.evaluate("i=>{const s=Veld.v,q=s.site,f=.8-i*.09;s.x=q.x*f;s.z=q.z*f;s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=Math.atan2(-q.x,-q.z)}",i);W(g,2500)
  W(g,1500);ok('iets langs de horizon',g.evaluate("Veld.v.sch_.t>.2&&!Veld.v.ex.J"));sh(g,'maan6schim')
  g.tap('#vtas_');W(g,900);kijk(g,'maan7rugzak');g.tap('#vzak [data-z=dicht]');g.evaluate("(()=>{const s=Veld.v;s.x=0;s.z=5;s.y=s.cy=s.H(0,5)})()");W(g,900);g.tap('#vdoe');W(g,500);sh(g,'maan8vertrek');g.tap('#vkaart .vk button');W(g,2600);kijk(g,'maan9thuis');ok('warm thuis',g.evaluate("vuit.classList.contains('goed')&&/Thuis/.test(vuit.innerText)&&/eerste keer/.test(vuit.innerText)"));g.tap('#vuit [data-u=basis]');W(g,2500)
  g.evaluate("Basis.paneel('pad')");W(g,600);kijk(g,'plan1');ok('Mars bovenaan',g.evaluate("Plan.lijst.filter(p=>!p.alarm)[0].wereld==='Mars'&&/Goed begin/.test(bplan.innerText)"));ok('drie soorten',g.evaluate("document.querySelectorAll('#bplan [data-tocht]').length===3"));g.tap('#bplan [data-tocht=ontdek]');W(g,250);sh(g,'plan2');g.tap('#bplan [data-lv="0"]');W(g,200);sh(g,'plan3getal');g.tap('#bplan [data-tab="1"]');W(g,250);kijk(g,'plan4pak');BH>BW and g.tap('#bplan [data-tab="0"]');g.tap('#bplan [data-tab="2"]');W(g,250);kijk(g,'plan5meer')
  g.tap('#bplan [data-tab="0"]');g.tap('#bplan [data-tocht=ontdek]');w=g.evaluate("document.querySelector('#bplan [data-tocht=ontdek] small').textContent");g.tap('#bplan [data-ga]');g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");W(g,600);sh(g,'mars1');ok('plan en landing zeggen hetzelfde',g.evaluate("w=>document.querySelector('#vkaart .kdoel').textContent.includes(w)",w),w);c.close()
  # ---- oude opslag, vijf opdrachten
  c,g=nieuw(OUD);g.evaluate("zonder.click()");W(g,300);ok('oude opslag',g.evaluate("Smid.heb('ijzer')===30"));zien=set()
  for vl in range(4,9):
   g.evaluate("vl=>{window.__o=Tocht.opdracht(Smid.bekend().find(p=>p.wereld==='Mercury'),vl+1)}",vl);land(g,'Mercury','ontdek',vl);weg(g);g.evaluate("Veld.v.ex.v0=1e9;Veld.v.ov.weer=1e9");W(g,300);w=g.evaluate("Veld.v.opd.w");zien.add(w);ok('opdracht '+w,g.evaluate("Veld.v.opd.w===__o"))
   if w=='zetten': kijk(g,'op_zetten1');g.evaluate(f"(()=>{{const s=Veld.v,[x,z]=s.opd.doel;({NAAR})([x,z,2])}})()");W(g,600);sh(g,'op_zetten2');g.tap('#vdoe')
   else:
    ga(g,'Veld.v.opd.q',12 if w=='foto' else 1.6);W(g,900);kijk(g,'op_'+w+'1');g.tap('#vdoe');W(g,900)
    if w=='foto': sh(g,'op_foto2');ok('knoppen weg',g.evaluate("getComputedStyle(vscan).visibility==='hidden'&&getComputedStyle(vterug).visibility==='hidden'"));g.tap('#foto_ .fom');g.wait_for_function("!!document.querySelector('.fop:not([hidden]) img')");W(g,700);sh(g,'op_foto3');ok('bewaren kan',g.evaluate("!!document.querySelector('.fop [data-f=bewaar]')"));g.locator('.fop [data-f=uit]').tap()
    if w=='meten': W(g,1500);kijk(g,'op_meten2');g.evaluate("Veld.v.opd.f=.99")
    if w=='halen': ok('zwaar',g.evaluate("!!Veld.v.zwaar"));kijk(g,'op_halen2');g.evaluate("(()=>{const s=Veld.v;s.x=0;s.z=5})()");W(g,800);g.tap('#vdoe')
    if w=='redden': W(g,1500);kijk(g,'op_redden2');g.evaluate("(()=>{const s=Veld.v;s.x=0;s.z=7;s.opd.maat.x=1;s.opd.maat.z=7.5})()")
   W(g,1400);ok('klaar: '+w,g.evaluate("!!Veld.v.opd.klaar"));k=g.evaluate("(()=>{const s=Veld.v,k=Smid.s.kr||0;s.x=0;s.z=5;s.bij=null;return k})()");W(g,700);g.tap('#vdoe');W(g,400);g.evaluate("[...document.querySelectorAll('#vkaart .vk button')].find(b=>/Opstijgen/.test(b.textContent)).click()");W(g,1200);ok('beloning',g.evaluate("k=>Smid.s.kr>k&&vuit.classList.contains('goed')",k))
   if w=='redden': kijk(g,'op_redden3thuis')
  ok('vijf verschillende opdrachten',len(zien)==5,str(zien))
  # ---- verzamelen
  land(g,'Io','verzamel',9);kijk(g,'verz1kaart');weg(g);W(g,2500);kijk(g,'verz2');g.evaluate("Veld.v.ex.v0=1e9")
  for i in range(3): ga(g,f'Veld.v.opd.l[{i}]',1.2);W(g,800);g.tap('#vdoe');W(g,900);g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");W(g,300)
  ok('genoeg na drie of vier vondsten',g.evaluate("Veld.v.opd.f>.75"),str(g.evaluate("[Veld.v.opd.f,Veld.v.opd.n]")));ok('volgende vondst lokt',g.evaluate("Veld.v.opd.l[3].zicht"));kijk(g,'verz3');g.tap('#vtas_');W(g,700);kijk(g,'verz4rugzak');ok('rugzak per grondstof',g.evaluate("document.querySelectorAll('#vzak .zgr').length>=1"));g.tap('#vzak [data-z=dicht]')
  # ---- expeditie, en andere werelden: wat zie je in de eerste minuut
  for w,t in[('Titan','expeditie'),('Europa','ontdek'),('enceladus','ontdek'),('h91262','ontdek'),('bennu','ontdek'),('Pluto','expeditie'),('Ganymede','ontdek'),('Callisto','verzamel')]: land(g,w,t,10);weg(g);g.evaluate("Veld.v.ex.v0=1e9;Veld.v.komt=0");W(g,1500);kijk(g,'w_'+w);ok('doel in beeld '+w,g.evaluate("(()=>{const s=Veld.v,q=s.tocht==='verzamel'?s.opd.l[0]:s.site;const a=Math.atan2(q.x-s.x,q.z-s.z)-s.yaw;return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.8})()"))
  # ---- linkshandig
  g.evaluate("Instel.S.links=1;document.body.classList.add('links')");W(g,400);kijk(g,'links');ok('stok rechts',g.evaluate("vstok.offsetLeft>Scherm.W()/2&&vkn.offsetLeft<Scherm.W()/2"));c.close()
  # ---- Engels
  c,g=nieuw(OUD,'en');g.evaluate("zonder.click()");W(g,300);land(g,'Mars','ontdek',5);sh(g,'en_kaart');ok('Engelse kaart',g.evaluate("/Your goal/.test(vkaart.innerText)"));g.evaluate("document.querySelector('#vkaart .vk button').click()");W(g,900);sh(g,'en_veld');b.close()
finally: srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
