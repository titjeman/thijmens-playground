import re
def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:90],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
T2='''iss|Aan boord gaat de zon elke anderhalf uur op en onder. De bemanning leeft daarom gewoon op de klok van Greenwich.
hubble|Zijn spiegel bleek verkeerd geslepen. In 1993 zetten astronauten hem tijdens een ruimtewandeling een bril op. Sindsdien ziet hij haarscherp.
poollicht|Rood poollicht hangt hoger dan groen, meestal boven de 200 km. Ook Jupiter en Saturnus hebben poollicht.
schroot|Soms moet het ISS uitwijken voor een brok. Europa werkt aan een ruimtesonde met grijparmen, die een oude satelliet gaat opruimen.
vanguard|De Sovjetleider Chroesjtsjov noemde hem spottend de grapefruit-satelliet. Naar verwachting blijft hij nog een paar honderd jaar rondjes draaien.
lageos|Binnenin zit een plaatje voor wie hem ooit vindt, bedacht door Carl Sagan. Er staan drie kaarten van de werelddelen op: van lang geleden, van nu en van over acht miljoen jaar.
gordel|In 1958 ontdekt met Explorer 1, de eerste Amerikaanse satelliet. Satellieten blijven er liefst onder of boven, want de straling is slecht voor hun computers.
gps|Je telefoon luistert naar minstens vier van deze satellieten tegelijk. Uit de kleine verschillen in aankomsttijd rekent hij uit waar je bent.
tv|Schrijver Arthur C. Clarke beschreef dit idee al in 1945, twaalf jaar voor de eerste satelliet. Nu hangen er honderden op een rij boven de evenaar.
tas|Het was niet de eerste keer. In 2008 raakte een astronaut ook al haar gereedschapstas kwijt, en in 1965 zweefde er een handschoen weg.
webb|De spiegel bestaat uit 18 zeshoeken met een laagje goud. Goud weerkaatst warmtestraling heel goed. Er was maar zo’n 50 gram voor nodig.
wachter|In 1859 was er een zonne-uitbarsting zo zwaar dat telegraaflijnen gingen vonken. Met een waarschuwing vooraf kunnen stroomnetten zich nu voorbereiden.
stip|In 1990 keek Voyager 1 nog één keer om en maakte zo’n foto, van zes miljard km afstand. De aarde was er kleiner dan één beeldpuntje op.
apophis|Genoemd naar een Egyptische god van de chaos. In 2004 leek er heel even bijna 3% kans dat hij ons in 2029 zou raken. Dat is nu uitgesloten.
bennu|De bodem bleek zo los als een ballenbak. Toen de sonde hem aanraakte, zakte de arm er zo een halve meter in.
dimorphos|Europa stuurde de sonde Hera erachteraan. Die gaat van dichtbij bekijken wat de klap heeft gedaan.
zeil|Een zonnezeil versnelt heel langzaam, maar zolang de zon schijnt stopt het niet. Zo ga je zonder brandstof steeds harder.
auto|Op het scherm in de auto stond bij vertrek ‘Don’t Panic’, uit Het Transgalactisch Liftershandboek. De felle zon heeft de lak en de stoelen intussen waarschijnlijk flink aangetast.
staart|Stofjes die kometen achterlaten, zien wij als vallende sterren. Vaak zijn ze niet groter dan een zandkorrel.
parker|Het hitteschild is nog geen 12 cm dik. Erachter, in de schaduw, is het maar zo’n 30 °C.
vesta|Ongeveer zes op de honderd meteorieten op aarde komen hiervandaan. Het zijn brokken die bij een enorme inslag losraakten.
ceres|Ontdekt op nieuwjaarsdag 1801. Een halve eeuw lang heette Ceres een planeet, daarna een planetoïde en sinds 2006 een dwergplaneet.
psyche|In het nieuws stond dat zijn metaal meer waard is dan de hele wereldeconomie. Maar niemand kan het ophalen, dus koop je er niets voor.
clipper|Aan boord zit een metalen plaat met een gedicht, en een chip met de namen van 2,6 miljoen mensen die zich hadden opgegeven.
trojaan|Ze heten naar helden uit de Trojaanse oorlog. De ene zwerm is het Griekse kamp, de andere het Trojaanse.
enceladus|Een van de witste werelden die we kennen: bijna al het zonlicht kaatst terug. De ijsdeeltjes uit de fonteinen vormen een hele ring om Saturnus.
chariklo|De ringen werden bij toeval gevonden. Toen Chariklo voor een ster schoof, flikkerde die ook even ervoor en erna.
halley|Hij staat geborduurd op het Tapijt van Bayeux, omdat hij in 1066 aan de hemel stond. Elke 76 jaar is hij terug.
arrokoth|De naam betekent ‘hemel’ in de taal van de Powhatan, een volk uit Noord-Amerika. Hij is 36 km lang en sinds het begin van het zonnestelsel bijna niet veranderd.
oumuamua|De naam is Hawaïaans voor zoiets als ‘boodschapper van ver die als eerste aankomt’. Daarna zagen we nog twee bezoekers van buiten: in 2019 en in 2025.
eris|Genoemd naar de Griekse godin van de ruzie. Eén rondje om de zon duurt ruim 550 jaar.
heliopauze|In 2018 kwam ook Voyager 2 erdoorheen, op een andere plek. Zo weten we dat de bel niet overal even groot is.
pioneer|Zijn route loopt ongeveer richting de ster Aldebaran. Over zo’n twee miljoen jaar komt hij daar in de buurt.
voyager|In november 2026 kwam hij op één lichtdag afstand. Wie hem ‘goedemorgen’ stuurt, krijgt pas twee dagen later antwoord.
oort|Genoemd naar de Nederlander Jan Oort. Hij bedacht in 1950 dat de wolk er moest zijn, omdat kometen van alle kanten komen.
proxima|Zijn planeet draait in elf dagen een heel rondje. Af en toe barst de ster uit en wordt hij in een paar tellen veel feller.
barnard|Hij komt onze kant op. Over zo’n 10.000 jaar staat hij op minder dan vier lichtjaar. Daarna vliegt hij weer weg.
luhman|Pas in 2013 ontdekt, terwijl alleen Alfa Centauri en de Ster van Barnard dichterbij staan. Hij is te zwak en te rood om op te vallen.
wise|Met je ogen zou je hier bijna niets zien: hij straalt vooral warmte uit. Een warmtetelescoop in de ruimte vond hem.
siriusb|Zo loopt het ook met onze zon af. Over ruim zeven miljard jaar blijft er een witte bol over, zo groot als de aarde.
cancri|Een jaar duurt hier maar 18 uur. Je zou er elke dag jarig zijn, en soms twee keer op één dag.
trappist|De ontdekkers komen uit België. Ze noemden hun telescoop Trappist, met een knipoog naar het bier.
pegasus|Sinds deze eerste zijn er meer dan 6.000 planeten bij andere sterren gevonden.
glas|Het stinkt er ook nog. In 2024 bleek dat er waterstofsulfide in de lucht zit: de geur van rotte eieren.
radio|Alles wat we daarna uitzonden, reist er als een steeds grotere bel achteraan. Er liggen al meer dan tienduizend sterren binnen die bel.
kepler16|Je kunt er niet echt staan: het is een gasplaneet, ongeveer zo zwaar als Saturnus. Het was in 2011 de eerste zekere planeet bij twee sterren.
pulsar|Jocelyn Bell ontdekte in 1967 de eerste pulsar. Het signaal was zo regelmatig dat het voor de grap LGM-1 heette: little green men.
bh1|Een zwart gat zuigt niet. Zou de zon er nu een worden, dan bleef de aarde gewoon dezelfde rondjes draaien. Het werd alleen erg donker.
krab|De wolk eromheen groeit nog steeds, met ruim duizend kilometer per seconde. Met een kleine telescoop zie je hem als een vaag vlekje in de Stier.
zwerver|De snelste die we kennen vliegt met ruim 1.700 km per seconde. Dat is van Amsterdam naar Madrid in één tel.
lmc|Genoemd naar zeevaarder Magelhaen, maar op het zuidelijk halfrond kenden mensen hem al duizenden jaren. Over miljarden jaren botst hij waarschijnlijk op ons stelsel.'''
d=dict(l.split('|',1) for l in T2.split('\n'))
t=open('onderweg.js').read();ids=re.findall(r"^\{id:'(\w+)'",t,re.M);assert set(ids)==set(d),set(ids)^set(d)
t=t.replace("const bij=id=>","const TWEE="+__import__('json').dumps(d,ensure_ascii=False)+";for(const q of L)q.t2=TWEE[q.id];\nconst bij=id=>",1);open('onderweg.js','w').write(t)
s('onderweg.js',("al:'zon'","al:'zw'"),("d:49*AE","d:54*AE"),("Er is niets te zien, en dat is het hem","Er is niets te zien, en dat klopt"),
("Deze sonde vertrok in 2024 naar Jupiter en komt in 2030 aan. Hij gaat","Deze sonde vertrok in 2024 en is via een omweg op weg hierheen. In 2030 komt hij bij Jupiter aan. Hij gaat"),
("const afstand=(q,nu=Date.now())=>","const afstand=(q,nu=Date.now(),sat)=>q.id==='enceladus'&&sat?sat*AE*.998:"))
s('reis.js',
("km=q=>O.afstand(q,+App.nu());","km=q=>O.afstand(q,+App.nu(),P['p:Saturn'].au),ken=q=>Avond.heeft('o:'+q.id),dubbel=q=>ken(q)&&!Avond.heeft('f:'+q.id);"),
("const naar=q=>({id:'o:'+q.id,n:q.n,h:q.h,d:km(q),t:q.t,","const naar=q=>({id:ken(q)?dubbel(q)?'f:'+q.id:'o:'+q.id:'o:'+q.id,bron:q.id,n:q.n,h:ken(q)?q.n:q.h,d:km(q),t:dubbel(q)||ken(q)&&rng()<.5?q.t2:q.t,"),
("// trek n dingen tussen twee afstanden: nog niet ontdekte eerst, zeldzame soms\n const weeg=q=>(q.z?.22:1)*(opt.zaad||Avond.heeft('o:'+q.id)?1:5);","// trek n dingen tussen twee afstanden: eerst iets nieuws, maar niet alles in één keer. Daarna tweede weetjes.\n let vers=0;const weeg=q=>(q.z?.3:1)*(!ken(q)?vers<3?9:.25:dubbel(q)?3:.6);"),
("O.trek(pool(a,b),n,rng,weeg).map(naar);","{const u=[];for(let l=pool(a,b);n-->0&&l.length;){const q=O.trek(l,1,rng,weeg)[0];l=l.filter(x=>x!==q);if(!ken(q))vers++;u.push(naar(q))}return u};"),
("een(['Op ongeveer","een(['De eerste acht minuten zijn het zwaarst: zo lang duurt het om vaart te maken voor de ruimte.','Achter je gaat op dit moment ergens de zon op, en ergens anders gaat hij onder. Altijd.','Joeri Gagarin was in 1961 de eerste die dit zag. Zijn vlucht duurde 108 minuten.','Iedereen die nu leeft, zit in dat ene bolletje onder je. Op een handvol astronauten na.','Op ongeveer"),
("hier?2:1));\n if(!maan&&(hier||rng()<.6))","maan?4:hier?3:1));\n if(!maan&&rng()<(hier?.8:.5))"),
("staat nu aan de andere kant van de zon.","staat nu ergens anders in zijn baan."),("al bijna drie keer zo breed","ruim tweeënhalf keer zo breed"),
(">.82);",">.92);"),("if(q.id==='o:proxima')q.o=s","if(q.bron==='proxima')q.o=s"),
(".map(q=>q.id==='o:proxima'&&R.v[0]*o.v[0]+R.v[1]*o.v[1]+R.v[2]*o.v[2]<.6?{...q,t:q.t+' Eigenlijk ligt hij niet op de route: we maken een omweg.'}:q)",".map((q,i)=>i?q:{...q,t:q.t+' Voor zulke plekken maken we een omweg: ze liggen niet precies op de route.'})"),
("R=P['s:71683'];\n","R=0;\n"),
("new Set(uit.map(q=>q.id)),k=[]","new Set(uit.map(q=>q.bron)),k=[]"),("filter(x=>!er.has('o:'+x.id))","filter(x=>!er.has(x.id))"),
("k.id==='o:voyager'","k.bron==='voyager'"),
("vk.map((k,i)=>`<button class=\"keus\" data-k=\"keus${i}\">${k.h}</button>`).join('');","vk.map((k,i)=>`<button class=\"keus\" data-k=\"keus${i}\">${k.h}</button>`).join('')+(land(q)?'<button class=\"leeg klein\" data-k=\"uit\">Stap eerst uit</button>':'');"),
("const kan=q&&(q.w&&Loop.kan(q.w)||q.ster&&Diepte.sterLand(q.ster));","const kan=land(q);"),
("function knoppen(){","const land=q=>q&&(q.w&&Loop.kan(q.w)||q.ster&&Diepte.sterLand(q.ster));\nfunction knoppen(){"),
("q.z?'Zeldzaam':'Nieuw'} in je logboek","q.id?.[0]==='f'?'Nieuw weetje':q.z?'Zeldzaam':'Nieuw'} in je logboek",2),
("if(k==='info'){App.terug(()=>App.open(q.o))}","if(k==='info'){s.rijdt=false;App.over(q.o)}"),
("if(!st)return;raf=requestAnimationFrame(lus);const s=st,","if(!st)return;raf=requestAnimationFrame(lus);if(document.body.classList.contains('over')){st.t=n;return}const s=st,"),
("`<i style=\"left:${i/(r.length-1)*100}%\"></i>`","`<i class=\"${q.keus?'sp':''}\" style=\"left:${i/(r.length-1)*100}%\"></i>`"),
("forEach(m=>m.dispose())","forEach(m=>{if(m.map?.isCanvasTexture&&m.map!==tex._g)m.map.dispose();m.dispose()})"))
s('app.js',
("const stapel=[];let hd=0","// uitleg bovenop een lopende reis: sluiten brengt je terug in de reis\nlet over=null;const overDicht=()=>{const t=over;over=null;document.body.classList.remove('over');document.body.classList.add('laag');stapel.length=0;sluit(true);if(t)vel(t)};\nfunction overOpen(o){const t=document.querySelector('.vel.open')?.id||'';over=t||' ';document.body.classList.remove('laag');document.body.classList.add('over');document.querySelectorAll('.vel').forEach(v=>v.classList.remove('open'));duw();open(o,true)}\nconst stapel=[];let hd=0"),
("hd=max(0,hd-1);if(laagDicht())return;","hd=max(0,hd-1);if(over){if($('info').classList.contains('open')&&stapel.length)open(stapel.pop(),true);else overDicht();return}if(laagDicht())return;"),
("function sluit(vanHist){","function sluit(vanHist){if(over&&vanHist!==true){const n=stapel.length+1;if(!ingebed){hd=max(0,hd-n);negeer++;try{history.go(-n)}catch{negeer--}}return overDicht()}"),
("vel:i=>vel(i),","vel:i=>vel(i),over:o=>overOpen(o),"),
("if(t)vel(t)}","if(t&&t!==' ')vel(t)}"))
s('index.html',("#rpunten i{","body.over .vel{z-index:35}body.over #wijsaan,body.over #vlieg,body.over .loopt{display:none}#rpunten .sp{background:#ffd27a;width:8px;height:8px;margin:-2px 0 0 -4px}#rknop .klein{flex:1 0 100%}#rknop{flex-wrap:wrap}#rlicht{max-width:calc(100% - 50px)}\n#rpunten i{"),
(".plaat{position:absolute;left:0;right:0;top:0;height:210px",".plaat{position:absolute;left:0;right:0;top:0;height:194px"),(".plaat img{width:230px;height:230px",".plaat img{width:172px;height:172px"))
s('avond.js',
("log={...log,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}","const l=JSON.parse(localStorage.getItem(KEY)||'{}')||{},ob=x=>x&&typeof x==='object'&&!Array.isArray(x);log={...log,...l,g:ob(l.g)?l.g:{},bez:ob(l.bez)?l.bez:{},av:Array.isArray(l.av)?l.av:[],oud:Array.isArray(l.oud)?l.oud:[],zoek:ob(l.zoek)?l.zoek:undefined}}catch{}"),
("677,46390,26727,19,","677,46390,26727,"),("o.maan?'een verre maan'","o.b==='Pluto'?'een dwergplaneet':o.maan?'een verre maan'"),
("// de reis van vanavond: voor iedereen dezelfde, en pas opnieuw als alles geweest is".replace("// de","// ---- de"),"// ---- de reis van vanavond: voor iedereen dezelfde bestemming. De route is persoonlijk: hij kiest wat jij nog niet zag."),
("App.reis(bestemming(d),log.reis===d?{}:{zaad:'reis'+d,vanavond:d},klaar)","App.reis(bestemming(d),log.reis===d?{}:{vanavond:d},klaar)"),
("function gevonden(o){const z=log.zoek;if(!z","function gevonden(o){const z=log.zoek;if(App.mode()!=='ar'||!z"),
("met ${rang().n} ontdekkingen.","met ${rang().n} ${rang().n===1?'ontdekking':'ontdekkingen'}."),
("<p>${q.t}</p></details>`).join('')}${nee.map(","<p>${q.t}${heeft('f:'+q.id)?' '+q.t2:'</p><p class=\"meer\">Kom je hem nog eens tegen, dan krijg je een tweede weetje.'}</p></details>`).join('')}${dicht(nee.length,nee.map("),
("<em>zeldzaam</em>':''}</div>`).join('')}</div>`","<em>zeldzaam</em>':''}</div>`).join(''))}</div>`"),
("kop=(t,a,b)=>","dicht=(n,h)=>n?`<details class=\"nog\"><summary>Nog ${n} te ontdekken</summary>${h}</details>`:'',kop=(t,a,b)=>"))
t=open('avond.js').read()
i=t.index("// uren tot het donker is");j=t.index("const waar=k=>");t=t[:i]+'''// het beste moment van deze avond: tussen het donker en half een, of anders nu
function avondtijd(){const d=dag(),n=new Date(d*864e5),mid=+new Date(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate(),12),p=App.plek();let don=mid+11.2*36e5;try{const s=Astronomy.SearchAltitude('Sun',new Astronomy.Observer(p.lat,p.lon,10),-1,Astronomy.MakeTime(new Date(mid)),1,-9);if(s&&s.date-mid<13*36e5)don=+s.date+24e5}catch{}const van=max(Date.now(),don),tot=max(mid+12.5*36e5,van+54e5);return[van,tot]}
function moment(o){const[van,tot]=avondtijd();let best=null;for(let t=van;t<=tot;t+=18e5){const k=App.straks(o.v,(t-App.nu())/36e5);if(!best||k.alt>best.k.alt)best={t,k};if(k.alt>=22){best={t,k};break}}return best}
const wanneer=t=>{if(t-Date.now()<15e5)return'nu';const d=new Date(round(t/18e5)*18e5),u=d.toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'});return d.getHours()<6?`vannacht rond ${u}`:`vanavond rond ${u}`},groot=s=>s.replace(/^./,c=>c.toUpperCase());
'''+t[j:]
i=t.index("q=ouder||o;let k=hoog(q)");j=t.index("const zwak=");t=t[:i]+"q=ouder||o,m=moment(q),k=m.k,w=wanneer(m.t);if(k.alt<8)return'Hij staat vanavond onder de horizon. Je reist dwars door de aarde heen.';"+t[j:]
t=t.replace("`Hij staat vanavond${later} ${waar(k)}. Met","`${groot(w)} staat hij ${waar(k)}. Met").replace("`Kijk vanavond${later} naar ${naam(ouder)}, ${waar(k)}.","`Kijk ${w} naar ${naam(ouder)}, ${waar(k)}.").replace("`Je kunt hem vanavond${later} echt zien: ${waar(k)}.`","`Je kunt hem ${w} echt zien: ${waar(k)}.`")
a="if(log.zoek?.dag===d&&App.obj[log.zoek.id])return App.obj[log.zoek.id];";assert a in t
t=t.replace(a,"const oud=log.zoek?.dag===d&&App.obj[log.zoek.id];if(oud&&(log.zoek.klaar||moment(oud).k.alt>12))return oud;")
a="hoog(o).alt>(o.soort==='planeet'?10:20)";assert a in t;t=t.replace(a,"moment(o).k.alt>(o.soort==='planeet'?14:22)")
a="z=zoekDoel(),k=hoog(z),";assert a in t;t=t.replace(a,"z=zoekDoel(),zm=moment(z),k=zm.k,")
a="`${straks()?'Vanavond':'Nu'} ${waar(k)}.${her?' '+her:''}`";assert a in t;t=t.replace(a,"`${groot(wanneer(zm.t))} ${waar(k)}.${her?' '+her:''}`")
a="if(App.mode()!=='ar'&&straks()>0)App.zetTijd(straks());";assert a in t;t=t.replace(a,"const u=(moment(o).t-Date.now())/36e5;if(App.mode()!=='ar'&&u>.3)App.zetTijd(u);")
a="`Dit is ${naam(o)}. Tik erop, of zoek hem buiten met de camera.`";assert a in t;t=t.replace(a,"`Dit is ${naam(o)}. Zoek hem nu buiten met de camera.`")
assert 'hoog(' not in t and 'straks()' not in t,[m.start() for m in re.finditer(r'hoog\(|straks\(\)',t)]
open('avond.js','w').write(t)
t=open('index.html').read();t=t.replace(".vondst p{",".vondst .nog{border:0}.vondst .nog>div{display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 0;border-bottom:1px solid #ffffff1a;color:var(--zacht);line-height:1.3}.vondst .nog b{width:28px;height:28px;border-radius:50%;background:var(--vlak2);display:grid;place-items:center;flex:none}.vondst .nog summary{color:var(--acc)}.vondst .meer{color:var(--zacht)}\n.vondst p{",1);open('index.html','w').write(t)
