# Loopt op elke rijke wereld tegen de dieren aan: je mag er niet in staan. En: geen lege potjes in beeld. python3 diertest.py [app] [beeldmap] [werelden,komma]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.abspath(__file__))+'/../sterren';W=sys.argv[3].split(',') if len(sys.argv)>3 else ['vlieg','spuit','tuin','klif','bak','jungle','kloof','diep','nacht'];P=8782;F=[]
WAAR={'vlieg':'m:Titan','spuit':'x:enceladus','tuin':'x:ceres','klif':'x:miranda','bak':'x:bennu','jungle':'s:71683','kloof':'s:9884','diep':'s:24608','nacht':'s:15863'}
def ok(n,w,x=''):print('ok  ' if w else 'MIS ',n,x,flush=True);w or F.append(n)
s=subprocess.Popen(['python3','-m','http.server',str(P),'-d',D],stderr=-3,stdout=-3);time.sleep(1)
OUD={'m':{'ijzer':60},'sch':{'schild':2,'motor':2,'warmte':2},'geb':{'zon':1,'silo':1},'nv':{'koepel':3},'klaar':{},'vl':12,'leer':5,'welkom':1,'les2':9,'kr':300,'nvl':9}
LAND="""([k])=>{const A=__sterren.App,o=A.obj[k];Smid.s.tk=300;for(const w in Rijk.L)for(const i in Rijk.L[w].kansen||{})Rijk.dwing[i]=true;Tocht.kies('blij');A.veld(k[0]=='x'?Smid.plek({bron:k.slice(2),n:k.slice(2)}):Smid.plek(k[0]=='s'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}"""
# elk dier dat vaststaat of loopt: zet de speler 2,2 m voor zijn lijf en loop er 1,2 tel recht op af. diep = hoe ver je in zijn lijf komt
LOOP="""()=>new Promise(klaar=>{const s=Veld.v,uit=[],lijst=[];for(const k of s.S.userData.kuddes||[])if(k.soort!='wapper')for(const p of k.plek)if(p.s>.15)lijst.push([k.soort,()=>[p.x,p.z,.46*p.s]]);
 (s.lijven||[]).forEach((f,i)=>{const l=()=>f()||[];l().slice(0,6).forEach((q,j)=>lijst.push(['groot'+i,()=>{const a=l()[j];return a?[a[0],a[1],a[2],a[3],a[4]]:null}]))});
 const soort={};const kies=lijst.filter(q=>(soort[q[0]]=(soort[q[0]]||0)+1)<=3);let i=-1,t=0,cur=null,diep=0;const volg=()=>{if(cur)uit.push([cur[0],+diep.toFixed(2)]);i++;cur=kies[i];diep=0;if(!cur){s.jy=s.jx=0;return klaar(uit)}const q=cur[1]();if(!q){cur=null;return volg()}const a=i*2.1,r=q[2]+2.2;s.x=q[0]+Math.sin(a)*r;s.z=q[1]+Math.cos(a)*r;s.y=s.H(s.x,s.z);s.wx=s.wz=0;t=performance.now()};volg();
 const tik=()=>{if(!cur)return;const q=cur[1]();if(q){const w=Math.atan2(q[0]-s.x,q[1]-s.z);s.yaw=s.draai=w;s.jy=1;const d=Math.hypot(q[0]-s.x,q[1]-s.z);/* ingegraven of hoog boven je telt niet */if(performance.now()-t>250&&!(q[4]<s.y+.35||q[3]>s.y+1.8))diep=Math.max(diep,q[2]-d)}if(performance.now()-t>1200)volg();if(cur)requestAnimationFrame(tik)};tik()})"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,service_workers='block',locale='nl-NL');g=c.new_page();g.set_default_timeout(90000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
  g.add_init_script("localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(OUD)));g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Opening.nodig=()=>false;metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc")
  for w in W:
   r=g.evaluate(LAND,[WAAR[w]])
   if r:ok(w,False,r);continue
   g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.wait_for_timeout(2500)
   n=g.evaluate("document.querySelectorAll('#mrij .nog').length");ok(w+': geen lege potjes',n==0,n)
   u=g.evaluate(LOOP);ok(w+f': {len(u)} dieren zijn vast',all(q[1]<.35 for q in u),u)
   i=g.evaluate("()=>{const l=Monster.van(Veld.v.bl.w)[0];Monster.pak(Veld.v,l,Veld.v.x,Veld.v.y,Veld.v.z);return[document.querySelectorAll('#mrij i').length,document.querySelectorAll('#mrij .nog').length]}");ok(w+': na een vondst alleen dat potje',i==[1,0],i)
   # stoppen via pauze: meteen thuis, en wat je vond is weg
   g.locator('#vterug').tap();g.wait_for_timeout(500);g.locator('#pauze [data-d=stop]').tap();g.wait_for_timeout(700);g.locator('#vkaart .vk button').first.tap();g.wait_for_timeout(1500)
   q=g.evaluate("[!Veld.v,!basis.hidden,Object.values(Smid.s.rk?.p||{}).reduce((a,b)=>a+b,0)]");ok(w+': stoppen brengt je naar je basis zonder buit',q==[True,True,0],q)
  ok('geen fouten in de bladzijde',not E,E[:3]);b.close()
finally:s.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
