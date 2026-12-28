// Pronk: vier grote vondsten per landing, elk verder weg en rijker dan de vorige. Je ziet ze aan hun licht, het gruis op de grond en hun klank; er staat nergens een bordje.
// st: dicht (in de rots) -> los -> rug | sleep | lucht (ballon) -> in (op je lander). Wat je laat staan, staat er de volgende keer nog: Smid.s.prk[wereld] = {g: hoeveelste stel, w: bits van wat je al hebt}.
// Hoe je de eerste openmaakt (knal, groei, trek, hand) bepaalt wat er daarna op deze landing gebeurt: wend().
const Pronk = (() => {
const {sin, cos, PI, min, max, hypot, atan2, floor, round, ceil, abs, sqrt, random} = Math, t_ = BT.t; let T = null;
Object.assign(BT.N, {pr_hak: ['Openhakken', 'Break open'], pr_til: ['Optillen', 'Pick up'], pr_ruil: ['Ruilen voor {n} {w}', 'Swap for {n} {w}']});
const AANTAL = [4, 6, 9, 14], KRACHT = [1, .92, .84, .76], SLEEP = [.97, .92, .84, .76];
const naar = (a, b, dt, tau) => a + (b - a) * (1 - Math.exp(-dt / tau));
// vanaf je derde landing. Vrolijke werelden houden hun eigen spel
const lees = s => (+Smid.s.vl || 0) > 2 && s.tocht !== 'eerste' && s.tocht !== 'blij';
const boek = p => { const B = Smid.s.prk && typeof Smid.s.prk === 'object' && !Array.isArray(Smid.s.prk) ? Smid.s.prk : (Smid.s.prk = {}), k = Uitrusting.sleutel(p), q = B[k] && typeof B[k] === 'object' ? B[k] : (B[k] = {}); q.g = +q.g || 0; q.w = +q.w || 0; return q; };
// elke grondstof heeft overal dezelfde kleur, op elke wereld: wie dat een keer ziet, weet de volgende keer van ver wat er ligt
const KL = {ijs: 0x5fd4ff, ijzer: 0xff8a4a, zuurstof: 0x7fa8ff, silicium: 0xffd75a, titaan: 0xb07cff, koolstof: 0x5af0a8, goud: 0xffb01e, zwavel: 0xe8f03a, vluchtig: 0xff8ac8, kristal: 0xc49aff};
const kleur = id => new T.Color(KL[Mineralen.L[id].s] ?? 0xf0dfa8);

// ---------------------------------------------------------------- vormen: één klomp per vondst, één tekenopdracht
const vormen = {};
// één kristal: zes ongelijke vlakken, iets taps, met een schuin geslepen punt. Donker aan de voet, licht in de punt, elk vlak net anders: zo lijkt het op steen en niet op plastic
function staaf(R, r, h, m, zet_) {
  const ring = (y, s, dx = 0, dz = 0) => Array.from({length: 6}, (_, k) => { const a = k / 6 * 2 * PI + (R() - .5) * .34, w = r * s * (.8 + R() * .34); return [cos(a) * w + dx, y, sin(a) * w + dz]; });
  const A = ring(-.12 * h, .8), B = ring(h * (.6 + R() * .14), 1), top = [(R() - .5) * r * 1.1, h, (R() - .5) * r * 1.1], mid = B.map(q => [q[0] * .42 + top[0] * .58, q[1] + (h - q[1]) * (.62 + R() * .2), q[2] * .42 + top[2] * .58]);
  for (let k = 0; k < 6; k++) { const n = (k + 1) % 6, f = .62 + R() * .5, g = min(1.35, f + .22); zet_([A[k], B[k], B[n]], f, m); zet_([A[k], B[n], A[n]], f, m); zet_([B[k], mid[k], mid[n]], g, m); zet_([B[k], mid[n], B[n]], g, m); zet_([mid[k], top, mid[n]], g + .12, m); }
}
function vorm(id, i) {
  return vormen[id + i] ??= (() => { const M = Mineralen.L[id], metaal = (M.m || 0) > .5, R = Tocht.bron(id.length * 91 + i * 7 + id.charCodeAt(0)), p = [], c = [], a = kleur(id), b = new T.Color(M.k[0]).lerp(a, .45), wit = new T.Color(1, 1, 1), o = new T.Object3D(), v = new T.Vector3(), K = new T.Color(), n = metaal ? 7 + i * 2 : 11 + i * 3;
    const punt = (x, y, z, f) => { v.set(x, y, z).applyMatrix4(o.matrix); p.push(v.x, v.y, v.z); const u = min(1, max(0, v.y / .95)); K.copy(b).multiplyScalar(.2 + .8 * min(1, u * 1.7)).lerp(a, u * .35).lerp(wit, max(0, u - .55) * .55).multiplyScalar(f); c.push(K.r, K.g, K.b); };
    for (let k = 0; k < n; k++) { const w = k ? .1 + .46 * sqrt(R()) : 0, h = k * 2.4 + R(), l = metaal ? 1 : k ? (1.02 - w * .95) * (.55 + R() * .5) : 1.08; o.position.set(cos(h) * w, metaal ? .16 + (k ? R() * .5 : .2) : 0, sin(h) * w);
      if (metaal) { o.rotation.set(R() * 6, R() * 6, 0); o.scale.set(1.1, .82, 1); o.updateMatrix(); const g = new T.IcosahedronGeometry(k ? .2 + R() * .26 : .5, 1), q = g.attributes.position, d = Array.from({length: 7}, () => [new T.Vector3(R() - .5, R() - .5, R() - .5).normalize(), .6 + R() * .25]), s = k ? .33 : .5; for (let j = 0; j < q.count; j += 3) { const f = .72 + R() * .4; for (let e = 0; e < 3; e++) { const x = new T.Vector3().fromBufferAttribute(q, j + e), r = x.length(); x.normalize(); let m = 1; for (const [N, D] of d) { const t = x.dot(N); if (t > .1) m = min(m, D / t); } punt(x.x * r * m, x.y * r * m, x.z * r * m, f); } } continue; }
      o.rotation.set(sin(h) * w * 1.25, 0, -cos(h) * w * 1.25); o.scale.setScalar(1); o.updateMatrix(); staaf(R, k ? .075 + R() * .06 : .16, l, 0, (q, f) => { for (const e of q) punt(...e, f); }); }
    const G = new T.BufferGeometry; G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('color', new T.Float32BufferAttribute(c, 3)); G.computeVertexNormals(); return G; })();
}
function model(id, i) { const M = Mineralen.L[id], g = new T.Group(), k = kleur(id), me = (M.m || 0) > .5; g.m = new T.Mesh(vorm(id, i), new T.MeshStandardMaterial({vertexColors: true, flatShading: true, roughness: me ? .32 : .1, metalness: me ? .75 : .12, envMapIntensity: 1.9, emissive: k, emissiveIntensity: .07})); g.m.castShadow = false; g.m.scale.setScalar([1.15, 1.6, 2.1, 2.8][i]); g.add(g.m); return g; }

// ---------------------------------------------------------------- neerzetten
function begin(s, T_) {
  T = T_; s.pr = null; if (!s.lees) return; const B = boek(s.p), R = Tocht.bron(Tocht.sleutel(s.p).length * 7919 + (s.zaad >>> 0)), top = Object.keys(Mineralen.lijst(s.p)).filter(i => Mineralen.L[i].s).sort((a, b) => Mineralen.raar(a) - Mineralen.raar(b) || Mineralen.kg(a) - Mineralen.kg(b)); if (!top.length) return;
  if (B.w >= 15) { B.g++; B.w = 0; } const P = s.pr = {l: [], fase: 0, hoe: '', t: 0, S: [], ar: null, B}, wil = Gerei.nieuw(), rots = s.land.rots(0, {vlak: true}); rots.color.setRGB(...(s.sc.gb || [.4, .4, .4]).map(v => v * .72)); P.rots = new T.InstancedMesh(Grond.blokvorm(T, 23, 2), rots, 32); P.rots.count = 0; P.rots.receiveShadow = true; P.rots.frustumCulled = false; s.S.add(P.rots); P.o = new T.Object3D(); P.lig = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), PI / 2); let a = (s.vast?.yaw ?? .12) + (R() < .5 ? -1 : 1) * (.45 + R() * .3); const dr = R() < .5 ? -1 : 1, z = Expeditie.zwaarte(s.p);
  for (let i = 0; i < 4; i++) {
    const r = min(s.rand * [.24, .42, .6, .8][i], [30, 62, 104, 150][i]); a += i ? dr * (.3 + R() * .5) : 0; let b = null, bs = 1e9; /* ligt die kant vol meer of lava: steeds verder opzij zoeken */ for (let u = 0; u < 34 || bs >= 300 && u < 160; u++) { const h = a + (R() - .5) * (.7 + max(0, u - 33) * .05), d = r * (.88 + R() * .24), x = sin(h) * d, y = cos(h) * d; let f = 0; for (let k = 0; k < 6; k++) f += abs(s.H(x + cos(k) * 2.4, y + sin(k) * 2.4) - s.H(x, y)); for (const q of s.blok) if (hypot(q[0] - x, q[1] - y) < q[2] + 3) f += 12; for (const q of s.dk) if (hypot(q.x - x, q.z - y) < (q.s === 'stof' ? 6 : 13) + (q.q?.open ? 7 : 0)) f += 14; for (const q of s.ov?.zones || []) if (hypot(q.x - x, q.z - y) < q.r + 2) f += 14; if (s.decor.meer && hypot(s.decor.meer[0] - x, s.decor.meer[1] - y) < s.decor.meer[2] + 5) f += 300; if (s.decor.heet && s.decor.heet(x, y) > 50) f += 300; if (f < bs) { bs = f; b = [x, y]; } }
    if (B.w >> i & 1) continue; const id = i > 2 ? Mineralen.zeldzaam(s.p) : top[min(top.length - 1, round(i / 3 * (top.length - 1)))], open = i ? R() < .3 : wil === 'los' || wil !== 'dicht' && R() < .5; zet(s, i, id, AANTAL[i] + z, b[0], b[1], !open, R); }
  sporen(s, R); s.S.add(P.boog = boog()); stenen(P);
}
// Alle stenen van alle vier de vondsten (de voet en de zeven eromheen) zijn samen één tekening. q.M: acht plekken, eerst de voet. Ver weg of open: dan doen ze niet mee
function plek(q, k, o) { o.updateMatrix(); (q.M ??= [])[k] = (q.M[k] ?? new T.Matrix4()).multiplyMatrices(q.g.matrix, o.matrix); }
function voet(q, o) { const i = q.i; q.g.updateMatrix(); o.position.set(0, .02, 0); o.rotation.set(0, 0, 0); o.scale.set(.95 + i * .42, .3 + i * .1, .95 + i * .42); plek(q, 0, o); }
function stenen(P) { const I = P.rots, n0 = I.count; let n = 0; for (const q of P.l) { if (q.ver_ || !q.M) continue; if (q.los_) I.setMatrixAt(n++, q.M[0]); if (q.sch) for (let k = 1; k < 8; k++) I.setMatrixAt(n++, q.M[k]); } I.count = n; I.instanceMatrix.needsUpdate = true; P.vuil = 0; if (!n !== !n0) I.visible = n > 0; }
// alle gloed is ook één tekening: de zweem op de grond en het licht om elke vondst. dek: [hoe sterk, 1 = erover of 0 = erbij opgeteld]
function gloedMat(s) { const m = new T.MeshBasicMaterial({map: s.b.gloedT(), transparent: true, premultipliedAlpha: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4}); m.onBeforeCompile = q => { q.vertexShader = 'attribute vec2 dek;varying vec2 vDek;\n' + q.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vDek=dek;'); q.fragmentShader = 'varying vec2 vDek;\n' + q.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a*=vDek.x;').replace('#include <premultiplied_alpha_fragment>', '#include <premultiplied_alpha_fragment>\n gl_FragColor.a*=vDek.y;'); }; m.customProgramCacheKey = () => 'pronkgloed'; return m; }
function glans(s, q, op) { const P = s.pr, V = P.vlek, o = P.o, k = P.vl.length + q.i, D = V.geometry.attributes.dek; if (!q.gl) { if (D.getX(k)) { D.setX(k, 0); D.needsUpdate = true; } return; } q.g.updateMatrix(); o.position.set(0, .9 + q.i * .35, 0).applyMatrix4(q.g.matrix); o.quaternion.copy(s.cam.quaternion).multiply(P.lig); o.scale.setScalar(3.4 + q.i * 1.7); o.updateMatrix(); V.setMatrixAt(k, o.matrix); V.instanceMatrix.needsUpdate = true; D.setX(k, op); D.needsUpdate = true; }
function zet(s, i, id, n, x, z, dicht, R) {
  const P = s.pr, g = model(id, i), y = s.H(x, z), q = {s: 'exp', pr: 1, id: 'pronk', i, m: id, n, x, z, g, ver: 1.5 + i * .25, st: dicht ? 'dicht' : 'los', hp: 5 + i * 2, kl: kleur(id).getHex(), rijp: 0, gz: 0}; g.position.set(x, y - .1, z); g.rotation.y = R() * 6; /* een voet van steen: hij groeit uit de grond en ligt er niet los op */ q.gl = 1; q.los_ = 1; voet(q, P.o);
  if (dicht) { const r = 1 + i * .34, st = q.sch = []; for (let k = 0; k < 7; k++) { const h = k / 7 * 2 * PI + R() * .4, w = r * (.72 + R() * .18), e = r * (.6 + R() * .28); st.push([sin(h) * w, e * .42, cos(h) * w, e, h, R() * 3]); } schelp(q, P.o, 0); s.blok.push(q.bk = [x, z, r * 1.05, 1]); q.ver = r + 1.1; }
  s.S.add(g); s.land.vrij(x, z, 1.6 + i * .4); s.dk.push(q); P.l.push(q); return q;
}
// de zeven stenen eromheen: u = 0 dicht, 1 = eraf gevlogen
function schelp(q, o, u, tr = 0) { q.g.updateMatrix(); q.sch.forEach(([x, y, z, r, h, d], k) => { const f = 1 + u * 2.6 + tr * .05 * sin(k * 3 + tr * 40); o.position.set(x * f, y + u * 6 * (1 - u) * (1 + d * .3) - u * u * .5, z * f); o.rotation.set(u * d * 3, h, u * 4); o.scale.setScalar(r * (1 - .45 * u)); plek(q, k + 1, o); }); }

