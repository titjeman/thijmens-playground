// Botsen: je loopt niet door een dier, een poot of een jager heen. Elk lijf is hier een paar staande pilaren: [x, z, straal, onderkant, bovenkant, daalt, dier].
// Je schuift erlangs, of je wordt zacht opzij geduwd. Nooit vast: zit je klem, dan zoekt duw() de dichtstbijzijnde vrije plek. De camera gebruikt dezelfde vormen.
const Botsen = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs} = Math; let T = null, bx = null, n = 0; const L = [], IK = .32, LANG = 1.75;
const zet = (x, z, r, y0, y1, daalt = 0, wie = null) => { const q = L[n] ??= [0, 0, 0, 0, 0, 0, null]; q[0] = x; q[1] = z; q[2] = r; q[3] = y0; q[4] = y1; q[5] = daalt; q[6] = wie; n++; };
// kleine dieren: [halve lengte, straal, hoogte] bij schaal 1
const KLEIN = {stofpluis: [0, .5, 1.1], dobber: [.55, .46, 1.1], sneeuwneus: [0, .6, 1.6], jong: [0, .36, .9], krukel: [.3, .42, 1.1], gapper: [0, .5, 1.6]};
// een jager meet je één keer op: de breedte en lengte van zijn romp in zijn eigen stand. Zijn greep reikt altijd verder dan zijn lijf, anders kon hij je nooit pakken
function maat(q, g) { const r0 = g.rotation.y; let w = .5, l = .7; g.updateMatrixWorld(true); const m = new T.Matrix4().makeRotationY(-r0), p = new T.Vector3; let x0 = 9e9, x1 = -9e9, z0 = 9e9, z1 = -9e9; g.traverse(o => { if (!o.isMesh || o.isInstancedMesh || !o.geometry) return; o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; for (let i = 0; i < 8; i++) { p.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld).applyMatrix4(m); x0 = min(x0, p.x); x1 = max(x1, p.x); z0 = min(z0, p.z); z1 = max(z1, p.z); } }); if (x1 > x0) { w = (x1 - x0) / 2 * .62; l = (z1 - z0) / 2 * .8; } const grijp = (q.r1 || 2.1) - .3 - IK, r = max(.4, min(w, l, grijp)); return {r, l: max(0, min(l - r, grijp - r))}; }
function jagers(s) { const e = s.ex, q = e?.soort; if (!e?.J || !q || s.schrik) return; for (const j of e.J) { const g = j.g; if (!g || !g.visible || j.weg || j.diep > .35 || abs(j.x - s.x) + abs(j.z - s.z) > 60) continue; const voet = g.voet?.();
    if (q.onder && voet?.length) { for (const [x, z, y] of voet) zet(x, z, q.sc * .16, y - .2, y + q.sc * .5, 0, j); continue; } // reuzen: je mag eronderdoor
    if (hypot(j.x - s.x, j.z - s.z) > 9 + (q.sc || 1) * 2) continue; const m = j.maat ??= maat(q, g), sh = sin(j.h), ch = cos(j.h); let y0 = s.H(j.x, j.z), y1 = y0 + 1.6 * (q.sc || 1) + 1; if (q.gang === 'zweef') { j.bT = (j.bT || 0) - 1; if (j.bT < 0) { j.bT = 8; bx.setFromObject(g); j.b0 = bx.min.y; j.b1 = bx.max.y; } y0 = j.b0 + (j.b1 - j.b0) * (q.lijf === 'kwal' ? .05 : .3); // de slierten van de kwal hangen tot de grond
      y1 = j.b1; } else if (q.gang === 'graaf' && g.position.y < y0 - 1.2) continue; if (j.lucht > 0) { y0 += .9; y1 += 1.5; }
    zet(j.x, j.z, m.r, y0, y1, 0, j); if (m.l > .15) { zet(j.x + sh * m.l, j.z + ch * m.l, m.r * .8, y0, y1, 0, j); zet(j.x - sh * m.l, j.z - ch * m.l, m.r * .8, y0, y1, 0, j); } } }
// op een vrolijke wereld loopt een hele stoet achter je aan. Die gaat voor jou opzij, anders sluit hij je in
const wijk = (s, a, R) => { const dx = a.x - s.x, dz = a.z - s.z, d = hypot(dx, dz); if (d < R && d > .001) { a.x = s.x + dx / d * R; a.z = s.z + dz / d * R; } };
function dieren(s) { const D = s.dieren; if (!D) return; for (const a of D.l || []) { if (a.rit) continue; if (s.bl) { wijk(s, a, .8 * (a.sch || 1)); continue; } const [l, r, h] = KLEIN[a.vorm || a.k] || KLEIN.sneeuwneus, k = a.sch, y = (a.y_ ?? s.H(a.x, a.z)) + (a.hop || 0); if (l) for (const u of [-1, 1]) zet(a.x + sin(a.h) * l * k * u, a.z + cos(a.h) * l * k * u, r * k, y, y + h * k, 0, a); else zet(a.x, a.z, r * k, y, y + h * k, 0, a); }
  // de zwerm is handgroot: die springt voor je voeten weg
  for (const a of D.mini || []) { if (a.rit) continue; const dx = a.x - s.x, dz = a.z - s.z, d = hypot(dx, dz); if (d < .55 && d > .001) { a.x = s.x + dx / d * .55; a.z = s.z + dz / d * .55; } }
  const W = D.W; if (W && ['ver', 'komt', 'wacht'].includes(W.st)) { const y = s.decor.meerH; for (const u of [-3.4, 0, 3.4]) zet(W.x + sin(W.h) * u, W.z + cos(W.h) * u, 7.6, y - 4, y + 4, 0); zet(W.hx, W.hz, 1.9, W.hy - 1.6, W.hy + 1.8, 0); } }
// rijke werelden: elk dier is vast. Groepjes staan in S.userData.kuddes; grote dieren melden hun lijf zelf aan: (s.lijven ??= []).push(() => [[x, z, straal, yOnder, yBoven], ...])
const BREED = {slakje: .5, glijbuik: .55, wapper: .42, toeter: .42}, hier = () => {};
function rijk(s) { if (!s.bl) return; const dicht = (x, z, m) => abs(x - s.x) + abs(z - s.z) < m;
  for (const k of s.S?.userData.kuddes || []) if (k.zie) for (const p of k.plek) if (p.s > .15 && dicht(p.x, p.z, 8 + p.s * 2)) zet(p.x, p.z, (BREED[k.soort] || .46) * p.s, p.y - .7 * p.s, p.y + .75 * p.s, 0, hier);
  for (const f of s.lijven || []) for (const q of f() || []) if (dicht(q[0], q[1], 14 + q[2])) zet(q[0], q[1], q[2], q[3], q[4], 0, hier); }
function overig(s) { const Z = s.zeld; if (Z?.pos && Z.I?.visible) for (const p of Z.pos) if (abs(p[0] - s.x) + abs(p[1] - s.z) < 14) { const m = p[3]; for (const u of [-.55, .55]) zet(p[0] + sin(Z.h) * u * m, p[1] + cos(Z.h) * u * m, .5 * m, p[2], p[2] + 2.8 * m); } if (Z?.q && Z.w === 'mens') zet(Z.q.x, Z.q.z, .5, s.H(Z.q.x, Z.q.z), s.H(Z.q.x, Z.q.z) + 1.9); }
function verzamel(s) { n = 0; if (s.tun && !s.tun.grot) return; if (!s.tun) { Steltloper.vormen(s, zet); dieren(s); overig(s); rijk(s); } jagers(s); }

