# De zes proeven bij de oude poort op Mars (marsproef.js). python3 proeftest.py [app] [uitmap] [deel,deel]
# delen: speel (een bot doet elke proef, bij elke ring, op echte loopsnelheid) wissel (hooguit een dezelfde als de vorige landing) ronde (poort dicht, volgende missie, twaalf keer) tas (niets tillen, alles in je rugzak)
#        vertaal (er komt tijdens de tocht niets bij om te vertalen) beeld (schermafdrukken)
import sys,json,os
from playwright.sync_api import sync_playwright
from schuilhulp import *
D=sys.argv[1] if len(sys.argv)>1 else H+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/proef';os.makedirs(U,exist_ok=True);DEEL=sys.argv[3].split(',') if len(sys.argv)>3 else 'speel wissel ronde tas vertaal'.split()
K,P,srv=begin(D,'pt',bool({'beeld','vertaal'}&set(DEEL)));F=[];NR=[int(x) for x in os.environ.get('NR','0,1,2,3').split(',')] # alleen voor lokaal: de vier landingsplekken naast elkaar draaien
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x if x!='' else '',flush=True)
 if not v:F.append(n)
SOORT=['jacht','ringen','echo','hoos','bal','regen']
# bot: speelt de lopende proef zoals iemand die kijkt en loopt. Geeft het aantal tellen, of -1
BOT="""()=>{const s=Veld.v,d=s.dr;window.rust=()=>{s.vrede=9;if(s.ex){s.ex.v0=1e9;s.ex.fz=0;for(const j of s.ex.J||[]){j.op=99;if(j.st==='jaagt')j.st='ver'}}s.schrik=null};window.punt=(p,u,v)=>Draad.plek(p,u,v);
window.ga=k=>{const[x,z]=punt(d,0,k);zet(x,z,Math.atan2(d.x-x,d.z-z))};window.erbij=i=>{const p=d.V[i],[x,z]=punt(p,p.fu*.2,p.fv+1.7);zet(x,z,Math.atan2(p.fx-x,p.fz-z));st(3,()=>{sta();rust()});return d.P.nu?.k};
window.bot=()=>{const o=d.P.nu;if(!o)return;const L=(x,z,v=1)=>{if(Math.hypot(x-s.x,z-s.z)<.35)sta();else naar(x,z,v)};
 if(o.k==='echo'){if(Math.hypot(s.x-o.x,s.z-o.z)>9)return L(o.x,o.z);if(o.voor<o.w.length)return L(o.x,o.z);const k=o.w[o.i],q=o.st[k];if(o.op===k&&o.i&&0)return;/* via het midden, dan raak je geen andere steen */if(o.stap!==o.i){o.stap=o.i;o.mid=1}if(o.mid&&Math.hypot(s.x-o.x,s.z-o.z)>1){return L(o.x,o.z)}o.mid=0;return L(...q)}
 if(o.k==='bal'){const a=Math.atan2(o.g[0]-o.x,o.g[1]-o.z),bx=o.x-Math.sin(a)*2.2,bz=o.z-Math.cos(a)*2.2,h=Math.atan2(o.x-s.x,o.z-s.z),v=Math.cos(h-a);if(v>.94)return L(o.x+Math.sin(a),o.z+Math.cos(a));/* eromheen lopen */const e=Math.hypot(s.x-o.x,s.z-o.z);if(v<.2&&e<4){const k=Math.sin(h-a)>0?1:-1;const u=Math.atan2(s.x-o.x,s.z-o.z)+(Math.sin(Math.atan2(bx-o.x,bz-o.z)-Math.atan2(s.x-o.x,s.z-o.z))>0?.8:-.8);return L(o.x+Math.sin(u)*3,o.z+Math.cos(u)*3)}return L(bx,bz,.8)}
 if(o.k==='hoos'&&o.was&&o.stuur)return L(...o.stuur);return L(...o.doel)};
window.proef=(i,k,max=150)=>{const p=d.V[i];d.P.soort[i]=k;p.uit=0;const g=erbij(i);if(g!==k)return'start niet: '+g;/* de kloof uit: eerst recht naar de mond */st(1,()=>rust());const D=d.P.nu.doel||[p.fx,p.fz],af=q=>Math.hypot(q[0]-D[0],q[1]-D[1]),uit=i===2?punt(p,0,10):i?[punt(p,0,9),punt(p,0,-9)].sort((a,b)=>af(a)-af(b))[0]:null;let fase=uit?1:0,t=0,laag=1,vast=0,ox=s.x,oz=s.z;st(max*30,()=>{rust();t++;if(fase){naar(...uit);if(Math.hypot(uit[0]-s.x,uit[1]-s.z)<1.2)fase=0}else{bot();if(t%30===0){if(Math.hypot(s.x-ox,s.z-oz)<.5&&s.jy>0&&d.P.nu?.k!=='hoos'){vast=34;s.vr=Math.random()*6.28}ox=s.x;oz=s.z}if(vast-->0){s.yaw=s.vr;s.jy=1}}laag=Math.min(laag,s.ov.heel);return!(d.bits>>i&1)&&!!d.P.nu});sta();return d.bits>>i&1?+(t/30).toFixed(1):-1}}"""
def L(g,soort='ontdek',nr=1,vl=9,zaad=7,w='p:Mars',dw=None):
 g.evaluate("([q,d])=>{Wereldplek.dwing=q;Marsproef.dwing=d}",[{'nr':nr,'dag':0},dw]);land(g,w,vl,soort,zaad,'snuffel')
 if g.evaluate("!!Veld.v.dr"):g.evaluate(BOT)