// ---------------------------------------------------------------- de grond verraadt het: gekleurd gruis dat dikker wordt naarmate je dichterbij komt, en een zweem kleur om elke vondst
function sporen(s, R) {
  const P = s.pr, p = [], o = P.o ??= new T.Object3D(), c = new T.Color(), rij = (x, z, kl, n, l) => { let h = atan2(-x, -z) + (R() - .5) * .9; let X = x, Z = z; for (let k = 0; k < n; k++) { const u = k / n; h += (R() - .5) * .5; X += sin(h) * l / n; Z += cos(h) * l / n; const br = .25 + u * 1.3; p.push([X + (R() - .5) * br, Z + (R() - .5) * br, kl, (.26 + R() * .2) * (1 - u * .6)]); } };
  for (const q of P.l) rij(q.x, q.z, q.kl, 26 + q.i * 7, 22 + q.i * 9); for (const q of s.dk) if (q.s === 'stof' && (q.ader || q.nest)) rij(q.x, q.z, kleur(q.m).getHex(), 9, 13);
  const l = p.slice(0, 340), I = P.gruis = new T.InstancedMesh(new T.OctahedronGeometry(.5, 0).scale(1, .55, 1), new T.MeshBasicMaterial({}), l.length || 1); l.forEach(([x, z, kl, r], k) => { o.position.set(x, s.H(x, z) + .04, z); o.rotation.set(R(), R() * 6, R()); o.scale.setScalar(r); o.updateMatrix(); I.setMatrixAt(k, o.matrix); I.setColorAt(k, c.set(kl).multiplyScalar(.85)); }); I.frustumCulled = false; s.S.add(I);
  const st = [...s.dk.filter(q => q.s === 'stof'), ...P.l], V = P.vlek = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), gloedMat(s), st.length + 4), N = new T.Vector3(), Y = new T.Vector3(0, 1, 0); P.vl = st; { const D = new Float32Array((st.length + 4) * 2); for (let k = 0; k < st.length; k++) { D[k * 2] = .55; D[k * 2 + 1] = 1; } V.geometry.setAttribute('dek', new T.InstancedBufferAttribute(D, 2)); o.scale.setScalar(0); o.updateMatrix(); for (let k = 0; k < 4; k++) { V.setMatrixAt(st.length + k, o.matrix); V.setColorAt(st.length + k, c.set(0)); } for (const q of P.l) V.setColorAt(st.length + q.i, c.set(q.kl)); } st.forEach((q, k) => { N.set(s.H(q.x - 1, q.z) - s.H(q.x + 1, q.z), 2, s.H(q.x, q.z - 1) - s.H(q.x, q.z + 1)).normalize(); o.position.set(q.x, s.H(q.x, q.z) + .09, q.z); o.quaternion.setFromUnitVectors(Y, N); o.scale.setScalar(q.pr ? 7 + q.i * 2.4 : q.ader ? 5 : 3); o.updateMatrix(); V.setMatrixAt(k, o.matrix); V.setColorAt(k, c.set(q.pr ? q.kl : kleur(q.m).getHex())); }); V.frustumCulled = false; V.renderOrder = 1; s.S.add(V);
}

