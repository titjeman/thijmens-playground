def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:90],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
t=open('veld.js').read();t=t.replace("hypot(s.x,s.z)/(rijdt","ver_()/(rijdt").replace("hypot(v.x,v.z)","ver_()");open('veld.js','w').write(t)
s('veld.js',
("if(hypot(nx,nz)>136)vrij=false;","if(s.tun?abs(nx-2000-bocht(nz))>1.5||nz<1.5||nz>57:hypot(nx,nz)>136)vrij=false;"),
("function speel(dt,n,dicht){const s=v,e=s.e;if(!e)return;","function speel(dt,n,dicht){const s=v,e=s.e;if(!e||s.tun)return;"),
("if(s.stilte>0)l.length=0;","if(s.stilte>0||s.tun)l.length=0;if(s.tun)zz.length=0;"),
("q==='wagen'?'Instappen':","q==='wagen'?'Instappen':q.s==='uit'?'Klim omhoog':"),
("if(q==='wagen'){s.rijdt","if(q.s==='uit'){tunnelUit();return}if(q==='wagen'){s.rijdt"),
("for(const f of[2,3.2,4.6,6])","if(s.tun)d=3.6;else for(const f of[2,3.2,4.6,6])"),
("// ---- maanwagen\n","""// ---- de lavatunnel: zestig meter donker met alleen je lamp
const bocht=z=>sin(z*.09)*4.2,ver_=()=>v.tun?hypot(v.tun.x,v.tun.z)+v.z:hypot(v.x,v.z);
function tunnelIn(q){const s=v;if(s.rijdt)uitstap();const w=$('vvlam');w.style.background='#000';w.style.transition='opacity .5s';w.style.opacity=1;s.stil_=1;setTimeout(()=>{if(v!==s)return;
 const g=new T.Group(),len=62,geo=new T.CylinderGeometry(3.1,3.1,len,26,90,true);geo.rotateX(PI/2);geo.translate(0,0,len/2-1);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=atan2(y,x),f=1+.16*(fb(cos(a)*1.7+z*.35,sin(a)*1.7+z*.28,3)-.45)*2;p.setXYZ(i,2000+x*f+bocht(z),max(-61.1+.12*fb(x,z,2),-60+1.35+y*f),z)}geo.computeVertexNormals();g.add(new T.Mesh(geo,mt(0x4a403a,{roughness:.82,side:T.BackSide})));
 for(const z of[-.6,60.4]){const m=new T.Mesh(new T.CircleGeometry(4.2,24),z<0?kl(0x10161a):mt(0x2c2622,{side:2}));m.position.set(2000+bocht(z),-58.7,z);if(z>0)m.rotation.y=PI;g.add(m)}const sch=b.gloed(0xbfd4e4,6);sch.position.set(2000,-57.2,.2);g.add(sch);
 const dk=[],soort=s.p.wereld==='Moon'?'titaan':'silicium',zet=(z,x,k,n,ms_)=>{const h=brok(k,n>3?5:2,z+3);h.position.set(2000+bocht(z)+x,-61,z);h.scale.setScalar(ms_);h.traverse(o=>{if(o.material)o.material.emissiveIntensity=.5});g.add(h);dk.push({s:'stof',k,n,x:2000+bocht(z)+x,z,g:h,kg:n})};zet(15,1.3,'ijzer',2,1);zet(29,-1.3,'ijs',4,1.1);zet(43,1.2,'ijzer',3,1);zet(54,-.4,soort,soort==='titaan'?4:7,1.5);dk.push({s:'uit',x:2000,z:1,g:new T.Group()});const li=new T.PointLight(s.p.wereld==='Moon'?0x5fd0b4:0xb98cff,14,12);li.position.set(2000+bocht(54),-59,54);g.add(li);
 for(let i=0;i<46;i++){const z=3+random()*54,x=(random()<.5?-1:1)*(1.9+random()*.5),r=kei(.16+random()**2*.6,0x3a322d,i);r.position.set(2000+bocht(z)+x,-61,z);g.add(r)}
 const la=new T.SpotLight(0xfff1d8,95,32,.52,.55,1.5);la.position.set(0,1.75,.2);la.target.position.set(0,.7,8);s.ik.add(la,la.target);s.S.add(g);
 const li2=s.S.children.filter(o=>o.isHemisphereLight||o.isDirectionalLight).map(o=>[o,o.intensity]);s.tun={x:s.x,z:s.z,H:s.H,dk:s.dk,blok:s.blok,li2,g,la,hemel:s.hemel,yaw:s.yaw};li2.forEach(([o,n])=>o.intensity=o.isHemisphereLight?.09:0);s.hemel.visible=false;s.fog_=s.S.fog;s.S.fog=new T.Fog(0x050403,6,34);s.H=()=>-61;s.dk=dk;s.blok=[];s.x=2000;s.z=2.6;s.y=-61;s.op=true;s.vy=0;s.yaw=s.draai=.2;s.bij=null;knop();w.style.opacity=0;App_tekst('Je lamp springt aan. Het is hier doodstil en overal even koud.');s.wk.push('een lavatunnel');setTimeout(()=>{w.style.background='';w.style.transition=''},600)},560)}
function tunnelUit(){const s=v,t=s?.tun;if(!t)return;s.S.remove(t.g);s.ik.remove(t.la,t.la.target);t.li2.forEach(([o,n])=>o.intensity=n);s.hemel.visible=true;s.S.fog=s.fog_;Object.assign(s,{H:t.H,dk:t.dk,blok:t.blok,x:t.x,z:t.z,yaw:t.yaw,draai:t.yaw,tun:null,bij:null});s.y=s.H(s.x,s.z);s.op=true;knop();App_tekst('Weer boven. Wat is het hier licht.')}
// ---- maanwagen
"""),
("{w:'r',op:['Moon','Mars'],n:'Een gat in de grond'","{w:'r',op:['Moon','Mars'],tunnel:1,n:'Een gat in de grond'"),
("a:['Klim naar beneden',20,.65,","a:['Klim naar beneden',6,1,"),
("kaart(k.n,k.t,[[la,()=>{","kaart(k.n,k.t,[[la,()=>{if(k.tunnel){q.weg=true;s.o2-=o/100;tunnelIn(q);return}"),
("`${o}% zuurstof, kans ${round(ka*100)}%`","k.tunnel?'Zestig meter diep, en ook weer terug':`${o}% zuurstof, kans ${round(ka*100)}%`"),
("const r=max(11,(sc.zongr||.005)*640*(p.scene?1.6:1))","const r=max(11,(sc.zongr||.005)*640*(p.k==='rood'?3.4:p.scene?1.6:1))"),
("...(p.k==='puin'?","...(p.k==='rood'?{ga:[.05,.035,.035],gb:[.2,.11,.085]}:{}),...(p.k==='puin'?"))
s('basis.js',("leven(zet);sc.add(groep)}","const nn=Smid.s.spoor||0;for(let i=0;i<nn;i++){const a=.75+i*.13,r=b.T,q=new r.Group();q.add(mesh(new r.BoxGeometry(.4,.26,.28),mat(0xe07a4a),0,.14),mesh(new r.SphereGeometry(.05,8,6),licht(0xffc46a),.12,.31,0));q.position.set(sin(a)*4.6,h0(sin(a)*4.6,cos(a)*4.6),cos(a)*4.6);q.rotation.y=a;q.naam='';groep.add(q)}leven(zet);sc.add(groep)}"))
