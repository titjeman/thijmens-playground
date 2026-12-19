import subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8147','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);S=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':375,'height':740},has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.on('console',lambda m:print('C',m.text[:300]) if 'basis' in m.text else 0);W=g.wait_for_timeout
  def sh(n): g.screenshot(path=f'/tmp/s_{n}.png');S.append(n)
  st=lambda:g.evaluate("JSON.stringify([document.body.className,reis.hidden,basis.hidden,mijn.hidden,[...document.querySelectorAll('.vel.open')].map(e=>e.id).join(),history.state])")
  g.goto('http://localhost:8147/');W(900);g.tap('#zonder');W(500);g.tap('[data-t=avond]');W(500);g.tap('[data-a=basis]');W(2500);sh('basis0');print(st());g.go_back();W(500);print('terug',st())
  g.evaluate("App=__sterren.App;App.reis(__sterren.obj['p:Mars'],{})");W(4000);g.evaluate("(()=>{const a=Reis.st.r.find(q=>q.keus);if(a)delete a.keus;const L=Reis.st.r.length-1;Reis.st.s=L;Reis.st.rijdt=false;rbalk.value=L;rbalk.oninput({target:rbalk});rbalk.onchange()})()");W(1800);sh('knop');print('knoppen',g.inner_text('#rknop').replace('\n',' / '))
  g.tap('.buit');W(400);bx=g.query_selector('#mhoud').bounding_box();g.mouse.move(bx['x']+40,bx['y']+30);g.mouse.down();W(2600);sh('laden');print('laden',g.evaluate("[Smid.g.lad,Smid.g.hit]"));g.evaluate("Smid.g.st=.9");W(700);sh('barst');g.mouse.up();W(1500);g.tap('#mweg');W(400);sh('binnen');print(g.inner_text('#muit'));g.tap('#mklaar');W(300);print('na',st(),g.inner_text('#rknop').replace('\n',' / '))
  g.evaluate("Smid.mijn({n:'Spica',ster:__sterren.obj['s:65474'],o:__sterren.obj['s:65474']},()=>{});Smid.g.vast=true;Smid.g.hit=.97");W(900);sh('heet');print(g.inner_text('#muit'));g.go_back();W(500);print('terug uit buit',st());g.go_back();W(600);print('reis dicht',st())
  g.evaluate("App.reis(Smid.alarmDoel({...Smid.ALARM[0],i:0,w:1}),{})");W(4000);g.evaluate("(()=>{const a=Reis.st.r.find(q=>q.keus);if(a)delete a.keus;const L=Reis.st.r.length-1;Reis.st.s=L;Reis.st.rijdt=false;rbalk.value=L;rbalk.oninput({target:rbalk});rbalk.onchange()})()");W(1800);sh('kilo');g.go_back();W(600)
  g.evaluate("for(const k in Smid.STOF)Smid.geef(k,200);App.basis('schip')");W(2500);sh('schip')
  for k in ['schild','ruim','motor','boor']:
   for i in range(3): g.evaluate(f"document.querySelector('[data-s={k}]')?.click()")
  g.evaluate("document.querySelector('[data-t=bouw]').click()")
  for k in ['zon','kas','haven','smelter','telescoop','antenne','museum']: g.evaluate(f"document.querySelector('[data-b={k}]')?.click()");W(150)
  W(2500);sh('vol');g.evaluate("document.querySelector('[data-t=sonde]').click();document.querySelector('[data-v=gordel]').click()");W(400);sh('sonde');g.evaluate("Smid.s.sonde.t=1;document.querySelector('[data-t=sonde]').click()");g.tap('[data-h]');W(900);sh('uitgeladen');print(g.evaluate("JSON.stringify([Smid.s.sch,Object.keys(Smid.s.geb),Smid.ladingen()])"))
  print('soorten',g.evaluate("JSON.stringify(Avond.log&&(()=>{const u={};for(const s of App.sterren)if(s.eigen){const k=Smid.sterSoort(s);(u[k]??=[]).push(s.naam)}return Object.fromEntries(Object.entries(u).map(([k,l])=>[k,l.length+': '+l.slice(0,9).join(', ')]))})())"))
  print('alarm',g.evaluate("JSON.stringify(Array.from({length:21},(_,i)=>Smid.alarm(Avond.dag()+i)?.n||'-'))"))
  b.close()
finally: srv.kill()
k=6;u=Image.new('RGB',(k*300,((len(S)+k-1)//k)*592))
for i,n in enumerate(S):u.paste(Image.open(f'/tmp/s_{n}.png').resize((296,584)),((i%k)*300,(i//k)*592))
u.save('/home/claude/shots/smid.jpg',quality=88)
