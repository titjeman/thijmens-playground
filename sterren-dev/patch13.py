def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:90],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
s('reis.js',
("eind=hier?o.au*AE:","eind=o.km?o.km:hier?o.au*AE:"),
("o.soort==='ster'?sterObj(o,R):nevel(o,R),r:","o.soort==='ster'?sterObj(o,R):o.maakB?o.maakB(doos()):nevel(o,R),r:"),
("const doos=()=>({T,gloed,","const doos=()=>({T,gloed,gloedT,"),
("if(q?.o)b.push('<button class=\"leeg\" data-k=\"info\">","if(q?.o&&!q.o.alarm)b.push('<button class=\"leeg\" data-k=\"info\">"),
("$('rknop').innerHTML=b.join('')}","$('rknop').innerHTML=(q?Smid.knop(q):'')+b.join('')}"),
("if(k==='info'){","if(k==='buit'){s.rijdt=false;s.doel=s.wp;Smid.mijn(q,()=>knoppen());return}if(k==='info'){"),
("(land(q)?'<button class=\"leeg klein\" data-k=\"uit\">","Smid.knop(q)+(land(q)?'<button class=\"leeg klein\" data-k=\"uit\">"),
("const id=q.id||(q.o&&'w:'+q.o.id);","const id=q.id||(q.o&&!q.o.alarm&&'w:'+q.o.id);"),
("return{open,dicht,","return{open,dicht,doos:async()=>{T??=await import('./three.module.min.js');tl??=new T.TextureLoader();return doos()},"))
s('app.js',
("function laagDicht(){const l=lagen.pop();","function laagDicht(){if(Smid.bezig){Smid.terug();duw();return true}const l=lagen.pop();"),
("(l.n==='loop'?Loop:Reis).dicht()","({loop:Loop,basis:Basis}[l.n]||Reis).dicht()"),
("over:o=>overOpen(o),","over:o=>overOpen(o),basis:(tab,k)=>laag('basis',()=>Basis.open(App,tab),k),"),
("Avond.begin(App);\n","Avond.begin(App);Smid.begin(App);\n"),
("if(k==='avond')Avond.toon();","if(k==='avond')Avond.toon();if(k==='basis')App.basis();"),
("$('mavond').textContent=","$('mbasis').textContent=Smid.kort().replace(/^./,c=>c.toUpperCase());$('mavond').textContent="))
s('avond.js',
("if(zie('c:'+o.id))bewaar();stempel()","if(zie('c:'+o.id))Smid.licht();stempel()"),
("return{begin,zie,","return{moment,begin,zie,"),
(" <p class=\"fijn\">${n?`Je keek"," ${Smid.alarm()?`<article class=\"alarm\"><span>Sterrenalarm, alleen vanavond</span><h3>${esc(Smid.alarm().n)}</h3><p>Beleef hem opnieuw, en pak buit die je bijna nergens vindt.</p><button class=\"vol\" data-a=\"alarm\">Erheen</button></article>`:''}<article class=\"thuis\"><span>Maanbasis</span><h3>${Smid.sondeKlaar()?'Je sonde is terug':'Bouw en smeed'}</h3><p>${Smid.sondeKlaar()?'Kijk wat hij heeft meegenomen.':`Je kunt vanavond nog ${Smid.ladingen()} keer buit pakken op je reizen.`}</p><button class=\"leeg\" data-a=\"basis\">Naar de basis</button></article>\n <p class=\"fijn\">${n?`Je keek"),
("if(a==='log')logboek()","if(a==='basis')App.basis('',teken);if(a==='alarm'){const x=Smid.alarm();if(x)App.reis(Smid.alarmDoel(x),{},teken)}if(a==='log')logboek()"))
s('index.html',
('<button data-m="log">','<button data-m="basis"><b>Maanbasis</b><span id="mbasis"></span></button><button data-m="log">'),
('<script src="loop.js','<script src="smid.js?v=12"></script><script src="basis.js?v=12"></script><script src="loop.js'),
("<div id=\"ronder\">","""<div id="mijn" hidden><canvas id="mcv"></canvas><div id="mvlam"></div><div id="mpan"><div id="mkop"></div><p id="mmeld" aria-live="assertive"></p><div id="mmeet"><label>Hitte<span id="mhitn"></span></label><i><u id="mhit"></u></i><label>Lading<span id="mladn"></span></label><i class="l"><u id="mlad"></u></i></div><p id="mtip"></p><div id="muit"></div><div class="mk"><button id="mhoud">Houd vast</button><button id="mweg" class="leeg">Wegwezen</button><button id="mklaar" class="vol" hidden>Verder</button></div></div></div><div id="ronder">"""),
("#rpunten i{","""#mijn{position:absolute;inset:0;z-index:5}#mcv{pointer-events:none}#mvlam{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 38%,#fff6d8,#ff8a3a99 34%,#ff5a1f00 78%);transition:opacity .2s}.f-let #mvlam{opacity:.22;animation:klop .28s infinite alternate}.f-barst #mvlam{opacity:.8}@keyframes klop{to{opacity:.4}}#mijn.heet #mpan{box-shadow:0 0 0 3px #ff5a3a}
#mpan{position:absolute;left:12px;right:12px;bottom:calc(var(--b) + 4px);max-width:560px;margin:auto;background:#0c1f23f5;border-radius:24px;padding:16px 18px}#mkop b{display:block;font:800 28px/1.05 var(--kop)}#mkop span{color:#ffd27a;font-size:15px}#mmeld{min-height:26px;font-weight:600;color:#ffb38f;margin:6px 0 2px}#mmeet label{display:flex;justify-content:space-between;font-size:14px;color:var(--zacht);margin-top:8px}#mmeet>i{display:block;height:16px;border-radius:8px;background:#ffffff1c;overflow:hidden;margin-top:4px}#mmeet u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd27a,#ff5a3a)}#mmeet .l u{background:#8fd3ff}#mtip{font-size:15px;color:#cfe0da;margin-top:10px}.mk{display:flex;gap:10px;margin-top:14px}#mhoud{flex:2;min-height:76px;border-radius:22px;background:var(--acc);color:#1c0804;font:800 26px/1 var(--kop);touch-action:none}#mhoud.in{background:#ffd27a;transform:scale(.98)}#mweg{flex:1}#mklaar{flex:1}#muit h3{font-size:34px;margin-bottom:8px}#muit p{margin-top:10px;font-size:16px;line-height:1.42}
.stoffen{display:flex;flex-wrap:wrap;gap:8px}.stof{display:inline-flex;align-items:center;gap:7px;background:#ffffff14;border-radius:14px;padding:5px 11px 5px 8px;font-size:15px;white-space:nowrap}.stof i{width:13px;height:13px;border-radius:4px;background:var(--k);transform:rotate(45deg) scale(.85);flex:none}.stof.mis{color:#ffb38f}#rknop .buit{flex:1 0 100%;background:#ffd27a;color:#2a1c02;border-radius:24px;font-weight:600;display:flex;justify-content:center;align-items:center;gap:8px}.buit small{font-size:14px;font-weight:400}#avin .alarm{background:#4a1d10}
#rpunten i{"""))
t=open('index.html').read();t=t.replace('?v=11','?v=12');open('index.html','w').write(t)
s('sw.js',("sterren-11","sterren-12"),("'loop.js',","'smid.js','basis.js','loop.js',"))
