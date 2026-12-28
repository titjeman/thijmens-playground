{
const $=i=>document.getElementById(i),A=Astronomy,G=Math.PI/180,{sin,cos,tan,atan2,acos,asin,hypot,min,max,abs,PI,round}=Math;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=hypot(...a)||1;return a.map(x=>x/l)},kruis=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const radec=(r,d)=>[cos(d*G)*cos(r*G),cos(d*G)*sin(r*G),sin(d*G)],mod=(a,n=360)=>((a%n)+n)%n,verschil=(a,b)=>mod(a-b+180)-180,hoek=(a,b)=>acos(max(-1,min(1,dot(a,b))))/G;
let ALLES=false; // de scripts van het spel zijn binnen. Tot die tijd staat alleen het beginscherm er
const nl=(x,d=0)=>x.toLocaleString('nl-NL',{maximumFractionDigits:d,minimumFractionDigits:0});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bewaar=(k,v)=>{try{localStorage.setItem('sterren.'+k,JSON.stringify(v))}catch{}},lees=(k,d)=>{try{return JSON.parse(localStorage.getItem('sterren.'+k))??d}catch{return d}};

// ---- plek en tijd
let plek=Plek.normaal(lees('plek',null)),obs,E,N,U;Plek.zetTz(plek.tz);
let schuif=0,schuifSoort='',volg_=null;const nu=()=>new Date(Date.now()+schuif*36e5);
function draai(){obs=new A.Observer(plek.lat,plek.lon,10);const t=A.MakeTime(nu()),m=A.Rotation_EQJ_HOR(t,obs);
 const k=[[1,0,0],[0,1,0],[0,0,1]].map(v=>{const r=A.RotateVector(m,new A.Vector(...v,t));return[r.x,r.y,r.z]});
 N=k.map(v=>v[0]);E=k.map(v=>-v[1]);U=k.map(v=>v[2])}
const azalt=v=>({az:mod(atan2(dot(v,E),dot(v,N))/G),alt:asin(max(-1,min(1,dot(v,U))))/G});
const WIND=['noord','noordoost','oost','zuidoost','zuid','zuidwest','west','noordwest'],wind=a=>WIND[round(mod(a)/45)%8];

// ---- objecten
const kleur=bv=>{const p=[[-.3,[155,180,255]],[0,[202,216,255]],[.4,[248,247,255]],[.65,[255,240,220]],[1,[255,214,170]],[1.5,[255,186,120]],[2,[255,160,95]]];let i=0;while(i<p.length-2&&bv>p[i+1][0])i++;const f=max(0,min(1,(bv-p[i][0])/(p[i+1][0]-p[i][0])));return p[i][1].map((c,j)=>round(c+(p[i+1][1][j]-c)*f))};
const STERNAAM={27989:'Betelgeuze',11767:'Poolster (Polaris)',71681:'Toliman',3179:'Schedar',4427:'Navi (Gamma Cassiopeiae)',97804:'Eta Aquilae',18246:'Zeta Persei',94779:'Kappa Cygni',36046:'Iota Geminorum',28734:'1 Geminorum',19343:'48 Persei',37229:'k Puppis',68002:'Zeta Centauri'};
const obj={},sterren=STERREN.map(([ra,de,m,bv,hip,naam,letter0,beeld,lj],i,L,letter=letter0||STERLETTER[hip])=>({id:'s:'+hip,v:radec(ra,de),ra,de,m,bv,c:kleur(bv),hip,lj,beeld,soort:'ster',naam:STERNAAM[hip]||naam||(letter?letter+' '+(FIGUREN[beeld]?.[1]||''):'HIP '+hip),eigen:!!(naam||STERNAAM[hip]),cat:!(naam||STERNAAM[hip]||letter)}));
// elke ster krijgt een pagina; het soort komt uit dezelfde waarden als de uitleg eronder (echt waar bekend, anders geschat uit kleur, helderheid en afstand)
for(const s of sterren){obj[s.id]=s;s.type=(({R,T,L})=>{if(!R)return s.bv>1.4?'Rode of oranje ster':s.bv>.8?'Oranje ster':s.bv>.45?'Gele ster':s.bv>.1?'Witte ster':'Blauwwitte ster';const k=T<4000?['Rode','Rode']:T<4900?['Oranje','Oranje']:T<6200?['Gele','Gele']:T<9900?['Witte','Witte']:['Blauwwitte','Blauwe'];return L>8000&&R>25?k[1]+' superreus':R>7&&T<6200?k[0]+' reus':R>25?k[0]+' reus':k[0]+' ster'})(Diepte.ster(s))}
const diep=DIEP.map(([id,naam,type,ra,de,m,afst,r,t,h])=>obj['d:'+id]={id:'d:'+id,soort:'diep',naam,type,ra,de,v:radec(ra,de),m,afst,r,t,h});
const beelden=Object.entries(FIGUREN).map(([k,[la,gen,rang,l]])=>{const lijnen=l.map(s=>s.map(p=>radec(...p))),al=lijnen.flat();const v=k==='UMa'?radec(184,56):norm(al.reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0,0]));return obj['b:'+k]={id:'b:'+k,k,soort:'beeld',naam:BEELDNL[k]||la,la,type:'Sterrenbeeld',lijnen,v,rang,m:rang+1}});
const planeten=Object.entries(PLANETEN).map(([b,p])=>obj['p:'+b]={id:'p:'+b,b,soort:'planeet',...p,v:[1,0,0],m:0});
const manen=['Io','Europa','Ganymede','Callisto','Titan','Earth'].map(b=>{const w=WERELD[b];return obj['m:'+b]={id:'m:'+b,b,soort:'planeet',maan:true,naam:w.naam,type:w.type,groot:nl(w.straal*2)+' km doorsnede',t:w.t,h:w.h,v:[0,0,-1],m:b==='Titan'?8.5:5.5}});
// de vier kleine werelden: wel een kaart, maar geen plek in de lijsten van de hemel en het spel. Daarom staan ze niet tussen de gewone dingen
for(const b of['enceladus','miranda','ceres','bennu']){const w=WERELD[b];Object.defineProperty(obj,'m:'+b,{enumerable:false,value:{id:'m:'+b,b,soort:'planeet',maan:true,klein:true,naam:w.naam,type:w.type,groot:'',t:w.t,h:w.h,v:[0,0,-1],m:{enceladus:11.7,miranda:15.8,ceres:8,bennu:20}[b]}})}
function reken(){const t=A.MakeTime(nu());for(const p of planeten){const e=A.Equator(p.b,t,obs,false,true);p.v=norm([e.vec.x,e.vec.y,e.vec.z]);p.ra=e.ra*15;p.de=e.dec;p.au=e.dist;const i=A.Illumination(p.b,t);p.m=i.mag;p.deel=i.phase_fraction}for(const m of manen){const q=obj['p:'+WERELD[m.b].ouder];if(q){m.v=q.v;m.ra=q.ra;m.de=q.de;m.au=q.au}else{m.v=U.map(x=>-x);m.au=0}}for(const b of['enceladus','miranda']){const m=obj['m:'+b],q=obj['p:'+WERELD[b].ouder];m.v=q.v;m.ra=q.ra;m.de=q.de;m.au=q.au}}
draai();reken();
setInterval(()=>{if(document.body.classList.contains('laag'))return;if(schuifSoort==='avond')schuif=(avondT()-Date.now())/36e5;draai();reken();dagcheck();tips()},15000);

// ---- kijkrichting
let mode='vrij',az=180,alt=35,fov=lees('fov',72),camfov=lees('camfov',65),doel=null,vang=null,reis=null;
let R,Op,F,f=500,W=0,H=0,mx=0,my=0,dpr=1; // basis in EQJ
const eqj=w=>[0,1,2].map(i=>w[0]*E[i]+w[1]*N[i]+w[2]*U[i]);
let ori=null,glad=null,absoluut=false,kompas=null,fout=null,calAz=0,calAlt=0,uitlijnen=false;
const misw=()=>Plek.misw(plek); // verschil tussen het magnetische en het echte noorden, overal op aarde
const matrix=(a,b,g)=>{a*=G;b*=G;g*=G;const cA=cos(a),sA=sin(a),cB=cos(b),sB=sin(b),cG=cos(g),sG=sin(g);return[[cA*cG-sA*sB*sG,cG*sA+cA*sB*sG,-cB*sG],[-cB*sA,cA*cB,sB],[cG*sA*sB+cA*sG,sA*sG-cA*cG*sB,cB*cG]]};
function opOri(e){if(e.alpha==null&&e.beta==null)return;
 if(e.type==='deviceorientationabsolute'||e.absolute&&e.webkitCompassHeading==null)absoluut=true;else if(absoluut)return;
 if(e.webkitCompassAccuracy!=null)kacc=e.webkitCompassAccuracy;if(ori){const da=-verschil(e.alpha||0,ori.a)*G,db=abs((e.beta||0)-ori.b)<20?((e.beta||0)-ori.b)*G:0;if(Loop.aan)Loop.kijk(da,db);else if($('info').classList.contains('open'))Diepte.kijk(da,db)}ori={a:e.alpha||0,b:e.beta||0,g:e.gamma||0};
 if(e.webkitCompassHeading!=null&&e.webkitCompassHeading>=0&&!(e.webkitCompassAccuracy<0)){kompas=true;
  // alleen plat is de kompasrichting eenduidig; rechtop kan hij 180 graden omklappen
  if(abs(ori.b)<40&&abs(ori.g)<35){const d=verschil(360-e.webkitCompassHeading,ori.a);fout=fout==null?d:fout+verschil(d,fout)*.12;platTel++}}}
let platTel=0,kacc=null,ijkOm=0;
// hoe zeker is de richting? goed: pas uitgelijnd, of de telefoon meldt een kleine fout
const kompasStand=()=>Date.now()-ijkOm<9e5?'goed':absoluut?'matig':kompas?kacc!=null&&kacc>=0&&kacc<=15?'goed':kacc!=null&&(kacc<0||kacc>50)?'onbekend':'matig':'onbekend';
function basis(){
 if(mode==='ar'&&ori){
  const a=ori.a+(absoluut?0:fout||0)-misw()-calAz,[x,y,z]=matrix(a,ori.b,ori.g),s=(screen.orientation?.angle??window.orientation??0)*G;
  let r=x.map((v,i)=>v*cos(s)-y[i]*sin(s)),fw=z.map(v=>-v);
  if(glad){const snel=min(1,.12+hoek(glad.fw,fw)*.05);r=norm(glad.r.map((v,i)=>v+(r[i]-v)*snel));fw=norm(glad.fw.map((v,i)=>v+(fw[i]-v)*snel));}
  fw=norm(fw);r=norm(r.map((v,i)=>v-fw[i]*dot(r,fw)));glad={r,fw};let up=kruis(r,fw);
  const c=cos(calAlt*G),q=sin(calAlt*G),f2=fw.map((v,i)=>v*c+up[i]*q),u2=up.map((v,i)=>v*c-fw[i]*q);
  R=eqj(r);F=eqj(f2);Op=eqj(u2);
  const vw=$('film').videoWidth||9,vh=$('film').videoHeight||16;f=max(vw,vh)*max(W/vw,H/vh)/2/tan(camfov/2*G);
 }else{
  if(reis){const t=min(1,(performance.now()-reis.t)/900),k=t<.5?2*t*t:1-(2-2*t)**2/2;az=mod(reis.az+verschil(reis.naz,reis.az)*k);alt=reis.alt+(reis.nalt-reis.alt)*k;fov=reis.fov+(reis.nfov-reis.fov)*k;if(t===1)reis=null}
  const a=az*G,h=alt*G;R=eqj([cos(a),-sin(a),0]);F=eqj([sin(a)*cos(h),cos(a)*cos(h),sin(h)]);Op=eqj([-sin(a)*sin(h),-cos(a)*sin(h),cos(h)]);f=max(W,H)/2/tan(fov/2*G)}
}
const proj=v=>{const z=dot(v,F);return z<.08?null:[mx+dot(v,R)/z*f,my-dot(v,Op)/z*f]};

