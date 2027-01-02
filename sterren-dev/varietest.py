# Variatie: wisselende bewoners, één vast landschap met vier landingsplekken, wat je achterliet, ander gevaar, keuzes en zeldzame dingen. Zonder te tekenen.
# python3 varietest.py [app] [uitmap] [deel,deel]   delen: rij bewoner plek vrij laat dreig keus zelden oud. vrij=alle: alle vier de plekken van 105 werelden (kwartier), vrij=van-tot: een stuk daarvan
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/varie';os.makedirs(U,exist_ok=True);DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else 'rij bewoner plek vrij laat dreig keus zelden oud'.split()
K=f'/tmp/va{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
if 'ZONDERBEELD' not in open(K+'/index.html').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
P=str(8600+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];LET=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else str(x)[:900],flush=True)
 if not v:F.append(n)
PL="const pl=w=>{const o=__sterren.App.obj[w];return w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o})};"
OPEN="([w,vl,soort,o])=>{"+PL+"Smid.s.tk=150;Smid.s.vl=vl;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1,ader:1};Tocht.kies(soort);__sterren.App.veld(pl(w),o||{})}"
HULP="""()=>{const s=Veld.v;window.N=s.t;s.komt=0;window.leef=()=>{s.o2=1;s.ov.cond=1;s.ov.ti=21;s.ov.dosis=0;s.ov.lek=0;s.ov.e=1};window.st=(k,f)=>{for(let i=0;i<k&&!s.af;i++){leef();f?.(s);__stap(N+=1000/60)}};window.naar=(x,z,v=1)=>{s.houd=true;s.yaw=Math.atan2(x-s.x,z-s.z);s.jx=0;s.jy=v};window.sta=()=>{s.jy=0;s.jx=0};window.zet=(x,z)=>{s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.op=true;s.vy=0;s.wx=s.wz=0}}"""
VRIJ="""()=>{const s=Veld.v,T=Veld.T,F=[],h=Math.hypot,B=s.blok,R0=q=>q[2]+(q[2]<2.9?.25:0);
const raak=(x,z,m)=>B.filter(q=>h(q[0]-x,q[1]-z)<R0(q)+m&&(q[3]||q[2]>=1));if(raak(0,0,1.6).length)F.push(['lander in steen',raak(0,0,1.6)[0]]);if(raak(s.x,s.z,.3).length)F.push(['astronaut in steen',raak(s.x,s.z,.3)[0]]);
const hel=(x,z)=>h(s.H(x+.35,z)-s.H(x-.35,z),s.H(x,z+.35)-s.H(x,z-.35))/.7;if(hel(s.x,s.z)>.9)F.push(['steile start',+hel(s.x,s.z).toFixed(2)]);
// wat ziet de camera: stralen door de bovenste helft, zonder de astronaut. Dichtbij mag bijna niets staan
const beeld=n=>{st(30,sta);s.S.updateMatrixWorld(true);const c=s.cam;c.updateMatrixWorld(true);const rc=new T.Raycaster;rc.far=4;let k=0,g='';const L=[];s.S.traverseVisible(o=>{let p=o;while(p){if(p===s.ik||p===s.hemel||p===s.la)return;p=p.parent}if(o.isMesh&&o.geometry.attributes.position&&!o.material.transparent)L.push(o)});let t=0;for(const x of[-.8,-.4,0,.4,.8])for(const y of[.1,.35,.6,.85]){rc.setFromCamera(new T.Vector2(x,y),c);let H=[];try{H=rc.intersectObjects(L,false)}catch{}t++;if(H.length){k++;g=(H[0].object.naam||H[0].object.name||H[0].object.geometry.type)+' '+H[0].distance.toFixed(1)}}const kop=new T.Vector3(s.x,s.y+1.5,s.z),D=kop.distanceTo(c.position);rc.set(c.position,kop.sub(c.position).normalize());rc.far=D-.4;let dekt=false;try{dekt=rc.intersectObjects(L,false).length>0}catch{}if(k/t>(n.includes('landing')?.2:.45)||dekt)F.push([n,k+'/'+t,g,dekt?'astronaut niet te zien':'']);if(c.position.y<s.H(c.position.x,c.position.z)+.2)F.push([n+' onder de grond'])};
const x0=s.x,z0=s.z;s.ex.v0=1e9;beeld('camera bij landing in steen');
// looproute over een raster van 1,5 meter, met dezelfde botsing en helling als lopen
const c=1.5,m=s.decor.meer,dicht=new Map,vast=(i,j)=>{const k=i+','+j;if(dicht.has(k))return dicht.get(k);const x=x0+i*c,z=z0+j*c,v=h(x,z)>s.rand-2||h(x,z)<2.2||m&&h(x-m[0],z-m[1])<m[2]-3&&s.H(x,z)<(s.decor.meerH??1e9)-.5/* echt water: de oever loopt grillig binnen de cirkel */||B.some(q=>(q[3]||q[2]>=1)&&h(q[0]-x,q[1]-z)<R0(q)+.1);dicht.set(k,v);return v},Q=[[0,0]],van=new Map([['0,0',null]]);for(let a=0;a<Q.length&&a<260000;a++){const[i,j]=Q[a],y=s.H(x0+i*c,z0+j*c);for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const k=(i+p)+','+(j+q);if(van.has(k)||vast(i+p,j+q))continue;if((s.H(x0+(i+p)*c,z0+(j+q)*c)-y)/(c*h(p,q))>1.05)continue;van.set(k,[i,j]);Q.push([i+p,j+q])}}
const bij=(q,r)=>Q.find(([i,j])=>h(x0+i*c-q.x,z0+j*c-q.z)<r+1.3),pl=s.dk.find(q=>q.s==='plaats'),D=s.dk.filter(q=>q===pl||q.s==='exp'&&(q.tc||q.ei||q.kl)&&!q.weg&&q.id!=='rijp'&&!q.hoog);for(const q of D)if(!bij(q,(q.ver||1.6)+(q===pl?.6:0)))F.push(['niet te bereiken',q.id||q.q?.n,Math.round(q.x),Math.round(q.z)]);
if(pl){let e=bij(pl,(pl.ver||3)+.6),l=0;while(e&&l<9){const v=van.get(e+'');if(!v)break;l+=c;e=v}if(e){zet(x0+e[0]*c,z0+e[1]*c);s.yaw=s.draai=Math.atan2(pl.x-s.x,pl.z-s.z);beeld('camera bij de plek in steen')}}return F.length?F:null}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def app(save=None):
   c=b.new_context(viewport={'width':393,'height':700},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]));g.on('console',lambda m:m.type=='warning' and any(k in m.text for k in('aanloop','afloop','stem','bouw','jager','wereldplek','zelden','veld')) and (LET.append(m.text[:200]),print('  let op',m.text[:200],flush=True)))
   if save is not None:g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(save)))
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");return g
  def land(g,w,vl=9,soort='verzamel',o=None):
   g.evaluate(OPEN,[w,vl,soort,o]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.evaluate(HULP)
  def weg(g):g.evaluate("(()=>{const s=Veld.v;s.x=0;s.z=6;Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(120)
  if 'rij' in DEEL:
   g=app();r=g.evaluate("""()=>{const A=__sterren.App,Q=[],m={kort:[],dub:[],bek:[],alleen:{},b7:0};for(const o of A.sterren){const p=Smid.plek({n:o.naam,ster:o,o});if(p)Q.push(p)}for(const k in A.obj){const o=A.obj[k];if(o.soort==='planeet'){const p=Smid.plek({n:o.naam,w:o.b,o});if(p)Q.push(p)}}for(const q of Onderweg.L){const p=Smid.plek({bron:q.id,n:q.n});if(p)Q.push(p)}
    for(const p of Q){const L=Bewoner.lijst(p),lief=Soorten.lief(p);if(L.length<3)m.kort.push(p.naam);if(new Set(L.map(Bewoner.lijf)).size<L.length)m.dub.push(p.naam);if(L[0]!==Soorten.rij(p)[3]||L.some(k=>lief===!!Jagers.LIJST[k]))m.bek.push(p.naam);for(const en of[0,1]){BT.zet(en);const t=Tocht.reden(p);if(/^(Alleen|Only)/.test(t))(m.alleen[t]??=[]).push(p.naam)}BT.zet(0);const a=JSON.stringify(Jagers.soort(p));p.bew={wie:L[1],ind:{},dreig:'storm'};if(JSON.stringify(Jagers.soort(p))!==a)m.b7++;delete p.bew}
    return{n:Q.length,...m,alleen:Object.entries(m.alleen).filter(e=>e[1].length>1).map(e=>[e[0],e[1].length]),mist:[...BT.mist]}}""");print('  ',r['n'],'bestemmingen')
   ok('elke wereld heeft minstens drie bewoners',not r['kort'],r['kort'][:5]);ok('binnen één wereld lijkt geen lijf op een ander',not r['dub'],r['dub'][:5]);ok('de bekende staat voorop, lieve werelden houden dieren',not r['bek'],r['bek'][:5]);ok('"alleen hier" staat nooit bij twee werelden',not r['alleen'],r['alleen']);ok('het planscherm verraadt niet wie er is (B7)',r['b7']==0,r['b7']);ok('geen ontbrekende teksten',not r['mist'],r['mist']);g.context.close()
  if 'bewoner' in DEEL:
   for w in['p:Mars','m:Io','p:Moon','x:vesta','s:21421','s:71683']:
    g=app();r=[]
    for i in range(8):
     land(g,w,12+i);r.append(g.evaluate("[Veld.v.ex.sid||Veld.v.dieren?.k||null,Veld.v.bew.dreig,Veld.v.bew.ind.f,Veld.v.bew.ind.kl,Veld.v.bew.wie,Soorten.rij(Veld.v.p)[3]]"));weg(g)
    wie=[x[0] for x in r if x[0]];ok(f'{w}: {len(set(wie))} bewoners in 8 landingen',r[0][4]==r[0][5] and r[0][2]==1 and len(set(wie))>=3 and all(a!=c for a,c in zip(wie,wie[1:])) and all(x[0] or x[1] for x in r),r);ok(f'{w}: geen twee gevaren zonder jager na elkaar',all(not(a[1] and c[1]) for a,c in zip(r,r[1:])),r);g.context.close()
  if 'plek' in DEEL:
   # Mars ligt niet vast: elke landing is een ander gebied (marstest.py kijkt dat verder na). Hier: vrij staan en je eerste doel zien
   g=app();r=[]
   for i in range(4):land(g,'p:Mars',12+i);r.append(g.evaluate("(()=>{const s=Veld.v,q=s.dk.find(q=>q.s==='plaats'),h=Math.atan2(q.x-s.x,q.z-s.z)-s.yaw;return{zd:s.vast.ml.zaad,pl:[q.x,q.z],kijk:Math.abs(Math.atan2(Math.sin(h),Math.cos(h))),vast:s.blok.filter(q=>Math.hypot(q[0]-s.x,q[1]-s.z)<q[2]+.3).length}})()"));weg(g)
   ok('p:Mars: elke landing een ander gebied, je staat vrij en ziet de eerste plek',len({x['zd'] for x in r})==4 and all(x['kijk']<.75 and not x['vast'] for x in r),r);g.context.close()
   for w in['p:Moon','m:Titan','x:bennu','m:Europa','s:21421','s:24436','p:Venus']:
    g=app();r=[]
    for i in range(5):
     land(g,w,12+i,'ontdek' if i==2 else 'expeditie');r.append(g.evaluate("""()=>{const s=Veld.v,o=s.vast.off,h={};for(const[a,b]of[[70,10],[-60,40],[20,-75],[-35,-65],[55,75]]){const x=a-o[0],z=b-o[1];if(Math.hypot(x,z)>32&&Math.hypot(x,z)<118&&!s.decor.meer)h[a+','+b]=+(s.H(x,z)+(s.sc.bolw?(x*x+z*z)*s.sc.bolw:0)).toFixed(2)}const R=s.blok.filter(q=>q[2]>1&&Math.hypot(q[0]-0,q[1]-0)<100&&Math.hypot(q[0]+o[0],q[1]+o[1])<100).map(q=>[Math.round(q[0]+o[0]),Math.round(q[1]+o[1])].join()),q=s.dk.find(q=>q.s==='plaats'),m=q;return{nr:s.vast.nr,yaw:s.yaw,zon:s.zd.toArray().map(x=>+x.toFixed(2)).join(),h,R,pl:[q.q.n,q.x+o[0],q.z+o[1]],d:Math.hypot(m.x,m.z),kijk:Math.abs(Math.atan2(Math.sin(Math.atan2(m.x-s.x,m.z-s.z)-s.yaw),Math.cos(Math.atan2(m.x-s.x,m.z-s.z)-s.yaw))),vast:s.blok.filter(q=>Math.hypot(q[0]-s.x,q[1]-s.z)<q[2]+.3).length,meer:s.decor.meer?[s.decor.meer[0]+o[0],s.decor.meer[1]+o[1]]:null}}"""));weg(g)
    ver=max([abs(a['h'][k]-c['h'][k]) for a in r for c in r for k in a['h'] if k in c['h']] or [0]);deel=len(set(r[0]['R'])&set(r[1]['R']))/max(1,min(len(r[0]['R']),len(r[1]['R'])))
    if w=='m:Titan':ok('m:Titan: steeds hetzelfde meer',all(abs(x['meer'][0]-r[0]['meer'][0])<1 and abs(x['meer'][1]-r[0]['meer'][1])<1 for x in r),[x['meer'] for x in r])
    else:ok(f'{w}: de bijzondere plek staat vast op de wereld',all(abs(x['pl'][1]-r[0]['pl'][1])<7 and abs(x['pl'][2]-r[0]['pl'][2])<7 and x['pl'][0]==r[0]['pl'][0] for x in r),[x['pl'] for x in r])
    # Venus: de drie toppen voor de ballon komen bovenop het landschap
    ok(f'{w}: zelfde heuvels (verschil {ver:.2f} m), {deel:.0%} van de grote rotsen terug',(ver<.3 or w=='p:Venus') and (deel>.3 or len(r[0]['R'])<8),[x['h'] for x in r]);ok(f'{w}: vier plekken, andere kijkrichting en zon',len({x['nr'] for x in r})==4 and len({round(x['yaw']%6.283,1) for x in r})>=3 and len({x['zon'] for x in r})>=2 and all(a['zon']!=c['zon'] for a,c in zip(r,r[1:])),[[x['nr'],x['yaw'],x['zon']] for x in r]);ok(f'{w}: je ziet de plek meteen en staat vrij',all(x['kijk']<.75 and not x['vast'] for x in r) and r[2]['d']>60,[[x['kijk'],x['vast'],x['d']] for x in r]);g.context.close()
  VR=next((d for d in DEEL if d.startswith('vrij')),None)
  if VR:
   # elke landingsplek: lander, astronaut en camera vrij van steen, de helling te lopen, en een looproute naar de bijzondere plek en de opdracht
   g=app();W=g.evaluate("(()=>{const A=__sterren.App,u=['Moon','Mercury','Venus','Mars','Pluto'].map(k=>'p:'+k).concat(['Io','Europa','Ganymede','Callisto','Titan'].map(k=>'m:'+k));for(const q of Onderweg.L)if(Smid.plek({bron:q.id,n:q.n}))u.push('x:'+q.id);let n=0;for(const o of A.sterren)if(n<72&&Smid.plek({n:o.naam,ster:o,o})){u.push(o.id);n++}return u})()");a=VR.partition('=')[2]
   W=W if a=='alle' else W[int(a.split('-')[0]):int(a.split('-')[1])] if a else ['p:Moon','m:Titan','p:Venus','m:Callisto','x:vesta','s:65474','s:21421','s:71683'];mis=[];n=0
   for i,w in enumerate(W):
    if i%10==0 and i:g.context.close();g=app()
    for nr in range(4):
     g.evaluate("nr=>{Wereldplek.dwing={nr,dag:nr}}",nr);land(g,w,12+n%9,'expeditie' if nr!=2 else 'ontdek');n+=1;r=g.evaluate(VRIJ);r and mis.append([w,nr,r]);weg(g)
   ok(f'{n} landingsplekken op {len(W)} werelden: vrij, loopbaar en doel bereikbaar',not [m for m in mis if any(not str(q[0]).startswith('camera bij de plek') for q in m[-1])] and len(mis)<=2,mis) # een rots vlak voor de camera bij een plek mag een enkele keer: draaien lost het op;[print('    ',m,flush=True) for m in mis];g.context.close()
  if 'laat' in DEEL:
   g=app();land(g,'s:21421',12,'expeditie');r=g.evaluate("""()=>{const s=Veld.v,o=s.vast.off;Wereldplek.laat(s,'baken',30,20);Wereldplek.laat(s,'paal',-25,40);Wereldplek.laat(s,'post',45,-30);Wereldplek.laat(s,'klus',20,-40,0xff8a5a);Wereldplek.laat(s,'nest',-40,-20);for(let i=0;i<9;i++)Wereldplek.laat(s,'paal',60+i*7,10);return JSON.parse(JSON.stringify(Smid.s.wld.h21421.z))}""");ok('niet meer dan zes palen',sum(q[0]=='paal' for q in r)==6,r);weg(g);g.reload();g.wait_for_selector('#start:not([hidden])');g.evaluate("Hemel.gebeurtenis=()=>null;document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");m=set();goed=[]
   for i in range(4):
    land(g,'s:21421',13+i,'expeditie');u=g.evaluate("""()=>{const s=Veld.v,o=s.vast.off,K=s.ex.K;return{l:s.oudwerk.map(q=>[q.s,Math.round(q.x+o[0]),Math.round(q.z+o[1])]),V:K.V,aan:K.aan,st:!!K.st,veilig:K.st&&(()=>{const a=[s.x,s.z];s.x=K.st.x+3;s.z=K.st.z;const v=Klussen.veilig(s);[s.x,s.z]=a;return v})()}}""");m|={x[0] for x in u['l']};goed.append(all([x[0],x[1],x[2]] in [q[:3] for q in r] for x in u['l']));
    if any(x[0]=='post' for x in u['l']):ok('je oude buitenpost staat aan en is veilig',u['aan'] and u['veilig'] and 'post' not in u['V'],u)
    g.evaluate("st(30)");weg(g)
   ok('alles wat je achterliet staat er na herladen nog, op dezelfde plek',m=={'baken','paal','post','klus','nest'} and all(goed),[m,goed]);g.context.close()
   g=app();land(g,'p:Mercury',12);g.evaluate("(()=>{const s=Veld.v;for(let i=0;i<3;i++){const q=s.dk.find(q=>q.id==='spiegel'&&!q.weg);zet(q.x,q.z);st(14*60,sta)}})()");ok('een opgeloste puzzel laat zijn plek achter',g.evaluate("Smid.s.wld.Mercury.z.some(q=>q[0]==='klus')"),g.evaluate("JSON.stringify([Veld.v?.W,Smid.s.wld.Mercury])"));g.context.close()
  if 'dreig' in DEEL:
   for w,k in[('p:Mars','storm'),('p:Mars','regen'),('m:Europa','ijs'),('m:Callisto','storm'),('s:21421','vlam'),('s:91262','regen'),('x:siriusb','storm'),('p:Venus','regen')]:
    g=app();g.evaluate("k=>{Bewoner.dwing={dreig:k}}",k);land(g,w,12);r=g.evaluate("""()=>{const s=Veld.v,D=s.dreig;let val=0,storm=0,vl=0;const raak=Overleven.raak;let wie=[];Overleven.raak=(a,n,d)=>{wie.push(d);raak(a,n,d)};zet(24,24);const F=()=>{for(const q of D.l)if(q.k===1){val++;q.k=2}if(s.ex.storm)storm=1;if(s.e?.let)vl=1;s.ov.heel=1};st(60*75,()=>{sta();F()});const stil=wie.length;wie=[];zet(24,24);
     // wie uit de kring loopt, wordt niet geraakt
     st(60*75,()=>{F();const q=D.l.filter(q=>q.t>=0&&q.t<2.5).sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z))[0];if(q&&Math.hypot(q.x-s.x,q.z-s.z)<4){naar(s.x+(s.x-q.x||.1),s.z+(s.z-q.z||.1),1)}else sta();if(Math.hypot(s.x,s.z)<12)zet(24,24)});Overleven.raak=raak;return{J:!!s.ex.J,val,storm,vl,stil,loop:wie.filter(d=>d==='brok').length,af:!!s.af,buit:D.buit,erts:D.l.length}}""")
    ok(f'{w}: {k} zonder jager {r}',not r['J'] and not r['af'] and ({'storm':r['storm'],'vlam':r['vl']}.get(k,r['val']>=8 and r['stil']>=1 and r['loop']<=1)),r);g.context.close()
  if 'keus' in DEEL:
   g=app();r=[];grot=0
   for i,w in enumerate(['p:Mars','p:Moon','m:Europa','s:21421','x:apophis','s:91262','p:Mars','x:barnard','s:24436','s:27989','m:Io','p:Mars','s:21421','s:21421','s:91262','x:apophis','p:Pluto','m:Titan','s:24436','x:eris']):
    land(g,w,12+i,'expeditie');u=g.evaluate("[Veld.v.dk.filter(q=>q.s==='keus').map(q=>q.q.n),Veld.v.ex.K?+!!Veld.v.ex.K.in_:null,Veld.v.ex.K?Veld.v.ex.K.V.length:0]");r.append(u);weg(g)
   ok('geen keuzekaartjes met een kans meer, alleen de tunnel',all(k=='Een gat in de grond' for x in r for k in x[0]),r);k=[x[1] for x in r if x[1] is not None];ok(f'een grot in {sum(k)} van {len(k)} landingen',.15<sum(k)/len(k)<.75,k);ok('zonder grot is er een klus meer',all(x[2]>=2+(not x[1]) for x in r if x[1] is not None),r)
   n=g.evaluate("(()=>{const c={};for(const o of __sterren.App.sterren.slice(0,72)){const p=Smid.plek({n:o.naam,ster:o,o});if(p){const k=Keuzes.plek(p)?.k||'boog';c[k]=(c[k]||0)+1}}return c})()");ok(f'bijzondere plek bij 72 sterren: {n}',len(n)==6 and max(n.values())<30,n);g.context.close()
  if 'zelden' in DEEL:
   for w,k in[('s:71683','kudde'),('p:Mars','donker'),('x:vesta','sonde'),('m:Europa','mens')]:
    g=app();g.evaluate("k=>{Zelden.dwing=k}",k);land(g,w,12);r=g.evaluate("""k=>{const s=Veld.v,Z=s.zeld,e=s.ex;e.v0=1e9;const i0=s.zon.intensity;let laag=9,zag=0;const kr=+Smid.s.erv||0;st(60*(k==='mens'?3:80),()=>{sta();laag=Math.min(laag,s.zon.intensity/i0);if(Z.I?.visible)zag++});let ding=null;if(Z.q){zet(Z.q.x+1.2,Z.q.z);Expeditie.doe(s,Z.q);st(60,sta);ding=[Z.q.weg,(+Smid.s.erv||0)-kr]}return{k:Z.w,uit:Z.uit||0,laag:+laag.toFixed(2),terug:+(s.zon.intensity/i0).toFixed(2),zag,ding,af:!!s.af}}""",k)
    ok(f'{k} op {w}: {r}',not r['af'] and {'kudde':r['zag']>200 and r['uit'],'donker':r['laag']<.15 and r['terug']==1 and r['uit'],'sonde':r['ding'] and r["ding"][1]>=9,'mens':r['ding'] and r["ding"][1]>=9}[k],r);g.context.close()
   g=app();ok('zeldzaam is zeldzaam',4<=(n:=g.evaluate("""()=>{const p=Smid.plek({n:'Mars',w:'Mars',o:__sterren.App.obj['p:Mars']});let n=0;for(let i=0;i<300;i++){const s={p,bew:{},zaad:i*7919};Zelden.kies(s);if(s.zeld&&!s.zeld.nacht)n++}return n}"""))<=40,n);g.context.close()
  if 'oud' in DEEL:
   for save in({'m':{'ijzer':5},'vl':9,'leer':9,'wld':[1],'bwn':'x','zld':5,'kl5':7,'gezien':'x','graf':{'Mars':{'x':20,'z':30,'tas':{'hematiet':2},'n':'Mars'}}},{'m':{},'vl':9,'leer':9,'wld':{'Mars':{'n':'q','z':[None,['baken','a',2],['weg',3,30],['baken',30,30]]}},'bwn':{'Mars':3},'zld':{'l':4},'kl5':[1,[2]]}):
    g=app(save);land(g,'p:Mars',9);ok('oude of kapotte opslag start gewoon',g.evaluate("(()=>{st(120,sta);const s=Veld.v;return !!s.ex.J&&(!s.dk.some(q=>q.id==='graf')||Smid.s.graf.Mars.x===20)})()"));g.evaluate("(()=>{const s=Veld.v;s.tas={hematiet:3};s.kg=3;s.x=40;s.z=10;Veld.dood('x')})()");ok('een rugzak onthoudt zijn plek op de wereld',g.evaluate("Math.abs(Smid.s.graf.Mars.x-Math.round(40+Veld.v.vast.off[0]))<=1&&Smid.s.graf.Mars.w===1"),g.evaluate("JSON.stringify(Smid.s.graf)"));g.context.close()
   g=app({'m':{},'vl':0});g.evaluate(OPEN,['p:Moon',0,'verzamel',None]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");ok('de oude eerste maanlanding werkt nog en je kijkt naar je doel',g.evaluate("(()=>{const s=Veld.v;return s.tocht==='eerste'&&!s.vast.vast&&Math.hypot(s.x,s.z)<13&&(q=>Math.cos(Math.atan2(q.x-s.x,q.z-s.z)-s.yaw)>.9)(s.site)&&!s.bew&&!s.zeld&&!s.dreig&&s.dk.filter(q=>q.s==='keus').length===1&&s.dk.find(q=>q.s==='keus').q.tunnel===1&&!!Smid.s.wld.Moon.l})()"),g.evaluate("JSON.stringify([Veld.v.tocht,Veld.v.vast,Veld.v.x,Veld.v.z,Smid.s.wld])"));g.context.close()
  ok('geen stille fouten',not LET,LET[:4]);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
