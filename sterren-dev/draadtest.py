# De rode draad op Mars (draad.js): een oude poort, drie ringen, drie tonen. python3 draadtest.py [app] [uitmap] [deel,deel]
# delen: plek (poort en vorken op elke landingsplek, bereikbaar en vrij) toon (in elke volgorde open, binnen de vondst) blijft (weg en terug, gegrepen, oude spelstand) jacht (lawaai wekt hem, het hol, de poort is te smal voor hem)
#        elders (andere werelden houden hun opdrachten) maat (tekenwerk) vertaal (niets wordt tijdens de tocht vertaald) beeld (schermafdrukken)
import sys,json,os
from playwright.sync_api import sync_playwright
from schuilhulp import *
D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/draad';os.makedirs(U,exist_ok=True);DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else 'plek toon stil blijft jacht elders maat vertaal'.split()
K,P,srv=begin(D,'dr',bool({'beeld','maat','vertaal'}&set(DEEL)));F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x if x!='' else '',flush=True)
 if not v:F.append(n)
# bij(i): bij vork i gaan staan tot hij klaar is. loop(p,l): echt lopen langs punten [u,v] bij p. rust: geen jager
HD="""()=>{const s=Veld.v,d=s.dr;window.rust=()=>{s.vrede=9;if(s.ex){s.ex.v0=1e9;s.ex.fz=s.ex.fz>=3?3:0;for(const j of s.ex.J||[]){j.op=99;if(j.st==='jaagt')j.st='ver'}}s.schrik=null};
window.punt=(p,u,v)=>Draad.plek(p,u,v);window.vork=(i,f)=>{const p=d.V[i],[x,z]=punt(p,p.fu*.2,p.fv+1.7);zet(x,z,Math.atan2(p.fx-x,p.fz-z));p.uit=0;let n=0;const k=m=>st(m,s=>{sta();rust();n++;f?.(s)});k(6);if(d.P.nu?.p!==p)return-1;/* de proef zelf speelt proeftest.py */Marsproef.stop(s,d);Draad.raak(s,d,p);k(100);return n/30};
window.loop=(p,l,f)=>{let t=0;for(const[u,v]of l){const[x,z]=punt(p,u,v);let k=0,b=9;st(400,s=>{rust();naar(x,z);k++;b=Math.hypot(x-s.x,z-s.z);f?.(s);return b>.6});t+=k;if(b>.8)return[u,v,+b.toFixed(2),+s.x.toFixed(1),+s.z.toFixed(1)]}sta();return+(t/30).toFixed(1)};
window.ga=k=>{const[x,z]=punt(d,0,k);zet(x,z,Math.atan2(d.x-x,d.z-z))}}"""
def L(g,soort='ontdek',nr=None,vl=9,zaad=7,wie='snuffel',w='p:Mars',dag=None):
 g.evaluate("q=>{Wereldplek.dwing=q}",None if nr is None else {'nr':nr,'dag':dag if dag is not None else 0});land(g,w,vl,soort,zaad,wie)
 if g.evaluate("!!Veld.v.dr"):g.evaluate(HD)