// ---------------------------------------------------------------- scan: geen lijst maar een richting. Een boog licht loopt over de grond naar wat er ligt en blijft daar staan; ligt het verder, dan loopt hij weg en zie je alleen de kant
const LEN = 26; function boog() { const n = 3 * (LEN + 1) * 2, g = new T.BufferGeometry, ix = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 3), 3)); for (let b = 0; b < 3; b++) for (let i = 0; i < LEN; i++) { const q = (b * (LEN + 1) + i) * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } g.setIndex(ix); const m = new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, transparent: true, side: 2, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, fog: false})); m.frustumCulled = false; m.visible = false; m.renderOrder = 6; return m; }
function scan(s) {
  const P = s.pr; if (!P) return false; const ber = s.bereik, l = [], voeg = (x, z, kl, w, R, q) => { const d = hypot(x - s.x, z - s.z); if (d < R && d > 5) l.push({h: atan2(x - s.x, z - s.z), d, kl, w: w / (22 + d), q}); };
  for (const q of P.l) if (q.st === 'dicht' || q.st === 'los') voeg(q.x, q.z, q.kl, 2 + q.i * .5, ber * 3.2, q); for (const q of s.dk) if (!q.weg && !q.pr) { if (q.s === 'stof' && !q.gelegd) voeg(q.x, q.z, kleur(q.m).getHex(), q.ader || q.nest ? 1.3 + (q.spoor != null ? 2 : 0) : .3, ber * 1.5, q); else if (q.kl && q.id !== 'doosL' || q.tc && q.id !== 'foto' || q.ei) voeg(q.x, q.z, 0xc9a6ff, .8, ber * 1.5, q); } if (s.site && !s.opd?.klaar) voeg(s.site.x, s.site.z, 0xffffff, s.site.doel ? 5 : 1, 400, s.site); if (s.sg?.st === 1 && s.sg.q) voeg(s.sg.q.x, s.sg.q.z, 0xffd890, 8, 400, s.sg.q);
  l.sort((a, b) => b.w - a.w); const uit = []; for (const q of l) if (uit.length < 3 && uit.every(o => abs(atan2(sin(o.h - q.h), cos(o.h - q.h))) > .4)) uit.push(q); P.ar = {l: uit, x: s.x, z: s.z, t: 0}; s.doelT = 9; uit.forEach((q, i) => setTimeout(() => Veld.v === s && !s.af && Klank.opzij(max(-.9, min(.9, sin(q.h - s.yaw) * -1)), () => Klank.speel('klok', {p: round(294 + 98 * i), v: .55 - i * .12})), 260 + i * 240)); return uit.length > 0;
}
function bogen(s, P, dt) {
  const A = P.ar, m = P.boog; if (!A) return; A.t += dt; m.visible = true; const p = m.geometry.attributes.position, c = m.geometry.attributes.color, K = P.K ??= new T.Color(), op = min(1, A.t * 3) * max(0, min(1, (8 - A.t) / 2.5)); if (A.t > 8) { m.visible = false; P.ar = null; return; }
  for (let b = 0; b < 3; b++) { const q = A.l[b], r = q ? min(q.d - (q.q.ver || 1.4), 3 + A.t * 17, 46) : 0, ver = q && q.d > 47, br = q ? min(.62, (ver ? 7 : 3.2) / max(4, r)) : 0; if (q) K.set(q.kl); for (let i = 0; i <= LEN; i++) { const u = i / LEN * 2 - 1, h = q ? q.h + u * br : 0, z = 1 - u * u, k = (b * (LEN + 1) + i) * 2; for (let e = 0; e < 2; e++) { const R = r + (e ? 0 : -(.8 + 1.7 * z)) - abs(u) * (ver ? 2.4 : 0), x = A.x + sin(h) * R, y = A.z + cos(h) * R; p.setXYZ(k + e, x, q ? s.H(x, y) + .22 : -99, y); const f = q ? op * z * (e ? 1.1 : .12) * (ver ? .75 : 1) : 0; c.setXYZ(k + e, K.r * f, K.g * f, K.b * f); } } }
  p.needsUpdate = c.needsUpdate = true;
}

