import re
def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:100],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
t=open('smid.js').read()
i=t.index("// ---- buit pakken: vasthouden");j=t.index("function licht(){");t=t[:i]+'''// ---- landen: de buit komt pas binnen als je lander thuis is
function start(){if(!ladingen())return false;s.op=(s.op||0)+1;bewaar();return true}
function thuis(p,u){const x2=dubbel(p),r={};for(const k in u)if(u[k])r[k]=u[k]*(x2?2:1);for(const k in r)geef(k,r[k]);if(Object.keys(r).length){telt('buit');telt(p.k)}bewaar();return{u:r,x2}}
// plekken waar je al was, plus de maan en Mars
function bekend(){const l=[App.obj['p:Moon'],App.obj['p:Mars']];for(const i in Avond.log.g){const m=i.match(/^w:((?:p|m|s):.+)/),o=m&&App.obj[m[1]];if(o&&!l.includes(o))l.push(o)}const u=l.map(o=>plek(o.soort==='ster'?{n:o.naam.replace(/ \\(.*/,''),ster:o,o}:{n:o.naam,w:o.b,o})).filter(Boolean);for(const q of Onderweg.L)if(BRON[q.id]&&Avond.heeft('o:'+q.id)){const x=plek({bron:q.id,n:q.n});if(x)u.push(x)}return u.map(x=>({...x,x2:dubbel(x)}))}
'''+t[j:]
t=re.sub(r"const knop=q=>\{.*?\};\n",'''const knop=q=>{const p=plek(q);if(!p)return'';const l=ladingen();return`<button class="buit" data-k="land">Landen<small>${l?p.n+(dubbel(p)?', dubbel vanavond':''):'alleen rondkijken'}</small></button>`};\n''',t,1,re.S)
i=t.index("function begin(a){App=a;vers();");j=t.index("}\n",i);t=t[:i]+"function begin(a){App=a;vers()"+t[j:]
t=t.replace("plek,knop,mijn,terug,licht,kort,sterSoort,get bezig(){return!!g},get g(){return g},get s()","plek,knop,start,thuis,bekend,knal,licht,kort,sterSoort,get s()")
R=[("3+lvl('motor')+(geb('zon')","2+floor(lvl('motor')/2)+(geb('zon')"),
("rots:{n:'Rotsgrond',h:.08,b:{ijzer:1}","rots:{n:'Rotswereld',h:.08,b:{ijzer:.84,silicium:.12,titaan:.04}"),
("puin:{n:'Planetoïde',h:.07,b:{ijzer:1},x:1.35","puin:{n:'Planetoïde',h:.07,b:{ijzer:.8,ijs:.12,silicium:.08}"),
("ijs:{n:'IJswereld',h:.07,b:{ijs:1},x:1.2","ijs:{n:'IJswereld',h:.07,b:{ijs:.85,koolstof:.1,zuurstof:.05}"),
("ster:{n:'Gewone ster',h:.14,b:{koolstof:.75,zuurstof:.25},x:.8","ster:{n:'Planeet bij een ster',h:.1,b:{koolstof:.6,zuurstof:.2,ijzer:.2}"),
("rood:{n:'Rode reus',h:.15,b:{koolstof:1},x:1.4","rood:{n:'Bij een rode reus',h:.14,b:{koolstof:.85,zuurstof:.15}"),
("blauw:{n:'Blauwe reus',h:.3,b:{zuurstof:.55,silicium:.45},x:1.7","blauw:{n:'Bij een blauwe reus',h:.26,b:{zuurstof:.5,silicium:.42,titaan:.08}"),
("rest:{n:'Ontplofte ster',h:.25","rest:{n:'Ontplofte ster',h:.22"),("wit:{n:'Ontplofte witte dwerg',h:.25,b:{ijzer:.65,titaan:.35},x:1.8","wit:{n:'Ontplofte witte dwerg',h:.22,b:{ijzer:.6,titaan:.4}"),
("kilo:{n:'Botsende neutronensterren',h:.32,b:{goud:.6,titaan:.4}","kilo:{n:'Botsende neutronensterren',h:.26,b:{goud:.5,titaan:.5}"),
("{n:'Oranje reus'}","{n:'Bij een oranje reus'}"),
("schild:{n:'Hitteschild',t:'Je houdt het langer vol bij hete sterren.'","schild:{n:'Ruimtepak',t:'Je zuurstof gaat langer mee, vooral bij hete sterren.'"),
("ruim:{n:'Laadruim',t:'Per lading past er 3 meer in.'","ruim:{n:'Rugzak',t:'Je kunt 4 kilo meer dragen.'"),
("boor:{n:'Zuiger',t:'Je laadt een kwart sneller.'","boor:{n:'Scanner',t:'Je scan reikt verder en vindt meer.'"),
("motor:{n:'Motor',t:'Elke avond één lading extra.'","motor:{n:'Jetpack',t:'Je loopt sneller en springt hoger. Bij niveau 2 en 4 krijg je elke avond een landing extra.'"),

("Je ziet uitbarstingen eerder aankomen.","Je scant elke landingsplek alvast vanuit de lucht: wat dichtbij ligt, zie je meteen."),
("buit:{n:'Haal ergens buit',t:'Vlieg naar Mars en houd de gele knop vast.',ga:'p:Mars'}","buit:{n:'Maak je eerste landing',t:'Verken de maan en breng iets mee naar de lander.',ga:'p:Moon'}"),
("Haal buit bij een planetoïde","Breng iets mee van een planetoïde"),("Haal water bij een ijswereld","Haal water op een ijswereld"),("Haal koolstof bij een reuzenster","Zoek koolstof bij een reuzenster"),
("Spica is ruim drie keer zo heet als de zon. Kort laden!","Spica is ruim drie keer zo heet als de zon. Je zuurstof gaat er snel op."),("Je eerste hitteschild kost 6 ijzer.","Een beter ruimtepak kost 6 ijzer."),
("Vlieg naar de maan, stap uit en spring.","Op de maan kom je zes keer zo hoog."),
("`${ladingen()} ladingen over`:'ladingen op'","`nog ${ladingen()} landingen vanavond`:'bouwen en rondkijken'")]
for a,b in R:
    assert t.count(a)==1,(a[:70],t.count(a));t=t.replace(a,b)