wis="()=>{delete Smid.s.drd;if(Smid.s.rel)delete Smid.s.rel.Mars}"
def main(b):
 if 'plek' in DEEL:
  g=bladzij(b,P,F);W=[]
  for nr in range(4):
   for soort in('ontdek','expeditie'):
    L(g,soort,nr,zaad=20+nr);r=g.evaluate("""()=>{const s=Veld.v,d=s.dr;if(!d)return null;const w=q=>[q[0]+s.vast.off[0],q[1]+s.vast.off[1]].map(v=>+v.toFixed(2));const A=[[d.x,d.z],...d.V.map(p=>[p.x,p.z])],in_=(p,q,a,b)=>{const x=q.x-p.x,z=q.z-p.z,u=x*p.c-z*p.q,v=x*p.q+z*p.c;return Math.abs(u)<a&&Math.abs(v)<b};
     const mis=[];for(const q of s.dk)if(!q.weg&&!q.dr&&q!==d.buit&&!(q.sl?.vast)&&(in_(d,q,16,2)||d.V.some((p,i)=>i&&in_(p,q,4.4,8))))mis.push([q.s,q.id||q.m]);
     return{wereld:A.map(w),lander:A.map(q=>+Math.hypot(...q).toFixed(1)),poort:d.V.map(p=>+Math.hypot(p.x-d.x,p.z-d.z).toFixed()),rand:s.rand,mis,gat:s.schuil.l.mis||[],scheef:[d,...d.V].map(p=>{const y=[-6,0,6].flatMap(a=>[-3,3].map(b=>s.H(...punt(p,b,a))));return+(Math.max(...y)-Math.min(...y)).toFixed(1)}),kijk:+Math.cos(Math.atan2(d.x-s.x,d.z-s.z)-s.yaw).toFixed(2)}}""")
    ok(f'plek {nr} {soort}: poort en drie vorken staan er',bool(r),r);W.append(r['wereld']);ok('  niets binnen 20 meter van je lander, alles binnen de rand',min(r['lander'])>20 and max(r['lander'])<r['rand']-6,r['lander']);ok('  er staat niets anders in',not r['mis'],r['mis'])
    if soort=='ontdek':ok('  na de landing kijk je naar de poort',r['kijk']>.75,r['kijk'])
    if soort=='ontdek':
     t=g.evaluate("""()=>{const d=Veld.v.dr;const o=[];const[a,b,c]=d.V;zet(...punt(a,0,6));o.push(loop(a,[[0,3],[.3,1.6]]));zet(...punt(b,0,9));o.push(loop(b,[[-.6,5],[-.8,0],[-.6,-5],[0,-9]]));zet(...punt(c,0,11));o.push(loop(c,[[0,7],[.4,2],[.6,-1.5],[.2,-3.2],[.4,2],[0,10]]));zet(...punt(d,0,7));const dicht=loop(d,[[0,-5]]);o.push(dicht);return o}""");ok('  alle drie te voet te bereiken, de poort is dicht',all(not isinstance(q,list) for q in t[:3]) and isinstance(t[3],list),t)
  ok('elke landing staan ze op dezelfde plaats van de wereld',all(abs(a-c)<.1 for w in W for p,q in zip(w,W[0]) for a,c in zip(p,q)),W[0]);g.context.close()
 if 'toon' in DEEL:
  g=bladzij(b,P,F)
  for i,v in enumerate([(0,1,2),(0,2,1),(1,0,2),(1,2,0),(2,0,1),(2,1,0)]):
   g.evaluate(wis);L(g,['ontdek','expeditie','verzamel'][i%3],i%4,zaad=30+i);t=[]
   for k in v:t.append(round(g.evaluate("i=>vork(i)",k),1));t.append(g.evaluate("Veld.v.dr.bits"))
   dicht=g.evaluate("Veld.v.dr.deur===0&&!Veld.v.dr.bin.visible");r=g.evaluate("""()=>{const s=Veld.v,d=s.dr;ga(20);st(420,()=>{rust();sta();return d.deur<1});const deur=d.deur,t=+d.t.toFixed(1),in_=loop(d,[[0,4],[0,0],[0,-3.2]]);const q=s.bij===d.buit;Veld.doe?.();document.getElementById('vdoe').click();st(40,()=>{rust();sta()});return{deur,t,in_,q,relik:s.relik,klaar:s.opd.klaar,meld:MELD.slice(-2)}}""")
   ok(f'volgorde {v}: open, naar binnen, de vondst in je handen',dicht and r['deur']==1 and not isinstance(r['in_'],list) and r['relik']=='Mars' and (i%3>0 or r['klaar']==1),[t,r])
  g.context.close()
 if 'stil' in DEEL:
  # een hele landing als in het echt: van de lander langs de drie vorken naar de poort, met een stofhoos vlakbij. Wat komt er aan tekst door het beeld?
  for vl,nw in((3,1),(9,0)):
   g=bladzij(b,P,F);g.evaluate(wis);g.evaluate("n=>{if(n){Smid.s.uitl={};delete Smid.s.onderz}}",nw);L(g,nr=1,vl=vl)
   r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,T=[],m=document.getElementById('vmeld');let oud='',bloot=0;const kijk=()=>{const t=m.hidden?'':m.textContent;if(t&&t!==oud)T.push([Math.round(s.duurt||0),t]);oud=t;if(s.e?.gezegd)bloot=1},hoos=()=>{const q=s.e?.l?.[0];if(q){q.x=s.x+20;q.z=s.z;q.m=31;q.n=0}};
    st(30*12,s=>{sta();rust();kijk()});for(const i of[0,1,2]){hoos();vork(i,kijk);/* vork springt naar een andere plek: de hoos moet mee tot er iets bloot ligt */st(30*6,s=>{sta();rust();if(!bloot)hoos();kijk()})}ga(20);st(420,()=>{rust();sta();kijk();return d.deur<1});loop(d,[[0,4],[0,0],[0,-3.2]],kijk);document.getElementById('vdoe').click();st(30*8,()=>{rust();sta();kijk()});return{T,bloot,relik:s.relik,gebeurt:s.e?.t??null}}""");print('     teksten',r['T'],flush=True)
   ok(f'landing {vl}: de stofhoos legt iets bloot, zonder tekst over de poort en de vorken',r['bloot'] and r['relik']=='Mars' and not any('stof' in t.lower() for _,t in r['T']),r);g.context.close()
 if 'blijft' in DEEL:
  g=bladzij(b,P,F);g.evaluate(wis);weg="k=>{Veld.einde(k==='goed',k==='op');}";B=lambda:g.evaluate("()=>[Smid.s.drd?.Mars??null,Smid.s.rel?.Mars??null]")
  L(g,nr=0);g.evaluate("vork(0)");ok('een toon staat nog niet vast zolang je er bent',B()==[None,None],B());g.evaluate(weg,'goed');ok('levend weg met een toon: die blijft',B()==[1,None],B());ok('  de uitslag zegt het',g.evaluate("/1 van 3 tonen/.test(vuit.innerText)||(()=>{const s=Veld.v;return Draad.gedaan(s)})()"))
  L(g,nr=2);r=g.evaluate("()=>{const d=Veld.v.dr;return[d.bits,d.R.map(r=>r.a),d.deur]}");ok('volgende landing, andere plek: die ring staat al recht',r[0]==1 and r[1][0]==0 and r[1][1]!=0 and r[2]==0,r)
  g.evaluate("vork(1)");g.evaluate(weg,'dood');ok('gegrepen: de nieuwe toon is weg, de oude niet',B()==[1,None],B())
  L(g,nr=1);g.evaluate("vork(1)");g.evaluate(weg,'op');ok('opgeven bewaart ook niets nieuws',B()==[1,None],B())
  PAK="""()=>{const s=Veld.v,d=s.dr;ga(20);st(420,()=>{rust();sta();return d.deur<1});const in_=loop(d,[[0,4],[0,0],[0,-3.2]]);document.getElementById('vdoe').click();st(60,()=>{rust();sta()});return[d.deur,in_,s.relik||null,s.opd.klaar,d.pak||0]}"""
  L(g,nr=3);g.evaluate("()=>{vork(1);vork(2)}");r=g.evaluate(PAK);g.evaluate(weg,'dood');ok('gegrepen met de vondst in je handen: niets erbij',r[0]==1 and r[2]=='Mars' and B()==[1,None],[r,B()])
  L(g,nr=0);g.evaluate("()=>{vork(2);vork(1)}");r=g.evaluate(PAK);g.evaluate(weg,'goed');ok('levend thuis: vondst van jou, en de poort gaat weer dicht',r[0]==1 and B()==[0,1],[r,B()])
  L(g,nr=1);r=g.evaluate("()=>{const d=Veld.v.dr;return[d.deur,!!d.slot,d.bin.visible,d.buit.id,d.buit.weg||false,Tocht.doelNu(Veld.v)]}");ok('daarna is hij dicht, met iets anders erin',r[0]==0 and r[1] and not r[2] and r[3]=='vondst' and r[4],r)
  # oude spelstanden: losse opdrachten ooit gedaan, dingen achtergelaten waar nu de poort staat, een kapotte sleutel
  for naam,drd in(('geen sleutel','undefined'),('kapot',"'kapot'"),('getallen als tekst',"{Mars:'x'}"),('lijst','[3]')):
   g.evaluate("([d])=>{Smid.s.drd=(0,eval)('('+d+')');Smid.s.rel={Moon:1};Smid.s.tcht={halen:2,zetten:1,foto:3};Smid.s.plk={Mars:1}}",[drd]);L(g,nr=0)
   if naam=='geen sleutel':g.evaluate("()=>{const s=Veld.v,o=s.vast.off,d=s.dr,W=(k,q)=>[k,Math.round(q.x+o[0]),Math.round(q.z+o[1])];Smid.s.wld.Mars.z=[W('baken',d),W('meter',d.V[2]),W('post',d.V[1]),['paal',30,-20]]}");L(g,nr=0)
   r=g.evaluate("()=>{const s=Veld.v,d=s.dr;const t=vork(0);return[d.had,d.bits,+t.toFixed(1),(s.oudwerk||[]).filter(q=>Draad.raakt(s,q.x,q.z)).length,Smid.s.wld.Mars.z.length]}");ok(f'oude spelstand, {naam}: gewoon te spelen',r[0]==0 and r[1]==1 and r[3]==0,r);g.evaluate(weg,'goed');ok('  en hij wordt goed opgeslagen',B()[0]==1,B())
  g.context.close()
 if 'jacht' in DEEL:
  g=bladzij(b,P,F);g.evaluate(wis);n=0
  for z,vl_ in enumerate(('lang','direct','schijn','terug','aanloop')):
   L(g,nr=z%4,zaad=50+z);r=g.evaluate("""([vl])=>{Veld.v.ex.vloop={k:vl,t:vl==='lang'||vl==='schijn'||vl==='direct'?200:0,u:.5,ver:0};const s=Veld.v,d=s.dr,e=s.ex;if(!e.J)return null;const p=d.V[0],[x,z]=punt(p,0,1.4);const v0=[e.fz||0,+(e.v0??-1).toFixed()];vork(0);Object.assign(e,{v0:v0[1]});s.vrede=0;if(e.J)for(const j of e.J)j.op=0;e.vloop={k:vl,t:vl==='lang'||vl==='schijn'||vl==='direct'?200:0,u:.5,ver:0};Draad.raak(s,d,p);let f=0,t=0,z_=0;st(30*75,s=>{sta();t++;if(!(d.bits&1))return;if(!f&&e.fz>0)f=t;if(!z_&&e.J.some(j=>j.st==='jaagt'))z_=t;return!z_&&!s.schrik&&!s.af});return{v0,wakker:+(f/30).toFixed(1),jaagt:+(z_/30).toFixed(1),fz:e.fz}}""",[vl_]);ok(f'de eerste toon maakt hem wakker, verloop {vl_}',r and r['fz']>0 and 0<r['wakker']<20,r)
  # in de poort ben je veilig: hij past er niet door. En in de kloof kan hij wel komen
  L(g,nr=1,zaad=61);g.evaluate("()=>{const d=Veld.v.dr;vork(0);vork(1);vork(2);ga(20);st(420,()=>{rust();sta();return d.deur<1})}")
  r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,e=s.ex;zet(...punt(d,0,-3.6));const[x,z]=punt(d,3,20);jz(x,z,Math.atan2(d.x-x,d.z-z));for(const j of e.J)j.op=0;let m=99,k=0;st(30*40,s=>{sta();for(const j of e.J){const a=j.x-d.x,c=j.z-d.z;m=Math.min(m,a*d.q+c*d.c);if(j.st==='jaagt')k++}return!s.schrik&&!s.af});return{diepst:+m.toFixed(1),jaagt:k/30,gegrepen:!!s.schrik||!!s.af}}""");ok('binnen de poort kan hij niet bij je',not r['gegrepen'] and r['diepst']>-.2 and r['jaagt']>1,r)
  L(g,nr=1,zaad=62);r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,e=s.ex,p=d.V[2];zet(...punt(p,.3,-3));const[x,z]=punt(p,0,16);jz(x,z,Math.atan2(p.x-x,p.z-z));let m=99;st(30*40,s=>{sta();for(const j of e.J)m=Math.min(m,j.d??99);return!s.schrik&&!s.af});return{dichtst:+m.toFixed(1),gegrepen:!!s.schrik||!!s.af}}""");ok('blijf je achter in de kloof staan, dan krijgt hij je',r['gegrepen'],r)
  L(g,nr=1,zaad=63);r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,e=s.ex,p=d.V[2],h=s.schuil.l.find(q=>q.vast);zet(...punt(p,.3,-3));st(4,()=>rust());const[a,b]=Schuilen.wereld(h,0,2.4);const w=loop(p,[[.2,-3.3]]);st(3,()=>{rust();sta()});const bij=s.bij===h.dk;document.getElementById('vdoe').click();const[x,z]=punt(p,0,40);jz(x,z,Math.atan2(p.x-x,p.z-z));st(30*30,s=>{sta();return!s.schrik&&!s.af});return{w,bij,in_:s.schuil.in===h,gegrepen:!!s.schrik||!!s.af}}""");ok('in het hol naast de derde vork zit je goed',r['bij'] and r['in_'] and not r['gegrepen'],r);g.context.close()
 if 'elders' in DEEL:
  g=bladzij(b,P,F);r=g.evaluate("()=>{const p=n=>Smid.bekend().find(p=>p.wereld===n),l=n=>[...new Set([...Array(12)].map((_,v)=>Tocht.opdracht(p(n),v)))].sort().join();return[l('Mars'),l('Europa'),l('Moon'),l('Io'),Tocht.doelTekst(p('Mars'),'ontdek'),Tocht.doelTekst(p('Europa'),'ontdek')]}");ok('op Mars alleen de poort, elders de vijf opdrachten',r[0]=='draad' and all(q=='foto,halen,meten,redden,zetten' for q in r[1:4]),r)
  for w in('m:Europa','p:Moon'):
   L(g,w=w,nr=0);r=g.evaluate("()=>{const s=Veld.v;return[!!s.dr,s.opd.w,!!s.sg,s.sg?.st]}");ok(w+' zoals het was',not r[0] and r[1] in('foto','halen','meten','redden','zetten') and (r[2] or w=='p:Moon'),r)
   if r[2]:g.evaluate("()=>{const s=Veld.v;s.opd.klaar=1;s.x=30;s.z=20;st(90,()=>{s.vrede=9})}");ok('  het signaal wijst daar nog de weg',g.evaluate("Veld.v.sg.st")==1)
  g.context.close()
 if 'maat' in DEEL:
  g=bladzij(b,P,F);g.evaluate(wis);M=[]
  for nr in(0,2):
   for vol in(0,1):
    g.evaluate("v=>{Smid.s.drd={Mars:v?7:0}}",vol);L(g,'expeditie',nr);r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,o=[];const P=[[d,0,17],[d,0,45],[d,18,-8],[d,-18,-8],[d,0,-24],[d,0,-3.5]];for(const p of d.V)P.push([p,0,p.i?11:7],[p,.2,1],[p,9,0]);for(const[p,u,v]of P)for(let i=0;i<4;i++){zet(...punt(p,u,v));let f=0;st(5,s=>{sta();window.__teken=++f===5;rust();s.yaw=i*1.571+p.h+Math.PI});o.push([...__info,P.findIndex(q=>q[0]===p&&q[1]===u&&q[2]===v),i])}o.sort((a,b)=>b[0]-a[0]);return[o[0],o.reduce((m,q)=>Math.max(m,q[1]),0),s.kwal]}""");M.append(r)
    ok(f'plek {nr}, poort {"open" if vol else "dicht"}: hooguit 165.000 driehoeken en 160 tekenopdrachten',r[0][0]<=165000 and r[1]<=160,r)
  g.context.close()
 if 'vertaal' in DEEL:
  g=bladzij(b,P,F);g.evaluate("()=>{window.__l=[];const p=WebGL2RenderingContext.prototype,o=p.linkProgram;p.linkProgram=function(q){const t=(this.getAttachedShaders(q)||[]).map(s=>this.getShaderSource(s)||'').join('');__l.push([(t.match(/#define SHADER_NAME (.*)/)||[])[1]||'?',...new Set([...t.matchAll(/#define (USE_\\w+|FLAT_SHADED|DOUBLE_SIDED|FLIP_SIDED)/g)].map(e=>e[1]))].join(' ').slice(0,260));return o.call(this,q)}}");g.evaluate(wis);L(g,nr=1)
  r=g.evaluate("""()=>{const s=Veld.v,d=s.dr;window.__teken=1;st(20,()=>{rust();sta()});const n=__l.length,L=()=>{let k=0;s.S.traverse(o=>{if(o.isLight)k++});return k},l0=L();for(let i=0;i<3;i++)vork(i);ga(20);st(420,()=>{rust();sta();return d.deur<1});loop(d,[[0,4],[0,0],[0,-3.2]]);document.getElementById('vdoe').click();st(80,()=>{rust();sta()});return{voor:n,laat:__l.slice(n),deur:d.deur,relik:s.relik,lampen:[l0,L()]}}""");ok('niets wordt pas onderweg vertaald, en er komt geen lamp bij of af',not r['laat'] and r['relik']=='Mars' and r['lampen'][0]==r['lampen'][1],r);g.context.close()
 if 'beeld' in DEEL:
  for w,h in((844,390),(390,844)):
   g=bladzij(b,P,F,w,h);g.set_default_timeout(60000);g.evaluate(wis);g.evaluate("()=>{Smid.s.rel={Moon:1}}");L(g,nr=1);S=lambda n:g.screenshot(path=f'{U}/{n}_{w}.jpg',type='jpeg',quality=78)
   def foto(n,js,k=3):g.evaluate("([k,js])=>{const s=Veld.v,d=s.dr;(0,eval)('(s,d)=>{'+js+'}')(s,d);window.__teken=0;st(k*8,s=>{rust();sta()});window.__teken=1;st(2,s=>{rust();sta()})}",[k,js]);print(n,g.evaluate("__info"),flush=True);S(n)
   foto('1_landing','')
   foto('2_ver','ga(48)');foto('3_poort','ga(17)')
   for i in range(3):
    foto(f'4_vork{i+1}_ver',f'const p=d.V[{i}];const[x,z]=punt(p,{[2,1,1][i]},{[13,15,17][i]});zet(x,z,Math.atan2(p.x-x,p.z-z))')
    g.evaluate("i=>{window.__teken=0;vork(i,s=>{});}",i) if i==9 else None
    foto(f'5_vork{i+1}_bij',f'const p=d.V[{i}];const[x,z]=punt(p,p.fu*.2,p.fv+2.2);zet(x,z,Math.atan2(p.fx-x,p.fz-z)+.25)',8);g.evaluate("i=>{window.__teken=0;vork(i)}",i)
   foto('6_recht','ga(15)',1)
   g.evaluate("()=>{const d=Veld.v.dr;window.__teken=0;st(500,()=>{rust();sta();return d.deur<.4});window.__teken=1;st(1,()=>rust())}");S('7_gaat')
   g.evaluate("()=>{const d=Veld.v.dr;window.__teken=0;st(500,()=>{rust();sta();return d.deur<1});window.__teken=1;st(1,()=>rust())}");S('8_open')
   foto('9_binnen','ga(-.9);s.yaw=s.draai=d.h+Math.PI');foto('10_uitzicht','const[x,z]=punt(d,0,-4);zet(x,z,d.h)');foto('11_achter','const[x,z]=punt(d,14,-24);zet(x,z,Math.atan2(d.x-x,d.z-z))');g.context.close()
with sync_playwright() as p:
 b=p.chromium.launch(**CH)
 try:main(b)
 finally:srv.kill();b.close()
for x in F:print('FOUT:',x)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
