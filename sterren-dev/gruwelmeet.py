# Wat gebeurt er als je wegrent, en wat als je doet wat bij dit monster werkt? python3 gruwelmeet.py <app> sid=wereld[,sid=wereld] [keren]
# Per manier: hoe vaak hij je pakt en na hoeveel tellen. blind = met je lamp aan zo hard mogelijk rechtdoor. Er wordt niets getekend.
import subprocess,time,sys,os,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1];PAREN=[q.split('=') for q in sys.argv[2].split(',')];N=int(sys.argv[3]) if len(sys.argv)>3 else 8;K=f'/tmp/gm{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'));subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL);P=str(8600+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
WEG={'sprinkhaak':['stil','rots'],'nevelrog':['stil','gooi'],'pekelworm':['stil','rots'],'pluimslang':['stil','rots'],'lichtkwal':['lamp','rots']}
MEET="""([wat,k])=>{const s=Veld.v,e=s.ex,L=()=>{s.o2=1;s.ov.cond=1;s.ov.ti=21;s.ov.dosis=0;s.ov.heel=1;s.ov.lek=0;s.ov.e=1;s.ov.weer=1e9;s.lucht_=1;e.pak=0};window.N??=s.t;s.komt=0;s.schrik=null;s.worp=[];e.lampAan=true;e.lampf=1;e.koel=0;
 const rots=(x,z)=>{let b=null,m=1e9;for(const q of s.blok){if(q[2]<1.2)continue;const d=Math.hypot(q[0]-x,q[1]-z)-q[2];if(d<m&&Math.hypot(q[0],q[1])>16&&Math.hypot(q[0],q[1])<s.rand-14){m=d;b=q}}return b};
 let x,z,b=null;for(let i=0;i<200;i++){const a=k*2.4+i*.9,r=40+(k*7+i*3)%(s.rand*.45);x=Math.sin(a)*r;z=Math.cos(a)*r;if(s.blok.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+4))continue;b=rots(x,z);if(wat!=='rots'||b&&Math.hypot(b[0]-x,b[1]-z)-b[2]<16)break}
 s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.op=true;s.vy=0;s.wx=s.wz=0;e.jager=1;e.fz=3;e.kr3=e.k;e.berg=null;const h0=k*1.7;for(const j of e.J){const a=h0+Math.PI+j.i;Object.assign(j,{x:x+Math.sin(a)*17,z:z+Math.cos(a)*17,h:a+Math.PI,st:'zoekt',slp:0,wacht:null,op:0,los:0,moe:0,diep:0,al:0,t:5,y:null,voor:0,rt:0,uw:0,lok:null,schijn:0});j.g.zet(s,j);Jagers.jaag(s,e,j,e.soort,17);j.t=9;j.tx=x;j.tz=z}
 let t=0,h=h0,kwijt=0,gd=0;while(t<40&&!s.schrik&&!s.af){L();let v=1;if(wat!=='blind'&&t<2.2)v=1;else if(wat==='stil')v=0;else if(wat==='lamp'){e.lampAan=false;v=.6}else if(wat==='rots'){const d=Math.hypot(b[0]-s.x,b[1]-s.z)-b[2];h=Math.atan2(b[0]-s.x,b[1]-s.z);v=d<1.35?0:1}else if(wat==='gooi'){if(!gd){gd=1;const X=s.x-Math.sin(h)*15,Z=s.z-Math.cos(h)*15;for(const j of e.J)j.lok={x:X,z:Z,t:12,q:null}}v=.6}
  if(wat==='blind'||v&&wat!=='rots'){const R=Math.hypot(s.x,s.z);if(R>s.rand-16)h=Math.atan2(-s.x,-s.z)+.5;for(const q of s.blok)if(q[2]>.8&&Math.hypot(q[0]-s.x-Math.sin(h)*4,q[1]-s.z-Math.cos(h)*4)<q[2]+1)h+=.06}
  s.yaw=h;s.jx=0;s.jy=v;s.houd=true;__stap(N+=1000/30);t+=1/30;const j=e.J[0];if(j.st!=='jaagt'&&t>3){kwijt+=1/30;if(kwijt>6)break}else kwijt=0}s.jy=0;const r=[!!s.schrik,+t.toFixed(1)];s.schrik=null;s.gr_&&__stap(N+=33);return r}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for sid,w in PAREN:
   g=b.new_page(viewport={'width':852,'height':393});g.set_default_timeout(240000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True));g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.les2=9;S.tk=200;S.uitl={lucht:1,warmte:1,hitte:1,stroom:1};document.getElementById('zonder').click()}")
   g.evaluate("([w,wie])=>{Bewoner.dwing={wie,dreig:null};Tocht.kies('expeditie');const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{zaad:7})}",[w,sid]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click();Hemel.gebeurtenis=()=>null")
   for wat in['blind']+WEG.get(sid,['stil','rots']):
    r=[g.evaluate(MEET,[wat,k]) for k in range(N)];raak=[q[1] for q in r if q[0]];print(f"{sid:12}{wat:6} gepakt {len(raak)} van {N}",('na '+' '.join(map(str,raak))+' tellen') if raak else '','kwijt na '+' '.join(str(q[1]) for q in r if not q[0]),flush=True)
   g.close()
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
