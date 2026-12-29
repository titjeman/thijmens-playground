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
const vrij = (s, x, z, ik, H) => { for (let i = 0; i < n; i++) if (raakt(L[i], x, s.y, z, ik)) return false; for (const [a, b, r] of H) if (hypot(a - x, b - z) < r + (r < 2.9 ? .22 : 0)) return false; return true; };
// na elke stap: uit elk lijf duwen, ook als het lijf zelf bewoog. hind: alles wat vaststaat (rotsen, lander)
function duw(s, dt, hind) {
  if (!T) return; bx ??= new T.Box3; verzamel(s); s.duwT = max(0, (s.duwT || 0) - dt); if (!n || s.schrik || s.hk) return; const ik = s.rijdt ? 1 : IK; let ooit = false;
  for (let k = 0; k < 3; k++) { let raak = false; for (let i = 0; i < n; i++) { const q = L[i]; if (!raakt(q, s.x, s.y, s.z, ik)) continue; raak = ooit = true; let dx = s.x - q[0], dz = s.z - q[1], d = hypot(dx, dz); if (d < .01) { dx = sin(s.draai + 1.57); dz = cos(s.draai + 1.57); d = 1; } const uit = min(q[2] + ik - hypot(s.x - q[0], s.z - q[1]) + .005, q[5] ? 1.2 : .7), nx = dx / d, nz = dz / d; s.x += nx * uit; s.z += nz * uit; const in_ = s.wx * nx + s.wz * nz; if (in_ < 0) { s.wx -= in_ * nx; s.wz -= in_ * nz; } if (q[5]) { s.wx += nx * 2.2; s.wz += nz * 2.2; if (!s.duwT) { s.duwT = .8; navigator.vibrate?.(20); } }
      // een klein dier geeft ook wat mee en kijkt op
      const a = q[6]; if (a?.g?.anim && !a.duwT) { a.duwT = 1; setTimeout(() => { a.duwT = 0; }, 1500); a.blij = max(a.blij || 0, .35); a.kn = .1; } }
    if (!raak) break; }
  if (!ooit) return; const H = hind(); if (vrij(s, s.x, s.z, ik - .03, H)) return;
  // klem tussen een lijf en een rots: naar de dichtstbijzijnde vrije plek
  for (let r = .3; r < 7; r += .35) for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * PI, x = s.x + sin(a) * r, z = s.z + cos(a) * r; if (vrij(s, x, z, ik, H)) { const f = min(1, max(.25, dt * 14) / r * 1.2); s.x += (x - s.x) * f; s.z += (z - s.z) * f; return; } }
}
// zit hier een lijf in de weg van de camera?
const cam = (x, y, z) => { for (let i = 0; i < n; i++) { const q = L[i]; if (q[2] > .3 && y > q[3] - .3 && y < q[4] + .4 && hypot(x - q[0], z - q[1]) < q[2] + .4) return true; } return false; };
// grote jagers lopen om grote rotsen, de lander en de boorplek heen in plaats van erdoor. Kleine stenen stappen ze overheen
function omheen(s, j, q) { const R = q.gang === 'zweef' ? 0 : q.onder ? q.sc * .42 : min(4, (q.r1 || 2) * .6); if (!R) return; for (const [x, z, r] of s.blok) { if (r < (q.onder ? 2.2 : 1.3)) continue; const dx = j.x - x, dz = j.z - z, l = hypot(dx, dz), m = r + R; if (l < m && l > .01) { const p = min(m - l, .5); j.x += dx / l * p; j.z += dz / l * p; const w = atan2(dx, dz) - j.h, a = atan2(sin(w), cos(w)); j.x += cos(j.h) * (a > 0 ? 1 : -1) * j.v * .012; j.z -= sin(j.h) * (a > 0 ? 1 : -1) * j.v * .012; } } }
// sta je bij een vriendelijk dier? Dan houden waarschuwingen even hun mond
const bijDier = s => { const G = s.steltG; if (G && G.st !== 'loopt' && G.L.some(q => hypot(q.x - s.x, q.z - s.z) < 40)) return true; return !!s.dieren?.l?.some(a => hypot(a.x - s.x, a.z - s.z) < 8); };
return {duw, cam, omheen, bijDier, verzamel, zetT: q => { T = q; }, get L() { return L.slice(0, n); }};
})();
// Zicht: hoe ver de camera achter je kan staan zonder dat er een wand, klif of rots tussen zit. De proef gaat langs de getekende driehoeken zelf (rotsen, gebouwen, kristallen),
// langs de hoogte van de grond, en in een grot of tunnel langs de vorm van de wand. Dieren en jagers lopen via Botsen.cam. Kleine stenen tellen niet: daar kijk je overheen.
const Zicht = (() => {
const {sin, cos, PI, min, max, hypot, abs, floor} = Math, KLEIN_ = .8, BEREIK = 13; let T = null, M = null, V = null;
// driehoeken van een vorm, één keer uitgeschreven: [ax ay az, b - a, c - a]
const soep = new WeakMap; function drie(g) { let q = soep.get(g); if (q) return q; const p = g.attributes.position, I = g.index, n = I ? I.count : p.count; q = new Float32Array(floor(n / 3) * 9); for (let i = 0, o = 0; i + 2 < n; i += 3, o += 9) { const a = I ? I.getX(i) : i, b = I ? I.getX(i + 1) : i + 1, c = I ? I.getX(i + 2) : i + 2, x = p.getX(a), y = p.getY(a), z = p.getZ(a); q[o] = x; q[o + 1] = y; q[o + 2] = z; q[o + 3] = p.getX(b) - x; q[o + 4] = p.getY(b) - y; q[o + 5] = p.getZ(b) - z; q[o + 6] = p.getX(c) - x; q[o + 7] = p.getY(c) - y; q[o + 8] = p.getZ(c) - z; } soep.set(g, q); return q; }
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
return {camera, vrij, ziet, lijst, zetT: q => { T = q; V = new T.Vector3; }};
})();
