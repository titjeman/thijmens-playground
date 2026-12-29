# Hoe lang duurt een tocht, en maak je de avond en de nacht mee? Speelt nieuweling.py (dezelfde bot) voor een beginner en een ervaren speler.
# python3 tochtduur.py [app] [uitmap] [werelden, met komma's] [tochten=6] [wie=beginner|ervaren|alle]
# beginner: basispak, kent geen dieren, gaat terug als zijn lucht opraakt of zijn pak waarschuwt. ervaren: pakniveau 2, kent de dieren, vult aan de lander een keer bij en gaat verder.
# pak=5: zelfde ervaren speler met een ander pakniveau.
# Per tocht: hoe lang, hoe hoog de zon stond aan het eind, en hoeveel tellen van de nacht je zag.
import subprocess,time,sys,os,json,re,shutil,statistics
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';A=[a for a in sys.argv[3:] if '=' not in a];KW=dict(a.split('=') for a in sys.argv[3:] if '=' in a)
WL=(A[0] if A else 'p:Mars,p:Mercury,p:Venus,p:Moon,m:Io,m:Europa,m:Ganymede,m:Callisto,m:Titan,p:Pluto,x:ceres,s:32349').split(',');N=int(KW.get('tochten','6'));WIE=['beginner','ervaren'] if KW.get('wie','alle')=='alle' else [KW['wie']]
K='/tmp/tochtduur%d'%os.getpid();shutil.copytree(D,K);f=K+'/veld.js';t=open(f,encoding='utf-8').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t;open(f,'w',encoding='utf-8').write(t.replace('ren.render(s.S,s.cam)','0').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
srv=subprocess.Popen(['python3','-m','http.server','8291','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
B=re.search(r'BOT=r"""(.*?)"""',open(H+'/nieuweling.py',encoding='utf-8').read(),re.S)[1]
def r(a,b):
 global B;assert B.count(a)==1,a;B=B.replace(a,b)
r("t>200||s.o2<.45||","s.o2<.35||")
r("if(q.L){u.thuis=1;break}","if(q.L){if(VAARDIG&&!u.vol&&s.flessen>0&&s.kg<s.max*.95&&!s.ov.lek&&s.ov.dosis<.6&&s.ov.ti>12&&s.ov.ti<30){u.vol=1;s.flessen--;s.o2=1;continue}u.thuis=1;break}")
r("while(t<max&&!s.af){","while(t<max&&!s.af){{const d=s.dn;if(d&&!d.uit){u.h=d.h;if(d.h<2.5&&u.onder==null)u.onder=t;if(d.op){u.nacht=(u.nacht||0)+(t-(u.vt??t));u.donker??=t}}u.vt=t}")
r("return{verloop:","return{h:u.h==null?null:Math.round(u.h),onder:u.onder==null?null:Math.round(u.onder),nacht:Math.round(u.nacht||0),om:s.o2<.36?'lucht':s.kg>s.max*.94?'tas':s.ov.ti<12?'kou':s.ov.ti>30?'hitte':'anders',tel:Math.round(s.dn?.tel||0),tank:Math.round(s.duur),jager:e?.sid,verloop:")
RED=open(H+'/red.js',encoding='utf-8').read()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader']);UIT={}
  for w in WL:
   for wie in WIE:
    R=[]
    for i in range(N):
     c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(150000);g.goto('http://localhost:8291/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'&&typeof Tocht!=='undefined'")
     g.evaluate("([v,p])=>{Smid.s.welkom=1;Smid.s.vl=v;Smid.s.leer=5;Smid.s.uitl={};Smid.s.tikh=1;Smid.s.sch=Object.fromEntries(['zuurstof','warm','koel','straling','pantser','energie','ruim'].map(k=>[k,p]));document.getElementById('zonder').click()}",[3,0] if wie=='beginner' else [25,int(KW.get('pak','2'))])
     g.evaluate("([w,k])=>{const A=__sterren.App,o=A.obj[w];try{Tocht.kies(k)}catch{}A.veld(w[0]==='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort==='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{zaad:Math.random()*1e9|0})}",[w,('verzamel','ontdek','expeditie')[i%3]]);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden")
     g.evaluate(RED+';0');x=g.evaluate(B.replace('SNEL','true').replace('VAARDIG','true' if wie=='ervaren' else 'false').replace('KIJKT','true'),[720]);R.append({k:x[k] for k in('t','h','onder','nacht','tank','thuis','reden','soort','jager','om','tel')});c.close()
    tt=sorted(x['t'] for x in R);UIT[w+' '+wie]=R;print(f"{w:<11}{wie:<9} duur {tt} midden {statistics.median(tt):.0f} | tank {R[0]['tank']} | zon onder gezien {sum(x['onder'] is not None for x in R)}/{N} | nacht gezien {sum(x['nacht']>=10 for x in R)}/{N}, tellen {[x['nacht'] for x in R]} | tel {R[0]['tel']} | terug door {[x['om'] for x in R]} | thuis {sum(x['thuis'] for x in R)} | {[x['reden'][:18] for x in R if not x['thuis']]}",flush=True)
  b.close()
finally:srv.kill();time.sleep(.3);shutil.rmtree(K,ignore_errors=True)
