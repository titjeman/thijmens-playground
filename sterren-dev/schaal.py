# Alle wezens op ware grootte naast de astronaut. python3 schaal.py [app] [uitbestand] [namen]
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
D=sys.argv[1];U=sys.argv[2];KIES=sys.argv[3].split(',') if len(sys.argv)>3 else None;P=str(8400+os.getpid()%90)
srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':1800,'height':700});g.set_default_timeout(150000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300]));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  r=g.evaluate("""async kies=>{const T=(await Reis.doos()).T,D=await Reis.doos();const S=new T.Scene;S.background=new T.Color(0x9fb0bd);const hemi=new T.HemisphereLight(0xdfe8f4,0x6a6058,1.5),z=new T.DirectionalLight(0xfff0d8,2.6);z.position.set(-20,40,50);S.add(hemi,z);const gr=new T.Mesh(new T.PlaneGeometry(1200,200).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x8a8278}));S.add(gr);
   Jagers.zetT(T);const ik=()=>{const q=Reiziger.maak(T,{schild:1,ruim:1,motor:1},0x777777);S.add(q);return q};const u=[];const bx=new T.Box3;
   const N={soort:null,H:()=>0,x:0,z:60,y:0,cy:0,yaw:0,S,beef:0,blok:[],dk:[],p:{},rand:300,zd:new T.Vector3(.5,.6,.5),jx:0,jy:0,b:D,ex:{donker:1,z:1,J:[]},ov:{},draai:0};const L=[];
   for(const k of Object.keys(Dieren.MODEL).concat(['jong'])){if(k==='jongen')continue;L.push([k,()=>{const g=Dieren.model(T,k,0);g.scale.multiplyScalar(Dieren.MAAT?.[k]||1);g.anim({v:0,f:0,blij:0,hop:0},.016,0);return[g,x=>g.position.x+=x]}])}
   for(const id in Jagers.LIJST)L.push([id,()=>{const q=Jagers.LIJST[id];N.ex.soort=q;const g=Jagers.bouw(T,id);const j={g,i:0,x:0,z:0,h:.35,v:0,st:'jaagt',tx:0,tz:0,al:0,t:0,d:30,lucht:0,cd:0,op_:1,boven:1};g.zet(N,j);for(let i=0;i<40;i++){j.stap=1e12;g.tik(N,j,.03,i*30+3000,30)}return[g,null]}]);
   const uit=[];for(const[k,f]of L){if(kies&&!kies.includes(k))continue;const[g]=f();S.add(g);const w=new T.Group;S.add(w);w.add(g);g.updateMatrixWorld(true);bx.makeEmpty();w.traverse(o=>{if(o.isPoints||o.isLight||o.material?.blending===2&&o.material?.depthWrite===false&&!/kwal/.test(k))return;if(o.isInstancedMesh){o.computeBoundingBox?.();const c=o.boundingBox.clone().applyMatrix4(o.matrixWorld);bx.union(c)}else if(o.isMesh)bx.expandByObject(o)});let tri=0;w.traverse(o=>{if(o.isMesh){const q=o.geometry;tri+=(q.index?q.index.count:q.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)}});uit.push({k,w,h:bx.max.y,br:bx.max.x-bx.min.x,mx:(bx.max.x+bx.min.x)/2,dz:bx.max.z,tri:Math.round(tri)})}
   uit.sort((a,b)=>a.h-b.h);let x=0;for(const q of uit){const a=ik();a.position.set(x+.5,0,q.dz*.2+1);x+=1.6;q.w.position.x=x+q.br/2-q.mx;x+=q.br+1.2}
   const c=new T.PerspectiveCamera(12,1,1,3000),el=document.createElement('canvas');document.body.innerHTML='';document.body.append(el);const RIJ=kies?1:3,W=1800,hh=Math.max(...uit.map(q=>q.h));el.width=W;const rn=new T.WebGLRenderer({canvas:el,antialias:true,preserveDrawingBuffer:true});rn.toneMapping=T.ACESFilmicToneMapping;S.environment=Mineralen.omgeving(T,rn,[.5,.55,.6],[.3,.28,.25],[-.5,.6,.5],[1,.95,.85]);const per=x/1;const beeld=(x0,x1,h)=>{const br=x1-x0,H=Math.round(W*h/br);rn.setSize(W,H);const cc=new T.OrthographicCamera(-br/2,br/2,h*.95,-h*.05,1,900);cc.position.set((x0+x1)/2,0,400);cc.updateProjectionMatrix();rn.render(S,cc);return el.toDataURL('image/jpeg',.88)};
   const P=[];const g=uit.filter(q=>q.h<3.4),m=uit.filter(q=>q.h>=3.4&&q.h<11),r=uit.filter(q=>q.h>=11);for(const l of[g,m,r])if(l.length){const a=l[0].w.position.x+l[0].mx-l[0].br/2-2.4,b_=l[l.length-1].w.position.x+l[l.length-1].mx+l[l.length-1].br/2+1;P.push(beeld(a,b_,Math.max(...l.map(q=>q.h))*1.12))}
   return[P,uit.map(q=>[q.k,+q.h.toFixed(2),+q.br.toFixed(1),q.tri])]}""",KIES)
  import base64,io;from PIL import Image,ImageDraw
  im=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGB') for x in r[0]];v=Image.new('RGB',(1800,sum(i.height for i in im)+8*len(im)),'white');y=0
  for i in im:v.paste(i,(0,y));y+=i.height+8
  v.save(U,quality=88)
  for q in r[1]:print(*q)
  b.close()
finally:srv.kill()
