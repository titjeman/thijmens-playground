// De wereld van de basis: maangrond, licht, aarde aan de hemel, gebouwen, planten, versieringen en alles wat leeft.
// basis.js bedient hem en tekent de knoppen. Assen: x naar rechts, z naar de speler toe. De camera kijkt altijd dezelfde kant op.
const BasisWereld = (() => {
const {min, max, sin, cos, PI, random, hypot, exp, atan2, abs, floor, sqrt} = Math, G2 = 2 * PI;
const {PLAATS, PUNT, LIJN, DEUR} = Plattegrond; // waar alles staat, staat in plattegrond.js
const NIV = ['koepel', 'kas', 'silo', 'smelter', 'keuken', 'werkplaats', 'lab', 'zon', 'ijsput'];
let T = null, b = null, ren = null, sc = null, cam = null, groep = null, bouw = {}, state = {}, tikkers = [], kratertjes = [];
const hs = (x, z) => { const s = sin(x * 127.1 + z * 311.7) * 43758.5453; return s - floor(s); };
const DAL = [[-30, 8, 5], [31, -10, 6], [30, 16, 4.500], [-33, -20, 7], [-10, -42, 6], [16, -44, 8], [-18, 34, 6], [14, 33, 5], [-42, -4, 6], [44, 4, 7], [0, 42, 6], [-28, -44, 7], [36, -34, 6]];
function hoogte(x, z) { // binnen het terrein vlak, daarbuiten heuvels en kraters, en verderop buigt de maan weg
  const dx = max(0, abs(x) - 27), dz = z > 25 ? z - 25 : z < -33 ? -33 - z : 0, d = hypot(dx, dz), v = min(1, d / 5); if (!v) return 0;
  let y = (.55 * sin(x * .21 + 1) * cos(z * .19) + .3 * sin(x * .5 + z * .33)) * v; for (const [a, c, r] of DAL) { const q = hypot(x - a, z - c) / r; if (q < 1.6) y += v * (q < 1 ? (q * q * 1.3 - 1) * r * .22 : .3 * r * .22 * exp(-(q - 1) * 5)); }
  return y + (dz && z < 0 ? 1.1 * exp(-(((dz - 6) / 4) ** 2)) * (.6 + .5 * sin(x * .27)) : 0) - max(0, d - 8) ** 2 * .011;
}

// ---- één keer opbouwen: licht, grond, hemel
function begin(b_, ren_) {
  b = b_; T = b.T; ren = ren_; Gebouwen.gebruik(b); sc = new T.Scene(); cam = new T.PerspectiveCamera(40, 1, 1, 620);
  sc.background = new T.Color(0x070a1a); const zon = new T.DirectionalLight(0xffe3bd, 3.1); zon.position.set(-22, 46, 24); zon.target.position.set(0, 0, -4); zon.castShadow = true; zon.shadow.mapSize.set(2048, 2048); Object.assign(zon.shadow.camera, {left: -34, right: 34, top: 34, bottom: -34, near: 5, far: 120}); zon.shadow.bias = -.0006; zon.shadow.normalBias = .06; zon.shadow.radius = 3;
  sc.add(zon, zon.target, new T.HemisphereLight(0xa9c4ff, 0xc08a62, .85)); omgeving(); grond(); hemel(); leven0(); window.HemelBasis?.begin({b, sc, ren, zon, hemi: sc.children.find(o => o.isHemisphereLight), aarde, schaduw: schaduwAan, nacht: f => { const n = nachtF; nachtF = f; if (n !== f && plas.count) { plas.material.opacity = .55 + .4 * f; } }}); sc.traverse(o => { if (o.isMesh) o.matrixAutoUpdate && o.updateMatrix(); }); return {sc, cam};
}
// zacht licht van alle kanten, uit een piepkleine eigen scène. Geen plaatje nodig
function omgeving() { try { const s = new T.Scene(), bol = new T.Mesh(new T.SphereGeometry(10, 16, 10), new T.MeshBasicMaterial({side: 1, vertexColors: true})), p = bol.geometry.attributes.position, c = [], a = new T.Color(0x39497a), q = new T.Color(0xb08a6e), k = new T.Color; for (let i = 0; i < p.count; i++) { k.copy(q).lerp(a, min(1, max(0, p.getY(i) / 10 * .9 + .55))); c.push(k.r, k.g, k.b); } bol.geometry.setAttribute('color', new T.Float32BufferAttribute(c, 3)); const l = new T.Mesh(new T.SphereGeometry(2.6, 12, 8), new T.MeshBasicMaterial({color: new T.Color(9, 7.4, 5.4)})); l.position.set(-5, 7, 4); s.add(bol, l); const g = new T.PMREMGenerator(ren); sc.environment = g.fromScene(s, .035).texture; sc.environmentIntensity = .55; g.dispose(); } catch (e) { console.warn('omgeving', e); } }
function korrel() { // tegel met fijn maanstof, twee keer gebruikt: als kleur en als reliëf
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.fillStyle = '#d8d2ce'; x.fillRect(0, 0, n, n); let z = 5; const R = () => { z = (z * 16807) % 2147483647; return z / 2147483647; };
  for (let i = 0; i < 2600; i++) { const r = .5 + R() ** 4 * 5, a = R() * n, d = R() * n, l = R() > .5; for (const [ox, oy] of [[0, 0], [n, 0], [0, n], [-n, 0], [0, -n]]) { x.globalAlpha = .04 + R() * .08; x.fillStyle = l ? '#fff8f0' : '#a89c96'; x.beginPath(); x.arc(a + ox, d + oy, r, 0, 7); x.fill(); } }
  for (let i = 0; i < 12; i++) { const r = 4 + R() ** 2 * 11, a = r + R() * (n - 2 * r), d = r + R() * (n - 2 * r), g = x.createRadialGradient(a, d, 0, a - r * .2, d - r * .2, r); g.addColorStop(0, '#8d827c'); g.addColorStop(.7, '#a89d97'); g.addColorStop(.86, '#f4ece4'); g.addColorStop(1, '#f4ece400'); x.globalAlpha = .4; x.fillStyle = g; x.beginPath(); x.arc(a, d, r, 0, 7); x.fill(); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
let vloer = null, keien = null, tegel = null, plas = null, schaduw = null;
function grond() {
  const g = new T.PlaneGeometry(132, 124, 74, 70); g.rotateX(-PI / 2); g.translate(0, 0, -8); const p = g.attributes.position, uv = g.attributes.uv, kl = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, hoogte(x, z)); uv.setXY(i, x / 9, z / 9); } g.setAttribute('color', new T.BufferAttribute(kl, 3)); g.computeVertexNormals(); const t = korrel(); vloer = new T.Mesh(g, new T.MeshStandardMaterial({map: t, bumpMap: t, bumpScale: 1.3, roughness: 1, vertexColors: true, envMapIntensity: .5})); vloer.receiveShadow = true; sc.add(vloer);
  keien = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({color: 0xa89c97, roughness: 1, flatShading: true}), 60); keien.castShadow = keien.receiveShadow = true; sc.add(keien);
  tegel = new T.Mesh(new T.BufferGeometry(), new T.MeshStandardMaterial({map: t, roughness: 1, vertexColors: true, envMapIntensity: .5})); tegel.receiveShadow = true; tegel.frustumCulled = false; sc.add(tegel);
  const v = new T.PlaneGeometry(1, 1); v.rotateX(-PI / 2); schaduw = new T.InstancedMesh(v, new T.MeshBasicMaterial({map: b.gloedT(), color: 0x1a1220, transparent: true, opacity: .5, depthWrite: false}), 24); schaduw.renderOrder = 1; schaduw.material.polygonOffset = true; schaduw.material.polygonOffsetFactor = -2;
  plas = new T.InstancedMesh(v, new T.MeshBasicMaterial({map: b.gloedT(), transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending}), 140); plas.renderOrder = 1; for (const m of [schaduw, plas]) { m.frustumCulled = false; sc.add(m); }
}
let nachtF = 0; let aarde = null; function hemel() {
  const n = 1100, v = new Float32Array(n * 3), c = new Float32Array(n * 3), q = new T.Vector3; for (let i = 0; i < n; i++) { q.randomDirection(); q.y = abs(q.y) * .9 - .12; q.z = -abs(q.z); q.multiplyScalar(420).toArray(v, i * 3); const f = .35 + random() ** 3 * .65; c.set([f, f * (.88 + random() * .12), f * (.8 + random() * .2)], i * 3); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(v, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); sc.add(new T.Points(g, new T.PointsMaterial({size: 2, sizeAttenuation: false, vertexColors: true, fog: false})));
  aarde = b.bolletje('earth2', 21); aarde.rotation.set(.35, 2, .2); const bl = new T.SphereGeometry(21, 40, 24); aarde.traverse(o => { if (o.isMesh) o.geometry = bl; }); const l = b.lucht(21, 0x6fb0ff, 1); sc.add(aarde, l); aarde.l = l;
}
const o_ = () => o_.o ??= new T.Object3D, k_ = () => k_.k ??= new T.Color;

// ---- paden en kleur van de grond. Opnieuw als er een gebouw of stuk terrein bij komt
function kleurGrond() {
  tegel.geometry.dispose(); tegel.geometry = Plattegrond.tegels(T, Object.keys(PLAATS).filter(k => staat(k) || bouwt(k)));
  const p = vloer.geometry.attributes.position, c = vloer.geometry.attributes.color, vlek = new T.Color(0xdccbba), don = new T.Color(0x9d8f92), k = new T.Color;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); k.copy(vlek); const n = .5 + .5 * sin(x * .23 + 2 * sin(z * .13)) * cos(z * .21 + x * .05); k.lerp(don, n * .22); if (!Mooi.open(x, z)) k.lerp(don, .42); const y = p.getY(i); if (y < -.6 && hypot(x, z) < 60) k.multiplyScalar(max(.55, 1 + y * .12)); c.setXYZ(i, k.r, k.g, k.b); } c.needsUpdate = true;
  const o = o_(), kk = k_();
  // een paar losse keien, ruim buiten je terrein
  let m = 0; for (let i = 0; m < 60 && i < 500; i++) { const x = (hs(i, 1) - .5) * 104, z = -8 + (hs(i, 2) - .5) * 100; if ([-2, 2].some(d => Mooi.open(x + d, z) || Mooi.open(x, z + d))) continue; const s = .35 + hs(i, 3) ** 3 * 1.5; o.position.set(x, hoogte(x, z) + s * .25, z); o.rotation.set(i, i * 2, i * 3); o.scale.set(s, s * .72, s * .9); o.updateMatrix(); keien.setMatrixAt(m, o.matrix); keien.setColorAt(m++, kk.set(0xffffff).multiplyScalar(.75 + hs(i, 4) * .35)); } keien.count = m; keien.instanceMatrix.needsUpdate = true; keien.instanceColor.needsUpdate = true;
}

