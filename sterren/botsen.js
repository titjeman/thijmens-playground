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