// ---- tekenen
const cv=$('lucht'),x=cv.getContext('2d');
function maat(){dpr=min(devicePixelRatio||1,2.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;const st=document.body.classList.contains('bijstart'),plat=W>H&&H<560;mx=st&&plat?round(W*.76):W/2;my=round(H*(st?plat?.4:H<720?.17:.21:mode==='ar'?.5:plat?.42:H<720?.34:.43));const q=document.documentElement.style;q.setProperty('--my',my+'px');q.setProperty('--mx',mx+'px')}
addEventListener('resize',maat);maat();
const melkweg=(()=>{const gp=radec(192.859,27.128),gc=radec(266.405,-28.936),ge=kruis(gp,gc),o=[];let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<360;i++){const l=r()*2*PI,b=(r()+r()+r()-1.5)*.16,near=.5+.5*cos(l);o.push({v:norm(gc.map((c,j)=>(c*cos(l)+ge[j]*sin(l))*cos(b)+gp[j]*sin(b))),s:.07+r()*.11,a:.035+.045*near*r()})}return o})();
const gloed=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#d7e6e2');q.addColorStop(.4,'#a9c6c455');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,64,64);return c})();
const halo={};const haloVan=c=>halo[c]??=(()=>{const k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${c},.75)`);q.addColorStop(.25,`rgba(${c},.22)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(0,0,64,64);return k})();
const PK={Moon:[238,236,225],Sun:[255,236,170],Mercury:[222,208,190],Venus:[255,250,230],Mars:[255,150,100],Jupiter:[255,232,200],Saturn:[245,222,160],Pluto:[220,200,180],Uranus:[170,230,230],Neptune:[130,170,255]};
let figAan=true,vakken=[],naamvak=[];
function label(t,px,py,font,col,m=1){x.font=font;const w=x.measureText(t).width,h=16,b=[px,py-h,px+w,py+3];if(vakken.some(v=>b[0]<v[2]&&b[2]>v[0]&&b[1]<v[3]&&b[3]>v[1]))return;vakken.push(b);x.globalAlpha=m;x.lineWidth=3;x.lineJoin='round';x.strokeStyle='#04100fcc';x.strokeText(t,px,py);x.fillStyle=col;x.fillText(t,px,py);x.globalAlpha=1}
function grond(){const a=dot(U,R),b=dot(U,Op),c=dot(U,F),g=p=>a*(p[0]-mx)/f-b*(p[1]-my)/f+c,h=[[0,0],[W,0],[W,H],[0,H]],o=[];h.forEach((p,i)=>{const q=h[(i+1)%4],u=g(p),w=g(q);if(u<0)o.push(p);if(u<0!==w<0){const t=u/(u-w);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return o}
function teken(){
 x.setTransform(dpr,0,0,dpr,0,0);const ar=mode==='ar'&&$('oCam').checked,dag=mode==='ar'?0:max(0,min(1,(azalt(obj['p:Sun'].v).alt+11)/12));naamvak=[];vakken=[W>H&&H<560&&!document.body.classList.contains('bijstart')?[mx+60,my-28,mx+260,my+34]:[mx-120,my+62,mx+120,my+118]];
 if(ar){x.clearRect(0,0,W,H);x.fillStyle='#04100f40';x.fillRect(0,0,W,H)}
 else{x.fillStyle=dag?`rgb(${[7,22,26].map((c,i)=>round(c+([32,92,136][i]-c)*dag))})`:'#07161a';x.fillRect(0,0,W,H);x.globalCompositeOperation='lighter';for(const m of melkweg){const p=proj(m.v);if(!p)continue;const s=m.s*f*2;if(p[0]<-s||p[0]>W+s||p[1]<-s||p[1]>H+s)continue;x.globalAlpha=m.a*(1-dag);x.drawImage(gloed,p[0]-s/2,p[1]-s/2,s,s)}x.globalAlpha=1;x.globalCompositeOperation='source-over'}
 const gr=grond();
 if(!ar&&gr.length>2){x.beginPath();gr.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.save();x.clip();x.fillStyle=dag?`rgb(${[13,42,44].map((c,i)=>round(c+([30,66,58][i]-c)*dag))})`:'#0d2a2c';x.fillRect(0,0,W,H);x.restore()}
 // sterrenbeelden
 const focus=doel?.soort==='beeld'?doel:vang?.soort==='beeld'?vang:null;
 if(figAan)for(const b of beelden){if(dot(b.v,F)<.2)continue;const op=b===focus;x.strokeStyle=op?'#ff7561':'#8fc0b8';x.globalAlpha=op?.95:b.rang>2?.22:.45;x.lineWidth=op?2.2:1.2;x.beginPath();for(const l of b.lijnen){let v=null;for(const q of l){const p=proj(q);if(p){v?x.lineTo(...p):x.moveTo(...p)}v=p}}x.stroke();x.globalAlpha=1}
 // sterren
 const lim=mode==='ar'?4.9:min(5.4,4.6+(72-fov)/25),zoom=min(1.5,f/600+.35);
 const naamlijst=[];
 for(const s of sterren){if(s.m>lim)break;const z=dot(s.v,F);if(z<.08)continue;const px=mx+dot(s.v,R)/z*f,py=my-dot(s.v,Op)/z*f;if(px<-9||py<-9||px>W+9||py>H+9)continue;
  const onder=dot(s.v,U)<0;const r=max(.65,(5.1-s.m)*.62*zoom);x.globalAlpha=(onder?.28:1)*min(1,.55+(5-s.m)*.16)*(1-.62*dag);
  if(s.m<2&&!onder){const g=r*8;x.drawImage(haloVan(s.c),px-g/2,py-g/2,g,g)}
  x.fillStyle=`rgb(${s.c})`;x.beginPath();x.arc(px,py,r,0,7);x.fill();if(s.eigen&&s.m<2.6)naamlijst.push([s,px,py,r])}
 x.globalAlpha=1;
 for(const d of diep){if(d.m>6.1&&d!==doel)continue;const p=proj(d.v);if(!p)continue;const o=dot(d.v,U)<0?.35:1;x.globalAlpha=.7*o;x.drawImage(gloed,p[0]-11,p[1]-11,22,22);x.globalAlpha=o;x.strokeStyle='#cfe3dc';x.lineWidth=1;x.setLineDash([2,3]);x.beginPath();x.arc(p[0],p[1],9,0,7);x.stroke();x.setLineDash([]);x.globalAlpha=1;naamlijst.push([d,...p,9])}
 const zon=obj['p:Sun'];
 for(const q of planeten){if(q.m>6.5&&q!==doel)continue;const p=proj(q.v);if(!p)continue;const c=PK[q.b],o=dot(q.v,U)<0?.35:1,schijf=q.b==='Moon'||q.b==='Sun',r=schijf?max(9,.26*G*f):max(3,(3.2-q.m)*.75);x.globalAlpha=o;const g=r*(schijf?5:8);x.drawImage(haloVan(c),p[0]-g/2,p[1]-g/2,g,g);
  if(q.b==='Moon'){const n=[dot(zon.v,R)-dot(q.v,R)*dot(zon.v,q.v),-(dot(zon.v,Op)-dot(q.v,Op)*dot(zon.v,q.v))];x.save();x.translate(...p);x.rotate(atan2(n[1],n[0]));x.fillStyle='#2b3837';x.beginPath();x.arc(0,0,r,0,7);x.fill();x.fillStyle=`rgb(${c})`;x.beginPath();x.arc(0,0,r,-PI/2,PI/2);const k=1-2*q.deel;x.ellipse(0,0,abs(k)*r,r,0,PI/2,-PI/2,k>0);x.fill();x.restore()}
  else{x.fillStyle=`rgb(${c})`;x.beginPath();x.arc(...p,r,0,7);x.fill()}x.globalAlpha=1;naamlijst.unshift([q,...p,r])}
 for(const[o,px,py,r]of naamlijst){const a=dot(o.v,U)<0?.4:1,pl=o.soort==='planeet';label(o.naam.replace(/ \(.*/,''),px+r+6,py+5,(pl?'600 15px':'500 13px')+' "Instrument Sans",sans-serif',pl?'#fff':'#d4e4df',a)}
 Ruimte.teken(x,proj,label,f);
 if(figAan)for(const b of beelden){if(b.rang>2&&fov>50&&b!==focus||dot(b.v,F)<.4)continue;const p=proj(b.v);if(p){x.font='600 18px "Sofia Sans Extra Condensed",sans-serif';const w=x.measureText(b.naam).width;naamvak.push([p[0]-w/2-8,p[1]-24,p[0]+w/2+8,p[1]+14,b]);label(b.naam,p[0]-w/2,p[1],x.font,b===focus?'#ff9a8a':'#8fc0b8',dot(b.v,U)<0?.35:.9)}}
 // horizon
 const rand=[];for(let a=0;a<=360;a+=3){const w=eqj([sin(a*G),cos(a*G),0]);rand.push(proj(w))}x.strokeStyle='#eef4ec';x.globalAlpha=.5;x.lineWidth=1.2;x.beginPath();let vo=null;for(const p of rand){if(p)vo?x.lineTo(...p):x.moveTo(...p);vo=p}x.stroke();x.globalAlpha=1;
 ['N','NO','O','ZO','Z','ZW','W','NW'].forEach((t,i)=>{const p=proj(eqj([sin(i*45*G),cos(i*45*G),0]));if(p){x.font='800 24px "Sofia Sans Extra Condensed",sans-serif';x.fillStyle='#eef4ec';x.textAlign='center';x.fillText(t,p[0],p[1]+26);x.textAlign='left'}});
 if(punt){const k=(performance.now()-punt.t)/1500;if(k<1){x.globalAlpha=1-k;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(punt.x,punt.y,12+k*26,0,7);x.stroke();x.globalAlpha=1}}
 wijs()}
function wijs(){if(!doel)return;const h=hoek(doel.v,F);if(h<5)return;let dx=dot(doel.v,R),dy=-dot(doel.v,Op);const l=hypot(dx,dy)||1;dx/=l;dy/=l;const p=proj(doel.v);const r=78;x.save();x.translate(mx+dx*r,my+dy*r);x.rotate(atan2(dy,dx));x.fillStyle='#ff7561';x.beginPath();x.moveTo(20,0);x.lineTo(-6,-13);x.lineTo(-1,0);x.lineTo(-6,13);x.fill();x.restore();if(p){x.strokeStyle='#ff7561';x.lineWidth=2;x.beginPath();x.arc(...p,18,0,7);x.stroke()}}

// ---- wat zit er in de ring?
function zoekDoel(rx=F,tik=false){if(!tik&&doel&&hoek(doel.v,rx)<(doel.soort==='beeld'?9:min(6,max(1.4,62/f/G))))return doel;{const r=(tik?30:26)/f/G;let b=null,h=r;for(const o of [...planeten.filter(p=>p.m<6.5),...diep.filter(d=>d.m<6.1),...Ruimte.sats.filter(q=>q.zicht&&q.licht&&(Ruimte.INFO[q.nr]||q.m<4))]){const a=hoek(o.v,rx);if(a<h+(o.soort==='planeet'?r*.4:0)){h=a;b=o}}for(const q of sterren){if(q.m>6.6)break;const a=hoek(q.v,rx)+q.m*r*.06+(q.cat?r*.15:0);if(a<h){h=a;b=q}}if(b&&!(doel&&doel.soort==='beeld'&&!tik&&hoek(doel.v,rx)<9))return b}const lim=min(5,max(1.2,52/f/G));let best=null,bs=99;const kijk=(o,extra=0)=>{const h=hoek(o.v,rx);if(h>lim+extra)return;const s=h/lim+max(-3,o.m)*.11;if(s<bs){bs=s;best=o}};
 if(doel&&hoek(doel.v,rx)<(doel.soort==='beeld'?9:lim*1.2))return doel;
 for(const p of planeten)if(p.m<6.5)kijk(p,1);for(const d of diep)if(d.m<6.1)kijk(d);for(const s of sterren){if(s.m>4.2)break;if(!s.cat)kijk(s)}
 if(best&&(best.soort!=='ster'||best.m<3.2||fov<45))return best;
 let b2=null,bh=11;for(const b of beelden){let h=hoek(b.v,rx)*.9;if(h<45)for(const l of b.lijnen)for(const p of l)h=min(h,hoek(p,rx)+b.rang*.6);if(h<bh){bh=h;b2=b}}return b2||best}
let tik=0;
function lus(t){requestAnimationFrame(lus);if(document.hidden||document.body.classList.contains('laag')||$('info').classList.contains('open')&&tik++%12)return;basis();teken();
 if(volg_&&mode==='vrij'&&!reis&&!vingers.size){const k=azalt(volg_.v);az=mod(az+verschil(k.az,az)*.08);alt+=(max(-20,min(88,k.alt))-alt)*.08}if(tik%10===0)Tour.bijwerken();if(tik++%5===0&&!$('app').hidden){const k=azalt(F);$('koers').textContent=(w=>w[0].toUpperCase()+w.slice(1))(wind(k.az));$('hoogte').textContent=k.alt<-2?'onder de horizon':round(k.alt)+'° hoog';if(mode==='ar'){const c=kompasStand();if($('kompasknop').dataset.s!==c){$('kompasknop').dataset.s=c;$('kompasknop').lastChild.textContent=BT.t({goed:'koGoed',matig:'koMatig',onbekend:'koOnbekend'}[c])}}
  const v=zoekDoel();if(v!==vang){vang=v;if(v&&v===doel)navigator.vibrate?.(30)}$('ring').classList.toggle('raak',!!vang);
  if(lijnDoel){$('vang').firstChild.textContent=lijnDoel.naam.replace(/ \(.*/,'');$('vang').lastChild.textContent='';return}const ver=doel?hoek(doel.v,F):0;$('vang').firstChild.textContent=doel&&vang!==doel?doel.naam:vang?.naam||'';$('vang').lastChild.textContent=doel&&vang!==doel?`volg de pijl, nog ${round(ver)}°`:vang?vang.type:''}}

// ---- uitleg
const tijd=d=>d.toLocaleTimeString('nl-NL',{timeZone:Plek.tz,hour:'2-digit',minute:'2-digit'});
const WINDE=['north','north-east','east','south-east','south','south-west','west','north-west'],STE=[[-3,'extremely bright'],[0,'very bright'],[1.6,'bright, even in a city'],[3.2,'easy to see'],[4.6,'only in a dark sky'],[6,'just visible, from a really dark place'],[10,'only with binoculars or a telescope'],[99,'only with a large telescope']];
function opkomst(o,en){const{alt:h}=azalt(o.v);try{if(o.b==='Earth'||o.soort==='sat')return'';let b=WERELD[o.b]?.ouder||o.b;if(!b){A.DefineStar(A.Body.Star1,mod(o.ra??atan2(o.v[1],o.v[0])/G)/15,o.de??asin(o.v[2])/G,1000);b=A.Body.Star1}const e=A.SearchRiseSet(b,obs,h>0?-1:1,nu(),1.1);if(!e)return en?h>0?'Never sets here':'Never rises here':h>0?'Gaat hier niet onder':'Komt hier niet op';const d=e.date;return(en?h>0?'Sets at ':'Rises at ':h>0?'Gaat onder om ':'Komt op om ')+tijd(d)+(Plek.dagnr(d)!==Plek.dagnr(nu())?en?' (tomorrow)':' (morgen)':'')}catch{return''}}
const sterkte=m=>m<-3?'extreem helder':m<0?'zeer helder':m<1.6?'helder, ook in de stad':m<3.2?'goed te zien':m<4.6?'alleen bij donkere hemel':m<6?'net zichtbaar, op een echt donkere plek':m<10?'alleen met verrekijker of telescoop':'alleen met een grote telescoop';
const lichtjaar=l=>l<100?nl(l,1):nl(l<1000?round(l/10)*10:round(l/100)*100);

// sterrenbeeld: maand waarin hij om 21 uur op zijn hoogst staat, uit zijn rechte klimming. En hoe hoog hij op jouw plek komt
const maandNr=o=>{const ra=mod(atan2(o.v[1],o.v[0])/G);return new Date(Date.UTC(2027,2,22)+61e6+mod(ra-135)/360*365.2422*864e5).getUTCMonth()};
const besteMaand=o=>new Date(Date.UTC(2027,maandNr(o),15)).toLocaleDateString(BT.en?'en-GB':'nl-NL',{month:'long',timeZone:'UTC'});
const opPlek=o=>{const d=asin(o.v[2])/G,h=round(90-abs(plek.lat-d)),l=-90+abs(plek.lat+d),t=BT.t;return h<=0?t('bdNooit'):l>3?t('bdAltijd'):t(h<15?'bdLaag':'bdTot',{n:h})};
let model=null,nuOpen=null;const ctx={sterren,obj,open:o=>open(o)};
const vers=id=>{const c=$(id),n=c.cloneNode(false);c.replaceWith(n);if(id==='pl'){model?.stop();model=null}const her=()=>{if(nuOpen&&!document.hidden)held(nuOpen)};document.hidden?document.addEventListener('visibilitychange',her,{once:true}):setTimeout(her,300);bewaakt(id)};
const bewaakt=id=>$(id).addEventListener(id==='gl'?'kapot':'webglcontextlost',()=>vers(id),{once:true});bewaakt('gl');bewaakt('pl');
function held(o){ // bovenste beeld: model, foto of sterrenbeeld
 const h=$('beeld'),kn=$('keuze'),kl=h.querySelector('small');Render.stop();model?.stop();for(const i of['gl','pl','fig','foto'])$(i).hidden=true;kn.innerHTML='';kn.onclick=null;
 const w=o.soort==='planeet'?WERELD[o.b]:null,knop=(t,v,aan)=>`<button data-v="${v}" aria-pressed="${!!aan}" class="${aan?'aan':''}">${t}</button>`,kies=b=>kn.querySelectorAll('button').forEach(q=>{q.classList.toggle('aan',q===b);q.setAttribute('aria-pressed',q===b)});
 const oud=r=>{$('gl').hidden=false;if(!Render.toon($('gl'),r,mod((o.ra||40)*.137,1)))kl.textContent='Je telefoon kan deze render niet tonen.'};
 if(w?.model){$('pl').hidden=false;model??=Modellen.maak($('pl'));if(!model){$('pl').hidden=true;kl.textContent='Je telefoon kan het 3D-model niet tonen.';return}
  const i=o.maan?{phase_angle:0}:A.Illumination(o.b,A.MakeTime(nu())),fa=i.phase_angle*G;let rechts=1;if(o.b==='Moon')rechts=A.MoonPhase(A.MakeTime(nu()))<180?1:-1;else if(!o.maan&&(o.b==='Venus'||o.b==='Mercury'))rechts=A.Elongation(o.b,A.MakeTime(nu())).visibility==='evening'?1:-1;
  const echt={licht:[rechts*sin(fa),0,cos(fa)],...(o.b==='Saturn'?{tilt:-i.ring_tilt,kantel:0,rol:0}:{})},E=BT.en,bij=E?'Drag to turn, pinch to zoom.':'Sleep opzij om te draaien, knijp om in te zoomen.';
  const toon=v=>{const maan=MAANTXT[v];if(v==='nu'){model.toon(w.model,echt).catch(mis);kl.textContent=(E?'Lit the way it is right now, seen from Earth. ':`Zo is ${o.b==='Moon'?'hij':o.naam} nu verlicht, gezien vanaf de aarde. `)+bij}else{model.toon(v).catch(mis);kl.textContent=E?(maan?'This is Venus seen by radar, below clouds that never open.':`3D model${w.model==='uranus'||w.model==='neptune'?', coloured from Voyager 2 data':' with real maps from space probes'}. ${bij}`):maan?maan[1]:`${{uranus:'3D-model, ingekleurd naar gegevens van Voyager 2 en telescopen.',neptune:'3D-model naar foto’s van Voyager 2, deels aangevuld.',europa:'3D-model met echte kaarten, kleuren versterkt.',io:'3D-model met echte kaarten, kleuren versterkt.',earth:'3D-model met echte kaarten, zonder wolken.'}[w.model]||'3D-model met echte kaarten van ruimtesondes.'} ${bij}`}},mis=()=>kl.textContent=E?'The map could not load. Check your connection.':'De kaart kon niet laden. Controleer je verbinding.';
  const l=(w.modellen||[[w.model,o.b==='Moon'?E?'Lit from the side':'Van opzij belicht':E?WERELD_EN[o.b].naam:o.naam]]).slice(),metNu=['Moon','Venus','Mercury','Saturn','Mars'].includes(o.b);
  if(o.b==='Moon')kn.innerHTML=knop(E?'As it is now':'Zoals nu','nu',1)+knop(l[0][1],l[0][0]);else{kn.innerHTML=l.map(([v,t],j)=>knop(E&&o.b==='Venus'?['Clouds','Below the clouds'][j]:t,v,!j)).join('')+(metNu?knop(E?'As it is now':'Zoals nu','nu'):'');if(l.length===1&&!metNu)kn.innerHTML=''}
  kn.onclick=e=>{const b=e.target.closest('button');if(b){kies(b);toon(b.dataset.v)}};toon(o.b==='Moon'?'nu':l[0][0]);return}
 if(o.klein){$('foto').hidden=false;$('foto').src=`plan/${o.b}.webp`;$('foto').alt=o.naam;kl.textContent=BT.en?'Drawn from measurements, not a photo.':'Getekend naar metingen, geen foto.';return}
 if(o.soort==='sat'){$('fig').hidden=false;Ruimte.kaart($('fig'),o);kl.textContent=Ruimte.vers()&&o.r?'Waar hij nu boven de aarde hangt. De lijn is het rondje van anderhalf uur.':BT.t('saKaart');return}
 if(o.soort==='beeld'){$('fig').hidden=false;figuur(o);kl.textContent=(o.k==='UMa'?'Getekend uit de echte sterposities. Wit: de steelpan.':'Getekend uit de echte sterposities.')+(plek.lat<0&&asin(o.v[2])/G>plek.lat+3?' '+BT.t('bdOm'):'');return}
 if(o.soort==='ster'){const q=Diepte.ster(o),vm=STERVORM[o.hip]||{},W=q.T,k=W>9000?[.7,.81,1]:W>7400?[.86,.91,1]:W>6000?[1,.93,.78]:W>5100?[1,.83,.5]:W>4200?[1,.66,.34]:[1,.43,.15];oud({k:'ster',c:k,cel:q.L>8000&&W<5000?1:W<4200?.85:W<5100?.65:W<6500?.4:W<8000?.15:.05,...vm});kl.textContent=`Impressie op basis van temperatuur en grootte. Van bijna geen enkele ster bestaat een scherpe foto. ${vm.bij?VORMTXT.bij:vm.plat?VORMTXT.plat:''}`;return}
 const d=o.soort==='diep'?DIEPDIEP[o.id.slice(2)]:null,foto=()=>{Render.stop();$('gl').hidden=true;$('foto').hidden=false;$('foto').src='tex/'+d.foto;$('foto').alt='Foto van '+o.naam;kl.textContent=`Echte foto, lang belicht. Met je oog zie je minder kleur. Foto: ${d.wie}.`},rend=()=>{$('foto').hidden=true;oud(o.r);kl.textContent=o.b==='Sun'?'Render. Kijk nooit rechtstreeks in de echte zon.':'Render, geen foto.'};
 if(d?.foto)foto();else rend()} // is er een echte foto, dan alleen die
// ---- lagen boven op de uitleg: de reis en het rondlopen. De terugknop sluit steeds de bovenste.
const kanReis=o=>o.soort!=='beeld'&&o.soort!=='sat'&&o.b!=='Earth'&&!o.klein,lagen=[];let naLaag=null;
// ga je vanuit de hemel naar je basis, dan gaat elk menu dicht en kom je straks terug bij een schone hemel. Alleen een infopagina blijft open: die was je aan het lezen
function schoon(){if(over)return;wissel();if(!document.querySelector('.vel.open')||$('info').classList.contains('open'))return;stapel.length=0;Render.stop();model?.stop();Diepte.stop();nuOpen=null;document.querySelectorAll('.vel').forEach(v=>v.classList.remove('open'));terug=null;plaats()}
function laag(n,f,klaar,spel=n==='veld'||n==='basis'||n==='reus'||n==='opening'){if(n==='basis'&&!lagen.length)schoon();if(spel)Scherm.aan();try{speechSynthesis.cancel()}catch{}Geluid.stop();lagen.push({n,klaar,spel});document.body.classList.add('laag');duw();f()}
function laagDicht(){if(lagen.at(-1)?.n==='veld'&&Veld.terug()){duw();return true}if(lagen.at(-1)?.n==='reus'&&Reus.terug()){duw();return true}if(lagen.at(-1)?.n==='basis'&&Basis.terug()){duw();return true}const l=lagen.pop();if(!l)return false;Stem.stil();({loop:Loop,basis:Basis,veld:Veld,reus:Reus,opening:Opening}[l.n]||Reis).dicht();if(lagen.at(-1)?.n==='basis')Klank.basis(1);if(!lagen.length)document.body.classList.remove('laag');l.klaar?.();const f=naLaag;naLaag=null;f?.();if(!lagen.some(l=>l.spel))Scherm.uit();if(!lagen.length&&!f&&l.n==='basis'&&hd&&!ingebed&&!document.querySelector('.vel.open')){const n=hd;hd=0;hap(n)}return true}
// panelen over de hemel (tour, tijdmachine, datum): één tegelijk, en de terugknop sluit ze
let pan=null,panH=0,wisselt=false;const rustig=(f,n=0)=>negeer&&n<25?setTimeout(()=>rustig(f,n+1),40):f();
const wissel=()=>{const f=pan;if(f){wisselt=true;pan=null;try{f()}finally{wisselt=false}}},paneel=f=>{pan=f;if(ingebed)return;rustig(()=>{if(pan!==f||panH)return;try{history.pushState({p:1},'');panH=1}catch{}})},paneelWeg=()=>{if(wisselt)return;pan=null;if(panH){panH=0;rustig(()=>{negeer++;try{history.back()}catch{negeer--}})}};
// uitleg bovenop een lopende reis: sluiten brengt je terug in de reis
let over=null;const overDicht=()=>{const t=over;over=null;document.body.classList.remove('over');document.body.classList.add('laag');stapel.length=0;sluit(true);if(t&&t!==' ')vel(t)};
function overOpen(o){const t=document.querySelector('.vel.open')?.id||'';over=t||' ';document.body.classList.remove('laag');document.body.classList.add('over');document.querySelectorAll('.vel').forEach(v=>v.classList.remove('open'));duw();open(o,true)}
const stapel=[];let hd=0,negeer=0;
// Teruggaan komt pas even later aan. Duw je in die tussentijd een nieuwe stap, dan gaat hij díe terug en gooit de volgende 'terug' je uit het spel. Dus wacht een nieuwe stap (stapW) tot het teruggaan klaar is
let stapW=0;const zet=()=>{for(;stapW>0;stapW--)try{history.pushState({d:hd-stapW+1},'')}catch{}},duw=()=>{if(ingebed)return;hd++;stapW++;if(!negeer)zet();else if(stapW===1)rustig(zet)},
 staKan=b=>typeof Staan!=='undefined'&&Staan.kan(b),
 hap=n=>{const m=min(n,stapW);stapW-=m;n-=m;if(n<1)return;negeer++;try{history.go(-n)}catch{negeer--}},stapTerug=()=>rustig(()=>{zet();history.back()});
function open(o,terugkeer){if(!o)return;Avond.gevonden(o);const was=$('info').classList.contains('open')?nuOpen:null;if(!was)stapel.length=0;else if(!terugkeer&&was!==o)stapel.push(was);$('terug').hidden=!stapel.length;$('info').classList.toggle('metterug',!!stapel.length);if(stapel.length)$('terug').setAttribute('aria-label','Terug naar '+stapel.at(-1).naam);
 if(!terugkeer&&(was?was!==o:!hd))duw();nuOpen=o;Diepte.stop();const k=azalt(o.v),feit=[],st=o.hip&&STERTEKST[o.hip];let t=o.t,h=o.h;
 const kwijt=o.soort==='sat'&&(!Ruimte.vers()||!o.r);feit.push(['Nu aan de hemel',kwijt?BT.t('saOnb'):k.alt>0?`${round(k.alt)}° hoog, ${wind(k.az)}`:'Onder de horizon'],['Opkomst en ondergang',opkomst(o)]);
 if(o.b==='Earth')feit.length=0;if(o.soort==='planeet'){feit.push(['Grootte',o.groot]);if(o.b!=='Sun'&&o.b!=='Earth')feit.push(['Helderheid',sterkte(o.m)])}
 if(o.soort==='sat')!kwijt&&feit.push(['Helderheid',o.licht&&o.m<7?sterkte(o.m):'nu niet te zien, hij krijgt geen zonlicht']);if(o.soort==='diep')feit.push(['Afstand',o.afst],...(o.m<50?[['Helderheid',sterkte(o.m)]]:[]));
 if(o.soort==='ster'){t=st?.[0]||`${o.cat?`Deze ster heeft geen eigen naam. In de sterrencatalogus van de Hipparcos-satelliet heet hij ${o.naam}. Het is e`:'E'}en ${o.type.toLowerCase()}${BEELDNL[o.beeld]?` in het sterrenbeeld ${BEELDNL[o.beeld]}`:''}. ${o.bv>.8?'De warme kleur betekent dat hij koeler is dan de zon.':o.bv<.3?'De blauwwitte kleur betekent dat hij veel heter is dan de zon.':'Qua kleur lijkt hij op de zon.'}`;h=st?.[1];if(o.lj)feit.push(['Afstand','ongeveer '+lichtjaar(o.lj)+' lichtjaar']);feit.push(['Helderheid',sterkte(o.m)])}
 if(o.soort==='beeld'){const bt=BEELDTEKST[o.k],he=sterren.find(s=>s.beeld===o.k);t=bt?.[0]||`Een officieel sterrenbeeld, in het Latijn ${o.la}. De sterren lijken bij elkaar te staan, maar staan op heel verschillende afstanden.`;h=bt?.[1];feit.length=1;feit.push([BT.t('bdPlek'),opPlek(o)],[BT.t('bdMaand'),BT.t('bdMaandT',{m:besteMaand(o)})],['Helderste ster',he?.naam||'geen heldere'],['Latijnse naam',o.la])}
 const d=Diepte.bouw(o,ctx),wk=o.soort==='planeet'&&o.b!=='Sun',onder=over?lagen.at(-1)?.n:'';$('info').classList.toggle('wereld',wk);
 $('tekst').innerHTML=wk?wereldKaart(o,k,onder):`<h2>${esc(o.naam).replace(/([a-z])(stelsel|driehoek)\b/g,'$1&shy;$2')}</h2><p class="ty">${esc(o.type)}</p><p class="kort">${esc(t)}</p><div class="doe"><button class="vol" id="wijsaan">Wijs aan</button><button class="leeg" id="lees" hidden>Lees voor</button>${kanReis(o)?'<button class="leeg breed" id="vlieg">Vlieg erheen</button>':''}</div>${window.Stelsel?.rij(o)||''}${h?`<p class="herken"><b>${o.b==='Sun'?'Let op.':'Zo herken je hem.'}</b> ${esc(h)}</p>`:''}<dl>${feit.filter(a=>a[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
 const oud=$('diep'),nw=oud.cloneNode(false);oud.replaceWith(nw);nw.innerHTML=(d.nav.length?`<nav class="hopw" aria-label="Onderwerpen"><div class="hop">${d.nav.map(([i,n])=>`<button data-h="d-${i}">${n}</button>`).join('')}</div></nav>`:'')+d.html;
 if(d.nav.length)nw.querySelector('.hop').onclick=e=>{const b=e.target.closest('button');if(b)nw.querySelector('#'+b.dataset.h)?.scrollIntoView({behavior:'smooth',block:'start'})};
 if($('vlieg'))$('vlieg').onclick=()=>App.reis(o);if($('sta'))$('sta').onclick=()=>onder?(sluit(),setTimeout(()=>App.sta(o.b),260)):App.sta(o.b);{const b=nw.querySelector('.loopt');if(b){b.onclick=()=>{const q=o.soort==='ster'?Diepte.sterLand(o):o.b;if(q)laag('loop',()=>Loop.open(q,App))};const p=!o.klein&&Smid.plek(o.soort==='ster'?{n:o.naam.replace(/ \(.*/,''),ster:o,o}:{n:o.naam,w:o.b,o});if(p)setTimeout(()=>{if(!b.isConnected||b.parentNode.querySelector('.speelt')||$('info').querySelector('[data-hm^="plan:"]'))return;const s=document.createElement('button');s.className='leeg speelt';s.textContent=BT.t(p.hip?'heLandS':'heLand',{n:p.naam});s.onclick=()=>App.landen(p,{});b.after(s)},80)}}$('wijsaan').hidden=o.b==='Earth'||o.klein&&!WERELD[o.b].ouder||o.soort==='sat'&&(!Ruimte.vers()||!o.r);$('wijsaan').onclick=()=>metPlek(()=>{sluit();naar(o)});if(!o.klein)window.HemelScherm?.info(o);if(wk)for(const q of $('tekst').querySelectorAll('.hstrook'))$('tekst').querySelector('.zes').before(q);vel('info');held(o);d.start(nw);volg(nw);if(!wk||!BT.en)spraak([o.naam+'.',t,...d.lees])}
// de kaart van een wereld: naam, twee knoppen, zes getallen, en waar hij aan jouw hemel staat. De uitklapbare delen eronder komen uit diepte.js
function wereldKaart(o,k,onder){const b=o.b,t_=BT.t,e=BT.en,w=Feit.van(b),aarde=b==='Earth',kan=!aarde&&(!onder||onder==='basis')&&(staKan(b)||Loop.kan(b)),los=w.klein&&!w.ouder,km=los?Onderweg.bij(b).d:o.au*149597870.7,li=km/299792.458,n=Feit.nl;
 const z=[[Feit.temp(b),t_(w.gasreus?'wkTempW':w.tgem!=null?'wkTemp':'wkTemp2')],[Feit.zwaar(b)+' '+t_('wkAarde'),t_(w.g<.001?'wkWeg':'wkZwaar',{n:Feit.hoog(w.g)})],[w.druk,t_('wkLucht')],[Feit.dag(b),t_('wkDag')],[Feit.jaar(b),b==='Moon'?t_('wkRond'):w.ouder?t_('wkJaarM',{n:Feit.van(w.ouder).naam||obj['p:'+w.ouder].naam}):t_('wkJaar')]];
 if(!aarde)z.push([(b==='Moon'?n(round(km/1000)*1000):n(km/1e6)+' '+t_('wkMln'))+' km',t_(los?'wkVerG':'wkVer',{t:li<60?n(li,1)+' '+t_('wkSec'):li<5400?n(li/60)+' '+t_('wkMin'):n(li/3600,1)+' '+t_('wkUur')})]);
 const kijk=los?[[t_('wkHelder'),e?STE.find(q=>o.m<q[0])[1]:sterkte(o.m)]]:[[t_('wkNu'),k.alt>0?`${round(k.alt)}° ${t_('wkHoog')}, ${e?WINDE[round(mod(k.az)/45)%8]:wind(k.az)}`:t_('wkOnder')],[t_('wkOp'),opkomst(o,e)],[t_('wkHelder'),e?STE.find(q=>o.m<q[0])[1]:sterkte(o.m)]];
 return`<h2>${esc(e?w.naam:o.naam)}</h2><p class="ty">${esc(e?w.type:o.type)}</p>${kan||kanReis(o)&&!onder?`<div class="wdoe">${kan?`<button class="vol" id="sta">${t_(w.gasreus?'wkDuik':'wkSta')}</button>`:''}${kanReis(o)&&!onder?`<button class="leeg" id="vlieg">${t_('wkVlieg')}</button>`:''}</div>`:''}<dl class="zes">${z.map(([a,c])=>`<div><dd>${a}</dd><dt>${c}</dt></div>`).join('')}</dl><p class="kort">${esc(e?w.t:o.t)}</p><div class="kijkz">${aarde?'':`<h3>${t_('wkKijk')}</h3><dl>${kijk.filter(q=>q[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${esc(c)}</dd></div>`).join('')}</dl><p class="herken">${esc(e?w.h:o.h)}</p>`}<div class="doe"><button class="leeg" id="wijsaan">${t_('wkWijs')}</button><button class="leeg" id="lees" hidden>Lees voor</button></div></div>`}
let vg=null;function volg(nw){vg?.disconnect();const b=[...nw.querySelectorAll('.hop button')];vg=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){b.forEach(q=>q.classList.toggle('aan',q.dataset.h===e.target.id));const q=b.find(q=>q.dataset.h===e.target.id),n=q?.parentElement;if(n)n.scrollTo({left:q.offsetLeft-n.clientWidth/2+q.clientWidth/2,behavior:'smooth'})}},{root:$('info'),rootMargin:'-25% 0px -65% 0px'});for(const q of b){const e=nw.querySelector('#'+q.dataset.h);if(e)vg.observe(e)}}
// getallen, eenheden en formules zo schrijven dat een stem ze goed uitspreekt
const spreek=t=>{t=t.trim().replace(/(\d)\.(?=\d{3})/g,'$1').replace(/−/g,'min ').replace(/ ?°C/g,' graden').replace(/km\/u/g,'kilometer per uur').replace(/(\d) km\b/g,'$1 kilometer').replace(/CO₂/g,'C O 2').replace(/[₂₃₄]/g,c=>({'₂':2,'₃':3,'₄':4}[c]));return/[.!?]$/.test(t)?t:t+'.'};
const stemNL=()=>self.speechSynthesis?.getVoices().find(v=>/^nl/i.test(v.lang)),zinnen=l=>l.filter(Boolean).map(q=>spreek(Diepte.kaal(q))).join(' ').replace(/([.!?])\s+(?=\S)/g,'$1\n').split('\n').filter(q=>/\p{L}/u.test(q));
function spreekUit(l){const v=stemNL();if(!v)return false;speechSynthesis.cancel();for(const t of zinnen(l)){const u=new SpeechSynthesisUtterance(t);u.lang='nl-NL';u.voice=v;speechSynthesis.speak(u)}return true}
function spraak(l){const k=$('lees'),S=self.speechSynthesis;if(!S)return;const stem=()=>S.getVoices().find(v=>/^nl/i.test(v.lang)),toon=()=>{if($('lees')){$('lees').hidden=false;$('lees').title=stem()?'':'Geen Nederlandse stem op dit toestel'}};toon();S.onvoiceschanged=toon;let aan=false;k.onclick=()=>{if(!stem()){meld('Je telefoon heeft geen Nederlandse stem. Die zet je aan bij de instellingen voor toegankelijkheid.');return}S.cancel();if(aan){aan=false;k.textContent='Lees voor';return}aan=true;k.textContent='Stop';const z=l.filter(Boolean).map(q=>spreek(Diepte.kaal(q))).join(' ').replace(/([.!?])\s+(?=\S)/g,'$1\n').split('\n').filter(q=>/\p{L}/u.test(q));z.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang='nl-NL';u.voice=stem();u.rate=1;if(i===z.length-1)u.onend=()=>{aan=false;k.textContent='Lees voor'};S.speak(u)})}}
function figuur(o){const c=$('fig'),w=c.clientWidth,h=c.clientHeight,d=min(devicePixelRatio||1,2.5),g=c.getContext('2d');c.width=w*d;c.height=h*d;g.scale(d,d);
 const al=o.lijnen.flat(),m=norm(al.reduce((a,b)=>a.map((v,i)=>v+b[i]),[0,0,0])),e=norm(kruis([0,0,1],m)),n=kruis(m,e),P=v=>{const z=dot(v,m);return[-dot(v,e)/z,-dot(v,n)/z]};
 const q=al.map(P),a=[0,1].map(i=>min(...q.map(p=>p[i]))),b=[0,1].map(i=>max(...q.map(p=>p[i]))),s=min((w-90)/(b[0]-a[0]),(h-150)/(b[1]-a[1])),S=v=>{const p=P(v);return[w/2+(p[0]-(a[0]+b[0])/2)*s,h/2-4+(p[1]-(a[1]+b[1])/2)*s]};
 for(const t of sterren){if(dot(t.v,m)<.6)continue;const p=S(t.v),lid=t.beeld===o.k;g.globalAlpha=lid?1:.4;g.fillStyle=`rgb(${t.c})`;const r=max(.6,(5.2-t.m)*.75);if(lid&&t.m<3){g.drawImage(haloVan(t.c),p[0]-r*4,p[1]-r*4,r*8,r*8)}g.beginPath();g.arc(...p,r,0,7);g.fill()}
 g.globalAlpha=.9;g.strokeStyle='#ff7561';g.lineWidth=1.8;for(const l of o.lijnen){g.beginPath();l.forEach((v,i)=>g[i?'lineTo':'moveTo'](...S(v)));g.stroke()}g.globalAlpha=1;if(o.k==='UMa'){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();[67301,65378,62956,59774,58001,53910,54061,59774].forEach((h,i)=>g[i?'lineTo':'moveTo'](...S(obj['s:'+h].v)));g.stroke()}
 g.font='500 13px "Instrument Sans",sans-serif';const vk=[];for(const t of sterren.filter(t=>t.beeld===o.k&&t.eigen&&t.m<3.4).slice(0,8)){const p=S(t.v),nm=t.naam.replace(/ \(.*/,''),br=g.measureText(nm).width,lx=p[0]+10+br>w-8?p[0]-10-br:p[0]+10,k=[lx,p[1]-12,lx+br,p[1]+6];if(vk.some(v=>k[0]<v[2]&&k[2]>v[0]&&k[1]<v[3]&&k[3]>v[1]))continue;vk.push(k);g.lineWidth=3;g.strokeStyle='#03090b';g.strokeText(nm,lx,p[1]+4);g.fillStyle='#eef4ec';g.fillText(nm,lx,p[1]+4)}}
let terug=null;
function vel(i){if(!$('tipje').hidden)tipWeg();terug??=document.activeElement;document.querySelectorAll('.vel').forEach(v=>{v.classList.toggle('open',v.id===i);v.scrollTop=0});plaats()}
let vraagt=false;const toonVel=i=>{vraagt=i==='plekv';if(!hd)duw();vel(i)};
addEventListener('popstate',()=>{if(negeer){negeer--;return}if(!hd&&panH){panH=0;wissel();return}hd=max(0,hd-1);if(over){if($('info').classList.contains('open')&&stapel.length)open(stapel.pop(),true);else overDicht();return}if(laagDicht())return;if($('info').classList.contains('open')&&stapel.length)open(stapel.pop(),true);else sluit(true)});
function sluit(vanHist){if(over&&vanHist!==true){const n=stapel.length+1;if(!ingebed){hd=max(0,hd-n);hap(n)}return overDicht()}if(hd&&vanHist!==true){const n=hd;hd=0;hap(n)}stapel.length=0;Render.stop();model?.stop();Diepte.stop();nuOpen=null;document.querySelectorAll('.vel').forEach(v=>v.classList.remove('open'));terug?.focus?.({preventScroll:true});terug=null;plaats();if(naPlek&&vraagt){const f=naPlek;naPlek=null;vraagt=false;rustig(f)}}
document.querySelectorAll('.sluit').forEach(b=>b.onclick=()=>sluit());$('terug').onclick=()=>{if(hd&&!ingebed)stapTerug();else open(stapel.pop(),true)};addEventListener('keydown',e=>{if(e.key==='Escape')sluit()});

// ---- suggesties en zoeken
const zonhoog=()=>azalt(obj['p:Sun'].v).alt,zicht=o=>{const{alt:h}=azalt(o.v),z=zonhoog();if(h<8)return false;if(o.soort==='sat')return!!o.licht&&z<-4;if(o.b==='Moon')return true;const ver=hoek(o.v,obj['p:Sun'].v);if(z>-1)return o.b==='Venus'&&h>12&&ver>35;if(z>-6)return o.m<.2&&o.soort!=='beeld'&&ver>14;return z<-11||o.m<3.2};
let donkerOm=null,gewaarschuwd=false;const tijdtekst=()=>nu().toLocaleString('nl-NL',{timeZone:Plek.tz,weekday:'long',...(abs(schuif)>144?{day:'numeric',month:'long',year:'numeric'}:{}),hour:'2-digit',minute:'2-digit'});
const zonEcht=()=>{const t=A.MakeTime(new Date()),e=A.Equator('Sun',t,obs,true,true);return A.Horizon(t,obs,e.ra,e.dec).altitude};
// vanavond om 21:00, of later als het dan nog niet donker is
let avK='',avV=0;function avondT(){const n=Date.now(),k=[plek.lat,plek.lon,Math.floor(n/3e5)].join();if(k===avK)return avV;const hier=new A.Observer(plek.lat,plek.lon,10),zoek=h=>{try{return A.SearchAltitude('Sun',hier,-1,A.MakeTime(Plek.om(n,12)),1,h)?.date}catch{}},d=zoek(-9)||zoek(-6)||Plek.om(n+864e5,1);avK=k;return avV=new Date(Math.ceil(max(+Plek.om(n,21),+d,n)/3e5)*3e5)}
const naarAvond=()=>zetTijd((avondT()-Date.now())/36e5,'avond');
function dagcheck(){const z=zonhoog();if(z>-9){try{donkerOm=A.SearchAltitude('Sun',obs,-1,A.MakeTime(nu()),1,-10)?.date}catch{donkerOm=null}}const ze=mode==='vrij'?zonEcht():-90,keus=ze>-6&&(!schuif||schuifSoort==='avond');
 if(keus){const v=avondT(),u=Plek.wand(v).u,tk=`${schuif?'':`<span>${BT.t(ze>-1?'dgDag':'dgSchem')}</span>`}<div class="dagkeus" role="group" aria-label="${BT.t('dgKeus')}"><button data-d="nu" aria-pressed="${!schuif}">${BT.t('dgNu')}</button><button data-d="avond" aria-pressed="${!!schuif}">${BT.t(u<5?'dgNacht':'dgAvond',{t:tijd(v)})}</button></div>`;if($('tipkop').dataset.k!==tk){$('tipkop').dataset.k=tk;$('tipkop').innerHTML=tk}}
 else{delete $('tipkop').dataset.k;$('tipkop').textContent=(schuif?tijdtekst()+'. ':'')+(z>-1?`${schuif?'Dan is het':'Het is'} dag. Sterren zie je ${donkerOm?'vanaf '+tijd(donkerOm):'vannacht'}`:z>-6?'Schemering: alleen de felste zijn te zien':schuif?'Dan te zien':'Nu te zien');if(schuif)$('tipkop').insertAdjacentHTML('beforeend',` <button>${BT.t('dgTerug')}</button>`)}
 if(mode==='ar'&&z>-1&&!gewaarschuwd){gewaarschuwd=true;meld('Het is dag. Kijk nooit rechtstreeks in de zon, ook niet door je camera met een zoomlens of verrekijker.')}}
const op=o=>{const t=opkomst(o);return t?` ${t}.`:''};
function naar(o,stilte){doel=o;volg_=null;if(o.soort==='sat')Ruimte.werkBij();tips();if(stilte){const k=azalt(o.v);if(mode==='vrij')reis={t:performance.now(),az,alt,fov,naz:k.az,nalt:max(-87,min(88,k.alt)),nfov:o.soort==='beeld'?68:52};return}const k=azalt(o.v);if(mode==='vrij'){reis={t:performance.now(),az,alt,fov,naz:k.az,nalt:max(-87,min(88,k.alt)),nfov:o.soort==='beeld'?68:52};if(k.alt<0)meld(`${o.naam} staat nu onder de horizon.${op(o)}`)}
 else meld(k.alt<0?`${o.naam} staat nu onder de horizon.${op(o)}`:`Draai naar het ${wind(k.az)}en en volg de pijl.`)}
const overUren=(v,u)=>{const a=u*15.04*G,c=cos(a),s=sin(a);return azalt([v[0]*c+v[1]*s,-v[0]*s+v[1]*c,v[2]])},straks=o=>overUren(o.v,(donkerOm-nu())/36e5).alt>12; // stand op het moment dat het donker is
function tips(){if(!ALLES)return;$('basisknop').classList.toggle('punt',Smid.takenOpen()>0||Smid.sondeKlaar());const iss=obj['r:25544'],sel=[...(iss?.zicht&&iss.licht&&iss.q?.alt>8&&zonhoog()<-4?[iss]:[]),...BEKEND.map(i=>obj[i])].filter(o=>zicht(o)&&o.m<5.6).slice(0,12);if(sel.length<4&&zonhoog()>-11)for(const o of BEKEND.map(i=>obj[i]))if(sel.length<9&&!sel.includes(o)&&o.m<6&&donkerOm&&straks(o))sel.push(o);if(doel&&!sel.includes(doel))sel.unshift(doel);
 const oud=$('tips').scrollLeft;$('tips').innerHTML=(window.HemelScherm?.chip()||'')+`<button data-t="avond" class="tourk"><b>Vanavond</b><span>${esc(Avond.chip())}</span></button><button data-t="tour"><b>Avondtour</b><span>5 mooiste dingen</span></button>`+sel.map(o=>{const k=azalt(o.v);return`<button data-i="${esc(o.id)}" class="${o===doel?'aan':''}" aria-pressed="${o===doel}"><b>${esc(o.naam.replace(/ \(.*/,''))}</b><span>${!zicht(o)&&zonhoog()>-11&&donkerOm&&straks(o)?'vanavond':k.alt>0?`${wind(k.az)}, ${round(k.alt)}° hoog`:'onder de horizon'}</span></button>`}).join('');$('tips').scrollLeft=oud}
// de rij Werelden onder de hemel: tik en je hebt de kaart
const RIJ=['p:Moon','p:Mars','p:Venus','p:Mercury','p:Jupiter','m:Io','m:Europa','m:Ganymede','m:Callisto','p:Saturn','m:Titan','m:enceladus','p:Uranus','m:miranda','p:Neptune','p:Pluto','m:ceres','m:bennu'];
$('werelden').innerHTML=RIJ.map(i=>`<button data-i="${i}">${WERELD[i.slice(2)].klein?`<img class="rnd" src="plan/${i.slice(2)}.webp" alt="" loading="lazy">`:`<img src="tex/mini-${WERELD[i.slice(2)].model}.webp" alt="">`}<b>${esc(BT.en?WERELD_EN[i.slice(2)].naam.replace('The ',''):obj[i].naam)}</b></button>`).join('');$('werelden').onclick=e=>{const b=e.target.closest('button');if(b)open(obj[b.dataset.i])};
$('tips').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='basis')return HemelScherm.terug();if(b.dataset.t==='avond')return avond();if(b.dataset.t)return Tour.start();const o=obj[b.dataset.i];if(o===doel){doel=null;tips()}else naar(o)};
const plaatje=o=>{const m=o.soort==='planeet'&&WERELD[o.b].model,f=o.soort==='diep'&&DIEPDIEP[o.id.slice(2)].foto;return o.klein?`<img class="rond" src="plan/${o.b}.webp" alt="">`:m?`<img src="tex/mini-${m}.webp" alt="">`:f?`<img class="rond" src="tex/${f}" alt="">`:o.r?`<i class="kb ${o.r.k}" style="--a:rgb(${o.r.c.map(v=>round(v*255))});--c:rgb(${(o.r.c2||o.r.c).map(v=>round(v*255))})"></i>`:`<i style="${o.c?`background:rgb(${o.c});box-shadow:0 0 12px rgb(${o.c})`:'border:2px solid #8fc0b8;background:none'}"></i>`};
const rang=(o,q)=>{const n=o.naam.toLowerCase();return n===q?3:n.startsWith(q+' ')?2:n.startsWith(q)?1:0};
let kat='nu';const KATN={nu:'Nu te zien',...KAT},katL=k=>k==='hier'?Object.values(obj).filter(o=>o.soort==='planeet'&&o.b!=='Earth').sort((a,b)=>(a.au||0)-(b.au||0)):[...(k==='gat'?[obj['d:GC']]:k==='nevel'?[obj['d:M42'],obj['d:M8']]:k==='stelsel'?[obj['d:M31'],obj['d:M33']]:[]),...HEELAL.filter(h=>h[1]===k).map(h=>obj['d:'+h[0]])].filter(Boolean);
function katRijen(){$('kats').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.k===kat);if(b.dataset.k===kat)$('kats').scrollLeft=b.offsetLeft-70});$('rijen').innerHTML=`<p class="fijn">${{soort:'Wat is een gele reus, en waarom is een witte ster geen witte dwerg? Tik op een soort.',gat:'Je kunt ernaartoe vliegen en de ring van dichtbij zien.',planeet:'Van deze werelden meten we echt temperatuur en lucht. Hoe ze eruitzien, is getekend.',neutron:'De dichtste dingen die er zijn, op een zwart gat na.'}[kat]||''}</p>`+katL(kat).map(o=>`<button data-i="${esc(o.id)}">${plaatje(o)}<div>${esc(o.naam)}<span>${esc(o.type)}</span></div><em>${o.afst?esc(o.afst.replace(/^(ongeveer|voorbeeld:|naar schatting) /,'').replace('het licht was ongeveer ','').replace(/, .*/,'')):''}</em></button>`).join('')}
const zoekKaal=s=>Plek.norm(s);
// korte woorden alleen aan het begin van een woord, anders geeft ‘iss’ ook Vissen
const raakt=(o,q)=>{const l=[o.naam,o.la||'',o.type,o.id,...(ZOEKWOORD[o.id]||'').split(' ')];return q.length<4?l.some(s=>zoekKaal(s).startsWith(q)||s.split(/[^\p{L}\d]+/u).some(w=>zoekKaal(w).startsWith(q))):l.some(s=>zoekKaal(s).includes(q))||zoekKaal(ZOEKWOORD[o.id]||'').includes(q)};
function rijen(){$('kats').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kat));const q=$('q').value.trim().toLowerCase();if(!q&&kat!=='nu')return katRijen();let ond=q?Zoek.onderwerpen(q):[],bij=false;const kq=zoekKaal(q);let l=q?[...Object.values(obj),...['enceladus','miranda','ceres','bennu'].map(b=>obj['m:'+b])].filter(o=>kq&&raakt(o,kq)&&(o.soort!=='ster'||o.eigen||(o.cat&&/^hip\s?\d/.test(q)))).sort((a,b)=>rang(b,q)-rang(a,q)||(b.id==='r:25544')-(a.id==='r:25544')||a.m-b.m).slice(0,40):BEKEND.map(i=>obj[i]);
 if(q&&!l.length&&!ond.length){const b=Zoek.bijna(q);l=b.obj;ond=b.ond;bij=l.length+ond.length>0}
 const rij=o=>{const k=azalt(o.v);return`<button data-i="${esc(o.id)}">${plaatje(o)}<div>${esc(o.naam)}<span>${esc(o.type)}</span></div><em>${k.alt>0?`${wind(k.az)}<br>${round(k.alt)}° hoog`:o.soort==='sat'&&!o.q?'':'nu niet te zien'}</em></button>`};
 const top=q&&!bij&&l[0]&&(rang(l[0],q)===3||l[0].id==='r:25544')?l.shift():null,a=l.filter(o=>azalt(o.v).alt>0),b=l.filter(o=>azalt(o.v).alt<=0);$('rijen').innerHTML=(bij?`<h3>${BT.t('zoBijna')}</h3>`:'')+(top?rij(top):'')+(bij?l.map(rij).join(''):'')+ond.map(Zoek.rij).join('')+(bij?'':(a.length?`<h3>${q?'Boven de horizon':'Nu boven de horizon'}</h3>`+a.map(rij).join(''):'')+(b.length?'<h3>Onder de horizon</h3>'+b.map(rij).join(''):''))||`<p class="fijn">${BT.t('zoNiets')}</p>`}
