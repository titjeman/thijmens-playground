// Jouw plek op aarde: schatten uit de tijdzone, stad kiezen, tijd ter plaatse en de afwijking van het kompas.
// Alles gebeurt op de telefoon. Je plek gaat nergens heen.
const Plek=(()=>{
const {abs,cos,round,hypot}=Math,G=Math.PI/180,t_=BT.t,$=i=>document.getElementById(i);let App=null;
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[øØ]/g,'o').replace(/ł/g,'l').replace(/ß/g,'ss').toLowerCase().replace(/[^a-z0-9]/g,'');
const Z=ZONES.split('|'),lijst=STEDEN.split('\n').map(r=>{const[n,e,l,la,lo,z]=r.split('|');return{n,e:e||n,l,lat:+la,lon:+lo,tz:Z[z],z:[norm(n),norm(e)]}});
const km=(a,b)=>hypot(a.lat-b.lat,(((a.lon-b.lon+540)%360+360)%360-180)*cos((a.lat+b.lat)/2*G))*111.2;
const dichtbij=(p,max=1e9)=>{let b=null,h=max;for(const s of lijst){const d=km(s,p);if(d<h){h=d;b=s}}return b};
const naam=s=>BT.en?s.e:s.n,landen={},land=c=>{const k=BT.en?'en':'nl';try{landen[k]??=new Intl.DisplayNames([k],{type:'region'});return landen[k].of(c)}catch{return c}};
const goedeZone=z=>{try{new Intl.DateTimeFormat('nl',{timeZone:z});return true}catch{return false}};
const hier=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{return''}};
const uitStad=(s,bron='stad')=>({lat:s.lat,lon:s.lon,naam:naam(s),...(goedeZone(s.tz)&&s.tz!==hier()?{tz:s.tz}:{}),bron});
// eerste plek: de stad van de tijdzone. Kent de telefoon geen tijdzone, dan de klok: 15 graden per uur
function uitZone(z=hier()){const v=ZONEPLEK[z];if(v&&!v.includes(','))return uitStad(lijst[v],'zone');if(v){const[lat,lon]=v.split(',').map(Number),b=dichtbij({lat,lon},60);return b?uitStad(b,'zone'):{lat,lon,naam:z.split('/').pop().replace(/_/g,' '),bron:'zone'}}
 const n=norm(z.split('/').pop()),s=/\//.test(z)&&(lijst.find(s=>s.tz===z&&s.z.includes(n))||lijst.find(s=>s.tz===z));if(s)return uitStad(s,'zone');
 const u=-new Date(new Date().getFullYear(),0,15).getTimezoneOffset()/60;if(!u)return uitStad(lijst.find(s=>s.n==='Londen'),'zone');let b=null;for(const s of lijst){const d=abs(s.lon-u*15);if(abs(s.lat)<56&&d<7){b=s;break}}return uitStad(b||lijst[0],'zone')}
