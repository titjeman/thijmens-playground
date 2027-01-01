# Proefjes van begin tot eind, met een versnelde klok: nemen met je handen, een dag onderzoek met het spel dicht, de uitslag, en wat je er daarna op die wereld kunt. Ook oude en kapotte opslag, nl en en, drie maten.
# python3 monstertest.py <app> [uitmap] ["Moon Mars"]
import subprocess,time,sys,shutil,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1];UIT=sys.argv[2] if len(sys.argv)>2 else '';PORT=8500+os.getpid()%90;K=f'/tmp/mo{PORT}';shutil.copytree(D,K);f=K+'/veld.js';t=open(f,encoding='utf-8').read()
a='ren.render(s.S,s.cam)}';b_='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t and b_ in t
open(f,'w',encoding='utf-8').write(t.replace(a,'window.__teken&&ren.render(s.S,s.cam)}').replace(b_,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'));F=[]
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
SAVE={'m':{'ijzer':60,'ijs':30},'sch':{'schild':1,'motor':3,'warmte':1},'geb':{'zon':1,'silo':1,'kas':1},'nv':{'koepel':3},'klaar':{},'vl':9,'leer':9,'welkom':1,'les2':9,'kr':300,'op1':2,'rel':{'Moon':1},'tk':200,'nvl':9,'kernen':2,'robotn':'Pip'}
ST="window.__st=k=>{const s=Veld.v;let n=s.t;for(let i=0;i<k*60&&!s.af;i++){s.o2=Math.max(s.o2,.5);s.ov.cond=1;__stap(n+=1000/60)}};0"
# de klok van het spel: Date.now schuift met __extra op, ook na herladen
KLOK="(()=>{const o=Date.now;Date.now=()=>o()+(+localStorage.getItem('__extra')||0)})()"
def open_(b,maat,taal='nl',save=SAVE):
 c=b.new_context(viewport={'width':maat[0],'height':maat[1]},has_touch=True,service_workers='block',locale='nl-NL' if taal=='nl' else 'en-GB');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],flush=True)));g.on('console',lambda m:print('  log',m.text[:200],flush=True) if m.type=='warning' and 'bodem' in m.text else None)
 g.add_init_script(KLOK+";if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s);localStorage.setItem('sterren.taal','%s')"%(json.dumps(json.dumps(save)),taal));laad(g);return c,g