$('q').oninput=rijen;$('q').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('rijen').querySelector('button[data-i],button[data-o]')?.click()}};$('rijen').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.o)return Zoek.open(b.dataset.o);if(b){document.activeElement?.blur?.();open(obj[b.dataset.i])}};
$('kats').innerHTML=Object.entries(KATN).map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$('kats').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k){kat=k;$('q').value='';rijen();$('lijst').scrollTop=0}};
$('zoek').onclick=()=>{$('q').value='';rijen();if(!hd)duw();vel('lijst')};

// ---- echt in het camerabeeld kijken: zoek een lichtpunt bij de tik, koppel het aan een hemelobject en herstel het kompas
const oog=document.createElement('canvas'),ox=oog.getContext('2d',{willReadFrequently:true}),Z=150;let punt=null,vast=false;
const richting=(px,py)=>norm([0,1,2].map(i=>F[i]+R[i]*(px-mx)/f-Op[i]*(py-my)/f));
function lichtpunt(px,py){const v=$('film');if(mode!=='ar'||!$('oCam').checked||!v.videoWidth)return null;
 const s=max(W/v.videoWidth,H/v.videoHeight);oog.width=oog.height=Z;ox.drawImage(v,(px-Z/2-W/2)/s+v.videoWidth/2,(py-Z/2-H/2)/s+v.videoHeight/2,Z/s,Z/s,0,0,Z,Z);
 const d=ox.getImageData(0,0,Z,Z).data,l=new Float32Array(Z*Z);let som=0,kw=0;for(let i=0;i<l.length;i++){const a=.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2];l[i]=a;som+=a;kw+=a*a}
 const gem=som/l.length,sd=Math.sqrt(max(0,kw/l.length-gem*gem));let top=0,bi=-1,bs=0;
 for(let y=1;y<Z-1;y++)for(let q=1;q<Z-1;q++){const i=y*Z+q,m=(l[i]*2+l[i-1]+l[i+1]+l[i-Z]+l[i+Z])/6,w=(m-gem)*(1-.5*min(1,hypot(q-Z/2,y-Z/2)/(Z/2)));if(w>bs){bs=w;bi=i;top=m}}
 if(bi<0||top-gem<max(28,4*sd*(gem<40?.8:1)))return null;
 // alleen het vlekje rond de piek; een groot licht vlak is een lamp, raam of wolk
 const grens=gem+(top-gem)*.5,gezien=new Uint8Array(Z*Z),st=[bi];gezien[bi]=1;let n=0,sx=0,sy=0;while(st.length){const i=st.pop();n++;sx+=i%Z;sy+=i/Z|0;for(const j of[i-1,i+1,i-Z,i+Z])if(j>=0&&j<l.length&&!gezien[j]&&l[j]>grens&&abs(j%Z-i%Z)<2){gezien[j]=1;st.push(j)}}
 if(n>Z*Z*.2)return null;return[px-Z/2+sx/n+.5,py-Z/2+sy/n+.5]}
