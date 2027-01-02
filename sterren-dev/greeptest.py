# Wat er gebeurt als een jager je pakt (grepen.js). python3 greeptest.py [app] [uitmap] [regels|dood|beeld|snel|alles]
# regels: alle twintig jagers, rustige stand uit en aan, zonder iets te doen en met de goede handeling. Je komt er altijd uit, en daarna kun je gewoon weer lopen.
# snel: de greep komt meteen: geen nieuwe oppervlakken om uit te rekenen als hij verschijnt of grijpt, en hooguit 100 ms tussen aanraken en greep.
# dood: elke doodsoorzaak eindigt op je basis, nooit bij de lander; ook in de eerste landing en tijdens de basisles. De eerste dodelijke greep laat je los waar je staat.
# beeld: per manier vier momenten (manieren.jpg) en de rustige stand (rustig.jpg), het verschil tussen de manieren in beeld, en of het licht nergens springt.
import subprocess,time,sys,shutil,json,os,io,itertools
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/greep';DEEL=sys.argv[3] if len(sys.argv)>3 else 'alles';ALLEEN=sys.argv[4].split(',') if len(sys.argv)>4 else None
os.makedirs(U,exist_ok=True);PORT=8800+os.getpid()%90;K=f'/tmp/gt{PORT}';shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(f,'w').write(t.replace('ren.render(s.S,s.cam)','window.__teken&&ren.render(s.S,s.cam)').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);RED=open(H+'/red.js').read();F=[]
def eis(ok,wat):
    print('ok  ' if ok else 'FOUT',wat,flush=True)
    if not ok:F.append(wat)
ZET=r"""([wie,rust])=>{const s=Veld.v,e=s.ex;Instel.S.rust=rust;if(window.__wie!==wie||window.__e!==e){window.__wie=wie;window.__e=e;for(const j of e.J||[])s.S.remove(j.g);s.p.bew=s.bew={wie,ind:{f:1,kl:0,km:'',aard:'rustig'}};Jagers.begin(s,e,Veld.T)}e.N=null;/* geen wissel naar het nachtdier halverwege */e.jager=1;e.fz=3;e.kr3=e.k;for(const j of e.J)j.diep=0;s.ov.weer=1e9;e.storm=null;e.lampAan=true;e.lampf=1;e.pak=0;Object.assign(s.ov,{cond:1,ti:21,e:1,dosis:0,heel:1,lek:0});s.o2=1;s.af=false;s.weg_=0;s.dubbel=null;
 const st=n=>{window.__n=(window.__n||s.t)+n;__stap(window.__n)};window.__st=st;
 // een open plek, met de lander in het zicht
 let p=null;for(let i=0;i<400&&!p;i++){const a=i*2.4,r=30+i%14,x=Math.sin(a)*r,z=Math.cos(a)*r;if(!s.blok.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+5)&&Math.abs(s.H(x+2,z)-s.H(x-2,z))<1.2)p=[x,z]}
 [s.x,s.z]=p||[30,20];s.y=s.cy=s.H(s.x,s.z);s.op=true;s.wx=s.wz=s.jx=s.jy=0;s.houd=true;s.tas={hematiet:6,kwarts:4};s.kg=8;s.yaw=s.draai=Math.atan2(-s.x,-s.z)+.6;for(const j of e.J){j.x=s.x+Math.sin(s.yaw+.2)*(6+j.i*2);j.z=s.z+Math.cos(s.yaw+.2)*(6+j.i*2);j.h=s.yaw+Math.PI;j.y=null;j.st='jaagt';j.g.zet(s,j)}st(16);
 e.k+=20;s.schrik=null;Grepen.begin(s,e,e.J[0]);return{m:s.schrik?.m,x:s.x,z:s.z}}"""