// ---------------------------------------------------------------- openmaken
function open(s, q, hoe) {
  if (q.st !== 'dicht') return; q.st = 'los'; q.hoe = hoe; q.op = 0; q.zicht = true; const i = s.blok.indexOf(q.bk); if (i >= 0) s.blok.splice(i, 1); q.ver = 1.6 + q.i * .25; Afloop.golf(s, q.x, q.z, q.kl, 26 + q.i * 9, 2.4); Roep.klink(s, 'bloei', 196 + q.i * 49, q, {pauze: .5}); navigator.vibrate?.([30, 40, 90]); s.beef = max(s.beef || 0, .15); if (hoe === 'groei') q.n = ceil(q.n * 1.3); s.bij = null; Veld.knop(); if (!s.pr.fase) wend(s, q, hoe); else stap(s, q);
}
function hak(s, q) { q.hp--; q.tr = .35; s.buk = 1; s.beef = max(s.beef || 0, .1); Klank.hak(q.m, q.hp <= 0); navigator.vibrate?.(25); if (s.ex?.J) Jagers.hoor(s.ex, s.x, s.z, 36, 1); if (q.hp <= 0) open(s, q, 'hand'); }

// ---------------------------------------------------------------- de wending: de wereld antwoordt op wat jij deed, en blijft zo tot je weg bent
function wend(s, q, hoe) {
  const P = s.pr; P.fase = 1; P.hoe = hoe; P.t = 0; P.q = q; s.wk.push(Mineralen.L[q.m].n.toLowerCase()); if (!s.ex?.lief) Tocht.wek?.(s);
  // een knal schudt nog twee keer na, en opent wat eronder zat. Groei loopt door naar de volgende vondst. Met de hand of de lijn blijft het stil, maar het licht zakt
  if (hoe === 'knal') { P.na = [9, 21]; } else if (hoe === 'groei') { const v = volgende(s, q); P.ran = v && {a: q, b: v, t: 0}; }
  P.L = s.ex?.li || s.zeld?.w === 'donker' ? [] : s.S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(o => [o, o.intensity]); P.env = s.S.environmentIntensity; P.he = []; if (P.L.length) s.hemel.traverse(o => { const m = o.material; if (m?.color && !o.isPoints) P.he.push([m, m.color.clone()]); });
  const e = s.e; if (e?.t === 'geiser') for (const o of e.l) o.f = 5.6 + random() * .8; if (!s.ex?.lief) { if (e?.t === 'vlam' && !e.let) e.k = max(e.k, e.w - 24); if (e?.t === 'brok') e.w = min(e.w, 4); if (s.ov?.P.weer && s.ov.weer < 1e8) s.ov.weer = min(s.ov.weer, 45 + random() * 30); }
}
const volgende = (s, q) => { let b = null, m = 1e9; for (const o of s.pr.l) if (o !== q && (o.st === 'dicht' || o.st === 'los')) { const d = hypot(o.x - q.x, o.z - q.z) + (o.i < q.i ? 60 : 0); if (d < m) { m = d; b = o; } } return b; };
const stap = (s, q) => { s.pr.fase++; if (s.ex && !s.ex.lief && s.ex.J) Jagers.hoor(s.ex, q.x, q.z, 60 + 25 * s.pr.fase, 1); };
function verhaal(s, P, dt, n) {
  if (!P.fase) return; P.t += dt; const u = min(1, P.t / 50), d = (P.hoe === 'groei' ? .28 : P.hoe === 'knal' ? .4 : .58) * u * u * (3 - 2 * u);
  if (P.L.length && !s.tun && n - (P.lt || 0) > 90) { P.lt = n; for (const [o, i] of P.L) o.intensity = i * (1 - d * (o.isHemisphereLight ? .72 : 1)); s.S.environmentIntensity = P.env * (1 - d * .7); for (const [m, k] of P.he) m.color.setRGB(k.r * (1 - d * .62), k.g * (1 - d * .8), k.b * (1 - d * .5)); }
  // hoe donkerder, hoe feller het gruis en de vondsten: vanaf nu zie je van ver waar er nog meer ligt
  if (P.gruis) P.gruis.material.color.setScalar(1 + 1.5 * d + .18 * sin(n / 700)); if (P.vlek && abs(d - (P.vd || 0)) > .02) { P.vd = d; const D = P.vlek.geometry.attributes.dek; for (let k = 0; k < P.vl.length; k++) D.setX(k, .55 + .5 * d); D.needsUpdate = true; }
  if (P.na?.length && P.t > P.na[0]) { P.na.shift(); s.beef = max(s.beef || 0, .45); Klank.dreun(.7); navigator.vibrate?.([60, 40, 120]); Afloop.golf(s, P.q.x, P.q.z, 0xd8c8b0, 70, 3); const a = random() * 6.28, id = Mineralen.zeldzaam(s.p), r = 9 + random() * 8, x = P.q.x + sin(a) * r, z = P.q.z + cos(a) * r; if (hypot(x, z) < s.rand - 8) { const o = s.erts(id, 5, x, z, {ader: 1, hak: 1, vast: 1, groot: 1.2}); o.zicht = true; o.opk = 0; P.S.push(o); Schaal.stof(s, x, z, 2.5); } }
  if (P.ran && !s.tun) { const R = P.ran, l = hypot(R.b.x - R.a.x, R.b.z - R.a.z); R.t += dt; if (!R.I) { const N = R.N = min(54, round(l / 1.5)); R.I = new T.InstancedMesh(new T.OctahedronGeometry(.2, 0).scale(1, 2.6, 1).translate(0, .34, 0), new T.MeshStandardMaterial({color: R.a.kl, emissive: R.a.kl, emissiveIntensity: .75, flatShading: true, roughness: .15}), N); R.I.frustumCulled = false; R.p = Array.from({length: N}, (_, k) => { const f = (k + 1) / (N + 1), w = sin(f * PI) * 5 * sin(f * 7 + R.a.x) + (random() - .5) * 2; return [R.a.x + (R.b.x - R.a.x) * f - (R.b.z - R.a.z) / l * w, R.a.z + (R.b.z - R.a.z) * f + (R.b.x - R.a.x) / l * w, random() * 6, .7 + random() * 1.1]; }); s.S.add(R.I); } if (R.t < R.N * .28 + 1.5) R.p.forEach(([x, z, h, g], k) => { const f = min(1, max(0, R.t - k * .28)); P.o.position.set(x, s.H(x, z), z); P.o.rotation.set(sin(h) * .3, h, cos(h) * .3); P.o.scale.setScalar(max(.001, g * f * (1.5 - .5 * f))); P.o.updateMatrix(); R.I.setMatrixAt(k, P.o.matrix); }), R.I.instanceMatrix.needsUpdate = true; }
  for (const o of P.S) if (o.opk < 1) { o.opk = min(1, o.opk + dt * .8); o.g.position.y = s.H(o.x, o.z) - .06 - 1.3 * (1 - o.opk) ** 2; }
}