let vastOm=0;
function kandidaten(v){if(vast&&Date.now()-vastOm>12e4)vast=false;const marge=vast?.45:1,l=[];const kijk=o=>{if(dot(o.v,U)<-.02)return;const h=hoek(o.v,v);if(h<(o.m>3&&vast?5:min(16,9+max(0,2-o.m)*2.2))*marge)l.push([h/(vast?1.6:5.5)+o.m*(vast?.16:.27)-(o===doel?1:0),o])};
 for(const q of Ruimte.sats)if(q.zicht&&q.licht&&q.m<4.2&&hoek(q.v,v)<(vast?3:8))l.push([hoek(q.v,v)/(vast?1.6:5.5)+max(q.m,0)*.27+.12,q]);for(const p of planeten)if(p.m<3&&p.b!=='Sun')kijk(p);for(const d of diep)if(['M45','M42','M31','M44'].includes(d.id.slice(2)))kijk(d);for(const s of sterren){if(s.m>4.9)break;if(s.naam)kijk(s)}l.sort((a,b)=>a[0]-b[0]);const u=l.slice(0,5).map(a=>a[1]),sa=l.find((q,i)=>i>4&&q[1].soort==='sat');if(sa)u[4]=sa[1];const t=u[0];if(vast&&(!t||hoek(t.v,v)>1.2)){vast=false;return kandidaten(v)}const duid=l.length<2||l[1][0]-l[0][0]>.22;u.zeker=duid&&(vast||t&&(t.soort==='planeet'||t.soort!=='sat'&&t.m<1.6))&&t?.soort!=='sat';return u}
