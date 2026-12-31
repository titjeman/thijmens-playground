# De drie dichte plekken op Mars (dieper.js): dicht zonder gereedschap, open met, en binnen elke landing anders. python3 diepertest.py [app] [uitmap] [deel,deel]
# delen: reken (honderden grotten: altijd heen, altijd een weg terug, buit steeds anders) plek (op alle landingsplekken bereikbaar en dicht, zonder gereedschap) open (met gereedschap echt naar binnen, buit pakken en eruit)
#        opdracht (de poort is niet meer de opdracht, wat je had blijft) alleen als je erom vraagt: maat (tekenwerk en laadtijd) beeld (schermafdrukken) bot (een voorzichtige en een roekeloze speler, BOTS=aantal)
import sys,json,os,time
from playwright.sync_api import sync_playwright
from schuilhulp import *
D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/dieper';os.makedirs(U,exist_ok=True);DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else 'reken plek open opdracht'.split()
TEKEN=bool({'beeld','maat','vertaal'}&set(DEEL));K,P,srv=begin(D,'dp',TEKEN);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x if x!='' else '',flush=True)
 if not v:F.append(n)
GER="m=>{const S=Smid.s;S.ut={};S.plan={};S.wil=[];S.sch=S.sch||{};S.sch.warm=m.includes('c')?2:0;if(m.includes('a'))S.ut.lier=1;if(m.includes('b'))S.ut.kernboor=1;delete S.dpr}"
def L(g,ger='',nr=0,soort='verzamel',zaad=7,vl=9,wie='snuffel',dwing=None):
 g.evaluate(GER,ger);g.evaluate("([nr,d])=>{Wereldplek.dwing={nr,dag:0};Dieper.dwing=d}",[nr,dwing]);t=time.time();land(g,'p:Mars',vl,soort,zaad,wie);return time.time()-t
