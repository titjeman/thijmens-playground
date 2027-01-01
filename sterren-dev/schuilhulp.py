# Gedeeld door schuiltest.py en jachtbot.py: opent een kopie van de app met een klok die de test zelf laat lopen, en landt op een wereld.
import subprocess,time,sys,os,shutil
H=os.path.dirname(os.path.abspath(__file__))
LUS='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);'
# __stap(n): één beeld, met tekenen als window.__teken aan staat
def begin(D,naam,teken=False):
 K=f'/tmp/{naam}{os.getpid()}';shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);t=open(K+'/veld.js',encoding='utf-8').read();assert LUS in t and 'ren.render(s.S,s.cam)}' in t
 open(K+'/veld.js','w',encoding='utf-8').write(t.replace('ren.render(s.S,s.cam)}','(window.__teken&&(ren.render(s.S,s.cam),window.__info=[ren.info.render.triangles,ren.info.render.calls]))}').replace(LUS,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
 if not teken and 'ZONDERBEELD' not in open(K+'/index.html',encoding='utf-8').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
 P=str(8600+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);return K,P,srv
OPEN="""([w,vl,soort,zaad,wie])=>{Smid.s.tk=150;Smid.s.vl=vl;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1,ader:1};if(window.Verloop!==undefined||typeof Verloop!=='undefined')Verloop.dwing='direct';Bewoner.dwing=wie?{wie,dreig:null,ind:{f:1,kl:0,km:'',aard:'rustig'}}:{dreig:null};const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});Tocht.kies(soort);A.veld(p,{zaad})}"""
HULP="""()=>{const s=Veld.v;window.N=s.t;s.komt=0;window.MELD=[];const m=s.meldw;s.meldw=(t,d)=>{MELD.push(t);m(t,d)};Hemel.gebeurtenis=()=>null;
window.leef=()=>{s.o2=1;s.ov.cond=1;s.ov.ti=21;s.ov.dosis=0;s.ov.heel=1;s.ov.lek=0;s.ov.e=1;s.ov.weer=1e9;if(s.e)s.e.w=1e9};
window.st=(k,f)=>{for(let i=0;i<k&&!s.af;i++){leef();document.querySelector('#vkaart:not([hidden]) .vk button')?.click();if(f?.(s)===false)break;__stap(N+=1000/30)}};
window.naar=(x,z,v=1)=>{s.houd=true;s.yaw=Math.atan2(x-s.x,z-s.z);s.jx=0;s.jy=v};window.sta=()=>{s.jy=s.jx=0};
window.zet=(x,z,yaw)=>{s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.op=true;s.vy=0;s.wx=s.wz=0;if(yaw!=null)s.yaw=s.draai=yaw};
window.jz=(x,z,h=0)=>{const e=s.ex;e.N=null;e.jager=1;e.fz=3;e.k+=30;e.kr3=0;s.vrede=0;e.gaat=null;e.J.forEach((j,i)=>{Object.assign(j,{x:x+i*3,z,h,y:null,diep:0,wacht:null,schijn:0,st:'ver',t:0,al:0,moe:0,op:0,los:0,gr:0,v:0,lucht:0,lt:0,klaar:0,uv:null,uvt:0,tx:x+Math.sin(h)*30,tz:z+Math.cos(h)*30,pt:30,j0:-99,jw:-99,gt:null});j.sl=null;j.g.visible=true;j.g.zet(s,j)})}}"""
def bladzij(b,P,F,w=844,h=390,save=None,taal='nl-NL'):
 c=b.new_context(viewport={'width':w,'height':h},locale=taal,service_workers='block');g=c.new_page();g.set_default_timeout(240000)
 if taal.startswith('en'):g.add_init_script("try{localStorage.setItem('sterren.taal','en')}catch{}")
 g.on('pageerror',lambda e:(F.append(str(e)[:200]),print('PAGINAFOUT',str(e)[:400],flush=True)));g.on('console',lambda m:m.type in('warning','error') and any(k in m.text for k in('schuil','greep','jager','bouw')) and (F.append(m.text[:200]),print('  let op',m.text[:300],flush=True)))
 g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'&&typeof Bewoner!=='undefined'");return g
def land(g,w='p:Mars',vl=9,soort='expeditie',zaad=7,wie=None):
 # de vorige landing eerst echt afsluiten, anders blijft die hele wereld in het geheugen staan (15 landingen achter elkaar liepen zo vast)
 if g.evaluate("typeof Veld!=='undefined'&&!!Veld.v&&(Veld.dicht(),__sterren.App.terug(),true)"):g.wait_for_timeout(500)
 g.evaluate(OPEN,[w,vl,soort,zaad,wie]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.evaluate(HULP)
CH=dict(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'])