function zetGoed(o,v){const a=azalt(v),b=azalt(o.v);calAz+=verschil(b.az,a.az);calAlt+=b.alt-a.alt;vast=true;vastOm=ijkOm=Date.now()}
function herken(px,py){basis();Ruimte.werkBij();const p=lichtpunt(px,py);if(!p)return false;punt={x:p[0],y:p[1],t:performance.now()};const v=richting(...p),l=kandidaten(v);
 if(!l.length){vast=false;meld('Ik zie een lichtpunt, maar op deze plek hoort geen heldere ster. '+(Ruimte.sats.length?'Er is ook geen bekende satelliet in de buurt. Waarschijnlijk een vliegtuig of lamp.':'Misschien een vliegtuig, satelliet of lamp.'));return true}
 const oud=[calAz,calAlt,vast];const kies=(o,zeker)=>{window.Hemel?.ongedaan();[calAz,calAlt,vast]=oud;if(zeker&&o.soort!=='sat')zetGoed(o,v);if(zeker)Avond.gescand(o);open(o,$('info').classList.contains('open'));
  const b=document.createElement('div');b.className='anders';b.innerHTML=`<p><b>Gezien in je camerabeeld.</b> ${zeker?'Het kompas is hierop bijgesteld.'+(l.length>1?' Toch een andere?':''):l.length>1?'Er staan er meer in de buurt. Is het deze?':'Klopt dit?'}</p>${zeker?'':`<button class="vol" data-i="${esc(o.id)}">Ja, ${esc(o.naam.replace(/ \(.*/,''))}</button>`}`+l.filter(x=>x!==o).map(x=>`<button class="leeg" data-i="${esc(x.id)}">${esc(x.naam.replace(/ \(.*/,''))}</button>`).join('')+'<button class="leeg" data-i="">Geen van deze</button>';
  b.onclick=e=>{const k=e.target.closest('button');if(!k)return;if(k.dataset.i)kies(obj[k.dataset.i],true);else{window.Hemel?.ongedaan();[calAz,calAlt]=oud;vast=false;sluit();meld('Dan laat ik het kompas zoals het was. Waarschijnlijk was het een vliegtuig, satelliet of lamp.')}};
  $('tekst').querySelector('.ty').after(b)};kies(l[0],l.zeker);return true}

// ---- scannen, slepen, knijpen
let bezig=false;
$('scan').onclick=()=>{if(bezig)return;tipWeg();const cam=!!lichtpunt(mx,my),o=zoekDoel();if(!o&&!cam){meld('Hier staat niets bekends. Draai een stukje verder.');return}bezig=true;$('ring').classList.add('scan');navigator.vibrate?.(15);setTimeout(()=>{$('ring').classList.remove('scan');bezig=false;navigator.vibrate?.([20,40,20]);if(!herken(mx,my)&&o)open(o)},780)};
const tipWeg=()=>{$('tipje').hidden=true;clearInterval(tipK);tipK=0};let tipK=0;
// één keer, bij de eerste blik op de hemel
function tipje(){if(lees('tip1',0)||tipK)return;let n=0;tipK=setInterval(()=>{if(n)return n++>22&&tipWeg();if(document.querySelector('.vel.open')||document.body.classList.contains('laag')||$('app').hidden||!$('melding').hidden)return;n=1;bewaar('tip1',1);$('tipje').innerHTML=`<b>${BT.t('tip')}</b>${mode==='vrij'?`<span>${BT.t('tipVeeg')}</span>`:''}`;$('tipje').hidden=false},400)}
const vingers=new Map;let knijp=0,sleep=0;
cv.onpointerdown=e=>{if(!$('tipje').hidden)setTimeout(tipWeg,250);cv.setPointerCapture(e.pointerId);vingers.set(e.pointerId,[e.clientX,e.clientY]);sleep=vingers.size>1?99:0;knijp=0};
cv.onpointermove=e=>{const o=vingers.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];vingers.set(e.pointerId,[e.clientX,e.clientY]);sleep+=abs(dx)+abs(dy);
 if(vingers.size===2){const[a,b]=[...vingers.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(knijp)schaal(knijp/d);knijp=d;return}
 if(sleep<6)return;const k=1/f/G;if(mode==='vrij'){reis=null;volg_=null;az=mod(az-dx*k/max(.25,cos(alt*G)));alt=max(-88,min(89,alt+dy*k))}else if(uitlijnen){const h=azalt(F).alt;calAz-=dx*k/max(.25,cos(h*G));calAlt+=dy*k}};
cv.onpointerup=cv.onpointercancel=e=>{const o=vingers.get(e.pointerId);vingers.delete(e.pointerId);knijp=0;if(o&&sleep<8&&Tik.mag()&&e.type==='pointerup'&&!uitlijnen&&!$('app').hidden){const bv=mode==='vrij'&&naamvak.find(q=>e.clientX>q[0]&&e.clientX<q[2]&&e.clientY>q[1]&&e.clientY<q[3]);if(bv)return open(bv[4]);if(herken(e.clientX,e.clientY))return;const t=zoekDoel(richting(e.clientX,e.clientY),true);if(t)open(t)}};
function schaal(k){if(mode==='vrij'){fov=max(18,min(100,fov*k));bewaar('fov',fov)}else if(uitlijnen){camfov=max(40,min(95,camfov*k));bewaar('camfov',camfov)}}
cv.onwheel=e=>{e.preventDefault();schaal(e.deltaY>0?1.07:.93)};
$('uitlijn').onclick=()=>{if(mode!=='ar'){if(ingebed){meld('');$('melding').innerHTML='In dit venster mag de camera niet aan. <a href="https://titjeman.github.io/thijmens-playground/sterren/" target="_blank" rel="noopener">Open de app los</a>';plaats();clearTimeout(mt);mt=setTimeout(meldWeg,9000)}else metCamera();return}kompasVel()};
// ---- het kompas: hoe zeker is het, en zo zet je het goed
let lijnDoel=null,lijnNog=false;
const ijkers=()=>{const licht=zonhoog()>-5;return[...planeten.filter(p=>p.b!=='Sun'&&p.m<(licht?-3:1.4)&&azalt(p.v).alt>8),...(licht?[]:sterren.filter(s=>s.m<1.5&&s.eigen&&azalt(s.v).alt>15))].sort((a,b)=>a.m-b.m).slice(0,6)};
function kompasVel(){meldWeg();const st=kompasStand(),l=ijkers(),t=BT.t;$('kpin').innerHTML=`<h2>${t('kpKop')}</h2><p class="kpst ${st}"><i></i><b>${t({goed:'koGoed',matig:'koMatig',onbekend:'koOnbekend'}[st])}</b></p><p>${t({goed:'kpGoed',matig:'kpMatig',onbekend:'kpOnbekend'}[st])} ${kompas&&kacc!=null&&kacc>=0?t('kpGraad',{n:round(kacc)}):absoluut||kompas?t('kpStil'):''}</p>${st!=='onbekend'?`<h3>${t('kp1')}</h3><div class="acht"><svg viewBox="0 0 200 90" aria-hidden="true"><path d="M100 45C130 5 185 5 185 45S130 85 100 45S15 5 15 45S70 85 100 45Z"/><rect x="-8" y="-15" width="16" height="30" rx="3"><animateMotion dur="4s" repeatCount="indefinite" path="M100 45C130 5 185 5 185 45S130 85 100 45S15 5 15 45S70 85 100 45Z"/></rect></svg><p>${t('kp1t')}</p></div>`:''}<h3>${st==='onbekend'?t('kp2').replace(/^2\. /,''):t('kp2')}</h3><p>${t(l.length?'kp2t':'kpGeen')}</p><div class="ijk">${l.map(o=>`<button data-i="${esc(o.id)}"><b>${esc(o.naam.replace(/ \(.*/,''))}</b><span>${wind(azalt(o.v).az)}, ${round(azalt(o.v).alt)}°</span></button>`).join('')}</div><button class="leeg" data-i="">${t('kpSleep')}</button>`;toonVel('kompasv')}
$('kpin').onclick=e=>{const b=e.target.closest('button');if(!b)return;sluit();lijnAan(obj[b.dataset.i]||null)};$('kompasknop').onclick=kompasVel;
function lijnAan(o){lijnDoel=o;lijnNog=false;uitlijnen=!o;if(o){doel=o;tips()}$('lijn').hidden=false;$('bar').hidden=true;$('lijntekst').textContent=o?BT.t('liRing',{n:o.naam.replace(/ \(.*/,'').replace(/^Maan$/,'maan')}):BT.t('liSleep');$('lijnklaar').textContent=o?BT.t('liKlopt'):'Klaar';$('ring').style.display=o?'':'none';$('vang').hidden=!o}
$('lijnklaar').onclick=()=>{if(lijnDoel){basis();const a=azalt(F),b=azalt(lijnDoel.v);if(!lijnNog&&abs(a.alt-b.alt)>14){lijnNog=true;meld(BT.t('liVer',{n:lijnDoel.naam.replace(/ \(.*/,'')}));return}zetGoed(lijnDoel,F);glad=null;doel=lijnDoel=null;tips();meld(BT.t('liKlaar'))}else if(uitlijnen)ijkOm=Date.now();uitlijnen=false;$('lijn').hidden=true;$('bar').hidden=false;$('ring').style.display='';$('vang').hidden=false};
$('lijnreset').onclick=()=>{calAz=calAlt=0;vast=false;ijkOm=0;camfov=65;bewaar('camfov',65)};

// ---- instellingen
const avond=()=>{if(!hd)duw();Avond.toon()};
const toonMenu=()=>{$('mbasis').textContent=Smid.kort().replace(/^./,c=>c.toUpperCase());$('mavond').textContent=Avond.chip().replace(/^./,c=>c.toUpperCase());$('mtour').textContent=zonhoog()>-8?(donkerOm?`Vooruitblik op vanavond, vanaf ${tijd(donkerOm)}`:'De vijf mooiste dingen van nu'):'De vijf mooiste dingen van nu, met stem';setTimeout(()=>{const v=Ruimte.overkomsten()[0];$('miss').textContent=v?`Komt over: ${Ruimte.dag(v.van).toLowerCase()} om ${Ruimte.uur(v.van)}`:Ruimte.sats.length?Ruimte.vers()?'Volg hem live':Ruimte.laatst():Ruimte.laatst();try{const k=Kalender.maak()[0];$('mkal').textContent=k?`Eerst: ${k.n.toLowerCase()}`:''}catch(e){console.warn(e)}},60);$('camuit').hidden=mode!=='ar';if(!hd)duw();vel('menu')};
$('menuknop').onclick=toonMenu;$('basisknop').onclick=()=>App.basis();$('menu').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.m;if(!k)return;if(k==='avond')Avond.toon();if(k==='basis')App.basis();if(k==='log')Avond.logboek();if(k==='boek'){HemelScherm.tekenBoek();vel('boekv')}if(k==='tour')Tour.start();if(k==='kal'){vel('kalender');Kalender.toon()}if(k==='iss')open(obj['r:25544']);if(k==='rood')rood(!document.documentElement.classList.contains('rood'));if(k==='tijd'){vel('tijdm')}if(k==='inst')instellingen();if(k==='uit'){sluit();rond()}});
const instellingen=()=>{$('plektekst').textContent=Plek.titel(plek);$('plekkies').textContent=BT.t('plInst');$('fmeld').innerHTML=Fouten.html();if(!hd)duw();vel('opties')};
$('oFig').onchange=e=>figAan=e.target.checked;function rood(a,stil){document.documentElement.classList.toggle('rood',a);$('oNacht').checked=a;$('mrood').textContent=BT.t(a?'roodAan':'roodUit');$('mrood2').textContent=BT.t('roodT');if(!stil)bewaar('nacht',a)}$('oNacht').onchange=e=>rood(e.target.checked);rood(!!lees('nacht',false),true);
$('oCam').onchange=e=>{if(e.target.checked)startCam().catch(()=>{e.target.checked=false;meld('Geen toegang tot de camera.')});else stopCam()};$('oTijd').oninput=e=>zetTijd(+e.target.value);$('tipkop').onclick=e=>{const b=e.target.closest('button');if(b)b.dataset.d==='avond'?naarAvond():zetTijd(0)};
function zetTijd(u,soort=''){schuif=u;schuifSoort=u?soort:'';$('oTijd').value=u;$('tijdtxt').textContent=u?tijdtekst():'nu';draai();reken();dagcheck();tips()}$('oLicht').oninput=e=>$('film').style.filter=`brightness(${e.target.value})`;
function zetPlek(p){plek=p;Plek.zetTz(p.tz);if(p.bron!=='zone')bewaar('plek',p);$('plektekst').textContent=plekTekst();if(schuifSoort==='avond')schuif=(avondT()-Date.now())/36e5;draai();reken();dagcheck();tips();startTekst()}
function plekTekst(){const t=Plek.titel(plek);$('plekknop').lastChild.textContent=t;$('plekknop').setAttribute('aria-label',t+'. '+BT.t('plInst'));return t}
// locatie van de telefoon. Lukt het niet, dan kies je een stad
let plekVraag=false;const velOpen=()=>document.querySelector('.vel.open')?.id;
function gps(){const k=$('gps'),klaar=()=>{k.disabled=false;k.textContent=BT.t('plKnop')},mis=()=>{klaar();if(velOpen()==='plekv'){$('pluit').textContent=BT.t('plMis');return}if(plek.bron==='zone'){if($('app').hidden)plekVraag=true;else if(!velOpen()&&!lagen.length)Plek.toon('nee')}};
 if(!navigator.geolocation)return mis();k.disabled=true;k.textContent=BT.t('plBezig');navigator.geolocation.getCurrentPosition(p=>{klaar();zetPlek(Plek.uitGps(p.coords.latitude,p.coords.longitude));if(velOpen()==='plekv'){sluit();meld(Plek.titel(plek)+'.')}},mis,{timeout:12000,maximumAge:6e5})}
$('gps').onclick=gps;$('plekknop').onclick=$('stplek').onclick=()=>Plek.toon();$('plekkies').onclick=()=>Plek.toon();
// een melding valt nooit over een knop: in de kijker onder de bovenste rij, en bij een open vel zakt het vel een stukje
let mt;const meldWeg=()=>{$('melding').hidden=true;document.body.classList.remove('meldt')};
function plaats(){const m=$('melding');if(m.hidden){document.body.classList.remove('meldt');return}const v=!!velOpen()&&!document.body.classList.contains('laag'),vrijuit=!v&&!$('app').hidden,t=vrijuit?$('boven').getBoundingClientRect().bottom+8:0;m.style.top=vrijuit?t+'px':'';document.body.classList.toggle('meldt',v);if(v)document.documentElement.style.setProperty('--mh',m.offsetTop+m.offsetHeight+10+'px')}
function meld(t){if(!$('tipje').hidden)tipWeg();$('melding').textContent=t;$('melding').hidden=false;plaats();clearTimeout(mt);mt=setTimeout(meldWeg,5200);$('gmeld').textContent=t;$('gmeld').hidden=false;setTimeout(()=>$('gmeld').hidden=true,5200)}

// ---- achtergrond: alles stil, en bij terugkomst de camera weer aan
$('info').addEventListener('scroll',()=>$('info').classList.toggle('dicht',$('info').scrollTop>$('beeld').clientHeight-70),{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!Klank.plaats)Geluid.stop();try{speechSynthesis.cancel()}catch{}const l=document.querySelector('.luister');if(l){l.setAttribute('aria-pressed',false);l.textContent='Luister hier'}if($('lees')&&$('lees').textContent==='Stop')$('lees').click()}
 else if(mode==='ar'){navigator.wakeLock?.request('screen').catch(()=>{});if($('oCam').checked&&$('film').srcObject?.getVideoTracks()[0]?.readyState!=='live')startCam().catch(()=>{})}});
