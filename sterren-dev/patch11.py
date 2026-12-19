def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:90],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
s('loop.js',
("const vind=(eigen?b.vind:VIND[b])||[];","let vind=(eigen?b.vind:VIND[b])||[];const keer=eigen?0:Avond.bezoek(b);if(keer){const m=keer%2?-1:1,h=((keer*2)%5-2)*.2;vind=vind.map(v=>{const x=v.x*m;return{...v,x:x*cos(h)+v.z*sin(h),z:v.z*cos(h)-x*sin(h)}})}"),
("land.toon({...sc,","land.toon({...sc,...(keer&&!gas?{zaad:(sc.zaad||0)+keer%9*1.31}:{}),"),
("{q.gezien=true;navigator.vibrate?.([20,40,20]);kaart(q.t,q.n)}","{q.gezien=true;navigator.vibrate?.([20,40,20]);const nw=typeof s.b==='string'&&Avond.zie(`l:${s.b}:${q.n}`);kaart(q.t,q.n);if(nw)$('lkaart').insertAdjacentHTML('afterbegin','<i class=\"nw\">Nieuw in je logboek</i>')}"),
("return{open,dicht,klaarmaken,","return{VIND,open,dicht,klaarmaken,"))
s('app.js',
("const straks=o=>{const u=(donkerOm-nu())/36e5,a=u*15.04*G,p=[0,0,1];const v=o.v,c=cos(a),s=sin(a);const w=[v[0]*c+v[1]*s,-v[0]*s+v[1]*c,v[2]];return azalt(w).alt>12};",
 "const overUren=(v,u)=>{const a=u*15.04*G,c=cos(a),s=sin(a);return azalt([v[0]*c+v[1]*s,-v[0]*s+v[1]*c,v[2]])},straks=o=>overUren(o.v,(donkerOm-nu())/36e5).alt>12;"),
("""'<button data-t="1" class="tourk"><b>Avondtour</b><span>5 mooiste dingen</span></button>'""","""`<button data-t="avond" class="tourk"><b>Vanavond</b><span>${esc(Avond.chip())}</span></button><button data-t="tour"><b>Avondtour</b><span>5 mooiste dingen</span></button>`"""),
("if(b.dataset.t)return Tour.start();","if(b.dataset.t==='avond')return avond();if(b.dataset.t)return Tour.start();"),
("const toonMenu=()=>{","const avond=()=>{if(!hd)duw();Avond.toon()};\nconst toonMenu=()=>{"),
("if(k==='tour')Tour.start();","if(k==='avond')Avond.toon();if(k==='log')Avond.logboek();if(k==='tour')Tour.start();"),
("if(zeker&&o.soort!=='sat')zetGoed(o,v);open(o,","if(zeker&&o.soort!=='sat')zetGoed(o,v);if(zeker)Avond.gescand(o);open(o,"),
("function open(o,terugkeer){if(!o)return;","function open(o,terugkeer){if(!o)return;Avond.gevonden(o);"),
("laag('reis',()=>Reis.open(o,App))","App.reis(o)"),
("wissel,paneel,paneelWeg,","wissel,paneel,paneelWeg,vel:i=>vel(i),straks:overUren,reis:(o,opt,k)=>laag('reis',()=>Reis.open(o,App,opt),k),"),
("$('zonder').onclick=vrij;","$('zonder').onclick=vrij;$('metreis').onclick=()=>{vrij();Avond.reis()};"),
("Kalender.begin(App);Tour.begin(App);Ruimte.begin(App);","Kalender.begin(App);Tour.begin(App);Ruimte.begin(App);Avond.begin(App);tips();"))
t=open('app.js').read()
# tips() vóór App bestaat mag niet
assert t.count("tips();requestAnimationFrame(lus);")==1
t=t.replace("tips();requestAnimationFrame(lus);","requestAnimationFrame(lus);");
open('app.js','w').write(t)
s('index.html',
('<button data-m="tour"><b>Avondtour</b>','<button data-m="avond"><b>Vanavond</b><span id="mavond"></span></button><button data-m="tour"><b>Avondtour</b>'),
('<button data-m="inst">','<button data-m="log"><b>Logboek</b><span>Alles wat je al ontdekte</span></button><button data-m="inst">'),
('<section class="vel" id="kalender"','<section class="vel" id="avond" aria-label="Vanavond"><button class="sluit">Sluiten</button><div class="in"><h2>Vanavond</h2><div id="avin"></div></div></section>\n<section class="vel" id="logboek" aria-label="Logboek"><button class="sluit">Sluiten</button><div class="in"><h2>Logboek</h2><div id="login"></div></div></section>\n<section class="vel" id="kalender"'),
('#menu h2,#kalender h2,#tijdm h2{','#menu h2,#kalender h2,#tijdm h2,#avond h2,#logboek h2{'),
('<button class="leeg" id="zonder">','<button class="leeg" id="metreis">Reis van vanavond, ook binnen</button><button class="leeg" id="zonder">'),
('<script src="loop.js">','<script src="onderweg.js"></script><script src="avond.js"></script><script src="loop.js">'),
('<button class="rond" id="rterug"','<button id="rstem" aria-pressed="false">Stem uit</button><button class="rond" id="rterug"'),
('.rbaan{position:relative','#rstem{position:absolute;right:12px;top:calc(var(--t) + 52px);z-index:3;background:#07161ad9;border-radius:22px;padding:0 14px;font-size:14px}.nw{font-style:normal;font-size:14px;font-weight:600;color:#ffd27a;display:block}#lkaart .nw{color:#9a2412}#rkaart .weg{color:#ffd27a}#rknop .keus{flex:1 1 0;white-space:normal;line-height:1.2;min-height:64px;background:var(--ink);color:#0b1f23;border-radius:18px;font-weight:600;padding:8px 12px}\n.rbaan{position:relative'),
('#tijdm input{width','''.week{display:flex;justify-content:space-between;margin:10px 0 18px}.week span{display:grid;justify-items:center;gap:5px;font-size:14px;color:var(--zacht)}.week i,.week svg{width:34px;height:34px;border-radius:50%;background:var(--vlak2)}.week svg{background:#ffd27a;color:#2a1c02;padding:7px}.week .nu{color:var(--ink);font-weight:600}.week .nu i{background:none;border:2px solid #ffd27a}
#avin article{position:relative;background:var(--vlak2);border-radius:22px;padding:18px 20px 20px;margin-bottom:12px;overflow:hidden}#avin article>span{font-size:15px;color:#cfe0da}#avin h3{font-size:34px;margin:2px 0 6px}#avin article p{font-size:16px;line-height:1.45;max-width:34ch}#avin article button{margin-top:14px}#avin article .leeg{background:#07161a80}#avin em{display:flex;align-items:center;gap:8px;font-style:normal;color:#ffd27a;font-weight:600;margin-top:12px}
#avin .groot{background:#020607;padding-top:190px}.plaat{position:absolute;left:0;right:0;top:0;height:210px;display:grid;place-items:center;overflow:hidden}.plaat img{width:230px;height:230px;object-fit:contain}.plaat.foto img{width:100%;height:100%;object-fit:cover;-webkit-mask:linear-gradient(#000 55%,#0000);mask:linear-gradient(#000 55%,#0000)}.plaat i{width:92px;height:92px;border-radius:50%}#avin .groot>:not(.plaat){position:relative}#avin .groot .vol{width:100%}
.morgen{margin:12px 0 18px}.lb{display:block;width:100%;text-align:left;padding:16px 0;border-top:1px solid #ffffff1a}.lb>span{font-size:15px;color:var(--acc);font-weight:600}.rang div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap}.rang b{font:800 28px/1.05 var(--kop)}.rang span{font-size:14px;color:var(--zacht)}.rang>i{display:block;height:8px;border-radius:4px;background:var(--vlak2);margin:8px 0 10px;overflow:hidden}.rang u{display:block;height:100%;background:#ffd27a;border-radius:4px}
#login h3{display:flex;justify-content:space-between;align-items:baseline;margin:28px 0 10px;font-size:26px}#login h3 span{font:500 14px/1 "Instrument Sans",sans-serif;color:var(--zacht)}.werelden{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:10px}.werelden button{display:grid;justify-items:center;gap:4px;font-size:14px;color:var(--zacht);padding:4px 0}.werelden img{width:64px;height:64px;object-fit:contain;filter:brightness(.09)}.werelden .ja{color:var(--ink)}.werelden .ja img{filter:none}
.vondst>*{border-bottom:1px solid #ffffff1a}.vondst summary,.vondst>div{display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 0;line-height:1.3}.vondst summary{cursor:pointer;list-style:none;font-weight:600}.vondst summary::-webkit-details-marker{display:none}.vondst em{margin-left:auto;font-style:normal;font-weight:400;font-size:14px;color:#ffd27a}.vondst>div{color:var(--zacht)}.vondst>div b{width:28px;height:28px;border-radius:50%;background:var(--vlak2);display:grid;place-items:center;flex:none;font-weight:600}.vondst p{padding:0 0 14px;font-size:15px;line-height:1.45;color:#cfe0da}
#tijdm input{width'''))
s('sw.js',("sterren-9","sterren-10"),("'loop.js',","'onderweg.js','avond.js','loop.js',"))
t=open('app.js').read();a="$('mtour').textContent=";t=t.replace(a,"$('mavond').textContent=Avond.chip().replace(/^./,c=>c.toUpperCase());"+a,1);open('app.js','w').write(t)
s('reis.js',("if(st){st.sleept=false;const b","if(st){st.sleept=false;st.wp=-2;const b"))
