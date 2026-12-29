# Test van 'Sta op de grond' (staan.js): openen, lopen, springen, valproef, tijd schuiven, aantikken, opslag gelijk, tekenwerk, niets over elkaar. python win.py staantest [werelden]
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/staantest';os.makedirs(U,exist_ok=True)
WE=sys.argv[3].split(',') if len(sys.argv)>3 else ['Moon','Mars'];ZACHT='ZACHT' in os.environ
P='8471';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);fout=[];ok=[]
def eis(n,w,x=''):
 (ok if w else fout).append(n);print('goed ' if w else 'FOUT ',n,x,flush=True)
OPEN="Staan.st&&!document.getElementById('staan').classList.contains('laadt')"
# raken schermdelen elkaar of vallen ze buiten beeld?
RAAK="""()=>{const n=['stkop','sthud','strij','ststok','stdoe','sttijd','stkaart'],l=n.map(i=>[i,document.getElementById(i)]).filter(q=>q[1]&&!q[1].hidden).map(([i,e])=>[i,e.getBoundingClientRect()]),u=[];for(let a=0;a<l.length;a++){const[A,p]=l[a];if(p.left<-1||p.top<-1||p.right>innerWidth+1||p.bottom>innerHeight+1)u.push(A+' buiten beeld');for(let b=a+1;b<l.length;b++){const[B,q]=l[b];if(p.left<q.right-1&&p.right>q.left+1&&p.top<q.bottom-1&&p.bottom>q.top+1)u.push(A+' op '+B)}}return u}"""
# tien minuten verkennen, versneld en zonder tekenen: lopen, draaien, springen, laten vallen, tijd schuiven, omhoogkijken, aantikken
TIEN="""async()=>{const s=Staan.st,r=Staan.ren,o=r.render;r.render=()=>{};let n=s.t;const q=i=>document.getElementById(i);let sprong=0,ver=0,x=s.x,z=s.z;try{for(let i=0;i<12000;i++){s.jx=Math.sin(i/90)*.6;s.jy=1;s.yaw+=.004;if(i%220===0){q('stspring').click();if(s.sprong)sprong++}if(i%900===450)q('stval').click();if(i%700===300){q('sttijd').querySelector('input').value=(i/50)%24;q('sttijd').querySelector('input').oninput()}if(i%1500===900)q('stop_').click();if(i%1500===960)Staan.tik(Scherm.W()/2,Scherm.H()/2);if(i%4000===3000)q('stnu').click();if(i%5000===2500){q('stecht').click();q('stwat').querySelector('[data-dicht]').click()}Staan.lus(n+=50);ver=Math.max(ver,Math.hypot(s.x-x,s.z-z));if(!isFinite(s.x+s.y+s.z))return'kapot bij '+i;if(i%400===0)await new Promise(r=>setTimeout(r))}}finally{r.render=o;s.jx=s.jy=0;s.t=performance.now()}return{sprong,ver:Math.round(ver),y:+(s.y-s.H(s.x,s.z)).toFixed(2)}}"""
SCHUIF="""async()=>{const b=document.querySelector('#sttijd input'),l=[];Staan.st.werk=0;let t=performance.now();for(let i=0;i<40;i++){await new Promise(requestAnimationFrame)}t=performance.now();for(let i=0;i<=300;i++){b.value=i/300*24;b.oninput();await new Promise(requestAnimationFrame);const n=performance.now();l.push(n-t);t=n}l.sort((a,c)=>a-c);return{werk:Math.round(Staan.st.werk),max:Math.round(l.at(-1)),p95:Math.round(l[285]),mid:+l[150].toFixed(1)}}"""
ROND="""async()=>{const s=Staan.st,i=Staan.ren.info.render;let t=0,c=0;s.wijs=null;s.p_=0;for(let k=0;k<16;k++){s.yaw+=Math.PI/8;await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);t=Math.max(t,i.triangles);c=Math.max(c,i.calls)}return[t,c]}"""
# elk zichtbaar lichaam: kijk ernaar, het heeft een naam in beeld en aantikken geeft uitleg
NAMEN="""async()=>{const s=Staan.st,uit=[];const w=()=>new Promise(r=>setTimeout(r,330));s.wijs=null;s.p_=1;await w();/* eerst moet de hemel echt op nu staan: een trage machine tekent soms een halve seconde niets */for(let i=0;i<60&&(s.dirty||Math.abs(s.tijd-Date.now())>5e3);i++)await w();await w();for(const o of s.st.l.filter(o=>o.zie&&o.hoogte>1)){s.wijs=null;s.yaw=Math.atan2(o.v[0],o.v[2]);s.p_=Math.min(1.45,Math.asin(o.v[1])+.05);await w();await w();/* overdag verdwijnt een zwak stipje als je laag kijkt: dan hoort er ook geen naam */const nu=s.st.l.find(q=>q.b===o.b);if(!nu?.zie)continue;const p=Staan.beeld(...nu.v,true),n=[...document.querySelectorAll('#stnamen .pl,#stnamen .th')].filter(e=>!e.hidden).map(e=>e.textContent);Staan.tik(...p);const k=document.querySelector('#stkaart>b')?.textContent;uit.push([o.b,n.includes(Staan.naam(o.b))&&!!k,k])}return uit}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':390,'height':844});g.set_default_timeout(400000 if ZACHT else 150000);g.on('pageerror',lambda e:fout.append('fout in pagina: '+str(e)[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_function("document.readyState==='complete'&&typeof Meet!=='undefined'");g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(500)
  g.evaluate("()=>{Smid.s.vl=9;Smid.s.tk=88;Smid.bewaar();window.geteld=[];for(const k of['telt','bewaar','begin','geef'])if(typeof Smid[k]==='function'){const o=Smid[k];Smid[k]=(...a)=>{geteld.push(k);return o(...a)}}}");voor=g.evaluate("localStorage.getItem('sterren.smid')");eis('er is een opslag om te vergelijken',bool(voor) and len(voor)>50)
  for w in WE:
   t=time.time();eis(w+': opent',g.evaluate("k=>Staan.open(k)",w));g.wait_for_function(OPEN);print('   laden %.1f s'%(time.time()-t));g.wait_for_function("!document.getElementById('stkaart').hidden")
   for W,H in((390,844),(844,390),(667,375)):
    g.set_viewport_size({'width':W,'height':H});g.wait_for_timeout(250);r=g.evaluate(RAAK);r=r if g.evaluate("!document.getElementById('stkaart').hidden") else r+['de uitleg was al weg'];eis(f'{w}: niets over elkaar op {W}x{H}, met uitleg',not r,r)
   g.evaluate("document.querySelector('#stkaart [data-weg]')?.click()");r=g.evaluate(ROND);eis(w+': tekenwerk onder 150.000 driehoeken en 120 aanroepen',r[0]<150000 and r[1]<120,r)
   r=g.evaluate(SCHUIF);print('   schuiven',r)
   # werk = tijd in onze eigen code en tekenopdrachten. Een hapering daarbuiten (drukke computer) mag, als hij de tweede keer weg is
   if r['max']>100 and r['werk']<=60:r=g.evaluate(SCHUIF);print('   nog eens',r)
   eis(w+': geen beeld boven 100 ms bij schuiven',ZACHT or r['max']<=100,r)
   g.evaluate("document.getElementById('stnu').click()");g.wait_for_timeout(200);r=g.evaluate(NAMEN);eis(w+': elk lichaam aan de hemel heeft een naam en uitleg',all(q[1] for q in r),r)
   g.evaluate("()=>{const s=Staan.st;s.wijs=null;s.p_=0;document.getElementById('stspring').click()}");g.wait_for_function("!Staan.st.sprong&&Staan.st.laatste");r=g.evaluate("(()=>{const s=Staan.st,q=s.laatste;return[q.h,q.rh,q.t,q.rt,s.g]})()");eis(w+': sprong klopt met de berekening',r[4]<.02 or abs(r[0]-r[1])<.12*r[1]+.03 and abs(r[2]-r[3])<.12*r[3]+.1,[round(x,2) for x in r])
   r=g.evaluate(TIEN);eis(w+': tien minuten verkennen gaat goed',isinstance(r,dict) and r['sprong']>3 and r['ver']>15,r)
   eis(w+': opslag van het spel letterlijk gelijk',g.evaluate("localStorage.getItem('sterren.smid')")==voor and not g.evaluate("geteld.length"),g.evaluate("geteld.slice(0,5)"))
   g.set_viewport_size({'width':390,'height':844});g.evaluate("__sterren.App.terug()");g.wait_for_timeout(500);eis(w+': terug ruimt alles op',g.evaluate("!document.getElementById('staan')&&!Staan.st&&vcv.parentNode===veld&&!Loop.aan"))
  # het oude scherm blijft voor de gasreuzen, en de uitleg ligt niet meer over de geluidknop
  g.evaluate("__sterren.App.loop('Jupiter')");g.wait_for_timeout(700);eis('Jupiter opent het oude scherm',g.evaluate("!document.getElementById('loop').hidden&&!Staan.aan"));g.evaluate("__sterren.App.terug()");g.wait_for_timeout(400)
  for W,H in((390,844),(360,640),(844,390),(667,375)):
   g.set_viewport_size({'width':W,'height':H});g.evaluate("Loop.open('Moon',__sterren.App,{oud:1})");g.wait_for_timeout(300);r=g.evaluate("()=>{const k=lkaart.getBoundingClientRect(),h=[...lknop.children].filter(e=>!e.hidden).map(e=>[e.id,e.getBoundingClientRect()]);return h.filter(([i,q])=>k.left<q.right&&k.right>q.left&&k.top<q.bottom&&k.bottom>q.top).map(q=>q[0])}");eis(f'oud scherm {W}x{H}: uitleg niet over de knoppen',not r,r);g.evaluate("Loop.dicht()")
  b.close()
finally:srv.kill()
print(f'{len(ok)} goed, {len(fout)} fout',fout);sys.exit(1 if fout else 0)