t=t.replace("...PLEK[k],...(k==='rood'","...PLEK[k],wereld:q.w,bron:q.bron,alarm:q.o?.alarm?alarm():null,...(q.ster?(x=>x?{scene:x.scene,g:x.g}:{})(Diepte.sterLand(q.ster)):k==='puin'||q.bron?{g:.35,nr:(q.bron||'x').length}:q.w?{g:WERELD[q.w].g}:{}),...(k==='rood'")
t=t.replace("q.w==='Sun'?'ster':","q.w==='Sun'?null:").replace(":q.o?.soort==='diep'?(q.o.id==='d:M45'?'blauw':'nevel'):null);",":null);").replace("IJS.includes(q.w)?'ijs':'gas'","IJS.includes(q.w)?'ijs':null").replace(",lmc:'nevel'","")
t=t.replace("naam:q.n,o:q.o}:null}","naam:q.n,b_:PLEK[k].b,o:q.o}:null}")
t=t.replace('Elke avond één lading extra.','Elke avond één landing extra.')
open('smid.js','w').write(t)
s('klank.js',("klaar:()=>","stap:v=>ruis(420,120,.11,v*.5),landen:()=>ruis(700,60,2.2,.8),scan:()=>noot(420,0,.9,.22,'sine',1500),ping:m=>noot(900*m,0,.35,.14),adem:()=>{ruis(900,300,.5,.3);ruis(300,900,.5,.25,.5)},klaar:()=>"))
t=open('reis.js').read()
t=t.replace("if(k==='buit'){s.rijdt=false;s.doel=s.wp;Smid.mijn(q,()=>knoppen());return}","if(k==='land'){const p=Smid.plek(q);if(p){s.rijdt=false;s.doel=bij;cancelAnimationFrame(raf);App.veld(p,{reis:true},()=>{if(st&&!$('reis').hidden){st.t=performance.now();raf=requestAnimationFrame(lus);knoppen()}})}return}")
a="if(kan)b.push(";assert t.count(a)==1;t=t.replace(a,"if(kan&&!Smid.plek(q))b.push(")
a="(land(q)?'<button class=\"leeg klein\" data-k=\"uit\">";assert t.count(a)==1;t=t.replace(a,"(land(q)&&!Smid.plek(q)?'<button class=\"leeg klein\" data-k=\"uit\">")
open('reis.js','w').write(t)
s('app.js',
("if(Smid.bezig){Smid.terug();duw();return true}",""),
("{loop:Loop,basis:Basis}","{loop:Loop,basis:Basis,veld:Veld}"),
("basis:(tab,k)=>","veld:(p,o={},k)=>laag('veld',()=>Veld.open(App,p,{...o,geen:!Smid.start()}),k),naarBasis(){const n=lagen.filter(l=>l.n!=='basis').length;if(lagen.some(l=>l.n==='basis')){App.terug();return}const f=()=>lagen.length?App.terug(f):(sluit(),setTimeout(()=>App.basis(),160));f()},basis:(tab,k)=>"),
("$('menuknop').onclick=toonMenu;","$('menuknop').onclick=toonMenu;$('basisknop').onclick=()=>App.basis();$('metbasis').onclick=()=>{vrij();App.basis()};"),
("function tips(){","function tips(){$('basisknop').classList.toggle('stip',Smid.takenOpen()>0||Smid.sondeKlaar());"))
s('avond.js',("Je kunt vanavond nog ${Smid.ladingen()} keer buit pakken op je reizen.","Je hebt vanavond nog ${Smid.ladingen()} landingen."),
("if(log.av.length){const p=","if(log.av.length){$('metbasis').hidden=false;const p="))
t=open('index.html').read()
i=t.index('<div id="mijn" hidden>');j=t.index('<div id="ronder">');t=t[:i]+t[j:]
i=t.index('#mijn{position');j=t.index('.stoffen{display:flex');t=t[:i]+t[j:]
for a,b in [('<button id="menuknop">Menu</button>','<div class="bk"><button id="basisknop">Basis</button><button id="menuknop">Menu</button></div>'),
('<button class="leeg" id="zonder">','<button class="leeg" id="metbasis" hidden>Naar je maanbasis</button><button class="leeg" id="zonder">'),
('<button data-t="taak">','<button data-t="pad">Op pad</button><button data-t="taak">'),('<button data-t="schip">Schip</button>','<button data-t="schip">Pak</button>'),
('<script src="basis.js','<script src="veld.js?v=13"></script><script src="basis.js'),
('<div class="scherm" id="basis"','''<style>
.bk{display:flex;gap:8px}#basisknop{background:var(--ink)!important;color:#0b1f23;text-shadow:none}#basisknop.stip::after{content:'';display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--acc);margin-left:7px}
#vhud{position:absolute;inset:0;pointer-events:none}#vhud>*{pointer-events:auto}#vtop{position:absolute;left:16px;right:72px;top:var(--t);display:grid;gap:7px;pointer-events:none;text-shadow:0 1px 4px #000}#vtop div{display:grid;grid-template-columns:74px 1fr 78px;gap:10px;align-items:center;font-size:14px;font-weight:600}#vtop i{height:10px;border-radius:5px;background:#0009;overflow:hidden;display:block}#vtop u{display:block;height:100%;background:#8fe8d4;border-radius:5px}#vtop #vtasb{background:#ffd27a}#vtop .laag_{background:#ff6a4a}#vtop span{text-align:right;font-weight:500}
#vmeld{position:absolute;left:50%;top:calc(var(--t) + 66px);transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);background:#07161ae6;border-radius:16px;padding:10px 16px;font-size:15px;line-height:1.35;text-align:center;pointer-events:none!important}
#vpijl{position:absolute;inset:0;pointer-events:none!important}#vpijl div{position:absolute;left:0;top:0;background:#07161ad0;border-radius:13px;padding:4px 10px;font-size:14px;font-weight:600;white-space:nowrap;border-bottom:3px solid var(--k)}#vpijl .li{margin-left:34px}#vpijl .re{margin-left:-34px}#vpijl .li::before{content:'‹ '}#vpijl .re::after{content:' ›'}
#vstok{position:absolute;left:22px;bottom:calc(var(--b) + 22px);width:128px;height:128px;border-radius:50%;background:#07161a70;border:2px solid #eef4ec60;touch-action:none}#vstok i{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px;border-radius:50%;background:var(--ink)}
#vkn{position:absolute;right:18px;bottom:calc(var(--b) + 22px);display:grid;gap:12px;justify-items:end}#vkn button{width:78px;height:78px;border-radius:50%;background:#07161ad0;border:2px solid #eef4ec60;font-size:15px;font-weight:600;padding:0}#vkn #vscan{background:#8fe8d4;color:#062a24;border:0}#vscan:disabled{opacity:.5}
#vdoe{position:absolute;left:50%;bottom:calc(var(--b) + 190px);transform:translateX(-50%);background:var(--acc);color:#1c0804;font-weight:600;font-size:17px;border-radius:28px;padding:0 26px;min-height:56px;white-space:nowrap;box-shadow:0 4px 18px #0008}
#vkaart,#vuit{position:absolute;left:12px;right:12px;bottom:calc(var(--b) + 8px);max-width:560px;margin:auto;background:#0c1f23f7;border-radius:24px;padding:20px;z-index:4}#vkaart h3,#vuit h3{font-size:34px;margin-bottom:8px}#vkaart p,#vuit p{font-size:17px;line-height:1.45;margin-top:8px}#vkaart .stoffen,#vuit .stoffen{margin-top:10px;display:flex}.vk{display:grid;gap:9px;margin-top:18px}.vk button{min-height:54px;text-align:center;padding:6px 18px}.vk small{display:block;font-size:14px;font-weight:400;opacity:.85}#vwacht{position:absolute;inset:0;display:grid;place-items:center;background:#020607;font-size:17px}
.padl{display:grid;gap:8px}.padl button{display:grid;grid-template-columns:54px 1fr auto;gap:12px;align-items:center;text-align:left;width:100%;margin:0!important;background:var(--vlak2);border-radius:18px;padding:10px 14px;min-height:70px}.padl img,.padl u{width:50px;height:50px;object-fit:contain;border-radius:50%}.padl u{width:34px;height:34px;margin:8px}.padl b{display:block;font-size:17px;font-weight:600}.padl span{font-size:14px;color:var(--zacht);line-height:1.3;display:block}.padl em{text-align:right}
</style>
<div class="scherm" id="veld" hidden><canvas id="vcv" aria-label="De plek waar je rondloopt"></canvas><div id="vhud" hidden><div id="vtop"><div>Zuurstof<i><u id="vo2"></u></i><span id="vo2n"></span></div><div>Rugzak<i><u id="vtasb"></u></i><span id="vtas"></span></div></div><div id="vpijl" aria-hidden="true"></div><p id="vmeld" hidden aria-live="polite"></p><div id="vstok" aria-label="Lopen"><i></i></div><div id="vkn"><button id="vscan">Scan</button><button id="vspring">Spring</button></div><button id="vdoe" hidden></button></div><button class="rond" id="vterug" aria-label="Stoppen"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button><div id="vkaart" hidden></div><div id="vuit" hidden></div><div id="vwacht">Landen…</div></div>
<div class="scherm" id="basis"''')]:
    assert t.count(a)==1,(a,t.count(a));t=t.replace(a,b)
