# De drie dichte plekken op Mars (dieper.js): dicht zonder gereedschap, open met, en binnen elke landing anders. python3 diepertest.py [app] [uitmap] [deel,deel]
# delen: reken (honderden grotten: altijd heen, altijd een weg terug, buit steeds anders) plek (op alle landingsplekken bereikbaar en dicht, zonder gereedschap) open (met gereedschap echt naar binnen, buit pakken en eruit)
#        regel (de eigen regel van elke plek: lamp en gaten, scheurend plafond, kou en zon)
#        doel (de speelwijze van Mars: kiezen op het planscherm, doel uit de werkplaats, landen bij je keuze, oude spelstanden, andere werelden ongemoeid) alleen als je erom vraagt: maat (tekenwerk en laadtijd) beeld (schermafdrukken) bot (een voorzichtige en een roekeloze speler, BOTS=aantal)
import sys,json,os,time
from playwright.sync_api import sync_playwright
from schuilhulp import *
D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/dieper';os.makedirs(U,exist_ok=True);DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else 'reken plek open regel doel'.split()
TEKEN=bool({'beeld','maat','vertaal'}&set(DEEL));K,P,srv=begin(D,'dp',TEKEN);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x if x!='' else '',flush=True)
 if not v:F.append(n)
GER="m=>{const S=Smid.s;S.ut={};S.plan={};S.wil=[];S.sch=S.sch||{};S.sch.warm=m.includes('c')?2:0;if(m.includes('a'))S.ut.lier=1;if(m.includes('b'))S.ut.kernboor=1;delete S.dpr}"
def L(g,ger='',nr=0,soort='verzamel',zaad=7,vl=9,wie='snuffel',dwing=None):
 g.evaluate(GER,ger);g.evaluate("([nr,d])=>{Wereldplek.dwing={nr,dag:0};Dieper.dwing=d}",[nr,dwing]);t=time.time();land(g,'p:Mars',vl,soort,zaad,wie);return time.time()-t
