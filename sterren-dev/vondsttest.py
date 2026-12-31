# Vondsten zonder stilstand, dragen en rapen tegelijk, de pakwaarschuwing, het doel per wereld en schat(). python3 vondsttest.py [app]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');F=[]
srv=subprocess.Popen(['python3','-m','http.server','8186','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):print('ok  ' if v else 'MIS ',n,x if not v else '',flush=True);v or F.append(n)
# wat er in beeld staat en over elkaar heen ligt
RAAK=r"""()=>{const L=['vstok','vscan','vspring','vdoe','vneer','vnieuws','vnood','vger'].map(i=>document.getElementById(i)).filter(e=>e&&e.offsetWidth&&getComputedStyle(e).visibility!=='hidden').map(e=>[e.id,e.getBoundingClientRect()]),u=[];for(const[i,r]of L){if(r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight)u.push(i+' buiten beeld');for(const[j,q]of L)if(i!==j&&['vneer','vnieuws'].includes(i)&&Math.min(r.right,q.right)-Math.max(r.left,q.left)>2&&Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)>2)u.push(i+' x '+j+' '+[r.left,r.top,r.right,r.bottom,q.left,q.top].map(Math.round))}return[...new Set(u)]}"""
HULP=r"""window.__los=()=>{const s=Veld.v;s.komt=0;s.ov.weer=1e9;for(const j of s.ex?.J||[]){j.st='rust';j.t=1e9}s.ov.zones=[]};window.__w=ms=>new Promise(r=>setTimeout(r,ms));
window.__raap=async n=>{const s=Veld.v,z=new Set(),u=[];for(const q of s.dk.filter(q=>q.s==='stof'&&!q.weg&&!q.hoog&&!q.gelegd&&!q.glim&&!q.glim2&&!q.ader)){if(z.has(q.m))continue;z.add(q.m);__los();q.zicht=true;s.x=q.x+1.2;s.z=q.z;s.y=s.cy=s.H(s.x,s.z);s.vy=0;await __w(350);for(let i=0;i<40&&!q.weg;i++){if(!vdoe.hidden&&s.bij===q)vdoe.click();else if(i>1){/* duwt een rots je naar een andere plek, dan loop je eromheen */s.x=q.x+Math.cos(i)*.7;s.z=q.z+Math.sin(i)*.7;s.y=s.cy=s.H(s.x,s.z)}await __w(420)}u.push({m:q.m,weg:!!q.weg,stop:!vkaart.hidden,klein:!vnieuws.hidden});if(u.length>=n)break}return u};0"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def app(w,h,wereld,tocht,zaad=5,vl=4,min={'maanbasalt':2},taal='nl'):
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],flush=True)))
   g.add_init_script("localStorage.setItem('sterren.taal','%s')"%taal);g.goto('http://localhost:8186/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Tocht!=='undefined'");g.evaluate("([vl,m])=>{Smid.s.welkom=1;Smid.s.vl=vl;Smid.s.leer=5;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1};Smid.s.min=m;zonder.click()}",[vl,min])
   if wereld:g.evaluate("([w,k,z])=>{const A=__sterren.App,o=A.obj[w];Tocht.kies(k);A.veld(Smid.plek({n:o.naam,w:o.b,o}),{zaad:z})}",[wereld,tocht,zaad]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate(HULP)
   return c,g
  dicht="document.querySelector('#vkaart:not([hidden]) .vk button')?.click()"
  # ---- schat: een beter pak geeft nooit een kortere tijd, en het doel van elke wereld
  c,g=app(844,390,None,None)
  r=g.evaluate("""()=>{const T=['warm','koel','straling','pantser','energie'],P=['Mercury','Venus','Mars','Io','Europa','Ganymede','Callisto','Titan','Pluto'].map(w=>Smid.bekend().find(p=>p.wereld===w)).filter(Boolean),u=[];Smid.s.up=Smid.s.up||{};const oud=Smid.lvl;let N={};Smid.lvl=k=>k in N?N[k]:oud(k);let n=0;
   for(const p of P)for(const t of T)for(const basis of[0,1,3]){let v=-1;for(let l=0;l<=4;l++){N=Object.fromEntries(T.map(k=>[k,basis]));N[t]=l;const q=Overleven.schat(p).t;n++;if(q<v)u.push([p.wereld,t,l,basis,v,q]);v=Math.max(v,q)}}Smid.lvl=oud;return{n,u,verschil:0}}""")
  ok('schat wordt nooit korter met een beter pak',r['n']>100 and not r['u'],r)
  r=g.evaluate("()=>{const u=[],z=new Set();for(const en of[0,1]){BT.zet(en);for(const p of Smid.bekend()){if(p.gas||p.alarm)continue;const t=Tocht.doelTekst(p,'expeditie');z.add(t);if(/undefined|\\{/.test(t)||!(en?/core/:/kern/).test(t)||t.length>75)u.push(t)}}BT.zet(0);return{u,n:z.size}}")
  ok('elke wereld heeft een eigen doel, in twee talen',not r['u'] and r['n']>=20,r);c.close()
  # ---- een kern naar de lander brengen: buit binnen, het spel loopt door, en op een diepe wereld wacht de tweede kern
  # vol: er past niet meer in de lander, dan vraagt het spel wat meegaat. Daar kom je met de gewone knop uit. De klok telt in speltijd, want zonder grafische kaart haalt deze machine soms geen beeld in 0,7 tel
  for w,vol in(('p:Moon',0),('p:Pluto',0),('p:Pluto',1)):
   c,g=app(844,390,w,'expeditie');g.evaluate(dicht)
   r=g.evaluate("""async vol=>{const s=Veld.v,e=s.ex,tot=async(f,n=300)=>{for(let i=0;i<n&&!f();i++)await __w(100);return!!f()};__los();const n=e.Z.kr.length,voor=Smid.s.kernen||0,m={...Smid.s.m};
    if(vol){Uitrusting.inLander(s,{hematiet:Math.floor(s.max/Mineralen.kg('hematiet'))});s.kiesNu=0;s.x=40;s.z=0;Veld.pak({hematiet:4});s.weggeweest=true}
    e.fase=3;Expeditie.doe(s,{s:'exp',id:'kern_',g:e.g});const rug=e.fase;s.x=0;s.z=5;s.y=s.cy=s.H(0,5);const binnen=await tot(()=>(Smid.s.kernen||0)>voor);let kies=0;
    if(vol){kies=await tot(()=>!vzak.hidden&&vzak.classList.contains('ruil'));vzak.querySelector('[data-z=dicht]')?.click()}
    const kaart=[vkaart,vuit,vzak].filter(q=>!q.hidden).map(q=>q.id),k=e.k,loopt=await tot(()=>{__los();return Veld.v?.ex.k>k+.3});return{rug,n,nr:e.nr,fase:e.fase,binnen,kies,kaart,erbij:(Smid.s.kernen||0)-voor,buit:Object.keys(Smid.s.m).filter(i=>(Smid.s.m[i]||0)>(m[i]||0)).length,loopt,licht:Smid.s.m.licht||0}}""",vol)
   ok(w+(' volle rugzak:' if vol else '')+' kern binnen: buit, spel loopt door'+(', tweede kern klaar' if r['n']>1 else ''),r['rug']==4 and r['erbij']==1 and r['buit']>0 and r['loopt'] and not r['kaart'] and bool(r['kies'])==bool(vol) and not r['licht'] and(r['nr']==1 and r['fase']==0 if r['n']>1 else r['fase']==5),r);c.close()
  # ---- de allereerste vondst ooit mag stoppen, daarna niets meer
  c,g=app(844,390,'p:Mars','expeditie',min={});g.evaluate(dicht);r=g.evaluate("async()=>{const a=await __raap(1);const stof=vkaart.innerText;document.querySelector('#vkaart:not([hidden]) .vk button')?.click();return{a,stof,b:await __raap(3)}}")
  ok('de allereerste vondst ooit krijgt de grote kaart',r['a'][0]['stop'],r);ok('daarna legt geen vondst het spel stil',all(q['weg'] and not q['stop'] for q in r['b']),r);c.close()
  # ---- op de maan (op Mars bestaan de losse opdrachten niet meer) met het baken in je armen drie vondsten oprapen, op drie schermen
  for w,h in((844,390),(667,375),(390,844)):
   m=f'{w}x{h} '
   # een zaad waarbij het baken aan de beurt is
   c,g=app(w,h,None,None);vl=g.evaluate("()=>{const p=Smid.bekend().find(p=>p.wereld==='Moon');let v=5;while(Tocht.opdracht(p,v+1)!=='zetten')v++;return v}");c.close()
   c,g=app(w,h,'p:Moon','ontdek',vl=vl,min={'hematiet':2});g.evaluate(dicht)
   r=g.evaluate("async()=>{__los();const s=Veld.v;s.x=20;s.z=20;s.y=s.cy=s.H(s.x,s.z);await __w(600);const id=s.ex.accu?.id,knop=!vneer.hidden&&vneer.textContent;return{id,knop,raap:await __raap(3),nog:s.ex.accu?.id}}")
   ok(m+'baken op je rug, met een kleine knop om het neer te leggen',r['id']=='baken' and r['knop']=='Neerleggen',r);ok(m+'drie vondsten opgeraapt met het baken in je armen',len(r['raap'])==3 and all(q['weg'] and q['klein'] and not q['stop'] for q in r['raap']) and r['nog']=='baken',r)
   ok(m+'niets over elkaar',not g.evaluate(RAAK),g.evaluate(RAAK));g.evaluate("(()=>{const s=Veld.v,q=s.dk.find(q=>q.s==='stof'&&!q.weg&&!q.hoog);q.zicht=true;s.x=q.x+1;s.z=q.z;s.y=s.cy=s.H(s.x,s.z)})()");g.wait_for_timeout(500)
   for _ in range(40):
    if g.evaluate("!vdoe.hidden&&!vneer.hidden"):break
    g.wait_for_timeout(250)
   r=g.evaluate(RAAK);ok(m+'ook niet met de grote knop erbij',g.evaluate("!vdoe.hidden&&!vneer.hidden") and not r,[r,g.evaluate("(()=>{const s=Veld.v;return{doe:!vdoe.hidden,neer:!vneer.hidden,bij:s.bij?.s||s.bij||null,af:s.af||0,o2:s.o2,hart:s.ex?.hp,fase:s.ex?.fase,vel:document.querySelector('.vel.open')?.id,wacht:!vwacht.hidden}})()")])
   g.evaluate("vnieuws.hidden||vnieuws.click()");g.wait_for_timeout(300);r=g.evaluate("()=>{const a=vkaart.querySelector('.stoffen')?.getBoundingClientRect(),k=vkaart.querySelector('.vk')?.getBoundingClientRect();const d=document.body.classList.contains('kantel');/* gekanteld: boven in beeld is rechts op het scherm */return{open:!vkaart.hidden,a:a&&(d?[innerWidth-a.right,innerWidth-a.left]:[a.top,a.bottom]),k:k&&(d?innerWidth-k.right:k.top)}}");ok(m+'een tik opent het verhaal, de opbrengst is leesbaar',r['open'] and r['a'] and r['a'][1]<=r['k'] and r['a'][0]>=0,r);g.evaluate(dicht);g.wait_for_timeout(300)
   g.evaluate("vneer.click()");g.wait_for_timeout(300);r=g.evaluate("({t:vmeld.innerText.trim(),a:!!Veld.v.ex.accu,k:vneer.hidden})");ok(m+'neergelegd, met hetzelfde woord',r=={'t':'Baken ligt hier','a':False,'k':True},r)
   g.evaluate("(()=>{Veld.v.nieuw&&(Veld.v.nieuw.tot=0)})()");g.wait_for_timeout(400);ok(m+'de kleine kaart gaat vanzelf weg',g.evaluate("vnieuws.hidden"));c.close()
  # ---- je pak waarschuwt ruim voor het te laat is, en alleen beginners krijgen een mildere Io
  c,g=app(844,390,'m:Io','expeditie',vl=2);g.evaluate(dicht)
  r=g.evaluate("async()=>{__los();const s=Veld.v,o=s.ov;s.x=60;s.z=20;s.y=s.cy=s.H(60,20);o.dosis=.3;await __w(500);const voor=o.terug;o.dosis=.6;await __w(2500);for(let i=0;i<40&&!(+vkou.style.opacity>.05);i++)await __w(250);const u={voor,na:o.terug,t:vnood.innerText,gloed:+vkou.style.opacity,cond:o.cond,nieuw:o.nieuw};o.lek=2;o.heel=.3;return u}")
  ok('de waarschuwing komt ruim op tijd',r['voor']==0 and r['na']>0 and 'Terug naar je lander' in r['t'] and r['gloed']>.05 and r['cond']>.95,r);ok('een beginner krijgt een mildere Io',r['nieuw']==1,r);c.close()
  c,g=app(844,390,'m:Io','expeditie',vl=9);ok('een ervaren speler niet',g.evaluate("Veld.v.ov.nieuw")==0);c.close();b.close()
 ok('geen fouten in de console',not [f for f in F if 'rror' in f])
finally:srv.kill()
print('MIS' if F else 'ALLES GOED',F);sys.exit(1 if F else 0)
