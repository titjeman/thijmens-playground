# Het dierboek: is elke soort te vinden, te scannen met een echte vinger, en klopt het register?
# python3 dierboektest.py [app] [beeldmap] [alleen: spuit,jungle,... of een jager bij naam]   jagers loopt ook het deel 'kaart' (kaartje, blad, tikken) en 'veraf' (een jager scannen buiten zijn greep)
# Elke wereld wordt echt gestart. De speler wordt bij het dier neergezet (dieren lopen, vluchten en vliegen gewoon door), daarna houdt een aanraking de oogknop vast.
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/stelsel/dieren';os.makedirs(U,exist_ok=True);ALLEEN=sys.argv[3].split(',') if len(sys.argv)>3 else None
P=8900+os.getpid()%90;srv=subprocess.Popen(['python3','-m','http.server',str(P),'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];n=0
RIJK={'vlieg':('m:Titan',['wapper','reuzenwapper']),'spuit':('x:enceladus',['neusje','lichtvis','reuzenkwal']),'tuin':('x:ceres',['slakje','lichtzwerm']),'klif':('x:miranda',['glijbuik']),'bak':('x:bennu',['stuiter']),'jungle':('s:71683',['slurfgrazer','vlinder','schieter','kikker','wroeter','zeiler']),'avond':('s:71683',['reiger','vuurvlieg','tuindrager']),'kloof':('s:37279',['zeiler','vlinder']),'diep':('s:24608',['oorvlerk','bleekzwemmer','grotkrekel','gloeiworm']),'nacht':('s:15863',['lichtnek','nachtvlinder','nachtstelt','slaper'])}
GEWOON={'maan':('p:Moon',['stofpluis']),'titan':('m:Titan',['dobber','wolkhals','zeilvlies']),'encel':('x:enceladus',['sneeuwneus']),'ceres':('x:ceres',['krukel']),'ster':('s:71683',['gapper','steltloper','schildloper','trekker'])}
def ok(v,t):
 global n;n+=1
 if not v:F.append(t);print('MIS ',t,flush=True)
 return v
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':844,'height':390},locale='nl-NL',has_touch=True,service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:ok(False,'fout: '+str(e)[:240]))
  def begin(taal='nl',leeg=True):
   g.goto(f'http://localhost:{P}/');g.wait_for_timeout(700)
   if leeg:g.evaluate("t=>{localStorage.clear();if(t==='en')localStorage.setItem('sterren.taal','en')}",taal);g.reload();g.wait_for_timeout(700)
   g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;S.kr=S.kr||0;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}");g.wait_for_function("typeof Meet!=='undefined'")
  def land(doel,blij,w='',wie=''):
   g.evaluate("""([d,bl,w,wie])=>{Smid.s.tk=150;for(const i in Rijk.dwing)delete Rijk.dwing[i];const ka=Rijk.L[w]?.kansen||{};for(const i in ka)Rijk.dwing[i]=true;if(!bl){Zelden.dwing=d[0]==='s'?'kudde':null}if(w==='jungle'||w==='avond'){Rijk.dwing.regen=false}window.__uur=w==='avond'?700:undefined;const A=__sterren.App,o=A.obj[d];const q=d[0]=='x'?Smid.plek({bron:d.slice(2),n:d.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});Bewoner.dwing=wie?{wie,dreig:null}:null;Verloop.dwing=wie?'direct':null;window.__wie0??=Soorten.wie;Soorten.wie=wie?()=>wie:window.__wie0;if(wie){Grepen.begin=()=>{}}if(bl)Tocht.kies('blij');A.veld(q,{})}""",[doel,blij,w,wie])
   g.wait_for_function("laad.hidden&&!!Veld.v&&!Veld.v.af&&vwacht.hidden",timeout=90000);g.wait_for_timeout(500);g.evaluate("()=>{if(!vkaart.hidden)[...vkaart.querySelectorAll('button')].find(e=>getComputedStyle(e).display!=='none')?.click()}");g.wait_for_timeout(300)
  def weg():g.evaluate("()=>{window.__volg=0;Veld.v&&Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(300)
  # zet de speler steeds op een nette afstand voor het dichtstbijzijnde dier van deze soort, zoals iemand die rustig meeloopt. Staat er een rots of heuvel voor een jager, dan loop je om hem heen tot je hem ziet
  VOLG="""k=>{const ik=window.__volg=(window.__nr=(window.__nr||0)+1);const f=()=>{if(window.__volg!==ik)return;requestAnimationFrame(f);const s=Veld.v;if(!s||s.af)return;let m=1e9,b=null;for(const q of Dierboek.zie(s,900)){if(q[0]!==k)continue;const d=Math.hypot(q[1]-s.x,q[3]-s.z);if(d<m){m=d;b=q}}window.__zie=b;if(!b)return;const V=Dierboek.ver(k),dx=s.x-b[1],dz=s.z-b[3],l=Math.hypot(dx,dz)||1,hg=Math.max(0,b[2]-s.y-1.7),wil=b[4]+Math.sqrt(Math.max(.2,V*V*.42-hg*hg)),r=l<b[4]+.6||Dierboek.af(s,b)>V*.8?wil:l;const om=Math.atan2(dx,dz)+(Dierboek.jager(k)&&!Dierboek.zicht(s,b)?.12:0);s.x=b[1]+Math.sin(om)*r;s.z=b[3]+Math.cos(om)*r;if(b[2]<-9&&s.y>-9||b[2]>-6&&s.y<-9){s.y=s.cy=b[2]+.5;s.y=s.cy=s.H(s.x,s.z);s.op=true;s.vy=0}if(Math.abs(s.y-s.H(s.x,s.z))>.2&&(s.op||s.y<s.H(s.x,s.z)))s.y=s.H(s.x,s.z);if(s.bl?.vlucht||/wapper/.test(k)||k==='zeiler'&&b[2]-s.y>12){s.y=s.cy=b[2]-.6;s.vy=0}s.yaw=s.draai=Math.atan2(b[1]-s.x,b[3]-s.z);if(s.ov){s.ov.o=1;s.ov.e=1}};f()}"""
  # waarom komt de knop niet? Alles wat kies() in dierboek.js wil weten
  WAAROM="k=>{const s=Veld.v,q=Dierboek.zie(s,900).filter(q=>q[0]===k).sort((a,b)=>Dierboek.af(s,a)-Dierboek.af(s,b))[0],e=s.ex,j=e?.J?.[0];return JSON.stringify({soorten:[...new Set(Dierboek.zie(s,900).map(q=>q[0]))],q:q&&q.slice(1).map(x=>+x.toFixed(1)),ik:[s.x,s.y,s.z].map(x=>+x.toFixed(1)),af:q&&+Dierboek.af(s,q).toFixed(1),ver:+Dierboek.ver(k).toFixed(1),zicht:q&&Dierboek.zicht(s,q),ken:Dierboek.ken(k),Zk:Dierboek.Z.k,schrik:!!s.schrik,dood:!!s.dood,af_:!!s.af,sid:e?.sid,fz:e?.fz,st:j?.st,diep:j?.diep,zichtbaar:j?.g?.visible,kaart:!vkaart.hidden,bl:!!s.bl,p:s.p?.naam})}"
  ei="""()=>{const e=dbk.getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2,dbk.hidden]}"""
  def houd(aan):g.evaluate("t=>document.getElementById('dbk')?.dispatchEvent(new PointerEvent(t,{pointerId:5,bubbles:true,cancelable:true}))",'pointerdown' if aan else 'pointerup')
  def scan(k,beeld=''):
   g.evaluate("k=>{delete (Smid.s.dbk||{})[k]}",k);g.evaluate(VOLG,k)
   try:g.wait_for_function("k=>window.__zie&&Dierboek.Z.k===k&&!document.getElementById('dbk')?.hidden",arg=k,timeout=25000)
   except Exception:
    ok(False,f"{k}: knop komt niet. {g.evaluate(WAAROM,k)[:600]}");return False
   houd(1)
   if beeld:g.wait_for_timeout(900);g.screenshot(path=f'{U}/{beeld}.png')
   try:g.wait_for_function("k=>Dierboek.ken(k)",arg=k,timeout=80000);r=True
   except Exception:r=False
   houd(0);ok(r,f'{k} gescand, stand {g.evaluate("JSON.stringify(Dierboek.Z.u)")} {"" if r else g.evaluate(WAAROM,k)}')
   if beeld:g.wait_for_timeout(400);g.screenshot(path=f'{U}/{beeld}_klaar.png')
   return r
  begin();ALLES=g.evaluate("DierTekst.soorten");gez=set()
  doe=lambda w:not ALLEEN or w in ALLEEN
  for w,(doel,l) in GEWOON.items():
   if not doe(w):continue
   land(doel,False)
   if w=='maan':
    # onderbreken: loslaten halverwege laat een klein beetje staan, en het dier is nog niet gescand
    g.evaluate(VOLG,'stofpluis');g.wait_for_function("Dierboek.Z.k==='stofpluis'&&!dbk.hidden",timeout=30000);houd(1);g.wait_for_function("(Dierboek.Z.u.stofpluis?.u||0)>.4",timeout=30000);houd(0);g.wait_for_timeout(2500);u=g.evaluate("Dierboek.Z.u.stofpluis?.u||0");ok(.05<u<.35 and not g.evaluate("Dierboek.ken('stofpluis')"),f'loslaten onderbreekt, rest {u}')
    # weglopen onderbreekt ook, met de vinger nog op de knop
    houd(1);g.wait_for_timeout(300);g.evaluate("()=>{window.__volg=0;const s=Veld.v;s.x+=40;s.z+=10;s.y=s.H(s.x,s.z)}");r=True
    try:g.wait_for_function("dbk.hidden",timeout=20000)
    except Exception:r=False
    ok(r and not g.evaluate("Dierboek.ken('stofpluis')"),f'weglopen onderbreekt en de knop gaat weg {g.evaluate("JSON.stringify([Dierboek.Z.k,Dierboek.Z.na,Dierboek.ken(String()+[`stofpluis`])])")}');houd(0)
    # de knop ligt nergens overheen
    g.evaluate(VOLG,'stofpluis');g.wait_for_function("Dierboek.Z.k==='stofpluis'&&!dbk.hidden",timeout=30000)
   for k in l:
    if k=='trekker':ok(g.evaluate("()=>{const Z=Veld.v.zeld;if(Z)Z.t=10;return!!Z}"),'de kudde trekt voorbij')
    if scan(k,'scan_'+k if k in('stofpluis','steltloper','wolkhals') else ''):gez.add(k)
    if w=='maan':
     over=g.evaluate("""()=>{dbk.hidden=false;vdoe.hidden=false;vdoe.textContent='Geef hem iets lekkers';const r=e=>e.getBoundingClientRect(),a=r(dbk),u=[];for(const e of document.querySelectorAll('#veld button,#vstok')){if(e===dbk||e.closest('#dbk'))continue;const q=r(e),c=getComputedStyle(e);if(q.width<2||c.visibility==='hidden'||c.display==='none'||c.pointerEvents==='none')continue;if(q.left<a.right-1&&q.right>a.left+1&&q.top<a.bottom-1&&q.bottom>a.top+1)u.push((e.id||e.textContent.slice(0,20))+[q.left,q.top,q.right,q.bottom].map(Math.round))}vdoe.hidden=true;dbk.hidden=true;return[u,a.right<=innerWidth-10&&a.bottom<=innerHeight-(innerWidth>innerHeight?8:62)&&a.top>60&&a.width>=44]}""");ok(not over[0] and over[1],f'oogknop vrij van andere knoppen {over}')
   weg();print('klaar',w,flush=True)
  for w,(doel,l) in RIJK.items():
   if not doe(w):continue
   if w in('jungle','avond'):g.evaluate("()=>{Smid.s.bos={}}")
   land(doel,True,w)
   # in het bos wonen wroeters en zeilers bij plekken die je eerst wakker maakt. Hier zijn ze dat al
   if w=='jungle':g.evaluate("()=>{for(const q of Veld.v.bl.KW.plek){q.aan=1;q.sinds=99}}")
   for k in l:
    g.evaluate("([w,k])=>{window.__volg=0;window.__zie=0;const i=w==='jungle'?{wroeter:1,zeiler:2}[k]:0,s=Veld.v;if(i){const q=s.bl.KW.plek[i];s.x=q.x+3;s.z=q.z+3;if(i===1){const e=RijkBos.J.HOL[1].p[0];s.x=e[0]+1;s.z=e[1]+1}s.y=s.cy=s.H(s.x,s.z)}}",[w,k])
    if k in('wroeter','zeiler') and w=='jungle':g.wait_for_timeout(1500)
    if scan(k,'scan_'+k if k in('zeiler','bleekzwemmer','slurfgrazer','lichtnek') else ''):gez.add(k)
   weg();print('klaar',w,flush=True)
  JAGERS=g.evaluate("Object.keys(DierTekst.J)")
  if doe('jagers') or ALLEEN and set(ALLEEN)&set(JAGERS):
   for i,k in enumerate(JAGERS):
    if not doe('jagers') and k not in ALLEEN:continue
    land(g.evaluate("k=>{for(const w of['Mars','Mercury','Venus'])if(Object.values(Soorten.L[w]).includes(k))return'p:'+w;return'p:Mars'}",k),False,'',k)
    g.evaluate("()=>{const e=Veld.v.ex;if(e?.vloop)e.vloop.t=1;Veld.v.vrede=0}") # niet wachten tot hij uit zichzelf komt
    # op een traag toestel duurt zijn aankomst langer: wacht op hem, niet op de klok
    try:g.wait_for_function("k=>{const e=Veld.v.ex;if(e?.vloop&&e.vloop.t>1)e.vloop.t=1;return Dierboek.zie(Veld.v,900).some(q=>q[0]===k)}",arg=k,timeout=120000)
    except Exception:print('  nog niet te zien na 120 s:',k,flush=True)
    if g.evaluate("Veld.v.ex?.sid")!=k:ok(False,f'jager {k} niet op de plek: {g.evaluate("Veld.v.ex?.sid")}');weg();continue
    # B7: zolang hij niet gescand is, noemt niets hem bij naam
    if not i:g.evaluate("Dierboek.dicht()");h=g.evaluate("Dierboek.boek()");ok(all(x not in h for x in g.evaluate("Object.values(Jagers.LIJST).flatMap(q=>q.n)")),'geen jagernaam in het boek vooraf')
    if scan(k,'scan_'+k if k in('zwavelgloeier','klemspin') else ''):gez.add(k);ok(g.evaluate("k=>Dierboek.boek().includes(Dierboek.naam(k))",k),k+' staat nu met naam in het boek')
    weg()
   print('klaar jagers',flush=True)
  # een jager scannen van veraf: hij staat te wachten, jij staat stil buiten zijn greep. Klein, middelgroot en reus
  if doe('jagers') or doe('veraf'):
   for k in('snuffel','drukkrab','zwavelgloeier'):
    land(g.evaluate("k=>{for(const w of['Mars','Mercury','Venus'])if(Object.values(Soorten.L[w]).includes(k))return'p:'+w;return'p:Mars'}",k),False,'',k)
    m=g.evaluate("""k=>{delete (Smid.s.dbk||{})[k];const s=Veld.v,e=s.ex,j=e.J[0],D=16+(e.soort.r1||2.1);e.N=null;if(e.ao)Aanloop.uit(s,e);e.vo=null;e.fz=3;e.kr3=e.k;let b=null;for(let r=26;r<70&&!b;r+=6)for(let i=0;i<24&&!b;i++){const x=Math.sin(i*.262)*r,z=Math.cos(i*.262)*r;for(let n=0;n<16;n++){const a=n*.3927,X=x+Math.sin(a)*D,Z=z+Math.cos(a)*D;if(Math.hypot(X,Z)>s.rand-12||Math.hypot(X,Z)<14)continue;const y=s.H(X,Z);if(s.blok.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+3||Math.hypot(q[0]-X,q[1]-Z)<q[2]+1))continue;const o=[s.x,s.y,s.z];s.x=x;s.y=s.H(x,z);s.z=z;const v=Dierboek.zicht(s,[k,X,y,Z,1,1.6*(e.soort.sc||1)]);[s.x,s.y,s.z]=o;if(v){b=[x,z,X,Z];break}}}if(!b)return null;
     for(const o of e.J)Object.assign(o,{x:b[2]+(o.i||0)*3,z:b[3],y:null,v:0,al:0,moe:0,op:0,los:0,diep:0,staat:0,st:'rust',slp:1,wacht:{tot:99999}}),o.g.visible=true;s.x=b[0];s.z=b[1];s.y=s.cy=s.H(s.x,s.z);s.op=true;s.vy=0;s.yaw=s.draai=Math.atan2(j.x-s.x,j.z-s.z);window.__vol=0;window.__joeg=0;const f=()=>{if(Veld.v!==s||window.__klaar)return;if(e.J.some(o=>!o.wacht||o.st==='jaagt'))window.__joeg=1;requestAnimationFrame(f)};window.__klaar=0;f();return{ver:D,sc:e.soort.sc||1,r1:e.soort.r1||2.1}}""",k)
    if not ok(m,f'{k}: geen plek met vrij zicht gevonden'):weg();continue
    try:g.wait_for_function("k=>Dierboek.Z.k===k&&!dbk.hidden",arg=k,timeout=30000);r=True
    except Exception:r=False
    ok(r,f'{k}: oogknop komt van veraf {m} {"" if r else g.evaluate(WAAROM,k)}')
    # niet gescand: een tik op hem geeft dezelfde zinnen als bij elk onbekend dier
    if r:
     TIK="k=>{const s=Veld.v,q=Dierboek.zie(s,60).filter(q=>q[0]===k).sort((a,b)=>Dierboek.af(s,a)-Dierboek.af(s,b))[0];if(!q)return null;s.cam.updateMatrixWorld();const p=new Veld.T.Vector3(q[1],q[2]+q[5]/2,q[3]).project(s.cam);if(p.z>1||Math.abs(p.x)>1||Math.abs(p.y)>1)return null;const B=s.blok;s.blok=[];try{return Tikuitleg.tik((p.x*.5+.5)*Scherm.W(),(-p.y*.5+.5)*Scherm.H())}finally{s.blok=B}}"
     u=g.evaluate(TIK,k);ok(u and u.get('kop')==g.evaluate("BT.t('tik_dier')") and u['tekst']==g.evaluate("BT.t('tik_dierT')+' '+BT.t('dbScanH')") and g.evaluate("vkaart.hidden"),f'{k}: tik voor de scan verklapt niets {u}')
     if k=='snuffel':
      g.evaluate("()=>{const s=Veld.v,j=s.ex.J[0];s.blok.push([(s.x+j.x)/2,(s.z+j.z)/2,9])}")
      try:g.wait_for_function("dbk.hidden",timeout=20000);v=True
      except Exception:v=False
      ok(v,'een grote rots ertussen: geen oogknop');g.evaluate("Veld.v.blok.pop()");g.wait_for_function("k=>Dierboek.Z.k===k&&!dbk.hidden",arg=k,timeout=30000)
     houd(1)
     try:g.wait_for_function("k=>Dierboek.ken(k)",arg=k,timeout=80000);r=True
     except Exception:r=False
     houd(0);z=g.evaluate("()=>{window.__klaar=1;const s=Veld.v,j=s.ex.J[0];return[window.__joeg,j.st,!!j.wacht,+Math.hypot(j.x-s.x,j.z-s.z).toFixed(1),!!s.schrik]}");ok(r and not z[0] and not z[4] and z[3]>m['r1']+9.8,f'{k}: gescand van veraf zonder dat hij aanvalt {m} {z}');print('veraf',k,m,z,flush=True)
     g.wait_for_function("document.querySelector('#dbn.aan')",timeout=5000);ok(g.evaluate("k=>dbn.textContent.includes(BT.t('dbf_'+k))&&!dbn.textContent.includes(BT.t('dbd_'+k))",k),f'{k}: kaartje toont een feit, het gedrag komt pas na de werktafel');g.screenshot(path=f'{U}/veraf_{k}.png')
    weg()
  # het kaartje na een scan, het blad erachter en de tik op een dier dat je kent
  if doe('jagers') or doe('kaart'):
   begin() # schone pagina: na ruim twintig landingen achter elkaar kwam de maan niet altijd meer op gang
   land('p:Moon',False);g.evaluate("()=>{delete (Smid.s.dbk||{}).stofpluis}");g.evaluate(VOLG,'stofpluis')
   try:g.wait_for_function("Dierboek.Z.k==='stofpluis'&&!dbk.hidden",timeout=60000)
   except Exception:print('WAAROM',g.evaluate(WAAROM,'stofpluis'),flush=True);raise
   houd(1);g.wait_for_function("Dierboek.ken('stofpluis')&&document.querySelector('#dbn.aan')",timeout=80000);houd(0)
   r=g.evaluate("()=>({t:dbn.textContent,g:BT.t('dbf_stofpluis'),n:Dierboek.naam('stofpluis'),vrij:vkaart.hidden,k:Veld.v.ex?.k??Veld.v.duurt})");ok(r['g'] in r['t'] and r['n'] in r['t'] and r['vrij'],f'kaartje toont naam en een feit, spel loopt door {r}')
   e=g.evaluate("()=>{const r=dbn.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}");g.touchscreen.tap(*e)
   try:g.wait_for_function("!vkaart.hidden&&vkaart.classList.contains('dbland')",timeout=20000);r=True
   except Exception:r=False
   BLAD="k=>{const t=vkaart.textContent,i=x=>t.indexOf(BT.t(x)),dg=Onderzoek.ken('dier:'+k)?'dbd_'+k:'dbTafel';return !vkaart.hidden&&t.includes(Dierboek.naam(k))&&i(dg)>0&&i(dg)<i('dbe_'+k)&&i('dbe_'+k)<i('dbf_'+k)&&i('dbMaat')>0&&!/undefined|NaN/.test(t)}"
   ok(r and g.evaluate(BLAD,'stofpluis'),'tik op het kaartje opent het hele blad, gedrag bovenaan');ok(g.evaluate("!dbn.classList.contains('aan')"),'kaartje is weg als het blad open is')
   # stil: twintig beelden lang beweegt er geen dier. window.__volg uit, anders verplaatst de test de speler
   STIL="async()=>{window.__volg=0;const L=()=>JSON.stringify(Veld.v.dieren.l.map(a=>[a.x,a.z,a.hop]).concat((Veld.v.dieren.mini||[]).map(a=>[a.x,a.z,a.hop])));const a=L();for(let i=0;i<20;i++)await new Promise(requestAnimationFrame);return a===L()}"
   ok(g.evaluate(STIL),'spel staat stil met het blad open');g.evaluate("document.querySelector('#vkaart .vk button').click()");ok(g.evaluate("vkaart.hidden&&!!Veld.v&&!Veld.v.af"),'sluiten brengt je terug in de landing')
   TIKD="k=>{const s=Veld.v,L=Dierboek.zie(s,45).filter(q=>q[0]===k);s.cam.updateMatrixWorld();for(const q of L){const p=new Veld.T.Vector3(q[1],q[2]+q[5]/2,q[3]).project(s.cam);if(p.z>1||Math.abs(p.x)>.9||Math.abs(p.y)>.9)continue;return Tikuitleg.tik((p.x*.5+.5)*Scherm.W(),(-p.y*.5+.5)*Scherm.H())}return null}"
   for ken in(1,0):
    g.evaluate("ken=>{if(ken)Smid.s.dbk.stofpluis=1;else delete Smid.s.dbk.stofpluis}",ken);g.evaluate(VOLG,'stofpluis');u=None
    for i in range(40):
     u=g.evaluate(TIKD,'stofpluis')
     if u and('blad' in u or 'kop' in u and u['kop']==g.evaluate("BT.t('tik_dier')")):break
     g.wait_for_timeout(250)
    if ken:ok(u and u.get('blad')=='stofpluis' and g.evaluate(BLAD,'stofpluis'),f'tik op een gescand dier opent zijn blad {u}');g.evaluate("window.__volg=0;document.querySelector('#vkaart:not([hidden]) .vk button')?.click()")
    else:ok(u and g.evaluate("BT.t('dbScanH')") in u.get('tekst','') and g.evaluate("vkaart.hidden"),f'tik op een onbekend dier geeft de hint {u}')
   # past het kaartje op elk scherm, met de langste tekst, zonder over de stick of een knop te liggen?
   g.evaluate("window.__volg=0")
   for W_,H_,links in((667,375,0),(844,390,0),(390,844,0),(667,375,1),(844,390,1)):
    g.set_viewport_size({'width':W_,'height':H_});g.wait_for_timeout(600);g.evaluate("l=>{const e=document.querySelector('.liggend');e&&e.classList.toggle('links',!!l)}",links)
    for taal in(0,1):
     r=g.evaluate("""async i=>{const was=BT.en;BT.zet(!!i);const k=DierTekst.soorten.reduce((a,b)=>BT.N['dbd_'+b][i].length>BT.N['dbd_'+a][i].length?b:a);vkaart.hidden=true;Dierboek.gescand(Veld.v,k);dbk.hidden=false;vdoe.hidden=false;vdoe.textContent='Geef hem iets lekkers';dbn.style.transition='none';dbn.offsetWidth;await new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f)));const r=e=>e.getBoundingClientRect(),a=r(dbn),u=[];for(const e of document.querySelectorAll('#veld button,#vstok,#vkaartje')){const q=r(e),c=getComputedStyle(e);if(q.width<2||c.visibility==='hidden'||c.display==='none'||dbn.contains(e))continue;if(q.left<a.right-1&&q.right>a.left+1&&q.top<a.bottom-1&&q.bottom>a.top+1)u.push(e.id||e.textContent.slice(0,20))}vdoe.hidden=true;dbk.hidden=true;const uit={k,over:u,in:a.left>=0&&a.right<=innerWidth&&a.top>=0&&a.bottom<=innerHeight,m:[a.left,a.top,a.right,a.bottom].map(Math.round)};return uit}""",taal);ok(not r['over'] and r['in'],f'kaartje {W_}x{H_} links {links} taal {taal} {r}')
     g.screenshot(path=f'{U}/kaartje_{W_}_{taal}{"_links"*links}.png')
     r=g.evaluate("k=>{const j=Dierboek.land(k),v=vkaart.getBoundingClientRect(),b=vkaart.querySelector('.vk button').getBoundingClientRect();return[j,v.top>=0&&v.bottom<=innerHeight+1&&v.left>=0&&v.right<=innerWidth,b.top>=v.top&&b.bottom<=innerHeight,vkaart.scrollWidth<=vkaart.clientWidth+1]}",r['k']);ok(all(r),f'blad {W_}x{H_} taal {taal} {r}');g.wait_for_timeout(300);g.screenshot(path=f'{U}/landblad_{W_}_{taal}{"_links"*links}.png');g.evaluate("vkaart.querySelector('.vk button').click();BT.zet(false)")
   g.evaluate("document.querySelector('.liggend')?.classList.remove('links')");g.set_viewport_size({'width':844,'height':390});weg();print('klaar kaart',flush=True)
  if not ALLEEN:ok(gez==set(ALLES),f'nooit bereikt: {sorted(set(ALLES)-gez)}')
  # opslaan en terugladen
  g.evaluate("l=>{Smid.s.dbk={};Smid.s.dbv={};for(const k of l)Smid.s.dbk[k]=1;Smid.bewaar()}",['stofpluis','stuiter','gapper','slurfgrazer','zwavelgloeier']);g.reload();g.wait_for_timeout(900);ok(g.evaluate("['stofpluis','stuiter','gapper'].every(Dierboek.ken)&&!Dierboek.ken('dobber')"),'bewaard na herladen')
  # een groep compleet: één keer een beloning
  begin(leeg=False);land('p:Moon',False);a=g.evaluate("[+Smid.s.erv||0,Object.keys(Smid.s.dbv||{}).length]");g.evaluate("Dierboek.gescand(Veld.v,'glijbuik')");z=g.evaluate("[+Smid.s.erv||0,Object.keys(Smid.s.dbv||{}).length]");ok(z[0]>=a[0]+20 and z[1]==a[1]+1,f'beloning voor een volle groep {a} {z}');g.wait_for_timeout(500);g.screenshot(path=f'{U}/beloning.png');g.evaluate("()=>{delete Smid.s.dbk.glijbuik;Dierboek.gescand(Veld.v,'glijbuik')}");r=g.evaluate("[+Smid.s.erv||0,Object.keys(Smid.s.dbv||{}).length]");ok(r[1]==z[1] and r[0]-z[0]<z[0]-a[0],f'beloning maar een keer {r}');weg()
  # het register op de basis
  for taal in('nl','en'):
   g.set_viewport_size({'width':852,'height':393});g.evaluate("t=>{BT.zet(t==='en')}",taal);g.evaluate("()=>{Dierboek.dicht();if(document.getElementById('basis').hidden)(__sterren.App).basis()}");g.wait_for_function("laad.hidden&&!!Basis.sc");g.evaluate("()=>{bwelkom.hidden=true;Basis.g?.kaartDicht?.();if(!document.querySelector('#bkop [data-tab=dier][aria-pressed=true]'))Basis.paneel('dier');else binh.innerHTML=Dierboek.boek()}");g.wait_for_timeout(900)
   r=g.evaluate("()=>({vak:binh.querySelectorAll('.dbv').length,ja:binh.querySelectorAll('button.dbv').length,q:binh.querySelectorAll('.dbq').length,tel:binh.querySelector('.dbt b').textContent,tab:bkop.querySelectorAll('button').length,breed:Math.max(...[...bkop.querySelectorAll('button')].map(e=>e.getBoundingClientRect().right))<=innerWidth,raar:/undefined|NaN|db[a-z]_|\\{/.test(binh.innerText)})");ok(r['vak']==len(ALLES) and r['ja']==6 and r['q']==19 and r['tab']==3 and r['breed'] and not r['raar'] and '6' in r['tel'] and str(len(ALLES)) in r['tel'],f'register {taal} {r}');g.screenshot(path=f'{U}/boek_{taal}.png')
   # onderaan staan de jagers: lege vakken met een vraagteken
   g.evaluate("binh.querySelector('.dbg:last-child').scrollIntoView()");g.wait_for_timeout(400);g.screenshot(path=f'{U}/jagers_{taal}.png')
   g.evaluate("(Smid.s.ozk??={})['dier:slurfgrazer']=1")  # de een is onderzocht en vertelt zijn gedrag, de ander nog niet
   for k in('zwavelgloeier','slurfgrazer'):
    g.evaluate("k=>binh.querySelector(`button[data-db=${k}]`).click()",k);g.wait_for_timeout(400);t=g.evaluate("binh.innerText");ok(len(t)>90 and '!' not in t and 'undefined' not in t and 0<t.find(g.evaluate("k=>(k=>BT.t(Onderzoek.ken('dier:'+k)?'dbd_'+k:'dbTafel'))(k)",k))<t.find(g.evaluate("k=>BT.t('dbe_'+k)",k)) and g.evaluate("binh.scrollWidth<=binh.clientWidth+1"),f'blad {k} {taal}: {t[:90]}');g.screenshot(path=f'{U}/blad_{k}_{taal}.png');g.evaluate("binh.querySelector('button[data-db=\"\"]').click()")
  tx=g.evaluate("()=>{const u=[];for(const k of DierTekst.soorten)for(const p of['dbe_','dbf_','dbd_']){const v=BT.N[p+k];if(!v||v.length<2||!v[0]||!v[1]||/!/.test(v[0]+v[1]))u.push(p+k);if(p==='dbd_'&&v&&v.some(x=>x.length>150||x.split(/[.](?= |$)/).length>3||x.split(/[.](?= |$)/).length<2))u.push(p+k+' lang')}return u}");ok(not tx,f'teksten in twee talen {tx}');im=g.evaluate("async()=>{const i=new Image;i.src='plan/dieren.webp';await i.decode();return[i.width,i.height]}");ok(im==[1408,176*-(-len(ALLES)//8)],f'plaatjes {im}');b.close()
finally:srv.kill()
print('KLAAR, controles:',n,'fouten:',len(F));sys.exit(1 if F else 0)
