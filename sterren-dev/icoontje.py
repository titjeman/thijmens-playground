# Maakt ic/u_lier.webp en ic/u_kernboor.webp uit de modellen in dieper.js. python3 icoontje.py [app] [uitmap]
import sys,io,base64
from PIL import Image
from playwright.sync_api import sync_playwright
from schuilhulp import *
D=sys.argv[1];U=sys.argv[2];K,P,srv=begin(D,'ic',True)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(**CH);g=bladzij(b,P,[])
  for n in('lier','boor'):
   u=g.evaluate("""async n=>{const T=await import('./three.module.min.js?v=84').catch(()=>import('./three.module.min.js'));Bundel.mat(T);Dieper.zetT(T);const m=Dieper.model[n]((x,z)=>0,1.9),r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(512,512);r.toneMapping=T.ACESFilmicToneMapping;const S=new T.Scene;S.add(m,new T.HemisphereLight(0xffffff,0x8899aa,2.2));const l=new T.DirectionalLight(0xffffff,3.4);l.position.set(3,6,5);S.add(l);const x=new T.Box3().setFromObject(m),c=x.getCenter(new T.Vector3),z=x.getSize(new T.Vector3).length()*.41,C=new T.OrthographicCamera(-z,z,z,-z,.1,99);C.position.copy(c).add(new T.Vector3(...(n==='lier'?[5,4,12]:[-11,6,-7])));C.lookAt(c);r.render(S,C);return r.domElement.toDataURL()}""",n)
   im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])));bb=im.getbbox();im=im.crop(bb);s=max(im.size);q=Image.new('RGBA',(s,s));q.paste(im,((s-im.width)//2,(s-im.height)//2));q=q.resize((120,120),3);v=Image.new('RGBA',(128,128));v.paste(q,(4,4));f=f'{U}/u_{"kernboor" if n=="boor" else n}.webp';v.save(f,quality=88);print(f,im.size)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