// ---- gebouwen
const VAST = ['koepel', 'silo', 'bord', 'ijsput', 'schip', 'sonde'], staat = k => VAST.includes(k) || (k === 'vracht' ? Klanten.vrachtOpen() : k === 'gast' ? false : k === 'gastank' ? Reuzen.ballonnen().length > 0 : Smid.geb(k));
const bouwt = k => Werf.bezig(k), magNu = k => Smid.BOUW[k] && !Smid.BOUW[k].op && !Smid.geb(k) && Niveau.vrij(Smid.BOUW[k]);
function weg(g) { sc.remove(g); g.traverse(o => { if (o.isMesh && !o.userData.deel) o.geometry.dispose(); }); }
function zet(k, x, z, ry, n, extra) { const g = Gebouwen.maak(k, n, extra); g.position.set(x, 0, z); g.rotation.y = ry || 0; groep.add(g); if (g.tik) tikkers.push(g); return g; }
function opbouw() {
  Plattegrond.schik();
  if (groep) weg(groep); groep = new T.Group(); groep.name = 'gebouwen'; sc.add(groep); bouw = {}; tikkers = [];
  for (const [k, [x, z, , , ry]] of Object.entries(PLAATS)) {
    if (k === 'gast') continue; const w = bouwt(k), er = staat(k); let g = null;
    if (k === 'schip') { zet('haven', x, z, 0, 1).visible = Smid.geb('haven'); if (bouwt('haven')) { const s = zet('steiger', x - 2.6, z + 2.4, .3, 1); s.scale.setScalar(.4); } g = zet('schip', x, z, ry, 1); g.position.y = Smid.geb('haven') ? .3 : 0; g.scale.setScalar(1.12); }
    else if (k === 'vracht') { if (!er) continue; g = zet('vrachtplek', x, z, 0, 1); bouw.vrachtraket = zet('vrachtraket', x, z, ry, 1); bouw.vrachtraket.position.y = .24; }
    else if (k === 'sonde') { g = zet('sondeplek', x, z, 0, 1); if (Smid.s.sonde == null || Smid.sondeKlaar()) { const s = new T.Group(); Gebouwen.gebruik(b); const q = b.sat(); q.scale.setScalar(.27); q.position.y = 1; q.traverse(o => { if (o.isMesh) o.castShadow = true; }); s.add(plet(q)); s.position.set(x, 0, z); groep.add(s); bouw.sondeZelf = s; } }
    else if (w && w.n === 1) g = zet('steiger', x, z, ry * .5, 1); else if (er) { g = zet(k, x, z, ry, NIV.includes(k) ? Werf.niveau(k) : 1); if (w) { const s = zet('steiger', x + 2.6, z + 1.6, .4, 1); s.scale.setScalar(.5); } } else if (magNu(k)) g = zet('kavel', x, z, 0, 1); else continue;
    g.naam = k; bouw[k] = g;
  }
  if (Smid.geb('garage')) { const [x, z] = PLAATS.garage, g = zet('kar', x + 1.5, z + 3.4, 1.1, 1); bouw.kar = g; }
  smelt(); bedden(); vitrines(); robotModel(); bezoek(); versier(); kleurGrond(); lichtjes(); schaduwAan();
}
// een model uit losse delen wordt één vorm, met de kleur in de punten
function plet(g) { g.updateMatrixWorld(true); const V = Vorm.maak(); g.traverse(o => { if (!o.isMesh) return; const q = o.geometry.clone().applyMatrix4(o.matrixWorld), m = Array.isArray(o.material) ? o.material[0] : o.material; if (!q.attributes.normal) q.computeVertexNormals(); V.zet(q, m.color?.getHex() ?? 0xffffff, 0, 0, 0, {m: 'glans'}); }); return V.klaar(); }
// platforms, lege plekken en de wagen staan altijd stil: samen één vorm per materiaal, dat scheelt tekenopdrachten
const STIL = ['haven', 'vrachtplek', 'sondeplek', 'kavel', 'kar']; function smelt() {
  const d = new Map(); for (const g of [...groep.children]) { if (!STIL.includes(g.soort) || !g.visible) continue; g.updateMatrixWorld(true); for (const m of [...g.children]) { if (!m.isMesh) continue; const l = d.get(m.material) || {p: [], n: [], c: [], s: m.castShadow, r: m.receiveShadow}; d.set(m.material, l); const q = m.geometry; q.applyMatrix4(m.matrixWorld); for (const [k, a] of [['p', 'position'], ['n', 'normal'], ['c', 'color']]) l[k].push(q.attributes[a].array); g.remove(m); q.dispose(); } }
  for (const [mat, l] of d) { const q = new T.BufferGeometry(); for (const [k, a] of [['p', 'position'], ['n', 'normal'], ['c', 'color']]) { const u = new Float32Array(l[k].reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of l[k]) { u.set(x, i); i += x.length; } q.setAttribute(a, new T.BufferAttribute(u, 3)); } const m = new T.Mesh(q, mat); m.castShadow = l.s; m.receiveShadow = l.r; groep.add(m); }
}
const schaduwAan = () => { ren.shadowMap.needsUpdate = true; };
// warme lichtplekken op de grond en donkere vlekken onder gebouwen, allebei in één opdracht
function lichtjes() {
  const o = o_(), k = k_(); let n = 0; o.rotation.set(0, 0, 0); const plek = (x, z, s, c) => { if (n >= 140) return; o.position.set(x, .06, z); o.scale.set(s, 1, s); o.updateMatrix(); plas.setMatrixAt(n, o.matrix); plas.setColorAt(n++, k.set(c)); };
  const er = k => bouw[k] && (staat(k) && !(bouwt(k)?.n === 1)); plek(0, 6.2, 7, 0xffb060); plek(0, 0, 13, 0x6a4a2a); plek(0, 11.2, 6, 0xffb060);
  for (const [k, dx, dz, s, c] of [['kas', 0, 0, 10, 0x4a3a20], ['smelter', -.6, 2.6, 7, 0xff7a2a], ['keuken', .6, 3, 6, 0xffb060], ['werkplaats', 0, 2.6, 6, 0xffb060], ['lab', 0, 2.8, 8, 0x8a63e0], ['museum', .4, 3.2, 7, 0xffc070], ['garage', 0, 2.8, 6, 0xffb060], ['ijsput', .8, .6, 5, 0x3a88b0]]) if (er(k)) plek(PLAATS[k][0] + dx, PLAATS[k][1] + dz, s, c);
  const L = {lantaarn: [4.5, 0xffb060], bollamp: [5, 0xffc070], warmtelamp: [6, 0xff8a3a], slinger: [5, 0xffb060], lichtboog: [6, 0xffb060], pad_licht: [1.8, 0x6fe0c0], discobol: [7, 0xb09aff], lavalamp: [6, 0xff6a4a], zonnestelsel: [7, 0xffb050], reuzenrad: [8, 0xffb060], ijspaleis: [7, 0x9ad8ff], goudraket: [6, 0xffb060], vuurtoren: [6, 0xffc070], poort: [5, 0xffb060], klok: [3, 0xffc070]}; for (const q of Mooi.staat()) { const l = L[q.k] || Mooi.L[q.k]?.gl; if (l) plek(q.x, q.z, l[0], l[1]); }
  plas.count = n; plas.instanceMatrix.needsUpdate = true; if (plas.instanceColor) plas.instanceColor.needsUpdate = true;
}

