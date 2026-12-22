def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:90],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
s('app.js',
("const stapel=[];","""// panelen over de hemel (tour, tijdmachine, datum): één tegelijk, en de terugknop sluit ze
let pan=null,panH=0,wisselt=false;const rustig=(f,n=0)=>negeer&&n<25?setTimeout(()=>rustig(f,n+1),40):f();
const wissel=()=>{const f=pan;if(f){wisselt=true;pan=null;try{f()}finally{wisselt=false}}},paneel=f=>{pan=f;if(ingebed)return;rustig(()=>{if(pan!==f||panH)return;try{history.pushState({p:1},'');panH=1}catch{}})},paneelWeg=()=>{if(wisselt)return;pan=null;if(panH){panH=0;rustig(()=>{negeer++;try{history.back()}catch{negeer--}})}};
const stapel=[];"""),
("if(negeer){negeer--;return}hd=max","if(negeer){negeer--;return}if(!hd&&panH){panH=0;wissel();return}hd=max"),
("if(z>-6){try{donkerOm","if(z>-9){try{donkerOm"),
("ingebed,plek:()=>plek","ingebed,wissel,paneel,paneelWeg,stem:()=>!!stemNL(),plek:()=>plek"),
("staat nu onder de horizon. ${opkomst(o)}.`","staat nu onder de horizon.${op(o)}`",2),
("function naar(o,stilte){","const op=o=>{const t=opkomst(o);return t?` ${t}.`:''};\nfunction naar(o,stilte){"),
("const toonMenu=()=>{const v=Ruimte.overkomsten()[0];","const toonMenu=()=>{"),
("$('miss').textContent=v?","setTimeout(()=>{const v=Ruimte.overkomsten()[0];$('miss').textContent=v?"),
("Ruimte.sats.length?'Volg hem live':'Baangegevens nog niet geladen';try{","Ruimte.sats.length?Ruimte.vers()?'Volg hem live':'Maak verbinding voor verse gegevens':'Baangegevens nog niet geladen';try{"),
(".toLowerCase()}`:''}catch(e){console.warn(e)}$('camuit')",".toLowerCase()}`:''}catch(e){console.warn(e)}},60);$('camuit')"))
s('ruimte.js',("2592e5||!vers()","48e7||!vers()"),
("Een heldere stip die rustig overkomt, iets zwakker dan het ISS.","Vanuit Nederland blijft hij heel laag in het zuiden, hooguit een graad of twaalf. Vanuit Zuid-Europa is het een heldere stip, iets zwakker dan het ISS."),
("Komt in Nederland nooit hoog: zijn baan blijft dicht bij de evenaar.","In Nederland komt hij niet boven de horizon: zijn baan blijft te dicht bij de evenaar. Vanaf de Canarische Eilanden zie je hem wel."),
("if(!s)return[];const p","if(!s||!vers())return[];const p"),
(" if(q)u.push("," if(!vers()){return{html:'<section class=\"d\" id=\"d-oud\"><h3>Baangegevens zijn te oud</h3><p>Een satelliet verandert steeds een beetje van baan. Maak even verbinding met internet, dan haalt de app verse gegevens op.</p></section>',lees:i?.weet||[],nav:[],start(){}}}\n if(q)u.push("),
("'<p>Hij komt wel over,","o.nr===48274?'<p>Hij komt vanuit Nederland nauwelijks boven de daken uit. Op vakantie in Zuid-Europa heb je meer kans.</p>':'<p>Hij komt wel over,"),
("x.globalAlpha=1}const n=","x.globalAlpha=1}if(!vers())return;const n="),
("return{begin(a)","return{vers,begin(a)"))
s('kalender.js',
("if(cache&&sleutel===k)return cache;","const leeft=q=>(q.eind||q.d)>new Date();if(cache&&sleutel===k)return cache.filter(leeft);"),
("return cache=l.filter(q=>q.d>nu)}","cache=l;return l.filter(leeft)}"),
("const q=A.SearchSunLongitude(lo,t0,366);if(!q)continue;const nacht=q.date.getHours()<12?new Date(q.date-432e5):q.date,v=new Date(nacht);v.setHours(23,0,0,0);",
 "const laat=/^(Qua|Ori|Leo)/.test(n);let v,s=t0.AddDays(-2);for(let i=0;i<2;i++){const q=A.SearchSunLongitude(lo,s,367);if(!q)break;v=new Date(q.date.getHours()<12?q.date-432e5:+q.date);if(laat)v.setDate(v.getDate()+1);v.setHours(laat?5:23,0,0,0);if(+v+(laat?72e5:288e5)>nu)break;s=q.AddDays(20)}if(!v)continue;"),
("w:v,uur:'hele nacht'})}","w:v,eind:new Date(+v+(laat?72e5:288e5)),uur:laat?'best rond 5 uur ’s ochtends':'hele nacht'})}"),
("`De aarde neemt een hap uit de maan: op het hoogtepunt","`De aarde neemt een ${e.obscuration<.1?'heel klein hapje':'hap'} uit de maan: op het hoogtepunt"),
("z=A.NextLocalSolarEclipse","else if(z.peak.altitude<=0&&(z.partial_begin.altitude>1||z.partial_end.altitude>1)){const avondZ=z.partial_begin.altitude>0,r=A.SearchRiseSet('Sun',obs,avondZ?-1:1,z.partial_begin.time,1);if(r){const a=A.Equator('Sun',r,obs,true,true),b=A.Equator('Moon',r,obs,true,true),ds=A.AngleBetween(a.vec,b.vec),rs=.26656/a.dist,rm=Math.asin(1737.4/149597870.7/b.dist)*180/Math.PI,br=min(1,max(0,(rs+rm-ds)/(2*rs)));if(br>.05){ok++;V(avondZ?new Date(+r.date-12e5):new Date(+r.date+12e5),'Gedeeltelijke zonsverduistering',`De zon ${avondZ?'gaat onder':'komt op'} terwijl de maan ervoor schuift: bij de horizon is al ${nl(br*100)}% van zijn breedte bedekt. Zoek een plek met vrij uitzicht naar het ${avondZ?'westen':'oosten'}, en kijk alleen met een echte eclipsbril.`,{soort:'zon',o:'p:Sun',kop:'Verduistering'})}}}z=A.NextLocalSolarEclipse"),
("let m=t0;","let m=t0.AddDays(-1);"),
("w:avond(v.date),uur:'hele nacht'}","w:avond(v.date),eind:new Date(max(+v.date,+avond(v.date)+288e5)),uur:'hele nacht'}"),
("{soort:'zon',o:'p:Sun',kop:'Seizoen'}","{soort:'zon',o:'p:Sun',kop:'Seizoen',stil:true}"),
("<button data-z=\"${i}\">Laat zien</button>","${q.stil?'':`<button data-z=\"${i}\">Laat zien</button>`}"),
("Tijden gelden voor jouw plek.","Berekend voor: ${App.plek().naam}. Andere plek? Kies die bij Instellingen."),
(".join('')+'<p class=\"fijn\">",".join('')+`<p class=\"fijn\">"),("kunnen een dag schelen.</p>'","kunnen een dag schelen.</p>`"),
("$('kaf').textContent='over '+af(e.d-new Date())","$('kaf').textContent=e.d>new Date()?'over '+af(e.d-new Date()):'nu bezig'"))
s('tour.js',
("function start(){App.sluit();","function start(){App.sluit();App.wissel();"),
("{App.meld(d?`Het is nog","{App.paneelWeg();App.meld(d?`Het is nog"),
("if(l.length<2){","if(l.length<2){App.paneelWeg();"),
("document.body.classList.add('tourt');volgende()}","document.body.classList.add('tourt');App.paneel(stop);if(stem&&!App.stem())$('tstem').textContent='Geen stem';volgende()}"),
("function stop(){if(!st)return;","function stop(){if(!st)return;App.paneelWeg();"),
("function eeuwen(){App.sluit();","function eeuwen(){App.sluit();App.wissel();"),
("{App.meld('De tijdmachine werkt zonder","{App.paneelWeg();App.meld('De tijdmachine werkt zonder"),
("naarEeuw(0);App.naar(App.obj['b:UMa'],true)","naarEeuw(0);App.paneel(eeuwDicht);App.naar(App.obj['b:UMa'],true)"),
("function eeuwDicht(){if(!eeuw)return;","function eeuwDicht(){if(!eeuw)return;App.paneelWeg();"),
("App.sluit();App.zetTijd((d-Date.now())/36e5);const A","App.sluit();App.wissel();App.paneel(dagDicht);App.zetTijd((d-Date.now())/36e5);const A"),
("function dagDicht(){if($('dag').hidden)return;","function dagDicht(){if($('dag').hidden)return;App.paneelWeg();"),
("f<172?'een bijna volle maan'","f<135?'een wassende maan':f<172?'een bijna volle maan'"),
("f<262?'een afnemende maan'","f<225?'een maan die net vol was geweest':f<262?'een afnemende maan'"),
("de snelste van de heldere sterren.'","de snelste van de heldere sterren die je hier ziet.'"),
("abs(j)<60000?'Zo zagen neanderthalers de steelpan: al bijna hetzelfde, maar net anders.':'Onze soort bestond al, maar de steelpan leek nog niet op een pan.'","abs(j)<40000?'Zo zagen mensen in de ijstijd de steelpan: bijna hetzelfde, maar net anders.':abs(j)<70000?'In deze tijd keken er ook nog neanderthalers naar deze sterren.':'Onze soort bestond al. Ook toen leek het op een pan, maar met een rechtere steel en een andere bak.'"))
s('loop.js',("`${nl(m[0],1)} bar`)","m===D.m[0]?'Wolkentop':`${nl(m[0],1)} bar`)"),
("kaart('Hier zou je schip allang zijn geplet. Dieper ligt nog tienduizenden kilometers gas, dat langzaam in vloeistof overgaat. Een bodem kom je nooit tegen.'","kaart('Hier zou je schip allang zijn geplet. '+(s.b==='Uranus'||s.b==='Neptune'?'Na nog duizenden kilometers gaat het gas waarschijnlijk over in een hete, dichte massa van water, ammoniak en methaan.':'Dieper ligt nog tienduizenden kilometers gas, dat langzaam in vloeistof overgaat.')+' Een vaste grond kom je nooit tegen.'"),
("v.hidden=false;const t0","v.hidden=false;v.onclick=()=>v.hidden=true;const t0"))
s('index.html',("1969-07-20T22:17","1969-07-20T21:17"),('class="leeg ar" id="gps"','class="leeg" id="gps"'),
("#rknop button{flex:1;min-height:48px;padding:0 10px;font-size:16px}","#rknop button{flex:1 1 auto;min-height:48px;padding:0 8px;font-size:clamp(14px,4.1vw,16px);white-space:nowrap}"),
("font:800 38px/1.02 var(--kop);font-variant-numeric","font:800 clamp(29px,9vw,38px)/1.02 var(--kop);white-space:nowrap;font-variant-numeric"))
s('sw.js',("sterren-8","sterren-9"))
s('reis.js',
("function voyager(){","""function sat(){const g=new T.Group(),lijf=new T.Mesh(new T.BoxGeometry(2,2.4,2),new T.MeshStandardMaterial({color:0xc79a45,roughness:.4,metalness:.7})),pan=new T.MeshStandardMaterial({color:0x2a3d7a,roughness:.35,metalness:.5,emissive:0x0a1030});g.add(lijf);for(const k of[-1,1])for(let i=0;i<3;i++){const p=new T.Mesh(new T.BoxGeometry(2.1,2.2,.08),pan);p.position.x=k*(2.5+i*2.25);g.add(p)}const s=new T.Mesh(new T.SphereGeometry(1.1,32,12,0,2*PI,0,1.1),new T.MeshStandardMaterial({color:0xe9e9e4,roughness:.6,side:T.DoubleSide}));s.rotation.x=-PI/2;s.position.z=.1;g.add(s);return g}
function webb(){const g=new T.Group(),goud=new T.MeshStandardMaterial({color:0xe8b23f,roughness:.22,metalness:.85,emissive:0x3a2606});for(let q=-2;q<=2;q++)for(let r=-2;r<=2;r++){if(abs(q+r)>2||(!q&&!r))continue;const h=new T.Mesh(new T.CylinderGeometry(.96,.96,.16,6),goud);h.rotation.x=PI/2;h.position.set(1.5*q,1.5+sqrt(3)*(r+q/2),0);g.add(h)}for(let i=0;i<5;i++){const v=new T.Shape();[[-7.4,0],[-3,3.6],[3,3.6],[7.4,0],[3,-3.6],[-3,-3.6]].forEach((p,j)=>j?v.lineTo(...p):v.moveTo(...p));const m=new T.Mesh(new T.ShapeGeometry(v),new T.MeshStandardMaterial({color:i?0xb9a9c9:0xd9cfe0,roughness:.3,metalness:.5,side:T.DoubleSide}));m.rotation.x=-PI/2;m.position.y=-3.4-i*.28;g.add(m)}const a=new T.Mesh(new T.CylinderGeometry(.07,.07,7,8),new T.MeshStandardMaterial({color:0x33353b}));a.rotation.x=PI/2-.28;a.position.set(0,2.6,3.4);g.add(a);const b=new T.Mesh(new T.CylinderGeometry(.5,.5,.2,20),goud);b.rotation.x=PI/2;b.position.set(0,1.5,6.9);g.add(b);return g}
const schuin=(g,k,x=.5,y=.6)=>{const h=new T.Group();g.scale.setScalar(k);g.rotation.set(x,y,.1);h.add(g);return h};
function voyager(){"""),
("if(o.b!=='Moon'){t.push(pl('Moon','Verder dan de maan zijn mensen nog nooit geweest. Apollo deed er drie dagen over.',11))}",
"""const hier=o.soort==='planeet',zonwaarts=['Venus','Mercury','Sun'].includes(WERELD[o.b]?.ouder||o.b);
 if(hier){t.push({n:'Gps-satelliet',d:20200,t:'Ruim dertig van deze satellieten vertellen je telefoon waar je bent. Hun klokken lopen hier elke dag 38 miljoenste van een seconde voor op die van ons, precies zoals Einstein voorspelde.',maak:()=>schuin(sat(),.85),r:7,ong:true},{n:'Tv-satellieten',d:35786,t:'Op deze hoogte duurt een rondje precies een dag. Daardoor lijkt een satelliet stil te hangen, en hoeft je schotel nooit te draaien.',maak:()=>{const g=new T.Group();[[0,0,0,.95],[-13,4,-16,.6],[13,-4,-24,.6]].forEach(([x,y,z,k])=>{const q=schuin(sat(),k,-.25,-.7);q.position.set(x,y,z);g.add(q)});return g},r:8,ong:true})}
 if(o.b!=='Moon'){t.push(pl('Moon','Verder dan een rondje om de maan zijn mensen nooit geweest. In 2026 vloog Artemis II er nog omheen, voor het eerst sinds Apollo.',11))}
 if(o.b!=='Moon'&&!zonwaarts)t.push({n:'James Webb-telescoop',d:1.5e6,t:'De grootste ruimtetelescoop ooit. Achter een zonnescherm zo groot als een tennisbaan is het er kouder dan −220 °C. Zo ziet hij sterrenstelsels van 13,5 miljard jaar geleden.',maak:()=>schuin(webb(),1.05,.22,-.65),r:8,ong:true});
 if(hier&&zonwaarts)t.push({n:'Zonnewachter',d:1.5e6,t:'Hier hangen satellieten die dag en nacht naar de zon kijken. Komt er een uitbarsting aan, dan waarschuwen ze ons.',maak:()=>schuin(sat(),.95),r:8,ong:true});
 if(hier&&o.b!=='Moon')t.push({n:'Kijk eens om',d:2.5e7,t:'Dat blauwe stipje is de aarde, met de maan als zwak puntje ernaast. Iedereen die je kent, woont daar.',maak:()=>{const g=new T.Group(),b=new T.Mesh(new T.SphereGeometry(.55,24,16),new T.MeshBasicMaterial({color:0x9cc8ff})),m=new T.Mesh(new T.SphereGeometry(.16,16,12),new T.MeshBasicMaterial({color:0xbdb8ae}));m.position.set(5.5,1.2,0);g.add(b,m,gloed(0x5a9dff,9));return g},r:8,ong:true});"""),
("if(hulp!=='Venus')t.push(pl('Venus',","const baan=(b,d,x,r)=>nu(b)<eind*.95?t.push(pl(b,x,r)):t.push({n:'Baan van '+P['p:'+b].naam,d:d*AE,t:`Hier kruis je de baan van ${P['p:'+b].naam}. De planeet zelf staat nu aan de andere kant van de zon.`,maak:()=>veld(60,30,true),r:10,ong:true});if(hulp!=='Venus')baan('Venus',.28,"),
("onder.'));if(hulp==='Sun')t.push(pl('Mercury',","onder.');if(hulp==='Sun')baan('Mercury',.61,"),
("zo breed als bij ons.',10))}","zo breed als bij ons.',10)}"),
("d:2*AE,t:'Miljoenen","d:max(2,P['p:Mars'].au+.15)*AE,t:'Miljoenen"),
("t:'Na de zon de dichtstbijzijnde ster: een kleine rode dwerg met minstens één planeet. Met een gewoon ruimteschip duurt het tienduizenden jaren.'","t:'Na de zon de dichtstbijzijnde ster: een kleine rode dwerg met minstens één planeet. Met een gewoon ruimteschip duurt het tienduizenden jaren.'+(R.v[0]*o.v[0]+R.v[1]*o.v[1]+R.v[2]*o.v[2]<.6?' Eigenlijk ligt hij niet op de route: we maken een omweg.':'')"),
("draait hier in een paar ${o.b==='Titan'?'weken':'dagen'} omheen.`","draait hier in ${{Io:'nog geen twee',Europa:'ruim drie',Ganymede:'zeven',Callisto:'bijna 17',Titan:'16'}[o.b]||'een paar'} dagen omheen.`"))
