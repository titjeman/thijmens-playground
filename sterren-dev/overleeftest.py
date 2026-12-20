# Overlevingssysteem, met vaste klok en zonder beeld. python3 overleeftest.py <app> [tijden]
# 1 elke noodsituatie en haar oplossing, 2 doodgaan en je rugzak terughalen, 3 opslaan en laden, 4 (tijden) hoe lang je het per wereld volhoudt bij pakniveau 0, 2 en 4
import subprocess,time,sys,shutil,json,os
from playwright.sync_api import sync_playwright
D=sys.argv[1];PORT=8600+os.getpid()%90;K=f'/tmp/ovt{PORT}';shutil.copytree(D,K);f=K+'/veld.js';t=open(f).read()
a='ren.render(s.S,s.cam)';b_='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t and b_ in t
open(f,'w').write(t.replace(a,'0').replace(b_,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'));F=[]
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x,flush=True)
 if not v:F.append(n)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:(F.append(str(e)),print('FOUT',str(e)[:300],(e.stack or '')[:500])));g.goto(f'http://localhost:{PORT}/');g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()")
  g.evaluate("window.__st=k=>{const s=Veld.v;let n=s.t;for(let i=0;i<k*60&&!s.af;i++)__stap(n+=1000/60)};window.__rust=()=>{const s=Veld.v;for(const j of s.ex.J||[])j.st='rust',j.t=1e9;s.ov.weer=1e9;if(s.e)s.e.w=1e9};0")
  def op(w,pk,extra='0'):
   g.evaluate("""([w,pk])=>{Smid.s.vl=9;Smid.s.leer=9;Smid.s.kernen=3;Smid.s.tk=100;Smid.s.heel=1;Smid.s.sch={schild:pk,motor:2,ruim:1};Smid.s.geb.garage=1;const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",[w,pk]);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v",timeout=90000);g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0;__rust()")
  def uit():
   g.evaluate("(()=>{const s=Veld.v;if(s&&!s.af){s.kg=0;s.tas={};s.x=0;s.z=6;__sterren.App.terug()}})()");g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()");g.wait_for_timeout(250)
   if not g.evaluate("!!document.querySelector('[data-u]')"): g.wait_for_timeout(2200)
   g.evaluate("(document.querySelector('[data-u=verder]')??document.querySelector('[data-u=basis]'))?.click()");g.wait_for_timeout(400);g.evaluate("if(!document.getElementById('basis').hidden)__sterren.App.terug()");g.wait_for_timeout(200)
  ver="s.x=44;s.z=10;s.y=s.H(44,10);s.ov.zones=[];"
  op('p:Moon',1);r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"const a=s.o2;__st(10);const n=a-s.o2;Overleven.lek(s);const c=s.o2;__st(10);const l=c-s.o2;const kn=vnood.textContent;vnood.click();__st(4);return{n,l,kn,lek:o.lek,kit:o.v.kit}}");ok('lek kost zuurstof en kit dicht hem',r['l']>r['n']*2 and r['lek']==0 and r['kit']==0,r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;Overleven.lek(s);__st(.5);vnood.click();__st(7);const t=o.tape;s.x=3;s.z=3;__st(1);return{t,lek:o.lek,tape:o.tape}}");ok('zonder kit: tape, en de lander dicht hem echt',r['t']==1 and r['lek']==0,r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"o.e=.1;o.v.cel=1;__st(.5);const a=vnood.textContent;vnood.click();__st(.5);const e=o.e;o.e=.0;vscan.click();const g=s.scan;s.x=3;s.z=3;__st(9);return{a,e,geen:g,laad:o.e}}");ok('accu: wisselen, geen scan zonder stroom, laden bij lander',r['e']>.5 and not r['geen'] and r['laad']>.8,r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"Overleven.scannerStuk(s);__st(.5);s.scan=0;vscan.click();const a=s.scan;vnood.click();__st(6);vscan.click();return{a,b:s.scan,stuk:o.scan}}");ok('scanner stuk en opnieuw opstarten',not r['a'] and r['b']>3 and not r['stuk'],r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"Expeditie.begStorm(s,8,1);__st(9);const a=o.dosis;__st(8);const u=o.dosis,e=o.e;__st(5);return{voor:a,na:u,storm:!!s.ex.storm,scan:o.scan}}");ok('zonnestorm geeft straling en valt te schuilen',r['na']>.25 and not r['storm'] and r['scan']==1,r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;o.dosis=0;s.x=2;s.z=4;Expeditie.begStorm(s,8,0);__st(20);return o.dosis}");ok('bij de lander blijf je veilig',r<.05,r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"o.heel=1;o.lek=0;s.op=false;s.y=s.H(44,10)+40;s.vy=0;__st(9);const a=o.heel;return a}");ok('een diepe val beschadigt je pak',r<1,r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"s.wagen.x=45;s.wagen.z=10;Overleven.vast(s);__st(1);const b=s.bij;vdoe.click();__st(6);return{b,vast:s.wagen.vast}}");ok('wagen losgraven',r['b']=='wagen' and not r['vast'],r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"o.v.kist=1;Veld.pak({ilmeniet:8,maanbasalt:20});const z=s.stijf;__st(1);const tr=s.stijf;Overleven.doe(s,'kist');__st(1);vdoe.click();__st(.3);return{kg:s.kg,ruim:s.ruim,tr}}");ok('veldkist bergt 25 kg, vol lopen is trager',r['kg']<13 and r['ruim'].get('titaan')==8 and r['tr']<=1,r)
  uit()
  # ijs breekt, zacht lopen niet
  op('m:Europa',3);r=g.evaluate("""()=>{const s=Veld.v,o=s.ov,l=o.zones.filter(z=>!z.weg);const over=(z,j)=>{s.x=z.x-z.r;s.z=z.z;s.yaw=s.draai=Math.PI/2;s.y=s.H(s.x,s.z);s.op=true;s.houd=true;s.jx=0;s.jy=j;for(let i=0;i<40&&s.x<z.x+z.r&&!z.weg;i++)__st(.25);s.jy=0;return!!z.weg};const h=o.heel;const zacht=over(l[0],.3),hard=over(l[1],.85);return{zacht,hard,heel:o.heel}}""");ok('dun ijs: zacht eroverheen kan, rennen breekt het',not r['zacht'] and r['hard'] and r['heel']<1,r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"o.heel=1;o.lek=0;o.dosis=.9;o.v.pil=1;__st(.5);const a=vnood.textContent;vnood.click();return{a,d:o.dosis}}");ok('stralingspil',r['d']<.5,r)
  r=g.evaluate("()=>{const s=Veld.v,o=s.ov;"+ver+"o.ti=8;o.v.warmte=1;s.ov.e=1;Smid.s.sch={schild:0};__st(.5);const a=vnood.textContent;vnood.click();__st(6);return{a,ti:o.ti}}");ok('warmtepatroon',r['ti']>11.5,r);uit()
  # doodgaan en terughalen, opslag blijft
  op('p:Mars',2);v0=g.evaluate("JSON.stringify(Smid.s.m)");g.evaluate("()=>{const s=Veld.v;"+ver+"s.ruim={ijzer:3};Veld.pak({hematiet:5,opaal:2});s.ov.oorzaak='kou';Veld.dood('test')}");g.wait_for_timeout(2300);r=g.evaluate("({graf:Smid.s.graf.Mars,ijzer:Smid.heb('ijzer'),heel:Smid.s.heel,kn:Smid.s.kn,tekst:vuit.textContent.slice(0,300)})");ok('dood: rugzak blijft liggen, lander veilig, pak beschadigd',r['graf']['tas']=={'hematiet':5,'opaal':2} and r['ijzer']>=3 and r['heel']==.6,r);uit()
  g.reload();g.wait_for_timeout(900);g.evaluate("document.getElementById('zonder').click()");g.evaluate("window.__st=k=>{const s=Veld.v;let n=s.t;for(let i=0;i<k*60&&!s.af;i++)__stap(n+=1000/60)};window.__rust=()=>{const s=Veld.v;for(const j of s.ex.J||[])j.st='rust',j.t=1e9;s.ov.weer=1e9;if(s.e)s.e.w=1e9};0")
  ok('na herladen ligt hij er nog',g.evaluate("!!Smid.s.graf.Mars"));op('p:Mars',2);r=g.evaluate("()=>{const s=Veld.v,q=s.grafq;s.ov.zones=[];s.x=q.x+1;s.z=q.z;s.y=s.H(s.x,s.z);__st(.5);const k=vdoe.textContent;vdoe.click();return{k,tas:s.tas,graf:Smid.s.graf.Mars||null}}");ok('rugzak teruggepakt',r['tas'].get('opaal')==2 and not r['graf'],r)
  r=g.evaluate("()=>{const s=Veld.v;Uitrusting.geefKennis(99);Productie.geef('plaat',60);Productie.geef('glas',60);for(const k in Smid.STOF)Smid.geef(k,40);Smid.s.geb.garage=1;const a=Object.keys(Uitrusting.ONTWIKKEL).map(k=>Uitrusting.ontwikkel(k));for(const k in Uitrusting.SETS)Uitrusting.maakSet(k);s.x=44;s.z=10;s.ov.drone=0;const kg=s.kg;const d=Overleven.roepDrone(s);__st(14);return{a,d,kg,na:s.kg,ruim:s.ruim,set:Uitrusting.set()}}");ok('kennis, sets en draagdrone',all(r['a']) and r['d'] and r['na']<r['kg'] and len(r['ruim'])>0,r);uit()
  if 'tijden' in sys.argv:
   print('wereld           pak 0                pak 2                pak 4   (gespeeld, met lopen en 1 op 3 schaduw niet meegeteld | schatting in het plan)')
   g.evaluate("Smid.s.ut={};Smid.s.sets={};Smid.s.pakset='';Smid.s.graf={}")
   for w in 'p:Moon p:Mars p:Mercury p:Venus m:Io m:Europa m:Ganymede m:Callisto m:Titan x:enceladus x:ceres x:bennu p:Pluto s:21421 s:65474'.split():
    r_=[]
    for pk in(0,2,4):
     op(w,pk);r=g.evaluate("()=>{const s=Veld.v,o=s.ov,q=Overleven.schat(s.p);o.zones=[];s.ex.k=-1e9;let t=0;s.houd=true;while(t<900&&!s.af){s.x=40+Math.sin(t/9)*6;s.z=30;s.y=s.H(s.x,s.z);s.op=true;s.o2=1;o.lek=0;s.jy=.6;__st(1);t++}return[t,s.af?o.oorzaak:'-',+o.e.toFixed(2),q.t,q.wie]}");r_.append(f"{r[0]:>3} {r[1]:<9}| {r[3]:>3} {r[4]:<6}");uit()
    print(f'{w:<13}','   '.join(r_),flush=True)
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
