import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8143','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
S=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':375,'height':740},has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.on('console',lambda m:print('C',m.text[:300]) if m.type in('error','warning') and not any(k in m.text for k in('GPU','ERR_','CelesTrak','ISS')) else 0)
  W=g.wait_for_timeout
  def sh(n): g.screenshot(path=f'/home/claude/shots/v_{n}.png');S.append(n)
  g.goto('http://localhost:8143/');W(900);sh('start');g.tap('#zonder');W(700);g.tap('[data-t=avond]');W(900);sh('avond');print(g.inner_text('#avin'));g.evaluate("avond.scrollTop=900");W(200);sh('avond2')
  g.tap('[data-a=reis]');W(5000);
  r="Reis.st.r.map(q=>(q.keus?'['+q.keus.map(k=>k.n).join(' | ')+']':q.n))"
  print(g.evaluate(r));n=0;t0=time.time()
  while time.time()-t0<230 and not g.evaluate("!!Reis.st&&Reis.st.s>=Reis.st.r.length-1.01"):
   W(1200)
   if g.query_selector('.keus'): sh('splits');g.tap('.keus');print('gekozen',g.evaluate(r))
   elif g.evaluate("Reis.st.snel")==1: g.evaluate("Reis.st.snel=4")
   if n<2 and g.query_selector('.nw'): sh('nieuw'+str(n));n+=1
  W(1500);sh('eind');print(g.inner_text('#rkaart'));g.go_back();W(900);sh('na');print(g.inner_text('#avin')[:200],g.evaluate('JSON.stringify(Avond.log)'))
  g.evaluate("avond.scrollTop=2000");W(200);g.tap('[data-a=log]');W(700);sh('log');g.evaluate("logboek.scrollTop=620");W(300);sh('log2')
  g.go_back();W(500);print('dicht',g.evaluate("[...document.querySelectorAll('.vel.open')].map(e=>e.id).join()"))
  print(g.evaluate("""(()=>{const u=[];for(let d=0;d<30;d++)u.push(Avond.bestemming(Avond.dag()+d).naam);return u.join(', ')})()"""))
  print(g.evaluate("""(()=>{const u={};for(const i of ['p:Moon','p:Mars','p:Sun','m:Titan','s:27989','s:37279','d:M31','p:Pluto']){const z=new Set;let len=[];for(let k=0;k<40;k++){const r=Reis.route(__sterren.obj[i],__sterren.App);len.push(r.length);z.add(r.map(q=>q.n).join('>'));r.forEach((q,j)=>{if(j&&!(q.d>=r[j-1].d))u['volg'+i]=q.n;if(!isFinite(q.d)||/undefined|NaN/.test(q.t+q.n))u['fout'+i]=q.n+q.t})}u[i]=z.size+' verschillend van 40, stops '+Math.min(...len)+'-'+Math.max(...len)+', splitsing '+Array.from({length:40},()=>Reis.route(__sterren.obj[i],__sterren.App).some(q=>q.keus)).filter(Boolean).length}return JSON.stringify(u,null,1)})()"""))
  g.reload();W(1000);sh('start2')
  g.evaluate("document.querySelector('#metreis').click()");W(4000);sh('direct');g.go_back();W(600);print('terug',g.url,g.evaluate('document.body.className'))
  b.close()
finally: srv.kill()
ims=[Image.open(f'/home/claude/shots/v_{n}.png').resize((300,592)) for n in S];k=7;h=(len(ims)+k-1)//k;u=Image.new('RGB',(k*306,h*600))
for i,m in enumerate(ims):u.paste(m,((i%k)*306,(i//k)*600))
u.save('/home/claude/shots/v_alles.jpg',quality=88)
