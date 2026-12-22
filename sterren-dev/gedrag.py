import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8131','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL')
  g=c.new_page();g.on('pageerror',lambda e:print('ERR',e));g.add_init_script("localStorage.setItem('sterren.gevraagd','1')");g.goto('http://localhost:8131/');g.wait_for_timeout(600);g.tap('#zonder');g.wait_for_timeout(500)
  op="[...document.querySelectorAll('.vel.open')].map(e=>e.id).join()";W=lambda t=600:g.wait_for_timeout(t)
  print('tips direct:',g.inner_text('#tipkop'),'|',g.inner_text('#tips').replace('\n',' ')[:80])
  g.tap('#zoek');W();g.go_back();W();print('lijst terug ->',g.evaluate(op)or'dicht',g.url)
  g.tap('#zoek');W();g.fill('#q','io');W(200);print('io:',g.inner_text('#rijen').replace('\n',' ')[:60]);g.tap('#rijen button');W(900);print('open',g.evaluate(op),g.inner_text('#tekst h2'));g.go_back();W();print('terug ->',g.evaluate(op)or'dicht')
  g.evaluate("__sterren.open(__sterren.obj['b:Ori'])");W();g.evaluate("document.querySelector('.lijstje button').click()");W();g.tap('#terug');W();print('pijl ->',g.inner_text('#tekst h2'));g.tap('#info .sluit');W();print('x ->',g.evaluate(op)or'dicht',g.evaluate('history.state'));
  for i in ['m:Titan','p:Pluto','s:65477','p:Jupiter']:
   g.evaluate(f"__sterren.naar(__sterren.obj['{i}'])");W(2300);print(i,'->',g.inner_text('#vang').replace('\n',' | '))
  g.evaluate("zetTijd(6)") if False else None
  g.tap('#menuknop');W();g.tap('[data-m=inst]');W();g.evaluate("oTijd.value=6;oTijd.oninput({target:oTijd})");g.evaluate("document.querySelector('#opties .sluit').click()");W();print(g.inner_text('#tipkop').replace('\n',' '));g.tap('#tipkop button');W(300);print(g.inner_text('#tipkop'))
  for q in ['zwarte gat','grotebeer','noorderster','aarde']:
   g.evaluate("zoek.click()");W(400);g.fill('#q',q);W(150);print(q,'->',g.inner_text('#rijen').replace('\n',' ')[:60]);g.evaluate("document.querySelector('#lijst .sluit').click()");W(400)
  for i in ['b:Ant','b:Men','m:Earth','m:Io']:
   g.evaluate(f"__sterren.open(__sterren.obj['{i}'])");W(500);print(i,g.evaluate("[...document.querySelectorAll('#diep h3')].map(e=>e.textContent).join(' / ')"));g.evaluate("document.querySelector('#info .sluit').click()");W(400)
  print('stem:',g.evaluate("""()=>{const l=[];window.speechSynthesis.getVoices=()=>[{lang:'nl-NL'}];window.SpeechSynthesisUtterance=function(t){this.t=t};speechSynthesis.speak=u=>l.push(u.t);__sterren.open(__sterren.obj['p:Saturn']);lees.click();return l.slice(0,9)}"""))
  b.close()
finally: srv.kill()
