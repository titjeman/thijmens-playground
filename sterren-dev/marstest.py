# Mars: elke landing een ander gebied uit een willekeurig getal (marsland.js) met vier plekken, een verdwenen missie en gevaar (draad.js). python3 marstest.py [app] [uitmap] [deel,deel]
# delen: zaad (zelfde getal geeft hetzelfde gebied, echt toeval geeft nooit twee keer hetzelfde) plek (een bot loopt op echte snelheid naar elke plek, pakt wat er ligt en loopt weer weg)
#        reis (van de lander naar de goede plek en terug, te voet) gevaar (rotsen, inslagen, storm en jager) jacht (waar je veilig bent) ronde (twaalf missies, gegrepen, oude opslag) eerst (het lied ligt achter de oude poort) vertaal (niets wordt tijdens de tocht vertaald) beeld
import sys,json,os
from playwright.sync_api import sync_playwright
from schuilhulp import *
D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/mars';os.makedirs(U,exist_ok=True);DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else 'zaad plek reis gevaar jacht ronde eerst wens vertaal'.split()
K,P,srv=begin(D,'mt',bool({'beeld','vertaal'}&set(DEEL)));F=[];ZD=[int(x) for x in os.environ['ZD'].split(',')] if 'ZD' in os.environ else None
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x if x!='' else '',flush=True)
 if not v:F.append(n)
# loop(x,z): zoals een speler: erheen kijken en lopen, en zit je vast, dan even schuin eromheen. Geeft het aantal tellen, of -1
HM="""()=>{const s=Veld.v,d=s.dr;window.rust=()=>{s.vrede=9;if(s.ex){s.ex.v0=1e9;s.ex.fz=0;for(const j of s.ex.J||[]){j.op=99;if(j.st==='jaagt')j.st='ver'}}s.schrik=null};
window.loop=(x,z,dicht=.7,max=120,stop)=>{let t=0,ox=s.x,oz=s.z,vast=0,vr=0,k=1;st(max*30,()=>{rust();t++;if(stop?.())return false;const a=Math.hypot(x-s.x,z-s.z);if(a<dicht)return false;if(t%24===0){if(Math.hypot(s.x-ox,s.z-oz)<.7){vast=40;k=-k;vr=Math.atan2(x-s.x,z-s.z)+k*(1+Math.random())}ox=s.x;oz=s.z}if(vast-->0){s.houd=true;s.yaw=vr;s.jx=0;s.jy=1;if(s.op&&t%20===0)document.getElementById('vspringt')?.click()}else naar(x,z)});const af=Math.hypot(x-s.x,z-s.z);sta();return af<dicht+.3||stop?.()?+(t/30).toFixed(1):-1};
window.erin=p=>{const[x,z]=Draad.plek(p,0,p.R+5);zet(x,z,Math.atan2(p.x-x,p.z-z));st(3,()=>{rust();sta()});let t=0;if(p.k==='poort')st(200,()=>{t++;rust();sta();if(p.deur>=1)return false;if(Math.hypot(s.x-p.x,s.z-p.z)>15)naar(...Draad.plek(p,0,14))});const b=p.buit,q=loop(b.x,b.z,(b.ver||1.6)*.75,40);if(q<0)return['niet bij',p.k,+s.x.toFixed(1),+s.z.toFixed(1),b.x,b.z];st(3,()=>{rust();sta()});return q};
window.pak=p=>{const k=document.getElementById('vdoe'),t=k.hidden?'':k.textContent;k.click();const kk=document.getElementById('vkaart'),kaart=kk.hidden?'':kk.innerText;st(8,()=>{rust();sta()});return{t,kaart,leeg:!!p.leeg,gev:d.laatst}}}"""
def L(g,z,soort='ontdek',n=None,rel=('Moon','Mars')):
 g.evaluate("([z,n,rel])=>{Wereldplek.dwing={nr:z%4,dag:z%4};Marsland.dwing=z;if(n!=null)Smid.s.drd={n};Smid.s.rel=Object.fromEntries(rel.map(k=>[k,1]))}",[z,n,list(rel)]);land(g,'p:Mars',9,soort,7,'snuffel');g.evaluate(HM)