# rust: geen jager. lp(punten): echt lopen, met de knoppen. bin(k): naar de ingang, knop, en wachten tot je binnen staat
HD="""()=>{const s=Veld.v,D=s.dp;window.pl=k=>D.l.find(o=>o.k===k);window.rust=()=>{s.vrede=9;if(s.ex)for(const j of s.ex.J||[]){j.op=99;j.moe=99;if(j.st==='jaagt')j.st='ver'}s.schrik=null};
window.omgat=(x,z)=>{const P=s.tun?.grot?.P;if(!P?.g)return[x,z];const dx=x-s.x,dz=z-s.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l;for(const g of P.g.slice().sort((a,b)=>Math.hypot(a[0]-s.x,a[1]-s.z)-Math.hypot(b[0]-s.x,b[1]-s.z))){const a=g[0]-s.x,e=g[1]-s.z,vo=a*ux+e*uz,zij=a*uz-e*ux,R=g[2]+.95;if(vo<-.4||vo>Math.min(l+R,7)||Math.abs(zij)>R)continue;const k=zij>0?-1:1;return[g[0]+uz*k*(R+.35),g[1]-ux*k*(R+.35)]}return[x,z]};
window.lp=(l,r0=1.1,f)=>{let t=0;for(const[x,z]of l){let k=0;const g0=s.tun&&(s.tun.grot.P.g||[]).find(g=>Math.hypot(g[0]-x,g[1]-z)<g[2]+1.4),r=g0?g0[2]+2.6:r0;st(420,()=>{if(f)f();else rust();naar(...omgat(x,z));k++;return Math.hypot(x-s.x,z-s.z)>r});t+=k;if(Math.hypot(x-s.x,z-s.z)>r+.2){sta();return[+x.toFixed(1),+z.toFixed(1),+s.x.toFixed(1),+s.z.toFixed(1)]}}sta();return t/30};
window.voorq=(o,d=2)=>{const a=o.h;if(o.k==='a')d=Math.max(d,5);return[o.q.x+Math.sin(a)*d,o.q.z+Math.cos(a)*d]};
window.pt=(P,l)=>{const u=[];for(let i=1;i<l.length;i++)u.push(P.Z.m[l[i-1]+'|'+l[i]],[P.Z[l[i]].x,P.Z[l[i]].z]);return u};
window.duw=()=>document.getElementById('vdoe').click()}"""
# voorzichtig: loopt met wandeltempo, let op de regel van de plek (lamp uit als de jager in de buurt is, om gaten heen, weg bij scheuren, opwarmen in de zon), pakt het beste en gaat langs de kortste open weg terug
# roekeloos: rent, laat zijn lamp aan, ziet een gat pas als hij er bijna in staat, let niet op scheuren of kou en pakt alles tot de zak vol is
BOT="""([k,soort])=>{const s=Veld.v,o=pl(k),Q=o.plan,P=Q.P,G=o.K.G,V=soort==='voorzichtig',F=30;let t=0,doel=null,naarbuiten=false,vast=0,lx=0,lz=0,b=0,jacht=0,vj=0,klap=0,tmin=99,wacht=-1,stil=0,sl=0,stmax=0,schuil=0,gaten=0,warmt=false,px=s.x,pz=s.z,lampT=0;const ken=new Set;if(!s.tun)return{leeft:false,mis:'niet binnen',kg:0,o2:0,t:0,stil:0};
const hy=Math.hypot,dood=()=>!!s.schrik||!!s.af,stap=()=>{document.querySelector('#vkaart:not([hidden]) .vk button')?.click();px=s.x;pz=s.z;const gl=o.glij;__stap(N+=1000/30);t+=1/F;if(o.glij>(gl||0)+.5)gaten++;if(hy(s.x-px,s.z-pz)<.012){stil+=1/F;sl+=1/F;stmax=Math.max(stmax,sl)}else sl=0},buit=()=>s.dk.filter(q=>q.m&&!q.weg),uitg=()=>s.dk.filter(q=>q.s==='uit').map(q=>[q,G.zaal(q.x,q.z)]);
const lengte=i=>{const v=Dieper.bereik(P,G.zaal(s.x,s.z));return v[i]??99};
// om een gat heen sturen. Een mens ziet het in zijn lamp; wie rent heeft daar een halve tel voor
const om=(x,z)=>{if(!P.g)return[x,z];const zie=V?(s.ex.lampAan!==false?12:2.6):1.7;P.g.forEach((g,i)=>{if(hy(g[0]-s.x,g[1]-s.z)<zie+g[2])ken.add(i)});const dx=x-s.x,dz=z-s.z,l=hy(dx,dz)||1,ux=dx/l,uz=dz/l;let c=null,cd=99;for(const i of ken){const g=P.g[i],a=g[0]-s.x,e=g[1]-s.z,vo=a*ux+e*uz,zij=a*uz-e*ux,R=g[2]+(V?.95:.45);if(vo<-.4||vo>Math.min(l+R,V?7:3)||Math.abs(zij)>R)continue;if(vo<cd){cd=vo;c=[g,zij,R]}}if(!c)return[x,z];const[g,zij,R]=c;let k=zij>0?-1:1;if(ken.kant&&ken.bij===g)k=ken.kant;ken.kant=k;ken.bij=g;const tx=g[0]+uz*k*(R+.35),tz=g[1]-ux*k*(R+.35);return[tx,tz]};
while(t<420&&!dood()&&s.tun){tmin=Math.min(tmin,s.ov.ti);const e=s.ex,J0=(e?.J||[]),j=J0.find(j=>j.st==='jaagt'),jg=!!j&&e.jager;if(jg&&!vj)jacht++;vj=jg;let X,Z,v=V?.72:1;const dichtst=e?.jager?Math.min(...J0.map(j=>j.d??99)):99;
 // de lamp: uit als hij in de buurt is of achter je aan zit, weer aan als het rustig is
 if(V&&k==='a'&&e.jager){const uit=e.lampAan!==false&&(dichtst<33&&J0.some(j=>Jagers.vrij(s,j.x,j.z,s.x,s.z))||jg),aan=e.lampAan===false&&!jg&&(dichtst>35||!J0.some(j=>Jagers.vrij(s,j.x,j.z,s.x,s.z)));if((uit||aan)&&t-lampT>1.2){lampT=t;document.getElementById('vlamp').click()}}
 if(V&&(s.o2<.45||s.kg-(o.kg0||0)>9||k==='b'&&o.druk>.45||s.ov.cond<.45))naarbuiten=true;if(!naarbuiten){const l=buit().filter(q=>!V||q.diep||lengte(G.zaal(q.x,q.z))===0);if(!l.length||s.kg>=s.max*.98||!V&&(s.o2<.12||k==='b'&&o.druk>=1))naarbuiten=true;else{if(!doel||doel.weg||!l.includes(doel))doel=l.sort((a,c)=>lengte(G.zaal(a.x,a.z))-lengte(G.zaal(c.x,c.z)))[0];X=doel.x;Z=doel.z}}
 if(naarbuiten){const u=uitg().sort((a,c)=>lengte(a[1])-lengte(c[1]))[0][0];X=u.x;Z=u.z;doel=u}
 // koud: in de zon blijven staan tot je weer warm bent, of terug naar de dichtstbijzijnde
 if(V&&k==='c'){const hier=Q.warm.find(i=>hy(P.Z[i].x-s.x,P.Z[i].z-s.z)<2.2);if((hier!=null&&o.tk<19||o.tk<9)&&!jg)warmt=true;if(warmt&&(o.tk>20||jg))warmt=false;if(warmt){const w=hier??Q.warm.slice().sort((a,c)=>lengte(a)-lengte(c))[0];X=P.Z[w].x;Z=P.Z[w].z}}
 if(jg||k!=='a'&&(dichtst<8||dichtst<14&&J0.some(j=>j.st!=='rust'&&Jagers.vrij(s,j.x,j.z,s.x,s.z))))wacht=t+(jg?7:3);
 let spl=null;if(V&&!warmt&&t<wacht&&schuil<24){const J=J0.slice().sort((a,c)=>a.d-c.d)[0],mv=Dieper.bereik(P,G.zaal(s.x,s.z)),jv=Dieper.bereik(P,G.zaal(J.x,J.z));spl=P.N.map(q=>[(mv[G.zaal(q.vx,q.vz)]??9)*22+hy(q.x-s.x,q.z-s.z)*.2,(jv[G.zaal(q.vx,q.vz)]??9)*22+hy(q.x-J.x,q.z-J.z)*.2,q]).filter(q=>q[0]<q[1]||G.spleet(s.x,s.z)).sort((a,c)=>a[0]-c[0])[0]?.[2];if(!spl&&mv[0]!=null&&mv[0]<=(jv[0]??9)){naarbuiten=true;const u=uitg().sort((a,c)=>lengte(a[1])-lengte(c[1]))[0][0];X=u.x;Z=u.z;doel=u;v=1}if(spl){X=spl.x;Z=spl.z;v=1;if(G.spleet(s.x,s.z))schuil+=1/F}}
 // een kring op de grond: eruit lopen
 if(V&&o.val2&&hy(o.val2.x-s.x,o.val2.z-s.z)<2.9){v=1;if(hy(X-s.x,Z-s.z)<4){const a=Math.atan2(s.x-o.val2.x,s.z-o.val2.z);X=s.x+Math.sin(a)*3;Z=s.z+Math.cos(a)*3}}
 const d=hy(X-s.x,Z-s.z);let wx=X,wz=Z;if(spl&&G.vrij(s.x,s.z,spl.vx,spl.vz,.3)&&d>5){wx=spl.vx;wz=spl.vz}else if(!spl||d>5.5){const w=G.weg(s.x,s.z,X,Z,.6);wx=w[0];wz=w[1]}
 if(!spl)[wx,wz]=om(wx,wz);
 if(t-vast>1.2){vast=t;b=d>1.6&&hy(s.x-lx,s.z-lz)<.6?(Math.random()<.5?-1:1)*1.3:0;lx=s.x;lz=s.z}
 if(d<(spl?.5:1.3))sta();else{naar(wx,wz,v);s.yaw+=b}
 if(!spl&&!warmt&&s.bij&&(s.bij===doel||!V&&s.bij.m)&&t-klap>.9){klap=t;s.yaw=s.draai=Math.atan2(doel.x-s.x,doel.z-s.z);duw()}
 stap();if(s.bij?.s==='uit'&&naarbuiten&&!s.tun)break}
return{leeft:!dood()&&!s.tun,gev:Q.gev.slice(1).join(),dood:s.schrik?'jager':s.af?s.reden||'af':s.tun?'tijd':'',jacht,kg:+s.kg.toFixed(1),o2:+s.o2.toFixed(2),koudst:+tmin.toFixed(0),druk:o.druk&&+o.druk.toFixed(2),gaten,cond:+s.ov.cond.toFixed(2),t:Math.round(t),stil:+stil.toFixed(1),stmax:+stmax.toFixed(1),dicht:o.val===0}}"""
def in_(g,k):
 g.evaluate("k=>{const o=pl(k),[x,z]=voorq(o);zet(x,z,Math.atan2(o.x-x,o.z-z));st(6,()=>{rust();sta()});if(s_=Veld.v,o.k==='b'&&!o.los){duw();st(260,()=>{rust();sta();return!o.los});st(4,()=>rust())}duw()}".replace('s_=Veld.v,',''),k);g.wait_for_timeout(1300);return g.evaluate("k=>{st(3,()=>{rust();sta()});return!!Veld.v.tun&&Veld.v.tun.grot===pl(k).K?.G}",k)
