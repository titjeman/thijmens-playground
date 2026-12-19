def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:90],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
s('veld.js',
("const aantal=8+","const aantal=5+"),("hypot(q.x-x,q.z-z)>9)","hypot(q.x-x,q.z-z)>(t<22?18:9))"),
("n=2+floor(random()*2+ver*4)","n=3+floor(random()*2+ver*3)"),
("*(bijL?.15:rijdt?.75:j>.9?1.55:j>.08?.8:.5)","*(bijL?.15:rijdt?1.1:j>.9?1.55:j>.08?.55:.4)"),
("(j>.08?14*j:0)","(j>.08?(s.accu>0?14:2.6)*j:0)"),
("if(s.wagen){const w=s.wagen;if(rijdt){","if(s.wagen){const w=s.wagen;s.accu??=1;if(rijdt&&!dicht){if(sn>1)s.accu=max(0,s.accu-dt/60);const tx=`Stap uit ${round(s.accu*100)}%`;if($('vspring').textContent!==tx)$('vspring').textContent=tx;if(!s.accu&&!s.aw){s.aw=1;App_tekst('De accu is leeg. Je kruipt verder, of je loopt. Bij de lander laadt hij op.')}}if(hypot(w.x,w.z)<12&&s.accu<1){s.accu=min(1,s.accu+dt/6);s.aw=0}if(rijdt){"),
("if(!s.geen)pak(win2);","if(!s.geen)pak(win2);const ad=s.dk.find(q=>q.ader&&!q.weg);if(ad&&!ad.zicht){ad.zicht=true;baken(ad);setTimeout(()=>v===s&&App_tekst('Vanaf hier zie je in de verte een grote ader glinsteren.'),900)}"),
("`${o2}% zuurstof, veilig`","`${o2}% zuurstof, veilig. Je kijkt ook goed rond`"),
(".concat(z.filter(({q})=>q.s!=='noor').slice(0,s.stilte>0?0:1))",".concat(z.filter(({q})=>q.s!=='noor').filter((o,i)=>!i||o.q.ader))"),
("if(s.stilte>0||s.tun)l.length=0;","if(s.e?.let&&s.e.k<13&&s.e.dek)l.push({id:'D',x:s.e.dek[0],z:s.e.dek[1],y:s.H(s.e.dek[0],s.e.dek[1])+3,c:'#7fe0c4',t:'Dekking'});if(s.stilte>0||s.tun)l.length=0;"),
("if(e.let){const bij=","if(e.let){e.dek=s.blok.filter(q=>q[2]>.9).concat([[0,0,5]]).sort((a,c)=>hypot(a[0]-s.x,a[1]-s.z)-hypot(c[0]-s.x,c[1]-s.z))[0];const bij="),
("e.k<9?.06+.1*abs(sin(e.k*3))*e.k/9:max(0,.85-(e.k-9)*.5)","e.k<13?.05+.11*abs(sin(e.k*3))*e.k/13:max(0,.85-(e.k-13)*.5)"),
("hidden=e.k>9;","hidden=e.k>13;"),("Math.ceil(9-e.k)","Math.ceil(13-e.k)",2),("if(e.k>=9&&!e.af)","if(e.k>=13&&!e.af)"),("if(e.k>11){","if(e.k>15){"),
("color:0xe0a884,transparent:true,opacity:.26","color:0xc98a62,transparent:true,opacity:.6"),
("pt.frustumCulled=false;s.S.add(pt);const a=random()","pt.frustumCulled=false;const voet=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshBasicMaterial({color:0x1c0d07,map:b.gloedT(),transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));voet.rotation.x=-PI/2;s.S.add(pt,voet);const a=random()"),
("pt,ar,m:0,n:0}","pt,voet,ar,m:0,n:0}"),
("const y=s.H(q.x,q.z);for(let i=0;i<q.ar.length;i+=3){const u","const y=s.H(q.x,q.z);q.voet.position.set(q.x,y+.25,q.z);for(let i=0;i<q.ar.length;i+=3){const u"),
("const kr=kring(2.6,0xff5a1f,.5);","const kr=new T.Group(),rd=new T.Mesh(new T.RingGeometry(2.25,2.7,48),new T.MeshBasicMaterial({color:0xffa040,transparent:true,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4})),gi=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshBasicMaterial({color:0xff4a10,map:b.gloedT(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));rd.rotation.x=gi.rotation.x=-PI/2;kr.add(rd,gi);"),
("q.kr.material.opacity=.3+.35*abs(sin(q.t*7));","const pu=.5+.5*abs(sin(q.t*(4+q.t*2)));q.kr.children.forEach(m=>m.material.opacity=pu);"),
("s.bolm?.scale.setScalar(1+s.op_*.7)","s.bolm?.scale.setScalar(1+s.op_*.7);s.bolm?.traverse(o=>{const m=o.material;if(m?.map&&m.emissive){m.emissiveMap??=m.map;m.emissive.set(0xffffff);m.emissiveIntensity=s.op_*.42;m.needsUpdate=!o.kl;o.kl=1}})"),
("$('vsub').hidden=true;","$('vsub').hidden=$('vmeld').hidden=true;"))
t=open('index.html').read()
import re
r=re.search(r'<button class="leeg" id="metreis">.*?</button>',t).group(0);m=re.search(r'<button class="[a-z]+" id="metbasis">.*?</button>',t).group(0)
t=t.replace(m,'').replace(r,m+r).replace('?v=15','?v=16');open('index.html','w').write(t)
t=open('sw.js').read();n=re.search(r'sterren-(\d+)',t);t=t.replace(n.group(0),'sterren-%d'%(int(n.group(1))+1));open('sw.js','w').write(t)
