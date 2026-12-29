// Gereedschap opent plekken. Elf werelden hebben een plek die er vanaf het begin ligt en waar je nog niets mee kunt; met gereedschap van een andere wereld gaat hij open.
// Er staat nergens dat je iets mist: zonder gereedschap doet de plek iets anders (een steen die lang valt, een wand die zoemt). Binnen is een zaal die jij wakker maakt, en daarna kun je er elke landing iets.
// Opslag: Smid.s.plo[wereld] = {o: 1 als hij open is, n: wat je binnen al deed (bits), w: 1 als de zaal wakker is}
// Vijf ervan staan in plekopen2.js: die tabel heeft dezelfde velden, plus eigen functies (buiten, zet, voel, begin, gang, tik, station, ...). Wat daar ontbreekt, doet dit bestand.
// d = op welke dag hij openging, b = 1 als hij op je basis te zien was
// Aanroep: Plekopen.voor(s) zodra de grond er ligt (nu via Eigen.begin), Plekopen.tik elke tel (Eigen.tik), knop, naam en doe via Klussen (q.po).
const Plekopen = (() => {
const {sin, cos, PI, min, max, hypot, atan2, floor, round, abs, sqrt} = Math, t_ = BT.t; let T = null;
// ger = gereedschap (bezig.js), v = hoe de plek eruitziet, st = plekken in de zaal, r en h = maat van de zaal, wand, kl = kristallen, li = licht als hij wakker is, na = wat je er daarna elke landing kunt
const W = {
  Moon: {ger: 'keten', v: 'put', st: 5, r: 12, h: 13, wand: [.34, .33, .33], kl: [0xffe2ae, 0x6a5636, 0xffb858], li: 0xffcf94, na: 'rust'},
  Europa: {ger: 'toon', v: 'wand', st: 5, r: 10, h: 12, wand: [.44, .56, .64], kl: [0xc8f2ff, 0x3f8ac8, 0x62c4ff], li: 0x8fd8ff, na: ''},
  Mercury: {ger: 'zweef', v: 'richel', st: 4, r: 8.5, h: 9, wand: [.36, .32, .29], kl: [0xe8f6ff, 0x8fb4c8, 0x9fd4f0], li: 0xcfe8ff, na: ''},
  Ganymede: {ger: 'luister', v: 'ijsvloer', st: 4, r: 11, h: 11, wand: [.42, .5, .56], kl: [0xbfefff, 0x2f7aa8, 0x4fd0ff], li: 0x7fd0f0, na: 'tank'},
  ceres: {ger: 'spiegel', v: 'krater', st: 4, r: 10, h: 10, wand: [.38, .37, .36], kl: [0xffffff, 0xb8b0a0, 0xfff0d0], li: 0xfff0d2, na: 'pekel'},
  Pluto: {ger: 'lava', v: 'prop', st: 4, r: 11, h: 15, wand: [.62, .54, .48], kl: [0xfff0e0, 0xa86a4a, 0xff9a5a], li: 0xffb488, na: 'geiser'}};
const van = k => W[k] || window.Plekopen2?.W[k];
const sl = p => p.wereld || p.bron, boek = k => { const a = Smid.s.plo && typeof Smid.s.plo === 'object' && !Array.isArray(Smid.s.plo) ? Smid.s.plo : (Smid.s.plo = {}); return a[k] && typeof a[k] === 'object' ? a[k] : {o: 0, n: 0, w: 0}; };
const zet_ = (k, o) => { const b = {...boek(k), ...o}; Smid.s.plo[k] = b; Smid.bewaar(); return b; }, tel = n => { let c = 0; for (; n; n &= n - 1) c++; return c; };
const mt = (k, o = {}) => new T.MeshStandardMaterial({color: k, roughness: .55, ...o}), licht = (k, o = {}) => new T.MeshBasicMaterial({color: k, ...o}), ms = (g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); return q; };

// ---------------------------------------------------------------- buiten: waar hij ligt en hoe hij eruitziet
// vast bij elke landingsplek: dezelfde landing geeft steeds dezelfde plek. In het eerste zicht, maar niet recht voor je
function plek(s, R) {
  const V = s.vast || {}, k = sl(s.p), r = Wereldplek.bron(Wereldplek.getal(k + ':open' + (V.nr || 0))), h0 = V.h ?? s.yaw, m = s.decor?.meer; let best = null, bs = 1e9;
  for (let i = 0; i < 90; i++) { const a = h0 + (i % 2 ? 1 : -1) * (.42 + r() * .9), d = 25 + r() * 21, x = sin(a) * d, z = cos(a) * d, y = s.H(x, z); let q = d * .05; for (let j = 0; j < 8; j++) q += abs(s.H(x + cos(j * .785) * R, z + sin(j * .785) * R) - y) * 1.4;
    for (const l of V.L || []) if (l && hypot(l[0] - x, l[1] - z) < 15 + R) q += 60; for (const o of s.dk) if (o.g && hypot(o.x - x, o.z - z) < R + (o.s === 'plaats' ? 12 : 4)) q += o.s === 'plaats' ? 60 : 9; for (const o of s.blok) if (o[2] > 1.4 && hypot(o[0] - x, o[1] - z) < R + o[2]) q += 14; if (m && hypot(m[0] - x, m[1] - z) < m[2] + R + 3) q += 300; if (q < bs) { bs = q; best = [x, z]; } }
  return best;
}
// een gat dat de grond volgt: zwart in het midden, met een stuk wand dat nog licht vangt
function gat(s, x, z, r, kl) {
  const n = 40, R = [0, .5, .72, .9, 1.02], p = [], c = [], ix = [], zx = s.zd?.x || 0, zz = s.zd?.z || 1, zl = hypot(zx, zz) || 1; let top = -1e9; for (let i = 0; i < 12; i++) top = max(top, s.H(x + cos(i * .524) * r, z + sin(i * .524) * r));
  for (let j = 0; j < R.length; j++) for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI, q = r * R[j] * (1 + .07 * sin(a * 3 + 1) + .05 * sin(a * 7)), X = cos(a) * q, Z = sin(a) * q, zon = max(0, -(X * zx + Z * zz) / (zl * (q || 1))), l = j < 2 ? 0 : j === 2 ? .05 * zon : j === 3 ? .1 + .5 * zon : .28 + .5 * zon; p.push(X, max(s.H(x + X, z + Z), top - .25) - s.H(x, z) + .07, Z); c.push(...kl.map(v => v * l), 1); }
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 4)); g.setIndex(ix); return new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, side: 2, polygonOffset: true, polygonOffsetFactor: -4}));
}
const rand = (s, x, z, r, n, maat, m, wild = 0) => Klussen.keien(T, Grond.blokvorm(T, 71, 2), m, Array.from({length: n}, (_, i) => { const a = i / n * 2 * PI + sin(i * 5.1) * .12, k = maat * (.6 + .7 * sin(i * 2.7) ** 2), q = r * (1.08 + wild * sin(i * 3.3) ** 2) + k * .35, X = cos(a) * q, Z = sin(a) * q; return [X, s.H(x + X, z + Z) - s.H(x, z) + k * .12, Z, i, i * 1.7, k, k * .75, k * 1.1]; }));
const steen = (s, f = .62) => { const m = s.land.rots(0, {vlak: true}); m.color.setRGB(...(s.sc.gb || [.4, .4, .4]).map(v => v * f)); return m; };
const kristal = (kl, d, n = 5) => new T.Mesh(Vulling.VORM.kristal([kl[0], kl[1]], n), new T.MeshStandardMaterial({vertexColors: true, roughness: .2, emissive: kl[2], emissiveIntensity: d}));