// ---------------------------------------------------------------- tillen, slepen, zweven, inladen
const vrijH = s => !s.zwaar && !s.ex?.accu;
function til(s, q) { if (!vrijH(s)) { return s.meldw(t_('handenVol'), 2600); } los(s); q.st = 'rug'; q.weg = true; q.doos = 1; q.gl = q.los_ = 0; s.pr.vuil = 1; glans(s, q, 0); q.g.m.visible = true; s.ex.accu = q; s.zwaar = 1; q.g.scale.setScalar([.5, .4, .34, .28][q.i]); q.g.position.set(0, 1.46, -.62); q.g.rotation.set(-1.05, 0, 0); s.S.remove(q.g); s.ik.add(q.g); s.last_ = KRACHT[q.i]; s.buk = 1; s.bij = null; Klank.bouw(); navigator.vibrate?.([20, 30, 60]); if (!s.pr.fase) wend(s, q, 'hand'); }
function leg(s, q, x, z) { s.ik.remove(q.g); s.ex.accu = null; s.zwaar = 0; s.last_ = 1; grond(s, q, x, z); }
function grond(s, q, x, z) { q.st = 'los'; q.weg = false; q.x = x; q.z = z; q.gl = q.los_ = 1; s.pr.vuil = 1; q.g.scale.setScalar(1); q.g.position.set(x, s.H(x, z) - .1, z); q.g.rotation.set(0, q.g.rotation.y, 0); s.S.add(q.g); voet(q, s.pr.o); }
const los = s => { const q = s.sleept; if (!q) return; s.sleept = null; s.last_ = 1; if (q.st === 'sleep') { q.st = 'los'; q.weg = false; } };
function sleep(s, q) { if (s.sleept === q) return los(s); if (!vrijH(s)) return; los(s); q.st = 'sleep'; q.weg = true; s.sleept = q; s.last_ = SLEEP[q.i]; s.bij = null; Klank.bouw(); if (!s.pr.fase) wend(s, q, 'trek'); }
// binnen: hij komt boven op je lander te staan, en is van jou, ook als het straks misgaat
function binnen(s, q = s.ex?.accu) {
  if (!q?.pr || q.st === 'in') return false; if (s.ex?.accu === q) { s.ik.remove(q.g); s.ex.accu = null; s.zwaar = 0; } if (s.sleept === q) s.sleept = null; s.last_ = 1; q.st = 'in'; q.weg = true; const P = s.pr, k = P.l.filter(o => o.st === 'in').length - 1, a = k * 1.7 + .6; q.gl = q.los_ = 0; P.vuil = 1; glans(s, q, 0); q.g.m.visible = true; q.g.scale.setScalar(.5 - q.i * .03); q.g.position.set(sin(a) * 1.05, 2.5, cos(a) * 1.05); q.g.rotation.set(cos(a) * .5, 0, -sin(a) * .5); s.la.add(q.g); hoogte(s, q, a);
  const al = Smid.ken(q.m); Smid.vond(q.m, q.n); if (!al) (s.gemeld ??= new Set()).add(q.m); Uitrusting.inLander(s, {[q.m]: q.n}); P.B.w |= 1 << q.i; if (s.ov) s.ov.kennis += 1 + q.i; Smid.bewaar(); Klank.klaar('vondst'); Afloop.golf(s, 0, 0, q.kl, 40, 3); navigator.vibrate?.([30, 50, 120]); s.bij = null; Veld.knop(); return true;
}
// zet hem op het dak: zoek van boven de eerste plaat onder die plek
function hoogte(s, q, a) { try { s.la.updateMatrixWorld(true); const y0 = s.la.position.y, r = new T.Raycaster(new T.Vector3(sin(a) * 1.05, y0 + 12, cos(a) * 1.05), new T.Vector3(0, -1, 0)); q.g.visible = false; const h = r.intersectObject(s.la, true).find(o => o.object.visible && !o.object.isSprite && o.object !== q.g.m); q.g.visible = true; if (h) q.g.position.y = h.point.y - y0 - .05; } catch { q.g.visible = true; } }
const doe = (s, q) => q.st === 'dicht' ? hak(s, q) : q.st === 'los' ? til(s, q) : 0, knop = q => t_(q.st === 'dicht' ? 'pr_hak' : 'pr_til'), naam = q => Mineralen.L[q.m].n;
// in stukken: past in je rugzak, maar een deel verstuift
function stuk(s, q) { q.st = 'stuk'; q.weg = true; s.pr.B.w |= 1 << q.i; s.S.remove(q.g); q.gl = q.los_ = 0; q.sch = null; s.pr.vuil = 1; glans(s, q, 0); if (s.sleept === q) los(s); const n = round(q.n * .7), k = 3 + (q.i > 1); for (let i = 0; i < k; i++) { const a = i / k * 6.28 + 1, d = 1.6 + random(); const o = s.erts(q.m, max(1, round(n / k)), q.x + sin(a) * d, q.z + cos(a) * d, {vast: 1, hak: 1, groot: 1.1}); o.gelegd = 0; o.zicht = true; } }

