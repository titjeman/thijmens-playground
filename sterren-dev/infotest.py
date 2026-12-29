# Informatiepagina's: elke ster, planeet, nevel en elk sterrenbeeld opent zonder fouten. python3 infotest.py <app>
import subprocess,time,sys,os,re,json
from playwright.sync_api import sync_playwright
D=sys.argv[1];P=str(8600+os.getpid()%90);srv=subprocess.Popen(['python3','-m','http.server',P,'-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':390,'height':844});fout=[];g.on('pageerror',lambda e:fout.append(str(e)))
  g.goto(f'http://localhost:{P}/');g.wait_for_timeout(2500);g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("document.getElementById('zonder')?.click()");g.wait_for_timeout(800)
  r=g.evaluate("""async()=>{const A=__sterren.App,O=__sterren.obj,out=[];let i=0;for(const k in O){const o=O[k];A.open(o);const T=document.getElementById('tekst'),Dp=document.getElementById('diep');
   out.push({soort:o.soort,naam:o.naam,lj:!!o.lj,type:T.querySelector('.ty')?.textContent||'',kort:T.querySelector('.kort')?.textContent||'',feit:T.querySelector('dl')?.textContent||'',diep:Dp.textContent});if(++i%200===0)await new Promise(r=>setTimeout(r,0))}A.sluit();return{out,n:A.sterren.length}}""")
  L=r['out'];S=[x for x in L if x['soort']=='ster']
  ok('elke ster heeft een pagina',len(S)==r['n'],(len(S),r['n']))
  ok('elke pagina heeft een naam, soort en uitleg',all(x['naam'] and x['type'] and len(x['kort'])>30 for x in L))
  ok('sterren met afstand tonen hem',all('Afstand' in x['feit'] for x in S if x['lj']))
  fout_t=[(x['naam'],m) for x in L for m in re.findall(r'.{0,20}(?:undefined|NaN|null|\[object|sterrenbeeld \.|\{\w+\}).{0,20}',x['type']+x['kort']+x['feit']+x['diep'])]
  ok('nergens undefined of NaN',not fout_t,fout_t[:5])
  zr=[(x['naam'],x['type']) for x in S if 'superreus' in x['type'] and not re.search(r'super|zware ster',x['diep'])]
  ok('soort en uitleg spreken elkaar niet tegen',not zr,zr[:5])
  ok('geen fouten in de console',not fout,fout[:3])
  b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F),'pagina\'s:',len(L));sys.exit(1 if F else 0)