const BUITEN = {
  put(s, o, g) { const r = 3; g.add(gat(s, o.x, o.z, r, s.sc.gb || [.5, .5, .5]), rand(s, o.x, o.z, r, 26, .5, steen(s), .16)); s.blok.push([o.x, o.z, r - .1, 1]); o.ver = 4.9; o.diep = 1; },
  krater(s, o, g) { const r = 3.6; g.add(gat(s, o.x, o.z, r, [.3, .3, .32]), rand(s, o.x, o.z, r, 24, .95, steen(s), .3)); s.blok.push([o.x, o.z, r - .1, 1]); o.ver = 5.6; o.diep = 1;
    const m = o.straal_ = new T.Mesh(new T.CylinderGeometry(2.1, .7, 15, 24, 1, true).translate(0, 7.5, 0), new T.MeshBasicMaterial({color: 0xfff2d0, transparent: true, opacity: 0, side: 2, depthWrite: false, blending: T.AdditiveBlending, fog: false})); m.rotation.z = .32; g.add(m); },
  ijsvloer(s, o, g) { const r = 2.7; g.add(gat(s, o.x, o.z, r, [.5, .62, .7]), rand(s, o.x, o.z, r, 15, .6, steen(s, .9))); s.blok.push([o.x, o.z, r - .1, 1]); o.ver = 4.7; o.diep = 1;
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 256; const gr = x.createRadialGradient(128, 128, 10, 128, 128, 126); gr.addColorStop(0, '#2c5a74'); gr.addColorStop(.6, '#6fa6c0'); gr.addColorStop(1, '#d4ecf4'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#eefaffcc'; for (let i = 0; i < 13; i++) { let a = i * .483, X = 128, Y = 128; x.lineWidth = 2.6; x.beginPath(); x.moveTo(X, Y); for (let k = 0; k < 7; k++) { a += .5 * sin(i * 3 + k * 2); X += cos(a) * 19; Y += sin(a) * 19; x.lineTo(X, Y); } x.stroke(); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; let y = -1e9; for (let i = 0; i < 8; i++) y = max(y, s.H(o.x + cos(i * .785) * r, o.z + sin(i * .785) * r)); o.dek = ms(new T.CylinderGeometry(r * .98, r * .9, .16, 32), mt(0xffffff, {map: t, roughness: .16}), 0, y - s.H(o.x, o.z) + .1); g.add(o.dek); },
  wand(s, o, g) { deur(s, o, g); const m = kristal(W.Europa.kl, .16, 3).material, G = Vulling.VORM.kristal([W.Europa.kl[0], W.Europa.kl[1]], 3), I = o.kr = new T.InstancedMesh(G, m, 9), d = new T.Object3D; o.L = []; for (let i = 0; i < 9; i++) { const X = (i - 4) * .62, h = 3.1 - abs(i - 4) * .28 + .5 * sin(i * 2.3); o.L.push([X, 1 + .25 * sin(i * 1.9), h, i]); } o.zak = f => { o.L.forEach(([X, Z, h, i], j) => { const u = max(0, min(1, f * 1.8 - abs(i - 4) * .18)); d.position.set(X * (1 + .25 * u), -u * h * 1.7, Z); d.rotation.set(.1 * sin(i * 3), i * 1.3, .12 * sin(i * 5)); d.scale.set(1.5, h, 1.5); d.updateMatrix(); I.setMatrixAt(j, d.matrix); }); I.instanceMatrix.needsUpdate = true; I.visible = f < 1; }; o.zak(0); I.frustumCulled = false; g.add(I); },
  prop(s, o, g) { deur(s, o, g); const m = new T.MeshStandardMaterial({color: 0xf4dcc8, roughness: .22, emissive: 0x7a3a20, emissiveIntensity: .12, flatShading: true}), q = o.dek = ms(new T.IcosahedronGeometry(1.95, 2), m, 0, 1.05, .55), a = q.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), k = 1 + .09 * sin(X * 4 + Y * 3) + .06 * sin(Z * 7 + X * 2); a.setXYZ(i, X * k, Y * k, Z * k * .62); } q.geometry.computeVertexNormals(); g.add(q); },
  richel(s, o, g) { const H = o.hoog = 4.6, m = steen(s, .7), l = []; for (let i = 0; i < 26; i++) { const r = floor(i / 9), k = 2 + .7 * sin(i * 2.1) ** 2; l.push([((i % 9) - 4) * 1.35 + .4 * sin(i * 7), .5 + r * 1.55, -1.6 - r * .35 + .35 * sin(i * 3.7), i, i * 1.3, k, k * .9, k]); } g.add(Klussen.keien(T, Grond.blokvorm(T, 83, 2), m, l)); const d = Klussen.model.ingang(s); d.position.set(0, H, -1.4); g.add(d); const c = cos(o.h), q = sin(o.h); for (let i = -2; i <= 2; i++) s.blok.push([o.x + i * 2.1 * c - 1.7 * q, o.z - i * 2.1 * q - 1.7 * c, 2.1, 1]); o.ver = 5; }
};
function deur(s, o, g) { g.add(Klussen.model.ingang(s)); const c = cos(o.h), q = sin(o.h); for (const [a, b, r] of [[0, -1.6, 2], [-2.6, -.5, 1.2], [2.6, -.5, 1.2]]) s.blok.push([o.x + a * c + b * q, o.z - a * q + b * c, r, 1]); o.ver = 3.4; }

