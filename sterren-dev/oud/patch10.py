import re
def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:90],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
t=open('reis.js').read();i=t.index('// ---- de route');j=t.index('// ---- starten en tekenen');t=t[:i]+open('/home/claude/src/route_nieuw.js').read()+t[j:];open('reis.js','w').write(t)
s('reis.js',
("async function open(o,app){App=app;","async function open(o,app,opt={}){App=app;"),
("zon.position.set(-70,35,62)","zon.position.set(random()<.5?-70:70,rand(15,50),rand(45,70))"),
("const r=route(o),G=100;r.forEach((q,i)=>{q.g=q.maak();const kant=i%2?1:-1;","const r=route(o,opt),G=100,om=random()<.5?1:-1;const zet=(q,i)=>{q.g=q.maak();const kant=(i%2?1:-1)*om;"),
("q.g.rotation.x+=.12;sc.add(q.g)});","q.g.rotation.x+=.12;sc.add(q.g)};r.forEach((q,i)=>{if(q.keus)q.keus.forEach(k=>zet(k,i));else zet(q,i)});"),
("st={o,r,sc,","st={o,r,opt,nieuw:[],sc,"),
# tempo en splitsing
("const oud=s.s;s.s=max(0,min(L,s.s+s.v*dt));","const oud=s.s;let grens=L;const sp=s.r.findIndex(q=>q.keus);if(sp>0)grens=min(L,sp-1);s.s=max(0,min(grens,s.s+s.v*dt));if(grens<L&&s.s>=grens-.002&&(s.rijdt||s.doel!=null)){s.s=grens;s.v=0;s.doel=null;s.rijdt=false;s.wp=grens;navigator.vibrate?.(25);knoppen()}"),
("want=(.085+.30*min(1,(af/.28)**1.5))*s.snel","want=(.085+.30*min(1,(af/.28)**1.5))*s.snel*(stem&&af<.3&&self.speechSynthesis?.speaking?.12:1)"),
("for(const k of s.r){k.g.visible","for(const k of s.r){if(k.keus){k.keus[0].g.visible=k.keus[1].g.visible=false;continue}k.g.visible"),
("k.g.draai.rotation[k.n==='Buiten de Melkweg'?'y':'y']+=dt*.06","k.g.draai.rotation.y+=dt*.06*(k.g.toer||1)"),
("if(k.n==='Voyager 1')","if(k.id==='o:voyager')"),
("if(wp!==s.wp){s.wp=wp;knoppen()}","if(wp!==s.wp){s.wp=wp;gezien();knoppen()}"),
("function knoppen(){const s=st;if(!s)return;const q=s.wp>=0?s.r[s.wp]:null,L=s.r.length-1,er=s.s>=L-.01;",
"""// wat je tegenkomt, komt in je logboek
function gezien(){const s=st,q=s.r[s.wp];if(!q||q.keus||s.sleept||q.gehad)return;q.gehad=true;const id=q.id||(q.o&&'w:'+q.o.id);if(id&&Avond.zie(id)){q.nieuw=true;s.nieuw.push(q.n);navigator.vibrate?.([20,40,20])}if(q.eind)Avond.aangekomen(s.o,s.opt);if(stem)App.spreekUit([q.n+'.',q.t])}
let stem=false;$('rstem').onclick=()=>{stem=!stem;if(stem&&!App.stem()){stem=false;$('rkaart').innerHTML='<p>Je telefoon heeft geen Nederlandse stem.</p>';return}$('rstem').setAttribute('aria-pressed',stem);$('rstem').textContent=stem?'Stem aan':'Stem uit';if(!stem)speechSynthesis.cancel();else{const q=st?.r[st.wp];if(q&&!q.keus)App.spreekUit([q.n+'.',q.t])}};
function knoppen(){const s=st;if(!s)return;const q=s.wp>=0?s.r[s.wp]:null,L=s.r.length-1,er=s.s>=L-.01,vk=s.r[s.wp+1]?.keus;
 if(vk&&!s.rijdt&&q){$('rkaart').innerHTML=`<b>${q.n}</b><p>${q.t}</p><p class="weg">De weg splitst zich. Waar ga je heen?</p>`;$('rknop').innerHTML=vk.map((k,i)=>`<button class="keus" data-k="keus${i}">${k.h}</button>`).join('');return}"""),
("$('rkaart').innerHTML=q?`<b>${q.n}</b><p>${q.t}</p>`:","$('rkaart').innerHTML=q?`${q.nieuw?`<i class=\"nw\">${q.z?'Zeldzaam':'Nieuw'} in je logboek</i>`:''}<b>${q.n}</b><p>${q.t}</p>${er&&q.eind?`<p class=\"weg\">${Avond.slot(s)}</p>`:''}`:"),
("Onderweg naar ${s.r[min(L,Math.floor(s.s)+1)].n}","${(k=>k.keus||k.id?'Er komt iets aan…':'Onderweg naar '+k.n)(s.r[min(L,Math.floor(s.s)+1)])}"),
("if(!k||!s)return;const bij=round(s.s);","if(!k||!s)return;const bij=round(s.s);if(k.startsWith('keus')){const i=s.r.findIndex(q=>q.keus),a=s.r[i].keus,g=a[+k[4]],n=a[1-k[4]];delete g.keus;delete n.keus;s.r[i]=g;s.sc.remove(n.g);s.rijdt=true;s.doel=null;s.wp=-2;s.ya2=s.pi2=0;knoppen();return}if(k==='anders'){const o=s.o;dicht();$('reis').hidden=false;open(o,App);return}"),
("""'<button class="leeg" data-k="opnieuw">Opnieuw</button>'""","""'<button class="leeg" data-k="anders">Andere route</button>'"""),
("if(k==='opnieuw'){s.s=0;s.rijdt=true;s.ya2=s.pi2=0;s.d0=null;s.wp=-2;knoppen()}",""),
("st.s=+e.target.value;","{const sp=st.r.findIndex(q=>q.keus);st.s=sp>0?min(sp-1,+e.target.value):+e.target.value}"),
("function dicht(){cancelAnimationFrame(raf);","function dicht(){cancelAnimationFrame(raf);try{speechSynthesis.cancel()}catch{}"),
("route:(o,a)=>{App=a;return route(o)}","route:(o,a,opt)=>{App=a;return route(o,opt)}"))
