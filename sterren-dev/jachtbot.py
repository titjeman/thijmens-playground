# Drie soorten spelers in een jacht op Mars (schuilen.js): wie overleeft? python3 jachtbot.py [app] [n=10] [soorten=recht,schuil,niets] [duur=90] [wie=snuffel]
# recht: rent alleen rechtuit weg. schuil: rent naar de dichtstbijzijnde spleet of verstopplek. niets: raapt door alsof er niets is; hij drukt nooit op de knop en blijft dus bij de eerste steen rondjes draaien. raapt: hetzelfde, maar pakt de stenen echt op en loopt door naar de volgende.
# Overleven = nog heel, zoveel tellen (duur) na het eerste teken van de jager. Meet ook hoeveel tellen er tussen dat teken en de greep zitten.
import sys,json
from playwright.sync_api import sync_playwright
from schuilhulp import *
A=[a for a in sys.argv[1:] if '=' not in a];D=A[0] if A else H+'/../sterren';arg=lambda k,d:next((a[len(k)+1:] for a in sys.argv if a.startswith(k+'=')),d)
N=int(arg('n','10'));SRT=arg('soorten','recht,schuil,niets').split(',');DUUR=float(arg('duur','90'));WIE=arg('wie','');K,P,srv=begin(D,'jb');F=[]
BOT=r"""([soort,duur])=>{const s=Veld.v,e=s.ex;let t=0,t1=null,greep=null,vast=0,lx=0,lz=0,b=0,plan=null,ri=null,jachten=0,vj=0,dmin=99,wat=[],j0=null,binnen=0,schuil=0;const los={verstopt:0,spleet:0,'open veld':0};let tsp=-99;const tr=[];let trt=0;const dood=()=>!!s.schrik||!!s.af,F=30;
const plek=()=>{const j=e.j,l=[];for(const p of s.schuil.l){const m=p.m.map(m=>[m,Math.hypot(m[0]-s.x,m[1]-s.z),Math.hypot(m[0]-j.x,m[1]-j.z)]);for(const[a,d,dj]of m){if(plan?.oud===p)continue;let k=d+(dj<d?25:0)+(j.d<25&&Math.cos(Math.atan2(a[0]-s.x,a[1]-s.z)-Math.atan2(j.x-s.x,j.z-s.z))>.2?30:0);if(!p.L&&j.zie)k+=j.d<20+d*.4?40:12;l.push([k,p,a,p.L?-Math.sign(Schuilen.lokaal(p,...a)[1]):0])}}l.sort((a,b)=>a[0]-b[0]);return l[0]};
while(t<400&&!(t1!=null&&t-t1>duur)&&!dood()){const j=e.j,jg=e.J&&e.fz>=3&&e.J.some(j=>j.st==='jaagt');if(jg&&!vj){jachten++;if(t1==null){t1=t}j0=t;ri=null;wat.push(+(t-t1).toFixed(0)+':'+Math.round(j.d))}if(vj&&!jg&&!dood())los[s.schuil.in?'verstopt':t-tsp<12?'spleet':'open veld']++;if(jg&&s.schuil.sp)tsp=t;vj=jg;if(jg)dmin=Math.min(dmin,j.d);
 if(t1!=null&&t-trt>(soort==='recht'?4:1)){trt=t;const S=s.schuil;tr.push([Math.round(t-t1),j.st[0]+(j.weet?'!':'')+(j.lsp?'s':''),Math.round(j.d),S.in?'IN':plan?(plan.p.L?'sp':'ho')+plan.f:'-',S.spt.toFixed(0),(j.zt||0).toFixed(0),Math.round(plan?Math.hypot(plan.p.x-s.x,plan.p.z-s.z):0)].join('/'))}
 let X,Z,v=1;const q=s.dk.filter(q=>q.m&&!q.weg&&q.s==='stof').map(q=>[Math.hypot(q.x-s.x,q.z-s.z),q]).sort((a,b)=>a[0]-b[0])[0];if(q){X=q[1].x;Z=q[1].z}else{X=Math.sin(t/20)*60;Z=Math.cos(t/20)*60}if(Math.hypot(X,Z)<14){X*=3;Z*=3}
 if(soort==='recht'&&(jg||ri!=null&&t-j0<25)){ri??=Math.atan2(s.x-j.x,s.z-j.z);let R=ri;if(Math.hypot(s.x+Math.sin(R)*8,s.z+Math.cos(R)*8)>s.rand-3)ri=R=Math.atan2(-s.x,-s.z)+.9;X=s.x+Math.sin(R)*20;Z=s.z+Math.cos(R)*20}
 if(soort==='schuil'){const S=s.schuil;if(S.in){binnen+=1/F;v=0;s.jy=0;if(j.st==='ver'&&j.d>24||binnen>40){Schuilen.eruit(s);binnen=0;plan=null}}
  else if(plan?.uit&&Math.hypot(plan.uit[0]-s.x,plan.uit[1]-s.z)>.9&&t-plan.t<3){[X,Z]=plan.uit}
  else if(jg||plan){if(plan)plan.uit=null;if(!plan){const k=plek();if(k)plan={p:k[1],a:k[2],r:k[3],f:0,t}}
   if(plan){const p=plan.p;if(p.L){const w=v=>Schuilen.wereld(p,0,v),[u,l]=Schuilen.lokaal(p,s.x,s.z),in_=Math.abs(u)<1&&Math.abs(l)<p.L/2;if(plan.f===0){[X,Z]=Math.hypot(plan.a[0]-s.x,plan.a[1]-s.z)>1.2?plan.a:w(0);if(in_){plan.f=1;schuil++;plan.t=t}}
     if(plan.f===1){const jl=Schuilen.lokaal(p,j.x,j.z)[1],doel=(jl>0?-1:1)*Math.max(0,p.L/2-1.6);[X,Z]=w(doel);v=Math.hypot(X-s.x,Z-s.z)>.5?1:0;if(j.st==='ver'&&j.d>18){plan=null}else if(S.spt>5.5&&Math.abs(jl)<p.L/2+4&&(jl>0)!==(l>0)){plan={oud:p};const k=plek();plan=k?{p:k[1],a:k[2],r:k[3],f:0,t,oud:p,uit:w((l>0?1:-1)*(p.L/2+2.5))}:null}}}
    else{const[fx,fz]=[p.dk.x,p.dk.z];X=fx;Z=fz;if(Math.hypot(fx-s.x,fz-s.z)<1.6&&(j.zt>.6||!jg||j.d>17||t-plan.t>7)){Schuilen.doe(s,p.dk);schuil++;binnen=0;v=0}else if(Math.hypot(fx-s.x,fz-s.z)<3&&j.zie&&j.d<17){plan={oud:p};const k=plek();plan=k?{p:k[1],a:k[2],r:k[3],f:0,t,oud:p}:null}/* hij kijkt toe: verstoppen heeft geen zin, door naar de volgende */else if(Math.hypot(fx-s.x,fz-s.z)<1)v=0}
    if(plan&&t-plan.t>30)plan=null}}}
 if(t-vast>1){vast=t;b=v&&Math.hypot(s.x-lx,s.z-lz)<.5?(Math.random()<.5?-1:1)*1.2:0;lx=s.x;lz=s.z}
 if(soort==='raapt'&&s.bij?.s==='stof'){const k=document.getElementById('vdoe');if(!k.hidden)k.click()}
 if(!s.schuil.in){if(v)naar(X,Z,v);else s.jy=0;s.yaw+=b}
 for(let i=0;i<3&&!dood();i++){st(1);t+=1/F}}
const j=e.j;return{los,log:(s.schuil.log||[]).map(q=>q.join(':')).join(' '),tr:dood()&&soort==='schuil'||soort==='recht'&&!dood()?tr.slice(soort==='recht'?0:-22).join(' '):'',soort,leeft:!dood(),jacht:t1!=null,teken_greep:dood()&&t1!=null?+(t-t1).toFixed(1):null,laatste:dood()&&j0!=null?+(t-j0).toFixed(1):null,wie:e.sid,jachten,ontk:e.ontk||0,wat:wat.join(' '),schuil,dmin:+dmin.toFixed(1),t:Math.round(t)}}"""
R={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(**CH);g=bladzij(b,P,F)
  for i in range(N):
   for k in SRT:
    land(g,zaad=1000+i*17,wie=WIE or None);g.evaluate("Veld.v.duurt=0;Expeditie.gepakt=()=>true;0");r=g.evaluate(BOT,[k,DUUR]);r['zaad']=1000+i*17;R.setdefault(k,[]).append(r);print(json.dumps(r),flush=True)
finally:srv.kill()
mis=0
for k,l in R.items():
 j=[r for r in l if r['jacht']];n=sum(r['leeft'] for r in j);tg=[r['teken_greep'] for r in j if not r['leeft']];print(f"{k}: {n} van {len(j)} overleeft, teken tot greep {sorted(tg)}, gemiddeld {sum(r['jachten'] for r in j)/max(1,len(j)):.1f} jachten",flush=True);mis+=any(t<5.9 for t in tg)
for k,l in R.items():print(f"{k}: de jager raakte de speler kwijt door", {w:sum(r['los'][w] for r in l) for w in('verstopt','spleet','open veld')},flush=True)
if 'recht' in R and 'schuil' in R:
 z={k:{r['zaad']:r['leeft'] for r in R[k]} for k in('recht','schuil')};q=[(z['recht'][i],z['schuil'][i]) for i in z['recht']];print(f"zelfde zaden: {q.count((False,True))}x alleen met schuilen gered, {q.count((True,False))}x alleen rechtuit gered, {q.count((True,True))}x allebei, {q.count((False,False))}x geen van beide",flush=True)
print('KLAAR, fouten:',mis+len(F));sys.exit(1 if mis or F else 0)
