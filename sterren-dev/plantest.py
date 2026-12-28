# Het planscherm, de draai-aanwijzing en thuiskomen, met echte tikken. python3 plantest.py [app] [uitmap] [maat,maat] [kort]
# Per maat: eerste tocht, gewone wereld, vegen, drie tochten, inpakken, meer, gevaarlijk, lege tank, gasreus, bijzondere plek, alarm, oude opslag, en vertrekken tot en met de landing en thuiskomst (vol, leeg, opgehaald, dood).
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/plan';MATEN=(sys.argv[3] if len(sys.argv)>3 else '375x667,390x844,844x390').split(',');KORT=len(sys.argv)>4;os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8193','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
OUD={'m':{'ijzer':60,'ijs':20,'koolstof':12,'silicium':20,'zuurstof':12},'sch':{'schild':1,'motor':1},'geb':{'zon':1,'silo':1},'klaar':{},'vl':5,'leer':5,'welkom':1,'les2':9,'kr':80}
# binnen het planscherm: niets over elkaar, geen letters onder 14, geen knop onder 44, tekst leesbaar op zijn achtergrond, vertrekken in beeld
KIJK=r"""()=>{const l=[],B=bplan,zie=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden'},W=innerWidth,H=innerHeight;
const deel=[...B.querySelectorAll('.pin>.pk,.pin>.pl,.pin>.pinf,.pin>.pb')].filter(zie).map(e=>[e.className,e.getBoundingClientRect()]);for(let i=0;i<deel.length;i++)for(let j=i+1;j<deel.length;j++){const a=deel[i][1],b=deel[j][1],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>2&&h>2)l.push(deel[i][0]+' x '+deel[j][0]+' '+Math.round(w)+','+Math.round(h))}
for(const e of B.querySelectorAll('button')){if(!zie(e))continue;const r=e.getBoundingClientRect();if(r.width<43.5||r.height<43.5)l.push('klein '+e.textContent.slice(0,14)+' '+Math.round(r.width)+'x'+Math.round(r.height));if(e.scrollWidth>e.clientWidth+2)l.push('past niet '+e.textContent.slice(0,20))}
const w=document.createTreeWalker(B,4);while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(!n.data.trim()||!zie(e))continue;if(parseFloat(getComputedStyle(e).fontSize)<14)l.push('tekst '+n.data.trim().slice(0,16));
 // vlakke achtergrond van een knop tegenover de letters erin
 const k=e.closest('button');if(k){const c=s=>(s.match(/[\d.]+/g)||[]).map(Number),L=q=>{const v=q.slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]},bg=c(getComputedStyle(k).backgroundColor);if((bg[3]??1)>.9){const a=L(bg),b=L(c(getComputedStyle(e).color)),r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(r<3.5)l.push('contrast '+n.data.trim().slice(0,16)+' '+r.toFixed(1))}}}
if(/undefined|NaN|\{[a-z]\}|\[object/.test(B.innerText))l.push('rare tekst');const g=B.querySelector('.pga')?.getBoundingClientRect();if(!g||g.bottom>H||g.right>W||g.height<54)l.push('vertrekken niet goed in beeld');return[...new Set(l)]}"""
VUIT=r"""()=>{const l=[];if(/undefined|NaN|\{[a-z]\}/.test(vuit.innerText))l.push('rare tekst');const k=document.body.classList.contains('kantel'),R=e=>{const r=e.getBoundingClientRect(),H=innerWidth;return k?[r.top,H-r.right,r.bottom,H-r.left]:[r.left,r.top,r.right,r.bottom]},a=R(vuit.querySelector('.uk')),b=R(vuit.querySelector('.ur')),c=R(vuit.querySelector('.vk')),raak=(p,q)=>Math.min(p[2],q[2])-Math.max(p[0],q[0])>2&&Math.min(p[3],q[3])-Math.max(p[1],q[1])>2;if(raak(a,b)||raak(a,c)||raak(b,c))l.push('delen over elkaar');if(c[3]>(k?innerWidth:innerHeight))l.push('knop buiten beeld');for(const e of vuit.querySelectorAll('.uk p,.uk dl,.uk .uerv,.ud'))if(e.scrollWidth>e.clientWidth+2)l.push('past niet '+e.className+' '+e.textContent.slice(0,20));const uk=vuit.querySelector('.uk');if(uk.scrollHeight>uk.clientHeight+3)l.push('linkerkant moet schuiven '+(uk.scrollHeight-uk.clientHeight));return l}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for mt in MATEN:
   BW,BH=map(int,mt.split('x'));R=BH>BW
   def nieuw(oud=None,taal='nl'):
    c=b.new_context(viewport={'width':BW,'height':BH},has_touch=True,is_mobile=True,device_scale_factor=2,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],(e.stack or '')[:300],flush=True)))
    g.add_init_script("if(!localStorage.getItem('sterren.smid')&&%s)localStorage.setItem('sterren.smid',JSON.stringify(%s));localStorage.setItem('sterren.taal','%s')"%('true' if oud else 'false',json.dumps(oud or {}),taal));g.goto('http://localhost:8193/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate('Opening.nodig=()=>false;0');g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);document.getElementById('zonder').click();__sterren.App.basis()");g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc&&laad.hidden");g.evaluate("if(window.bkaart)bkaart.hidden=true");return c,g
   def sh(g,n):
    f=f'{U}/{mt}-{n}.png';g.screenshot(path=f)
    if g.evaluate("document.body.classList.contains('kantel')"):Image.open(f).rotate(90,expand=True).save(f)
   def ok(n,v,x=''):print('ok  ' if v else 'MIS ',mt,n,x,flush=True);v or F.append(mt+' '+n)
   def kijk(g,n,wacht=450):g.wait_for_timeout(wacht);sh(g,n);r=g.evaluate(KIJK);ok('indeling '+n,not r,'; '.join(r[:6]))
   naam=lambda g:g.evaluate("bplan.querySelector('[data-i][aria-selected=true]').textContent")
   def kies(g,n):g.locator(f'#bplan .pl [data-i]:has(b:text-is("{n}"))').first.tap()
   # eerste keer
   c,g=nieuw();g.evaluate("Basis.paneel('pad')");kijk(g,'1eerste');ok('de maan staat klaar',naam(g)=='Maan' or 'Maan' in naam(g),naam(g));ok('geen drie keuzes bij de eerste keer',g.evaluate("!bplan.querySelector('[data-tocht]')"));c.close()
   # gewoon, met een oude opslag
   c,g=nieuw(OUD);g.locator('#bpad').tap();kijk(g,'2mars',700);ok('het lied wijst de volgende wereld aan',naam(g)=='Maan' and g.evaluate("[...bplan.querySelectorAll('.pl section')].some(q=>/^Het lied/.test(q.textContent.trim())&&/Maan/.test(q.textContent))"),naam(g));kies(g,'Mars')
   for q in('verzamel','expeditie','ontdek'):g.tap(f'#bplan [data-tocht={q}]');ok('tocht '+q,g.evaluate("q=>bplan.querySelector(`[data-tocht=${q}]`).getAttribute('aria-checked')==='true'",q))
   g.locator('#bplan [data-lv]').first.tap()
   if R:
    v=naam(g);g.evaluate("()=>{const e=bplan.querySelector('.pk'),P=(t,x)=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:x,clientY:120,pointerId:1}));P('pointerdown',300);P('pointerup',120)}");g.wait_for_timeout(500);ok('vegen naar de volgende',naam(g)!=v,naam(g));kies(g,'Mars')
   g.locator('#bplan [data-tab="1"]').tap();kijk(g,'3inpakken');n=g.evaluate("Uitrusting.vol()");g.locator('#bplan .pz [data-plus=fles]').tap();ok('fles erin',g.evaluate("Uitrusting.vol()")==n+1);g.locator('#bplan .pzi [data-min]').tap();ok('fles eruit',g.evaluate("Uitrusting.vol()")==n)
   if R:g.evaluate("history.back()");g.wait_for_timeout(400);ok('terugknop gaat eerst naar de tocht',g.evaluate("Plan.aan&&!!bplan.querySelector('[data-tocht]')"))
   g.locator('#bplan [data-tab="2"]').first.tap();kijk(g,'4meer');g.locator('#bplan [data-tab="0"]').tap()
   # elke wereld in de lijst moet kloppen
   mis=g.evaluate("(K)=>{const f=eval(K),u=[];for(let i=0;i<Plan.lijst.length;i++){bplan.querySelector(`[data-i=\"${i}\"]`).click();const r=f();if(r.length)u.push(Plan.lijst[i].naam+': '+r.join(', '))}return u}",KIJK);ok('alle werelden netjes',not mis,' | '.join(mis[:5]))
   g.evaluate("Smid.s.tk=150");kies(g,'Venus');kijk(g,'5gevaarlijk',900);ok('waarschuwing',g.evaluate("!!bplan.querySelector('.pwaar [data-pak]')&&bplan.querySelector('.pga').classList.contains('zw')"))
   g.evaluate("Smid.s.tk=2;Smid.s.m.ijs=0;Smid.s.tkt=Date.now();Plan.kies('Io')");kijk(g,'6tankleeg',900);g.locator('#bplan .pga').tap();g.wait_for_timeout(300);ok('knop brengt je naar de maan',g.evaluate("Plan.aan&&!!bplan.querySelector('[data-ga]')") and 'Maan' in naam(g),naam(g))
   g.evaluate("Smid.s.tk=60;Smid.s.m.ijs=20;Plan.teken()");g.locator('#bplan [data-tank]').tap();ok('tank vullen',g.evaluate("Smid.tank()>60"))
   for q in('Jupiter','Saturnus','Uranus','Neptunus'):kies(g,q);kijk(g,'7'+q,900)
   g.locator('#bplan .pl [data-i]').last.tap();kijk(g,'8laatste',900);ok('geen lange route meer',g.evaluate("!/lange route/i.test(bplan.innerText)&&!Plan.lijst.some(p=>p.route)"));kies(g,'Vesta');kijk(g,'8bijzonder',900)
   g.evaluate("(()=>{const a=Smid.alarm;let d=0;while(!a(d)&&d<900)d++;const q=a(d);const p=Smid.plek({n:q.n,o:Smid.alarmDoel(q)});p.alarm=q;Smid.alarmPlek=()=>p;Smid.s.tk=100;Plan.teken()})()");g.locator('#bplan .pl [data-i]').first.tap();kijk(g,'9alarm',900);g.locator('#bplan .pga').tap();g.wait_for_timeout(1500);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");ok('alarm landt rechtstreeks',g.evaluate("!!Veld.v.p.alarm&&reis.hidden"));c.close()
   c,g=nieuw(dict(OUD,graf={'Mars':{'tas':{'hematiet':3}}}),'en');g.locator('#bpad').tap();kijk(g,'10engels',800)
   if KORT:c.close();continue
   # beide aanwijzingen los bekijken, met de beweging halverwege stilgezet
   if R:
    for q,n in(('true','11draai'),('false','11draaiterug')):g.evaluate("q=>{Scherm.draai(q);const e=document.getElementById('draai');for(const a of e.getAnimations({subtree:true})){a.pause();a.currentTime=1150}}",q=='true');g.wait_for_timeout(150);g.screenshot(path=f'{U}/{mt}-{n}.png');g.evaluate("document.getElementById('draai').hidden=true")
   # vertrekken en thuiskomen
   g.evaluate("Plan.kies('Mars')");g.wait_for_timeout(700)
   g.locator('#bplan [data-ga]').tap();t0=time.time()
   if R:
    g.wait_for_selector('#draai:not([hidden])');ok('draai-aanwijzing houdt niets tegen',g.evaluate("getComputedStyle(document.getElementById('draai')).pointerEvents==='none'&&document.getElementById('draai').className==='plat'"))
   g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");ok('geland op Mars',g.evaluate("Veld.v.p.wereld")=='Mars',f'{time.time()-t0:.0f} s');ok('geen aanwijzing als hij plat ligt' if not R else 'aanwijzing gaat weg',(R and (g.wait_for_timeout(2600) or g.evaluate("document.getElementById('draai').hidden"))) or (not R and g.evaluate("!document.getElementById('draai')||document.getElementById('draai').hidden")))
   def einde(js,n,wacht=3600):
    g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.evaluate(js);g.wait_for_function("!vuit.hidden");g.wait_for_timeout(wacht);sh(g,n);r=g.evaluate(VUIT);ok('indeling '+n,not r,'; '.join(r))
   def weer(w='Mars'):
    g.evaluate("w=>{Smid.s.tk=150;Smid.s.tkt=Date.now();Plan.aan&&Plan.dicht();Tocht.kies('expeditie');__sterren.App.veld(Smid.bekend().find(p=>p.wereld===w),{})}",w);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden")
   TH="s.x=0;s.z=5;s.y=s.cy=s.H(0,5);document.querySelector('#vkaart').hidden=true;"
   def opstijgen(js,n):
    g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.evaluate("()=>{const s=Veld.v;s.komt=0;"+js+TH+"}");g.wait_for_timeout(700);g.locator('#vdoe').tap();g.wait_for_timeout(500);g.evaluate("[...document.querySelectorAll('#vkaart .vk button')].find(b=>/Opstijgen|off|Launch|Lift/i.test(b.textContent)).click()");g.wait_for_function("!vuit.hidden");g.wait_for_timeout(500);sh(g,n+'a');g.wait_for_timeout(3600);sh(g,n);r=g.evaluate(VUIT);ok('indeling '+n,not r,'; '.join(r))
   opstijgen("s.duurt=512;s.ruim={ijzer:6,ijs:14,koolstof:9,silicium:22,zuurstof:4,titaan:3,goud:2,zwavel:5};for(const i of['hematiet','opaal','grafiet'])Smid.vond?.(i,1);","12thuisvol");v=g.evaluate("[...vuit.querySelectorAll('.ud b')].map(e=>e.textContent===e.dataset.n+(e.textContent.includes('×')?'×':''))");ok('de teller komt goed uit',len(v)>7 and all(v),str(len(v)));ok('ervaring staat erbij',g.evaluate("!!vuit.querySelector('.uerv')"))
   g.locator('#vuit [data-u=basis]').tap();g.wait_for_function("!basis.hidden&&veld.hidden");g.wait_for_timeout(700)
   if R:ok('weer rechtop',g.evaluate("document.getElementById('draai').className==='recht'&&!document.body.classList.contains('kantel')"));g.screenshot(path=f'{U}/{mt}-13rechtop.png')
   n=0
   for i in range(24):
    n=max(n,g.evaluate("bvl.childElementCount"));
    if n>2 and i>5:break
    g.wait_for_timeout(150)
   g.screenshot(path=f'{U}/{mt}-14buit.png');ok('buit vliegt de basis binnen',n>0,str(n));g.wait_for_timeout(2500)
   weer();opstijgen("s.duurt=70;","15thuisleeg");ok('geen lege vakken',g.evaluate("!!vuit.querySelector('.ulg')&&!vuit.querySelector('.ul')"));g.locator('#vuit [data-u=basis]').tap();g.wait_for_timeout(1200)
   def dood(js,n):
    g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.evaluate(js);g.wait_for_function("!basis.hidden&&veld.hidden&&vuit.hidden");g.wait_for_timeout(1500);sh(g,n);ok('dood is terug op de basis '+n,g.evaluate("!basis.hidden&&veld.hidden&&vuit.hidden"))
   weer();dood("()=>{const s=Veld.v;s.komt=0;s.x=30;s.z=30;s.duurt=400;s.ruim={ijzer:6,ijs:3};Veld.pak({hematiet:3,opaal:2,grotkristal:2});s.ov.oorzaak='kou';s.ov.cond=0;Veld.dood('Je bent te ver afgekoeld.')}",'16dood')
   weer();dood("()=>{const s=Veld.v;s.komt=0;s.x=30;s.z=30;Veld.dood('Je bent te ver afgekoeld.')}",'17doodleeg');ok('terug op de basis',g.evaluate("!basis.hidden&&veld.hidden"));c.close()
  b.close()
except Exception as e:F.append(str(e));print('FOUT',str(e)[:700])
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
