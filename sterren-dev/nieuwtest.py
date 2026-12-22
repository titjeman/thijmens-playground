# Nieuwe speler met echte tikken: start, lopen met de duim, scannen, pakken, terug, opstijgen, basis, verbeteren, tunnel. python3 nieuwtest.py [app] [uitmap]
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/nieuw';os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8178','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.on('pageerror',lambda e:(F.append(1),print('FOUT',str(e)[:400])));W=g.wait_for_timeout
  def sh(n): g.screenshot(path=f'{U}/{n}.png');(Image.open(f'{U}/{n}.png').rotate(90,expand=True).save(f'{U}/{n}.png') if g.evaluate("document.body.classList.contains('kantel')") else 0)
  ok=lambda n,v:print(('ok  ' if v else 'MIS '),n) or (0 if v else F.append(1))
  g.goto('http://localhost:8178/');W(1200);g.tap('#metbasis');g.wait_for_function("!bwelkom.hidden",timeout=90000);ok('eerst je basis, met welkom',g.evaluate("!basis.hidden&&veld.hidden"));sh('0');g.tap('#bwelkom [data-w=uit]');g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);ok('naar buiten is de maan',g.evaluate("Veld.v.p.wereld==='Moon'||Veld.v.p.w==='Moon'||/maan|moon/i.test(Veld.v.p.n||'')"));W(900);ok('spel ligt horizontaal',g.evaluate("document.body.classList.contains('kantel')"));g.tap('#vkaart .vk button');W(900);sh('1')
  cd=c.new_cdp_session(g)
  # duim linksonder in het gekantelde beeld, naar voren duwen: in echte schermpunten
  x0,y0=g.evaluate("(()=>{const r=vstok.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()");a=g.evaluate("[Veld.v.x,Veld.v.z]");cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x0,'y':y0}]});cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x0+45,'y':y0}]});W(2500);j=g.evaluate("[Veld.v.jx,Veld.v.jy]");cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});e=g.evaluate("[Veld.v.x,Veld.v.z]");ok(f'duim omhoog is vooruit {j}',j[1]>.8 and abs(j[0])<.2);ok('gelopen',abs(a[0]-e[0])+abs(a[1]-e[1])>.5)
  g.tap('#vscan');W(2500);sh('2')
  g.evaluate("(()=>{const s=Veld.v,q=s.dk.find(q=>q.m=='maanbasalt');s.x=q.x+1.5;s.z=q.z+1.5})()");W(900);g.tap('#vdoe');W(900);sh('3');ok('opgepakt',g.evaluate("Veld.v.kg>0"));g.tap('#vkaart .vk button');W(400);g.tap('#vtas_');W(900);ok('rugzak open',g.evaluate("!vzak.hidden"));g.tap('#vzak [data-z=een]');W(300);ok('neergelegd',g.evaluate("Veld.v.dk.some(q=>q.gelegd)"));g.tap('#vzak [data-z=dicht]')
  # tunnel
  g.evaluate("(()=>{const s=Veld.v,q=s.dk.find(q=>q.s=='keus'&&q.q.tunnel);s.x=q.x;s.z=q.z+2.6})()");W(900);ok('tunnel op de maan',g.evaluate("!!Veld.v.bij"));g.tap('#vdoe');W(400);g.tap('#vkaart .vk button');W(3500);sh('4');ok('in de tunnel',g.evaluate("!!Veld.v.tun"));g.evaluate("(()=>{const s=Veld.v,q=s.dk.find(q=>q.s=='stof');s.x=q.x;s.z=q.z-1})()");W(800);g.tap('#vdoe');W(700);g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.evaluate("Veld.v.x=2000;Veld.v.z=2.6");W(900);g.tap('#vdoe');W(900);ok('weer boven',g.evaluate("!Veld.v.tun"))
  g.evaluate("Veld.v.x=0;Veld.v.z=14");W(700);g.evaluate("Veld.v.z=5");W(900);ok('veilig in de lander',g.evaluate("Object.keys(Veld.v.ruim).length>0"));g.tap('#vdoe');W(400);g.tap('#vkaart .vk button');W(700);sh('5');g.tap('#vuit [data-u=basis]');W(3500);sh('6');ok('op de basis',g.evaluate("!document.getElementById('basis').hidden"))
  g.evaluate("Basis.paneel('pad')");W(400);sh('7');print(g.evaluate("Plan.lijst.filter(p=>!p.gas&&!p.route&&!p.alarm&&!Smid.haalt(p)).length"),'plekken nog te ver voor de tank');g.evaluate("Plan.kies('Europa')");W(500);sh('7b');g.tap('#bplan [data-tab="1"]');W(200);g.tap('#bplan [data-plus=pil]');W(200);g.tap('#bplan [data-ga]');W(400);g.wait_for_function('!veld.hidden&&vwacht.hidden&&!!Veld.v&&Veld.v.p.wereld=="Europa"',timeout=60000);W(900);ok('meteen naar Europa',True);ok('niets op slot',g.evaluate("Smid.bekend().every(p=>Smid.vlucht(p)<=100)"));sh('8')
  ok('stem speelt',g.evaluate("Stem.reis('ceres')>5"));W(900);print('speelt nu:',g.evaluate("Stem.bezig()"));b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
