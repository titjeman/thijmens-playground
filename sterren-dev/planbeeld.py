# Maakt de beelden voor het planscherm uit het spel zelf, plus de iconen van zwavel, zout en stikstofijs. python3 planbeeld.py <app> [werelden]
import subprocess,time,sys,os,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1];W=sys.argv[2].split(',') if len(sys.argv)>2 else 'p:Moon,p:Mercury,p:Venus,p:Mars,m:Io,m:Europa,m:Ganymede,m:Callisto,m:Titan,p:Pluto,x:enceladus,x:ceres,x:bennu,x:psyche,s:21421,s:27989,s:65474,s:24436,s:32349,s:91262'.split(',')
P='8471';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);U=os.environ.get('UIT',D+'/plan');os.makedirs(U,exist_ok=True)
NM={'p':'','m':'','x':'','s':'s'}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':960,'height':444});g.on('pageerror',lambda e:print('FOUT',str(e)[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  if len(sys.argv)<3:
   g.evaluate("async()=>{window.__b=await Reis.doos()}")
   for i,n in(('zwavel','zwavel'),('zeezout','zout'),('stikstofijs','stikstof')):
    u=g.evaluate("i=>Mineralen.plaatje(__b,i)",i);im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');bb=im.getbbox();im=im.crop(bb);im.thumbnail((96,96));o=Image.new('RGBA',(96,96));o.paste(im,((96-im.width)//2,(96-im.height)//2));o.save(f'{D}/ic/{n}.webp',quality=88)
  for w in W:
   g.evaluate("""w=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.kernen=9;const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000)
   # de blikvanger voor je, jij klein in beeld
   g.evaluate("document.querySelector('#vkaart .vk button')?.click();(()=>{const s=Veld.v;s.kwal=1.5;s.komt=0;vhud.style.display='none';vterug.style.visibility='hidden';if(s.e)s.e.w=1e9;s.ov.weer=1e9;for(const q of s.dk)if(q.straal)q.straal.visible=false;s.x=9;s.z=-16;s.yaw=s.draai=-.35;s.pit=.06;s.y=s.cy=s.H(s.x,s.z);s.op=true;if(s.ex)s.ex.k=0})()");g.wait_for_timeout(3500)
   n=NM[w[0]]+w.split(':')[1];Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(f'{U}/{n}.webp',quality=70,method=6)
   g.evaluate("vhud.style.display='';vterug.style.visibility='';Veld.v.kg=0;Veld.v.x=0;Veld.v.z=6;__sterren.App.terug()");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(300);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(400)
  b.close()
finally:srv.kill()