const raakt = (q, x, y, z, ik) => y < q[4] - .15 && y + LANG > q[3] && hypot(x - q[0], z - q[1]) < q[2] + ik;
const vrij = (s, x, z, ik) => { for (let i = 0; i < n; i++) if (raakt(L[i], x, s.y, z, ik)) return false; return Wand.vrij(s, x, z); };
// na elke stap: uit elk lijf duwen, ook als het lijf zelf bewoog. Geeft true als dat gebeurde
function duw(s, dt) {
  if (!T) return; bx ??= new T.Box3; verzamel(s); s.duwT = max(0, (s.duwT || 0) - dt); if (!n || s.schrik || s.hk) return; const ik = s.rijdt ? 1 : IK; let ooit = false;
  for (let k = 0; k < 3; k++) { let raak = false; for (let i = 0; i < n; i++) { const q = L[i]; if (!raakt(q, s.x, s.y, s.z, ik)) continue; raak = ooit = true; let dx = s.x - q[0], dz = s.z - q[1], d = hypot(dx, dz); if (d < .01) { dx = sin(s.draai + 1.57); dz = cos(s.draai + 1.57); d = 1; } const uit = min(q[2] + ik - hypot(s.x - q[0], s.z - q[1]) + .005, q[5] ? 1.2 : .7), nx = dx / d, nz = dz / d; s.x += nx * uit; s.z += nz * uit; const in_ = s.wx * nx + s.wz * nz; if (in_ < 0) { s.wx -= in_ * nx; s.wz -= in_ * nz; } if (q[5]) { s.wx += nx * 2.2; s.wz += nz * 2.2; if (!s.duwT) { s.duwT = .8; navigator.vibrate?.(20); } }
      // een klein dier geeft ook wat mee en kijkt op
      const a = q[6]; if (a?.g?.anim && !a.duwT) { a.duwT = 1; setTimeout(() => { a.duwT = 0; }, 1500); a.blij = max(a.blij || 0, .35); a.kn = .1; } }
    if (!raak) break; }
  if (!ooit) return; Wand.duw(s, s.rijdt ? Wand.WAGEN : Wand.LIJF, null, null, s.y); if (vrij(s, s.x, s.z, ik - .03)) return true;
  // klem tussen een lijf en een rots: naar de dichtstbijzijnde vrije plek
  for (let r = .3; r < 7; r += .35) for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * PI, x = s.x + sin(a) * r, z = s.z + cos(a) * r; if (vrij(s, x, z, ik)) { const f = min(1, dt * 7 / r); s.x += (x - s.x) * f; s.z += (z - s.z) * f; return true; } }
  return true;
}
// zit hier een lijf in de weg van de camera?
const cam = (x, y, z) => { for (let i = 0; i < n; i++) { const q = L[i]; if (q[2] > .3 && y > q[3] - .3 && y < q[4] + .4 && hypot(x - q[0], z - q[1]) < q[2] + .4) return true; } return false; };
// grote jagers lopen om grote rotsen, de lander en de boorplek heen in plaats van erdoor. Kleine stenen stappen ze overheen
function omheen(s, j, q) { const R = q.gang === 'zweef' ? 0 : q.onder ? q.sc * .42 : min(4, (q.r1 || 2) * .6); if (!R) return; for (const [x, z, r] of s.blok) { if (r < (q.onder ? 2.2 : 1.3)) continue; const dx = j.x - x, dz = j.z - z, l = hypot(dx, dz), m = r + R; if (l < m && l > .01) { const p = min(m - l, .5); j.x += dx / l * p; j.z += dz / l * p; const w = atan2(dx, dz) - j.h, a = atan2(sin(w), cos(w)); j.x += cos(j.h) * (a > 0 ? 1 : -1) * j.v * .012; j.z -= sin(j.h) * (a > 0 ? 1 : -1) * j.v * .012; } } }
// sta je bij een vriendelijk dier? Dan houden waarschuwingen even hun mond
const bijDier = s => { const G = s.steltG; if (G && G.st !== 'loopt' && G.L.some(q => hypot(q.x - s.x, q.z - s.z) < 40)) return true; return !!s.dieren?.l?.some(a => hypot(a.x - s.x, a.z - s.z) < 8); };
return {duw, cam, omheen, bijDier, verzamel, zetT: q => { T = q; Wand.zetT(q); }, get L() { return L.slice(0, n); }};
})();
// Zicht: hoe ver de camera achter je kan staan zonder dat er een wand, klif of rots tussen zit. De proef gaat langs de getekende driehoeken zelf (rotsen, gebouwen, kristallen),
// langs de hoogte van de grond, en in een grot of tunnel langs de vorm van de wand. Dieren en jagers lopen via Botsen.cam. Kleine stenen tellen niet: daar kijk je overheen.
const Zicht = (() => {
const {sin, cos, PI, min, max, hypot, abs, floor} = Math, KLEIN_ = .8, BEREIK = 13; let T = null, M = null, V = null;
// driehoeken van een vorm, één keer uitgeschreven: [ax ay az, b - a, c - a]
const soep = new WeakMap; function* drieG(g) { let q = soep.get(g); if (q) return q; const p = g.attributes.position, I = g.index, n = I ? I.count : p.count; q = new Float32Array(floor(n / 3) * 9); for (let i = 0, o = 0; i + 2 < n; i += 3, o += 9) { if (i % 384 === 381) yield 64; const a = I ? I.getX(i) : i, b = I ? I.getX(i + 1) : i + 1, c = I ? I.getX(i + 2) : i + 2, x = p.getX(a), y = p.getY(a), z = p.getZ(a); q[o] = x; q[o + 1] = y; q[o + 2] = z; q[o + 3] = p.getX(b) - x; q[o + 4] = p.getY(b) - y; q[o + 5] = p.getZ(b) - z; q[o + 6] = p.getX(c) - x; q[o + 7] = p.getY(c) - y; q[o + 8] = p.getZ(c) - z; } soep.set(g, q); return q; }
const drie = g => { const G = drieG(g); let r; do r = G.next(); while (!r.done); return r.value; };
const bol = g => { if (!g.boundingSphere) g.computeBoundingSphere(); return g.boundingSphere; };
// wat er binnen bereik staat. Losse dingen staan in lijsten die niet veranderen, dus die meten we één keer op
function lijst(s) {
  const Z = s.zz ??= {c: new WeakMap, l: [], t: 0, x: 1e9, z: 0}, l = Z.l; l.length = 0; Z.x = s.x; Z.z = s.z; const y = s.cy + 1.5;
  const bij = (g, m, x, h, z, r) => { if (r > KLEIN_ && r < 45 && hypot(x - s.x, h - y, z - s.z) < BEREIK + r) { let inv; try { inv = new T.Matrix4().copy(m).invert(); } catch { return; } l.push({g, i: inv.elements, x, y: h, z, r, d: drie(g), k: null}); } };
  const meet = (g, m) => { const b = bol(g); V.copy(b.center).applyMatrix4(m); return [V.x, V.y, V.z, b.radius * m.getMaxScaleOnAxis()]; };
  const eigen = new Set; if (!s.tun) for (const q of s.S.userData.stuks || []) { for (const o of q.q) eigen.add(o); const g = q.lod[0][0]; let c = Z.c.get(q); if (!c) { c = q.it.filter(i => i.r > .45).map(i => [i, ...meet(g, i.m)]).filter(i => i[4] > KLEIN_); Z.c.set(q, c); } for (const [i, x, h, z, r] of c) if (!i.weg) bij(g, i.m, x, h, z, r); }
  const over = new Set([s.ik, s.hemel, s.la, s.wagen?.g, s.st?.g, s.tun?.grot?.wand, s.tun?.grot ? null : s.tun?.g, s.golf, s.vs, s.spm, ...(s.ex?.J || []).map(j => j.g), ...(s.dieren?.l || []).map(a => a.g)]);
  const loop = o => { if (!o.visible || over.has(o)) return; if (o.isMesh && !eigen.has(o) && o.geometry?.attributes.position && o.name !== 'grond' && o.name !== 'zout') { const m = [].concat(o.material)[0], n = o.geometry.attributes.position.count; if (m && !m.isShaderMaterial && m.visible && m.depthWrite !== false && !(m.transparent && m.opacity < .9) && n < 60000) {
      if (o.isInstancedMesh) { let c = Z.c.get(o); if ((!c || c.v !== o.instanceMatrix.version || c.n !== o.count)) { const nr = c ? c.nr + 1 : 0; c = []; c.nr = nr; c.v = o.instanceMatrix.version; c.n = o.count; if (nr < 6 && o.count < 3000) for (let i = 0; i < o.count; i++) { const q = new T.Matrix4; o.getMatrixAt(i, q); q.premultiply(o.matrixWorld); const e = meet(o.geometry, q); if (e[3] > KLEIN_) c.push([q, ...e]); } /* beweegt het steeds, dan is het geen rots */ Z.c.set(o, c); } if (c) for (const [q, x, h, z, r] of c) bij(o.geometry, q, x, h, z, r); }
      else { const e = meet(o.geometry, o.matrixWorld); bij(o.geometry, o.matrixWorld, ...e); } } }
    for (const k of o.children) loop(k); };
  loop(s.S);
  // van een groot ding alleen de driehoeken dicht bij jou
  for (const e of l) if (e.d.length > 9 * 900) { const a = e.i, x = s.x, z = s.z, X = a[0] * x + a[4] * y + a[8] * z + a[12], Y = a[1] * x + a[5] * y + a[9] * z + a[13], W = a[2] * x + a[6] * y + a[10] * z + a[14], sc = max(hypot(a[0], a[1], a[2]), hypot(a[4], a[5], a[6]), hypot(a[8], a[9], a[10])), R = BEREIK * sc, d = e.d, k = []; for (let i = 0; i < d.length; i += 9) { const r = max(hypot(d[i + 3], d[i + 4], d[i + 5]), hypot(d[i + 6], d[i + 7], d[i + 8])); if (hypot(d[i] - X, d[i + 1] - Y, d[i + 2] - W) < R + r) k.push(i); } e.k = k; }
}
// het eerste punt waar de lijn iets raakt, als deel van de lijn (1 = vrij)
function straal(l, ox, oy, oz, dx, dy, dz) { let f = 1; const L = hypot(dx, dy, dz);
  for (const e of l) { const cx = e.x - ox, cy = e.y - oy, cz = e.z - oz, t = max(0, min(1, (cx * dx + cy * dy + cz * dz) / (L * L))); if (hypot(cx - dx * t, cy - dy * t, cz - dz * t) > e.r) continue; const a = e.i, d = e.d, k = e.k, X = a[0] * ox + a[4] * oy + a[8] * oz + a[12], Y = a[1] * ox + a[5] * oy + a[9] * oz + a[13], W = a[2] * ox + a[6] * oy + a[10] * oz + a[14], u = a[0] * dx + a[4] * dy + a[8] * dz, v = a[1] * dx + a[5] * dy + a[9] * dz, w = a[2] * dx + a[6] * dy + a[10] * dz;
    for (let j = 0, n = k ? k.length : d.length / 9; j < n; j++) { const i = k ? k[j] : j * 9, e1x = d[i + 3], e1y = d[i + 4], e1z = d[i + 5], e2x = d[i + 6], e2y = d[i + 7], e2z = d[i + 8], px = v * e2z - w * e2y, py = w * e2x - u * e2z, pz = u * e2y - v * e2x, D = e1x * px + e1y * py + e1z * pz; if (abs(D) < 1e-9) continue; const q = 1 / D, tx = X - d[i], ty = Y - d[i + 1], tz = W - d[i + 2], b = (tx * px + ty * py + tz * pz) * q; if (b < 0 || b > 1) continue; const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, c = (u * qx + v * qy + w * qz) * q; if (c < 0 || b + c > 1) continue; const h = (e2x * qx + e2y * qy + e2z * qz) * q; if (h > .02 && h < f) f = h; } }
  return f; }
// binnen: hoe diep dit punt in de lucht zit (meters tot de wand)
const binnen = s => { const G = s.tun?.grot; if (G) return (x, y, z) => min(-G.f(x, y, z), y - G.H(x, z)); if (s.tun) return (x, y, z) => min(2.62 - hypot(x - 2000 - sin(z * .09) * 4.2, (y + 58.65) * 1.05), z - .1, y + 60.8); return null; };
const MARGE = .34, ZWAAI = [0, .22, -.22, .44, -.44, .7, -.7, 1, -1, 1.35, -1.35];
// hoe ver je van (ox, oy, oz) naar (px, py, pz) komt met een camera van MARGE dik, in meters
function vrij(s, ox, oy, oz, px, py, pz) {
  const dx = px - ox, dy = py - oy, dz = pz - oz, L = hypot(dx, dy, dz); if (L < .05) return L; let R = L; const in_ = binnen(s);
  if (in_) { for (let t = .3; t < R; t += .16) { const f = t / L; if (in_(ox + dx * f, oy + dy * f, oz + dz * f) < MARGE) { R = max(.3, t - .16); break; } } }
  else for (let t = .8; t < R + .3; t += .55) { const f = min(1, t / L); if (oy + dy * f < s.H(ox + dx * f, oz + dz * f) + .3) { R = max(.3, t - .55); break; } }
  const l = s.zz.l; if (l.length) { const h = hypot(dx, dz) || 1, zx = -dz / h * MARGE, zz = dx / h * MARGE, k = 1 + MARGE / L; let f = 1; for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, -.8]]) f = min(f, straal(l, ox + zx * a * .5, oy + b * .2, oz + zz * a * .5, dx * k + zx * a * .5, dy * k + b * .2, dz * k + zz * a * .5)); if (f < 1) R = min(R, max(.3, f * L * k - MARGE)); }
  return R; }
