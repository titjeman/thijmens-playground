# Per jager: kun je ontkomen met wat je hoort en ziet, en word je zonder reactie wel gepakt? python3 jachttest.py [app] [json]
# Zet de speler midden in een jacht en speelt twee keer: 'fout' (gewoon doorgaan met zoeken: van plek naar plek rennen, lamp en scanner aan) en 'goed' (doen wat bij zijn zintuig past). Vaste klok, geen beeld.
import subprocess,time,sys,shutil,json,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');PORT=8700+os.getpid()%90;K=f'/tmp/jt{PORT}';shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(f,'w').write(t.replace('ren.render(s.S,s.cam)','0').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
SPEEL=r"""([goed,N])=>{const s=Veld.v,e=s.ex;e.N=null;/* het gaat om deze jager, niet om het nachtdier */const uit={jager:e.sid,zin:e.soort.zin,pogingen:N,gegrepen:0,ontkomen:0,kortst:99,duur:[]};let n=s.t;s.komt=0;const st=()=>__stap(n+=1000/60);uit.lander=[];for(const k of['direct','lang','schijn','buit','terug','slaap']){Object.assign(e,{fz:0,k:2,ao:null});if(e.vloop)Object.assign(e.vloop,{k,t:99,ver:0});for(const j of e.J){j.wacht=null;j.g.visible=true;j.g.position.set(0,0,0)}for(let i=0;i<20;i++)st();if(!e.fz&&!e.berg&&e.J.some(j=>j.g.visible)||e.J.some(j=>Math.hypot(j.x,j.z)<12))uit.lander.push(k)}for(const j of e.J)j.wacht=null;Jagers.vrijlaten(s,e);
for(let p=0;p<N;p++){s.vrede=0;s.ov.cond=1;s.ov.ti=21;s.ov.e=1;s.ov.dosis=0;s.ov.heel=1;s.ov.lek=0;s.ov.weer=1e9;e.storm=null;s.o2=1;e.pak=0;e.slaapT=999;e.naarN=0;e.reeks=0;s.lucht_=1;s.moe=0;s.kg=0;if(e.lampAan===false)e.lampAan=true;
 const a=Math.random()*6.28,R=Math.min(60,s.rand*.5);s.x=Math.sin(a)*R;s.z=Math.cos(a)*R;s.y=s.cy=s.H(s.x,s.z);s.op=true;s.wx=s.wz=0;const b=Math.random()*6.28,d0=22+(e.soort.sc>2?e.soort.r1:0);for(const j of e.J){j.diep=0;j.wacht=null;j.schijn=0;j.los=0;j.sr=null}if(e.mp)e.mp.t=1e9;e.k+=30;for(const j of e.J){j.x=s.x+Math.sin(b)*d0+j.i*3;j.z=s.z+Math.cos(b)*d0;j.st='jaagt';j.jw=-99;j.j0=e.k;j.t=2.2;j.al=1.6;j.moe=0;j.op=0;j.slp=0;j.lucht=0;j.klaar=0;j.lt=0;j.gr=0;j.y=null;j.tx=s.x;j.tz=s.z;j.jw=e.k}if(e.thuis)e.thuis[2]=0;
 let t=0,weg=0,gr=0;const richt=b+Math.PI;while(t<45&&!s.af){const j=e.j,d=Math.hypot(j.x-s.x,j.z-s.z),z=e.soort.zin;if(s.schrik){gr=1;break}
  let jy=1,yaw=t<.5?richt:s.yaw;if(!goed){if(Math.floor(t)%6===0&&s.scan<=0){s.scan=4}const q=s._m;if(!q||q.w<=0||t<.1){const h=Math.random()*6.28,r=8+Math.random()*14;s._m={x:s.x+Math.sin(h)*r,z:s.z+Math.cos(h)*r,w:t<.1?0.01:9,p:0}}const m=s._m,D=Math.hypot(m.x-s.x,m.z-s.z);m.w-=.05;if(D<1.5){m.p+=.05;jy=0;if(m.p>.8)m.w=0}yaw=Math.atan2(m.x-s.x,m.z-s.z)}
  else{const rots=s.blok.filter(q=>q[2]>1.2).map(q=>[q,Math.hypot(q[0]-s.x,q[1]-s.z)]).sort((p,q)=>p[1]-q[1])[0];
   if(z==='trilling'){jy=d>17?.45:0;yaw=Math.atan2(s.x-j.x,s.z-j.z)}
   if(z==='beweging'||z==='warmte')jy=0;
   if(z==='lamp'){e.lampAan=false;jy=.7;yaw=Math.atan2(s.x-j.x,s.z-j.z)+.6}
   if(z==='radio'){jy=.6;yaw=Math.atan2(s.x-j.x,s.z-j.z)+1}
   if(z==='kijk'){jy=0;yaw=Math.atan2(j.x-s.x,j.z-s.z)}
   if((z==='zicht'||z==='zon')&&rots){const h=z==='zon'?Math.atan2(-s.zd.x,-s.zd.z):Math.atan2(rots[0][0]-j.x,rots[0][1]-j.z),X=rots[0][0]+Math.sin(h)*(rots[0][2]+1),Z=rots[0][1]+Math.cos(h)*(rots[0][2]+1),D=Math.hypot(X-s.x,Z-s.z);yaw=Math.atan2(X-s.x,Z-s.z);jy=D<.7?0:1}}
  s.houd=true;s.yaw=yaw;s.jx=0;s.jy=jy;const vk=document.getElementById('vkaart');if(!vk.hidden)vk.querySelector('.vk button')?.click();for(let i=0;i<3;i++){st();t+=1/60}
  if(e.J.every(j=>j.st!=='jaagt')){weg+=3/60;if(weg>4)break}else weg=0}
 if(gr){uit.gegrepen++;uit.kortst=Math.min(uit.kortst,+t.toFixed(1));s.schrik=null;document.getElementById('veld').classList.remove('schrikt');s.ik.visible=true}else uit.ontkomen++;uit.duur.push(Math.round(t));if(s.af)break}
return uit}"""
UIT={};F=0
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'])
  def pagina():
   g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(200000);g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True));g.goto(f'http://localhost:{PORT}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");return g
  g=pagina();n=g.evaluate('Smid.bekend().length');g.close()
  for i in range(n):
   g=pagina()
   g.evaluate("i=>{Smid.s.tk=200;Smid.s.vl=9;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1};Tocht.kies('verzamel');__sterren.App.veld(Smid.bekend()[i],{})}",i);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click()")
   if g.evaluate("!Veld.v.ex.J"):print('lief ',g.evaluate("Veld.v.p.naam"),flush=True);g.close();continue # hier jaagt niets
   w=g.evaluate("Veld.v.p.naam");
   if len(sys.argv)>3 and w not in sys.argv[3].split(','):g.close();continue
   r={'fout':g.evaluate(SPEEL,[False,4]),'goed':g.evaluate(SPEEL,[True,40])};UIT[w]=r;k=min(r['fout']['kortst'],r['goed']['kortst']);ster=g.evaluate("Veld.v.ex.ster");ok=k>=(2.3 if ster>=4 else 3.9) and r['goed']['ontkomen']>=6 and r['fout']['gegrepen']>=2 and not r['fout']['lander'];F+=not ok;r['fout']['lander'] and print('     staat op de lander bij',r['fout']['lander'],flush=True)
   print('ok  ' if ok else 'MIS ',f"{w:18} {r['fout']['jager']:14} {r['fout']['zin']:9} fout: {r['fout']['gegrepen']}/8 gegrepen (snelste {r['fout']['kortst']} s)  goed: {r['goed']['ontkomen']}/40 ontkomen (snelste greep {r['goed']['kortst']})",flush=True)
   g.close()
  b.close()
finally: srv.kill();shutil.rmtree(K,ignore_errors=True)
if len(sys.argv)>2: json.dump(UIT,open(sys.argv[2]+'/jacht.json' if os.path.isdir(sys.argv[2]) else sys.argv[2],'w'),ensure_ascii=False,indent=1)
print('KLAAR, fouten:',F);sys.exit(1 if F else 0)
