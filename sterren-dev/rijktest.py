# Rijke werelden: haalt een speler overal bij, hoe lang is hij bezig, en hoe moeilijk is het verstopte spel?
# python3 rijktest.py [app] [werelden] [delen]    werelden: vlieg,spuit,tuin,klif,bak,jungle,kloof,diep,nacht   delen: zonder,met,spel,opslag
# Speelt in sneltreinvaart zonder te tekenen, met dezelfde stok en knop als een vinger. Tijden zijn speeltijd. De bot kent de wereld niet: hij ziet alleen wat voor hem in beeld is, en kijkt drie tellen rond bij elke nieuwe plek en elk monster.
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';WAAR={'vlieg':'m:Titan','spuit':'x:enceladus','tuin':'x:ceres','klif':'x:miranda','bak':'x:bennu','jungle':'s:71683','kloof':'s:37279','diep':'s:24608','nacht':'s:15863'}
k_ij=lambda w:w if w in WAAR else next((k for k,v in WAAR.items() if v==w),'')
WW=(sys.argv[2] if len(sys.argv)>2 else ','.join(WAAR)).split(',');DEEL=(sys.argv[3] if len(sys.argv)>3 else 'zonder,met,spel,opslag').split(',');POG=int(os.environ.get('POGINGEN','12'))
K=f'/tmp/rt{os.getpid()}';shutil.copytree(D,K);subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','}'))
P=str(8500+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];E=[];BOT=open(H+'/rijkbot.js').read().split('\n',2)[2]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else str(x)[:500],flush=True)
 if not v:F.append(n)
