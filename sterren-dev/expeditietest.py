# Speelt expedities na met een vaste klok, zonder beeld. Meet duur, zuurstof en hoe vaak de jager je pakt.
# python3 expeditietest.py [app] [aantal]   slim = sluipt en gooit stenen, dom = rent altijd
import subprocess,time,sys,shutil,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren');A=int(sys.argv[2]) if len(sys.argv)>2 else 3
K='/tmp/expt';shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)','0').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
BOT="""async([w,slim])=>{const s=Veld.v,e=s.ex;let n=s.t,t=0;s.komt=0;const st=(k=1)=>{for(let i=0;i<k&&!s.af;i++){__stap(n+=1000/60);t+=1/60}};
 const uit={w,slim,jager:e?.sid,zwaarte:e?.z,fles:s.flessen};if(!e)return uit;let vast=0,lx=0,lz=0,bocht=0,gooi=0,jacht=0,nr=0;uit.per=[];
 const ga=(x,z,hoe)=>{s.yaw=Math.atan2(x-s.x,z-s.z)+bocht;if(s.decor.heet)for(const k of[0,.6,-.6,1.2,-1.2,1.9,-1.9]){const y=s.yaw+k;if([2,5,8].every(f=>s.decor.heet(s.x+Math.sin(y)*f,s.z+Math.cos(y)*f)<60)){s.yaw=y;break}}s.houd=true;s.jx=0;s.jy=hoe;if(t-vast>1){vast=t;bocht=Math.hypot(s.x-lx,s.z-lz)<.35&&hoe>.2?(Math.random()<.5?-1:1)*1.3:0;lx=s.x;lz=s.z}};
 const knop=()=>{const k=document.getElementById('vdoe');if(!k.hidden&&s.bij?.s==='exp'){k.click();return true}return false};
 const a0=Math.random()*6.28,plek=[0,1,2].map(i=>[Math.cos(a0+i*2.1)*26*s.M,Math.sin(a0+i*2.1)*26*s.M]);e.donkerZ=1;let p=0,laatste=0,ronde=0;
 while(t<1500&&!s.af&&e.fase<5){const d=Math.hypot(e.x-s.x,e.y-s.z),j=e.j,dj=j?Math.hypot(j.x-s.x,j.z-s.z):99,L=Math.hypot(s.x,s.z);
  if(e.nr!==nr){nr=e.nr;p=0;uit.per.push(+(t/60).toFixed(1))}if(!document.getElementById('vkaart').hidden)document.querySelector('#vkaart .vk button').click();
  const laag=s.o2<(L/4+12)/s.duur*1.4;
  let hoe=1,doel;
  if(e.fase===0){if(p<3){doel=plek[p];if(Math.hypot(doel[0]-s.x,doel[1]-s.z)<3&&s.scan<=0){document.getElementById('vscan').click();p++}}else{doel=[e.x,e.y];if(d<12&&s.scan<=0)document.getElementById('vscan').click()}}
  else if(e.fase===3.5){const q=s.dk.find(q=>q.id==='kern'&&!q.weg);doel=[q.x,q.z];if(Math.hypot(q.x-s.x,q.z-s.z)<2.4)knop()}
  else if(e.fase===4)doel=[0,4];
  else{doel=[e.x,e.y];if(d<3.4){hoe=0;if((e.vastNu||!e.aan||e.fase===3||e.fase===1)&&(dj>(slim?13:0))&&t-laatste>.6){if(knop())laatste=t}}}
  if(laag&&e.fase!==4){const ps=s.dk.filter(q=>q.id==='post'&&!q.weg).map(q=>[q,Math.hypot(q.x-s.x,q.z-s.z)]).sort((a,b)=>a[1]-b[1])[0];if(ps&&ps[1]<L){doel=[ps[0].x,ps[0].z];hoe=1;if(ps[1]<3)knop()}else if(s.flessen>0&&L>8){doel=[0,4];hoe=1}}
  if(e.storm&&!e.storm.stof&&slim){if(Expeditie.dekking(s))hoe=0;else{const l=Math.hypot(s.zd.x,s.zd.z)||1,k=s.blok.filter(q=>q[2]>=1.2).sort((a,b)=>Math.hypot(a[0]-s.x,a[1]-s.z)-Math.hypot(b[0]-s.x,b[1]-s.z))[0];doel=k&&Math.hypot(k[0]-s.x,k[1]-s.z)<Math.hypot(s.x,s.z)?[k[0]-s.zd.x/l*(k[2]+.9),k[1]-s.zd.z/l*(k[2]+.9)]:[0,4];hoe=1}}
  if(j&&slim&&j.st!=='rust'){const z_=e.soort.zin,g_=e.soort.gang,hunt=j.st==='jaagt',rots=r=>s.blok.filter(q=>q[2]>1.2).map(q=>[q,Math.hypot(q[0]-s.x,q[1]-s.z)]).sort((a,b)=>a[1]-b[1])[0];
   const achter=q=>{const a=z_==='zon'?Math.atan2(-s.zd.x,-s.zd.z):Math.atan2(q[0][0]-j.x,q[0][1]-j.z);return[q[0][0]+Math.sin(a)*(q[0][2]+1),q[0][1]+Math.cos(a)*(q[0][2]+1)]};
   
   if(z_==='trilling'){if(dj<40)hoe=Math.min(hoe,.4);if(dj<11&&!hunt)hoe=0}
   if(z_==='beweging'){if(dj<15&&!hunt||dj<8)hoe=0}
   if(z_==='warmte'&&(dj<16||hunt&&dj<36))hoe=0;
   if(z_==='lamp'){const wil=dj>48;if(e.lampAan!==wil&&!document.getElementById('vlamp').hidden)document.getElementById('vlamp').click()}
   if(z_==='kijk'&&dj<26){s.kijkNaar=1;hoe=0}else s.kijkNaar=0;
   if((z_==='zicht'||z_==='zon'||g_==='graaf'||z_==='trilling')&&hunt&&z_!=='beweging'&&z_!=='warmte'&&dj<26){const q=rots();if(q&&q[1]<22){doel=achter(q);hoe=1;if(Math.hypot(doel[0]-s.x,doel[1]-s.z)<.8)hoe=0}else{doel=[s.x+(s.x-j.x),s.z+(s.z-j.z)];hoe=1}}
   else if(hunt&&dj<16&&z_!=='beweging'&&z_!=='warmte'&&z_!=='kijk'){const a=Math.atan2(s.x-j.x,s.z-j.z)+(g_==='spring'&&j.klaar>0?1.4:.5);doel=[s.x+Math.sin(a)*9,s.z+Math.cos(a)*9];hoe=1}
  }else s.kijkNaar=0;
  if(s.kijkNaar&&j){s.yaw=Math.atan2(j.x-s.x,j.z-s.z);const w=Math.atan2(doel[0]-s.x,doel[1]-s.z),r=s.yaw-w;s.houd=true;s.jx=Math.sin(r)*hoe;s.jy=Math.cos(r)*hoe;st(3);uit.minO2=Math.min(uit.minO2??1,s.o2);continue}
  {const b=s.e?.t==='brok'&&s.e.l.find(q=>Math.hypot(q.x-s.x,q.z-s.z)<3.6);if(b){doel=[s.x*2-b.x+.1,s.z*2-b.z];hoe=1}}ga(doel[0],doel[1],hoe);st(3);uit.minO2=Math.min(uit.minO2??1,s.o2)}
 return{...uit,klaar:e.fase===5,minuten:+(t/60).toFixed(1),gepakt:e.pak||0,gejaagd:e.gejaagd||0,minO2:+uit.minO2.toFixed(2),flessen:s.flessen,opgehaald:!!s.af,fase:e.fase,diep:+e.diep.toFixed(2)}}"""