// waar de camera nu staat. wil: hoe ver hij wil, zij: hoeveel hij over je schouder kijkt. Geeft {x, y, z, zij, r} terug
const uit = {x: 0, y: 0, z: 0, zij: 0, r: 0};
function camera(s, dt, wil, zij, extra) {
  const Z = s.zz ??= {c: new WeakMap, l: [], t: 0, x: 1e9, z: 0}; if ((Z.t -= dt) < 0 || hypot(s.x - Z.x, s.z - Z.z) > 2.5 || Z.tun !== s.tun) { Z.t = .7; Z.tun = s.tun; lijst(s); }
  const in_ = !!s.tun, oy = s.cy + 1.55; let sy = sin(s.yaw), cy = cos(s.yaw); const draai = o => { sy = sin(s.yaw + o); cy = cos(s.yaw + o); }, m = s.decor?.meer;
  // de plek bij afstand R en hoek p, met de grond eronder. Op een helling achter je gaat hij een stukje mee omhoog, maar niet over een klif heen
  const plek = (R, p, o) => { const x = s.x - sy * R * cos(p) - cy * zij, z = s.z - cy * R * cos(p) + sy * zij; let y = oy + R * sin(p); if (!in_) { let g = s.H(x, z) + .7; if (m && hypot(x - m[0], z - m[1]) < m[2] + 1) g = max(g, s.decor.meerH + .6); y = max(y, min(g, oy + 2.4 + R * .3)); } o[0] = x; o[1] = y; o[2] = z; return o; };
  const P = Z.P ??= [0, 0, 0]; let R = wil, best = 0, bp = 0, bo = 0, top = -9; const lang = hypot(wil, zij);
  // zit je klem, dan kijkt hij van iets hoger over de rand heen
  // in een gang zwaait hij ook een stukje opzij, zodat hij de bocht volgt in plaats van tegen je rug te kruipen
  if (in_) { const zoek = Z.o == null || (Z.nk = (Z.nk || 0) + 1) % 3 === 0; /* om de drie beelden zoeken is genoeg */ for (const o of zoek ? ZWAAI : [Z.o]) { draai(o); for (const p of zoek ? [0, .28] : [Z.p]) { plek(wil, min(1.25, s.pit + p), P); const r = vrij(s, s.x, oy, s.z, P[0], P[1], P[2]) * lang / hypot(P[0] - s.x, P[1] - oy, P[2] - s.z), w = min(r, 3.8) - abs(o) * 1.3 - p * 2 + (o === Z.o && p === Z.p ? .45 : 0); if (w > top) { top = w; best = r; bp = p; bo = o; } } if (!o && best > 3.3) break; } Z.o = bo; Z.p = bp; }
  else for (const p of [0, .3, .6]) { plek(wil, min(1.25, s.pit + p), P); const r = vrij(s, s.x, oy, s.z, P[0], P[1], P[2]) * lang / hypot(P[0] - s.x, P[1] - oy, P[2] - s.z); if (r > best + (p ? .9 : 0)) { best = r; bp = p; } if (best > min(3, wil * .8)) break; }
  draai(bo); // een dier of jager vlak achter je
  for (let r = 2; r < best; r += 1.3) if (Botsen.cam(s.x - sy * r, oy + r * sin(s.pit), s.z - cy * r)) { best = max(1.9, r - .9); break; }
  R = min(lang, best); s.af_ ??= R; Z.wacht = R < s.af_ - .05 ? .35 : max(0, (Z.wacht || 0) - dt); if (R < s.af_) s.af_ += (R - s.af_) * min(1, dt * 16); else if (!Z.wacht) s.af_ += (R - s.af_) * min(1, dt * 2.2); Z.bp = (Z.bp || 0) + (bp - (Z.bp || 0)) * min(1, dt * (bp > (Z.bp || 0) ? 6 : 1.5));
  Z.bo = (Z.bo || 0) + (bo - (Z.bo || 0)) * min(1, dt * 4); if (!in_ && abs(Z.bo) < .01) Z.bo = 0; draai(Z.bo); const pit = min(1.25, s.pit + Z.bp); plek(wil, pit, P); let dx = P[0] - s.x, dy = P[1] - oy, dz = P[2] - s.z, L = hypot(dx, dy, dz) || 1, f = min(1, s.af_ / lang);
  // de laatste stap mag nooit door een wand, ook niet terwijl hij nog onderweg is
  const nu = vrij(s, s.x, oy, s.z, s.x + dx * f, oy + dy * f, s.z + dz * f) / L; if (nu < f - .01) { f = max(nu, in_ ? 0 : f - dt * 22 / L); s.af_ = f * lang; }
  uit.x = s.x + dx * f; uit.y = oy + dy * f; uit.z = s.z + dz * f; if (!in_) uit.y = max(uit.y, s.H(uit.x, uit.z) + .5); uit.zij = zij * f; uit.r = f * L; uit.bp = Z.bp; return uit; }