function voor(s, w) {
  const k = w || sl(s.p), D = van(k); if (!D || s.po || s.bl || s.tocht === 'eerste' || s.p.alarm || !s.H || !s.land) return null; T = Veld.T; Vulling.zetT(T);
  const P = D.plek ? D.plek(s) : plek(s, 3.4); if (!P) return null; const [x, z] = P, g = new T.Group(), b = boek(k), o = s.po = {k, D, x, z, h: atan2(-x, -z), g, open: b.o ? 1 : 0, f: b.o ? 1 : 0, ver: 3};
  s.land.vrij(x, z, 4.6); for (let i = s.blok.length - 1; i >= 0; i--) if (hypot(s.blok[i][0] - x, s.blok[i][1] - z) < 4 && !s.blok[i][3]) s.blok.splice(i, 1);
  g.position.set(x, s.H(x, z), z); if (!D.recht && !/put|krater|ijsvloer/.test(D.v)) g.rotation.y = o.h; (D.buiten || BUITEN[D.v])(s, o, g); s.S.add(g); o.gl = s.b.gloed(D.li, 5); o.gl.position.set(0, o.diep ? .5 : (o.hoog || 0) + 1.2, o.diep ? 0 : .8); o.gl.material.opacity = 0; g.add(o.gl); stand(o, o.f);
  o.q = {s: 'exp', kl: 1, po: 1, id: 'plek', x: o.diep ? x : x + sin(o.h) * .8, z: o.diep ? z : z + cos(o.h) * .8, g, ver: o.ver}; s.dk.push(o.q); s.land.vrij(x, z, 4.4); return o;
}
// hoe ver hij open is, van 0 tot 1
function stand(o, f) { o.f = f; const v = o.D.v; o.D.zet?.(o, f); if (v === 'wand') o.zak(f); if (v === 'prop') { o.dek.visible = f < 1; o.dek.scale.set(1 - .35 * f, max(.02, 1 - f), 1 - .5 * f); o.dek.position.y = 1.05 * (1 - f) + .02; } if (v === 'ijsvloer') { o.dek.visible = f < 1; o.dek.position.y -= 0; o.dek.scale.setScalar(max(.01, f < .5 ? 1 : 2 - 2 * f)); } if (v === 'krater') o.straal_.material.opacity = .16 * f; o.gl.material.opacity = .5 * f; }

// ---------------------------------------------------------------- zonder gereedschap: hij doet iets, maar gaat niet open
const na = (s, ms_, f) => setTimeout(() => Veld.v === s && !s.af && f(), ms_);
function voel(s, o) {
  const v = o.D.v; s.buk = 1; if (o.vt > 0) return; o.vt = 1.6; if (o.D.voel) { o.D.voel(s, o); return navigator.vibrate?.(30); }
  if (v === 'put' || v === 'krater') { Klank.klik(.6); const t = v === 'put' ? 1900 : 1100; na(s, t, () => Klank.dreun(.25)); na(s, t + 420, () => Klank.dreun(.1)); na(s, t + 850, () => Klank.dreun(.03)); steentje(s, o); }
  else if (v === 'wand') { o.tril = 1; for (const [i, w] of [[6, 0], [8, 260], [4, 560]]) na(s, w, () => Signaal.toon(i, {v: .12, lang: 1.6})); }
  else if (v === 'ijsvloer') { Klank.dreun(.55); na(s, 380, () => Klank.dreun(.22)); na(s, 800, () => Klank.dreun(.08)); o.tril = 1; }
  else if (v === 'prop') { Klank.kraak(.35); o.tril = 1; } else { Klank.graaf?.(.5); steentje(s, o); }
  navigator.vibrate?.(30);
}
function steentje(s, o) { const m = ms(new T.IcosahedronGeometry(.13, 0), mt(0x8a847c)); s.S.add(m); (o.vl ??= []).push({m, t: 0, x: s.x, y: s.y + 1.3, z: s.z, X: o.x - s.x, Z: o.z - s.z}); }

// ---------------------------------------------------------------- met gereedschap: open
function open(s, o) {
  if (o.t != null) return; o.t = 0; s.buk = 1; const v = o.D.v; if (o.D.begin) return o.D.begin(s, o); navigator.vibrate?.([30, 60, 30]);
  if (v === 'wand') [5, 7, 9, 8, 12].forEach((i, j) => na(s, j * 330, () => { Signaal.toon(i, {v: .2}); o.tril = 1; })); else if (v === 'put') { Klank.klik(1); lampje(s, o); } else if (v === 'krater') Klank.zang(1); else if (v === 'prop') Klank.sis(1); else if (v === 'ijsvloer') { [0, 700, 1400].forEach((t, i) => na(s, t, () => { Klank.dreun(.25 + .2 * i); Afloop.golf(s, o.x, o.z, 0x9fe8ff, 9, 1.2); })); na(s, 2000, () => Klank.barst()); } else Klank.klik(1);
}
function lampje(s, o) { const m = o.lp = new T.Group(); m.add(ms(new T.SphereGeometry(.16, 14, 10), licht(0xfff0cc)), s.b.gloed(0xffc878, 2.4)); m.position.set(0, 1.4, 0); o.g.add(m); }
const DUUR = {put: 2.6, wand: 2.6, richel: 0, ijsvloer: 2.6, krater: 2.4, prop: 3};
function openTik(s, o, dt) {
  o.t += o.D.gang ? o.D.gang(s, o, dt) : dt; const u = max(0, min(1, o.t / (o.D.duur || DUUR[o.D.v] || .1))); if (o.lp) { o.lp.position.y = 1.4 - 2.4 * u; o.lp.scale.setScalar(1 - .6 * u); if (u >= 1) { o.g.remove(o.lp); o.lp = null; } } stand(o, u); if (u < 1) return;
  gaatOpen(s, o); }
