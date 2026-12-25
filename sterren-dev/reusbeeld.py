# Beelden van Wolkenvaart op vaste momenten: python3 reusbeeld.py [app] [uitmap] [reus,reus] [alles]  (alles = met alle onderdelen). Voor het oog, geen test
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1];U=sys.argv[2];R=(sys.argv[3] if len(sys.argv)>3 else 'Jupiter,Saturn,Uranus,Neptune').split(',');AL=len(sys.argv)>4;os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8396','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
S={'m':{'ijzer':60,'ijs':20,'ammoniakijs':9,'zwavelijs':9,'helium3':9,'kernvonk':9},'sp':{'plaat':9,'staal':9},'sch':{},'geb':{'zon':1,'smelter':1},'klaar':{},'vl':5,'leer':5,'welkom':1,'les2':9,'bas':2,'kr':80,'be0':1,'uitl':{'rz_stuur':2,'rz_stuur2':2,'rz_licht':2,'rz_kraak':2,'rz_op':2,'rz_toren':2},'rz':{'Jupiter':{'n':3,'g':2,'d':.55,'e':{'ammoniakijs':4,'zwavelijs':2}}},**({'rzr':4,'rzo':{'vleugel':2,'magneet':2,'schild':2,'kern':1}} if AL else {})}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,device_scale_factor=1.5,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('FOUT',(e.stack or str(e))[:600],flush=True));g.on('console',lambda m:print('CON',m.text[:900],flush=True) if m.type in('error','warning') and 'GL Driver' not in m.text else 0)
  g.add_init_script("localStorage.setItem('sterren.smid',%s);localStorage.setItem('sterren.instel',JSON.stringify({px:1}))"%json.dumps(json.dumps(S)));g.goto('http://localhost:8396/');g.wait_for_selector('#start:not([hidden])')
  g.evaluate("document.getElementById('zonder').click();__sterren.App.basis()");g.wait_for_function("laad.hidden&&!!Basis.sc")
  # stil zetten, een moment klaarzetten en n stappen vooruit
  ZET="""([d,doe,n])=>{const s=Reus.s,w=Reus.w,V=ReusVlucht;Reus.w_||(window.__raf=window.requestAnimationFrame,window.requestAnimationFrame=()=>0);Reus.w_=1;if(d!=null){s.fase='vlucht';s.y=-d*1000;s.weg=true;s.th=0;s.v=44;s.vy=0;s.jx=s.jy=0;s.schok=0;s.romp=1;s.vrij=0;s.sl.x=s.sl.y=s.sl.z=0;s.tol=0;s.laad=null;s.laadT=99;s.school=null;s.scT=99;for(const o of s.hin)o.k='';for(const e of s.erts)e.aan=false;s.hT=99;s.eT=99;s.kt=99;s.kou=null;s.ijs=0;s.lading=0;s.mee=0;s.dier=null;s.dierT=-99;s.laag=ReusLagen.laag(s.b,d);s.puls=0;w.c.vers=true}new Function('s','w','D','V',doe)(s,w,ReusDiep,V);for(let i=0;i<n;i++){V.stap(s,1/60);if(i%4===0||i>n-9)ReusWereld.beeld(w,1/15,false)}w.zT=9;ReusWereld.beeld(w,.016,false);Reus.beeldje();}"""
  def sch(n,d,doe,k=60):
   g.evaluate(ZET,[d,doe,k]);g.wait_for_timeout(420);g.screenshot(path=f'{U}/{n}.png');q=g.evaluate("[Reus.ren.info.render.triangles,Reus.ren.info.render.calls]");print(n,q,flush=True)
  SETS={'Jupiter':[('a-ver',.1,"s.eT=0",50),('b-goud',.4,"s.laad={x:s.x+Math.sin(s.psi)*95+40,z:s.z+Math.cos(s.psi)*95,tot:s.y+240,r:44,R:52,t:2.4,k:-1};s.eT=0",55),('c-geladen',.6,"s.lading=9;s.eT=0;D.groep(s,.6)",60),('d-stuk',.55,"s.romp=.3;s.eT=0",40),('e-kern',1.7,"s.romp0=4;s.eT=0;D.groep(s,1.7)",70)],
   'Saturn':[('a-ver',.1,"s.eT=0",60),('b-surf',.24,"s.x=0;s.z=-40;s.psi=Math.PI/2;for(let i=0;i<5;i++)0;s.surf=4;s.x=-300;s.z=1000-1050;",60),('c-diep',.85,"s.romp0=4;s.eT=0;D.groep(s,.9)",90)],
   'Uranus':[('a-ver',.2,"s.eT=0",60),('b-kou',.3,"s.kt=0;s.eT=0",150),('c-diamant',.75,"s.romp0=2;s.eT=0;D.groep(s,.7)",80)],
   'Neptune':[('a-wind',.06,"s.eT=0;D.groep(s,.3)",70),('b-lift',.2,"s.dierN=1;s.dierT=99;s.eT=0",230),('c-mee',.2,"s.dier={dicht:1,lift:1,st:'komt',bij:.9,vy:0,psi:s.psi,t:6,d:34,y:s.y-46,til:.5,k:1,v:44,x:s.x,z:s.z,af:9}",330),('d-kern',1.2,"s.romp0=4;s.eT=0;D.groep(s,1.2)",90)]}
  for r in R:
   g.evaluate("r=>{if(window.__raf)window.requestAnimationFrame=window.__raf;delete Reus.w_;Smid.s.tk=150;__sterren.App.reus(r)}",r);g.wait_for_function("Reus.s&&laad.hidden&&!whud.hidden",timeout=120000)
   if r=='Saturn':g.evaluate("Reus.s.z=1145;Reus.s.x=Reus.s.y=0");g.wait_for_function("Reus.s.fase==='vlucht'",timeout=60000)
   for n,d,doe,k in SETS[r]:sch(f'{r}-{n}',d,doe,k)
   g.evaluate("window.requestAnimationFrame=window.__raf;delete Reus.w_;__sterren.App.terug();document.querySelector('#wuit [data-w=stop]')?.click();document.querySelector('#wuit [data-w=basis]')?.click()");g.wait_for_timeout(1500)
  b.close()
finally:srv.kill()