SPEEL=r"""(goed)=>{const s=Veld.v,e=s.ex,x0=s.x,z0=s.z,kg=s.kg,o2=s.o2;let t=0;const m=s.schrik.m;while(s.schrik&&t<20){if(goed)__red(s,window.__n);else s.jx=s.jy=0;__st(1000/30);t+=1/30;if(![s.x,s.y,s.z,s.yaw,s.cam.position.x,s.cam.position.y].every(Number.isFinite))return{m,nan:1}}
 const g=(e.grepen||[]).at(-1),uit={m,tijd:+t.toFixed(1),uitslag:g?.[1],plek:Math.round(Math.hypot(s.x-x0,s.z-z0)),kwijt:+(kg-s.kg).toFixed(1),lamp:+(e.lampf??1).toFixed(2),lucht:+(o2-s.o2).toFixed(2),stroom:+s.ov.e.toFixed(2),pak:+s.ov.cond.toFixed(2),af:!!s.af};s.jx=s.jy=0;
 for(let i=0;i<180&&!s.op;i++)__st(1000/30);uit.grond=s.op&&Math.abs(s.y-s.H(s.x,s.z))<1.2;
 if(m==='spiegel'&&s.dubbel){let k=0;while(s.dubbel&&!s.dubbel.uit&&k<1200){k++;if(goed){s.yaw=Math.atan2(s.dubbel.x-s.x,s.dubbel.z-s.z);s.jy=1}__st(1000/30);if(s.schrik)break}uit.terug=s.kg>=kg-.1;uit.inhaal=+(k/30).toFixed(1);s.jy=0}
 const a=[s.x,s.z];s.yaw=Math.atan2(-s.x,-s.z)+(Math.hypot(s.x,s.z)<9?Math.PI:0);s.jy=1;for(let i=0;i<36;i++)__st(1000/30);s.jy=0;uit.loopt=Math.hypot(s.x-a[0],s.z-a[1])>2;uit.schoon=!document.getElementById('veld').classList.contains('schrikt')&&(document.getElementById('vgreep')?.style.display||'none')==='none'&&s.ik.visible&&!s.gr_&&e.J.every(j=>Math.abs(j.g.position.y)<60);uit.opnieuw=!!s.schrik;s.schrik=null;__st(16);return uit}"""