def laad(g):
 g.goto(f'http://localhost:{PORT}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Veld!=='undefined'&&typeof BodemBasis!=='undefined'");g.evaluate("Opening.nodig=()=>false;Klank.zet(false);document.getElementById('zonder').click()");g.evaluate(ST)
def land(g,w,nr=0,tocht='verzamel'):
 g.evaluate("([w,t,nr])=>{const uit=!!Veld.v;if(uit){Veld.dicht();__sterren.App.terug()}Smid.s.tk=200;Smid.s.heel=1;Wereldplek.dwing={nr,dag:1};Tocht.kies(t);const p=Smid.bekend().find(p=>(p.wereld||p.bron)===w);setTimeout(()=>__sterren.App.veld(p,{tocht:t}),uit?500:0)}",[w,tocht,nr])
 g.wait_for_function("w=>laad.hidden&&!!Veld.v&&vwacht.hidden&&(Veld.v.p.wereld||Veld.v.p.bron)===w",arg=w);g.wait_for_timeout(300);g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click();Veld.v.komt=0")
 for _ in range(3):g.evaluate("for(const j of Veld.v.ex?.J||[]){j.st='rust';j.t=1e9}Veld.v.ex&&(Veld.v.ex.jager=false);__st(.3)")
def bij(g,id):g.evaluate("id=>{const s=Veld.v,o=s.bo.l.find(o=>o.q.id===id),q=o.d,a=Math.atan2(-q.x,-q.z),r=q.ver-.3;s.x=q.x+Math.sin(a)*r;s.z=q.z+Math.cos(a)*r;s.y=s.cy=s.H(s.x,s.z);s.wx=s.wz=0;s.yaw=s.draai=Math.atan2(q.x-s.x,q.z-s.z);__st(.15)}",id)
def foto(g,n):
 if UIT:g.evaluate("window.__teken=1;if(Veld.v)__st(.05)");g.screenshot(path=f'{UIT}/{n}.jpg',type='jpeg',quality=62);g.evaluate("window.__teken=0")
# spelen zoals een mens: vasthouden, loslaten, vegen. Geeft hoeveel tellen het duurde
def neem(g,beeld=''):
 k=g.evaluate("Veld.v.bo.h?.k");T=0;gez=0
 if not k:return -1
 for i in range(400):
  h=g.evaluate("()=>{const h=Veld.v.bo.h;return h&&{v:h.v,z:h.z,heet:h.heet,vast:h.vast||0}}")
  if not h:return T
  if k=='boor':g.evaluate("v=>{Veld.v.bo.h.houd=v}",h['heet']<.8 and h['vast']<=0)
  if k=='schep':g.evaluate("v=>{Veld.v.bo.h.houd=v}",h['z']<.68 if not gez else False);gez=1 if h['z']>=.68 else 0 if h['z']<.05 else gez
  if k=='kern':g.evaluate("Veld.v.bo.h.vinger=Veld.v.bo.h.v+.2")
  if k=='wrijf':g.evaluate("i=>{const h=Veld.v.bo.h;h.raak=1;h.weg_=(h.weg_||0)+16;h.fx=.5+.3*Math.sin(i/2);h.fy=.5}",i)
  if k=='blaas':g.evaluate("()=>{const h=Veld.v.bo.h;h.houd=!h.was&&(!(h.lucht>0)||h.t0>.7&&h.hg<.66&&h.hg>.44)}")
  g.evaluate("__st(.05)");T+=.05
  if beeld and i==60:foto(g,beeld)
 return -1
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c,g=open_(b,(844,390));alles=g.evaluate("Bodem.W && Object.fromEntries(Object.entries(Bodem.W).map(([k,l])=>[k,l.map(q=>q.id)]))");kies=sys.argv[3].split() if len(sys.argv)>3 else ['Moon','Europa','Mars']
  ok('oude opslag kent geen proefjes en houdt alles',g.evaluate("Smid.s.bod===undefined&&Smid.s.kr===300&&Smid.s.m.ijzer>=60"))
  mis=g.evaluate("()=>{const m=[];for(const id in Bodem.L)for(const k of 'nkatfodz')if(BT.N['bo_'+id+'_'+k]?.length!==2)m.push(id+k);return m}");ok('elk proefje heeft al zijn woorden in twee talen',not mis,mis)
  if 'Mars' in kies:
   # Mars heeft een eigen speelwijze: daar liggen geen proefjes meer. Wat je er al onderzocht had werkt nog, en wat thuis ligt kun je afmaken
   kies.remove('Mars');g.evaluate("Smid.s.bod={klei:{s:3,u:0},mijs:{s:1,u:0}}");land(g,'Mars');ok('Mars: geen nieuwe proefjes, wel wat je al onderzocht had',g.evaluate("Veld.v.bo?.l.map(o=>o.q.id).join()")=='klei',g.evaluate("Veld.v.bo?.l.map(o=>o.q.id)"))
   bij(g,'klei');foto(g,'Mars-klei-3klaar');g.evaluate("()=>{const s=Veld.v;Bodem.doe(s,s.bo.l[0].d);__st(55)}");ok('  en dat gebeurt dan ook',g.evaluate("!Veld.v.bo.e&&Bodem.stand('klei').u>=1"));g.evaluate("Veld.einde(true)")
   ok('  het monster dat je nog had, kan gewoon op de werktafel',g.evaluate("Bodem.wacht()[0]==='mijs'&&Bodem.leg('mijs')"));g.evaluate("Smid.s.bod={}");land(g,'Mars');ok('  een nieuwe speler ziet er geen',not g.evaluate("Veld.v.bo?.l.length||0"))
  for w in kies:
   land(g,w);n=g.evaluate("Veld.v.bo?.l.map(o=>[o.q.id,Math.round(Math.hypot(o.x,o.z))])");ok(w+' plekken dichtbij genoeg',len(n or [])==len(alles[w]) and all(d<75 for _,d in n),n)
   p1=g.evaluate("Veld.v.bo.l.filter(o=>!o.q.bij).map(o=>[Math.round(o.x),Math.round(o.z)])")
   for id in alles[w]:
    bij(g,id);knop=g.evaluate("[Veld.v.bij?.id,vdoe.textContent,vdoe.hidden]");ok('  '+id+' knop op de plek',knop[0]==id and not knop[2],knop);foto(g,f'{w}-{id}-1plek')
    if knop[0]!=id:g.evaluate("id=>{const s=Veld.v;Bodem.doe(s,s.bo.l.find(o=>o.q.id===id).d)}",id)
    else:g.evaluate("vdoe.click()")
    sec=neem(g,f'{w}-{id}-2hand');ok('  met je handen',2<sec<18 and g.evaluate("id=>Bodem.stand(id).s===1",id),round(sec,1))
   g.evaluate("Veld.einde(true)");ok('  mee naar huis en bewaard',g.evaluate("l=>{const s=JSON.parse(localStorage.getItem('sterren.smid'));return l.every(i=>s.bod[i].s===1)}",alles[w]))
   for id in alles[w]:
    ok('  '+id+' in onderzoek, een echte dag',g.evaluate("id=>Bodem.leg(id)&&Math.abs(Bodem.rest(id)-864e5)<5e3",id));g.evaluate("localStorage.setItem('__extra',(+localStorage.getItem('__extra')||0)+20*36e5)");ok('  na 20 uur nog niet klaar',g.evaluate("id=>!Bodem.onthul(id)&&Bodem.deel(id)>.8&&Bodem.deel(id)<.86",id))
    g.evaluate("localStorage.setItem('__extra',(+localStorage.getItem('__extra')||0)+5*36e5)");ok('  na een dag wel',g.evaluate("id=>Bodem.klaar()[0]===id&&Bodem.onthul(id)&&Bodem.stand(id).s===3",id))
   land(g,w);p2=g.evaluate("Veld.v.bo.l.filter(o=>!o.q.bij).map(o=>[Math.round(o.x),Math.round(o.z)])");ok('  de plekken liggen nog op dezelfde plaats',p1==p2,[p1,p2])
   for id in alles[w]:
    bij(g,id);foto(g,f'{w}-{id}-3klaar');ok('  '+id+' iets nieuws te doen',g.evaluate("[Veld.v.bij?.id,vdoe.textContent]")[0]==id,g.evaluate("vdoe.textContent"))
    g.evaluate("id=>{const s=Veld.v;Bodem.doe(s,s.bo.l.find(o=>o.q.id===id).d)}",id);g.evaluate("__st(1.4)");foto(g,f'{w}-{id}-4a');g.evaluate("__st(8)");foto(g,f'{w}-{id}-4b');g.evaluate("__st(9)");foto(g,f'{w}-{id}-4c');g.evaluate("__st(36)")
    ok('  het gebeurt en het houdt weer op',g.evaluate("id=>!Veld.v.bo.e&&Bodem.stand(id).u>=1",id))
    if id=='zout':
     g.evaluate("Bodem.doe(Veld.v,Veld.v.bo.l[0].d)")
     for _ in range(30):
      g.evaluate("__st(.2)");g.wait_for_timeout(150)
      if g.evaluate("!!Veld.v.tun?.grot&&vvlam.style.opacity==='0'"):break
     ok('  naar beneden door het ijs',g.evaluate("!!Veld.v.tun?.grot"));g.evaluate("()=>{const s=Veld.v,q=s.bo.l[0].zq;s.x=q.x;s.z=q.z-6.2;s.y=s.cy=s.H(s.x,s.z);s.yaw=s.draai=0;__st(.4);Bodem.doe(s,q);__st(3)}");foto(g,'Europa-zout-5zee');g.wait_for_timeout(6000);ok('  een flesje zeewater',g.evaluate("(Smid.s.mon?.pekel||0)>=1"));g.evaluate("Grot.eruit(Veld.v);__st(1)");ok('  weer buiten',g.evaluate("!Veld.v.tun&&!Veld.v.af"))
  # het spel gaat dicht terwijl er een proefje loopt, en de app valt weg tijdens een landing
  g.evaluate("()=>{Smid.s.bod={klei:{s:1,u:0},mijs:{s:1,u:0}};Bodem.leg('klei');Smid.bewaar()}");g.evaluate("localStorage.setItem('__extra',(+localStorage.getItem('__extra')||0)+25*36e5)");laad(g);ok('spel dicht en een dag later weer open: klaar',g.evaluate("Bodem.klaar()[0]==='klei'&&Bodem.wacht()[0]==='mijs'"))
  g.evaluate("Bodem.zet('klei',{s:2,b:Date.now()+9e8,e:Date.now()+9e8+864e5})");ok('klok teruggezet: hooguit een dag wachten',g.evaluate("Bodem.rest('klei')<=864e5&&Bodem.rest('klei')>0"))
  g.evaluate("Smid.s.bod='kapot'");ok('kapotte opslag breekt niets',g.evaluate("Bodem.stand('klei').s===0&&Bodem.klaar().length===0&&Bodem.leg('klei')===false"))
  g.evaluate("()=>{Smid.s.bod={klei:{s:'x',b:'a'},ijs:null,weg:{s:2}};}");ok('halve opslag ook niet',g.evaluate("Bodem.bezig().length===0&&Bodem.stand('ijs').s===0"));c.close()
  # thuis, in drie maten en twee talen
  for maat,taal in (((390,844),'nl'),((844,390),'en'),((667,375),'nl')):
   s={**SAVE,'bod':{'zout':{'s':3,'u':0},'ijs':{'s':3,'u':1},'glas':{'s':1,'u':0},'klei':{'s':1,'u':0}}};c,g=open_(b,maat,taal,s);n=f'thuis-{maat[0]}-';g.evaluate("window.__teken=1;__sterren.App.naarBasis()");g.wait_for_function("laad.hidden&&!!Werktafel.groep");g.wait_for_timeout(3600);g.screenshot(path=f'{UIT}/{n}1.jpg',type='jpeg',quality=62) if UIT else 0
   while_="while(!bkaart.hidden)document.querySelector('#bkaart button').click()";g.evaluate(while_);g.wait_for_timeout(500);ok(f'{maat} {taal} tafel staat er en wijst zich aan',g.evaluate("!!document.querySelector('#bmerk [data-k=tafel]')&&Werktafel.kandidaten().includes('bodem:klei')"))
   P="()=>{const r=Scherm.vak(document.querySelector('.kaart_')),l=[...document.querySelectorAll('.kaart_ button:not([hidden])')].map(b=>Scherm.vak(b));return r.top>=0&&r.bottom<=Scherm.H()&&r.right<=Scherm.W()&&l.every(b=>b.height>=43&&b.right<=Scherm.W())}"
   g.evaluate("Basis.kies('tafel')");g.wait_for_timeout(1500);g.screenshot(path=f'{UIT}/{n}2.jpg',type='jpeg',quality=62) if UIT else 0;g.evaluate("Werktafel.leg('bodem:klei')");g.wait_for_timeout(1200);ok('  klei loopt',g.evaluate("Bodem.bezig()[0]==='klei'"));g.screenshot(path=f'{UIT}/{n}3.jpg',type='jpeg',quality=62) if UIT else 0
   g.evaluate("localStorage.setItem('__extra',25*36e5)");g.wait_for_timeout(1500);ok('  na een dag ligt hij klaar',g.evaluate("Werktafel.klaar().length===1&&Bodem.klaar()[0]==='klei'"),g.evaluate("Werktafel.klaar()"));g.evaluate("Werktafel.onthul(Werktafel.klaar()[0])");g.wait_for_selector('.bouit',timeout=20000);g.wait_for_timeout(2300);g.screenshot(path=f'{UIT}/{n}5.jpg',type='jpeg',quality=62) if UIT else 0
   ok('  uitslag past en is vertaald',g.evaluate(P) and g.evaluate("document.querySelector('.bouit h2').textContent")=={'nl':'Hier lag een meer','en':'There was a lake here'}[taal],g.evaluate("(e=>[e.innerText.slice(0,80)])(document.querySelector('.bouit'))"));g.evaluate(while_);g.wait_for_timeout(300);ok('  daarna wacht de volgende',g.evaluate("Bodem.stand('klei').s===3&&Werktafel.kandidaten().includes('bodem:glas')"));c.close()
  # met een echte vinger op een telefoon die rechtop staat: het spel ligt dan een kwartslag gedraaid
  if len(sys.argv)<4 or 'Europa' in sys.argv[3]:
   c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,service_workers='block',locale='nl-NL');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],flush=True)));g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s);localStorage.setItem('sterren.taal','nl')"%json.dumps(json.dumps(SAVE)));laad(g)
   MID="q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.left,r.top,r.right,r.bottom]}"
   land(g,'Venus');bij(g,'basalt');ok('gedraaid: het spel ligt op zijn kant',g.evaluate("Scherm.kantel()"));g.evaluate("vdoe.click()");g.evaluate("__st(.1)");m=g.evaluate(MID,'#vbod .vast');ok('  knop in beeld en groot genoeg',m[2]>=0 and m[3]>=0 and m[4]<=390 and m[5]<=844 and m[4]-m[2]>=44,[round(x) for x in m]);foto(g,'duim-basalt');g.mouse.move(m[0],m[1])
   for _ in range(14):
    if g.evaluate("!Veld.v.bo.h"):break
    g.mouse.down();g.evaluate("__st(1.7)");g.mouse.up();g.evaluate("__st(1.3)")
   ok('  boren met je duim',g.evaluate("Bodem.stand('basalt').s===1"))
   land(g,'Europa');bij(g,'zout');g.evaluate("vdoe.click()");g.evaluate("__st(.1)");m=g.evaluate(MID,'#vbod canvas');g.mouse.move(m[2]+20,m[1]);g.mouse.down()
   for i in range(80):
    if g.evaluate("!Veld.v.bo.h"):break
    g.mouse.move(m[2]+20+i*3.4,m[1]);g.evaluate("__st(.09)")
   g.mouse.up();ok('  een kern omhoog vegen',g.evaluate("Bodem.stand('zout').s===1"),i)
   land(g,'Moon',1);g.evaluate("Smid.s.bod={}");bij(g,'glas');g.evaluate("vdoe.click();__st(.2);Veld.v.jx=1;__st(.6);Veld.v.jx=0");ok('  weglopen kan altijd',g.evaluate("!Veld.v.bo.h&&!veld.classList.contains('bodem')&&Bodem.stand('glas').s===0"));c.close()
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F),F[:9]);sys.exit(1 if F else 0)
