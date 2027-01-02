# De opening "Het gat": woorden, handelingen, tellen tot zelf lopen, overslaan, oude opslag, opnieuw spelen, en wat erna komt. Alles met echte tikken.
# python3 openingtest.py [app] [uitmap] [393x700]
import subprocess,time,sys,os,json,re
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/opening';W_,H_=map(int,(sys.argv[3] if len(sys.argv)>3 else '393x700').split('x'));os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8197','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
OUD={'m':{'ijzer':30,'ijs':20,'koolstof':12},'sch':{'schild':1},'geb':{'zon':1,'kas':1},'klaar':{},'vl':14,'leer':5,'les2':9,'bh':1,'bas':2,'rel':{'Moon':1,'Io':1}}
# elke tekst die in de opening echt te zien is, telt één keer mee
TEL="""()=>{window.__w=new Set;setInterval(()=>{const o=document.getElementById('opening');if(o.hidden)return;for(const e of o.querySelectorAll('button,#ozin,span,b,p'))if(!e.hidden&&e.offsetWidth&&e.textContent.trim())__w.add(e.textContent.trim())},100)}"""
ok=lambda n,v,x='':(print('ok  ' if v else 'MIS ',n,x,flush=True),v or F.append(n))
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(oud=None,taal='nl'):
   c=b.new_context(viewport={'width':W_,'height':H_},has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],(e.stack or '')[:300],flush=True)))
   g.add_init_script("if(!localStorage.getItem('sterren.smid')&&%s)localStorage.setItem('sterren.smid',JSON.stringify(%s));localStorage.setItem('sterren.taal','%s')"%('true' if oud else 'false',json.dumps(oud or {}),taal));g.goto('http://localhost:8197/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Hemel.gebeurtenis=()=>null");g.evaluate(TEL);return c,g
  def sh(g,n):
   g.screenshot(path=f'{U}/{n}.png')
   if g.evaluate("document.body.classList.contains('kantel')"): Image.open(f'{U}/{n}.png').rotate(90,expand=True).save(f'{U}/{n}.png')
  er=lambda g:g.wait_for_function("opening.classList.contains('er')&&!!Opening.v")
  basis=lambda g:g.wait_for_function("opening.hidden&&!document.getElementById('basis').hidden&&!!Basis.sc&&laad.hidden")
  # ---- de hele opening
  for taal in('nl','en'):
   c,g=nieuw(taal=taal);cd=c.new_cdp_session(g);T=lambda t,*q:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':q[0],'y':q[1]}] if q else []});hand=1;strook=[]
   g.wait_for_timeout(1500);g.tap('#metbasis');t0=time.time();g.wait_for_timeout(350);ok('meteen beeld, geen laadbalk',g.evaluate("!opening.hidden&&laad.hidden&&getComputedStyle(oplaat).backgroundImage.includes('opening.webp')"));er(g);laad=time.time()-t0;ok('je loopt zelf binnen tien tellen, laden meegeteld',laad<10,f'{laad:.1f} s op deze machine');g.wait_for_timeout(900)
   if taal=='nl': ok('de opslag is nog leeg',g.evaluate("!Smid.s.op1&&!Smid.s.vl"));ok('kaal scherm',g.evaluate("[...document.querySelectorAll('#opening button')].filter(e=>e.offsetWidth).map(e=>e.id).join()==='oover,opauze'"));sh(g,'a1_boven')
   ok('grote knoppen',g.evaluate("[...document.querySelectorAll('#opening button')].filter(e=>e.offsetWidth).every(e=>{const r=e.getBoundingClientRect();return r.width>=43.5&&r.height>=43.5})"))
   x,y=g.evaluate("(()=>{const r=ostok.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");duw=(lambda:(T('touchStart',x,y),T('touchMove',*((x+60,y) if g.evaluate("document.body.classList.contains('kantel')") else (x,y-60)))));k=lambda:g.evaluate("Opening.v.t")
   duw();hand+=1;g.wait_for_function("Opening.v.liep>5");T('touchEnd') if 0 else 0
   if taal=='nl': sh(g,'a2_lopen')
   g.wait_for_selector('#odoe:not([hidden])');T('touchEnd');s1=g.evaluate("Opening.v.k");g.wait_for_timeout(300)
   if taal=='nl': sh(g,'a3_rand')
   g.locator('#odoe').tap();hand+=1;g.wait_for_function("Opening.v.fase==='onder'");k0=g.evaluate("Opening.v.k");g.wait_for_timeout(900);duw();hand+=1
   for i,z in enumerate((12,30)):
    g.wait_for_function(f"Opening.v.z>{z}")
    if taal=='nl': sh(g,f'a4_tunnel{i}')
   g.wait_for_selector('#odoe:not([hidden])');T('touchEnd');s2=g.evaluate("Opening.v.k")-k0
   if taal=='nl': g.wait_for_timeout(300);sh(g,'a5_knoop')
   g.locator('#odoe').tap();hand+=1
   for i,q in enumerate((1.1,2.6,5)):
    g.wait_for_function(f"Opening.v.fase==='los'&&Opening.v.k>{q}")
    if taal=='nl': sh(g,f'a6_open{i}')
   g.wait_for_selector('#odoe:not([hidden])');s3=g.evaluate("Opening.v.k");g.locator('#odoe').tap();hand+=1;g.wait_for_function("Opening.v?.fase==='weg'&&Opening.v.k>1.2")
   if taal=='nl': sh(g,'a7_weg')
   w=g.evaluate("[...__w]");n=sum(len(re.findall(r'[^\W\d_]+',q)) for q in w);ok('hooguit 15 woorden, '+taal,n<=15,f'{n}: {w}');duur=s1+s2+s3+4;ok('hooguit 60 tellen spelen',duur<60,f'{duur:.0f} s speltijd (stap 1: {s1:.1f}, tunnel {s2:.1f}, knoop {s3:.1f})');print('     handelingen:',hand)
   basis(g);ok('de basis komt erna',True);ok('opgeslagen: knoop en eerste vlucht',g.evaluate("Smid.s.rel.Moon===1&&Smid.s.vl===1&&Smid.s.op1>0"));ok('de basis laadde zonder woorden',g.evaluate("laad.classList.contains('stil_')&&['ldnaam','ldtip','ldstap'].every(i=>getComputedStyle(document.getElementById(i)).visibility==='hidden')"))
   g.wait_for_function("SignaalBasis.bezig");g.wait_for_timeout(1800);sh(g,'b1_plein_'+taal);g.wait_for_function("!SignaalBasis.bezig");g.wait_for_timeout(1500);ok('daarna de werkplaats',g.evaluate("(Smid.s.les2|0)===0&&/werkplaats|workshop/.test(bdoel.innerText)&&!bdoel.hidden"),g.evaluate("bdoel.innerText"));ok('één knop onderin',g.evaluate("[...bbar.children].filter(e=>e.offsetWidth).length===1"));sh(g,'b2_kas_'+taal);ok('geen lege of onbekende tekst',g.evaluate("!/undefined|NaN|\\{[a-z]\\}/.test(document.getElementById('basis').innerText)&&![...(BT.mist||[])].length"),str(g.evaluate("[(document.getElementById('basis').innerText.match(/.{0,30}(undefined|NaN|\\{[a-z]\\}).{0,20}/)||[])[0],[...(BT.mist||[])]]")))
   if taal=='nl':
    g.reload();g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.tap('#metbasis');g.wait_for_function("!document.getElementById('basis').hidden||!opening.hidden");ok('de tweede keer geen opening',g.evaluate("opening.hidden"))
   c.close()
  # ---- overslaan, ook terwijl hij nog laadt
  c,g=nieuw();g.tap('#metbasis');g.wait_for_timeout(150);g.locator('#oover').tap();basis(g);ok('overslaan tijdens het laden',g.evaluate("Smid.s.op1>0&&Smid.s.rel.Moon===1&&!Opening.v"));g.wait_for_timeout(3000);ok('niets blijft hangen',g.evaluate("opening.hidden&&!Opening.v"));c.close()
  c,g=nieuw();g.tap('#metbasis');er(g);g.locator('#opauze').tap();ok('pauze',g.evaluate("!pauze.hidden"));t=g.evaluate("Opening.v.k");g.wait_for_timeout(900);ok('de tijd staat stil',g.evaluate("Opening.v.k")-t<.2);g.locator('#pauze [data-d=stop]').tap();basis(g);ok('stoppen gaat naar je basis',True);c.close()
  # ---- oude opslag: geen opening, wel opnieuw te spelen, en er verandert niets
  c,g=nieuw(OUD);g.tap('#metbasis');basis(g);ok('oude speler krijgt geen opening',g.evaluate("!Smid.s.op1&&opening.hidden"));g.locator('#bkaart button').first.tap();g.wait_for_function("SignaalBasis.bezig");ok('zijn vondsten zitten in het lied',g.evaluate("Signaal.aantal()===2&&Smid.s.sga===2"));g.wait_for_function("!SignaalBasis.bezig");g.wait_for_timeout(1200);ok('zijn volgende toon is die hij mist',g.evaluate("Signaal.volgende()==='Mars'"))
  g.evaluate("document.querySelector('#bkaart:not([hidden]) .vol')?.click()");g.wait_for_timeout(500);g.locator('#binstel').tap();g.wait_for_timeout(500);g.locator('#pauze [data-op]').scroll_into_view_if_needed();sh(g,'c1_instel');foto="JSON.stringify([Smid.s.vl,Smid.s.rel,Smid.s.m,Smid.s.geb,Smid.s.les2,Smid.s.kr,Smid.s.op1,Smid.s.erv,Smid.s.leer])";voor=g.evaluate(foto);g.locator('#pauze [data-op]').tap();er(g);g.wait_for_timeout(700);sh(g,'c2_opnieuw');ok('opening opnieuw',g.evaluate("Opening.her"));g.locator('#oover').tap();g.wait_for_function("opening.hidden&&!document.getElementById('basis').hidden");g.wait_for_timeout(1500);ok('je opslag is hetzelfde',g.evaluate(foto)==voor,voor[:90]);ok('je bent terug op je basis',g.evaluate("!document.getElementById('basis').hidden&&laad.hidden"));a=g.evaluate("SignaalBasis.plek&&BasisWereld.poppen.map(p=>p.x+p.z+p.rust).join()");g.wait_for_timeout(900);ok('en die leeft weer',g.evaluate("BasisWereld.poppen.map(p=>p.x+p.z+p.rust).join()")!=a);sh(g,'c3_terug');c.close()
  # ---- na de opening: Mars, de tweede toon en een spannende terugweg
  c,g=nieuw({'k2':1,'m':{'ijs':6,'zuurstof':6},'sch':{},'geb':{'kas':1},'klaar':{},'vl':1,'op1':2,'rel':{'Moon':1},'sga':1,'les2':2,'bh':1,'bas':2});g.tap('#metbasis');basis(g);g.wait_for_timeout(1500);ok('het handje wijst naar Op pad',g.evaluate("!bvinger.hidden"));g.locator('#bpad').tap();g.wait_for_function("!!Veld.v&&vwacht.hidden&&laad.hidden");g.wait_for_timeout(2200);ok('Mars, met een extra fles',g.evaluate("Veld.v.p.wereld==='Mars'&&Veld.v.ov.v.fles===1&&Veld.v.tocht==='ontdek'"));ok('geen kaart voor je neus',g.evaluate("vkaart.hidden"));ok('kale landing',g.evaluate("![vfoto,vhemel,vtmp,vtas_].some(e=>e.offsetWidth)"));sh(g,'d1_mars')
  ok('nog rust tot je er bent',g.evaluate("!(Veld.v.ex.fz>0)&&!Veld.v.dr.bits"))
  NA="(p,u,v)=>{const s=Veld.v,q=Draad.plek(p,u,v);s.x=q[0];s.z=q[1];s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=p.h+Math.PI}"
  g.evaluate("window.__vr=setInterval(()=>{const s=Veld.v;if(s&&!s.relik){s.vrede=9;s.schrik=null}},50)")
  for i in range(3):
   g.evaluate(f"(q=>({NA})(q,q.fu*.2,q.fv+1.7))(Veld.v.dr.V[{i}])");g.wait_for_function(f"Veld.v.dr.P.nu?.p===Veld.v.dr.V[{i}]",timeout=60000);g.evaluate(f"(d=>{{Marsproef.stop(Veld.v,d);Draad.raak(Veld.v,d,d.V[{i}])}})(Veld.v.dr)");g.wait_for_function(f"Veld.v.dr.bits>>{i}&1&&!Veld.v.dr.vl",timeout=60000) # wachten tot de toon bij de poort is; de proef zelf speelt proeftest.py
   if i==0:sh(g,'d2_toon');ok('de eerste toon wekt hem',g.evaluate("(Veld.v.ex.fz||0)>0||Veld.v.ex.v0-Veld.v.ex.k<6"))
  g.evaluate(f"({NA})(Veld.v.dr,0,12)");g.wait_for_function("Veld.v.dr.deur>=1",timeout=60000);g.evaluate(f"({NA})(Veld.v.dr,0,-3.2)");g.wait_for_function("!!Veld.v.bij&&!vdoe.hidden");g.wait_for_timeout(300);g.locator('#vdoe').tap(force=True);g.wait_for_function("Veld.v.relik==='Mars'");g.evaluate("clearInterval(__vr)");g.wait_for_timeout(1500);sh(g,'d3_kaart');g.wait_for_function("(Veld.v.ex.fz||0)>0");ok('de terugweg is spannend',True)
  # er loopt een jager rond: schrikt hij je net weg, dan loop je gewoon nog eens naar je lander
  for _ in range(8):
   g.evaluate("(()=>{const s=Veld.v;s.x=0;s.z=5;s.y=s.cy=s.H(0,5);s.schrik=0;s.weggeweest=true})()");g.wait_for_timeout(900)
   if g.evaluate("vdoe.hidden"):continue
   g.locator('#vdoe').tap(force=True);g.wait_for_timeout(500)
   if g.evaluate("(b=>b&&(b.click(),1))([...document.querySelectorAll('#vkaart .vk button')].find(b=>/Opstijgen/.test(b.textContent)))"):break
  g.wait_for_timeout(1500);g.locator('#vuit [data-u=basis]').tap();g.wait_for_function("SignaalBasis.bezig");ok('Mars klinkt mee',g.evaluate("Smid.s.rel.Mars===1&&Signaal.aantal()===2"));ok('daarna Mercurius',g.evaluate("Signaal.volgende()==='Mercury'"));c.close()
  # ---- het hele lied, met een volle opslag
  c,g=nieuw({**OUD,'rel':{},'sg':2,'sga':18});g.evaluate("for(const k of Signaal.LIED)Smid.s.rel[k]=1");g.tap('#metbasis');basis(g);g.locator('#bkaart button').first.tap();g.wait_for_function("SignaalBasis.m?.f===3");g.wait_for_function("SignaalBasis.m?.k>12");sh(g,'e1_einde');ok('waardig einde',g.evaluate("!bmoment.hidden&&Smid.s.sg===3"));g.wait_for_function("!SignaalBasis.bezig");g.wait_for_timeout(700);ok('het lied is af, en het heet verzonnen',g.evaluate("/af|complete/.test(bkaart.innerText)&&/verzonnen|made up/.test(bkaart.innerText)"));sh(g,'e2_lied');ok('elke combinatie zuiver: vaste ladder',g.evaluate("Signaal.LIED.every((_,i)=>{const n=Math.round(12*Math.log2(Signaal.hoogte(i)/130.81));return [0,2,4,7,9].includes(((n%12)+12)%12)})"));c.close();b.close()
finally: srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