def pagina(b,w=844,h=390,**o):
    g=b.new_page(viewport={'width':w,'height':h},**o);g.set_default_timeout(240000);g.on('pageerror',lambda e:(print('PAGINAFOUT',str(e)[:300],flush=True),F.append(str(e)[:80])));g.on('console',lambda m:(print('WAARSCHUWING',m.text[:200],flush=True),F.append(m.text[:80])) if m.text.startswith('greep') or m.text.startswith('warm') else m.text.startswith('NIEUW') and print(m.text[:900],flush=True));g.goto(f'http://localhost:{PORT}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.evaluate(RED+";0");return g
def land(g,w):
    g.evaluate("w=>{Smid.s.tk=200;Smid.s.vl=9;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1};Tocht.kies('expeditie');const A=__sterren.App,o=A.obj[w]||Object.values(A.obj).find(q=>String(q.o?.hip||q.hip)===w);A.veld(o.soort==='ster'?Smid.plek({n:o.naam,ster:o,o}):Smid.plek({n:o.naam,w:o.b,o}),{zaad:7})}",w);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0;Hemel.gebeurtenis=()=>null")
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'])
  if DEEL in('regels','alles'):
   g=pagina(b);g.evaluate("Expeditie.gepakt=(s,e)=>{e.pak=1;return true};0")  # hier alleen de greep zelf, zodat de landing doorloopt
   land(g,'p:Mars');W=g.evaluate("Grepen.WIE");lijst=g.evaluate("Object.keys(Jagers.LIJST)");eis(set(W)==set(lijst),f'alle {len(lijst)} jagers hebben een manier');n=len(set(W.values()));eis(n>=7,f'{n} verschillende manieren');k=sum(v=='gezicht' for v in W.values());eis(k<=4,f'de grote greep in je gezicht is voor {k} jagers');J=g.evaluate("Jacht.WIE");eis(set(J)==set(lijst) and len(set(J.values()))>=5,f'{len(set(J.values()))} spelregels voor de jacht');fl=g.evaluate("Object.entries(Aanloop.WIE).filter(([k,v])=>v.includes('flikker')).map(q=>q[0])");eis(len(fl)<=1,f'flikkerlicht alleen bij {fl}')
   for x,y in(('roedel','trilloper'),('klemspin','sprinkhaak')):eis(W[x]!=W[y] and J[x]!=J[y],f'{x} en {y} (zelfde lijf) grijpen en jagen anders: {W[x]}/{J[x]} en {W[y]}/{J[y]}')
   R={}
   for w in ALLEEN or lijst:
    for rust in(0,1):
     for goed in(False,True): # ook wie spartelt, komt niet los
      z=g.evaluate(ZET,[w,rust]);r=g.evaluate(SPEEL,goed);R[f'{w}/{rust}/{int(goed)}']=r;m=W[w];ok=r.get('m')==m and not r.get('nan') and r['uitslag']=='dood' and r['tijd']<=4.2 and r['grond'] and r['loopt'] and r['schoon'] and not r['af'] and not r['opnieuw']
      eis(ok,f"{w:14}{'rustig ' if rust else 'gewoon '}{'goede handeling' if goed else 'niets doen     '} {json.dumps(r)}");g.evaluate("Veld.v.dk.filter(q=>q.gelegd).forEach(q=>{q.weg=1;Veld.v.S.remove(q.g);q.straal&&Veld.v.S.remove(q.straal)});Veld.v.dk=Veld.v.dk.filter(q=>!q.weg)")
   json.dump(R,open(U+'/greep.json','w'),indent=1);g.close()
  if DEEL in('dood','alles'):
   def naarbasis(g,naam,js,les=9):
    g.evaluate("l=>{Smid.s.les2=l;window.__vuit=0;new MutationObserver(()=>{if(!vuit.hidden)window.__vuit=1}).observe(vuit,{attributes:true});const s=Veld.v;s.x=40;s.z=20;s.y=s.cy=s.H(40,20);s.ruim={ijzer:3};s.tas={};s.kg=0;Veld.pak({hematiet:4});window.__fe=Smid.heb('ijzer')}",les);t0=time.time();g.evaluate("()=>{const s=Veld.v;let n=s.t;"+js+";for(let i=0;i<900&&!s.af;i++){document.querySelector('#vkaart:not([hidden]) .vk button')?.click();if(s.schrik)s.jy=0;__stap(n+=1000/30)}window.__stil=()=>{if(Veld.v===s)__stap(n+=30)};window.__iv=setInterval(window.__stil,60)}")
    g.wait_for_function("!basis.hidden&&veld.hidden&&!!document.getElementById('owk')&&!Ontwaak.bezig",timeout=120000);dt=time.time()-t0;g.evaluate("clearInterval(window.__iv)");g.wait_for_timeout(500);r=g.evaluate("()=>({kaart:owk.innerText.replace(/\\n/g,' | '),vuit:window.__vuit,graf:Object.values(Smid.s.graf||{}).some(q=>q.tas?.hematiet),fe:Smid.heb('ijzer')-window.__fe,zwart:document.getElementById('owvlak').classList.contains('aan'),loop:BasisLoop.aan,vast:!!vwacht.offsetParent})")
    g.screenshot(path=f'{U}/dood_{naam}.png');ok=not r['vuit'] and r['graf'] and r['fe']>=3 and not r['zwart'] and r['loop']==(les>4) and len(r['kaart'])<170
    if les>4:g.wait_for_timeout(1500);r['loopt']=g.evaluate("async()=>{const s=BasisLoop.s,a=[s.x,s.z];s.jy=1;await new Promise(f=>setTimeout(f,2500));s.jy=0;return Math.hypot(s.x-a[0],s.z-a[1])}");ok=ok and r['loopt']>.5
    eis(ok,f'dood door {naam}: wakker op de basis na {dt:.1f} s {json.dumps(r,ensure_ascii=False)}')
   g=pagina(b);g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);Smid.s.les2=9;Smid.s.vl=9;__sterren.App.basis()")  # op de dag van een sterrenregen ligt er anders een kaart over het handje;g.wait_for_function("!!Basis.sc&&laad.hidden")
   # één leven per landing: de eerste dodelijke greep is meteen het einde
   land(g,'p:Mars');g.evaluate(ZET,['roodmantel',0]);naarbasis(g,'greep',"s.schrik=null;Grepen.begin(s,s.ex,s.ex.J[0])")
   for naam,js in(('lucht',"s.flessen=0;s.ov.v={};s.o2=.0001"),('kou',"s.ov.oorzaak='kou';s.ov.cond=-9"),('hitte',"s.ov.oorzaak='hitte';s.ov.cond=-9"),('straling',"s.ov.oorzaak='straling';s.ov.cond=-9")):land(g,'p:Mars');naarbasis(g,naam,js)
   land(g,'p:Mars');naarbasis(g,'in_de_les',"s.ov.oorzaak='kou';s.ov.cond=-9",2)
   # na je eerste tocht wijst het handje naar de werkplaats, ook als je doodging: het overzicht blijft staan en het handje is er echt
   g.evaluate("SignaalBasis.bezig&&SignaalBasis.klaar()")
   try:g.wait_for_function("bkaart.hidden&&!bvinger.hidden",timeout=30000)
   except Exception:pass
   r=g.evaluate("(()=>{const v=Scherm.vak(bvinger),b=Scherm.vak(bbouw);return{hand:!bvinger.hidden,loop:BasisLoop.aan,les4:Smid.s.les4,bij:Math.round(Math.hypot(Math.max(b.left-v.left-22,0,v.left+22-b.right),Math.max(b.top-v.top,0,v.top-b.bottom)))}})()");g.screenshot(path=f'{U}/dood_handje.png');eis(r['hand'] and not r['loop'] and r['les4'] in(1,2),f'na een dood op je eerste tocht wijst het handje je verder {r}');g.close()
   # de allereerste landing van een nieuwe speler
   g=pagina(b);g.evaluate("(()=>{Smid.s.op1=1;Smid.s.vl=1;Smid.s.leer=0;Tocht.kies('eerste');const A=__sterren.App;A.veld(A.maan(),{zaad:7})})()");g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");print('soort eerste landing:',g.evaluate("Veld.v.tocht"));g.evaluate("document.querySelector('#vkaart .vk button')?.click()");naarbasis(g,'eerste_landing',"s.flessen=0;s.ov.v={};s.o2=.0001",0);g.wait_for_timeout(1500);r=g.evaluate("()=>({knop:!!document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('#basis'),vl:Smid.s.vl})");eis(r['knop'],f'na een dood in de eerste landing gaat de basisles gewoon door {r}');g.close()
  if DEEL in('snel','alles'):
   BLIND='ZONDERBEELD' in open(D+'/index.html').read();P=[('roodmantel','s:21421'),('trilloper','s:91262'),('ijsduiker','m:Europa'),('zonnerad','p:Mercury'),('snuffel','p:Mars'),('wachter','m:Callisto'),('lichtkwal','m:Ganymede'),('scherfzwerm','p:Mercury'),('vorstganger','p:Pluto'),('klemspin','p:Mars'),('zwavelgloeier','m:Io'),('spiegelman','p:Pluto'),('roedel','m:Io'),('pluimslang','m:Callisto'),('sprinkhaak','s:32349'),('nevelrog','p:Venus'),('pekelworm','s:91262')]
   for w,plek in P:
    if ALLEEN and w not in ALLEEN:continue
    g=pagina(b);g.evaluate("w=>{Bewoner.dwing={wie:w,dreig:null};Verloop.dwing='lang';Kwaliteit.tik=()=>0}",w);land(g,plek);r=g.evaluate('''()=>{const s=Veld.v,e=s.ex,gl=Veld.ren.getContext(),px=new Uint8Array(4),I=Veld.ren.info;let n=s.t;const st=(ms=33)=>{window.__teken=1;const t=performance.now();__stap(n+=ms);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return performance.now()-t};s.ov.weer=1e9;s.vrede=0;s.x=30;s.z=22;s.y=s.cy=s.H(30,22);s.pit=.12;for(let i=0;i<12;i++){s.yaw+=.55;st(200)}const u={gewoon:0};for(let i=0;i<5;i++)u.gewoon+=st()/5;const L=()=>{const c={};const f=o=>{if(!o.visible)return;if(o.isLight&&o.layers.test(s.cam.layers))c[o.type+(o.castShadow?'+':'')]=(c[o.type+(o.castShadow?'+':'')]||0)+1;o.children.forEach(f)};f(s.S);return JSON.stringify(c)};u.lamp0=L();const K0=new Set(I.programs.map(q=>q.cacheKey));const p0=I.programs.length,g0=I.memory.geometries;const j=e.J[0],a=s.yaw+.2,r=s.schuil?1:(e.soort.r1||2.1)-.4/* met schuilplekken pakt hij van verder alleen met een uitval (schuiltest); hier gaat het om aanraken */;e.fz=3;st();for(const o of e.J){o.x=s.x+Math.sin(a)*r;o.z=s.z+Math.cos(a)*r;Object.assign(o,{diep:0,moe:0,op:0,los:0,wacht:null,y:null,h:a+Math.PI,al:1.6,st:'jaagt',t:3,j0:-99,jw:e.k,gr:0,cd:9});o.tx=s.x;o.tz=s.z;o.g.zet(s,o)}s.sprint=1;s.jy=1;s.yaw=e.soort.zin==='kijk'?a+3:a;e.koel=0;let ms=0;u.verschijnt=0;while(!s.schrik&&ms<3000){for(const o of e.J){o.jw=e.k;o.j0=-99}u.verschijnt=Math.max(u.verschijnt,st(16.7));ms+=16.7}u.raak=Math.round(ms);if(!s.schrik)console.log('NIEUW',JSON.stringify([e.sid,j.st,Math.hypot(s.x-j.x,s.z-j.z),j.diep,j.gr,j.los,j.op,j.stil,e.fz,s.tun?1:0,s.af,document.getElementById('vkaart').hidden,s.x,s.z,j.sr,Klussen.veilig(s)]));u.greep=0;for(let i=0;i<8;i++)u.greep=Math.max(u.greep,st(33));for(let i=0;i<40&&s.schrik;i++)st(66);u.nieuw=I.programs.length-p0;u.vormen=I.memory.geometries-g0;u.lamp1=L();u.welke=I.programs.filter(q=>!K0.has(q.cacheKey)).slice(0,3).map(q=>q.name+' '+q.type+' '+q.cacheKey.slice(-160));for(const k in u)if(typeof u[k]==='number')u[k]=Math.round(u[k]);if(u.nieuw)console.log('NIEUW',JSON.stringify([u.lamp0,u.lamp1,u.welke]));return u}''')
    eis(r['nieuw']<=1 and r['raak']<=100 and(not BLIND or r['verschijnt']<60),f'{w}: greep na {r["raak"]} ms, {r["nieuw"]} nieuwe oppervlakken, {r["vormen"]} nieuwe vormen. Beeld gewoon {r["gewoon"]} ms, hij verschijnt {r["verschijnt"]} ms, eerste greepbeelden hooguit {r["greep"]} ms');g.close()
  if DEEL in('beeld','alles'):
   from PIL import Image,ImageDraw,ImageChops,ImageStat
   PLEK={'gezicht':('roodmantel','s:21421'),'sprong':('sprinkhaak','s:32349'),'hals':('pluimslang','m:Callisto'),'haren':('nevelrog','p:Venus'),'put':('pekelworm','s:91262'),'lokaas':('lichtkwal','m:Ganymede'),'oor':('trilloper','s:91262'),'onder':('ijsduiker','m:Europa'),'slinger':('zonnerad','p:Mercury'),'sleep':('snuffel','p:Mars'),'knip':('wachter','m:Callisto'),'gil':('scherfzwerm','a:psyche'),'ruit':('vorstganger','p:Pluto'),'handen':('spiegelman','s:65474'),'kooi':('klemspin','p:Mars'),'hand':('zwavelgloeier','m:Io'),'mantel':('stormrog','s:65474'),'kring':('roedel','s:27989')}
   MOM={m:[.2,.5,.8,1.1] if m=='gezicht' else [.7,1.4,1.85,2.7] if m in('sprong','hals','haren','put','lokaas') else [.4,1.1,1.8,2.45] for m in PLEK} # een greep duurt hooguit 2,6 tellen
   app=None;rij={0:{},1:{}}
   for m,(w,plek) in PLEK.items():
    if ALLEEN and m not in ALLEEN:continue
    g=pagina(b);g.evaluate("Expeditie.gepakt=(s,e)=>{e.pak=1;return true};0");sl=g.evaluate("k=>{const O=__sterren.App.obj;if(O[k])return k;const n=k.slice(2);return Object.keys(O).find(q=>O[q].hip==n||O[q].o?.hip==n||q.endsWith(':'+n)||String(O[q].o?.id)===n)||Object.keys(O).find(q=>q==='p:Mars')}",plek);land(g,sl);print(m,plek,sl,flush=True)
    for rust in(0,1):
     g.evaluate(ZET,[w,rust]);beeld=[];t=0
     for i,T in enumerate(MOM[m]):
      if rust and i%2==0:continue
      g.evaluate("([a,b])=>{for(let t=a;t<b-1/40&&Veld.v.schrik;t+=1/30){const s=Veld.v,q=s.schrik;if(q.m==='kooi'&&t>2.6)q.kijk+=Math.max(-.03,Math.min(.03,q.g-q.kijk));__st(1000/30)};window.__teken=1;__st(1000/60);window.__teken=0}",[t,T]);t=T;im=Image.open(io.BytesIO(g.screenshot())).convert('RGB');beeld.append(im)
     rij[rust][m]=beeld
    # springt het licht? twintig beelden achter elkaar, klein
    for rust in(0,1):
     g.set_viewport_size({'width':320,'height':150});g.evaluate(ZET,[w,rust]);l=[]
     g.evaluate("for(let i=0;i<12;i++)__st(1000/30)")
     for i in range(14):
      g.evaluate("window.__teken=1;__st(1000/30);window.__teken=0");l.append(ImageStat.Stat(Image.open(io.BytesIO(g.screenshot())).convert('L')).mean[0])
     d=[y-x for x,y in zip(l,l[1:])];wissel=sum(1 for x,y in zip(d,d[1:]) if x*y<0 and min(abs(x),abs(y))>9);eis(wissel<=1,f"{m} {'rustig' if rust else 'gewoon'}: geen geflikker (grootste stap {max(map(abs,d)):.0f} van 255, {wissel} keer heen en weer)")
     g.set_viewport_size({'width':844,'height':390})
    g.close()
   def strook(r,naam):
    ks=list(r);n=max(len(v) for v in r.values());B,Hh=422,195;A=Image.new('RGB',(n*(B+4)+84,len(ks)*(Hh+4)),'#111');d=ImageDraw.Draw(A)
    for i,k in enumerate(ks):
     d.text((6,i*(Hh+4)+88),k,fill='#fff')
     for j,im in enumerate(r[k]):A.paste(im.resize((B,Hh)),(84+j*(B+4),i*(Hh+4)))
    A.save(f'{U}/{naam}.jpg',quality=88)
   strook(rij[0],'manieren');strook(rij[1],'rustig')
   kl={k:[im.convert('L').resize((40,20)) for im in v] for k,v in rij[0].items()}
   for x,y in itertools.combinations(kl,2):
    v=min(ImageStat.Stat(ImageChops.difference(p_,q_)).mean[0] for p_,q_ in zip(kl[x][1:],kl[y][1:]));
    if v<7:eis(False,f'{x} en {y} lijken in beeld te veel op elkaar ({v:.0f})')
   eis(True,'manieren in beeld vergeleken')
  b.close()
finally: srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