function gaatOpen(s, o) {
  o.t = null; o.open = 1; stand(o, 1); zet_(o.k, {o: 1, d: vandaag()}); Klank.klaar('vondst'); Afloop.vonk(s, o.x, o.z, o.D.li, 3, 40, 1.4); s.bij = null; Veld.knop();
}
function erin(s, o) {
  if (s.zwaar) return s.meldw(t_('handenVol'), 3000); if (!s.ex || s.ex.vertrek > 0) return; const K = o.K ??= zaal(s, o); Grot.zetT(T); Klank.adem(); if (o.D.erin) return o.D.erin(s, o, K);
  if (o.D.v === 'richel' && !o.vlieg) { o.vlieg = {t: 0, x: s.x, y: s.y, z: s.z}; Klank.klik(1); const p = [0, 0, 0, 0, 0, 0], G = new T.BufferGeometry; G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); o.touw = new T.Line(G, new T.LineBasicMaterial({color: 0xe8eef2})); o.touw.frustumCulled = false; s.S.add(o.touw); s.kijkop = 1; return; }
  Grot.erin(s, K);
}
// aan je haak omhoog naar de richel
function vlieg(s, o, dt) {
  const f = o.vlieg; f.t += dt; const u = min(1, max(0, f.t - .35) / 1.15), e = u * u * (3 - 2 * u), X = o.x + sin(o.h) * .5, Z = o.z + cos(o.h) * .5, Y = o.g.position.y + o.hoog + .2; s.x = f.x + (X - f.x) * e; s.z = f.z + (Z - f.z) * e; s.y = s.cy = f.y + (Y - f.y) * e + sin(u * PI) * .7; s.vy = 0; s.op = false; s.wx = s.wz = 0; s.draai = atan2(o.x - f.x, o.z - f.z);
  const r = min(1, f.t / .3), a = o.touw.geometry.attributes.position; a.setXYZ(0, s.x, s.y + 1.2, s.z); a.setXYZ(1, s.x + (X - s.x) * r, s.y + 1.2 + (Y + 1.4 - s.y - 1.2) * r, s.z + (Z - s.z) * r); a.needsUpdate = true;
  if (u >= 1) { o.vlieg = null; s.kijkop = 0; s.S.remove(o.touw); s.x = f.x; s.z = f.z; Grot.erin(s, o.K); }
}

// ---------------------------------------------------------------- binnen: één grote zaal met een korte gang ervoor
function zaal(s, o) {
  const D = o.D, X = Grot.X0, Zz = 12 + D.r, P = {Z: [{x: X, z: 0, r: 5.4, h: 6, b: [1]}, {x: X, z: Zz, r: D.r, h: D.h, b: [0]}], G: [[X, 0, X + 1.2, 8, 2.8], [X + 1.2, 8, X, Zz, 2.9]], N: [], ver: [0, 1], diep: 1, kol: 1, rij: 2, D: Zz + D.r - 8}; P.Z.m = {'0|1': [X + 1.2, 8], '1|0': [X + 1.2, 8]};
  const K = {T, dk: null, E: {P, hoog: round(D.h * 1.05) + 3, kleur: D.wand, kl: D.kl, naam: t_('po_zaal_' + o.k), li: D.stil ? [] : [[X - D.r * .5, D.h * .42, Zz + 1, D.li], [X + D.r * .5, D.h * .42, Zz - 1, D.li]], klaar: G => binnen(s, o, G)}};
  K.vul = G => { const dk = [{s: 'uit', x: X, z: -2, g: new T.Group(), ver: 1.9}]; o.S = []; for (let i = 0; i < D.st; i++) { const a = D.na ? i / D.st * 2 * PI + .5 : PI * (.12 + .76 * i / (D.st - 1)), r = D.r * (D.na ? .62 : .58), x = X + cos(a) * r, z = Zz + sin(a) * r, g = (D.station || station)(s, o, i); if (D.station) { g.f = 0; g.zet(0); } g.position.set(x, G.H(x, z), z); g.rotation.y = atan2(X - x, Zz - z); s.S.add(g); const q = {s: 'exp', kl: 1, po: 1, id: 'st', i, x, z, g, ver: 1.9}; dk.push(q); o.S.push(q); }
    if (D.na) { const g = (D.naModel || NA[D.na])(s, o); g.position.set(X, G.H(X, Zz), Zz); s.S.add(g); o.na = {s: 'exp', kl: 1, po: 1, id: 'na', x: X, z: Zz, g, ver: 2.1, weg: true}; dk.push(o.na); } o.G = G; return dk; };
  return K;
}
const wakker = o => !!boek(o.k).w;
function binnen(s, o, G) { // het licht staat meteen goed; wat je eerder deed, is er nog
  for (const q of o.S) toonSt(o, q, o.D.na ? !!(boek(o.k).n >> q.i & 1) : !!q.op, 1); o.lf = doelLicht(o); lichtZet(s, o); if (o.na) { o.na.weg = !wakker(o); o.na.g.visible = !o.na.weg; } if (!o.D.na && o.k === 'Europa' && !o.zg) na(s, 1500, () => zangBegin(s, o)); Klank.dreun(.2); D_(o).binnen?.(s, o, G);
}
const D_ = o => o.D, doelLicht = o => wakker(o) ? 1 : (o.S.filter(q => q.op).length / o.D.st) * .55;
function lichtZet(s, o) { const f = o.lf, G = o.G; for (const l of G.li) l.intensity = 30 * f; G.licht.emissiveIntensity = .12 + .7 * f; s.S.fog.density = .06 - .046 * f; s.S.environmentIntensity = .05 + (o.D.stil ? o.D.env || .42 : .12) * f; }

