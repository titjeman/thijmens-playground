// Alle gebouwen van de basis. Elk gebouw is een functie die zijn onderdelen aan groep g hangt.
// g.planten, g.gloei, g.draai en g.doek worden door basis.js bewogen.
const Gebouwen = (() => {
let b = null; const {min, max, sin, cos, PI, random, hypot} = Math;
const mat = (k, o = {}) => new b.T.MeshStandardMaterial({color: k, roughness: .6, ...o});
const mesh = (g, m, x = 0, y = 0, z = 0) => { const q = new b.T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; return q; };
const licht = k => new b.T.MeshBasicMaterial({color: k});
const glas = (k, o) => new b.T.MeshStandardMaterial({color: k, transparent: true, opacity: o, roughness: .08, metalness: .25, depthWrite: false, side: 2});
const doos = (g, w, h, d, m, x, y, z) => { const q = mesh(new b.T.BoxGeometry(w, h, d), m, x, y, z); g.add(q); return q; };
const buis = (g, r, h, m, x, y, z, r2 = r, n = 24) => { const q = mesh(new b.T.CylinderGeometry(r2, r, h, n), m, x, y, z); g.add(q); return q; };
// een zachte lichtplek, goedkoper dan een echte lamp
const schijn = (g, k, s, x, y, z) => { const q = b.gloed(k, s); q.position.set(x, y, z); g.add(q); return q; };
const G = {
koepel(g) {
  const T = b.T, wit = mat(0xe6e3dc, {roughness: .45}), grijs = mat(0x8c8f92, {metalness: .4}), or = mat(0xe07a4a);
  buis(g, 4.3, .35, mat(0x6f6d69, {roughness: .9}), 0, .18, 0, 4.1, 48); buis(g, 3.7, .75, wit, 0, .7, 0, 3.5, 48); const rand = mesh(new T.TorusGeometry(3.55, .07, 8, 60), or, 0, 1.05); rand.rotation.x = PI / 2; g.add(rand);
  for (let i = 0; i < 12; i++) { const a = i * PI / 6, q = mesh(new T.CircleGeometry(.17, 16), licht(0xffd79a), sin(a) * 3.64, .68, cos(a) * 3.64); q.rotation.y = a; g.add(q); }
  const k = mesh(new T.SphereGeometry(3.3, 48, 24, 0, 2 * PI, 0, PI / 2), glas(0xbfe0f4, .22), 0, 1.05); k.castShadow = false; g.add(k);
  for (let i = 0; i < 5; i++) { const r = mesh(new T.TorusGeometry(3.32, .055, 6, 44, PI), wit, 0, 1.05); r.rotation.y = i * PI / 5; g.add(r); } const r2 = mesh(new T.TorusGeometry(2.55, .05, 6, 48), wit, 0, 3.15); r2.rotation.x = PI / 2; g.add(r2);
  // binnen: tafel, bomen in bakken, warm licht
  buis(g, 1.15, .1, mat(0xa57a52), 0, 1.75, 0); buis(g, .16, .8, grijs, 0, 1.35, 0); for (let i = 0; i < 5; i++) { const a = i * 1.257; buis(g, .24, .42, or, sin(a) * 1.75, 1.28, cos(a) * 1.75, .26, 14); }
  for (const [x, z] of [[-2.2, -1.1], [2.1, -1.4], [.2, -2.5]]) { buis(g, .4, .4, wit, x, 1.25, z, .46, 14); buis(g, .06, .6, mat(0x6b4b34), x, 1.7, z, .05, 8); for (let i = 0; i < 4; i++) g.add(mesh(new T.IcosahedronGeometry(.34 + random() * .16, 1), mat([0x4f8f45, 0x6aa84f][i % 2], {flatShading: true}), x + (random() - .5) * .5, 2.1 + random() * .5, z + (random() - .5) * .5)); }
  schijn(g, 0xffca82, 6.5, 0, 2.3, 0); const l = new T.PointLight(0xffcf94, 34, 17); l.position.set(0, 2.5, 0); g.add(l);
  // luchtsluis
  const s = mesh(new T.CylinderGeometry(.95, .95, 2.3, 26), wit, 0, .95, 4.2); s.rotation.x = PI / 2; g.add(s); for (const z of [3.5, 4.3, 5.1]) { const q = mesh(new T.TorusGeometry(.97, .07, 8, 28), or, 0, .95, z); g.add(q); } g.add(mesh(new T.CircleGeometry(.62, 24), licht(0xffc46a), 0, .95, 5.37)); doos(g, 1.5, .12, 1, grijs, 0, .1, 5.8); schijn(g, 0xffb45a, 2.6, 0, 1, 5.5);
},
kas(g) {
  const T = b.T, wit = mat(0xe6e3dc, {roughness: .45}), or = mat(0xe07a4a), aarde = mat(0x4a3526, {roughness: 1}), L = 6.2, R = 2.1;
  doos(g, L + .5, .5, R * 2 + .5, wit, 0, .25, 0); doos(g, L + .56, .1, R * 2 + .56, or, 0, .42, 0);
  const boog = mesh(new T.CylinderGeometry(R, R, L, 36, 1, true, 0, PI), glas(0xcdf5dc, .2), 0, .5); boog.geometry.rotateZ(PI / 2); boog.geometry.rotateX(-PI / 2); boog.castShadow = false;
  // welke kant de halve buis op staat, regelen we met de hoogste punten
  boog.geometry.computeBoundingBox(); if (boog.geometry.boundingBox.min.y < -.5) boog.geometry.rotateX(PI); if (boog.geometry.boundingBox.max.y < R * .9) boog.geometry.rotateX(PI / 2); g.add(boog);
  for (let i = 0; i < 6; i++) { const q = mesh(new T.TorusGeometry(R, .055, 6, 30, PI), wit, -L / 2 + i * L / 5, .5); q.rotation.y = PI / 2; g.add(q); } doos(g, L, .07, .07, wit, 0, .5 + R, 0);
  for (const s of [-1, 1]) { const q = mesh(new T.CircleGeometry(R, 30, 0, PI), glas(0xcdf5dc, .16), s * L / 2, .5); q.rotation.y = PI / 2; g.add(q); }
  doos(g, .12, 1.3, .9, or, L / 2 + .05, 1.05, 0);
  // vier bedden. De planten groeien met de voortgang mee
  g.planten = new T.Group(); for (const z of [-1.25, -.42, .42, 1.25]) { doos(g, L - .7, .28, .55, aarde, 0, .62, z); for (let i = 0; i < 9; i++) { const p = new T.Group(), x = -2.5 + i * .62, soort = (i + (z > 0 ? 1 : 0)) % 3; for (let k = 0; k < 5; k++) { const bl = mesh(new T.SphereGeometry(.15, 8, 6), mat([0x4c9a3f, 0x77b84a, 0x3c7f4a][soort], {roughness: .7}), cos(k * 1.257) * .11, .16, sin(k * 1.257) * .11); bl.scale.set(.7, 1.5, .45); bl.rotation.set(sin(k * 1.257) * .7, -k * 1.257, -cos(k * 1.257) * .7); p.add(bl); } if (soort === 1) p.add(mesh(new T.SphereGeometry(.11, 10, 8), mat(0xe2503a, {roughness: .35}), .06, .3, .08)); p.position.set(x, .76, z); g.planten.add(p); } } g.add(g.planten);
  for (const x of [-1.6, 1.6]) { doos(g, 1.6, .06, .16, licht(0xf3c6ff), x, 2.2, 0); } const l = new T.PointLight(0xe0a8ff, 20, 9); l.position.set(0, 2, 0); g.add(l); schijn(g, 0xd9a0ff, 5, 0, 1.6, 0);
},
smelter(g) {
  const T = b.T, steen = mat(0x8a5a42, {roughness: .85}), st = mat(0x55595e, {metalness: .55, roughness: .4}), wit = mat(0xe6e3dc), donker = mat(0x2e2c2b);
  doos(g, 5.2, .35, 4.2, mat(0x6f6d69, {roughness: .95}), 0, .17, 0); doos(g, 3, 2.3, 2.8, steen, -.5, 1.45, -.2); const dak = mesh(new T.CylinderGeometry(.9, 2.15, 1, 4), st, -.5, 3.1, -.2); dak.rotation.y = PI / 4; dak.scale.z = .93; g.add(dak);
  for (let i = 0; i < 4; i++) doos(g, 3.08, .05, 2.88, mat(0x6d4532), -.5, .75 + i * .52, -.2);
  buis(g, .42, 2.6, st, -1.2, 4.1, -.7, .34); buis(g, .5, .2, mat(0xe07a4a), -1.2, 5.3, -.7); buis(g, .3, 1.9, st, .15, 4, -.8, .26);
  const mond = mesh(new T.CircleGeometry(.62, 28), licht(0xffa53a), -.5, 1.25, 1.22); g.add(mond); const rand = mesh(new T.TorusGeometry(.68, .12, 10, 30), st, -.5, 1.25, 1.21); g.add(rand); doos(g, 1.5, .18, .9, donker, -.5, .45, 1.6);
  g.mond = mond; g.gloed = schijn(g, 0xff7a1e, 4.6, -.5, 1.3, 1.5); const l = new T.PointLight(0xff7a22, 26, 10); l.position.set(-.5, 1.4, 2.6); g.add(l); g.gloei = l;
  // band met platen, stapel naast de deur
  doos(g, .9, .5, 2.6, st, 1.75, .6, .3); for (let i = 0; i < 4; i++) doos(g, .72, .07, .42, mat(0xc9d0d6, {metalness: .75, roughness: .25}), 1.75, .9, -.7 + i * .62); for (let i = 0; i < 5; i++) doos(g, .95, .09, .7, mat(0xb9c1c8, {metalness: .75, roughness: .28}), 1.9 + (i % 2) * .06, .42 + i * .1, 1.95); for (let i = 0; i < 9; i++) { const q = mesh(new T.IcosahedronGeometry(.2 + random() * .2, 1), mat(0x6b5a4c, {flatShading: true}), -2.3 + random() * .6, .45, 1.1 + random() * .9); g.add(q); }
},
silo(g) {
  const T = b.T, wit = mat(0xe6e3dc, {metalness: .25, roughness: .4}), or = mat(0xe07a4a), st = mat(0x55595e, {metalness: .5}); buis(g, 2.7, .3, mat(0x6f6d69, {roughness: .95}), 0, .15, 0, 2.6, 32);
  for (const [x, z, h] of [[-1, .2, 3.5], [1, -.3, 4.3]]) { buis(g, .98, h, wit, x, .3 + h / 2, z, .98, 30); g.add((q => (q.position.set(x, .3 + h, z), q))(mesh(new T.SphereGeometry(.98, 30, 12, 0, 2 * PI, 0, PI / 2), wit))); for (const y of [.35, .72]) { const q = mesh(new T.TorusGeometry(1, .06, 8, 34), y < .5 ? st : or, x, .3 + h * y, z); q.rotation.x = PI / 2; g.add(q); } doos(g, .3, h * .8, .05, licht(0x8fe3cb), x, .5 + h * .42, z + .98); doos(g, .4, h * .86, .04, st, x, .5 + h * .42, z + .95); }
  for (const [x, z, k] of [[2, 1.6, 0xc97b4a], [1.2, 1.9, 0xb9b3a6], [-1.9, 1.7, 0x7f9aa8]]) { doos(g, .75, .6, .75, mat(k), x, .6, z).rotation.y = x; }
},
bord(g) {
  const T = b.T, st = mat(0x55595e, {metalness: .5}), hout = mat(0x3a3733); for (const x of [-1.75, 1.75]) buis(g, .1, 3, st, x, 1.5, 0, .1, 12); doos(g, 4.1, 2.1, .16, hout, 0, 2.05, 0); doos(g, 4.3, .16, .34, mat(0xe07a4a), 0, 3.16, 0);
  for (let i = 0; i < 3; i++) { doos(g, 1.05, 1.5, .05, mat(0xfff4df, {emissive: 0x6b5f4a, emissiveIntensity: .5}), -1.25 + i * 1.25, 2, .12).rotation.z = [-.03, .02, -.015][i]; doos(g, .62, .5, .03, mat([0x6aa84f, 0xb9c1c8, 0xe07a4a][i]), -1.25 + i * 1.25, 2.25, .16); for (let k = 0; k < 2; k++) doos(g, .7, .07, .02, mat(0x8c8579), -1.25 + i * 1.25, 1.75 - k * .18, .16); g.add(mesh(new T.SphereGeometry(.06, 8, 6), licht(0xff6a4a), -1.25 + i * 1.25, 2.66, .18)); }
  schijn(g, 0xffdca0, 3.6, 0, 2.2, .7);
},
sondeplek(g) { buis(g, 1.9, .16, mat(0x6f6d69), 0, .1, 0, 1.85, 36); const r = mesh(new b.T.TorusGeometry(1.55, .06, 8, 44), licht(0x8fe3cb), 0, .2); r.rotation.x = PI / 2; g.add(r); },
// een lege kavel: plaat, vier paaltjes en een bordje
kavel(g) {
  const T = b.T, pl = mat(0x77736c, {roughness: 1}), or = mat(0xe07a4a); buis(g, 2.3, .08, pl, 0, .05, 0, 2.25, 4).rotation.y = PI / 4; for (const x of [-1.5, 1.5]) for (const z of [-1.5, 1.5]) { buis(g, .05, .75, mat(0xe6e3dc), x, .4, z, .05, 8); g.add(mesh(new T.SphereGeometry(.08, 8, 6), licht(0xffc46a), x, .8, z)); } for (const s of [-1, 1]) { doos(g, 3, .05, .02, or, 0, .6, s * 1.5); doos(g, .02, .05, 3, or, s * 1.5, .6, 0); } for (let i = 0; i < 3; i++) doos(g, .8, .12, .5, mat(0xa9a499), .3, .16 + i * .13, -.2).rotation.y = i * .12;
},
kei(g) { const T = b.T; buis(g, 1, .5, mat(0xe6e3dc), 0, .25, 0, .85, 6); const k = mesh(new T.DodecahedronGeometry(.95, 2), mat(0x57534e, {roughness: .9, flatShading: true}), 0, 1.35); const p = k.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const f = .84 + .2 * sin(p.getX(i) * 5 + p.getY(i) * 4) * cos(p.getZ(i) * 5); p.setXYZ(i, p.getX(i) * f * 1.15, p.getY(i) * f * .9, p.getZ(i) * f); } k.geometry.computeVertexNormals(); g.add(k); doos(g, .7, .2, .03, mat(0xd0a24a, {metalness: .7}), 0, .3, .88); schijn(g, 0xffd79a, 2.6, 0, .7, 1.2); },
boom(g) { const T = b.T; buis(g, 1.75, .45, mat(0xe6e3dc), 0, .22, 0, 1.65, 36); buis(g, 1.5, .1, mat(0x4a3526), 0, .48, 0); buis(g, .17, 1.6, mat(0x6b4b34), 0, 1.2, 0, .1, 10); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .25 + (i % 4) * .17; g.add(mesh(new T.IcosahedronGeometry(.38 + (i % 3) * .09, 1), mat([0xe88aa6, 0xf2b3c4, 0xd9708f][i % 3], {flatShading: true}), cos(a) * r, 1.95 + (i % 5) * .16, sin(a) * r)); } const k = mesh(new T.SphereGeometry(1.62, 36, 22, 0, 2 * PI, 0, PI * .62), glas(0xd6eef8, .17), 0, 1.35); k.castShadow = false; g.add(k); schijn(g, 0xffc2d4, 4, 0, 1.9, 0); },
bank(g) { const h = mat(0xa57a52), st = mat(0x55595e, {metalness: .5}); for (let i = 0; i < 3; i++) doos(g, 2.3, .08, .2, h, 0, .55, -.22 + i * .23); for (let i = 0; i < 2; i++) doos(g, 2.3, .18, .07, h, 0, .85 + i * .24, .36); for (const x of [-.9, .9]) doos(g, .1, .55, .6, st, x, .27, 0); buis(g, .06, 1.2, st, 1.9, .6, -.5); const k = buis(g, .17, 1.1, mat(0xe6e3dc), 1.9, 1.35, -.5, .12); k.rotation.x = -.95; },
veld(g) { const T = b.T, l = mat(0xf3ead8), st = mat(0xe6e3dc); doos(g, 6.4, .12, 4.4, mat(0xc4623a, {roughness: .9}), 0, .08, 0); for (const z of [-2.05, 2.05]) doos(g, 6.1, .02, .07, l, 0, .15, z); for (const x of [-3.02, 0, 3.02]) doos(g, .07, .02, 4.1, l, x, .15, 0); const c = mesh(new T.RingGeometry(.72, .8, 36), l, 0, .155); c.rotation.x = -PI / 2; g.add(c); for (const s of [-1, 1]) { buis(g, .07, 3.4, st, s * 3.1, 1.7, 0); doos(g, .06, .9, 1.4, l, s * 2.95, 3.1, 0); const r = mesh(new T.TorusGeometry(.28, .03, 8, 24), mat(0xff6a3a), s * 2.62, 2.85, 0); r.rotation.x = PI / 2; g.add(r); } g.bal = mesh(new T.SphereGeometry(.2, 18, 14), mat(0xe07a2e), .6, .35, .3); g.add(g.bal); },
lamp(g) { const st = mat(0x55595e, {metalness: .5}); buis(g, .06, 2, st, 0, 1, 0, .045, 8); doos(g, .5, .08, .2, st, .18, 2, 0); doos(g, .3, .05, .14, licht(0xffe0a8), .26, 1.94, 0); schijn(g, 0xffc77a, 2.3, .26, 1.85, 0); },
zon(g){const T=b.T;for(let i=0;i<4;i++){const x=i%2*3-1.5,z=(i>>1)*2.8-1.4,p=mesh(new T.BoxGeometry(2.6,.08,1.7),mat(0x24408a,{metalness:.55,roughness:.25,emissive:0x0a1638}),x,1.2,z);p.rotation.z=.55;p.rotation.y=.3;g.add(p,mesh(new T.CylinderGeometry(.07,.1,1.1,10),mat(0xbfc3c6),x,.55,z))}},
garage(g){const T=b.T;const k=mesh(new T.CylinderGeometry(2,2,4,28,1,true,0,PI),mat(0xc9cccd,{side:T.DoubleSide,metalness:.4}),0,.1);k.geometry.rotateX(PI/2);k.geometry.rotateZ(-PI/2+PI);k.rotation.y=-1.2;g.add(k,mesh(new T.BoxGeometry(1.2,.3,2.2),mat(0xe9ebec),0,.6),mesh(new T.BoxGeometry(.9,.5,.5),mat(0xff7561),0,.95,-.6));for(const x of[-.75,.75])for(const z of[-.75,.75]){const w=mesh(new T.CylinderGeometry(.34,.34,.22,16),mat(0x2b2f33),x,.36,z);w.rotation.z=PI/2;g.add(w)}},
haven(g){const T=b.T;g.add(mesh(new T.CylinderGeometry(3,3.2,.25,40),mat(0x6d7276),0,.14));const r=mesh(new T.TorusGeometry(2.4,.09,8,48),licht(0xffd27a),0,.3);r.rotation.x=PI/2;g.add(r);for(let i=0;i<8;i++)g.add(mesh(new T.SphereGeometry(.12,10,8),licht(0xff7561),cos(i*PI/4)*2.95,.34,sin(i*PI/4)*2.95))},
telescoop(g){const T=b.T;g.add(mesh(new T.CylinderGeometry(1.7,1.8,1.5,32),mat(0xe2e4e4),0,.75));const k=mesh(new T.SphereGeometry(1.7,32,16,.35,2*PI-.7,0,PI/2),mat(0xf2f3f3,{side:T.DoubleSide}),0,1.5);k.rotation.y=-.9;g.add(k);const b2=mesh(new T.CylinderGeometry(.42,.42,2.6,20),mat(0x3b4a5c),.45,2.3,.5);b2.rotation.set(.7,0,-.6);g.add(b2)},
antenne(g){const T=b.T;g.add(mesh(new T.CylinderGeometry(.16,.5,2.6,12),mat(0xc9cccd),0,1.3));const s=new T.Group(),sch=mesh(new T.SphereGeometry(2,32,12,0,2*PI,0,.85),mat(0xeceeee,{side:T.DoubleSide}));sch.rotation.x=PI;sch.position.y=2;s.add(sch,mesh(new T.CylinderGeometry(.04,.04,1.7,6),mat(0xc9cccd),0,.85),mesh(new T.SphereGeometry(.14,10,8),licht(0xff7561),0,1.75));s.position.y=2.6;s.rotation.set(.7,0,.5);g.add(s);g.draai=s},
museum(g){const T=b.T;g.add(mesh(new T.BoxGeometry(4.6,.4,3),mat(0xd5cdbb),0,.2),mesh(new T.BoxGeometry(4.4,.4,2.8),mat(0xe9e2d0),0,2.5),mesh(new T.BoxGeometry(3.4,2,1.8),new T.MeshStandardMaterial({color:0xffe2a6,emissive:0x8a5a18,transparent:true,opacity:.75}),0,1.4));for(let i=0;i<5;i++)g.add(mesh(new T.CylinderGeometry(.16,.18,2,14),mat(0xf1ead9),-1.9+i*.95,1.4,1.2));const d=mesh(new T.ConeGeometry(2.6,.9,4),mat(0xe9e2d0),0,3.1);d.rotation.y=PI/4;d.scale.z=.65;g.add(d)},
schip(g){const T=b.T,S=k=>Smid.lvl(k),wit=mat(0xeef0f1,{roughness:.3,metalness:.28}),neus=mat([0xff7561,0xff9a5a,0xc79bff,0x7fa8ff,0x7fe0c4,0xffd04a][S('schild')],{metalness:.3,roughness:.3}),rood=mat(0xff7561,{roughness:.38,metalness:.15}),donker=mat(0x30353b,{metalness:.75,roughness:.32}),V=(x,y)=>new T.Vector2(x,y);
 // romp en neus als één vloeiend draaiprofiel: iets ingesnoerd onderaan, een spitse ronde neus erboven
 const r=.75+.1*S('ruim'),h=2.6+.28*S('ruim'),y0=1.3,L=1.5+.35*r,rp=[V(r*.84,0),V(r*.97,.18),V(r,.5),V(r,h*.9),V(r*.985,h)],np=[];for(let i=0;i<=14;i++){const t=i/14;np.push(V(max(.015,r*.985*(1-t**1.7)**.62),h+t*L))}
 g.add(mesh(new T.LatheGeometry(rp,44),wit,0,y0),mesh(new T.LatheGeometry(np,44),neus,0,y0));
 // twee rode banden en een naad bij de neus
 for(const[y,d]of[[.16,.14],[h*.66,.1]])g.add(mesh(new T.CylinderGeometry(r+.006,r+.006,d,44,1,true),rood,0,y0+y));{const n_=mesh(new T.TorusGeometry(r*.99,.025,8,44),donker,0,y0+h);n_.rotation.x=PI/2;g.add(n_)}
 // patrijspoort met een rand
 {const w=new T.Group(),z=r*.99;w.add(mesh(new T.CircleGeometry(.24,28),new T.MeshStandardMaterial({color:0x163a52,emissive:0x5fbfff,emissiveIntensity:.35,roughness:.08,metalness:.4}),0,0,.012),mesh(new T.TorusGeometry(.26,.045,10,30),donker));w.position.set(0,y0+h*.8,z);g.add(w)}
 // drie gepijlde vinnen met afgeronde randen, die ook als poten dienen
 const sh=new T.Shape();sh.moveTo(0,1.55);sh.lineTo(.12,1.55);sh.quadraticCurveTo(.7,.7,.95,-.05);sh.lineTo(.95,-.42);sh.lineTo(.62,-.42);sh.quadraticCurveTo(.45,.1,0,.35);sh.lineTo(0,1.55);
 const fg=new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:10});fg.translate(0,0,-.03);
 for(let i=0;i<3;i++){const a=i*2*PI/3+.5,q=new T.Group(),f=mesh(fg,rood,r*.9,y0-.85+.42,0);q.add(f,mesh(new T.CylinderGeometry(.13,.16,.06,16),donker,r*.9+.8,y0-.85-.01,0));q.rotation.y=-a;g.add(q)}
 // motoren: klokvormige straalpijpen, één per motorniveau
 const n=1+S('motor'),bel=new T.LatheGeometry([V(.1,0),V(.13,-.08),V(.2,-.28),V(.3,-.52),V(.27,-.52),V(.17,-.27),V(.08,-.05)],24);for(let i=0;i<n;i++){const a=i/n*2*PI,q=n>1?r*.48:0;g.add(mesh(bel,donker,cos(a)*q,y0+.04,sin(a)*q))}
 if(S('boor')){const bo=mesh(new T.CylinderGeometry(.07*S('boor')+.08,.12,1.6,14),mat(0xffd27a,{metalness:.55,roughness:.3}),r+.2,2.2);bo.rotation.z=.2;g.add(bo)}},
