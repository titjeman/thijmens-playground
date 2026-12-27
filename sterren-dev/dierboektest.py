# Het dierboek: is elke soort te vinden, te scannen met een echte vinger, en klopt het register?
# python3 dierboektest.py [app] [beeldmap] [alleen: spuit,jungle,...]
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
   g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;S.kr=S.kr||0;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}")
  def land(doel,blij,w='',wie=''):
   g.evaluate("""([d,bl,w,wie])=>{Smid.s.tk=150;for(const i in Rijk.dwing)delete Rijk.dwing[i];const ka=Rijk.L[w]?.kansen||{};for(const i in ka)Rijk.dwing[i]=true;if(!bl){Zelden.dwing=d[0]==='s'?'kudde':null}if(w==='jungle'||w==='avond'){Rijk.dwing.regen=false}window.__uur=w==='avond'?700:undefined;const A=__sterren.App,o=A.obj[d];const q=d[0]=='x'?Smid.plek({bron:d.slice(2),n:d.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});Bewoner.dwing=wie?{wie,dreig:null}:null;Verloop.dwing=wie?'direct':null;if(wie){Soorten.wie=()=>wie;Grepen.begin=()=>{}}if(bl)Tocht.kies('blij');A.veld(q,{})}""",[doel,blij,w,wie])
   g.wait_for_function("laad.hidden&&!!Veld.v&&!Veld.v.af&&vwacht.hidden",timeout=90000);g.wait_for_timeout(500);g.evaluate("()=>{if(!vkaart.hidden)[...vkaart.querySelectorAll('button')].find(e=>getComputedStyle(e).display!=='none')?.click()}");g.wait_for_timeout(300)
  def weg():g.evaluate("()=>{window.__volg=0;Veld.v&&Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(300)
  # Een speler die echt ergens kan staan: zoek een plek op de grond binnen scanafstand (niet in een rots, wand of water), ga daar staan en kijk alleen nog rond.
  # Lukt het vanaf die plek niet binnen een paar tellen, of loopt het dier weg, dan een andere plek. De kijkhoek blijft binnen wat een vinger kan.
  VOLG="""k=>{const ik=window.__volg=(window.__nr=(window.__nr||0)+1),V=Dierboek.ver(k),PI=Math.PI;let plek=null,sinds=0,n=0,oud=performance.now();window.__plek=0;
   const vrij=(s,x,z,y)=>{if(Math.hypot(x,z)>(s.rand||1e9)-2||s.blok.some(q=>(q[3]??1)&&Math.hypot(q[0]-x,q[1]-z)<q[2]+.5))return false;const M=s.bl?.D;if(M&&y<-30&&!M.vrij(x,z))return false;for(const[a,b]of[[.6,0],[-.6,0],[0,.6],[0,-.6]])if(Math.abs(s.H(x+a,z+b)-y)>1)return false;return true};
   const zoek=s=>{const l=Dierboek.zie(s,900).filter(q=>q[0]===k).sort((a,b)=>Dierboek.af(s,a)-Dierboek.af(s,b)).slice(0,14),y0=s.y,vl=s.bl?.vlucht||/wapper/.test(k);if(!l.length){s.y=y0;return null}for(let e=0;e<l.length;e++){const q=l[(e+n)%l.length];for(let i=0;i<48;i++){const w=(i*7+n*5)%16/16*2*PI,r=q[4]+V*[.55,.3,.75][i>>4];const x=q[1]+Math.sin(w)*r,z=q[3]+Math.cos(w)*r;if(vl){s.y=y0;return{q,x,z,y:q[2]-.6,vl:1}}for(const h of[.6,-3,-8,-13]){s.y=q[2]+h;let y=s.H(x,z);if(k==='gloeiworm'&&s.bl.D&&y<-40&&h<0){const nat=Math.max(...[0,1,2,3].map(a=>s.H(x+7*Math.sin(a*1.6),z+7*Math.cos(a*1.6))));if(y<-46&&nat-y<9){s.y=y0;return{q,x,z,y:y+1.9,nat:1}}}if(y>q[2]+3.5||Dierboek.af({x,y,z},q)>V*.88)continue;s.y=y;if(vrij(s,x,z,y)){s.y=y0;return{q,x,z,y}}}}}s.y=y0;return null};
   const f=()=>{if(window.__volg!==ik)return;requestAnimationFrame(f);const s=Veld.v;if(!s||s.af)return;const nu=performance.now(),dt=(nu-oud)/1000;oud=nu;if(s.ov){s.ov.o=1;s.ov.e=1}sinds+=Math.min(dt,.25);const goed=Dierboek.Z.k===k&&Dierboek.Z.q;if(goed)sinds=Math.min(sinds,1.5);
    if(!plek||sinds>4){plek=zoek(s);n++;sinds=0;if(!plek){window.__zie=null;return}s.x=plek.x;s.z=plek.z;s.y=s.cy=plek.y;s.wx=s.wz=s.vy=0;s.op=!plek.vl;s.hop=s.sp=false;window.__plek++}
    let b=null,m=1e9;for(const q of Dierboek.zie(s,900)){if(q[0]!==k)continue;const d=Dierboek.af(s,q);if(d<m){m=d;b=q}}window.__zie=b;if(!b)return;if(plek.nat){s.pit=s.pitmin??-.12;s.yaw=Math.atan2(b[1]-s.x,b[3]-s.z);return}if(plek.vl){s.y=s.cy=b[2]-.6;s.vy=0;if(m>V*.8){const d=Math.hypot(b[1]-s.x,b[3]-s.z)||1;s.x+=(b[1]-s.x)/d*(m-V*.6);s.z+=(b[3]-s.z)/d*(m-V*.6)}}
    const d=Math.hypot(b[1]-s.x,b[3]-s.z);s.yaw=s.draai=Math.atan2(b[1]-s.x,b[3]-s.z);s.pit=Math.max(s.pitmin??-.12,Math.min(1,-Math.atan2(b[2]+b[5]/2-s.y-1.6,d+3)));};f()}"""
  ei="""()=>{const e=dbk.getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2,dbk.hidden]}"""
  def houd(aan):g.evaluate("t=>document.getElementById('dbk')?.dispatchEvent(new PointerEvent(t,{pointerId:5,bubbles:true,cancelable:true}))",'pointerdown' if aan else 'pointerup')
  def scan(k,beeld=''):
   g.evaluate("k=>{delete (Smid.s.dbk||{})[k]}",k);g.evaluate(VOLG,k)
   try:g.wait_for_function("k=>window.__zie&&Dierboek.Z.k===k&&!document.getElementById('dbk')?.hidden",arg=k,timeout=25000)
   except Exception:
    ok(False,f"{k}: knop komt niet. {g.evaluate('k=>JSON.stringify([window.__zie,Dierboek.Z.k,Veld.v&&[Veld.v.x,Veld.v.y,Veld.v.z],window.__zie&&Dierboek.af(Veld.v,window.__zie),[...new Set(Dierboek.zie(Veld.v,900).map(q=>q[0]))]])',k)[:330]}");return False
   houd(1)
   if beeld:g.wait_for_timeout(900);g.screenshot(path=f'{U}/{beeld}.png')
   try:g.wait_for_function("k=>Dierboek.ken(k)",arg=k,timeout=80000);r=True
   except Exception:r=False
   houd(0);ok(r,f'{k} gescand, stand {g.evaluate("JSON.stringify(Dierboek.Z.u)")}')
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
     over=g.evaluate("""()=>{dbk.hidden=false;vdoe.hidden=false;vdoe.textContent='Geef hem iets lekkers';const r=e=>e.getBoundingClientRect(),a=r(dbk),u=[];for(const e of document.querySelectorAll('#veld button,#vstok')){if(e===dbk||e.closest('#dbk'))continue;const q=r(e),c=getComputedStyle(e);if(q.width<2||c.visibility==='hidden'||c.display==='none'||c.pointerEvents==='none')continue;if(q.left<a.right-1&&q.right>a.left+1&&q.top<a.bottom-1&&q.bottom>a.top+1)u.push((e.id||e.textContent.slice(0,20))+[q.left,q.top,q.right,q.bottom].map(Math.round))}vdoe.hidden=true;dbk.hidden=true;return[u,a.right<=innerWidth-10&&a.bottom<=innerHeight-62&&a.top>60&&a.width>=44]}""");ok(not over[0] and over[1],f'oogknop vrij van andere knoppen {over}')
   weg();print('klaar',w,flush=True)
  for w,(doel,l) in RIJK.items():
   if not doe(w):continue
   if w in('jungle','avond'):g.evaluate("()=>{Smid.s.bos={}}")
   land(doel,True,w)
   # in het bos wonen wroeters en zeilers bij plekken die je eerst wakker maakt. Hier zijn ze dat al
   if w=='jungle':g.evaluate("()=>{for(const q of Veld.v.bl.KW.plek){q.aan=1;q.sinds=99}}")
   # de oorvlerken slapen hoog aan het dak van de grote zaal. Schijn met je lamp omhoog, dan komen ze om je heen vliegen
   if w=='diep':
    r=g.evaluate("""async()=>{const s=Veld.v,M=s.bl.D,rust=t=>new Promise(r=>setTimeout(r,t));for(const[x,z]of[[-40,44],[-44,58],[-72,28],[-84,42],[-50,36],[-60,64]]){s.y=-40;s.y=s.cy=s.H(x,z);if(!M.vrij(x,z))continue;s.x=x;s.z=z;s.op=true;s.yaw=s.draai=Math.atan2(-60-x,42-z);for(let p=0;p>=-.85;p-=.17){s.pit=Math.max(s.pitmin??-.12,p);await rust(1800);if(M.vl.wek>0)return[x,z,+p.toFixed(2)]}}return 0}""");ok(r,f'oorvlerken wakker te maken met je lamp {r}')
   for k in l:
    # olmen zijn bang voor licht: bij het meer doe je je lamp uit. Gloeiwormen zie je op je rug in de stroom
    if k=='bleekzwemmer':g.evaluate("()=>{Veld.v.bl.D.lamp=0}")
    if k=='gloeiworm':g.evaluate("()=>{Veld.v.bl.D.lamp=1}")
    g.evaluate("([w,k])=>{window.__volg=0;window.__zie=0;const i=w==='jungle'?{wroeter:1,zeiler:2}[k]:0,s=Veld.v;if(i){const q=s.bl.KW.plek[i];s.x=q.x+3;s.z=q.z+3;if(i===1){const e=RijkBos.J.HOL[1].p[0];s.x=e[0]+1;s.z=e[1]+1}s.y=s.cy=s.H(s.x,s.z)}}",[w,k])
    if k in('wroeter','zeiler') and w=='jungle':g.wait_for_timeout(1500)
    if scan(k,'scan_'+k if k in('zeiler','bleekzwemmer','slurfgrazer','lichtnek') else ''):gez.add(k)
   weg();print('klaar',w,flush=True)
  if doe('jagers'):
   for i,k in enumerate(g.evaluate("Object.keys(DierTekst.J)")):
    land(g.evaluate("k=>{for(const w of['Mars','Mercury','Venus'])if(Object.values(Soorten.L[w]).includes(k))return'p:'+w;return'p:Mars'}",k),False,'',k)
    g.evaluate("()=>{const e=Veld.v.ex;if(e?.vloop)e.vloop.t=1}") # niet wachten tot hij uit zichzelf komt
    if g.evaluate("Veld.v.ex?.sid")!=k:ok(False,f'jager {k} niet op de plek: {g.evaluate("Veld.v.ex?.sid")}');weg();continue
    # B7: zolang hij niet gescand is, noemt niets hem bij naam
    if not i:g.evaluate("Dierboek.dicht()");h=g.evaluate("Dierboek.boek()");ok(all(x not in h for x in g.evaluate("Object.values(Jagers.LIJST).flatMap(q=>q.n)")),'geen jagernaam in het boek vooraf')
    if scan(k,'scan_'+k if k in('zwavelgloeier','klemspin') else ''):gez.add(k);ok(g.evaluate("k=>Dierboek.boek().includes(Dierboek.naam(k))",k),k+' staat nu met naam in het boek')
    weg()
   print('klaar jagers',flush=True)
  if not ALLEEN:ok(gez==set(ALLES),f'nooit bereikt: {sorted(set(ALLES)-gez)}')
  # opslaan en terugladen
  g.evaluate("l=>{Smid.s.dbk={};Smid.s.dbv={};for(const k of l)Smid.s.dbk[k]=1;Smid.bewaar()}",['stofpluis','stuiter','gapper','slurfgrazer','zwavelgloeier']);g.reload();g.wait_for_timeout(900);ok(g.evaluate("['stofpluis','stuiter','gapper'].every(Dierboek.ken)&&!Dierboek.ken('dobber')"),'bewaard na herladen')
  # een groep compleet: één keer een beloning
  begin(leeg=False);land('p:Moon',False);a=g.evaluate("[+Smid.s.kr||0,+Smid.s.m.licht||0]");g.evaluate("Dierboek.gescand(Veld.v,'glijbuik')");z=g.evaluate("[+Smid.s.kr||0,+Smid.s.m.licht||0]");ok(z[0]>=a[0]+60 and z[1]==a[1]+1,f'beloning voor een volle groep {a} {z}');g.wait_for_timeout(500);g.screenshot(path=f'{U}/beloning.png');g.evaluate("()=>{delete Smid.s.dbk.glijbuik;Dierboek.gescand(Veld.v,'glijbuik')}");ok(g.evaluate("[+Smid.s.kr||0,+Smid.s.m.licht||0]")==z,'beloning maar een keer');weg()
  # het register, rechtop zoals je de basis vasthoudt
  for taal in('nl','en'):
   g.set_viewport_size({'width':393,'height':852});g.evaluate("t=>{BT.zet(t==='en')}",taal);g.evaluate("()=>{Dierboek.dicht();if(document.getElementById('basis').hidden)(__sterren.App).basis()}");g.wait_for_function("laad.hidden&&!!Basis.sc");g.evaluate("()=>{bwelkom.hidden=true;Basis.g?.kaartDicht?.();if(!document.querySelector('#bkop [data-tab=dier][aria-pressed=true]'))Basis.paneel('dier');else binh.innerHTML=Dierboek.boek()}");g.wait_for_timeout(900)
   r=g.evaluate("()=>({vak:binh.querySelectorAll('.dbv').length,ja:binh.querySelectorAll('button.dbv').length,q:binh.querySelectorAll('.dbq').length,tel:binh.querySelector('.dbt b').textContent,tab:bkop.querySelectorAll('button').length,breed:Math.max(...[...bkop.querySelectorAll('button')].map(e=>e.getBoundingClientRect().right))<=innerWidth,raar:/undefined|NaN|db[a-z]_|\\{/.test(binh.innerText)})");ok(r['vak']==len(ALLES) and r['ja']==6 and r['q']==19 and r['tab']==4 and r['breed'] and not r['raar'] and '6' in r['tel'] and str(len(ALLES)) in r['tel'],f'register {taal} {r}');g.screenshot(path=f'{U}/boek_{taal}.png')
   # onderaan staan de jagers: lege vakken met een vraagteken
   g.evaluate("binh.querySelector('.dbg:last-child').scrollIntoView()");g.wait_for_timeout(400);g.screenshot(path=f'{U}/jagers_{taal}.png')
   for k in('zwavelgloeier','slurfgrazer'):
    g.evaluate("k=>binh.querySelector(`button[data-db=${k}]`).click()",k);g.wait_for_timeout(400);t=g.evaluate("binh.innerText");ok(len(t)>90 and '!' not in t and 'undefined' not in t and g.evaluate("binh.scrollWidth<=binh.clientWidth+1"),f'blad {k} {taal}: {t[:90]}');g.screenshot(path=f'{U}/blad_{k}_{taal}.png');g.evaluate("binh.querySelector('button[data-db=\"\"]').click()")
  tx=g.evaluate("()=>{const u=[];for(const k of DierTekst.soorten)for(const p of['dbe_','dbf_']){const v=BT.N[p+k];if(!v||v.length<2||!v[0]||!v[1]||/!/.test(v[0]+v[1]))u.push(p+k)}return u}");ok(not tx,f'teksten in twee talen {tx}');im=g.evaluate("async()=>{const i=new Image;i.src='plan/dieren.webp';await i.decode();return[i.width,i.height]}");ok(im==[1408,176*-(-len(ALLES)//8)],f'plaatjes {im}');b.close()
finally:srv.kill()
print('KLAAR, controles:',n,'fouten:',len(F));sys.exit(1 if F else 0)
