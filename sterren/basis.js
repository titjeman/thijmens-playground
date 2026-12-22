// Je basis is het speelveld. Je schuift over de maan, tikt op een gebouw en ziet alles in het beeld zelf.
// Gebouwen staan in gebouwen.js, productie en bestellingen in productie.js, teksten in basistekst.js.
const Basis = (() => {
const $ = i => document.getElementById(i), {min, max, sin, cos, PI, random, hypot, exp, atan2, abs, round, floor, tan} = Math, t_ = BT.t;
let App = null, b = null, ren = null, sc = null, cam = null, raf = 0, plek = 'maan', vloer = null, lucht_ = [], hemi = null, groep = null, t0 = 0, pop = null, vlucht = null, kar = null, poppen = [];
let tab = '', gekozen = '', les = 0, Basis_vinger = null;
// waar alles staat: x, z, en hoe groot het tikvlak is
const PLAATS = {koepel: [0, 0, 4.6], kas: [9.2, 4.2, 3.7], smelter: [-9.4, 4.4, 3.6], silo: [9.6, -5.2, 3], bord: [-.6, 10.6, 2.6], schip: [-10.4, -5, 2.6], sonde: [5.4, 11.6, 2.2],
  zon: [-17.6, 1.2, 3], haven: [-10.4, -5, 3.2], garage: [17.4, .6, 2.8], telescoop: [2.6, -13.4, 2.6], antenne: [-6.6, -13.6, 2.6], museum: [-7.2, 13.4, 3]};
const MARS = {mkoepel: [0, 0, 4.6], moxie: [-9.4, 3.4, 2.8], ijsboor: [9, -5.4, 2.4], mkas: [9.2, 4.2, 3.7], heli: [-5, 10.6, 2.6], raket: [-9.6, -7.4, 3.4]};
const plaatsen = () => plek === 'mars' ? MARS : PLAATS, G = Gebouwen.G, {mat, mesh, licht, schijn} = Gebouwen;
const VLAK = 21;
const h0=(x,z)=>{let y=.5*sin(x*.21+1)*cos(z*.17)+.25*sin(x*.53+z*.37);for(const[a,c,r]of[[-19,4,5],[17,-13,6],[19,13,4],[-15,19,6],[-24,-17,7],[6,-24,5],[27,0,5]]){const d=hypot(x-a,z-c)/r;if(d<1.5)y+=d<1?(d*d*1.35-1)*r*.2:.35*r*.2*exp(-(d-1)*5)}const vlak=min(1,max(0,(hypot(x,z)-VLAK)/8));return y*(.04+.96*vlak)+vlak*Math.max(0,hypot(x,z)-36)*.12*(1+.6*sin(x*.3)*cos(z*.27))};
// ---- de wereld
function maak() {
  const T = b.T; Gebouwen.gebruik(b); sc = new T.Scene(); cam = new T.PerspectiveCamera(30, 2, 1, 700);
  const zon = new T.DirectionalLight(0xffe6c4, 3.3); zon.position.set(-34, 30, 26); zon.castShadow = true; zon.shadow.mapSize.set(2048, 2048); Object.assign(zon.shadow.camera, {left: -27, right: 27, top: 24, bottom: -24, near: 5, far: 110}); zon.shadow.bias = -.0015; zon.shadow.normalBias = .04;
  hemi = new T.HemisphereLight(0x8fb0da, 0x5a4b3c, .8); sc.add(zon, hemi);
  const g = new T.PlaneGeometry(150, 150, 130, 130), p = g.attributes.position, kl = []; g.rotateX(-PI / 2);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = .86 + .2 * sin(x * .31 + 2 * sin(z * .17)) * cos(z * .27) + (random() - .5) * .07; p.setY(i, h0(x, z) + (hypot(x, z) > VLAK ? (random() - .5) * .07 : 0)); kl.push(k, k, k); }
  g.setAttribute('color', new T.Float32BufferAttribute(kl, 3)); g.computeVertexNormals(); vloer = mesh(g, mat(0xffffff, {roughness: 1, vertexColors: true})); vloer.castShadow = false; sc.add(vloer);
  const st = new T.BufferGeometry(), v = []; for (let i = 0; i < 1400; i++) { const q = new T.Vector3().randomDirection(); q.y = abs(q.y); v.push(...q.multiplyScalar(300).toArray()); } st.setAttribute('position', new T.Float32BufferAttribute(v, 3)); const sp = new T.Points(st, new T.PointsMaterial({size: 1.5, sizeAttenuation: false, color: 0xdfe8ff, fog: false})); sc.add(sp); lucht_.push(sp);
  const a = b.bolletje('earth2', 11); a.position.set(-48, 22, -190); a.rotation.y = 2; const al = b.lucht(11, 0x5fa0ff, 1); al.position.copy(a.position); sc.add(a, al); lucht_.push(a, al);
  const o = new T.Object3D, ro = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), mat(0x78746d, {roughness: 1, flatShading: true}), 190);
  for (let i = 0; i < 190; i++) { const r = 20 + random() * 36, q = random() * 2 * PI, s = .1 + random() ** 3 * 1.1; o.position.set(cos(q) * r, h0(cos(q) * r, sin(q) * r) + s * .2, sin(q) * r); o.scale.set(s, s * .7, s); o.rotation.set(random() * 6, random() * 6, 0); o.updateMatrix(); ro.setMatrixAt(i, o.matrix); } ro.castShadow = true; sc.add(ro); vloer.ro = ro;
  // plein van zeshoekige tegels, gebakken van maanstof; naar buiten toe ontbreken er steeds meer
  const tl = []; for (let i = -9; i <= 9; i++) for (let k = -9; k <= 9; k++) { const x = (i + (k % 2) * .5) * 1.5, z = k * 1.3, r = hypot(x, z); if (r > 3.4 && r < 7.6 && (r < 6.2 || hs(i, k) > .42)) tl.push([x, z]); }
  const te = new T.InstancedMesh(new T.CylinderGeometry(.82, .84, .12, 6), mat(0xffffff, {roughness: .85}), tl.length), kk = new T.Color(); tl.forEach(([x, z], i) => { o.position.set(x, h0(x, z) + .03, z); o.scale.setScalar(1); o.rotation.set(0, 0, 0); o.updateMatrix(); te.setMatrixAt(i, o.matrix); te.setColorAt(i, kk.set(0xa29b90).multiplyScalar(.82 + hs(i, 3) * .3)); }); te.receiveShadow = true; sc.add(te); vloer.te = te;
}
const hs = (x, z) => { const s = sin(x * 127.1 + z * 311.7) * 43758.5453; return s - floor(s); };
function sfeer() {
  const m = plek === 'mars', T = b.T; vloer.material.color.set(m ? 0xb4613a : 0x9a938a); vloer.ro.material.color.set(m ? 0x8a4a30 : 0x7d776e); sc.background = new T.Color(m ? 0xc99a78 : 0x05070b); sc.fog = m ? new T.Fog(0xc99a78, 60, 170) : null;
  hemi.color.set(m ? 0xffd9b8 : 0x8fb0da); hemi.groundColor.set(m ? 0x7a3b22 : 0x5a4b3c); hemi.intensity = m ? 1.1 : .8; for (const q of lucht_) q.visible = !m;
}
// versieringen: x, z en draai
const SIER = {kei: [4.4, 7.6, .4], boom: [3.6, -8.6, 0], bank: [15.4, 8.4, -2.5], veld: [-16.2, 9, .35]}, LAMP = [.35, 1.6, 2.5, 3.6, 4.6, 5.7];
function slingers() { const T = b.T, p = [], lijn = []; LAMP.forEach((a, i) => { const c = LAMP[(i + 1) % 6], P = q => { const x = sin(q) * 7.9, z = cos(q) * 7.9; return [x, h0(x, z) + 2, z]; }, A = P(a), B = P(c); for (let k = 0; k <= 12; k++) { const f = k / 12, r = [0, 1, 2].map(j => A[j] + (B[j] - A[j]) * f); r[1] -= sin(f * PI) * .7; if (k < 12) lijn.push(...r); if (k) lijn.push(...r); if (k && k < 12) p.push(r); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(lijn, 3)); groep.add(new T.LineSegments(g, new T.LineBasicMaterial({color: 0x3a332b}))); const m = new T.InstancedMesh(new T.SphereGeometry(.1, 8, 6), licht(0xffffff), p.length), o = new T.Object3D, k = new T.Color; p.forEach((r, i) => { o.position.set(r[0], r[1] - .08, r[2]); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, k.set([0xffd27a, 0xff9a6a, 0x8fe3cb][i % 3])); if (i % 4 === 0) schijn(groep, 0xffd79a, 1.1, ...r); }); groep.add(m); }
// een pad van aangereden stof tussen het plein en een gebouw
function pad(x, z, r) {
  const d = hypot(x, z), van = 6.4, tot = d - r * .7; if (tot - van < .8) return; const n = 14, p = [], ix = [], nx = -z / d, nz = x / d, T = b.T;
  for (let i = 0; i <= n; i++) { const f = van + (tot - van) * i / n, w = .72 + .1 * sin(i * 2.1 + x), bo = sin(i / n * PI) * .5 * (hs(x, z) - .5); for (const s of [-1, 1]) { const X = x / d * f + nx * (s * w + bo), Z = z / d * f + nz * (s * w + bo); p.push(X, h0(X, Z) + .05, Z); } if (i < n) { const q = i * 2; ix.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const q = mesh(g, mat(plek === 'mars' ? 0x8f4a2c : 0xb9b1a4, {roughness: 1, side: 2})); q.castShadow = false; groep.add(q);
}
const bestaat = k => plek === 'mars' ? Smid.geb(k) : ['koepel', 'silo', 'bord', 'schip', 'sonde'].includes(k) || Smid.geb(k);
function opbouw() {
  if (groep) { sc.remove(groep); groep.traverse(o => { o.geometry?.dispose(); }); } const T = b.T; groep = new T.Group(); poppen = []; kar = null;
  const zet = (k, x, z, naam = '') => { const g = new T.Group(); G[k](g); g.position.set(x, h0(x, z), z); g.naam = naam; groep.add(g); return g; };
  for (const [k, [x, z, r]] of Object.entries(plaatsen())) {
    if (k === 'schip' || k === 'haven' && !Smid.geb(k)) continue;
    const echt = bestaat(k), bouwt = Werf.bw?.k === k && Werf.bw.n === 1; if (!echt && !bouwt) continue; const g = zet(k === 'sonde' ? 'sondeplek' : echt ? k : 'kavel', x, z, k); if (k !== 'koepel' && k !== 'mkoepel') pad(x, z, r);
    if (k === 'telescoop' || k === 'antenne' || k === 'museum' || k === 'garage') g.scale.setScalar(echt ? 1.2 : 1); if (k === 'mkas') g.planten?.scale.setScalar(1);
    const tik = new T.Mesh(new T.CylinderGeometry(r, r, 4.4, 12), licht(0)); tik.position.y = 2.2; tik.visible = false; g.add(tik);
  }
  if (plek === 'maan') {
    const [x, z, r] = PLAATS.schip, g = zet('schip', x, z, 'schip'); g.position.y += Smid.geb('haven') ? .15 : -.4; g.scale.setScalar(1.25); if (!Smid.geb('haven')) pad(x, z, r); const tik = new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 7, 12), licht(0)); tik.position.y = 3.5; tik.visible = false; g.add(tik);
    if (Smid.s.sonde == null || Smid.sondeKlaar()) zet('sonde', PLAATS.sonde[0], PLAATS.sonde[1], 'sonde');
  }
  for (const a of LAMP) { const x = sin(a) * 7.9, z = cos(a) * 7.9; zet('lamp', x, z).rotation.y = a + PI / 2; }
  if (plek === 'maan') for (const [k, [x, z, a]] of Object.entries(SIER)) if (Productie.heeft(k)) zet(k, x, z, 'koepel').rotation.y = a;
  if (plek === 'maan' && Productie.heeft('slinger')) slingers();
  for (const g of [...groep.children]) if (g.isGroup) { for (const p of g.planten?.children || []) Gebouwen.verdicht(p); Gebouwen.verdicht(g); }
  leven(zet); sc.add(groep); blokken();
}
// hoe meer er staat, hoe meer mensen er rondlopen. Ze volgen het plein en de paden.
function leven(zet) {
  const l = Object.entries(plaatsen()).filter(([k]) => bestaat(k) && !/koepel/.test(k)); if (plek === 'mars' && !l.length) return;
  for (let i = 0; i < 2 + min(4, floor(l.length / 2)); i++) { const g = zet('pop', 0, 0), q = l[i * 3 % l.length]; g.w = {a: i * 1.3, r: 5.6, l, q, fase: 0, rust: random() * 3, v: 1.25 + random() * .4}; poppen.push(g); }
  if (bestaat('garage')) { kar = zet('kar', 19, 0); kar.w = {a: 0, r: 19.6}; }
}
function loop(dt, n) {
  for (const g of poppen) {
    const w = g.w, [X, Z, R] = plaatsen()[w.q[0]], doelA = atan2(X, Z), uit = max(6, hypot(X, Z) - R - .5); let gaat = false;
    if (w.rust > 0) w.rust -= dt;
    else if (w.fase === 0) { const d = atan2(sin(doelA - w.a), cos(doelA - w.a)), s = w.v * dt / w.r; gaat = true; g.rotation.y = w.a + (d > 0 ? PI / 2 : -PI / 2); if (abs(d) < s) { w.a = doelA; w.fase = 1; } else w.a += Math.sign(d) * s; }
    else if (w.fase === 1) { gaat = true; g.rotation.y = w.a; w.r += w.v * dt; if (w.r >= uit) { w.r = uit; w.fase = 2; w.rust = 2 + random() * 5; } }
    else { gaat = true; g.rotation.y = w.a + PI; w.r -= w.v * dt; if (w.r <= 5.6) { w.r = 5.6; w.fase = 0; w.q = w.l[floor(random() * w.l.length)]; } }
    const x = sin(w.a) * w.r, z = cos(w.a) * w.r; g.position.set(x, h0(x, z) + .08 + (gaat ? abs(sin(n / 190 + w.v * 50)) * .16 : 0), z); for (const q of g.children) if (q.b) q.rotation.x = gaat ? sin(n / 190 + w.v * 50) * .5 * q.b : 0;
  }
  if (kar) { const w = kar.w; w.a += dt * .07; const x = cos(w.a) * w.r, z = sin(w.a) * w.r, x2 = cos(w.a + .06) * w.r, z2 = sin(w.a + .06) * w.r; kar.position.set(x, h0(x, z), z); kar.rotation.y = -atan2(z2 - z, x2 - x); }
  if (vlucht) { vlucht.t += dt; vlucht.g.position.y = vlucht.y + vlucht.t ** 2.4 * 1.1; vlucht.v.scale.y = 1 + random() * .5; if (vlucht.t > 3.4) { sc.remove(vlucht.g); vlucht = null; } }
}
function lanceer() {
  if (!sc) return; const T = b.T, g = groep.children.find(q => q.naam === 'sonde' && !q.planten && q.children.length && q.position.y !== undefined && q !== groep.children.find(x => x.naam === 'sonde')); if (!g) return; groep.remove(g); sc.add(g);
  const v = mesh(new T.ConeGeometry(.32, 1.8, 16), new T.MeshBasicMaterial({color: 0xffc46a, transparent: true, opacity: .85})); v.rotation.x = PI; g.add(v); vlucht = {g, v, t: 0, y: g.position.y}; kijk(PLAATS.sonde[0], PLAATS.sonde[1] - 3);
}

// ---- camera: schuiven met één vinger, zoomen met twee
const C = {x: 0, z: 2, R: 50, dx: 0, dz: 2, dR: 50, yaw: .32, el: .62};
const ver = () => min(74, 41 / min(1, cam.aspect / 2.1));
function kijk(x, z, R) { C.dx = max(-20, min(24, x)); C.dz = max(-16, min(17, z)); if (R) C.dR = max(22, min(ver() * 1.25, R)); }
function stand(dt) { if (ik) return volg(dt); const f = 1 - exp(-dt * 8); C.x += (C.dx - C.x) * f; C.z += (C.dz - C.z) * f; C.R += (C.dR - C.R) * f; const h = cos(C.el) * C.R; cam.position.set(C.x + sin(C.yaw) * h, sin(C.el) * C.R, C.z + cos(C.yaw) * h); cam.lookAt(C.x, 1, C.z); }
function maat() { if (!ren || $('basis').hidden) return; const c = $('bcv'), w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener('resize', maat);
function lus(n) {
  raf = requestAnimationFrame(lus); if (document.hidden || Plan.aan || Instel.open) { t0 = n; return; } const ruw = (n - t0) / 1000, dt = min(.05, ruw); t0 = n;
  // te traag? dan iets minder scherp tekenen
  lus.ft = (lus.ft || .016) * .97 + ruw * .03; if (n - (lus.kt || 0) > 2500) { lus.kt = n; if (lus.ft > .034 && (lus.kw ||= min(devicePixelRatio || 1, 2)) > .8) { lus.kw *= .8; ren.setPixelRatio(lus.kw); maat(); } }
  stand(dt); loop(dt, n);
  const kv = Productie.voortgang('kas'), sv = Productie.voortgang('smelter'), kk = Productie.klaar('kas').length;
  for (const g of groep.children) {
    if (g.draai && Smid.geb(g.naam)) g.draai.rotation.y += dt * .2 * (g.toer || 1); if (g.zweef && Smid.geb(g.naam)) g.position.y = h0(g.position.x, g.position.z) + 1.2 + sin(n / 900) * .9;
    if (g.planten && g.naam === 'kas') { const d = kk ? 1 : kv ? .15 + .85 * kv.f : .12; g.ps = (g.ps ?? d) + (d - (g.ps ?? d)) * min(1, dt * 4); if (abs((g.pz ?? -1) - g.ps) > .01) { g.pz = g.ps; for (const p of g.planten.children) p.scale.setScalar(.2 + g.ps * 1.25); } }
    if (g.gloei && g.naam === 'smelter') { const a = sv ? 1 : .22; g.gloei.intensity = a * (30 + 9 * sin(n / 130) + 5 * sin(n / 47)); g.gloed.material.opacity = a * (.85 + .15 * sin(n / 90)); g.mond.material.color.setRGB(1 * (.35 + .65 * a), .55 * a + .1, .16 * a + .05); }
    if (g.bal) { const f = (n / 2100) % 2, u = f < 1 ? f : 2 - f; g.bal.position.set(-1.9 + u * 3.8, .35 + sin(u * PI) * 3.1, .2); }
    if (g === pop?.g) { pop.t += dt; const e = min(1, pop.t / .7), s0 = pop.s; g.scale.setScalar(max(.01, e < 1 ? s0 * (1 + .22 * sin(e * PI) - (1 - e) ** 2) : s0)); if (e >= 1) pop = null; }
  }
  if (n - (lus.mt || 0) > 250) { lus.mt = n; merken(); } plaats(); ren.render(sc, cam);
}

// ---- rondlopen: dezelfde basis, maar je staat er zelf
// Beweging komt uit stappen.js, net als op de planeten. Loop naar een gebouw en je kunt er hetzelfde als van boven.
let ik = null, s = null, bij = '';
const DICHT = {kas: 3.1, smelter: 2.9, silo: 2.7, bord: 1.5, schip: 2.2, sonde: 1.6, zon: 2.4, haven: 2.2, garage: 2.2, telescoop: 2.2, antenne: 1.2, museum: 2.9, mkas: 3.1, moxie: 2.2, ijsboor: 1.8, heli: 1.4, raket: 3};
function stap(aan) {
  if (ik) { sc.remove(ik); ik = s = null; bij = ''; } $('basis').classList.toggle('loop', !!aan); $('bloop').innerHTML = ic(aan ? 'kaart' : 'helm') + t_(aan ? 'overzicht' : 'rondlopen'); $('bspring').textContent = t_('spring'); $('bdoe').hidden = true;
  if (!cam) return; cam.fov = aan ? 52 : 30; cam.near = aan ? .15 : 1; cam.updateProjectionMatrix();
  if (!aan) return; kies(''); paneel(''); ik = Veld.astronaut(b); sc.add(ik);
  s = {x: .8, z: 7, y: 0, vy: 0, yaw: PI * .86, draai: PI * .86, pit: .2, g: plek === 'mars' ? 3.71 : 1.62, H: h0, jx: 0, jy: 0, op: true, stap: 0, spoor: 0, decor: {}, blok: [], dk: [], af: 4.6};
  blokken(); s.y = h0(s.x, s.z);
}
// waar je niet doorheen kunt
function blokken() { if (!s) return; s.blok = [[0, 0, 4.3], [0, 5.3, 1.2]]; for (const [k, [x, z]] of Object.entries(plaatsen())) if (DICHT[k] && bestaat(k)) s.blok.push([x, z, DICHT[k]]); if (plek === 'maan') for (const k in SIER) if (Productie.heeft(k) && k !== 'veld') s.blok.push([SIER[k][0], SIER[k][1], k === 'boom' ? 1.6 : 1]); for (const a of LAMP) s.blok.push([sin(a) * 7.9, cos(a) * 7.9, .2]); }
function volg(dt) {
  const open = !!tab || !!gekozen, {sn, gr, klap} = Stappen.tik(s, dt, {jx: open ? 0 : s.jx, jy: open ? 0 : s.jy, motor: 0, bocht: () => 0});
  const r = hypot(s.x, s.z); if (r > 34) { s.x *= 34 / r; s.z *= 34 / r; } if (klap > 0) Klank.stap(1); if (s.op && sn > .4 && s.stap - s.spoor > 1.65) { s.spoor = s.stap; Klank.stap(.4); }
  const gaat = sn > .4 && (s.op || s.hop), zw = sin(s.stap * 1.9) * (gaat ? .62 * min(1, sn / 4) : 0), lucht = s.op || s.hop ? 0 : min(1, (s.y - gr) * 1.4);
  ik.been[0].rotation.x = zw - lucht * .35; ik.been[1].rotation.x = -zw - lucht * .12; ik.arm[0].rotation.x = -zw * .8 - lucht * .7; ik.arm[1].rotation.x = zw * .8 - lucht * .7; ik.arm[0].rotation.z = -.13; ik.arm[1].rotation.z = .13; Reiziger.buig(ik, zw, lucht, 0); ik.lf.rotation.x = gaat ? .07 * sn / 4 : 0; ik.lf.position.y = gaat ? abs(cos(s.stap * 1.9)) * .045 : sin(performance.now() / 900) * .008;
  ik.position.set(s.x, s.y + .04, s.z); ik.rotation.y = s.draai;
  // camera over de schouder; staat er een gebouw achter je, dan schuift hij dichterbij
  let d = 5; for (const f of [2, 3, 4, 5]) { const x = s.x - sin(s.yaw) * f, z = s.z - cos(s.yaw) * f; if (s.blok.some(q => q[2] > 1 && hypot(q[0] - x, q[1] - z) < q[2] + .4)) { d = max(1.8, f - .9); break; } } s.af += (d - s.af) * min(1, dt * (d < s.af ? 9 : 2));
  const cy = s.yaw + PI, x = s.x + sin(cy) * s.af * cos(s.pit), z = s.z + cos(cy) * s.af * cos(s.pit), rx = -cos(s.yaw) * .8, rz = sin(s.yaw) * .8, y = max(h0(x, z) + .6, s.cy + 1.6 + s.af * sin(s.pit));
  cam.position.set(x + rx, y, z + rz); cam.lookAt(s.x + rx + sin(s.yaw) * 1.6, s.cy + 1.7 - s.pit * .6, s.z + rz + cos(s.yaw) * 1.6);
  // het dichtstbijzijnde gebouw
  let w = '', wd = 2.5; for (const [k, [X, Z]] of Object.entries(plaatsen())) { if (k === 'haven') continue; const e = hypot(X - s.x, Z - s.z) - (bestaat(k) ? DICHT[k] ?? 4.4 : 1.9); if (e < wd) { wd = e; w = k; } } const kl = w && M[w]?.s === 'klaar' ? 1 : 0;
  if (w + kl !== bij) { bij = w + kl; $('bdoe').hidden = !w; if (w) { $('bdoe').dataset.k = w; $('bdoe').innerHTML = w === 'schip' ? ic('raket') + t_('pad') : (M[w] ? M[w].e.innerHTML.match(/<img[^>]*>/)?.[0] || '' : '') + (kl && (w === 'kas' || w === 'smelter') ? t_('oogst') : BT.N[w === 'mkoepel' ? 'koepel' : w] ? t_(w === 'mkoepel' ? 'koepel' : w) : Smid.BOUW[w]?.n || ''); } }
}
$('bloop').onclick = () => { if (cam) stap(!ik); };
$('bspring').onclick = () => { if (s && Stappen.wil(s)) { Stappen.spring(s); Klank.stap(1); } };
$('bdoe').onclick = e => { const k = e.currentTarget.dataset.k; if (k === 'schip') paneel('pad'); else kies(k); };
{ // linkerhelft van het scherm is je duim, rechts kijk je rond
  const j = $('bstok'), kn = j.firstElementChild; let id = null, m = null, kijkt = null, p = null; const L = {w: [0, 1], s: [0, -1], a: [-1, 0], d: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]};
  const zet = q => { const R = j.offsetWidth / 2; let x = (q[0] - m[0]) / (R * .75), y = -(q[1] - m[1]) / (R * .75); const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } if (s) { s.jx = x; s.jy = y; } kn.style.transform = `translate(${x * R * .6}px,${-y * R * .6}px)`; };
  Basis_vinger = {
    neer(e) { const q = Scherm.xy(e); if (id == null && e.pointerType !== 'mouse' && q[0] < Scherm.W() * .42) { id = e.pointerId; const R = j.offsetWidth / 2; m = [max(R * .8, q[0]), min(Scherm.H() - R * .7, max(R, q[1]))]; j.style.transform = `translate(${m[0] - j.offsetLeft - R}px,${m[1] - j.offsetTop - R}px)`; zet(q); } else if (kijkt == null) { kijkt = e.pointerId; p = q; s.houd = true; } },
    beweeg(e) { const q = Scherm.xy(e); if (e.pointerId === id) zet(q); else if (e.pointerId === kijkt) { s.yaw -= (q[0] - p[0]) * .006; s.pit = max(-.12, min(1, s.pit + (q[1] - p[1]) * .004)); p = q; } },
    los(e) { if (e.pointerId === id) { id = null; if (s) s.jx = s.jy = 0; kn.style.transform = j.style.transform = ''; } if (e.pointerId === kijkt) { kijkt = null; if (s) s.houd = false; } }};
  addEventListener('keydown', e => { if (!s || $('basis').hidden) return; if (L[e.key]) [s.jx, s.jy] = L[e.key]; if (e.key === ' ') { e.preventDefault(); $('bspring').click(); } if (e.key === 'e') $('bdoe').click(); }); addEventListener('keyup', e => { if (s && L[e.key]) s.jx = s.jy = 0; });
}

