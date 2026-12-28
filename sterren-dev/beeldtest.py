# Test van modellen, beeldkwaliteit en meetstand. python3 beeldtest.py [app] [uitmap]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/beeldtest';os.makedirs(U,exist_ok=True)
P=str(9650+os.getpid()%200);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);fout=[];ok=[]
def eis(n,w,x=''):
 (ok if w else fout).append(n);print('goed ' if w else 'FOUT ',n,x,flush=True)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);c=b.new_context(viewport={'width':844,'height':390},permissions=['clipboard-read','clipboard-write']);g=c.new_page();g.on('pageerror',lambda e:fout.append(str(e)[:300]))
  g.goto(f'http://localhost:{P}/');g.wait_for_function("document.readyState==='complete'&&typeof Meet!=='undefined'",timeout=60000);g.wait_for_timeout(900);eis('zonder ?meet staat er niets',g.evaluate("!document.getElementById('meet')&&Meet===null"))
  g.goto(f'http://localhost:{P}/?meet');g.wait_for_function("document.readyState==='complete'&&typeof Meet!=='undefined'",timeout=60000);g.wait_for_timeout(2600);eis('meetstand in de kijker',g.evaluate("document.getElementById('meet')?.textContent.includes('kijker')"),g.evaluate("document.getElementById('meet')?.textContent.slice(0,90)"))
  g.screenshot(path=U+'/meet_kijker.png')
  # regeling: nagespeelde beeldtijden
  r=g.evaluate("""()=>{const oud=Instel.S.kwal;Instel.S.kwal='auto';const speel=f=>{const v={},l=[];let n=1e6,px=1.75;for(let i=0;i<9000;i++){const dt=f(px,i);n+=dt*1000;Kwaliteit.tik(v,dt,n,1.75,(p)=>{if(p!==px)l.push([Math.round((n-1e6)/1000),p]);px=v.kwal=p})}return{l,px}};const r={snel:speel(()=>1/60),traag:speel(px=>.012+.014*px*px),rand:speel((px,i)=>px>1.3?.034:.0166),schok:speel((px,i)=>i%200<3?.3:1/60)};Instel.S.kwal=oud;return r}""")
  eis('snel toestel: geen stap omlaag',all(q[1]>=1.75 for q in r['snel']['l']),r['snel']);eis('traag toestel zakt tot het past',r['traag']['px']<1.3 and len(r['traag']['l'])<=5,r['traag']);eis('op de grens: springt niet heen en weer',len(r['rand']['l'])<=5,r['rand']);eis('een los haperingetje telt niet',r['schok']['l']==[],r['schok'])
  g.evaluate("()=>{Smid.s.vl=9;Smid.s.leer=9;Smid.s.tk=150;document.getElementById('zonder').click()}")
  for w in ['p:Moon','s:27989']:
   g.evaluate("""w=>{Smid.s.tk=150;const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",w);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=120000);g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0");g.wait_for_timeout(1500)
   a=g.evaluate("""()=>{const s=Veld.v,n=o=>{let k=0;o.traverse(q=>{if(q.isMesh)k++});return k},ik=s.ik;return{api:ik.arm.length===2&&ik.been.length===2&&!!ik.arm[0].on&&!!ik.been[1].on&&!!ik.vl&&!!ik.lf&&!!ik.helm&&!!s.la.baken,pak:n(ik),lander:n(s.la),jagers:(s.ex.J||[]).map(j=>n(j.g)),stil:s.ik.position.y}}""");eis(w+' onderdelen en aantal losse vormen',a['api'] and a['pak']<=20 and a['lander']<=4 and all(q<=65 for q in a['jagers']),a)
   # lopen: benen bewegen, en stil sta je weer rechtop
   # de grootste zwaai over twintig beelden, niet één moment: halverwege een stap staat een been even recht. Wachten telt in beelden, want deze machine tekent er soms maar een paar per tel
   g.evaluate("Veld.v.jy=1");h=g.evaluate("(async()=>{let m=0;const b=Veld.v.ik.been[0],t=performance.now();for(let i=0;i<20||performance.now()-t<1500;i++){await new Promise(requestAnimationFrame);m=Math.max(m,Math.abs(b.rotation.x)+Math.abs(b.on.rotation.x));if(performance.now()-t>40000)break}window.bpt=Math.round((performance.now()-t)/20);return m})()");print('beeldtijd hooguit',g.evaluate("bpt"),'ms');g.evaluate("Veld.v.jy=0");h0=g.evaluate("(async()=>{const b=Veld.v.ik.been[0],t=performance.now();for(let i=0;i<50||performance.now()-t<2500;i++){await new Promise(requestAnimationFrame);if(performance.now()-t>45000)break}return Math.abs(b.rotation.x)})()");eis(w+' loopt en komt tot rust',h>.1 and h0<.12,(round(h,2),round(h0,2)))
   if w=='p:Moon':
    t=g.evaluate("document.getElementById('meet').textContent");eis('meetstand in de landing',('landing Moon' in t) and ('driehoeken' in t or 'triangles' in t),t[:150]);g.screenshot(path=U+'/meet_landing.png');k=g.locator('#meet button').bounding_box();eis('knop groot genoeg',k['height']>=44);g.locator('#meet button').click();g.wait_for_timeout(300);t=g.evaluate("navigator.clipboard.readText()");open(U+'/meting.txt','w').write(t);eis('kopieert tekst met toestel, versie, kijker en landing',all(q in t for q in['Mozilla','versie','kijker:','landing Moon:','ms','driehoeken','tekenopdrachten','Laadtijden']),t[:60])
   g.evaluate("(()=>{const s=Veld.v;s.kg=0;s.tas={};s.x=0;s.z=6;if(s.ex)s.ex.klaarV=1;Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(500)
  b.close()
finally:srv.kill()
print(f'{len(ok)} goed, {len(fout)} fout',fout);sys.exit(1 if fout else 0)