open('index.html','w').write(t)
s('basis.js',
("const tekst={taak(){","""const tekst={pad(){const l=Smid.ladingen(),w=Smid.bekend(),o=Avond.bestemming(Avond.dag()),a=Smid.alarm();wl=w;return`<p class="kopt">${l?`Je hebt vanavond nog ${l} ${l===1?'landing':'landingen'}.`:'Je landingen zijn op. Rondkijken kan altijd.'}</p>${a?`<article class="kies"><h3>${a.n}<em>alleen vanavond</em></h3><p>${a.t}</p><button class="vol" data-al="1">Erheen</button></article>`:''}<article><h3>Nieuwe reis<em>${o.naam.replace(/ \\(.*/,'')}</em></h3><p>Elke plek die je op reis ontdekt, komt hieronder te staan. Dan kun je er voortaan direct landen.</p><button class="vol" data-re="1">Vertrek op reis</button></article><h3 class="wk">Direct landen</h3><div class="padl">${w.map((p,i)=>`<button data-l="${i}">${p.wereld?`<img src="tex/mini-${WERELD[p.wereld].model}.webp" alt="">`:`<u style="background:${p.o?.c?`rgb(${p.o.c})`:'#8d8071'}"></u>`}<div><b>${p.naam}</b><span>${Object.keys(p.b_).map(k=>Smid.STOF[k].n).join(', ')}</span></div>${p.x2?'<em>dubbel</em>':''}</button>`).join('')}</div>`},taak(){"""),
("let buit=null,win=null;","let buit=null,win=null,wl=[];"),
(":'taak');kies=''",":Smid.takenOpen()||!Smid.s.op&&Smid.taken().some(t=>t.k==='buit'&&!t.af)?'taak':'pad');kies=''"),
("if(q.ga){const o=App.obj[q.ga];App.terug(()=>App.reis(o))}","const weer=()=>{if(!$('basis').hidden&&sc){teken();opbouw();maat();cancelAnimationFrame(raf);t0=performance.now();raf=requestAnimationFrame(lus)}},ga=p=>{cancelAnimationFrame(raf);App.veld(p,{},weer)};if(q.ga){const o=App.obj[q.ga],p=Smid.bekend().find(x=>x.o===o);if(p)ga(p);else App.terug(()=>App.reis(o))}if(q.l!=null)ga(wl[+q.l]);if(q.re)App.terug(()=>App.reis(Avond.bestemming(Avond.dag()),{vanavond:Avond.dag()}));if(q.al)App.terug(()=>App.reis(Smid.alarmDoel(Smid.alarm()),{}));"),
("`<button class=\"leeg\" data-ga=\"${d.ga}\">Vlieg erheen</button>`","`<button class=\"leeg\" data-ga=\"${d.ga}\">${d.ga==='p:Moon'||d.ga==='p:Mars'?'Landen':'Vlieg erheen'}</button>`"),
("'Naar ${d.tab==='schip'?'je schip'".replace("'Naar","Naar"),"Naar ${d.tab==='schip'?'je pak'"),
("bestaat niet.</p>`","bestaat niet.</p>`") if False else ("Alleen een schip dat ze opzuigt, bestaat niet.","Over planeten bij verre sterren weten we weinig: die landschappen zijn verzonnen."))
s('veld.js',("v.y=H(0,5.4);v.yaw=0;","v.y=H(0,5.4);v.yaw=0;v.draai=0;if(Smid.geb('telescoop'))for(const q of dk)if(hypot(q.x,q.z)<48){q.zicht=true;baken(q)}"))
s('sw.js',("sterren-13","sterren-14"),("'basis.js',","'basis.js','veld.js',"))
t=open('index.html').read().replace('?v=13','?v=14');open('index.html','w').write(t)
