# Beelden van de bijzondere plekken (modellen uit onderweg.js) voor het planscherm. python3 bronbeeld.py <app> [ids]   schrijft <app>/plan/b-<id>.webp
import subprocess,time,sys,os,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1];W=(sys.argv[2] if len(sys.argv)>2 else 'vesta,halley,arrokoth,eris,proxima,trappist,siriusb,pulsar').split(',')
P='8472';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
# id: [afstand, hoe hoog je kijkt]
AF={'vesta':21,'halley':22,'arrokoth':17,'eris':18,'proxima':34,'trappist':33,'siriusb':33,'pulsar':32}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':800,'height':800});g.on('pageerror',lambda e:print('FOUT',e));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(1000)
  for w in W:
   u=g.evaluate("""async([w,af])=>{const b=await Reis.doos(),T=b.T,q=Onderweg.bij(w),S=new T.Scene();S.background=new T.Color(0x04060a);const c=new T.PerspectiveCamera(40,1,.1,900);c.position.set(0,af*.16,af);c.lookAt(0,0,0);
    const z=new T.DirectionalLight(0xfff4e2,3.6);z.position.set(-40,26,34);S.add(z,new T.AmbientLight(0x8fa6c8,.16));const m=q.m(b);m.rotation.y+=.3;S.add(m);if(m.zon)m.zon.uniforms.t.value=4;
    const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(800,800);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.25;await new Promise(r=>setTimeout(r,600));R.render(S,c);const u=R.domElement.toDataURL('image/png');R.dispose();return u}""",[w,AF.get(w,22)])
   i=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((420,420),Image.LANCZOS);f=f'{D}/plan/b-{w}.webp';i.save(f,quality=70,method=6);print(w,os.path.getsize(f),flush=True)
finally:srv.kill()
