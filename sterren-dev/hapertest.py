# Staat het spel ergens stil? Opent sterren, gasreuzen, de zon en nevels, en speelt een landing van twee minuten met alles wat een lamp of nieuw oppervlak meebrengt.
# python3 hapertest.py [app] [uitmap] [wat]     wat: paginas | landing | landing:m:Io,p:Mars | tien (tien werelden kort, alleen lampen en programma's)
# Telt elke halve seconde de lampen die meedoen en elk tekenprogramma dat de telefoon moet vertalen, en meet hoe lang het beeld stilstond.
# Elke run heeft een nieuw profiel, dus een lege opslag van vertaalde programma's. Zonder dat meet je niets.
# HOEK=opengl of HOEK=d3d11 kiest de grafische laag (Windows heeft beide; d3d11 is wat spelers daar krijgen). ZACHT=1 of niets op GitHub: zonder grafische kaart.
# Zonder grafische kaart is elk beeld traag. Daar telt voor de landing alleen het aantal lampen en programma's, niet de tijd.
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/haper';WAT=sys.argv[3] if len(sys.argv)>3 else 'paginas landing';os.makedirs(U,exist_ok=True)
VLAG=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'];H_=os.environ.get('HOEK')
if H_:VLAG=['--use-angle='+H_]
ZACHT='--use-angle=swiftshader' in VLAG;D3D=any('d3d11' in v for v in VLAG);PAG=5000 if D3D else 1000;LAND=400
srv=subprocess.Popen(['python3','-m','http.server','8263','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];UIT={}
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
HAAK=r"""(()=>{const H=window.__H={stap:'',p:0,gat:[],lamp:[],wl:''};for(const C of[window.WebGLRenderingContext,window.WebGL2RenderingContext])if(C){const o=C.prototype.linkProgram;C.prototype.linkProgram=function(p){H.p++;return o.call(this,p)}}
let v=performance.now(),p=0;const raf=requestAnimationFrame.bind(window);(function f(){raf(f);const n=performance.now(),d=n-v;v=n;if(d>90&&!document.hidden)H.gat.push([Math.round(d),H.p-p,H.stap]);p=H.p})();
// waar zat de tijd? Chrome vertelt bij een lang beeld welk script hoe lang bezig was
H.lang=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.duration>300)H.lang.push([H.stap,Math.round(e.duration),(e.scripts||[]).filter(s=>s.duration>40).map(s=>`${s.invoker} ${(s.sourceURL||'').split('/').pop().split('?')[0]}:${s.sourceFunctionName} ${Math.round(s.duration)}`).slice(0,3)])}).observe({type:'long-animation-frame'})}catch(e){}
// lampen die echt meedoen: zichtbaar, met al hun ouders, en in de laag van de camera
H.tel=()=>{const s=window.Veld?.v||(typeof Veld!=='undefined'?Veld.v:null);if(!s?.S)return'';const n={d:0,h:0,p:0,s:0,z:0};(function r(o){if(!o.visible)return;if(o.isLight&&o.layers.mask&1){if(o.isDirectionalLight)n.d++;else if(o.isHemisphereLight||o.isAmbientLight)n.h++;else if(o.isPointLight)n.p++;else if(o.isSpotLight)n.s++;if(o.castShadow)n.z++}o.children.forEach(r)})(s.S);return`zon ${n.d} hemel ${n.h} punt ${n.p} straal ${n.s} schaduw ${n.z}`};
// tellen vlak na het tekenen: dat is wat de telefoon echt kreeg
setInterval(()=>{const r=typeof Veld!=='undefined'&&Veld.ren;if(r&&!r.__h){r.__h=1;const o=r.render;r.render=function(s,c){o.call(this,s,c);if(H.wl&&s===Veld.v?.S&&performance.now()-(H.tl||0)>400){H.tl=performance.now();H.nu=H.tel()}}}if(!H.wl)return;const t=H.nu;H.nu='';if(t&&t!==H.wl){H.lamp.push([H.stap,H.wl,t]);H.wl=t}},500)})()"""
OPSLAG={'m':{'ijzer':900,'ijs':900,'koolstof':900,'silicium':900,'titaan':900},'sch':{'schild':1,'motor':3},'geb':{'zon':2,'garage':1,'kas':2},'klaar':{},'vl':14,'leer':5,'les2':9,'bh':1,'bas':2,'op1':2,'rel':{'Moon':1,'Mars':1},'tk':100}
LAAT="""()=>{const s=Veld.v;if(!s||s.af)return;s.o2=1;s.kg=0;if(s.ov){s.ov.ti=21;s.ov.e=1;s.ov.cond=1;s.ov.dosis=0;s.ov.heel=1;s.ov.lek=0}const k=document.querySelector('#vkaart:not([hidden]) .vk button');if(k&&!/Opstijgen/.test(k.innerText))k.click();
 for(const j of s.ex?.J||[])if(__H.stap!=='jager'){j.st='rust';j.t=1e9}else if(Math.hypot(j.x-s.x,j.z-s.z)<9){j.st='rust';j.t=1e9}
 s.jy=1;s.jx=.15;s.yaw+=.02;const v=window.__vp||[0,0];if(Math.hypot(s.x-v[0],s.z-v[1])<.4)s.yaw+=.9;window.__vp=[s.x,s.z]}"""
STAP={
'lopen':"0",
'inslag':"(()=>{const K=Veld.v.ex?.K;if(!K)return 0;if(!K.V.includes('inslag'))K.V.push('inslag');K.ins_=0;K.it=.1;return 1})()",
# ver van de lander en de wagen: wat je niet meer ziet gaat uit beeld, en zijn lamp dus ook. Dat was op elke wereld een stilstand (30 december)
'ver weg':"(()=>{const s=Veld.v,r=s.rand-14,a=2.2;s.x=Math.sin(a)*r;s.z=Math.cos(a)*r;s.y=s.cy=s.H(s.x,s.z);s.wx=s.wz=0;return 1})()",
'terug':"(()=>{const s=Veld.v;s.x=7;s.z=9;s.y=s.cy=s.H(7,9);s.wx=s.wz=0;return 1})()",
# hoe hij zich aankondigt: elke manier van deze jager
'aankondiging':"(()=>{const s=Veld.v,e=s.ex;if(!e?.J?.length||s.tun)return 0;(Aanloop.WIE[e.sid]||[]).forEach((k,i)=>setTimeout(()=>{if(Veld.v!==s||s.af||s.tun)return;if(e.ao)Aanloop.uit(s,e);e.stijl=k;e.fz=1;Aanloop.begin(s,e,Veld.T,{vrij:Jagers.vrij,hapert(){}})},i*4000));return 1})()",
'grot in':"(()=>{const s=Veld.v,K=s.ex?.K;if(!K?.in_||s.zwaar)return 0;s.x=K.in_.x;s.z=K.in_.z;Grot.zetT(Veld.T);Grot.erin(s,K);return 1})()",
'grot uit':"(()=>{const s=Veld.v;if(!s.tun)return 0;Grot.eruit(s);return 1})()",
'jager':"(()=>{const s=Veld.v,e=s.ex;if(!e?.J?.length)return 0;if(e.ao)Aanloop.uit(s,e);e.fz=3;e.kr3=e.k;for(const j of e.J){j.wacht=null;j.diep=0;j.x=s.x+Math.sin(s.yaw)*24+j.i*3;j.z=s.z+Math.cos(s.yaw)*24;j.g.visible=true;j.st='jaagt';j.jw=e.k;j.t=2;j.al=1.6;j.y=null}return 1})()",
'jager weg':"(()=>{for(const j of Veld.v.ex?.J||[]){j.g.visible=false}return 1})()",
'opstijgen':"(()=>{const s=Veld.v;s.x=0;s.z=6;s.y=s.cy=s.H(0,6);s.jx=s.jy=0;s.zwaar=0;Veld.einde(true);return 1})()"}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=VLAG)
  def nieuw(opslag=None):
   c=b.new_context(viewport={'width':844,'height':390},device_scale_factor=2,has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(260000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]));g.on('crash',lambda *_:ok('de pagina blijft leven',False))
   g.add_init_script(HAAK)
   if opslag:g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(opslag)))
   g.goto('http://localhost:8263/');g.wait_for_function("typeof Meet!=='undefined'");g.wait_for_selector('#start:not([hidden])');g.evaluate("Hemel.gebeurtenis=()=>null");g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(800);return c,g
  def meet(g,n,js,ms,grens):
   """voer js uit en kijk ms lang hoe lang het beeld stilstond"""
   try:
    g.evaluate("n=>{__H.stap=n;__H.gat=[];__H.p0=__H.p}",n);g.evaluate(js);g.wait_for_timeout(ms);r=g.evaluate("({l:Math.max(0,...__H.gat.map(q=>q[0])),p:__H.p-__H.p0,n:__H.gat.length})")
   except Exception as e:r={'l':999999,'p':0,'n':0,'e':str(e)[:160]}
   UIT[n]=r;ok(n,r['l']<=grens,f"langste stilstand {r['l']} ms, {r['p']} programma's {r.get('e','')}");return r
  KAART=b.new_page().evaluate("(()=>{const c=document.createElement('canvas').getContext('webgl2'),e=c?.getExtension('WEBGL_debug_renderer_info');return c?c.getParameter(e?e.UNMASKED_RENDERER_WEBGL:7937):''})()");print('tekent met:',KAART,flush=True)
  if not KAART:sys.exit('Geen WebGL met deze HOEK, er valt niets te meten')
  if 'paginas' in WAT:
   c,g=nieuw()
   # sterren op Hipparcos-nummer: Sirius, Wega, Betelgeuze, Alfa Centauri, Procyon
   for n,i in(('Sirius','s:32349'),('Wega','s:91262'),('Betelgeuze','s:27989'),('Alfa Centauri','s:71683'),('Procyon','s:37279'),('Jupiter','p:Jupiter'),('Saturnus','p:Saturn'),('Uranus','p:Uranus'),('Neptunus','p:Neptune'),('de zon','p:Sun'),('Orionnevel','d:M42'),('Andromeda','d:M31')):
    if not g.evaluate("i=>!!__sterren.App.obj[i]",i):print('     bestaat niet:',n);continue
    meet(g,'kaart '+n,f"__sterren.App.open(__sterren.App.obj['{i}'])",2600,PAG)
    if i[0]=='s' and g.evaluate("!!document.querySelector('#info .loopt')"):
     meet(g,'rondlopen bij '+n,"document.querySelector('#info .loopt').click()",4200,PAG);g.evaluate("history.back()");g.wait_for_timeout(500)
    if n in('Jupiter','Saturnus','Uranus','Neptunus'):
     meet(g,'wolken van '+n,f"__sterren.App.loop('{i[2:]}')",4200,PAG)
     if n=='Jupiter':g.evaluate("(()=>{lduik.value=30})()");g.wait_for_timeout(1500);g.screenshot(path=f'{U}/wolken.jpg',type='jpeg',quality=70)
     g.evaluate("history.back()");g.wait_for_timeout(500)
    g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(500)
   c.close()
  kort='tien' in WAT
  W='p:Moon,p:Mars,m:Io,m:Europa,m:Titan,p:Venus,p:Pluto,m:Ganymede,x:ceres,s:71683'.split(',') if kort else [w for d in WAT.split() if d.startswith('landing') for w in (d.split(':',1)[1].split(',') if ':' in d else ['m:Io'])]
  if W:
   c,g=nieuw(OPSLAG)
   for w in W:
    g.evaluate("()=>{Smid.s.tk=100;Klussen.dwing=true;Zelden.dwing='sonde';__H.wl='';__H.lamp=[];__H.gat=[];__H.stap='laden';__H.p0=__H.p}")
    g.evaluate("""w=>{const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});A.veld(p,{})}""",w)
    g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v&&laad.classList.contains('weg')");lp=g.evaluate("__H.p-__H.p0");ll=g.evaluate("Math.max(0,...__H.gat.map(q=>q[0]))");l0=g.evaluate("__H.wl=__H.tel()");print(f"\n{w}: laden {lp} programma's, langste beeld {ll} ms, lampen: {l0}",flush=True)
    R=[]
    for st,sec in(('lopen',4 if kort else 24),('inslag',4 if kort else 22),('ver weg',4 if kort else 7),('terug',3 if kort else 5),('aankondiging',8),('grot in',4 if kort else 9),('grot uit',3 if kort else 6),('jager',4 if kort else 10),('jager weg',2 if kort else 20),('opstijgen',4 if kort else 8)):
     g.evaluate("n=>{__H.stap=n;__H.gat=[];__H.p0=__H.p}",st)
     if not g.evaluate(STAP[st]) and st!='lopen':print('     overgeslagen:',st);continue
     t=time.time()
     while time.time()-t<sec:
      if st!='opstijgen':g.evaluate(LAAT)
      g.wait_for_timeout(250)
     r=g.evaluate("({l:Math.max(0,...__H.gat.map(q=>q[0])),p:__H.p-__H.p0,g:__H.gat.filter(q=>q[1]).slice(0,4)})");R.append((st,r['l'],r['p'],r['g']));UIT[w+' '+st]=r
    lamp=g.evaluate("__H.lamp");ok(w+' aantal lampen blijft gelijk',not lamp,lamp[:6] or l0)
    pr=[(a,c_) for a,_,c_,_ in R if c_];ok(w+' hooguit 6 nieuwe programma\'s per deel',all(c_<=(9 if a=='grot in' else 6) for a,c_ in pr),pr) # een paar kleine kan (vuur, stof) en de grot vertaalt achter zwart beeld. Verandert het aantal lampen of de soort mist, dan zijn het er 20 tot 40
    if not ZACHT:print('     waar de tijd zat:',g.evaluate("__H.lang.splice(0).filter(q=>q[0]!=='laden').slice(0,8)"))
    x=[(a,l,g_) for a,l,_,g_ in R if l>LAND];print(f'     langste beeld per deel:',[(a,l) for a,l,_,_ in R])
    if not ZACHT:ok(w+f' geen beeld boven {LAND} ms',not x,x)
    if not kort:g.screenshot(path=f"{U}/{w.replace(':','')}.jpg",type='jpeg',quality=70)
    g.evaluate("(()=>{const l=document.getElementById('veld');if(!l.hidden)Veld.dicht()})()");g.wait_for_timeout(500);g.evaluate("(()=>{const l=document.getElementById('veld');if(!l.hidden)Veld.dicht()})()");g.wait_for_timeout(500)
   c.close()
  b.close()
finally:
 srv.kill();json.dump(UIT,open(U+'/hapertest.json','w'),indent=1)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