// ---- de kas: negen bedden, elk met planten die je ziet groeien
let bed = [], aardeM = null; const BEDK = {vrij: 0x6b4a38, nat: 0x55392b, dicht: 0xcdbfae};
function gewas(r, st) { return Vorm.cache(`gewas${r}${st}`, () => { // st 0 kiem, 1 klein, 2 groot, 3 rijp
  const V = Vorm.maak(), K = Vorm.K, P = [[-.45, -.45], [.45, -.45], [0, 0], [-.45, .45], [.45, .45]]; P.forEach(([x, z], i) => V.in(x, 0, z, i * 1.3, st === 0 ? 1 : [0, .55, .85, 1.08][st], V => {
    if (st === 0) { for (const s of [-1, 1]) V.bol(.1, K.groenL, s * .08, .12, 0, {n: 6, s: [1, .5, .6], rz: s * .5}); V.cil(.02, .12, K.groen, 0, .05, 0, {n: 4}); return; } const rijp = st === 3;
    if (r === 'lucht') { V.cil(.16, .5, 0x2f9c78, 0, .26, 0, {n: 9, r2: .13, k2: 0x6fdcb0}); V.bol(.17, 0x59c79a, 0, .54, 0, {n: 9, k2: 0xa8f5d4}); if (rijp) { V.bol(.12, 0xd8fff2, .17, .74, .08, {n: 8, m: 'licht'}); V.bol(.08, 0xd8fff2, -.14, .84, -.04, {n: 7, m: 'licht'}); V.bol(.06, 0xffffff, .02, .98, .04, {n: 6, m: 'licht'}); } }
    else if (r === 'kool') { for (let j = 0; j < 3; j++) { const a = j * 2.1; V.staaf([cos(a) * .06, 0, sin(a) * .06], [cos(a) * .16, .8, sin(a) * .16], .035, K.groenD, {n: 5}); for (let q = 0; q < 3; q++) V.bol(.13, q % 2 ? K.groen : K.groenL, cos(a) * (.08 + q * .05), .3 + q * .24, sin(a) * (.08 + q * .05), {n: 6, s: [1.3, .35, .7], ry: a + q}); } if (rijp) V.bol(.11, 0x6a4a3a, 0, .9, 0, {n: 7, s: [.8, 1.6, .8]}); }
    else if (r === 'sla') { for (let j = 0; j < 7; j++) { const a = j * .9; V.bol(.2, j % 2 ? 0x9bd85c : 0x74bb46, cos(a) * .15, .14 + (j % 2) * .05, sin(a) * .15, {n: 7, s: [1, .9, .4], ry: PI / 2 - a, rx: .3}); } V.bol(.15, 0xd2f08a, 0, .2, 0, {n: 8}); if (rijp) V.bol(.1, 0xe8ffb0, 0, .32, 0, {n: 7}); }
    else if (r === 'aardappel') { for (let j = 0; j < 4; j++) { const a = j * 1.57; V.bol(.17, j % 2 ? K.groenD : K.groen, cos(a) * .15, .26 + (j % 2) * .1, sin(a) * .15, {n: 7, k2: K.groen}); } V.bol(.17, K.groen, 0, .44, 0, {n: 7, k2: K.groenL}); if (rijp) { V.bol(.06, K.wit, .08, .62, .04, {n: 6}); V.bol(.05, K.wit, -.1, .56, .08, {n: 6}); V.bol(.13, 0xd8a860, .24, .07, .12, {n: 7, s: [1.3, .9, 1]}); V.bol(.11, 0xc99650, -.2, .06, .2, {n: 7, s: [1.2, .9, 1]}); } }
    else if (r === 'katoen') { V.cil(.03, .7, K.houtD, 0, .35, 0, {n: 5}); for (let j = 0; j < 4; j++) { const a = j * 1.57; V.bol(.11, K.groenD, cos(a) * .16, .3 + j * .08, sin(a) * .16, {n: 6, s: [1.2, .4, .8]}); } if (rijp) for (let j = 0; j < 4; j++) { const a = j * 1.57 + .6; V.bol(.13, 0xfffdf6, cos(a) * .17, .52 + j * .1, sin(a) * .17, {n: 7}); } else V.bol(.09, K.groenL, 0, .72, 0, {n: 6}); }
    else { for (let j = 0; j < 5; j++) { const a = j * 1.26; V.bol(.17, j % 2 ? K.groenD : K.groen, cos(a) * .17, .2, sin(a) * .17, {n: 7, s: [1, .6, 1]}); } V.bol(.15, K.groen, 0, .32, 0, {n: 7, k2: K.groenL}); if (rijp) for (let j = 0; j < 4; j++) { const a = j * 1.57 + .3; V.kegel(.1, .2, 0xe23a3a, cos(a) * .27, .17, sin(a) * .27, {n: 7, rx: PI}); V.bol(.1, 0xe23a3a, cos(a) * .27, .27, sin(a) * .27, {n: 7, s: [1, .5, 1]}); } else V.bol(.05, K.wit, .1, .42, 0, {n: 5}); }
  }));
  const a = V.geometrie('mat'), l = V.geometrie('licht'); if (l) { const n = l.attributes.position.count, c = l.attributes.color; for (let i = 0; i < n; i++) c.setXYZ(i, c.getX(i) * 1.5, c.getY(i) * 1.5, c.getZ(i) * 1.5); const u = new T.BufferGeometry(); for (const s of ['position', 'normal', 'color']) { const x = new Float32Array(a.attributes[s].array.length + l.attributes[s].array.length); x.set(a.attributes[s].array); x.set(l.attributes[s].array, a.attributes[s].array.length); u.setAttribute(s, new T.BufferAttribute(x, 3)); } return u; } return a; }); }
