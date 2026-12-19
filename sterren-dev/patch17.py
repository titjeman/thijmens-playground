def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:100],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
s('smid.js',("return{DOE,","return{bewaar,DOE,"))
s('veld.js',
(" // voetsporen, stof en scangolf",""" if(Spoor.past(p)){const[x,z]=plek(46,78),g=new T.Group(),k=ms(new T.BoxGeometry(.62,.36,.42),mt(0xe07a4a),0,.3),led=ms(new T.SphereGeometry(.07,12,10),kl(0xff5a3a),.2,.55,0,false);g.add(k,ms(new T.CylinderGeometry(.02,.02,1.1,6),mt(0xd5d8da),-.22,.95),led,ms(new T.CylinderGeometry(.13,.13,.04,18),mt(0x22262a),-.02,.3,.22));g.children[3].rotation.x=PI/2;g.rotation.y=random()*6;g.position.set(x,H(x,z),z);S.add(g);dk.push({s:'noor',x,z,g,led});v.noor=dk.at(-1)}
 // voetsporen, stof en scangolf"""),
("if(s.knal?.draai)","if(s.noor&&!s.noor.weg){const q=s.noor,d=hypot(q.x-s.x,q.z-s.z);q.led.visible=n%900<420;s.piep=(s.piep||0)-dt;if(s.piep<0&&d<70){s.piep=max(.45,d/24);Klank.piep(max(.03,.34*(1-d/70)))}}if(s.knal?.draai)"),
("q.s==='stof'?Smid.STOF[q.k].k:q.s==='keus'?'#ffd27a':'#ffffff',g=new T.Cyl","q.s==='stof'?Smid.STOF[q.k].k:q.s==='keus'?'#ffd27a':q.s==='noor'?'#ff7561':'#ffffff',g=new T.Cyl"),
("c:q.s==='stof'?Smid.STOF[q.k].k:q.s==='keus'?'#ffd27a':'#fff',t:q.s==='stof'?Smid.STOF[q.k].n:","c:q.s==='stof'?Smid.STOF[q.k].k:q.s==='keus'?'#ffd27a':q.s==='noor'?'#ff7561':'#fff',t:q.s==='noor'?'Signaal':q.s==='stof'?Smid.STOF[q.k].n:"),
("q.s==='keus'?'Onderzoeken':'Bekijken'}","q.s==='keus'?'Onderzoeken':q.s==='noor'?'Afspelen':'Bekijken'}"),
(" if(q.s==='plaats'){"," if(q.s==='noor'){const r=Spoor.vind();q.weg=true;q.led.visible=false;s.wk.push(`opname ${r.i+1} van Noor`);Klank.klaar();if(App.stem())App.spreekUit([r.t]);kaart(`Opname ${r.i+1}`,`${r.t}${r.h?`<br><i class=\"nw\">${r.h}</i>`:''}`,[[r.einde?'Omhoog kijken':'Verder lopen',()=>{speechSynthesis?.cancel?.();if(r.einde)s.pit=-.1}]]);return}\n if(q.s==='plaats'){"))
s('klank.js',("stap:v=>","piep:v=>noot(1180,0,.13,v),stap:v=>"))
s('basis.js',
("</button></article>`:''}<article><h3>Nieuwe reis","</button></article>`:''}${Spoor.kaart()}<article><h3>Nieuwe reis"),
("if(q.l!=null)ga(wl[+q.l]);","if(q.l!=null)ga(wl[+q.l]);if(q.sp){const i=Spoor.doel(),p=Smid.bekend().find(Spoor.past);if(p)ga(p);else App.terug(()=>{App.reis(App.obj[i]);App.meld('Vlieg erheen en land daar.')})}"))
t=open('index.html').read();a='<script src="veld.js';t=t.replace(a,'<script src="spoor.js?v=14"></script>'+a).replace('?v=14','?v=15').replace("#binh article.af{","#binh article.spoor{background:#3a1d14}#binh details{margin-top:12px}#binh summary{min-height:44px;display:flex;align-items:center;color:#ffd27a;cursor:pointer;font-size:15px}#binh details div{padding:8px 0;border-top:1px solid #ffffff1a}#binh article.af{");open('index.html','w').write(t)
s('sw.js',("sterren-14","sterren-15"),("'veld.js',","'veld.js','spoor.js',"))
