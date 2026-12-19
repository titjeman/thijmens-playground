def s(f,*p):
    t=open(f).read()
    for a,b,*n in p:
        assert t.count(a)==(n[0] if n else 1),(f,a[:100],t.count(a)); t=t.replace(a,b)
    open(f,'w').write(t)
s('veld.js',
("if(r>128)y+=(r-128)**1.35*.16;return y","if(r>122)y+=min(9,(r-122)*.3)*(.5+ru(x*.05,z*.05));return y"),
("new T.PlaneGeometry(330,330,n,n)","new T.PlaneGeometry(400,400,n,n)"),("const n=min(220,180)","const n=200"),
("x:0,z:5.4,y:0,","x:1.6,z:-11,y:0,"),("v.y=H(0,5.4);v.yaw=0;v.draai=0;","v.y=H(1.6,-11);v.yaw=.12;v.draai=.12;"),
("const la=lander();","""// wat deze wereld een eigen gezicht geeft
 {const soort=p.k,n=soort==='ijs'?70:soort==='puin'?26:p.o?60:30,o=new T.Object3D,gm=soort==='ijs'?new T.ConeGeometry(.5,4,5):p.o&&soort!=='puin'?new T.CylinderGeometry(.62,.7,4,6):kei(1.6,0xffffff,5).geometry,ma=soort==='ijs'?mt(0xd4ecf7,{roughness:.12,metalness:.05,emissive:0x2a5a78,emissiveIntensity:.25,flatShading:true}):p.o&&soort!=='puin'?mt(0x2c2a2e,{roughness:.42,flatShading:true}):mt(grond,{roughness:1}),m=new T.InstancedMesh(gm,ma,n);v.blok=[];for(let i=0,gx=0,gz=0;i<n;i++){if(i%9===0){const r=24+sqrt(random())*95,a=random()*2*PI;gx=cos(a)*r;gz=sin(a)*r}const sp=soort==='ijs'?9:p.o?5.5:14,x=gx+(random()-.5)*sp,z=gz+(random()-.5)*sp,h=(.35+random()**2*1.7)*(p.o?1.2:1),br=.6+random()*(soort==='puin'?1.8:.9);o.position.set(x,H(x,z)+(soort==='ijs'||p.o?h*1.3:br*.35),z);o.scale.set(br,soort==='ijs'||p.o?h:br*(.7+random()*.6),br);o.rotation.set((random()-.5)*(p.o?.12:.5),random()*6,(random()-.5)*(p.o?.12:.5));o.updateMatrix();m.setMatrixAt(i,o.matrix);v.blok.push([x,z,br*(soort==='ijs'?.6:p.o?.8:1.5)+.35])}m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)}
 const la=lander();"""),
("const st=s.H(nx,nz)-s.H(s.x,s.z);","for(const[bx,bz,br]of s.blok)if(hypot(bx-nx,bz-nz)<br&&hypot(bx-nx,bz-nz)<hypot(bx-s.x,bz-s.z)){vrij=false;break}const st=s.H(nx,nz)-s.H(s.x,s.z);"),
("if(dk.every(q=>hypot(q.x-x,q.z-z)>9))return[x,z]","if(dk.every(q=>hypot(q.x-x,q.z-z)>9)&&v.blok.every(q=>hypot(q[0]-x,q[1]-z)>3))return[x,z]"),
("$('vmeld').textContent=t;$('vmeld').hidden=false;","$('vmeld').textContent=t;$('vmeld').hidden=false;"))
t=open('basis.js').read().replace("classList.toggle('stip'","classList.toggle('punt'");open('basis.js','w').write(t)
t=open('app.js').read().replace("classList.toggle('stip'","classList.toggle('punt'");open('app.js','w').write(t)
t=open('index.html').read().replace("#btab .stip","#btab .punt").replace("#basisknop.stip","#basisknop.punt").replace("#binh article button{width:100%;margin-top:12px}","#binh article button{width:100%;margin-top:12px}#binh article .leeg{background:#07161a90}");open('index.html','w').write(t)