// ---- tekens boven de gebouwen
// De plaatjes in ic/ zijn 3D-modellen, gerenderd met sterren-dev/iconen/maak.py.
const ic = (k, c = '') => `<img class="ic ${c}" src="ic/${k}.webp" alt="" draggable="false">`, VRIJ = {kas: 'kiem', smelter: 'kroes'};
const klok = s => s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')} ${t_('uur')}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, bNaam = k => k === 'koepel' ? t_('koepel') : Smid.BOUW[k]?.n || t_(k);
const naam = k => t_(k === 'kr' ? 'krediet' : k), cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const prijs = (l, f = Productie.heb) => Object.entries(l).map(([k, n]) => `<span class="pr ${f(k) < n ? 'mis' : ''}" title="${naam(k)}">${ic(k)}${k === 'kr' ? n : `${min(f(k), n)}/${n}`}<small>${naam(k)}</small></span>`).join('');
const M = {}; // naam -> {e: element, s: soort}
function merken() {
  { const af = Werf.check(); if (af) { if (af.startsWith('pak:')) zeg(t_('wfPakAf', {n: t_('sch_' + af.slice(4))}), 4200); else { if (sc) opbouw(); gebouwd(af); zeg(t_('wfAf', {n: bNaam(af), l: Werf.niveau(af)}), 4200); } Klank.klaar(); navigator.vibrate?.([20, 50, 40]); if (tab) teken(); } }
  const wil = {}; if (plek === 'maan') {
    for (const w of ['kas', 'smelter']) if (Werf.werkt(w)) { const k = Productie.klaar(w), v = Productie.voortgang(w); wil[w] = k.length ? ['klaar', ic(Productie.uitVan(k[0].r)), t_('oogst') + ': ' + t_(Productie.uitVan(k[0].r))] : v ? ['bezig', `<b style="--f:${round(v.f * 100)}%"></b>${ic(Productie.uitVan(v.r))}`, t_('bezig')] : ['vrij', ic(VRIJ[w]), t_(w) + ': ' + t_('leeg')]; }
    { const q = Werf.bw; if (q && plaatsen()[q.k]) wil[q.k] = ['bezig', `<b style="--f:${round(Werf.deel(q) * 100)}%"></b>${ic('hamer')}`, t_('wfBezig')]; }
    const n = Productie.teLeveren(); if (n) wil.bord = ['klaar', ic('pakket'), t_('bord')]; if (Smid.sondeKlaar()) wil.sonde = ['klaar', ic('sonde'), t_('sonde')];
  }
  for (const k in M) if (!wil[k]) { M[k].e.remove(); delete M[k]; }
  for (const k in wil) { const [s, h, l] = wil[k]; if (!M[k]) { const e = document.createElement('button'); e.dataset.k = k; $('bmerk').append(e); M[k] = {e}; } const m = M[k]; if (m.h !== s + h) { m.h = s + h; m.s = s; m.e.className = s; m.e.innerHTML = h; m.e.setAttribute('aria-label', l); } }
  { const kl = Doelen.klaar()[0], v = kl || Doelen.volgende(), b_ = $('bdoel'), h = v ? t_(kl ? 'doelKl' : 'doelV', {n: t_('mp_' + v[0])}) : ''; if (b_.textContent !== h) b_.textContent = h; b_.hidden = !v || plek !== 'maan'; b_.classList.toggle('kan', !!kl); }
  $('bboek').classList.toggle('punt', !!Smid.takenOpen() || Nest.open() || Eigen.open() || Uitrusting.open()); $('bbouw').classList.toggle('punt', Object.entries(Smid.BOUW).some(([k, q]) => !Smid.geb(k) && (!q.op || Smid.marsOpen()) && Smid.kan(Smid.prijs(q.k)))); if (gekozen && !$('bdok').hidden && (lus.dt = (lus.dt || 0) + 1) % 4 === 0) dok(true); hud();
}
const HOOG = {kas: 4.6, smelter: 6.4, bord: 4.6, sonde: 3.6, zon: 3.4, garage: 3.4, haven: 3.4, telescoop: 3.4, antenne: 3.4, museum: 3.4};
function plaats() { const c = $('bcv'), w = c.clientWidth, h = c.clientHeight, v = plaats.v ??= new b.T.Vector3(); for (const k in M) { const [x, z] = plaatsen()[k] || [0, 0]; v.set(x, (M[k].s === 'bouw' || !bestaat(k) ? 2.4 : HOOG[k] || 3.4), z).project(cam); M[k].e.style.visibility = v.z > 1 ? 'hidden' : ''; M[k].e.style.transform = `translate(${(v.x * .5 + .5) * w}px,${(-v.y * .5 + .5) * h}px) translate(-50%,-100%)`; } }
function hud() { const t = round(Smid.tank()), k = Productie.heb('kr'); const s = `<button data-p="pad" aria-label="${t_('brandstof')} ${t}%">${ic('brandstof')}${t}%</button><button data-p="silo" id="bkr" aria-label="${k} ${t_('krediet')}">${ic('kr')}${Proef.aan ? '∞' : k}</button>${Werf.bw ? `<button data-p="winkel" class="wfh">${ic('hamer')}${klok(Werf.rest(Werf.bw))}</button>` : ''}${Werf.pw ? `<button data-p="schip" class="wfh">${ic('helm')}${klok(Werf.rest(Werf.pw))}</button>` : ''}<button data-hemel="1">${t_('hemel')}</button><button data-instel="1" aria-label="${t_('inKop')}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="15" cy="7" r="2.4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="9" cy="17" r="2.4" fill="none" stroke="currentColor" stroke-width="2.2"/></svg></button>${Proef.mag ? `<button data-proef="1" aria-pressed="${Proef.aan}">${t_(Proef.aan ? 'proefAan' : 'proefUit')}</button>` : ''}`; if (hud.s !== s) { hud.s = s; $('bhud').innerHTML = s; } }
// iets vliegt van het gebouw naar je voorraad
function vlieg(van, k, n) { const a = van.getBoundingClientRect(), z = $('bkr').getBoundingClientRect(), o = $('bmerk').getBoundingClientRect(); for (let i = 0; i < min(5, n); i++) { const e = document.createElement('div'); e.className = 'vl'; e.innerHTML = ic(k); const [x, y] = plat(a, o), [x2, y2] = plat(z, o); e.style.transform = `translate(${x}px,${y}px)`; $('bmerk').append(e); e.animate([{transform: `translate(${x}px,${y}px) scale(1.5)`}, {transform: `translate(${(x + x2) / 2 + (i - 2) * 26}px,${min(y, y2) + 20 + i * 8}px) scale(1.7)`, offset: .45}, {transform: `translate(${x2}px,${y2}px) scale(.7)`}], {duration: 620 + i * 70, delay: i * 55, easing: 'ease-in-out', fill: 'both'}).onfinish = () => e.remove(); } }
// schermpunten omrekenen als het beeld gekanteld is
const plat = (r, o) => { const x = r.left + r.width / 2, y = r.top + r.height / 2; return Scherm.kantel() ? [y - o.top, o.right - x] : [x - o.left, y - o.top]; };
let mt = 0; function zeg(t, ms = 3600) { const e = $('bzeg'); e.textContent = t; e.hidden = false; clearTimeout(mt); mt = setTimeout(() => e.hidden = true, ms); }

