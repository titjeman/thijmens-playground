# Vaste beelden van elke wereld, steeds vanaf dezelfde plek: python3 landschap.py <map app> <uitmap> [werelden met komma]
# Schrijft per wereld w_<naam>.png (wijds) en d_<naam>.png (dichtbij de grond), plus alle.png en telling.json (tekenopdrachten, driehoeken).
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
D,U=sys.argv[1],sys.argv[2];W=(sys.argv[3].split(',') if len(sys.argv)>3 else ['p:Moon','p:Mercury','p:Venus','p:Mars','m:Io','m:Europa','m:Ganymede','m:Callisto','m:Titan','p:Pluto','x:enceladus','x:ceres','x:bennu','s:21421','s:65474','s:91262'])
os.makedirs(U,exist_ok=True);K='/tmp/landsch_'+str(os.getpid());shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read();assert 'ren.render(s.S,s.cam)' in t;open(f,'w').write(t.replace('ren.render(s.S,s.cam)','(ren.render(s.S,s.cam),window.__i={c:ren.info.render.calls,t:ren.info.render.triangles})'))
P=str(8200+os.getpid()%700);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);T={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});F_=[];g.on('pageerror',lambda e:(F_.append(1),print('FOUT',str(e)[:400])) if len(F_)<6 else 0);g.on('console',lambda m:print('C',m.text[:500]) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else 0)
  # vaste toevalsgetallen, zodat voor en na hetzelfde landschap geven
  g.add_init_script("(()=>{let z=12345;const r=Math.random;window.__vast=()=>{z=12345;Math.random=()=>(z=(z*16807)%2147483647)/2147483647};window.__los=()=>{Math.random=r}})()")
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  for w in W:
   n=w.split(':')[1];g.evaluate("""w=>{__vast();Smid.s.tk=100;Smid.s.vl=9;const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});A.veld(p,{})}""",w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000)
   g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.kwal=1.5;Veld.v.komt=0;vhud.style.visibility='hidden';if(Veld.v.e)Veld.v.e.w=1e9")
   for soort,js in[('w','s.x=18;s.z=14;s.yaw=2.2;s.pit=.12'),('d','s.x=-14;s.z=-20;s.yaw=.6;s.pit=.42')]:
    g.evaluate("(()=>{const s=Veld.v;"+js+";s.draai=s.yaw;s.y=s.H(s.x,s.z);s.cy=s.y;s.vy=0;s.op=true})()");g.wait_for_timeout(1500);g.screenshot(path=f'{U}/{soort}_{n}.png')
   nan=g.evaluate("()=>{const r=[];Veld.v.S.traverse(o=>{const a=o.geometry?.attributes?.position?.array;if(a)for(let i=0;i<a.length;i++)if(!isFinite(a[i])){r.push([o.type,o.name,o.parent?.type,o.geometry.type,i,a.length,(Veld.v.dk.find(q=>{let p=o;while(p){if(p===q.g)return 1;p=p.parent}})||{}).s].join(' '));break}});return r}")
   if nan:print('KAPOTTE PUNTEN',w,nan[:4])
   T[n]=g.evaluate("__i");g.evaluate("vhud.style.visibility='';__los();Veld.v.kg=0;Veld.v.x=0;Veld.v.z=6;__sterren.App.terug()");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(250);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(350)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
json.dump(T,open(U+'/telling.json','w'));N=[w.split(':')[1] for w in W];S=Image.new('RGB',(4*480,((len(N)*2+3)//4)*222))
for i,(n,k) in enumerate([(n,k) for n in N for k in 'wd']):
 im=Image.open(f'{U}/{k}_{n}.png').convert('RGB').resize((480,222));ImageDraw.Draw(im).text((8,6),f'{n} {T[n]["t"]//1000}k/{T[n]["c"]}',fill=(255,255,0));S.paste(im,((i%4)*480,(i//4)*222))
S.save(U+'/alle.png');print({n:(T[n]['t'],T[n]['c']) for n in N})
