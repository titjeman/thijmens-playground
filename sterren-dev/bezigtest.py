# Speelt elke eigen bezigheid uit met vaste klok, plus nest, meesterstukken, doelen en voortgang meenemen. python3 bezigtest.py <app>
import subprocess,time,sys,shutil,os
from playwright.sync_api import sync_playwright
D=sys.argv[1];PORT=8500+os.getpid()%90;K=f'/tmp/bz{PORT}';shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read()
a='ren.render(s.S,s.cam)';b_='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t and b_ in t
open(f,'w').write(t.replace(a,'0').replace(b_,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'));F=[]
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
INIT="""window.__st=k=>{const s=Veld.v;let n=s.t;for(let i=0;i<k*60&&!s.af;i++)__stap(n+=1000/60)};
window.__goed=()=>{const s=Veld.v,o=s.ov;s.o2=1;o.cond=1;o.ti=21;o.dosis=0;o.heel=1;o.lek=0;o.e=1};
window.__naar=(x,z)=>{const s=Veld.v;s.x=x;s.z=z;s.wx=s.wz=0;s.y=s.cy=s.H(x,z);s.op=true;s.hop=false;s.vy=0;s.jx=s.jy=0};
window.__klik=()=>{__st(.25);if(Veld.v.bij&&Veld.v.bij!=='lander')vdoe.click()};
window.__klikop=q=>{/* wat er toevallig naast staat mag de knop niet wegkapen: even buiten bereik */const s=Veld.v,w=s.dk.filter(o=>o!==q&&!o.weg&&Math.hypot(o.x-q.x,o.z-q.z)<7);for(const o of w)o.weg=true;__naar(q.x+.7,q.z);for(let i=0;i<24&&s.bij!==q;i++){__goed();__st(.25);__naar(q.x+.7,q.z)}const goed=s.bij===q;if(goed)vdoe.click();for(const o of w)o.weg=false;return goed};0"""
SPEEL="""()=>{const s=Veld.v,W=s.W,o=s.ov;if(!W)return{w:null};for(const j of s.ex.J||[]){j.st='rust';j.t=1e9}o.weer=1e9;o.zones=[];let t=0;const L=id=>s.dk.filter(q=>q.id===id&&!q.weg),koudst=[21],R={w:W.w};
 const loop=k=>{__st(k);t+=k;koudst[0]=Math.min(koudst[0],o.ti)};
 if(['schaduw','spiegel','luister'].includes(W.w)){for(const q of s.dk.filter(q=>q.sta)){__goed();__naar(q.x+.6,q.z);for(let i=0;i<30&&!q.weg;i++)loop(.5);R.ti=+o.ti.toFixed(1)}}
 if(W.w==='toon'){const q=L('toon').sort((a,b)=>a.nr-b.nr);const tik=q=>{const a=Math.atan2(q.x,q.z);__naar(q.x+1.3,q.z);s.bij=q;Eigen.doe(s,q)};tik(q[2]);R.fout=W.n;for(const x of q)tik(x)}
 if(W.w==='keten'){for(const q of L('licht').sort((a,b)=>a.nr-b.nr)){__naar(q.x+.8,q.z);__klik();loop(1)}}
 if(W.w==='zweef'){for(const q of W.l){__goed();__naar(q.x,q.z);loop(.1);vspring.onpointerdown();for(let i=0;i<12;i++)loop(.1);if(W.klaar)break;loop(1.5)}}
 if(W.w==='magneet'){for(const q of W.l){__naar(q.x+1,q.z);__klik();loop(.2)}}
 if(W.w==='hoos'){for(let i=0;i<60&&!W.klaar;i++){const q=s.e.l[0];__goed();__naar(q.x,q.z);loop(.4)}}
 if(W.w==='pluim'){for(let k=0;k<3;k++){const q=s.e.l[k];__goed();for(let i=0;i<60;i++){if(s.op)__naar(q.x,q.z);loop(.25);if(W.n>k)break}for(let i=0;i<80&&!s.op;i++)loop(.25)}}
 if(W.w==='lava'){for(let k=0;k<40&&!W.klaar;k++){__goed();if(k%2===0)__naar(40,20+k);s.e.k=99;loop(3.2);const q=L('lava').at(-1);if(q){__naar(q.x+.6,q.z);__klik()}}}
 if(W.w==='bloem'){const q=L('bloem');__naar(q[0].x+5,q[0].z);s.yaw=-Math.PI/2;s.houd=true;s.jy=1;loop(.6);s.jy=0;R.dicht=q[0].open<.6;for(const x of q){__naar(x.x+.7,x.z);loop(6);__klik();if(W.klaar)break}}
 if(W.w==='vlamvang'){for(let k=0;k<2;k++){s.e.k=1e3;s.e.let=0;for(let i=0;i<40;i++){__goed();__naar(50+k,40);s.blok=[];loop(.5);if(W.n>k)break}loop(4)}}
 if(W.w==='gloei'){const q=L('gloei');R.klik=__klikop(q[0]);R.metlamp=W.n;s.ex.lampAan=false;for(const x of q){__klikop(x);if(W.klaar)break}}
 R.klaar=W.klaar;R.n=W.n;R.t=+t.toFixed(0);s.ex.k=1;__goed();__naar(4.6,0);loop(.5);R.ger=Bezig.heeft(W.w);return R}"""
NEST="""()=>{const s=Veld.v;for(const j of s.ex.J||[])j.st='rust',j.t=1e9;let q=s.dk.find(q=>q.id==='spoor');/* vriendelijke wereld: geen nest bij de landing, het dier graaft het voor je op zodra jullie vrienden zijn (dieren.js) */if(!q&&s.dieren?.l.length){const d=s.dieren.l[0];s.dieren.vriend=1;d.st='wijs';d.doel=[d.x+2.5,d.z];for(let i=0;i<90&&!q;i++){__goed();if(d.st==='wijs')__naar(d.x+3,d.z+3);__st(.5);q=s.dk.find(q=>q.id==='spoor')}}if(!q)return{a:0,z:0,buit:0,relik:null,id:Nest.id(s.p),geen:s.dieren?.k||'geen dier'};const a=!!q.zicht;__naar(4.6,8);s.scan=0;s.ov.scan=0;vscan.disabled=false;vscan.click();const z=q.zicht,dbg=[s.ov.e,s.ov.scan,vscan.disabled,s.scan,!!s.tun,vmeld.textContent];const klik=__klikop(q);const buit=s.dk.filter(o=>o.s==='stof'&&Math.hypot(o.x-q.x,o.z-q.z)<5).length;return{klik,a,z,dbg:z?0:dbg,buit,relik:s.relik,id:Nest.id(s.p)}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],(e.stack or '')[:500])));g.goto(f'http://localhost:{PORT}/');g.wait_for_selector('#start:not([hidden])',timeout=120000);g.wait_for_function("typeof Meet!=='undefined'&&typeof Veld!=='undefined'&&!!window.__sterren?.App?.obj?.['p:Moon']",timeout=120000);g.evaluate("document.getElementById('zonder').click()");g.evaluate(INIT)
  for w in (next((a for a in sys.argv[2:] if '/' not in a),'') or 'p:Moon p:Mercury p:Mars m:Io m:Europa m:Callisto p:Pluto x:enceladus x:bennu x:psyche s:91262 s:21421 s:65474 m:Titan').split():
   g.evaluate("""w=>{Smid.s.vl=9;Smid.s.leer=9;Smid.s.kernen=3;Smid.s.tk=150;Smid.s.heel=1;Smid.s.sch={schild:4,motor:2,ruim:1};const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0")
   r=g.evaluate(SPEEL);tk=g.evaluate("()=>[...document.querySelectorAll('#vhud *,#veld button')].filter(e=>!e.children.length&&e.offsetParent).map(e=>e.textContent).filter(t=>/\\d+\\/\\d+|Klussen|Gooi|Kern \\d/.test(t))");ok('  scherm zonder tellers',not tk,tk);ok(w,w=='m:Titan' and r['w'] is None or r.get('klaar') and r.get('ger'),r);n=g.evaluate(NEST);ok('  nest',w=='m:Titan' and n['id'] is None or n['z'] and n['buit']>=2 and n['relik'] is not None,n)
   g.evaluate("(()=>{const s=Veld.v;__goed();s.kg=0;s.tas={};__naar(0,6);s.af=false;s.ex.klaarV=1;__sterren.App.terug()})()");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.wait_for_timeout(250);ok('  thuis',w=='m:Titan' or g.evaluate("k=>Nest.heeft(k)",n['id']));g.evaluate("(document.querySelector('[data-u=verder]')??document.querySelector('[data-u=basis]'))?.click()");g.wait_for_timeout(400)
  r=g.evaluate("()=>{const a=Nest.maak('long')||Nest.maak('hart');Smid.s.rel=Object.fromEntries(Nest.PLEK.map(k=>[k,1]));const m=Object.keys(Nest.MEESTER).map(k=>Nest.maak(k)||Nest.meester(k));return{a,m,som:Object.values(Nest.MEESTER).flat().sort().join()===[...Nest.PLEK].sort().join()}}");ok('meesterstukken: elke vondst precies een keer nodig',not r['a'] and all(r['m']) and r['som'],r)
  r=g.evaluate("()=>{const c=Doelen.code();const voor=Smid.s.kernen;const slecht=Doelen.leesCode('SMID1.abc')||Doelen.leesCode('x');Smid.s.kernen=0;Smid.bewaar();const goed=Doelen.leesCode(c);window.OPSLAG_DICHT=0;Smid.s.kernen=voor;return{slecht,goed,terug:JSON.parse(localStorage['sterren.smid']).kernen,voor,len:c.length}}");ok('voortgang als code',not r['slecht'] and r['goed'] and r['terug']==r['voor'],r)
  r=g.evaluate("()=>{const S=Smid.s;S.nvl=Math.max(20,S.nvl||1);S.ger=Object.fromEntries(Bezig.GER.map(k=>[k,1]));S.ut={a:1,b:1,c:1};S.sets={lood:1};S.kern={Maan:1,Europa:1,Pluto:1};S.onderz={Moon:1};S.min={hematiet:1};for(const k in Smid.BOUW)S.geb[k]=1;const n=Doelen.LIJST.filter(Doelen.af).length;for(const q of Doelen.LIJST)Doelen.pak(q[0]);const a=Overleven.kan.warm();Doelen.zetZwaar(1);return{n,mis:Doelen.LIJST.filter(q=>!Doelen.af(q)).map(q=>[q[0],q[1](),q[2]]),uit:Doelen.uit(),zw:Overleven.kan.warm()<a,dubbel:Doelen.pak('land')}}");ok('alle doelen haalbaar, zware stand telt',r['n']==16 and r['uit'] and r['zw'] and not r['dubbel'],r)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
