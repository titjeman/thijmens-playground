import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8216','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
OP="""([w,pk])=>{Smid.s.vl=9;Smid.s.leer=9;Smid.s.tk=100;Smid.s.sch={schild:pk,motor:2,ruim:2};const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(w=844,h=390):
   g=b.new_page(viewport={'width':w,'height':h});g.on('pageerror',lambda e:print('FOUT',str(e)[:300],(e.stack or '')[:400]));g.goto('http://localhost:8216/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");return g
  def op(g,w,pk):
   g.evaluate(OP,[w,pk]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.wait_for_timeout(800);g.evaluate("document.querySelector('#vkaart .vk button')?.click()");g.evaluate("Veld.v.komt=0")
  st=lambda g:g.evaluate("JSON.stringify([Smid.s.m,Smid.s.kr])")
  g=nieuw();op(g,'p:Mars',2);v0=st(g)
  g.evaluate("(()=>{const s=Veld.v;s.ruim={ijzer:3};Veld.pak({hematiet:3,opaal:2,grotkristal:2});s.duurt=412})()");g.evaluate("Veld.v.o2=.0001;Veld.v.flessen=0");g.wait_for_timeout(1500);g.screenshot(path='/tmp/u0.png');g.wait_for_timeout(3500);g.screenshot(path='/tmp/u1.png');print(v0,st(g))
  g.evaluate("document.querySelector('[data-u=basis]').click()");g.wait_for_timeout(5000);g.screenshot(path='/tmp/u2.png')
  op(g,'m:Europa',3);g.evaluate("(()=>{const s=Veld.v;Veld.pak({oceaanijs:4,grotkristal:3});s.ruim={ijs:2};s.mons={schub:1};s.duurt=913;s.x=0;s.z=5.5;s.ex.k=0})()");g.wait_for_timeout(700);v0=st(g);g.evaluate("document.getElementById('vterug').click()");g.wait_for_timeout(400);g.evaluate("document.querySelector('#vkaart .vk button').click()");g.wait_for_timeout(1500);g.screenshot(path='/tmp/u3.png');print(v0,st(g),g.evaluate("Eigen.mon('schub')"));g.close()
  g=nieuw();op(g,'m:Europa',3);g.evaluate("(()=>{const s=Veld.v;s.x=30;s.z=30;Veld.pak({oceaanijs:4});Expeditie.gepakt(s,s.ex)})()");g.wait_for_timeout(4200);g.screenshot(path='/tmp/u4.png')
  g.close();g=nieuw(390,844);op(g,'p:Mars',2);g.evaluate("Veld.pak({hematiet:3});Veld.dood('test')");g.wait_for_timeout(3000);g.screenshot(path='/tmp/u5.png');b.close()
finally:srv.kill()
from PIL import Image
o=Image.new('RGB',(1688,1170+0))
for i in range(5):o.paste(Image.open(f'/tmp/u{i}.png').convert('RGB'),(i%2*844,i//2*390))
o.paste(Image.open('/tmp/u5.png').convert('RGB').resize((180,390)),(844,780));o.paste(Image.open('ic/kristal.webp').convert('RGB'),(1100,800));o.save('/tmp/u.png')
