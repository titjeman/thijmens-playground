# Buit (K1): 10 tot 15 vondsten per landing, allemaal lopend te bereiken en niet naast de lander; één volle rugzak naar huis; meeneemspullen vrijspelen; oude spellen houden alles. Zonder te tekenen.
# python3 buittest.py [app] [uitmap] [deel,deel]   delen: vondst eerste ruim vrij oud. eerste: honderd keer de allereerste landing. vondst=alle: elke wereld met meer zaden (minuten)
import subprocess,time,sys,os,json,shutil
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else ['vondst','eerste','ruim','vrij','oud']
K=f'/tmp/bu{os.getpid()}';shutil.copytree(D,K);t=open(K+'/veld.js',encoding='utf-8').read();a='function lus(n){if(!v)return;raf=requestAnimationFrame(lus);';assert a in t
open(K+'/veld.js','w',encoding='utf-8').write(t.replace('ren.render(s.S,s.cam)}','0}').replace(a,'window.__stap=n=>lus(n);function lus(n){if(!v)return;'))
if 'ZONDERBEELD' not in open(K+'/index.html',encoding='utf-8').read():subprocess.run(['python3',H+'/zonderbeeld.py',K],check=True,stdout=subprocess.DEVNULL)
P='8391';srv=subprocess.Popen(['python3','-m','http.server',P,'-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];T0=time.time()
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else str(x)[:900],flush=True)
 if not v:F.append(n)
OPEN="([w,vl,soort,o])=>{const q=__sterren.App.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(q.soort=='ster'?{n:q.naam,ster:q,o:q}:{n:q.naam,w:q.b,o:q});Smid.s.tk=150;Smid.s.vl=vl;Smid.s.leer=9;Smid.s.uitl={lucht:1,warmte:1,hitte:1,stroom:1,ader:1};Smid.s.min={maanbasalt:1};Tocht.kies(soort);__sterren.App.veld(p,o||{})}"
# een eigen looproute, los van de rekenkaart van het spel: raster van 1,5 meter met de helling en rotsen van het lopen zelf
TEL="""()=>{const s=Veld.v,h=Math.hypot,c=1.5,x0=s.x,z0=s.z,m=s.decor.meer,B=s.blok.filter(q=>q[3]||q[2]>=1),G=new Map;for(const q of B)for(let i=Math.floor((q[0]-q[2]-1)/6);i<=Math.floor((q[0]+q[2]+1)/6);i++)for(let j=Math.floor((q[1]-q[2]-1)/6);j<=Math.floor((q[1]+q[2]+1)/6);j++){const k=i+','+j;(G.get(k)||G.set(k,[]).get(k)).push(q)}
const N=new Map,vak=(i,j)=>{const k=i*4096+j;let v=N.get(k);if(!v){const x=x0+i*c,z=z0+j*c,y=s.H(x,z);v={y,dicht:h(x,z)>s.rand-2||m&&h(x-m[0],z-m[1])<m[2]-3&&y<(s.decor.meerH??1e9)-.5||(G.get(Math.floor(x/6)+','+Math.floor(z/6))||[]).some(q=>h(q[0]-x,q[1]-z)<q[2]+.35),op:0};N.set(k,v)}return v};
const D=s.dk.filter(q=>(q.s==='stof'&&!q.gelegd||q.pr)&&(!q.weg||q.glim2)),R=Math.min(s.rand,Math.max(...D.map(q=>h(q.x,q.z)))+12),Q=[[0,0]];vak(0,0).op=1;for(let a=0;a<Q.length;a++){const[i,j]=Q[a],y=vak(i,j).y;for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const v=vak(i+p,j+q);if(v.op||v.dicht||h(x0+(i+p)*c,z0+(j+q)*c)>R||(v.y-y)/(c*h(p,q))>1.05)continue;v.op=1;Q.push([i+p,j+q])}}
const bij=q=>{const r=(q.pr?q.ver:q.hoog?2.2/* bovenop een rots: vanaf de voet pak je hem op 3,4 meter */:1.6)+1.2,i0=Math.round((q.x-x0)/c),j0=Math.round((q.z-z0)/c),k=Math.ceil(r/c);for(let i=-k;i<=k;i++)for(let j=-k;j<=k;j++)if(vak(i0+i,j0+j).op&&h(x0+(i0+i)*c-q.x,z0+(j0+j)*c-q.z)<r)return true;return false};
return{n:D.length,mis:D.filter(q=>!bij(q)).map(q=>[q.m,q.pr?'pronk':q.spoor!=null?'spoor':q.nest?'nest':q.glim2?'glim':q.hoog?'hoog':'',Math.round(q.x),Math.round(q.z)]),dicht:D.filter(q=>h(q.x,q.z)<24).length,stuks:D.reduce((a,q)=>a+q.n,0),kg:Math.round(D.reduce((a,q)=>a+q.n*Mineralen.kg(q.m),0)),max:s.max,plek:D.filter(q=>q.plek).length+'/'+D.filter(q=>'plek'in q).length,soort:D.map(q=>q.pr?'P':q.spoor!=null?'S':q.nest?'N':q.glim2?'G':q.plek||'-').join(' ')}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  def app(save=None):
   c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='nl-NL',service_workers='block');g=c.new_page();g.set_default_timeout(40000);g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:300]));g.on('console',lambda m:m.type in('warning','error') and 'WebGL' not in m.text and print('  let op',m.text[:400],flush=True))
   if save is not None:g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(save)))
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.evaluate("window.Hemel&&(Hemel.gebeurtenis=()=>null);document.getElementById('zonder').click()");g.wait_for_function("typeof Meet!=='undefined'");return g
  def land(g,w,vl=9,soort='expeditie',o=None):
   g.evaluate(OPEN,[w,vl,soort,o])
   try:g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden")
   except Exception:print('  bleef hangen:',w,vl,soort,g.evaluate("[laad.hidden,!!Veld.v,vwacht.hidden,vuit.hidden,document.body.innerText.slice(0,300)]"),flush=True);raise
   g.evaluate("document.querySelector('#vkaart .vk button')?.click()")
  def weg(g):g.evaluate("(()=>{const s=Veld.v;s.x=0;s.z=6;Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(100)
  V=next((d for d in DEEL if d.startswith('vondst')),None)
  if V:
   g=app();alle='=alle' in V
   L=[('p:Moon',1,'eerste',1),('p:Moon',4,'verzamel',2),('p:Mars',2,'expeditie',3),('p:Mars',9,'verzamel',4),('p:Venus',7,'expeditie',5),('m:Io',9,'ontdek',6),('m:Europa',9,'expeditie',7),('m:Titan',9,'verzamel',8),('x:psyche',9,'verzamel',9),('p:Pluto',9,'expeditie',10),('s:21421',9,'expeditie',11)]
   if alle:L=[(w,vl,s,z) for w in g.evaluate("(()=>{const A=__sterren.App,u=['Moon','Mercury','Venus','Mars','Pluto'].map(k=>'p:'+k).concat(['Io','Europa','Ganymede','Callisto','Titan'].map(k=>'m:'+k));for(const q of Onderweg.L)if(Smid.plek({bron:q.id,n:q.n}))u.push('x:'+q.id);let n=0;for(const o of A.sterren)if(n<14&&Smid.plek({n:o.naam,ster:o,o})){u.push(o.id);n++}return u})()") for vl,s,z in((3,'expeditie',21),(8,'verzamel',22),(12,'ontdek',23))]
   U=[]
   for w,vl,s,z in L:
    land(g,w,vl,s,{'zaad':z*7919});r=g.evaluate(TEL);U.append((w,vl,s,r));print('  ',w,vl,s,r['n'],'vondsten',r['stuks'],'stuks',r['kg'],'kg van',r['max'],r['soort'],r['mis'] or '',flush=True);weg(g)
   ok('10 tot 15 vondsten op elke wereld',all(10<=r['n']<=15 for *_,r in U),[(w,s,r['n']) for w,_,s,r in U if not 10<=r['n']<=15]);ok('elke vondst is lopend te bereiken',not any(r['mis'] for *_,r in U),[(w,s,r['mis']) for w,_,s,r in U if r['mis']]);ok('hooguit één vondst vlak bij de lander',all(r['dicht']<2 for *_,r in U),[(w,s,r['dicht']) for w,_,s,r in U if r['dicht']>1]);ok('er ligt meer dan je kunt dragen',all(r['kg']>r['max'] for w,vl,_,r in U if vl>2),[(w,r['kg'],r['max']) for w,vl,_,r in U if r['kg']<=r['max']]);g.context.close()
  if 'eerste' in DEEL:
   # de eerste landing na de opening is Mars. Honderd keer opnieuw neergelegd: wat er zeker langs de weg ligt, is genoeg om thuis meteen iets te maken
   g=app({'op1':2,'vl':2,'les2':2,'bh':1,'bas':2,'k2':1,'rel':{'Moon':1},'mv':{'fles':1},'m':{}});land(g,'p:Mars',2,'ontdek',{'zaad':1})
   r=g.evaluate("""()=>{const s=Veld.v,h=Math.hypot,q=s.site||{x:s.ex.x,z:s.ex.y},L=h(q.x,q.z),u={n:0,mis:[],d:[],weg:[],ver:[]};for(let z=1;z<=100;z++){for(const o of s.dk.filter(o=>o.s==='stof'))s.S.remove(o.g);s.dk=s.dk.filter(o=>o.s!=='stof');s.epn=0;let a=z*7919;s.toeval=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};Smid.s.m={};Vondsten.begin(s);
const l=s.dk.filter(o=>o.zeker),zij=o=>{const f=Math.max(0,Math.min(1,(o.x*q.x+o.z*q.z)/L/L));return h(o.x-q.x*f,o.z-q.z*f)};u.weg.push(Math.max(0,...l.map(zij)));u.ver.push(Math.max(0,...l.map(o=>h(o.x,o.z))));const m={};for(const o of l){const k=Mineralen.L[o.m].s;m[k]=(m[k]||0)+o.n}Smid.s.m=m;const kan=Maken.keuzes().filter(i=>!Maken.waarom(i));u.d.push(kan.length?Math.min(...kan.map(Maken.duur)):1e9);if(!kan.length)u.mis.push([z,l.length,m]);u.n=Math.max(u.n,s.dk.filter(o=>o.s==='stof').length)}
return{n:u.n,mis:u.mis,d:Math.max(...u.d),weg:Math.round(Math.max(...u.weg)),ver:Math.round(Math.max(...u.ver)),L:Math.round(L)}}""")
   print('  ',r,flush=True);ok('na je eerste landing is er altijd meteen iets te maken (100 zaden)',not r['mis'],r);ok('en dat duurt hooguit twee minuten',r['d']<=120,r);ok('het ligt langs de weg naar je doel',r['weg']<=40 and r['ver']<=125 and r['n']<=15,r);g.context.close()
  if 'ruim' in DEEL:
   g=app();land(g,'p:Mars',9,'expeditie',{'zaad':5})
   r=g.evaluate("""()=>{const s=Veld.v,kg=Uitrusting.kgVan,u={max:s.max};let n=performance.now();const st=k=>{for(let i=0;i<k&&!s.af;i++){s.o2=1;s.ov.cond=1;s.ov.lek=0;s.ov.dosis=0;s.ov.ti=21;__stap(n+=1000/60)}},zet=(x,z)=>{s.x=x;s.z=z;s.y=s.cy=s.H(x,z);s.op=true;s.vy=0};for(const j of s.ex.J||[]){j.st='rust';j.t=1e9}s.weggeweest=true;
Veld.pak({hematiet:99});u.tas=s.kg;for(const q of s.dk)if(q.gelegd)q.weg=true;zet(3,4);st(3);u.een=[kg(s.veilig),s.kg,vzak.hidden,s.ruim.ijzer];
Uitrusting.inLander(s,{marsilmeniet:12});u.tussen=[kg(s.veilig),s.over.marsilmeniet||0];st(3);u.open=!vzak.hidden&&vzak.classList.contains('ruil');
const t=(i,e)=>vzak.querySelector(`[data-z=ruil][data-i=${i}][data-in="${e}"]`)?.click();t('marsilmeniet',1);u.vol=[kg(s.veilig),s.veilig.marsilmeniet||0];t('hematiet',0);t('marsilmeniet',1);t('hematiet',1);u.na=[kg(s.veilig),s.veilig.marsilmeniet,s.veilig.hematiet,s.over.hematiet,s.ruim.titaan,s.ruim.ijzer];
vzak.querySelector('[data-z=dicht]').click();u.dicht=vzak.hidden;u.naast=(s.naast||[]).length;Uitrusting.inLander(s,{opaal:40});u.kist=kg(s.veilig);u.raak=Object.values(s.veilig).concat(Object.values(s.over)).every(n=>n>0);
/* opstijgen zonder te kiezen: het beste gaat mee, nooit meer dan één rugzak */s.tas={opaal:9,marsilmeniet:9};s.kg=18;const v0={...Smid.s.m};Uitrusting.inLander(s,s.tas,1);u.eind=[kg(s.veilig),s.veilig.marsilmeniet];s.tas={};s.kg=0;return u}""")
   ok('je rugzak gaat tot de rand en niet verder',r['tas']<=r['max'] and r['tas']>r['max']-1.5,r);ok('een volle rugzak past precies in de lander',r['een'][0]==r['tas'] and r['een'][1]==0 and r['een'][2] and r['een'][3]>0,r);ok('wat niet past, ligt naast de lander en je kiest',r['tussen'][0]<=r['max'] and r['tussen'][1]>0 and r['open'],r);ok('ruilen: eruit, het zeldzame erin, de rest vult op',r['na'][1]==12 and r['na'][2]>0 and r['na'][3]>0 and r['na'][4]==12 and r['na'][5]==r['na'][2],r);ok('het ruim komt nooit boven één rugzak',all(x<=r['max'] for x in(r['een'][0],r['tussen'][0],r['vol'][0],r['na'][0],r['kist'],r['eind'][0])) and r['raak'],r);ok('dicht: de rest ligt op de grond',r['dicht'] and r['naast']>0,r);ok('niet gekozen: het zeldzaamste gaat mee',r['eind'][1]>=20,r)
   # doodgaan: het ruim is veilig, de rugzak niet. Opdrachtstukken zitten niet in de rugzak
   r=g.evaluate("""()=>{const s=Veld.v,x=Smid.s.m.titaan||0,w=s.ruim.titaan;s.tas={hematiet:4};s.kg=5.6;s.x=60;s.z=60;s.p.x2v=false;Veld.dicht();const n=(Smid.s.m.titaan||0)-x;return{n,w,graf:Object.keys(Smid.s.graf||{}).length}}""");ok('mislukt ver weg: het ruim komt thuis, je rugzak blijft liggen',r['n']==r['w']>0 and r['graf']==1,r);g.context.close()
  if 'vrij' in DEEL:
   g=app();r=g.evaluate("""()=>{const U=Uitrusting,u={begin:U.ORDE.filter(U.vrij),mee:U.mee(),pad:[]};Smid.s.vl=3;const p=Smid.bekend().find(p=>p.wereld==='Mars'),geef=k=>{const m=Smid.prijs(U.VOORRAAD[k].m);for(const s in m)Smid.s.m[s]=m[s];};u.slot=U.kanErbij('fles',p);u.arm=Werf.meeMaak('fles');
for(const k of U.ORDE){const v=U.volgende();geef(v);const t=Werf.meeDuur(v),voor=Object.keys(U.VOORRAAD[v].m).map(s=>Smid.heb(s)),kan=Werf.meeMaak(v),dan=U.vrij(v),dicht=v!==U.ORDE.at(-1)&&Werf.meeWaarom(U.ORDE.at(-1));if(Smid.s.pw)Smid.s.pw.e=Date.now()-1;const af=Werf.gereed();u.pad.push([k===v,kan,t>=5,!dan,U.vrij(v),af==='mv:'+v,Object.keys(U.VOORRAAD[v].m).every(s=>Smid.heb(s)===0)])}
Smid.s.m={ijs:90,zuurstof:9,ijzer:9,silicium:9,koolstof:9};u.kan=U.ORDE.map(k=>U.kanErbij(k,p));U.erbij('kit',p);u.in_=U.pakIn(p);u.bij=U.mee();u.duur=[7200,10800,14400].every((d,i)=>U.VOORRAAD[['warmte','pil','cel'][i]].d===d);
/* nooit vast: elke stof die een meeneemding vraagt, ligt op een wereld waar je zonder dat ding al heen kunt */const W={fles:['Moon'],kit:['Moon','Mars'],koelte:['Moon','Mars','Mercury'],warmte:['Moon','Mars','Mercury','Venus']};W.pil=[...W.warmte,'Europa','Callisto','Ganymede'];W.cel=[...W.pil,'Io'];W.kist=[...W.cel,'Titan','Pluto'];u.mist=[];for(const k in W){const h=new Set(W[k].flatMap(w=>Object.keys(Mineralen.stoffen({wereld:w}))));for(const s in U.VOORRAAD[k].m)if(!h.has(s))u.mist.push(k+' '+s)}
Smid.s.m={};Smid.s.tk=0;Smid.s.tkt=Date.now();u.maan=Smid.haalt(Smid.bekend().find(p=>p.wereld==='Moon'));u.eerst=Object.entries(Smid.SCHIP).filter(([k,q])=>Object.keys(q.k[0]).every(s=>['Moon','Mars','Mercury'].some(w=>Mineralen.stoffen({wereld:w})[s]))).length;return u}""")
   ok('je begint zonder iets om mee te nemen',not r['begin'] and not any(r['mee'].values()) and r['slot']=='slot' and not r['arm'],r);ok('één voor één vrijspelen, in volgorde, met wachttijd',len(r['pad'])==7 and all(all(x) for x in r['pad']),r['pad']);ok('daarna is een exemplaar goedkoop en gaat het mee',not any(r['kan']) and r['in_']=={'kit':1} and r['bij']['kit']==1 and r['duur'],r);ok('nooit vast: alles is te halen, en de maan is altijd bereikbaar',not r['mist'] and r['maan'] and r['eerst']==10,r);g.context.close()
  if 'oud' in DEEL:
   g=app({'vl':14,'m':{'ijzer':40,'goud':3},'geb':{'kas':20800,'smelter':20801},'sch':{'warm':3,'ruim':2},'nv':{'kas':2},'vk':{'kit':1}});r=g.evaluate("()=>({mv:Uitrusting.ORDE.every(Uitrusting.vrij),nog:Uitrusting.volgende(),m:[Smid.heb('ijzer'),Smid.heb('goud')],w:Smid.lvl('warm'),g:[!!Smid.s.geb.kas,!!Smid.s.geb.smelter],k:Smid.s.nv.kas,keus:Uitrusting.keus()})")
   ok('oud spel: alles blijft, en alle meeneemspullen zijn vrij',r['mv'] and r['nog'] is None and r['m'][0]>=40 and r['m'][1]>=3 and r['w']==3 and all(r['g']) and r['k']==2 and r['keus']=={'kit':1},r);g.context.close()
  b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print(f'{time.time()-T0:.0f} tellen','MIS' if F else 'ALLES GOED',F);sys.exit(1 if F else 0)