const LEEG = () => LEEG.g ??= new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3));
function bedden() {
  bed = []; if (!bouw.kas?.bedden) return; aardeM = new T.InstancedMesh(Vorm.blokG(1.66, .16, 1.66, .07), new T.MeshStandardMaterial({color: 0xffffff, roughness: 1}), 9); aardeM.receiveShadow = true; bouw.kas.add(aardeM); const o = o_(); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1);
  bouw.kas.bedden.forEach(([x, y, z], i) => { o.position.set(x, y + .06, z); o.updateMatrix(); aardeM.setMatrixAt(i, o.matrix); const m = new T.Mesh(LEEG(), Vorm.M.mat); m.userData.deel = 1; m.position.set(x, y + .13, z); m.castShadow = true; m.visible = false; bouw.kas.add(m); bed.push({m, s: '', x: PLAATS.kas[0] + x, z: PLAATS.kas[1] + z, g: 1, p: 0}); }); beddenBij(true);
}
// welke vorm hoort bij hoe ver een plant is
function beddenBij(alles) {
  if (!bed.length) return; const n = Date.now(), l = Productie.beds(), nb = Productie.bedden(), k = k_(); let anders = false;
  bed.forEach((q, i) => { const p = i < nb ? l[i] : null, f = p ? max(0, min(1, (n - p.b) / max(1, p.e - p.b))) : 0, st = !p ? -1 : f >= 1 ? 3 : f > .55 ? 2 : f > .18 ? 1 : 0, s = p ? p.r + st : i < nb ? 'vrij' : 'dicht'; q.f = f; q.r = p?.r; q.rijp = st === 3;
    if (q.s !== s) { q.s = s; anders = true; q.m.visible = !!p; if (p) { q.m.geometry = gewas(p.r, st); if (!alles) q.p = 1; } aardeM.setColorAt(i, k.set(BEDK[p ? 'nat' : s])); aardeM.instanceColor.needsUpdate = true; } });
  if (anders) schaduwAan();
}
// ---- museum: je zeldzaamste vondsten staan er echt, in de vitrines voor de deur
const ladr = {}; function vitrines() { const g = bouw.museum; if (!g?.sokkels) return; try { Object.keys(Smid.s.min || {}).filter(i => Mineralen.L[i]).sort((a, c) => Mineralen.raar(c) - Mineralen.raar(a)).slice(0, 4).forEach((i, j) => { ladr[i] ??= (() => { const t = new T.TextureLoader().load(Mineralen.plaatje(b, i)); t.colorSpace = T.SRGBColorSpace; return new T.SpriteMaterial({map: t}); })(); const q = new T.Sprite(ladr[i]), [x, y, z] = g.sokkels[j]; q.position.set(x, y + .22, z); q.scale.setScalar(.74); g.add(q); }); } catch (e) { console.warn('vitrine', e); } }