weg="k=>{Veld.einde(k==='goed',k==='op')}"
VAST="()=>{const s=Veld.v,m=s.vast.ml;return{geb:m.geb,plek:m.plek.map(q=>[q[0],+q[1].toFixed(2),+q[2].toFixed(2),q[4]]),doel:m.doel,H:[[30,40],[-80,20],[120,-90]].map(q=>+s.H(...q).toFixed(3)),yaw:+s.vast.yaw.toFixed(3)}}"
def main(b):
 if 'zaad' in DEEL:
  g=bladzij(b,P,F);L(g,77);a=g.evaluate(VAST);L(g,78);c=g.evaluate(VAST);L(g,77);e=g.evaluate(VAST);ok('hetzelfde getal geeft precies hetzelfde gebied',a==e,[a,e]);ok('een ander getal geeft een ander gebied',a['plek']!=c['plek'] and a['H']!=c['H'],c)
  r=g.evaluate("""()=>{Marsland.dwing=Wereldplek.dwing=null;Smid.s.drd={n:3};const R=[];for(let i=0;i<300;i++){const m=Marsland.kies({});R.push([m.geb,m.soort[m.doel],m.soort.join(),m.gev[m.doel],m.ver[m.doel],m.zaad])}return R}""")
  ok('echt toeval: nooit twee keer achter elkaar hetzelfde gebied of dezelfde plek',all(x[0]!=y[0] and x[1]!=y[1] for x,y in zip(r,r[1:])),r[:4]);ok('alle zes gebieden, zes plekken, vier gevaren en vier afstanden komen langs',[len({x[i] for x in r}) for i in (0,1,3,4)]==[6,6,4,4],[len({x[i] for x in r}) for i in (0,1,2,3,4)]);ok('elk getal is anders',len({x[5] for x in r})==300)
  q=g.evaluate("""()=>{const V=new Set;for(let z=0;z<400;z++){const m=Marsland.lees(z*7919,false);if(new Set(m.soort).size!==4||!m.soort[m.doel])return'fout '+z;const e=Marsland.lees(z*7919,true);if(e.soort[e.doel]!=='poort'||e.ver[e.doel]!==1||new Set(e.soort).size!==4||new Set(e.ver).size!==4)return'eerst '+z;V.add(m.geb+m.soort+m.doel)}return V.size}""");ok('vier verschillende plekken, de eerste keer altijd de poort',isinstance(q,int) and q>300,q);g.context.close()
 if 'plek' in DEEL:
  g=bladzij(b,P,F)
  for z in ZD or range(10,18):
   L(g,z,n=z%12);i=g.evaluate("""()=>{const s=Veld.v,d=s.dr;return{geb:s.vast.ml.geb,af:d.l.map(p=>Math.round(Math.hypot(p.x,p.z))),l:d.l.map(p=>p.k),uit:Math.min(...d.l.flatMap((p,i)=>d.l.slice(i+1).map(q=>Math.hypot(p.x-q.x,p.z-q.z)-p.R-q.R))),rand:Math.max(...d.l.map(p=>Math.hypot(p.x,p.z)+p.R))<s.rand-5,gat:s.schuil.l.mis||0,mis:s.dk.filter(q=>!q.weg&&!q.dr&&q.s!=='wezen'&&q.id!=='schuil'/* het hol in de kloof hoort er */&&!d.l.some(p=>p.buit===q)&&d.l.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<p.R*.7)).map(q=>[q.s,q.id||q.m])}}""");ok(f'{z} {i["geb"]}: vier plekken, los van elkaar, binnen de rand, niets anders erin',len(set(i['l']))==4 and min(i['af'])>45 and i['uit']>5 and i['rand'] and not i['mis'],i)
   for k in range(4):
    r=g.evaluate("""i=>{const s=Veld.v,d=s.dr,p=d.l[i];const t=erin(p);if(typeof t!=='number')return{t,k:p.k};const r=pak(p);d.gv=null;d.val.forEach(q=>{q.t=-1;q.uit=0});if(s.ex)s.ex.storm=null;const[x,z]=Draad.plek(p,0,p.R+4);return{k:p.k,t,uit:loop(x,z,3,40),...r,draagt:!!s.zwaar||!!s.ex.accu,tas:Object.keys(s.tas).length,v:s.marsvondst??null,doel:p===d.doel,zakVol:s.kg>=s.max}}""",k);ok(f'  {r["k"]}: erin, pakken, eruit, niets op je rug',not isinstance(r['t'],list) and r['leeg'] and r['uit']>0 and not r['draagt'] and (not r['doel'] or r['v']==z%12),r)
  g.context.close()
 if 'reis' in DEEL:
  g=bladzij(b,P,F);T=[]
  for z in ZD or range(40,46):
   L(g,z,n=z%12);r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,p=d.doel,m=Draad.plek(p,0,p.R+6),van=Math.round(Math.hypot(p.x,p.z));let w=null;const heen=loop(m[0],m[1],2.5,100,()=>{if(d.weet&&w==null)w=Math.round(Math.hypot(s.x-p.x,s.z-p.z))});const t=erin(p);if(typeof t!=='number')return{t,van,heen};const k=pak(p);let n=0,laag=1;const o=Draad.plek(p,0,p.R+5);d.gv&&(window.zon=0);loop(o[0],o[1],1.5,40);const terug=loop(0,6,7,110);return{geb:s.vast.ml.geb,k:p.k,van,heen,weet:w,in:t,gev:d.laatst,terug,raak:d.raak||0,leeg:p.leeg,lucht:s.duur}}""");ok(f'{z}: te voet heen en terug, binnen je lucht',r.get('terug',-1)>0 and r['heen']>0 and r['heen']+r['in']*2+r['terug']<r['lucht'],r);T.append(r)
  ok('de brokstukken verraden hem als je aankomt',sum(1 for r in T if r.get('weet'))>=len(T)-1,[r.get('weet') for r in T]);g.context.close()
 if 'wens' in DEEL: # wat Thijmen vroeg na zijn eerste rondes (2 januari 2027)
  g=bladzij(b,P,F);L(g,92,n=3);r=g.evaluate("""()=>{const s=Veld.v,v=(jx,jy)=>{s.lucht_=1;s.moe=false;s.vol=0;let m=0,g=s.yaw;const[x,z]=[...Array(60).keys()].map(i=>[Math.sin(i*2.4)*(20+i),Math.cos(i*2.4)*(20+i)]).find(([x,z])=>!s.blok.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+12))||[20,20];zet(x,z,0);g=0;st(45,()=>{rust();s.houd=true;s.yaw=g;s.jx=jx;s.jy=jy;m=Math.max(m,Math.hypot(s.wx,s.wz))});sta();return+m.toFixed(2)};return{voor:v(0,1),achter:v(0,-1),opzij:v(1,0),taak:vtaak.hidden||!vtaak.innerText.trim(),tekst:veld.innerText}}""")
  ok('achteruit en opzij ren je even hard als vooruit',r['achter']>r['voor']*.93 and r['opzij']>r['voor']*.93,[r['voor'],r['achter'],r['opzij']]);ok('geen opdracht in beeld',r['taak'] and not any(w in r['tekst'].lower() for w in('verdwenen missie','verborgen missie','oude poort')),r['tekst'][:120])
  q=g.evaluate("[Marsland.natuur(Veld.v.vast.ml).length,Object.keys(Marsland.GEB).every(k=>Marsland.natuur({geb:k}).length>3&&Marsland.tapijt({geb:k}))]");ok('elk gebied heeft zijn eigen natuur',q[0]>3 and q[1],q)
  # een spin in de verte: eerst een grijze knop met hoeveel meter nog, dichtbij de gewone knop, en na het scannen een vinkje. Ook als hij je alleen nog verkent
  g.evaluate("z=>{Marsland.dwing=z}",43);land(g,wie='klemspin');g.evaluate(HM);r=g.evaluate("""()=>{const s=Veld.v,e=s.ex,j=e.J[0],uit={};delete(Smid.s.dbk||{}).klemspin;let P=null;for(let i=0;i<90&&!P;i++){const a=i*2.4,x=Math.sin(a)*(25+i),z=Math.cos(a)*(25+i);zet(x,z,a);j.g.visible=true;j.diep=0;j.x=x+Math.sin(a)*25;j.z=z+Math.cos(a)*25;if(Dierboek.zicht(s,['klemspin',j.x,s.H(j.x,j.z),j.z,.7,2])&&!s.blok.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]+2))P=[x,z,a]}if(!P)return'geen plek';
   const kijk=d=>{e.fz=1;for(let i=0;i<30;i++){s.x=P[0];s.z=P[1];s.y=s.H(P[0],P[1]);s.yaw=s.draai=P[2];s.schrik=null;j.st='ver';j.diep=0;j.g.visible=true;j.x=P[0]+Math.sin(P[2])*d;j.z=P[1]+Math.cos(P[2])*d;s.cam.updateMatrixWorld();__stap(N+=1000/30);j.g.visible=true;j.x=P[0]+Math.sin(P[2])*d;j.z=P[1]+Math.cos(P[2])*d;Dierboek.tik(s,.1)}const b=document.getElementById('dbk');return[!b||b.hidden,b?.classList.contains('wenk'),b?.lastChild.textContent]};
   uit.ver=kijk(25);uit.dicht=kijk(14);Smid.s.dbk={...Smid.s.dbk,klemspin:1};uit.ken=kijk(14);return uit}""");ok('spin: ver weg een grijze knop, dichtbij scannen, bekend een vinkje',isinstance(r,dict) and r['ver'][0]==False and r['ver'][1] and r['ver'][2].endswith(' m') and r['dicht']==[False,False,''] and r['ken'][:2]==[False,True] and r['ken'][2]=='✓',r)
  # lopend van de basis vertrokken, missie klaar: je komt terug in het overzicht van je basis, niet in het rondlopen
  g.evaluate("()=>{Smid.s.les2=9;Smid.s.les4=0;Veld.einde(true);__sterren.App.basis()}");g.wait_for_function("!document.getElementById('basis').hidden&&!!Basis.sc&&laad.hidden",timeout=90000);g.evaluate("Basis.stap(true)");g.wait_for_timeout(500);was=g.evaluate("BasisLoop.aan")
  L(g,93,n=3);g.evaluate("Veld.einde(true)");g.wait_for_function("!vuit.hidden&&!!document.querySelector('#vuit [data-u=basis]')",timeout=60000);g.evaluate("document.querySelector('#vuit [data-u=basis]').click()");g.wait_for_function("!document.getElementById('basis').hidden&&veld.hidden&&laad.hidden",timeout=90000);g.wait_for_timeout(1500)
  ok('na de missie het overzicht van je basis',was and not g.evaluate("BasisLoop.aan||document.getElementById('basis').classList.contains('loop')"),[was]);g.screenshot(path=U+'/thuis.png');g.context.close()
 if 'gevaar' in DEEL:
  g=bladzij(b,P,F);L(g,91,n=4)
  for k,stil in(('rots',0),('rots',1),('inslag',0),('inslag',1)):
   r=g.evaluate("""([k,stil])=>{const s=Veld.v,d=s.dr,p=d.l.find(q=>q.k!=='poort');d.raak=0;const[x,z]=Draad.plek(p,0,p.R+3);zet(x,z);p.gev=k;d.gv=null;let laag=1,val=0,merk=0;const m0=MELD.length;Draad.mis(s,d,p,1);const n0=d.vn;let h=0;const oud=leef;window.leef=()=>{s.o2=1;s.ov.cond=1;s.ov.lek=0;s.ov.weer=1e9};s.ov.heel=1;st(900,()=>{rust();if(stil)sta();else{h+=.02;const a=Math.hypot(s.x-p.x,s.z-p.z);naar(p.x+Math.sin(h)*(p.R+6),p.z+Math.cos(h)*(p.R+6))}laag=Math.min(laag,s.ov.heel);merk=Math.max(merk,d.val.filter(q=>q.t>0).length);return!!d.gv});const t=d.gv?-1:1;window.leef=oud;return{vielen:d.vn-n0,raak:d.raak,laag:+laag.toFixed(2),merk,klaar:t,meld:MELD.slice(m0)}}""",[k,stil]);ok(f'{k}, {"stilstaan" if stil else "rennen"}: er valt van alles, soms raak, nooit meteen dood, en het houdt op',r['vielen']>=8 and r['raak']<=r['vielen']*.55 and r['laag']>0 and r['klaar']==1 and r['meld'],r)
  r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,p=d.l.find(q=>q.k!=='poort');s.ex.storm=null;d.gv=null;p.gev='storm';Draad.mis(s,d,p,1);const a=!!s.ex.storm&&s.ex.storm.t;st(330,()=>{rust();sta()});return[a,!!s.ex.storm?.f]}""");ok('storm: eerst een waarschuwing, dan is hij er',r[0]>=6 and r[1],r)
  L(g,92,n=4);r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,p=d.l.find(q=>q.k!=='poort');p.gev='jager';const v=s.ex.v0,J=s.ex.J?.length;Draad.mis(s,d,p,1);return{J,voor:v,na:s.ex.v0-s.ex.k,laatst:d.laatst}}""");ok('jager: hij wordt wakker',(r['J'] and r['na']<6) or r['laatst']!='jager',r)
  r=g.evaluate("""()=>{const s=Veld.v,d=s.dr;zet(0,8);d.gv={k:'inslag',p:d.l[0],f:1,t:0,w:0,duur:9};const n=d.vn;st(200,()=>{rust();sta()});return d.vn-n}""");ok('bij je lander ben je veilig',r==0,r);g.context.close()
 if 'jacht' in DEEL:
  g=bladzij(b,P,F);Z=g.evaluate("k=>{const o={};for(let z=200;z<260;z++){const m=Marsland.lees(z,false);for(const q of m.soort)o[q]??=z}return o}",0)
  L(g,Z['poort']);r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,p=d.poort,e=s.ex;erin(p);zet(...Draad.plek(p,0,-3.6));const[x,z]=Draad.plek(p,3,20);jz(x,z,Math.atan2(p.x-x,p.z-z));for(const j of e.J)j.op=0;let m=99,k=0;st(30*35,s=>{sta();for(const j of e.J){const a=j.x-p.x,c=j.z-p.z;m=Math.min(m,a*p.q+c*p.c);if(j.st==='jaagt')k++}return!s.schrik&&!s.af});return{diepst:+m.toFixed(1),jaagt:k/30,gegrepen:!!s.schrik||!!s.af}}""");ok('binnen de poort kan een jager niet bij je',not r['gegrepen'] and r['diepst']>-.3 and r['jaagt']>1,r)
  L(g,Z['kloof']);r=g.evaluate("""()=>{const s=Veld.v,d=s.dr,p=d.l.find(q=>q.k==='kloof'),h=s.schuil.l.find(q=>q.vast);erin(p);pak(p);d.gv=null;/* eerst pakken wat er ligt, daarna verstoppen */zet(...Draad.plek(p,.3,-3));st(4,()=>rust());const w=loop(...Draad.plek(p,.2,-3.3),.5,10);st(3,()=>{rust();sta()});const bij=s.bij===h.dk;document.getElementById('vdoe').click();const[x,z]=Draad.plek(p,0,40);jz(x,z,Math.atan2(p.x-x,p.z-z));st(30*25,s=>{sta();return!s.schrik&&!s.af});return{w,bij,in_:s.schuil.in===h,gegrepen:!!s.schrik||!!s.af}}""");ok('in het hol achter in de kloof zit je goed',r['bij'] and r['in_'] and not r['gegrepen'],r);g.context.close()
 if 'ronde' in DEEL:
  g=bladzij(b,P,F);PAK="()=>{const d=Veld.v.dr,t=erin(d.doel);return typeof t==='number'?pak(d.doel):{t}}";DRD=lambda:g.evaluate("()=>({...Smid.s.drd})")
  L(g,120,n=0);r=g.evaluate(PAK);ok('de eerste missie',r.get('leeg') and 'Mars 3' in r['kaart'],r);g.evaluate(weg,'dood');ok('gegrepen: je houdt hem niet',not DRD().get('n'),DRD())
  L(g,121,n=0);r=g.evaluate(PAK);g.evaluate(weg,'goed');ok('levend thuis: hij telt',DRD().get('n')==1,DRD());g.wait_for_function("document.getElementById('vuit').textContent.length>40");ok('de uitslag noemt hem',g.evaluate("/Mars 3: 1 van 12/.test(document.getElementById('vuit').textContent)"),g.evaluate("document.getElementById('vuit').textContent.slice(0,300)"))
  L(g,122,n=11);r=g.evaluate(PAK);g.evaluate(weg,'goed');ok('de twaalfde',DRD()['n']==12 and 'Ingenuity' in r.get('kaart',''),r)
  L(g,123,n=12);r=g.evaluate("()=>{const s=Veld.v;return[s.dr.doel.buit.s,Marsmissie.gave(),s.max]}");q=g.evaluate(PAK);ok('alle twaalf: nog steeds iets zeldzaams, en de drie gaven',r[0]=='stof' and r[1]=={'kg':5,'scan':1.15,'lucht':1.2} and q.get('leeg') and g.evaluate("Veld.v.opd.klaar===1"),[r,q]);g.evaluate(weg,'goed');ok('dat blijft zo',DRD()['n']==12,DRD())
  for k in("'x'","[3]","{Mars:7}","{Mars:'x',n:'y',v:5}","{n:99}","{n:-4}"):
   g.evaluate("k=>{Smid.s.drd=(0,eval)('('+k+')')}",k);L(g,124);ok('rare of oude opslag '+k,g.evaluate("()=>{const s=Veld.v;return s.dr.l.length===4&&!!s.dr.doel.buit&&Marsmissie.lijst().length>50&&!!Marsland.kies({})}"))
  g.context.close()
 if 'eerst' in DEEL:
  g=bladzij(b,P,F);g.evaluate("()=>{delete Smid.s.drd}");L(g,130,rel=('Moon',));r=g.evaluate("()=>{const s=Veld.v,d=s.dr;return{k:d.doel.k,ver:Math.round(Math.hypot(d.doel.x,d.doel.z)),id:d.doel.buit.id,tx:Tocht.regel(s),dicht:d.poort.deur===0&&!d.poort.bin.visible}}");ok('het lied van Mars ligt achter de oude poort',r['k']=='poort' and r['id']=='toon' and r['ver']<125 and r['dicht'],r);q=g.evaluate("()=>{const d=Veld.v.dr,t=erin(d.doel);const r=pak(d.doel);return{t,...r,relik:Veld.v.relik,klaar:Veld.v.opd.klaar}}");ok('hij gaat vanzelf open, je pakt het lied',q['relik']=='Mars' and q['klaar']==1,q);g.evaluate(weg,'goed');ok('thuis is het van jou',g.evaluate("Smid.s.rel.Mars===1"))
  for w in('p:Mercury','m:Europa','p:Moon'):
   land(g,w,9,'ontdek',7,'snuffel');ok(w+' is nog zoals het was',g.evaluate("()=>{const s=Veld.v;return!s.dr&&!s.vast.ml&&!!s.opd&&s.opd.w!=='draad'}"))
  g.context.close()
 if 'vertaal' in DEEL:
  for z in ZD or(140,141):
   g=bladzij(b,P,F);g.evaluate("()=>{window.__l=[];const p=WebGL2RenderingContext.prototype,o=p.linkProgram;p.linkProgram=function(q){/* een plaatje van een steen in de kaart heeft zijn eigen kleine tekenaar, die telt niet mee */if(!this.canvas.isConnected)return o.call(this,q);const t=(this.getAttachedShaders(q)||[]).map(s=>this.getShaderSource(s)||'').join('');__l.push((t.match(/#define SHADER_NAME (.*)/)||[])[1]||'?');return o.call(this,q)}}");L(g,z,n=5)
   r=g.evaluate("""()=>{const s=Veld.v,d=s.dr;window.__teken=1;st(6,()=>{rust();sta()});const n0=__l.length,o=[];let T=0,C=0;const k=()=>{const i=window.__info;if(i){T=Math.max(T,i[0]);C=Math.max(C,i[1])}};for(const p of d.l){for(let a=0;a<3;a++){const h=a*2.1,x=p.x+Math.sin(h)*(p.R+10),z=p.z+Math.cos(h)*(p.R+10);zet(x,z,Math.atan2(p.x-x,p.z-z));st(2,()=>{rust();sta();k()})}window.__teken=0;erin(p);window.__teken=1;p.gev=p.i%2?'inslag':'rots';pak(p);for(let i=0;i<6;i++){window.__teken=0;st(9,()=>{rust();sta()});window.__teken=1;st(1,()=>{rust();sta();k()})}d.gv=null}return{nieuw:__l.slice(n0),T,C}}""");ok(f'{z}: niets nieuws te vertalen onderweg, en licht genoeg',not r['nieuw'] and r['T']<170000 and r['C']<=165,r);g.context.close()
 if 'beeld' in DEEL:
  g=bladzij(b,P,F)
  for z in ZD or range(6):
   L(g,z,n=z%12);g.evaluate("()=>{window.__teken=1;st(3,()=>{rust();sta()})}");g.screenshot(path=f'{U}/{z}.jpg',type='jpeg',quality=82)
  g.context.close()
with sync_playwright() as p:
 b=p.chromium.launch(**CH)
 try:main(b)
 finally:srv.kill();b.close()
print('KLAAR, fouten:',F);sys.exit(bool(F))
