# Plaatjes van alle jagers, elk op zijn eigen wereld of naast elkaar. python3 jagerkijk.py [id,id]
import subprocess,time,shutil,sys
from playwright.sync_api import sync_playwright
import os
UIT=os.environ.get('UIT','/tmp');K=UIT+'/jk';shutil.rmtree(K,ignore_errors=True);shutil.copytree(''+__import__('os').environ.get('APP','/home/claude/app')+'',K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)','0').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__ren=()=>ren;window.__T=()=>T;window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
WEL={'maaiwagen':'p:Moon','snuffel':'p:Mars','zonnerad':'p:Mercury','drukkrab':'p:Venus','klemspin':'b:oumuamua','zwavelgloeier':'m:Io','ijsduiker':'m:Europa','lichtkwal':'m:Ganymede','wachter':'m:Callisto','nevelrog':'m:Titan','pluimslang':'b:enceladus','pekelworm':'b:ceres','scherfzwerm':'b:psyche','vorstganger':'p:Pluto','trilloper':'s:91262','roodmantel':'s:21421','roedel':'s:27989','spiegelman':'s:65474','stormrog':'s:24436','sprinkhaak':'s:32349'}
wil=sys.argv[1].split(',') if len(sys.argv)>1 else list(WEL)
srv=subprocess.Popen(['python3','-m','http.server','8198','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':760,'height':380});g.on('pageerror',lambda e:print('FOUT',str(e)[:400]));g.goto('http://localhost:8198/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  TRI=0
  for i in wil:
   w=WEL[i];g.evaluate("""w=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.sch={schild:2,motor:1};const A=__sterren.App,o=A.obj[w],p=w[0]=='b'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});A.veld(p,{})}""",w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.evaluate("document.querySelector('#vkaart .vk button').click()")
   r=g.evaluate("""()=>{const s=Veld.v,e=s.ex,T=__T();let n=s.t;s.komt=0;s.x=1.8;s.z=5;e.k=0;const j=e.J[0];const st=k=>{for(let i=0;i<k;i++)__stap(n+=1000/60)};
    const tel=()=>{};j.x=24;j.z=18;j.h=.6;j.g.zet(s,j);for(const o of e.J){o.x=24+o.i*2.6;o.z=18-o.i*1.4;o.h=.6;o.g.zet(s,o)}const doel=()=>{for(const o of e.J){o.st='ver';o.tx=j.x+30+o.i*3;o.tz=j.z+42;o.pt=99;o.boven=1;o.v=2.5}};
    for(let i=0;i<70;i++){doel();__stap(n+=1000/60)}for(const o of e.J){o.op_=1;o.st='jaagt';}
    const c=s.cam,y=s.H(j.x,j.z);for(const o of e.J)o.g.tik(s,o,.016,n,12);const hoog={zweef:3.2}[e.soort.gang]||1.4;s.S.traverse(o=>{if(o===s.ik)o.visible=false});const a=j.h+.65,R=6.6;c.fov=46;c.position.set(j.x+Math.sin(a)*R,y+hoog+.9,j.z+Math.cos(a)*R);c.position.y=Math.max(c.position.y,s.H(c.position.x,c.position.z)+1.2,s.H((c.position.x+j.x)/2,(c.position.z+j.z)/2)+1.4);c.lookAt(j.x,y+hoog,j.z);c.updateProjectionMatrix();s.zon.target.position.set(j.x,y,j.z);s.zon.position.copy(s.zon.target.position).addScaledVector(s.zd,42);document.getElementById('vhud').style.visibility='hidden';s.land.volg(j.x,j.z);const r=__ren();r.render(s.S,c);return{dc:r.info.render.calls,tri:r.info.render.triangles}}""")
   g.screenshot(path=f'{UIT}/jk_{i}.png')
   r2=g.evaluate("""()=>{const s=Veld.v,c=s.cam;c.fov=60;s.x=36;s.z=-36;const y=s.H(30,-30);c.position.set(30,y+3,-30);c.lookAt(90,y+4,-90);s.vulling.tik(.01,n_=(window.n_||1e6)+999);c.updateProjectionMatrix();s.land.volg(30,-30);const r=__ren();r.render(s.S,c);return{dc:r.info.render.calls,tri:r.info.render.triangles}}""")
   if not TRI:TRI=1;print(g.evaluate("""()=>Object.fromEntries(Object.entries(Vulling.VORM).map(([k,f])=>[k,f([1,2,3,4],1).attributes.position.count/3]))"""))
   g.screenshot(path=f'{UIT}/jw_{i}.png');print(i,r,r2,flush=True)
   g.evaluate("(()=>{document.getElementById('vhud').style.visibility='';const s=Veld.v;s.kg=0;s.x=0;s.z=6;__sterren.App.terug()})()");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(250);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(400)
  b.close()
finally:srv.kill()