srv=subprocess.Popen(['python3','-m','http.server','8195','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);U=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('FOUT',str(e)[:400]));g.goto('http://localhost:8195/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  WL=sys.argv[3].split(',') if len(sys.argv)>3 else['p:Moon','p:Mars','p:Mercury','p:Venus','m:Io','m:Europa','m:Ganymede','m:Callisto','m:Titan','p:Pluto','s:91262','s:21421','s:27989','s:65474','s:24436','s:32349']
  for w,sl in[(w,1) for w in WL]+([(w,0) for w in WL] if 'dom' in sys.argv else []):
   for i in range(A):
    g.evaluate("""w=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.kernen=3;Smid.s.sch={schild:w[0]=='s'||w=='p:Pluto'?2:w[0]=='m'?1:0,motor:1};const A=__sterren.App,o=A.obj[w],p=Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});A.veld(p,{})}""",w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.evaluate("document.querySelector('#vkaart .vk button')?.click()")
    r=g.evaluate(BOT,[w,sl]);U.append(r);print({k:r.get(k) for k in('w','slim','klaar','minuten','gepakt','gejaagd','minO2','flessen','jager','fase')},flush=True)
    g.evaluate("(()=>{const s=Veld.v;if(s&&!s.af){s.kg=0;s.x=0;s.z=6;__sterren.App.terug()}})()");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(250);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(350)
  b.close()
finally:srv.kill()
json.dump(U,open('/tmp/expeditietest.json','w'))
