# Speelt een hele tocht na: accu's, palen, kernen, grot en vertrek. Vaste klok, geen beeld.
# python3 tochttest.py <app> <aantal> <werelden> [dom] [pak=n]
import subprocess,time,sys,shutil,json,os
from playwright.sync_api import sync_playwright
D=sys.argv[1];A=int(sys.argv[2]);WL=sys.argv[3].split(',');SL=0 if 'dom' in sys.argv else 1;PAK=next((int(a[4:]) for a in sys.argv if a.startswith('pak=')),5)
PORT=8300+os.getpid()%500;K=f'/tmp/tt{PORT}';shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read()
t=t.replace('ren.render(s.S,s.cam)','0').replace('function lus(n){if(!v)return;raf=requestAnimationFrame(lus);','window.__stap=n=>lus(n);function lus(n){if(!v)return;');open(f,'w').write(t)
BOT=r"""async([w,slim])=>{const s=Veld.v,e=s.ex,K=e.K;let n=s.t,t=0;s.komt=0;const wacht=ms=>new Promise(r=>setTimeout(r,ms)),st=k=>{for(let i=0;i<k&&!s.af;i++){__stap(n+=1000/60);t+=1/60}};
 const uit={w,slim,jager:e.sid,log:[]};let vast=0,lx=0,lz=0,bocht=0,gooi=0,laatste=0,ronde=0,p=0,nr=0,fase='',tf=0,kijk=0;const merk=f=>{if(f!==fase){if(fase)uit.log.push([fase,+((t-tf)/60).toFixed(1)]);fase=f;tf=t}};
 const a0=Math.random()*6.28,plek=()=>[0,1,2].map(i=>[Math.cos(a0+nr+i*2.1)*26*s.M,Math.sin(a0+nr+i*2.1)*26*s.M]);const knop=()=>{const k=document.getElementById('vdoe');if(!k.hidden&&s.bij&&t-laatste>.7){laatste=t;k.click();return true}};
 const bij=l=>l.filter(q=>!q.weg).map(q=>[q,Math.hypot(q.x-s.x,q.z-s.z)]).sort((a,b)=>a[1]-b[1])[0];
 const ga=(x,z,hoe)=>{s.yaw=Math.atan2(x-s.x,z-s.z)+bocht;if(s.decor.heet&&!s.tun)for(const k of[0,.6,-.6,1.2,-1.2,1.9,-1.9]){const y=s.yaw+k;if([2,5,8].every(f=>s.decor.heet(s.x+Math.sin(y)*f,s.z+Math.cos(y)*f)<60)){s.yaw=y;break}}s.houd=true;s.jx=0;s.jy=hoe;if(t-vast>1){vast=t;bocht=Math.hypot(s.x-lx,s.z-lz)<.4&&hoe>.2?(Math.random()<.5?-1:1)*(.7+Math.random()):0;lx=s.x;lz=s.z}};
 while(t<MAXT&&!s.af){const G=s.tun?.grot,j=e.j,dj=j?Math.hypot(j.x-s.x,j.z-s.z):99,L=Math.hypot(s.x,s.z);if(e.nr!==nr){nr=e.nr;p=0}
  if(!document.getElementById('vkaart').hidden){document.querySelector('#vkaart .vk button').click()}if(s.schrik){st(3);continue}
  const o=s.ov,vk=document.getElementById('vnood');uit.maxDosis=+Math.max(uit.maxDosis||0,o.dosis).toFixed(2);uit.minTi=+Math.min(uit.minTi??21,o.ti).toFixed(0);uit.maxTi=+Math.max(uit.maxTi??21,o.ti).toFixed(0);uit.minE=+Math.min(uit.minE??1,o.e).toFixed(2);
  if(!vk.hidden&&vk.dataset.w&&!o.werk&&dj>18&&slim){uit.nood=uit.nood||{};uit.nood[vk.dataset.w]=(uit.nood[vk.dataset.w]||0)+1;vk.click()}if(o.werk&&dj>12){s.jx=s.jy=0;st(6);continue}
  let hoe=slim?.93:1,doel,raak=2.2,klik=true;const pakLaag=(s.rust_?o.ti<19||o.ti>23||o.dosis>.15||o.e<.9||o.cond<.95:(o.ti<13||o.ti>29||o.dosis>.62||o.e<.16||o.cond<.75));s.rust_=pakLaag;const laag=!G&&(s.o2<(L/4+12)/s.duur*1.4||pakLaag);if(s.kg>s.max*.9&&!G&&L>8)s.vol_=1;if(L<7)s.vol_=0;
  if(G){merk('grot');const q=bij(s.dk.filter(q=>q.s==='exp'))||bij(s.dk.filter(q=>q.s==='uit'));doel=[q[0].x,q[0].z];if(q[1]<2.2&&s.bij){const u=q[0].s==='uit';if(knop()&&u)await wacht(50)}else{const v=G.weg(s.x,s.z,...doel,.7);doel=v}if(s.o2<.14){const u=s.dk.find(q=>q.s==='uit');doel=G.weg(s.x,s.z,u.x,u.z,.7);if(Math.hypot(u.x-s.x,u.z-s.z)<2)knop()}}
  else if(e.vertrek>0){merk('vertrek');doel=[s.x+(s.x-j.x),s.z+(s.z-j.z)];if(L>24)doel=[-s.z,s.x];hoe=dj<22?1:.3}
  else if(laag&&e.fase!==4){merk(fase||'lucht');const ps=bij(s.dk.filter(q=>q.id==='post'));const kl=K?.aan?Math.hypot(K.st.x-s.x,K.st.z-s.z):1e9;if(ps&&ps[1]<Math.min(L,kl)&&!pakLaag){doel=[ps[0].x,ps[0].z];if(ps[1]<3)knop()}else if(kl<L){doel=[K.st.x,K.st.z];if(kl<6.5){if(s.o2<.8)knop();hoe=0}}else{doel=[0,4];if(L<6){uit.rust=+((uit.rust||0)+.05).toFixed(1);hoe=0}}}
  else if(e.accu){merk('post');doel=[K.st.x,K.st.z];if(Math.hypot(doel[0]-s.x,doel[1]-s.z)<6.5)knop()}
  else if(e.fase===3.5){const q=s.dk.find(q=>q.id==='kern'&&!q.weg);doel=[q.x,q.z];if(Math.hypot(q.x-s.x,q.z-s.z)<2.4)knop()}
  else if(K&&!K.aan&&e.fase!==4){merk('post');const q=bij(s.dk.filter(q=>q.id==='accu'));doel=[q[0].x,q[0].z];if(q[1]<2.8)knop()}
  else if(K&&K.palen<K.A.paal&&e.fase!==4){merk('palen');const q=bij(s.dk.filter(q=>q.id==='paal'));doel=[q[0].x,q[0].z];if(q[1]<2.8)knop()}
  else if(e.fase<5){merk('kern');const d=Math.hypot(e.x-s.x,e.y-s.z),pl=plek();if(e.fase===0){if(p<3){doel=pl[p];if(Math.hypot(doel[0]-s.x,doel[1]-s.z)<3&&s.scan<=0){document.getElementById('vscan').click();p++}}else{doel=[e.x,e.y];if(d<12&&s.scan<=0)document.getElementById('vscan').click()}}else if(e.fase===4)doel=[0,4];else{doel=[e.x,e.y];if(d<3.4){hoe=0;if((e.vastNu||!e.aan||e.fase===3||e.fase===1)&&(dj>(slim?12:0)))knop()}}}
  else if(K&&!(K.kris===K.A.kristal&&K.schub)){merk('grot');doel=[K.in_.x,K.in_.z];if(Math.hypot(doel[0]-s.x,doel[1]-s.z)<2.6&&knop())await wacht(1300)}
  else if(e.z===2&&!e.klaarV){merk('vertrek');doel=[0,5.2];if(L<6&&s.bij==='lander')knop()}else break;
  if(e.storm&&!e.storm.stof&&slim&&!G){if(Expeditie.dekking(s))hoe=0;else if(e.dek){doel=e.dek;hoe=1}}
  kijk=0;if(j&&slim&&j.st!=='rust'&&!(e.vertrek>0)){const z_=e.soort.zin,g_=e.soort.gang,hunt=j.st==='jaagt';
   if(e.pak>=3){uit.op=1;break}if((dj<22||hunt&&dj<32)&&t-gooi>3.2&&e.worp>0&&!G){const a=Math.atan2(s.x-j.x,s.z-j.z);s.yaw=a+(Math.random()<.5?1.9:-1.9);Expeditie.gooi(s);gooi=t}
   if(z_==='trilling'){if(dj<21)hoe=Math.min(hoe,.5);if(dj<11&&!hunt)hoe=0}if(z_==='beweging'&&(dj<15&&!hunt||dj<9))hoe=0;if(z_==='warmte'&&(dj<15||hunt&&dj<36))hoe=0;
   if(z_==='lamp'){const wil=dj>48;if(e.lampAan!==wil&&!document.getElementById('vlamp').hidden)document.getElementById('vlamp').click()}
   if(z_==='kijk'&&dj<24&&(!G||G.vrij(s.x,s.z,j.x,j.z))){kijk=1;hoe=0}
   if(G&&hunt&&dj<14&&z_!=='kijk'){const q=G.P.N.map(q=>[q,Math.hypot(q.x-s.x,q.z-s.z)]).sort((a,b)=>a[1]-b[1])[0];if(q){doel=q[1]<7?[q[0].x,q[0].z]:G.weg(s.x,s.z,q[0].vx,q[0].vz,.6);hoe=q[1]<.7?0:1}}
   else if(!G&&hunt&&dj<26&&!['beweging','warmte','kijk','lamp','radio'].includes(z_)){const q=s.blok.filter(q=>q[2]>1.2).map(q=>[q,Math.hypot(q[0]-s.x,q[1]-s.z)]).sort((a,b)=>a[1]-b[1])[0];if(q&&q[1]<22){const a=z_==='zon'?Math.atan2(-s.zd.x,-s.zd.z):Math.atan2(q[0][0]-j.x,q[0][1]-j.z);doel=[q[0][0]+Math.sin(a)*(q[0][2]+1),q[0][1]+Math.cos(a)*(q[0][2]+1)];hoe=Math.hypot(doel[0]-s.x,doel[1]-s.z)<.8?0:1}else{doel=[s.x+(s.x-j.x),s.z+(s.z-j.z)];hoe=1}}
   else if(hunt&&dj<15&&!G&&z_!=='beweging'&&z_!=='warmte'&&!kijk){const a=Math.atan2(s.x-j.x,s.z-j.z)+(g_==='spring'&&j.klaar>0?1.4:.5);doel=[s.x+Math.sin(a)*9,s.z+Math.cos(a)*9];hoe=1}}
  if(kijk){s.yaw=Math.atan2(j.x-s.x,j.z-s.z);s.jx=s.jy=0;st(3);continue}ga(doel[0],doel[1],hoe);st(3);uit.minO2=+Math.min(uit.minO2??1,s.o2).toFixed(2)}
 merk('');Object.assign(uit,{min:+(t/60).toFixed(1),gepakt:e.pak||0,jacht:e.gejaagd||0,weg:!!s.af,stand:K?[e.fase===5?e.Z.kr.length:e.nr,K.accu,K.palen,K.kris,K.schub].join('/'):'kern '+e.fase,reden:s.reden||(s.af&&s.o2<=0?'lucht':''),heel:+s.ov.heel.toFixed(2),o2:+s.o2.toFixed(2),fl:s.flessen,kist:s.dk.filter(q=>q.id==='post'&&!q.weg).length});const som={};for(const[f,m]of uit.log)som[f]=+((som[f]||0)+m).toFixed(1);uit.log=som;return uit}"""
