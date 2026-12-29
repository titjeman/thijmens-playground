# De kloof van Procyon: rand, pad en brug. Geen gat of val zonder uitweg: elk vakje waar je kunt komen heeft een weg terug, en twintig keer loopt een speler die weg echt.
# python3 klooftest.py [app] [uitmap] [tochten, standaard 20]   (STER=s:... voor een andere kloof)
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';N=int(sys.argv[3]) if len(sys.argv)>3 else 20;STER=os.environ.get('STER','s:37279');F=[]
K=f'/tmp/kl{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
if 'ZONDERBEELD' not in open(K+'/index.html').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
P=str(8640+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
# Elk vakje van een meter waar je vanaf de rand kunt komen (lopend of vallend) moet een weg terug naar de lander hebben (op de rijke wereld mag daar een sprongetje bij, daar spring je meters hoog). Daarna loopt een speler die weg twintig keer echt, vanaf een plek diep in de kloof
BOT=r"""([n,max])=>{const s=Veld.v,b=s.bl,H=(x,z)=>b&&s.H0?s.H0(x,z):s.H(x,z)/* zonder de hangbruggen: daar loop je onderdoor */,R=Math.min(134,s.rand-2),W=2*R+1,I=(x,z)=>(x+R)*W+z+R,Y=new Float32Array(W*W).fill(NaN);const vol=(x,z)=>s.blok.some(q=>q[2]>.35&&Math.hypot(q[0]-x,q[1]-z)<q[2]+.2);
 for(let x=-R;x<=R;x++)for(let z=-R;z<=R;z++)if(Math.hypot(x,z)<R&&!vol(x,z))Y[I(x,z)]=H(x,z);const nb=[[1,0],[-1,0],[0,1],[0,-1]],STAP=b?2:1.35,x0=Math.round(s.x),z0=Math.round(s.z);if(isNaN(Y[I(x0,z0)]))Y[I(x0,z0)]=H(x0,z0);
 const ga=(terug)=>{const F=new Int32Array(W*W).fill(-1),l=[[x0,z0]];F[I(x0,z0)]=0;for(let i=0;i<l.length;i++){const[x,z]=l[i],a=I(x,z);for(const[p,q]of nb){const X=x+p,Z=z+q;if(Math.abs(X)>R||Math.abs(Z)>R)continue;const c=I(X,Z);if(isNaN(Y[c])||F[c]>=0)continue;const op=terug?Y[a]-Y[c]:Y[c]-Y[a];if(op>STAP)continue;F[c]=F[a]+1;l.push([X,Z])}}return[F,l]};
 const[F1,heen]=ga(0),[F2]=ga(1),kwijt=heen.filter(([x,z])=>F2[I(x,z)]<0),y0=Y[I(x0,z0)],diep=heen.filter(([x,z])=>Y[I(x,z)]<y0-6&&F2[I(x,z)]>0);const uit={vakken:heen.length,zonderweg:kwijt.length,waar:kwijt.slice(0,6).map(([x,z])=>[x,z,+(Y[I(x,z)]).toFixed(1)]),diep:diep.length,diepst:+Math.min(...heen.map(([x,z])=>Y[I(x,z)]-y0)).toFixed(1),dichtst:+Math.min(...heen.filter(([x,z])=>Y[I(x,z)]<y0-6).map(([x,z])=>Math.hypot(x,z))).toFixed(1),terug:0,mis:[]};
 let N=s.t+20;for(let k=0;k<n&&diep.length;k++){const[a,c]=diep[Math.random()*diep.length|0];s.x=a;s.z=c;s.y=s.cy=H(a,c);s.vy=0;s.op=true;s.wx=s.wz=0;let T=0,ok=0,hk=0,vx=a,vz=c,vt=0,los=0,sp=0,lk=null;while(T<max&&!s.af){T+=.04;s.o2=1;s.ov.ti=21;s.ov.e=1;s.ov.heel=1;s.ov.lek=0;s.ov.cond=1;s.ov.dosis=0;const x=Math.round(s.x),z=Math.round(s.z);if(Math.hypot(s.x-x0,s.z-z0)<6){ok=1;break}
   let m=[x,z];/* naast het raster of op een los vakje beland: eerst terug naar het dichtstbijzijnde vakje met een weg */const kw=Math.hypot(x,z)>=R||!(F2[I(x,z)]>=0);if(kw){if(!lk||T-lk[2]>1){let D=1e9;for(const q of heen){if(F2[I(...q)]<0)continue;const d=Math.hypot(q[0]-s.x,q[1]-s.z);if(d<D){D=d;lk=[q[0],q[1],T]}}}m=[lk[0],lk[1]]}else for(let i=0;i<2;i++){let d=F2[I(...m)];if(d<0)d=1e9;let B=m;for(const[p,q]of nb){const c=I(m[0]+p,m[1]+q);if(F2[c]>=0&&F2[c]<d){d=F2[c];B=[m[0]+p,m[1]+q]}}m=B}if(T-vt>2.5){if(Math.hypot(s.x-vx,s.z-vz)<2.5){los=T+.9+Math.random();hk=(Math.random()<.5?-1:1)*(.7+Math.random()*1.8)}vx=s.x;vz=s.z;vt=T}
   const w=Math.atan2(m[0]-s.x,m[1]-s.z)-s.yaw+(T<los?hk:0);s.jx=-Math.sin(w);s.jy=Math.cos(w);vkaart.hidden=true;if(b&&s.op&&T>sp&&H(m[0],m[1])-s.y>.9){Blij.druk(s);sp=T+.9}__stap(N+=40);if(!Number.isFinite(s.y))break}if(s.af&&!uit.einde)uit.einde=[T.toFixed(0),s.reden||s.af,document.body.innerText.replace(/\s+/g," ").slice(0,200),JSON.stringify(s.ov,(k,v)=>typeof v==="object"&&k?undefined:v).slice(0,600)];if(ok)uit.terug++;else uit.mis.push([a,c,+s.x.toFixed(0),+s.z.toFixed(0),+s.y.toFixed(0),Math.round(T)])}return uit}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(150000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Rijk!=='undefined'");g.evaluate("()=>{const S=Smid.s;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);Hemel.gebeurtenis=()=>null;Opening.nodig=()=>false;document.getElementById('zonder').click()}")
  def land(vl,to):
   g.evaluate("([w,vl,aan])=>{const A=__sterren.App,o=A.obj[w];Smid.s.tk=150;Smid.s.vl=vl;const k=Blij.soort(Smid.plek({n:o.naam,ster:o,o}));for(const i in RijkGevaar.dwing)delete RijkGevaar.dwing[i];Tocht.kies(aan);A.veld(Smid.plek({n:o.naam,ster:o,o}),{})}",[STER,vl,to]);g.wait_for_function("laad.hidden&&!!Veld.v&&!!Veld.v.H&&!Veld.v.af&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()")
  def weg():g.evaluate("()=>{Veld.v&&!Veld.v.af&&Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(200)
  for to in('ontdek','blij'):
   land(9,to);g.evaluate("()=>{if(Veld.v.ov)Veld.v.ov.weer=1e9}");r=g.evaluate(BOT,[N,150]);print('  ',to,json.dumps(r))
   ok(f'{to}: echte diepte, van dertig meter van de landing te zien',r['diepst']<-12 and r['dichtst']<30,r);ok(f'{to}: elk vakje heeft een weg terug',r['zonderweg']<=r['vakken']*.001,[r['zonderweg'],r['waar']]);ok(f'{to}: {N} keer teruggelopen',r['terug']==N,r['mis']);weg()
  ok('geen fouten in de bladzijde',not E,E[:2]);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR' if not F else f'{len(F)} MIS');sys.exit(bool(F))
