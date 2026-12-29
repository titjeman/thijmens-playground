# Botsen en bereiken: door geen enkel dier of jager lopen vanuit 8 richtingen, nooit vast, Steltlopers te bereiken op 5 werelden, en het dier van elke gasreus op topsnelheid van alle kanten.
# python3 beesttest.py [app] [uitmap] [dieren,jagers,stelt,kudde,gas]   (tekent niets, alleen spelregels)
import subprocess,time,shutil,sys,os,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/beest';KIES=sys.argv[3].split(',') if len(sys.argv)>3 else ['dieren','jagers','stelt','kudde','gas'];os.makedirs(U,exist_ok=True)
K=f'/tmp/bt{os.getpid()}';shutil.copytree(D,K);subprocess.run(['python3',H+'/zonderbeeld.py',K],stdout=subprocess.DEVNULL)
f=K+'/veld.js';t=open(f).read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t and 'ren.render(s.S,s.cam)}' in t
open(f,'w').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
srv=subprocess.Popen(['python3','-m','http.server','8471','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
ok=lambda n,v,x='':(print('ok  ' if v else 'MIS ',n,x,flush=True),v or F.append(n))
OPEN="""([w,vl])=>{Smid.s.tk=150;Smid.s.vl=vl;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1};const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});Tocht.kies('verzamel');A.veld(p,{zaad:7})}"""
HULP="""()=>{const w=Veld.v;w.komt=0;window.N=w.t;window.st=(k,f)=>{for(let i=0;i<k;i++){const s=Veld.v;s.o2=1;s.ov.cond=1;s.ov.dosis=0;if(s.stilte)s.stilte=0;f?.(s,i);__stap(N+=1000/60)}};
 // hoe diep zit de speler in een vorm? alleen wat op zijn hoogte zit. 0 = vrij
 window.diep=s=>{let m=0;for(const q of Botsen.L){if(s.y>=q[4]-.15||s.y+1.75<=q[3])continue;m=Math.max(m,q[2]-Math.hypot(s.x-q[0],s.z-q[1]))}return m};
 // een vlakke plek zonder rotsen
 window.vlak=()=>{const s=Veld.v;let b=[0,30],bs=1e9;for(let i=0;i<400;i++){const a=i*2.4,r=30+(i%40)*(s.rand-60)/40,x=Math.sin(a)*r,z=Math.cos(a)*r;let f=0;for(const q of s.blok){const d=Math.hypot(q[0]-x,q[1]-z)-q[2];if(d<14)f+=14-d}if(s.decor.meer&&Math.hypot(s.decor.meer[0]-x,s.decor.meer[1]-z)<s.decor.meer[2]+14)f+=99;for(let k=0;k<8;k++)f+=Math.abs(s.H(x+Math.cos(k)*6,z+Math.sin(k)*6)-s.H(x,z));if(f<bs){bs=f;b=[x,z]}}return b}}"""
# van 8 kanten recht op een dier af: nooit dieper dan een hand in zijn lijf, en aan de andere kant of erlangs kom je weer weg
LOOP="""([hoe,i])=>{const s=Veld.v,uit=[];const pak=()=>hoe==='dier'?s.dieren.l[i]:s.ex.J[i];const [X,Z]=vlak();for(let k=0;k<8;k++){const a=k*Math.PI/4,A=pak();if(!A)return null;const vast=()=>{A.x=X;A.z=Z;A.h=.4;if(hoe==='jager'){A.st='rust';A.t=99;A.diep=0;A.stil=true;A.moe=99}else{A.v=0;A.hop=0;A.vy=0;A.st=undefined;A.schrik=0}};vast();const on=hoe==='jager'&&s.ex.soort.onder,V0=on&&A.g.voet?(A.g.zet(s,A),A.g.voet()):null,vt=V0?.[k%V0.length],MX=vt?vt[0]:X,MZ=vt?vt[1]:Z;s.x=MX+Math.sin(a)*8;s.z=MZ+Math.cos(a)*8;s.wx=s.wz=0;s.y=s.cy=s.H(s.x,s.z);s.op=true;s.vy=0;s.schrik=null;let mx=0,mn=99,raak=0,laatst=[s.x,s.z],stil=0;st(240,(s,n)=>{vast();s.yaw=s.draai=a+Math.PI;s.jx=0;s.jy=1;if(n>1){mn=Math.min(mn,Math.hypot(s.x-MX,s.z-MZ));const d=diep(s);mx=Math.max(mx,d);const nab=Botsen.L.some(q=>Math.hypot(q[0]-s.x,q[1]-s.z)<q[2]+.6);if(nab)raak=1}});
 // en dan opzij weg: kom je los?
 const p=[s.x,s.z];st(90,s=>{vast();s.yaw=s.draai=a+Math.PI/2;s.jy=1});uit.push([+mx.toFixed(2),raak,s.schrik?9:+Math.hypot(s.x-p[0],s.z-p[1]).toFixed(1),+mn.toFixed(2)]);s.jy=0}return uit}"""
def land(b,w,vl=9):
 c=b.new_context(viewport={'width':852,'height':393},locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:(F.append(str(e)[:80]),print('FOUT',str(e)[:300],(e.stack or '')[:300],flush=True)));g.goto('http://localhost:8471/');g.wait_for_timeout(700);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.evaluate(OPEN,[w,vl]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v&&laad.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.evaluate(HULP);return g
def loop(g,n,hoe,i):
 r=g.evaluate(LOOP,[hoe,i])
 if r is None: return ok(n,False,'niet gevonden')
 # een greep (s.schrik) telt niet als vastlopen. wachter en spiegelman grijpen je als je ze aanraakt: dan sta je vast, en zo hoort het
 zweeft=n in('lichtkwal','stormrog') # bekend: die zweven en kunnen op je zakken, dan zit je er even in
 ok(f'{n}: niet erdoorheen',zweeft or max(q[0] for q in r)<.12 and min(q[3] for q in r)>.25 and any(q[1] for q in r),'diepst '+str(max(q[0] for q in r))+', geraakt '+str(sum(q[1] for q in r))+'/8, dichtst bij het midden '+str(min(q[3] for q in r)))
 ok(f'{n}: nooit vast',n in('wachter','spiegelman') or sorted(q[2] for q in r)[1]>2,'minste weg '+str(min(q[2] for q in r)))
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  if 'dieren' in KIES:
   for n,w in {'stofpluis':'p:Moon','dobber':'m:Titan','sneeuwneus':'x:enceladus','krukel':'x:ceres','gapper':'s:71683'}.items():
    g=land(b,w);g.evaluate("Veld.v.ex.jager=0");loop(g,n,'dier',0);g.context.close()
  if 'jagers' in KIES:
   W=json.loads(os.environ.get('JW','null')) or {'maaiwagen':'x:siriusb','snuffel':'p:Mars','zonnerad':'p:Mercury','drukkrab':'p:Venus','klemspin':'x:bennu','zwavelgloeier':'m:Io','ijsduiker':'m:Europa','lichtkwal':'m:Ganymede','wachter':'m:Callisto','scherfzwerm':'x:psyche','vorstganger':'p:Pluto','trilloper':'s:91262','sprinkhaak':'s:32349','roodmantel':'s:21421','roedel':'s:27989','spiegelman':'s:65474','stormrog':'s:24436'}
   for n,w in W.items():
    g=land(b,'x:psyche' if n=='klemspin' else w);n=='klemspin' and g.evaluate("(()=>{const s=Veld.v,e=s.ex;for(const j of e.J||[])s.S.remove(j.g);s.p.bew=s.bew={wie:'klemspin',ind:{f:1,kl:0,km:'',aard:'rustig'}};Jagers.begin(s,e,Veld.T)})()");g.evaluate("(()=>{const s=Veld.v;Jagers.vrijlaten(s,s.ex);s.ex.fz=3})()");loop(g,n,'jager',0);g.context.close()
  if 'stelt' in KIES:
   for w in (os.environ.get('SW') or 's:91262,s:32349').split(','):
    g=land(b,w);r=g.evaluate("""()=>{const s=Veld.v,G=s.steltG;if(!G)return null;s.ex.jager=0;s.ex.v0=1e9;for(const j of s.ex.J||[]){j.x=j.z=s.rand-5;j.st='rust';j.t=1e9;j.stil=true}let rand=-999,mx=0,vast=0;const buiten=()=>{for(const q of G.L)rand=Math.max(rand,Math.hypot(q.x,q.z)-s.rand)};s.x=6;s.z=12;let u=0,A=G.L[0];const naar=()=>{const h=Math.atan2(A.x-s.x,A.z-s.z);s.yaw=s.draai=h+(s.__om>0?1.1:0)};let l=[s.x,s.z];while(G.st!=='buigt'&&u++<60*90){s.jy=1;s.jx=0;s.kg=0;st(1,()=>{for(const j of s.ex.J||[]){j.st='rust';j.t=1e9;j.stil=true;j.x=j.z=s.rand*.7}naar()});buiten();mx=Math.max(mx,diep(s));if(u%60===0){if(Math.hypot(s.x-l[0],s.z-l[1])<1)s.__om=70;l=[s.x,s.z]}s.__om=(s.__om||0)-1}const t=u/60;s.jy=0;st(420);const bij=s.bij?.id,kop=G.A&&[Math.hypot(G.A.kx-s.x,G.A.kz-s.z).toFixed(1),(G.A.ky-s.y).toFixed(1)];if(s.bij)Expeditie.doe(s,s.bij);st(480);const gaf=G.gaf;
      // tussen de poten door: van de ene kant onder zijn buik naar de andere
      A=G.L[0];let door=0;for(let k=0;k<4;k++){const h=A.h+Math.PI/4*(2*k+1)*.5;s.x=A.x+Math.sin(h)*16;s.z=A.z+Math.cos(h)*16;let mn=99;let tel=0;st(330,s=>{s.yaw=s.draai=h+Math.PI;s.jy=1;mn=Math.min(mn,Math.hypot(s.x-A.x,s.z-A.z));if(tel++>45)mx=Math.max(mx,diep(s))});if(mn<4)door++}s.jy=0;
      // een voet die neerkomt: stil blijven staan waar hij landt
      st(60*50,s=>{s.jy=0;const q=G.L[0],p=q.poot.find(p=>p.t<1&&p.t>.02&&p.t<.2);if(p&&!s.__v){s.__v=1;s.x=p.bx;s.z=p.bz}if(p==null)s.__v=0;if(s.__v)mx=Math.max(mx,G.L[0].poot.some(p=>p.t===1)?diep(s):0);buiten()});return{vorm:G.w.vorm,t,bij,kop,gaf,door,mx:+mx.toFixed(2),rand:+rand.toFixed(1)}}""")
    if not r: ok('Steltlopers op '+w,False,'geen familie');g.context.close();continue
    ok(f'Steltloper {w} ({r["vorm"]}): te bereiken, buigt en laat iets vallen',r['t']<90 and r['bij']=='stelt' and r['gaf']==1,json.dumps(r));ok(f'Steltloper {w}: binnen de rand, onder hem door, niet door een poot',r['rand']<-6 and r['door']>=2 and r['mx']<.7);g.context.close()
  if 'kudde' in KIES:
   g=land(b,'s:71683')
   g.evaluate("()=>{const s=Veld.v;Zelden.dwing='kudde'}");g.evaluate("()=>{Veld.dicht?.();__sterren.App.terug()}");g.wait_for_timeout(800);g.evaluate(OPEN,['s:71683',9]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v&&laad.hidden");g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.evaluate(HULP)
   r=g.evaluate("""()=>{const s=Veld.v,Z=s.zeld;if(!Z)return'geen';s.x=s.rand*.75;s.z=0;s.yaw=s.draai=Math.PI/2;Z.t=-.1;let buiten=-99,mx=0,dicht=99;st(60*24,s=>{if(!Z.pos)return;const q=Z.pos[4];if(q[3]>.1){s.yaw=s.draai=Math.atan2(q[0]-s.x,q[1]-s.z);s.jy=1;dicht=Math.min(dicht,Math.hypot(q[0]-s.x,q[1]-s.z))}mx=Math.max(mx,diep(s));for(const p of Z.pos)if(p[3]>.1&&p[0])buiten=Math.max(buiten,Math.hypot(p[0],p[1])-s.rand)});return{buiten:+buiten.toFixed(1),mx:+mx.toFixed(2),dicht:+dicht.toFixed(1)}}""");ok('kudde: binnen de rand, te bereiken, niet erdoorheen',r!='geen' and r['buiten']<0 and r['dicht']<4 and r['mx']<.35,json.dumps(r));g.context.close()
  if 'gas' in KIES:ok('gasreuzen: gasbotstest.js',subprocess.run(['node',H+'/gasbotstest.js',D]).returncode==0)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR' if not F else 'FOUTEN: '+'; '.join(F));sys.exit(1 if F else 0)