// ---- versieringen: alles wat stilstaat in één vorm, wat beweegt los
let sier = null, sierLos = [], spook = null;
function versier(zonder) { window.Tafel?.staat(); if (sier) weg(sier); sier = new T.Group(); sierLos = []; const V = Vorm.maak(); for (const q of Mooi.staat()) { if (q === zonder) continue; const ry = -(q.d || 0) * PI / 4; if (MooiModel.DRAAIT[q.k]) { const g = MooiModel.los(q.k, q.c); g.position.set(q.x, 0, q.z); g.rotation.y = ry; sier.add(g); sierLos.push(g); } else V.in(q.x, 0, q.z, ry, 1, () => MooiModel.bouw(V, q.k, q.c)); } V.klaar(sier); sc.add(sier); lichtjes(); wegen(); schaduwAan(); }
// groene stippen op elke plek waar dit past. Alleen zolang je iets in je hand hebt
let past_ = null; function waar(q) { if (past_) return; const l = [], [x0, x1, z0, z1] = [-26, 26, -32, 24], zelf = Mooi.staat().find(o => o.k === q.k && o.x === q.x && o.z === q.z); for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) if (Mooi.past(q.k, x, z, zelf)) l.push(x, z);
  const g = new T.CircleGeometry(.2, 8); g.rotateX(-PI / 2); past_ = new T.InstancedMesh(g, new T.MeshBasicMaterial({color: 0x9df0c4, transparent: true, opacity: .75, depthWrite: false}), l.length / 2 || 1); past_.count = l.length / 2; past_.frustumCulled = false; past_.renderOrder = 3; const o = o_(); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); for (let i = 0; i < l.length; i += 2) { o.position.set(l[i], .09, l[i + 1]); o.updateMatrix(); past_.setMatrixAt(i / 2, o.matrix); } sc.add(past_); }
// het ding dat je aan het neerzetten bent, met een ring die zegt of het past
function schim(q) { if (spook) { weg(spook); spook = null; } if (!q && past_) { sc.remove(past_); past_.geometry.dispose(); past_.material.dispose(); past_ = null; } if (!q) { versier(); return; } spook = new T.Group(); const g = MooiModel.los(q.k, q.c); g.rotation.y = -(q.d || 0) * PI / 4; spook.g = g; const r = new T.Mesh(new T.RingGeometry(Mooi.L[q.k].r + .15, Mooi.L[q.k].r + .4, 36), new T.MeshBasicMaterial({color: 0x8fe3cb, transparent: true, opacity: .95, depthTest: false})); r.rotation.x = -PI / 2; r.position.y = .1; r.renderOrder = 5; spook.r = r; spook.add(g, r); sc.add(spook); waar(q); schimNaar(q.x, q.z, true); }
function schimNaar(x, z, ok, d) { if (!spook) return; spook.position.set(x, 0, z); spook.r.material.color.set(ok ? 0x8fe3cb : 0xff6a4a); if (d !== undefined) spook.g.rotation.y = -d * PI / 4; schaduwAan(); }
// randen van terrein dat te koop is
let perk = null; function perken(aan) { if (perk) { weg(perk); perk = null; } const l = Mooi.teKoop(); if (!l.length) return; const V = Vorm.maak(), K = Vorm.K; for (const k of l) { const [x0, x1, z0, z1] = Mooi.TERREIN[k].v; V.in((x0 + x1) / 2 + (x0 > 0 ? -4.200 : 4.2), 0, (z0 + z1) / 2, 0, 1, V => { V.staaf([-.6, 0, 0], [-.6, 1.3, 0], .07, K.houtD); V.staaf([.6, 0, 0], [.6, 1.3, 0], .07, K.houtD); V.blok(1.9, 1, .14, K.geel, 0, 1.5, .05, {r: .06}); V.plat(.62, .14, .04, K.nacht, 0, 1.5, .14); V.plat(.14, .62, .04, K.nacht, 0, 1.5, .14); }); } perk = V.klaar(); sc.add(perk); }