// de plekken in de zaal, per wereld iets anders
function station(s, o, i) {
  const g = new T.Group(), D = o.D, voet = ms(new T.CylinderGeometry(.34, .5, .7, 9), mt(new T.Color(...D.wand).multiplyScalar(.8)), 0, .3); g.la = [];
  if (o.k === 'Moon') { g.add(voet, ms(new T.CylinderGeometry(.2, .24, .1, 16), mt(0x3a3f44, {metalness: .4}), 0, .7)); const m = licht(0x2a2824), b = ms(new T.SphereGeometry(.21, 18, 12), m, 0, .94), l = s.b.gloed(0xffc070, 3.4); l.position.y = 1; l.material.opacity = 0; g.add(b, l); g.zet = f => { m.color.set(0x2a2824).lerp(new T.Color(0xfff0d0), f); l.material.opacity = .75 * f; }; }
  else if (o.k === 'Europa') { const kl = [[0xffc9e0, 0xb04a86, 0xff6ab0], [0xffe2a8, 0xb07a2a, 0xffb040], [0xc8ffd0, 0x3a9a5a, 0x50f090], [0xb8ecff, 0x2a7ab8, 0x40b8ff], [0xdcc8ff, 0x6a4ab8, 0x9a70ff]][i], c = kristal(kl, .1, 7 + i); c.scale.set(1.5, 1.5 + i * .22, 1.5); g.add(c); g.zet = f => { c.material.emissiveIntensity = .1 + 1.5 * f; }; }
  else if (o.k === 'Mercury') { const m = new T.MeshPhysicalMaterial({color: 0xe4f4fb, roughness: .14, emissive: 0x3a7a9a, emissiveIntensity: .22, flatShading: true}); for (let j = 0; j < 3; j++) { const q = ms(new T.IcosahedronGeometry(.75 - j * .16, 1), m, (j - 1) * .7, .35 - j * .05, (j % 2) * .35); q.rotation.set(j, j * 2, i); q.scale.y = .8; g.add(q); } g.zet = f => { g.scale.setScalar(max(.12, 1 - .88 * f)); }; }
  else if (o.k === 'Ganymede') { const w = ms(new T.CircleGeometry(1.25, 36).rotateX(-PI / 2), new T.MeshStandardMaterial({color: 0x04141c, roughness: .06, metalness: .4, emissive: 0x1a90c0, emissiveIntensity: .05}), 0, .06), r = ms(new T.TorusGeometry(1.28, .13, 8, 32).rotateX(PI / 2), mt(0xd8eef6, {roughness: .3}), 0, .06); g.add(w, r); g.zet = f => { w.material.emissiveIntensity = .05 + .9 * f; }; }
  else if (o.k === 'ceres') { const m = new T.MeshStandardMaterial({vertexColors: true, roughness: .4, emissive: 0xfff0d0, emissiveIntensity: .02}), b = new T.Mesh(Vulling.VORM.zoutberg([0xffffff, 0xc8bca4], 3 + i), m); b.scale.set(1.1, 1.5, 1.1); g.add(b); g.zet = f => { m.emissiveIntensity = .02 + .55 * f; }; }
  else { const m = new T.MeshStandardMaterial({color: 0xf6e2d2, roughness: .2, emissive: 0x9a4a28, emissiveIntensity: .08, flatShading: true}), b = ms(new T.IcosahedronGeometry(1.1, 1), m, 0, .7), v = ms(new T.SphereGeometry(.24, 16, 12), licht(0x5a2412), 0, .2); b.scale.set(1, 1.2, .8); g.add(b, v); g.zet = f => { b.scale.set(1 - .5 * f, max(.03, 1.2 * (1 - f)), .8 - .4 * f); b.position.y = .7 * (1 - f); v.material.color.set(0x5a2412).lerp(new T.Color(0xffb070), f); }; }
  g.f = 0; g.zet(0); return g;
}
const toonSt = (o, q, op, meteen) => { q.op = op; if (meteen) { q.g.f = op ? 1 : 0; q.g.zet(q.g.f); } if (o.k !== 'Europa') q.weg = op; };

// wat je er daarna elke landing kunt
const NA = {
  rust(s, o) { const g = new T.Group(), h = mt(0x8a5a34, {roughness: .7}), d = mt(0x3a3f44, {metalness: .3}); g.add(ms(new T.BoxGeometry(2, .1, .62), h, 0, .5), ms(new T.BoxGeometry(2, .5, .08), h, 0, .88, -.3)); for (const x of [-.8, .8]) g.add(ms(new T.BoxGeometry(.1, .5, .5), d, x, .25)); const l = s.b.gloed(0xffc070, 2.6); l.position.set(1.4, .7, 0); g.add(ms(new T.SphereGeometry(.13, 12, 10), licht(0xffe6bc), 1.4, .5), l); return g; },
  tank(s, o) { const g = new T.Group(), d = mt(0x3a3f44, {metalness: .4}), or = mt(0xc85a2a); g.add(ms(new T.CylinderGeometry(.5, .6, .16, 20), d, 0, .08), ms(new T.CylinderGeometry(.09, .09, 1.3, 12), d, 0, .7), ms(new T.CylinderGeometry(.3, .3, .5, 20), or, 0, 1.35)); const b = ms(new T.TorusGeometry(.24, .035, 8, 20), licht(0x8fe8ff), .32, 1.35); b.rotation.y = PI / 2; g.add(b); return g; },
  pekel(s, o) { const g = new T.Group(); g.add(ms(new T.CircleGeometry(1.1, 32).rotateX(-PI / 2), new T.MeshStandardMaterial({color: 0x20343c, roughness: .05, metalness: .3, emissive: 0x6a5a30, emissiveIntensity: .3}), 0, .07), ms(new T.TorusGeometry(1.12, .16, 8, 32).rotateX(PI / 2), mt(0xffffff, {roughness: .5}), 0, .05)); return g; },
  geiser(s, o) { const g = new T.Group(), m = o.pluim = new T.Mesh(new T.CylinderGeometry(.75, .3, 9, 20, 1, true).translate(0, 4.5, 0), new T.MeshBasicMaterial({color: 0xffe2d0, transparent: true, opacity: .14, side: 2, depthWrite: false, blending: T.AdditiveBlending})); g.add(m, ms(new T.TorusGeometry(.62, .2, 8, 26).rotateX(PI / 2), mt(0xe8c8b0), 0, .06), ms(new T.CircleGeometry(.6, 24).rotateX(-PI / 2), licht(0x1a0c08), 0, .06)); return g; }};