// kun je van a naar b kijken? Heuvels tellen, en rotsen dicht bij jou. los: zoveel meter voor b telt niets meer, want daar staat het ding zelf
function ziet(s, a, b, los = 0) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = hypot(dx, dy, dz) || 1, m = max(0, L - los) / L; if (!s.tun) for (let t = 1; t < L * m; t += .7) { const f = t / L; if (a[1] + dy * f < s.H(a[0] + dx * f, a[2] + dz * f)) return false; } if (!s.zz) camera(s, 0, 5, .9); return m <= 0 || straal(s.zz.l, a[0], a[1], a[2], dx * m, dy * m, dz * m) >= 1; }
return {camera, vrij, ziet, lijst, drieG, zetT: q => { T = q; V = new T.Vector3; }};
})();
// Wand: waar je tegenaan loopt en waar je op staat. Rotsen zijn hun eigen getekende driehoeken; gebouwen, planten en de lander een gesloten omtrek op lijfhoogte die één keer wordt opgemeten;
// wat (nog) niet is opgemeten een ronde paal, zoals s.blok hem opgeeft. Daarbij komen rechte wanden: s.muren = [[x0, z0, x1, z1, halve dikte, ytop], ...].
// Lager dan STAP is geen wand: daar stap je op. Elk beeld kijkt alleen naar wat vlak om je heen staat. Vormen worden vooruit gemaakt (VER meter), dichtstbijzijnde eerst, in brokjes met een vast budget per beeld; tot die tijd geldt de paal.
const Wand = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, floor, ceil, sqrt} = Math, LIJF = .3, STAP = .55, HOOG = 1.7, WAGEN = .6, VAK = 6, NH = 48, VER = 22, BUDGET = 1200, LAAG = .35, DIEP = 6, ZACHT = /tapijt|gras|varen/; let T = null, V = null;
const sl = (x, z) => floor(x / VAK) * 4096 + floor(z / VAK);
const wereld = s => !!s.land && !s.bl && !s.tun; // vrolijke werelden hebben hun palen zelf al op maat gemaakt
// ---- vormen: {x, z, R (tot hoever), d (driehoeken in de wereld), k (kader per driehoek), pol (omtrek), r (paal)}
function* echt(g, M) { const p = yield* Zicht.drieG(g), e = M.elements, n = p.length / 9, d = new Float32Array(n * 9), k = new Float32Array(n * 7), f = {x: e[12], z: e[14], R: 0, d, k, n, top: -1e9}; const zet = (o, x, y, z) => { d[o] = e[0] * x + e[4] * y + e[8] * z + e[12]; d[o + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; d[o + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; f.R = max(f.R, hypot(d[o] - f.x, d[o + 2] - f.z)); f.top = max(f.top, d[o + 1]); };
  for (let i = 0; i < n; i++) { if (i % 64 === 63) yield 64; const o = i * 9, x = p[o], y = p[o + 1], z = p[o + 2]; zet(o, x, y, z); zet(o + 3, x + p[o + 3], y + p[o + 4], z + p[o + 5]); zet(o + 6, x + p[o + 6], y + p[o + 7], z + p[o + 8]); kader(d, k, i); } return f; }
function kader(d, k, i) { const o = i * 9, q = i * 7; for (let a = 0; a < 3; a++) { k[q + a * 2] = min(d[o + a], d[o + 3 + a], d[o + 6 + a]); k[q + a * 2 + 1] = max(d[o + a], d[o + 3 + a], d[o + 6 + a]); } const ax = d[o + 3] - d[o], ay = d[o + 4] - d[o + 1], az = d[o + 5] - d[o + 2], bx = d[o + 6] - d[o], by = d[o + 7] - d[o + 1], bz = d[o + 8] - d[o + 2], nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; k[q + 6] = ny / (hypot(nx, ny, nz) || 1); }
// het deel van een driehoek tussen twee hoogtes, van boven gezien: hoogstens vijf punten in P
const P = new Float64Array(24), Q = new Float64Array(24); function plak(d, o, y0, y1) { let n = 3; for (let a = 0; a < 9; a++) P[a] = d[o + a]; for (let kant = 0; kant < 2; kant++) { const h = kant ? y1 : y0, t = kant ? -1 : 1; let m = 0; for (let a = 0; a < n; a++) { const b = (a + 1) % n, A = (P[a * 3 + 1] - h) * t, B = (P[b * 3 + 1] - h) * t; if (A >= 0) { Q[m * 3] = P[a * 3]; Q[m * 3 + 1] = P[a * 3 + 1]; Q[m * 3 + 2] = P[a * 3 + 2]; m++; } if (A >= 0 !== B >= 0) { const f = A / (A - B); Q[m * 3] = P[a * 3] + (P[b * 3] - P[a * 3]) * f; Q[m * 3 + 1] = h; Q[m * 3 + 2] = P[a * 3 + 2] + (P[b * 3 + 2] - P[a * 3 + 2]) * f; m++; } } n = m; if (!n) return 0; for (let a = 0; a < n * 3; a++) P[a] = Q[a]; } return n; }

// ---- wat er getekend staat
// alle losse stenen en planten, op vakken
function rooster(s) { const S = s.S.userData.stuks || [], W = s.wd; if (W.rl === S.length) return W.rooster; W.rl = S.length; const M = W.rooster = new Map; for (const q of S) { const n = q.q[0]?.name || ''; if (ZACHT.test(n)) continue; for (const i of q.it) { const k = sl(i.x, i.z); let l = M.get(k); if (!l) M.set(k, l = []); l.push([i, q, n]); } } return M; }
const om = (M, x, z, r, f) => { for (let a = floor((x - r) / VAK); a <= floor((x + r) / VAK); a++) for (let b = floor((z - r) / VAK); b <= floor((z + r) / VAK); b++) for (const e of M.get(a * 4096 + b) || []) f(e); };
// alle andere dingen, met hun bol. Alleen opgezocht als er iets op te meten is
// eens per 20 tellen, of eerder als er iets bij is gekomen. Meerdere vormen kunnen op dezelfde lijst wachten
function* dingen(s, nieuw) { const W = s.wd, n = s.S.children.length; if (W.dl && W.dt > 0 && !(W.dt < 17 && (nieuw || W.dn !== n))) return W.dl; const G = W.dg ??= dingenG(s); while (W.dg === G) { const q = G.next(); if (q.done) { W.dg = null; W.dn = n; } else yield q.value; } return W.dl; }
function* dingenG(s) { const W = s.wd, l = [], eigen = new Set; for (const q of s.S.userData.stuks || []) for (const o of q.q) eigen.add(o);
  const over = new Set([s.ik, s.hemel, s.la, s.wagen?.g, s.st?.g, s.golf, s.vs, s.spm, ...(s.ex?.J || []).map(j => j.g), ...(s.dieren?.l || []).map(a => a.g)]), dk = new Set(s.dk.map(q => q.g));
  const S = [[s.S, false]]; let k = 0; while (S.length) { let [o, los] = S.pop(); if (++k % 32 === 0) yield 32; if (!o.visible || over.has(o)) continue; los ||= dk.has(o); const n = l.length; if (!eigen.has(o)) yield* mesh(o, l, W.c); if (los) for (let i = n; i < l.length; i++) l[i].los = 1; for (const q of o.children) S.push([q, los]); }
  W.dl = l; W.dt = 20; }
function* mesh(o, l, C) { if (!o.isMesh || !o.geometry?.attributes.position || o.name === 'grond' || o.name === 'zout') return; const m = [].concat(o.material)[0], g = o.geometry; if (!m || m.isShaderMaterial || !m.visible || m.alphaTest || m.depthWrite === false || m.transparent && m.opacity < .9 || g.attributes.position.count > 60000) return; if (!g.boundingSphere) g.computeBoundingSphere();
  const bij = M => { V.copy(g.boundingSphere.center).applyMatrix4(M); const r = g.boundingSphere.radius * M.getMaxScaleOnAxis(); if (r > .15) l.push({g, M, o, x: V.x, y: V.y, z: V.z, r}); };
  if (!o.isInstancedMesh) return bij(o.matrixWorld); if (o.count > 3000) return; let c = C.get(o); if (!c || c.v !== o.instanceMatrix.version) { const nr = c ? c.nr + 1 : 0; c = {v: o.instanceMatrix.version, nr, m: []}; if (nr < 4) for (let i = 0; i < o.count; i++) { if (i % 32 === 31) yield 64; const M = new T.Matrix4; o.getMatrixAt(i, M); c.m.push(M.premultiply(o.matrixWorld)); } C.set(o, c); } let k = 0; for (const M of c.m) { if (++k % 64 === 0) yield 32; bij(M); } }
// de omtrek op lijfhoogte: per hoek hoe ver de vorm reikt. Overal dicht, dus je komt er nooit in; waar niets staat geldt de paal
function* omtrek(x, z, r, y, l, tot) { const pol = new Float32Array(NH).fill(-1), st = 2 * PI / NH; let raak = 0; const D = [], punt = (X, Z) => { const e = hypot(X - x, Z - z); if (e < .02) return; const a = ((atan2(X - x, Z - z) / st) % NH + NH) % NH, i = floor(a); pol[i] = max(pol[i], e); };
  for (const [g, M] of l) { const p = yield* Zicht.drieG(g), e = M.elements, t = new Float32Array(9); let w = 0; for (let o = 0; o < p.length; o += 9) { if (++w >= 64) { yield w; w = 0; } for (let a = 0; a < 3; a++) { const X = p[o] + (a ? p[o + a * 3] : 0), Y = p[o + 1] + (a ? p[o + a * 3 + 1] : 0), Z = p[o + 2] + (a ? p[o + a * 3 + 2] : 0); t[a * 3] = e[0] * X + e[4] * Y + e[8] * Z + e[12]; t[a * 3 + 1] = e[1] * X + e[5] * Y + e[9] * Z + e[13]; t[a * 3 + 2] = e[2] * X + e[6] * Y + e[10] * Z + e[14]; }
      if (min(t[0], t[3], t[6]) > x + tot || max(t[0], t[3], t[6]) < x - tot || min(t[2], t[5], t[8]) > z + tot || max(t[2], t[5], t[8]) < z - tot) continue; w += 4; if (max(t[1], t[4], t[7]) > y + STAP) D.push(...t);
      const n = plak(t, 0, y + STAP - .1, y + HOOG); for (let a = 0; a < n; a++) { const b = (a + 1) % n, ux = P[b * 3] - P[a * 3], uz = P[b * 3 + 2] - P[a * 3 + 2], m = max(1, ceil(hypot(ux, uz) / max(.04, r * .1))); for (let i = 0; i < m; i++) { const X = P[a * 3] + ux * i / m, Z = P[a * 3 + 2] + uz * i / m; if (hypot(X - x, Z - z) <= tot) punt(X, Z); } } } }
  for (const q of pol) if (q > 0) raak++; if (raak < NH * .12) return null; // te weinig van gezien: dan blijft het een paal
  const uit = new Float32Array(NH); for (let i = 0; i < NH; i++) { if (pol[i] > 0) { uit[i] = pol[i]; continue; } let a = 1, b = 1; while (pol[(i + NH - a) % NH] <= 0) a++; while (pol[(i + b) % NH] <= 0) b++; uit[i] = a + b > NH / 4 ? r : (pol[(i + NH - a) % NH] * b + pol[(i + b) % NH] * a) / (a + b); }
  // punten op de omtrek, en de driehoeken erbij om op te kunnen staan
  const px = new Float32Array(NH), pz = new Float32Array(NH); let R = 0; for (let i = 0; i < NH; i++) { const a = (i + .5) * st; px[i] = x + sin(a) * uit[i]; pz[i] = z + cos(a) * uit[i]; R = max(R, uit[i]); } const n = D.length / 9, d = new Float32Array(D), k = new Float32Array(n * 7); let top = -1e9; for (let i = 0; i < n; i++) { kader(d, k, i); top = max(top, k[i * 7 + 3]); }
  return {x, z, R, pol: uit, px, pz, d, k, n, top}; }

// ---- wat er vlak om je heen staat
function staat(s) { return s.wd ??= {c: new WeakMap, vorm: new Map, l: [], taken: new Map, dt: 0, t: 0, x: 1e9, z: 0, vx: 1e9, vz: 0, hv: 0, kant: 0, kt: 0, tel: 0, werk: 0}; }
function dichtbij(s, dt) { const W = staat(s); W.t -= dt; W.dt -= dt; W.kt -= dt; W.tel = 0; if (W.t < 0 || W.blok !== s.blok || W.bn !== s.blok.length || hypot(s.x - W.x, s.z - W.z) > 1.2) { const ver = W.blok !== s.blok || W.bn !== s.blok.length || hypot(s.x - W.vx, s.z - W.vz) > 5 || (W.vt = (W.vt || 0) - 1) < 0; if (ver) { W.vx = s.x; W.vz = s.z; W.vt = 6; } W.t = .4; W.x = s.x; W.z = s.z; W.blok = s.blok; W.bn = s.blok.length; lijst(s, W, ver ? VER : 6); }
  werk(s, W); for (const f of W.l) if (f.v) meng(s, f); return W; }
// een vast stukje werk per beeld: hooguit BUDGET driehoeken en ruim onder een milliseconde
function werk(s, W) { W.werk = 0; if (!W.taken.size) return; const t0 = performance.now(); let k = null, e = null; while (W.werk < BUDGET) {
  // elk beeld opnieuw de dichtstbijzijnde: een groot ding ver weg houdt niets op, het gaat later verder waar het was
  if (!e) { let b = 1e9; k = null; for (const [q, f] of W.taken) { const d = hypot(f.x - s.x, f.z - s.z) - f.r + (f.b?.meet ? 4 : 0) /* eerst elke vorm één keer, dan pas de extra hoogtes */; if (d > VER * 2) { W.taken.delete(q); if (W.vorm.get(q)?.wacht) W.vorm.delete(q); } else if (d < b) { b = d; k = q; e = f; } } if (!e) return; e.G ??= e.maak(); }
  let q; try { q = e.G.next(); } catch { q = {done: true}; /* dan blijft het een paal */ } if (q.done) { W.taken.delete(k); const v = W.vorm.get(e.b); if (v) v.wacht = 0; if (hypot(e.x - s.x, e.z - s.z) < e.r + 7) W.t = min(W.t, 0); W.werk += 16; e = null; } else W.werk += q.value; if (performance.now() - t0 > .8) return; } }
const NIETS = {x: 0, z: 0, R: -9, bol: 0, n: 0}; // de poot van een boog: de boog zelf doet al mee
// is alles binnen r meter opgemeten?
const klaar = (s, r = 6) => { const W = s.wd; if (!W) return false; for (const e of W.taken.values()) if (hypot(e.x - s.x, e.z - s.z) - e.r < r) return false; return true; };
// op welke hoogte je bij deze vorm staat, of straal komt te staan
const sta = (s, v) => { const dx = s.x - v.x, dz = s.z - v.z, e = hypot(dx, dz), h = (v.r + .3) / (e || 1); return e > v.r + 1 ? s.H(v.x + dx * h, v.z + dz * h) : s.y; }, trede = (v, y) => max(-DIEP, min(DIEP, (y - v.y0) / LAAG));
const SI = Float32Array.from({length: NH}, (_, i) => sin((i + .5) * 2 * PI / NH)), CO = Float32Array.from({length: NH}, (_, i) => cos((i + .5) * 2 * PI / NH));
// de omtrek precies op jouw hoogte: tussen de twee dichtstbijzijnde lagen in
function meng(s, m) { const v = m.v; if (hypot(s.x - v.x, s.z - v.z) > m.R + 3) return; const q = trede(v, sta(s, v)), L = v.lagen, zoek = k => { for (let i = 0; i <= DIEP * 2 + 1; i++) { const f = L.get(k + i) || L.get(k - i); if (f) return f; } }, a = floor(q), A = zoek(a), B = zoek(a + 1), u = q - a; if (m.af && A === m.A && B === m.B && abs(q - m.q) < .04) return; const st = m.A && hypot(s.x - v.x, s.z - v.z) < m.R + .8 ? .04 : 99; /* sta je ertegenaan, dan schuift de wand rustig mee en krijg je geen duw */ m.q = q; m.A = A; m.B = B; m.R = 0; m.af = 1;
  for (let i = 0; i < NH; i++) { const wil = A.pol[i] + (B.pol[i] - A.pol[i]) * u, d = wil - m.pol[i]; if (abs(d) > st) m.af = 0; m.pol[i] += max(-st, min(st, d)); m.px[i] = v.x + SI[i] * m.pol[i]; m.pz[i] = v.z + CO[i] * m.pol[i]; m.R = max(m.R, m.pol[i]); } const C = u < .5 ? A : B; if (m.d !== C.d) { m.d = C.d; m.k = C.k; m.n = C.n; m.ix = null; } m.top = max(A.top, B.top); }
function lijst(s, W, ver) { const l = W.l; l.length = 0; const goed = wereld(s) && T && !!s.S, M = goed ? rooster(s) : null, had = new Set;
  const paal = (x, z, r, y) => ({x, z, R: r, r, y}), taak = (k, b, x, z, r, maak) => { if (!W.taken.has(k)) W.taken.set(k, {b, x, z, r, maak}); };
  // een omtrek geldt voor de hoogte waar jij staat. Loopt de grond scheef, dan komen er lagen bij; ertussen gaat de vorm vloeiend over (zie meng)
  const laag = v => { const f = v?.f; if (!f?.pol || !v.meet) return f; const L = v.lagen ??= new Map([[0, f]]), vraag = y => { const q = trede(v, y); for (const k of [floor(q + .2), ceil(q - .2)]) if (!L.has(k)) taak(v.sl + k, v, v.x, v.z, v.r, function* () { const u = yield* omtrek(v.x, v.z, v.r, v.y0 + k * LAAG, v.meet, v.tot); if (u && v.dicht) for (let i = 0; i < NH; i++) if (f.pol[i] > u.pol[i]) { u.pol[i] = f.pol[i]; u.px[i] = f.px[i]; u.pz[i] = f.pz[i]; u.R = max(u.R, f.R); } L.set(k, u || f); }); };
    if (hypot(s.x - v.x, s.z - v.z) < v.r + VER + 6) { vraag(sta(s, v));
    // en alvast de hoogtes die rondom de voet voorkomen, zodat er niets nieuws nodig is terwijl je eromheen loopt
    if (!v.voet) { v.voet = 1; for (let i = 0; i < 12; i++) { const a = i * PI / 6, h = v.r + .3; vraag(s.H(v.x + sin(a) * h, v.z + cos(a) * h)); } } }
    return v.m ??= {...f, v, pol: f.pol.slice(), px: f.px.slice(), pz: f.pz.slice(), ix: null, q: 99, A: null, B: null}; };
  const meet = function* (v, x, z, r, y, q, tot) { v.f = yield* omtrek(x, z, r, y, q, tot); Object.assign(v, {x, z, r, y0: y, meet: q, tot, sl: 'laag' + (W.nr = (W.nr || 0) + 1) + ':'}); };
  for (const b of s.tun ? [] : s.blok) { const [x, z, r] = b, rand = max(abs(x - s.x), abs(z - s.z)) - r; if (rand > ver) continue; const hier = rand <= 6; if (!hier && !goed) continue; let f = null; const klein = r < 1 && !b[3];
    if (goed) { let v = W.vorm.get(b); if (hier && v && (v.bx !== x || v.bz !== z || v.br !== r || v.M && v.M.some((e, i) => abs(e - v.mw.elements[i]) > .01))) { W.vorm.delete(b); W.taken.delete(b); if ((b.weer = (b.weer || 0) + 1) > 2) W.vorm.set(b, v = {bx: x, bz: z, br: r, f: null}); else v = null; } // het ding beweegt
      if (!v) { let i_ = null; om(M, x, z, .1, e => { if (!e[0].weg && hypot(e[0].x - x, e[0].z - z) < .06) i_ = e; }); v = {bx: x, bz: z, br: r, f: null, nog: 3, t: s.t + 1500}; W.vorm.set(b, v);
        if (i_ && !b[3] && r > .3 && !/hoodoo/.test(i_[2])) { const e = v.i = i_[0]; if (e.wand) v.f = e.wand; else { v.wacht = 1; taak(b, b, x, z, r, function* () { v.f = e.wand ??= yield* echt(i_[1].lod[0][0], e.m); }); } } else if (r >= .2) { v.ii = i_; v.wacht = 1; taak(b, b, x, z, r, () => opmeten(b, v)); } }
      else if (!v.f && !v.i && !v.wacht && v.nog > 0 && s.t > v.t) { v.t = s.t + 1500; v.nog--; v.wacht = 1; taak(b, b, x, z, r, () => opmeten(b, v)); } /* was er toen nog niet te zien: later nog eens kijken */
      if (v.i) had.add(v.i); f = laag(v); } if (hier) l.push(f || (klein ? {x, z, R: r * 1.15, bol: r} : paal(x, z, r, b[4]))); }
  if (goed) om(M, s.x, s.z, max(ver, 12), e => { const i = e[0]; if (!/^rots$|boog|ribben/.test(e[2]) || i.weg || i.r < .16 || had.has(i)) return; const d = hypot(i.x - s.x, i.z - s.z); if (d > max(ver, i.r * 1.4 + 3.5)) return; if (!i.wand) taak(i, i, i.x, i.z, i.r, function* () { i.wand ??= yield* echt(e[1].lod[0][0], i.m); }); else if (d < i.r * 1.4 + 3.5) l.push(i.wand); });
  // de lander en gesloten plaatsen: daar kom je nooit onder of in, ook niet als er alleen iets op hoofdhoogte zit
  const los = (sl, x, z, r, g, tot) => { let v = W.vorm.get(sl); l.push(laag(v) || paal(x, z, r)); if (goed && !v && g && abs(g.position.y - s.H(x, z)) < 2 && hypot(x - s.x, z - s.z) < r + VER) { W.vorm.set(sl, v = {f: null, wacht: 1, dicht: 1}); taak(sl, sl, x, z, r, function* () { const q = []; g.updateWorldMatrix(true, true); const S = []; g.traverse(o => S.push(o)); for (const o of S) yield* mesh(o, q, W.c); yield* meet(v, x, z, r, s.H(x, z), q.map(e => [e.g, e.M]), tot); }); } };
  if (!s.tun) los('lander', 0, 0, 2.9, s.la, 2.9); for (const q of s.dk) if (!q.weg && hypot(q.x - s.x, q.z - s.z) < VER + 6 && (q.s === 'plaats' && !q.q.open || q.s === 'keus' && q.q.v === 'kei')) los(q, q.x, q.z, q.straal_ || 2.1, q.g, (q.straal_ || 2.1) + .05);
  function* opmeten(b, v) { const [x, z, r] = b, y = s.H(x, z), i = v.ii; if (i) { yield* meet(v, x, z, r, y, [[i[1].lod[0][0], i[0].m]], b[3] ? r * 1.2 + .1 : r * 2.2 + 1 /* een zuil is van onderen veel breder dan zijn paal */); return; }
    const D = yield* dingen(s, v.nog < 3); yield ceil(D.length / 8); const een = !b[3] && D.find(e => !e.o.isInstancedMesh && e.r < r * 2.2 && hypot(e.M.elements[12] - x, e.M.elements[14] - z) < .06 && e.g.attributes.position.count < 9000); if (een) { v.mw = een.M; v.M = [...een.M.elements]; v.f = yield* echt(een.g, een.M); return; }
    const tot = min(r * 1.3 + .35, r + .35), q = D.filter(e => !(e.los && hypot(e.x - x, e.z - z) > r * .6 + .3) && hypot(e.x - x, e.z - z) < e.r + tot && e.y - e.r < y + HOOG && e.y + e.r > y + .3); let boog = 0; om(M, x, z, 14, e => { if (!e[0].weg && /boog|ribben/.test(e[2]) && hypot(e[0].x - x, e[0].z - z) < e[0].r + r) boog = 1; }); if (!q.length) { if (boog) v.f = NIETS; return; } const w = q.find(e => e.o && !e.o.isInstancedMesh); yield* meet(v, x, z, r, y, q.map(e => [e.g, e.M]), tot); if (w && v.f) { v.mw = w.M; v.M = [...w.M.elements]; } } }

// ---- raken: het diepste punt waar het lijf (straal R, vanaf STAP boven je voeten) een vorm raakt. Zet C = [diepte, nx, nz]
const C = [0, 0, 0]; const raak = (d, dx, dz, R) => { if (R - d <= C[0]) return; const l = hypot(dx, dz); if (l < 1e-6) return; C[0] = R - d; C[1] = dx / l; C[2] = dz / l; };
function lijn(x, z, ax, az, bx, bz) { const ux = bx - ax, uz = bz - az, l = ux * ux + uz * uz, k = l < 1e-9 ? 0 : max(0, min(1, ((x - ax) * ux + (z - az) * uz) / l)); N[0] = x - ax - ux * k; N[1] = z - az - uz * k; return hypot(N[0], N[1]); } const N = [0, 0];
// welke driehoeken van een vorm vlak bij (x, z) liggen. Geldt tot je 40 cm verder bent
function nabij(f, x, z, W) { if (f.ix && hypot(x - f.cx, z - f.cz) < .4) return f.m; const {k, n} = f, X = f.ix ??= new Uint16Array(n), r = 1.05; let m = 0; for (let i = 0; i < n; i++) { const q = i * 7; if (k[q] < x + r && k[q + 1] > x - r && k[q + 4] < z + r && k[q + 5] > z - r) X[m++] = i; } f.cx = x; f.cz = z; W.tel += n; return f.m = m; }
let CF = null; function diepst(s, W, x, y, z, R) { C[0] = 0; CF = null; let vorig = 0, vor = null; const y0 = y + STAP, y1 = y + HOOG;
  for (const f of W.l) { if (C[0] > vorig) { vorig = C[0]; CF = vor; } vor = f; const dx = x - f.x, dz = z - f.z, e = hypot(dx, dz); if (e > f.R + R || f.bol) continue;
    if (f.pol) { if (y0 > f.top) continue; const a = floor(((atan2(dx, dz) / (2 * PI) * NH) - .5 + NH * 2) % NH), b = (a + 1) % NH, cr = (f.px[b] - f.px[a]) * (z - f.pz[a]) - (f.pz[b] - f.pz[a]) * (x - f.px[a]); let m = 1e9, nx = 0, nz = 0; for (let i = -7; i <= 7; i++) { const j = (a + i + NH) % NH, k = (j + 1) % NH, q = lijn(x, z, f.px[j], f.pz[j], f.px[k], f.pz[k]); if (q < m) { m = q; nx = N[0]; nz = N[1]; } } const md = (f.px[b] - f.px[a]) * (f.z - f.pz[a]) - (f.pz[b] - f.pz[a]) * (f.x - f.px[a]); if (cr * md > 0) raak(-m, m > .01 ? -nx : dx, m > .01 ? -nz : dz, R); else raak(m, nx, nz, R); }
    else if (f.d) { if (y0 > f.top) continue; const {d, k} = f, n = nabij(f, x, z, W), X = f.ix; W.tel += n; for (let u = 0; u < n; u++) { const i = X[u], q = i * 7; if (k[q] > x + R || k[q + 1] < x - R || k[q + 4] > z + R || k[q + 5] < z - R || k[q + 2] > y1 || k[q + 3] < y0) continue; const m = plak(d, i * 9, y0, y1); if (!m) continue; let b = 1e9, nx = 0, nz = 0, in_ = 0, uit = 0; for (let a = 0; a < m; a++) { const c = (a + 1) % m, w = lijn(x, z, P[a * 3], P[a * 3 + 2], P[c * 3], P[c * 3 + 2]); if (w < b) { b = w; nx = N[0]; nz = N[1]; } const t = (P[c * 3] - P[a * 3]) * (z - P[a * 3 + 2]) - (P[c * 3 + 2] - P[a * 3 + 2]) * (x - P[a * 3]); if (t > 1e-7) in_++; else if (t < -1e-7) uit++; } if (m > 2 && (in_ > 0) !== (uit > 0) && in_ + uit >= 3) raak(0, dx, dz, R); else raak(b, nx, nz, R); }
      // midden in de steen (neergezet, of ertussen gekomen): naar buiten
      if (e < f.R * .8 && C[0] < R && binnen(f, x, y + 1, z)) raak(-.05, dx || .01, dz, R); }
    else if (!(f.y && y > f.y)) raak(e - f.r - (f.r < 2.9 ? .225 - LIJF : -LIJF), dx || .01, dz, R); }
  if (C[0] > vorig) { vorig = C[0]; CF = vor; } const mu = s.tun ? null : s.muren; if (mu) for (const [ax, az, bx, bz, h, top] of mu) { if (top != null && y0 > top) continue; const e = lijn(x, z, ax, az, bx, bz); if (e < h + R) { if (e < 1e-4) raak(-h, bz - az, ax - bx, R); else raak(e - h, N[0], N[1], R); } } if (C[0] > vorig) CF = null; return C[0]; }
function hoogte(d, o, x, z) { const ax = d[o], az = d[o + 2], ux = d[o + 3] - ax, uz = d[o + 5] - az, vx = d[o + 6] - ax, vz = d[o + 8] - az, D = ux * vz - vx * uz; if (abs(D) < 1e-8) return null; const px = x - ax, pz = z - az, u = (px * vz - vx * pz) / D, v = (ux * pz - px * uz) / D; return u < 0 || v < 0 || u + v > 1 ? null : d[o + 1] + u * (d[o + 4] - d[o + 1]) + v * (d[o + 7] - d[o + 1]); }
function binnen(f, x, y, z) { let k = 0; for (let i = 0; i < f.n; i++) { const q = i * 7, b = f.k; if (b[q + 3] < y || b[q] > x || b[q + 1] < x || b[q + 4] > z || b[q + 5] < z) continue; const h = hoogte(f.d, i * 9, x, z); if (h != null && h > y) k++; } return k & 1; }

// duw het lijf overal uit en haal alleen de vaart tegen de wand in weg: zo glijd je erlangs, bijna even hard. px, pz: waar je dit stapje begon
function duw(s, R, px, pz, y, dt = 0) { const W = s.wd; let n = 0, ax = 0, az = 0, bx = 0, bz = 0, f = null; const v0 = hypot(s.wx, s.wz); for (let k = 0; k < 8; k++) { if (diepst(s, W, s.x, y, s.z, R) < .0004) break; const diep = C[0] > .16, uit = diep ? .04 : C[0], nx = C[1], nz = C[2]; f = CF; s.x += nx * uit; s.z += nz * uit; const in_ = s.wx * nx + s.wz * nz; if (in_ < 0) { s.wx -= in_ * nx; s.wz -= in_ * nz; if (n && s.wx * ax + s.wz * az < -.001) s.wx = s.wz = 0; } if (n && nx * ax + nz * az < .97) { bx = ax; bz = az; } ax = nx; az = nz; n++; if (diep) return true; /* er middenin gezet: je wordt er rustig uit geschoven */ }
  if (!n) return false; if (dt > 0 && W.hv > .5 && s.op) langs(s, W, ax, az, bx, bz, f, dt); else { const v = hypot(s.wx, s.wz); if (v > .3 && v0 > v) { const k = min(1, v / v0 * 2) * v0 / v; s.wx *= k; s.wz *= k; } }
  // past het nergens (een te nauwe kier): dan terug naar waar je vandaan kwam, als dat beter is
  if (px != null) { const nu = diepst(s, W, s.x, y, s.z, R); if (nu > .03 && diepst(s, W, px, y, pz, R) < nu) { s.x = px; s.z = pz; s.wx *= .3; s.wz *= .3; } } return true; }
// Je voet is rond: loop je schuin of naast het midden tegen een rots, dan loop je er met bijna volle vaart omheen, ook als het vlak zelf recht voor je staat. Recht op het midden af sta je stil.
// a: de wand die je het laatst raakte, b: een andere wand in dezelfde stap (een hoek), f: de vorm. W.kant onthoudt welke kant je op ging, zodat je nooit heen en weer schuift
function langs(s, W, ax, az, bx, bz, f, dt) { const {hx, hz, hv} = W; let opzij = 0, kc = 0; if (f && f.R < 9) { const c = (f.x - s.x) * hz - (f.z - s.z) * hx; opzij = min(1, max(0, abs(c) / (hypot(f.x - s.x, f.z - s.z) + .2) - .14) / .2); kc = c > 0 ? -1 : 1; } // c > 0: het midden ligt rechts van je lijn (hz, -hx)
  const keus = (nx, nz, k) => { const tx = -nz * k, tz = nx * k; return {tx, tz, st: hx * tx + hz * tz}; }, st0 = -hx * az + hz * ax, oud = W.kt > 0 ? W.kant : 0, hol = !!(bx || bz); let k = abs(st0) > (opzij > .5 ? hol ? 2 : .6 : .15) || !opzij ? (st0 < 0 ? -1 : 1) : 0;
  if (!k) { const q = keus(ax, az, 1); k = (q.tx * hz - q.tz * hx) * kc > 0 ? 1 : -1; }
  // van kant wisselen mag, maar zolang je de rots blijft raken hooguit twee keer: anders schuif je heen en weer in een holte
  if (!oud) W.wissel = 0; const mag = !oud || W.wissel < 2 && hypot(s.x - W.kx, s.z - W.kz) > .5; if (oud && k !== oud && (oud * st0 > -.3 && !(hol && opzij > .5) || !mag)) k = oud;
  const goed = (q, nx, nz, min_) => q.tx * nx + q.tz * nz > -.05 && q.st > min_, zoek = (k, min_) => { let q = keus(ax, az, k); if (!bx && !bz || goed(q, bx, bz, min_)) return q; q = keus(bx, bz, k); return goed(q, ax, az, min_) ? q : null; };
  W.kt = .5; let q = zoek(k, opzij > .3 ? -.95 : -.3); /* uit een inham mag je even terug, als je er toch omheen wilde */ if (!q && mag && (q = zoek(-k, -.3))) k = -k; if (oud !== k) { if (oud) W.wissel++; W.kx = s.x; W.kz = s.z; } W.kant = k; if (!oud) W.inh = 0;
  // kom je na het teruglopen steeds weer in dezelfde inham uit, dan blijf je daar staan
  if (q && q.st < -.3) { if (!W.inh || W.inh < 0) { if (W.inh < 0 && hypot(s.x - W.ix, s.z - W.iz) < .3) W.keer++; else W.keer = 0; W.inh = 1; W.ix = s.x; W.iz = s.z; } if (W.keer > 2) q = null; } else if (q && W.inh > 0) W.inh = -1; if (!q) { s.wx = s.wz = 0; return; }
  const v = s.wx * q.tx + s.wz * q.tz, g = hv * min(.95, max(q.st * 1.35, opzij * .92)); if (g <= 0) { s.wx = s.wz = 0; return; } if (s.hg > 1.5 && q.tx * s.hx + q.tz * s.hz > 0) return; const u = max(0, v + max(0, g - v) * min(1, dt * 40)); s.wx = q.tx * u; s.wz = q.tz * u; }
// hoe hoog je staat: de grond, of de steen onder je voeten als die niet hoger is dan een stap
const RING = [[0, 0, .45], [.16, 0, .75], [-.16, 0, .75], [0, .16, .75], [0, -.16, .75]];
function op(s, x, z, y, g) { let h = g; const tot = y + STAP, W = s.wd; for (const f of W.l) { const e = hypot(x - f.x, z - f.z); if (e > f.R + .16) continue; if (f.bol) { const r = f.R; if (e < r) h = max(h, g + sqrt(1 - e * e / (r * r)) * f.bol * .72); continue; } if (!f.d) continue; const {d, k} = f, m = nabij(f, x, z, W), X = f.ix; W.tel += m; for (let u = 0; u < m; u++) { const i = X[u], q = i * 7; if (k[q + 6] < .45 || k[q + 3] < h || k[q + 2] > tot || k[q] > x + .16 || k[q + 1] < x - .16 || k[q + 4] > z + .16 || k[q + 5] < z - .16) continue; for (const [a, b, st] of RING) { if (k[q + 6] < st) continue; const u = hoogte(d, i * 9, x + a, z + b); if (u != null && u > h && u <= tot) h = u; } } }
  if (s.muren && !s.tun) for (const [ax, az, bx, bz, m, top] of s.muren) if (top != null && top <= tot && top > h && lijn(x, z, ax, az, bx, bz) < m + .1) h = top; return h; }
// past je lijf hier op deze hoogte? Anders stap je er niet op
const past = (s, x, z, y) => diepst(s, s.wd, x, y, z, LIJF) < .12;
const vrij = (s, x, z, R = LIJF) => diepst(s, dichtbij(s, 0), x, s.y, z, R) < .02;

// een rechte wand alleen: geeft [dx, dz] om uit alle wanden te komen, of null. Ook voor jagers
function muur(s, x, z, r) { const l = s.muren; if (!l || s.tun) return null; let X = x, Z = z, n = 0; for (let k = 0; k < 4; k++) { let b = 1e-4, nx = 0, nz = 0; for (const [ax, az, bx, bz, h] of l) { const e = lijn(X, Z, ax, az, bx, bz), m = h + r - e; if (m <= b) continue; b = m; if (e < 1e-4) { const u = hypot(bx - ax, bz - az) || 1; nx = (bz - az) / u; nz = (ax - bx) / u; } else { nx = N[0] / e; nz = N[1] / e; } } if (b <= 1e-4) break; n++; X += nx * b; Z += nz * b; } return n ? [X - x, Z - z] : null; }
// loop je op een smalle opening tussen twee wanden af, dan stuurt dit je zacht naar het midden
function help(s, dt) { const l = s.muren, v = hypot(s.wx, s.wz); if (!l || s.tun || v < .8) return; const X = s.wx / v, Z = s.wz / v; let best = 1e9, bu = 0, bw = 0, be = 0;
  for (const t of [.1, .7, 1.4]) { const x = s.x + X * t, z = s.z + Z * t, bij = []; for (const m of l) { const e = lijn(x, z, m[0], m[1], m[2], m[3]); if (e < 2.2 + m[4]) bij.push([x - N[0] * (1 - m[4] / max(e, m[4])), z - N[1] * (1 - m[4] / max(e, m[4])), m]); }
    for (let i = 0; i < bij.length; i++) for (let j = 0; j < i; j++) { const a = bij[i], b = bij[j]; let ux = b[0] - a[0], uz = b[1] - a[1]; const w = hypot(ux, uz); if (w < LIJF * 2 || w > 1.9) continue; ux /= w; uz /= w; if (abs(X * ux + Z * uz) > .7) continue; const e = ((a[0] + b[0]) / 2 - x) * ux + ((a[1] + b[1]) / 2 - z) * uz; if (abs(e) > w / 2 + .4 || abs(e) + t * .2 > best) continue; best = abs(e) + t * .2; bu = ux; bw = uz; be = e; } if (best < 1e9) break; }
  if (best > 1e8) return; const c = s.wx * bu + s.wz * bw, wil = max(-.6 * v, min(.6 * v, be * 6)), f = min(1, dt * 14); s.wx += bu * (wil - c) * f; s.wz += bw * (wil - c) * f; }
return {dichtbij, duw, op, past, vrij, muur, help, klaar, BUDGET, LIJF, STAP, WAGEN, zetT: q => { T = q; V = new T.Vector3; }};
})();