// ---- het dok onderin: één gebouw tegelijk
function kies(k) {
  if (k === 'mkoepel') k = 'koepel';
  if (!k) { gekozen = ''; $('bdok').hidden = true; $('basis').classList.remove('metdok'); return; }
  if (k === 'haven') k = 'schip'; if (['schip', 'silo', 'sonde'].includes(k)) { paneel(k); return; } if (k === 'museum' && bestaat(k)) { paneel('verz'); return; }
  const n = Productie.klaar(k).length; if (n && M[k]) { haal(k); return; }
  paneel(''); gekozen = k; dok(); const [x, z] = plaatsen()[k] || [0, 0]; kijk(x + sin(C.yaw) * 4.2, z + cos(C.yaw) * 4.2, min(C.dR, 40)); Klank.stap?.(.5);
}
function haal(k) { const u = Productie.oogst(k); if (!u) return; const e = M[k]?.e; for (const r in u) { if (e) vlieg(e, r, u[r]); zeg(t_('opgehaald', {n: u[r], x: naam(r).toLowerCase()}), 1800); } Klank.binnen(2); navigator.vibrate?.(25); merken(); if (gekozen === k) dok(); else if (les === 1) { les = 2; kies(k); zeg(t_('tik2'), 6000); } }
const tijd = s => s >= 5400 ? `${round(s / 360) / 10} ${t_('uur')}`.replace('.', BT.en ? '.' : ',') : s >= 60 ? `${round(s / 6) / 10} ${t_('min')}`.replace('.', BT.en ? '.' : ',') : `${Math.ceil(s)} ${t_('sec')}`;
// verbeterknop voor een gebouw: wat het kost, hoe lang het duurt, of waarom het nog niet kan
const verbK = k => { const w = Werf.waarom(k), kost = Werf.kosten(k); if (w === 'wfMax') return `<div class="bt af"><strong>${t_('bovenste')}</strong></div>`; if (w === 'wfBezig') return `<div class="bt af"><strong>${t_('wfBezig')}</strong><small>${tijd(Werf.rest(Werf.bw))}</small></div>`; return `<button class="bt" data-wf="${k}" ${w ? 'disabled' : ''}><strong>${t_('wfNaar', {n: Werf.niveau(k) + 1})} · ${tijd(Werf.duur(k))}</strong>${w && w !== 'mist' ? `<small class="rd">${t_(w, {n: Werf.niveau(k) + 1})}</small>` : k === 'koepel' ? '' : `<small>${t_('wfT_' + k)}</small>`}<span class="prs">${prijs(Smid.prijs(kost))}</span></button>`; };
function dok(stil) {
  const k = gekozen, e = $('bdok'); if (!k) return; let h = '';
  if (k === 'bord') {
    h = `<div class="dk"><h3>${t_('bord')}</h3></div><div class="bs">${Productie.bestellingen().map((o, i) => { const ok = Productie.kan(o.v); return `<article class="${ok ? 'ok' : ''}"><h4>${t_('vraagt', {w: t_(o.w)})}</h4><div class="prs">${prijs(o.v)}</div><div class="lo">${ic('kr')}<b>${o.kr}</b>${o.x ? Object.entries(o.x).map(([a, n]) => ic(a) + `<b>${n}</b>`).join('') : ''}</div><div class="kn"><button class="vol" data-lev="${i}" ${ok ? '' : 'disabled'}>${t_('lever')}</button><button class="ander" data-and="${i}" aria-label="${t_('weiger')}"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 9a7.500 7.500 0 0 1 13-2l2 2M20 4v5h-5M19 15a7.500 7.500 0 0 1-13 2l-2-2M4 20v-5h5" stroke="currentColor" stroke-width="2.200" fill="none"/></svg></button></div></article>`; }).join('')}</div>`;
  } else if ((k === 'kas' || k === 'smelter') && bestaat(k)) {
    const n = Productie.niveau(k), pl = Productie.plekken(k), l = Productie.rij(k), nu = Date.now(), vol = l.length >= pl, wb = Werf.bw?.k === k;
    h = `<div class="dk"><h3>${t_(k)}<em>${t_('niveau', {n})}</em></h3><p>${wb ? t_('wfDicht', {n: tijd(Werf.rest(Werf.bw))}) : vol ? t_('vol') : t_(k + 'T')}</p><div class="pls">${Array.from({length: pl}, (_, i) => { const q = l[i]; return q ? `<span class="${q.e <= nu ? 'kl' : ''}" style="--f:${q.e <= nu ? 100 : q.b > nu ? 0 : round((nu - q.b) / (q.e - q.b) * 100)}%">${ic(Productie.uitVan(q.r))}</span>` : '<span class="lg"></span>'; }).join('')}</div></div>
<div class="rc">${Object.entries(Productie.RECEPT).filter(([, q]) => q.w === k).map(([r, q]) => { const ok = !wb && !vol && Productie.open_(r) && Productie.kan(q.in); if (!Productie.open_(r)) return `<button disabled class="dicht_"><span class="gr">${ic(Productie.uitVan(r))}</span><strong>${cap(t_(Productie.uitVan(r)))}</strong><small>${t_('wfVanaf', {n: q.lv})}</small></button>`; return `<button data-rec="${r}" ${ok ? '' : 'disabled'}><span class="gr">${ic(Productie.uitVan(r))}<b>${q.uit}×</b></span><strong>${cap(t_(Productie.uitVan(r)))}</strong><span class="prs">${prijs(q.in)}</span><small>${tijd(Productie.duur(r) / 1000)} · ${t_('voor_' + Productie.uitVan(r))}</small></button>`; }).join('')}
${verbK(k)}</div>`;
  } else if (k === 'koepel') h = `<div class="dk kort"><h3>${t_('koepel')}<em>${t_('niveau', {n: Werf.kop()})}</em></h3><p>${t_('wfT_koepel')}</p>${verbK('koepel')}<button class="wandel" data-wandel="1">${ic('helm')}${t_('rondlopen')}</button></div><div class="rc vijf">${Object.entries(Productie.MOOI).map(([q, n]) => { const h_ = Productie.heeft(q); return `<button data-mooi="${q}" class="${h_ ? 'af' : ''}" ${h_ || Productie.heb('kr') < n ? 'disabled' : ''}>${ic(q, 'groot')}<strong>${t_(q)}</strong>${h_ ? `<small>${t_('staat')}</small>` : `<span class="prs">${prijs({kr: n})}</span>`}</button>`; }).join('')}</div>`;
  else { const q = Smid.BOUW[k]; if (!q) return kies(''); const er = Smid.geb(k), mag = plek === 'maan' || Smid.marsOpen(), p = Smid.prijs(q.k), ok = mag && Smid.kan(p); h = `<div class="dk"><h3>${q.n}</h3><p>${q.t}</p></div>${er ? '' : `<div class="bw"><div class="prs">${prijs(p, Smid.heb)}</div><button class="vol" data-bouw="${k}" ${ok ? '' : 'disabled'}>${ok ? t_('bouw') : mag ? t_('mist') : t_('marsDicht')}</button></div>`}`; }
  h = `<button class="dicht" data-dicht="1" aria-label="${t_('dicht')}"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg></button>` + h;
  if (e.h !== h) { e.h = h; e.innerHTML = h; } e.hidden = false; $('basis').classList.add('metdok');
}
$('bdok').onclick = e => {
  const q = e.target.closest('button')?.dataset; if (!q) return;
  if (q.dicht) return kies(''); if (q.rec && Productie.zetAan(q.rec)) { Klank.binnen(1); navigator.vibrate?.(15); merken(); dok(); if (les === 2) { les = 3; setTimeout(() => { if (!$('basis').hidden) { kies(''); zeg(t_('tik3'), 7000); kijk(PLAATS.bord[0], PLAATS.bord[1]); } }, 900); } }
  if (q.wf && Werf.start(q.wf)) { Klank.bouw(); zeg(t_('wfStart', {n: bNaam(q.wf), t: tijd(Werf.duur(q.wf) || Werf.rest(Werf.bw))}), 3600); merken(); dok(); }
  if (q.wandel) return stap(true);
  if (q.mooi && Productie.koop(q.mooi)) { Klank.bouw(); opbouw(); const s = SIER[q.mooi]; if (s) kijk(s[0] + 1, s[1] + 4, 34); navigator.vibrate?.([20, 50, 40]); dok(); hud(); }
  if (q.bouw && Smid.bouw(q.bouw)) { Klank.bouw(); gebouwd(q.bouw); merken(); kies(''); }
  if (q.and) { Productie.anders(+q.and); Klank.stap?.(.4); merken(); dok(); }
  if (q.lev) { const el = e.target.closest('article'), o = Productie.lever(+q.lev); if (o) { vlieg(el, 'kr', 5); Klank.klaar(); navigator.vibrate?.([20, 40, 20]); if (les) les = 0; zeg(t_('geleverd', {w: t_(o.w), n: o.kr}) + (o.x ? ' ' + t_('extra', {x: Object.entries(o.x).map(([k, n]) => `${n} ${t_(k)}`).join(', ')}) + '.' : ''), 3200); merken(); dok(); } }
};
$('bmerk').onclick = e => { const k = e.target.closest('button')?.dataset.k; if (k) kies(k); };
// waarom zou je erheen gaan? Eén zin per plek.
const REDEN={Moon:'Spring zes keer zo hoog als thuis.',Mercury:'Een enorme zon. Alleen in de schaduw van een rots kun je op adem komen.',Venus:'Zo heet als een pizzaoven. Pak wat je kunt en wegwezen.',Mars:'Volg de stofhozen: waar ze langskomen, waait de grond schoon.',Io:'Lavameren en vallende brokken. De gevaarlijkste maan die er is.',Europa:'Ga op een geiser staan en vlieg mee omhoog.',Ganymede:'Noorderlicht, want dit is de enige maan met een eigen magneetveld.',Callisto:'Een bos van ijstorens onder Jupiter.',Titan:'Met vleugels aan je armen kun je hier echt vliegen.',Pluto:'Blauwe nevel en bergen van ijs, in eeuwige schemer.',enceladus:'Fonteinen uit een warme oceaan, recht de ruimte in.',ceres:'Witte zoutvlekken uit een verborgen zee.',puin:'Bijna gewichtloos: spring van rots naar rots.',ster:'Er groeit iets. En er loopt iets rond.',rood:'Zwarte planten onder een reusachtige rode zon.',blauw:'Fel, heet en vol edelstenen. Schuil op tijd.',ijs:'Oud ijs van voor de planeten.'};
let wk=null;
// hoe compleet een wereld is: mineralen, bijzondere plekken, het eigen onderzoek en de diepe kern
const volledig=p=>{const B=p.wereld||p.bron,l=[...Object.keys(Mineralen.lijst(p)).map(i=>['bk_min',Smid.ken(i),Mineralen.L[i].n,i]),...(B?(Loop.VIND[B]||[]).filter(q=>q.n!=='Yutu-2').map(q=>['bk_plek',Avond.heeft(`l:${B}:${q.n}`),q.n]):[]),...(Eigen.soort(p)?[['bk_ond',!!Smid.s.onderz?.[Uitrusting.sleutel(p)],t_('ue_'+Eigen.soort(p))]]:[]),['bk_kern',!!Smid.s.kern?.[p.naam],t_('bk_kern')],...(Nest.id(p)?[['bk_nest',Nest.heeft(Nest.id(p)),t_('rel_'+Nest.id(p))]]:[])];return{l,f:l.filter(q=>q[1]).length/l.length}};
const wereld_=p=>{const q=volledig(p);return`<button class="leeg" data-wk="terug">‹ ${t_('perWereld')}</button><article class="kies wkop"><h3>${p.naam}<em>${t_('compleet',{n:round(q.f*100)})}</em></h3><i class="tb"><u style="width:${q.f*100}%"></u></i></article>${['bk_min','bk_plek','bk_ond','bk_kern','bk_nest'].map(k=>{const l=q.l.filter(x=>x[0]===k);return l.length?`<h3 class="wk">${t_(k)}</h3><div class="vzl">${l.map(([,ok,n,i])=>ok?`<div class="ok_">${i?`<img src="${b?Mineralen.plaatje(b,i):''}" alt="">`:'<b>✓</b>'}<span>${n}</span></div>`:`<div><b>?</b><span>${k==='bk_min'||k==='bk_plek'||k==='bk_nest'?t_('bk_nog'):n}</span></div>`).join('')}</div>`:''}).join('')}<button class="vol breed" data-plan="${p.naam}">${t_('hkVlieg',{n:p.naam})}</button>`};
// gasreuzen hebben geen grond: daar duik je de wolken in
const GAS={Jupiter:'Duik langs wolken van ammoniak en water, tot waar een sonde in 1995 stilviel.',Saturn:'Val door gele nevel, met ringen boven je hoofd.',Uranus:'De koudste wolken van alle planeten. Ze ruiken naar rotte eieren.',Neptune:'De hardste wind van het zonnestelsel, ruim 2.000 km per uur.'};
// de weg door het spel, meesterstukken en gereedschap, en je voortgang meenemen
const loonD=u=>Object.entries(u).map(([k,n])=>k==='kn'?t_('kennisPlus',{n}):`<span class="pr">${ic(k)}${n}</span>`).join('');
const weg_=()=>`<article class="kies"><h3>${t_('doelK')}<em>${t_('doelDeel',{n:round(Doelen.deel()*100)})}</em></h3><i class="tb"><u style="width:${Doelen.deel()*100}%"></u></i><div class="mps">${(l=>{const eerst=l.findIndex(q=>!Doelen.opgehaald(q[0]));return l.map(([k,f,d,u],i)=>{const op=Doelen.opgehaald(k),ok=f()>=d;return op?`<div class="op"><b>✓ ${t_('mp_'+k)}</b></div>`:i>eerst+3&&!ok?'':`<div class="${ok?'kan':''}"><b>${t_('mp_'+k)}${d>1?` <small>${min(f(),d)}/${d}</small>`:''}</b><span>${loonD(u)}</span>${ok?`<button class="vol" data-mp="${k}">${t_('doelPak')}</button>`:''}</div>`}).join('')})(Doelen.LIJST)}</div>${Doelen.uit()?`<p>${t_('zwaarT')}</p><button class="leeg" data-zwaar="1">${t_(Doelen.zwaar()?'eindZu':'eindZ')}</button>`:''}</article>`;
const dag_=()=>tekst._dag();
let meld2='',zeker=0;const mee_=()=>Proef.aan?'':`<article><h3>${t_('meeneemK')}</h3><p>${t_('meeneemT')}</p><button class="leeg" data-code="1">${t_('meeneemC')}</button><textarea id="codeveld" rows="2" aria-label="${t_('meeneemP')}" placeholder="${t_('meeneemP')}"></textarea><button class="leeg" data-laad="1">${t_(zeker?'meeneemZ':'meeneemL')}</button>${meld2?`<p class="kopt">${meld2}</p>`:''}</article>`;
const ger_=()=>`<article><h3>${t_('gerK')}<em>${Bezig.GER.filter(Bezig.heeft).length}/${Bezig.GER.length}</em></h3><p>${t_('gerT')}</p><div class="mps">${Bezig.GER.map(k=>`<div class="${Bezig.heeft(k)?'op':''}"><b>${Bezig.heeft(k)?'✓ ':''}${t_('ger_'+k)}</b><small>${t_('gert_'+k)}</small></div>`).join('')}</div></article>`;
const meester_=()=>`<article class="kies"><h3>${t_('mstK')}<em>${Nest.aantal()}/${Nest.PLEK.length}</em></h3><p>${t_('mstT')}</p></article><div class="delen">${Object.entries(Nest.MEESTER).map(([k,l])=>{const h=Nest.meester(k),ok=Nest.kan(k);return`<article class="deel ${h?'af':''}"><h3>${t_('mst_'+k)}</h3><p>${t_('mstt_'+k)}</p>${h?`<p class="klaarb">✓ ${t_('utAf')}</p>`:`<ul class="rels">${l.map(q=>`<li class="${Nest.heeft(q)?'ok':''}" style="--c:#${Nest.ZIEN[q][0].toString(16).padStart(6,'0')}"><i></i>${Nest.heeft(q)?t_('rel_'+q):`? ${plekNaam(q)}`}</li>`).join('')}</ul><button class="${ok?'vol':'leeg'}" data-mst="${k}" ${ok?'':'disabled'}>${t_(ok?'mstDoe':'mist')}</button>`}</article>`}).join('')}</div>`;
const plekNaam=q=>Smid.bekend().find(p=>Uitrusting.sleutel(p)===q)?.naam||'?';
const verz0=()=>tekst._v();
const tekst={verz(){if(wk)return wereld_(wk);return verz0()+ger_()},
_v(){const al=Mineralen.alle,h=al.filter(Smid.ken),waar=i=>Object.keys(Mineralen.W).find(k=>Mineralen.W[k][i]),wn=k=>({puin:'planetoïden',komeet:'kometen',ster:'een ster zoals de zon',rood:'een rode reus',blauw:'een blauwe reus',rest:'een sterrenalarm',wit:'een sterrenalarm',kilo:'een sterrenalarm',ceres:'Ceres',enceladus:'Enceladus',nevel:'een nevel',Moon:'de maan'}[k]||App.obj['p:'+k]?.naam||App.obj['m:'+k]?.naam||k),q=kz&&Mineralen.L[kz];return`<h3 class="wk">${t_('perWereld')}</h3><div class="wkr">${Smid.bekend().map((p,i)=>{const q=volledig(p);return`<button data-wk="${i}" style="--p:${q.f*100}%"><i>${p.wereld?`<img src="tex/mini-${WERELD[p.wereld].model}.webp" alt="">`:`<u style="background:${p.o?.c?`radial-gradient(circle at 35% 35%,#fff,rgb(${p.o.c}) 45%)`:'radial-gradient(circle at 35% 35%,#b5a58f,#4a4038)'}"></u>`}</i><b>${p.naam}</b><span>${q.f===1?'✓':round(q.f*100)+'%'}</span></button>`}).join('')}</div><h3 class="wk">${t_('bk_min')}</h3><p class="kopt">${h.length} van ${al.length} mineralen gevonden${Smid.s.kernen?`, ${BT.t('kernen',{n:Smid.s.kernen})}`:''}${Object.keys(Smid.s.wez||{}).length?`, en ${Object.keys(Smid.s.wez).length} van ${Object.keys(Wezens.INFO).length} wezens gezien`:''}.</p>${q&&Smid.ken(kz)?`<article class="kies vz1"><img src="${b?Mineralen.plaatje(b,kz):''}" alt=""><div><h3>${q.n}</h3><p>${q.t}</p><p class="fijn">${Smid.s.min[kz]} keer opgeraapt.</p></div></article>`:''}<div class="vzl">${[...h,...al.filter(i=>!Smid.ken(i))].map(i=>Smid.ken(i)?`<button data-mz="${i}"><img src="${b?Mineralen.plaatje(b,i):''}" alt=""><span>${Mineralen.L[i].n}</span></button>`:`<div><b>?</b><span>${i==='grotkristal'?'In grotten':waar(i)?'Bij '+wn(waar(i)):'Nog onbekend'}</span></div>`).join('')}</div>${Object.keys(Smid.s.wez||{}).map(i=>{const w=Wezens.INFO[i];return`<article><h3>${w.n}<em>verzonnen, maar denkbaar</em></h3><p>${w.t||'Een plant die zijn bladeren naar de ster draait.'}</p></article>`}).join('')}`},
lab(){const kn=Uitrusting.kennis(),mis=(l)=>Object.entries(l).filter(([s,a])=>Productie.heb(s)<a).map(([s,a])=>[`${Productie.heb(s)}/${a} ${naam(s)}`,WAAR[s]||'']);
 const L=[...Object.entries(Uitrusting.ONTWIKKEL).map(([k,q])=>({k,d:'ut',h:Uitrusting.heeft(k),ok:Uitrusting.kanO(k),n:t_('ut_'+k),t:t_('utt_'+k),kost:`${q.n} ${t_('kennisK').toLowerCase()} · ${Object.entries(q.k).map(([s,a])=>a+' '+naam(s)).join(' · ')}`,nodig:[...(kn<q.n?[[`${kn}/${q.n} ${t_('kennisK').toLowerCase()}`,t_('waarKennis')]]:[]),...mis(q.k),...(q.eis&&!Smid.geb(q.eis)?[[t_('utEis'),'']]:[])]})),
  ...Object.entries(Eigen.TECH).map(([k,q])=>({k,d:'tech',h:Eigen.heeft(k),ok:Eigen.kan(k),n:t_('t_'+k),t:t_('tt_'+k),kost:`1 ${t_('mon_'+q.mon).toLowerCase()} (${t_('jeHebt',{n:Eigen.mon(q.mon)})})`,nodig:Eigen.mon(q.mon)?[]:[[t_('mon_'+q.mon),t_('monW_'+q.mon)]]}))];
 const r=q=>q.h?3:q.ok?0:q.nodig.length<=1?1:2;L.sort((a,b)=>r(a)-r(b));const nu=L.filter(q=>q.ok).length;
 return`<article class="kies"><h3>${t_('labK')}<em>${t_('kennisN',{n:kn})}</em></h3><p>${t_('labUit')}</p></article><div class="delen">${L.map(q=>`<article class="deel ${q.h?'af':q.ok?'kan':''}"><h3>${q.n}</h3><p>${q.t}</p>${q.h?`<p class="klaarb">✓ ${t_('utAf')}</p>`:q.ok?`<p class="kst">${q.kost}</p><button class="vol" data-${q.d}="${q.k}">${t_('maak')}</button>`:`<ul class="ndg">${q.nodig.map(([a,w])=>`<li><b>${a}</b>${w?`<span>${w}</span>`:''}</li>`).join('')}</ul>`}</article>`).join('')}</div>${meester_()}`},
taak(){return weg_()+dag_()+mee_()},
_dag(){const l=Smid.taken(),af=l.filter(t=>t.af).length;return(win?`<article class="kies"><h3>Beloning</h3><div class="stoffen">${Smid.rij(win.b)}</div>${win.alle?'<p>Alle drie klaar! Extra: 3 silicium en 3 zuurstof.</p>':''}</article>`:'')+l.map((t,i)=>{const d=t.k&&Smid.DOE[t.k],lv=t.k?null:Smid.LEVER[t.lv],k=Smid.taakKlaar(t);return`<article class="${t.af?'af':k?'kies':''}"><h3>${d?d.n:lv[0]}${t.af?'<em>klaar</em>':d?.x?`<em>${min(t.n,d.x)} van ${d.x}</em>`:''}</h3>${t.af?'':`${d?`<p>${d.t}</p>`:`<div class="stoffen">${Smid.kost(lv[1],1)}</div>`}<p class="loon">Je krijgt ${Smid.rij(Smid.loon(t))}</p>${k?`<button class="vol" data-i="${i}">${d?'Beloning pakken':'Leveren'}</button>`:d?.ga?`<button class="leeg" data-ga="${d.ga}">${d.ga==='p:Moon'||d.ga==='p:Mars'?'Landen':'Vlieg erheen'}</button>`:d?.tab?`<button class="leeg" data-tab="${d.tab}">Naar ${d.tab==='schip'?'je pak':'je sonde'}</button>`:lv?'<button class="leeg" disabled>Nog niet genoeg</button>':''}`}</article>`}).join('')+`<p class="fijn">Alle drie klaar? Dan krijg je een extraatje en liggen er meteen drie nieuwe.</p>`},
schip(){const h=Uitrusting.heel(),hk=Uitrusting.herstelK(),deel=k=>{const q=Smid.SCHIP[k],l=Smid.lvl(k),v=q.k[l],w=Werf.pakWaarom(k),wb=Werf.pw?.k===k,nw=!w&&Smid.PAK.includes(k)?Werf.erbij(k):[],a=l>=(k==='ruim'?2:3)&&!['motor','straling'].includes(k);return`<article class="deel"><h3>${t_('sch_'+k)}<em class="pun">${[0,1,2,3,4].map(i=>`<i class="${i<l?'aan':''}"></i>`).join('')}</em></h3><p>${t_('scht_'+k)}</p><p class="kan3 ${a?'ok':''}">${t_('scha_'+k)}${a?` ${t_('niveau3')} ✓`:''}</p>${wb?`<div class="wfb"><i><u style="width:${Werf.deel(Werf.pw)*100}%"></u></i><span>${t_('wfWerk',{n:l+1})} · ${tijd(Werf.rest(Werf.pw))}</span></div>`:v?`${nw.length?`<p class="wfnw">${t_('wfErbij',{n:nw.join(', ')})}</p>`:''}<div class="prs">${prijs(Smid.prijs(v))}</div><button class="${w?'leeg':'vol'}" data-s="${k}" ${w?'disabled':''}>${w&&w!=='mist'?t_(w,{n:Werf.kop()+1}):`${t_('wfNaar',{n:l+1})} · ${tijd(Werf.pakDuur(k))}`}</button>`:'<p class="klaarb">Beter kan niet.</p>'}</article>`};
return(h<1?`<article class="kies"><h3>${t_('pakHeel',{n:round(h*100)})}</h3><p>${t_('pakHeelT')}</p><div class="stoffen">${Smid.kost(hk,1)}</div><button class="${Smid.kan(hk)?'vol':'leeg'}" data-heel="1" ${Smid.kan(hk)?'':'disabled'}>${t_('pakHerstel')}</button></article>`:'')+`<article class="kies"><h3>${t_('wfPakK')}<em>${Werf.haalbaar().length}/${Smid.bekend().length}</em></h3><p>${t_('wfPakT',{n:Werf.pakMax()})}</p></article><h3 class="wk">${t_('kopPak')}</h3><div class="delen">${Smid.PAK.map(deel).join('')}</div><h3 class="wk">${t_('kopSet')}</h3><div class="delen">${Object.entries(Uitrusting.SETS).map(([k,q])=>{const he=Uitrusting.heeftSet(k),aan=Uitrusting.set()===k,ok=Productie.kan(q.k);return`<article class="deel ${aan?'kies':''}"><h3 style="color:${q.c}">${t_('set_'+k)}${aan?`<em>${t_('setAan')}</em>`:''}</h3><p>${t_('sett_'+k)}</p>${he?`<button class="${aan?'leeg':'vol'}" data-set="${k}">${t_(aan?'setUit':'setDraag')}</button>`:`<div class="prs">${prijs(q.k)}</div><button class="${ok?'vol':'leeg'}" data-set="${k}" ${ok?'':'disabled'}>${t_(ok?'setMaak':'mist')}</button>`}</article>`}).join('')}</div><h3 class="wk">${t_('kopSchip')}</h3><div class="delen">${['boor','ruim','motor'].map(deel).join('')}</div>`+waar()},
sonde(){const s=Smid.s.sonde;if(Smid.sondeKlaar())return`<article class="kies"><h3>Je sonde is terug van ${Smid.SONDE[s.k].n}</h3><button class="vol" data-h="1">Uitladen</button></article>`;if(s){const m=Math.ceil((s.t-Date.now())/6e4);return`<article><h3>Onderweg naar ${Smid.SONDE[s.k].n}</h3><p>Terug na nog ${s.v??3} ${(s.v??3)===1?'vlucht':'vluchten'}, of over ${m>=60?`${Math.floor(m/60)} uur en ${m%60} min`:`${m} min`}.</p></article>`}return(buit?`<article class="kies"><h3>Uitgeladen</h3><div class="stoffen">${Smid.rij(buit.u)}</div><p>${buit.t}</p></article>`:'')+'<p>Na drie vluchten van jou is hij terug, of na acht uur als je niet speelt.</p>'+Object.entries(Smid.SONDE).map(([k,q])=>{const d=q.eis&&!Smid.geb(q.eis);return`<article><h3>${q.n}</h3><p>${d?'Hiervoor heb je een antenne nodig.':'Brengt mee: '+Object.keys(q.b).map(a=>Smid.STOF[a].n.toLowerCase()).join(' en ')+'.'}</p><button class="${d?'leeg':'vol'}" data-v="${k}" ${d?'disabled':''}>Wegsturen</button></article>`}).join('')}};
const WAAR={ijzer:'Planetoïden, de maan, Mars',ijs:'IJsmanen, kometen, Pluto',koolstof:'Je kas, Mercurius, Titan, rode reuzen',zuurstof:'Je kas, de maan, Venus, blauwe reuzen',silicium:'Mars, Io, blauwe reuzen',titaan:'De maan en Venus, blauwe reuzen',goud:'Psyche en andere planetoïden, of sterrenalarm',licht:'Landen bij een ster, of er zelf een scannen met de camera',kristal:'Grotten, op elke wereld waar een grot staat',zwavel:'Io, bij de vulkanen',vluchtig:'Pluto en Titan',plaat:'Je smelterij, van ijzer',glas:'Je smelterij, van silicium'};
const waar=()=>`<h3 class="wk">Waar vind je wat?</h3><ul class="waar">${Object.entries(WAAR).filter(([k])=>Smid.STOF[k]).map(([k,t])=>`<li>${Smid.rij({[k]:' '}).replace('  ',' ')}<span>${t.replace('Ijs','IJs')}</span></li>`).join('')}</ul><p class="fijn">De natuur maakt deze stoffen echt op deze plekken. Over planeten bij verre sterren weten we weinig: die landschappen zijn verzonnen.</p>`;
let buit=null,win=null,wl=[],kz='';
// ---- het paneel rechts, voor wat echt een lijst is: waarheen, wat je vond, je schip
// bouwen: alles wat je kunt neerzetten op één plek, met wat het doet
tekst.winkel = () => { const kaart = (k, q) => { const n = Werf.niveau(k), w = Werf.waarom(k), wb = Werf.bw?.k === k, kost = Werf.kosten(k); return `<article class="deel ${w === 'wfMax' || n && !Werf.VER[k] ? 'af' : !w ? 'kan' : ''}"><h3>${q.n}${n ? `<em>${t_('niveau', {n})}</em>` : ''}</h3><p>${q.t}${Werf.VER[k] ? ' ' + t_('wfT_' + k) : ''}</p>${wb ? `<div class="wfb"><i><u style="width:${Werf.deel(Werf.bw) * 100}%"></u></i><span>${t_('wfBezig')} · ${tijd(Werf.rest(Werf.bw))}</span></div>` : n && !Werf.VER[k] ? `<p class="klaarb">✓ ${t_('staat')}</p>` : w === 'wfMax' ? `<p class="klaarb">✓ ${t_('bovenste')}</p>` : `<div class="prs">${prijs(Smid.prijs(kost))}</div><button class="${w ? 'leeg' : 'vol'}" data-bouw="${k}" ${w ? 'disabled' : ''}>${w && w !== 'mist' ? t_(w, {n: n + 1}) : `${t_(n ? 'wfNaar' : 'bouw', {n: n + 1})} · ${tijd(Werf.duur(k))}`}</button>`}</article>`; }, B = Object.entries(Smid.BOUW), maan = B.filter(([, q]) => !q.op), mars = B.filter(([, q]) => q.op), nm = maan.filter(([k]) => Smid.geb(k)).length;
  return `<p class="kopt">${t_('bouwT')}</p>${kaart('koepel', {n: t_('koepel'), t: ''})}<h3 class="wk">${t_('maanBasis')}<em> ${nm}/${maan.length}</em></h3><div class="delen">${maan.sort((a, c) => Smid.geb(a[0]) - Smid.geb(c[0])).map(([k, q]) => kaart(k, q)).join('')}</div><h3 class="wk">${t_('marsBasis')}</h3>${Smid.marsOpen() ? `<div class="delen">${mars.map(([k, q]) => kaart(k, q)).join('')}</div>` : `<p class="kopt">${t_('marsLater', {n: maan.length - nm})}</p>`}<h3 class="wk">${t_('versier')}</h3><div class="delen">${Object.entries(Productie.MOOI).map(([q, n]) => { const h_ = Productie.heeft(q); return `<article class="deel ${h_ ? 'af' : ''}"><h3>${t_(q)}</h3>${h_ ? `<p class="klaarb">✓ ${t_('staat')}</p>` : `<div class="prs">${prijs({kr: n})}</div><button class="${Productie.heb('kr') >= n ? 'vol' : 'leeg'}" data-mooi="${q}" ${Productie.heb('kr') < n ? 'disabled' : ''}>${t_('koop')}</button>`}</article>`; }).join('')}</div>`; };
tekst.silo = () => { const v = (l, f) => `<div class="vr">${l.map(k => `<div>${ic(k)}<b>${Proef.aan ? '∞' : f(k)}</b><span>${naam(k)}</span></div>`).join('')}</div>`; return `<h3 class="wk">${t_('spullen')}</h3>${v(Productie.SPUL, Productie.heb)}<h3 class="wk">${t_('voorraad')}</h3>${v(Object.keys(Smid.STOF), Smid.heb)}<h3 class="wk">${t_('handelK')}</h3><p class="kopt">${t_('handelT')}</p><div class="hdl">${Object.keys(Productie.KOOP).map(k => [k, Productie.prijsVan(k)]).map(([k, p]) => `<button data-koop="${k}" ${Productie.heb('kr') < p ? 'disabled' : ''}>${ic(k)}<b>5 ${naam(k)}</b><span>${ic('kr')}${p}</span></button>`).join('')}</div>${waar()}`; };
const TITEL = {winkel: 'bouwK', pad: 'pad', verz: 'boek', taak: 'boek', lab: 'boek', silo: 'silo', schip: 'schip', sonde: 'sonde'};
function teken() {
  if (!tab) return; const boek = ['verz', 'taak', 'lab'].includes(tab), a = Smid.alarm(), m = Smid.geb('antenne') && Smid.alarm(Avond.dag() + 1);
  $('bkop').innerHTML = boek ? ['verz', 'lab', 'taak'].map(q => `<button data-tab="${q}" aria-pressed="${q === tab}" class="${(q === 'taak' && (Smid.takenOpen() || Doelen.klaar().length) || q === 'lab' && (Eigen.open() || Uitrusting.open() || Nest.open())) ? 'punt' : ''}">${t_(q === 'verz' ? 'vondsten' : q === 'lab' ? 'lab' : 'doelen')}</button>`).join('') : `<h2>${t_(TITEL[tab])}</h2>`;
  $('binh').innerHTML = (tab === 'pad' ? a ? `<p class="al">Vanavond is er sterrenalarm: ${a.n}.</p>` : m ? '<p class="al">Je antenne vangt iets op: morgen is er sterrenalarm.</p>' : '' : '') + tekst[tab](); hud();
}
// waarheen: het plan vult het hele scherm
const ACTIES = {pak: () => paneel('schip'), ga: p => ga(p), gas: g => { cancelAnimationFrame(raf); App.loop(g, weer); }, route: () => weg(() => App.reis(Avond.bestemming(Avond.dag()), {vanavond: Avond.dag(), spel: 1})), alarm: () => weg(() => App.reis(Smid.alarmDoel(Smid.alarm()), {spel: 1}))};
// alles gehaald: het slot
function eind() { Smid.s.eind = 1; Smid.bewaar(); const e = $('beind'), S = Smid.s; e.innerHTML = `<div><h2>${t_('eindK')}</h2><p>${t_('eindT')}</p><dl>${[[S.vl || 0, 'eindL'], [S.dn || 0, 'eindD'], [S.kernen || 0, 'eindC'], [Object.keys(S.min || {}).length, 'eindM']].map(([n, k]) => `<div><dt>${n}</dt><dd>${t_(k)}</dd></div>`).join('')}</dl><p>${t_('zwaarT')}</p><div class="kn_"><button class="vol" data-e="z">${t_('eindZ')}</button><button class="leeg" data-e="v">${t_('eindV')}</button></div></div>`; e.hidden = false; Klank.klaar(); }
$('beind').onclick = e => { const k = e.target.closest('button')?.dataset.e; if (!k) return; if (k === 'z') Doelen.zetZwaar(true); $('beind').hidden = true; teken(); };
$('bdoel').onclick = () => { wk = null; paneel('taak'); };
function paneel(k) { zeker = 0; meld2 = ''; Plan.dicht(); if (k === 'pad') { paneel(''); kies(''); Plan.open(App, b, ACTIES); return; } tab = k === 'bouw' ? '' : k; $('bpan').hidden = !tab; $('basis').classList.toggle('metpan', !!tab); if (tab) { kies(''); teken(); $('binh').scrollTop = 0; const p = {schip: 'schip', silo: 'silo', sonde: 'sonde'}[tab]; const q = p && plek === 'maan' ? PLAATS[p] : [0, 2], s = cam ? (p ? .3 : .34) * min(C.dR, 41) : 0; if (p) C.dR = min(C.dR, 41); kijk(q[0] + cos(C.yaw) * s, q[1] - sin(C.yaw) * s); } }
async function open(app, t) {
  App = app; $('basis').hidden = false; const nieuw = Productie.begin(); Productie.rechtzetten(); kies(''); buit = win = null; plek = 'maan'; paneel(t || ''); $('bpad').innerHTML = ic('raket') + t_('pad'); const naPlan = t === 'pad'; $('bboek').innerHTML = ic('boek') + t_('boek'); $('bbouw').innerHTML = ic('hamer') + t_('bouwK'); stap(false); werf(); hud();
  const eerst = !sc, ik_ = eerst ? await Laden.open(t_('basisN'), 'plan/basis.webp') : 0;
  try {
    if (eerst) await Laden.stap(.1, 'ld_motor'); b ??= await Reis.doos(); Laden.volg(b.T); if ($('basis').hidden) return; if (eerst) await Laden.stap(.35, 'ld_basis');
    if (!ren) { ren = new b.T.WebGLRenderer({canvas: $('bcv'), antialias: true, powerPreference: 'high-performance'}); ren.setPixelRatio(min(devicePixelRatio || 1, 2)); ren.shadowMap.enabled = true; ren.shadowMap.type = b.T.PCFSoftShadowMap; ren.toneMapping = b.T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.2; maak(); }
    sfeer(); opbouw(); maat(); Object.assign(C, {x: 0, z: 3, dx: 0, dz: 3, R: ver() * 1.25, dR: ver()}); draai(); merken(); if (eerst) { cancelAnimationFrame(raf); await Laden.stap(.7, 'ld_licht'); await Laden.verf(ren, sc, cam); await Laden.plaatjes(); if ($('basis').hidden) return Laden.klaar(ik_); t0 = performance.now(); draai(); Laden.klaar(ik_); }
    if (tab === 'verz') teken(); if (naPlan && Plan.aan) Plan.open(App, b, ACTIES); welkom();
    if (nieuw || Smid.s.les_) { Smid.s.les_ = 0; les = 1; zeg(t_('tik'), 9000); kijk(PLAATS.kas[0] - 3, PLAATS.kas[1]); }
  } catch (e) { console.warn('basis', e); Laden.stop(); $('bcv').style.display = 'none'; }
}
const weg = f => { stap(false); paneel(''); kies(''); App.terug(f); };
const draai = () => { cancelAnimationFrame(raf); t0 = performance.now(); raf = requestAnimationFrame(lus); };
const herstel = () => { if (sc) { sfeer(); opbouw(); maat(); } };
function dicht() { Laden.stop(); Instel.dicht(); cancelAnimationFrame(raf); $('basis').hidden = true; }
function gebouwd(k) { if (!sc) return; opbouw(); const g = groep.children.find(q => q.naam === k); if (g) pop = {g, t: 0, s: g.scale.x}; const p = plaatsen()[k]; if (p) kijk(p[0], p[1]); navigator.vibrate?.([20, 50, 40]); }
function werf() { $('bmars').textContent = t_(plek === 'maan' ? 'mars' : 'maan'); $('bmars').hidden = plek === 'maan' && !Smid.marsOpen() && !Object.keys(Smid.BOUW).some(k => Smid.BOUW[k].op && Smid.geb(k)); }
function wissel(p) { const l = !!ik; stap(false); plek = p; kies(''); for (const k in M) { M[k].e.remove(); delete M[k]; } if (sc) { sfeer(); opbouw(); kijk(0, 3, ver()); } werf(); if (l) stap(true); }
const weer = () => { if (!$('basis').hidden && sc) { Productie.rechtzetten(); paneel(''); opbouw(); maat(); draai(); merken(); } };
// de allereerste keer: je staat in je basis op de maan, en de eerste tocht is gewoon naar buiten
function welkom() { const e = $('bwelkom'); if ((Smid.s.vl || 0) > 0 || Smid.s.welkom) { e.hidden = true; return; } e.innerHTML = `<h2>${t_('wkK')}</h2><p>${t_('wkT')}</p><div><button data-w="uit">${t_('wkUit')}</button><button class="leeg" data-w="kijk">${t_('wkKijk')}</button></div>`; e.hidden = false;
  e.onclick = ev => { const w = ev.target.closest('[data-w]')?.dataset.w; if (!w) return; e.hidden = true; Smid.s.welkom = 1; Smid.bewaar(); if (w === 'uit') { const o = App.obj['p:Moon']; ga(Smid.bekend().find(x => x.o === o) || Smid.plek({n: o.naam, w: 'Moon', o})); } }; }
function ga(p) { if (!Smid.haalt(p)) { App.meld(Smid.heb('ijs') ? 'Te weinig brandstof en water. Vlieg eerst naar een ijswereld dichterbij, of haal water op de maan.' : 'Je tank is te leeg. De maan haal je altijd, en daar ligt ijs.'); return; } cancelAnimationFrame(raf); App.veld(p, {}, weer); }
$('binh').onclick = e => {
  const q = e.target.closest('button')?.dataset; if (!q) return;
  if (q.wk) { wl = Smid.bekend(); wk = q.wk === 'terug' ? null : wl[+q.wk]; teken(); $('binh').scrollTop = 0; return; }
  if (q.tech) { if (Eigen.onderzoek(q.tech)) { Klank.klaar(); navigator.vibrate?.([20, 50, 40]); zeg(t_('labOk'), 4200); } teken(); return; }
  if (q.ruil) { if (Productie.ruil()) Klank.binnen(1); teken(); return; }
  if (q.mz) { kz = kz === q.mz ? '' : q.mz; teken(); $('binh').scrollTop = 0; return; }
  if (q.mp) { if (Doelen.pak(q.mp)) { Klank.klaar(); navigator.vibrate?.([20, 50, 40]); } teken(); merken(); if (Doelen.uit() && !Smid.s.eind) eind(); return; }
  if (q.mst) { if (Nest.maak(q.mst)) { Klank.klaar(); navigator.vibrate?.([30, 50, 30, 50, 120]); } teken(); return; }
  if (q.zwaar) { Doelen.zetZwaar(!Doelen.zwaar()); Klank.bouw(); teken(); return; }
  if (q.code) { const c = Doelen.code(), k = () => { meld2 = t_('meeneemOk'); teken(); }; navigator.clipboard?.writeText(c).then(k, () => { $('codeveld').value = c; $('codeveld').select(); }) ?? ($('codeveld').value = c); return; }
  if (q.laad) { const c = $('codeveld').value; if (!zeker) { zeker = 1; meld2 = ''; teken(); $('codeveld').value = c; return; } zeker = 0; if (Doelen.leesCode(c)) return location.reload(); meld2 = t_('meeneemF'); teken(); return; }
  if (q.koop) { if (Productie.koopStof(q.koop)) { Klank.binnen(1); hud(); } teken(); return; }
  if (q.bouw) { const k = q.bouw, d = Werf.duur(k); if (Werf.start(k)) { const op = Smid.BOUW[k]?.op; Klank.bouw(); paneel(''); if ((op ? 'mars' : 'maan') !== plek) wissel(op ? 'mars' : 'maan'); else if (sc) opbouw(); const p = plaatsen()[k]; if (p) kijk(p[0], p[1]); merken(); if (Werf.bw) zeg(t_('wfStart', {n: bNaam(k), t: tijd(d)}), 4200); } else teken(); return; }
  if (q.mooi) { if (Productie.koop(q.mooi)) { Klank.bouw(); paneel(''); if (sc) opbouw(); const s = SIER[q.mooi]; if (s) kijk(s[0] + 1, s[1] + 4, 34); hud(); } return; }
  if (q.heel) { if (Uitrusting.herstel()) Klank.bouw(); teken(); return; }
  if (q.set) { if (Uitrusting.heeftSet(q.set)) Uitrusting.draag(q.set); else Uitrusting.maakSet(q.set); Klank.bouw(); teken(); return; }
  if (q.ut) { if (Uitrusting.ontwikkel(q.ut)) { Klank.klaar(); navigator.vibrate?.([20, 50, 40]); } teken(); return; }
  if (q.s && Smid.verbeter(q.s)) { Klank.bouw(); zeg(t_('wfPakStart', {t: tijd(Werf.rest(Werf.pw))}), 3600); teken(); hud(); }
  if (q.v && Smid.stuur(q.v)) { Klank.start(); buit = null; paneel(''); lanceer(); navigator.vibrate?.([30, 40, 200]); }
  if (q.i != null) { win = Smid.innen(+q.i); if (win) { Klank.klaar(); navigator.vibrate?.([20, 40, 20]); teken(); $('binh').scrollTop = 0; } }
  if (q.ga) { const o = App.obj[q.ga], p = Smid.bekend().find(x => x.o === o); if (p) ga(p); else weg(() => App.reis(o, {spel: 1})); }
  if (q.plan) { paneel('pad'); Plan.kies(q.plan); return; }
  if (q.tab) paneel(q.tab); if (q.h) { Klank.binnen(2); buit = Smid.haalSonde(); teken(); if (sc) { opbouw(); merken(); } }
};
$('bkop').onclick = e => { const k = e.target.closest('button')?.dataset.tab; if (k) { wk = null; paneel(k); } };
$('bhud').onclick = e => { if (e.target.closest('[data-instel]')) return Instel.toon(false); if (e.target.closest('[data-hemel]')) return weg(); if (e.target.closest('[data-proef]')) { Smid.wisselProef(); les = 0; Productie.begin(); Productie.rechtzetten(); paneel(''); wissel('maan'); if (sc) merken(); hud(); zeg(t_(Proef.aan ? 'proefJa' : 'proefNee'), 5200); Klank.binnen(1); return; } const k = e.target.closest('button')?.dataset.p; if (k) paneel(tab === k ? '' : k); };
$('bpad').onclick = () => paneel('pad'); $('bbouw').onclick = () => paneel(tab === 'winkel' ? '' : 'winkel'); $('bboek').onclick = () => { wk = null; paneel(Eigen.open() || Uitrusting.open() ? 'lab' : Smid.takenOpen() ? 'taak' : 'verz'); }; $('bpdicht').onclick = () => paneel(''); $('bmars').onclick = () => wissel(plek === 'maan' ? 'mars' : 'maan'); $('bterug').onclick = () => weg();
// terugknop van de telefoon: eerst dicht wat openstaat
function terug() { if (Instel.dicht()) return true; if ($('basis').hidden) return false; if (Plan.dicht()) return true; const l = !tab && !gekozen && ik; if (l) { stap(false); return true; } if (tab) { paneel(''); return true; } if (gekozen) { kies(''); return true; } return false; }

// ---- vingers
{ const c = $('bcv'), v = new Map(); let weg = 0, knijp = 0; c.style.touchAction = 'none';
  const maal = () => 2 * C.R * tan(cam.fov * PI / 360) / c.clientHeight;
  c.onpointerdown = e => { if (!cam) return; if (s) { try { c.setPointerCapture(e.pointerId); } catch {} return Basis_vinger.neer(e); } v.set(e.pointerId, Scherm.xy(e)); if (v.size === 1) weg = 0; else { weg = 99; const [p, q] = [...v.values()]; knijp = hypot(p[0] - q[0], p[1] - q[1]); } try { c.setPointerCapture(e.pointerId); } catch {} };
  c.onpointermove = e => { if (s) return Basis_vinger.beweeg(e); const o = v.get(e.pointerId); if (!o) return; const p = Scherm.xy(e); v.set(e.pointerId, p); if (v.size === 2) { const [a, q] = [...v.values()], d = hypot(a[0] - q[0], a[1] - q[1]); if (knijp > 20 && d > 20) kijk(C.dx, C.dz, C.dR * knijp / d); knijp = d; return; }
    const dx = p[0] - o[0], dy = p[1] - o[1]; weg += abs(dx) + abs(dy); if (weg < 7) return; const m = maal(), y = dy * m / sin(C.el), x = dx * m; kijk(C.dx - cos(C.yaw) * x - sin(C.yaw) * y, C.dz + sin(C.yaw) * x - cos(C.yaw) * y); };
  const los = e => { if (s) return Basis_vinger.los(e); const p = v.get(e.pointerId); v.delete(e.pointerId); if (!p || e.type !== 'pointerup' || weg > 8 || !groep) return; const ra = new b.T.Raycaster(); ra.setFromCamera(new b.T.Vector2(p[0] / c.clientWidth * 2 - 1, 1 - p[1] / c.clientHeight * 2), cam); let k = ''; for (const h of ra.intersectObjects(groep.children, true)) { let o = h.object; while (o && o.naam === undefined) o = o.parent; if (o?.naam) { k = o.naam; break; } } if (k) kies(k); else { kies(''); paneel(''); } };
  c.onpointerup = c.onpointercancel = los; c.onwheel = e => { e.preventDefault(); kijk(C.dx, C.dz, C.dR * (1 + e.deltaY * .001)); }; }
return {get ren() { return ren; }, get cam() { return cam; }, herstel, REDEN, GAS, volledig, open, dicht, terug, kies, paneel, kijk, get sc() { return sc; }, get tab() { return tab; }, get gekozen() { return gekozen; }, get s_() { return s; }, get ik() { return s && [s.x, s.z]; }, zet(x, z, k) { s.x = x; s.z = z; s.y = h0(x, z); const p = plaatsen()[k]; if (p) s.yaw = s.draai = atan2(p[0] - x, p[1] - z); }};
})();
