# Wat er gebeurt als een jager je pakt (grepen.js). python3 greeptest.py [app] [uitmap] [regels|beeld|alles]
# regels: alle twintig jagers, rustige stand uit en aan, zonder iets te doen en met de goede handeling. Je komt er altijd uit, en daarna kun je gewoon weer lopen.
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
ZET=r"""([wie,rust])=>{const s=Veld.v,e=s.ex;Instel.S.rust=rust;for(const j of e.J||[])s.S.remove(j.g);s.p.bew=s.bew={wie,ind:{f:1,kl:0,km:'',aard:'rustig'}};Jagers.begin(s,e,Veld.T);e.jager=1;e.fz=3;e.kr3=e.k;for(const j of e.J)j.diep=0;s.ov.weer=1e9;e.storm=null;e.lampAan=true;e.lampf=1;e.pak=0;Object.assign(s.ov,{cond:1,ti:21,e:1,dosis:0,heel:1,lek:0});s.o2=1;s.af=false;s.weg_=0;s.dubbel=null;
 const st=n=>{window.__n=(window.__n||s.t)+n;__stap(window.__n)};window.__st=st;
 // een open plek, met de lander in het zicht
 let p=null;for(let i=0;i<400&&!p;i++){const a=i*2.4,r=30+i%14,x=Math.sin(a)*r,z=Math.cos(a)*r;if(!s.blok.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+5)&&Math.abs(s.H(x+2,z)-s.H(x-2,z))<1.2)p=[x,z]}
 [s.x,s.z]=p||[30,20];s.y=s.cy=s.H(s.x,s.z);s.op=true;s.wx=s.wz=s.jx=s.jy=0;s.houd=true;s.tas={ijzer:6,ijs:4};s.kg=8;s.yaw=s.draai=Math.atan2(-s.x,-s.z)+.6;for(const j of e.J){j.x=s.x+Math.sin(s.yaw+.2)*(6+j.i*2);j.z=s.z+Math.cos(s.yaw+.2)*(6+j.i*2);j.h=s.yaw+Math.PI;j.y=null;j.st='jaagt';j.g.zet(s,j)}st(16);
 e.k+=20;s.schrik=null;Grepen.begin(s,e,e.J[0]);return{m:s.schrik?.m,x:s.x,z:s.z}}"""
SPEEL=r"""(goed)=>{const s=Veld.v,e=s.ex,x0=s.x,z0=s.z,kg=s.kg,o2=s.o2;let t=0;const m=s.schrik.m;while(s.schrik&&t<20){if(goed)__red(s,window.__n);else s.jx=s.jy=0;__st(1000/60);t+=1/60;if(![s.x,s.y,s.z,s.yaw,s.cam.position.x,s.cam.position.y].every(Number.isFinite))return{m,nan:1}}
 const g=(e.grepen||[]).at(-1),uit={m,tijd:+t.toFixed(1),uitslag:g?.[1],plek:Math.round(Math.hypot(s.x-x0,s.z-z0)),kwijt:+(kg-s.kg).toFixed(1),lamp:+(e.lampf??1).toFixed(2),lucht:+(o2-s.o2).toFixed(2),stroom:+s.ov.e.toFixed(2),pak:+s.ov.cond.toFixed(2),af:!!s.af};s.jx=s.jy=0;
 for(let i=0;i<360&&!s.op;i++)__st(1000/60);uit.grond=s.op&&Math.abs(s.y-s.H(s.x,s.z))<1.2;
 if(m==='spiegel'&&s.dubbel){let k=0;while(s.dubbel&&!s.dubbel.uit&&k<2400){k++;if(goed){s.yaw=Math.atan2(s.dubbel.x-s.x,s.dubbel.z-s.z);s.jy=1}__st(1000/60);if(s.schrik)break}uit.terug=s.kg>=kg-.1;uit.inhaal=+(k/60).toFixed(1);s.jy=0}
 const a=[s.x,s.z];s.yaw=Math.atan2(-s.x,-s.z)+(Math.hypot(s.x,s.z)<9?Math.PI:0);s.jy=1;for(let i=0;i<70;i++)__st(1000/60);s.jy=0;uit.loopt=Math.hypot(s.x-a[0],s.z-a[1])>2;uit.schoon=!document.getElementById('veld').classList.contains('schrikt')&&(document.getElementById('vgreep')?.style.display||'none')==='none'&&s.ik.visible&&!s.gr_&&e.J.every(j=>Math.abs(j.g.position.y)<60);uit.opnieuw=!!s.schrik;s.schrik=null;__st(16);return uit}"""
