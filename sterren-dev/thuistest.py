# De thuisbasis: is hij overzichtelijk? Meet op vier schermen, drie basisstanden en drie zoomstanden dat geen symbool een ander symbool, een teller of een knop raakt,
# en dat je elk gebouw voor minstens 70 procent ziet vanuit de beginstand of na één veeg. Daarna: oude opslag verhuist zonder verlies, terug naar het midden, en versieren.
# python3 thuistest.py [app] [uitmap] [kort]
import subprocess,time,sys,os,json
import thuisstand as T
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(T.H,'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/thuis';KORT='kort' in sys.argv;os.makedirs(U,exist_ok=True)
MATEN=[(700,393),(844,390)] if KORT else [(667,375),(700,393),(932,430),(844,390)];F=[];A=0
def ok(n,v,x=''):
 global A;A+=1
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
# alle zichtbare symbolen en alles waar ze niet overheen mogen
RAAK="""()=>{const zicht=e=>{if(!e||e.hidden)return 0;const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.visibility!=='hidden'&&s.display!=='none'&&r.width>4&&r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight},R=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]},
 S=[...document.querySelectorAll('#bmerk button')].filter(zicht).map(e=>({k:(e.className==='pijl'?'pijl ':'')+e.dataset.k,r:R(e),g:R(e.querySelector('.bol')||e)})),B=[...document.querySelectorAll('#bhud button,#bhoek button,#bbar button,#bmid,#bzeg')].filter(zicht).map(e=>({k:e.id,r:R(e)})),op=(a,b)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>1&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>1,uit=[];
 S.forEach((a,i)=>{S.slice(i+1).forEach(b=>op(a.r,b.r)&&uit.push(a.k+' op '+b.k));B.forEach(b=>op(a.r,b.r)&&uit.push(a.k+' op '+b.k));if(a.r[0]<0||a.r[1]<0||a.r[2]>innerWidth||a.r[3]>innerHeight)uit.push(a.k+' valt van het scherm')});
 return{uit,n:S.length,groot:S.filter(s=>!s.k.startsWith('pijl')&&s.g[2]-s.g[0]>=42).length,klein:S.filter(s=>s.r[2]-s.r[0]<43.5||s.r[3]-s.r[1]<43.5).map(s=>s.k)}}"""
# hoeveel procent van een gebouw zie je? Teken het gebouw wit en de rest zwart, op een drie keer zo groot vlak, en tel de punten die niet achter iets, buiten beeld of onder een knop liggen
ZIE="""()=>{const {sc,ren,cam}=Basis,W=BasisWereld,G=sc.children.find(o=>o.name==='gebouwen'),w=innerWidth,h=innerHeight,q=.5,RW=Math.round(3*w*q),RH=Math.round(3*h*q);
 const C=ren.getClearColor(new sc.background.constructor()).getHex(),ca=ren.getClearAlpha(),bg=sc.background,env=sc.environment,Mat=__M.B,wit=new Mat({color:0xffffff}),zw=new Mat({color:0}),rt=new __M.RT(RW,RH),px=new Uint8Array(RW*RH*4),oud=[],k2=[...Object.keys(W.bouw)].filter(k=>W.PLAATS[k]&&W.bouw[k].soort!=='kavel'&&W.bouw[k].soort!=='steiger');
 const view=cam.view&&{...cam.view},hin=[...document.querySelectorAll('#bhud button,#bhoek button,#bbar button')].map(e=>e.getBoundingClientRect()).filter(r=>r.width);sc.background=null;ren.setClearColor(0,1);const tm=ren.toneMapping;ren.toneMapping=0;const sm=ren.shadowMap.enabled;ren.shadowMap.enabled=false;
 cam.setViewOffset(w,h,(view?.enabled?view.offsetX:0)-w,(view?.enabled?view.offsetY:0)-h,3*w,3*h);const los=new Set(),in_=(o,g)=>{while(o){if(o===g)return true;o=o.parent}return false};
 const alles=[];sc.traverse(o=>{if(o.isMesh||o.isPoints||o.isSprite)alles.push([o,o.visible,o.material])});for(const[o]of alles)if(o.isPoints||o.isSprite||o.material.transparent||!in_(o,G)&&!(o.parent&&o.parent!==sc&&!o.isInstancedMesh&&o.castShadow))los.add(o);
 const tel=binnen=>{ren.setRenderTarget(rt);ren.clear();ren.render(sc,cam);ren.readRenderTargetPixels(rt,0,0,RW,RH,px);let n=0;for(let y=0;y<RH;y++)for(let x=0;x<RW;x++)if(px[(y*RW+x)*4]>128){if(binnen){const X=(x+.5)/q-w,Y=(RH-y-.5)/q-h;if(X<0||Y<0||X>w||Y>h||hin.some(r=>X>r.left&&X<r.right&&Y>r.top&&Y<r.bottom))continue}n++}return n},uit={};
 for(const k of k2){const g=W.bouw[k];const zelf=G.children.filter(q=>q===g||q.position.x===g.position.x&&q.position.z===g.position.z); // raket en platform horen bij elkaar
  for(const[o,v]of alles){const e=zelf.some(q=>in_(o,q));o.visible=e?v&&!los.has(o):false;if(!los.has(o))o.material=e?wit:zw}const a=tel(0);for(const[o,v]of alles)o.visible=v&&!los.has(o);const b=tel(1);uit[k]=a?Math.round(100*b/a):100}
 for(const[o,v,m]of alles){o.visible=v;o.material=m}ren.setRenderTarget(null);sc.background=bg;ren.setClearColor(C,ca);ren.toneMapping=tm;ren.shadowMap.enabled=sm;ren.shadowMap.needsUpdate=true;if(view?.enabled)cam.setViewOffset(view.fullWidth,view.fullHeight,view.offsetX,view.offsetY,view.width,view.height);else cam.clearViewOffset();rt.dispose();return uit}"""
srv=subprocess.Popen(['python3','-m','http.server','8305','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def basis(b,n,w,h,proef=False):
 c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,service_workers='block',locale='nl-NL',timezone_id='Europe/Amsterdam');T.zet(c,n,proef);g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append('fout in de app'),print('FOUT',(e.stack or str(e))[:400])))
 g.goto('http://localhost:8305/');g.wait_for_selector('#start:not([hidden])');g.evaluate(T.START);g.wait_for_function("typeof Opening!=='undefined'&&typeof Basis!=='undefined'");g.evaluate("Opening.nodig=()=>false;metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(1200)
 g.evaluate("import('./three.module.min.js').then(m=>{window.__M={B:m.MeshBasicMaterial,RT:m.WebGLRenderTarget}})");g.evaluate("Smid.s.k2m||Basis.g.kaartDicht()");g.evaluate("while(!bkaart.hidden)document.querySelector('#bkaart button').click()");rust(g);return g
# wachten tot de camera stilstaat en de symbolen op hun plek zijn
def rust(g):
 try:g.wait_for_function("()=>{const C=Basis.C;return Math.abs(C.x-C.dx)+Math.abs(C.z-C.dz)+Math.abs(C.R-C.dR)<.05}",timeout=20000)
 except Exception:print('     camera nog niet stil',g.evaluate("JSON.stringify(Basis.C)"))
 g.wait_for_timeout(700)
def kijk(g,x,z,R):g.evaluate(f"Basis.kijk({x},{z},{R})");rust(g)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for w,h in MATEN:
   for n in('nieuw','half','vol'):
    g=basis(b,n,w,h);t=f'{w}x{h} {n}';g.screenshot(path=f'{U}/{n}_{w}.png');H=g.evaluate("[Basis.C.dx,Basis.C.dz,Basis.C.dR]");r=[];z=g.evaluate(ZIE)
    for nm,x,zz,R in(('begin',*H),('ver',H[0],H[1],999),('dicht midden',0,1,34),('dicht links',-8,3,34),('dicht rechtsachter',7,-20,34)):
     if nm!='begin':kijk(g,x,zz,R)
     m=g.evaluate(RAAK);r+=[nm+': '+q for q in m['uit']]+[f'{nm}: raakvlak te klein {q}' for q in m['klein']]+([f"{nm}: {m['groot']} grote symbolen"] if m['groot']>5 else [])
     if nm in('ver','dicht links'):g.screenshot(path=f"{U}/{n}_{w}_{nm.replace(' ','_')}.png")
    ok(f'{t}: geen symbool over een ander, een teller of een knop',not r,r[:9])
    # wat vanuit het begin niet goed te zien is, moet na één veeg (hooguit 60 procent van het beeld) wel te zien zijn
    slecht={k:v for k,v in z.items() if v<70};nog={}
    for k in slecht:
     g.evaluate("""([k,H])=>{const q=BasisWereld.PLAATS[k],h=innerHeight,w=innerWidth;Basis.kijk(...H);const C=Basis.C,m=2*C.dR*Math.tan(Basis.cam.fov*Math.PI/360)/h,mx=.6*w*m,mz=.6*h*m/.65,kl=(v,a)=>Math.max(-a,Math.min(a,v));Basis.kijk(H[0]+kl(q[0]-H[0]+(w>h?w*.12*m:0),mx),H[1]+kl(q[1]-H[1]-1,mz),H[2])}""",[k,H]);rust(g);v=g.evaluate(ZIE)[k]
     if v<70:nog[k]=[slecht[k],v]
    ok(f'{t}: elk gebouw voor 70 procent zichtbaar, {len(z)-len(slecht)} van {len(z)} al vanuit het begin',not nog,nog);g.context.close()
  # ---- oude opslag met 40 versieringen en al het terrein
  g=basis(b,'oud40',844,390);v=T.SIER['40'];s=lambda l:sorted(q['k'] for q in l);nu=g.evaluate("({mo:Mooi.staat(),mb:Mooi.berging()})");g.screenshot(path=U+'/oud40.png');terug=[k for k,n in nu['mb'].items() for _ in range(n)]
  ok('oude opslag: alle 40 versieringen zijn er nog',sorted(s(nu['mo'])+terug)==s(v),[len(nu['mo']),terug]);ok('   en ze staan allemaal, niet in de berging',len(nu['mo'])==40,terug)
  ok('   geen enkele staat in een gebouw of in een ander',not g.evaluate("Mooi.staat().filter(o=>!Mooi.past(o.k,o.x,o.z,o)).map(o=>o.k)"),g.evaluate("Mooi.staat().filter(o=>!Mooi.past(o.k,o.x,o.z,o)).map(o=>o.k)"))
  kl=lambda l:sorted((q['k'],q['d'],q['c']) for q in l);ok('   kleur en draai zijn gebleven',kl(nu['mo'])==kl(v));zelfde=sum(q in nu['mo'] for q in v);print('     op dezelfde plek gebleven:',zelfde,'van 40');ok('   wat niet in de weg stond, is niet verschoven',zelfde>=15,zelfde)
  g.evaluate("BasisWereld.opbouw()");ok('   een tweede keer verandert niets',g.evaluate("JSON.stringify(Mooi.staat())")==json.dumps(nu['mo'],separators=(',',':')));g.context.close()
  # ---- terug naar het midden, pijlen aan de rand, versieren, en de testmodus
  for proef in(False,True):
   g=basis(b,'vol',844,390,proef);t='testmodus: ' if proef else '';m=g.evaluate(RAAK);ok(t+'begin: niets over elkaar',not m['uit'],m['uit']);ok(t+'thuis is er geen terugknop',g.evaluate("!document.getElementById('bmid')||bmid.hidden"))
   if proef:ok('testmodus: tellers staan op oneindig en passen in beeld',g.evaluate("[...bhud.children].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth})&&bhud.textContent.includes('∞')"));g.screenshot(path=U+'/proef.png');g.context.close();continue
   H=g.evaluate("[Basis.C.dx,Basis.C.dz,Basis.C.dR]");kijk(g,16,18,34);g.screenshot(path=U+'/pijl.png');q=g.evaluate("(()=>{const e=[...document.querySelectorAll('#bmerk .pijl')].find(e=>e.style.visibility!=='hidden');if(!e)return 0;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,e.dataset.k]})()");ok('buiten beeld: een pijl aan de rand',q)
   if q:g.touchscreen.tap(*q[:2]);rust(g);d=g.evaluate("k=>{const q=BasisWereld.PLAATS[k]||[BasisWereld.robot.position.x,BasisWereld.robot.position.z];return[Math.abs(Basis.C.dx-q[0]),Math.abs(Basis.C.dz-q[1])]}",q[2]);ok('   en die brengt je naar '+q[2],max(d)<6,d)
   v=g.evaluate("!!document.getElementById('bmid')&&!bmid.hidden");ok('weggeschoven: knop terug',v)
   if v:g.tap('#bmid');rust(g);ok('   één tik en je bent thuis',g.evaluate(f"Math.abs(Basis.C.dx-({H[0]}))+Math.abs(Basis.C.dz-({H[1]}))+Math.abs(Basis.C.dR-{H[2]})<.1&&bmid.hidden"))
   g.evaluate("Basis.sier(true)");g.wait_for_timeout(600);g.evaluate("Basis.pakVast('bank')");rust(g);g.screenshot(path=U+'/versieren.png');ok('versieren: je ziet waar het past',g.evaluate("(BasisWereld.waar||0)>100"))
   P="(()=>{const q=Basis.V.q,p=Basis.g.punt(q.x,.5,q.z);return[p[0],p[1],bsier.offsetLeft]})()";a=g.evaluate(P);ok('   wat je neerzet staat vrij naast het paneel',60<a[1]<370 and 20<a[0]<a[2]-20,a)
   cd=g.context.new_cdp_session(g);z0=g.evaluate("Basis.C.dx");cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':a[0],'y':a[1]}]})
   for i in range(1,9):cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':a[0]+(a[2]-14-a[0])*i/8,'y':a[1]}]})
   g.wait_for_timeout(2500);c=g.evaluate(P);z1=g.evaluate("Basis.C.dx");cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});ok('   slepen naar het paneel schuift het beeld mee',z1>z0+2 and c[0]<c[2]+12,(z0,z1,c));g.context.close()
  b.close()
finally:srv.kill()
print('KLAAR, controles:',A,'fouten:',len(F));sys.exit(1 if F else 0)
