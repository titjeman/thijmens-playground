def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:90],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
s('veld.js',
# gladde keien
("g.computeVertexNormals();return ms(g,mt(k,{roughness:1}))}","{g.computeVertexNormals();const n=g.attributes.normal,M=new Map,kk=i=>`${round(p.getX(i)*500)},${round(p.getY(i)*500)},${round(p.getZ(i)*500)}`;for(let i=0;i<p.count;i++){const q=kk(i),e=M.get(q)||[0,0,0];e[0]+=n.getX(i);e[1]+=n.getY(i);e[2]+=n.getZ(i);M.set(q,e)}for(let i=0;i<p.count;i++){const e=M.get(kk(i)),l=hypot(...e)||1;n.setXYZ(i,e[0]/l,e[1]/l,e[2]/l)}}return ms(g,mt(k,{roughness:1}))}"),
("const g=new T.IcosahedronGeometry(r,3)","const g=new T.IcosahedronGeometry(r,5)"),
("f=.72+.55*fb(","f=.66+.62*fb("),
# keuzes: feiten en nieuwe kaarten
("en je kompas draait ervan weg.","en je kompas draait ernaartoe."),
("{w:'rips',n:'Een diepe schaduw'","{w:'ri',op:['Moon','Mercury','Callisto','Ganymede'],n:'Een diepe schaduw'"),
("{w:'*',n:'Stilte'","{w:'rip',op:['Moon','Mercury','Europa','Ganymede','Callisto','puin'],n:'Stilte'"),
("{w:'r',n:'Een ronde, gladde steen'","{w:'r',op:['Mars'],n:'Een ronde, gladde steen'"),
("{w:'r',n:'Een gat in de grond'","{w:'r',op:['Moon','Mars'],n:'Een gat in de grond'"),
("'Ze waren aan elkaar gevroren. Alles breekt.'","'Ze zitten vast, alsof het één steen is. Alles breekt.'"),
("Nog één trilling. Ook de maan beeft, een beetje elke keer als de aarde aan hem trekt.']}];","""Nog één trilling. Ook de maan beeft, een beetje elke keer als de aarde aan hem trekt.']},
{w:'i',n:'Helder blauw ijs',v:'zand',t:'Dit ijs is zo helder dat je meters diep kunt kijken. Er zitten belletjes in.',a:['Boor een kern',13,.7,{ijs:6,zuurstof:3},'In de belletjes zit gas van toen het bevroor. Op Antarctica lezen onderzoekers zo het klimaat van honderdduizenden jaren terug.','De kern breekt in honderd stukjes.'],b:['Leg je helm erop',2,{ijs:1},'Het tikt en kraakt. IJs lijkt stil te staan, maar schuift altijd een beetje.']},
{w:'i',n:'Een roestbruine streep',v:'zand',t:'Dwars door het witte ijs loopt een bruine baan, plakkerig als stroop.',a:['Schraap een monster',11,.75,{koolstof:7},'Een soort teer. Zulke stoffen ontstaan als zonlicht op methaan schijnt. Pluto en Titan hebben er hun kleur van.','Het spul kleeft aan alles, behalve aan je schep.'],b:['Maak een foto',2,{koolstof:1},'Van bovenaf zie je pas hoe lang hij is: honderden kilometers.']},
{w:'i',n:'Een veld vol ijsmessen',v:'kei',t:'Manshoge scherpe pieken, allemaal dezelfde kant op.',a:['Loop ertussendoor',15,.6,{ijs:9},'Ze wijzen naar de zon, die de dalen ertussen langzaam laat verdampen. In de Andes staan zulke pieken ook. Ze heten boetelingen.','Een punt schuurt langs je pak. Je draait meteen om.'],b:['Breek een punt af',4,{ijs:3},'Vlijmscherp. Deze heeft er eeuwen over gedaan om zo te worden.']},
{w:'s',n:'Het hagelt steentjes',v:'kei',t:'Tik. Tik-tik. Kleine ronde kiezels stuiteren op je helm.',a:['Vang ze op',13,.7,{silicium:6},'Op hete planeten verdampt gesteente waarschijnlijk aan de dagkant. Aan de koele kant regent het dan stenen.','De bui is voorbij voordat je opvangbak openstaat.'],b:['Raap er een op',2,{silicium:2},'Nog warm. Een uur geleden was dit een wolk.']},
{w:'s',n:'Twee schaduwen',v:'zand',t:'Je hebt ineens twee schaduwen. Laag aan de hemel staat nog een zon, een kleine.',a:['Loop naar het licht toe',16,.65,{zuurstof:4,koolstof:3},'Aan de andere kant van de heuvel is het nooit helemaal nacht. Ongeveer de helft van de sterren zoals de zon heeft zo’n begeleider.','De tweede zon zakt weg. Je staat in het donker.'],b:['Blijf even staan',2,{},'Je steekt twee vingers op en maakt twee konijnen op het zand. Niemand die het ziet.']},
{w:'s',n:'Een oude oever',v:'zand',t:'Ribbels in de steen, zoals op het strand. Hier klotste ooit iets.',a:['Graaf onder de ribbels',13,.7,{ijs:7,koolstof:2},'Vochtig. Er is nog water, diep weggekropen onder de grond. Ook op Mars vond een rover zulke ribbels van een oud meer.','Alleen droog stof, hoe diep je ook graaft.'],b:['Volg de oever',5,{silicium:2},'Hij buigt en buigt. Het was een groot meer. Iemand had hier kunnen zwemmen.']},
{w:'r',op:['Io','Venus'],n:'Warme grond',v:'gat',t:'Je zolen worden warm. Een paar meter onder je stroomt nog lava.',a:['Volg de warmte',16,.65,{titaan:2,silicium:3},'Bij de opening ligt vers gestolde lava, glanzend als glas. Dit is het nieuwste stukje grond van deze wereld.','De korst kraakt. Je rent terug.'],b:['Steek een meter in de grond',4,{ijzer:2},'Honderden graden, een halve meter diep. Je trekt hem er snel weer uit.']},
{w:'rip',op:['Moon','Mercury','Europa','Callisto','Ganymede','puin'],spoor:1,n:'Voetstappen',v:'zand',t:'Een rij afdrukken in het stof. Van jou zijn ze niet. Ze zijn kleiner, en bij elke vijfde pas staat iemand even stil.',a:['Volg ze',12,.8,{zuurstof:4},'Ze houden op bij een platte steen. Er ligt een lege batterij en een briefje: “Mooi uitzicht. N.”','Ze lopen een helling op en verdwijnen tussen de stenen.'],b:['Laat ze met rust',1,{},'Zonder wind blijven voetstappen miljoenen jaren staan. Die van Apollo staan ook nog op de maan.']}];"""),
("kan=KEUS.filter(q=>q.w==='*'||[...tg].some(c=>q.w.includes(c)))","kan=KEUS.filter(q=>(q.w==='*'||[...tg].some(c=>q.w.includes(c)))&&(!q.op||q.op.includes(B||p.k))&&(!q.spoor||Spoor.nr()>0))"),
("const VINDp=B=>B?(Loop.VIND[B]||[]):[];","const VINDp=B=>B?(Loop.VIND[B]||[]).filter(q=>q.n!=='Yutu-2'):[];"),
# eigen werelden erbij
("const EIGEN={","const EIGEN={Venus:['heet','Je koeling houdt dit maar kort vol. Blijf dicht bij de lander: daar ligt genoeg.'],"),
("return e||(p.scene&&","if(p.k==='puin')return['rots','Bijna geen zwaartekracht. Het beste ligt boven op de rotsen, dus spring.'];return e||(p.scene&&"),
("if(e[0]==='geiser')for(let i=0;i<7","if(e[0]==='heet')s.duur*=.55;if(e[0]==='rots')for(let i=0;i<4;i++){const[x,z]=[cos(i*1.6+1)*(26+i*9),sin(i*1.6+1)*(26+i*9)],r=kei(2.1,0x5c5751,i+20);r.scale.y=1.5;r.position.set(x,s.H(x,z)+1,z);s.S.add(r);s.blok.push([x,z,2]);const g=brok(i%2?'titaan':'ijzer',3,i+60);g.position.set(x,s.H(x,z)+3.2,z);g.scale.setScalar(1.5);s.S.add(g);s.dk.push({s:'stof',k:i%2?'titaan':'ijzer',n:i%2?2:6,x,z,g,kg:i%2?2.2:8.4,hoog:3})}if(e[0]==='geiser')for(let i=0;i<7"),
("for(const q of s.dk)if(!q.weg){const e=hypot(q.x-s.x,q.z-s.z)-","for(const q of s.dk)if(!q.weg&&!(q.hoog&&s.y-gr<1.3)){const e=hypot(q.x-s.x,q.z-s.z)-"),
# bolle planetoide, donkerder
("const X=x+z0,Z=z-z0*.7,r=hypot(x,z);","const X=x+z0,Z=z-z0*.7,r=hypot(x,z),bol=sc.bolw?r*r*sc.bolw:0;"),
("*(.5+ru(x*.05,z*.05));return y}}","*(.5+ru(x*.05,z*.05));return y-bol}}"),
("zaad:(sc0.zaad||0)+nr*1.37+(p.nr||0)}","zaad:(sc0.zaad||0)+nr*1.37+(p.nr||0),...(p.k==='puin'?{bolw:.0024,ga:[.075,.07,.068],gb:[.2,.185,.175]}:{})}"),
("if(r>122)y+=","if(r>122&&!sc.bolw)y+="),
# minder, zwaardere vondsten en een grote ader ver weg
("const aantal=15+Smid.lvl('boor');","const aantal=8+floor(Smid.lvl('boor')/2),ader=kiesA=>{const[x,z]=plek(90,114),k=Object.keys(p.vb||p.b_).at(-1),n=k==='goud'?5:k==='titaan'?7:10,g=brok(k,6,nr+77);g.position.set(x,H(x,z)-.1,z);g.scale.setScalar(2.6);S.add(g);dk.push({s:'stof',k,n,x,z,g,kg:n*(k==='goud'||k==='ijzer'?1.4:k==='titaan'?1.1:.9),ader:1})};ader();"),
("n=1+floor(random()*1.6+ver*2.4)","n=2+floor(random()*2+ver*4)"),
("[x,z]=plek(13+f*62,30+f*86)","[x,z]=p.wereld==='Venus'?plek(12,40):plek(15+f*50,32+f*62)"),
("g=brok(k,n,i+nr*3+1)","g=brok(k,min(4,n-1),i+nr*3+1)"),
# zachte vlek in plaats van ovaal
("const d=new T.Mesh(new T.CircleGeometry(3,40),mt(0x15151a,{roughness:.5,metalness:.3}));d.rotation.x=-PI/2;d.position.y=.14;d.receiveShadow=true;g.add(d)","const d=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshBasicMaterial({color:0x08080c,map:b.gloedT(),transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));d.rotation.x=-PI/2;d.position.y=.16;g.add(d);for(let j=0;j<7;j++){const a=random()*6.3,r=kei(.2+random()*.35,grond,j);r.position.set(cos(a)*(1+random()*2.4),.1,sin(a)*(1+random()*2.4));g.add(r)}"),
# Noor vooraan
("const[x,z]=plek(46,78),g=new T.Group(),k=ms","const[x,z]=Spoor.nr()?plek(46,72):plek(34,44),g=new T.Group(),k=ms"),
("dk.push({s:'noor',x,z,g,led})","dk.push({s:'noor',x,z,g,led,zicht:true})"),
("Scan de omgeving om te zien waar iets ligt.`","${v.noor?`<br><i class=\"nw\">Er piept iets, ${round(hypot(v.noor.x-1.6,v.noor.z+11))} meter verderop. Volg het signaal.</i>`:'Scan de omgeving om te zien waar iets ligt.'}`"),
# zuurstof eerlijk
("j>.9?1.25:j>.08?1:.7)","j>.9?1.55:j>.08?.8:.5)"),
("if(s.weggeweest&&s.o2<.97&&s.flessen>0)","if(s.weggeweest&&s.o2<.45&&s.flessen>0)"),
("if(s.o2<.25&&!s.waar){s.waar=1;","const nodig=hypot(s.x,s.z)/(rijdt?13:6)*(rijdt?.75:1.55)/s.duur*1.3+.04;s.krap=s.o2<nodig&&!bijL;if(s.krap&&!s.waar){s.waar=1;"),
("App_tekst('Nog een kwart zuurstof. Ga terug naar de lander.')}if(s.o2>.5)s.waar=0;","App_tekst('Keer nu om. Je hebt net genoeg zuurstof om de lander te halen.')}if(s.o2>nodig+.15||bijL)s.waar=0;"),
("$('vo2').className=s.o2<.25?'laag_':''","$('vo2').className=s.o2<.15||s.krap?'laag_':''"),
# kruisje
("kaart('Stoppen met verkennen?','De lander haalt je op, met alles wat je nu bij je hebt.',[['Ophalen',()=>einde(true)],['Verder lopen',()=>0]])};","vraag()};\nfunction vraag(){const bij=hypot(v.x,v.z)<9||!v.kg;kaart('Stoppen met verkennen?',bij?'Alles wat je vond, gaat mee.':`De lander is ${round(hypot(v.x,v.z))} meter ver. Laat je je ophalen, dan blijft de helft van je rugzak liggen. Wat al in de lander ligt, is veilig.`,[[bij?'Opstijgen':'Laat me ophalen',()=>einde(bij,!bij)],['Verder lopen',()=>0]])}"),
("function einde(goed){","function einde(goed,op){"),("'Net op tijd opgehaald'","op?'Opgehaald':'Net op tijd opgehaald'"),
("'<p>Je zuurstof was op. De helft van je rugzak bleef liggen, de rest is veilig.</p>'","`<p>${op?'':'Je zuurstof was op. '}De helft van je rugzak bleef liggen, de rest is veilig.</p>`"),
("if(goed)Klank.start();else Klank.mis();$('vkaart')","if(goed||op)Klank.start();else Klank.mis();$('vkaart')"),
# lander met flessen
("'Je ruim is nog leeg.',[['Opstijgen',()=>einde(true)],['Nog even blijven',()=>0]]);return}","'Je ruim is nog leeg.',[['Opstijgen',()=>einde(true)],...(s.flessen&&s.o2<.95?[[`Zuurstof bijvullen`,()=>{s.flessen--;s.o2=1;Klank.adem();App_tekst('Weer vol.')},`nog ${s.flessen} ${s.flessen===1?'fles':'flessen'}`]]:[]),['Nog even blijven',()=>0]]);return}"),
# spookknop
("$('vkaart').hidden=true;v&&(v.bij=null);f()}","$('vkaart').hidden=true;if(v){v.bij=null;if(!v.af)knop()}f()}"),
# rugzak en beloning
("function pak(u){for(const k in u){v.tas[k]=(v.tas[k]||0)+u[k];v.kg+=u[k]*(k==='goud'||k==='ijzer'?1.4:k==='titaan'?1.1:.9)}}","const gew=k=>k==='goud'||k==='ijzer'?1.4:k==='titaan'?1.1:.9;\nfunction pak(u){let over=0;for(const k in u){const n=min(u[k],floor((v.max-v.kg)/gew(k)+.01));if(n>0){v.tas[k]=(v.tas[k]||0)+n;v.kg+=n*gew(k)}if(u[k]>n){leg(v.x+2+random()*2,v.z+2,k,u[k]-max(0,n));over=1}}if(over)setTimeout(()=>v&&App_tekst('Je rugzak zit vol. De rest ligt hier klaar.'),400);borg()}\nfunction borg(){const u={...v.ruim};for(const k in v.tas)u[k]=(u[k]||0)+floor(v.tas[k]/2);Smid.s.open=v.geen?null:u;Smid.bewaar()}"),
("if(s.kg+q.kg>s.max+.01){App_tekst('Je rugzak zit vol. Breng alles eerst naar de lander.');Klank.let();return}s.buk=1;q.weg=true;s.S.remove(q.g);stof(6);pak({[q.k]:q.n});","const past_=floor((s.max-s.kg)/gew(q.k)+.01);if(past_<1){App_tekst('Je rugzak zit vol. Breng alles eerst naar de lander.');Klank.let();return}const neem=min(q.n,past_);s.buk=1;stof(6);pak({[q.k]:neem});q.n-=neem;if(q.n<=0){q.weg=true;s.S.remove(q.g)}else q.g.scale.multiplyScalar(.8);"),
("App_tekst(`+${q.n} ${Smid.STOF[q.k].n.toLowerCase()}`+","App_tekst(`+${neem} ${Smid.STOF[q.k].n.toLowerCase()}`+(q.n>0?`. Er ligt nog ${q.n}, maar je rugzak zit vol`:'')+"),
("s.tas={};s.kg=0;","s.tas={};s.kg=0;borg();"),
("s.klaar=true;if(goed","s.klaar=true;Smid.s.open=null;Smid.bewaar();if(goed"),
("{const u={...v.ruim};for(const k in v.tas)u[k]=(u[k]||0)+v.tas[k];Smid.thuis(v.p,u)}sluit()}","{const ver=hypot(v.x,v.z)>9,u={...v.ruim};for(const k in v.tas)u[k]=(u[k]||0)+(ver?floor(v.tas[k]/2):v.tas[k]);Smid.s.open=null;Smid.thuis(v.p,u)}sluit()}\n// de terugknop vraagt het eerst\nfunction terug(){if(!v||v.af||v.geen||!$('vkaart').hidden&&v.gevraagd)return false;v.gevraagd=true;vraag();return true}"),
("return{open,dicht,","return{terug,open,dicht,"),
# labels
(".sort((a,c)=>a.d-c.d).slice(0,4);for(const{q}of z)",".filter(({q,d})=>q.s!=='keus'||d<40).sort((a,c)=>a.d-c.d),zz=z.filter(({q})=>q.s==='noor').concat(z.filter(({q})=>q.s!=='noor').slice(0,s.stilte>0?0:1));if(s.stilte>0)l.length=0;for(const{q}of zz)"),
("t:q.s==='noor'?'Signaal':q.s==='stof'?Smid.STOF[q.k].n:","t:q.s==='noor'?'Signaal':q.s==='stof'?(q.ader?'Grote ader: ':'')+Smid.STOF[q.k].n+(q.hoog?' (boven op)':''):"),
# Noor hoorbaar onderweg
("Klank.klaar();if(App.stem())App.spreekUit([r.t]);kaart(`Opname ${r.i+1}`,`${r.t}${r.h?`<br><i class=\"nw\">${r.h}</i>`:''}`,[[r.einde?'Omhoog kijken':'Verder lopen',()=>{speechSynthesis?.cancel?.();if(r.einde)s.pit=-.1}]]);return}","s.bij=null;knop();Klank.band(r.w);praat(r);return}"),
("function lossen(){","""// Noors stem als ondertitel, terwijl je gewoon doorloopt
function praat(r){const s=v,z=r.t.replace(/[“”]/g,'').match(/[^.!?]+[.!?]+(\\s|$)/g)||[r.t],l=[];for(const q of z){const x=q.trim();if(l.length&&(l.at(-1)+' '+x).length<88)l[l.length-1]+=' '+x;else l.push(x)}let i=0;const el=$('vsub');clearTimeout(s.pt);const toon=()=>{if(v!==s){el.hidden=true;return}if(i>=l.length){el.hidden=true;Klank.band(false);if(r.h)setTimeout(()=>v===s&&App_tekst(r.h),600);return}el.innerHTML=`<b>Noor</b>${l[i]}`;el.hidden=false;if(r.einde&&i===l.length-4){s.kijkop=true;s.stilte=16;Klank.regen()}s.pt=setTimeout(toon,1300+l[i].length*62);i++};toon()}
function lossen(){"""),
("s.cam.lookAt(s.x+sin(s.yaw)*1.6,s.y+1.75-s.pit*.7,","if(s.kijkop&&s.sc.bol){const a=atan2(s.sc.bol[0],s.sc.bol[2]),d=atan2(sin(a-s.yaw),cos(a-s.yaw));s.yaw+=d*min(1,dt*.9);s.op_=min(2.3,(s.op_||0)+dt*.5)}s.stilte=max(0,(s.stilte||0)-dt);if(s.kijkop&&!s.stilte){s.op_=max(0,s.op_-dt);if(!s.op_)s.kijkop=false}s.cam.lookAt(s.x+sin(s.yaw)*1.6,s.y+1.75-s.pit*.7+(s.op_||0),"),
("Object.assign(v,{p,opt,S,","Object.assign(v,{sc,p,opt,S,"),
("$('vuit').hidden=true;$('vspring').textContent='Spring';","$('vuit').hidden=true;$('vsub').hidden=true;$('vspring').textContent='Spring';"))
s('smid.js',("function begin(a){App=a;vers()}","function begin(a){App=a;vers();if(s.open){const u=ob(s.open);s.open=null;for(const k in u)if(STOF[k]&&u[k]>0)geef(k,u[k]);bewaar()}}"))
s('app.js',("function laagDicht(){const l=lagen.pop();if(!l)return false;","function laagDicht(){if(lagen.at(-1)?.n==='veld'&&Veld.terug()){duw();return true}const l=lagen.pop();if(!l)return false;"))
s('klank.js',("return{laad,","""// ruis van een oude band, en het geluid van thuis aan het eind
let bd=null;function lus_(f,v,q=.7,type='bandpass'){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ruisb;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;g.gain.setTargetAtTime(v,ac.currentTime,.8);s.connect(b).connect(g).connect(hoofd);s.start();return{s,g}}
const SF={'p:Mars':[420,.16],'p:Venus':[120,.5],'m:Titan':[900,.14],'m:Io':[60,.8],'m:Europa':[2400,.04]};
function band(w){if(bd){const x=bd;bd=null;x.forEach(q=>q.g.gain.setTargetAtTime(0,ac.currentTime,.4));setTimeout(()=>x.forEach(q=>q.s.stop()),2500)}if(!w||!op())return;noot(1200,0,.05,.2,'square');bd=[lus_(3200,.035)];if(SF[w])bd.push(lus_(...SF[w]))}
function regen(){if(!op())return;const l=[lus_(5200,.12,.4),lus_(300,.2,.6)];for(let i=0;i<60;i++)noot(1400+Math.random()*1600,Math.random()*14,.04,.05);setTimeout(()=>{l.forEach(q=>q.g.gain.setTargetAtTime(0,ac.currentTime,1.5));setTimeout(()=>l.forEach(q=>q.s.stop()),7000)},13000)}
return{band,regen,laad,"""))
t=open('index.html').read();a='<p id="vmeld" hidden aria-live="polite"></p>';assert t.count(a)==1
t=t.replace(a,a+'<p id="vsub" hidden aria-live="polite"></p>')
a='#vvlam{position';assert t.count(a)==1;t=t.replace(a,"#vsub{position:absolute;left:20px;right:20px;bottom:calc(var(--b) + 206px);max-width:520px;margin:auto;text-align:center;font-size:18px;line-height:1.4;color:#fff;text-shadow:0 1px 3px #000,0 0 12px #000,0 0 3px #000;pointer-events:none}#vsub b{display:block;font-size:14px;color:#ffb38f;font-weight:600}\n"+a)
t=t.replace('?v=13','?v=14').replace('?v=14','?v=15') if '?v=14' in t else t.replace('?v=13','?v=14');open('index.html','w').write(t)
import re
t=open('sw.js').read();m=re.search(r'sterren-(\d+)',t);t=t.replace(m.group(0),'sterren-%d'%(int(m.group(1))+1));open('sw.js','w').write(t);print(m.group(0),'spoor.js' in t,'veld.js' in t)
