# Bot zonder kennis: loopt rechtuit van vondst naar vondst en reageert niet op de jager. python3 nieuweling.py [app] [werelden] [vluchten vooraf] [kijkt]
# Verder: snel (30 beelden per tel, half zo lang rekenen), vaardig (kent patroon en zwakte), n=10 (tochten per wereld), soort=verzamel|ontdek|expeditie (anders om de beurt), json=pad (cijfers per wereld samengevat).
# wie=klemspin zet een vaste bewoner neer (bewoner.js).
# vluchten vooraf: 0 = allereerste landing (zonder jager), 2 = met jager. Meet hoe lang hij leeft en hoeveel seconden tussen jacht en greep zitten.
import subprocess,time,sys,shutil,json,re
from playwright.sync_api import sync_playwright
if len(sys.argv)>2 and __import__("os").path.isdir(sys.argv[2]):del sys.argv[2]  # win.py geeft een uitmap mee
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren');WL=(sys.argv[2] if len(sys.argv)>2 else 'p:Moon,p:Mars,m:Europa,m:Titan').split(',');VL=int(sys.argv[3]) if len(sys.argv)>3 else 2
arg=lambda k,d:next((a[len(k)+1:] for a in sys.argv if a.startswith(k+'=')),d);N=int(arg('n','1'));SRT=arg('soort','');WIE=arg('wie','');JS=arg('json','')
VAARDIG='vaardig' in sys.argv # kent het patroon en de zwakte van elke jager, en gaat op tijd terug
SCHRIKT='schrikt' in sys.argv # kent geen enkele regel, maar rent weg (naar de lander als die dichtbij is) zodra hij hem achter zich ziet of hoort
KIJKT='kijkt' in sys.argv or SCHRIKT or VAARDIG # met 'kijkt' gaat hij terug naar de lander als zijn pak waarschuwt voor kou of hitte
K='/tmp/nieuweling%d'%__import__('os').getpid();shutil.rmtree(K,ignore_errors=True);shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(f,'w').write(t.replace('ren.render(s.S,s.cam)','0').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
srv=subprocess.Popen(['python3','-m','http.server',str(8100+__import__('os').getpid()%80),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
BOT=r"""([max])=>{const s=Veld.v,e=s.ex;let n=s.t,t=0;s.komt=0;const u={jacht0:null,min:99,kg0:null,raap:0,meld:[]};let lx=0,lz=0,vast=0,b=0,l=0,sc=0,vorig='';
const FPS=SNEL?30:60,st=k=>{for(let i=0;i<k*FPS/60&&!s.af;i++){__stap(n+=1000/FPS);t+=1/FPS}};
while(t<max&&!s.af){window.Foto?.uit?.(s);try{Foto.uit(s)}catch{}const vk=document.getElementById('vkaart');if(!vk.hidden)vk.querySelector('.vk button')?.click();
if(s.ov&&Math.floor(t/20)>(u.tr||[]).length)(u.tr=u.tr||[]).push([+s.ov.ti.toFixed(0),+s.ov.e.toFixed(1),+s.ov.cond.toFixed(1)].join('/'));if(s.schrik&&!u.gr_){u.gr_=1;u.greep=Math.min(u.greep??99,t-(u.nu||t))}if(!s.schrik)u.gr_=0;if(e&&e.fz>=2&&u.gezien==null&&e.gez>.6)u.gezien=Math.round(t);const j=e?.j;if(j&&!s.schrik&&!(e.fz<3)){const d=Math.hypot(j.x-s.x,j.z-s.z);u.min=Math.min(u.min,d);if(j.st==='jaagt'&&u.jacht0==null)u.jacht0=Math.round(t);if(e.J.some(j=>j.st==='jaagt')){if(!u.nu)u.nu=t;u.nl=t}else if(t-(u.nl||0)>1.2)u.nu=0}
// in een greep (grepen.js): wie het kent doet de goede handeling, een nieuweling duwt alleen naar voren
if(s.schrik){if(VAARDIG)__red(s,n);else{s.jx=0;s.jy=1}st(2);continue}
const m=document.getElementById('vmeld');if(!m.hidden&&m.innerText!==vorig){vorig=m.innerText;u.meld.push([Math.round(t),vorig])}
if(t-sc>14&&s.scan<=0&&!(VAARDIG&&e?.soort?.zin==='radio')){sc=t;document.getElementById('vscan').click()}
let q=s.o2<.25||KIJKT&&(s.ov.ti<12||s.ov.ti>30)||VAARDIG&&(t>200||s.o2<.45||s.ov.lek||s.ov.dosis>.6||e?.pak)||s.kg>s.max*.95?{x:0,z:3.5,L:1}:s.dk.filter(q=>q.m&&!q.weg&&q.s==='stof').map(q=>({x:q.x,z:q.z,d:Math.hypot(q.x-s.x,q.z-s.z)})).sort((a,b)=>a.d-b.d)[0]||{x:0,z:3.5,L:1};
const d=Math.hypot(q.x-s.x,q.z-s.z);if(t-vast>1){vast=t;b=Math.hypot(s.x-lx,s.z-lz)<.4?(Math.random()<.5?-1:1)*1.2:0;lx=s.x;lz=s.z}
s.houd=true;s.yaw=Math.atan2(q.x-s.x,q.z-s.z)+b;s.jx=0;s.jy=1;
if(SCHRIKT&&j&&!s.schrik&&j.st==='jaagt'&&Math.hypot(j.x-s.x,j.z-s.z)<26){const L=Math.hypot(s.x,s.z),w=Math.atan2(s.x-j.x,s.z-j.z);s.yaw=(L<45||L>s.rand-20?Math.atan2(-s.x,-s.z):w)+b;s.jy=1;st(4);continue}
if(VAARDIG&&j&&!s.schrik){const z=e.soort.zin,D=Math.hypot(j.x-s.x,j.z-s.z),mp=e.mp,op=mp&&(mp.f===1&&mp.t<.7||mp.f===2),jg=e.J.some(j=>j.st==='jaagt'),L=Math.hypot(s.x,s.z);if(z==='lamp'&&e.lampAan)e.lampAan=false;s.jy=z==='trilling'&&D<40?.5:.8;
 if(op&&!jg){s.jy=z==='lamp'?.5:0;if(z==='kijk')s.yaw=Math.atan2(j.x-s.x,j.z-s.z)}
 if(jg&&L>8){const weg=Math.atan2(s.x-j.x,s.z-j.z),rots=s.blok.filter(q=>q[2]>1.2).map(q=>[q,Math.hypot(q[0]-s.x,q[1]-s.z)]).sort((p,q)=>p[1]-q[1])[0];if(L<26&&D>9){s.yaw=Math.atan2(-s.x,-s.z);s.jy=1}
  else if(z==='trilling'){s.jy=D>17?.45:0;s.yaw=weg}else if(z==='beweging'||z==='warmte')s.jy=0;else if(z==='lamp'){s.jy=.7;s.yaw=weg+.6}else if(z==='radio'){s.jy=.6;s.yaw=weg+1}else if(z==='kijk'){s.jy=0;s.yaw=Math.atan2(j.x-s.x,j.z-s.z)}else if(rots){const h=z==='zon'?Math.atan2(-s.zd.x,-s.zd.z):Math.atan2(rots[0][0]-j.x,rots[0][1]-j.z),X=rots[0][0]+Math.sin(h)*(rots[0][2]+1),Z=rots[0][1]+Math.cos(h)*(rots[0][2]+1),d2=Math.hypot(X-s.x,Z-s.z);s.yaw=Math.atan2(X-s.x,Z-s.z);s.jy=d2<.7?0:1}}}
if(d<2.4||q.L&&Math.hypot(s.x,s.z)<6){const k=document.getElementById('vdoe');if(!k.hidden&&t-l>.8){l=t;if(q.L){u.thuis=1;break}k.click();u.raap++}}
st(4)}
return{verloop:(u.tr||[]).join(' '),soort:s.tocht,greep:u.greep==null?null:+u.greep.toFixed(1),gezien:u.gezien??null,klaar:!!s.opd?.klaar,jacht_tot_eind:s.af&&u.nu?+(t-u.nu).toFixed(1):null,t:Math.round(t),dood:!!s.af,reden:s.reden||'',thuis:!!u.thuis,gepakt:e?.pak||0,grepen:(e?.grepen||[]).map(q=>q[0]+':'+q[1]),ontkomen:e?.ontk||0,jachten:e?.gejaagd||0,lok:e?.lok||0,eersteJacht:u.jacht0,dichtst:Math.round(u.min),raap:u.raap,kg:Math.round(s.kg),o2:+s.o2.toFixed(2),meld:u.meld.slice(0,7)}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'])
  UIT={}
  for w in WL:
   R=[]
   for i in range(N):
    c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.goto('http://localhost:%d/'%(8100+__import__('os').getpid()%80));g.wait_for_selector('#start:not([hidden])')
    k=SRT or('verzamel','ontdek','expeditie')[i%3] if N>1 or SRT else 'expeditie'
    g.evaluate(f"Smid.s.welkom=1;Smid.s.vl={VL};Smid.s.leer=5;Smid.s.uitl={{}};document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");g.wait_for_timeout(300)  # het laatste script is binnen
    if WIE: g.evaluate("w=>{Bewoner.dwing={wie:w,dreig:null}}",WIE)
    g.evaluate("([w,k])=>{const A=__sterren.App,o=A.obj[w];window.Tocht_?.kies?.(k);try{Tocht.kies(k)}catch{}A.veld(w[0]==='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort==='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{zaad:Math.random()*1e9|0})}",[w,k]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=120000)
    g.evaluate(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/red.js').read()+';0')
    r=g.evaluate(BOT.replace('SNEL','true' if 'snel' in sys.argv else 'false').replace('VAARDIG','true' if VAARDIG else 'false').replace('SCHRIKT','true' if SCHRIKT else 'false').replace('KIJKT','true' if KIJKT else 'false'),[600]);r.pop('meld',0);R.append(r);print(w,json.dumps(r,ensure_ascii=False),flush=True);c.close()
   gr=[r['greep'] for r in R if r['greep'] is not None];UIT[w]={'tochten':len(R),'overleefd':sum(r['thuis'] for r in R),'duur_gemiddeld':round(sum(r['t'] for r in R)/len(R)),'kortste_dood':min([r['t'] for r in R if r['dood']],default=None),'ontkomen':sum(r['ontkomen'] for r in R),'gegrepen':sum(len(r['grepen']) or r['gepakt'] for r in R),'dodelijk':sum(r['gepakt'] for r in R),'jachten':sum(1 for r in R if r['jachten']),'kortste_jacht_tot_greep':min(gr,default=None),'gezien_voor_de_jacht':sum(r['gezien'] is not None for r in R),'redenen':[r['reden'] for r in R if r['dood']]}
   print('SOM',w,json.dumps(UIT[w],ensure_ascii=False),flush=True)
   if JS: json.dump(UIT,open(JS,'w'),ensure_ascii=False,indent=1)
  b.close()
finally: srv.kill()