// ---- starten
const ingebed=(()=>{try{return self!==top}catch{return true}})();
function vrij(){mode='vrij';document.querySelectorAll('.ar').forEach(e=>e.hidden=true);document.querySelectorAll('.vrijop').forEach(e=>e.hidden=false);$('uitlijn').textContent='Camera aan';stopCam();startWeg();$('plat').hidden=true;$('app').hidden=false;maat();dagcheck();tips()}
// de getekende hemel. Overdag begin je bij vanavond, want nu zie je buiten niets
function rond(){vrij();if(zonEcht()>-6)naarAvond();tipje();if(plekVraag){plekVraag=false;Plek.toon('nee')}}
function stopCam(){$('film').srcObject?.getTracks().forEach(t=>t.stop());$('film').srcObject=null;$('film').hidden=true}
async function startCam(){const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'environment',width:{ideal:1920},height:{ideal:1080}}});$('film').srcObject=s;$('film').style.filter=`brightness(${$('oLicht').value})`;$('film').hidden=false;await $('film').play().catch(()=>{})}
function naarAR(){document.querySelectorAll('.ar').forEach(e=>e.hidden=false);document.querySelectorAll('.vrijop').forEach(e=>e.hidden=true);$('uitlijn').textContent='Uitlijnen';$('plat').hidden=true;$('app').hidden=false;mode='ar';zetTijd(0);maat();dagcheck();tips();tipje();if(plekVraag){plekVraag=false;Plek.toon('nee')}navigator.wakeLock?.request('screen').catch(()=>{})}
async function metCamera(){
 const knop=$('metcam'),kt=knop.querySelector('b');knop.disabled=true;kt.textContent=BT.t('stVraag');const weer=()=>{knop.disabled=false;kt.textContent=BT.t('stCam')};
 try{ // moet als eerste na de tik: iOS eist een handeling van de gebruiker
  if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted')throw Error('beweging')}
  for(const t of['deviceorientationabsolute','deviceorientation'])addEventListener(t,opOri);
 }catch{weer();meld('Zonder bewegingssensoren weet de app niet waar je kijkt. Sluit de pagina, open hem opnieuw en kies ‘Sta toe’.');return}
 gps();
 try{await startCam();$('oCam').checked=true}
 catch{$('oCam').checked=false;meld('Geen toegang tot de camera. Je ziet nu de getekende hemel, die wel meebeweegt.')}
 startWeg();weer();
 await new Promise(r=>{let n=0;const i=setInterval(()=>{if(absoluut||kompas||++n>25){clearInterval(i);r()}},100)});
 if(!ori){rond();meld('Geen bewegingssensor gevonden. Veeg om rond te kijken.');return}
 if(absoluut){naarAR();if(!lees('kptip',0)){bewaar('kptip',1);meld(BT.t('kpHint'))}return}
 if(!kompas){naarAR();meld(BT.t('kpHint0'));return}
 $('plat').hidden=false;platTel=0;fout=null;const i=setInterval(()=>{if(ori){$('plat').style.setProperty('--x',max(-60,min(60,ori.g*1.4))+'px');$('plat').style.setProperty('--y',max(-60,min(60,ori.b*1.1))+'px')}
  if(platTel>45){clearInterval(i);navigator.vibrate?.(40);naarAR();meld('Noorden gevonden. Richt op de hemel en tik op een ster.')}},60);
 $('platover').onclick=()=>{clearInterval(i);naarAR();meld(BT.t('kpHint'))}}
