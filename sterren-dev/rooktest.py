# Rooktest: alle schermen horizontaal op een telefoon, geen fouten, oude opslag blijft werken.
# python3 rooktest.py [map van de app] [uitvoermap]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/rook';os.makedirs(U,exist_ok=True)
WERELDEN=sys.argv[3].split(',') if len(sys.argv)>3 else ['p:Moon','p:Mars','m:Io','m:Europa','m:Titan','p:Venus','p:Mercury','m:Callisto','m:Ganymede','p:Pluto','s:21421','s:65474','s:91262','x:bennu','x:enceladus','x:ceres']
OUD={'m':{'ijzer':30,'ijs':20,'koolstof':12},'sch':{'schild':1},'geb':{'zon':1,'garage':1},'klaar':{},'spoor':2,'begonnen':20400,'dag':20400,'op':2}
srv=subprocess.Popen(['python3','-m','http.server','8175','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',service_workers='block');g=c.new_page()
  g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:700])));g.on('console',lambda m:(print('C',m.text[:400]),F.append(m.text)) if m.type in('error','warning') and not any(k in m.text for k in('GPU','ERR_','GL Driver','CelesTrak','ISS','Failed to load','Service','deprecated','ScriptProcessor')) else 0);W=g.wait_for_timeout
  # beeld draaien zodat je het ziet zoals de speler met gekantelde telefoon
  def sh(n):
   g.screenshot(path=f'{U}/{n}.png')
   from PIL import Image
   if g.evaluate("document.body.classList.contains('kantel')"): Image.open(f'{U}/{n}.png').rotate(90,expand=True).save(f'{U}/{n}.png')
  g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(OUD)))
  g.goto('http://localhost:8175/');W(1200);sh('00start');g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");W(700);sh('01hemel')
  assert g.evaluate("Smid.heb('ijzer')")==30,'oude opslag kwijt'
  g.evaluate("basisknop.click()");W(3500);sh('02pad')
  for t in['pad','silo','taak','schip','sonde','verz']:
   g.evaluate(f"Basis.paneel('{t}')");W(500);sh('03'+t)
  for i,w in enumerate(WERELDEN):
   g.evaluate("Smid.s.tk=100;Smid.s.sch.motor=3")
   g.evaluate("""w=>{const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});A.veld(p,{})}""",w)
   g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);W(1500);n=f'1{i:02d}'+w.replace(':','_')
   if i<2: sh(n+'_kaart')
   g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.kwal=1;Veld.v.komt=0");W(300)
   # kijk naar de dichtstbijzijnde vondst
   g.evaluate("""(()=>{const s=Veld.v;for(const q of s.dk)q.zicht=q.zicht||q.s=='stof';const q=s.dk.filter(q=>q.s=='stof'&&!q.hoog).sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z))[0],a=Math.atan2(q.x-s.x,q.z-s.z);s.x=q.x-Math.sin(a)*2.8-Math.cos(a)*.9;s.z=q.z-Math.cos(a)*2.8+Math.sin(a)*.9;s.yaw=a;s.draai=a;s.y=s.H(s.x,s.z)})()""");W(1600);sh(n)
   if i==0:
    g.evaluate("vdoe.click()");W(1200);sh('2vondst');g.evaluate("document.querySelector('#vkaart .vk button')?.click()");W(300);g.evaluate("for(const k of['ilmeniet','maanijs','oranjeglas'])Veld.v.tas[k]=2;Veld.v.kg=8;vtas_.click()");W(1500);sh('2rugzak');g.evaluate("document.querySelector('#vzak [data-z=een]').click()");W(300);assert g.evaluate("Object.values(Veld.v.tas).reduce((a,b)=>a+b)")>0;g.evaluate("document.querySelector('#vzak [data-z=dicht]').click()");W(300)
    g.evaluate("Veld.v.x=0;Veld.v.z=5");g.wait_for_function("Veld.v.bij==='lander'");g.evaluate("vdoe.click()");g.wait_for_function("!vkaart.hidden&&/valproef/.test(vkaart.textContent)");W(300);sh('2lander');g.evaluate("[...document.querySelectorAll('#vkaart .vk button')].find(b=>/valproef/.test(b.textContent)).click()");W(1500);sh('2val');g.wait_for_function("!vkaart.hidden&&/Hamer/.test(vkaart.innerText)",timeout=60000);W(300);sh('2valuit');g.evaluate("document.querySelector('#vkaart .vk button').click()");W(300);assert g.evaluate("!Veld.v.af&&vkaart.hidden"),'na de valproef sta je niet meer buiten'
   for q in['wezen']:
    r=g.evaluate("""q=>{const s=Veld.v,l=s.dk.filter(d=>d.s==q);const d=l.at(-1);if(!d)return 0;const a=Math.atan2(d.x-s.x,d.z-s.z);const r=d.ver?14:5;s.x=d.x-Math.sin(a)*r;s.z=d.z-Math.cos(a)*r;s.yaw=s.draai=a;s.y=s.H(s.x,s.z);return d.id}""",q)
    if r: W(1500);sh(n+'_wezen')
   # wijds
   g.evaluate("Veld.v.x=18;Veld.v.z=14;Veld.v.yaw=2.2;Veld.v.pit=.12");W(1200);sh(n+'_wijd')
   g.evaluate("(()=>{Veld.v.tas={};Veld.v.kg=0;Veld.v.x=0;Veld.v.z=6})()");g.evaluate("vterug.click();document.querySelector('[data-d=stop]')?.click()");W(200);g.evaluate("document.querySelector('#vkaart .vk button').click()");W(400)
   # op een gevaarlijke wereld draaien eerst de motoren warm: laat die klok hier aflopen, zoals een speler die het uithoudt
   if g.evaluate("!!Veld.v?.ex?.vertrek"):g.evaluate("Veld.v.ex.vertrek=1");g.wait_for_function("!!Veld.v?.ex?.klaarV",timeout=60000);g.evaluate("Veld.v.x=0;Veld.v.z=6;Veld.v.o2=1;vterug.click();document.querySelector('[data-d=stop]')?.click()");W(300);g.evaluate("document.querySelector('#vkaart .vk button').click()");W(500)
   if i==0: sh('2uit')
   # eerst het opstijgen, dan pas de uitslag
   g.wait_for_function("!vuit.hidden&&!!document.querySelector('[data-u=verder]')",timeout=60000);g.evaluate("document.querySelector('[data-u=verder]').click()");W(700);assert g.evaluate("veld.hidden"),w+' sluit niet'
  g.evaluate("__sterren.App.terug()");W(800);sh("30terug");print('klassen',g.evaluate("document.body.className"))
  g.evaluate("document.getElementById('zoek').click()");W(500);sh('31zoek')
  for k in['gat','soort','planeet','stelsel']:
   g.evaluate(f"document.querySelector('#kats [data-k={k}]').click()");W(400);sh('32'+k)
  for o in['CygX1','s-gelereus','Vela','HD189733','M57','M51','s-wittester']:
   g.evaluate(f"__sterren.open(__sterren.App.obj['d:{o}'])");W(2200);sh('33'+o)
  g.evaluate("info.scrollTop=500");W(300);sh('34tekst')
  g.evaluate("vlieg.click()");W(4000);sh('40reis');g.evaluate("document.querySelector('[data-k=direct]')?.click()");W(6500);sh('41aan')
  g.evaluate("__sterren.App.terug()");W(700)
  for o in['CygX1','Trappist','Vela']:
   g.evaluate(f"__sterren.App.reis(__sterren.App.obj['d:{o}'],{{}})");W(3500);W(7500);sh('42'+o);g.evaluate("__sterren.App.terug()");W(700)
  b.close()
finally: srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
