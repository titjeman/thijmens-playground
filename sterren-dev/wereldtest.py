# Eén wereld: valt de nacht in de landing, blijft het beeld vloeien, staat de echte hemel goed en zegt een tik wat echt is?
# python3 wereldtest.py [app] [uitmap] [werelden, bijv. p:Mars,m:Io]     Windows: python sterren-dev/win.py wereldtest
import subprocess,time,sys,os,base64
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/wereld';WL=(sys.argv[3] if len(sys.argv)>3 else 'p:Mars,m:Io,m:Europa,p:Moon,m:Titan,ceres,p:Pluto,s:32349').split(',');os.makedirs(U,exist_ok=True)
VLAG=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'];ZACHT='--use-angle=swiftshader' in VLAG
srv=subprocess.Popen(['python3','-m','http.server','8287','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
HAAK="""(()=>{const H=window.__H={p:0,gat:0};const C=window.WebGL2RenderingContext;if(C){const o=C.prototype.linkProgram;C.prototype.linkProgram=function(p){H.p++;try{H.l=(H.l||[]);H.l.push(this.getAttachedShaders(p).map(s=>{const t=this.getShaderSource(s)||'';return(t.match(/SHADER_NAME (\\S+)/)||[])[1]+' '+['USE_MAP','USE_FOG','USE_COLOR','USE_INSTANCING','USE_SIZEATTENUATION'].filter(k=>t.includes('#define '+k)).join(' ')})[0])}catch{}return o.call(this,p)}}let v=performance.now();const raf=requestAnimationFrame.bind(window);(function f(){raf(f);const n=performance.now();if(!document.hidden)H.gat=Math.max(H.gat,n-v);v=n})();
H.lamp=()=>{const n={};Veld.v.S.traverse(o=>{if(o.isLight){let z=1;for(let q=o;q;q=q.parent)if(!q.visible)z=0;if(z){const k=o.type+(o.castShadow?'+':'');n[k]=(n[k]||0)+1}}});return JSON.stringify(n)};
H.op=v=>{const s=Veld.v,p=v.clone().multiplyScalar(500).add(s.cam.position).project(s.cam);return p.z>1?null:[(p.x*.5+.5)*Scherm.W(),(-p.y*.5+.5)*Scherm.H()]};
H.rust=()=>{const s=Veld.v;s.o2=1;s.ov.cond=1;s.ov.e=1;s.ov.ti=21;s.komt=0;if(s.ex){s.ex.jager=false;for(const j of s.ex.J||[]){j.x=j.z=900;j.g.visible=false}}for(const i of['vkaart'])if(!document.getElementById(i).hidden)document.querySelector('#'+i+' .vk button')?.click()}})()"""
LICHT="""async b=>{const i=await createImageBitmap(await(await fetch('data:image/jpeg;base64,'+b)).blob()),c=new OffscreenCanvas(80,60),x=c.getContext('2d');x.drawImage(i,0,0,80,60);const d=x.getImageData(0,0,80,60).data;let s=0;for(let k=0;k<d.length;k+=4)s+=.3*d[k]+.59*d[k+1]+.11*d[k+2];return s/4800}"""
RAAK="""()=>{const R=e=>{if(!e||e.hidden||!e.offsetWidth||getComputedStyle(e).visibility==='hidden')return null;const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]},a=R(document.getElementById('vtik'));if(!a)return['geen kaartje'];const u=[];if(a[0]<0||a[1]<0||a[2]>innerWidth||a[3]>innerHeight)u.push('buiten beeld '+a.map(Math.round));for(const i of['vstok','vscan','vspring','vdoe','vneer','vger','vlamp','vtaak','vkaartje','vfoto','vhemel','vterug','vnood','dbk','vtas_']){const b=R(document.getElementById(i));if(b&&a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1])u.push(i)}return u}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=VLAG)
  def land(k,w=844,h=390):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(200000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]));g.add_init_script(HAAK);g.goto('http://localhost:8287/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Tocht!=='undefined'")
   g.evaluate("Smid.s.welkom=1;Smid.s.vl=6;Smid.s.leer=5;Smid.s.tikh=1;document.getElementById('zonder').click()");g.evaluate("([w])=>{const A=__sterren.App,o=A.obj[w];Tocht.kies('expeditie');A.veld(w[1]!==':'?Smid.plek({bron:w,n:w}):Smid.plek(w[0]==='s'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{zaad:7})}",[k]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.wait_for_timeout(800);g.evaluate("__H.rust()");g.wait_for_timeout(1500);g.evaluate("async n=>{for(let i=0;i<n;i++)await new Promise(r=>requestAnimationFrame(r))}",25 if ZACHT else 2);return c,g
  def foto(g,n):
   j=g.screenshot(type='jpeg',quality=60);open(f"{U}/{n}.jpg",'wb').write(j);return g.evaluate(LICHT,base64.b64encode(j).decode())
  for k in WL:
   n=k.split(':')[-1];c,g=land(k);r=g.evaluate("(()=>{const s=Veld.v,d=s.dn,l=s.zicht.find(o=>o.nu&&o.nu.b===d?.om);return{d:!!d,nacht:d?.nacht,h:d?.h,don:s.ex?.donker,tel:d?.tel,snel:d?.snel,held:l?__H.op(l.v):null,vol:l?.nu.vol,om:d?.om,la:__H.op(new (s.zd.constructor)(-s.cam.position.x,s.H(0,0)+2-s.cam.position.y,-s.cam.position.z).normalize())}})()")
   ok(n+': je landt in het licht',r['d'] and r['nacht']<.05 and not r['don'],f"zon {r['h'] and round(r['h'])} graden hoog");l0,p0,li0=g.evaluate("__H.lamp()"),g.evaluate("__H.p"),foto(g,n+'-dag')
   if r['om']:ok(n+': de planeet hangt links in het eerste beeld, half of meer verlicht',bool(r['held']) and 60<r['held'][0]<430 and 0<r['held'][1]<200 and r['vol']>=.55,f"{r['held'] and [round(x) for x in r['held']]} {r['vol']:.2f} verlicht")
   ok(n+': de lander staat rechts',bool(r['la']) and 430<r['la'][0]<844,str(r['la'] and round(r['la'][0])))
   # de schemer: het spel loopt door, en geen beeld mag lang duren
   g.evaluate("(()=>{__H.rust();const d=Veld.v.dn;if(!d.snel)d.vlug=1;__H.gat=0})()")
   g.evaluate("(()=>{const t=setInterval(()=>{const s=Veld.v,d=s?.dn;if(!d||d.nacht>.97){clearInterval(t);return}d.t+=d.snel?.1:1.6},50)})()");g.wait_for_function("Veld.v.dn.nacht>.97",timeout=60000);g.evaluate("__H.rust()");g.wait_for_timeout(1500);gat=g.evaluate("__H.gat");l1,p1,li1=g.evaluate("__H.lamp()"),g.evaluate("__H.p"),foto(g,n+'-nacht')
   ok(n+': evenveel lampen',l0==l1,f'{l0} {l1} programma {p0} {p1} '+str(g.evaluate('n=>(__H.l||[]).slice(n)',p0)))
   if not ZACHT:ok(n+': geen hapering terwijl de tijd vanzelf verschuift',gat<100,f'{gat:.0f} ms')
   ok(n+": 's nachts donkerder, maar nog te zien",li1<li0*.85 and li1>9,f'{li0:.0f} naar {li1:.0f}');c.close()
  # aantikken op drie maten. Zonder grafische kaart duurt een beeld een seconde of meer: wacht op beelden, niet op de klok
  def rustig(g):g.wait_for_timeout(900);g.evaluate("async()=>{for(let i=0;i<8;i++)await new Promise(r=>requestAnimationFrame(r))}")
  def wacht(g,f):
   try:g.wait_for_function(f,timeout=9000)
   except Exception:pass
  for w,h in((390,844),(844,390),(667,375)):
   c,g=land('m:Io',w,h);T="""w=>{const s=Veld.v,c=s.cam;const o=s.zicht[0].v,P=w==='zon'?s.dn.zv:w==='planeet'?o:null;if(P){s.yaw=Math.atan2(P.x,P.z);s.pit=-.12}else if(w==='lander'){s.x=0;s.z=-14;s.yaw=0}else{const q=s.blok.filter(q=>q[2]>1.2&&q[2]<3&&Math.hypot(q[0],q[1])>12&&Math.hypot(q[0],q[1])<60&&!s.dk.some(d=>!d.weg&&Math.hypot(d.x-q[0],d.z-q[1])<9))[0];s.x=q[0];s.z=q[1]-q[2]-6;s.yaw=0}s.draai=s.yaw}"""
   PT="""w=>{const s=Veld.v;if(w==='zon')return __H.op(s.dn.zv);if(w==='planeet')return __H.op(s.zicht[0].v);const V=s.zd.constructor,q=w==='lander'?[0,0,3]:s.blok.filter(q=>q[2]>1.2&&q[2]<3&&Math.hypot(q[0],q[1])>12&&Math.hypot(q[0],q[1])<60&&!s.dk.some(d=>!d.weg&&Math.hypot(d.x-q[0],d.z-q[1])<9))[0],p=new V(q[0],s.H(q[0],q[1])+(w==='lander'?2.6:q[2]*.6),q[1]).project(s.cam);return[(p.x*.5+.5)*Scherm.W(),(-p.y*.5+.5)*Scherm.H()]}"""
   for wat,wil in(('zon','Echt'),('planeet','Berekend'),('lander','Verzonnen'),('rots','Verzonnen')):
    g.evaluate("__H.rust()");g.evaluate(T,wat);rustig(g);x,y=g.evaluate(PT,wat);x,y=(w-y,x) if h>w else (x,y);g.touchscreen.tap(max(5,min(w-5,x)),max(5,min(h-5,y)));wacht(g,"()=>document.getElementById('vtik')?.hidden===false");t=g.evaluate("document.getElementById('vtik')?.hidden===false?vtik.innerText:''");ok(f'{w}: tik op {wat}',wil in t,repr(t));ok(f'{w}: kaartje {wat} ligt nergens overheen',g.evaluate(RAAK)==[],str(g.evaluate(RAAK)));g.screenshot(path=f'{U}/tik-{w}-{wat}.jpg',type='jpeg',quality=60)
   # onder het kaartje door blijft alles werken
   r=g.evaluate("(()=>{const e=vtik.getBoundingClientRect(),q=document.elementFromPoint(e.left+e.width/2,e.top+e.height/2);return q?.id})()");ok(f'{w}: het kaartje vangt geen vinger',r=='vcv' or r=='vhud',str(r));ok(f'{w}: het spel loopt door',g.evaluate("(async()=>{const a=Veld.v.duurt;for(let i=0;i<40&&!(Veld.v.duurt>a);i++)await new Promise(r=>setTimeout(r,200));return Veld.v.duurt>a})()"))
   # B7: over dieren en jagers nooit meer dan een naam
   ok(f'{w}: niets over jagers',g.evaluate("(()=>{const l=Object.entries(BT.N).filter(([k])=>/^(tik_|dn|ep)/.test(k)).map(([,v])=>v.join(' ')).join(' ');return !/jager|jaag|gevaar|hunter|danger|prooi/i.test(l)})()"));c.close()
  b.close()
finally:srv.kill()
print('MIS:',F) if F else print('alles goed');sys.exit(1 if F else 0)
