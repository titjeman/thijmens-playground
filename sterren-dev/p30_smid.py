s=open('/home/claude/app/smid.js').read()
def r(a,b):
    global s
    assert a in s,a[:100]
    s=s.replace(a,b,1)
# tank in plaats van avondlimiet
i=s.index("// elke avond nieuwe ladingen"); j=s.index("const prijs=k=>geb('smelter')")
s=s[:i]+'''// elke avond nieuwe taken
function vers(){const d=Avond.dag();if(s.dag===d)return;s.dag=d;s.op=0;s.klaar={};bewaar()}
// ---- brandstof: waterstof en zuurstof, gemaakt van water. Zonnepanelen vullen langzaam bij, ook als de app dicht is.
const PERWATER=4,ruimte=()=>geb('mkoepel')?150:100,perUur=()=>geb('zon')?75:25;
const VLUCHT={Moon:8,rots:15,puin:18,ijs:18,ster:24,rood:28,blauw:32,nevel:30,rest:35,wit:35,kilo:35};
function tank(){const n=Date.now();if(typeof s.tk!=='number'||!(s.tk>=0)){s.tk=ruimte();s.tkt=n}if(!(s.tkt<=n))s.tkt=n;const bij=(n-s.tkt)/36e5*perUur();if(bij>=.25){s.tk=min(ruimte(),max(s.tk,0)+bij);s.tkt=n;bewaar()}return s.tk}
const vlucht=p=>Math.ceil((VLUCHT[p.wereld]||VLUCHT[p.k]||30)*(1-.08*lvl('motor')));
// hoeveel water er nog bij moet om er te komen (0: de tank is vol genoeg). De maan haal je altijd.
const water=p=>{const t=vlucht(p)-tank();return t<=0?0:Math.ceil(t/PERWATER)},haalt=p=>p.wereld==='Moon'||water(p)<=heb('ijs');
const zonTijd=p=>Math.ceil((vlucht(p)-tank()-heb('ijs')*PERWATER)/perUur()*60);
function tanken(n){tank();n=min(n??99,heb('ijs'),Math.ceil((ruimte()-s.tk)/PERWATER));if(n<1)return 0;s.m.ijs=heb('ijs')-n;s.tk=min(ruimte(),s.tk+n*PERWATER);bewaar();return n}
'''+s[j:]
r("return{n:'x'","return{n:'x'") if 0 else None
# verbeteringen en gebouwen
r("t:'Je loopt sneller en springt hoger. Bij niveau 2 en 4 krijg je elke avond een landing extra.'","t:'Je loopt sneller en springt hoger. Elke vlucht kost ook 8 procent minder brandstof.'")
r("t:'Elke avond één landing extra.',k:{ijzer:12","t:'Je tank vult zichzelf drie keer zo snel bij.',k:{ijzer:12")
r("t:'Levert elke avond 2 water. Planten","t:'Levert na elke vlucht 2 water. Planten")
r("Je tweede thuis. Elke avond één landing extra.","Je tweede thuis, met een tank die anderhalf keer zo groot is.")
r("Levert elke avond 2 zuurstof","Levert na elke vlucht 2 zuurstof"); r("Levert elke avond 3 water","Levert na elke vlucht 3 water"); r("Levert elke avond 2 koolstof","Levert na elke vlucht 2 koolstof")
# sonde: terug na drie vluchten, of na acht uur
r("s.sonde={k,t:Date.now()+8*36e5}","s.sonde={k,t:Date.now()+8*36e5,v:3}")
r("const sondeKlaar=()=>!!s.sonde&&Date.now()>=s.sonde.t;","const sondeKlaar=()=>!!s.sonde&&(s.sonde.v<=0||Date.now()>=s.sonde.t);")
# taken: is het drietal klaar, dan liggen er meteen drie nieuwe
r("const d=Avond.dag();if(s.taak?.dag===d&&Array.isArray(s.taak.l))return s.taak.l;","const d=Avond.dag();if(s.taak?.dag===d&&Array.isArray(s.taak.l)&&!s.taak.l.every(t=>t.af))return s.taak.l;const rn=(s.taak?.dag===d&&s.taak.r||0)+1;")
r("Onderweg.zaad('taak'+d)","Onderweg.zaad('taak'+d+(rn>1?'r'+rn:''))"); r("s.taak={dag:d,l};","s.taak={dag:d,l,r:rn};")
r("if(l.every(q=>q.af)){alle=true;","if(l.every(q=>q.af)){alle=true;s.rondes=(s.rondes||0)+1;")
# plek: wat er ligt hangt van de wereld af
r("...PLEK[k],wereld:q.w","...PLEK[k],b:Mineralen.stoffen({k,wereld:q.w,bron:q.bron}),wereld:q.w")
r("b_:PLEK[k].b,o:q.o}:null}","b_:Mineralen.stoffen({k,wereld:q.w,bron:q.bron}),o:q.o}:null}")
i=s.index("const knop=q=>{"); j=s.index("// plekken waar je al was")
s=s[:i]+'''const knop=q=>{const p=plek(q);if(!p)return'';const w=water(p);return haalt(p)?`<button class="buit" data-k="land">Landen<small>${w?`kost ${w} water`:`${vlucht(p)}% brandstof`}${dubbel(p)?', dubbel':''}</small></button>`:`<button class="buit" data-k="land">Tank te leeg<small>${round(tank())}% van ${vlucht(p)}%</small></button>`};
// ---- vertrekken kost brandstof; is die op, dan splitst je basis water. De maan haal je altijd.
function start(p){if(!haalt(p))return false;const w=min(water(p),heb('ijs'));s.m.ijs=heb('ijs')-w;s.tk=max(0,s.tk+w*PERWATER-vlucht(p));s.vl=(s.vl||0)+1;bewaar();return true}
// ---- landen: de buit komt pas binnen als je lander thuis is
function thuis(p,u){const x2=dubbel(p),r={};for(const k in u)if(u[k])r[k]=u[k]*(x2?2:1);for(const k in r)geef(k,r[k]);const vol=p.k==='ijs';tank();if(vol)s.tk=ruimte();if(s.sonde)s.sonde.v=(s.sonde.v??3)-1;const e={};if(geb('kas'))e.ijs=2;if(geb('moxie'))e.zuurstof=2;if(geb('ijsboor'))e.ijs=(e.ijs||0)+3;if(geb('mkas'))e.koolstof=2;for(const k in e)geef(k,e[k]);if(Object.keys(r).length){telt('buit');telt(p.k)}bewaar();return{u:r,x2,vol,e}}
// verzameling: welk mineraal je al eens oppakte
const ken=id=>!!ob(s.min)[id];function vond(id,n=1){s.min=ob(s.min);const nw=!s.min[id];s.min[id]=(s.min[id]||0)+n;bewaar();return nw}
'''+s[j:]
# waar je direct heen kunt: het hele zonnestelsel, sterren die je zag, en een paar beroemde
i=s.index("function bekend(){"); j=s.index("function licht(){")
s=s[:i]+'''const VAST=['p:Moon','p:Mars','p:Mercury','p:Venus','m:Io','m:Europa','m:Ganymede','m:Callisto','m:Titan','p:Pluto'],STER=['s:21421','s:27989','s:65474','s:24436','s:32349','s:91262'],BRONNEN=['bennu','psyche','ceres','enceladus'];
function bekend(){const l=VAST.map(i=>App.obj[i]).filter(Boolean),g=ob(Avond.log.g);for(const i of[...STER,...Object.keys(g).map(i=>i.match(/^[wc]:((?:p|m|s):.+)/)?.[1]).filter(Boolean)]){const o=App.obj[i];if(o&&!l.includes(o))l.push(o)}const u=l.map(o=>plek(o.soort==='ster'?{n:o.naam.replace(/ \\(.*/,''),ster:o,o}:{n:o.naam,w:o.b,o})).filter(Boolean);for(const q of Onderweg.L)if(BRON[q.id]&&(BRONNEN.includes(q.id)||Avond.heeft('o:'+q.id))){const x=plek({bron:q.id,n:q.n});if(x)u.push(x)}return u.map(x=>({...x,x2:dubbel(x)}))}
'''+s[j:]
r("ladingen()?`nog ${ladingen()} landingen vanavond`:'bouwen en rondkijken'","`tank ${round(tank()/ruimte()*100)}%`")
r("takenOpen,marsOpen,","takenOpen,marsOpen,tank,ruimte,vlucht,water,haalt,tanken,zonTijd,PERWATER,ken,vond,")
r("heb,lvl,geb,ladingen,","heb,lvl,geb,")
open('/home/claude/app/smid.js','w').write(s)