// ---- leven: bemanning, robot, rook
let popL = null, popB = null, poppen = [], rookM = null, robot = null, vluchten = [], schM = null; const NP = 7, NR = 36;
function leven0() {
  const p = Gebouwen.pop(), m = Vorm.M.mat; popL = new T.InstancedMesh(p.lijf, m, NP); popB = new T.InstancedMesh(p.been, m, NP * 2); for (const q of [popL, popB]) { q.frustumCulled = false; sc.add(q); }
  rookM = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({color: 0xf1e8e2, roughness: 1, transparent: true, opacity: .82}), NR); rookM.frustumCulled = false; sc.add(rookM);
}
let open_ = []; // lijnen waar niets in de weg staat
function wegen() { const S = Mooi.staat().filter(q => Mooi.L[q.k].s !== 'pad'), p = Plattegrond.punten(Object.keys(PLAATS).filter(staat)); open_ = LIJN.filter(([a, c]) => p.has(a) && p.has(c) && !S.some(q => Plattegrond.naast(q.x, q.z, PUNT[a], PUNT[c]) < Mooi.L[q.k].r + .25)); }
const buren = i => open_.filter(l => l.includes(i)).map(l => l[0] === i ? l[1] : l[0]);
function robotModel() { if (robot) weg(robot); robot = null; if (Niveau.nu() < 2) return; robot = Gebouwen.maak('robot', 1, [0, 0xe8693f, 0x4fb8b0, 0x9a78e0, 0xe889a8][+Smid.s.robotk || 0] || Vorm.K.geel); robot.w ??= {i: 1, n: 1, f: 1, rust: 1, x: PUNT[1][0], z: PUNT[1][1], a: 0}; robot.position.set(PUNT[1][0], 0, PUNT[1][1]); robot.scale.setScalar(1.15); robot.traverse(o => { if (o.isMesh) o.castShadow = false; }); sc.add(robot); }
const PAK = [0xe8703a, 0x3d9a94, 0xf5bf4d, 0x9a7be0, 0xe889a8, 0x4f86d8, 0x7cbf63];
function mensen() { const n = min(NP, Begin.mensen() + (gastG ? 1 : 0)); while (poppen.length < n) { const i = [0, 3, 1, 2, 4, 5, 0][poppen.length]; poppen.push({i, n: i, f: 1, rust: random() * 4, v: 1.15 + random() * .4, x: PUNT[i][0], z: PUNT[i][1], a: 0, blij: 0}); const c = new T.Color(PAK[poppen.length - 1]); popL.setColorAt(poppen.length - 1, c); } popL.instanceColor && (popL.instanceColor.needsUpdate = true); }
function wandel(w, dt, v) { // loopt van kruispunt naar kruispunt
  if (w.rust > 0) { w.rust -= dt; return false; } if (w.f >= 1) { w.i = w.n; const l = buren(w.i).filter(q => q !== w.v0); if (!l.length) { const q = buren(w.i); if (!q.length) { w.rust = 3; return false; } w.v0 = w.i; w.n = q[0]; } else { w.v0 = w.i; w.n = l[floor(random() * l.length)]; } w.f = 0; w.x0 = w.x; w.z0 = w.z; w.dx = PUNT[w.n][0] + (random() - .5) * .7; w.dz = PUNT[w.n][1] + (random() - .5) * .7; if (random() < .4) { w.rust = 1.5 + random() * 4; return false; } }
  const l = hypot(w.dx - w.x0, w.dz - w.z0) || 1; w.f = min(1, w.f + dt * v / l); w.x = w.x0 + (w.dx - w.x0) * w.f; w.z = w.z0 + (w.dz - w.z0) * w.f; w.d = atan2(w.dx - w.x0, w.dz - w.z0); return true;
}
let gastG = null; function bezoek() { if (gastG) { weg(gastG); gastG = null; } const q = Smid.s.gast; if (!q) return; gastG = Gebouwen.maak('gast', 1, Klanten.WIE[q.w].c); gastG.position.set(PLAATS.gast[0], 0, PLAATS.gast[1]); gastG.rotation.y = PLAATS.gast[4]; sc.add(gastG); }
function komt() { bezoek(); if (gastG) vlieg(gastG, 0); } function vertrekt() { const g = gastG; gastG = null; if (g) vlieg(g, 1, () => weg(g)); }
// iets laten opstijgen (op = 1) of landen (op = 0), met vlam en stof
function vlieg(g, op, klaar) { const y = g.position.y, v = new T.Mesh(new T.ConeGeometry(.42, 2.4, 14), new T.MeshBasicMaterial({color: 0xffc46a, transparent: true, opacity: .9})); v.rotation.x = PI; v.position.y = .1; g.add(v); vluchten.push({g, v, y, op, t: 0, d: op ? 2.6 : 1.9, klaar}); if (!op) g.position.y = y + 30; g.traverse(o => { if (o.isMesh) { o.userData.s = o.castShadow; o.castShadow = false; } }); schaduwAan(); }
let stof = []; const wolk = (x, z, s = 1) => { for (let i = 0; i < 7; i++) stof.push({x, z, a: i / 7 * G2, t: -i * .02, s}); if (stof.length > 28) stof.splice(0, stof.length - 28); };