// ---------------------------------------------------------------- elke tel
function tik(s, dt, n) {
  const P = s.pr; if (!P || s.af) return; if (s.tun) return; P.o ??= new T.Object3D(); bogen(s, P, dt); verhaal(s, P, dt, n); s.doelT = max(0, (s.doelT || 0) - dt); let dicht = null, dd = 48; const v = hypot(s.wx || 0, s.wz || 0);
  for (const q of P.l) {
    if (q.st === 'in' || q.st === 'stuk' || q.st === 'rug') continue; const d = hypot(q.x - s.x, q.z - s.z), gl = (q.st === 'dicht' ? .34 : .5) * (.8 + .2 * sin(n / 600 + q.i * 2)) * (1 + .5 * min(1, P.t / 40) * (P.fase ? 1 : 0)); if (d > 95 !== !!q.ver_) { q.ver_ = d > 95; q.g.m.visible = !q.ver_; P.vuil = 1; } q.g.m.material.emissiveIntensity = (s.ex?.donker > .5 ? .5 : .07) + .04 * sin(n / 600 + q.i * 2) + (q.trek || 0) * .5;
    if (d < 22 !== !!q.nab) { q.nab = d < 22; q.g.m.castShadow = q.nab; P.rots.castShadow = P.l.some(o => o.nab && o.gl); }
    if (q.sch && q.op != null) { P.vuil = 1; q.op += dt * 1.1; if (q.op >= 1) q.sch = null; else schelp(q, P.o, q.op); } else if (q.sch && q.tr > 0) { P.vuil = 1; q.tr -= dt; schelp(q, P.o, 0, max(0, q.tr)); }
    if (q.st === 'dicht' || q.st === 'los') { if (d < 13) { q.gz = 1; q.zicht = true; } if (!q.gz && d < dd) { dd = d; dicht = q; } }
    if (q.st === 'sleep') { const L = 2.6 + q.i * .35; if (d > L) { const f = (d - L) / d; q.x += (s.x - q.x) * f; q.z += (s.z - q.z) * f; if (v > 1 && random() < dt * 5) Schaal.stof(s, q.x, q.z, .5); P.lw = (P.lw || 0) - dt; if (v > 2 && P.lw < 0 && s.ex?.J) { P.lw = 1.4; Jagers.hoor(s.ex, q.x, q.z, 26 + q.i * 5, 1); } } q.g.position.set(q.x, naar(q.g.position.y, s.H(q.x, q.z) + .1, dt, .09), q.z); q.g.rotation.z = naar(q.g.rotation.z, .3 + .06 * sin(n / 90) * min(1, v), dt, .2); if (hypot(q.x, q.z) < 9.5 && hypot(s.x, s.z) < 7) binnen(s, q); }
    if (q.st === 'sleep' || q.st === 'lucht') { voet(q, P.o); P.vuil = 1; } glans(s, q, gl);
  }
  if (P.vuil) stenen(P);
  // sta je stil, dan hoor je waar de dichtstbijzijnde zit: links, rechts, hoger is rijker
  if (dicht && !s.schrik && !(s.sg?.st === 2) && (P.kl = (P.kl ?? 3) - dt * (v < .5 ? 1.5 : 1)) < 0) { P.kl = 1.5 + dd / 14; const h = atan2(dicht.x - s.x, dicht.z - s.z); Klank.opzij(max(-.95, min(.95, -sin(h - s.yaw))), () => Klank.speel('klok', {p: 196 + dicht.i * 49, v: (v < .5 ? .5 : .22) * (1 - dd / 60)})); }
  if (n - (P.vt || 0) > 500 && P.vlek) { P.vt = n; let k = 0; P.vl.forEach((q, i) => { const w = q.pr ? q.st !== 'dicht' && q.st !== 'los' || q.x !== (q.x0 ??= q.x) : q.weg; if (w && !q.vw) { q.vw = 1; k = 1; P.o.position.set(0, -99, 0); P.o.scale.setScalar(.0001); P.o.updateMatrix(); P.vlek.setMatrixAt(i, P.o.matrix); } }); if (k) P.vlek.instanceMatrix.needsUpdate = true; }
}
// thuis: vier vondsten van klein naar groot. Wat je hebt is gekleurd, wat je liet staan is een schim
function strook(s) { const P = s.pr; if (!P) return ''; const W = [0, 1, 2, 3].map(i => { const q = P.l.find(q => q.i === i), h = 26 + i * 12, op = !q || q.st === 'in' || q.st === 'stuk', k = q ? '#' + new T.Color(q.kl).getHexString() : '#7f918d'; return `<svg class="${q ? op ? 'ja' : 'nee' : 'oud'}" viewBox="0 0 40 60" height="${h}" aria-hidden="true"><path d="M20 2l7 10v44H13V12zM8 24l5 7v25H4V31zM31 18l5 8v30h-8V26z" fill="${op ? k : 'none'}" stroke="${k}" stroke-width="2.2" stroke-linejoin="round"/></svg>`; }); return `<div class="prs">${W.join('')}</div>`; }
return {lees, begin, scan, open, doe, knop, naam, til, leg, sleep, los, grond, binnen, stuk, tik, strook, volgende, kleur, boek, wend, zetT: q => { T = q; }};
})();
