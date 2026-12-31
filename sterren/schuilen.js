// Schuilen: een eerlijke jacht. Eén regel voor elke jager op deze werelden: hij ziet je (voor zich, met vrij zicht) en hij hoort je rennen. Uit het zicht en stil: dan is hij je kwijt.
// Terugvechten, gooien en lokken kan hier niet. Wel: door een spleet glippen waar hij omheen moet, je verstoppen in een holte of wrak, en meelopen in een stofhoos.
// Een andere wereld meedoen? Alleen een regel in WERELD. Zonder die regel is s.schuil leeg en draait alles zoals het was.
// s.schuil = {l: alle plekken, in: de verstopplek waar je nu in zit}. s.muren = [[x0, z0, x1, z1, halve dikte, ytop], ...]: de rotswanden (stappen.js botst erop, zie Stappen.muur)
const Schuilen = (() => {
const {sin, cos, PI, min, max, hypot, sqrt, atan2, abs, floor, random} = Math; let T = null;
Object.assign(BT.N, {sl_in: ['Verstop', 'Hide'], sl_uit: ['Eruit', 'Get out'], sl_naam: ['Schuilplek', 'Hiding place']});
const WERELD = {Mars: {ver: 30}}; // ver: vanaf elk punt ligt binnen zoveel meter een ingang
const hoek = a => atan2(sin(a), cos(a)), naar = (a, b, dt, tau) => a + (b - a) * (1 - Math.exp(-dt / tau)), klem = (x, a, b) => max(a, min(b, x));
// plek p staat gedraaid over p.h: u is dwars, v is langs de doorgang (of recht vooruit uit de holte)
const lokaal = (p, x, z) => { const a = x - p.x, b = z - p.z; return [a * p.c - b * p.q, a * p.q + b * p.c]; }, wereld = (p, u, v) => [p.x + u * p.c + v * p.q, p.z - u * p.q + v * p.c];
const HB = 2.2; // halve breedte van een spleet met zijn wanden

// ---------------------------------------------------------------- waar ze staan. Vast per landingsplek, en overal eentje binnen bereik
function kies(s, ver) {
  // elk stuk grond heeft zijn eigen toeval: ligt er ergens iets in de weg, dan verandert alleen daar wat
  const bron = (x, z) => Wereldplek.bron(Wereldplek.getal('schuil:' + (s.vast?.k ?? s.p.id) + ':' + (s.vast?.nr ?? 0) + ':' + Math.round(x) + ',' + Math.round(z))); let r;
  const L = [], P = [], R = s.rand - 7, e = s.ex, vast = [[0, 0, 15], [s.x, s.z, 7]], los_ = []; let bezet = vast;
  // eerst alleen letten op wat hier altijd staat, zodat ze elke keer op dezelfde plek liggen. Wat er deze landing in de weg blijkt te liggen, vullen we daarna aan
  for (const q of s.dk) if (q.s !== 'stof') (q.s === 'plaats' ? vast : los_).push([q.x, q.z, (q.q?.open ? 13 : 4) + min(5, q.ver || 1.6)]);
  for (const q of s.blok) if (!q.rots) vast.push([q[0], q[1], q[2] + .6]); for (const q of s.ov?.zones || []) los_.push([q.x, q.z, q.r + 1]);
  if (e?.thuis) los_.push([e.thuis[0], e.thuis[1], 9]); if (e?.x != null) los_.push([e.x, e.y, 9]); if (s.wagen) los_.push([s.wagen.x, s.wagen.z, 5]); if (s.site) los_.push([s.site.x, s.site.z, 9]);
  for (let x = -R; x <= R + 6; x += 6) for (let z = -R; z <= R + 6; z += 6) { const d = hypot(x, z); if (d > 15 && d < s.rand - 2) P.push([x, z, d]); } for (let i = 0; i < 48; i++) { const a = i * PI / 24, d = s.rand - 2; P.push([sin(a) * d, cos(a) * d, d]); }
  P.sort((a, b) => a[2] - b[2]); const mond = p => p.L ? [wereld(p, 0, p.L / 2), wereld(p, 0, -p.L / 2)] : [wereld(p, 0, 2)];
  const plat = (p, hl, hb) => { let a = 1e9, b = -1e9; for (const u of [-hb, 0, hb]) for (const v of [-hl, 0, hl]) { const [x, z] = wereld(p, u, v), y = s.H(x, z); a = min(a, y); b = max(b, y); } return b - a; };
  const raakt = (p, l, los) => { const hl = p.L ? p.L / 2 + 1.5 : 2.6, hb = p.L ? HB + .4 : 2.2; return l.some(([x, z, m]) => { const [u, v] = lokaal(p, x, z); return hypot(max(0, abs(u) - hb), max(0, abs(v) - hl)) < m * los; }); };
  const mag = (p, los) => { const hl = p.L ? p.L / 2 + 1.5 : 2.6, hb = p.L ? HB + .4 : 2.2; if (s.dr && Draad.raakt(s, p.x, p.z, hl + .6) || Dieper.raakt(s, p.x, p.z, hl + .6) || hypot(p.x, p.z) + hl > R || hypot(p.x, p.z) < 20 || raakt(p, bezet, los)) return 99; for (const o of L) if (hypot(o.x - p.x, o.z - p.z) < (los < .4 ? 10 : 15)) return 99; return plat(p, hl, hb); };
  const alle = P.slice(); let n = 0; const vul = () => { while (P.length && n < 400) { const [px, pz] = P[0]; let b = null, bs = -1e9;
    // om en om, zodat je dicht bij de lander van allebei genoeg vindt
    r = bron(px, pz); const lot = r(), bij = L.filter(p => hypot(p.x, p.z) < 75), spleet = hypot(px, pz) < 75 ? bij.filter(p => p.L).length * 2 <= bij.length : lot < .5 + (L.length - 2 * L.filter(p => p.L).length) * .02; for (const los of [1, .6, .3]) { for (let i = 0; i < (los < .5 ? 240 : 60); i++) { const a = r() * 6.283, d = 5 + r() * (ver - 7), h = r() * 6.283, p = {x: px + sin(a) * d, z: pz + cos(a) * d, h, c: cos(h), q: sin(h), L: spleet && i < 120 ? 6 + r() * 4 : 0}, f = mag(p, los); if (f > (los < .5 ? 6 : 2.6)) continue; const M = mond(p); if (!M.some(m => hypot(m[0] - px, m[1] - pz) < ver)) continue; let t = 0; for (const q of P) if (abs(q[0] - p.x) < ver + 5 && M.some(m => hypot(m[0] - q[0], m[1] - q[1]) < ver)) t++; t -= f * 3; if (t > bs) { bs = t; b = p; } } if (b) break; }
    n++; if (!b) { P.shift(); (L.mis ??= []).push([px, pz]); continue; } b.k = b.L ? 'spleet' : lot % .1 < .033 ? 'wrak' : 'holte'; b.y = s.H(b.x, b.z); b.m = mond(b); L.push(b); for (let i = P.length - 1; i >= 0; i--) if (b.m.some(m => hypot(m[0] - P[i][0], m[1] - P[i][1]) < ver)) P.splice(i, 1); } };
  // een los raster van grote zeshoeken met in elke cel een plek, om en om een spleet en een verstopplek: elke cel kiest voor zichzelf
  if (s.dr) { const p = Draad.hol(s); p.y = s.H(p.x, p.z); p.m = mond(p); L.push(p); } /* het hol achter in de diepste kloof */
  const zet_ = (p, k) => { p.k = p.L ? 'spleet' : k < .33 ? 'wrak' : 'holte'; p.y = s.H(p.x, p.z); p.m = mond(p); L.push(p); }, g0 = bron(9999, 0), ox = g0() * 40, oz = g0() * 34, oh = g0() * 6.283;
  for (let i = -5; i <= 5; i++) for (let k = -5; k <= 5; k++) { const u = (i + (k & 1) / 2) * 40 + ox - 20, w = k * 34.6 + oz - 17, X = u * cos(oh) - w * sin(oh), Z = u * sin(oh) + w * cos(oh); if (hypot(X, Z) > R + 4) continue; const r = bron(5000 + i, k), lot = r(), sp = (i + k & 1) === 0; for (let n = 0; n < 90; n++) { const a = r() * 6.283, d = sqrt(r()) * (n < 45 ? 7 : 12), h = r() * 6.283, L_ = 6 + r() * 4, p = {x: X + sin(a) * d, z: Z + cos(a) * d, h, c: cos(h), q: sin(h), L: sp ? L_ : 0}; if (mag(p, n < 45 ? 1 : .5) < 2.6) { zet_(p, lot); break; } } }
  for (let i = L.length - 1; i >= 0; i--) if (!L[i].vast && raakt(L[i], los_, .55)) L.splice(i, 1); P.length = 0; P.push(...alle.filter(q => !L.some(p => p.m.some(m => hypot(m[0] - q[0], m[1] - q[1]) < ver)))); bezet = [...vast, ...los_]; vul();
  // en nog eens met een fijne zeef: nergens een gat
  for (let x = -R - 5; x <= R + 5; x += 2.5) for (let z = -R - 5; z <= R + 5; z += 2.5) { const d = hypot(x, z); if (d > 15 && d < s.rand && !L.some(p => p.m.some(m => hypot(m[0] - x, m[1] - z) < ver + .2))) P.push([x, z, d]); } vul();
  // erts dat precies hier lag, schuift een paar passen opzij
  for (const q of s.dk) if (q.s === 'stof') for (const p of L) { const [u, v] = lokaal(p, q.x, q.z); if (abs(u) > HB + 1.4 || abs(v) > (p.L ? p.L / 2 + 1 : 3)) continue; const k = u < 0 ? -1 : 1, [x, z] = [k, -k].map(k => wereld(p, k * (HB + 2.6), v)).find(m => !raakt({...p, x: m[0], z: m[1], L: 0}, vast, .3)) || wereld(p, k * (HB + 2.6), v); q.x = x; q.z = z; q.g?.position.set(x, s.H(x, z) + (q.g.position.y - s.H(q.g.position.x, q.g.position.z)), z); if (q.straal) { q.straal.position.x = x; q.straal.position.z = z; } break; }
  return L;
}

// ---------------------------------------------------------------- hoe ze eruitzien: dezelfde breuksteen als overal, opgestapeld
// een steen die precies in een vakje past: x en z van -1 tot 1, y van 0 tot 1
function maatvorm(g) { g.computeBoundingBox(); const b = g.boundingBox, x = (b.max.x - b.min.x) / 2, y = b.max.y - b.min.y, z = (b.max.z - b.min.z) / 2; g.translate(-(b.max.x + b.min.x) / 2, -b.min.y, -(b.max.z + b.min.z) / 2); g.scale(1 / x, 1 / y, 1 / z); g.computeBoundingSphere(); return g; }
const wit = g => { g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); return g; };
// een blok uit een kliffenwand: gelaagd zoals de tafelbergen hier, vlak genoeg om langs te lopen
function klif(d) {
  const g = new T.BoxGeometry(2, 1, 2, d ? 2 : 1, [2, 4, 6][d], [2, 3, 4][d]).toNonIndexed(), p = g.attributes.position, C = [], k = new T.Color, a = new T.Color, n3 = Rotsen.n3, hs = Rotsen.hs, N = 6; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + .5, z = p.getZ(i), u = (y + .05 * n3(x * 1.4 + 3, y, z * 1.4)) * N, l = floor(u), f = 1 - .16 * hs(l, 4) - (u - l < .3 ? .05 : 0) - .13 * y * y, w = (n3(x * 1.6, y * 5, z * 1.6 + 7) - .5) * .22; p.setXYZ(i, x * f + w, y * (1 - .16 * n3(x * 1.3, 9, z * 1.3) - .26 * n3(x * .6 + 2, 4, z * 1.2 + 6)), z * (1 - .05 * hs(l, 8) - .03 * y * y) + w * .6); }
  for (let i = 0; i < p.count; i += 6) { let y = 0; for (let j = 0; j < 6; j++) y += p.getY(i + j) / 6; const l = floor(y * [3, 5, 8][d] + .01); k.setHex(0x6b3220).lerp(a.setHex(l % 3 ? 0xa85c38 : 0xb8764c), .4 + .5 * hs(l, 2)); for (let j = 0; j < 6; j++) C.push(k.r, k.g, k.b); } g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return maatvorm(Rotsen.kreukel(g, .6, T));
}
const VORM = {wand: d => klif(d > 1 ? 2 : d), brok: d => wit(maatvorm(Rotsen.brok(T, {z: 66, d, k: 11, s: [1, .8, .9], rand: 15, ruw: .15, kreuk: .5})))};
// een stuk van een oud ruimteschip: een open buis met ribben, half in het zand
function wrakvorm() {
  const P = [], N = [], C = [], k = new T.Color, bij = (g, f) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); f(p.getX(i), p.getY(i), p.getZ(i), k); C.push(k.r, k.g, k.b); } };
  const romp = new T.CylinderGeometry(1.5, 1.42, 3.4, 26, 7, true).rotateX(PI / 2), q = romp.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), a = atan2(y, x); if (z > 1.6) q.setZ(i, z + .16 * sin(a * 5 + 1) + .1 * sin(a * 11)); const d = 1 - .07 * max(0, sin(a * 3 + z * 1.7)); q.setX(i, x * d); q.setY(i, y * d); } romp.computeVertexNormals();
  bij(romp, (x, y, z, k) => { const a = atan2(y, x); k.setHex(abs((a * 2.1 + 9) % 1) < .08 || abs((z + 4) % 1.13) < .06 ? 0x3c3d40 : z > 1.15 ? 0x8a7f74 : abs(z + .3) < .22 ? 0xb4552c : 0xb9b4a8); });
  bij(new T.SphereGeometry(1.42, 22, 6, 0, 2 * PI, 0, PI / 2).scale(1, .45, 1).rotateX(-PI / 2).translate(0, 0, -1.7), (x, y, z, k) => k.setHex(0x55585c)); for (const z of [-1.1, 0, 1.1]) bij(new T.TorusGeometry(1.4, .07, 5, 24).translate(0, 0, z), (x, y, z, k) => k.setHex(0x7c7f84));
  bij(new T.BoxGeometry(1.5, .06, 1).rotateZ(.5).translate(2.2, -.55, 1), (x, y, z, k) => k.setHex(0x22356e)); bij(new T.BoxGeometry(.8, .05, 1.1).rotateX(.2).translate(-2, -.95, 1.7), (x, y, z, k) => k.setHex(0xa8a398)); bij(new T.CylinderGeometry(.03, .05, 2.2, 6).rotateZ(-.7).translate(-1.3, 1.4, -.6), (x, y, z, k) => k.setHex(0x8a8d92));
  const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return g;
}
// het donkere gat van een holte: een gang van donkere steen die naar achteren zwart wordt. Zo zie je van ver al dat je erin kunt
function gatvorm() {
  const A = [], C = [], k = new T.Color, a = new T.Color(0x040202), n = 10, D = [1.05, .65, 0, -.9], punt = (j, i) => { const h = PI * i / n, f = 1 - j * .04 + .05 * Rotsen.hs(i, 3); return i === 0 || i === n ? [(i ? -1 : 1) * .92, .05, D[j]] : [cos(h) * .94 * f * (.75 + .25 * sin(h)) + (cos(h) > 0 ? .12 : -.12) * sin(h * 2) * sin(h * 2), (.75 + 1.3 * sin(h)) * f, D[j]]; }, zet = (p, j) => { A.push(...p); k.setHex(0x54281a).lerp(a, [0, .72, .95, 1][j]); C.push(k.r, k.g, k.b); };
  for (let j = 0; j < 3; j++) for (let i = 0; i <= n; i++) { const m = (i + 1) % (n + 1), P = [punt(j, i), punt(j, m), punt(j + 1, i), punt(j + 1, m)]; for (const [q, l] of [[0, j], [1, j], [2, j + 1], [1, j], [3, j + 1], [2, j + 1]]) zet(P[q], l); } for (let i = 1; i < n; i++) for (const q of [0, i, i + 1]) zet(punt(3, q), 3);
  const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(A, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); return g;
}
function bouw(s, S) {
  let eigen = 0; // een eigen rij toevalsgetallen voor wat er later bij kwam: zo blijft de rest van de plek liggen waar hij lag
  const o = new T.Object3D, W = [], B = [], K = [], G = [], r = () => eigen ? (eigen = (eigen * 16807) % 2147483647) / 2147483647 : Wereldplek.r(), gb = s.sc.gb || [.4, .4, .4], ga = s.sc.ga || gb; o.rotation.order = 'YXZ';
  const zet = (l, p, u, v, y, a, b, c, {rx = 0, ry = 0, rz = 0, li = 1, los, vorm} = {}) => { const [x, z] = wereld(p, u, v), y0 = los ? p.y : min(s.H(x, z), p.y + 1); o.position.set(x, y0 + y, z); o.rotation.set(rx, p.h + ry, rz); o.scale.set(a, b, c); o.updateMatrix(); const f = li * (.82 + .3 * r()), m = .25 + .2 * r(); l.push({x, z, vorm, r: max(a, c, b * .6), m: o.matrix.clone(), c: l === W ? new T.Color(f, f, f) : new T.Color(...[0, 1, 2].map(i => (gb[i] * (1 - m) + ga[i] * m) * f))}); };
  s.muren = [];
  for (const p of S.l) {
    if (p.L) { const n = max(3, Math.round(p.L / 2.4)), st = p.L / n; for (const k of [-1, 1]) {
      // lange stukken die over elkaar heen vallen, met een brokkelige bovenrand: een gespleten rots in plaats van een rij losse platen
      for (let i = 0; i < n; i++) { const e = i === 0 ? .1 : i === n - 1 ? -.1 : 0, v = -p.L / 2 + (i + .5) * st + e, d = .8 + .24 * r(), h = 4.2 + 1.7 * r(); zet(W, p, k * (.55 + d), v, -.5, d, h, st * .57, {ry: (r() - .5) * .05 + (r() < .5 ? PI : 0), rz: k * .03 * r()}); if (r() < .75) zet(B, p, k * (1.55 + .3 * r()), v + (r() - .5) * st * .8, h * .5, .75 + .2 * r(), 1.1 + .7 * r(), .7 + .5 * r(), {ry: r() * 6, rz: (r() - .5) * .5}); }
      // lagere blokken ertegenaan, zodat hij trapsgewijs breder wordt. Laag genoeg om op hun eigen vorm te botsen
      const lb = []; for (let i = 0; i < n; i++) { if (r() >= .8) eigen = 1 + i + abs(floor(p.x * 97 + p.z * 31 + k * 7)); const u = 1.95 + .25 * r(), v = -p.L / 2 + (i + .4 + .2 * r()) * st, b = 1.35 + .6 * r(), c = st * (.3 + .2 * r()); lb.push([u, v, c]); zet(W, p, k * u, v, -.3, .62, b, c, {ry: (r() - .5) * .3 + (r() < .5 ? PI : 0), rz: k * -.05}); eigen = 0; }
      // puin aan de voet: groot tegen de wand, klein ervoor. Deze stenen botsen op hun eigen vorm
      for (let i = 0; i < Math.round(p.L * .9); i++) { const g = r(), a = .85 - .55 * g; zet(B, p, k * (1.85 + 1.05 * g), (r() - .5) * (p.L - .4), -.18, a * (.8 + .4 * r()), a * (.8 + .6 * r()), a * (.7 + .4 * r()), {ry: r() * 6, li: .92}); } const [x0, z0] = wereld(p, k * 1.35, -p.L / 2 + .8), [x1, z1] = wereld(p, k * 1.35, p.L / 2 - .8); { const l = hypot(x1 - x0, z1 - z0) || 1; const f = {x: (x0 + x1) / 2, z: (z0 + z1) / 2, R: l / 2 + .8, ux: (x1 - x0) / l, uz: (z1 - z0) / l}; /* een losse wand: loop je er schuin tegenaan, dan ga je eromheen */ s.muren.push([x0, z0, x1, z1, .8, p.y + 3.4, f]);
        // tussen twee blokken aan de voet zit een smal gat waar je niets in te zoeken hebt en in bleef hangen: dat is dicht, een stukje achter de voorkant van de blokken
        for (let i = 1; i < lb.length; i++) { const [u0, v0, c0] = lb[i - 1], [u1, v1, c1] = lb[i]; if (v1 - v0 - c0 - c1 < 1.6) s.muren.push([...wereld(p, k * (u0 + .22), v0), ...wereld(p, k * (u1 + .22), v1), .3, p.y + 1, f, 1]); } } } }
    else { if (p.k === 'wrak') { const [x, z] = [p.x, p.z]; o.position.set(x, p.y + .72, z); o.rotation.set(-.05, p.h, .12); o.scale.setScalar(1); o.updateMatrix(); K.push({x, z, r: 2.2, m: o.matrix.clone(), c: new T.Color(1, 1, 1)}); for (let i = 0; i < 5; i++) { const a = PI + (i - 2) * .75; zet(B, p, sin(a) * 1.9, cos(a) * 2.1, -.3, .5 + .5 * r(), .5 + .5 * r(), .5 + .4 * r(), {ry: r() * 6}); } }
      else { // twee wanden, een dik dak dat ver oversteekt en daaronder een donker gat zo hoog als jij
        const hk = r() < .5 ? -1 : 1; for (const k of [-1, 1]) { zet(W, p, k * 1.62, .1, -.45, .72, k === hk ? 3.9 + .4 * r() : 2.95, 1.5, {ry: k * -.06 + (r() < .5 ? PI : 0), rz: k * .04}); zet(B, p, k * (2.35 + .2 * r()), .2 + .9 * r(), -.25, .6 + .25 * r(), .7 + .5 * r(), .6 + .3 * r(), {ry: r() * 6}); }
        zet(B, p, 0, -2, -.45, 2.05, 3.7, 1, {ry: r() * .2}); zet(B, p, -hk * .2, .3, 1.98, 2.35 + .2 * r(), 1.3, 2.15, {rx: -.1, rz: hk * (.03 + .06 * r()), li: 1.08, los: 1}); zet(B, p, hk * .6, -.7, 2.75, 1.4 + .3 * r(), 1.35, 1.15, {ry: r() * 6, los: 1}); zet(G, p, 0, 0, 0, 1, 1, 1, {los: 1}); G.at(-1).r = 2; }
      s.blok.push([p.x, p.z, 1.8, 1]); }
    s.land.vrij(p.x, p.z, p.L ? 3.2 : 3); if (p.L) for (let v = -p.L / 2 - 2; v <= p.L / 2 + 2; v += 2) s.land.vrij(...wereld(p, 0, v), 2.8); else s.land.vrij(...wereld(p, 0, 3), 1.8);
  }
  // een brok vlak naast een andere rots geeft een hoekje waar je in blijft haken: die laten we weg
  { const vr = s.blok.filter(b => !b[3] && b[2] > .5); for (let i = B.length - 1; i >= 0; i--) { const q = B[i]; if (vr.some(b => { const d = hypot(b[0] - q.x, b[1] - q.z); return d < b[2] * 2 + q.r + .75 /* een tafelrots is boven twee keer zo breed als zijn paal */; })) B.splice(i, 1); } }
  if (s.dr) Draad.stenen(s, zet, W, B, r);
  const m = s.land.rots(0, {stof: .5}); m.color.setRGB(1, 1, 1); m.vertexColors = true; m.customProgramCacheKey = () => 'schuil'; S.stuks = [[W, 'wand'], [B, 'brok']].filter(q => q[0].length).map(([items, k]) => new Rotsen.Stuks(T, s.S, {items, mat: m, naam: 'schuil', schaduw: 9, lod: k === 'wand' ? [[VORM.wand(2), r => r > 4.2 ? 32 : 10], [VORM.wand(1), r => r > 4.2 ? 85 : 30], [VORM.wand(0), r => r > 4.2 ? 400 : 115]] : [[VORM.brok(2), 5], [VORM.brok(1), 13], [VORM.brok(0), 60]]}));
  if (G.length) S.stuks.push(S.gat = new Rotsen.Stuks(T, s.S, {items: G, mat: new T.MeshBasicMaterial({vertexColors: true, side: 2}), naam: 'gat', schaduw: 0, ontvangt: false, lod: [[gatvorm(), 110]]}));
  if (K.length) S.stuks.push(new Rotsen.Stuks(T, s.S, {items: K, mat: new T.MeshStandardMaterial({vertexColors: true, roughness: .55, metalness: .35, side: 2, shadowSide: 1 /* zelfde schaduwprogramma als alle rotsen, dus niets te vertalen als je er voor het eerst bij komt */}), naam: 'schuil', schaduw: 11, lod: [[wrakvorm(), 90]]}));
}
// een stofhoos als dichte, draaiende kolom: een mantel met een kern erin. Alleen de voorkant wordt getekend, dus hooguit twee lagen over elkaar
let vegen = null; function veeg() { if (vegen) return vegen; const B = 128, H = 256, c = document.createElement('canvas'); c.width = B; c.height = H; const x = c.getContext('2d'), I = x.createImageData(B, H), w = (a, b, f = 0) => sin(2 * PI * (a + b) + f); for (let j = 0; j < H; j++) for (let i = 0; i < B; i++) { const u = i / B, v = j / H, k = w(u, v) * .7, a = .5 + .26 * w(3 * u, 2 * v, k) + .16 * w(7 * u, 3 * v, k * 2 + 1) + .1 * w(13 * u, 8 * v, k * 3), o = (j * B + i) * 4, l = 110 + 145 * klem(a, 0, 1); I.data[o] = I.data[o + 1] = I.data[o + 2] = l; I.data[o + 3] = 255 * klem(.62 + .6 * a, 0, 1); } x.putImageData(I, 0, 0); vegen = new T.CanvasTexture(c); vegen.wrapS = vegen.wrapT = T.RepeatWrapping; return vegen; }
const HOOS = [[0, 3.5, 0], [.5, 3.3, .8], [1.4, 2.75, 1], [3, 2.35, 1], [6, 2.3, 1], [10, 2.8, .95], [15, 3.6, .8], [20, 4.7, .45], [25, 6, 0]];
function kolom(f) { const g = new T.LatheGeometry(HOOS.map(([y, r]) => new T.Vector2(r * f, y)), 26), p = g.attributes.position, C = [], k = new T.Color, a = new T.Color(0xc98658); for (let i = 0; i < p.count; i++) { const h = p.getY(i); k.setHex(0x96502c).lerp(a, min(1, h / 13)); C.push(k.r, k.g, k.b, HOOS.find(q => abs(q[0] - h) < .01)[2]); } g.setAttribute('color', new T.Float32BufferAttribute(C, 4)); return g; }
function hozen(s, S) { S.hoos = []; if (s.e?.t !== 'hoos') return; const V = [1, .62].map(kolom); for (const q of s.e.l) { const g = new T.Group; g.m = V.map((v, i) => { const t = veeg().clone(); t.needsUpdate = true; t.repeat.set(1, i ? 1.5 : 1); const M = new T.MeshBasicMaterial({map: t, vertexColors: true, transparent: true, depthWrite: false, fog: false}); // naar de zijkant toe dunner: stof heeft geen harde rand
    M.onBeforeCompile = h => { h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying float vRand;').replace('#include <project_vertex>', '#include <project_vertex>\nvRand = abs(dot(normalize(normalMatrix * normal), normalize(mvPosition.xyz)));'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vRand;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.a *= smoothstep(.04, .6, vRand);'); }; const m = new T.Mesh(v, M); m.renderOrder = i ? 1 : 2; g.add(m); return m; }); g.q = q; s.S.add(g); S.hoos.push(g); } }
function draaihoos(s, S, dt, n) { for (const g of S.hoos) { const q = g.q; g.visible = !s.tun; if (s.tun) continue; g.position.set(q.x, s.H(q.x, q.z) - .1, q.z); g.rotation.set(.05 * sin(n / 1300), 0, .05 * sin(n / 900)); const in_ = hypot(q.x - s.x, q.z - s.z) < 3.3 && !S.in; g.in_ = naar(g.in_ || 0, in_ ? 1 : 0, dt, .35); const l = .25 + .75 * klem((q.pt.material.opacity / .6 - .22) / .78, 0, 1); g.m.forEach((m, i) => { m.rotation.y = -n * (i ? .0046 : .0031); m.material.map.offset.y = -(n * (i ? .00022 : .00015)) % 1; m.material.color.setScalar(l); m.material.opacity = i ? .95 - .7 * g.in_ : .88 - .2 * g.in_; }); } }
// in een spleet zit de gewone camera klem tegen je rug. Hier hangt hij in de lengte van de gang, boven en achter je, zodat je ziet waar je heen loopt
function gangcam(s, S, dt, sp) {
  const aan = sp && !S.in && !s.schrik && !S.trek && !s.rijdt && !s.tun && !(s.komt > 0); S.ck = naar(S.ck || 0, aan ? 1 : 0, dt, .16); if (sp) S.cp = sp; const p = S.cp, c = s.cam; if (!p || S.ck < .01 || S.in || s.schrik || s.tun) return;
  const kant = cos(s.yaw - p.h) < 0 ? -1 : 1; S.cz = S.ck < .05 || S.cz == null ? kant : naar(S.cz, kant, dt, .2); const [u, v] = lokaal(p, s.x, s.z), [X, Z] = wereld(p, klem(u, -.5, .5) * .4, v - S.cz * 3.2), oy = s.cy + 1.6, Y = s.cy + klem(2.75 + s.pit * 2.2, 2, 4.2), dx = X - s.x, dy = Y - oy, dz = Z - s.z, L = hypot(dx, dy, dz) || 1; let f = klem(Zicht.vrij(s, s.x, oy, s.z, X, Y, Z) / L, .3, 1); while (f > .4 && Botsen.cam(s.x + dx * f, oy + dy * f, s.z + dz * f)) f -= .15; S.cf = naar(S.cf ?? f, f, dt, f < (S.cf ?? f) ? .05 : .3);
  const P = S.cv ??= c.position.clone(), q = S.cq ??= c.quaternion.clone(); q.copy(c.quaternion); P.set(s.x + dx * S.cf, oy + dy * S.cf, s.z + dz * S.cf); c.position.lerp(P, S.ck); c.lookAt(s.x + sin(s.yaw) * 2.6, s.cy + 1.35 - s.pit * .7, s.z + cos(s.yaw) * 2.6); q.slerp(c.quaternion, S.ck); c.quaternion.copy(q); if (S.ck > .5 && S.cf > .4 && s.ikweg) { s.ikweg = undefined; s.ik.visible = true; }
}
// zijn arm in de spleet: donkere leden met drie klauwen. Staat al klaar vanaf het laden, want pas maken als hij grijpt geeft een hapering
function armvorm(k) { const g = new T.Group, m = new T.MeshStandardMaterial({color: new T.Color(k).multiplyScalar(.45), roughness: .6}); g.l = []; for (let i = 0; i < 9; i++) { const q = new T.Mesh(new T.CylinderGeometry(.11 - i * .006, .13 - i * .006, .62, 9).rotateX(PI / 2), m), w = new T.Mesh(new T.SphereGeometry(.15 - i * .007, 10, 8), m); q.add(w); w.position.z = .3; g.add(q); g.l.push(q); } g.k = [-1, 0, 1].map(i => { const q = new T.Mesh(new T.ConeGeometry(.045, .5, 7).rotateX(PI / 2).translate(0, 0, .25), m); q.rotation.set(.25, i * .45, 0); g.add(q); return q; }); g.visible = false; g.traverse(o => { o.frustumCulled = false; }); return g; }

// ---------------------------------------------------------------- begin van een landing, na alles wat een plek nodig heeft (veld.js)
function begin(s, T_) {
  T = T_; const w = WERELD[s.p.wereld]; if (!w || s.bl || s.tocht === 'eerste') return; if (s.dr) Draad.vrijgeven(s); Wereldplek.zaai(s, 'schuil', 1); const S = {l: [], in: null, t: 0, sp: null, spt: 0}; try { S.l = kies(s, w.ver).sort((a, b) => (a.vast || 0) - (b.vast || 0)); s.schuil = S; bouw(s, S); } finally { Wereldplek.klaar(); }
  for (const p of S.l) if (!p.L) { const g = new T.Group, [x, z] = wereld(p, 0, 2.3); g.position.set(x, s.H(x, z), z); s.S.add(g); s.dk.push(p.dk = {s: 'exp', sl: p, id: 'schuil', x, z, g, ver: .3, stil: 1, stil_: 1}); }
  s.S.add(S.arm = armvorm(s.ex?.soort?.k?.[0] ?? 0x40302a)); { const g = S.g = Dieren.model(T, 'stofpluis'); g.scale.setScalar(.62); g.visible = false; s.S.add(g); }
  hozen(s, S); lichter(s, S); const oud = s.grens; s.grens = (x0, z0) => { oud?.(x0, z0); duw(s, S); };
}
// zolang stappen.js nog geen muren kent, duwen we je hier zelf van de wand af
function duw(s, S) {
  if (S.in) { [s.x, s.z] = [S.in.x, S.in.z]; s.wx = s.wz = 0; s.vy = 0; s.op = true; return; } if (typeof Stappen.muur === 'function' || s.tun) return;
  for (let k = 0; k < 2; k++) for (const [x0, z0, x1, z1, d, top] of s.muren) { if (abs(x0 - s.x) > 14 || abs(z0 - s.z) > 14 || s.y > top) continue; const dx = x1 - x0, dz = z1 - z0, u = klem(((s.x - x0) * dx + (s.z - z0) * dz) / (dx * dx + dz * dz || 1), 0, 1), a = s.x - x0 - dx * u, b = s.z - z0 - dz * u, l = hypot(a, b) || .001, R = d + .36; if (l >= R) continue; const nx = a / l, nz = b / l, in_ = s.wx * nx + s.wz * nz; s.x += nx * (R - l); s.z += nz * (R - l); if (in_ < 0) { s.wx -= in_ * nx; s.wz -= in_ * nz; } }
}
// raakt de lijn van a naar b een rotswand? (voor zicht)
function dicht(s, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az; for (const [x0, z0, x1, z1, d] of s.muren || []) { const R = d * .9, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, l2 = dx * dx + dz * dz || 1, t = klem(((mx - ax) * dx + (mz - az) * dz) / l2, 0, 1); if (hypot(ax + dx * t - mx, az + dz * t - mz) > 5.5) continue;
    const ex = x1 - x0, ez = z1 - z0; let m = 9; const D = dx * ez - dz * ex; if (abs(D) > 1e-6) { const u = ((x0 - ax) * ez - (z0 - az) * ex) / D, w = ((x0 - ax) * dz - (z0 - az) * dx) / D; if (u >= 0 && u <= 1 && w >= 0 && w <= 1) return true; }
    const pt = (px, pz, qx, qz, vx, vz) => { const k = klem(((px - qx) * vx + (pz - qz) * vz) / (vx * vx + vz * vz || 1), 0, 1); return hypot(qx + vx * k - px, qz + vz * k - pz); }; m = min(pt(x0, z0, ax, az, dx, dz), pt(x1, z1, ax, az, dx, dz), pt(bx, bz, x0, z0, ex, ez)); if (m < R) return true; } return false;
}
// in welke spleet sta je?
const spleet = (s, x, z, ruim = 0) => { if (!s.schuil || s.tun) return null; for (const p of s.schuil.l) if (p.L && abs(p.x - x) < 8 && abs(p.z - z) < 8) { const [u, v] = lokaal(p, x, z); if (abs(u) < .95 && abs(v) < p.L / 2 + ruim) return p; } return null; };
const inHoos = s => s.e?.t === 'hoos' && !s.tun && s.e.l.some(q => hypot(q.x - s.x, q.z - s.z) < 3.3);
const bezet = (s, x, z) => !!s.schuil?.l.some(p => { const [u, v] = lokaal(p, x, z); return abs(u) < 3.2 && abs(v) < (p.L ? p.L / 2 + 2 : 3.6); });

// ---------------------------------------------------------------- erin kruipen en eruit komen
const knop = q => BT.t(Veld.v?.schuil?.in ? 'sl_uit' : 'sl_in'), naam = () => BT.t('sl_naam');
function doe(s, q) { const S = s.schuil; if (S.in) return eruit(s); if (s.rijdt || s.schrik || s.af || S.trek) return; const p = q.sl; S.in = p; S.t = 0; S.los = 0; S.van = null; p.dk.ver = 9; s.zwaai = 0; s.yaw = s.draai = p.h; s.pit = 0; s.wx = s.wz = 0;
  // zag hij je gaan (tot 22 meter), dan weet hij het. Van verder of zonder vrij zicht weet hij alleen ongeveer waar je bleef
  // Keek hij al naar je terwijl hij nog niet achter je aan zat, dan heeft hij het ook gezien
  for (const j of s.ex?.J || []) { const keek = j.st !== 'jaagt' && j.st !== 'rust' && !j.wacht && j.zie && S.J && !(s.ex.vertrek > 0); j.weet = (j.st === 'jaagt' && (j.zt ?? 9) < 1 || keek) && zicht(s, j, q.x, q.z, 22) ? p : null; if (keek && j.weet) begint(s, s.ex, j, S.J); } [s.x, s.z] = [p.x, p.z]; s.y = s.cy = s.H(p.x, p.z); s.ik.visible = false; Klank.stap(.6); Klank.speel('adem', {v: .9}); S.ad = 1.6; navigator.vibrate?.(20); Veld.knop(); }
function eruit(s, stil) { const S = s.schuil, p = S.in; if (!p) return; S.in = null; p.dk.ver = .3; [s.x, s.z] = wereld(p, 0, 3); s.y = s.cy = s.H(s.x, s.z); s.wx = s.wz = 0; s.ik.visible = true; s.ikweg = undefined; s.draai = p.h; s.af_ = 1.2; if (!stil) { Klank.stap(.6); Veld.knop(); } }

// ---------------------------------------------------------------- wat hij merkt
function zicht(s, j, x, z, r) {
  const d = hypot(x - j.x, z - j.z); if (d > r) return false; if (!Jagers.vrij(s, j.x, j.z, x, z)) return false; if (s.tun || d < 6) return true; const a = s.H(j.x, j.z) + 1.9, b = s.H(x, z) + 1.3; for (const u of [.2, .4, .6, .8]) if (s.H(j.x + (x - j.x) * u, j.z + (z - j.z) * u) > a + (b - a) * u) return false; return true;
}
const ZIE = 32, HOOR = 24, BIJT = 6, EERST = 8.5, KORTER = 2.8, ADEM = 60, MISSEN = 4; // EERST: de allereerste jacht van een landing begint met een langere dreiging
const wacht = (e, j) => max(0, (j.j0 ?? -99) + (j.bijt || BIJT) - e.k); // zoveel tellen kan hij je nog niet grijpen
function merk(s, e, j, q, dt, d, sn, klap, veilig) {
  j.zie = j.hoor = false; if (veilig || s.schuil.in || inHoos(s) || s.tun?.grot?.spleet(s.x, s.z)) return; const a = abs(hoek(atan2(s.x - j.x, s.z - j.z) - j.h)), jaagt = j.st === 'jaagt';
  j.zw = (j.zw || 0) - dt; if (j.zw < 0) { j.zw = .12; /* in een donkere lavabuis telt alleen je lamp (dieper.js) */ const [zr, za] = s.tun?.grot?.ziet?.() || [ZIE, 1.05]; j.zk = (a < za + (jaagt ? .3 : 0) || d < 2.4) && zicht(s, j, s.x, s.z, jaagt ? zr * 1.28 : zr); } j.zie = !!j.zk; const r = s.rijdt ? 44 : sn > 4.7 ? HOOR + (jaagt ? 14 : 0) : klap > 0 ? 18 : sn > 2.4 ? 5 : 0; j.hoor = d < r;
}
// lawaai dat je zelf maakt, verraadt waar je bent. Van een plek ver bij jou vandaan trekt hij zich niets aan: lokken bestaat hier niet
function hoor(s, e, x, z, bereik) { if (!(e.fz >= 3) || s.schuil.in || hypot(x - s.x, z - s.z) > 12) return; for (const j of e.J || []) { const d = hypot(j.x - x, j.z - z); if (d > min(bereik, 80)) continue; if (j.wacht) { if (d < min(34, bereik * .6)) Verloop.wek(s, e, j, d); continue; } if (j.st === 'jaagt' || j.op > 0) continue; j.slp = 0; zoek(s, e, j, x, z); } }

// ---------------------------------------------------------------- zoeken: eerst waar hij je het laatst zag, dan de schuilplekken eromheen, dan weg
function zoek(s, e, j, x, z) {
  const S = s.schuil, r1 = e.soort.r1 || 2.1, L = [[x, z, 1.2]]; if (!s.tun) { const K = S.l.filter(p => hypot(p.x - x, p.z - z) < 19).sort((a, b) => (b === S.in) - (a === S.in) || hypot(a.x - x, a.z - z) - hypot(b.x - x, b.z - z)).slice(0, 2); for (const p of K) { const v = 2.1 + r1 * .5, [a, b] = p.L ? p.m.map((m, i) => wereld(p, 0, (i ? -1 : 1) * (p.L / 2 + 1.5))).sort((a, b) => hypot(a[0] - x, a[1] - z) - hypot(b[0] - x, b[1] - z))[0] : wereld(p, 0, v); L.push([a, b, p === S.in ? 3 : 1.7, p]); } const a = random() * 6.283; L.push([x + sin(a) * 9, z + cos(a) * 9, 1]); }
  j.st = 'zoekt'; j.zl = L; j.dw = 0; j.t = 26; [j.tx, j.tz] = L[0];
}
function kwijt(s, e, j, J) { if (!J.stem(s, e, 'kwijt', j, true)) Roep.klink(s, e.sid, 'kwijt', j, {v: 1, pauze: 0}); j.tel = 1; j.kw = 1; }
// hij druipt af: vlot en ver genoeg, in een richting waar ook ruimte is, en hij komt pas weer rondkijken als hij echt weg is
const WEG = 28;
function gaweg(s, e, j) {
  const a0 = atan2(j.x - s.x, j.z - s.z) + (random() - .5) * 1.1; let x = 0, z = 0, b = -1; for (const o of [0, .7, -.7, 1.3, -1.3]) { let X = j.x + sin(a0 + o) * 50, Z = j.z + cos(a0 + o) * 50; const l = min(1, (s.rand - 10) / (hypot(X, Z) || 1)); X *= l; Z *= l; const d = hypot(X - s.x, Z - s.z); if (d > b) { b = d; x = X; z = Z; } if (d > WEG + 8) break; }
  /* in een grot: naar de zaal die het verst van jou ligt */ if (s.tun?.grot) { const G = s.tun.grot, v = Dieper.bereik(G.P, G.zaal(j.x, j.z)), q = Object.keys(v).map(i => G.P.Z[i]).sort((a, b) => hypot(b.x - s.x, b.z - s.z) - hypot(a.x - s.x, a.z - s.z))[0]; x = q.x; z = q.z; }
  Object.assign(j, {st: 'ver', al: 0, zl: null, weet: null, tx: x, tz: z, pt: 14, op: 7, moe: 14, kw: 0, gt: [s.ex.k, hypot(j.x - s.x, j.z - s.z)], wg: s.tun ? null : [s.x, s.z, s.ex.k + 24]}); if (s.tun) j.wt = 0;
}
// hij heeft je gezien: vanaf nu duurt het altijd nog BIJT tellen. Raakte hij je net kwijt, dan is hij sneller weer bij de les
function begint(s, e, j, J) {
  const S = s.schuil, vers = !(e.k - (j.eind ?? -99) < 14); if (vers) { j.j1 = e.k; j.mis = 0; j.bijt = S.gejaagd ? BIJT : EERST; S.gejaagd = 1; } J.jaag(s, e, j, e.soort, j.d); j.uv = null; j.uvt = 0; j.j0 = max(j.j1 ?? e.k, e.k - ((j.bijt || BIJT) - KORTER)); if (vers) j.j0 = j.j1 = e.k; j.zl = null; j.zt = 0; j.lx = s.x; j.lz = s.z; j.kw = 0; j.slp = 0; (S.log ??= []).push([+(e.k).toFixed(1), vers ? 'ziet' : 'weer']); if (!S.gevlucht && !s.tun) vlucht(s, S);
}

// ---------------------------------------------------------------- de weg: om een spleet heen, nooit erdoor
function snijd(p, a, b, m) { const [u0, v0] = lokaal(p, ...a), [u1, v1] = lokaal(p, ...b), hb = HB + m, hl = p.L / 2 + m; let t0 = 0, t1 = 1; for (const [o, d, h] of [[u0, u1 - u0, hb], [v0, v1 - v0, hl]]) { if (abs(d) < 1e-6) { if (abs(o) > h) return false; continue; } let a = (-h - o) / d, b = (h - o) / d; if (a > b) [a, b] = [b, a]; t0 = max(t0, a); t1 = min(t1, b); } return t0 < t1 - .001; }
const lijf = q => klem((q.r1 || 2.1) * .45, .9, 1.5);
function weg(s, j, q, X, Z) {
  const m = lijf(q); let b = null, bs = 1e9; for (const p of s.schuil.l) if (p.L) { const d = hypot(p.x - j.x, p.z - j.z); if (d < 60 && d < bs && snijd(p, [j.x, j.z], [X, Z], m)) { bs = d; b = p; } } if (!b) return rots(s, j, X, Z);
  const H = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([k, l]) => wereld(b, k * (HB + m + .9), l * (b.L / 2 + m + .9))), vrij = (a, c) => !snijd(b, a, c, m), af = (a, c) => hypot(a[0] - c[0], a[1] - c[1]), A = [j.x, j.z], E = [X, Z]; let w = null, wl = 1e9;
  for (let i = 0; i < 4; i++) { if (!vrij(A, H[i])) continue; const l0 = af(A, H[i]); if (vrij(H[i], E)) { const l = l0 + af(H[i], E); if (l < wl) { wl = l; w = H[i]; } } for (const k of [1, 3]) { const c = H[(i + k) % 4]; let l = l0 + af(H[i], c); if (vrij(c, E)) l += af(c, E); else l += 30; if (l < wl) { wl = l; w = l0 < .8 ? c : H[i]; } } }
  return w ? rots(s, j, ...w) : [X, Z];
}
// staat er een rots in de weg, dan mikt hij er net naast in plaats van ertegenaan te lopen
function rots(s, j, X, Z) { const dx = X - j.x, dz = Z - j.z, L = hypot(dx, dz) || 1, x = dx / L, z = dz / L; let b = null, bl = min(L, 9); for (const q of s.blok) { if (q[2] < .9) continue; const a = q[0] - j.x, c = q[1] - j.z, l = a * x + c * z; if (l <= 0 || l > bl) continue; const w = a * z - c * x; if (abs(w) < q[2] + 1.25) { bl = l; b = [q, w]; } } if (!b) return [X, Z]; const [q, w] = b, k = j.kant && j.omrots === q ? j.kant : w > 0 ? -1 : 1; j.kant = k; j.omrots = q; const R = (q[2] + 1.9) * k; return [q[0] + z * R, q[1] - x * R]; }
const uitDoos = (s, j, q) => { const m = lijf(q) * .8; for (const p of s.schuil.l) if (p.L && abs(p.x - j.x) < 12 && abs(p.z - j.z) < 12) { const [u, v] = lokaal(p, j.x, j.z), a = HB + m - abs(u), b = p.L / 2 + m - abs(v); if (a <= 0 || b <= 0) continue; const [x, z] = a < b ? wereld(p, (u < 0 ? -1 : 1) * (HB + m), v) : wereld(p, u, (v < 0 ? -1 : 1) * (p.L / 2 + m)); j.x = x; j.z = z; } };

// ---------------------------------------------------------------- de jager zelf, elke tel. J: hulpjes uit jagers.js
function jager(s, e, j, q, dt, n, sn, klap, J) {
  const S = s.schuil, G = s.tun?.grot, g = j.g; S.J = J; const d = j.d = hypot(s.x - j.x, s.z - j.z), r1 = q.r1 || 2.1; if (dt <= 0) return; for (const k of ['moe', 'op', 'los', 'gr', 'tel']) j[k] = max(0, (j[k] || 0) - dt); j.t -= dt; j.pt = (j.pt || 0) - dt; j.cd -= dt; j.schijn = 0; j.stil = false; j.lok = null;
  const inG = !!G?.spleet(s.x, s.z); /* in een grot past hij niet in de smalle spleten */ const veilig = !G && (hypot(s.x, s.z) < 7 && !(e.vertrek > 0) || Klussen.veilig(s)), rustig = e.fz !== 3 || s.vrede > 0;
  if (j.wacht) { Verloop.wacht(s, e, j, dt, d, S.in || inHoos(s) ? 0 : sn, veilig || !!G || !!S.in); if (j.wacht) { g.visible = d < 420; if (g.visible) g.tik(s, j, dt * (j.diep > 0 ? .3 : 1), n, 60); return; } }
  if (j.st !== j.vst) { if (j.st === 'jaagt' && j.vst !== 'jaagt' && j.lx == null) { j.lx = s.x; j.lz = s.z; j.zt = 0; } j.vst = j.st; }
  merk(s, e, j, q, dt, d, sn, klap, veilig || rustig || j.op > 0 || inG); const ziet = j.zie || j.hoor; let X, Z, v = 0, draai = 1.9, kijkt = null, arm = null; const sp = spleet(s, s.x, s.z, .4), hard = 6.4 * Stappen.MENS * (1 + .07 * Smid.lvl('beweging'));
  if (!G && j.st !== 'jaagt') { const st = j.st; J.ritme(s, e, j, q, dt, d); if (j.st !== st) j.zl = null; }

  if (j.st === 'jaagt') {
    const wt = wacht(e, j); if (ziet) { j.lx = s.x; j.lz = s.z; j.zt = 0; j.lsp = sp; } else j.zt = (j.zt || 0) + dt; X = j.lx; Z = j.lz; j.jw = e.k; j.eind = e.k; e.dichtst = min(e.dichtst ?? 99, d); j.bezig = 1;
    v = 1.13 * hard * (s.rijdt ? 1.8 : 1 + .3 * (s.sprint || 0) * (j.zie ? 1 : 0)); if (wt > 0) v = min(v, max(0, d - r1 - 2.6) / max(.6, wt) + .4);
    if (veilig) { kwijt(s, e, j, J); gaweg(s, e, j); }
    else if (inG) { // hij blijft even voor de spleet staan snuiven en geeft het dan op
      const p = G.P.N.map(o => [hypot(o.x - s.x, o.z - s.z), o]).sort((a, b) => a[0] - b[0])[0][1]; X = p.vx; Z = p.vz; j.uv = null; j.klaar = 0; if (hypot(X - j.x, Z - j.z) < 2.2) { v = 0; kijkt = atan2(s.x - j.x, s.z - j.z); } if ((j.gs = (j.gs || 0) + dt) > 6) { j.gs = 0; kwijt(s, e, j, J); gaweg(s, e, j); j.op = 11; } }
    else if (j.weet && S.in === j.weet) { // hij zag je erin kruipen
      const p = S.in, [a, b] = wereld(p, 0, 1.9 + r1 * .45); X = a; Z = b; j.zt = 0; v = max(v, 3.2); if (hypot(j.x - a, j.z - b) < .9) { v = 0; kijkt = p.h + PI; if (wt <= 0 && (j.pak = (j.pak || 0) + dt) > .9) { j.pak = 0; eruit(s, 1); J.begSchrik(s, e, j); return; } } else j.pak = 0; }
    else if (j.lsp && (sp === j.lsp || j.lsp && j.zt > .2 && spleet(s, j.lx, j.lz, .4))) { // je zit in een spleet: naar de opening waar je het dichtst bij bent
      if (j.uitsp?.uit) { j.mp = null; j.snuif = 0; } /* je was eruit en komt terug: hij neemt de opening waar hij nu het dichtst bij staat, niet die van daarnet */ const p = j.lsp, [, vs] = lokaal(p, j.lx, j.lz), [, vj] = lokaal(p, j.x, j.z), af = lijf(q) + .55, ik = j.opening && j.mp === p ? j.opening : vj > 0 ? 1 : -1; if (j.mp !== p) { j.mp = p; j.opening = null; j.sn_ = 0; } let kant = ik; const M = k => wereld(p, 0, k * (p.L / 2 + af)); let [a, b] = M(kant), bij = hypot(j.x - a, j.z - b) < 1.1;
      // eerst staat hij even aan de opening te snuiven, pas dan loopt hij om
      if (!j.opening) j.opening = kant; if (bij) { j.sn_ = (j.sn_ || 0) + dt; if (!j.snuif) { j.snuif = 1; J.poot(s, j, .8); Roep.klink(s, e.sid, 'luister', j, {v: .9, pauze: 2}); } if (j.sn_ > SNUIF && vs * kant < -.7) { j.opening = kant = -kant; j.sn_ = 0; j.snuif = 0; [a, b] = M(kant); bij = false; } } X = a; Z = b; v = max(v, wt > 0 ? 2.4 : v);
      if (bij) { v = 0; kijkt = atan2(p.x - a, p.z - b); if (sp !== p && j.zt > .6 && j.sn_ > 1) { j.lsp = null; kwijt(s, e, j, J); zoek(s, e, j, a, b); } else if (sp === p) arm = {p, kant, diep: p.L / 2 - lokaal(p, s.x, s.z)[1] * kant, wt}; }
      j.uitsp = {p, t: 6}; }
    else { j.lsp = null; const o = j.uitsp; // je glipte er aan de andere kant uit
      if (o && !o.uit) { o.uit = 1; j.sn_ = 0; } /* je bent eruit: dat moet hij eerst doorhebben */ if (o && (o.t -= dt) > 0 && snijd(o.p, [j.x, j.z], [X, Z], lijf(q))) { const k = j.mp === o.p && j.opening || (lokaal(o.p, j.x, j.z)[1] > 0 ? 1 : -1), [a, b] = wereld(o.p, 0, k * (o.p.L / 2 + lijf(q) + .55)); if (!o.klaar && hypot(j.x - a, j.z - b) < 5) { if (hypot(j.x - a, j.z - b) < 1.1) { v = 0; kijkt = atan2(o.p.x - a, o.p.z - b); if ((j.sn_ = (j.sn_ || 0) + dt) > SNUIF) { o.klaar = 1; o.t = 9; } else o.t = 6; } else { X = a; Z = b; } } } else if (o && o.t <= 0) { j.uitsp = null; j.mp = null; j.sn_ = 0; }
      if (!ziet && !(v === 0 && kijkt != null) && (hypot(j.lx - j.x, j.lz - j.z) < 1.8 || j.zt > 5)) { (S.log ??= []).push(['kwijt', +(e.k - (j.j0 ?? e.k)).toFixed(), +d.toFixed(1), +(j.zt || 0).toFixed(1)]); kwijt(s, e, j, J); zoek(s, e, j, j.lx, j.lz); }
      else if (e.k - (j.j0 ?? e.k) > (G ? 26 : ADEM) && d > r1 + 1.6) { (S.log ??= []).push(['adem', +(e.k - j.j0).toFixed(), +d.toFixed(1)]); kwijt(s, e, j, J); gaweg(s, e, j); j.op = 14; j.moe = 24; } // buiten adem: hij laat je gaan
      if (j.st !== 'jaagt') Wezens.zie(e.sid); }
  } else {
    if (j.bezig && e.k - j.jw > 5) { j.bezig = 0; if (!j.i) e.ontk = (e.ontk || 0) + 1; }
    if (ziet && j.st !== 'rust') { j.al = (j.al || 0) + dt * (j.zie ? (d < 12 ? 3.4 : 1.7) : 1.3); if (j.al > 1) { if (j.zie) { if (!(e.vertrek > 0)) { begint(s, e, j, J); X = s.x; Z = s.z; } } else if (!j.zl?.length || hypot(j.zl[0][0] - s.x, j.zl[0][1] - s.z) > 5) { zoek(s, e, j, s.x, s.z); J.stem(s, e, 'luister', j); } } } else j.al = max(0, (j.al || 0) - dt * .5);
    if (j.st === 'rust') { if (j.t < 0) { j.slp = 0; j.st = 'ver'; J.patrouille(s, e, j); } }
    else if (j.st === 'zoekt') { j.zl ??= [[j.tx, j.tz, 1.5]]; const o = j.zl[0]; if (!o || j.t < 0) { gaweg(s, e, j); } else { X = o[0]; Z = o[1]; v = min(3.5, q.v * .62); if (hypot(X - j.x, Z - j.z) < 1.1 || (o.w = (o.w || 0) + dt) > 11) { v = 0; const p = o[3], bij = p && p === S.in; kijkt = p ? atan2(p.x - j.x, p.z - j.z) : (o.h ??= j.h) + 1.1 * sin((j.dw || 0) * 2.2); if (!o.sn && p) { o.sn = 1; J.poot(s, j, .6); if (bij) Roep.klink(s, e.sid, 'luister', j, {v: 1, pauze: 0}); } if ((j.dw = (j.dw || 0) + dt) > o[2]) { j.dw = 0; j.zl.shift(); if (bij) j.zl.length = 0; } } } }
    if (j.st === 'ver' && j.gt && e.k - j.gt[0] > 6) { const vast = d < 30 && d - j.gt[1] < 9; j.gt = null; if (vast) { const op = j.op; j.kant = -(j.kant || 1); gaweg(s, e, j); j.op = op; j.gt = null; } } /* komt hij niet weg, dan zoekt hij een andere kant */ if (j.st === 'ver') { X = j.tx; Z = j.tz; v = q.v * .52; const wg = j.wg; if (wg) { if (e.k > wg[2] || hypot(j.x - wg[0], j.z - wg[1]) > WEG) j.wg = null; else { v = max(3, min(4.4, q.v * .8)); if (j.pt < 1) j.pt = 1; if (hypot(X - j.x, Z - j.z) < 3) { const k = j.op, m = j.gt; gaweg(s, e, j); j.wg = wg; j.op = k; j.gt = m; X = j.tx; Z = j.tz; } } } const bd = hypot(e.x - j.x, e.y - j.z);
      if (!G && e.fase === 2 && e.aan && !j.i && !(j.op > 0) && bd < (e.thuis?.[2] ? e.thuis[2] + 24 : 60) * (Eigen.heeft('stilleboor') ? .4 : 1) * (.5 + .7 * (e.heet || 0))) { X = e.x; Z = e.y; if (bd < 3.6) { Expeditie.stop(s); zoek(s, e, j, j.x + 8, j.z + 8); } }
      else if (hypot(X - j.x, Z - j.z) < 3 || j.pt < 0) { J.patrouille(s, e, j); if (!G && random() < .4 && hypot(s.x, s.z) > 14 && !(e.k - (j.eind ?? -99) < 45)) { const a = random() * 6.283, l = 14 + random() * 16, x = s.x + sin(a) * l, z = s.z + cos(a) * l; if (hypot(x, z) < s.rand - 10 && hypot(x, z) > 14) { j.tx = x; j.tz = z; } } X = j.tx; Z = j.tz; } }
  }
  if (j.st !== 'ver') j.gt = j.wg = null; if (j.st !== 'jaagt') { j.lx = null; j.mp = null; j.uitsp = null; }
  // ---- lopen
  X ??= j.x; Z ??= j.z; if (s.vrede > 0 && d < r1 + 7 && j.st !== 'rust') { const a = atan2(j.x - s.x, j.z - s.z); X = j.x + sin(a) * 20; Z = j.z + cos(a) * 20; v = max(v, 3); kijkt = null; }
  if (G) { if (n - (j.wt || 0) > 260) { j.wt = n; j.wp = G.weg(j.x, j.z, X, Z); } if (j.wp) { if (hypot(j.wp[0] - j.x, j.wp[1] - j.z) < 1.2) j.wt = 0; [X, Z] = j.wp; } } else if (v > 0) [X, Z] = weg(s, j, q, X, Z);
  if (j.vast > 0) { j.vast -= dt; const a = j.h + 1.6 * (j.kant || 1); X = j.x + sin(a) * 6; Z = j.z + cos(a) * 6; }
  const h0 = j.h, x0 = j.x, z0 = j.z, wil = kijkt ?? atan2(X - j.x, Z - j.z), da = hoek(wil - j.h), wt = j.st === 'jaagt' ? wacht(e, j) : 0; if (v > 0) v = min(v, max(1.2, hypot(X - j.x, Z - j.z) * 3));
  const tegen = j.tegen && hypot(s.jx, s.jy) > .3; j.tegen = 0; // jij loopt zelf tegen zijn lijf aan (botsen.js)
  const los = j.lucht > 0 || j.lt > 0 || j.klaar > 0; if (j.cd > .95) j.cd = .95; /* na een sprong staat hij hier maar even stil */ if (uitval(s, e, j, q, dt, d, J, !sp && !inG && !S.in && !j.lsp && !(wt > 0) && !rustig && !veilig && kijkt == null, hoek(atan2(s.x - j.x, s.z - j.z) - j.h), tegen)) { if (s.schrik) return; }
  else if (los) { j.klaar = j.lt = j.lucht = 0; j.v = 0; }
  else if (j.diep > 0) j.v = 0; else { const st = j.st === 'jaagt' ? q.gang === 'rol' ? 1.7 : 2.4 : draai; j.h += klem(da * 3, -1, 1) * dt * st; j.v = naar(j.v || 0, v * max(j.st === 'jaagt' ? .3 : .2, cos(da)), dt, q.gang === 'rol' ? .6 : .35); if (v === 0) j.v = naar(j.v, 0, dt, .12); if (j.tel > 0) j.v *= .6; const sx = sin(j.h), sz = cos(j.h), op = G ? 0 : (s.H(j.x + sx * .7, j.z + sz * .7) - s.H(j.x - sx * .7, j.z - sz * .7)) / 1.4, u = j.v * dt * (1 - klem(op * .2, 0, .2)); /* bergop kost hem net zoveel als jou */ j.x += sx * u; j.z += sz * u; }
  if (!(j.lucht > 0) && q.gang !== 'zweef' && !G) for (const [x, z, r] of s.blok) { if (r < .9) continue; const a = j.x - x, b = j.z - z, l = hypot(a, b) || 1, R = r + 1.05; if (l < R) { j.x = x + a / l * R; j.z = z + b / l * R; } }
  // zolang hij je nog niet mag grijpen, blijft hij een paar passen weg
  if (wt > 0 && d < r1 + 1.3 && !S.in) { const u = (r1 + 1.3 - d) * min(1, dt * 6), k = d || 1; j.x += (j.x - s.x) / k * u; j.z += (j.z - s.z) / k * u; }
  if (G) G.duw(j, 1.05); else { uitDoos(s, j, q); const l = hypot(j.x, j.z) || 1, u = e.vertrek > 0 ? 3.4 : 10.5; if (l < u) { j.x *= u / l; j.z *= u / l; } if (l > s.rand - 2) { j.x *= (s.rand - 2) / l; j.z *= (s.rand - 2) / l; } const K = e.K?.aan && e.K.st; if (K) { const a = j.x - K.x, b = j.z - K.z, m = hypot(a, b) || 1; if (m < 17) { j.x = K.x + a / m * 17; j.z = K.z + b / m * 17; } } }
  j.vw = v > 1.5 && !(j.lucht > 0) && !(j.klaar > 0) ? (j.vw || 0) + dt : 0; if (j.vw > .1 && !(j.vast > 0)) { j.vq ??= [j.x, j.z]; if (j.vw > 1.3) { if (hypot(j.x - j.vq[0], j.z - j.vq[1]) < .7) { j.vast = .9; j.kant = -(j.kant || 1); } j.vw = 0; j.vq = null; } } else if (!j.vw) j.vq = null;
  j.dr = naar(j.dr || 0, hoek(j.h - h0) / max(dt, .001), dt, .3); g.visible = d < 420; if (j.diep > 0) j.staat = 1; if (g.visible) Klank.opzij(d < 3 ? 0 : sin(atan2(j.x - s.x, j.z - s.z) - s.yaw) * -.85, () => g.tik(s, j, dt, n, d));
  // ---- grijpen
  if (arm) reik(s, e, j, dt, S, arm, J, n); if (S.trek?.j === j) { const o = S.trek; o.t += dt; const u = min(1, o.t / .45); [s.x, s.z] = [o.x0 + (o.x - o.x0) * u, o.z0 + (o.z - o.z0) * u]; s.wx = s.wz = 0; if (u >= 1) { S.trek = null; J.begSchrik(s, e, j); } return; }
  if (S.in || sp || inG || rustig || veilig || j.st === 'rust' || j.los > 0 || j.diep > .02 || inHoos(s) && d > r1 * .6) return; const d2 = hypot(s.x - j.x, s.z - j.z); if (d2 > r1 || !Jagers.vrij(s, j.x, j.z, s.x, s.z)) return;
  if (j.st !== 'jaagt') { if (!(e.vertrek > 0) && !(j.op > 0)) begint(s, e, j, J); } else if (wacht(e, j) <= 0 && !j.uv && (tegen || d2 < 1.15)) J.begSchrik(s, e, j); // je liep tegen hem aan. Verder pakt hij je alleen met een uitval
}
// De uitval: hij duikt in elkaar en brult (dat zie, hoor en voel je), kiest dan een rechte lijn en schiet vooruit. Wie opzij stapt, wordt gemist; wie rechtdoor rent of blijft staan, niet.
// Daarna staat hij te hijgen met zijn rug naar je toe. Na vier missers is hij het zat
const DUIK = .95, DUIK1 = 1.4, VAST = .32, SCHIET = .82, HARD = 14.5, HIJG = 2.6;
function uitval(s, e, j, q, dt, d, J, mag, da, tegen) {
  const S = s.schuil, r1 = q.r1 || 2.1; let u = j.uv; j.uvt = max(0, (j.uvt || 0) - dt); if (j.st !== 'jaagt' || s.vrede > 0) { if (u) { j.uv = null; if (j.lucht > 0) { j.lucht = 0; j.g.zet(s, j); } j.klaar = 0; } return false; }
  if (!u) { if (!mag || !j.zie || j.uvt > 0 || d > r1 + 4.6 || abs(da) > .9 || !Jagers.vrij(s, j.x, j.z, s.x, s.z)) return false; u = j.uv = {f: 0, t: S.gedoken ? DUIK : DUIK1, h: j.h}; S.gedoken = 1; J.stem(s, e, 'jaagt', j, true); navigator.vibrate?.([50, 50, 50, 50, 90]); Schaal.stof(s, j.x, j.z, .9); }
  u.t -= dt; j.jw = j.eind = e.k;
  if (u.f === 0 && wacht(e, j) <= 0 && !S.in && !spleet(s, s.x, s.z, .4) && !s.tun?.grot?.spleet(s.x, s.z) && !inHoos(s) && (tegen || hypot(j.x - s.x, j.z - s.z) < 1.15)) { j.uv = null; j.klaar = 0; J.begSchrik(s, e, j); return true; } // wie tegen hem aan loopt terwijl hij in elkaar duikt, is hij ook kwijt
  if (u.f === 0) { j.klaar = max(.01, u.t); if (u.t > VAST) u.h = atan2(s.x - j.x, s.z - j.z); j.h += klem(hoek(u.h - j.h) * 6, -1, 1) * dt * 5; const wil = d > 4 ? .85 * 6.4 * Stappen.MENS * (u.t > VAST ? 1 : .4) : 0; j.v = naar(j.v || 0, min(wil, max(0, (d - 3.4) * 3)), dt, .12); j.x += sin(j.h) * j.v * dt; j.z += cos(j.h) * j.v * dt;
    if (u.t <= 0) { u.f = 1; u.t = SCHIET; j.h = u.h; j.klaar = 0; s.beef = max(s.beef || 0, .06); } return true; }
  if (u.f === 1) { const n = max(1, Math.ceil(dt * HARD / .5)); let bots = false; for (let i = 0; i < n && !bots; i++) { j.x += sin(u.h) * HARD * dt / n; j.z += cos(u.h) * HARD * dt / n; if (!S.in && !spleet(s, s.x, s.z, .4) && !s.tun?.grot?.spleet(s.x, s.z) && !inHoos(s) && hypot(j.x - s.x, j.z - s.z) < 1.3) { j.uv = null; j.lucht = 0; J.begSchrik(s, e, j); return true; } for (const b of s.blok) if (b[2] >= .9 && hypot(j.x - b[0], j.z - b[1]) < b[2] + .9) { bots = true; break; } }
    j.v = HARD * .6; if (q.gang === 'spring') j.lucht = max(.01, sin((1 - max(0, u.t) / SCHIET) * PI) * 1.5); if (u.t <= 0 || bots) { if (j.lucht > 0) { j.lucht = 0; j.g.zet(s, j); } u.f = 2; u.t = HIJG + (bots ? 1.2 : 0); j.mis = (j.mis || 0) + 1; (S.log ??= []).push(['mis', +d.toFixed(1)]); Schaal.stof(s, j.x, j.z, 1.4); Klank.dreun(min(1, 9 / max(4, d))); navigator.vibrate?.(40); } return true; }
  // hijgen: hij glijdt uit, schudt zijn kop en draait zich pas aan het eind weer om
  j.v = naar(j.v, 0, dt, .16); j.x += sin(j.h) * j.v * dt; j.z += cos(j.h) * j.v * dt; if (u.t < .8) j.h += klem(da * 3, -1, 1) * dt * 2.2; if (u.t <= 0) { j.uv = null; j.uvt = 1; if (j.mis >= (s.tun ? 2 : MISSEN)) { (S.log ??= []).push(['zat', +d.toFixed(1)]); kwijt(s, e, j, J); gaweg(s, e, j); j.op = 14; j.moe = 34; } } return true;
}
const SNUIF = 3.45;
// na een tel of vier in dezelfde spleet komt zijn arm naar binnen, elke tel wat verder
const reikt = S => S.spt < 4 ? 0 : 1 + (S.spt - 4) * .42;
function reik(s, e, j, dt, S, a, J, n) {
  S.armT = {a, n}; const r = reikt(S); if (!(r > 0) || S.trek) return; if (!S.armk) { S.armk = 1; J.stem(s, e, 'jaagt', j, true) || Roep.klink(s, e.sid, 'jaagt', j, {v: .8, pauze: 0}); Schaal.stof(s, ...wereld(a.p, 0, a.kant * a.p.L / 2), 1); navigator.vibrate?.([40, 30, 40]); s.beef = max(s.beef || 0, .08); }
  if (S.armr >= a.diep - .25 && a.wt <= 0 && !(s.vrede > 0)) { const [x, z] = wereld(a.p, 0, a.kant * (a.p.L / 2 + .9)); S.trek = {j, t: 0, x0: s.x, z0: s.z, x, z}; navigator.vibrate?.([200, 40, 200]); }
}

// ---------------------------------------------------------------- een klein dier wijst de weg: bij de eerste jacht schiet het voor je uit een spleet of holte in
function vlucht(s, S) {
  S.gevlucht = 1; let b = null, bs = 1e9; for (const p of S.l) if (!p.vast) /* daar staat rots voor */ for (const m of p.m) { const d = hypot(m[0] - s.x, m[1] - s.z), a = abs(hoek(atan2(m[0] - s.x, m[1] - s.z) - s.yaw)); if (d < 9 || d > 48) continue; const f = d + a * 9; if (f < bs) { bs = f; b = [p, m]; } } if (!b) { S.gevlucht = 0; return; }
  const [p, m] = b, a = atan2(m[0] - s.x, m[1] - s.z), k = hoek(a - s.yaw) > 0 ? 1 : -1, st = abs(hoek(a - s.yaw)) > .9 ? s.yaw + k * .3 : a + .12; S.dier = {g: S.g, p, x: s.x + sin(st) * 5, z: s.z + cos(st) * 5, h: a, t: 0, m, f: 0, v: 7.4}; S.g.visible = true; S.g.rotation.y = a; S.log?.push(['dier', p.k]);
}
function dier(s, S, dt, n) {
  const o = S.dier; if (!o) return; o.t += dt; let [X, Z] = o.m; if (o.in_) { const e = o.p.L ? wereld(o.p, 0, 0) : [o.p.x, o.p.z]; [X, Z] = e; } const d = hypot(X - o.x, Z - o.z), wacht_ = !o.in_ && d > 5 && hypot(o.x - s.x, o.z - s.z) > 13; // te ver voor? dan kijkt het even om
  if (d < .5) { if (!o.in_) { o.in_ = 1; o.v = 5; Schaal.stof(s, o.x, o.z, .7); } else o.uit = (o.uit || 0) + dt; } const v = wacht_ || o.uit ? 0 : o.v; o.h += hoek((wacht_ || o.uit ? atan2(s.x - o.x, s.z - o.z) : atan2(X - o.x, Z - o.z)) - o.h) * min(1, dt * 9);
  if (v) { const [x, z] = o.in_ ? [X, Z] : rots(s, o, X, Z), a = atan2(x - o.x, z - o.z); o.x += sin(a) * v * dt; o.z += cos(a) * v * dt; o.f += dt * 3.1; } const hup = v ? abs(sin(o.f * PI)) : 0; if (v && (o.pt = (o.pt || 0) - dt) < 0) { o.pt = .33; Roep.klink(s, 'stapje', 3, o, {v: .5, pauze: .2}); Schaal.stof(s, o.x, o.z, .25); }
  o.g.position.set(o.x, s.H(o.x, o.z) + hup * .55, o.z); o.g.rotation.y = o.h; o.g.anim?.({hop: hup, plat: v && hup < .2 ? .6 : 0, vy: cos(o.f * PI) * (v ? 3 : 0), blij: 0, wiebel: 1, v, f: o.f}, dt, n); if (o.t > 26 || o.uit > 7 && hypot(o.x - s.x, o.z - s.z) > 5) { o.g.visible = false; S.dier = null; }
}

// ---------------------------------------------------------------- elke tel, na de gewone camera (veld.js)
// een brokje erts van 40 centimeter kan 13.000 driehoeken hebben, ook als het 100 meter verderop ligt. Van ver tekenen we dezelfde vorm grover: punten die dicht bij elkaar liggen worden er een
function grover(g) {
  const p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count; g.computeBoundingSphere(); const st = g.boundingSphere.radius / 7, M = new Map, eerst = [], I = [], hok = i => { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v / st)).join(); let q = M.get(k); if (q == null) { M.set(k, q = eerst.length); eerst.push(i); } return q; };
  for (let i = 0; i < n; i += 3) { const [a, b, c] = [0, 1, 2].map(k => hok(ix ? ix.getX(i + k) : i + k)); if (a !== b && b !== c && a !== c) I.push(a, b, c); }
  const u = new T.BufferGeometry; for (const [k, q] of Object.entries(g.attributes)) { const z = q.itemSize, A = new Float32Array(eerst.length * z); eerst.forEach((i, m) => { for (let c = 0; c < z; c++) A[m * z + c] = q.getComponent(i, c); }); u.setAttribute(k, new T.BufferAttribute(A, z)); } u.setIndex(I); u.computeVertexNormals(); return u;
}
// op een wereld met schuilplekken staat al meer: daar gaan de losse stenen eerder over op hun grove vorm, werpen ze alleen dichtbij schaduw en houdt het gruis eerder op
function dunner(s) { for (const q of s.S.userData.stuks || []) { if (q.dun_) continue; q.dun_ = 1; const n = q.q[0]?.name; if (n === 'schuil') continue; q.sch = min(q.sch, 12); const keer = (a, f) => typeof a === 'function' ? r => a(r) * f : a * f, L = q.lod.length; q.lod = q.lod.map(([g, a], i) => [g, n === 'tapijt' ? keer(a, .75) : i < L - 1 ? keer(a, .7) : a]); q.vuil = 1; } }
let licht_ = []; function lichter(s, S) { for (const o of licht_) { o.vol.dispose(); o.dun.dispose(); } S.licht = licht_ = []; dunnen(s, S, q => q.s === 'stof'); }
// de vondsten van de tocht worden na begin nog samengevoegd (Bundel): die komen bij de eerste tel aan de beurt
function dunnen(s, S, wie) { for (const q of s.dk) if (wie(q) && q.g) q.g.traverse(m => { const g = m.geometry; if (!m.isMesh || m.isInstancedMesh || Array.isArray(m.material) || !g?.attributes.position || (g.index?.count ?? g.attributes.position.count) < 3000) return; S.licht.push({q, m, vol: g, dun: grover(g)}); });
  // de grove vormen gaan achter het laadscherm al naar de videochip (Laden.verf tekent ook wat onzichtbaar is). In het eerste beeld van de tocht gaat dit groepje weer weg
  S.vooraf = new T.Group; S.vooraf.visible = false; for (const o of S.licht) S.vooraf.add(new T.Mesh(o.dun, o.m.material)); s.S.add(S.vooraf); }
function camera(s, dt, n) {
  const S = s.schuil; if (!S) return; if (S.vooraf) { s.S.remove(S.vooraf); S.vooraf = null; } dt = max(0, dt); const p = S.in, e = s.ex; if (p && (s.af || s.schrik)) eruit(s, 1);
  if (S.in) { S.t += dt; s.ik.visible = false; const st = hypot(s.jx, s.jy); if (st < .15) S.los = 1; else if (st > .4 && S.los && S.t > .5) eruit(s); }
  if (S.in) { // van binnenuit, laag bij de grond
    const w = p.k === 'wrak', [x, z] = wereld(p, w ? .1 : 0, w ? .7 : -.1), y = s.H(p.x, p.z) + (w ? .95 : .92) + .012 * sin(n / 480), u = min(1, S.t / .4), c = s.cam, a = s.yaw; s.pit = klem(s.pit, -.5, .6); S.van ??= c.position.clone(); c.position.set(S.van.x + (x - S.van.x) * u, S.van.y + (y - S.van.y) * u, S.van.z + (z - S.van.z) * u); c.lookAt(c.position.x + sin(a) * 3, c.position.y - s.pit * 2.2, c.position.z + cos(a) * 3); if (abs(c.fov - 68) > .2) { c.fov = 68; c.updateProjectionMatrix(); }
    const D = min(60, ...(e?.J || []).map(j => j.g.visible ? j.d ?? 60 : 60)); if ((S.ad -= dt) < 0) { S.ad = D < 7 ? 2.1 : D < 20 ? 2.5 : 3.4; Klank.speel(D < 5 ? 'hijg' : 'adem', {v: D < 7 ? .45 : .8}); } }
  const sp = spleet(s, s.x, s.z, 0); if (sp && !s.schrik) { if (S.sp !== sp) { S.sp = sp; S.spt = 0; } S.spt += dt; S.uit = 0; } else if ((S.uit = (S.uit || 0) + dt) > 5) { S.spt = 0; S.sp = null; S.armk = 0; } gangcam(s, S, dt, sp); draaihoos(s, S, dt, n);
  // de arm schuift naar buiten en weer terug
  const A = S.arm, o = S.armT && S.armT.n === n && !s.schrik ? S.armT.a : null, wil = o ? min(o.diep, reikt(S)) : 0; if (o) S.armo = o; S.armr = naar(S.armr || 0, wil, dt, wil > (S.armr || 0) ? .3 : .18); A.visible = S.armr > .12 && !!S.armo && !s.schrik; if (!A.visible && !wil) S.armr = 0;
  if (A.visible) { const q = S.armo, y0 = s.H(q.p.x, q.p.z), L = S.armr + 1.6, k = 9, P = i => { const v = L * i / k, [x, z] = wereld(q.p, .16 * sin(i * 1.3 + n / 190) * min(1, i / 3) * (1 - i / 14), q.kant * (q.p.L / 2 + 1.6 - v)); return [x, y0 + 1.5 - .45 * (i / k) + .13 * sin(i * .9 + n / 260), z]; }; for (let i = 0; i < k; i++) { const a = P(i), b = P(i + 1), m = A.l[i]; m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.lookAt(b[0], b[1], b[2]); m.scale.z = hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / .6; } const a = P(k - 1), b = P(k), h = atan2(b[0] - a[0], b[2] - a[2]); A.k.forEach((m, i) => { m.position.set(...b); m.rotation.set(.2 + .25 * sin(n / 120 + i), h + (i - 1) * (.4 + .2 * sin(n / 150)), 0); }); }
  if (S.dt_ == null) dunnen(s, S, q => q.s === 'exp' && !['boor', 'plek', 'kern', 'post'].includes(q.id));
  if ((S.dt_ = (S.dt_ || 0) - dt) < 0) { S.dt_ = 1; dunner(s); }
  if (S.licht.length && (S.lt = (S.lt || 0) - dt) < 0) { S.lt = .2; for (const o of S.licht) { const ver = hypot(o.q.x - s.x, o.q.z - s.z) > (o.m.geometry === o.dun ? 7 : 9) && o.q !== s.bij; o.m.geometry = ver ? o.dun : o.vol; } }
  dier(s, S, dt, n); if (!s.tun) { const z = Rotsen.zicht(T, s.cam); for (const q of S.stuks) q.tik(z.x, z.z, z.a, z.h); if (S.gat) { if (S.in?.k === 'holte') { S.gat.q[0].visible = false; S.gat.vuil = 1; } } /* van binnen kijk je langs de steen zelf naar buiten */ }
}
return {WERELD, begin, camera, jager, hoor, dicht, spleet, inHoos, bezet, zicht, knop, naam, doe, eruit, wacht, wereld, lokaal, BIJT};
})();