let bt = 0, pop = null; const poef = k => { const g = bouw[k]; if (g) pop = {g, t: 0, s: g.scale.x}; };
function tik(t, dt, rust) {
  window.HemelBasis?.tik(t, dt, rust);
  const S = state; bt += dt; if (bt > .4) { bt = 0; beddenBij(); for (const w of Productie.WERK) S[w] = !!(bouw[w] && Productie.voortgang(w)); bouw.silo?.vul?.(Productie.inhoud() / Productie.cap()); bouw.ijsput?.vul?.((Smid.heb('ijs') + Productie.put()) / Productie.haalMax()); bouw.gastank?.vul?.(Reuzen.inhoud().w / max(1, Reuzen.grens())); mensen(); if (bouw.vrachtraket) bouw.vrachtraket.visible = !Smid.s.vr?.weg || vluchten.some(v => v.g === bouw.vrachtraket); }
  if (!rust) for (const g of tikkers) g.tik(t, dt, S); for (const g of sierLos) g.tik(t, dt); aarde.rotation.y += dt * .02; { const p = cam.position, d = 250, h = (p.y + 2) / (p.z + 44); aarde.position.set(p.x * .55 + 26 * min(1.6, max(.8, cam.aspect * 1.7)), p.y - d * h + 17, p.z - d); aarde.l.position.copy(aarde.position); }
  for (let i = 0; i < bed.length; i++) { const q = bed[i]; if (!q.m.visible) continue; q.p = max(0, q.p - dt * 2.4); const st = +q.s.at(-1), groei = st === 3 ? 1 : st === 0 ? .7 + q.f * 1.6 : st === 1 ? .9 + (q.f - .18) * .5 : .92 + (q.f - .55) * .22; q.m.scale.setScalar(groei * (1 + .35 * sin(q.p * PI))); if (q.rijp) { q.m.rotation.z = sin(t / 260 + i * 1.7) * .075; q.m.position.y = .63 + abs(sin(t / 330 + i)) * .1; } else { q.m.rotation.z = 0; q.m.position.y = .63; } }
  if (pop) { pop.t += dt; const e = min(1, pop.t / .8); pop.g.scale.setScalar(max(.02, e < 1 ? pop.s * (1 + .24 * sin(e * PI) - (1 - e) ** 3) : pop.s)); if (e >= 1) { pop = null; schaduwAan(); } }
  // mensen en robot
  const o = o_(); let ns = 0; const vlek = (x, z, s) => { o.position.set(x, .07, z); o.rotation.set(0, 0, 0); o.scale.set(s, 1, s); o.updateMatrix(); if (ns < 24) schaduw.setMatrixAt(ns++, o.matrix); };
  poppen.forEach((w, i) => { const gaat = wandel(w, dt, w.v), z = sin(t / 150 * w.v + i * 2) * .55, y = gaat ? abs(sin(t / 150 * w.v + i * 2)) * .11 : w.blij > 0 ? abs(sin(t / 160)) * .5 : 0; if (w.blij > 0) w.blij -= dt; if (w.d !== undefined) { const a = atan2(sin(w.d - w.a), cos(w.d - w.a)); w.a += a * min(1, dt * 8); } o.position.set(w.x, y, w.z); o.rotation.set(0, w.a, gaat ? z * .1 : 0); o.scale.setScalar(1.18); o.updateMatrix(); popL.setMatrixAt(i, o.matrix); for (const s of [0, 1]) { const q = s ? 1 : -1; o.position.set(w.x + cos(w.a) * .13 * q, y + .4, w.z - sin(w.a) * .13 * q); o.rotation.set(0, w.a, 0); o.rotateX(gaat ? z * q : 0); o.updateMatrix(); popB.setMatrixAt(i * 2 + s, o.matrix); } });
  popL.count = poppen.length; popB.count = poppen.length * 2; popL.instanceMatrix.needsUpdate = popB.instanceMatrix.needsUpdate = true; for (const w of poppen) vlek(w.x, w.z, 1.7);
  if (robot) { const w = robot.w, gaat = wandel(w, dt, 1.5); if (w.d !== undefined) { const a = atan2(sin(w.d - w.a), cos(w.d - w.a)); w.a += a * min(1, dt * 5); } robot.position.set(w.x, gaat ? abs(sin(t / 90)) * .03 : 0, w.z); robot.rotation.y = w.a; robot.kop.rotation.y = gaat ? 0 : sin(t / 700) * .7; robot.kop.rotation.z = sin(t / 900) * .08; if (w.zwaai > 0) { w.zwaai -= dt; robot.position.y = abs(sin(t / 120)) * .4; } vlek(w.x, w.z, 2.2); }
  schaduw.count = ns; schaduw.instanceMatrix.needsUpdate = true;
  // rook, stoom en stof: bolletjes die groeien en krimpen
  let n = 0; if (!rust) for (const k of ['keuken', 'smelter']) { const g = bouw[k]; if (!g?.rook) continue; const [px, pz, , , ry] = PLAATS[k], aan = S[k]; g.rook.forEach(([x, y, z, s], j) => { if (!aan && j) return; for (let i = 0; i < 5 && n < NR; i++) { const f = (t / (aan ? 2600 : 5200) + i / 5 + j * .37) % 1; o.position.set(px + x * cos(ry) + z * sin(ry) + sin(f * 5 + i) * .16, y + f * 2.3, pz - x * sin(ry) + z * cos(ry)); o.rotation.set(i, f * 2, 0); o.scale.setScalar(s * sin(f * PI) * (.42 + f * .5) * (aan ? 1 : .55) + .001); o.updateMatrix(); rookM.setMatrixAt(n++, o.matrix); } }); }
  for (let i = stof.length - 1; i >= 0; i--) { const q = stof[i]; q.t += dt; if (q.t > 1.1) { stof.splice(i, 1); continue; } if (n >= NR || q.t < 0) continue; const f = q.t / 1.1; o.position.set(q.x + cos(q.a) * (1 + f * 3) * q.s, .3 + f * .5, q.z + sin(q.a) * (1 + f * 3) * q.s); o.scale.setScalar(sin(f * PI) * .6 * q.s + .001); o.updateMatrix(); rookM.setMatrixAt(n++, o.matrix); } rookM.count = n; rookM.instanceMatrix.needsUpdate = true;
  for (let i = vluchten.length - 1; i >= 0; i--) { const v = vluchten[i]; v.t += dt; const f = min(1, v.t / v.d); if (v.op) v.g.position.y = v.y + (v.t < .5 ? sin(t / 20) * .04 : (v.t - .5) ** 2.3 * 5.2); else v.g.position.y = v.y + 30 * (1 - f) ** 2.2; v.v.scale.set(1, .8 + random() * .5, 1); if (v.op && v.t < 1 && !v.w || !v.op && f > .72 && !v.w) { v.w = 1; wolk(v.g.position.x, v.g.position.z, 1.3); } if (f >= 1) { v.g.remove(v.v); v.v.geometry.dispose(); v.v.material.dispose(); vluchten.splice(i, 1); v.g.position.y = v.op ? v.y : v.y; if (v.op && !v.klaar) v.g.visible = false; v.g.traverse(o => { if (o.isMesh && o.userData.s !== undefined) o.castShadow = o.userData.s; }); schaduwAan(); v.klaar?.(); } }
}
const juich = () => { for (const w of poppen) w.blij = 1.6; if (robot) robot.w.zwaai = 1.6; };

