# De eerste zes landingen met echte tikken op de basis, van een lege opslag: de doelbalk volgen, altijd iets te doen, het gekozen gebouw in beeld. En oude opslag.
# python3 starttest.py [app] [uitmap] [393x700]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/start';W_,H_=map(int,(sys.argv[3] if len(sys.argv)>3 else '852x393').split('x'));os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8198','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
ok=lambda n,v,x='':(print('ok  ' if v else 'MIS ',n,x,flush=True),v or F.append(n))
NU=0 # tijden in de opslag zijn ten opzichte van het moment dat de speler binnenkomt
# een speler van een vorige versie: veel water op voorraad, put halfvol, gebouwen op niveau 3
OUD={'m':{'ijzer':30,'ijs':90,'koolstof':12},'sch':{'schild':1},'geb':{'zon':1,'kas':1,'smelter':1,'keuken':1,'werkplaats':1},'nv':{'koepel':3,'kas':3,'silo':3,'smelter':3},'klaar':{},'vl':40,'leer':5,'les2':9,'bh':1,'bas':2,'rel':{'Moon':1,'Io':1},'erv':4600,'nvl':12,'ervt':2,'robotn':'Bliep','kr':500,'put':NU-3600*1000,'bak':NU-3600*1000,'bed':[{'r':'sla','b':NU-1000,'e':NU+299000}]}
BASIS="!document.getElementById('basis').hidden&&!!Basis.sc&&laad.hidden"
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def nieuw(save=None):
   c=b.new_context(viewport={'width':W_,'height':H_},has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],(e.stack or '')[:300],flush=True)))
   g.add_init_script("if(!localStorage.getItem('sterren.smid')&&%s){const S=%s,n=Date.now();for(const k of['put','bak'])if(k in S)S[k]+=n;for(const q of S.bed||[]){q.b+=n;q.e+=n}localStorage.setItem('sterren.smid',JSON.stringify(S))};localStorage.setItem('sterren.taal','nl')"%('true' if save else 'false',json.dumps(save or {})))
   g.goto('http://localhost:8198/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Hemel.gebeurtenis=()=>null");g.tap('#metbasis');return c,g
  sh=lambda g,n:g.screenshot(path=f'{U}/{n}.png')
  tik=lambda g,q:g.touchscreen.tap(q[0],q[1])
  def rust(g):  # wacht tot het beeld stilstaat
   try: g.wait_for_function("Math.abs(Basis.C.R-Basis.C.dR)+Math.abs(Basis.C.x-Basis.C.dx)+Math.abs(Basis.C.z-Basis.C.dz)<.25",timeout=9000)
   except Exception: print('     let op: het beeld kwam niet tot rust',flush=True) # trage machine; de tikken hieronder moeten dan maar raak zijn
  def veeg(g,cd,pts,stap=6):
   cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':pts[0][0],'y':pts[0][1]}]})
   for a,z in zip(pts,pts[1:]):
    for i in range(1,stap+1): cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':a[0]+(z[0]-a[0])*i/stap,'y':a[1]+(z[1]-a[1])*i/stap}]});g.wait_for_timeout(16)
   cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  def kaarten(g):  # een feestkaart of naamkaart wegtikken, zoals een speler doet
   for _ in range(4):
    if g.evaluate("bkaart.hidden"): return
    g.locator('#bkaart button.vol').first.tap();g.wait_for_timeout(500)
  dicht=lambda g:g.evaluate("!!Basis.gekozen") and (g.locator('#bdok [data-dicht]').first.tap(),g.wait_for_timeout(450))
  # wat kan er nu op de basis, zonder te wachten? Een reis kan altijd
  KAN="(()=>{const u=[];if(!Werf.pw&&Maken.keuzes().some(i=>!Maken.waarom(i)))u.push('maken');if(!Werktafel.loopt().length&&Werktafel.kandidaten().length)u.push('onderzoek');if(Werktafel.klaar().length)u.push('onthulling');return u})()"
  # een landing nagespeeld: de vorige klussen zijn af, je brengt twintig stukken van die wereld mee, drie soorten steen en de scan van een dier
  LAND="""n=>{const W=['Mars','Moon','Mercury','Mars','Io','Mars'][n],p=Smid.bekend().find(p=>p.wereld===W);Smid.s.op1=2;if(n)Smid.s.les2=9;Smid.s.vl=(+Smid.s.vl||0)+1;for(const k of['pw','oz','bw'])if(Smid.s[k]){Smid.s[k].b-=36e6;Smid.s[k].e-=36e6}const l=Mineralen.lijst(p),u={};for(const i of Object.keys(l).slice(0,3))Smid.vond(i,1);(Smid.s.dbk??={})[DierTekst.soorten[n]]=1;const tot=Object.values(l).reduce((a,b)=>a+b,0);for(let j=0;j<20;j++){let r=(j+.5)/20*tot;for(const i in l)if((r-=l[i])<0){const s=Mineralen.L[i].s;if(s)u[s]=(u[s]||0)+1;break}}Smid.thuis(p,u,{goed:true});Niveau.geef('land',40);Smid.bewaar()}"""
  # ---- 1. van een lege opslag: de doelbalk volgen, met zes landingen ertussen
  c,g=nieuw();cd=c.new_cdp_session(g);g.wait_for_timeout(300);g.locator('#oover').tap();g.wait_for_function(BASIS);g.wait_for_function("!SignaalBasis.bezig&&!bdoel.hidden");rust(g);sh(g,'a_begin')
  ok('de balk noemt je werkplaats',g.evaluate("SignaalBasis.doel()?.bij==='werkplaats'"),g.evaluate("bdoel.innerText"));g.locator('#bdoel').tap();g.wait_for_timeout(900);rust(g);ok('een tik erop opent hem, en je kunt meteen iets maken',g.evaluate("Basis.gekozen==='werkplaats'&&!!bdok.querySelector('[data-maak]:not(:disabled)')"))
  g.locator('#bdok [data-maak]:not(:disabled)').first.tap();g.wait_for_timeout(500);ok('je eerste ding is binnen een minuut klaar',g.evaluate("!!Werf.pw&&Werf.pw.e-Date.now()<=60000"),g.evaluate("JSON.stringify(Werf.pw)"));dicht(g);fout=[];gezien=[];gemaakt=[];leeg=[]
  for i in range(6):
   g.evaluate(LAND,i);g.wait_for_timeout(2300);kaarten(g);dicht(g);g.evaluate(KAN) or leeg.append(i)
   if not i: # wie niets leest, volgt het handje: naar de werkplaats, naar wat kan, en dan naar de volgende wereld
    WIJS="(()=>{if(bvinger.hidden)return'';const v=Scherm.vak(bvinger),x=v.left+v.width/2,y=v.top+6;let b='',m=70;for(const e of document.querySelectorAll('#basis button')){if(!e.offsetWidth||e.disabled)continue;const r=Scherm.vak(e),d=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(d<m){m=d;b=e.dataset.maak?'maak':e.dataset.reis?'reis':e.id||e.dataset.k||'?'}}return b})()"
    g.evaluate("SignaalBasis.bezig&&SignaalBasis.klaar()");kaarten(g);g.wait_for_timeout(2500);kaarten(g);w1=g.evaluate(WIJS);sh(g,'a2_terug');ok('na je eerste tocht wijst het handje de werkplaats aan',w1 in('bbouw','werkplaats'),w1);g.locator('#bbouw').tap();g.wait_for_timeout(1500);w2=g.evaluate(WIJS);sh(g,'a3_maken');ok('daar wijst het naar wat je kunt maken',w2=='maak',w2)
    g.locator('#bdok [data-maak]:not(:disabled)').first.tap();g.wait_for_timeout(1300);w3=g.evaluate(WIJS);sh(g,'a4_reis');ok('en daarna naar de volgende reis',w3=='reis',w3);g.locator('#bdok [data-reis]').first.tap();g.wait_for_timeout(1500);sh(g,'a5_plan');ok('die opent het plan met die wereld',g.evaluate("!!Plan.aan&&!Smid.s.les4"));g.evaluate("Plan.dicht?.();Basis.paneel('')");g.wait_for_timeout(500);gemaakt.append('handje')
   for _ in range(4):
    g.evaluate("SignaalBasis.bezig&&SignaalBasis.klaar()");kaarten(g);dicht(g);g.wait_for_function("!!SignaalBasis.doel()",timeout=20000);g.wait_for_timeout(700);q=g.evaluate("(()=>{const d=SignaalBasis.doel();return[d.t,d.bij||'',d.k,!!d.p]})()");gezien.append(q[0])
    if q[3]: break
    g.evaluate("SignaalBasis.doel().doe()");g.wait_for_timeout(900);rust(g);e=g.locator('#bdok [data-maak]:not(:disabled)' if q[1]=='werkplaats' else '#bdok [data-onthul],#bdok [data-leg]')
    if not e.count(): fout.append(q);break
    e.first.scroll_into_view_if_needed();e.first.tap();g.wait_for_timeout(2300 if q[1]=='tafel' else 500);gemaakt.append(q[0])
  sh(g,'b_zes');ok('elke stap op de balk kan meteen',not fout,str(fout));ok('na elke landing is er iets te doen',not leeg,str(leeg));ok('zes landingen: minstens vier dingen gemaakt of onderzocht',len(gemaakt)>=4,str(gemaakt));print('     ',' > '.join(gezien))
  # ---- 2. wat je kiest staat vrij in beeld, ook na wegschuiven
  for k in ['werkplaats','tank','telescoop','garage']:
   if not g.evaluate("k=>!!BasisWereld.bouw[k]",k): continue
   kaarten(g);dicht(g);g.evaluate("k=>Basis.kies(k)",k);g.wait_for_timeout(500);rust(g);z=g.evaluate("k=>Basis.zicht(k)",k);sh(g,'z_'+k);X,Y=W_/4,190;veeg(g,cd,[[X,Y],[X-90,Y+60]]);g.wait_for_timeout(900);rust(g);ok(f'{k}: minstens 90 procent zichtbaar, ook na wegschuiven',z>=.9 and g.evaluate("k=>Basis.gekozen!==k||Basis.zicht(k)>=.9",k),f'{z:.2f}')
  dicht(g);g.wait_for_timeout(300);rust(g);ok('na sluiten weer overzicht',g.evaluate("Math.abs(Basis.C.dx)<5&&Basis.C.dR>36"),g.evaluate("JSON.stringify([Basis.C.dx,Basis.C.dz,Basis.C.dR])"));sh(g,'z_dicht');c.close()
  # ---- 3. oude opslag houdt zijn water en ijzer; korte tijden in het begin, de volle tijd later
  c,g=nieuw(OUD);g.wait_for_function(BASIS);g.wait_for_timeout(1500);g.evaluate("SignaalBasis.bezig&&SignaalBasis.klaar()");g.wait_for_timeout(1500);kaarten(g)
  ok('oude opslag: water, ijzer en niveau blijven',g.evaluate("Smid.heb('ijs')>=90&&Smid.heb('ijzer')>=30&&Niveau.nu()===12"),g.evaluate("JSON.stringify([Smid.s.m,Niveau.nu()])"))
  ok('korte tijden in het begin, de volle tijd vanaf niveau 10',g.evaluate("(()=>{const n=Smid.s.nvl,e=Smid.s.erv,l=[];for(let i=1;i<=12;i++){Smid.s.nvl=i;Smid.s.erv=Niveau.TOT[i-1];l.push(Onderzoek.duur('steen:opaal'))}Smid.s.nvl=n;Smid.s.erv=e;return l.every((t,i)=>!i||t>=l[i-1])&&l[0]<l[11]/5&&l[9]===l[11]})()"))
  g.evaluate("Smid.s.tk=0;Smid.s.tkt=Date.now()");ok('lege tank: er is altijd een wereld die kan',g.evaluate("Smid.bekend().some(p=>Smid.haalt(p))"));sh(g,'e_oud');c.close();b.close()
finally: srv.terminate()
print('KLAAR' if not F else 'FOUTEN: '+'; '.join(map(str,F)));sys.exit(1 if F else 0)
