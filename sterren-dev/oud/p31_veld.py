import re
P='/home/claude/app/veld.js'
s=open(P).read()
def r(a,b,n=1):
    global s
    assert a in s,'MIST: '+a[:110]
    s=s.replace(a,b,n)
# --- ertsen: echte mineralen in plaats van brokjes
i=s.index("const KL={ijzer:"); j=s.index("function kei(r,k,z){")
s=s[:i]+s[j:]
r("const leg=(x,z,k,n)=>{const g=brok(k,n,random()*99);g.position.set(x,v.H(x,z)-.05,z);g.scale.setScalar(1.25+n*.14);v.S.add(g);const q={s:'stof',k,n,x,z,g,kg:n*(k==='goud'||k==='ijzer'?1.4:k==='titaan'?1.1:.9)};v.dk.push(q);q.zicht=true;baken(q);return q}",
"""// k is een grondstof of meteen een mineraal
const erts=(k,n,x,z,o={})=>{const s=v,id=Mineralen.L[k]?k:Mineralen.voor(s.p,k),g=Mineralen.maak(T,id,min(4,ceil(n/3)),floor(random()*9999),s.grond||0x5a5550);g.position.set(x,(o.y??s.H(x,z))-.06,z);g.scale.setScalar((o.groot||1)*(.82+min(10,n)*.075));s.S.add(g);const q={s:'stof',m:id,k:Mineralen.L[id].s,n,x,z,g,...o};s.dk.push(q);return q};
const leg=(x,z,k,n)=>{const q=erts(k,n,x,z);q.zicht=true;baken(q);return q}""")
r("cos,PI,random,hypot,floor,abs,sqrt,atan2,exp,round}=Math","cos,PI,random,hypot,floor,ceil,abs,sqrt,atan2,exp,round}=Math")
r("const g=brok(i%2?'titaan':'ijzer',3,i+60);g.position.set(x,s.H(x,z)+3.2,z);g.scale.setScalar(1.5);s.S.add(g);s.dk.push({s:'stof',k:i%2?'titaan':'ijzer',n:i%2?2:6,x,z,g,kg:i%2?2.2:8.4,hoog:3})","erts(i%2?'pallasiet':'kamaciet',i%2?3:6,x,z,{y:s.H(x,z)+3.2,hoog:3})")
r("trekK(s.p.vb||s.p.b_),2+floor","Mineralen.trek(Mineralen.lijst(s.p)),2+floor")
# tunnel
r("zet=(z,x,k,n,ms_)=>{const h=brok(k,n>3?5:2,z+3);h.position.set(2000+bocht(z)+x,-61,z);h.scale.setScalar(ms_);h.traverse(o=>{if(o.material)o.material.emissiveIntensity=.5});g.add(h);dk.push({s:'stof',k,n,x:2000+bocht(z)+x,z,g:h,kg:n})}",
  "zet=(z,x,k,n,ms_)=>{const q=erts(k,n,2000+bocht(z)+x,z,{y:-61,groot:ms_*.8});s.dk.pop();dk.push(q)}")
