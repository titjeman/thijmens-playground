D='/home/claude/app/'
def doe(f,l):
    s=open(D+f).read()
    for a,b in l:
        assert a in s,f+' MIST: '+a[:110]
        s=s.replace(a,b,1)
    open(D+f,'w').write(s)
s=open(D+'veld.js').read();i=s.index('function astronaut(){');j=s.index('function lander(){');s=s[:i]+"const astronaut=gr=>Reiziger.maak(T,{schild:Smid.lvl('schild'),ruim:Smid.lvl('ruim'),motor:Smid.lvl('motor')},gr);\n"+s[j:];open(D+'veld.js','w').write(s)
doe('veld.js',[
("const la=lander();la.position.set(0,H(0,0),0);S.add(la);const ik=astronaut();","const la=lander();la.position.set(0,H(0,0),0);S.add(la);const ik=astronaut(grond);"),
("ik.lf.rotation.x=(loopt?","Reiziger.buig(ik,zw,lucht,s.buk||0);ik.lf.rotation.x=(loopt?"),
("ik.arm[0].rotation.z=-.16;ik.arm[1].rotation.z=.16","ik.arm[0].rotation.z=-.13;ik.arm[1].rotation.z=.13"),
("ik.been.forEach(q=>q.rotation.x=-1.4)","ik.been.forEach(q=>{q.rotation.x=-1.45;q.on.rotation.x=1.3})"),
# kleinere, echte details op de grond
("m.material.bumpMap=t;m.material.bumpScale=2.2}","m.material.bumpMap=t;m.material.bumpScale=2.2;const c3=document.createElement('canvas');c3.width=c3.height=512;const y3=c3.getContext('2d'),im=y3.createImageData(512,512);for(let i=0;i<512*512;i++){const X=i%512,Z=i>>9,w=(a,f)=>{const u=X/512*f,q=Z/512*f,i0=floor(u),k0=floor(q),fx=gl(u-i0),fz=gl(q-k0),h=(p,r)=>hs((p%f)+a,(r%f)+a);return(h(i0,k0)*(1-fx)+h(i0+1,k0)*fx)*(1-fz)+(h(i0,k0+1)*(1-fx)+h(i0+1,k0+1)*fx)*fz},q=.66+.2*w(1,12)+.17*w(5,48)+.16*w(9,170)-(hs(X,Z)<.035?.22:0),g=min(255,q*235);im.data.set([g,g,g,255],i*4)}y3.putImageData(im,0,0);const t3=new T.CanvasTexture(c3);t3.colorSpace=T.SRGBColorSpace;t3.wrapS=t3.wrapT=T.RepeatWrapping;t3.repeat.set(46,46);t3.anisotropy=8;m.material.map=t3;m.material.color.setScalar(1.32)}"),
(" // wat deze wereld een eigen gezicht geeft"," // gruis: honderden kleine steentjes rond de plekken waar je loopt\n {const n=1500,m=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),mt(0xffffff,{roughness:1,flatShading:true}),n),o=new T.Object3D,A=new T.Color(grond);for(let i=0;i<n;i++){const r=3+sqrt(random())*78,a=random()*2*PI,s=.02+random()**3*.13,x=cos(a)*r,z=sin(a)*r;o.position.set(x,H(x,z)+s*.2,z);o.scale.set(s*(.8+random()*.7),s*(.5+random()*.4),s);o.rotation.set(random()*6,random()*6,0);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,A.clone().multiplyScalar(.6+random()*.75))}m.receiveShadow=true;m.castShadow=true;S.add(m)}\n // wat deze wereld een eigen gezicht geeft"),
("{const soort=p.k,n=soort==='ijs'?70","{const soort=B==='Titan'||B==='Pluto'&&false?'rots':p.k,n=soort==='ijs'?70"),
# vondsten groter
("(.82+min(10,n)*.075)","(1.12+min(10,n)*.09)"),
# labels nooit buiten beeld
("e.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;","const hb=(e.hb=e.tx===e.textContent?e.hb:(e.tx=e.textContent,e.offsetWidth/2))||60;x=max(hb+10,min(W-hb-10,x));e.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;"),
("e.className=rand?x<W/2?'li':'re':'';","e.className=rand?x<W/2?'li':'re':'';if(i>2&&lig&&rand)e.style.display='none';"),
(",'vondst')}else App_tekst",",'vnd')}else App_tekst"),
("${eg?eg[1]:p.w}","${eg?eg[1]:Basis.REDEN[p.wereld]||Basis.REDEN[p.bron]||p.w}"),
])
doe('basis.js',[("return{open,dicht,","return{REDEN,open,dicht,"),("q.setAttribute('aria-pressed',q.dataset.t===tab)}","q.setAttribute('aria-pressed',q.dataset.t===tab);if(q.dataset.t===tab)q.parentElement.scrollLeft=q.offsetLeft-120}")])
s=open(D+'index.html').read()
s=s.replace('>Verzameling</button>','>Vondsten</button>').replace('#vpijl .li{margin-left:34px}#vpijl .re{margin-left:-34px}','').replace('background:#0c1f23f7;border-radius:24px;padding:20px;z-index:4}#vkaart h3','background:#0c1f23;border-radius:24px;padding:20px;z-index:4}#vkaart h3').replace('margin:auto;background:#0c1f23f7;border-radius:24px;padding:16px 18px','margin:auto;background:#0c1f23;border-radius:24px;padding:16px 18px').replace('<script src="veld.js','<script src="reiziger.js?v=17"></script><script src="veld.js')
s=s.replace('</style>\n<div id="nacht"','#veld:has(#vkaart:not([hidden])) #vpijl,#veld:has(#vzak:not([hidden])) #vpijl,#veld:has(#vkaart:not([hidden])) #vmeld,#veld:has(#vuit:not([hidden])) #vpijl,#veld:has(#vuit:not([hidden])) #vmeld,#veld:has(#vuit:not([hidden])) #vhud{visibility:hidden}\n</style>\n<div id="nacht"',1)
open(D+'index.html','w').write(s)
s=open(D+'sw.js').read();s=s.replace("'wezens.js',","'wezens.js','reiziger.js',");open(D+'sw.js','w').write(s)
# lava ligt in een kom, met losse brokken als rand
doe('decor.js',[
("const r = 4.5 + random() * 5, [x, y] = vrij(26 + i * 16, 40 + i * 20, r), q = lavavlak(r, i * 9), hg = s.H(x, y); q.position.set(x, hg + .5, y); S.add(q);",
 "const r = 4.5 + random() * 5; let best = null; for (let k = 0; k < 26; k++) { const [x, y] = vrij(24 + i * 16, 42 + i * 20, r); let lo = 99, hi = -99; for (let a = 0; a < 6.3; a += .5) { const h = s.H(x + cos(a) * r, y + sin(a) * r); lo = min(lo, h); hi = max(hi, h); } if (!best || hi - lo < best[2]) best = [x, y, hi - lo, hi]; } const [x, y, , top] = best, hg = top - .42, q = lavavlak(r, i * 9); q.position.set(x, hg + .5, y); S.add(q);"),
("const ra = new T.Mesh(new T.TorusGeometry(r, .9, 8, 60), new T.MeshStandardMaterial({color: 0x17100d, roughness: .95})); ra.rotation.x = PI / 2; ra.position.set(x, hg + .25, y); ra.receiveShadow = true; S.add(ra);",
 "const nb = 110, ra = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({color: 0x1d1511, roughness: .95, flatShading: true}), nb), ob = new T.Object3D(); for (let k = 0; k < nb; k++) { const a = k / nb * 2 * PI, u = r * (.97 + random() * .16), sz = .25 + random() ** 2 * .75, X = x + cos(a) * u, Y = y + sin(a) * u; ob.position.set(X, min(hg + .5, s.H(X, Y)) + (random() - .25) * .3, Y); ob.scale.set(sz * 1.3, sz * .8, sz); ob.rotation.set(random() * 6, random() * 6, 0); ob.updateMatrix(); ra.setMatrixAt(k, ob.matrix); } ra.castShadow = ra.receiveShadow = true; S.add(ra);"),
("color: 0x1a0f07, roughness: .06, metalness: .35","color: 0x2a1708, roughness: .04, metalness: .6"),
])
# zeilvlies: een rond, lichtgevend vel met nerven
s=open(D+'wezens.js').read();i=s.index('function zeilvlies(i){') if 'function zeilvlies(i){' in s else s.index('function zeilvlies(i) {');j=s.index('// ---- in de landing zetten')
s=s[:i]+"""let vliesT = null;
function zeilvlies(i) { const g = new T.Group(), n = new T.CircleGeometry(2.6, 56, 0, 2 * PI), r = new T.RingGeometry(.02, 2.6, 56, 14), P = r.attributes.position; for (let k = 0; k < P.count; k++) { const x = P.getX(k), y = P.getY(k), l = hypot(x, y); P.setXYZ(k, x * 1.35, y, -l * l * .13); } n.dispose();
  vliesT ??= (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), gr = x.createRadialGradient(256, 256, 10, 256, 256, 256); gr.addColorStop(0, '#fff2d8f0'); gr.addColorStop(.25, '#ff9a4a90'); gr.addColorStop(.8, '#ffb87050'); gr.addColorStop(.95, '#ffe0b0e0'); gr.addColorStop(1, '#ffe0b000'); x.fillStyle = gr; x.fillRect(0, 0, 512, 512); x.lineCap = 'round'; for (let a = 0; a < 26; a++) { let h = a / 26 * 2 * PI, X = 256, Y = 256; x.strokeStyle = '#fff0d0b0'; x.lineWidth = 3.2; for (let k = 0; k < 16; k++) { x.beginPath(); x.moveTo(X, Y); h += (random() - .5) * .22; X += cos(h) * 15.5; Y += sin(h) * 15.5; x.lineTo(X, Y); x.lineWidth *= .9; x.stroke(); } } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
  const q = new T.Mesh(r, new T.MeshStandardMaterial({map: vliesT, transparent: true, side: T.DoubleSide, roughness: .2, emissiveMap: vliesT, emissive: 0xffb070, emissiveIntensity: .55, depthWrite: false, fog: true})); g.add(q); g.p0 = P.array.slice(); g.q = q; for (let j = 0; j < 9; j++) { const pt = []; for (let k = 0; k < 7; k++) pt.push(new T.Vector3((j - 4) * .34 + sin(k + j) * .12, -k * .5, -.2 + cos(k * 1.3 + j) * .15)); g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt), 20, .016, 5), new T.MeshStandardMaterial({color: 0xffd8a8, emissive: 0xff9a50, emissiveIntensity: .4, transparent: true, opacity: .7}))); } g.f = i * 2.1; return g; }

"""+s[j:]
s=s.replace("P.setZ(j, .22 * sin(g.p0[j * 3] * 2 + t * 14) * (g.p0[j * 3 + 1] + 1))","{ const a = g.p0[j * 3], c = g.p0[j * 3 + 1]; P.setZ(j, g.p0[j * 3 + 2] * (1 + .5 * sin(t * 16)) + .1 * sin(a * 3 + c * 2 + t * 20) * hypot(a, c) / 2); }")
open(D+'wezens.js','w').write(s)
s=open(D+'metingen.js').read();s=s.replace("q.scale.setScalar(1.6)","q.scale.setScalar(2.3)");open(D+'metingen.js','w').write(s)
