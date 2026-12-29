# Wat doet een speler echt in vier minuten? python3 diepgangmeet.py [app] [uit.json] [werelden] [vluchten vooraf]
# De bot doet wat een speler doet die gewoon speelt: scannen, naar het dichtstbijzijnde bordje lopen, tikken, en terug na 200 tellen of als zijn rugzak vol is.
import subprocess,time,sys,shutil,json,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else 'sterren';UIT=sys.argv[2] if len(sys.argv)>2 else '';WL=(sys.argv[3] if len(sys.argv)>3 else 'p:Mars,p:Mercury,m:Titan,m:Europa').split(',');VL=int(sys.argv[4]) if len(sys.argv)>4 else 6
P=8300+os.getpid()%80;K=f'/tmp/diepmeet{P}';shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(f,'w').write(t.replace('ren.render(s.S,s.cam)','0').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
srv=subprocess.Popen(['python3','-m','http.server',str(P),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
BOT=r"""()=>{const s=Veld.v,e=s.ex,$=i=>document.getElementById(i);let n=s.t,t=0,sc=-9,l=0,vast=0,lx=0,lz=0,b=0;s.komt=0;if(e){e.v0=1e9}s.ov.weer=1e9;
const u={wereld:s.p.naam,soort:s.tocht,liggend:s.dk.filter(q=>q.s==='stof').length,start_namen:0,start_stippen:0,meest_tegelijk:0,namen_gem:0,kaarten:0,tikken:0,op_label_af:0,lopen:0,kgmax:0,ver:0,teksten:0,vol:0};let nn=0,nk=0,vm='';
const L=()=>[...$('vpijl').children].filter(e=>e.style.display!=='none'),tel=()=>{const a=L();return[a.filter(e=>e.textContent&&!/^Lander/.test(e.textContent)).length,a.filter(e=>!e.textContent).length]};
const st=k=>{for(let i=0;i<k&&!s.af;i++){__stap(n+=1000/30);t+=1/30}};st(20);[u.start_namen,u.start_stippen]=tel();
while(t<240&&!s.af){const vk=$('vkaart');if(!vk.hidden){u.kaarten++;const q=vk.querySelectorAll('.vk button');q[q.length-1].click()}
const m=$('vmeld');if(!m.hidden&&m.textContent!==vm){vm=m.textContent;u.teksten++}
if(t-sc>16&&s.scan<=0){sc=t;$('vscan').click();st(50)}
const [a,c]=tel();nn+=a+c;nk++;u.meest_tegelijk=Math.max(u.meest_tegelijk,a+c);u.kgmax=Math.max(u.kgmax,Math.round(s.kg));if(s.kg>s.max&&!u.vol)u.vol=Math.round(t);
const ter=t>200||s.kg>s.max*.95||s.o2<.25;const z=ter?null:s.dk.filter(q=>q.zicht&&!q.weg&&q.s==='stof').map(q=>({q,x:q.x,z:q.z,d:Math.hypot(q.x-s.x,q.z-s.z)})).sort((a,b)=>a.d-b.d)[0];
const q=z||(ter?{x:0,z:3.5,L:1}:{x:s.x+Math.sin(s.yaw)*30,z:s.z+Math.cos(s.yaw)*30});const d=Math.hypot(q.x-s.x,q.z-s.z);u.lopen++;if(z)u.op_label_af++;u.ver=Math.max(u.ver,Math.round(Math.hypot(s.x,s.z)));
if(t-vast>1){vast=t;b=Math.hypot(s.x-lx,s.z-lz)<.4?(Math.random()<.5?-1:1)*1.2:0;lx=s.x;lz=s.z}
s.houd=true;s.yaw=Math.atan2(q.x-s.x,q.z-s.z)+b;s.jx=0;s.jy=1;if(q.L&&d<6)break;
if(z&&d<2.4&&!$('vdoe').hidden&&t-l>.7){l=t;$('vdoe').click();u.tikken++}st(4)}
u.namen_gem=+(nn/nk).toFixed(1);u.duur=Math.round(t);u.op_label_af=Math.round(100*u.op_label_af/u.lopen)+'%';delete u.lopen;u.max=s.max;u.raapt_vanzelf=s.rg||0;return u}"""
R=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'])
  for i,w in enumerate(WL):
   for k in('ontdek','expeditie') if i<2 else('expeditie',):
    c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:print('FOUT',str(e)[:300],flush=True));g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'")
    g.evaluate(f"Smid.s.welkom=1;Smid.s.vl={VL};Smid.s.leer=5;document.getElementById('zonder').click()")
    g.evaluate("([w,k])=>{const A=__sterren.App,o=A.obj[w];Tocht.kies(k);A.veld(w[0]==='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort==='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{zaad:4242})}",[w,k]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=120000);g.evaluate("document.querySelector('#vkaart .vk button')?.click()")
    r=g.evaluate(BOT);R.append(r);print(json.dumps(r,ensure_ascii=False),flush=True);c.close()
  b.close()
finally: srv.kill();shutil.rmtree(K,ignore_errors=True)
if UIT: json.dump(R,open(UIT,'w'),ensure_ascii=False,indent=1)