function doeNa(s, o) {
  const d = o.D.na; s.buk = d === 'geiser' ? 0 : 1; if (o.D.doeNa) return o.D.doeNa(s, o); if (d === 'rust') { s.o2 = 1; s.reserve = 0; const v = s.ov; v.e = 1; v.ti = 21; v.dosis = max(0, v.dosis - .4); v.cond = min(1, v.cond + .35); Klank.adem(); s.meldw(t_('po_rust'), 4200); return; }
  if (d === 'geiser') { s.op = false; s.sp = false; s.hop = false; s.vy = sqrt(2 * s.g * min(6.5, o.D.h * .5)); s.y += .1; Klank.sis(1.2); o.puf = 1; return; }
  if (o.gehaald) return s.meldw(t_('po_leeg'), 2600); o.gehaald = 1; Klank.binnen(2);
  if (d === 'tank') { Smid.tank(); const n = min(40, max(0, round(Smid.ruimte() - Smid.s.tk))); Smid.s.tk += n; Smid.bewaar(); s.meldw(t_('po_tank', {n}), 4200); if (!n) Uitrusting.inLander(s, {[ijsId()]: 6}); } else { Eigen.geef('pekel', 1); s.meldw(t_('po_pekel'), 4200); }
}

// ---------------------------------------------------------------- iets aanzetten, en de zaal die wakker wordt
function stap(s, o, q) {
  if (o.k === 'Europa') return zang(s, o, q); s.buk = 1; toonSt(o, q, true); if (o.D.na) { zet_(o.k, {n: boek(o.k).n | 1 << q.i}); } const n = o.S.filter(x => x.op).length;
  if (o.D.stap) o.D.stap(s, o, q, n); else if (o.k === 'Moon') { Klank.klik(1); Signaal.toon(n + 1, {v: .12}); } else if (o.k === 'Mercury') { Klank.barst(); Uitrusting.inLander(s, {[ijsId()]: 5}); s.meldw(t_('po_ijs'), 2600); } else if (o.k === 'Ganymede') { [.5, .3, .15].forEach((v, i) => na(s, i * 420, () => Klank.dreun(v))); Klank.zang(0); } else if (o.k === 'ceres') Signaal.toon(4 + n, {v: .1}); else Klank.sis(.9);
  navigator.vibrate?.(35); if (n === o.D.st) klaar(s, o);
}
const ijsId = () => Object.keys(Mineralen.L).find(i => Mineralen.L[i].s === 'ijs');
function klaar(s, o) {
  if (wakker(o)) { if (!o.D.na) Klank.klaar(); return; } zet_(o.k, {w: 1}); s.ov.kennis += 10; Uitrusting.inLander(s, {[Mineralen.zeldzaam(s.p)]: 6}); Smid.s.kr = (+Smid.s.kr || 0) + 150; Smid.bewaar(); Klank.klaar('niveau'); navigator.vibrate?.([40, 60, 40, 60, 160]);
  if (o.na) na(s, 900, () => { o.na.weg = false; o.na.g.visible = true; }); na(s, 700, () => s.meldw(t_('po_wakker_' + o.k), 8500));
}
// Europa: het kristal speelt voor, jij speelt na. Elke landing een ander wijsje
const TOON = [5, 7, 6, 8, 11];
function zangBegin(s, o) { if (!s.tun || s.tun.grot !== o.G) return; const l = wakker(o) ? 5 : 3; o.zg ??= {l: Array.from({length: l}, (_, i) => floor(s.toeval() * 5)), i: 0}; const z = o.zg; for (let i = 1; i < z.l.length; i++) if (z.l[i] === z.l[i - 1]) z.l[i] = (z.l[i] + 2) % 5; z.i = 0; z.voor = 1; z.l.forEach((n, i) => na(s, 500 + i * 620, () => klink(s, o, n))); na(s, 500 + z.l.length * 620, () => { z.voor = 0; }); }
function klink(s, o, i) { const q = o.S[i]; q.g.f = 1.2; const a = atan2(q.x - s.x, q.z - s.z) - s.yaw; Signaal.toon(TOON[i], {v: .2, pan: -sin(a) * .7}); }
function zang(s, o, q) {
  klink(s, o, q.i); const z = o.zg; if (!z || z.voor || z.af) return; if (q.i !== z.l[z.i]) { z.i = 0; if (++z.mis > 0) na(s, 1100, () => zangBegin(s, o)); z.mis = z.mis || 1; return; }
  if (++z.i < z.l.length) return; z.af = 1; na(s, 500, () => { [0, 1, 2, 3, 4].forEach(i => na(s, i * 140, () => klink(s, o, i))); if (wakker(o)) { Uitrusting.inLander(s, {grotkristal: 2}); s.meldw(t_('po_zang'), 3200); } else for (const x of o.S) x.op = true; klaar(s, o); }); na(s, 5200, () => { o.zg = null; zangBegin(s, o); });
}

