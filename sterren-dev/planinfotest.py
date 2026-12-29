# Weet je genoeg voor je vertrekt? Elke bestemming, in twee talen: een zin, minstens vier weetjes, stoffen, geen ontbrekende tekst, niets buiten beeld. Plus de bijzondere plekken, het alarm, terug uit de infopagina en oude opslag.
# python3 planinfotest.py [app] [uitmap] [maten]
import subprocess,time,sys,os,json,datetime
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/planinfo';MATEN=(sys.argv[3] if len(sys.argv)>3 else '375x667,393x700,844x390').split(',');os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8241','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else str(x)[:900],flush=True)
 if not v:F.append(n)
S={'m':{'ijzer':60,'ijs':50},'sch':{'schild':2},'geb':{k:1 for k in'zon kas garage haven smelter museum'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':900,'les2':9,'nvl':4,'erv':200,'nvq':[],'min':{'hematiet':3,'gips':1,'maanbasalt':4}}
ALLES="""()=>{const A=__sterren.App,Q=[...Smid.bekend()],h=new Set(Q.map(p=>p.bron));for(const k of'vesta psyche bennu apophis dimorphos trojaan schroot ceres staart halley arrokoth oort enceladus chariklo eris oumuamua proxima barnard siriusb trappist zwerver pulsar krab'.split(' '))if(!h.has(k)){const p=Smid.plek({n:Onderweg.bij(k).n,bron:k});if(p)Q.push(p)}const s=new Set(Q.map(p=>p.hip));for(const o of[...A.sterren.slice(0,60),...A.sterren.filter(o=>!o.lj).slice(0,3)])if(!s.has(o.hip)){const p=Smid.plek({n:o.naam,ster:o,o});if(p)Q.push(p)}
 for(let i=0,d=0;i<5&&d<900;d++){const a=Smid.alarm(d);if(a&&!Q.some(p=>p.alarm?.i===a.i)){const p=Smid.plek({n:a.n,o:Smid.alarmDoel(a)});p.alarm=a;Q.push(p);i++}}window.Q_=Q;return Q.length}"""
TEKST="""()=>{const u=[],G=['Jupiter','Saturn','Uranus','Neptune'].map(gas=>({gas,naam:__sterren.App.obj['p:'+gas].naam}));for(const en of[0,1]){BT.zet(en);for(const p of[...Q_,...G]){const n=(en?'EN ':'NL ')+p.naam;let w,h;try{w=Weet.van(p);h=Weet.kaarten(p,null,{uniek:'',gevaar:''})}catch(e){u.push(n+' '+e.message);continue}
 if(!(w.z?.length>20))u.push(n+' geen zin');if(!w.k)u.push(n+' geen soort');if(!(w.f.length>=4))u.push(n+' weetjes '+w.f.length);if(w.f.some(q=>!q.w||!q.l||/undefined|NaN|Infinity|\\{/.test(q.w+q.l)))u.push(n+' raar weetje '+JSON.stringify(w.f));if(/undefined|NaN|\\{[a-z]\\}|\\[object/.test(h.replace(/style="[^"]*"/g,'')))u.push(n+' rare kaart');
 if(!p.gas&&(!Object.keys(Mineralen.lijst(p)).length||!w.s))u.push(n+' geen stoffen of uitzicht');if(!p.gas)for(const i in Mineralen.lijst(p))if(!WEET_M[i])u.push('geen Engelse naam '+i)}}BT.zet(0);return[u,[...BT.mist]]}"""
KIJK="""()=>{const l=[],B=bplan,W=innerWidth,H=innerHeight,v=B.querySelector('.pga').getBoundingClientRect();if(v.bottom>H||v.right>W||v.height<54)l.push('vertrekken');const R=e=>e.getBoundingClientRect(),k=B.querySelector('.pk');
 if(R(k).width>20){const a=R(k),x=[...k.children].filter(e=>R(e).height>1),t=Math.min(...x.map(e=>R(e).top)),o=Math.max(...x.map(e=>R(e).bottom));if(t<4)l.push('kop te hoog '+Math.round(t));if(o>a.bottom+1)l.push('kop loopt door '+Math.round(o-a.bottom));for(const e of x)if(e.scrollWidth>e.clientWidth+2)l.push('kop breed '+e.className)}
 for(const e of B.querySelectorAll('.wf button,.wf b,.wf small,.ws,.wr li,.wr b,.wb li,.wt b,.wn li,.wks article,.pmeer,.wn_ button'))if(e.scrollWidth>e.clientWidth+1)l.push('breed: '+e.textContent.slice(0,26));
 for(const e of B.querySelectorAll('.wf small'))if(R(e).height>34)l.push('drie regels: '+e.textContent);const T=B.querySelector('.tks.blij button.blij')||B.querySelector('.tks'),I=R(B.querySelector('.pinf'));if(T&&W<H&&(R(T).bottom>I.bottom-3||R(T).top<I.top))l.push('tochten onder de vouw '+Math.round(R(T).bottom-I.bottom));
 const w=document.createTreeWalker(B,4);while(w.nextNode()){const e=w.currentNode.parentElement;if(w.currentNode.data.trim()&&R(e).height&&parseFloat(getComputedStyle(e).fontSize)<14)l.push('klein '+w.currentNode.data.slice(0,14))}return[...new Set(l)]}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for mt in MATEN:
   BW,BH=map(int,mt.split('x'));R=BH>BW;c=b.new_context(viewport={'width':BW,'height':BH},has_touch=True,is_mobile=True,device_scale_factor=2,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]))
   g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(S)));g.goto('http://localhost:8241/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(1200)
   sh=lambda n:(g.wait_for_timeout(700),g.screenshot(path=f'{U}/{mt}-{n}.png'))
   g.evaluate("Smid.alarm_=Smid.alarm;Basis.paneel('pad')");n=g.evaluate(ALLES)
   if mt==MATEN[0]:
    r=g.evaluate(TEKST);ok(f'{n+4} bestemmingen hebben in twee talen een zin, vier weetjes en stoffen',not r[0],r[0][:12]);ok('geen tekst die niet bestaat',not r[1],r[1])
    # getallen tegenover een bron van buiten: NASA Planetary Fact Sheet (zwaartekracht, dag) en PyEphem (afstand vandaag)
    NASA={'Moon':(1.6,708.7),'Mercury':(3.7,4222.6),'Venus':(8.9,2802),'Mars':(3.7,24.7),'Pluto':(.6,153.3)};q=g.evaluate("()=>Object.fromEntries(Q_.filter(p=>p.wereld).map(p=>[p.wereld,{g:p.g,km:Weet.km(p),dag:WERELD[p.wereld].dag,f:Weet.van(p).f}]))")
    fout=[k for k,(z,d) in NASA.items() if abs(q[k]['g']-z)>.06 or abs(q[k]['dag']-d)>.2];ok('zwaartekracht en dag kloppen met NASA',not fout,fout)
    fout=[k for k,(z,d) in NASA.items() if not any(x['i']=='sprong' and abs(float(x['w'].split()[0].replace(',','.'))*(1 if x['w'].endswith(' m') else .01)/(.45*9.81/z)-1)<.05 for x in q[k]['f'])];ok('hoe hoog je springt klopt met die zwaartekracht',not fout,fout)
    try:
     import ephem;E=ephem.Date(datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None));fout=[]
     for k in('Mercury','Venus','Mars','Pluto','Moon'):
      e=getattr(ephem,k)(E);km=e.earth_distance*149597870.7
      if abs(q[k]['km']/km-1)>.03:fout.append((k,q[k]['km'],km))
     ok('afstand van vandaag klopt met PyEphem',not fout,fout)
    except ImportError:ok('PyEphem staat er',False,'pip install ephem')
   # alles in beeld, in twee talen, dicht en met de kaarten open
   g.evaluate("window.bek_=Smid.bekend;Smid.bekend=()=>Q_");mis=[]
   for en in(0,1):
    mis+=g.evaluate("([K,en])=>{const f=eval(K),u=[];BT.zet(en);bplan.innerHTML='';Plan.teken();const n=Plan.lijst.length;for(let i=0;i<n;i++){bplan.querySelector(`[data-i=\"${i}\"]`)?.click();const p=Plan.lijst[i],t=(en?'EN ':'NL ')+p.naam;let r=f();if(r.length)u.push(t+': '+r.join(', '));if(!bplan.querySelector('.wf'))u.push(t+' geen weetjes');bplan.querySelector('[data-tab=\"2\"]').click();r=f();if(r.length)u.push(t+' kaarten: '+r.join(', '));if(bplan.querySelectorAll('.wks article').length<(p.gas?2:3))u.push(t+' te weinig kaarten');bplan.querySelector('[data-tab=\"0\"]').click()}return u}",[KIJK,en])
   ok(mt+' alles past, in twee talen',not mis,' | '.join(mis[:14]));g.evaluate("Smid.bekend=bek_;BT.zet(0);bplan.innerHTML='';Plan.teken()")
   # met de soorten van jagers.js, ook als die er nog niet zijn
   ok(mt+' zonder Jagers.soort staat er niets',g.evaluate("(()=>{const o=Jagers.soort;Jagers.soort=undefined;Plan.teken();const r=!bplan.querySelector('.ws');Jagers.soort=o;return r})()"))
   g.evaluate("window.JS_=Jagers.soort;Jagers.soort=p=>({k:p.wereld==='Mars'?'lief':p.wereld==='Io'?'spannend':'meester',sterren:p.wereld==='Mars'?1:5,buit:p.wereld==='Mars'?2:5});0")
   for w in('Mars','Io','Venus'):
    g.evaluate("w=>Plan.kies(Smid.bekend().find(p=>p.wereld===w).naam)",w);r=g.evaluate(KIJK);ok(f'{mt} {w} met lief/spannend/meester past',not r and g.evaluate("!!bplan.querySelector('.ws')"),r);sh('soort-'+w)
   g.evaluate("Jagers.soort=JS_;0")
   # de lange route is weg, de bijzondere plekken staan erin, met slot en brandstof
   r=g.evaluate("()=>{const B=Plan.lijst.filter(p=>p.bron&&!Smid.BRONNEN.includes(p.bron));return{n:B.map(p=>p.bron),slot:B.filter(p=>p.slot).length,kost:B.map(p=>Smid.vlucht(p)),route:Plan.lijst.some(p=>p.route)||/lange route/i.test(bplan.innerText),app:!!Smid.DOE.keus||!!Smid.DOE.nieuw}}");ok(mt+' negen bijzondere plekken, geen lange route',len(r['n'])==9 and r['slot']==7 and all(20<k<101 for k in r['kost']) and not r['route'] and not r['app'],r)
   g.evaluate("Plan.kies(Onderweg.bij('halley').n)");sh('slot');ok(mt+' op slot: geen vertrek, wel een uitweg en weetjes',g.evaluate("!bplan.querySelector('[data-ga]')&&!!bplan.querySelector('.pslot')&&!!bplan.querySelector('.wf')"));g.locator('#bplan .pga').tap();g.wait_for_timeout(300);ok(mt+' de knop kiest Mars',g.evaluate("bplan.querySelector('[data-i][aria-selected=true]').innerText.includes('Mars')"))
   g.evaluate("Smid.s.nvl=20;Plan.kies(Onderweg.bij('siriusb').n)");sh('siriusb');ok(mt+' met niveau 20 is Sirius B vrij',g.evaluate("!!bplan.querySelector('[data-ga],[data-naar=Moon]')&&!bplan.querySelector('.pslot')"))
   # kaarten: vegen en tikken, infopagina open en dicht, en je staat nog waar je was
   g.evaluate("Smid.s.wr={Mars:{n:4,l:512,d:6}};Plan.kies('Mars')");sh('mars');g.locator('#bplan .wf button').first.tap();sh('kaart0')
   N=g.locator('#bplan [data-krt]').count()
   for i in range(1,N):
    g.locator(f'#bplan [data-krt="{i}"]').tap();g.wait_for_timeout(700);ok(f'{mt} kaart {i} staat voor',g.evaluate("i=>bplan.querySelectorAll('.wn_ button')[i].classList.contains('nu')",i));sh(f'kaart{i}')
   g.locator('#bplan [data-krt="4"]').tap();g.wait_for_timeout(700);g.locator('#bplan .walles').tap();g.wait_for_selector('#info.open');g.wait_for_timeout(900);sh('info');ok(mt+' de infopagina gaat over Mars',g.evaluate("/Mars/.test(tekst.innerText)"))
   g.evaluate("history.back()");g.wait_for_timeout(1200);ok(mt+' terug: zelfde wereld, zelfde kaart',g.evaluate("Plan.aan&&!info.classList.contains('open')&&/Mars/.test(bplan.innerText)&&bplan.querySelectorAll('.wn_ button')[4].classList.contains('nu')"),g.evaluate("[Plan.aan,info.className,bplan.querySelector('.wn_ .nu')?.textContent]"))
   g.evaluate("Plan.kies('Jupiter')");sh('jupiter')
   # het alarm is een gewone bestemming
   g.evaluate("(()=>{let d=0;while(!Smid.alarm(d))d++;window.dag_=Avond.dag})()")
   # het laadscherm, en na de landing staat het in 'Jij'
   if mt==MATEN[-1]:
    g.evaluate("Smid.s.tk=100;Smid.s.tkt=Date.now();Plan.kies('Titan')");g.locator('#bplan [data-ga]').tap();g.wait_for_selector('#laad:not([hidden])');g.wait_for_timeout(400);ok('laadscherm vertelt iets over Titan',g.evaluate("ldweet.innerText.length>40&&/Titan/.test(ldnaam.textContent)"));g.screenshot(path=f'{U}/{mt}-laden.png');g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden")
    g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click();Veld.v.duurt=95;Veld.v.komt=0;Veld.dood('test')");g.wait_for_function("!basis.hidden&&veld.hidden");r=g.evaluate("Smid.s.wr.Titan");ok('landing onthouden',r and r['n']==1 and 'l' not in r,r)
   c.close()
  # oude opslag: taken over de lange route, en iemand die onderweg al plekken vond
  O=dict(S,taak={'dag':0,'l':[{'k':'keus','n':0},{'k':'nieuw','n':2},{'k':'smeed','n':0}]});c=b.new_context(viewport={'width':375,'height':667},has_touch=True,is_mobile=True,service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]));g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(O)));g.goto('http://localhost:8241/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);Smid.s.taak={dag:Avond.dag(),l:[{k:'keus',n:0},{k:'nieuw',n:2},{k:'smeed',n:0}]};Avond.log.g['o:krab']=1;Avond.log.g['o:halley']=1;Avond.bewaar();Smid.bewaar();metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc")
  r=g.evaluate("()=>({l:Smid.taken().map(t=>[t.k,Smid.taakKlaar(t)]),b:Smid.bekend().map(p=>p.bron).filter(Boolean),rij:Smid.takenOpen()})");ok('oude taken worden iets wat bestaat, klaar blijft klaar',[k for k,_ in r['l']]==['spring','buit','smeed'] and r['l'][1][1],r);ok('wie Halley en de Krab al vond, mag er nog heen','krab' in r['b'] and 'halley' in r['b'],r['b'])
  g.evaluate("()=>{let d=0;while(!Smid.alarm(d))d++;Avond.dag;const a=Smid.alarm(d),p=Smid.plek({n:a.n,o:Smid.alarmDoel(a)});p.alarm=a;Smid.alarmPlek=()=>p;Smid.s.tk=100;Smid.s.tkt=Date.now();Basis.paneel('pad');Plan.kies(p.naam)}");g.wait_for_timeout(900);g.screenshot(path=U+'/alarm.png');g.locator('#bplan .pga').tap();g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");ok('het alarm landt rechtstreeks',g.evaluate("!!Veld.v.p.alarm&&reis.hidden"));c.close();b.close()
except Exception as e:F.append(str(e));print('FOUT',str(e)[:900])
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