$('metcam').onclick=metCamera;$('metreis').onclick=()=>{vrij();Avond.reis()};$('metbasis').onclick=()=>{vrij();Klank.motief();App.basis()};
// Ontdek: meteen de getekende hemel in, zonder vragen vooraf. De plek schatten we uit de tijdzone
const mag=async()=>{try{return(await navigator.permissions.query({name:'geolocation'})).state==='granted'}catch{return false}};
$('zonder').onclick=async()=>{rond();if(plek.bron==='stad'||plek.bron==='zelf')return;if(await mag())gps()};
// je plek vragen we pas als hij ertoe doet: bij Wijs aan. Eén keer, en daarna gaat het gewoon verder waar je was
let naPlek=null;function metPlek(f){if(plek.bron!=='zone'||lees('gevraagd',0))return f();bewaar('gevraagd',1);naPlek=f;sluit();rustig(()=>Plek.toon('eerst'))}
// ---- beginscherm: de echte hemel van vanavond, met de ring die laat zien wat de app doet
let stK=0,stL=[],stI=0;
function startTekst(){if($('start').hidden)return;$('stvan').textContent=Avond.regel();$('stplek').lastChild.textContent=Plek.titel(plek)}
function startStap(){const o=stL[stI++%stL.length];if(!o)return;const k=azalt(o.v),v=$('stvang');v.classList.remove('op');$('string').classList.remove('raak');reis={t:performance.now(),az,alt,fov,naz:k.az,nalt:min(80,k.alt),nfov:o.soort==='beeld'?62:48};setTimeout(()=>{if($('start').hidden)return;v.firstChild.textContent=o.naam.replace(/ \(.*/,'');v.lastChild.textContent=o.type.replace('Maan van de aarde','Onze maan');v.classList.add('op');$('string').classList.add('raak')},950)}
function startOpen(){$('start').hidden=false;document.body.classList.add('bijstart');maat();if(zonhoog()>-7)naarAvond();const h=Avond.hemelVan(),kan=o=>o&&azalt(o.v).alt>12;stL=[...h.l.map(q=>obj[q.id]),...['b:Ori','b:UMa','b:Cyg','b:Sco','b:Cru','s:32349','s:91262','d:M45','b:Cas'].map(i=>obj[i])].filter(kan).filter((o,i,l)=>l.indexOf(o)===i).slice(0,4);if(!stL.length)stL=[obj['b:UMa']];stI=0;const k=azalt(stL[0].v);az=mod(k.az-25);alt=max(10,min(70,k.alt-6));startTekst();startStap();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)stK=setInterval(()=>document.hidden||startStap(),4600)}
function startWeg(){if($('start').hidden)return;clearInterval(stK);$('start').hidden=true;document.body.classList.remove('bijstart');reis=null;fov=lees('fov',72);zetTijd(0);maat()}
for(const e of document.querySelectorAll('[data-bt]'))e.textContent=BT.t(e.dataset.bt);
plekTekst();
requestAnimationFrame(lus);
// ---- wat de andere onderdelen mogen gebruiken
const App={obj,sterren,beelden,nu,azalt,verschil,hoek,wind,open:o=>open(o),sluit:()=>sluit(),naar,meld,zetTijd,zicht,spreekUit,ingebed,wissel,paneel,paneelWeg,vel:i=>vel(i),over:o=>overOpen(o),veld(p,o={},k){if(!Smid.start(p)){meld(`Je tank is te leeg voor ${p.naam}. Haal eerst water op de maan: die haal je altijd.`);k?.();return false}laag('veld',()=>Veld.open(App,p,o),k);return true},maan(){const o=obj['p:Moon'];return Smid.bekend().find(x=>x.o===o)||Smid.plek({n:o.naam,w:'Moon',o})},landen(p,o,k){if(!(+Smid.s.vl>0)&&p.wereld!=='Moon'&&!p.alarm){p=App.maan();meld(BT.t('eerstMaan'))}return App.veld(p,o,k)},naarBasis(){const n=lagen.filter(l=>l.n!=='basis').length;if(lagen.some(l=>l.n==='basis')){App.terug();return}const f=()=>lagen.length?App.terug(f):(sluit(),setTimeout(()=>App.basis(),160));f()},basis:(tab,k)=>!tab&&Opening.nodig()?laag('opening',()=>Opening.open(App),k):laag('basis',()=>Basis.open(App,tab),k),opening:k=>laag('opening',()=>Opening.open(App,true),k),straks:overUren,reis:(o,opt,k)=>laag('reis',()=>Reis.open(o,App,opt),k),stem:()=>!!stemNL(),plek:()=>plek,zetPlek,toonVel,kalender(w){toonVel('kalender');Kalender.toon(w)},soort(k){kat=k;$('q').value='';rijen();toonVel('lijst')},mode:()=>mode,F:()=>F,kijk:()=>azalt(F),donker:()=>donkerOm,doel:()=>doel,hemel:(a,h)=>eqj([sin(a*G)*cos(h*G),cos(a*G)*cos(h*G),sin(h*G)]),doelWeg(){doel=null;volg_=null;tips()},draaiNaar(a,h){if(mode==='vrij'){volg_=null;reis={t:performance.now(),az,alt,fov,naz:mod(a),nalt:h,nfov:66}}},volg(o){volg_=o},zoom(v){if(reis)reis.nfov=v;else fov=v},open_:()=>nuOpen,klaar:()=>tips(),
 terug(f){naLaag=f||null;if(hd&&!ingebed)stapTerug();else laagDicht()},reus(b,k){if(!Reuzen.start(b)){meld(BT.t('rzVolT',{n:obj['p:'+b].naam}));k?.();return false}laag('reus',()=>Reus.open(App,b),k);return true},loop:(b,k)=>laag('loop',()=>Loop.open(b,App),k),sta:(b,k)=>{staKan(b)&&Staan.open(b,{terug:k})!==false||App.loop(b,k)}};
