# Meet hoe zwaar elke landing is: driehoeken (met schaduw) en tekenopdrachten, op vaste plekken en in vier richtingen.
# python3 zwaarte.py <app> <uitmap> [werelden met komma] [zaden met komma]. Schrijft zwaarte.json. Faalt (code 1) als een wereld over de grens gaat: 350k / 420
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D,U=sys.argv[1],sys.argv[2];ALLE='p:Moon,p:Mercury,p:Venus,p:Mars,m:Io,m:Europa,m:Ganymede,m:Callisto,m:Titan,p:Pluto,x:enceladus,x:ceres,x:bennu,x:psyche,s:21421,s:27989,s:65474,s:91262,s:24436,s:32349'
W=(sys.argv[3] if len(sys.argv)>3 and sys.argv[3] else ALLE).split(',');Z=(sys.argv[4] if len(sys.argv)>4 else '12345,777,2026').split(',');GT,GC=350000,420
os.makedirs(U,exist_ok=True);P=str(8900+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
MEET="""()=>{const s=Veld.v,ren=Veld.ren,uit=[];Instel.S.kwal='scherp';s.kwal=1.75;s.zon.castShadow=true;ren.info.autoReset=false;const been=s.cam.position.clone(),q=s.cam.quaternion.clone();
 const doe=()=>{ren.shadowMap.needsUpdate=true;ren.info.reset();ren.render(s.S,s.cam);return[ren.info.render.triangles,ren.info.render.calls]};uit.push(doe());
 return uit[0]}"""
R={};fout=0
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for w in W:
   for z in (Z if w[0]=='s' else Z[:1]):
    g=b.new_page(viewport={'width':420,'height':194});g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True))
    g.add_init_script("{let a=SEED;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}".replace('SEED',z))
    g.goto(f'http://localhost:{P}/');g.wait_for_timeout(700);g.evaluate("()=>{const S=Smid.s;Instel.S.kwal='scherp';S.vl=9;S.leer=9;S.tk=150;S.geb={kas:1,smelter:1,zon:1,garage:1,telescoop:1,antenne:1,museum:1,haven:1};document.getElementById('zonder').click()}")
    g.evaluate("""w=>{const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",w)
    g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=120000);g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0;if(Veld.v.e)Veld.v.e.w=1e9");g.wait_for_timeout(700);r=[g.evaluate(MEET)]
    for x,zz in((18,14),(-45,38)):
     for yaw in(.3,1.9,3.4,5):
      g.evaluate("([x,z,y])=>{const s=Veld.v;s.x=x;s.z=z;s.yaw=s.draai=y;s.y=s.cy=s.H(x,z);s.vy=0;s.op=true}",[x,zz,yaw]);g.wait_for_timeout(330);r.append(g.evaluate(MEET))
    m={'start':r[0],'zwaarst':[max(q[0] for q in r),max(q[1] for q in r)]};R.setdefault(w,{})[z]=m;ok=m['zwaarst'][0]<=GT and m['zwaarst'][1]<=GC;fout+=not ok;print(w,z,m,'' if ok else 'TE ZWAAR',flush=True);g.close();json.dump(R,open(U+'/zwaarte.json','w'),indent=1)
  b.close()
finally:srv.kill()
print('boven de grens:',fout);sys.exit(1 if fout else 0)