// ---------------------------------------------------------------- elke tel
function tik(s, dt, n) {
  const o = s.po; if (!o || s.af) return; o.D.tik?.(s, o, dt, n); o.vt = max(0, (o.vt || 0) - dt); if (o.vlieg) return vlieg(s, o, dt);
  if (!s.tun) {
    if (o.t != null) openTik(s, o, dt); if (o.vl) o.vl = o.vl.filter(q => { q.t += dt; const u = q.t / .7; q.m.position.set(q.x + q.X * u, q.y + 1.2 * u * (1 - u) * 2 - 1.5 * u * u, q.z + q.Z * u); if (u < 1) return true; s.S.remove(q.m); return false; });
    if (o.tril > 0) { o.tril = max(0, o.tril - dt * .9); const f = sin(n / 22) * .02 * o.tril; if (o.kr) { o.kr.material.emissiveIntensity = .16 + 1.1 * o.tril; o.kr.position.x = f; } else if (o.dek) o.dek.position.x = f; }
    if (o.D.v === 'wand' && !o.open && hypot(o.x - s.x, o.z - s.z) < 22 && (o.zt = (o.zt || 2) - dt) < 0) { o.zt = 5 + s.toeval() * 4; Signaal.toon(4 + floor(s.toeval() * 4), {v: .045, lang: 2.4}); o.tril = max(o.tril || 0, .35); }
    if (o.open && o.t == null) o.gl.material.opacity = .4 + .12 * sin(n / 900); return;
  }
  if (!o.G || s.tun.grot !== o.G) return; const la = s.ex.lamp || s.tun.la; if (la?.isLight) la.intensity = s.ex.lampAan === false ? 0 : 42 * (s.flik > 0 ? .4 : 1);
  const d = doelLicht(o); if (abs(d - o.lf) > .001) { o.lf += (d - o.lf) * (1 - Math.exp(-dt * .9)); lichtZet(s, o); }
  for (const q of o.S) { const w = q.op && o.k !== 'Europa' ? 1 : 0; if (abs(q.g.f - w) > .004) { q.g.f += (w - q.g.f) * (1 - Math.exp(-dt * (o.k === 'Europa' ? 2.6 : 2))); q.g.zet(max(0, q.g.f)); } }
  if (o.pluim) { o.puf = max(0, (o.puf || 0) - dt * .6); o.pluim.material.opacity = .1 + .05 * sin(n / 170) + .35 * o.puf; o.pluim.rotation.y += dt * 2; }
}
const naam = q => { const o = Veld.v?.po; return q.id === 'los' ? t_('po_los_' + o.k) : q.id === 'plek' ? t_('po_' + o.k) : q.id === 'st' ? t_('po_st_' + o.k) : t_('po_na_' + o.D.na); };
const knop = q => { const o = Veld.v?.po; if (q.id === 'los') return o.D.losKnop(o, q); if (q.id === 'plek') return o.t != null ? '…' : o.open ? t_(o.D.openKnop ? o.D.openKnop : o.D.v === 'richel' ? 'pok_haak' : o.diep ? 'pok_af' : 'pok_in') : Bezig.heeft(o.D.ger) ? t_('pok_' + o.D.ger) : t_('pok_v_' + o.D.v); return t_(q.id === 'st' ? 'pok_st_' + o.k : 'pok_na_' + o.D.na); };
function doe(s, q) { const o = s.po; if (!o || s.af) return; if (q.id === 'los') o.D.los(s, o, q); else if (q.id === 'st') stap(s, o, q); else if (q.id === 'na') doeNa(s, o); else if (o.t != null) return; else if (o.open) erin(s, o); else if (Bezig.heeft(o.D.ger)) { if (o.D.v === 'richel') { o.open = 1; stand(o, 1); zet_(o.k, {o: 1, d: vandaag()}); erin(s, o); } else open(s, o); } else voel(s, o); s.bij = null; Veld.knop(); }

