# Kan iemand die op de wind let de drie toppen van Venus halen? En hoe lang leef je met een te zwak pak?
import subprocess,time,shutil,json
from playwright.sync_api import sync_playwright
K='/tmp/bat';shutil.rmtree(K,ignore_errors=True);shutil.copytree('/home/claude/app',K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)','0').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
OP="""([w,pk])=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.sch={schild:pk,motor:1};const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}"""
BAL="""()=>{const s=Veld.v,W=s.W;let n=s.t,t=0,laatst=0;s.komt=0;const st=k=>{for(let i=0;i<k&&!s.af;i++){__stap(n+=1000/60);t+=1/60}};const knop=()=>{const k=document.getElementById('vdoe');if(!k.hidden&&s.bij&&t-laatst>1){laatst=t;k.click()}};const vl=[];let t0=0;
 while(t<900&&!s.af&&W.n<3){if(!document.getElementById('vkaart').hidden)document.querySelector('#vkaart .vk button').click();const q=s.dk.filter(q=>q.id==='rijp'&&!q.weg).map(q=>[q,Math.hypot(q.x-s.x,q.z-s.z)]).sort((a,b)=>a[1]-b[1])[0];const top=s.H(q[0].x,q[0].z);
  if(!W.aan){s.druk=false;if(q[1]<4&&s.y>top-2){s.yaw=Math.atan2(q[0].x-s.x,q[0].z-s.z);s.jx=0;s.jy=q[1]>1.6?.5:0;knop();if(q[0].weg)vl.push(+(t-t0).toFixed(0)),t0=t}else{const p=s.dk.filter(q=>q.id==='ballonpost'&&!q.weg).map(q=>[q,Math.hypot(q.x-s.x,q.z-s.z)+(s.H(q.x,q.z)>s.y+4?999:0)]).sort((a,b)=>a[1]-b[1])[0],L=s.o2<.45&&s.flessen?[0,4]:[p[0].x,p[0].z];s.yaw=Math.atan2(L[0]-s.x,L[1]-s.z);s.jx=0;s.jy=1;if(p[1]<3)knop()}}
  else{const a=Math.atan2(q[0].z-s.z,q[0].x-s.x),h=s.y-W.y0,nodig=top-W.y0;let best=h,bs=-9;for(let y=Math.max(2,nodig+2);y<42;y+=1){const[x,z]=Eigen.wind(y),g=(x*Math.cos(a)+z*Math.sin(a))-Math.abs(y-h)*.06;if(g>bs){bs=g;best=y}}if(q[1]<5)best=nodig-5;s.druk=h<best;s.yaw=Math.atan2(q[0].x-s.x,q[0].z-s.z);s.jx=0;s.jy=1}st(3)}
 return{toppen:W.n,vluchten:vl,sec:Math.round(t),weg:!!s.af,o2:+s.o2.toFixed(2),flessen:s.flessen}}"""
DOOD="""()=>{const s=Veld.v;let n=s.t,t=0,p=0;s.komt=0;s.x=14;s.z=14;while(t<400&&!s.af){const a=t*.25;s.x=16+Math.sin(a)*4;s.z=16;s.y=s.H(s.x,s.z);if(s.ex.j)s.ex.k=0;__stap(n+=1000/60);t+=1/60;if(!p&&s.pak<=0)p=t}return{pak_op:p&&Math.round(p),dood:s.af?Math.round(t):null}}"""
srv=subprocess.Popen(['python3','-m','http.server','8209','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(200000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300]));g.goto('http://localhost:8209/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'")
  def doe(w,pk,js):
   g.evaluate(OP,[w,pk]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.evaluate("document.querySelector('#vkaart .vk button')?.click()");r=g.evaluate(js);print(w,'pak',pk,json.dumps(r),flush=True)
   g.evaluate("(()=>{const s=Veld.v;if(s&&!s.af){s.kg=0;s.x=0;s.z=6;__sterren.App.terug()}})()");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(250);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(400)
  for i in range(3):doe('p:Venus',1,BAL)
  for w,pk in[('m:Europa',0),('m:Europa',1),('m:Europa',2),('s:91262',0),('s:91262',2),('s:91262',3),('p:Venus',0)]:doe(w,pk,DOOD)
  b.close()
finally:srv.kill()