r("s.S.remove(t.g);s.ik.remove","s.S.remove(t.g);for(const q of s.dk)if(q.s==='stof')s.S.remove(q.g);s.ik.remove")
# landing: mineralen per wereld
i=s.index(" const aantal=5+floor(Smid.lvl('boor')/2)"); j=s.index(" (VINDp(B)).forEach")
s=s[:i]+""" Object.assign(v,{S,H,p,dk,grond:C(sc.ga.map((x,i)=>x*.55+sc.gb[i]*.45)).getHex()});const aantal=7+floor(Smid.lvl('boor')/2),L_=Mineralen.lijst(p);{const[x,z]=plek(90,114),k=Mineralen.zeldzaam(p),st=Mineralen.L[k].s;erts(k,st==='goud'?5:st==='titaan'?6:10,x,z,{ader:1,groot:1.5})}
 // elke soort van deze wereld ligt er minstens één keer, de rest naar kans
 const srt=Object.keys(L_).sort((a,c)=>L_[c]-L_[a]);for(let i=0;i<aantal;i++){const f=i/aantal,[x,z]=p.wereld==='Venus'?plek(11,40):plek(13+f*50,28+f*62),k=i<srt.length?srt[i]:Mineralen.trek(L_),ver=hypot(x,z)/115;erts(k,3+floor(random()*2+ver*3),x,z)}
"""+s[j:]
# spiegelende hemel
r(" // grond\n {const n=200"," S.environment=Mineralen.omgeving(T,ren,(sc.hi||[0,0,0]).map((x,i)=>min(1.2,x*.6+(sc.lo||[0,0,0])[i]*.5)+.012),sc.ga.map(x=>x*.7),sc.zon||[-.7,.35,.6],(sc.zk||[1,1,1]).map(x=>x*.9));S.environmentIntensity=don?.55:.75;\n // grond\n {const n=200")
# toestand
r("duur:(150+32*Smid.lvl('schild'))/(1+warm*2.2)","duur:(190+36*Smid.lvl('schild'))/(1+warm*1.2)")
r("max:8+4*Smid.lvl('ruim')","max:10+5*Smid.lvl('ruim')")
r("geen:!!opt.geen,dag:0","dag:0")
r("const eg=eigen(p);begin_(eg);","v.meldw=App_tekst;v.decor=Decor.maak(T,b,v,p,sc);v.wezens=Wezens.maak(T,b,v,p,v.decor);const eg=eigen(p);begin_(eg);$('vzak').hidden=true;")
i=s.index("kaart(p.naam==='Maan'?'De maan':p.naam,v.geen?"); j=s.index("const VINDp=B=>")
s=s[:i]+"""kaart(p.naam==='Maan'?'De maan':p.naam,`${Metingen.tegels(p)}${eg?eg[1]:p.w}${v.noor?`<br><i class="nw">Er piept iets, ${round(hypot(v.noor.x-1.6,v.noor.z+11))} meter verderop. Volg het signaal.</i>`:''}${p.k==='ijs'?'<br><i class="nw">Hier ligt genoeg ijs: je vertrekt straks met een volle tank.</i>':''}`,[['Verkennen',()=>0]],'land')}
"""+s[j:]
# horizontaal
r("const w=innerWidth,h=innerHeight;ren.setPixelRatio(min(devicePixelRatio||1,v.kwal||1.75))","const w=Scherm.W(),h=Scherm.H();ren.setPixelRatio(min(devicePixelRatio||1,v.kwal||1.75))")
r("v.cam.fov=w<h?66:52","v.cam.fov=w<h?66:50")
r("W=innerWidth,Hh=innerHeight,l=[","W=Scherm.W(),Hh=Scherm.H(),lig=W>Hh,l=[")
r("y=max(150,min(Hh*.6,rand?Hh*.36+i*34:y))","y=max(lig?96:150,min(Hh*(lig?.5:.6),rand?Hh*.3+i*32:y))")
# pauze als de rugzak open is, temperatuur telt mee
r("dicht=!$('vkaart').hidden||!$('vuit').hidden,","dicht=!$('vkaart').hidden||!$('vuit').hidden||!$('vzak').hidden,")
r("speel(dt,n,dicht);","speel(dt,n,dicht);s.decor.tik(dt,n);s.wezens(dicht?0:dt,n);Metingen.tik(s,dt,n);vliegt(dt);")
r("s.o2-=dt/s.duur*(bijL?.15:","s.o2-=dt/s.duur*Metingen.last(s)*(bijL?.15:")
r("s.duur*1.3+.04;s.krap","s.duur*Metingen.last(s)*1.3+.04;s.krap")
r("const e=hypot(q.x-s.x,q.z-s.z)-(q.s==='stof'?0:1.6);","const e=hypot(q.x-s.x,q.z-s.z)-(q.s==='stof'?.4:q.ver||1.6);")
# bakens en pijlen
r("const c=q.s==='stof'?Smid.STOF[q.k].k:","const c=q.s==='stof'?kleur(q):q.s==='wezen'?'#7fffd0':")
r("function baken(q){","const kleur=q=>q.k?Smid.STOF[q.k].k:'#f2d21b';\nfunction baken(q){if(q.s==='wezen'&&q.id!=='zonneblad'){q.straal=null;return}")
r("c:q.s==='stof'?Smid.STOF[q.k].k:","c:q.s==='stof'?kleur(q):q.s==='wezen'?'#7fffd0':")
r("(q.ader?'Grote ader: ':'')+Smid.STOF[q.k].n+(q.hoog","(q.ader?'Grote vondst: ':'')+Mineralen.L[q.m].n+(q.hoog")
r(":q.s==='keus'?'?':q.q.n})",":q.s==='keus'?'?':q.s==='wezen'?'Er beweegt iets':q.q.n})")
r("y:q.g.position.y+2.3","y:(q.s==='stof'?s.H(q.x,q.z)+(q.hoog||0):q.g.position.y)+2.3")
r("(v.geen?'Bekijken':`${Smid.STOF[q.k].n} pakken`)","`${Mineralen.L[q.m].n} pakken`")
r("q.s==='noor'?'Afspelen':'Bekijken'}","q.s==='noor'?'Afspelen':'Bekijken'}") 
# hud
r("$('vtas').textContent=`${s.kg.toFixed(0)} van ${s.max} kg`","$('vtas').textContent=`${s.kg.toFixed(0)} van ${s.max} kg`;{const t=Metingen.graden(s.temp??0),e=$('vtemp');if(e.textContent!==t)e.textContent=t;const w=s.sch?'schaduw':'zon';if($('vzon').textContent!==w)$('vzon').textContent=w;e.parentElement.className=s.temp>100?'heet':s.temp<-110?'koud':''}")
# kaart met soort
r("function kaart(n,t,kn){$('vkaart').hidden=false;$('vkaart').innerHTML=`<h3>${n}</h3><p>${t}</p><div class=\"vk\"></div>`;","function kaart(n,t,kn,soort=''){$('vzak').hidden=true;$('vkaart').hidden=false;$('vkaart').className=soort;$('vkaart').innerHTML=`<h3>${n}</h3><div class=\"vt\">${t}</div><div class=\"vk\"></div>`;")
# pakken
i=s.index("const gew=k=>k==='goud'"); j=s.index("function doe(){")
s=s[:i]+"""const gew=id=>Mineralen.kg(id);
// u: grondstoffen of mineralen. Wat niet past, blijft naast je liggen.
function pak(u){let over=0;for(const k in u){const id=Mineralen.L[k]?k:Mineralen.voor(v.p,k),n=min(u[k],floor((v.max-v.kg)/gew(id)+.01));if(n>0){v.tas[id]=(v.tas[id]||0)+n;v.kg+=n*gew(id);Smid.vond(id,n)}if(u[k]>n){leg(v.x+2+random()*2,v.z+2,id,u[k]-max(0,n));over=1}}if(over)setTimeout(()=>v&&App_tekst('Je rugzak zit vol. De rest ligt hier klaar.'),400);borg()}
function borg(){const u={...v.ruim},m=Mineralen.naarStof(v.tas);for(const k in m)u[k]=(u[k]||0)+floor(m[k]/2);Smid.s.open=u;Smid.bewaar()}
// iets neerleggen: het blijft op de grond liggen zolang je hier bent
function gooi(id,n){const s=v;n=min(n,s.tas[id]||0);if(n<1)return;s.tas[id]-=n;if(!s.tas[id])delete s.tas[id];s.kg=max(0,s.kg-n*gew(id));const a=s.draai+2.2+random()*1.6,q=leg(s.x+sin(a)*3.6,s.z+cos(a)*3.6,id,n);q.gelegd=1;borg();Klank.stap(.8)}
// een stuk steen vliegt naar je rugzak
function vliegt(dt){for(const q of v.vl||[]){q.t+=dt*2.4;const f=min(1,q.t);q.g.position.set(q.x+(v.x-q.x)*f,q.y+(v.y+1.3-q.y)*f+sin(f*PI)*1.1,q.z+(v.z-q.z)*f);q.g.rotation.y+=dt*9;q.g.scale.setScalar(q.s*(1-f*.75));if(f>=1){v.S.remove(q.g);q.weg=1}}if(v.vl?.length)v.vl=v.vl.filter(q=>!q.weg)}
"""+s[j:]
r("Object.keys(s.ruim).length?'In de lander ligt:<br><span class=\"stoffen\">'+Smid.rij(s.ruim)+'</span>':'Je ruim is nog leeg.',[['Opstijgen',()=>einde(true)],","Object.keys(s.ruim).length?'In de lander ligt:<br><span class=\"stoffen\">'+Smid.rij(s.ruim)+'</span>':'Je ruim is nog leeg.',[['Opstijgen',()=>einde(true)],['Doe een valproef',()=>Metingen.proef(s,T,t=>v===s&&!s.af&&kaart('Hamer en veer',t,[['Verder',()=>0]])),'een hamer en een veer, tegelijk'],")
r(" if(q.s==='plaats'){"," if(q.s==='wezen'){const i=Wezens.info(q),nw=Wezens.zie(q.id);if(nw)Klank.klaar();s.wk.push(i.n.toLowerCase());if(q.id!=='schildloper')q.weg=true;kaart(i.n+'<small class=\"verz\">Verzonnen, maar denkbaar</small>',`${i.t}<br><i class=\"nw\">${i.w}</i>`,[['Verder',()=>0]]);return}\n if(q.s==='plaats'){")
r("const r=random()<ka;if(r&&!s.geen)pak(win);","const r=random()<ka;if(r)pak(win);"); r("(r&&!s.geen?`<br>","(r?`<br>"); r("if(!s.geen)pak(win2);","pak(win2);"); r("Object.keys(win2).length&&!s.geen?","Object.keys(win2).length?")
i=s.index(" if(s.geen){App_tekst('Meenemen kan morgen weer.')"); j=s.index("// Noors stem als ondertitel")
s=s[:i]+""" const past_=floor((s.max-s.kg)/gew(q.m)+.01);if(past_<1){App_tekst('Je rugzak zit vol. Leg iets neer, of breng alles naar de lander.');Klank.let();return}
 const neem=min(q.n,past_),M=Mineralen.L[q.m],nieuw=!Smid.ken(q.m);s.buk=1;stof(6);{const g=Mineralen.maak(T,q.m,1,neem,s.grond);g.scale.setScalar(.42);s.S.add(g);(s.vl??=[]).push({g,t:0,x:q.x,y:q.g.position.y+.5,z:q.z,s:.42})}
 pak({[q.m]:neem});q.n-=neem;if(q.n<=0){q.weg=true;s.S.remove(q.g)}else q.g.scale.multiplyScalar(.8);Klank.korrel(.3);Klank.binnen(0);navigator.vibrate?.(25);s.bij=null;knop();
 if(nieuw){Klank.klaar();kaart(M.n+'<small class="verz">Nieuw in je verzameling</small>',`<img class="mfoto" src="${Mineralen.plaatje(b,q.m)}" alt="">${M.t}<br><span class="stoffen">${M.s?Smid.rij({[M.s]:neem}):'Alleen voor je verzameling'}</span>`,[['Verder',()=>0]],'vondst')}else App_tekst(`+${neem} ${M.n.toLowerCase()}`+(q.n>0?`. Er ligt nog ${q.n}, maar je rugzak zit vol`:''))}
"""+s[j:]
# lossen en einde: mineralen worden grondstoffen
r("const s=v,n={...s.tas};for(const k in s.tas)s.ruim[k]=(s.ruim[k]||0)+s.tas[k];","const s=v,n={...s.tas},m=Mineralen.naarStof(s.tas);for(const k in m)s.ruim[k]=(s.ruim[k]||0)+m[k];")
r("map(([k,a])=>`${a} ${Smid.STOF[k].n.toLowerCase()}`).join(', ')+'.')}","map(([k,a])=>`${a} ${Mineralen.L[k].n.toLowerCase()}`).join(', ')+'.')}")
r("const u={...s.ruim};for(const k in s.tas){const n=goed?s.tas[k]:floor(s.tas[k]/2);if(n)u[k]=(u[k]||0)+n}const r=s.geen?{u:{},x2:false}:Smid.thuis(s.p,u)","const u={...s.ruim},m=Mineralen.naarStof(s.tas);for(const k in m){const n=goed?m[k]:floor(m[k]/2);if(n)u[k]=(u[k]||0)+n}const r=Smid.thuis(s.p,u)")
r("const l=Smid.ladingen();$('vuit')","$('vzak').hidden=true;$('vuit')")
r("`<p>${s.geen?'Mooi gezien. Morgen kun je weer dingen meenemen.':'Niets meegenomen deze keer.'}</p>`","'<p>Niets meegenomen deze keer.</p>'")
r("`<p class=\"fijn\">${l?`Nog ${l} ${l===1?'landing':'landingen'} vanavond.`:'Dat waren je landingen voor vanavond.'}</p>","`<p class=\"fijn\">${r.vol?'Je tank zit vol: je smolt ijs voordat je vertrok.':`Brandstof: ${round(Smid.tank())}%.`}${Object.keys(r.e).length?` Je basis maakte intussen ${Object.entries(r.e).map(([k,a])=>`${a} ${Smid.STOF[k].n.toLowerCase()}`).join(' en ')}.`:''}</p>") if "`<p class=\"fijn\">${l?" in s else r("<p class=\"fijn\">${l?`Nog ${l} ${l===1?'landing':'landingen'} vanavond.`:'Dat waren je landingen voor vanavond.'}</p>","<p class=\"fijn\">${r.vol?'Je tank zit vol: je smolt ijs voordat je vertrok.':`Brandstof: ${round(Smid.tank())}%.`}${Object.keys(r.e).length?` Je basis maakte intussen ${Object.entries(r.e).map(([k,a])=>`${a} ${Smid.STOF[k].n.toLowerCase()}`).join(' en ')}.`:''}</p>")
r("if(v&&!v.klaar&&!v.geen){const ver=ver_()>9,u={...v.ruim};for(const k in v.tas)u[k]=(u[k]||0)+(ver?floor(v.tas[k]/2):v.tas[k]);","if(v&&!v.klaar){const ver=ver_()>9,u={...v.ruim},m=Mineralen.naarStof(v.tas);for(const k in m)u[k]=(u[k]||0)+(ver?floor(m[k]/2):m[k]);")
r("function terug(){if(!v||v.af||v.geen||","function terug(){if(v&&!$('vzak').hidden){$('vzak').hidden=true;return true}if(!v||v.af||")
# stem
r("function praat(r){const s=v,","function praat(r){const s=v,duur=Stem.noor(r.i),")
r("s.pt=setTimeout(toon,1300+l[i].length*62);","s.pt=setTimeout(toon,duur&&Stem.aan?max(900,duur*1000*l[i].length/l.join('').length):1300+l[i].length*62);")
r("if(v!==s){el.hidden=true;return}","if(v!==s){el.hidden=true;Stem.stil();return}")
# bediening: overal links op het scherm is de loopknop
i=s.index("{const j=$('vstok'),k=j.firstElementChild"); j=s.index("const K={w:[0,1]")
s=s[:i]+"""{const j=$('vstok'),k=j.firstElementChild,c=$('vcv');let id=null,mid=null,p=null,pid=null;c.style.touchAction=j.style.touchAction='none';
const straal=()=>j.offsetWidth/2,zet=e=>{const[X,Y]=Scherm.xy(e),q=straal();let x=(X-mid[0])/(q*.75),y=-(Y-mid[1])/(q*.75);const l=hypot(x,y);if(l>1){x/=l;y/=l}if(v){v.jx=x;v.jy=y}k.style.transform=`translate(${x*q*.6}px,${-y*q*.6}px)`},
thuis=()=>{id=null;if(v)v.jx=v.jy=0;k.style.transform='';j.style.transform='';j.classList.remove('op')},
pak_=(e,los)=>{const[X,Y]=Scherm.xy(e),q=straal(),H=Scherm.H();id=e.pointerId;const tx=j.offsetLeft+q,ty=j.offsetTop+q;if(los){mid=[max(q*.8,X),min(H-q*.7,max(q,Y))];j.style.transform=`translate(${mid[0]-tx}px,${mid[1]-ty}px)`}else mid=[tx,ty];j.classList.add('op');zet(e)};
j.onpointerdown=e=>{if(id!=null)return;try{j.setPointerCapture(e.pointerId)}catch{}pak_(e,false)};
c.onpointerdown=e=>{const[X]=Scherm.xy(e);try{c.setPointerCapture(e.pointerId)}catch{}if(id==null&&e.pointerType==='touch'&&X<Scherm.W()*.42){pak_(e,true);return}if(pid==null){pid=e.pointerId;p=Scherm.xy(e);if(v)v.houd=true}};
const beweeg=e=>{if(e.pointerId===id)return zet(e);if(e.pointerId!==pid||!p||!v)return;const q=Scherm.xy(e);v.yaw-=(q[0]-p[0])*.006;v.pit=max(-.12,min(1,v.pit+(q[1]-p[1])*.004));p=q},los=e=>{if(e.pointerId===id)thuis();if(e.pointerId===pid){pid=null;p=null;if(v)v.houd=false}};
for(const q of[j,c]){q.onpointermove=beweeg;q.onpointerup=q.onpointercancel=los}
$('vtas_').onclick=()=>{if(v&&!v.af&&$('vkaart').hidden)$('vzak').hidden?Rugzak.open(v,b,gooi):Rugzak.dicht()};
"""+s[j:]
r("if(e.key==='q')$('vscan').click()","if(e.key==='q')$('vscan').click();if(e.key==='r')$('vtas_').click()")
s=s.replace("v.geen","false").replace("s.geen","false")
open(P,'w').write(s)
