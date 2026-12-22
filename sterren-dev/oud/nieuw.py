import subprocess,time,json,sys,datetime
from playwright.sync_api import sync_playwright
from PIL import Image
deel=sys.argv[1] if len(sys.argv)>1 else 'a'
srv=subprocess.Popen(['python3','-m','http.server','8141','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
P='/home/claude/shots/n_';S=[]
ep=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000000')
def om(n,i,inc,mm,ra,ma,ecc=.0005): return dict(OBJECT_NAME=n,OBJECT_ID='1998-067A',EPOCH=ep,MEAN_MOTION=mm,ECCENTRICITY=ecc,INCLINATION=inc,RA_OF_ASC_NODE=ra,ARG_OF_PERICENTER=90,MEAN_ANOMALY=ma,EPHEMERIS_TYPE=0,CLASSIFICATION_TYPE='U',NORAD_CAT_ID=i,ELEMENT_SET_NO=999,REV_AT_EPOCH=1,BSTAR=.0001,MEAN_MOTION_DOT=.0001,MEAN_MOTION_DDOT=0)
OM=[om('ISS (ZARYA)',25544,51.63,15.49,120,10),om('CSS (TIANHE)',48274,41.47,15.6,40,100),om('HST',20580,28.47,15.2,200,30),om('SL-16 R/B',22285,71,14.15,300,200),om('COSMOS 1'  ,90001,74,14.2,10,50)]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.5,has_touch=True,is_mobile=True,timezone_id='Europe/Amsterdam',locale='nl-NL',service_workers='block')
  g=c.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.on('console',lambda m:print('C',m.type,m.text[:400]) if m.type in('error','warning') and 'GPU' not in m.text and 'ERR_' not in m.text and 'Service Worker' not in m.text else 0)
  g.route('**/celestrak.org/**',lambda r:r.fulfill(json=OM,headers={'Access-Control-Allow-Origin':'*'}))
  W=lambda t=600:g.wait_for_timeout(t)
  def sh(n): g.screenshot(path=P+n+'.png');S.append(n)
  g.goto('http://localhost:8141/');W(900);g.tap('#zonder');W(900)
  if deel=='a':
   g.tap('#menuknop');W(900);sh('menu');g.tap('[data-m=tour]');W(1800);sh('tour1');print('kop',g.inner_text('#tkop'),'|',g.inner_text('#ttekst')[:200]);
   for i in range(6):
    if g.is_hidden('#tour'): break
    g.tap('#tvolg');W(1500);print(g.inner_text('#tkop').replace('\n',' ') if g.is_visible('#tour') else 'dicht','|',g.inner_text('#ttekst')[:110] if g.is_visible('#tour') else '')
    if i==1: sh('tour3')
    if i==4: sh('tourklaar')
   print('na tour',g.inner_text('#tipkop'),g.evaluate('history.state'))
   g.tap('#menuknop');W(700);g.tap('[data-m=iss]');W(1500);sh('iss');print('iss',g.inner_text('#diep')[:400].replace('\n',' '))
   g.evaluate("document.querySelector('#info .sluit').click()");W(500)
   g.tap('#menuknop');W(700);t=time.time();g.tap('[data-m=kal]');W(900);sh('kal');print(g.inner_text('#kalin')[:3800])
   g.evaluate("document.querySelector('#kalender .sluit').click()");W(600);g.tap('#menuknop');W(600);g.tap('[data-m=tijd]');W(700);sh('tijd');g.fill('#tmd','2003-06-14');g.tap('#tmdag');W(1600);sh('geboorte');print(g.inner_text('#dkop'),g.inner_text('#dtekst'),g.inner_text('#tipkop'));g.tap('#dklaar');W(500)
   g.evaluate("tmeeuw.click()");W(1300);g.evaluate("ebalk.value=100;ebalk.oninput({target:ebalk})");W(600);sh('eeuw');print(g.inner_text('#etekst'));g.tap('#eklaar');W(400)
  if deel=='b':
   for i,o in enumerate((['p:Saturn','s:27989','d:M31'] if len(sys.argv)<3 else ['p:Mars','p:Sun'])):
    g.evaluate(f"__sterren.open(__sterren.obj['{o}'])");W(800)
    if i==0: sh('knop')
    g.evaluate("vlieg.click()");W(6000);r=g.evaluate("Reis.st.r.map(q=>q.n+' '+q.d.toExponential(2))");print(o,r)
    n=len(r)
    for k in ([0,.5,1,2,3,4,5,n-1] if i==0 and len(sys.argv)<3 else range(1,n) if len(sys.argv)>2 else [n-5,n-4,n-3,n-2,n-1]):
     g.evaluate(f"rbalk.value={k};rbalk.oninput({{target:rbalk}});rbalk.onchange()");W(2600);sh(f'r{i}_{k}')
    g.go_back();W(700);print('terug ->',g.inner_text('#tekst h2'),g.evaluate('document.body.className'));g.evaluate("document.querySelector('#info .sluit').click()");W(500)
  if deel=='c':
   for w in ['p:Moon','p:Jupiter','s:27989']:
    g.evaluate(f"__sterren.open(__sterren.obj['{w}'])");W(900);g.evaluate("document.querySelector('.loopt').click()");W(3500);sh('l_'+w[2:])
    if w=='p:Moon':
     g.evaluate("lspring.click()");W(1300);sh('l_sprong');W(4500);print('sprong',g.inner_text('#lkaart'))
     g.evaluate("lpijlen.firstChild.click()");W(400);g.evaluate("Loop.st.x=3;Loop.st.z=6");g.evaluate("lpijlen.firstChild.click()");W(1500);sh('l_apollo');g.evaluate("Loop.st.jy=1");W(2500);g.evaluate("Loop.st.jy=0");W(800);sh('l_dichtbij');print(g.inner_text('#lkaart'),g.inner_text('#lhud').replace('\n',' '));g.tap('#lvalp');W(1500);sh('l_val');W(7500)
    if w=='p:Jupiter':
     for v in (35,70,100): g.evaluate(f"lduik.value={v}");W(5200);print(v,g.inner_text('#lhud').replace('\n',' '),'|',g.inner_text('#lkaart').replace('\n',' '));sh(f'l_duik{v}')
    g.go_back();W(700);print('terug',g.is_hidden('#loop'),g.inner_text('#tekst h2'));g.evaluate("document.querySelector('#info .sluit').click()");W(500)
  b.close()
finally: srv.kill()
k=7;s=Image.new('RGB',(k*300,-(-len(S)//k)*600))
for i,n in enumerate(S): s.paste(Image.open(P+n+'.png').convert('RGB').resize((292,584)),(i%k*300,i//k*600))
s.save(P+'alles_'+deel+'.jpg',quality=88)
