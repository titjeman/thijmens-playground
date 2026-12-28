# Hoe gevaarlijk is een jager echt? python3 jachtmeting.py [app] [werelden] [n]
# a: tellen van landing tot eerste teken en tot de eerste echte jacht, voor iemand die rustig rondloopt. b: loop recht op hem af, hoe dichtbij kom je en hoe lang duurt het tot hij reageert. c: hij jaagt op 20 meter en je rent alleen maar rechtdoor: ontkom je (45 tellen)?
import subprocess,time,sys,shutil,json,os
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';WL=(sys.argv[2] if len(sys.argv)>2 else 'm:Io,p:Pluto,b:psyche,s:27989,s:65474,s:24436').split(',');N=int(sys.argv[3]) if len(sys.argv)>3 else 3
PORT=8600+os.getpid()%90;K=f'/tmp/jm{PORT}';shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(f,'w').write(t.replace('ren.render(s.S,s.cam)','0').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
M=r"""()=>{const s=Veld.v,e=s.ex,F=1000/30;let n=s.t,t=0;s.komt=0;const heel=()=>{Object.assign(s.ov,{cond:1,ti:21,e:1,dosis:0,heel:1,lek:0,weer:1e9});s.o2=1;e.storm=null;s.kg=0;if(s.e)s.e.w=1e9},st=()=>{heel();document.querySelector('#vkaart:not([hidden]) .vk button')?.click();__stap(n+=F);t+=F/1000},los=()=>{s.schrik=null;st();for(const j of e.J){j.op=0;j.los=0}};const u={wie:e.sid,plan:e.vloop?.k||'aanloop'};s.houd=true;let h=s.yaw;
while(t<260&&!s.af){const l=Math.hypot(s.x,s.z);if(l>45)h=Math.atan2(-s.x,-s.z)+.7;s.yaw=h;h+=.004;s.jx=0;s.jy=t%9<6?.6:0;st();if(u.teken==null&&(e.fz>=1||e.J.some(j=>j.g.visible)))u.teken=Math.round(t);if(e.J.some(j=>j.st==='jaagt')||s.schrik){u.jacht=Math.round(t);break}}
if(s.schrik)los();if(!(e.fz>=3))Jagers.vrijlaten(s,e);
// b: recht op hem af lopen
const b=[];for(let k=0;k<3;k++){const j=e.J[0];e.k+=60;for(const o of e.J){Object.assign(o,{st:'ver',moe:0,op:0,los:0,al:0,diep:0,slp:0,lucht:0,lt:0,klaar:0,wacht:null});}if(e.mp)Object.assign(e.mp,{f:0,t:1e9});e.sl=0;e.slw=1e9;e.gaat=null;const a=k*2;s.x=Math.sin(a)*40;s.z=Math.cos(a)*40;s.op=true;s.wx=s.wz=0;s.y=s.cy=s.H(s.x,s.z);for(const o of e.J){o.x=s.x+Math.sin(a+1.5)*30+o.i*3;o.z=s.z+Math.cos(a+1.5)*30;o.h=a;o.y=null;o.g.zet(s,o)}let bin=0,mi=99,t0=t;while(t-t0<30&&!s.schrik&&j.st!=='jaagt'){const d=Math.hypot(j.x-s.x,j.z-s.z)-(e.soort.r1||2.1);mi=Math.min(mi,d);if(d<9)bin+=F/1000;s.yaw=Math.atan2(j.x-s.x,j.z-s.z);s.jy=.75;st()}b.push([+mi.toFixed(1),+bin.toFixed(1),s.schrik?'greep':j.st]);if(s.schrik)los()}u.nader=b;
// c: alleen rennen
let weg=0;const c=[];for(let k=0;k<6;k++){e.k+=60;e.reeks=0;e.pak=0;s.lucht_=1;s.moe=false;const a=k;s.x=Math.sin(a)*(s.rand*.55);s.z=Math.cos(a)*(s.rand*.55);s.op=true;s.wx=s.wz=0;s.y=s.cy=s.H(s.x,s.z);e.lampAan=true;const r=20+(e.soort.r1||2);for(const o of e.J){Object.assign(o,{moe:0,op:0,los:0,al:0,diep:0,slp:0,lucht:0,lt:0,klaar:0,wacht:null,sr:null,x:s.x+Math.sin(a+Math.PI+o.i*.2)*-r,z:s.z+Math.cos(a+Math.PI+o.i*.2)*-r,y:null});o.h=Math.atan2(s.x-o.x,s.z-o.z);o.g.zet(s,o)}if(e.thuis)e.thuis[2]=0;Jagers.woest(s,e);for(const o of e.J)o.woest=0;let t0=t,vrij=0,h=a+Math.PI,tt=0;while(t-t0<45&&!s.schrik){if(Math.hypot(s.x,s.z)>s.rand-6)h=Math.atan2(-s.x,-s.z)+.8;if(Math.hypot(s.x,s.z)<13)h+=.06;s.yaw=h;s.jy=1;st();vrij=e.J.some(j=>j.st==='jaagt')?0:vrij+F/1000;if(vrij>4)break}if(s.schrik){c.push('g'+Math.round(t-t0));los()}else{weg++;c.push('w'+Math.round(t-t0))}}u.rennen=weg+'/6 ontkomen';u.c=c.join(' ');return u}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'])
  for w in WL:
   for i in range(N):
    c=b.new_context(viewport={'width':844,'height':390},service_workers='block');g=c.new_page();g.set_default_timeout(240000);g.goto(f'http://localhost:{PORT}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'")
    try:
     g.evaluate("i=>{Smid.s.welkom=1;Smid.s.vl=9;Smid.s.leer=9;Smid.s.uitl={};window.__nr=i;document.getElementById('zonder').click()}",i);g.evaluate("([w,i])=>{const A=__sterren.App,n=w.slice(2),o=A.obj[w];Tocht.kies('expeditie');const p=o?(o.soort==='ster'?Smid.plek({n:o.naam,ster:o,o}):Smid.plek({n:o.naam,w:o.b,o})):Smid.plek({bron:n,n});A.veld(p,{zaad:i*77+5})}",[w,i]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");print(w,json.dumps(g.evaluate(M)),flush=True)
    except Exception as x:print(w,'FOUT',str(x)[:200],flush=True)
    c.close()
  b.close()
finally: srv.kill();shutil.rmtree(K,ignore_errors=True)
