import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8145','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nw(klok=None):
   c=b.new_context(viewport={'width':360,'height':640},has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]))
   if klok:g.clock.install(time=klok)
   g.goto('http://localhost:8145/');(g.clock.run_for(1200) if klok else g.wait_for_timeout(1000));return g
  for d in ['2026-12-20T07:00:00Z','2026-12-20T16:00:00Z','2026-12-20T21:00:00Z','2026-12-21T00:30:00Z','2026-12-21T03:30:00Z','2026-12-24T09:00:00Z','2027-06-20T19:00:00Z','2027-03-03T18:00:00Z','2027-09-10T10:00:00Z']:
   g=nw(d);g.evaluate("document.querySelector('#zonder').click()");g.evaluate("document.querySelector('[data-t=avond]').click()");g.clock.run_for(300);print(d,'|',' | '.join(g.evaluate("[...document.querySelectorAll('#avin article')].map(a=>a.querySelector('h3').innerText+': '+a.querySelector('p').innerText)")));g.context.close()
  g=nw()
  print(g.evaluate("""async()=>{const A=__sterren.App,N=60,per=Array(N).fill(0),ont=Array(N).fill(0),nul=Array(N).fill(0),tot=Array(N).fill(0),G=40;let halt=0;for(let u=0;u<G;u++){for(const k in Avond.log.g)delete Avond.log.g[k];for(let a=0;a<N;a++){const o=Avond.bestemming(Avond.dag()+a+u*3),r=Reis.route(o,A);let n=0,m=0;for(let q of r){if(q.keus)q=q.keus.find(k=>k.id[0]=='o'&&!Avond.heeft(k.id))||q.keus[0];const id=q.id||(q.o&&'w:'+q.o.id);if(id&&!Avond.heeft(id)){Avond.log.g[id]=1;n++;if(q.id)m++}}per[a]+=n;ont[a]+=m;if(!m)nul[a]++;tot[a]+=Object.keys(Avond.log.g).filter(i=>i[0]=='o').length;halt+=r.length}}for(const k in Avond.log.g)delete Avond.log.g[k];return 'haltes '+(halt/G/N).toFixed(1)+'\\n'+[1,2,3,5,7,10,14,20,30,45,60].map(i=>`avond ${i}: nieuw ${(per[i-1]/G).toFixed(1)}, ontmoeting/weetje ${(ont[i-1]/G).toFixed(1)}, zonder iets nieuws ${Math.round(nul[i-1]/G*100)}%, ontdekt ${(tot[i-1]/G).toFixed(0)}/51`).join('\\n')}"""))
  W=g.wait_for_timeout;g.tap('#zonder');W(500);g.tap('[data-t=avond]');W(600);g.screenshot(path='/home/claude/shots/w1.png');g.tap('[data-a=reis]');W(4500)
  st=lambda:g.evaluate("JSON.stringify([document.body.className,document.querySelector('#reis').hidden,Reis.st&&+Reis.st.s.toFixed(2),[...document.querySelectorAll('.vel.open')].map(e=>e.id).join(),history.state])")
  i=g.evaluate("Reis.st.r.findIndex((q,i)=>i&&q.o)");print('halte met uitleg',i)
  g.evaluate("i=>{const a=Reis.st.r.find(q=>q.keus);if(a){delete a.keus};Reis.st.s=i;rbalk.value=i;rbalk.oninput({target:rbalk});rbalk.onchange()}",i);W(1500);g.screenshot(path='/home/claude/shots/w2.png');print(st());g.tap('[data-k=info]');W(1500);print('uitleg',st());g.screenshot(path='/home/claude/shots/w3.png');g.go_back();W(900);print('terug',st());g.tap('[data-k=info]');W(900);g.evaluate("document.querySelector('#info .sluit').click()");W(900);print('kruis',st());g.screenshot(path='/home/claude/shots/w4.png');g.go_back();W(900);print('reis dicht',st());g.go_back();W(600);print('alles dicht',st())
  g.evaluate("localStorage['sterren.log']='{\"g\":null,\"av\":{},\"oud\":null,\"bez\":null,\"zoek\":5}'");g.reload();W(900);g.tap('#metreis');W(3000);print('kapot log',st())
  b.close()
finally: srv.kill()