# rust: geen jager. lp(punten): echt lopen, met de knoppen. bin(k): naar de ingang, knop, en wachten tot je binnen staat
HD="""()=>{const s=Veld.v,D=s.dp;window.pl=k=>D.l.find(o=>o.k===k);window.rust=()=>{s.vrede=9;if(s.ex)for(const j of s.ex.J||[]){j.op=99;j.moe=99;if(j.st==='jaagt')j.st='ver'}s.schrik=null};
window.lp=(l,r=1.1,f)=>{let t=0;for(const[x,z]of l){let k=0;st(420,()=>{if(f)f();else rust();naar(x,z);k++;return Math.hypot(x-s.x,z-s.z)>r});t+=k;if(Math.hypot(x-s.x,z-s.z)>r+.2){sta();return[+x.toFixed(1),+z.toFixed(1),+s.x.toFixed(1),+s.z.toFixed(1)]}}sta();return t/30};
window.voorq=(o,d=2)=>{const a=o.k==='a'?Math.atan2(-o.x,-o.z):o.h;if(o.k==='a')d=Math.max(d,4.2);return[o.q.x+Math.sin(a)*d,o.q.z+Math.cos(a)*d]};
window.pt=(P,l)=>{const u=[];for(let i=1;i<l.length;i++)u.push(P.Z.m[l[i-1]+'|'+l[i]],[P.Z[l[i]].x,P.Z[l[i]].z]);return u};
window.duw=()=>document.getElementById('vdoe').click()}"""
# voorzichtig: loopt met wandeltempo naar de diepste zaal, pakt het beste en gaat langs de kortste open weg terug; is de jager dichtbij of achter hem aan, dan wacht hij in een spleet tot die weg is. roekeloos: rent alle zalen af en pakt alles tot de zak vol is
BOT="""([k,soort])=>{const s=Veld.v,o=pl(k),Q=o.plan,P=Q.P,G=o.K.G,V=soort==='voorzichtig',F=30;let t=0,doel=null,naarbuiten=false,vast=0,lx=0,lz=0,b=0,jacht=0,vj=0,klap=0,tmin=99,wacht=-1;if(!s.tun)return{leeft:false,mis:'niet binnen',kg:0,o2:0,t:0};
const dood=()=>!!s.schrik||!!s.af,stap=()=>{document.querySelector('#vkaart:not([hidden]) .vk button')?.click();__stap(N+=1000/30);t+=1/F},buit=()=>s.dk.filter(q=>q.m&&!q.weg),uitg=()=>s.dk.filter(q=>q.s==='uit').map(q=>[q,G.zaal(q.x,q.z)]);
const lengte=i=>{const v=Dieper.bereik(P,G.zaal(s.x,s.z));return v[i]??99};
while(t<420&&!dood()&&s.tun){tmin=Math.min(tmin,s.ov.ti);const e=s.ex,j=(e?.J||[]).find(j=>j.st==='jaagt'),jg=!!j&&e.jager;if(jg&&!vj)jacht++;vj=jg;let X,Z,v=V?.8:1;
 if(V&&(s.o2<.45||s.kg>s.max*.75))naarbuiten=true;if(!naarbuiten){const l=buit().filter(q=>!V||q.diep);if(!l.length||s.kg>=s.max*.98||!V&&s.o2<.12)naarbuiten=true;else{if(!doel||doel.weg||!l.includes(doel))doel=l.sort((a,c)=>lengte(G.zaal(a.x,a.z))-lengte(G.zaal(c.x,c.z)))[0];X=doel.x;Z=doel.z}}
 if(naarbuiten){const u=uitg().sort((a,c)=>lengte(a[1])-lengte(c[1]))[0][0];X=u.x;Z=u.z;doel=u}
 const dichtst=e?.jager?Math.min(...(e.J||[]).map(j=>j.d??99)):99;if(jg||dichtst<8)wacht=t+(jg?7:3);
 let spl=null;if(V&&t<wacht&&t<300){const J=(e.J||[]).slice().sort((a,c)=>a.d-c.d)[0],mz=G.zaal(s.x,s.z),mv=Dieper.bereik(P,mz);/* niet naar de jager toe: een spleet die jij eerder haalt dan hij, anders de zaal die het verst van hem ligt */const jv=Dieper.bereik(P,G.zaal(J.x,J.z));spl=P.N.map(q=>[(mv[G.zaal(q.vx,q.vz)]??9)*22+Math.hypot(q.x-s.x,q.z-s.z)*.2,(jv[G.zaal(q.vx,q.vz)]??9)*22+Math.hypot(q.x-J.x,q.z-J.z)*.2,q]).filter(q=>q[0]<q[1]||G.spleet(s.x,s.z)).sort((a,c)=>a[0]-c[0])[0]?.[2];if(!spl&&mv[0]!=null&&mv[0]<=(jv[0]??9)){naarbuiten=true;const u=uitg().sort((a,c)=>lengte(a[1])-lengte(c[1]))[0][0];X=u.x;Z=u.z;doel=u;v=1}if(spl){X=spl.x;Z=spl.z;v=1}}
 const d=Math.hypot(X-s.x,Z-s.z);let wx=X,wz=Z;if(spl&&G.vrij(s.x,s.z,spl.vx,spl.vz,.3)&&d>5){wx=spl.vx;wz=spl.vz}else if(!spl||d>5.5){const w=G.weg(s.x,s.z,X,Z,.6);wx=w[0];wz=w[1]}
 if(t-vast>1.2){vast=t;b=d>1.6&&Math.hypot(s.x-lx,s.z-lz)<.6?(Math.random()<.5?-1:1)*1.3:0;lx=s.x;lz=s.z}
 if(d<(spl?.5:1.3))sta();else{naar(wx,wz,v);s.yaw+=b}
 if(!spl&&s.bij&&(s.bij===doel||!V&&s.bij.m)&&t-klap>.9){klap=t;s.yaw=s.draai=Math.atan2(doel.x-s.x,doel.z-s.z);duw()}
 stap();if(s.bij?.s==='uit'&&naarbuiten&&!s.tun)break}
return{leeft:!dood()&&!s.tun,gev:Q.gev.join(),dood:s.schrik?'jager':s.af?'af:'+(s.af?.k||s.af):s.tun?'tijd':'',jacht,kg:+s.kg.toFixed(1),o2:+s.o2.toFixed(2),koudst:+tmin.toFixed(0),cond:+s.ov.cond.toFixed(2),jagers:s.ex?.sid,t:Math.round(t),ingestort:o.val===0,gewekt:o.gewekt||0}}"""
def in_(g,k):
 g.evaluate("k=>{const o=pl(k),[x,z]=voorq(o);zet(x,z,Math.atan2(o.x-x,o.z-z));st(6,()=>{rust();sta()});if(s_=Veld.v,o.k==='b'&&!o.los){duw();st(260,()=>{rust();sta();return!o.los});st(4,()=>rust())}duw()}".replace('s_=Veld.v,',''),k);g.wait_for_timeout(1300);return g.evaluate("k=>{st(3,()=>{rust();sta()});return!!Veld.v.tun&&Veld.v.tun.grot===pl(k).K?.G}",k)