def main(b):
 if 'reken' in DEEL:
  g=bladzij(b,P,F);r=g.evaluate("""n=>{const U={},hs=Wereldplek;for(const k of Dieper.KEYS){const o={dicht:0,ver:0,klem:0,gev:{},soort:new Set,gelijk:0,eerst:new Set};let vorig='';for(let i=0;i<n;i++){const q=Dieper.indeling(k,hs.bron(i*77+5),i%8,'instort',i%5>0),P=q.P,f=Grot.veld(P),F=(x,z)=>f(x,Grot.vloer(x,z)+1.1,z);
    // elke gang op je pad moet ruim genoeg zijn voor een mens, heen en langs de tweede weg terug
    for(const l of[Dieper.pad(P,0,P.diep),q.licht])for(let j=1;j<l.length;j++){const m=P.Z.m[l[j-1]+'|'+l[j]];for(const[a,c]of[[P.Z[l[j-1]],{x:m[0],z:m[1]}],[{x:m[0],z:m[1]},P.Z[l[j]]]])for(let u=0;u<=1;u+=.1){let d=9;const x=a.x+(c.x-a.x)*u,z=a.z+(c.z-a.z)*u;for(let w=0;w<9;w++)for(const R of[0,.7,1.3])d=Math.min(d,F(x+Math.cos(w*.7)*R,z+Math.sin(w*.7)*R));if(d>-.5)o.klem++}}
    if(q.prop.length){const v=Dieper.bereik(P,P.diep,0);if(!(q.uit2 in v))o.dicht++}if(q.uit2===P.diep||q.uit2===0)o.ver++;for(const x of q.gev)o.gev[x]=(o.gev[x]||0)+1;if(i%8===0)o.eerst.add(q.gev.join());const h=JSON.stringify([q.buit,q.uit2,P.diep]);if(h===vorig)o.gelijk++;vorig=h;o.soort.add(h)}o.soort=o.soort.size;o.eerst=[...o.eerst];U[k]=o}return U}""",240)
  for k,o in r.items():
   ok(f'{k}: 240 grotten, overal ruim genoeg',o['klem']==0,o['klem']);ok('  na een instorting is de tweede uitgang altijd te halen, en het is nooit de zaal van de buit',o['dicht']==0 and o['ver']==0,o);ok('  elke keer anders: buit, uitgang en gevaar',o['soort']>150 and o['gelijk']<6 and len(o['gev'])>=(3 if k=='a' else 4),o)
  g.context.close()
 if 'plek' in DEEL:
  g=bladzij(b,P,F);W=[]
  for nr in range(4):
   L(g,'',nr,zaad=20+nr,soort='ontdek' if nr==0 else 'verzamel');g.evaluate(HD);r=g.evaluate("""()=>{const s=Veld.v,D=s.dp;return{w:D.l.map(o=>[o.x+s.vast.off[0],o.z+s.vast.off[1]].map(v=>+v.toFixed(1))),ver:D.l.map(o=>+Math.hypot(o.x,o.z).toFixed()),rand:s.rand,kan:D.l.map(o=>[4.5,6,7.5].some(d=>s.kan(...voorq(o,d)))),kijk:+Math.cos(Math.atan2(pl('a').x-s.x,pl('a').z-s.z)-s.yaw).toFixed(2),zicht:!!pl('a').q.zicht,in_:s.dk.filter(q=>!q.di&&!q.weg&&Dieper.raakt(s,q.x,q.z,-1)).map(q=>[q.s,q.id||q.m])}}""")
   W.append(r['w']);ok(f'plek {nr}: drie dichte plekken, bereikbaar en binnen de rand',all(r['kan']) and max(r['ver'])<r['rand']-8 and min(r['ver'])>18,r);ok('  geen poort, geen losse opdracht en geen klusjes',(lambda q:q[:4]==[0,'eigen','eigen',0] and not q[4])(x:=g.evaluate("()=>{const s=Veld.v;return[+!!s.dr,s.tocht,s.opd.w,+!!s.W,[...new Set(s.dk.filter(q=>!q.pr&&(q.tc||q.bo||q.ei||q.kl)).map(q=>q.id))]]}")),x);ok('  er ligt of staat niets anders in',not r['in_'],r['in_'])
   if nr==0:ok('  op je eerste plek heb je de lavabuis voor je, met een lichtzuil',r['kijk']>.6 and r['zicht'] and r['ver'][0]<45,[r['kijk'],r['ver'][0]])
   for k in 'abc':
    t=g.evaluate("""k=>{const s=Veld.v,o=pl(k);const[x,z]=voorq(o,11);const Y=Math.atan2(o.x-x,o.z-z);zet(x,z,Y);const w=lp([voorq(o)],1);s.yaw=s.draai=Math.atan2(o.x-s.x,o.z-s.z);st(3,()=>{rust();sta()});const bij=s.bij===o.q,tekst=document.getElementById('vdoe').textContent.trim();if(bij)duw();st(60,()=>{rust();sta()});return{w,bij,tekst,tun:!!s.tun,plan:k==='c'||Uitrusting.plan({a:'lier',b:'kernboor'}[k]),wil:Smid.s.wil,bord:o.bord?.visible}}""",k)
    if nr in(0,2) or t['tun'] or not t['bij']:ok(f'  {k}: lopend bereikt, dicht, en de werkplaats weet wat je nodig hebt',not isinstance(t['w'],list) and t['bij'] and not t['tun'] and t['plan'] and t['bord'] and {'a':'ut:lier','b':'ut:kernboor','c':'pak:warm'}[k] in t['wil'] and any(x in t['tekst'].lower() for x in('nodig','needs')),t)
  ok('elke landing op dezelfde plaats van de wereld',all(abs(a-c)<.2 for w in W for p_,q in zip(w,W[0]) for a,c in zip(p_,q)),W[0]);g.context.close()
 if 'open' in DEEL:
  g=bladzij(b,P,F);BU={}
  for i,(k,gev) in enumerate([('a','instort'),('b','zwak'),('c','instort'),('a',None),('a',None)]):
   if g.evaluate("typeof Veld!=='undefined'"):pass
   L(g,'abc',i%4,zaad=40+i,dwing={'gev':gev} if gev else None);g.evaluate(HD);ok(f'{k} {gev or "zoals het valt"}: naar binnen',in_(g,k))
   r=g.evaluate("""k=>{const s=Veld.v,o=pl(k),P=o.plan.P,Q=o.plan,start=[s.x,s.z],h=[s.tun.x,s.tun.z];const langs=Dieper.pad(P,P.diep,0);const kalm=o.k==='b'?()=>{rust();o.druk=Math.min(o.druk,.4)}:null;/* hier gaat het om de weg, de klok van de wand krijgt een eigen test (regel) */const heen=lp(pt(P,Dieper.pad(P,0,P.diep)),1.3,kalm);let hak=0;const D=s.dk.filter(q=>q.diep);/* twee rondes: ligt er iets dichterbij, dan pak je dat eerst */for(const q of[...D,...D]){if(q.weg)continue;const a=Math.atan2(q.x-P.Z[P.diep].x,q.z-P.Z[P.diep].z);lp([[q.x-Math.sin(a)*1.6,q.z-Math.cos(a)*1.6]],.8);for(let i=0;i<8&&!q.weg;i++){s.yaw=s.draai=Math.atan2(q.x-s.x,q.z-s.z);st(3,()=>{rust();sta()});if(s.bij===q){duw();hak++}st(45,()=>{rust();sta()})}}
     const mee=D.filter(q=>q.weg).length;st(200,()=>{rust();sta();return o.val!==0});const dicht=o.dicht?o.val===0:null;let terug=null;if(dicht){terug=lp(pt(P,langs),1.3,kalm)}
     if(dicht)zet(P.Z[P.diep].x,P.Z[P.diep].z);const weg=dicht?Q.licht:langs;const uit=lp(pt(P,weg),1.2,kalm);st(3,()=>{rust();sta()});const b=s.bij;if(b?.s==='uit')duw();st(30,()=>{rust();sta()});return{heen,hak,mee,van:D.length,dicht,terug,uit,buiten:!s.tun,kan:!s.kan||s.kan(s.x,s.z),ver:+Math.hypot(s.x-h[0],s.z-h[1]).toFixed(1),kg:+s.kg.toFixed(1),tas:s.tas,buit:o.K.dk.filter(q=>q.m).map(q=>[q.m,Math.round(q.x-3000),Math.round(q.z)])}}""",k)
   BU.setdefault(k,[]).append(r['buit']);ok('  heen en het diepste stuk loshakken',not isinstance(r['heen'],list) and r['mee']==r['van']>0,{x:r[x] for x in('heen','hak','mee','van','kg','tas')})
   if gev and 'instort' in gev:ok('  de terugweg is echt dicht, de andere weg brengt je boven',r['dicht'] and isinstance(r['terug'],list) and not isinstance(r['uit'],list) and r['buiten'] and r['ver']>8,{x:r[x] for x in('dicht','terug','uit','buiten','ver')})
   else:ok('  en weer naar buiten',not isinstance(r['uit'],list) and r['buiten'],{x:r[x] for x in('dicht','uit','buiten','ver')})
   w=g.evaluate("()=>{const s=Veld.v,a=Math.atan2(-s.x,-s.z);const x=s.x,z=s.z;let m=0;for(const d of[0,.8,-.8,1.6,-1.6,3]){zet(x,z);st(60,()=>{rust();naar(x+Math.sin(a+d)*20,z+Math.cos(a+d)*20)});m=Math.max(m,Math.hypot(s.x-x,s.z-z))}return+m.toFixed(1)}");ok('  je staat op vaste grond waar je weg kunt',(r['kan'] or r['ver']<1) and w>4,[r['kan'],r['ver'],w])
  # een jager binnen: in een smalle spleet kan hij niet bij je, en na een tijdje druipt hij af
  L(g,'abc',1,zaad=77,wie='snuffel',dwing={'gev':'jager'});g.evaluate(HD);in_(g,'b');r=g.evaluate("""()=>{const s=Veld.v,o=pl('b'),P=o.plan.P,q=P.N[0],e=s.ex;st(5,()=>{rust();sta()});s.vrede=0;const a=Math.atan2(q.vx-q.x,q.vz-q.z);zet(q.x,q.z,a);for(const j of e.J){Object.assign(j,{x:q.vx,z:q.vz,op:0,moe:0,st:'ver',zl:null});Jagers.jaag(s,e,j,e.soort,3);j.j0=j.j1=e.k-20}let jt=0,m=99;st(30*45,s=>{sta();for(const j of e.J){if(j.st==='jaagt')jt++;m=Math.min(m,j.d)}return!s.schrik&&!s.af});return{jaagt:+(jt/30).toFixed(1),dichtst:+m.toFixed(1),leeft:!s.schrik&&!s.af,laatst:e.J[0].st,d:+e.J[0].d.toFixed(1),in_:s.tun?.grot.spleet(s.x,s.z)}}""");ok('in een spleet ben je binnen veilig voor de jager, en hij geeft het op',r['leeft'] and r['in_'] and 1<r['jaagt']<30,r)
  ok('dezelfde plek heeft de buit elke landing ergens anders',len({json.dumps(x) for x in BU['a']})==len(BU['a']),BU['a']);g.context.close()
 if 'regel' in DEEL:
  g=bladzij(b,P,F)
  # a: met de lamp aan ziet hij je van ver, met de lamp uit niet. Een gat kost je veel, er is altijd een weg omheen
  L(g,'abc',1,zaad=61,wie='snuffel',dwing={'gev':''});g.evaluate(HD);in_(g,'a')
  r=g.evaluate("""()=>{const s=Veld.v,o=pl('a'),P=o.plan.P,G=o.K.G,e=s.ex;let A=null;for(const i of P.hal)for(const k of P.hal)for(let q=0;q<40&&!A;q++){const f=q*.7,a=P.Z[i],b=P.Z[k],x=a.x+Math.cos(f)*a.r*.5,z=a.z+Math.sin(f)*a.r*.5,X=b.x-Math.cos(f)*b.r*.5,Z=b.z-Math.sin(f)*b.r*.5,d=Math.hypot(X-x,Z-z);if(d>11&&d<30&&G.vrij(x,z,X,Z,.5)&&P.g.every(g=>Math.hypot(g[0]-x,g[1]-z)>g[2]+1&&Math.hypot(g[0]-X,g[1]-Z)>g[2]+1)&&!G.spleet(x,z))A=[x,z,X,Z]}
   const kijk=l=>{e.lampAan=l;s.schrik=null;zet(A[0],A[1]);let m=0;for(const j of e.J)Object.assign(j,{x:A[2],z:A[3],h:Math.atan2(A[0]-A[2],A[1]-A[3]),op:0,moe:0,st:'ver',al:0,zl:null,tx:A[0],tz:A[1],pt:9,zw:-1,zie:false,zk:false,d:99});e.fz=3;s.vrede=0;st(8,()=>{sta();s.vrede=0;for(const j of e.J)m=Math.max(m,j.zie?1:0)});rust();return m};const aan=kijk(true),uit=kijk(false);e.lampAan=true;
   const mis=P.g.filter(([x,z,R])=>{let v=0;for(let a=0;a<12;a++){const X=x+Math.cos(a*.524)*(R+1),Z=z+Math.sin(a*.524)*(R+1);if(G.f(X,G.H(X,Z)+1.1,Z)<-.5)v++}return v<6}).length;const[x,z,R]=P.g[0];let bx=0,bz=0;for(let a=0;a<12;a++){const X=x+Math.cos(a*.524)*(R+1.1),Z=z+Math.sin(a*.524)*(R+1.1);if(G.f(X,G.H(X,Z)+1.1,Z)<-.6){bx=X;bz=Z}}zet(bx,bz);st(3,()=>{rust();sta()});let c=1;for(let i=0;i<40;i++){rust();naar(x,z,.7);__stap(N+=1000/30);c=Math.min(c,s.ov.cond)}sta();return{d:Math.hypot(A[0]-A[2],A[1]-A[3]),aan,uit,gaten:P.g.length,mis,cond:c,af:!!s.af,uitgeklommen:Math.hypot(s.x-x,s.z-z)>R*.8}}""")
  ok('lavabuis: met je lamp aan ziet hij je, met je lamp uit niet',r['aan']==1 and r['uit']==0,r);ok('  om elk gat kun je heen, erin vallen kost veel maar niet meteen je leven',r['gaten']>5 and r['mis']==0 and .3<r['cond']<.7 and not r['af'] and r['uitgeklommen'],r)
  # b: stilstaan zonder buit kost bijna niets, dragen en rennen wel, je krijgt twee waarschuwingen, en na de laatste is er nog tijd
  R_=[]
  for kg,ren in((0,0),(12,0),(12,1)):
   L(g,'abc',1,zaad=62,dwing={'gev':''});g.evaluate(HD);in_(g,'b')
   R_.append(g.evaluate("""([kg,ren])=>{const s=Veld.v,o=pl('b'),Z=o.plan.P.Z[0];MELD.length=0;s.kg=kg;o.kg0=0;o.kgl=kg;let t=0,w=[],R_=0,b=[0,o.barst.instanceMatrix.count];st(30*70,()=>{rust();if(ren){s.lucht_=1;const m=o.plan.P.Z.m['0|'+Z.b[0]],q=o.heen?[Z.x,Z.z]:m;if(Math.hypot(q[0]-s.x,q[1]-s.z)<1)o.heen=!o.heen;naar(...q);R_=Math.max(R_,Math.hypot(s.wx,s.wz))}else sta();t++;b[0]=Math.max(b[0],o.barst.count);if((o.zeg||0)>w.length)w.push(+(t/30).toFixed(1));if(o.val2){o.val2.x=s.x+9}return o.druk<1&&!s.af});const druk=o.druk;st(30*3,()=>{rust();sta();if(o.val2)o.val2.x=s.x+9});return{druk:+druk.toFixed(2),w,t:Math.round(t/30),scheuren:b,snel:+R_.toFixed(1),leeft:!s.af}}""",[kg,ren]))
  ok('harde wand: hoe meer je draagt en hoe harder je rent, hoe korter je hebt',R_[0]['druk']<.2 and R_[1]['druk']>.9 and R_[2]['t']<R_[1]['t']*.75 and R_[2]['druk']>=1,R_);ok('  je ziet de scheuren groeien, wordt op tijd gewaarschuwd en hebt daarna nog tijd',R_[2]['scheuren'][0]==R_[2]['scheuren'][1] and len(R_[2]['w'])==3 and R_[2]['w'][2]-R_[2]['w'][1]>5 and R_[2]['leeft'],R_[2])
  # c: in de schaduw koel je af tot het pijn doet, in de zon word je weer warm, en de zon ligt nooit te ver weg
  L(g,'abc',1,zaad=63,dwing={'gev':''});g.evaluate(HD);in_(g,'c');r=g.evaluate("""()=>{const s=Veld.v,o=pl('c'),P=o.plan.P,w=o.plan.warm,i=P.Z.findIndex((q,i)=>i&&!w.includes(i)&&i!==P.diep);const T=(n,k)=>{zet(P.Z[k].x,P.Z[k].z);for(let i=0;i<n*30&&!s.af;i++){rust();sta();s.o2=1;__stap(N+=1000/30)}return[+o.tk.toFixed(1),+s.ov.ti.toFixed(1),+s.ov.cond.toFixed(2)]};const a=T(10,i),b=T(12,i),c=T(8,0);let ver=0;for(let k=0;k<P.Z.length;k++){const v=Dieper.bereik(P,k);ver=Math.max(ver,Math.min(...w.map(q=>v[q])))}return{a,b,c,ver,warm:w.length,diep:w.includes(P.diep),af:!!s.af}}""")
  ok('vrieskloof: in de schaduw koel je af en gaat het pijn doen, in de zon word je weer warm',r['a'][1]<16 and r['a'][2]==1 and r['b'][1]<5 and r['b'][2]<.97 and r['c'][1]>18 and not r['af'],r);ok('  zonlicht is nooit ver, maar niet in de beste zaal',r['ver']<=2 and not r['diep'] and r['warm']>=4,r);g.context.close()
 if 'doel' in DEEL:
  g=bladzij(b,P,F);M="Smid.bekend().find(p=>p.wereld==='Mars')"
  # wat je in de werkplaats nodig hebt bepaalt wat het planscherm aanraadt, en daar land je dan ook bij
  STAND="""([ger,m,sch,n])=>{(0,eval)('('+%r+')')(ger);const S=Smid.s;for(const k in S.m)S.m[k]=0;Object.assign(S.m,m);S.sch={...S.sch,...sch};S.dpr=n;S.wil=[];const p=%s;return{raad:Tocht.raad(p),k:Dieper.wijze.keuzes(p).map(q=>[q.k,q.tekst,q.bij,q.dicht?1:0])}}"""%(GER,M)
  W={}
  for naam,a,raad,woord in(('niets',['',{},{},{}],'a','lier'),('lier af',['a',{'ijzer':40,'titaan':9},{},{'a':{'g':1,'n':1}}],'a','kristal'),('kristal binnen',['a',{'kristal':5,'titaan':9},{},{'a':{'g':1,'n':2}}],'b','ijzer'),('kernboor af',['ab',{'ijzer':99},{},{'a':{'g':1,'n':3},'b':{'g':1}}],'b','koolstof')):
   r=g.evaluate(STAND,a);W[naam]=r;q=next(x for x in r['k'] if x[0]==raad);ok(f'{naam}: het spel wijst naar {raad}, om {woord}',r['raad']==raad and woord in q[1].lower() and not q[3],r)
  # een hele reeks landingen: alles in huis, steeds de tip volgen. Elke landing een ander uitstapje dan de vorige
  r=g.evaluate("""([ger])=>{(0,eval)('('+%r+')')(ger);const S=Smid.s;S.ut.kernboor=1;for(const k of['ijzer','silicium','koolstof','titaan','kristal','zwavel','goud','ijs','zuurstof'])S.m[k]=9999;for(const k in Smid.SCHIP)S.sch[k]=5;S.dpr={a:{g:1,n:3},b:{g:1,n:2,o:1},c:{g:1,n:2}};const p=%s,o=[];for(let i=0;i<16;i++){const k=Tocht.raad(p),e=Dieper.vandaag(k);o.push([k,e.join('+')]);const b=S.dpr[k];b.n++;b.l=e.join();S.dpr.laatst=k}return o}"""%(GER,M),['abc']);ok('zestien landingen met alles in huis: nooit twee keer hetzelfde achter elkaar, alle plekken komen langs',all(x!=y for x,y in zip(r,r[1:])) and {x[0] for x in r}==set('abc'),r)
  ok('  en er is meestal een rijke ader om voor te gaan',sum('rijk' in x[1] for x in r)>=8,sum('rijk' in x[1] for x in r))
  LA="([ger,n,keus,dpr])=>{(0,eval)('('+%r+')')(ger);Smid.s.dpr=dpr;Dieper.dwing=null;Wereldplek.dwing=null;Smid.s.wld={Mars:{n,z:[['post',20,30],['meter',-30,10],['paal',10,-35]]}}}"%GER
  V={}
  for k in 'abc':
   for n in(5,6):
    g.evaluate(LA,['abc',n,k,{x:{'g':1,'n':2,'o':1} for x in 'abc'}]);land(g,'p:Mars',12,k,70+n,'snuffel');r=g.evaluate("k=>{const s=Veld.v,o=s.dp.l.find(o=>o.k===k);return{keus:s.keus,d:Math.round(Math.hypot(o.x,o.z)),and:s.dp.l.map(o=>Math.round(Math.hypot(o.x,o.z))),kijk:+Math.cos(Math.atan2(o.x-s.x,o.z-s.z)-s.yaw).toFixed(2),doel:Tocht.doelNu(s),regel:Tocht.regel(s),oud:s.oudwerk.length,nr:s.vast.nr,licht:!!o.q.straal}}",k);V.setdefault(k,[]).append(r['nr']);ok(f'{k} gekozen: je landt in de buurt en hebt hem voor je',r['keus']==k and r['d']<62 and r['kijk']>.5 and r['licht'] and not r['oud'],r)
  ok('  twee landingen achter elkaar naar dezelfde plek beginnen aan een andere kant',all(x[0]!=x[1] for x in V.values()),V)
  # iets uit de diepte halen is het doel. Het telt pas als je levend thuis bent
  for af,wil in(('dood',0),('goed',1)):
   g.evaluate(LA,['abc',5,'a',{'a':{'g':1,'n':0}}]);g.evaluate("()=>{Smid.s.ger={};Smid.s.onderz={};Smid.s.rel={Moon:1}}");land(g,'p:Mars',12,'a',81,'snuffel');g.evaluate(HD);in_(g,'a')
   r=g.evaluate("""af=>{const s=Veld.v,q=s.dk.find(q=>q.diep);q.weg=true;st(5,()=>{rust();sta()});const binnen=!!s.opd.klaar,Z=pl('a').plan.P.Z[0];zet(Z.x,Z.z);st(5,()=>{rust();sta()});duw();st(40,()=>{rust();sta()});return{binnen,buiten:!s.tun,klaar:s.opd.klaar,mee:s.diepMee,zin:Tocht.gedaan(s)}}""",af);g.evaluate("k=>{Veld.einde(k==='goed')}",af);q=g.evaluate("()=>[+!!Smid.s.ger?.hoos,+Smid.s.onderz?.Mars||0]");ok(f'buit uit de diepte, {af}: het doel is gehaald'+(' en het stoffilter is van jou' if wil else ', maar thuis heb je niets'),r['buiten'] and r['klaar'] and not r['binnen'] and q==[wil,wil],[r,q])
  # zonder gereedschap raap je de spullen ervoor bij elkaar: er ligt genoeg, en het doel gaat vanzelf af
  g.evaluate(LA,['',5,'a',{}]);g.evaluate("()=>{for(const k in Smid.s.m)Smid.s.m[k]=0}");land(g,'p:Mars',12,'a',82);g.evaluate(HD);r=g.evaluate("""()=>{const s=Veld.v,d=Dieper.wijze.past(s),z=Tocht.doelNu(s);st(5,()=>{rust();sta()});const eerst=!!s.opd.klaar;for(const k in d.m)Veld.pak({[Mineralen.voor(s.p,k)]:d.m[k]});st(5,()=>{rust();sta()});return{z,m:d.m,eerst,klaar:s.opd.klaar,plan:Uitrusting.plan('lier'),wil:Smid.s.wil}}""");ok('zonder lier: de spullen zoeken, en de werkplaats weet het al',r['klaar'] and not r['eerst'] and r['plan'] and 'ut:lier' in r['wil'] and 'ijzer' in r['m'],r)
  # oude spelstanden: de poort is weg, wat je eruit had blijft. En rare waarden breken niets
  for drd,rel,dpr in(('{Mars:5}',0,"'kapot'"),('{Mars:7}',1,'[3]'),("'x'",1,"{a:7,b:{n:'z',l:4}}")):
   g.evaluate("([d,r,p])=>{const S=Smid.s;S.drd=(0,eval)('('+d+')');S.rel={Moon:1,Mercury:1,bennu:1};if(r)S.rel.Mars=1;S.ut={radar:1,klok:1};S.plan={gloei:1};S.sch={...S.sch,warm:3};S.dpr=(0,eval)('('+p+')');S.wil=[]}",[drd,rel,dpr]);o=g.evaluate("JSON.stringify([Smid.s.drd,Smid.s.rel,Smid.s.ut,Smid.s.sch.warm])");land(g,'p:Mars',30,'expeditie',9,'snuffel')
   r=g.evaluate("()=>{const s=Veld.v;return{o:JSON.stringify([Smid.s.drd,Smid.s.rel,Smid.s.ut,Smid.s.sch.warm]),open:s.dp.l.map(o=>o.open),toon:!!s.sg,kring:!!s.kring}}");ok(f'oud spel {drd}: alles blijft heel, en wie al een warm pak heeft kan de kloof in',r['o']==o and r['open']==[False,False,True] and r['toon']==(not rel) and not r['kring'],r)
  # de andere werelden houden hun eigen opdrachten
  r=g.evaluate("""()=>{const p=n=>Smid.bekend().find(p=>p.wereld===n),l=n=>[...new Set([...Array(12)].map((_,v)=>Tocht.opdracht(p(n),v)))].sort().join();return['Europa','Moon','Io','Titan'].map(n=>[n,!!Tocht.wijze(p(n)),l(n)])}""");ok('andere werelden houden hun vijf opdrachten',all(not x[1] and x[2].count(',')==4 for x in r),r)
  for w in('m:Europa','m:Io'):
   land(g,w,9,'ontdek',7);r=g.evaluate("()=>{const s=Veld.v;return[s.tocht,s.opd.w,!!s.W,!!s.dp]}");ok(f'{w} speelt als eerst',r[0]=='ontdek' and r[1] in('foto','meten','halen','redden','zetten') and r[2] and not r[3],r)
  g.context.close()
 if 'maat' in DEEL:
  g=bladzij(b,P,F)
  for ger in('','abc'):
   for nr in(0,2):
    t=L(g,ger,nr);g.evaluate(HD);r=g.evaluate("""()=>{const s=Veld.v,o=[];for(const q of s.dp.l)for(const d of[5,14,40])for(let i=0;i<4;i++){const a=q.k==='a'?0:q.h;zet(q.x+Math.sin(a)*d,q.z+Math.cos(a)*d);let f=0;st(5,()=>{sta();window.__teken=++f===5;rust();s.yaw=i*1.571+a+Math.PI});o.push([...__info,q.k,d,i])}o.sort((a,b)=>b[0]-a[0]);return[o[0],Math.max(...o.map(q=>q[1])),s.kwal]}""");ok(f'gereedschap "{ger}", plek {nr}: hooguit 165.000 driehoeken en 160 tekenopdrachten',r[0][0]<=165000 and r[1]<=160,[r,'laden',round(t,1)])
  L(g,'abc',1,dwing={'n':1});print('     buit [stuks, kg]',g.evaluate("()=>{const f=l=>{const m=l.filter(q=>q.m&&!q.weg);return[m.length,m.reduce((a,q)=>a+q.n,0),+m.reduce((a,q)=>a+q.n*Mineralen.kg(q.m),0).toFixed(1)]},s=Veld.v;return{buiten:f(s.dk),...Object.fromEntries(s.dp.l.map(o=>[o.k,f(o.K.dk)])),rugzak:s.max}}"),flush=True)
  for k in 'abc':
   L(g,'abc',1,dwing={'gev':{'a':'instort','b':'zwak','c':'instort'}[k]});g.evaluate(HD);n=g.evaluate("()=>{let n=0;Veld.v.S.traverse(o=>{if(o.isLight)n++});return n}");in_(g,k);r=g.evaluate("""k=>{const s=Veld.v,P=pl(k).plan.P,o=[];if(pl(k).puin)pl(k).puin.visible=true;pl(k).druk=.95;P.Z.forEach(q=>{for(let i=0;i<4;i++){zet(q.x,q.z);let f=0;st(4,()=>{sta();window.__teken=++f===4;rust();s.yaw=i*1.571});o.push([...__info])}});return[Math.max(...o.map(q=>q[0])),Math.max(...o.map(q=>q[1]))]}""",k);ok(f'binnen in {k}',r[0]<=165000 and r[1]<=160,[r,n])
  g.context.close()
 if 'vertaal' in DEEL:
  # niets mag pas onderweg vertaald worden, en er komt geen lamp bij of af in de telling (Lampen.vast)
  g=bladzij(b,P,F);g.evaluate("()=>{window.__l=[];const p=WebGL2RenderingContext.prototype,o=p.linkProgram;p.linkProgram=function(q){const t=(this.getAttachedShaders(q)||[]).map(s=>this.getShaderSource(s)||'').join('');__l.push([(t.match(/#define SHADER_NAME (.*)/)||[])[1]||'?',...new Set([...t.matchAll(/#define (USE_\\w+|NUM_\\w+ \\d+|FLAT_SHADED|DOUBLE_SIDED)/g)].map(e=>e[1]))].join(' ').slice(0,400));return o.call(this,q)}}")
  for k,gev in(('a','instort'),('b','jager'),('c','instort')):
   L(g,'abc',1,dwing={'gev':gev});g.evaluate(HD);g.evaluate("()=>{window.__teken=1;st(10,()=>{rust();sta()});window.__n=__l.length;window.__ms=0;const o=__stap;window.__stap=n=>{const t=performance.now();o(n);window.__ms=Math.max(__ms,performance.now()-t)}}");w=in_(g,k)
   r=g.evaluate("""k=>{const s=Veld.v,o=pl(k),P=o.plan.P;const buiten=__l.length-__n,pts=[];s.S.traverse(o=>{if(o.isPoints&&o.visible){let p=o,z=1;while(p=p.parent)z=z&&p.visible;if(z)pts.push([o.material.color.getHexString(),o.material.size,o.geometry.attributes.position.count,!!o.material.map])}});lp(pt(P,Dieper.pad(P,0,P.diep)),1.4);const D=s.dk.find(q=>q.diep);D.weg=true;D.g.visible=false;zet(P.Z[P.diep].x,P.Z[P.diep].z);st(200,()=>{rust();sta();s.yaw+=.05;return o.val!==0});st(60,()=>{rust();sta();s.yaw+=.1});return{buiten,pts,laat:__l.slice(__n),ms:Math.round(__ms),dicht:o.val===0}}""",k);ok(f'{k} {gev}: binnen wordt niets meer vertaald',w and not r['laat'],r)
  g.context.close()
 if 'bot' in DEEL:
  N=int(os.environ.get('BOTS','8'));g=bladzij(b,P,F);R={}
  for i in range(N):
   for soort in('voorzichtig','roekeloos'):
    for k in(os.environ.get('PLEKKEN') or 'abc'):
     g.evaluate("([k,n])=>{Smid.s.dpr={[k]:{g:1,n,l:'',o:1}}}",[k,i%7]);g.evaluate("k=>{const S=Smid.s;S.ut={lier:1,kernboor:1};S.sch={...S.sch,warm:2,ruim:1}}",k);g.evaluate("([nr,d])=>{Wereldplek.dwing={nr,dag:0};Dieper.dwing=JSON.parse(d)}",[i%4,os.environ.get("DWING","null")]);land(g,'p:Mars',12,'verzamel',500+i*13,'snuffel' if os.environ.get('JAGER')!='0' else None);g.evaluate(HD);g.evaluate("Expeditie.gepakt=()=>true;0")
     g.evaluate("""k=>{const s=Veld.v,o=pl(k),[x,z]=voorq(o);zet(x,z,Math.atan2(o.x-x,o.z-z));s.o2=Math.max(.1,1-Math.hypot(x,z)/3.6/s.duur);st(4,()=>{rust();sta()});s.vrede=0;for(const j of s.ex.J||[])j.op=j.moe=0;duw()}""",k);g.wait_for_timeout(1100)
     r=g.evaluate(BOT,[k,soort]);R.setdefault((k,soort),[]).append(r);print(i,k,soort,json.dumps(r),flush=True)
  gem=lambda l,k:sum(r[k] for r in l)/max(1,len(l))
  for(k,s),l in sorted(R.items()):print(f"{k} {s}: {sum(r['leeft'] for r in l)} van {len(l)} levend, stil {gem(l,'stil'):.0f} (meest {max(r['stil'] for r in l):.0f}), duur {gem(l,'t'):.0f} tellen, {gem([r for r in l if r['leeft']],'kg'):.1f} kg",flush=True)
  g.context.close()
 if 'beeld' in DEEL:
  # MAAT=667x375 en TAAL=en voor een kleine telefoon en het Engels
  w,h=map(int,os.environ.get('MAAT','844x390').split('x'));en=os.environ.get('TAAL')=='en';V=('en-' if en else '')+(f'{w}-' if w!=844 else '')
  for naam,ger in(('dicht',''),('open','abc')):
   g=bladzij(b,P,F,w,h,taal='en-GB' if en else 'nl-NL')
   def foto(n):g.screenshot(path=f'{U}/{V}{n}.jpg',quality=80,type='jpeg')
   # het planscherm: wat kun je kiezen
   g.evaluate("([ger,n])=>{(0,eval)('('+%r+')')(ger);const S=Smid.s;S.vl=9;S.op1=0;S.bh=1;S.bas=2;S.les2=2;S.tk=300;for(const k in S.m)S.m[k]=ger?40:0;S.dpr=ger?{a:{g:1,n:5},b:{g:1,n:4},c:{g:1,n:3},laatst:'a'}:{};__sterren.App.naarBasis()}"%GER,[ger,0]);g.wait_for_function("!document.getElementById('basis').hidden&&laad.hidden",timeout=90000);g.wait_for_timeout(1500);g.evaluate("while(!bkaart.hidden)document.querySelector('#bkaart button').click();Basis.paneel('pad');Plan.kies('Mars')");g.wait_for_timeout(1500);foto(f'plan-{naam}');r=g.evaluate("()=>{const l=[...document.querySelectorAll('#bplan .tks button')].map(b=>({r:Scherm.vak(b),over:[b,...b.children].some(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'),t:b.innerText}));return l.map(q=>[Math.round(q.r.width),Math.round(q.r.height),q.over,q.t])}");ok(f'planscherm {naam}: drie plekken, niets afgekapt',len(r)==3 and all(x[1]>=44 and not x[2] for x in r),r)
   g.evaluate("Plan.dicht?.()")
   L(g,ger,0,'ontdek');g.evaluate(HD);g.evaluate("()=>{window.__teken=1;st(8,()=>{rust();sta()})}");foto(naam+'-landing')
   for k in 'abc':
    for m in(20 if k!='c' else 30,11):
     g.evaluate("([k,m])=>{const o=pl(k),a=o.h+(m>20?0:.35),x=o.x+Math.sin(a)*m,z=o.z+Math.cos(a)*m;zet(x,z,Math.atan2(o.x-x,o.z-z));Veld.v.pit=.05;st(20,()=>{rust();sta()})}",[k,m]);g.wait_for_timeout(200);foto(f'{naam}-{k}-{"ver" if m>11 else 11}')
    if ger:
     print(k,'binnen',in_(g,k));g.evaluate("()=>st(20,()=>{rust();sta()})");foto(f'binnen-{k}-1ingang')
     kijk="""([k,i,j,f,lamp])=>{const s=Veld.v,o=pl(k),P=o.plan.P,l=Dieper.pad(P,0,P.diep),a=i<0?P.diep:l[Math.min(i,l.length-1)],Z=P.Z[a],m=P.Z.m[a+'|'+(j<0?l[l.indexOf(a)-1]:l[l.indexOf(a)+1])]||P.Z.m[a+'|'+Z.b[0]],h=Math.atan2(m[0]-Z.x,m[1]-Z.z)+(j<0?Math.PI:0);zet(Z.x-Math.sin(h)*Z.r*f,Z.z-Math.cos(h)*Z.r*f,h);if(o.druk!=null&&k==='b')o.druk=lamp;else s.ex.lampAan=!!lamp;s.pit=.12;st(24,()=>{rust();sta();s.ov.ti=o.tk=15})}"""
     for n,a in(('2midden',[1,1,.5,1]),('3midden',[2,1,.3,1]),('4diep',[-1,-1,.6,1 if k!='b' else .5]),*([('5donker',[1,1,.5,0])] if k=='a' else [('5erg',[1,1,.4,.93])] if k=='b' else [])):
      if k=='b' and n<'4':a=[*a[:3],.1]
      g.evaluate(kijk,[k,*a]);foto(f'binnen-{k}-{n}')
     g.evaluate("k=>{const o=pl(k);o.druk=0;o.eind=null;Veld.v.ex.lampAan=true;const Z=o.plan.P.Z[0];zet(Z.x,Z.z);st(5,()=>{rust();sta()});duw();st(6,()=>{rust();sta()})}",k)
   g.context.close()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(**CH);main(b);b.close()
finally:srv.kill();shutil.rmtree(K,ignore_errors=True)
print('FOUT',F) if F else print('alles goed');sys.exit(1 if F else 0)
