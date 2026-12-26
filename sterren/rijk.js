// Rijke werelden: gereedschap om een vrolijke wereld vol te zetten met plekken, planten en monsters. De werelden zelf staan in rijktitan.js, rijkijs.js en rijkrots.js.
// Rijk.L[w] = {begin(s, b, R), tik(s, b, R, dt, n), plekken: [{id, x, z, r, doe(s), klaar}]}. Uitleg en voorbeeld: game-design/rework/rijk.md
const Rijk = (() => {
const {sin, cos, PI, min, max, hypot, floor, random, abs} = Math, L = {}; let T = null, R = null, gebeurd = [];
Object.assign(BT.N, {blk_pluk: ['Pluk', 'Pick'], blk_schep: ['Schep', 'Scoop'], blk_kijk: ['Kijk', 'Look'], blk_raak: ['Raak aan', 'Touch'], blk_vang: ['Vang', 'Catch']});
const log = (wat, id, s) => { gebeurd.push({t: +(s?.duurt || 0).toFixed(1), wat, id}); };
function maakR(s, b) {
  const S = s.S, vakken = [], bronnen = [], tijd = {value: 0}, r = {T, s, b, tijd, bronnen, plekken: [], vakken, knop_: null, kn: ''};
  r.mt = (k, o = {}) => new T.MeshStandardMaterial({color: k, roughness: .6, ...o}); r.klont = () => BlijDier.klont(); r.gloei = (f, o) => BlijDier.gloei(f, o); r.hs = (a, c = 0) => { const q = sin(a * 127.1 + c * 311.7) * 43758.5453; return q - floor(q); };
  // laat een materiaal meewiegen met de wind: hoe hoger aan de plant, hoe meer
  r.wieg = (m, k = .06, v = 1.4) => { const was = m.onBeforeCompile, sl = m.customProgramCacheKey?.() || ''; m.onBeforeCompile = (h, q) => { was?.call(m, h, q); h.uniforms.rTijd = tijd; h.vertexShader = 'uniform float rTijd;\n' + h.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n#ifdef USE_INSTANCING\n{ vec3 w_=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float h_=max(0.,position.y); transformed.x+=sin(rTijd*${v.toFixed(2)}+w_.x*.35+w_.z*.21)*h_*${k.toFixed(3)}; transformed.z+=cos(rTijd*${(v * .8).toFixed(2)}+w_.z*.3)*h_*${(k * .7).toFixed(3)}; }\n#endif`); }; m.customProgramCacheKey = () => sl + 'wieg' + k + v; return m; };
  // veel dezelfde dingen, geknipt in vakken. Wat achter je of ver weg ligt wordt niet getekend. lijst: [{x, z, y (weglaten = op de grond), s, sy, ry, rx, rz, kl}]
  r.strooi = (geo, mat, lijst, {vak = 40, ver = 140, sch = false, op = 0} = {}) => { const V = {}, o = new T.Object3D, c = new T.Color, uit = []; for (const q of lijst) (V[floor(q.x / vak) + ',' + floor(q.z / vak)] ??= []).push(q); for (const k in V) { const l = V[k], I = new T.InstancedMesh(geo, mat, l.length); let mx = 0, mz = 0; l.forEach((q, i) => { const e = q.s ?? 1; o.position.set(q.x, (q.y ?? s.H(q.x, q.z)) + op * e, q.z); o.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); o.scale.set(e, q.sy ?? e, e); o.updateMatrix(); I.setMatrixAt(i, o.matrix); if (q.kl != null) I.setColorAt(i, c.set(q.kl)); mx += q.x; mz += q.z; }); I.castShadow = sch; I.receiveShadow = false; I.computeBoundingSphere(); I.matrixAutoUpdate = false; S.add(I); const v = {I, x: mx / l.length, z: mz / l.length, r: I.boundingSphere.radius, ver}; vakken.push(v); uit.push(I); } return uit; };
  // een los ding met afstandsgrens
  r.los = (o, {ver = 180, r: R_ = 6} = {}) => { S.add(o); vakken.push({I: o, x: o.position.x, z: o.position.z, r: R_, ver}); return o; };
  r.blok = (x, z, ra) => { s.blok.push([x, z, ra]); };
  // zachte lichtvlekken: één tekening voor allemaal. Geeft een nummer terug om te verplaatsen
  const NL = 96, la = new Float32Array(NL * 3).fill(-999), lc = new Float32Array(NL * 3), lg = new T.BufferGeometry; lg.setAttribute('position', new T.BufferAttribute(la, 3)); lg.setAttribute('color', new T.BufferAttribute(lc, 3)); const lp = new T.Points(lg, new T.PointsMaterial({size: 4.2, map: s.b.gloedT(), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false})); lp.frustumCulled = false; S.add(lp); let li = 0; const lk = new T.Color; r.lp = lp;
  r.licht = (x, y, z, kl, f = 1) => { const i = li++ % NL; la.set([x, y, z], i * 3); lk.set(kl).multiplyScalar(f); lc.set([lk.r, lk.g, lk.b], i * 3); lg.attributes.position.needsUpdate = lg.attributes.color.needsUpdate = true; return i; }; r.lichtNaar = (i, x, y, z) => { la[i * 3] = x; la[i * 3 + 1] = y; la[i * 3 + 2] = z; lg.attributes.position.needsUpdate = true; };
  // iets dat van ver lokt: een vlek licht met opstijgende vonkjes, die uitgaat als je er bent geweest
  const lokt = r.lokt = []; r.lok = (x, y, z, kl, {h = 6, id} = {}) => { const q = {x, y, z, kl, h, id, i: r.licht(x, y + 1, z, kl, 1.4)}; lokt.push(q); return q; };
  // ---- monsters. hoe: 'raak' (erdoorheen lopen of vliegen), 'schep' (laag over water vliegen of erin staan), 'stil' (even stilstaan), 'tik' (knop), 'zelf' (jij roept R.pluk(id))
  r.bron = (id, x, y, z, {hoe = 'raak', r: ra, t = 1.6, kan, ding, wat, kn = 'pluk', licht = 1, lang = .5} = {}) => { const q = {id, x, y, z, hoe, r: ra ?? {raak: 2, schep: 8, stil: 2.4, tik: 3, zelf: 0}[hoe], t, u: 0, kan, ding, wat, kn, lang, i: licht ? r.licht(x, y + .5, z, Monster.L[id]?.kl ?? 0xffffff, licht) : -1}; bronnen.push(q); return q; };
  r.pluk = id => { const q = bronnen.find(q => q.id === id && !q.weg); if (!q) return false; q.weg = 1; if (q.i >= 0) r.lichtNaar(q.i, 0, -999, 0); const ok = Monster.pak(s, id, q.x, q.y + .5, q.z); q.wat?.(s, q); if (q.ding) q.krimp = 1; return ok; };
  r.knop = (k, doe) => { r.knop_ = {k, doe}; };
  // een groepje dieren dat zijn eigen gang gaat (blijdier.js). laat: 'id' = een monster dat ze achterlaten als je stil blijft kijken
  r.groepen = []; r.groep = o => { const G = BlijDier.groep(T, s, o.laat ? {...o, beloning: (q, g) => { const a = g.l[0], y = s.H(a.x, a.z); r.zegt(a.x, y + .6, a.z, Monster.L[o.laat]?.kl ?? 0xffffff, 4); r.bron(o.laat, a.x, y, a.z, {hoe: 'raak', r: 1.8, ding: o.ding?.(a.x, y, a.z)}); for (const d of g.l) { d.st = 'weg'; d.t = 3; d.tx = d.x + (d.x - s.x) * .6; d.tz = d.z + (d.z - s.z) * .6; } o.beloning?.(q, g); }} : o); r.groepen.push(G); return G; };
  r.plek = q => { r.plekken.push(q); return q; };
  r.gezien = (id, zet = 1) => { const g = Monster.S().g, w = g[b.w] = g[b.w] && typeof g[b.w] === 'object' ? g[b.w] : {}; if (w[id]) return true; if (zet) { w[id] = 1; Smid.bewaar(); } return false; };
  r.isGezien = id => r.gezien(id, 0); r.dicht = k => !Monster.sleutel(k); r.zegt = (x, y, z, kl, n = 2) => { Blij.spat(s, x, y, z, [kl, 0xffffff], 20, {v: 3, op: 2}); for (let i = 0; i < n; i++) Blij.noot(Blij.ladder(4 + i * 2), {v: .13, na: i * .1}); };
  return r;
}
function begin(s, b, T_) { T = T_; gebeurd = []; R = null; const w = L[b.w]; if (!w) return Monster.rij(s); R = b.rijk = maakR(s, b); w.begin?.(s, b, R); const pl = typeof w.plekken === 'function' ? w.plekken(s, b, R) : w.plekken || []; for (const q of pl) R.plekken.push({...q}); for (const q of R.plekken) q.klaar = false; Monster.rij(s); }
function tik(s, b, dt, n) {
  if (!R || b.rijk !== R) return; R.tijd.value = n / 1000 % 1e4; R.knop_ = null; const stil = hypot(s.wx || 0, s.wz || 0) < .7;
  if (n - (R.vt || 0) > 180) { R.vt = n; const c = s.cam.position, vl = s.kwal && s.kwal < 1.1 ? .75 : 1; for (const v of R.vakken) if (!v.uit) v.I.visible = hypot(v.x - c.x, v.z - c.z) - v.r < v.ver * vl; }
  for (const g of R.groepen) g.tik(dt, n);
  for (const q of R.plekken) { const d = hypot(q.x - s.x, q.z - s.z), in_ = d < q.r && (q.y == null || abs(s.y - q.y) < (q.hoog || 9)); if (in_ && !q.klaar) { q.klaar = true; log('plek', q.id, s); const oud = R.gezien(q.id); q.doe?.(s, q, !oud); if (!oud && !q.zacht) Blij.noot(Blij.ladder(7), {v: .12, d: 1.4}), Blij.noot(Blij.ladder(9), {v: .1, na: .12, d: 1.6}); } }
  for (const q of R.lokt) if (!q.uit) { const d = hypot(q.x - s.x, q.z - s.z); if (d < 9 || q.id && Monster.weet(q.id)) { q.uit = d < 9; if (q.uit) R.lichtNaar(q.i, 0, -999, 0); } else if (d < 150 && random() < dt * 3) Blij.spat(s, q.x, q.y + .5, q.z, q.kl, 1, {v: .3, op: q.h / 3.4, g: -.1, t: 3, r: .8}); }
  for (const q of R.bronnen) { if (q.krimp) { q.krimp = max(0, q.krimp - dt * 2.6); q.ding.scale.setScalar(max(.001, q.krimp)); if (!q.krimp) q.ding.visible = false; } if (q.weg) continue; const d = hypot(q.x - s.x, q.z - s.z), dy = s.y - q.y; if (q.i >= 0 && d < 60 && random() < dt * 1.4) Blij.spat(s, q.x, q.y + .4, q.z, Monster.L[q.id]?.kl ?? 0xffffff, 1, {v: .5, op: .8, g: -.1, t: 1.5, r: .6}); if (!q.r || d > q.r || q.kan && !q.kan(s)) { q.u = max(0, q.u - dt); continue; }
    if (q.hoe === 'raak') { if (dy > -3.2 && dy < 2.6) R.pluk(q.id); } else if (q.hoe === 'tik') { if (abs(dy) < 3.2) R.knop(q.kn, () => R.pluk(q.id)); }
    else if (q.hoe === 'schep') { if (dy < 2.1) { q.u += dt; if (random() < dt * 30) Blij.spat(s, s.x, q.y + .1, s.z, [Monster.L[q.id].kl, 0xffffff], 2, {v: 2, op: 2.4, g: 5, t: .8, r: .5}); if (q.u > q.lang) R.pluk(q.id); } else q.u = max(0, q.u - dt * .5); }
    else if (q.hoe === 'stil') { if (stil && abs(dy) < 3) { q.u += dt; if (random() < dt * 14) { const a = random() * 6.28; Blij.spat(s, q.x + cos(a) * 1.3, q.y + .2, q.z + sin(a) * 1.3, Monster.L[q.id].kl, 1, {v: .2, op: 1.8, g: 0, t: .9}); } if (q.u > q.t) R.pluk(q.id); } else q.u = max(0, q.u - dt); } }
  L[b.w]?.tik?.(s, b, R, dt, n);
  // de knop hoort even bij de plek waar je staat, daarna weer bij de wereld
  const k = R.knop_; if (k) { if (b.kt !== k.k) { if (b.kt !== R.kn) R.was = b.kt; R.kn = k.k; Blij.knopTekst(s, k.k, 1); } } else if (R.kn) { if (b.kt === R.kn && R.was) Blij.knopTekst(s, R.was); R.kn = ''; }
}
const druk = (s, b) => { const k = b.rijk === R && R?.knop_; if (!k) return !!L[b.w]?.druk?.(s, b, R); R.knop_ = null; k.doe(s, b); return true; };
return {L, begin, tik, druk, log, fys: (s, b, dt, o) => b.rijk && L[b.w]?.fys?.(s, b, b.rijk, dt, o) || null, cam: (s, b, dt, n) => !!(b.rijk && L[b.w]?.cam?.(s, b, b.rijk, dt, n)), grond: (w, H, M, v) => L[w]?.grond?.(H, M, v) || H, licht: (w, l) => ({...l, ...L[w]?.licht}), get R() { return R; }, get gebeurd() { return gebeurd; }};
})();
window.Rijk = Rijk;