def main(b):
 if 'reken' in DEEL:
  g=bladzij(b,P,F);r=g.evaluate("""n=>{const U={},hs=Wereldplek;for(const k of Dieper.KEYS){const o={dicht:0,ver:0,klem:0,gev:{},soort:new Set,gelijk:0,eerst:new Set};let vorig='';for(let i=0;i<n;i++){const q=Dieper.indeling(k,hs.bron(i*77+5),i%8,'instort',i%5>0),P=q.P,f=Grot.veld(P),F=(x,z)=>f(x,Grot.vloer(x,z)+1.1,z);
    // elke gang op je pad moet ruim genoeg zijn voor een mens, heen en langs de tweede weg terug
    for(const l of[Dieper.pad(P,0,P.diep),q.licht])for(let j=1;j<l.length;j++){const m=P.Z.m[l[j-1]+'|'+l[j]];for(const[a,c]of[[P.Z[l[j-1]],{x:m[0],z:m[1]}],[{x:m[0],z:m[1]},P.Z[l[j]]]])for(let u=0;u<=1;u+=.1){let d=9;const x=a.x+(c.x-a.x)*u,z=a.z+(c.z-a.z)*u;for(let w=0;w<9;w++)for(const R of[0,.7,1.3])d=Math.min(d,F(x+Math.cos(w*.7)*R,z+Math.sin(w*.7)*R));if(d>-.5)o.klem++}}
    if(q.prop.length){const v=Dieper.bereik(P,P.diep,0);if(!(q.uit2 in v))o.dicht++}if(q.uit2===P.diep||q.uit2===0)o.ver++;for(const x of q.gev)o.gev[x]=(o.gev[x]||0)+1;if(i%8===0)o.eerst.add(q.gev.join());const h=JSON.stringify([q.buit,q.uit2,P.diep]);if(h===vorig)o.gelijk++;vorig=h;o.soort.add(h)}o.soort=o.soort.size;o.eerst=[...o.eerst];U[k]=o}return U}""",240)
  for k,o in r.items():
   ok(f'{k}: 240 grotten, overal ruim genoeg',o['klem']==0,o['klem']);ok('  na een instorting is de tweede uitgang altijd te halen, en het is nooit de zaal van de buit',o['dicht']==0 and o['ver']==0,o);ok('  elke keer anders: buit, uitgang en gevaar',o['soort']>150 and o['gelijk']<6 and len(o['gev'])==3,o)
  g.context.close()
 if 'plek' in DEEL:
  g=bladzij(b,P,F);W=[]
  for nr in range(4):
   L(g,'',nr,zaad=20+nr,soort='ontdek' if nr==0 else 'verzamel');g.evaluate(HD);r=g.evaluate("""()=>{const s=Veld.v,D=s.dp;return{w:D.l.map(o=>[o.x+s.vast.off[0],o.z+s.vast.off[1]].map(v=>+v.toFixed(1))),ver:D.l.map(o=>+Math.hypot(o.x,o.z).toFixed()),rand:s.rand,kan:D.l.map(o=>[4.5,6,7.5].some(d=>s.kan(...voorq(o,d)))),kijk:+Math.cos(Math.atan2(pl('a').x-s.x,pl('a').z-s.z)-s.yaw).toFixed(2),zicht:!!pl('a').q.zicht,in_:s.dk.filter(q=>!q.di&&!q.weg&&Dieper.raakt(s,q.x,q.z,-1)).map(q=>[q.s,q.id||q.m])}}""")
   W.append(r['w']);ok(f'plek {nr}: drie dichte plekken, bereikbaar en binnen de rand',all(r['kan']) and max(r['ver'])<r['rand']-8 and min(r['ver'])>18,r);ok('  er ligt of staat niets anders in',not r['in_'],r['in_'])
   if nr==0:ok('  op je eerste plek heb je de lavabuis voor je, met een lichtzuil',r['kijk']>.6 and r['zicht'] and r['ver'][0]<45,[r['kijk'],r['ver'][0]])
   for k in 'abc':
    t=g.evaluate("""k=>{const s=Veld.v,o=pl(k);const[x,z]=voorq(o,11);const Y=Math.atan2(o.x-x,o.z-z);zet(x,z,Y);const w=lp([voorq(o)],1);s.yaw=s.draai=Math.atan2(o.x-s.x,o.z-s.z);st(3,()=>{rust();sta()});const bij=s.bij===o.q,tekst=document.getElementById('vdoe').textContent.trim();if(bij)duw();st(60,()=>{rust();sta()});return{w,bij,tekst,tun:!!s.tun,plan:k==='c'||Uitrusting.plan({a:'lier',b:'kernboor'}[k]),wil:Smid.s.wil,bord:o.bord?.visible}}""",k)
    if nr in(0,2) or t['tun'] or not t['bij']:ok(f'  {k}: lopend bereikt, dicht, en de werkplaats weet wat je nodig hebt',not isinstance(t['w'],list) and t['bij'] and not t['tun'] and t['plan'] and t['bord'] and {'a':'ut:lier','b':'ut:kernboor','c':'pak:warm'}[k] in t['wil'] and any(x in t['tekst'].lower() for x in('nodig','needs')),t)
  ok('elke landing op dezelfde plaats van de wereld',all(abs(a-c)<.2 for w in W for p_,q in zip(w,W[0]) for a,c in zip(p_,q)),W[0]);g.context.close()
 if 'open' in DEEL:
  g=bladzij(b,P,F);BU={}
  for i,(k,gev) in enumerate([('a','instort'),('b','nevel'),('c','instort,nevel'),('a',None),('a',None)]):
   if g.evaluate("typeof Veld!=='undefined'"):pass
   L(g,'abc',i%4,zaad=40+i,dwing={'gev':gev} if gev else None);g.evaluate(HD);ok(f'{k} {gev or "zoals het valt"}: naar binnen',in_(g,k))
   r=g.evaluate("""k=>{const s=Veld.v,o=pl(k),P=o.plan.P,Q=o.plan,start=[s.x,s.z],h=[s.tun.x,s.tun.z];const langs=Dieper.pad(P,P.diep,0);const heen=lp(pt(P,Dieper.pad(P,0,P.diep)),1.3);let hak=0;const D=s.dk.filter(q=>q.diep);for(const q of D){const a=Math.atan2(q.x-P.Z[P.diep].x,q.z-P.Z[P.diep].z);lp([[q.x-Math.sin(a)*1.6,q.z-Math.cos(a)*1.6]],.8);for(let i=0;i<8&&!q.weg;i++){s.yaw=s.draai=Math.atan2(q.x-s.x,q.z-s.z);st(3,()=>{rust();sta()});if(s.bij===q){duw();hak++}st(45,()=>{rust();sta()})}}
     const mee=D.filter(q=>q.weg).length;st(200,()=>{rust();sta();return o.val!==0});const dicht=o.dicht?o.val===0:null;let terug=null;if(dicht){terug=lp(pt(P,langs),1.3)}
     if(dicht)zet(P.Z[P.diep].x,P.Z[P.diep].z);const weg=dicht?Q.licht:langs;const uit=lp(pt(P,weg),1.2);st(3,()=>{rust();sta()});const b=s.bij;if(b?.s==='uit')duw();st(30,()=>{rust();sta()});return{heen,hak,mee,van:D.length,dicht,terug,uit,buiten:!s.tun,kan:!s.kan||s.kan(s.x,s.z),ver:+Math.hypot(s.x-h[0],s.z-h[1]).toFixed(1),kg:+s.kg.toFixed(1),tas:s.tas,buit:o.K.dk.filter(q=>q.m).map(q=>[q.m,Math.round(q.x-3000),Math.round(q.z)])}}""",k)
   BU.setdefault(k,[]).append(r['buit']);ok('  heen en het diepste stuk loshakken',not isinstance(r['heen'],list) and r['mee']==r['van']>0,{x:r[x] for x in('heen','hak','mee','van','kg','tas')})
   if gev and 'instort' in gev:ok('  de terugweg is echt dicht, de andere weg brengt je boven',r['dicht'] and isinstance(r['terug'],list) and not isinstance(r['uit'],list) and r['buiten'] and r['ver']>8,{x:r[x] for x in('dicht','terug','uit','buiten','ver')})
   else:ok('  en weer naar buiten',not isinstance(r['uit'],list) and r['buiten'],{x:r[x] for x in('dicht','uit','buiten','ver')})
   w=g.evaluate("()=>{const s=Veld.v,a=Math.atan2(-s.x,-s.z);const x=s.x,z=s.z;let m=0;for(const d of[0,.8,-.8,1.6,-1.6,3]){zet(x,z);st(60,()=>{rust();naar(x+Math.sin(a+d)*20,z+Math.cos(a+d)*20)});m=Math.max(m,Math.hypot(s.x-x,s.z-z))}return+m.toFixed(1)}");ok('  je staat op vaste grond waar je weg kunt',(r['kan'] or r['ver']<1) and w>4,[r['kan'],r['ver'],w])
  # een jager binnen: in een smalle spleet kan hij niet bij je, en na een tijdje druipt hij af
  L(g,'abc',1,zaad=77,wie='snuffel',dwing={'gev':'jager'});g.evaluate(HD);in_(g,'b');r=g.evaluate("""()=>{const s=Veld.v,o=pl('b'),P=o.plan.P,q=P.N[0],e=s.ex;st(5,()=>{rust();sta()});s.vrede=0;const a=Math.atan2(q.vx-q.x,q.vz-q.z);zet(q.x,q.z,a);for(const j of e.J){Object.assign(j,{x:q.vx,z:q.vz,op:0,moe:0,st:'ver',zl:null});Jagers.jaag(s,e,j,e.soort,3);j.j0=j.j1=e.k-20}let jt=0,m=99;st(30*45,s=>{sta();for(const j of e.J){if(j.st==='jaagt')jt++;m=Math.min(m,j.d)}return!s.schrik&&!s.af});return{jaagt:+(jt/30).toFixed(1),dichtst:+m.toFixed(1),leeft:!s.schrik&&!s.af,laatst:e.J[0].st,d:+e.J[0].d.toFixed(1),in_:s.tun?.grot.spleet(s.x,s.z)}}""");ok('in een spleet ben je binnen veilig voor de jager, en hij geeft het op',r['leeft'] and r['in_'] and 1<r['jaagt']<30,r)
  ok('dezelfde plek heeft de buit elke landing ergens anders',len({json.dumps(x) for x in BU['a']})==len(BU['a']),BU['a']);g.context.close()
 if 'opdracht' in DEEL:
  g=bladzij(b,P,F);r=g.evaluate("""()=>{const p=Smid.bekend().find(p=>p.wereld==='Mars'),l=[...Array(12)].map((_,v)=>Tocht.opdracht(p,v));return l}""");ok('de opdracht op Mars wisselt en is nooit de poort',len(set(r))>=4 and 'draad' not in r,r)
  g.evaluate("()=>{Smid.s.drd={Mars:5}}");L(g,'',1,'ontdek');r=g.evaluate("()=>{const s=Veld.v;return{w:s.opd.w,bits:s.dr.bits,poort:!!s.dr}}");ok('de poort staat er nog, met je bewaarde tonen, maar is niet de opdracht',r['poort'] and r['bits']==5 and r['w']!='draad',r)
  g.evaluate("()=>{Smid.s.drd={Mars:7}}");L(g,'',2,'ontdek');ok('een open poort blijft open',g.evaluate("Veld.v.dr.deur===1&&Smid.s.drd.Mars===7"))
  # een oude spelstand: alles wat er al was blijft, en rare waarden breken niets
  r=g.evaluate("""()=>{const S=Smid.s;S.ut={radar:1,klok:1};S.plan={gloei:1};S.sch={...S.sch,warm:3};S.dpr='kapot';S.wil=[];return JSON.stringify([S.ut,S.plan,S.sch.warm])}""");g.evaluate("Dieper.dwing=null");land(g,'p:Mars',30,'verzamel',9,'snuffel');q=g.evaluate("()=>{const s=Veld.v;return{oud:JSON.stringify([Smid.s.ut,Smid.s.plan,Smid.s.sch.warm]),open:s.dp.l.map(o=>o.open)}}");ok('oud spel blijft heel, en wie al een warm pak heeft kan de kloof in',q['oud']==r and q['open']==[False,False,True],q);g.context.close()
 if 'maat' in DEEL:
  g=bladzij(b,P,F)
  for ger in('','abc'):
   for nr in(0,2):
    t=L(g,ger,nr);g.evaluate(HD);r=g.evaluate("""()=>{const s=Veld.v,o=[];for(const q of s.dp.l)for(const d of[5,14,40])for(let i=0;i<4;i++){const a=q.k==='a'?0:q.h;zet(q.x+Math.sin(a)*d,q.z+Math.cos(a)*d);let f=0;st(5,()=>{sta();window.__teken=++f===5;rust();s.yaw=i*1.571+a+Math.PI});o.push([...__info,q.k,d,i])}o.sort((a,b)=>b[0]-a[0]);return[o[0],Math.max(...o.map(q=>q[1])),s.kwal]}""");ok(f'gereedschap "{ger}", plek {nr}: hooguit 165.000 driehoeken en 160 tekenopdrachten',r[0][0]<=165000 and r[1]<=160,[r,'laden',round(t,1)])
  L(g,'abc',1,dwing={'n':1});print('     buit [stuks, kg]',g.evaluate("()=>{const f=l=>{const m=l.filter(q=>q.m&&!q.weg);return[m.length,m.reduce((a,q)=>a+q.n,0),+m.reduce((a,q)=>a+q.n*Mineralen.kg(q.m),0).toFixed(1)]},s=Veld.v;return{buiten:f(s.dk),...Object.fromEntries(s.dp.l.map(o=>[o.k,f(o.K.dk)])),rugzak:s.max}}"),flush=True)
  for k in 'abc':
   L(g,'abc',1,dwing={'gev':'instort,nevel'});g.evaluate(HD);n=g.evaluate("()=>{let n=0;Veld.v.S.traverse(o=>{if(o.isLight)n++});return n}");in_(g,k);r=g.evaluate("""k=>{const s=Veld.v,P=pl(k).plan.P,o=[];pl(k).puin.visible=true;P.Z.forEach(q=>{for(let i=0;i<4;i++){zet(q.x,q.z);let f=0;st(4,()=>{sta();window.__teken=++f===4;rust();s.yaw=i*1.571});o.push([...__info])}});return[Math.max(...o.map(q=>q[0])),Math.max(...o.map(q=>q[1]))]}""",k);ok(f'binnen in {k}',r[0]<=165000 and r[1]<=160,[r,n])
  g.context.close()
 if 'vertaal' in DEEL:
  # niets mag pas onderweg vertaald worden, en er komt geen lamp bij of af in de telling (Lampen.vast)
  g=bladzij(b,P,F);g.evaluate("()=>{window.__l=[];const p=WebGL2RenderingContext.prototype,o=p.linkProgram;p.linkProgram=function(q){const t=(this.getAttachedShaders(q)||[]).map(s=>this.getShaderSource(s)||'').join('');__l.push([(t.match(/#define SHADER_NAME (.*)/)||[])[1]||'?',...new Set([...t.matchAll(/#define (USE_\\w+|NUM_\\w+ \\d+|FLAT_SHADED|DOUBLE_SIDED)/g)].map(e=>e[1]))].join(' ').slice(0,400));return o.call(this,q)}}")
  for k,gev in(('a','instort'),('b','jager'),('c','instort,nevel')):
   L(g,'abc',1,dwing={'gev':gev});g.evaluate(HD);g.evaluate("()=>{window.__teken=1;st(10,()=>{rust();sta()});window.__n=__l.length;window.__ms=0;const o=__stap;window.__stap=n=>{const t=performance.now();o(n);window.__ms=Math.max(__ms,performance.now()-t)}}");w=in_(g,k)
   r=g.evaluate("""k=>{const s=Veld.v,o=pl(k),P=o.plan.P;const buiten=__l.length-__n,pts=[];s.S.traverse(o=>{if(o.isPoints&&o.visible){let p=o,z=1;while(p=p.parent)z=z&&p.visible;if(z)pts.push([o.material.color.getHexString(),o.material.size,o.geometry.attributes.position.count,!!o.material.map])}});lp(pt(P,Dieper.pad(P,0,P.diep)),1.4);const D=s.dk.find(q=>q.diep);D.weg=true;D.g.visible=false;zet(P.Z[P.diep].x,P.Z[P.diep].z);st(200,()=>{rust();sta();s.yaw+=.05;return o.val!==0});st(60,()=>{rust();sta();s.yaw+=.1});return{buiten,pts,laat:__l.slice(__n),ms:Math.round(__ms),dicht:o.val===0}}""",k);ok(f'{k} {gev}: binnen wordt niets meer vertaald',w and not r['laat'],r)
  g.context.close()
 if 'bot' in DEEL:
  N=int(os.environ.get('BOTS','8'));g=bladzij(b,P,F);R={}
  for i in range(N):
   for soort in('voorzichtig','roekeloos'):
    for k in(os.environ.get('PLEKKEN') or 'abc'):
     g.evaluate("([k,n])=>{Smid.s.dpr={[k]:{g:1,n,l:'nevel',o:1}}}",[k,i%7]);GD=GER;g.evaluate("k=>{const S=Smid.s;S.ut={lier:1,kernboor:1};S.sch={...S.sch,warm:2,ruim:1}}",k);g.evaluate("([nr,d])=>{Wereldplek.dwing={nr,dag:0};Dieper.dwing=JSON.parse(d)}",[i%4,os.environ.get("DWING","null")]);land(g,'p:Mars',12,'verzamel',500+i*13,None);g.evaluate(HD);g.evaluate("Expeditie.gepakt=()=>true;0")
     g.evaluate("""k=>{const s=Veld.v,o=pl(k),[x,z]=voorq(o);zet(x,z,Math.atan2(o.x-x,o.z-z));s.o2=Math.max(.1,1-Math.hypot(x,z)/3.6/s.duur);st(4,()=>{rust();sta()});s.vrede=0;for(const j of s.ex.J||[])j.op=j.moe=0;duw()}""",k);g.wait_for_timeout(1100)
     r=g.evaluate(BOT,[k,soort]);R.setdefault(soort,[]).append(r);print(i,k,soort,json.dumps(r),flush=True)
  for s,l in R.items():print(f"{s}: {sum(r['leeft'] for r in l)} van {len(l)} levend boven, gemiddeld {sum(r['kg'] for r in l if r['leeft'])/max(1,sum(r['leeft'] for r in l)):.1f} kg, lucht over {sum(r['o2'] for r in l if r['leeft'])/max(1,sum(r['leeft'] for r in l)):.2f}, {sum(r['t'] for r in l)/len(l):.0f} tellen",flush=True)
  g.context.close()
 if 'beeld' in DEEL:
  for naam,ger in(('dicht',''),('open','abc')):
   g=bladzij(b,P,F);L(g,ger,0,'ontdek');g.evaluate(HD);g.evaluate("()=>{window.__teken=1;st(8,()=>{rust();sta()})}");g.screenshot(path=f'{U}/{naam}-landing.jpg',quality=80,type='jpeg')
   for k in 'abc':
    g.evaluate("k=>{const o=pl(k),a=o.k==='a'?Math.atan2(-o.x,-o.z):o.h+.35,x=o.x+Math.sin(a)*11,z=o.z+Math.cos(a)*11;zet(x,z,Math.atan2(o.x-x,o.z-z));Veld.v.pit=.05;st(20,()=>{rust();sta()})}",k);g.wait_for_timeout(200);g.screenshot(path=f'{U}/{naam}-{k}.jpg',quality=80,type='jpeg')
    if ger:
     print(k,'binnen',in_(g,k));g.evaluate("()=>st(20,()=>{rust();sta()})");g.screenshot(path=f'{U}/binnen-{k}-ingang.jpg',quality=80,type='jpeg')
     g.evaluate("k=>{const o=pl(k),P=o.plan.P,Z=P.Z[P.diep],l=Dieper.pad(P,P.diep,0),m=P.Z.m[l[0]+'|'+l[1]],a=Math.atan2(Z.x-m[0],Z.z-m[1]);zet(Z.x-Math.sin(a)*Z.r*.8,Z.z-Math.cos(a)*Z.r*.8,a);st(12,()=>{rust();sta()})}",k);g.screenshot(path=f'{U}/binnen-{k}-diep.jpg',quality=80,type='jpeg')
     g.evaluate("k=>{const o=pl(k),P=o.plan.P,Z=P.Z[o.plan.uit2];const m=P.Z.m[o.plan.uit2+'|'+Z.b[0]],a=Math.atan2(Z.x-m[0],Z.z-m[1]);zet(Z.x-Math.sin(a)*Z.r*.8,Z.z-Math.cos(a)*Z.r*.8,a);st(12,()=>{rust();sta()})}",k);g.screenshot(path=f'{U}/binnen-{k}-uit.jpg',quality=80,type='jpeg')
     g.evaluate("k=>{const o=pl(k),Z=o.plan.P.Z[0];zet(Z.x,Z.z);st(5,()=>{rust();sta()});duw();st(6,()=>{rust();sta()})}",k)
   g.context.close()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(**CH);main(b);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('FOUT',F) if F else print('alles goed');sys.exit(1 if F else 0)