Plek.begin(App);Zoek.begin(App);Kalender.begin(App);Tour.begin(App);Ruimte.begin(App);Avond.begin(App);Smid.begin(App);$('oStem').checked=Stem.aan;$('oStem').onchange=e=>Stem.zet(e.target.checked);$('oKlank').checked=Klank.aan;$('oKlank').onchange=e=>Klank.zet(e.target.checked);
// Het beginscherm staat er nu, de scripts van het spel komen daarna binnen (index.html, onder SPEL). Tikt iemand al op een knop, dan onthouden we die en gaat hij door zodra alles er is.
Object.assign(BT.N,{stLaden:['Nog even laden','Still loading']});let wil=null;
$('start').addEventListener('click',e=>{if(ALLES)return;const b=e.target.closest('button');if(!b)return;e.stopImmediatePropagation();e.preventDefault();wil?.classList.remove('wacht');wil=b;b.classList.add('wacht');$('stlaad').querySelector('p').textContent=BT.t('stLaden')},true);
if(!ingebed){startOpen();$('stlaad').hidden=false;window.OPSTART?.toon()}
// alle scripts zijn defer: dit moment komt nadat het laatste is uitgevoerd, en voor 'load'
document.addEventListener('DOMContentLoaded',()=>{if(window.OPSTART&&!OPSTART.klaar())return;ALLES=true;$('stlaad').hidden=true;window.HemelScherm?.begin(App);tips();if(ingebed)rond();else bewaarAlles();
 const b=wil;wil=null;b?.classList.remove('wacht');/* de iPhone wil voor de camera een verse tik */if(b&&!(b.id==='metcam'&&typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission))b.click()});
// sw.js bewaart alles voor spelen zonder bereik. De scripts haalde deze pagina al op. Plaatjes vullen we aan als er niet gespeeld wordt, een paar tegelijk
function bewaarAlles(){if(!('serviceWorker'in navigator&&isSecureContext))return;const S=navigator.serviceWorker,v=Fouten.V;let t=0,rij=0,vorig=-1;
 const vraag=(na=4000)=>{clearTimeout(t);t=setTimeout(()=>{const l=lagen.at(-1)?.n,druk=document.hidden||l&&l!=='basis'||navigator.connection?.saveData;S.controller?.postMessage({v,vul:druk?0:l?2:6});vraag(druk?15000:8000)},na)};
 S.addEventListener('message',e=>{const n=e.data?.plaatjes;if(n==null)return;rij=n===vorig?rij+1:0;vorig=n;if(!n)clearTimeout(t);else vraag(rij>2?6e4:1500)});
 S.addEventListener('controllerchange',()=>vraag());S.register('sw.js').catch(()=>{});vraag()}

self.__sterren={App,obj,azalt,get F(){return F},get mode(){return mode},get vang(){return vang},open,naar,get plek(){return plek},kompasStand,maandNr,avondT,get cal(){return[calAz,calAlt]},richting};
}
