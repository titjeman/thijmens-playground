# Wat Thijmen op zijn telefoon zag en niet terug mag komen: codes in beeld (tp_siriusb), uitgerekte poten, een rij knoppen die terugspringt.
# python3 meldingtest.py [app] [uitmap]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/melding';os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8232','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
S={'k2':1,'m':{'ijzer':60,'ijs':50},'sch':{'schild':2},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':90000,'les2':9,'nvl':20,'erv':30000,'nvq':[]}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:200]))
  g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(S)));g.goto('http://localhost:8232/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc");g.wait_for_timeout(1500)
  # elke bestemming, elk soort tocht, in twee talen: geen tekst die niet bestaat
  r=g.evaluate("""()=>{const A=__sterren.App,Q=[...Smid.bekend()];for(const k of'vesta psyche bennu apophis dimorphos trojaan schroot ceres staart halley arrokoth oort enceladus chariklo eris oumuamua proxima barnard siriusb trappist zwerver pulsar krab'.split()){const p=Smid.plek({n:k,bron:k,o:{id:k}});if(p)Q.push(p)}for(const o of A.sterren.slice(0,60)){const p=Smid.plek({n:o.naam,ster:o,o});if(p)Q.push(p)}
   for(const en of[1,0]){BT.zet(en);for(const p of Q){Tocht.reden(p);for(const k of['verzamel','ontdek','expeditie'])try{Tocht.doelTekst(p,k)}catch(e){BT.mist.add('fout '+p.naam+' '+e.message)}BT.t('tp_'+Tocht.sleutel(p))}}return[Q.length,[...BT.mist]]}""")
  ok(f'{r[0]} bestemmingen hebben echte namen en teksten',not r[1],r[1])
  # de rij met soorten blijft staan, gekozen knop heel in beeld
  g.evaluate("Basis.sier(true)");g.wait_for_timeout(500);n=g.locator('#bsier [data-soort]').count();mis=[]
  for i in range(n):
   e=g.locator('#bsier [data-soort]').nth(i);e.scroll_into_view_if_needed();g.wait_for_timeout(120);v=g.evaluate("document.querySelector('#bsier .st_').scrollLeft");e.tap();g.wait_for_timeout(500);q=g.evaluate("(()=>{const r=document.querySelector('#bsier .st_'),k=r.querySelector('[aria-pressed=true]').getBoundingClientRect(),w=r.getBoundingClientRect();return[r.scrollLeft,k.left>=w.left-1&&k.right<=w.right+1]})()")
   if not q[1] or abs(q[0]-v)>140:mis.append([i,v,q])
  ok(f'rij met {n} soorten springt niet terug',not mis,mis);g.screenshot(path=U+'/soorten.png');g.evaluate("Basis.sier(false)")
  # poten: elk dier met poten, vlak bij je, ver weg gezet, en met haperend beeld
  r=g.evaluate("""async()=>{const T=await import("./three.module.min.js"),u={};const s={H:(x,z)=>Math.sin(x*.3)*.6,x:0,z:0,S:new T.Scene,beef:0};for(const id in Jagers.LIJST){let g;try{g=Jagers.bouw(T,id)}catch(e){u[id]='fout '+e.message;continue}const P=g?.poten?g:null;if(!P)continue;const j={x:10,z:0,h:0,v:0,st:'jaagt',lucht:0};P.zet(s,j);let n=0,m=0;const rek=()=>{for(const p of P.poten){for(const b of[p.b1,p.b2])if(b)m=Math.max(m,b.scale.y)}};for(const[dt,v]of[[1/60,5],[1/20,9],[.3,9],[1,9]]){for(let i=0;i<90;i++){n+=dt*1000;j.v=v;j.h+=.06;j.x+=Math.sin(j.h)*v*dt;j.z+=Math.cos(j.h)*v*dt;P.tik(s,j,Math.min(dt,.3),n,20);rek()}}j.x+=60;P.tik(s,j,.016,n+=16,40);rek();j.lucht=4;j.x+=6;P.tik(s,j,.016,n+=16,40);rek();j.lucht=0;P.tik(s,j,.016,n+=16,40);rek();u[id]=[+m.toFixed(2),+(P.rek||0).toFixed(2)]}return u}""")
  ok('poten rekken nooit uit',len(r)>2 and all(not isinstance(v,str) and v[1]<=1.01 for v in r.values()),r);print('     langste stuk poot en deel van het bereik:',r)
  b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