// ---- waar tik je op? Een straal door het scherm tegen eenvoudige cilinders, geen dure berekening
function straal(nx, ny) { const s = straal.r ??= new T.Raycaster(), v = straal.v ??= new T.Vector2(); v.set(nx, ny); s.setFromCamera(v, cam); return s.ray; }
const opY = (r, y) => { const t = (y - r.origin.y) / r.direction.y; return t > 0 ? [r.origin.x + r.direction.x * t, r.origin.z + r.direction.z * t, t] : null; };
function grondPunt(nx, ny, y = 0) { return opY(straal(nx, ny), y); }
function raak(nx, ny, wat = {}) {
  const r = straal(nx, ny); if (wat.bed !== false && bed.length && bouw.kas?.naam && !bouwt('kas')) { const p = opY(r, .75); if (p) for (let i = 0; i < Productie.bedden(); i++) if (abs(p[0] - bed[i].x) < .95 && abs(p[1] - bed[i].z) < .95) return {s: 'bed', i, d: p[2]}; }
  if (wat.alleenBed) return null; let best = null; const cil = (x, z, R, h, q) => { for (let y = h; y >= 0; y -= .5) { const p = opY(r, y); if (p && hypot(p[0] - x, p[1] - z) < R) { if (!best || p[2] < best.d) best = {...q, d: p[2]}; return; } } };
  if (!wat.alleenMooi) { for (const k in bouw) if (PLAATS[k] && bouw[k].naam) cil(PLAATS[k][0], PLAATS[k][1], PLAATS[k][2] * .92, bouw[k].soort === 'kavel' ? .8 : PLAATS[k][3], {s: 'gebouw', k}); if (gastG) cil(PLAATS.gast[0], PLAATS.gast[1], 1.4, 2.6, {s: 'gebouw', k: 'gast'}); for (const k of Mooi.teKoop()) { const [x0, x1, z0, z1] = Mooi.TERREIN[k].v; cil((x0 + x1) / 2 + (x0 > 0 ? -4.2 : 4.2), (z0 + z1) / 2, 1.6, 2.6, {s: 'terrein', k}); } }
  for (const o of Mooi.staat()) cil(o.x, o.z, max(.55, Mooi.L[o.k].r * .9), {pad: .1, speel: 1.4, zit: 1, groot: 2.5}[Mooi.L[o.k].s] ?? 1.6, {s: 'mooi', o});
  // de robot is klein en rijdt vaak langs een groot gebouw. Raak je hem, dan gaat hij voor, behalve als hij erachter staat en je op het gebouw zelf tikt
  if (robot && !wat.alleenMooi) { const oud = best; best = null; cil(robot.w.x, robot.w.z, 1.1, 1.8, {s: 'robot'}); const q = oud?.s === 'gebouw' && PLAATS[oud.k]; if (!best) best = oud; else if (q && robot.w.z < q[1]) { const na = best; best = null; cil(q[0], q[1], q[2] * .5, bouw[oud.k]?.soort === 'kavel' ? .8 : q[3] ?? 2.6, oud); best = best ? oud : na; } }
  return best;
}
// kleine afbeelding van een model, voor de winkel. Wordt één keer gemaakt en onthouden
const beeld = {}; function plaatje(soort, k, n, c) {
  const id = soort + k + (n || '') + (c || ''); if (beeld[id]) return beeld[id]; if (!ren || !T) return ''; try {
    const N = 160, rt = plaatje.rt ??= new T.WebGLRenderTarget(N, N, {samples: 4}), S = new T.Scene(), g = soort === 'm' ? MooiModel.los(k, c || 0) : Gebouwen.maak(k, n || 1); S.environment = sc.environment; S.environmentIntensity = .6; const z = new T.DirectionalLight(0xffe6c4, 3.2); z.position.set(-4, 7, 6); S.add(g, z, new T.HemisphereLight(0xbcd0ff, 0xc49a78, 1.1)); g.rotation.y = -.5; if (bed.length && k === 'kas') for (let i = 0; i < 9; i++) { const m = new T.Mesh(gewas(['sla', 'katoen', 'aardbei'][i % 3], 3), Vorm.M.mat); m.userData.deel = 1; m.position.set(...g.bedden[i]); g.add(m); }
    const d = new T.Box3().setFromObject(g), m = d.getCenter(new T.Vector3), r = d.getSize(new T.Vector3).length() / 2, q = plaatje.c ??= new T.PerspectiveCamera(24, 1, .1, 200); q.position.set(m.x, m.y + r * 2, m.z + r * 4.3); q.lookAt(m); const sh = ren.shadowMap.autoUpdate; ren.shadowMap.autoUpdate = false; const cl = ren.getClearAlpha(); ren.setClearAlpha(0); ren.setRenderTarget(rt); ren.clear(); ren.render(S, q); const px = new Uint8Array(N * N * 4); ren.readRenderTargetPixels(rt, 0, 0, N, N, px); ren.setRenderTarget(null); ren.setClearAlpha(cl); ren.shadowMap.autoUpdate = sh;
    const cv = plaatje.cv ??= Object.assign(document.createElement('canvas'), {width: N, height: N}), x = cv.getContext('2d'), im = x.createImageData(N, N); const f = v => { v = v / 255 * 1.12; v = v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055; return min(255, v * 255); }; for (let y = 0; y < N; y++) for (let i = 0; i < N; i++) { const a = ((N - 1 - y) * N + i) * 4, e = (y * N + i) * 4, al = px[a + 3]; for (let j = 0; j < 3; j++) im.data[e + j] = f(al ? min(255, px[a + j] * 255 / al) : 0); im.data[e + 3] = al; } x.putImageData(im, 0, 0); beeld[id] = cv.toDataURL('image/webp', .85); g.traverse(o => { if (o.isMesh && !o.userData.deel) o.geometry.dispose(); }); return beeld[id];
  } catch (e) { console.warn('plaatje', e); return ''; }
}
Mooi.gebruik(() => Object.entries(PLAATS).filter(([k]) => k !== 'gast' || true).map(([k, q]) => [q[0], q[1], q[2]]));
return {PLAATS, begin, opbouw, tik, raak, grondPunt, hoogte, poef, juich, vlieg, wolk, komt, vertrekt, bezoek, versier, schim, schimNaar, perken, plaatje, beddenBij, schaduwAan, lichtjes, robotModel, staat, get bouw() { return bouw; }, get bed() { return bed; }, get robot() { return robot; }, get poppen() { return poppen; }, get waar() { return past_?.count || 0; }, get sc() { return sc; }, get cam() { return cam; }};
})();