mkoepel(g){G.koepel(g)},mkas(g){G.kas(g)},
moxie(g){const T=b.T;g.add(mesh(new T.BoxGeometry(2.6,1.7,2),mat(0xd8b25a,{metalness:.55,roughness:.35}),0,.95),mesh(new T.CylinderGeometry(.55,.55,2.6,22),mat(0xe9ebec),1.9,1.3,0),mesh(new T.SphereGeometry(.55,22,12),mat(0xe9ebec),1.9,2.6,0),mesh(new T.CylinderGeometry(.12,.12,1.4,10),mat(0x7fa8ff),.9,1.9,0),mesh(new T.CircleGeometry(.3,18),licht(0x8fd3ff),-.5,1.1,1.01))},
ijsboor(g){const T=b.T;for(let i=0;i<4;i++){const a=i*PI/2+PI/4,p=mesh(new T.CylinderGeometry(.08,.1,4.8,8),mat(0xe07a4a),cos(a)*.75,2.3,sin(a)*.75);p.rotation.set(sin(a)*-.22,0,cos(a)*.22);g.add(p)}const bo=mesh(new T.CylinderGeometry(.2,.05,4.2,12),mat(0xc9cccd,{metalness:.7}),0,2.1);g.add(bo,mesh(new T.CylinderGeometry(.5,.5,.5,18),mat(0x3d4248),0,4.5),mesh(new T.CylinderGeometry(1.3,1.5,.25,26),new T.MeshStandardMaterial({color:0xcdeeff,roughness:.15}),0,.12));g.draai=bo},
heli(g){const T=b.T;g.add(mesh(new T.BoxGeometry(.8,.7,.8),mat(0xd9dcdd),0,1.3),mesh(new T.BoxGeometry(.9,.05,.6),mat(0x24408a),0,2.75),mesh(new T.CylinderGeometry(.05,.05,1.3,8),mat(0x3d4248),0,2.1));for(let i=0;i<4;i++){const a=i*PI/2+PI/4,p=mesh(new T.CylinderGeometry(.03,.03,1.6,6),mat(0x3d4248),cos(a)*.65,.65,sin(a)*.65);p.rotation.set(-sin(a)*.5,0,cos(a)*.5);g.add(p)}const w=new T.Group();w.add(mesh(new T.BoxGeometry(3.6,.03,.22),mat(0x22262a),0,2.1),mesh(new T.BoxGeometry(.22,.03,3.6),mat(0x22262a),0,2.35));g.add(w);g.draai=w;g.toer=60;g.zweef=true},
raket(g){const T=b.T,m=mat(0xd3d8db,{metalness:.75,roughness:.28});g.add(mesh(new T.CylinderGeometry(1.5,1.5,10,36),m,0,6),mesh(new T.ConeGeometry(1.5,3.6,36),m,0,12.8),mesh(new T.CylinderGeometry(2.6,2.9,.5,36),mat(0x55595d),0,.3));for(let i=0;i<4;i++){const a=i*PI/2,f=mesh(new T.BoxGeometry(.16,3,1.6),mat(0xff7561),cos(a)*1.9,2.4,sin(a)*1.9);f.rotation.y=-a+PI/2;g.add(f)}for(let i=0;i<5;i++)g.add(mesh(new T.CircleGeometry(.28,18),licht(0xffdf9e),0,8.6-i*1.1,1.52))},
pop(g){const T=b.T,w=mat(0xf1f2f0);g.add(mesh(new T.CapsuleGeometry(.2,.34,6,14),w,0,.62),mesh(new T.SphereGeometry(.21,18,14),w,0,1.08),mesh(new T.SphereGeometry(.17,18,14),mat(0xffb54a,{metalness:.7,roughness:.15}),0,1.09,.08),mesh(new T.BoxGeometry(.32,.4,.18),mat(0xc9cccd),0,.72,-.22));for(const s of[-1,1]){const q=mesh(new T.CapsuleGeometry(.08,.26,4,8),w,s*.1,.2);q.b=s;g.add(q)}},
kar(g){const T=b.T;g.add(mesh(new T.BoxGeometry(1.5,.25,.95),mat(0xe9ebec),0,.55),mesh(new T.BoxGeometry(.5,.5,.7),mat(0xff7561),.35,.9),mesh(new T.BoxGeometry(.75,.06,.9),mat(0x24408a),-.35,.95));for(const x of[-.55,0,.55])for(const z of[-.55,.55]){const w=mesh(new T.CylinderGeometry(.24,.24,.16,16),mat(0x2b2f33),x,.26,z);w.rotation.x=PI/2;g.add(w)}},
sonde(g){const q=b.sat();q.scale.setScalar(.28);q.position.y=1.2;g.add(q)}
};
// Alle stilstaande, dichte onderdelen van een gebouw worden samen een paar vormen. Scheelt een telefoon honderden losse opdrachten.
// Wat beweegt of doorschijnt, blijft los.
function verdicht(g) {
  const T = b.T, los = [g.planten, g.draai, g.bal, g.mond].filter(Boolean), bak = new Map(), weg = []; g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), m4 = new T.Matrix4, n3 = new T.Matrix3, v = new T.Vector3;
  const loop = o => {
    if (los.includes(o)) return; for (const k of o.children) loop(k); const m = o.material;
    if (!o.isMesh || o.isInstancedMesh || !o.visible || !m || Array.isArray(m) || m.transparent || m.map || m.vertexColors || m.side !== 0 || o.children.length) return;
    const basis = !m.isMeshStandardMaterial; if (!basis && m.emissive.getHex()) return;
    const key = basis ? 'licht' : `${m.flatShading}|${m.roughness > .75 ? 1 : m.roughness > .5 ? .62 : .38}|${m.metalness > .35 ? .55 : m.metalness > .1 ? .2 : 0}`; if (!bak.has(key)) bak.set(key, {p: [], n: [], c: []}); const d = bak.get(key);
    const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, P = q.attributes.position, N = q.attributes.normal; m4.multiplyMatrices(inv, o.matrixWorld); n3.getNormalMatrix(m4);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m4); d.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(n3).normalize(); d.n.push(v.x, v.y, v.z); d.c.push(m.color.r, m.color.g, m.color.b); } weg.push(o);
  }; loop(g); for (const o of weg) { o.parent.remove(o); o.geometry.dispose(); }
  for (const [key, d] of bak) { const q = new T.BufferGeometry(), [fl, ro, me] = key.split('|'); q.setAttribute('position', new T.Float32BufferAttribute(d.p, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(d.n, 3)); q.setAttribute('color', new T.Float32BufferAttribute(d.c, 3)); g.add(key === 'licht' ? (x => (x.castShadow = false, x))(mesh(q, new T.MeshBasicMaterial({vertexColors: true}))) : mesh(q, new T.MeshStandardMaterial({vertexColors: true, flatShading: fl === 'true', roughness: +ro, metalness: +me}))); }
}
return {verdicht, G, gebruik(x) { b = x; }, mat, mesh, licht, schijn};
})();
