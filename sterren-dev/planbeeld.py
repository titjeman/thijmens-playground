# Maakt de beelden voor het planscherm uit het spel zelf: jij in het landschap, met de blikvanger van die wereld links van je.
# python3 planbeeld.py <app> zoek [werelden] [uitmap]   proefopnamen per wereld op een vel, met een nummer eronder
# python3 planbeeld.py <app> maak [werelden]            de gekozen opnamen (KEUS) groot naar <app>/plan
# python3 planbeeld.py <app> veel [werelden] [uitmap]   twaalf grote opnamen per wereld om uit te kiezen (het landschap wisselt een beetje per keer, dus dit is het handigst bij rotsen en bossen)
# python3 planbeeld.py <app> basis                      alleen het beeld van de basis
# De astronaut staat op 46% van de breedte: rechtop valt hij dan rechts van de tekst, plat precies tussen de lijst en het paneel.
import subprocess,time,sys,os,io,json
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
D=sys.argv[1];DOE=sys.argv[2];AL='p:Moon,p:Mercury,p:Venus,p:Mars,m:Io,m:Europa,m:Ganymede,m:Callisto,m:Titan,p:Pluto,x:enceladus,x:ceres,x:bennu,x:psyche,s:21421,s:27989,s:65474,s:24436,s:32349,s:91262'
W=(sys.argv[3] if len(sys.argv)>3 and sys.argv[3]!='-' else AL).split(',');U=sys.argv[4] if len(sys.argv)>4 else (D+'/plan' if DOE!='zoek' else '/tmp/plan/zoek');os.makedirs(U,exist_ok=True)
B,H=1160,600;KW=int(os.environ.get('KWAL','60'));KB=os.path.join(os.path.dirname(os.path.abspath(__file__)),'planbeeld.json')
KEUS=json.load(open(KB)) if os.path.exists(KB) else {}
P='8471';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
naam=lambda w:('s' if w[0]=='s' else '')+w.split(':')[1]
# standpunten: [x, z, kijkrichting, omhoog kijken]. Berekend uit wat er op die wereld staat
PUNT=r"""()=>{const s=Veld.v,l=[],h=s.zicht?.[0]?.v,ah=h?Math.atan2(h.x,h.z):null,q=s.site,bij=(X,Z,a,d,p=0)=>l.push([X-Math.sin(a)*d,Z-Math.cos(a)*d,a+.16,p]);
if(q)for(const [a,d] of[[0,15],[1.6,18],[3.1,15],[4.7,22]])bij(q.x,q.z,a,d);
if(ah!=null){bij(0,0,ah,17,.1);l.push([26,-22,ah+.2,.12]);l.push([-30,24,ah+.2,.12]);if(q)bij(q.x,q.z,ah,17,.1)}else{bij(0,0,.6,17);bij(0,0,3.6,17);l.push([26,-22,2,0]);l.push([-30,24,5,0])}
for(let i=0;i<4;i++)l.push([22*Math.cos(i*1.57),-22+18*Math.sin(i*1.57),i*1.57+.5,0]);return l.map(p=>p.map(x=>+x.toFixed(2)))}"""
ZET=r"""([x,z,a,pit,d=6.2,fov=40,kijk=.45,licht=1])=>{const s=Veld.v,T=Reis_T();s.foto={};if(!window.fotost){window.fotost=document.createElement('style');fotost.textContent='#veld>*:not(#vcv),body>:not(#veld):not(script):not(style){display:none!important}';document.head.append(fotost)}fotost.disabled=false;const ren=Veld.ren;ren.belicht??=ren.toneMappingExposure;ren.toneMappingExposure=ren.belicht*licht;
for(const q of s.dk){if(q.straal)q.straal.visible=false;if(q.s==='stof')q.g.visible=true}for(const o of[s.golf,s.opd?.ring,s.glim])if(o)o.visible=false;const j=s.ex?.jager;for(const o of[j,j?.g,s.ex?.g?.j])if(o?.isObject3D)o.visible=false;
s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.draai=a+kijk;const ik=s.ik;ik.visible=true;ik.position.set(x,s.y,z);ik.rotation.y=s.draai;Reiziger.houding(ik,.4,{fase:0,sn:0,op:true,hoog:0,vy:0,g:s.g,buk:0,sprint:0,dr:0,n:900});
const c=s.cam,cx=x-Math.sin(a)*d,cz=z-Math.cos(a)*d;let y=Math.max(s.y+1.5,s.H(cx,cz)+.5);c.clearViewOffset();c.aspect=innerWidth/innerHeight;c.fov=fov;c.position.set(cx,y,cz);c.lookAt(x+Math.sin(a)*20,y+(s.y+1.5-y)*.4+20*pit+.6,z+Math.cos(a)*20);c.updateProjectionMatrix();c.updateMatrixWorld();
// schuif het beeld zo dat jij op 46% staat, met je voeten op 84%
const v=new T.Vector3(x,s.y,z).project(c),W=innerWidth,H=innerHeight,ox=(v.x+1)/2*W-.46*W,oy=pit>0?0:Math.max(-60,Math.min(60,(1-v.y)/2*H-.84*H));c.setViewOffset(W,H,ox,oy,W,H);
s.hemel.position.set(x,0,z);for(let i=0;i<4;i++){s.land.volg(x,z,c,1,false);s.decor.tik(.03,900+i*30);s.vulling.tik(.03,900+i*30)}s.zon.castShadow=true;if(Veld.ren.shadowMap)Veld.ren.shadowMap.needsUpdate=true;Veld.ren.render(s.S,c)}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  if DOE!='basis':
   g=b.new_page(viewport={'width':B if DOE in('maak','veel') else 464,'height':H if DOE in('maak','veel') else 240});g.set_default_timeout(150000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True))
   g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.evaluate("async()=>{const b=await Reis.doos();window.Reis_T=()=>b.T;Foto.beeld=()=>0}")
   for w in W:
    try:
     # vaste willekeur: hetzelfde landschap bij zoeken en bij maken
     g.evaluate("()=>{let a=7;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}")
     g.evaluate("""w=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.kernen=9;Tocht.kies('ontdek');const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{zaad:7})}""",w);g.wait_for_function("!veld.hidden&&laad.hidden&&vwacht.hidden&&!!Veld.v")
     g.evaluate("()=>{document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0;Veld.v.ov.weer=1e9}");g.wait_for_timeout(1200);n=naam(w)
     if DOE=='zoek':
      l=g.evaluate(PUNT);o=Image.new('RGB',(4*464,-(-len(l)//4)*240));t=ImageDraw.Draw(o)
      for i,q in enumerate(l):g.evaluate(ZET,q);o.paste(Image.open(io.BytesIO(g.screenshot())).convert('RGB'),(i%4*464,i//4*240));t.text((i%4*464+6,i//4*240+4),f'{i} {q}',fill=(255,255,0))
      o.save(f'{U}/{n}.jpg',quality=80)
     elif DOE=='veel':
      for i,q in enumerate(g.evaluate(PUNT)):g.evaluate(ZET,[q[0],q[1],q[2]-.28,q[3],6.2,40,.45,float(os.environ.get('LICHT','1.35'))]);Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1080,559),Image.LANCZOS).save(f'{U}/{n}-{i}.webp',quality=KW,method=6)
     else:
      g.evaluate(ZET,KEUS[n]);im=Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1080,559),Image.LANCZOS);im.save(f'{U}/{n}.webp',quality=KW,method=6)
     print(n,flush=True)
    except Exception as e:print('MIS',w,str(e)[:200],flush=True)
    g.evaluate("()=>{const s=Veld.v;if(s)s.foto=null;if(window.fotost)fotost.disabled=true;if(Veld.ren?.belicht)Veld.ren.toneMappingExposure=Veld.ren.belicht;Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(700)
  # de basis zoals je hem na een tijd spelen terugziet: laag bij de grond, met je lander die net thuis is
  if DOE=='basis' or DOE=='maak' and len(sys.argv)<4:
   g=b.new_page(viewport={'width':B,'height':H});g.set_default_timeout(150000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True))
   g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const s=Smid.s;s.geb={};s.nv={};s.les2=9;s.welkom=1;s.leer=9;s.vl=20;s.bas=2;s.erv=0;s.nvl=16;for(const k in Smid.BOUW)if(!Smid.BOUW[k].op){s.geb[k]=1;s.nv[k]=3}document.getElementById('zonder').click();(Opening.nodig=()=>false,__sterren.App).basis()}");g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc&&laad.hidden");g.wait_for_timeout(2500)
   for i,q in enumerate((lambda l:[l[0]]+l)(json.loads(os.environ.get('STAND','[[3.4,7.6,28,2.4,1,0,36]]')))):
    g.evaluate("([x,y,z,a,b,c,f])=>{window.requestAnimationFrame=()=>0;document.querySelectorAll('#basis>*:not(#bcv),body>:not(#basis):not(script):not(style)').forEach(e=>e.style.setProperty('display','none','important'));const k=Basis.cam;k.clearViewOffset();k.aspect=innerWidth/innerHeight;k.fov=f;k.position.set(x,y,z);k.lookAt(a,b,c);k.updateProjectionMatrix();Basis.ren.setSize(innerWidth,innerHeight,false);Basis.ren.shadowMap.needsUpdate=true;Basis.ren.render(Basis.sc,k)}",q)
    Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(f'{U}/basis{i-1 if i>1 else ""}.webp',quality=KW,method=6);print('basis',i,flush=True)
  b.close()
finally:srv.kill()
