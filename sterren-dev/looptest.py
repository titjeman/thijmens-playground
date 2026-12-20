# Meet het loopgevoel: op gang komen, remmen, langs een rots glijden, springen tijdens rennen, onrust van het beeld.
# python3 looptest.py <map> [<map> ...]   Tekenen staat uit, zodat het tempo van de computer niet meetelt.
import subprocess,time,sys,os,shutil,json
from playwright.sync_api import sync_playwright
uit={}
for nr,D in enumerate(sys.argv[1:]):
 K=f'/tmp/loopt{nr}';shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read()
 # de lus krijgt een vaste klok van 60 beelden per seconde en tekent niet
 t=t.replace('ren.render(s.S,s.cam)','0').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
 srv=subprocess.Popen(['python3','-m','http.server',str(8190+nr),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  with sync_playwright() as p:
   b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('FOUT',str(e)[:400]));g.goto(f'http://localhost:{8190+nr}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");R={}
   for w in['p:Moon','p:Mars','x:enceladus']:
    g.evaluate("""w=>{Smid.s.tk=100;Smid.s.vl=9;const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek({n:o.naam,w:o.b,o});A.veld(p,{})}""",w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000)
    R[w]=g.evaluate("""async()=>{document.querySelector('#vkaart .vk button')?.click();const s=Veld.v;let n=s.t||0;s.komt=0;s.e=null;const dt=1000/60,st=k=>{for(let i=0;i<k;i++)__stap(n+=dt)};s.H0=s.H;const vlak=()=>{s.H=()=>0;s.blok=[];s.dk0=s.dk0||s.dk;s.dk=[];s.x=40;s.z=0;s.y=0;s.vy=0;s.op=true;s.hop=false;s.wx=s.wz=0;s.jx=s.jy=0;s.yaw=s.draai=0;s.o2=1};
     const r={};vlak();st(5);
     // op gang: tijd tot 80% van de topsnelheid; remmen: afstand na loslaten
     s.jy=1;let px=s.x,pz=s.z,v=[];for(let i=0;i<120;i++){st(1);v.push(Math.hypot(s.x-px,s.z-pz)*60);px=s.x;pz=s.z}const top=v.slice(60).reduce((a,c)=>a+c)/60;r.top=top;r.op80=(v.findIndex(q=>q>top*.8)+1)/60;
     s.jy=0;const a0=s.z;st(90);r.rem=Math.abs(s.z-a0);
     // sprong in snelheid tussen wandelen en rennen bij bijna vol uitgeduwde stick
     const meet=j=>{vlak();s.jy=j;st(60);const q=s.z;st(60);return s.z-q};r.v89=meet(.89);r.v91=meet(.91);
     // schuin tegen een rots aan: hoeveel kom je vooruit in 4 tellen
     vlak();s.blok=[[40.6,6,2.2]];s.jy=1;st(240);r.langs=s.z;
     // tien keer springen tijdens rennen
     let ok=0;for(let k=0;k<10;k++){vlak();s.jy=1;st(47+k*13);const voor=s.y;vspring.click();let m=0;for(let i=0;i<900;i++){st(1);m=Math.max(m,s.y);if(s.op&&i>5)break}if(m>.85*Math.min(6,Metingen.sprong(s.g)))ok++}r.spring=ok;
     // onrust van het beeld tijdens rennen: hoeveel beweegt de camera heen en weer (afstand en hoogte)
     vlak();s.jy=1;st(120);let d=[],h=[];for(let i=0;i<360;i++){st(1);d.push(Math.hypot(s.cam.position.x-s.x,s.cam.position.z-s.z));h.push(s.cam.position.y)}r.camaf=Math.max(...d)-Math.min(...d);r.camh=Math.max(...h)-Math.min(...h);
     // rennen: langste tijd zonder grond
     let l=0,mx=0;for(let i=0;i<600;i++){st(1);if(s.y>.02){l++;mx=Math.max(mx,l)}else l=0}r.lucht=mx/60;s.H=s.H0;s.dk=s.dk0;return r}""")
    g.evaluate("(()=>{const s=Veld.v;s.x=0;s.z=6;s.jy=0;s.y=s.H(0,6);__sterren.App.terug()})()");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(300);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(400)
   b.close();uit[D]=R
 finally:srv.kill()
for w in next(iter(uit.values())):
 print('\n'+w)
 for k in next(iter(uit.values()))[w]:print(f'  {k:8}',*[f"{uit[d][w][k]:8.2f}" for d in uit])
json.dump(uit,open('/tmp/looptest.json','w'))
