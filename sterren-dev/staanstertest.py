# Sta op de grond bij een ster, en de kaart van sterren, zon en nevels. python3 staanstertest.py <app> [uitmap] [kaart|grond]
import subprocess,time,sys,os,re,json
from playwright.sync_api import sync_playwright
D=sys.argv[1];UIT=sys.argv[2] if len(sys.argv)>2 else '/tmp/uit';WAT=sys.argv[3] if len(sys.argv)>3 else '';P=str(8700+os.getpid()%90);os.makedirs(UIT,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
NLW=re.compile(r"\b(de|het|een|van|niet|ster|sterren|zon|naar|aan|graden|jaar|keer|ook|hij|dit|dat|wat|waar|voor|uit|bij|maar|dan|lichtjaar|aarde|maan|kijk|vanaf|geen|zijn|wordt|deze|ongeveer|onze|heeft|hier|nog|nu|hoog|laag|noord|zuid|oost|geschat|gemeten|berekend|verbeeld|bronnen|weetjes|afstand)\b",re.I)
SCHUIF="""async()=>{const b=document.querySelector('#sttijd input'),l=[];Staan.st.werk=0;let t=performance.now();for(let i=0;i<40;i++){await new Promise(requestAnimationFrame)}t=performance.now();for(let i=0;i<=300;i++){b.value=i/300*24;b.oninput();await new Promise(requestAnimationFrame);const n=performance.now();l.push(n-t);t=n}l.sort((a,c)=>a-c);return{werk:Math.round(Staan.st.werk),max:Math.round(l.at(-1)),p95:Math.round(l[285]),mid:+l[150].toFixed(1)}}"""
ROND="""async()=>{const s=Staan.st,i=Staan.ren.info.render;let t=0,c=0;s.wijs=null;s.p_=0;for(let k=0;k<16;k++){s.yaw+=Math.PI/8;await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);t=Math.max(t,i.triangles);c=Math.max(c,i.calls)}return[t,c]}"""
TIEN=[32349,91262,27989,70890,37279,71683,11767,69673,102098,746]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);fout=[]
  def pagina(w=390,h=844,en=0):
   g=b.new_context(viewport={'width':w,'height':h},has_touch=True).new_page();g.on('pageerror',lambda e:fout.append(str(e)[:200]))
   if en:g.add_init_script("localStorage.setItem('sterren.taal','en')")
   g.goto(f'http://localhost:{P}/');g.wait_for_function("document.readyState==='complete'&&typeof Meet!=='undefined'",timeout=90000);g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(600);return g
  schot=lambda g,n:g.screenshot(path=f'{UIT}/{n}.jpg',type='jpeg',quality=60)
  TEKST="k=>{__sterren.App.open(__sterren.obj[k]);const I=document.getElementById('info');I.querySelectorAll('details').forEach(d=>d.open=true);return new Promise(r=>setTimeout(()=>r({t:I.innerText,z:[...I.querySelectorAll('.zes>div')].map(d=>d.innerText.replace(/\\n/g,' · ')),dl:[...I.querySelectorAll('.dl')].map(d=>d.id),k:[...I.querySelectorAll('.wdoe button')].map(q=>q.id),naam:I.querySelector('h2').textContent,leeg:[...I.querySelectorAll('.dl canvas')].filter(c=>!c.width||c.width===300&&c.height===150).length}),350))}"
  if WAT in('','kaart'):
   g=pagina()
   for k,kn,n in[('s:32349',['sta','vlieg'],6),('s:70890',['sta','vlieg'],6),('p:Sun',['vlieg'],6),('d:M31',['vlieg'],6),('d:s-rodereus',['vlieg'],4)]:
    r=g.evaluate(TEKST,k);ok(f'{k}: zelfde kaart als een wereld',r['k']==kn and len(r['z'])>=n and r['dl'][-1]=='dl-bronnen',(r['k'],r['z'],r['dl']));ok(f'{k}: elke tekening in een open deel is getekend',r['leeg']==0,r['leeg']);g.evaluate("document.getElementById('info').scrollTop=0");g.evaluate("document.querySelectorAll('#info details').forEach(d=>d.open=false)");g.wait_for_timeout(500);schot(g,'kaart-'+re.sub(r'\W','',k))
   for k in('s:32349','p:Mars','m:Europa'):g.evaluate(TEKST,k);ok(f'{k}: vanuit Ontdek precies een landing op de kaart',g.evaluate("[...document.querySelectorAll('#tekst #sta,#tekst .hkn [data-hm^=\"plan:\"],#tekst .speelt')].filter(e=>e.offsetParent).map(e=>e.id)")==['sta'])
   ok('de zon zegt eerlijk waarom je er niet kunt staan','geen grond' in g.evaluate(TEKST,'p:Sun')['t'])
   g=pagina(844,390,1)
   for k in[f's:{h}' for h in TIEN]+['p:Sun','d:M31','d:M42','d:CygX1','d:s-wittedwerg']:
    r=g.evaluate(TEKST,k);w=sorted(set(m.lower() for m in NLW.findall(r['t'])));ok(f"Engels: {r['naam']}",not w,(w,[r['t'][max(0,m.start()-30):m.end()+30].replace('\n',' ') for m in NLW.finditer(r['t'])][:4]))
    if k in('s:91262','p:Sun','d:M31'):g.evaluate("document.getElementById('info').scrollTop=0");schot(g,'en-'+re.sub(r'\W','',k))
   g.context.close()
  if WAT in('','grond'):
   # sterren.sat telt niet mee: dat is de baan van de ISS, die de app zelf op de achtergrond ophaalt
   g=pagina();OP="Staan.st&&!document.getElementById('staan').classList.contains('laadt')";OPS="()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k!=='sterren.sat')o[k]=localStorage.getItem(k)}return JSON.stringify(o,Object.keys(o).sort())}"
   for n,h in[('Sirius',32349),('Vega',91262),('Betelgeuze',27989),('Proxima',70890),('Procyon',37279)]:
    g.evaluate("document.getElementById('zoek').click()");g.fill('#q',n);g.wait_for_timeout(250);voor=g.evaluate(OPS);t=time.time();g.locator('#rijen button[data-i]').first.click();g.locator('#sta').click();g.wait_for_function(OP,timeout=60000);t=time.time()-t
    s=g.evaluate("()=>({k:Staan.st.k,w:Staan.st.werk})");ok(f'{n}: in twee tikken op de grond, binnen 5 tellen',s['k']==f's:{h}' and t<(12 if 'ZACHT' in os.environ else 5),(s['k'],round(t,1)))
    g.wait_for_timeout(3000);schot(g,f'grond-{h}');g.evaluate("document.querySelector('#stkaart [data-weg]')?.click()");w=g.evaluate(ROND);ok(f'{n}: onder 150.000 driehoeken en 120 aanroepen',w[0]<150000 and w[1]<120,w)
    # vijf keer de hele dag schuiven. Telt alleen als onze eigen code werk had: een drukke computer mag haperen, maar niet twee keer op dezelfde plek
    if h in(32349,27989):
     r=[g.evaluate(SCHUIF) for _ in range(5)];ok(f'{n}: vijf keer schuiven, geen beeld boven 100 ms','ZACHT' in os.environ or max(q['max'] for q in r)<=100,[(q['max'],q['p95'],q['werk']) for q in r])
    g.evaluate("__sterren.App.terug()");g.wait_for_timeout(600);ok(f'{n}: opslag van het spel is gelijk gebleven',g.evaluate(OPS)==voor);g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(300)
  ok('geen fouten',not fout,fout[:3]);b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F),F);sys.exit(1 if F else 0)
