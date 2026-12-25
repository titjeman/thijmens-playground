# Wolkenvaart met echte tikken: planscherm, alle vier de reuzen, geslaagd en mislukt, ballon, gastank, oude save, pauze, geheugen na tien vluchten.
# python3 reustest.py [app] [uitmap] [maat,maat] [kort]   Kort: zonder de tien vluchten achter elkaar
import subprocess,time,sys,os,json,math
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/reuzen/test';MATEN=(sys.argv[3] if len(sys.argv)>3 else '390x844,375x667').split(',');KORT=len(sys.argv)>4;os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8397','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];CIJFERS={}
# een save van voor de gasreuzen: er staat niets over reuzen in, en er staat een versiering op de plek van de gastank
OUD={'m':{'ijzer':60,'ijs':20,'koolstof':12,'silicium':20,'zuurstof':12},'sch':{'schild':1,'motor':1},'geb':{'zon':1,'keuken':1,'smelter':1},'klaar':{},'vl':5,'leer':5,'welkom':1,'les2':9,'bas':2,'kr':80,'mo':[{'k':'boom','x':5.5,'z':21.5,'d':0,'c':0}],'be0':1}
# niets over elkaar, geen letters onder 14, geen knop onder 44, alles binnen beeld. Werkt ook als het beeld een kwartslag gedraaid is
KIJK=r"""()=>{const l=[],R=reus,zie=e=>{for(let p=e;p&&p!==document.body;p=p.parentElement){const c=getComputedStyle(p);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.1)return false}const r=e.getBoundingClientRect();return r.width>1&&r.height>1},W=innerWidth,H=innerHeight;
const B=wuit.hidden?[...R.querySelectorAll('#wlad>div,#wlad section>div,#wlaag:not([hidden]),#wreeks.aan,#wromp,#wdiep .ik span,#wmeld,#wstok,#wstoot,#wterug')]:[...wuit.querySelectorAll('h3,h4,p,button,.wbal,.wb>div,.uerv,.rec')],Z=B.filter(zie).map(e=>[(e.id||e.className||e.tagName)+' '+e.textContent.trim().slice(0,16),e.getBoundingClientRect(),e]);
for(const[n,r]of Z)if(r.left<-1||r.top<-1||r.right>W+1||r.bottom>H+1)l.push('buiten beeld: '+n);
for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++){if(Z[i][2].contains(Z[j][2])||Z[j][2].contains(Z[i][2]))continue;const a=Z[i][1],b=Z[j][1];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>3&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>3)l.push(Z[i][0]+' x '+Z[j][0])}
for(const e of R.querySelectorAll('button'))if(zie(e)){const r=e.getBoundingClientRect();if(Math.min(r.width,r.height)<43.5)l.push('kleine knop '+e.textContent.trim())}
const w=document.createTreeWalker(R,4);while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(n.data.trim()&&zie(e)&&parseFloat(getComputedStyle(e).fontSize)<14)l.push('kleine letters '+n.data.trim())}
if(/undefined|NaN|\{[a-z]\}|\[object/.test(R.innerText))l.push('rare tekst');return[...new Set(l)]}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--js-flags=--expose-gc'])
  for mt in MATEN:
   BW,BH=map(int,mt.split('x'));t0=time.time()
   def ok(n,v,x=''):print('ok  ' if v else 'MIS ',mt,n,x if not v else '',flush=True);v or F.append(mt+' '+n)
   def nieuw(oud,taal='nl'):
    c=b.new_context(viewport={'width':BW,'height':BH},has_touch=True,is_mobile=True,device_scale_factor=2,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append('fout'),print('FOUT',(e.stack or str(e))[:500],flush=True)))
    g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s);localStorage.setItem('sterren.taal','%s');if(!localStorage.getItem('sterren.instel'))localStorage.setItem('sterren.instel',JSON.stringify({px:.6}))"%(json.dumps(json.dumps(oud)),taal));g.goto('http://localhost:8397/');g.wait_for_selector('#start:not([hidden])');g.evaluate("document.getElementById('zonder').click();(Opening.nodig=()=>false,__sterren.App).basis()");g.wait_for_function("laad.hidden&&!!Basis.sc");return c,g
   def sh(g,n):
    f=f'{U}/{mt}-{n}.png';g.screenshot(path=f)
    if g.evaluate("document.body.classList.contains('kantel')"):Image.open(f).rotate(90,expand=True).save(f)
   def kijk(g,n):sh(g,n);r=g.evaluate(KIJK);ok('indeling '+n,not r,'; '.join(r[:6]))
   # een duim op de stuurknop: x en y van -1 tot 1, zoals de speler hem ziet (het beeld is een kwartslag gedraaid)
   class Duim:
    def __init__(s,g):s.g=g;s.c=g.context.new_cdp_session(g);s.neer=False;q=g.evaluate("(()=>{const r=wstok.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,document.body.classList.contains('kantel')]})()");s.mx,s.my,s.k=q
    def punt(s,x,y):dx,dy=x*50,-y*50;return{'x':s.mx-dy,'y':s.my+dx} if s.k else{'x':s.mx+dx,'y':s.my+dy}
    def zet(s,x,y):
     if not s.neer:s.c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':s.mx,'y':s.my}]});s.neer=True
     s.c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[s.punt(x,y)]})
    def los(s):
     if s.neer:s.c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});s.neer=False
   ST="(()=>{const s=Reus.s;if(!s)return null;const d=Math.atan2(s.schip.x-s.x,s.schip.z-s.z)-s.psi;return{f:s.fase,y:s.y,v:s.v,r:s.romp,gas:s.gas,t:s.t,st:s.st,h:Math.atan2(Math.sin(d),Math.cos(d)),af:Math.hypot(s.schip.x-s.x,s.schip.z-s.z),weg:s.weg}})()"
   RUST="Object.assign(Reus.s,{hT:1e9,scT:1e9,laadT:1e9});Reus.s.hin.forEach(o=>o.k='')" # geen hindernissen: hier gaat het om iets anders
   # kaarten op de basis (niveau omhoog en zo) wegtikken, net als een speler
   def vrij(g):
    for _ in range(12):
     if g.evaluate("bkaart.hidden"):g.wait_for_timeout(350)
     if g.evaluate("bkaart.hidden"):return
     g.evaluate("(bkaart.querySelector('[data-ok]')||[...bkaart.querySelectorAll('button')].at(-1))?.click()");g.wait_for_timeout(350)
   def plan(g,naam):vrij(g);g.locator('#bpad').tap();g.wait_for_function("Plan.aan");g.wait_for_timeout(500);g.locator(f'#bplan .pl [data-i]:has(b:text-is("{naam}"))').first.tap();g.wait_for_timeout(700)
   def weg(g):g.locator('#bplan .pga').tap();g.wait_for_function("Reus.s&&laad.hidden&&!whud.hidden",timeout=120000)
   # terugvliegen met de duim: naar het schip sturen en omhoog
   def naarHuis(g,d,tot=150):
    t=time.time()
    while time.time()-t<tot:
     s=g.evaluate(ST)
     if not s or s['f'] in('dok','klaar'):break
     d.zet(max(-1,min(1,-s['h']*1.6)) if s['y']>-30 else 0,(.12 if s['v']<20 else .5) if s['y']<130 else -.1)
     if s['st']>=1 and s['y']<100:g.evaluate("wstoot.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))")
     g.wait_for_timeout(120)
    d.los();g.wait_for_function("!wuit.hidden",timeout=30000);g.wait_for_timeout(1900)
   # ---- 1. oude save, eerste vlucht van begin tot eind op Jupiter
   c,g=nieuw(OUD);ok('oude save: geen gastank, boom staat er',g.evaluate("!BasisWereld.bouw.gastank&&Mooi.staat().length===1&&!Reuzen.gevlogen()&&!Klanten.maakbaar().has('waterstof')"))
   plan(g,'Jupiter');sh(g,'1plan');ok('planscherm: wat, hoe diep, ballon en kosten',g.evaluate("(t=>bplan.querySelectorAll('.rzl li:not(.punt)').length===6&&/\\?\\?\\?/.test(t)&&/nog niet gevlogen/.test(t)&&/nog geen/.test(t)&&/vlucht kost \\d+/.test(t))(bplan.innerText)"),g.evaluate("bplan.innerText.slice(0,300)"));tk=g.evaluate("Smid.tank()");weg(g);g.wait_for_function("(e=>!e||e.hidden)(document.getElementById('draai'))");g.wait_for_timeout(400);ok('de vlucht kost brandstof',g.evaluate("Smid.tank()")<tk-20);ok('ligt plat',g.evaluate("document.body.classList.contains('kantel')"));kijk(g,'2start')
   g.evaluate(RUST);d=Duim(g);d.zet(.8,-.1);g.wait_for_timeout(2600);ok('tip weg zodra je stuurt',g.evaluate("wmeld.hidden||!/Duim/.test(wmeld.textContent)"));ok('duim naar rechts: de neus draait naar rechts',g.evaluate("Reus.s.psi<-.1"));d.zet(0,-1);g.wait_for_function("Reus.s.y<-30",timeout=90000);d.zet(0,-.45);g.wait_for_function("Reus.s.y<-90",timeout=60000);kijk(g,'3duik');ok('duim omlaag is duiken',g.evaluate("Reus.s.weg"));g.evaluate("Reus.s.gas+=9");naarHuis(g,d);kijk(g,'4thuis')
   ok('geslaagd: waterstof mee en ervaring',g.evaluate("Smid.heb('waterstof')>=9&&Reuzen.van('Jupiter').g===1&&!!document.querySelector('#wuit .uerv')"),g.evaluate("JSON.stringify([Smid.s.m,Smid.s.rz])"));g.locator('#wuit [data-w=ballon]').tap();g.wait_for_timeout(500);ok('ballon hangt',g.evaluate("!!Reuzen.van('Jupiter').b"));kijk(g,'5ballon');g.locator('#wuit [data-w=basis]').tap();g.wait_for_function("reus.hidden&&!basis.hidden");g.wait_for_timeout(3200);sh(g,'6basis')
   ok('gastank staat op de basis, boom in de berging',g.evaluate("!!BasisWereld.bouw.gastank&&Mooi.staat().length===0&&Mooi.berging().boom===1"));g.evaluate("(()=>{const q=Reuzen.van('Jupiter').b;q.t-=2*864e5;q.td-=2*864e5;Basis.g.merken()})()");w0=g.evaluate("Smid.heb('waterstof')");g.evaluate("Basis.kies('gastank')") if not g.locator('#bmerk [data-k=gastank]').count() else (g.evaluate("BasisWereld.PLAATS.gastank&&Basis.kies('')"),g.evaluate("document.querySelector('#bmerk [data-k=gastank]').click()"));g.wait_for_timeout(900);sh(g,'7tank');ok('één tik leegt de tank',g.evaluate("Smid.heb('waterstof')")>=w0+4,g.evaluate("JSON.stringify([Smid.s.m,Smid.s.rz])"));ok('nog een tik geeft niets extra',g.evaluate("(()=>{const a=Smid.heb('waterstof');Basis.kies('gastank');return Smid.heb('waterstof')===a})()"))
   ok('klanten kunnen nu om waterstof vragen',g.evaluate("Niveau.nu()<5||Klanten.maakbaar().has('waterstof')"));ok('in het logboek',g.evaluate("/Onweer op Jupiter/.test(Reuzen.boek())"))
   # ---- 2. mislukt: te lang te diep
   g.evaluate("Smid.s.tk=100;Smid.bewaar()");plan(g,'Neptunus');sh(g,'8plannep');weg(g);w0=g.evaluate("[Smid.heb('waterstof'),Smid.heb('ijzer')]");g.evaluate(RUST);g.evaluate("Object.assign(Reus.s,{y:-230,weg:true,gas:21,romp:.42})");d=Duim(g);d.zet(.2,-.4);g.wait_for_timeout(2500);kijk(g,'9kraak');ok('bij gevaar geen gewone tip in beeld',g.evaluate("wmeld.hidden||/kraakt|Klim/.test(wmeld.textContent)"));ok('romp kraakt: barsten en rood',g.evaluate("wbarst.querySelectorAll('.aan').length>0&&+wdruk.style.opacity>.2"));g.wait_for_function("!wuit.hidden",timeout=90000);d.los();g.wait_for_timeout(900);kijk(g,'10stuk');ok('mislukt: alleen deze buit weg',g.evaluate("[Smid.heb('waterstof'),Smid.heb('ijzer')]")==w0 and g.evaluate("Reuzen.van('Neptune').n===1&&Reuzen.van('Neptune').g===0&&!Reuzen.van('Neptune').b"));g.evaluate("Smid.s.tk=100;Smid.bewaar()");g.locator('#wuit [data-w=basis]').tap();g.wait_for_function("reus.hidden&&!basis.hidden");g.wait_for_timeout(2500)
   # ---- 3. Saturnus: eerst de ringen, dan de wolken. En pauze en stoppen
   g.evaluate("Smid.s.tk=100;Smid.bewaar()");plan(g,'Saturnus');weg(g);ok('Saturnus begint in de ringen',g.evaluate("Reus.s.fase==='ring'"));g.wait_for_timeout(2500);kijk(g,'11ring');d=Duim(g);d.zet(.5,.3);g.wait_for_timeout(1500);ok('duim naar rechts is naar rechts in beeld',g.evaluate("Reus.s.x<-8&&(()=>{const v=Reus.w.tmp.v.set(-900,Reus.s.y,Reus.s.z+900).project(Reus.w.cam);return v.x>0})()"));d.los();g.evaluate("Reus.s.z=1140;Reus.s.x=0;Reus.s.y=0");g.wait_for_function("Reus.s.fase==='vlucht'");g.wait_for_timeout(3500);kijk(g,'12saturnus')
   g.locator('#wterug').tap();g.wait_for_timeout(500);t=g.evaluate("Reus.s.t");g.wait_for_timeout(900);ok('pauze staat echt stil',g.evaluate("Reus.s.t")==t);sh(g,'13pauze');g.evaluate("document.querySelector('#pauze [data-d=stop]').click()");g.wait_for_timeout(600);kijk(g,'14vraag');g.locator('#wuit [data-w=verder]').tap();g.wait_for_timeout(900);ok('verder vliegen kan',g.evaluate("Reus.s.t")>t);g.evaluate("__sterren.App.terug()");g.wait_for_timeout(700);ok('terugknop vraagt het eerst',g.evaluate("!wuit.hidden&&!reus.hidden"));g.locator('#wuit [data-w=stop]').tap();g.wait_for_timeout(700);kijk(g,'15gestopt');g.locator('#wuit [data-w=basis]').tap();g.wait_for_function("reus.hidden&&!basis.hidden");g.wait_for_timeout(2000)
   # ---- 4. Uranus: diamant, het dier, en met een vernieuwde romp
   g.evaluate("Smid.s.tk=100;Object.assign(Smid.s.sp??={},{plaat:9});Productie.geef('ammoniakijs',6);Smid.bewaar()");plan(g,'Uranus');sh(g,'16aonderdeel');g.locator('#bplan [data-rzd=romp]').tap();g.wait_for_timeout(500);ok('onderdeel kopen in het planscherm',g.evaluate("Reuzen.romp()===1&&Smid.heb('ammoniakijs')===0&&!!document.querySelector('#bplan [data-rzd=romp] .aan')"));sh(g,'16uranus');weg(g);g.evaluate(RUST);g.evaluate("Object.assign(Reus.s,{y:-690,weg:true,dierN:1,dierT:99,romp:.9});");g.wait_for_timeout(9000);kijk(g,'17dier');ok('het dier is er, en het staat in je logboek na de vlucht',g.evaluate("Reus.s.dierN>=2"),g.evaluate("JSON.stringify([Reus.s.dierN,Reus.s.dierT,Reus.s.y,Reus.s.fase,Reus.s.romp,Reus.s.t])"));g.evaluate("Object.assign(Reus.s,{y:-20,dia:2,gas:12,gezien:true,diepst:.72,romp:.5})");d=Duim(g);naarHuis(g,d);kijk(g,'18thuisdiep');ok('diamanten mee en dier in het logboek',g.evaluate("Smid.heb('diamant')+(Smid.s.wacht?.diamant||0)===2&&/verzonnen/.test(Reuzen.boek())&&/niet bewezen/.test(Reuzen.boek())"),g.evaluate("Reuzen.boek().replace(/<[^>]+>/g,' ').slice(0,200)"));g.locator('#wuit [data-w=basis]').tap();g.wait_for_function("reus.hidden&&!basis.hidden");g.wait_for_timeout(1500)
   # opnieuw laden: alles staat er nog
   g.reload();g.wait_for_selector('#start:not([hidden])');ok('opgeslagen',g.evaluate("Reuzen.romp()===1&&!!Reuzen.van('Jupiter').b&&Reuzen.van('Uranus').d>=.7"));c.close()
   # ---- 5. kapotte opslag mag nooit iets breken, en Engels
   c,g=nieuw({**OUD,'rz':{'Jupiter':{'n':'x','d':-4,'b':{'d':'a'}},'Mars':3,'Uranus':[1],'Neptune':{'n':2,'g':1,'d':.8,'b':{'d':.8,'t':9e15}}},'rzr':99,'rzo':{'vleugel':'x','schild':40}},'en');ok('kapotte opslag wordt netjes',g.evaluate("Reuzen.romp()===4&&Reuzen.trap('vleugel')===0&&Reuzen.trap('schild')===2&&!Reuzen.van('Neptune').e.ammoniakijs&&Reuzen.ballonnen().join()==='Neptune'&&Reuzen.inhoud().w===0"),g.evaluate("JSON.stringify(Smid.s.rz)"));plan(g,'Neptune');sh(g,'19engels');ok('Engels in het planscherm',g.evaluate("/hangs at/.test(bplan.innerText)&&!/Waterstof/.test(bplan.innerText)"),g.evaluate('bplan.innerText.slice(0,500)'));g.evaluate("Plan.dicht()")
   # vanuit de kijker bestaat de rustige duik nog
   g.evaluate("__sterren.App.terug()");g.wait_for_timeout(500);g.evaluate("__sterren.App.loop('Jupiter')");g.wait_for_timeout(1500);ok('rustige duik vanuit de kijker',g.evaluate("!loop.hidden&&!lduikw.hidden&&reus.hidden"));sh(g,'20kijker');g.evaluate("__sterren.App.terug()");g.wait_for_timeout(400)
   # ---- 5b. gevaar en buit: botsen, rakelings, een nieuwe laag, een element, het schild. Alles met beeld als antwoord
   g.evaluate("(Opening.nodig=()=>false,__sterren.App).basis()");g.wait_for_function("laad.hidden&&!basis.hidden");g.evaluate("Smid.s.tk=150;Smid.s.rzo={schild:1};Smid.s.rzr=1;Smid.s.rz={Neptune:{n:1,g:1,d:.3}};delete Smid.s.m.zwavelijs;Smid.bewaar()");plan(g,'Neptunus' if g.evaluate("!BT.en") else 'Neptune');weg(g);g.evaluate(RUST)
   VOL="(()=>{const s=Reus.s;Object.assign(s,{y:-300,weg:true,th:0,v:42,romp:1,vrij:0,eT:1e9,tol:0,sl:{x:0,y:0,z:0},jx:0,jy:0,x:0,z:0,psi:0});const o=s.hin[0];Object.assign(o,{k:'kristal',x:%s,y:-302,z:%s,r:12,q:1.7,t:5,g:1,m:1e9,af:0,gv:0,zd:.3,id:1,raak:0});return 1})()"
   g.evaluate(VOL%(0,60));g.wait_for_function("Reus.s.sch<1",timeout=30000);ok('het schild vangt de eerste klap',g.evaluate("Reus.s.romp>.94&&document.querySelectorAll('#wromp .ws .aan').length===0"),g.evaluate("Reus.s.romp"))
   g.evaluate(VOL%(3,60));g.wait_for_function("Reus.s.klappen>=2",timeout=30000);ok('botsen kost romp en vaart, en niet meer dan een kwart',g.evaluate("Reus.s.romp<.9&&Reus.s.romp>.7&&Reus.s.fase==='vlucht'&&wklap.classList.contains('aan')"),g.evaluate("[Reus.s.romp,Reus.s.v]"));sh(g,'20bots')
   g.wait_for_function("Reus.s.vrij<=0",timeout=30000);n0=g.evaluate("Reus.s.gas");g.evaluate(VOL%(22,50));g.wait_for_function("Reus.s.scheren>=1",timeout=30000);ok('rakelings geeft extra buit, een gouden rand en een kraal',g.evaluate("n=>Reus.s.gas>n&&wrand.classList.contains('aan')&&wreeks.children.length===1&&Reus.s.romp>.95",n0),g.evaluate("[Reus.s.gas,wrand.className,wreeks.children.length,Reus.s.romp]"));kijk(g,'21rakelings')
   ok('dieptemeter: vier lagen, de onbekende met een vraagteken',g.evaluate("wdiep.querySelectorAll('.la').length===4&&wdiep.querySelectorAll('.la u').length>=2"));g.evaluate("Object.assign(Reus.s,{y:-338,th:-.3})");g.wait_for_function("Reus.s.laag===1&&!wlaag.hidden",timeout=30000);ok('nieuwe laag: element groot in beeld, met naam',g.evaluate("!!wlaag.querySelector('img')&&!!wlaag.querySelector('b')&&wgolf.classList.contains('aan')"));kijk(g,'22laag')
   g.evaluate("(()=>{const s=Reus.s,q=s.erts[0];Object.assign(q,{aan:true,i:1,k:'zwavelijs',x:s.x+Math.sin(s.psi)*20,y:s.y,z:s.z+Math.cos(s.psi)*20,t:3,zd:.2})})()");g.wait_for_function("Reus.s.e.zwavelijs>=1",timeout=30000);g.wait_for_timeout(300);ok('element gepakt: vakje, en de meter weet nu wat het is',g.evaluate("!document.querySelector('#wlad [data-k=zwavelijs]').hidden&&!!wdiep.querySelector('[data-l=zwavelijs].mee img')"));kijk(g,'23element')
   g.evaluate("Object.assign(Reus.s,{y:90,goed:true,fase:'klaar'});Reus.einde()");g.wait_for_timeout(1500);kijk(g,'24thuis');ok('element mee naar huis, op het planscherm en in het logboek',g.evaluate("Smid.heb('zwavelijs')>=1&&Reuzen.van('Neptune').e.zwavelijs>=1&&Reuzen.lagen('Neptune')[1].bekend&&/Sulphur|Zwavel/.test(Reuzen.boek())"));g.locator('#wuit [data-w=basis]').tap();g.wait_for_function("reus.hidden&&!basis.hidden");g.wait_for_timeout(500)
   g.evaluate("Object.assign(Smid.s.m,{methaanijs:8});(Smid.s.sp??={}).glas=9;Smid.bewaar()");plan(g,'Uranus');g.locator('#bplan [data-rzm=kristaltuin]').scroll_into_view_if_needed();g.locator('#bplan [data-rzm=kristaltuin]').tap();g.wait_for_timeout(400);sh(g,'25maken');ok('versiering gemaakt, ligt klaar in de berging',g.evaluate("Mooi.berging().kristaltuin===1&&Mooi.kanKopen('kristaltuin')&&Smid.heb('methaanijs')===0"));g.evaluate("Plan.dicht()")
   # ---- 6. tien vluchten achter elkaar: het geheugen groeit niet
   if not KORT and mt==MATEN[0]:
    g.evaluate("(Opening.nodig=()=>false,__sterren.App).basis()");g.wait_for_function("laad.hidden&&!basis.hidden");M=[]
    for i in range(10):
     g.evaluate("i=>{Smid.s.tk=150;Plan.dicht();__sterren.App.reus(['Jupiter','Saturn','Uranus','Neptune'][i%4])}",i);g.wait_for_function("Reus.s&&laad.hidden&&!whud.hidden",timeout=120000);g.evaluate("if(Reus.s.fase==='ring'){Reus.s.z=1145;Reus.s.x=Reus.s.y=0}");g.wait_for_timeout(700);g.evaluate("Object.assign(Reus.s,{y:-600,weg:true})");g.wait_for_timeout(900);r=g.evaluate("(()=>{const q=Reus.ren.info;return[q.render.triangles,q.render.calls]})()");g.evaluate("__sterren.App.terug()");g.wait_for_timeout(300);g.evaluate("wuit.querySelector('[data-w=stop]')?.click()");g.wait_for_timeout(300);g.evaluate("wuit.querySelector('[data-w=basis]')?.click()");g.wait_for_function("reus.hidden",timeout=30000);g.wait_for_timeout(400);M.append(g.evaluate("(()=>{gc();gc();const q=Reus.ren.info;return[q.memory.geometries,q.memory.textures,q.programs.length,Math.round(performance.memory.usedJSHeapSize/1e6)]})()")+r)
    print('     vormen, platen, programma’s, MB, driehoeken, opdrachten:',M);ok('geheugen groeit niet na tien vluchten',M[9][0]<=M[2][0]+1 and M[9][1]<=M[2][1]+1 and M[9][2]<=M[4][2] and M[9][3]<=M[2][3]+12,M);ok('licht genoeg: 200k driehoeken en 150 opdrachten',all(m[4]<2e5 and m[5]<150 for m in M));CIJFERS['geheugen']=M
   c.close();print('    ',mt,'klaar in',round(time.time()-t0),'tellen',flush=True)
  b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F),F[:12]);sys.exit(1 if F else 0)
