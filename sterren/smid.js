// Sterrensmid: buit uit sterren en werelden, een schip dat beter wordt en een sonde voor de nacht.
// Wat je waar vindt, klopt met hoe de natuur het maakt. Het scheppen zelf is spel.
const Smid=(()=>{
const $=i=>document.getElementById(i),{min,max,random,floor,round,sin,cos,PI}=Math,KEY='sterren.smid';
const STOF={ijzer:{n:'IJzer',k:'#b9c0c8'},ijs:{n:'Water',k:'#8fd3ff'},koolstof:{n:'Koolstof',k:'#8d8f99'},zuurstof:{n:'Zuurstof',k:'#7fa8ff'},silicium:{n:'Silicium',k:'#c79bff'},titaan:{n:'Titanium',k:'#7fe0c4'},goud:{n:'Goud',k:'#ffd04a'},waterstof:{n:'Waterstof',k:'#ffe2a0'},diamant:{n:'Diamant',k:'#bdf0ff'},ammoniakijs:{n:'Ammoniak-ijs',k:'#eef3ff'},methaanijs:{n:'Methaan-ijs',k:'#5ff0d0'},zwavelijs:{n:'Zwavel-ijs',k:'#e6ff3a'},helium3:{n:'Helium-3',k:'#ff5ab8'},kernvonk:{n:'Kernvonk',k:'#b48aff'},licht:{n:'Sterrenlicht',k:'#fff3c4'},kristal:{n:'Grotkristal',k:'#ffb24a'},zwavel:{n:'Zwavel',k:'#f2d21b'},vluchtig:{n:'Vluchtig ijs',k:'#d4e4ee'},zout:{n:'Zeezout',k:'#f0dfa8'},stikstof:{n:'Stikstofijs',k:'#d4e4ee'}};
// hitte per seconde laden, verdeling van de buit, waarom
const PLEK={
rots:{n:'Rotswereld',h:.08,b:{ijzer:.84,silicium:.12,titaan:.04},w:'In de grond van rotswerelden zit veel ijzer. Op Mars is het verroest, en daarom is hij rood.'},
puin:{n:'Planetoïde',h:.07,b:{ijzer:.8,ijs:.12,silicium:.08},w:'Planetoïden zijn resten van werelden die nooit afkwamen. Sommige bestaan voor een groot deel uit ijzer en nikkel.'},
ijs:{n:'IJswereld',h:.07,b:{ijs:.85,koolstof:.1,zuurstof:.05},w:'Ver van de zon is ijs zo hard als steen. Water kun je splitsen in waterstof en zuurstof: raketbrandstof.'},
gas:{n:'Gasreus',h:.1,b:{ijs:.55,koolstof:.45},w:'Diep in zulke reuzen zit water en methaan. In methaan zit koolstof. Misschien regent het er zelfs diamant.'},
ster:{n:'Planeet bij een ster',h:.1,b:{koolstof:.6,zuurstof:.2,ijzer:.2},w:'Sterren zoals de zon maken aan het eind van hun leven koolstof en zuurstof.'},
rood:{n:'Bij een rode reus',h:.14,b:{koolstof:.85,zuurstof:.15},w:'Opgezwollen reuzensterren maken koolstof en blazen die de ruimte in. De koolstof in jouw lichaam komt ook uit sterren.'},
blauw:{n:'Bij een blauwe reus',h:.26,b:{zuurstof:.5,silicium:.42,titaan:.08},w:'Zware sterren bakken zuurstof, neon en silicium. Ze branden zo fel dat ze na een paar miljoen jaar al op zijn.'},
nevel:{n:'Nevel',h:.1,b:{zuurstof:.4,koolstof:.4,ijs:.2},w:'In zulke wolken zweven resten van oude sterren, zoals zuurstof en koolstof. Er worden nieuwe sterren van gemaakt.'},
rest:{n:'Ontplofte ster',h:.22,b:{titaan:.5,silicium:.25,ijzer:.25},w:'Bij een supernova ontstaat onder meer titanium. Telescopen zagen het gloeien in de resten.'},
wit:{n:'Ontplofte witte dwerg',h:.22,b:{ijzer:.6,titaan:.4},w:'Dit soort ontploffing maakt enorm veel ijzer. Een flink deel van het ijzer in je bloed is zo ontstaan.'},
kilo:{n:'Botsende neutronensterren',h:.26,b:{goud:.5,titaan:.5},w:'Toen dit in 2017 gebeurde, ontstond naar schatting meerdere keren het gewicht van de aarde aan goud.'}};
const SCHIP={
zuurstof:{n:'Zuurstof',t:'',k:[{zuurstof:20,ijs:14},{zuurstof:26,ijzer:20},{zuurstof:34,silicium:14,kristal:3},{zuurstof:60,titaan:20,kristal:4},{titaan:44,goud:5,kristal:6}]},
warm:{n:'Verwarming',t:'',k:[{ijzer:16,koolstof:16},{koolstof:36,ijzer:10},{koolstof:36,zwavel:6,kristal:3},{koolstof:64,zwavel:10,kristal:4},{titaan:40,goud:5,licht:2,kristal:6}]},
koel:{n:'Koeling',t:'',k:[{ijs:22,titaan:7},{ijs:30,silicium:14},{silicium:30,ijs:20,kristal:3},{silicium:54,vluchtig:10,kristal:4},{titaan:34,vluchtig:14,goud:5,kristal:6}]},
straling:{n:'Stralingsschild',t:'',k:[{ijzer:26,titaan:7},{ijzer:36,titaan:8},{titaan:16,ijzer:32,kristal:3},{titaan:34,koolstof:40,kristal:4},{titaan:54,goud:8,kristal:6}]},
energie:{n:'Accu',t:'',k:[{silicium:24,ijzer:12},{silicium:30,koolstof:14},{silicium:40,ijzer:10,kristal:3},{silicium:66,goud:5},{goud:10,licht:4,silicium:44}]},
beweging:{n:'Beweging',t:'',k:[{ijs:16,koolstof:16},{zuurstof:24,ijzer:22},{zuurstof:34,titaan:14,kristal:2},{titaan:30,zuurstof:50},{titaan:54,licht:4}]},
pantser:{n:'Pantser',t:'',k:[{ijzer:26,silicium:10},{ijzer:32,silicium:14},{titaan:18,silicium:28,kristal:3},{titaan:36,silicium:42},{titaan:56,goud:8}]},
ruim:{n:'Rugzak',t:'Je draagt 5 kilo meer. Bij niveau 2 en 4 krijg je er een vak voor voorraad bij.',k:[{ijzer:24,koolstof:9},{ijzer:32,ijs:14},{koolstof:32,ijzer:24},{silicium:48,koolstof:34},{titaan:44,silicium:50}]},
boor:{n:'Scanner',t:'Je scan reikt verder en vindt meer.',k:[{ijzer:20,silicium:14},{ijzer:28,koolstof:18},{koolstof:32,silicium:22},{silicium:54,titaan:24},{titaan:46,goud:8}]},
motor:{n:'Motor',t:'Elke vlucht kost 8 procent minder brandstof. Zo kom je verder op één tank.',k:[{ijs:20,zuurstof:14},{ijs:30,koolstof:16},{zuurstof:34,ijs:24},{zuurstof:60,titaan:22},{zuurstof:64,goud:8,licht:4}]}};
// hogere niveaus van het pak vragen bewerkt materiaal. De bijzondere stoffen (kristal, zwavel, zout, stikstof, licht, goud) blijven
{const BEWERKT=[{},{plaat:2},{staal:3,glas:2},{legering:2,staal:3},{chip:2,legering:3}],RUW=['ijzer','ijs','koolstof','zuurstof','silicium','titaan'];for(const q of Object.values(SCHIP))q.k=q.k.map((k,i)=>{if(!i)return k;const u={};for(const[a,n]of Object.entries(k))u[a]=RUW.includes(a)?Math.ceil(n*(i>2?.45:.8)):n;return{...u,...BEWERKT[i]}})}
// lv = vanaf welk niveau je het kunt bouwen, d = bouwtijd in seconden
const BOUW={
kas:{lv:1,n:'Kas',t:'Hier groeit alles wat je team eet en ademt. Planten groeien echt in maangrond: dat lukte in 2022 op aarde.',k:{ijs:6},d:60},
smelter:{lv:3,n:'Smelterij',t:'Maakt platen en glas. Andere verbeteringen kosten een vijfde minder.',k:{ijzer:10,ijs:4},d:60},
keuken:{lv:4,n:'Keuken',t:'Maakt eten van je oogst. Bemanningen op andere werelden zijn er dol op.',k:{plaat:3,ijzer:4,kr:20},d:120},
zon:{lv:5,n:'Zonnepanelen',t:'Je tank vult zichzelf drie keer zo snel bij.',k:{glas:4,plaat:2,kr:30},d:180},
werkplaats:{lv:7,n:'Werkplaats',t:'Maakt lampen, kabels en filters.',k:{plaat:8,glas:4,kr:80},d:300},
haven:{lv:8,n:'Landingsplaats',t:'Je sonde brengt anderhalf keer zoveel mee.',k:{plaat:6,lamp:2,kr:80},d:900},
telescoop:{lv:9,n:'Telescoop',t:'Je scant elke landingsplek alvast vanuit de lucht: wat dichtbij ligt, zie je meteen.',k:{glas:8,silicium:6,kr:120},d:1800},
garage:{lv:10,n:'Garage',t:'Bij elke landing staat er een wagen klaar, ruim twee keer zo snel als rennen. Het record op de maan is 18 km/u, uit 1972.',k:{staal:4,plaat:6,kr:150},d:1800},
lab:{lv:11,n:'Lab',t:'Onderzoekt vondsten, slijpt lenzen en maakt chips.',k:{glas:8,staal:4,lamp:2,kr:200},d:3600},
antenne:{lv:12,n:'Antenne',t:'Je sonde kan naar sterren, en je weet een dag vooruit wanneer er alarm is.',k:{kabel:4,silicium:10,kr:250},d:3600},
museum:{lv:14,n:'Museum',t:'Hier staan je mooiste vondsten echt tentoongesteld.',k:{staal:6,glas:8,titaan:6,kr:400},d:7200}};
// De Marsbasis (dec 2026) zit niet in de eerste versie: hij was niet af. Wie er al iets had staan, houdt het voordeel. Nieuw bouwen kan niet
Object.assign(BOUW,{mkoepel:{op:'mars',n:'Marskoepel',t:'Je tweede thuis, met een tank die anderhalf keer zo groot is. Een dag duurt hier 24 uur en 40 minuten.',k:{ijzer:40,zuurstof:20}},moxie:{op:'mars',n:'Zuurstofmaker',t:'Levert na elke vlucht 2 zuurstof. De rover Perseverance maakte in 2021 echt zuurstof uit Marslucht.',k:{ijzer:30,titaan:6}},ijsboor:{op:'mars',n:'IJsboor',t:'Levert na elke vlucht 3 water. Op Mars ligt op veel plekken ijs vlak onder de grond.',k:{ijzer:35,silicium:18}},mkas:{op:'mars',n:'Aardappelkas',t:'Levert na elke vlucht 2 koolstof. Marsgrond is giftig: je moet hem eerst wassen.',k:{ijs:40,koolstof:30}},heli:{op:'mars',n:'Helikopter',t:'Verkent de omgeving: taken leveren de helft meer op. Ingenuity vloog hier 72 keer.',k:{titaan:10,silicium:20}},raket:{op:'mars',n:'Sterrenschip',t:'Het grootste dat je kunt bouwen. Elke vlucht kost nog maar de helft.',k:{titaan:22,goud:8,zuurstof:40,licht:5}}});
const marsOpen=()=>false;
const SONDE={gordel:{n:'Planetoïdengordel',b:{ijzer:[5,8]},t:'Je sonde landde op een brok van 30 meter. De zwaartekracht was er zo zwak dat hij bijna wegstuiterde.'},europa:{n:'Europa',b:{ijs:[5,8]},t:'Je sonde schraapte ijs van Europa. Onder die korst zit waarschijnlijk meer water dan in alle zeeën op aarde.'},betelgeuze:{n:'Betelgeuze',eis:'antenne',b:{koolstof:[4,7]},t:'Je sonde vloog door het stof rond Betelgeuze. In 2019 werd de ster ineens zwakker, door precies zo’n stofwolk.'},krab:{n:'Krabnevel',eis:'antenne',b:{titaan:[1,3],ijzer:[2,4]},t:'Je sonde zeefde de Krabnevel. Al dat gas zat in 1054 nog in één ster.'}};
// echte ontploffingen uit de geschiedenis, één avond per week
const LJ=9.4607e12,ALARM=[{n:'De botsing van 2017',s:'kilo',d:1.3e8,kl:[.75,.8,1],hip:65474,t:'Op 17 augustus 2017 zagen we voor het eerst twee neutronensterren botsen. Eerst trilde de ruimte zelf, 1,7 seconde later kwam de flits.'},
{n:'De supernova van 1054',s:'rest',d:6500,kl:[1,.8,.6],hip:21421,t:'In juli 1054 was deze ster wekenlang overdag te zien. Chinese sterrenkundigen schreven het op. Nu is het de Krabnevel.'},
{n:'De ster van Tycho, 1572',s:'wit',d:8500,kl:[1,.95,.85],hip:3179,t:'Tycho Brahe zag in 1572 een nieuwe ster, feller dan Venus. Het bewees dat de hemel toch kan veranderen.'},
{n:'Supernova 1987A',s:'rest',d:1.68e5,kl:[1,.6,.45],hip:30438,t:'In 1987 ontplofte er een ster in een klein buurstelsel. Voor het eerst sinds 1604 kon je er een gewoon met je ogen zien.'},
{n:'De ster van Kepler, 1604',s:'wit',d:1.7e4,kl:[1,.9,.7],hip:80763,t:'De laatste ontploffing in onze eigen Melkweg die mensen met het blote oog zagen. Johannes Kepler volgde hem een jaar lang.'}];
// ---- opslag
// pakonderdelen. Wie al een ruimtepak had (schild), houdt voor elk onderdeel dat niveau
const PAK=['zuurstof','warm','koel','straling','energie','beweging','pantser'];
let App=null,s={};const ob=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
let kop=0;function laadop(){s={};try{s=ob(JSON.parse(Proef.lees(KEY)||'{}'))}catch{try{s=ob(JSON.parse(localStorage.getItem(Proef.key(KEY)+'.kopie')||'{}'))}catch{}}for(const k of['m','sch','geb','klaar'])s[k]=ob(s[k]);oud()}
// januari 2027: meeneemspullen speel je vrij (uitrusting.js). Wie al eens speelde, houdt ze allemaal
const MEE=['fles','kit','koelte','warmte','pil','cel','kist'];
// stap 1.2 (21 dec 2026): zeezout is geen grondstof meer, stikstofijs heet nu vluchtig ijs. Niets gaat verloren
function oud(){const m=s.m;if(m.stikstof){m.vluchtig=(+m.vluchtig||0)+(+m.stikstof||0)}delete m.stikstof;if(m.zout){m.silicium=(+m.silicium||0)+(+m.zout||0)}delete m.zout;if(!s.mv||typeof s.mv!=='object')s.mv=s.vl>0||Object.keys(s.geb).length?Object.fromEntries(MEE.map(k=>[k,1])):{}}laadop();
// testmodus: na elke wijziging is alles weer vol
function vul(){for(const k in STOF)s.m[k]=Proef.VEEL;s.sp=ob(s.sp);for(const k of Productie.SPUL)s.sp[k]=Proef.VEEL;s.kr=Proef.VEEL;s.tk=ruimte();s.tkt=Date.now();s.vl=max(20,+s.vl||0);alles()}
// en alles is op zijn hoogst: niveau, pak, schip, gebouwen, uitvindingen, gereedschap, relieken. Zo is elke wereld meteen te bezoeken (Thijmen, 27 december)
function alles(){try{const M=Niveau.MAX,vul_=(k,l,n=1)=>{s[k]=ob(s[k]);for(const i of l)s[k][i]=n};s.erv=max(+s.erv||0,Niveau.TOT[M-1]);s.ervt=2;s.nvl=M;s.nvq=[];for(const k of[...PAK,...Object.keys(SCHIP)])s.sch[k]=5;s.sch.schild=5;
const d=Avond.dag();for(const k in BOUW)if(!BOUW[k].op)s.geb[k]??=d;s.nv=ob(s.nv);for(const k in Werf.VER)s.nv[k]=5;s.bw=s.bw2=s.pw=null;s.les2=9;s.leer=max(9,+s.leer||0);s.kn=Proef.VEEL;
vul_('mv',MEE);vul_('ut',Object.keys(Uitrusting.ONTWIKKEL));vul_('sets',Object.keys(Uitrusting.SETS));vul_('ger',Bezig.GER);vul_('tech',Object.keys(Eigen.TECH));vul_('mst',Object.keys(Nest.MEESTER));vul_('rel',Nest.PLEK)}catch(e){/* bij het laden bestaan nog niet alle onderdelen: dan de volgende keer */}}
const bewaar=()=>{if(window.OPSLAG_DICHT)return;if(Proef.aan)vul();try{localStorage.setItem(Proef.key(KEY),JSON.stringify(s));if(s.vl>0&&Date.now()-kop>6e4){kop=Date.now();localStorage.setItem(Proef.key(KEY)+'.kopie',JSON.stringify(s));navigator.storage?.persist?.().catch(()=>0)}}catch{if(!kop){kop=1;App?.meld?.(BT.t('opslagVol'))}}};
// wisselen tussen testmodus en normaal: elk zijn eigen opslag
function wisselProef(){bewaar();Proef.zet(!Proef.aan);laadop();Avond.laadop();if(Proef.aan)bewaar();vers()}
const heb=k=>+s.m[k]||0,lvl=k=>k==='schild'?PAK.reduce((a,q)=>a+lvl(q),0)/PAK.length|0:min(5,+(PAK.includes(k)?s.sch[k]??(k==='beweging'?max(s.sch.schild||0,s.sch.motor||0):s.sch.schild):s.sch[k])||0),geb=k=>((s.bw||s.bw2)&&Werf.check(),!!s.geb[k]),geef=(k,n)=>Productie.bij(k,n);
// elke avond nieuwe taken
function vers(){const d=Avond.dag();if(s.dag===d)return;s.dag=d;s.op=0;s.klaar={};bewaar()}
// ---- brandstof: waterstof en zuurstof, gemaakt van water. Zonnepanelen vullen langzaam bij, ook als de app dicht is.
const PERWATER=4,ruimte=()=>geb('mkoepel')||Werf.kop()>=4?150:100,perUur=()=>Werf.werkt('zon')?(50+25*Werf.niveau('zon'))*(window.Hemel?.paneel()??1):25;
const VLUCHT={Jupiter:34,Saturn:42,Uranus:50,Neptune:55,Moon:8,Mars:15,Venus:16,Mercury:20,Io:34,Europa:34,Ganymede:34,Callisto:34,Titan:42,enceladus:42,ceres:24,miranda:44,Pluto:58,puin:22,rots:20,vesta:24,halley:52,arrokoth:58,eris:60,proxima:48,siriusb:50,trappist:52,pulsar:66,ijs:50,ster:45,rood:55,blauw:60,nevel:60,rest:65,wit:65,kilo:65};
// alleen om de lijst te ordenen. Besluit Thijmen 19 dec: elke plek is vanaf het begin bereikbaar, niets zit op slot.
const RING={Moon:0,Mars:0,Venus:0,Mercury:0,Io:1,Europa:1,Ganymede:1,Callisto:1,Titan:1,enceladus:1,ceres:1,bennu:0,Pluto:3,puin:1,ijs:3,rots:1},ring=p=>RING[p.wereld]??RING[p.bron]??RING[p.k]??3;
function tank(){const n=Date.now();if(typeof s.tk!=='number'||!(s.tk>=0)){s.tk=ruimte();s.tkt=n}if(!(s.tkt<=n))s.tkt=n;const bij=(n-s.tkt)/36e5*perUur();if(bij>=.25){s.tk=min(ruimte(),max(s.tk,0)+bij);s.tkt=n;bewaar()}return s.tk}
const vlucht=p=>Math.ceil((VLUCHT[p.wereld||p.gas]||VLUCHT[p.bron]||VLUCHT[p.k]||30)*(1-.08*lvl('motor'))*(geb('raket')?.5:1)*Gaven.brandstof(p));
// hoeveel water er nog bij moet om er te komen (0: de tank is vol genoeg). De maan haal je altijd.
const water=p=>{const t=vlucht(p)-tank();return t<=0?0:Math.ceil(t/PERWATER)},haalt=p=>p.wereld==='Moon'||water(p)<=heb('ijs');
const zonTijd=p=>Math.ceil((vlucht(p)-tank()-heb('ijs')*PERWATER)/perUur()*60);
function tanken(n){tank();n=min(n??99,heb('ijs'),Math.ceil((ruimte()-s.tk)/PERWATER));if(n<1)return 0;s.m.ijs=heb('ijs')-n;s.tk=min(ruimte(),s.tk+n*PERWATER);bewaar();return n}
const prijs=k=>geb('smelter')?Object.fromEntries(Object.entries(k).map(([a,n])=>[a,max(1,Math.ceil(n*.8))])):k,kan=k=>Productie.kan(k),betaal=k=>Productie.betaal(k);
const verbeter=k=>Werf.pak(k);
const bouw=k=>Werf.start(k);
const rij=b=>Object.entries(b).filter(e=>e[1]).map(([k,n])=>!STOF[k]?`<span class="stof" style="--k:#ffc84a;--i:url(ic/${k==='kr'?'kr':'ster'}.webp)"><i></i>${n} ${k==='kr'?BT.t('krediet'):'ervaring'}</span>`:`<span class="stof" style="--k:${STOF[k].k};--i:url(ic/${k}.webp)"><i></i>${n} ${STOF[k].n.toLowerCase()}</span>`).join('');
const kost=(k,vast)=>Object.entries(vast?k:prijs(k)).map(([a,n])=>`<span class="stof ${heb(a)<n?'mis':''}" style="--k:${STOF[a].k};--i:url(ic/${a}.webp)"><i></i>${min(heb(a),n)}/${n} ${STOF[a].n.toLowerCase()}</span>`).join('');
// ---- sonde
function stuur(k){if(s.sonde||SONDE[k].eis&&!geb(SONDE[k].eis))return false;s.sonde={k,t:Date.now()+8*36e5,v:3};bewaar();telt('sonde');return true}
const sondeKlaar=()=>!!s.sonde&&(s.sonde.v<=0||Date.now()>=s.sonde.t);
function haalSonde(){if(!sondeKlaar())return null;const q=SONDE[s.sonde.k]||SONDE.gordel,u={};for(const[a,[x,y]]of Object.entries(q.b))u[a]=round((x+random()*(y-x))*(geb('haven')?1.5:1));for(const a in u)geef(a,u[a]);s.sonde=null;bewaar();return{n:q.n,t:q.t,u}}
// ---- taken: elke avond drie, met beloning. De eerste avond leren ze je het spel.
const DOE={buit:{n:'Maak een landing',t:'Verken een wereld en breng iets mee naar je lander.',ga:'p:Moon'},puin:{n:'Breng iets mee van een planetoïde',t:'Bennu ligt het dichtst bij huis.',ga:'bennu'},ijs:{n:'Haal water op een ijswereld',t:'Europa is bijna helemaal van ijs.',ga:'m:Europa'},rood:{n:'Zoek koolstof bij een reuzenster',t:'Aldebaran is het rode oog van de Stier.',ga:'s:21421'},blauw:{n:'Durf een blauwe reus aan',t:'Spica is ruim drie keer zo heet als de zon. Je zuurstof gaat er snel op.',ga:'s:65474'},sonde:{n:'Stuur je sonde weg',t:'Hij haalt grondstoffen op terwijl jij iets anders doet.',tab:'sonde'},smeed:{n:'Verbeter of bouw iets',t:'In het paneel Pak zie je wat je kunt maken.',tab:'schip'},spring:{n:'Maak een sprong op een andere wereld',t:'Op de maan kom je zes keer zo hoog.',ga:'p:Moon'}};
const LEVER=[['De kok op de basis wil soep koken.',{ijs:8},{koolstof:5}],['De monteur heeft schroeven nodig.',{ijzer:10},{silicium:3}],['Het lab maakt filters voor schone lucht.',{koolstof:8},{zuurstof:5}],['De kas heeft dorst.',{ijs:10},{zuurstof:4}],['Het lab bouwt een zonnecel.',{silicium:5},{titaan:1}],['De dokter wil een voorraad zuurstof.',{zuurstof:8},{titaan:2}],['Er moet een deur vervangen worden.',{ijzer:14},{koolstof:7}]];
const KRIJG={buit:{ijzer:6},puin:{ijzer:6},ijs:{ijs:6},rood:{koolstof:5},blauw:{silicium:5},sonde:{ijs:4},smeed:{koolstof:3},spring:{ijzer:5}};
// taken van voor 23 december 2026 over de lange route: die bestaat niet meer, dus ze worden een sprong of een landing. Was hij al klaar, dan blijft hij klaar
function oudeTaak(){for(const t of s.taak?.l||[])if(t.k&&!DOE[t.k]){const af=t.n>=(t.k==='nieuw'?2:1);t.k=s.taak.l.some(q=>q.k==='spring')?'buit':'spring';t.n=af?1:0}}
function taken(){vers();if(Array.isArray(s.taak?.l))oudeTaak();const d=Avond.dag();if(s.taak?.dag===d&&Array.isArray(s.taak.l)&&!s.taak.l.every(t=>t.af))return s.taak.l;const rn=(s.taak?.dag===d&&s.taak.r||0)+1;let l;if(!s.begonnen){s.begonnen=d;l=['buit','smeed','sonde'].map(k=>({k,n:0}))}else{const r=Onderweg.zaad('taak'+d+(rn>1?'r'+rn:'')),kan=Object.keys(DOE).filter(k=>k!=='buit'&&(k!=='blauw'||lvl('schild')>0)&&(k!=='smeed'||r()<.3)),u=[];while(u.length<3)u.push(kan.splice(floor(r()*kan.length),1)[0]);l=[...u.map(k=>({k,n:0}))]}s.taak={dag:d,l,r:rn};bewaar();return l}
// de beloning groeit met je niveau mee: meer grondstof, krediet, en een zichtbaar stukje van je balk (een vijftigste)
const loon=t=>{const b=t.k?KRIJG[t.k]:LEVER[t.lv][2],n=Niveau.nu(),f=(geb('heli')?1.5:1)*(1+floor(n/4)*.5);return{...Object.fromEntries(Object.entries(b).map(([k,a])=>[k,Math.ceil(a*f)])),...(n>2?{kr:5+3*n}:{}),erv:max(4,round((Niveau.balk().nodig||3000)*.02))}};
const bijK=(k,n)=>{if(k==='erv')Niveau.geef('bouw',n);else Productie.geef(k,n)};
const taakKlaar=t=>t.k?t.n>=(DOE[t.k].x||1):kan(LEVER[t.lv][1]);
function telt(k){for(const t of taken())if(t.k===k&&!t.af&&!taakKlaar(t)){t.n++;bewaar();if(taakKlaar(t)){Klank.klaar();if(!document.body.classList.contains('laag'))App.meld(`${BT.tw('Taak klaar','Task done')}: ${DOE[k].n.toLowerCase()}.`)}}}
function innen(i){const l=taken(),t=l[i];if(!t||t.af||!taakKlaar(t))return null;if(!t.k)betaal(LEVER[t.lv][1]);t.af=1;const b={...loon(t)};for(const k in b)bijK(k,b[k]);let alle=false;if(l.every(q=>q.af)){alle=true;s.rondes=(s.rondes||0)+1;for(const k in alleDrie())geef(k,alleDrie()[k])}bewaar();return{b,alle}}
const alleDrie=()=>{const f=1+floor(Niveau.nu()/4);return Niveau.nu()<10?{silicium:3*f,zuurstof:3*f}:{titaan:f,goud:floor(f/2)}};
const takenOpen=()=>taken().filter(t=>!t.af&&taakKlaar(t)).length;
// ---- alarm: één avond per week
function alarm(d=Avond.dag()){const w=floor((d+3)/7),r=Onderweg.zaad('alarm'+w)();if((d+3)%7!==floor(r*7))return null;const i=w%ALARM.length,a=ALARM[i];return{...a,i,w}}
function alarmDoel(a){const ster=App.obj['s:'+a.hip]||App.obj['b:UMa'];return{id:'e:'+a.w,soort:'diep',naam:a.n,type:PLEK[a.s].n,t:a.t,v:ster.v,r:{},km:a.d*LJ,alarm:a.s,maakB:b=>knal(b,a)}}
function knal(b,a){const g=new b.T.Group(),k=new b.T.Color(...a.kl);g.add(b.gloed(k,34),b.gloed(0xffffff,7));const n=5200,p=new Float32Array(n*3),c=new Float32Array(n*3);for(let i=0;i<n;i++){const u=random()*2-1,q=random()*2*PI,r=(a.s==='kilo'?6+random()**3*13:10+3*sin(u*9+q*3)+random()*3.5),w=Math.sqrt(1-u*u);p.set([cos(q)*w*r,u*r,sin(q)*w*r],i*3);const f=.3+random()*.7,m=random();c.set(a.s==='kilo'?(m<.5?[f,f*.72,f*.2]:[f*.5,f*.55,f]):(m<.4?[f,f*.4,f*.25]:m<.7?[f*.35,f*.85,f*.7]:[f,f*.85,f*.6]),i*3)}const e=new b.T.BufferGeometry();e.setAttribute('position',new b.T.BufferAttribute(p,3));e.setAttribute('color',new b.T.BufferAttribute(c,3));const m=new b.T.Points(e,new b.T.PointsMaterial({size:1.1,vertexColors:true,map:b.gloedT(),blending:b.T.AdditiveBlending,depthWrite:false,transparent:true}));g.add(m);g.draai=m;g.toer=2;if(a.s==='kilo')for(const x of[-1.3,1.3]){const z=new b.T.Mesh(new b.T.SphereGeometry(.8,24,18),new b.T.MeshBasicMaterial({color:0xeaf2ff}));z.position.x=x;g.add(z)}return g}
// ---- wat valt er op deze halte te halen?
const ROTS=['Moon','Mercury','Venus','Mars','Io'],IJS=['Europa','Ganymede','Callisto','Titan','Pluto'],BRON={vesta:'puin',psyche:'puin',bennu:'puin',apophis:'puin',dimorphos:'puin',trojaan:'puin',schroot:'puin',ceres:'ijs',staart:'ijs',halley:'ijs',arrokoth:'ijs',oort:'ijs',enceladus:'ijs',miranda:'ijs',chariklo:'ijs',eris:'ijs',oumuamua:'puin',proxima:'ster',barnard:'ster',siriusb:'ster',trappist:'ster',zwerver:'blauw',pulsar:'rest',krab:'rest'};
function sterSoort(o){const q=Diepte.ster(o);if(!q.L)return'ster';if(q.T>9500&&q.L>700)return'blauw';if(q.T<5200&&q.R>9)return'rood';return'ster'}
// echte zwaartekracht van kleine werelden, in m/s2
const KLEIN={ceres:.28,vesta:.25,psyche:.14,enceladus:.113,miranda:.079,eris:.82,trojaan:.04,chariklo:.04,bennu:.00006,apophis:.0002,dimorphos:.00005,arrokoth:.001,halley:.001,staart:.001,oort:.005,schroot:0,oumuamua:.0001};
function plek(q){if(!q||q.start||q.keus)return null;const k=q.o?.alarm||(q.ster?sterSoort(q.ster):q.w?(q.w==='Sun'?null:ROTS.includes(q.w)?'rots':IJS.includes(q.w)?'ijs':null):q.bron?BRON[q.bron]:q.n==='Planetoïdengordel'?'puin':null);return k?{k,id:q.o?.id||q.bron||q.n,...PLEK[k],b:Mineralen.stoffen({k,wereld:q.w,bron:q.bron}),wereld:q.w,bron:q.bron,alarm:q.o?.alarm?alarm():null,...(q.ster?(x=>x?{scene:x.scene,g:9.81*(.55+(q.ster.hip*7%100)/100*1.15),hip:q.ster.hip}:{})(Diepte.sterLand(q.ster)):k==='puin'||q.bron?{g:KLEIN[q.bron]??.05,nr:(q.bron||'x').length}:q.w?{g:WERELD[q.w].g}:{}),...(k==='rood'&&q.ster&&Diepte.ster(q.ster).T>4300?{n:'Bij een oranje reus'}:{}),naam:q.n,b_:Mineralen.stoffen({k,wereld:q.w,bron:q.bron}),o:q.o}:null}
// staat hij vanavond boven jouw huis? Wat bij het vertrek beloofd was (x2v), geldt ook bij thuiskomst
const dubbel=p=>p.x2v??(window.Hemel?.App?Hemel.dubbel(p):!!(p.o?.v&&!p.o.alarm&&Avond.moment(p.o).k.alt>10));
const knop=q=>{const p=plek(q);if(!p)return'';const w=water(p);return haalt(p)?`<button class="buit" data-k="land">${BT.tw('Landen','Land')}<small>${w?BT.tw(`kost ${w} water`,`costs ${w} water`):BT.tw(`kost ${vlucht(p)} brandstof`,`costs ${vlucht(p)} fuel`)}${dubbel(p)?BT.tw(', vandaag dubbele buit',', double loot today'):''}</small></button>`:`<button class="buit" data-k="land">${BT.tw('Tank te leeg','Tank too empty')}<small>${BT.tw(`je hebt ${round(tank())} van de ${vlucht(p)}`,`you have ${round(tank())} of ${vlucht(p)}`)}</small></button>`};
// ---- vertrekken kost brandstof; is die op, dan splitst je basis water. De maan haal je altijd.
// Vlak voor vertrek leggen we alles vast. Valt de app weg tijdens een landing, of lukt de landing niet, dan sta je weer precies daar:
// brandstof, voorraad en uitleg terug, en niets van die tocht. Herladen levert dus nooit buit op.
const VK=()=>Proef.key(KEY)+'.vlucht';let voor=null;function vast(){bewaar();voor=JSON.stringify(s);try{if(!window.OPSLAG_DICHT)localStorage.setItem(VK(),voor)}catch{}}
const geland=()=>{voor=null;try{localStorage.removeItem(VK())}catch{}};
function terugVlucht(t){let q=null;try{q=ob(JSON.parse(t||'null'))}catch{}geland();if(!q?.m)return false;const rk=s?.rk,dbk=s?.dbk,dbv=s?.dbv,bod=s?.bod;s=q;if(bod)s.bod=bod;/* proefjes ook */if(rk)s.rk=rk;if(dbk)s.dbk=dbk;if(dbv)s.dbv=dbv;/* potjes en ontdekkingen blijven, ook als je vlucht wordt teruggedraaid */for(const k of['m','sch','geb','klaar'])s[k]=ob(s[k]);oud();s.open=s.openG=null;bewaar();return true}
function start(p){Werf.check();if(!haalt(p))return false;tank();vast();p.x2v=undefined;p.x2v=dubbel(p);Uitrusting.pakIn(p);const w=min(water(p),heb('ijs'));s.m.ijs=heb('ijs')-w;s.tk=max(0,s.tk+w*PERWATER-vlucht(p));Gaven.gevlogen(p);s.vl=(s.vl||0)+1;bewaar();return true}
// mislukt het opbouwen van de landing, dan krijg je je brandstof terug
function terugboeken(){if(voor)terugVlucht(voor)}
// het sterrenalarm is een gewone bestemming: je landt er rechtstreeks
const alarmPlek=()=>{const a=alarm();return a?plek({n:a.n,o:alarmDoel(a)}):null};
// ---- landen: de buit komt pas binnen als je lander thuis is
// o: goed (levend), op (opgehaald), opdracht (gehaald), nieuw (zeldzaamheid van elke nieuwe soort)
// hoeveel kernen er deze landing in de lander zijn gezet, en of het de eerste van deze wereld was
function kernenVan(p){const v=typeof Veld!=='undefined'&&Veld.v,e=v&&v.p===p&&v.ex;if(!e)return{};const n=e.fase===5?e.Z.kr.length:e.nr||0;return{kernen:n,eerste:n>0&&(+s.kern?.[vnaam(p)]||0)<=n}}
function thuis(p,u,o={}){if(p.o?.id)Avond.zie('w:'+p.o.id);const x2=dubbel(p),r={};for(const k in u)if(u[k])r[k]=u[k]*(x2?2:1);for(const k in r)geef(k,r[k]);const buit=Object.keys(r).length>0,vol=p.k==='ijs'&&u.ijs?min(ruimte()-tank(),u.ijs*8):0;tank();s.tk=min(ruimte(),s.tk+vol);const e={};if(buit){Productie.ronde();if(s.sonde)s.sonde.v=(s.sonde.v??3)-1;if(geb('kas'))e.ijs=2;if(geb('moxie'))e.zuurstof=2;if(geb('ijsboor'))e.ijs=(e.ijs||0)+3;if(geb('mkas'))e.koolstof=2;if(['ster','rood','blauw'].includes(p.k))e.licht=1}for(const k in e)geef(k,e[k]);if(Object.keys(r).length){telt('buit');telt(p.k)}const ke=kernenVan(p);window.Niveau?.tocht({z:Expeditie?.zwaarte?.(p)||0,...o,leeg:!buit,...ke,opdracht:o.opdracht||ke.kernen>0});geland();bewaar();return{u:r,x2,vol,e}}
// verzameling: welk mineraal je al eens oppakte
const ken=id=>!!ob(s.min)[id];function vond(id,n=1){s.min=ob(s.min);const nw=!s.min[id];s.min[id]=(s.min[id]||0)+n;bewaar();return nw}
// plekken waar je al was, plus de maan en Mars
const VAST=['p:Moon','p:Mars','p:Mercury','p:Venus','m:Io','m:Europa','m:Ganymede','m:Callisto','m:Titan','p:Pluto'],STER=['s:71683','s:21421','s:27989','s:65474','s:24436','s:32349','s:91262'],BRONNEN=['bennu','psyche','ceres','enceladus'];
// bijzondere plekken met het niveau waarop ze vrijkomen. Wie er al een vond in de kijker, mag er altijd heen
const BIJZ={vesta:3,miranda:4,halley:5,eris:7,arrokoth:8,proxima:10,trappist:12,siriusb:14,pulsar:16},vrijB=i=>BRONNEN.includes(i)||Avond.heeft('o:'+i)||BIJZ[i]&&!!window.Niveau&&Niveau.nu()>=BIJZ[i],bronPlek=q=>plek({bron:q.id,n:q.n});
const bijzonder=()=>Object.keys(BIJZ).filter(i=>!vrijB(i)).map(i=>({...bronPlek(Onderweg.bij(i)),slot:BIJZ[i]}));
function bekend(){const l=VAST.map(i=>App.obj[i]).filter(Boolean),g=ob(Avond.log.g);for(const i of[...STER,...Object.keys(g).map(i=>i.match(/^[wc]:((?:p|m|s):.+)/)?.[1]).filter(Boolean)]){const o=App.obj[i];if(o&&!l.includes(o))l.push(o)}const u=l.map(o=>plek(o.soort==='ster'?{n:o.hip===71683?BT.en?'Alpha Centauri':'Alfa Centauri':o.naam.replace(/ \(.*/,''),ster:o,o}:{n:o.naam,w:o.b,o})).filter(Boolean);for(const q of Onderweg.L)if(BRON[q.id]&&vrijB(q.id)){const x=bronPlek(q);if(x)u.push(x)}return u.map(x=>({...x,x2:dubbel(x)}))}
function licht(stil){vers();geef('licht',1);window.Niveau?.geef('scan');bewaar();if(!stil)App.meld(BT.tw('Zelf gevonden: 1 sterrenlicht. Dat gebruik je op je maanbasis voor je pak en voor sterrenkaarten.','You found it yourself: 1 starlight. Use it at your Moon base for your suit and for star maps.'))}
const vnaam=p=>p.alarm?.nl||WERELD[p.wereld]?.naam||p.bron&&Onderweg.bij(p.bron)?.nl||p.naam, /* de naam waaronder iets in je opslag staat: in elke taal dezelfde */
 kort=()=>takenOpen()?BT.tw('een taak is klaar','a task is done'):sondeKlaar()?BT.tw('je sonde is terug','your probe is back'):alarm()?BT.tw('sterrenalarm vanavond','star alert tonight'):`tank ${round(tank()/ruimte()*100)}%`;
function begin(a){App=a;if(Proef.aan)bewaar();{let t=null;try{t=localStorage.getItem(VK())}catch{}if(t&&!Proef.aan&&terugVlucht(t))s.vtr=1}vers();if(s.openG?.tas){const g=s.openG;s.graf=ob(s.graf);const t={...g.tas};for(const i in s.graf[g.k]?.tas||{})t[i]=(t[i]||0)+s.graf[g.k].tas[i];s.graf[g.k]={x:g.x,z:g.z,tas:t,n:g.n};s.openG=null;bewaar()}if(s.open){const u=ob(s.open);s.open=null;for(const k in u)if(STOF[k]&&u[k]>0)geef(k,u[k]);bewaar()}}
return{alleDrie,terugboeken,PAK,wisselProef,bewaar,DOE,LEVER,loon,taken,taakKlaar,telt,innen,takenOpen,marsOpen,tank,ruimte,vlucht,water,haalt,ring,tanken,zonTijd,PERWATER,ken,vond,STOF,PLEK,SCHIP,BOUW,SONDE,ALARM,begin,heb,lvl,geb,verbeter,bouw,kost,prijs,kan,rij,stuur,sondeKlaar,haalSonde,alarm,alarmDoel,plek,knop,start,thuis,bekend,bijzonder,BRONNEN,BIJZ,alarmPlek,knal,licht,kort,vnaam,sterSoort,get s(){return s},geef}})();
