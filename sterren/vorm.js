// Bouwdoos voor alles op de basis. Elk model wordt meteen één stuk geometrie per materiaal, met de kleur in de punten.
// Zo kost een gebouw twee tot vier tekenopdrachten, hoeveel onderdelen het ook heeft.
const Vorm = (() => {
let T = null, M = null; const {PI, sin, cos, max, min, hypot} = Math, bak = new Map();
const K = {creme: 0xf3e8d4, wit: 0xfbf6ec, oranje: 0xe8703a, koraal: 0xf0955f, geel: 0xf5bf4d, teal: 0x3d9a94, mint: 0x8fe3cb, nacht: 0x3b3f52, grijs: 0xa59f9b, steen: 0x7d7873, hout: 0xb67c4b, houtD: 0x8a5a35, bak: 0xb4603f, bakD: 0x8d4630, staal: 0x8b95a3, licht: 0xffd48a, warm: 0xffb45c, aarde: 0x5b4030, groen: 0x5fa548, groenL: 0x8cc75a, groenD: 0x3c7d46, rood: 0xd9503a, roze: 0xf0a3b4, paars: 0x9a7be0, blauw: 0x4f86d8, goud: 0xf0b63c, glas: 0xcfeef5};
function gebruik(x) {
  if (T) return; T = x; const v = {vertexColors: true}; M = {mat: new T.MeshStandardMaterial({...v, roughness: .78}), glans: new T.MeshStandardMaterial({...v, roughness: .32, metalness: .22}), metaal: new T.MeshStandardMaterial({...v, roughness: .3, metalness: .72}), licht: new T.MeshBasicMaterial({...v}),
    glas: new T.MeshStandardMaterial({...v, transparent: true, opacity: .24, roughness: .06, metalness: .1, depthWrite: false, side: 2})};
}
const cache = (k, f) => { let g = bak.get(k); if (!g) { g = f(); g = g.index ? g.toNonIndexed() : g; bak.set(k, g); } return g; };
// blok met ronde randen: een kubus met extra punten langs de randen, die naar buiten worden gebogen
function blokG(w, h, d, r) { r = min(r, w / 2, h / 2, d / 2); return cache(`b${w}|${h}|${d}|${r}`, () => {
  const as = (l, s) => [-l / 2, -l / 2 + r, l / 2 - r, l / 2][s], g = new T.BoxGeometry(3, 3, 3, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3, c = new T.Vector3;
  for (let i = 0; i < p.count; i++) { v.set(as(w, Math.round(p.getX(i) + 1.5)), as(h, Math.round(p.getY(i) + 1.5)), as(d, Math.round(p.getZ(i) + 1.5))); c.set(max(-w / 2 + r, min(w / 2 - r, v.x)), max(-h / 2 + r, min(h / 2 - r, v.y)), max(-d / 2 + r, min(d / 2 - r, v.z))); v.sub(c); if (v.lengthSq() > 1e-9) { v.normalize(); n.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(r); } v.add(c); p.setXYZ(i, v.x, v.y, v.z); }
  return g; }); }
// draaiprofiel: lijst [straal, hoogte]
const draaiG = (l, n = 20, van = 0, tot = 2 * PI) => cache('d' + l.join() + n + '|' + van + '|' + tot, () => new T.LatheGeometry(l.map(q => new T.Vector2(max(q[0], .0001), q[1])), n, van, tot));
// ronde pot met afgeronde boven- en onderrand
const potG = (r, h, b = .12, n = 20, r2 = r) => { b = min(b, h / 2, r); return draaiG([[r - b * .8, 0], [r, b], [r2, h - b], [r2 - b * .3, h - b * .3], [r2 - b, h], [0, h]], n); };
class Bouwsel {
  constructor() { this.d = {}; this.m = new T.Matrix4; this.st = []; }
  // tijdelijk een eigen assenstelsel: V.in(x, y, z, ry, s, () => ...)
  in(x, y, z, ry, s, f, rx = 0, rz = 0) { const oud = this.m; this.m = oud.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(s, s, s))); f(this); this.m = oud; return this; }
  zet(g, k, x = 0, y = 0, z = 0, o = {}) {
    const m4 = this.m.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new T.Vector3(...(Array.isArray(o.s) ? o.s : [o.s || 1, o.s || 1, o.s || 1])))), n3 = new T.Matrix3().getNormalMatrix(m4);
    if (g.index) g = g.toNonIndexed(); const P = g.attributes.position, N = g.attributes.normal, c = new T.Color(k), soort = o.m || 'mat', d = this.d[soort] ??= {p: [], n: [], c: []}, v = new T.Vector3, spiegel = (m4.determinant() < 0) !== !!o.keer, vl = o.vlak, kn = o.keer ? -1 : 1; // keer: de binnenkant laten zien
    const boven = o.k2 !== undefined ? new T.Color(o.k2) : null, y0 = boven ? (g.boundingBox || (g.computeBoundingBox(), g.boundingBox)).min.y : 0, y1 = boven ? g.boundingBox.max.y : 1, kk = new T.Color;
    for (let i = 0; i < P.count; i++) { const q = spiegel ? i - i % 3 + (2 - i % 3) : i; v.fromBufferAttribute(P, q).applyMatrix4(m4); d.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, q).applyMatrix3(n3).normalize().multiplyScalar(kn); d.n.push(v.x, v.y, v.z); if (boven) { kk.copy(c).lerp(boven, (P.getY(q) - y0) / (y1 - y0 || 1)); d.c.push(kk.r, kk.g, kk.b); } else d.c.push(c.r, c.g, c.b); }
    if (vl) { const s = d.p.length - P.count * 3, a = new T.Vector3, b = new T.Vector3, e = new T.Vector3; for (let i = s; i < d.p.length; i += 9) { a.fromArray(d.p, i); b.fromArray(d.p, i + 3).sub(a); e.fromArray(d.p, i + 6).sub(a); b.cross(e).normalize(); for (let j = 0; j < 3; j++) b.toArray(d.n, i + j * 3); } }
    return this;
  }
  blok(w, h, d, k, x, y, z, o = {}) { return this.zet(blokG(w, h, d, o.r ?? .12), k, x, y, z, o); }
  plat(w, h, d, k, x, y, z, o) { return this.zet(cache(`p${w}|${h}|${d}`, () => new T.BoxGeometry(w, h, d)), k, x, y, z, o); } // zonder ronde rand, voor kleine dingen
  pot(r, h, k, x, y, z, o = {}) { return this.zet(potG(r, h, o.b, o.n, o.r2), k, x, y, z, o); }
  cil(r, h, k, x, y, z, o = {}) { return this.zet(cache(`c${r}|${o.r2 ?? r}|${h}|${o.n || 14}`, () => new T.CylinderGeometry(o.r2 ?? r, r, h, o.n || 14)), k, x, y, z, o); }
  bol(r, k, x, y, z, o = {}) { return this.zet(cache(`o${r}|${o.n || 14}`, () => new T.SphereGeometry(r, o.n || 14, Math.round((o.n || 14) * .7))), k, x, y, z, o); }
  koepel(r, k, x, y, z, o = {}) { return this.zet(cache(`k${r}|${o.n || 24}|${o.t || .5}`, () => new T.SphereGeometry(r, o.n || 24, Math.round((o.n || 24) * .45), 0, 2 * PI, 0, PI * (o.t || .5))), k, x, y, z, o); }
  ring(R, r, k, x, y, z, o = {}) { return this.zet(cache(`r${R}|${r}|${o.n || 28}|${o.a || 0}`, () => new T.TorusGeometry(R, r, o.k || 6, o.n || 28, o.a || 2 * PI)), k, x, y, z, o); }
  kegel(r, h, k, x, y, z, o = {}) { return this.zet(cache(`e${r}|${h}|${o.n || 16}`, () => new T.ConeGeometry(r, h, o.n || 16)), k, x, y, z, o); }
  schijf(r, k, x, y, z, o = {}) { return this.zet(cache(`s${r}|${o.n || 20}`, () => new T.CircleGeometry(r, o.n || 20)), k, x, y, z, o); }
  kei(r, k, x, y, z, o = {}) { return this.zet(cache(`i${r}|${o.f || 1}`, () => new T.IcosahedronGeometry(r, o.f || 1)), k, x, y, z, {vlak: 1, ...o}); }
  draai(l, k, x, y, z, o = {}) { return this.zet(draaiG(l, o.n), k, x, y, z, o); }
  buis(l, r, k, o = {}) { const v = l.map(q => new T.Vector3(...q)); return this.zet(new T.TubeGeometry(new T.CatmullRomCurve3(v, !!o.dicht), o.n || l.length * 5, r, o.k || 6, !!o.dicht), k, 0, 0, 0, o); }
  // staaf tussen twee punten
  staaf(a, b, r, k, o = {}) { const p = new T.Vector3(...a), q = new T.Vector3(...b), l = p.distanceTo(q), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), q.clone().sub(p).normalize())), m = p.add(q).multiplyScalar(.5); return this.zet(cache(`c${r}|${r}|1|${o.n || 6}`, () => new T.CylinderGeometry(r, r, 1, o.n || 6)), k, m.x, m.y, m.z, {...o, rx: e.x, ry: e.y, rz: e.z, s: [1, l, 1]}); }
  // raam dat warm gloeit, met een rand
  raam(w, h, x, y, z, o = {}) { const ry = o.ry || 0; this.in(x, y, z, ry, 1, V => { V.blok(w + .14, h + .14, .1, o.rand ?? K.wit, 0, 0, 0, {r: .05}); V.plat(w, h, .03, o.k ?? K.licht, 0, 0, .055, {m: 'licht'}); if (w > .35) V.plat(.05, h, .04, o.rand ?? K.wit, 0, 0, .06); }); return this; }
  patrijs(r, x, y, z, o = {}) { this.in(x, y, z, o.ry || 0, 1, V => { V.ring(r, r * .24, o.rand ?? K.oranje, 0, 0, 0, {n: 14, k: 4}); V.schijf(r, o.k ?? K.licht, 0, 0, .02, {m: 'licht', n: 16}); }); return this; }
  geometrie(s) { const d = this.d[s]; if (!d) return null; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(d.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(d.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(d.c, 3)); return g; }
  // alles bij elkaar als groep, met schaduw voor wat dicht is
  klaar(doel = new T.Group()) { for (const s in this.d) { const m = new T.Mesh(this.geometrie(s), M[s]); m.castShadow = s !== 'licht' && s !== 'glas'; m.receiveShadow = s !== 'licht'; if (s === 'glas') m.renderOrder = 2; doel.add(m); } return doel; }
}
return {K, gebruik, maak: () => new Bouwsel(), blokG, potG, draaiG, cache, get T() { return T; }, get M() { return M; }};
})();
