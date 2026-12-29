# De vlucht gaat rechtstreeks: geen tussenstops, geen keuzes, binnen een paar tellen bij het doel. Verder: het infoblad toont bij een foto alleen de foto,
# en rondkijken blijft werken als de telefoon het loslaten van een vinger niet doorgeeft. python3 reistest.py [app zonder beeld]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.abspath(__file__))+'/../sterren';P=8783;F=[]
def ok(n,w,x=''):print('ok  ' if w else 'MIS ',n,x,flush=True);w or F.append(n)
s=subprocess.Popen(['python3','-m','http.server',str(P),'-d',D],stderr=-3,stdout=-3);time.sleep(1)
OUD={'m':{'ijzer':60},'sch':{'schild':2,'motor':2,'warmte':2},'geb':{'zon':1,'silo':1},'nv':{'koepel':3},'klaar':{},'vl':12,'leer':5,'welkom':1,'les2':9,'kr':300,'nvl':9}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,service_workers='block',locale='nl-NL');g=c.new_page();g.set_default_timeout(120000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
  g.add_init_script("localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(OUD)));g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Opening.nodig=()=>false")
  for w in ['m:Callisto','p:Saturn','p:Pluto','p:Venus','d:M42','s:27989']:
   g.evaluate("w=>{const A=__sterren.App;A.reis(A.obj[w])}",w);g.wait_for_function("laad.hidden&&!reis.hidden&&!!Reis.st");t=time.time();r=g.evaluate("[Reis.st.r.length,Reis.st.r.some(q=>q.keus)]");ok(w+': vertrek en doel, verder niets',r==[2,False],r)
   k=g.evaluate("rknop.innerText");ok(w+': onderweg geen knoppen',not k.strip(),k)
   g.wait_for_function("rknop.innerText.trim().length>3&&Reis.st.s>.99",timeout=60000);d=time.time()-t;ok(w+f': aangekomen na {d:.1f} tellen',d<9)
   k=g.evaluate("rknop.innerText");ok(w+': geen andere route en geen direct',not any(x in k for x in ['Andere route','Direct','Vlieg verder','Stop hier']),k.replace('\n',' '));g.evaluate("__sterren.App.terug()");g.wait_for_timeout(900)
  g.evaluate("Avond.logboek()");g.wait_for_timeout(400);ok('logboek opent',len(g.evaluate("login.innerText"))>200);g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(500)
  for w in ['d:M42','d:M31']:g.evaluate("w=>__sterren.open(__sterren.obj[w])",w);g.wait_for_timeout(900);r=g.evaluate("[!foto.hidden,/Render/.test(info.innerText)]");ok(w+': alleen de echte foto',r==[True,False],r)
  g.evaluate("__sterren.App.sluit()");g.wait_for_timeout(600)
  g.evaluate("()=>{const A=__sterren.App,o=A.obj['m:Callisto'];Smid.s.tk=300;Tocht.kies('verzamel');A.veld(Smid.plek({n:o.naam,w:o.b,o}),{})}");g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.wait_for_timeout(800)
  r=g.evaluate("""()=>{const s=Veld.v,E=(t,id,x,y,pr)=>vcv.dispatchEvent(new PointerEvent(t,{pointerId:id,pointerType:'touch',isPrimary:pr,clientX:x,clientY:y,bubbles:true})),kijk=(id,pr)=>{E('pointerdown',id,200,700,pr);const y=s.yaw;E('pointermove',id,200,760,pr);return Math.abs(s.yaw-y)>.1};
   const a=kijk(5,true),b=kijk(6,true);/* 5 en 6 nooit losgelaten */E('pointerdown',7,200,150,true);E('pointermove',7,200,190,true);const j=Math.hypot(s.jx,s.jy)>.3,c=kijk(8,false),nog=Math.hypot(s.jx,s.jy)>.3;const d=kijk(9,true);return[a,b,j,c,nog,d,s.jx===0]}""");ok('kijken en lopen blijven werken na een gemiste vinger',all(r),r)
  ok('geen fouten in de bladzijde',not E,E[:3]);b.close()
finally:s.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
