# Vijfde reeks symbolen: python3 maak5.py <uitvoermap> [naam,naam]. Zet zelf een werkmap klaar met three.module.min.js uit sterren/.
import sys,os,shutil,subprocess,time,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));U=sys.argv[1];K=sys.argv[2].split(',') if len(sys.argv)>2 else None;D='/tmp/tekst/icwerk';shutil.rmtree(D,ignore_errors=True);os.makedirs(D);os.makedirs(U,exist_ok=True)
shutil.copy(H+'/modellen5.mjs',D+'/modellen.mjs');shutil.copy(H+'/maak.html',D);shutil.copy(H+'/../../sterren/three.module.min.js',D)
srv=subprocess.Popen(['python3','-m','http.server','8199','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);tot=0
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:print('FOUT',e));g.on('console',lambda m:print(m.text[:200]) if m.type=='error' else 0);g.goto('http://localhost:8199/maak.html');g.wait_for_function('window.klaar',timeout=60000)
  L=[n for n in g.evaluate('namen') if not K or n in K];I=[]
  for n in L:
   s=96 if n[:2] in('r_','b_') else 128;im=Image.open(io.BytesIO(base64.b64decode(g.evaluate('n=>maak(n)',n).split(',')[1]))).resize((s,s),Image.LANCZOS);f=f'{U}/{n}.webp';im.save(f,quality=80,method=6);tot+=os.path.getsize(f);I.append(im)
  W=Image.new('RGB',(11*134,((len(L)+10)//11)*134),(255,246,230))
  for i,im in enumerate(I):W.paste(im,(i%11*134+3,i//11*134+3),im)
  W.save('/tmp/tekst/iconen.png');print(len(L),'plaatjes',tot//1024,'kB',' '.join(L));b.close()
finally:srv.kill()
