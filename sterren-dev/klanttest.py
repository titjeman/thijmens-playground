# Loopt de 18 fouten uit de klantronde van 23 december 2026 na (game-design/rework/klant.md), met echte tikken, vegen en de echte terugknop.
# python3 klanttest.py [app] [uitmap] [alleen: 1,2,5]   De oude app (versie 49) moet hier op bijna alles zakken.
import subprocess,time,sys,os,json,traceback
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/klant';os.makedirs(U,exist_ok=True);AL=sys.argv[3].split(',') if len(sys.argv)>3 else None
srv=subprocess.Popen(['python3','-m','http.server','8231','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];N=0
VOL={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'zuurstof':20,'titaan':12,'goud':4},'sch':{'schild':2,'motor':2,'ruim':1},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':900,'bh':1,'bas':2,'les2':9,'welkom':1,'leer':9,'sp':{'plaat':8,'glas':6},'erv':27000,'nvl':17,'nvq':[],'nv':{'koepel':3,'silo':4},'hm':{'gv':20810,'gvk':'urs|2026'}}
PLEK={'lat':52.36,'lon':6.59,'naam':'Wierden','tz':'Europe/Amsterdam','bron':'gps'}
def ok(nr,n,v,x=''):
 global N;N+=1;print('ok  ' if v else 'MIS ',f'[{nr}]',n,'' if v else str(x)[:260],flush=True)
 if not v:F.append(nr)
with sync_playwright() as p:
 B=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 class S:
  # klok: uur van de dag op 23 december 2026 in Nederland
  def __init__(s,save=VOL,w=844,h=390,uur=14.33,extra=None):
   sv={**save,**(extra or {})} if save else None
   s.c=B.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=s.g=s.c.new_page();g.set_default_timeout(60000);s.fout=[];S.laatst=s;g.on('pageerror',lambda e:s.fout.append(str(e)[:200]))
   g.add_init_script("(()=>{const n=Date.now,o=%d-n(),D=Date;D.now=()=>n()+o;window.Date=class extends D{constructor(...a){a.length?super(...a):super(n()+o)}static now(){return n()+o}};localStorage.getItem('sterren.plek')||localStorage.setItem('sterren.plek',%s)})()"%(1797980400000+uur*36e5,json.dumps(json.dumps(PLEK))))
   if sv:g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(sv)))
   # de testcomputer haalt maar een paar beelden per tel; tijdens een landing tekenen we daarom niet, de spelklok loopt gewoon door
   g.route('**/veld.js*',lambda r:r.fulfill(body=open(D+'/veld.js').read().replace('ren.render(s.S,s.cam)','window.__zie&&ren.render(s.S,s.cam)'),content_type='text/javascript'))
   g.goto('http://localhost:8231/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate('Opening.nodig=()=>false;0');s.cd=s.c.new_cdp_session(g);s.w=g.wait_for_timeout;s.e=g.evaluate
  def t(s,x,y,i=0):s.cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':i}]});s.cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  def mid(s,q):return s.e("q=>{const e=typeof q==='string'?document.querySelector(q):q,r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",q)
  def tik(s,q,keer=1,ms=60):
   # een trage machine zet een scherm later neer: tik pas als de knop er echt staat
   s.g.wait_for_function("q=>{const e=typeof q==='string'?document.querySelector(q):q,r=e?.getBoundingClientRect();return!!r&&r.width>0&&r.height>0}",arg=q,timeout=30000);x,y=s.mid(q)
   for i in range(keer):
    if i:time.sleep(ms/1000)
    s.t(x,y)
  def veeg(s,a,b,n=8):
   s.cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':a[0],'y':a[1]}]})
   for i in range(1,n+1):s.cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':a[0]+(b[0]-a[0])*i/n,'y':a[1]+(b[1]-a[1])*i/n}]});s.w(30)
   s.cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  def basis(s):s.g.tap('#metbasis');s.g.wait_for_function("typeof Basis!=='undefined'&&!!Basis.sc&&laad.hidden");s.w(2600);return s
  def klaar(s):s.g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden&&!vkaart.hidden");s.w(500);return s
  def land(s,o,soort='expeditie'):s.e("([o,k])=>{Smid.s.tk=100;Smid.s.tkt=Date.now();const A=__sterren.App,q=A.obj[o];Tocht.kies(k);A.veld(Smid.plek(q.soort==='ster'?{n:q.naam.replace(/ \\(.*/,''),ster:q,o:q}:{n:q.naam,w:q.b,o:q}),{})}",[o,soort]);return s.klaar()
  def weg(s):s.tik('#vkaart .vk button');s.w(700);s.e("Veld.v.komt=0;if(Veld.v.ex)Veld.v.ex.klaarV=1;for(const j of Veld.v.ex?.J||[]){j.st='rust';j.t=1e9}")
  # wacht tot de knop bij je voeten zegt wat we verwachten, en tik er dan op
  def doe(s,w=''):
   try:s.g.wait_for_function("w=>{const k=vdoe;if(k.hidden||!new RegExp(w,'i').test(k.textContent)){window.__d=0;return false}window.__d=window.__d||performance.now();return performance.now()-__d>400}",arg=w,timeout=20000)
   except Exception:print('    knop is',s.e("[vdoe.hidden,vdoe.textContent]"),'verwacht',w)
   s.tik('#vdoe')
  def foto(s,n):s.e("window.__zie=1");s.w(700);s.g.screenshot(path=f'{U}/{n}.png');s.e("window.__zie=0")
  def dicht(s):
   if s.fout:ok('fout','geen fouten in de code',False,s.fout)
   s.c.close()
 def t1():
  for ms in(50,120):
   s=S().basis();tk=s.e("Smid.tank()");s.tik('#bpad',2,ms);s.w(3200);ok(1,f'dubbel op Op pad ({ms} ms): planscherm open, niet vertrokken',s.e("!bplan.hidden&&veld.hidden&&Smid.s.vl===9"),s.e("[bplan.hidden,veld.hidden,Smid.s.vl]"));s.foto(f'1_{ms}');s.dicht()
 def t2():
  s=S().basis();s.land('p:Mars');s.weg();s.e("Veld.v.x=0;Veld.v.z=60;Veld.pak({hematiet:3})");s.w(300);s.e("history.back()");s.w(700);ok(2,'terug vraagt of je wilt stoppen',s.e("!vkaart.hidden&&/toppen/.test(vkaart.innerText)"));s.foto('2');s.e("history.back()");s.w(900)
  ok(2,'nog een keer terug: kaart dicht, je loopt gewoon verder',s.e("!veld.hidden&&!!Veld.v&&!Veld.v.af&&vkaart.hidden&&Veld.v.kg>0"),s.e("[veld.hidden,vkaart.hidden]"))
  if s.e("!!Veld.v&&!Veld.v.af"):
   s.e("Veld.v.tas={};Veld.v.kg=0;if(vkaart.hidden)history.back()");s.w(700);s.tik('#vkaart .vk button');s.w(500);s.w(900);ok(2,'met een lege rugzak ver weg: stoppen brengt je meteen naar je basis',s.e("!Veld.v&&!basis.hidden"))
  s.dicht()
 def t3():
  s=S(save=None).basis();s.tik('#bpad');s.klaar();t0=100;s.weg();s.w(600);s.e("Veld.pak({maanbasalt:4})");s.w(300);s.g.reload();s.g.wait_for_selector('#start:not([hidden])');s.g.wait_for_function("typeof Meet!=='undefined'");s.e('Opening.nodig=()=>false;0');s.basis()
  ok(3,'na herladen: brandstof terug',s.e("Smid.tank()")>=99,s.e("Smid.tank()"));ok(3,'de eerste landing telt niet als gedaan',s.e("!(Smid.s.vl>0)"),s.e("Smid.s.vl"));ok(3,'niets van die tocht gehouden',not s.e("Smid.heb('ijzer')||Smid.ken('maanbasalt')"),s.e("Smid.s.m"));s.w(1500);ok(3,'de vinger wijst weer naar Op pad',s.e("!bvinger.hidden"));s.foto('3');s.tik('#bpad');s.klaar();ok(3,'en je doet de eerste landing opnieuw',s.e("Veld.v.tocht==='eerste'"),s.e("Veld.v.tocht"));s.dicht()
 def t4():
  for w,h in((844,390),(844,340),(667,375),(393,700)):
   s=S(w=w,h=h,extra={'nvl':12,'erv':7000,'nvq':[12],'nv':{'koepel':3,'silo':2}});s.basis();s.g.wait_for_function("!bkaart.hidden");s.w(900);q=s.e("()=>{const r=bkaart.querySelector('[data-ok]').getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.bottom-4);return[r.top,r.bottom,innerHeight,!!t?.closest('[data-ok]')]}");s.foto(f'4_{w}x{h}');ok(4,f'nieuw niveau op {w}x{h}: knop Verder helemaal in beeld',q[0]>=0 and q[1]<=q[2] and q[3],q);s.tik('#bkaart [data-ok]');s.w(700);ok(4,f'en hij werkt ({w}x{h})',s.e("Smid.s.nvq.length===0"));s.dicht()
 def t5():
  s=S().basis();s.tik('#bsierk',2,70);s.w(900);ok(5,'dubbel op Versieren: open en open gebleven',s.e("Basis.V.aan&&!bsier.hidden"));s.w(600)
  if not s.e("Basis.V.aan"):s.tik('#bsierk');s.w(700)
  s.e("Basis.pakVast('kei')||Basis.V.q||Basis.pakVast('bank')");s.w(600);s.tik('#bsier [data-s=zet]',2,70);s.w(700);ok(5,'dubbel op Neerzetten: neergezet, versieren blijft open',s.e("Basis.V.aan&&!Basis.V.q&&Mooi.staat().length===1"),s.e("[Basis.V.aan,Mooi.staat().length]"));s.dicht()
  s=S().basis();s.tik('#bterug',2,120);s.w(1800);ok(5,'dubbel op Naar de hemel: hemel, geen menu',s.e("document.getElementById('basis').hidden&&!document.querySelector('.vel.open')&&!document.querySelector('#menu.open')"),s.e("[...document.querySelectorAll('.vel.open')].map(e=>e.id)"));s.dicht()
  # en gewone snelle tikken worden niet trager
  s=S(extra={'nv':{'koepel':5,'silo':5},'sch':{'schild':2,'ruim':5}}).basis();s.e("Basis.paneel('pad')");s.w(700);s.tik('#bplan [data-tab="1"]');s.w(700);a=s.e("Uitrusting.vol()");x=s.mid('#bplan .pzi [data-plus]');[(s.t(*x),time.sleep(.09)) for _ in range(3)];s.w(500);ok('5b','drie snelle tikken op + tellen alle drie',s.e("Uitrusting.vol()")==a+3,[a,s.e("Uitrusting.vol()")]);s.dicht()
  s=S().basis();s.land('p:Moon');s.weg();s.w(500);x=s.mid('#vscan');s.t(*x);s.w(120);ok('5b','scannen reageert meteen',s.e("Veld.v.scan>0"));s.e("(()=>{const s=Veld.v;s.ken0.add('maanbasalt');Smid.s.min={maanbasalt:1};for(const q of s.dk)if(q.s==='stof')q.weg=true;for(let i=0;i<3;i++){const q=s.erts('maanbasalt',2,40+i*.8,30);q.ader=0}s.x=40.8;s.z=31.6;s.wx=s.wz=0})()");s.w(900);n=0
  for _ in range(3):
   if s.e("Veld.v.dk.some(q=>q.s==='stof'&&!q.weg)"):s.doe('pakken');s.w(260)
  s.w(600);ok('5b','drie vondsten achter elkaar pakken gaat in één tempo door',s.e("Veld.v.dk.filter(q=>q.s==='stof'&&!q.weg).length===0"),s.e("Veld.v.dk.filter(q=>q.s==='stof'&&!q.weg).length"));s.dicht()
 def t6():
  s=S().basis();s.land('p:Mars','ontdek');s.weg();s.e("Smid.s.min={...Smid.s.min,hematiet:1};Veld.v.ken0.add('hematiet');Veld.v.opd.klaar=1;Veld.v.x=0;Veld.v.z=4.5;Veld.v.wx=Veld.v.wz=0");s.w(700);a=s.e("Smid.s.erv");s.doe('vertrek');s.w(600);s.tik('#vkaart .vk button');s.w(1500);goed=s.e("Smid.s.erv")-a;bar=s.e("Niveau.balk().nodig");s.foto('6_goed');s.dicht()
  s=S().basis();s.land('s:27989');s.weg();a=s.e("Smid.s.erv");s.e("for(const i of Object.keys(Mineralen.lijst(Veld.v.p)))Veld.pak({[i]:1})");s.w(300);s.e("Veld.dood('test')");s.w(2500);dood=s.e("Smid.s.erv")-a;s.foto('6_dood');s.dicht()
  ok(6,f'missie gehaald ({goed}) geeft duidelijk meer dan alles kwijt ({dood})',goed>=2.5*dood,[goed,dood]);ok(6,f'op niveau 17 zie je de balk bewegen ({goed} van {bar})',goed>=.03*bar,[goed,bar])
 def t7():
  s=S(extra={'be0':1,'be':[{'w':'Europa','z':1,'v':{'zuurstof':3},'kr':20,'e':8},{'w':'Mars','z':1,'v':{'sla':3},'kr':20,'e':8},None]}).basis();nu=s.e("['Jupiter','Mars'].map(b=>{const q=Hemel.boven(__sterren.App.obj['p:'+b]);return[q.nu,q.kan]})");s.e("Basis.kies('bord')");s.w(800);t=s.e("[...document.querySelectorAll('#bdok .bs article')].map(e=>e.innerText)");s.foto('7')
  for i,b in enumerate(('Jupiter','Mars')):
   if nu[i][1] and not nu[i][0]:r=[x for x in t if ('Otto' if i==0 else 'Mila') in x][0];ok(7,f'{b} is overdag niet te zien: het bord toont de extra beloning',('25%' in r) and 'nu boven' not in r,r)
  # 8
  s.e("Basis.kies('');Basis.paneel('pad');Plan.kies('Mars')");s.w(900);t=s.e("bplan.innerText");s.foto('8');ok(8,'planscherm: vandaag dubbele buit, want straks boven je huis','Dubbele buit vandaag' in t and s.e("/Mars staat/.test(HemelScherm.dubReden(Smid.bekend().find(p=>p.wereld==='Mars')))"),t[:300]);ok(8,'en dat klopt met de regels',s.e("Smid.bekend().find(p=>p.wereld==='Mars').x2"));s.dicht()
 def t9():
  s=S().basis();ok(9,'vooraf niet bezocht',s.e("Hemel.stempels(__sterren.App.obj['p:Mars'])[1]")==0);s.land('p:Mars','ontdek');s.weg();s.e("Veld.v.x=0;Veld.v.z=4.5");s.w(700);s.doe('vertrek');s.w(600);s.tik('#vkaart .vk button');s.w(1200);s.tik('#vuit [data-u=basis]');s.w(2500);ok(9,'na een landing is Mars bezocht',s.e("Hemel.stempels(__sterren.App.obj['p:Mars'])[1]")==1);s.dicht()
 def t10():
  s=S(extra={'be0':1,'sp':{'kabel':9,'plaat':9,'glas':9}}).basis();mis=[]
  FOUT={'soep':'soep|soup','lamp':'lamp','sla':'groen|sla\\b|knapperig','taart':'taart|verjaardag|jarig','lens':'\\blens','filter':'filter|sokken'}
  for w in('Europa','Mars','Ceres','Io','Ganymedes','Pluto','Titan'):
   for k in('zuurstof','plaat','glas','kabel'):
    t=s.e("([w,k])=>{const u=[];for(let z=0;z<5;z++){Smid.s.be=[{w,z,v:{[k]:3},kr:20,e:8},...Array(6).fill(0).map(()=>({tot:Date.now()+1e6}))];Basis.kies('');Basis.kies('bord');u.push([...document.querySelectorAll('#bdok .bs article')].find(e=>!e.classList.contains('leeg_')).querySelector('.praat p').textContent)}return u}",[w,k])
    import re
    for x in t:
     for d,r in FOUT.items():
      if re.search(r,x,re.I) and not(k=='zuurstof' and d=='x'):mis.append((w,k,x))
  ok(10,'geen klant vraagt in woorden om iets anders dan op het bord staat',not mis,(len(mis),mis[:3]));s.foto('10');s.dicht()
 def t11():
  s=S().basis()
  for o in('p:Mars','p:Moon'):
   s.e("o=>__sterren.App.over(__sterren.App.obj[o])",o);s.w(1500);r=s.e("[...document.querySelectorAll('#keuze button')].map(b=>{const r=b.getBoundingClientRect();return[r.left,r.right,r.width,r.height]})");s.foto('11_'+o[2:]);ok(11,f'{o[2:]} vanuit het spel: beide knoppen heel, naast elkaar en in beeld',len(r)==2 and all(q[0]>=0 and q[1]<=393 and q[2]<260 and q[3]<70 for q in r),r);s.e("__sterren.App.sluit()");s.w(900)
  s.dicht()
 def t12():
  s=S().basis();g=lambda t:float(t.replace('−','-').replace('°','').replace('.','').strip())
  for o,n in(('s:27989','Betelgeuze'),('p:Mars','Mars')):
   s.land(o);k=g(s.e("document.querySelector('#vkaart .drie b').innerText"));s.foto('12_'+n);s.weg();s.w(3500);v=s.e("vtemp.textContent");sch=s.e("Veld.v.sch");ok(12,f'{n}: kaart ({k}) en thermometer ({v}) zijn het eens',abs(k-g(v))<25 or sch,[k,v]);s.e("Veld.v.x=0;Veld.v.z=4.5");s.w(700);s.doe('vertrek');s.w(500);s.tik('#vkaart .vk button');s.w(900);s.tik('#vuit [data-u=basis]');s.w(2200)
  t=s.e("Overleven.gevaren(Smid.bekend().find(p=>p.wereld==='Mars')).find(q=>q.i==='koud')?.w||'0'");import re;ok(12,f'Mars wordt nooit kouder dan het er echt kan zijn ({t})',g(re.search('[−\\-]?\\d+',t)[0])>=-153,t);s.dicht()
 def t13():
  s=S().basis();s.tik('#bsierk');s.w(900);s.e("document.querySelector('#bsier [data-soort=groen]')?.click()");s.w(500);s.tik('#bsier .sl button:not(:disabled)');s.w(1600);s.foto('13');r=s.e("()=>{const q=Basis.V.q;if(!q)return 0;const p=Basis.g.punt(q.x,.6,q.z),h=bsier.offsetLeft,a=Object.values(BasisWereld.PLAATS).some(k=>Math.abs(k[0]-q.x)<k[2]+.7&&q.z<k[1]+k[2]+.5&&q.z>k[1]-k[2]-k[3]*1.3);return[p[0],p[1],h,a]}");ok(13,'nieuwe versiering staat vrij en in beeld',r and 40<r[0]<r[2]-20 and 60<r[1]<370 and not r[3],r);s.dicht()
 def t14():
  s=S().basis();s.land('p:Moon','ontdek');s.weg();s.e("Veld.v.o2=.3;Veld.v.x=0;Veld.v.z=14");s.w(900);s.e("Veld.v.z=4.5");s.w(700);s.doe('vertrek');s.w(500);s.tik('#vkaart .vk button');s.w(900);s.tik('#vuit [data-u=basis]');s.w(2200);oud=s.e("vo2n.textContent");s.land('s:27989');t=s.e("document.querySelectorAll('#vkaart .drie b')[2].innerText");m=s.e("vo2n.textContent");s.foto('14');ok(14,f'er staat hoeveel minuten je hebt ({t})',any(c.isdigit() for c in t) or 'minuut' in t,t);s.weg();s.w(900);n=s.e("vo2n.textContent");sec=lambda x:int(x.split(':')[0])*60+int(x.split(':')[1]) if ':' in x else int(x.split()[0])*60
  ok(14,f'de meter onder de kaart ({m}) is die van deze tocht ({n})',abs(sec(m)-sec(n))<25,[oud,m,n]);s.dicht()
 def t15():
  s=S().basis();s.e("(()=>{const p=Smid.bekend().find(p=>p.wereld==='Mars');let v=9;while(Tocht.opdracht(p,v+1)!=='halen')v++;Smid.s.vl=v})()");s.land('p:Mars','ontdek');s.weg();s.e("(()=>{const s=Veld.v,q=s.opd.q;s.x=q.x+1;s.z=q.z})()");s.doe('oppakken');s.w(700);ok(15,'sonde op je schouder',s.e("Veld.v.ex.accu?.id==='capsule'"),s.e("vdoe.textContent"));s.e("Veld.v.x=0;Veld.v.z=4.5");s.w(900);t=s.e("vdoe.textContent");s.foto('15a');ok(15,f'de knop zegt wat hij doet ({t})','aden' in t,t);s.tik('#vdoe');s.w(900);s.doe('vertrek');s.w(700);t=s.e("vkaart.innerText");ok(15,'geen verwijt van een leeg ruim','nog leeg' not in t,t);s.tik('#vkaart .vk button');s.g.wait_for_function("!!document.querySelector('[data-u=verder]')",timeout=20000);s.w(1500);t=s.e("vuit.innerText");s.foto('15b');ok(15,'een geslaagde missie leest als geslaagd','lege rugzak' not in t and 'onde teruggehaald' in t,t[:200]);s.dicht()
  s=S().basis();s.land('p:Mars');s.weg();s.e("Veld.v.x=0;Veld.v.z=50;Veld.pak({hematiet:6});Veld.v.laatvallen(0,50);Veld.dood('test')");s.w(2500);t=s.e("[...document.querySelectorAll('#owk')].map(q=>q.innerText+[...q.querySelectorAll('img')].map(i=>i.alt)).join()");s.foto('15c');ok(15,'dood met spullen kwijt: dan staat er niet dat je niets had','was leeg' not in t and 'ematiet' in t,t[:260]);s.dicht()
 def t16():
  s=S();s.e("zonder.click()");s.w(900);s.e("document.querySelector('.vel.open')&&__sterren.App.sluit()");s.w(400);s.tik('#zoek');s.w(700);s.g.fill('#q','jupitr');s.w(400);s.g.press('#q','Enter');s.w(1200);s.foto('16');ok(16,'jupitr en Enter opent Jupiter',s.e("info.classList.contains('open')&&/Jupiter/.test(tekst.innerText)"));s.e("__sterren.App.sluit()");s.w(500);s.e("Plek.toon()");s.w(500);s.g.fill('#stadq','Enschede');s.w(400);s.g.press('#stadq','Enter');s.w(900);ok(16,'Enschede en Enter kiest Enschede',s.e("__sterren.plek.naam==='Enschede'&&!document.querySelector('.vel.open')"),s.e("__sterren.plek.naam"));s.dicht()
 def t17():
  for n,js in(('menu',"menuknop.click()"),('avond',"Avond.toon?.()??document.querySelector('#menu [data-m=avond]').click()"),('plek',"Plek.toon()"),('tour',"Tour.start()")):
   s=S(uur=21);s.e("zonder.click()");s.w(700);s.e("document.querySelector('.vel.open')&&__sterren.App.sluit()");s.w(400);s.e(js);s.w(900);s.e("__sterren.App.basis()");s.g.wait_for_function("!!Basis.sc&&laad.hidden");s.w(1500);s.tik('#bterug');s.w(1500);ok(17,f'basis geopend vanuit {n}: daarna een schone hemel',s.e("document.getElementById('basis').hidden&&!document.querySelector('.vel.open')&&tour.hidden"),s.e("[...document.querySelectorAll('.vel.open')].map(e=>e.id)"));s.foto('17_'+n)
   if n=='menu':s.e("menuknop.click()");s.w(500);s.e("history.back()");s.w(500);ok(17,'en de terugknop werkt daarna nog gewoon',s.e("!document.querySelector('.vel.open')&&location.hostname==='localhost'"))
   s.dicht()
 def t18():
  s=S(extra={'bed':[{'r':'lucht','b':1,'e':2}]*3}).basis();q=s.e("()=>{for(const b of document.querySelectorAll('#bmerk button')){const r=b.getBoundingClientRect();if(b.style.visibility!=='hidden'&&r.width&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('button')===b)return[r.left+r.width/2,r.top+r.height/2,b.dataset.k]}}");a=s.e("[Basis.C.dx,Basis.C.dz]");k=s.e("JSON.stringify([Smid.s.m,Basis.tab,Basis.gekozen])");s.veeg(q[:2],[q[0]-90,q[1]-60]);s.w(400);b=s.e("[Basis.C.dx,Basis.C.dz]");ok(18,f'schuiven vanaf een belletje ({q[2]}) schuift',abs(a[0]-b[0])+abs(a[1]-b[1])>2,[a,b]);ok(18,'en het belletje gaat dan niet af',s.e("JSON.stringify([Smid.s.m,Basis.tab,Basis.gekozen])")==k)
  for _ in range(6):s.veeg([600,120],[330,360]);s.w(120)
  s.w(1800);s.foto('18');z=s.e("!!window.bmid&&!bmid.hidden");ok(18,'buiten je basis komt er een knop terug',z)
  if z:s.tik('#bmid');s.w(1800);ok(18,'en die brengt je terug',s.e("bmid.hidden&&Math.abs(Basis.C.dx-6)<2"))
  s.dicht()
 # 19 t/m 25 en de saaie momenten, voor zover je ze kunt meten
 def t19():
  s=S(h=844).basis();s.e("Basis.paneel('winkel')");s.w(900);t=s.e("document.querySelector('#binh .prs,#binh [aria-label]').getAttribute('aria-label')||document.querySelector('#binh .prs [aria-label]').getAttribute('aria-label')");ok(19,'prijzen hebben namen',any(c.isalpha() for c in t),t);s.foto('19a');s.e("Basis.paneel('')");s.land('p:Mars');s.weg();s.e("window.__h=setInterval(()=>Veld.v&&Object.assign(Veld.v.ov,{ti:28,dosis:.4,lek:1,heel:.6,cond:.8}),16)");s.w(700);t=s.e("vst.innerText");s.foto('19b');s.e("clearInterval(__h)");ok(19,'de tekens tijdens een landing ook',all(x in t for x in('lijf','straling','pak','conditie')),t);s.dicht()
 def t21():
  s=S().basis();r=s.e("()=>{const t=Smid.taken()[0];const l=Smid.loon(t),a=Smid.s.erv;t.n=9;Smid.innen(0);return[l.kr||0,Smid.s.erv-a,Niveau.balk().nodig]}");ok(21,'dagdoel op niveau 17 levert zichtbaar iets op',r[0]>=50 and r[1]>=.015*r[2],r);s.dicht()
 def t22():
  s=S().basis();s.land('s:27989');n=s.e("Veld.v.dk.filter(q=>q.s==='stof'&&!q.glim2&&Mineralen.raar(q.m)>2).length");ok(22,f'epische vondsten bij Betelgeuze: {n}',n<=3,n);s.dicht();s=S().basis();s.land('p:Mars');n=s.e("Veld.v.dk.filter(q=>q.s==='stof'&&!q.glim2&&Mineralen.raar(q.m)>2).length");ok(22,f'epische vondsten op Mars: {n}',n<=1,n);s.dicht()
 def t23():
  s=S().basis()
  for k in('garage','antenne'):s.e("k=>Basis.kies(k)",k);s.w(800);s.foto('23_'+k);ok(23,f'{k} heeft iets te doen',s.e("!!bdok.querySelector('button.vol')"),s.e("bdok.innerText"))
  s.dicht()
 def t24():
  s=S(extra={'hm':{}},uur=18).basis();s.g.wait_for_function("!bkaart.hidden");s.w(500);t=s.e("bkaart.innerText");s.foto('24');ok(24,'de Ursiden bij bijna volle maan: dat staat erbij','maan' in t and 'vol' in t,t);s.t(20,20);s.w(700);s.e("Basis.paneel('hemel')");s.w(700);t2=s.e("binh.innerText");ok(24,'hetzelfde verhaal komt niet nog een keer','Tuttle' not in t2,t2[:200]);s.dicht()
 def t25():
  s=S(save=None);s.e("zonder.click()");s.w(900);s.e("document.querySelector('.vel.open')&&__sterren.App.sluit()");s.w(400);s.e("__sterren.open(__sterren.App.obj['m:Callisto'])");s.w(900);s.e("document.querySelector('#sta').scrollIntoView({block:'center'})");s.w(300);s.tik('#sta');s.g.wait_for_function('!!Staan.st&&Staan.st.t>0&&!document.querySelector("#staan.laadt")');ok(25,'rondlopen vanaf de kaart is geen landing: je staat op Callisto, zonder spel',s.e("!Veld.v&&stkop.parentNode.textContent.includes('Callisto')&&!(+Smid.s.vl>0)"),s.e('stkop.textContent'));s.e('__sterren.App.terug()');s.w(900);s.e("__sterren.App.landen(Smid.plek({n:'Callisto',w:'Callisto',o:__sterren.App.obj['m:Callisto']}),{})");s.klaar();s.foto('25');ok(25,'eerste landing ooit via Callisto: je begint op de maan met uitleg',s.e("Veld.v.p.wereld==='Moon'&&Veld.v.tocht==='eerste'"),s.e("Veld.v.p.naam"));s.dicht()
 def tb():
  s=S().basis();s.land('p:Mars','verzamel');s.weg();s.e("(()=>{const s=Veld.v;s.ken0.add('hematiet');Smid.s.min={hematiet:3};for(const q of s.dk)if(q.s==='stof')q.weg=true;s.x=30;s.z=30;s.yaw=.8;window.q1=s.erts('hematiet',2,33,33)})()");s.e("Veld.v.jx=0;Veld.v.jy=1");s.g.wait_for_function("q1.weg||Veld.v.x>44");s.e("Veld.v.jy=0");ok('c','klein bekend spul raap je in het voorbijgaan op, zonder kaart',s.e("q1.weg&&Veld.v.kg>0&&vkaart.hidden"))
  s.e("(()=>{const s=Veld.v;s.x=20;s.z=-30;s.wx=s.wz=0;window.q2=s.erts('hematiet',6,21.5,-30,{ader:1})})()");s.w(700);n=0
  while n<6 and not s.e("q2.weg"):s.tik('#vdoe');s.w(700);n+=1
  ok('c',f'een ader hak je los ({n} tikken)',n==3,n)
  s.e("(()=>{const s=Veld.v;s.tas={};s.kg=0;s.opd.klaar=1;s.zaad=0;Smid.s.vl=10;s.tw=null;s.twM=0;if(s.sg)s.sg.st=9;s.x=0;s.z=90;s.wx=s.wz=0})()");s.w(600);s.e("Veld.v.z=82");s.g.wait_for_function("!!Veld.v.tw");K="Veld.v.dk.some(q=>(q.inslag||q.glim)&&!q.weg)"
  try:s.g.wait_for_function(K,timeout=40000)
  except Exception:pass
  ok('a','op de terugweg gebeurt er iets',s.e(K));s.e("Veld.v.yaw=Math.PI;const q=Veld.v.dk.find(q=>q.inslag||q.glim);if(q){Veld.v.yaw=Math.atan2(q.x-Veld.v.x,q.z-Veld.v.z)}");s.foto('a');s.dicht()
 T={'1':t1,'2':t2,'3':t3,'4':t4,'5':t5,'6':t6,'7':t7,'9':t9,'10':t10,'11':t11,'12':t12,'13':t13,'14':t14,'15':t15,'16':t16,'17':t17,'18':t18,'19':t19,'21':t21,'22':t22,'23':t23,'24':t24,'25':t25,'c':tb}
 try:
  for k,f in T.items():
   if AL and k not in AL:continue
   # weer, jagers en vondsten zijn willekeurig. Een deel dat misgaat, speelt daarom één keer opnieuw; twee keer mis is een fout
   try:
    voor=len(F);f()
    if len(F)>voor:raise RuntimeError('eerste keer mis: '+str(F[voor:]))
    continue
   except Exception as e:print('     opnieuw:',k,str(e)[:160],flush=True)
   for c in list(B.contexts):c.close()
   del F[voor:]
   try:f()
   except Exception as e:
    ok(k,'deel liep vast',False,str(e)[:240])
    for c in list(B.contexts):
     try:c.pages[0].screenshot(path=f'{U}/vast_{k}.png');print('   ',S.laatst.fout[:3],c.pages[0].evaluate("[laad.hidden,laad.innerText.slice(0,80),!!Veld.v]"))
     except Exception as x:print('   ',str(x)[:120])
     c.close()
  B.close()
 finally:srv.kill()
print('KLAAR, controles:',N,'fouten:',len(F),'bij',sorted(set(map(str,F))));sys.exit(1 if F else 0)