weg="k=>{Veld.einde(k==='goed',k==='op')}"
DRD=lambda g:g.evaluate("()=>({...Smid.s.drd})")
OPEN_="""()=>{const s=Veld.v,d=s.dr;ga(15);st(600,()=>{rust();sta();return d.deur<1});for(const v of[4,0,-3.3]){const[x,z]=punt(d,0,v);st(300,()=>{rust();naar(x,z);return Math.hypot(x-s.x,z-s.z)>.6})}sta();st(6,()=>rust());const k=document.getElementById('vdoe'),t=k.hidden?'':k.textContent;k.click();const kaart=document.getElementById('vkaart').hidden?'':document.getElementById('vkaart').innerText;st(30,()=>{rust();sta()});return{deur:d.deur,t,kaart,klaar:s.opd.klaar,v:s.marsvondst??null,relik:s.relik||null,draagt:!!s.zwaar||!!s.ex?.accu}}"""
def main(b):
 if 'speel' in DEEL:
  g=bladzij(b,P,F);T={k:[] for k in SOORT}
  for nr in NR:
   for z in range(2):
    for i0 in (0,3):
     L(g,nr=nr,zaad=40+nr*5+z);
     for i in range(3):
      k=SOORT[(i0+i+nr+z)%6];t=g.evaluate("([i,k])=>proef(i,k)",[i,k]);T[k].append(t)
      if not isinstance(t,(int,float)) or t<0:print('   ',nr,z,i,k,t,g.evaluate("()=>{const s=Veld.v,d=s.dr,o=d.P.nu;return[s.x,s.z,s.op,o&&{f:o.f,i:o.i,n:o.n,doel:o.doel,t:o.t,x:o.x,z:o.z}]}"),flush=True)
  for k,l in T.items():ok(f'{k}: te doen op elke plek, binnen anderhalve minuut',all(isinstance(t,(int,float)) and 2<t<90 for t in l),l)
  g.context.close()
 if 'wissel' in DEEL:
  g=bladzij(b,P,F);g.evaluate("()=>{delete Smid.s.drd}");r=g.evaluate("""()=>{const R=[],oud=Marsproef.dwing;Marsproef.dwing=null;const O=[];for(let i=0;i<40;i++){const s={zaad:i*977+3};const d={};R.push(Marsproef.kies(s,i?7:0))}return R}""");ok('de eerste keer drie duidelijke',sorted(r[0])==['jacht','regen','ringen'],r[0]);ok('daarna hooguit één proef van de vorige landing, en drie verschillende',all(len(set(a))==3 and len(set(a)&set(c))<2 for a,c in zip(r,r[1:])),r[:5]);q=g.evaluate("Marsproef.SOORT.map(k=>[k,BT.t('mp_'+k),!!Kort.plaatje(BT.t('mp_'+k))])");ok('elke proef zegt in gewone taal wat je doet, met een plaatje',all('_' not in v and len(v)>6 and i for _,v,i in q),q);ok('alle volgordes komen langs',len({tuple(a) for a in r})>15,len({tuple(a) for a in r}));g.context.close()
 if 'ronde' in DEEL:
  g=bladzij(b,P,F);g.evaluate("()=>{Smid.s.drd={Mars:7};Smid.s.rel={Moon:1,Mars:1}}");L(g,nr=0);r=g.evaluate(OPEN_);ok('oude spelstand met een open poort: de eerste missie ligt er al',r['deur']==1 and r['v']==0 and 'Mars 3' in r['kaart'] and r['klaar']==1 and not r['draagt'],r)
  g.evaluate(weg,'dood');ok('gegrepen: je houdt hem niet, de poort blijft open',DRD(g).get('Mars')==7 and not DRD(g).get('n'),DRD(g))
  L(g,nr=1);r=g.evaluate(OPEN_);g.evaluate(weg,'goed');ok('levend thuis: hij telt, en de poort gaat dicht',DRD(g).get('Mars')==0 and DRD(g).get('n')==1,DRD(g));g.wait_for_function("document.getElementById('vuit').textContent.length>40");ok('de uitslag noemt hem',g.evaluate("/Mars 3: 1 van 12/.test(document.getElementById('vuit').textContent)"),g.evaluate("document.getElementById('vuit').textContent.slice(0,400)"))
  for n in range(1,12):
   g.evaluate("n=>{Smid.s.drd.n=n;Smid.s.drd.Mars=3}",n);L(g,nr=n%4,zaad=n);dicht=g.evaluate("Veld.v.dr.deur===0&&Veld.v.dr.bits===3");t=g.evaluate("()=>proef(2,Veld.v.dr.P.soort[2])");r=g.evaluate(OPEN_);g.evaluate(weg,'goed');ok(f'ronde {n+1}: dicht, één toon erbij, open, missie mee',dicht and r['v']==n and DRD(g)['n']==n+1 and DRD(g)['Mars']==0,[t,r['kaart'][:30],DRD(g)])
  L(g,nr=2);r=g.evaluate("()=>{for(const i of[0,1,2])Veld.v.dr.bits|=1<<i;Veld.v.dr.R.forEach(r=>{r.a=0});const s=Veld.v;return[s.max,s.dr.buit.s,Marsproef.gave()]}");q=g.evaluate(OPEN_);ok('alle twaalf: nog steeds iets zeldzaams, en de drie gaven',r[1]=='stof' and r[2]=={'kg':5,'scan':1.15,'lucht':1.2} and q['deur']==1 and q['klaar']==1,[r,q]);g.evaluate(weg,'goed');ok('ook dan gaat de poort weer dicht',DRD(g)['Mars']==0 and DRD(g)['n']==12,DRD(g))
  for k in("'x'","[3]","{Mars:'x',n:'y',v:5}","{n:99}","{n:-4}"):
   g.evaluate("k=>{Smid.s.drd=(0,eval)('('+k+')')}",k);L(g,nr=0);ok('rare opslag '+k,g.evaluate("()=>{const s=Veld.v;return s.dr.P.soort.length===3&&!!s.dr.buit&&Marsproef.lijst().length>50}"))
  g.context.close()
 if 'tas' in DEEL:
  g=bladzij(b,P,F);n=0
  for z in range(3):
   L(g,'expeditie',nr=z,zaad=70+z,dw=['jacht','echo','bal']);r=g.evaluate("""()=>{const s=Veld.v,uit=[];for(const q of s.pr.l){q.n=Math.min(q.n,2);if(q.st==='dicht')Pronk.open(s,q,'hand');st(40,()=>{rust();sta()});zet(q.x+2,q.z);st(3,()=>{rust();sta()});const knop=vdoe.textContent,voor=s.tas[q.m]||0;Pronk.doe(s,q);st(5,()=>{rust();sta()});uit.push([q.st,knop,(s.tas[q.m]||0)-voor,q.n,!!s.zwaar||!!s.ex.accu]);s.tas={};s.kg=0}return{uit,sjouw:s.dk.filter(q=>['accu','doosL','capsule','baken'].includes(q.id)).length,V:s.ex.K?.V}}""");ok(f'landing {z}: alles gaat meteen in je rugzak, niets op je rug',all(q[0]=='in' and q[2]==q[3] and not q[4] for q in r['uit']) and r['sjouw']==0,r)
  r=g.evaluate("""()=>{const s=Veld.v;s.tas={hematiet:50};s.kg=s.max-5;const id=Object.keys(Mineralen.lijst(s.p))[0],n0=s.dk.length;return[s.max,s.kg]}""");g.context.close()
 if 'vertaal' in DEEL:
  for dw in(['jacht','ringen','echo'],['hoos','bal','regen']):
   g=bladzij(b,P,F);g.evaluate("()=>{window.__l=[];const p=WebGL2RenderingContext.prototype,o=p.linkProgram;p.linkProgram=function(q){const t=(this.getAttachedShaders(q)||[]).map(s=>this.getShaderSource(s)||'').join('');__l.push([(t.match(/#define SHADER_NAME (.*)/)||[])[1]||'?',...new Set([...t.matchAll(/#define (USE_\\w+|FLAT_SHADED|DOUBLE_SIDED|FLIP_SIDED)/g)].map(e=>e[1]))].join(' ').slice(0,260));return o.call(this,q)}}");g.evaluate("()=>{Smid.s.drd={Mars:0,n:3};Smid.s.rel={Moon:1,Mars:1}}");L(g,nr=1,dw=dw)
   r=g.evaluate("""()=>{const s=Veld.v,d=s.dr;window.__teken=1;st(12,()=>{rust();sta()});const n=__l.length,t=[],I=[];for(let i=0;i<3;i++){erbij(i);window.__teken=0;let k=0;st(20*30,()=>{rust();bot();window.__teken=++k%40===0;if(window.__teken&&window.__info)I.push([...__info]);return!!d.P.nu});Marsproef.stop(s,d);d.bits|=1<<i;d.R[i].a=0}window.__teken=1;ga(15);st(200,()=>{rust();sta();return d.deur<1});ga(-2);st(3,()=>{rust();sta()});return{laat:__l.slice(n),deur:d.deur,max:I.reduce((m,q)=>[Math.max(m[0],q[0]),Math.max(m[1],q[1])],[0,0])}}""");ok('niets wordt onderweg vertaald '+str(dw),not r['laat'],r);ok('  hooguit 170.000 driehoeken en 165 tekenopdrachten',r['max'][0]<=170000 and r['max'][1]<=165,r['max']);g.context.close()
 if 'beeld' in DEEL:
  from PIL import Image
  g=bladzij(b,P,F);g.evaluate("()=>{Smid.s.drd={Mars:0,n:3};Smid.s.rel={Moon:1,Mars:1}}");n=0
  def S(nm):g.screenshot(path=f'{U}/{nm}.jpg',type='jpeg',quality=82)
  T="(k,f)=>{window.__teken=0;st(k,f);window.__teken=1;st(1,()=>{rust()})}"
  for dw in(['jacht','ringen','echo'],['hoos','bal','regen']):
   L(g,nr=1,dw=dw);g.evaluate("()=>{const d=Veld.v.dr,p=d.V[0],[x,z]=punt(p,2,9);zet(x,z,Math.atan2(p.fx-x,p.fz-z));("+T+")(20,()=>{rust();sta()})}");S('0_ring_'+dw[0])
   for i,k in enumerate(dw):
    g.evaluate("([i])=>{const s=Veld.v,d=s.dr;window.__teken=0;erbij(i);const o=d.P.nu;const q=o.doel||o.l?.[0]||[o.x0??o.x,o.z0??o.z];st(1,()=>{rust()});const c=o.doel,l=Math.hypot(d.x-c[0],d.z-c[1]),vx=(d.x-c[0])/l,vz=(d.z-c[1])/l;zet(c[0]-vx*8,c[1]-vz*8);s.yaw=s.draai=Math.atan2(c[0]-s.x,c[1]-s.z);("+T+")(o.k==='echo'?50:8,()=>{rust();sta()})}",[i]);S(f'{k}_1')
    g.evaluate("()=>{const d=Veld.v.dr;let n=0;("+T+")(110,()=>{rust();bot();n++;return d.P.nu&&!(d.P.nu.k==='hoos'&&Veld.v.y-Veld.v.H(Veld.v.x,Veld.v.z)>4)})}");S(f'{k}_2');g.evaluate("()=>{Marsproef.stop(Veld.v,Veld.v.dr)}")
  for n in range(12):
   g.evaluate("n=>{Smid.s.drd={Mars:7,n}}",n);L(g,nr=0);g.evaluate("()=>{const d=Veld.v.dr,s=Veld.v;const[x,z]=punt(d,0,-2.4);zet(x,z,d.h+Math.PI);s.pit=.05;("+T+")(20,()=>{rust();sta()})}");S(f'm{n:02d}')
  for a,l in(('proeven',[f'{k}_{j}' for k in SOORT for j in(1,2)]),('missies',[f'm{n:02d}' for n in range(12)])):
   A=Image.new('RGB',(633*3,292*4))
   for i,q in enumerate(l):A.paste(Image.open(f'{U}/{q}.jpg').resize((633,292)),(i%3*633,i//3*292))
   A.save(f'{U}/{a}.jpg',quality=85)
  g.context.close()
with sync_playwright() as p:
 b=p.chromium.launch(**CH)
 try:main(b)
 finally:srv.kill();b.close()
for x in F:print('FOUT:',x)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