BOT=BOT.replace('MAXT',next((a[4:] for a in sys.argv if a.startswith('max=')),'4200'))
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(580000);g.on('pageerror',lambda e:print('FOUT',str(e)[:200],(e.stack or '')[:500],flush=True));g.goto(f'http://localhost:{PORT}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  for w in WL:
   for i in range(A):
    g.evaluate("""([w,pk])=>{Smid.s.tk=100;Smid.s.vl=9;Smid.s.kernen=3;Smid.s.heel=1;Smid.s.graf={};for(const k in Smid.STOF)Smid.s.m[k]=99;Smid.s.vk={};const A_=__sterren.App.obj[w];Smid.s.sch={schild:pk,motor:Math.min(3,pk),ruim:2};const A=__sterren.App,o=A.obj[w];window.__vr=Plan;for(const k of['warmte','pil','fles','cel','kit'])Smid.s.vk[k]=1;A.veld(w[0]=='b'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",[w,PAK]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000)
    print(json.dumps(g.evaluate(BOT,[w,SL])).replace('"',''),flush=True)
    g.evaluate("(()=>{const s=Veld.v;if(s&&!s.af){s.kg=0;s.x=0;s.z=6;__sterren.App.terug()}})()");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.wait_for_timeout(250);g.evaluate("document.querySelector('[data-u=verder]')?.click()");g.wait_for_timeout(400)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