def fout(e):
 E.append(str(e))
 if len(E)<4:print('FOUT',str(e)[:400],flush=True)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390},locale='nl-NL');g.set_default_timeout(150000);g.on('pageerror',fout)
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}");g.wait_for_function("typeof Meet!=='undefined'")
  def land(w,dwing,sleutel=False):
   g.evaluate("""([w,k,d,sl])=>{Smid.s.tk=150;Smid.s.rk={};window.__rb=null;for(const i in Rijk.dwing)delete Rijk.dwing[i];const ka=Rijk.L[k]?.kansen||{};for(const i in ka)Rijk.dwing[i]=d==='alles'?true:d===i;if(sl)for(const i in Monster.L){const s=Monster.L[i].geeft?.sleutel;if(s&&Monster.L[i].w===k)Monster.S().sl[s]=1}Tocht.kies('blij');const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",[WAAR[w],w,dwing,sleutel])
   g.wait_for_function("laad.hidden&&!!Veld.v?.bl?.rijk&&!Veld.v.af&&vwacht.hidden",timeout=60000);g.wait_for_timeout(200);g.evaluate("bot=>{window.N=Veld.v.t+20;window.BOT=eval(bot);let was=0;window.stap=o=>{const s=Veld.v,r=BOT(o);if(r){s.jx=r.jx;s.jy=r.jy;s.druk=!!r.druk;if(r.druk&&!was)Blij.druk(s);was=r.druk}if(s.duurt-(window.__pt||0)>1||s.duurt<(window.__pt||0)){__pt=s.duurt;(s.pad??=[]).push([Math.round(s.duurt),Math.round(s.x),Math.round(s.z)])}__stap(N+=1000/60);return r}}",'('+BOT+')')
   if k_ij(w) in('spuit','tuin'):g.evaluate(open(H+'/ijsweg.js').read().split('\n',1)[1])
  def weg():g.evaluate("()=>{Veld.v&&Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(300)
  def speel(o,tellen):
   for _ in range(int(tellen/10)):
    if g.evaluate("o=>{for(let i=0;i<600;i++){const r=stap(o);if(!r||r.klaar)return 1}return 0}",o):break
  for w in WW:
   if not g.evaluate("w=>!!Rijk.L[w]",w):print('   ',w,'is nog niet rijk');continue
   for deel in [q for q in('zonder','met') if q in DEEL]:
    land(w,'niets' if deel=='zonder' else 'alles',deel=='met');speel({'kijk':3,'lui':.3,'zoek':1,'spel':deel=='met'},900)
    r=g.evaluate("""()=>{const s=Veld.v,b=s.bl,R=b.rijk,l=Rijk.gebeurd,t=l.map(q=>q.t).sort((a,b)=>a-b);let gat=0;t.reduce((a,c)=>(gat=Math.max(gat,c-a),c),0);const gaten=[];t.forEach((c,i)=>{if(i&&c-t[i-1]>25)gaten.push(Math.round(t[i-1])+'-'+Math.round(c)+': '+(s.pad||[]).filter(q=>q[0]>=t[i-1]&&q[0]<=c&&q[0]%8<1).map(q=>q[1]+','+q[2]).join(' '))});return{gaten,duur:Math.round(s.duurt),mon:b.mon||[],alle:Monster.van(b.w),plek:R.plekken.filter(q=>q.klaar).length+'/'+R.plekken.length,open:R.plekken.filter(q=>!q.klaar).map(q=>q.id),gat:Math.round(gat),reeks:R.reeksen.map(q=>q.id+' '+q.n+'/'+q.p.length),op:__rb.lijst||[],log:l.map(q=>q.t+' '+q.wat+' '+q.id)}}""")
    print(f"   {w} {deel} spel: {r['duur']} tellen ({r['duur']/60:.1f} min) voor wie er voor het eerst is; {len(r['log'])} gebeurtenissen, langste gat {r['gat']}, plekken {r['plek']}, {r['reeks']}");print('     ',' | '.join(r['log'])[:4000]);print('      gaten langer dan 25 tellen (x,z elke 8 tellen):',' || '.join(r['gaten']));r['op'] and print('      opgegeven:',r['op'])
    # en nu een speler die alles weet te liggen: is het er echt te halen?
    weg();land(w,'niets' if deel=='zonder' else 'alles',deel=='met');speel({'kijk':0,'lui':0,'spel':deel=='met'},900);r=g.evaluate("""()=>{const s=Veld.v,b=s.bl,R=b.rijk;return{duur:Math.round(s.duurt),mon:b.mon||[],alle:Monster.van(b.w),open:R.plekken.filter(q=>!q.klaar).map(q=>q.id),op:__rb.lijst||[],reeks:R.reeksen.filter(q=>q.n<q.p.length).map(q=>q.id+' '+q.n+'/'+q.p.length)}}""");print(f"   {w} {deel} spel, wie de weg weet: {r['duur']} tellen, {len(r['mon'])}/{len(r['alle'])} monsters, opgegeven {r['op']}, niet af {r['reeks']}")
    mis=[i for i in r['alle'] if i not in r['mon']];bijz=g.evaluate("w=>Object.keys(Monster.L).filter(i=>Monster.L[i].w===w&&Monster.L[i].z===3)",w)
    if deel=='zonder':ok(w+': alle plekken bereikt',not r['open'],r['open']);ok(w+': bijna alle monsters te halen zonder spel',len(mis)<=2,mis)
    else:ok(w+': met spel en sleutel kan elk monster',not mis or mis==bijz,mis)
    weg()
   if 'spel' in DEEL:
    land(w,'alles',True);sp=g.evaluate("()=>Veld.v.bl.rijk.spellen.map(q=>q.id)")
    for id in sp:
     for niv in (1,2,3):
      uit=[]
      for naam,lui in(('goed',0),('onhandig',1)):
       n=g.evaluate("""async([id,niv,lui,pog])=>{const s=Veld.v,R=s.bl.rijk,S=R.spellen.find(q=>q.id===id);let ja=0,tt=0;for(let k=0;k<pog;k++){for(let i=0;i<900&&(s.bl.fase==='feest'||R.bezig);i++)__stap(N+=1000/60);Monster.S().nv[id]=niv-1;S.rust=0;window.__rb=null;s.x=S.x+2;s.z=S.z;s.y=s.cy=s.H(s.x,s.z);s.op=true;s.bl.vlucht=null;s.wx=s.wz=0;const l0=Rijk.gebeurd.length,t0=s.duurt;S.start();let i=0;for(;i<60*200&&R.bezig;i++)stap({lui});tt+=s.duurt-t0;if(R.bezig)S.mis();ja+=Rijk.gebeurd.slice(l0).some(q=>q.wat==='gehaald')}return[ja,Math.round(tt/pog)]}""",[id,niv,lui,POG]);uit.append(f"{naam} {n[0]}/{POG} in {n[1]} tellen")
      print(f"    spel {id} niveau {niv}: {', '.join(uit)}",flush=True)
    weg()
   if 'opslag' in DEEL:
    land(w,'niets');r=g.evaluate("""w=>{const s=Veld.v,id=Monster.van(w)[0];Monster.pak(s,id,s.x,s.y,s.z);const o=JSON.parse(localStorage.getItem('sterren.smid')||'{}');return[id,o.rk?.p?.[id]]}""",w);ok(w+': een potje staat meteen in de opslag',r[1]==1,r);weg()
  ok('geen fouten in de bladzijde',not E,E[:2]);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR' if not F else f'{len(F)} MIS');sys.exit(bool(F))
