# Maakt sterren/plan/dieren.webp: van elke soort uit dierboektekst.js een plaatje van het echte 3D-model, op een doorzichtige achtergrond, in de volgorde van DierTekst.soorten.
# Draait de spelwerelden echt en pakt daar de lijven uit. python3 dierplaat.py [app] [alleen: soort,soort]   Meldt ook de langste zijde in meters, om mee te vergelijken in dierboektekst.js.
import subprocess,time,sys,os,json,base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';ALLEEN=sys.argv[2].split(',') if len(sys.argv)>2 else None;P=8300+os.getpid()%500;CEL=176;KOL=8;LOS='/tmp/dierlos';os.makedirs(LOS,exist_ok=True)
GEREI=r"""async()=>{const T=window.T_=await import('./three.module.min.js');const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(512,512,false);ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.15;
const pm=new T.PMREMGenerator(ren),es=new T.Scene();es.background=new T.Color(0x8a9aa8);const el=new T.Mesh(new T.SphereGeometry(8,16,8),new T.MeshBasicMaterial({color:0xffffff}));el.position.set(-20,30,20);es.add(el);const env=pm.fromScene(es,.1).texture;
window.pak=(o,i)=>{o.updateMatrixWorld?.(true);if(o.isInstancedMesh){const m=new T.Matrix4,k=new T.Color(1,1,1);o.getMatrixAt(i||0,m);let mat=o.material;if(o.instanceColor){o.getColorAt(i||0,k);mat=mat.clone();mat.onBeforeCompile=o.material.onBeforeCompile;mat.customProgramCacheKey=o.material.customProgramCacheKey;if(mat.color)mat.color.multiply(k)}const q=new T.InstancedMesh(o.geometry,mat,1);q.setMatrixAt(0,m);q.frustumCulled=false;return q}return o};
// delen: de eerste bepaalt welke kant voor is. draai: van opzij of van voren
window.kiek=(delen,{ry=-.75,hoog=.32,licht=1,recht=1}={})=>{const S=new T.Scene(),g=new T.Group(),w=new T.Group();S.environment=env;S.environmentIntensity=.75*licht;const a=new T.DirectionalLight(0xfff0dc,3*licht);a.position.set(-3,6,6);const c=new T.DirectionalLight(0xa8c8ff,1.4*licht);c.position.set(5,2,-4);S.add(a,c,new T.HemisphereLight(0xdcecff,0x9a8a78,1.2*licht),w);w.add(g);const oud=[];for(const d of delen){oud.push([d,d.parent,d.visible]);g.add(d);d.visible=true}
 if(recht&&delen[0].isInstancedMesh){const m=new T.Matrix4,p=new T.Vector3,q=new T.Quaternion,s=new T.Vector3;delen[0].getMatrixAt(0,m);m.decompose(p,q,s);const f=new T.Vector3(0,0,1).applyQuaternion(q);g.rotation.y=-Math.atan2(f.x,f.z)}else if(recht&&!delen[0].isInstancedMesh)g.rotation.y=-delen[0].rotation.y;
 w.rotation.y=ry;S.updateMatrixWorld(true);const box=new T.Box3,v=new T.Vector3,m=new T.Matrix4;let L=0;g.traverse(o=>{if(!o.isMesh&&!o.isPoints||!o.visible)return;const p=o.geometry.attributes.position;m.copy(o.matrixWorld);if(o.isInstancedMesh){const i=new T.Matrix4;o.getMatrixAt(0,i);m.multiply(i)}const st=Math.max(1,Math.floor(p.count/3000));for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i).applyMatrix4(m);if(v.y>-300)box.expandByPoint(v)}});const z=box.getSize(new T.Vector3),r=z.length()/2,mid=box.getCenter(new T.Vector3);
 const cam=new T.PerspectiveCamera(20,1,r*.05,r*40);cam.position.set(mid.x,mid.y+r*6*Math.sin(hoog),mid.z+r*6*Math.cos(hoog));cam.lookAt(mid);ren.render(S,cam);const u=ren.domElement.toDataURL('image/png');for(const[d,p,z_]of oud){if(p)p.add(d);d.visible=z_}return[u,Math.max(z.x,z.y,z.z)]};
window.kud=(k,kl)=>{const S=new T.Scene();BlijDier.kudde(T,S,k,1,[kl],false).zet(0,0,0,0);return S.children.filter(o=>o.isInstancedMesh).flatMap(o=>Array.from({length:o.count},(_,i)=>pak(o,i)))};
window.bol=(k,p,s,o={})=>{const m=new T.Mesh(new T.SphereGeometry(1,24,16),o.gloei?new T.MeshBasicMaterial({color:k,transparent:!!o.op,opacity:o.op||1}):new T.MeshStandardMaterial({color:k,roughness:.6}));m.position.set(...p);m.scale.set(...s);return m};}"""
B="Veld.v.bl"
PLEK={
'':{**{k:f"kiek([Dieren.model(T_,'{k}')],{{recht:0}})" for k in('stofpluis','dobber','sneeuwneus','krukel','gapper')},'stuiter':"kiek(kud('stuiter',0xff9a5a))",'glijbuik':"kiek(kud('glijbuik',0x5a86d8))",'wapper':"kiek(kud('wapper',0xffc04a))",'reuzenwapper':"kiek(kud('wapper',0x8a6ad8),{ry:.5,hoog:-.25})",'neusje':"kiek(kud('neusje',0xf4faff))",'slakje':"kiek(kud('slakje',0xffc0dc))",
 'vuurvlieg':"kiek([bol(0x2a2018,[0,0,.1],[.2,.18,.42]),bol(0x5a3a20,[0,.05,.55],[.15,.14,.16]),bol(0xd8ff6a,[0,-.02,-.42],[.19,.17,.3],{gloei:1}),bol(0xe8ff9a,[0,-.02,-.45],[.34,.3,.46],{gloei:1,op:.28}),bol(0xc8d8e0,[.3,.2,0],[.3,.03,.16]),bol(0xc8d8e0,[-.3,.2,0],[.3,.03,.16])],{recht:0})",
 'lichtvis':"kiek([bol(0x8ff4ff,[0,0,0],[.16,.26,.62],{gloei:1}),bol(0x3ac8e8,[0,0,-.72],[.05,.3,.2],{gloei:1}),bol(0x3ac8e8,[0,.26,-.05],[.03,.16,.24],{gloei:1}),bol(0x0a2030,[.15,.06,.4],[.04,.05,.05],{gloei:1}),bol(0x5ae0ff,[0,0,0],[.3,.42,.85],{gloei:1,op:.2})],{recht:0,ry:-1.25,hoog:.1})",
 'gloeiworm':"kiek([bol(0x6a5a48,[0,1.25,0],[.55,.13,.14]),bol(0x7affe0,[.5,1.23,0],[.2,.15,.16],{gloei:1}),...[-.42,-.2,.04,.26,.46].flatMap((x,i)=>Array.from({length:8+i%3},(_,j)=>bol(j%2?0x9affea:0xe8fffa,[x,1-j*.17,0],[.028,.05,.028],{gloei:1})))],{recht:0,ry:.15,hoog:.05})"},
'jager':{'*jagers':1},
'm:Titan':{'wolkhals':"(()=>{const s=Veld.v,W=s.dieren.W;const g=W.g||W.groep||W.G;return kiek(g?[g]:s.S.children.filter(o=>o.isMesh&&o.geometry.attributes.skinIndex||0),{licht:1.2})})()",'zeilvlies':"kiek([Veld.v.dk.find(q=>q.id==='zeilvlies').g],{hoog:.7,recht:0})"},
's:71683!':{'steltloper':"(()=>{const G=Veld.v.steltG;return kiek([G.B.G],{recht:0,stelt:1})})()",'schildloper':"kiek([Veld.v.dk.find(q=>q.id==='schildloper').g])",'trekker':"(()=>{const I=Veld.v.zeld.I;const m=new T_.Matrix4;I.setMatrixAt(0,m);return kiek([pak(I,0)])})()"},
'spuit':{'reuzenkwal':f"kiek([{B}.E.zwv.g],{{licht:.4,hoog:.05}})"},'tuin':{'lichtzwerm':f"kiek([{B}.C.zwv.g],{{licht:1}})"},
'jungle':{'slurfgrazer':"(()=>{const S=Veld.v.S.children.filter(o=>o.isInstancedMesh),a=S.findIndex((o,i)=>o.count===3&&S[i+1]?.count===12);return kiek([pak(S[a],0),...[0,1,2,3].map(i=>pak(S[a+1],i))])})()",'vlinder':f"(()=>{{const I=Veld.v.S.children.find(o=>o.userData.dier==='vlinder');return kiek([pak(I,0),pak(I,1)],{{hoog:.8,recht:0}})}})()",'schieter':"kiek([pak(Veld.v.S.children.find(o=>o.userData.dier==='schieter'),0)])",'kikker':f"kiek([pak({B}.J.kik,0)])",
 'bosvogel':"(()=>{const S=Veld.v.S.children,i=S.findIndex(o=>o.userData.dier==='bosvogel');return kiek([pak(S[i],0),pak(S[i+1],0),pak(S[i+1],1)],{hoog:.55})})()",'wroeter':f"kiek([pak({B}.KW.plek[1].W.I,0)])",'reiger':f"kiek([pak({B}.KW.rI,0),pak({B}.KW.rP,0),pak({B}.KW.rP,1)])",'tuindrager':f"kiek([{B}.KW.reus.g])"},
'kloof':{'zeiler':"(()=>{const S=Veld.v.S.children,i=S.findIndex(o=>o.userData.dier==='zeiler');return kiek([pak(S[i],0),pak(S[i+1],0),pak(S[i+1],1)],{hoog:.55})})()"},
'diep':{'oorvlerk':f"kiek([pak({B}.D.vl.L,0),pak({B}.D.vl.V,0),pak({B}.D.vl.V,1)],{{hoog:.3}})",'bleekzwemmer':f"kiek([pak({B}.D.olm.I,0)],{{hoog:.6}})",'grotkrekel':f"kiek([pak({B}.D.krek.I,0)])"},
'nacht':{'lichtnek':f"kiek([pak({B}.N.nek.I,0)],{{licht:3}})",'nachtvlinder':f"kiek([pak({B}.N.vl.I,0),pak({B}.N.vl.I,1)],{{licht:3,hoog:.8,recht:0}})",'nachtstelt':f"kiek([pak({B}.N.stelt.I,0)],{{licht:3}})",'slaper':f"kiek([{B}.N.reus,{B}.N.kop].filter(o=>o?.isObject3D),{{licht:3,hoog:.6}})"}}
WAAR={'spuit':'x:enceladus','tuin':'x:ceres','jungle':'s:71683','kloof':'s:37279','diep':'s:24608','nacht':'s:15863'}
srv=subprocess.Popen(['python3','-m','http.server',str(P),'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);MAAT={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(150000)
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);SOORT=g.evaluate("DierTekst.soorten");tab=g.evaluate("Object.fromEntries(DierTekst.soorten.map(k=>[k,Dierboek.maat(k)]))");JA=g.evaluate("Object.keys(DierTekst.J)")
  for w,l in PLEK.items():
   if '*jagers' in l:l={k:f"kiek([Jagers.bouw(T_,'{k}')],{{recht:0}})" for k in JA}
   if ALLEEN:l={k:v for k,v in l.items() if k in ALLEEN}
   if not l:continue
   g.goto(f'http://localhost:{P}/?{len(w)}{w[-3:]}');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}")
   if w and w!='jager':
    k=w.rstrip('!');doel=WAAR.get(k,k)
    g.evaluate("""([w,k,bl])=>{Smid.s.tk=150;const ka=Rijk.L[k]?.kansen||{};for(const i in ka)Rijk.dwing[i]=true;if(k.startsWith('s:'))Zelden.dwing='kudde';if(bl)Tocht.kies('blij');const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",[doel,k,k in WAAR])
    g.wait_for_function("laad.hidden&&!!Veld.v&&!Veld.v.af&&vwacht.hidden",timeout=90000);g.wait_for_timeout(1500)
   g.evaluate(GEREI)
   for k,js in l.items():
    try:u,m=g.evaluate('()=>'+js);im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');bb=im.getchannel('A').point(lambda a:255 if a>14 else 0).getbbox();im.crop(bb).save(f'{LOS}/{k}.png');MAAT[k]=m;t=tab[k];print(('    ' if .6<m/t<1.6 else 'MAAT'),k,f'model {m:.2f} m, boek {t} m',flush=True)
    except Exception as e:print('MIS ',k,str(e)[:260].replace('\n',' '),flush=True)
  b.close()
finally:srv.kill()
rijen=-(-len(SOORT)//KOL);A=Image.new('RGBA',(KOL*CEL,rijen*CEL));mis=[]
for i,k in enumerate(SOORT):
 f=f'{LOS}/{k}.png'
 if not os.path.exists(f):mis.append(k);continue
 im=Image.open(f);z=CEL*.94/max(im.size);im=im.convert('RGBa').resize((max(1,round(im.width*z)),max(1,round(im.height*z))),Image.LANCZOS).convert('RGBA');A.alpha_composite(im,(i%KOL*CEL+(CEL-im.width)//2,i//KOL*CEL+(CEL-im.height)))
A.save(D+'/plan/dieren.webp',quality=84,method=6);print('klaar',len(SOORT),'soorten, mist:',mis,os.path.getsize(D+'/plan/dieren.webp')//1024,'kB')