// oude opslag had alleen lat, lon en naam
function normaal(p){if(!p||!isFinite(p.lat)||!isFinite(p.lon)||abs(p.lat)>90||abs(p.lon)>180||/\(standaard\)/.test(p.naam||''))return uitZone();if(!p.bron)p.bron=p.naam==='Zelf ingevuld'?'zelf':'gps';if(p.tz&&!goedeZone(p.tz))delete p.tz;return p.bron==='gps'?uitGps(p.lat,p.lon):p.bron==='zelf'?uitGetal(p.lat,p.lon):p}
function uitGps(lat,lon){const b=dichtbij({lat,lon},35);return{lat,lon,naam:b?naam(b):t_('plHier'),bij:b?1:0,bron:'gps'}}
const graad=(v,a,b)=>abs(v).toLocaleString(BT.en?'en-GB':'nl-NL',{maximumFractionDigits:1})+'° '+(v>=0?a:b);
function uitGetal(lat,lon){const b=dichtbij({lat,lon}),p={lat,lon,naam:graad(lat,t_('plN'),t_('plZ'))+', '+graad(lon,t_('plO'),t_('plW')),bron:'zelf'};if(b.tz!==hier()&&goedeZone(b.tz)&&abs(((lon-(-new Date().getTimezoneOffset()/4)+540)%360+360)%360-180)>22)p.tz=b.tz;return p}
const titel=p=>t_(p.bron==='gps'&&p.bij?'plBij':p.bron==='zelf'?'plOp':'plBoven',{n:p.naam});
// ---- tijd ter plaatse. Kies je Sydney, dan is 21:00 ook 21:00 in Sydney
let tz;const maat={};
function wand(d){const k=tz||'',f=maat[k]??=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}),o={};for(const q of f.formatToParts(new Date(d)))o[q.type]=+q.value;return{j:o.year,m:o.month-1,d:o.day,u:o.hour,min:o.minute,s:o.second}}
const utc=w=>{const d=new Date(0);d.setUTCFullYear(w.j,w.m,w.d);d.setUTCHours(w.u,w.min,w.s||0);return+d},over=d=>utc(wand(d))-Math.floor(+d/1e3)*1e3;
const naarDatum=w=>{const g=utc(w);let r=g-over(g);r=g-over(r);return new Date(r)};
const om=(d,u,min=0)=>naarDatum({...wand(d),u,min,s:0}); // zelfde dag, dat uur, in de tijd van de plek
const van=s=>{const q=/^(\d{1,4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(s);return q?naarDatum({j:+q[1],m:q[2]-1,d:+q[3],u:+q[4],min:+q[5],s:0}):new Date(NaN)};
const dagnr=d=>{const w=wand(d);return Math.round(Date.UTC(w.j,w.m,w.d)/864e5)};
// ---- kompas wijst naar het magnetische noorden. Model: WMM2025 (NOAA en BGS, vrij te gebruiken), geldig tot eind 2029
const WMM=[-29352,0,12,0,-1411,4545,9.7,-21.5,-2557,0,-11.6,0,2951,-3134,-5.2,-27.7,1649,-815,-8,-12.1,1361,0,-1.3,0,-2404,-57,-4.2,4,1244,238,.4,-.3,454,-550,-15.6,-4.1,895,0,-1.6,0,800,279,-2.4,-1.1,56,-134,-6,4.1,-281,212,5.6,1.6,12,-376,-7,-4.4,-233,0,.6,0,369,45,1.4,-.5,187,220,0,2.2,-139,-123,.6,.4,-142,43,2.2,1.7,21,106,.9,1.9,64,0,-.2,0,64,-18,-.4,.3,77,17,.9,-1.6,-116,49,1.2,-.4,-41,-60,-.9,.9,15,11,.3,.7,-61,73,.9,.9,80,0,-0,0,-77,-49,-.1,.6,-9,-14,-.1,.5,59,-1,.5,-.8,16,23,-.1,0,2,-7,-.8,-1,-11,-25,-.8,.6,14,-2,.8,-.2,23,0,-.1,0,11,7,.2,-.2,-18,-13,0,.5,2,11,.5,-.4,-22,-10,-.1,.4,17,13,.3,-.5,15,1,.2,-.6,-17,-5,-0,.3,1,4,.2,.2,5,0,-0,0,8,-25,-.1,-.3,3,12,.1,.3,0,8,.3,-.3,-2,-3,-.3,.3,-13,-5,0,.2,2,7,.3,-.1,9,-1,-.1,-.2,-9,1,.1,.4,-13,10,-.1,.1,-1,0,.1,0,-6,3,0,0,0,0,.1,-0,2,2,.1,-.2,-1,5,-0,.1,-1,-9,-.3,-.1,-1,0,0,.1,2,-4,-.1,0,1,-4,-.1,-.1,-3,1,-0,.2,-4,-9,-0,-0,3,0,0,0,-2,0,-0,-0,-2,3,0,.1,2,-1,0,-0,-1,0,0,.1,0,0,-.1,-0,-1,0,0,-0,0,-1,-0,.1,1,-2,-.1,-0,-1,-3,-.1,0,0,-2,-.1,0,3,-2,-.1,0,-2,0,0,0,0,-1,0,-0,0,1,-0,0,1,1,-0,-.1,-1,-1,-0,.1,1,0,-0,-0,1,1,.1,-0,0,0,-0,-0,0,1,0,0,0,0,0,-0,0,-1,-.1,-0,-1,0,-0,0,-1,0,-.1,-.1];
function afwijking(lat,lon,jaar){const G=Math.PI/180,f=lat*G,l=lon*G,e2=.00669438,s=Math.sin(f),c=Math.cos(f),Nn=6378.137/Math.sqrt(1-e2*s*s),pz=Nn*(1-e2)*s,px=Nn*c,r=Math.hypot(px,pz),t=Math.asin(pz/r),st=Math.sin(t),ct=Math.max(1e-6,Math.cos(t)),dt=jaar-2025;
 // Schmidt-functies van Legendre
 const P=[[1]],D=[[0]];let X=0,Y=0,Z=0,i=0;for(let n=1;n<=12;n++){P[n]=[];D[n]=[];const a=(6371.2/r)**(n+2);for(let m=0;m<=n;m++){if(n===m){const k=n===1?1:Math.sqrt((2*n-1)/(2*n));P[n][n]=k*ct*P[n-1][n-1];D[n][n]=k*(ct*D[n-1][n-1]-st*P[n-1][n-1])}else{const k=Math.sqrt(n*n-m*m),h=n-2>=m?Math.sqrt((n-1)**2-m*m):0;P[n][m]=((2*n-1)*st*P[n-1][m]-(h?h*P[n-2][m]:0))/k;D[n][m]=((2*n-1)*(st*D[n-1][m]+ct*P[n-1][m])-(h?h*D[n-2][m]:0))/k}
  const g=WMM[i]+WMM[i+2]*dt,h=WMM[i+1]+WMM[i+3]*dt;i+=4;const cm=Math.cos(m*l),sm=Math.sin(m*l);X-=a*(g*cm+h*sm)*D[n][m];Y+=a*m*(g*sm-h*cm)*P[n][m]/ct;Z-=(n+1)*a*(g*cm+h*sm)*P[n][m]}}
 const d=f-t,N=X*Math.cos(d)+Z*Math.sin(d);return Math.atan2(Y,N)/G}
let afw=[NaN,0,0];const misw=p=>{if(afw[0]!==p.lat||afw[1]!==p.lon)afw=[p.lat,p.lon,afwijking(p.lat,p.lon,2025+(Date.now()-Date.UTC(2025,0,1))/31557600000)];return afw[2]};
// hoe ver van de magnetische pool: bepaalt of je poollicht kunt zien
const magneet=p=>{const f=p.lat*G,l=p.lon*G,g=-29351.8,a=-1410.8,b=4545.4,B=hypot(g,a,b);return Math.asin(-(g*Math.sin(f)+(a*cos(l)+b*Math.sin(l))*cos(f))/B)/G};
// ---- het vel "Waar kijk je?"
const rij=s=>`<button data-s="${lijst.indexOf(s)}"><b>${naam(s)}</b><span>${land(s.l)}</span></button>`;
function zoek(q){const n=norm(q);if(!n){const p=App.plek();return lijst.map(s=>[km(s,p),s]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(a=>a[1])}
 const l=[];for(let i=0;i<lijst.length;i++){const s=lijst[i];let r=99;for(const z of s.z)if(z)r=Math.min(r,z===n?0:z.startsWith(n)?1:n.length>2&&z.includes(n)?2:99);if(r>2&&n.length>3&&norm(land(s.l)).startsWith(n))r=3;if(r>3&&n.length>3&&s.z.some(z=>z&&Zoek.lijkt(n,z)))r=4;if(r<99)l.push([r*1e4+i,s])}
 const u=l.sort((a,b)=>a[0]-b[0]);return(u.some(a=>a[0]<4e4)?u.filter(a=>a[0]<4e4):u).slice(0,30).map(a=>a[1])}
const steden=()=>{const q=$('stadq').value,l=zoek(q);$('steden').innerHTML=l.length?(q.trim()?'':`<p class="fijn">${t_('plDicht')}</p>`)+l.map(rij).join(''):`<p class="fijn">${t_('plGeen')}</p>`};
function toon(soort){const p=App.plek();$('plkop').textContent=t_('plKop');$('pluit').textContent=t_(soort==='nee'?'plNee':'plUit');$('plnu').innerHTML='';const b=document.createElement('b');b.textContent=titel(p);$('plnu').append(b,' '+t_(p.bron==='zone'?'plGok':p.bron==='gps'?'plGps':'plZelf')+(p.tz?' '+t_('plTijd',{t:new Date().toLocaleTimeString(BT.en?'en-GB':'nl-NL',{hour:'2-digit',minute:'2-digit',timeZone:p.tz})}):''));
 $('gps').textContent=t_('plKnop');$('stadq').placeholder=t_('plZoek');$('stadq').setAttribute('aria-label',t_('plZoek'));$('plof').textContent=t_('plOf');$('plgoed').textContent=soort?t_('plVerder',{n:p.naam}):t_('dicht');$('plgea').textContent=t_('plGea');$('lat').value=p.lat.toFixed(2);$('lon').value=p.lon.toFixed(2);$('stadq').value='';$('plgea').parentElement.open=false;steden();App.toonVel('plekv')}
function begin(a){App=a;$('stadq').oninput=steden;$('stadq').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('steden').querySelector('button')?.click()}};$('steden').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=lijst[b.dataset.s];document.activeElement?.blur?.();App.zetPlek(uitStad(s));App.sluit();App.meld(titel(App.plek())+'.')};$('plgoed').onclick=()=>App.sluit();
 $('lat').onchange=$('lon').onchange=()=>{const la=$('lat').valueAsNumber,lo=$('lon').valueAsNumber;if(abs(la)<=90&&abs(lo)<=180){App.zetPlek(uitGetal(la,lo));$('plnu').textContent=titel(App.plek())}}}
return{lijst,norm,km,dichtbij,naam,land,uitStad,uitZone,uitGps,uitGetal,normaal,titel,wand,om,van,dagnr,misw,afwijking,magneet,zoek,toon,begin,get tz(){return tz},zetTz(z){tz=z||undefined}}})();
