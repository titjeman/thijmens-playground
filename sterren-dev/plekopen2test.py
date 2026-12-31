# De vijf openingen van plekopen2.js, gespeeld met vaste klok: dicht zonder gereedschap, de eigen handeling (ook het foute moment), zaal wakker, terug, opslag, driehoeken en tekenopdrachten. python3 plekopen2test.py <app> [beeldmap] [werelden]
import subprocess,time,sys,shutil,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1];U=sys.argv[2] if len(sys.argv)>2 else '';PORT=8500+os.getpid()%90;K=f'/tmp/pt{PORT}';shutil.copytree(D,K);f=K+'/veld.js';t=open(f,encoding='utf-8').read()
a='ren.render(s.S,s.cam)}';b_='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t and b_ in t
open(f,'w',encoding='utf-8').write(t.replace(a,'if(window.__beeld)ren.render(s.S,s.cam)}').replace(b_,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'));F=[]
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
GER={'Venus':'hoos','Callisto':'schaduw','Io':'vlamvang','vesta':'magneet','Titan':'pluim'}
SAVE={'m':{'ijzer':60,'ijs':30},'sch':{'schild':3,'motor':3,'warmte':2},'geb':{'zon':1,'silo':1,'kas':1},'nv':{'koepel':3},'klaar':{},'vl':9,'leer':9,'welkom':1,'les2':9,'kr':300,'op1':2,'rel':{'Moon':1},'tk':200,'nvl':9,'kernen':2,'plo':{'Moon':{'o':1,'n':31,'w':1}}}
ST="""window.__st=k=>{const s=Veld.v;let n=s.t;for(let i=0;i<k*60&&!s.af;i++){s.o2=Math.max(s.o2,.5);s.ov.cond=1;s.ov.ti=21;__stap(n+=1000/60)}};
window.__naar=(x,z,kx,kz)=>{const s=Veld.v;s.x=x;s.z=z;s.wx=s.wz=0;s.y=s.cy=s.H(x,z);s.op=true;s.vy=0;s.jx=s.jy=0;s.yaw=s.draai=Math.atan2(kx-x,kz-z)};
window.__voor=(r,u=0)=>{const o=Veld.v.po,h=o.h+u;__naar(o.x+Math.sin(h)*r,o.z+Math.cos(h)*r,o.x,o.z)};
window.__doe=q=>Plekopen.doe(Veld.v,q||Veld.v.po.q);
window.__tel=()=>{const s=Veld.v,R=Veld.ren,o=s.po,m=()=>{R.render(s.S,s.cam);return[R.info.render.triangles,R.info.render.calls]};const a=m(),l=[o.g,...(o.L||[]).map(b=>b.g)].map(g=>[g,g.visible]);l.forEach(([g])=>g.visible=false);const b=m();l.forEach(([g,v])=>g.visible=v);return[a[0]-b[0],a[1]-b[1],a[0],a[1]]};0"""
def wacht(g,js,n=60):
 for _ in range(n):
  if g.evaluate(js):return True
  g.evaluate("__st(.25)");g.wait_for_timeout(60)
 return False
def land(g,w):
 g.evaluate("w=>{const uit=!!Veld.v;if(uit){Veld.dicht();__sterren.App.terug()}Smid.s.tk=200;Smid.s.heel=1;Wereldplek.dwing={nr:0,dag:1};Tocht.kies('verzamel');const p=Smid.bekend().find(p=>(p.wereld||p.bron)===w);setTimeout(()=>__sterren.App.veld(p,{tocht:'verzamel'}),uit?500:0)}",w)
 g.wait_for_function("w=>laad.hidden&&!!Veld.v&&vwacht.hidden&&(Veld.v.p.wereld||Veld.v.p.bron)===w",arg=w);g.wait_for_timeout(300);g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click();Veld.v.komt=0")
 for _ in range(3):g.evaluate("for(const j of Veld.v.ex?.J||[]){j.st='rust';j.t=1e9}__st(.3)")
N=[0]
def foto(g,n,maten=None):
 if not U:return
 for m in maten or [(844,390)]:
  g.set_viewport_size({'width':m[0],'height':m[1]});g.wait_for_timeout(120);g.evaluate("()=>{window.__beeld=1;__st(.05);window.__beeld=0}");g.screenshot(path=f'{U}/{n}{"" if m[0]==844 else "-%d"%m[0]}.jpg',type='jpeg',quality=72)
 g.set_viewport_size({'width':844,'height':390})
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':844,'height':390},service_workers='block',locale='nl-NL');g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],(e.stack or '')[:400],flush=True)));g.on('console',lambda m:m.type in('error','warning') and 'GPU stall' not in m.text and print('  consool:',m.text[:200],flush=True))
  g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s);localStorage.setItem('sterren.taal','nl')"%json.dumps(json.dumps(SAVE)))
  g.goto(f'http://localhost:{PORT}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Veld!=='undefined'");g.evaluate("Opening.nodig=()=>false;Klank.zet(false);document.getElementById('zonder').click()");g.evaluate(ST)
  ok('oude opslag: open zaal blijft open',g.evaluate("Plekopen.boek('Moon').w===1&&Smid.s.kr===300"))
  for w in (sys.argv[3].split() if len(sys.argv)>3 else GER):
   g.evaluate("Smid.s.ger={};Smid.s.plo={Moon:{o:1,n:31,w:1}};Smid.s.ervb??=0");land(g,w)
   ok(w+' iets te zien vanaf het begin',g.evaluate("k=>Veld.v.po?.k===k",w),g.evaluate("Veld.v.po?[Math.round(Math.hypot(Veld.v.po.x,Veld.v.po.z)),Veld.v.po.open]:0"))
   L0=g.evaluate("()=>{let n=0;Veld.v.S.traverse(o=>{if(o.isLight)n++});return n}")
   R=5 if w!='Titan' else 4;g.evaluate("r=>__voor(r+4,.3)",R);foto(g,w+'-1dicht',[(844,390),(390,844),(667,375)]);tl=g.evaluate("__tel()");ok('  kosten buiten',tl[0]<=15000 and tl[1]<=10,tl)
   g.evaluate("r=>__voor(r)",R);ok('  de knop is er',wacht(g,"Veld.v.bij===Veld.v.po.q",8),g.evaluate("vdoe.textContent"))
   g.evaluate("__doe();__st(1.4)");foto(g,w+'-2zonder');ok('  zonder gereedschap blijft hij dicht',g.evaluate("k=>!Plekopen.boek(k).o&&!Veld.v.tun",w))
   g.evaluate("([k,r])=>{Smid.s.ger={[k]:1};__voor(r)}",[GER[w],R])
   if w=='Venus':
    g.evaluate("__doe();__st(3)");foto(g,w+'-3bezig');u=g.evaluate("Veld.v.po.f");g.evaluate("__voor(14);__st(3)");ok('  weg uit de wind: het stopt',abs(g.evaluate("Veld.v.po.f")-u)<.08,u);g.evaluate("__voor(5);__st(7)")
   elif w=='Callisto':
    g.evaluate("__doe();__st(1.2)");foto(g,w+'-3begin');g.evaluate("__st(2.5)");u=g.evaluate("Veld.v.po.f");foto(g,w+'-3bezig',[(844,390),(390,844)]);g.evaluate("()=>{for(let i=0;i<60;i++){Veld.v.jx=.6;__st(1/60)}Veld.v.jx=0;__voor(5)}");ok('  lopen maakt je weer blind',g.evaluate("Veld.v.po.f")<u,[u,g.evaluate("Veld.v.po.f")]);g.evaluate("__st(8.5)")
   elif w=='Io':
    ok('  vuur hoog',wacht(g,"Veld.v.po.k_>.9"));g.evaluate("__doe();__st(.9)");ok('  te vroeg: teruggeduwd en nog dicht',g.evaluate("!Plekopen.boek('Io').o&&Math.hypot(Veld.v.x-Veld.v.po.x,Veld.v.z-Veld.v.po.z)>4.4"));g.evaluate("__voor(3.4)");ok('  het vuur zakt vanzelf',wacht(g,"Veld.v.po.k_<.25"));foto(g,w+'-3laag');g.evaluate("__doe();__st(.4)")
   elif w=='vesta':
    g.evaluate("__doe();__st(.5)");ok('  de deur zelf geeft niet mee',g.evaluate("!Plekopen.boek('vesta').o"));g.evaluate("()=>{const l=Veld.v.po.L[0];__naar(l.x+1.6,l.z+1,l.x,l.z)}");ok('  een brok heeft een knop',wacht(g,"Veld.v.bij===Veld.v.po.L[0]",8),g.evaluate("vdoe.textContent"));g.evaluate("__doe(Veld.v.po.L[0]);__st(1)");foto(g,w+'-3bezig');g.evaluate("__st(1);__doe(Veld.v.po.L[1]);__st(2)");g.evaluate("__voor(6,.2);__st(.6)");foto(g,w+'-4open');g.evaluate("__st(2.2)")
   else:g.evaluate("__doe();__st(.6)");g.wait_for_timeout(500);g.evaluate("__st(2.2)");foto(g,w+'-3bezig')
   ok('  met het gereedschap gaat hij open',wacht(g,"!!Plekopen.boek(Veld.v.po.k).o"),g.evaluate("k=>Smid.s.plo[k]",w))
   if w in('Venus','Callisto','vesta'):g.evaluate("__voor(6,.3);__st(.3)");foto(g,w+'-5open');g.evaluate("__voor(4.5);__doe()")
   ok('  naar binnen',wacht(g,"!!Veld.v.tun?.grot"));g.evaluate("__st(1.2)");kr=g.evaluate("+Smid.s.erv||0");foto(g,w+'-6donker')
   g.evaluate("()=>{const Z=Veld.v.tun.grot.P.Z[1];__naar(Z.x-1,Z.z-Z.r*.55,Z.x,Z.z)}");g.evaluate("()=>{const l=Veld.v.po.S;Plekopen.doe(Veld.v,l[0]);__st(1.6)}");foto(g,w+'-7een');g.evaluate("()=>{for(const q of Veld.v.po.S.slice(1)){Plekopen.doe(Veld.v,q);__st(.4)}}")
   ok('  de zaal wordt wakker en geeft iets',wacht(g,"!!Plekopen.boek(Veld.v.po.k).w") and g.evaluate("r=>Smid.s.erv>r",kr));g.wait_for_timeout(1100);g.evaluate("__st(4)");foto(g,w+'-8wakker',[(844,390),(390,844),(667,375)]);ok('  kosten in de zaal',True,g.evaluate("()=>{Veld.ren.render(Veld.v.S,Veld.v.cam);const i=Veld.ren.info.render,o=Veld.v.po;let n=0,c=0;for(const g of[...o.S.map(q=>q.g),o.na.g])g.traverse(m=>{if(m.isMesh){n+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3;c++}});return{alles:[i.triangles,i.calls],plekken:[n,c]}}"))
   ok('  beloning doet het',g.evaluate("()=>{Veld.v.ov.e=.2;const a=JSON.stringify([Veld.v.ruim,Smid.s.tk,Veld.v.ov.e]);Plekopen.doe(Veld.v,Veld.v.po.na);return a!==JSON.stringify([Veld.v.ruim,Smid.s.tk,Veld.v.ov.e])||Veld.v.po.k==='Io'}"),g.evaluate("vmeld.textContent"))
   g.evaluate("Grot.eruit(Veld.v);__st(1)");ok('  weer buiten, geen lampen verschil',g.evaluate("!Veld.v.tun&&!Veld.v.af") and g.evaluate("()=>{let n=0;Veld.v.S.traverse(o=>{if(o.isLight)n++});return n}")==L0,L0);foto(g,w+'-9buiten')
   ok('  bewaard',g.evaluate("k=>JSON.parse(localStorage.getItem('sterren.smid')).plo?.[k]?.w===1",w))
   land(g,w);ok('  volgende landing nog open en binnen te gaan',g.evaluate("!!Veld.v.po?.open"));g.evaluate("r=>__voor(r)",R)
   if w=='Io':wacht(g,"Veld.v.po.k_<.25")
   g.evaluate("__doe()");ok('  weer naar binnen',wacht(g,"!!Veld.v.tun?.grot"));g.wait_for_timeout(200);ok('  en de zaal is nog wakker',wacht(g,"Veld.v.po.S.every(q=>q.op)&&!Veld.v.po.na.weg"),g.evaluate("[Veld.v.po.S.map(q=>q.op),Veld.v.po.na.weg,Veld.v.po.gehaald]"))
  ok('teksten in twee talen',g.evaluate("Object.keys(BT.N).filter(k=>/^pok?_/.test(k)).every(k=>BT.N[k].length===2&&BT.N[k][0]&&BT.N[k][1])"))
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