def pagina(b,w=844,h=390,**o):
    g=b.new_page(viewport={'width':w,'height':h},**o);g.set_default_timeout(240000);g.on('pageerror',lambda e:(print('PAGINAFOUT',str(e)[:300],flush=True),F.append(str(e)[:80])));g.on('console',lambda m:(print('WAARSCHUWING',m.text[:200],flush=True),F.append(m.text[:80])) if m.text.startswith('greep') else None);g.goto(f'http://localhost:{PORT}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.evaluate(RED);return g
def land(g,w):
    g.evaluate("w=>{Smid.s.tk=200;Smid.s.vl=9;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1};Tocht.kies('expeditie');const A=__sterren.App,o=A.obj[w]||Object.values(A.obj).find(q=>String(q.o?.hip||q.hip)===w);A.veld(o.soort==='ster'?Smid.plek({n:o.naam,ster:o,o}):Smid.plek({n:o.naam,w:o.b,o}),{zaad:7})}",w);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0;Hemel.gebeurtenis=()=>null")
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'])
  if DEEL in('regels','alles'):
   g=pagina(b);land(g,'p:Mars');W=g.evaluate("Grepen.WIE");lijst=g.evaluate("Object.keys(Jagers.LIJST)");eis(set(W)==set(lijst),f'alle {len(lijst)} jagers hebben een manier');n=len(set(W.values()));eis(n>=7,f'{n} verschillende manieren');k=sum(v=='gezicht' for v in W.values());eis(k<=4,f'de grote greep in je gezicht is voor {k} jagers');J=g.evaluate("Jacht.WIE");eis(set(J)==set(lijst) and len(set(J.values()))>=5,f'{len(set(J.values()))} spelregels voor de jacht');fl=g.evaluate("Object.entries(Aanloop.WIE).filter(([k,v])=>v.includes('flikker')).map(q=>q[0])");eis(len(fl)<=1,f'flikkerlicht alleen bij {fl}')
   R={}
   for w in ALLEEN or lijst:
    for rust in(0,1):
     for goed in(False,True):
      z=g.evaluate(ZET,[w,rust]);r=g.evaluate(SPEEL,goed);R[f'{w}/{rust}/{int(goed)}']=r;m=W[w];ok=r.get('m')==m and not r.get('nan') and r['uitslag'] in('los','dood') and r['tijd']<=14.2 and r['grond'] and r['loopt'] and r['schoon'] and not r['af'] and not r['opnieuw'] and(not goed or m=='gezicht' or r['uitslag']=='los')
      eis(ok,f"{w:14}{'rustig ' if rust else 'gewoon '}{'goede handeling' if goed else 'niets doen     '} {json.dumps(r)}");g.evaluate("Veld.v.dk.filter(q=>q.gelegd).forEach(q=>{q.weg=1;Veld.v.S.remove(q.g);q.straal&&Veld.v.S.remove(q.straal)});Veld.v.dk=Veld.v.dk.filter(q=>!q.weg)")
   json.dump(R,open(U+'/greep.json','w'),indent=1);zonder=sum(R[k]['uitslag']=='los' for k in R if k.endswith('/0/0'));print(f'zonder iets te doen overleef je {zonder} van {len(ALLEEN or lijst)} grepen',flush=True);g.close()
  if DEEL in('beeld','alles'):
   from PIL import Image,ImageDraw,ImageChops,ImageStat
   PLEK={'gezicht':('roodmantel','s:21421'),'getild':('trilloper','s:91262'),'onder':('ijsduiker','m:Europa'),'slinger':('zonnerad','p:Mercury'),'sleep':('snuffel','p:Mars'),'knip':('wachter','m:Callisto'),'omhuld':('lichtkwal','m:Ganymede'),'zwerm':('scherfzwerm','a:psyche'),'vorst':('vorstganger','p:Pluto'),'spiegel':('spiegelman','s:65474'),'kooi':('klemspin','p:Mars'),'roof':('roedel','s:27989')}
   MOM={'gezicht':[.2,.5,.8,1.1],'getild':[.6,1.8,3.4,5.2],'onder':[.3,1.8,3.2,4.4],'slinger':[.3,1.2,2.4,3.8],'sleep':[.4,1.6,3.4,5.6],'knip':[.95,1.35,2.9,4.9],'omhuld':[.5,1.6,3.5,6],'zwerm':[1,2.5,4,5.6],'vorst':[1,3,5,6.6],'spiegel':[.6,1.3,2.4,3.5],'kooi':[.4,2,4,7],'roof':[.6,1.2,1.9,2.9]}
   app=None;rij={0:{},1:{}}
   for m,(w,plek) in PLEK.items():
    if ALLEEN and m not in ALLEEN:continue
    g=pagina(b);sl=g.evaluate("k=>{const O=__sterren.App.obj;if(O[k])return k;const n=k.slice(2);return Object.keys(O).find(q=>O[q].hip==n||O[q].o?.hip==n||q.endsWith(':'+n)||String(O[q].o?.id)===n)||Object.keys(O).find(q=>q==='p:Mars')}",plek);land(g,sl);print(m,plek,sl,flush=True)
    for rust in(0,1):
     g.evaluate(ZET,[w,rust]);beeld=[];t=0
     for i,T in enumerate(MOM[m]):
      if rust and i%2==0:continue
      g.evaluate("([a,b])=>{for(let t=a;t<b-1/40&&Veld.v.schrik;t+=1/30)__st(1000/30);window.__teken=1;__st(1000/60);window.__teken=0}",[t,T]);t=T;im=Image.open(io.BytesIO(g.screenshot())).convert('RGB');beeld.append(im)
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
