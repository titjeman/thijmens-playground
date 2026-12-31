# Buit (K1): 10 tot 15 vondsten per landing, allemaal lopend te bereiken en niet naast de lander; één volle rugzak naar huis; meeneemspullen vrijspelen; oude spellen houden alles. Zonder te tekenen.
# python3 buittest.py [app] [uitmap] [deel,deel]   delen: vondst ruim vrij oud. vondst=alle: elke wereld met meer zaden (minuten)
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else ['vondst','ruim','vrij','oud']
K=f'/tmp/bu{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js',encoding='utf-8').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w',encoding='utf-8').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
if 'ZONDERBEELD' not in open(K+'/index.html',encoding='utf-8').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
P='8391';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];T0=time.time()
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else str(x)[:900],flush=True)
 if not v:F.append(n)
OPEN="([w,vl,soort,o])=>{const q=__sterren.App.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(q.soort=='ster'?{n:q.naam,ster:q,o:q}:{n:q.naam,w:q.b,o:q});Smid.s.tk=150;Smid.s.vl=vl;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1,ader:1};Smid.s.min={maanbasalt:1};Tocht.kies(soort);__sterren.App.veld(p,o||{})}"
# een eigen looproute, los van de rekenkaart van het spel: raster van 1,5 meter met de helling en rotsen van het lopen zelf
TEL="""()=>{const s=Veld.v,h=Math.hypot,c=1.5,x0=s.x,z0=s.z,m=s.decor.meer,B=s.blok.filter(q=>q[3]||q[2]>=1),G=new Map;for(const q of B)for(let i=Math.floor((q[0]-q[2]-1)/6);i<=Math.floor((q[0]+q[2]+1)/6);i++)for(let j=Math.floor((q[1]-q[2]-1)/6);j<=Math.floor((q[1]+q[2]+1)/6);j++){const k=i+','+j;(G.get(k)||G.set(k,[]).get(k)).push(q)}
const N=new Map,vak=(i,j)=>{const k=i*4096+j;let v=N.get(k);if(!v){const x=x0+i*c,z=z0+j*c,y=s.H(x,z);v={y,dicht:h(x,z)>s.rand-2||m&&h(x-m[0],z-m[1])<m[2]-3&&y<(s.decor.meerH??1e9)-.5||(G.get(Math.floor(x/6)+','+Math.floor(z/6))||[]).some(q=>h(q[0]-x,q[1]-z)<q[2]+.35),op:0};N.set(k,v)}return v};
const D=s.dk.filter(q=>(q.s==='stof'&&!q.gelegd||q.pr)&&(!q.weg||q.glim2)),R=Math.min(s.rand,Math.max(...D.map(q=>h(q.x,q.z)))+12),Q=[[0,0]];vak(0,0).op=1;for(let a=0;a<Q.length;a++){const[i,j]=Q[a],y=vak(i,j).y;for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const v=vak(i+p,j+q);if(v.op||v.dicht||h(x0+(i+p)*c,z0+(j+q)*c)>R||(v.y-y)/(c*h(p,q))>1.05)continue;v.op=1;Q.push([i+p,j+q])}}
const bij=q=>{const r=(q.pr?q.ver:1.6)+1.2,i0=Math.round((q.x-x0)/c),j0=Math.round((q.z-z0)/c),k=Math.ceil(r/c);for(let i=-k;i<=k;i++)for(let j=-k;j<=k;j++)if(vak(i0+i,j0+j).op&&h(x0+(i0+i)*c-q.x,z0+(j0+j)*c-q.z)<r)return true;return false};
return{n:D.length,mis:D.filter(q=>!bij(q)).map(q=>[q.m,q.pr?'pronk':q.spoor!=null?'spoor':q.nest?'nest':q.glim2?'glim':q.hoog?'hoog':'',Math.round(q.x),Math.round(q.z)]),dicht:D.filter(q=>h(q.x,q.z)<24).length,stuks:D.reduce((a,q)=>a+q.n,0),kg:Math.round(D.reduce((a,q)=>a+q.n*Mineralen.kg(q.m),0)),max:s.max,plek:D.filter(q=>q.plek).length+'/'+D.filter(q=>'plek'in q).length,soort:D.map(q=>q.pr?'P':q.spoor!=null?'S':q.nest?'N':q.glim2?'G':q.plek||'-').join(' ')}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def app(save=None):
   c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(40000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]));g.on('console',lambda m:m.type in('warning','error') and 'WebGL' not in m.text and print('  let op',m.text[:400],flush=True))
   if save is not None:g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(save)))
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");return g
  def land(g,w,vl=9,soort='expeditie',o=None):
   g.evaluate(OPEN,[w,vl,soort,o])
   try:g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden")
   except Exception:print('  bleef hangen:',w,vl,soort,g.evaluate("[laad.hidden,!!Veld.v,vwacht.hidden,vuit.hidden,document.body.innerText.slice(0,300)]"),flush=True);raise
   g.evaluate("document.querySelector('#vkaart .vk button')?.click()")
  def weg(g):g.evaluate("(()=>{const s=Veld.v;s.x=0;s.z=6;Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(100)
  V=next((d for d in DEEL if d.startswith('vondst')),None)
  if V:
   g=app();alle='=alle' in V
   L=[('p:Moon',1,'eerste',1),('p:Moon',4,'verzamel',2),('p:Mars',2,'expeditie',3),('p:Mars',9,'verzamel',4),('p:Venus',7,'expeditie',5),('m:Io',9,'ontdek',6),('m:Europa',9,'expeditie',7),('m:Titan',9,'verzamel',8),('x:psyche',9,'verzamel',9),('p:Pluto',9,'expeditie',10),('s:21421',9,'expeditie',11)]
   if alle:L=[(w,vl,s,z) for w in g.evaluate("(()=>{const A=__sterren.App,u=['Moon','Mercury','Venus','Mars','Pluto'].map(k=>'p:'+k).concat(['Io','Europa','Ganymede','Callisto','Titan'].map(k=>'m:'+k));for(const q of Onderweg.L)if(Smid.plek({bron:q.id,n:q.n}))u.push('x:'+q.id);let n=0;for(const o of A.sterren)if(n<14&&Smid.plek({n:o.naam,ster:o,o})){u.push(o.id);n++}return u})()") for vl,s,z in((3,'expeditie',21),(8,'verzamel',22),(12,'ontdek',23))]
   U=[]
   for w,vl,s,z in L:
    land(g,w,vl,s,{'zaad':z*7919});r=g.evaluate(TEL);U.append((w,vl,s,r));print('  ',w,vl,s,r['n'],'vondsten',r['stuks'],'stuks',r['kg'],'kg van',r['max'],r['soort'],r['mis'] or '',flush=True);weg(g)
   ok('10 tot 15 vondsten op elke wereld',all(10<=r['n']<=15 for *_,r in U),[(w,s,r['n']) for w,_,s,r in U if not 10<=r['n']<=15]);ok('elke vondst is lopend te bereiken',not any(r['mis'] for *_,r in U),[(w,s,r['mis']) for w,_,s,r in U if r['mis']]);ok('hooguit één vondst vlak bij de lander',all(r['dicht']<2 for *_,r in U),[(w,s,r['dicht']) for w,_,s,r in U if r['dicht']>1]);ok('er ligt meer dan je kunt dragen',all(r['kg']>r['max'] for w,vl,_,r in U if vl>2),[(w,r['kg'],r['max']) for w,vl,_,r in U if r['kg']<=r['max']]);g.context.close()
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print(f'{time.time()-T0:.0f} tellen','MIS' if F else 'ALLES GOED',F);sys.exit(1 if F else 0)