Object.assign(BT.N, {
  po_Moon: ['Een diep gat', 'A deep hole'], po_Europa: ['Een wand van kristal', 'A wall of crystal'], po_Mercury: ['Een grot in de klif', 'A cave in the cliff'], po_Ganymede: ['Hol ijs', 'Hollow ice'], po_ceres: ['Een donkere krater', 'A dark crater'], po_Pluto: ['Een dichtgevroren grot', 'A frozen cave'],
  po_zaal_Moon: ['de zaal onder de maan', 'the hall under the Moon'], po_zaal_Europa: ['de zingende grot', 'the singing cave'], po_zaal_Mercury: ['de ijsgrot op Mercurius', 'the ice cave on Mercury'], po_zaal_Ganymede: ['de holte onder het ijs', 'the hollow under the ice'], po_zaal_ceres: ['de zoutgrot', 'the salt cave'], po_zaal_Pluto: ['de warme grot', 'the warm cave'],
  pok_v_put: ['Gooi een steen', 'Drop a stone'], pok_v_krater: ['Gooi een steen', 'Drop a stone'], pok_v_wand: ['Klop erop', 'Knock on it'], pok_v_ijsvloer: ['Stamp erop', 'Stamp on it'], pok_v_prop: ['Klop erop', 'Knock on it'], pok_v_richel: ['Voel aan de rots', 'Touch the rock'],
  pok_keten: ['Laat je lamp zakken', 'Lower your lamp'], pok_toon: ['Sla je stemvork aan', 'Strike your tuning fork'], pok_zweef: ['Schiet je haak omhoog', 'Fire your hook'], pok_luister: ['Luister waar het dun is', 'Listen for thin ice'], pok_spiegel: ['Schijn zonlicht naar binnen', 'Shine sunlight in'], pok_lava: ['Smelt het ijs', 'Melt the ice'],
  pok_af: ['Klim naar beneden', 'Climb down'], pok_in: ['Ga naar binnen', 'Go inside'], pok_haak: ['Schiet je haak omhoog', 'Fire your hook'],
  po_st_Moon: ['Een oude lamp', 'An old lamp'], po_st_Europa: ['Een zingend kristal', 'A singing crystal'], po_st_Mercury: ['Oud ijs', 'Old ice'], po_st_Ganymede: ['Een wak', 'A hole in the ice'], po_st_ceres: ['Zout', 'Salt'], po_st_Pluto: ['Bevroren gas', 'Frozen gas'],
  pok_st_Moon: ['Steek aan', 'Light it'], pok_st_Europa: ['Laat klinken', 'Ring it'], pok_st_Mercury: ['Hak ijs', 'Chip ice'], pok_st_Ganymede: ['Luister', 'Listen'], pok_st_ceres: ['Schijn erop', 'Shine on it'], pok_st_Pluto: ['Verwarm', 'Warm it'],
  po_na_rust: ['Een bank', 'A bench'], po_na_tank: ['Een pomp', 'A pump'], po_na_pekel: ['Een zoutpoel', 'A brine pool'], po_na_geiser: ['Een geiser', 'A geyser'], pok_na_rust: ['Rust uit', 'Rest'], pok_na_tank: ['Pomp water op', 'Pump water'], pok_na_pekel: ['Schep pekel', 'Scoop brine'], pok_na_geiser: ['Spring mee omhoog', 'Ride it up'],
  po_rust: ['Je bent uitgerust. Je zuurstof en je stroom zijn weer vol.', 'You are rested. Your oxygen and power are full again.'], po_tank: ['{n} brandstof erbij: water is raketbrandstof als je het splitst.', '{n} fuel added: split water and you get rocket fuel.'], po_pekel: ['Een monster pekel, voor je lab.', 'A brine sample for your lab.'], po_leeg: ['Leeg. Volgende landing weer.', 'Empty. It refills by your next landing.'], po_ijs: ['5 ijs in je lander.', '5 ice in your lander.'], po_zang: ['Twee grotkristallen vielen uit het dak.', 'Two cave crystals fell from the roof.'],
  po_wakker_Moon: ['Onder zulke gaten blijft het volgens metingen zo’n 17 graden, dag en nacht. Hier kun je voortaan uitrusten.', 'Measurements suggest it stays around 17 °C under holes like this, day and night. You can rest here from now on.'],
  po_wakker_Europa: ['De grot is wakker. Elke landing zingt hij een ander wijsje.', 'The cave is awake. It sings a new tune on every landing.'],
  po_wakker_Mercury: ['Buiten is het 430 graden, maar waar nooit zon komt ligt op Mercurius echt ijs. Het groeit hier weer aan.', 'It is 430 °C outside, but Mercury really has ice where the Sun never shines. It grows back here.'],
  po_wakker_Ganymede: ['Onder het ijs van Ganymedes ligt volgens metingen een zoute zee. Hier kun je voortaan je tank bijvullen.', 'Measurements point to a salty sea under Ganymede’s ice. You can top up your tank here from now on.'],
  po_wakker_ceres: ['Ceres heeft echt zout dat uit de diepte omhoogkwam. In deze poel vind je voortaan elke landing pekel.', 'Ceres really has salt that rose from deep below. You will find brine in this pool on every landing.'],
  po_wakker_Pluto: ['Op Pluto is stikstof bevroren tot ijs. Een beetje warmte en het spuit omhoog. Spring maar mee.', 'On Pluto, nitrogen is frozen solid. A little warmth and it shoots up. Go on, ride it.']});
// ---------------------------------------------------------------- waar wacht er iets op jou?
// Een wereld waar gereedschap dat je al hebt iets opent. Hooguit één opening per dag, en alleen waar je heen kunt en je pak het vijf minuten volhoudt (zelfde regel als Signaal.volgende).
// SignaalBasis.doel wijst ernaar; sterren-dev/bot30.js gebruikt deze zelfde functie
const vandaag = () => floor(Date.now() / 864e5), alle = () => ({...W, ...window.Plekopen2?.W}), klaarVoor = k => !boek(k).o && Bezig.heeft(van(k).ger), rustDag = () => Object.keys(alle()).some(k => boek(k).d === vandaag());
// zijn er meer, dan komen ze om de beurt langs: elke vlucht en elke dag schuift dat een op
const beurt = () => +Smid.s.vl + vandaag(), kies = (goed, lijst) => { const l = (lijst || Smid.bekend()).filter(p => goed(p) && !p.slot && !p.alarm && Smid.haalt(p) && Overleven.schat(p).t >= 330); return l[floor(beurt() / 2) % l.length] || null; };
const wacht = lijst => rustDag() ? null : kies(p => !!van(sl(p)) && klaarVoor(sl(p)), lijst);
// een wereld waar je gereedschap kunt verdienen dat ergens iets opent, en dat je nog niet hebt
const leer = lijst => { const wil = new Set(Object.keys(alle()).filter(k => !boek(k).o && !Bezig.heeft(van(k).ger)).map(k => van(k).ger)); return kies(p => wil.has(Bezig.soort(p)), lijst); };
// vier beurten: een plek die op je wacht, een klus die gereedschap geeft, weer een plek, en de volgende toon (die wijst je vluchtplan ook al aan). toon = de wereld van die toon, of niets. Uit: {p: wereld, plek of klus: 1}
function raad(toon, lijst) { if (!(+Smid.s.vl > 3)) return null; const u = beurt() % 4; if (toon && u === 3) return null; const a = () => { const p = wacht(lijst); return p && {p, plek: 1}; }, b = () => { const p = leer(lijst); return p && {p, klus: 1}; }; return u === 1 ? b() || a() : a() || b(); }
// voor plekopen2.js
const hulp = {zetT: q => { T = q; }, plek, gat, rand, steen, kristal, deur, na, ms, mt, licht, steentje, zet_, gaatOpen, erin, ijsId, stand};
return {W, van, alle, voor, tik, knop, naam, doe, boek, plek, zet: zet_, wacht, leer, raad, klaarVoor, rustDag, dag: vandaag, hulp};
})();
window.Plekopen = Plekopen;
