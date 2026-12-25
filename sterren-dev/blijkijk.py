# Beelden van de blije werelden, midden in het spel. python3 blijkijk.py [app] [uitmap] [soort:moment,...] [breedxhoog]
# moment: een getal is zoveel stappen ver, f is het feest (3 tellen erna), k is met kaart. Speelt in sneltreinvaart zonder te tekenen en tekent alleen het moment zelf.
import subprocess,time,sys,os,shutil,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/blijkijk';os.makedirs(U,exist_ok=True)
WAAR={'vlieg':'m:Titan','spuit':'x:enceladus','tuin':'x:ceres','klif':'x:miranda','bak':'x:bennu','lied':'s:71683'}
L=(sys.argv[3] if len(sys.argv)>3 else ','.join(f'{k}:{m}' for k in WAAR for m in ('0','half','f'))).split(',');W,B=map(int,(sys.argv[4] if len(sys.argv)>4 else '844x390').split('x'))
K=f'/tmp/bk{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w').write(t.replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;').replace('ren.render(s.S,s.cam)}','if(window.__teken)ren.render(s.S,s.cam)}'))
P=str(8800+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);KAAL=os.environ.get('KAAL');BOT=open(H+'/blijbot.js').read().split('\n',1)[1]
MEET="""()=>{const s=Veld.v,ren=Veld.ren;__teken=1;ren.info.autoReset=false;ren.info.reset();__stap(N+=16);const r=ren.info.render;return[Math.round(r.triangles/1000),r.calls]}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':W,'height':B},locale='nl-NL');g.set_default_timeout(150000);g.on('pageerror',lambda e:print('FOUT',str(e)[:500],flush=True));g.on('console',lambda m:m.type=='warning' and 'GL' not in m.text and 'fetch' not in m.text and print('let op',m.text[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(900);g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);document.getElementById('zonder').click();Opening.nodig=()=>false}")
  for w in dict.fromkeys(q.split(':')[0] for q in L):
   g.evaluate("""w=>{let a=11;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.__teken=0;Smid.s.tk=150;Tocht.kies('blij');const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",WAAR[w])
   g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");g.evaluate("bot=>{window.N=Veld.v.t+20;window.BOT=eval(bot);let was=0;window.stap=()=>{const s=Veld.v,r=BOT();if(r&&r.fase==='spel'){s.jx=r.jx;s.jy=r.jy;s.druk=!!r.druk;if(r.druk&&!was)Blij.druk(s);was=r.druk}else s.jx=s.jy=0;__stap(N+=1000/60)};for(let i=0;i<40;i++)__stap(N+=16)}",'('+BOT+')')
   mx=g.evaluate("Veld.v.bl.max")
   for m in [q.split(':')[1] for q in L if q.split(':')[0]==w]:
    doel=mx//2 if m=='half' else 0 if m in 'fk' else int(m);klaar=f"b.fase==='feest'&&b.ft>{2.3 if m=='f' else 3.4}" if m in 'fk' else f"b.n>={doel}&&b.fase==='spel'";r=None
    for _ in range(80): # niet te lang in een keer rekenen
     r=g.evaluate("""k=>{const b=Veld.v.bl,f=new Function('b','return '+k);for(let i=0;i<500;i++){if(f(b))return 1;stap()}return 0}""",klaar)
     if r:break
    if m not in 'fk0':g.evaluate("n=>{for(let i=0;i<n;i++)stap()}",{'spuit':95,'klif':300,'bak':200,'tuin':200}.get(w,45))
    r=g.evaluate(MEET);g.wait_for_timeout(150);KAAL and g.evaluate('__teken=1;Veld.v.bl.pijl.visible=false;Veld.ren.render(Veld.v.S,Veld.v.cam)') and 0;KAAL and g.add_style_tag(content='#veld>*:not(#vcv){display:none!important}');g.screenshot(path=f'{U}/{w}-{m}.png');g.evaluate("__teken=0");print(w,m,'driehoeken/opdrachten',r,'tellen',g.evaluate("Math.round(Veld.v.duurt)"),'score',g.evaluate("[Veld.v.bl.best,Veld.v.bl.score]"),flush=True)
   g.evaluate("()=>{Veld.v.bl.fase='spel';Veld.einde(true);Veld.dicht();__sterren.App.terug()}");g.wait_for_timeout(400)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
