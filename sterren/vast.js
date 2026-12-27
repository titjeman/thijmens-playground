// Vaste dingen op een rijke wereld: je loopt nergens doorheen. De botsvorm komt uit de getekende vorm zelf: elk ding wordt op een paar hoogtes doorgesneden,
// en van elke plak blijft de buitenlijn over. V.bij(vorm, lijst) neemt dezelfde lijst als R.strooi. s.grens(x0, z0) (stappen.js) roept V.stap aan.
const Vast = (() => {
const {min, max, floor, abs, sin, cos, hypot, atan2, PI} = Math, IK = .3, LANG = 1.7, STAP_ = .3;
let T = null; const zetT = q => { T = q; };
// buitenlijn van een wolk punten, als randen [nx, nz, afstand]
function lijn(p) { p.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const k = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), h = []; for (const l of [p, [...p].reverse()]) { const s = h.length; for (const q of l) { while (h.length >= s + 2 && k(h[h.length - 2], h[h.length - 1], q) <= 1e-4) h.pop(); h.push(q); } h.pop(); } if (h.length < 3) return null; const r = []; for (let i = 0; i < h.length; i++) { const a = h[i], b = h[(i + 1) % h.length], dx = b[0] - a[0], dz = b[1] - a[1], l = hypot(dx, dz); if (l < .02) continue; const nx = dz / l, nz = -dx / l; r.push(nx, nz, nx * a[0] + nz * a[1]); } return r.length > 6 ? r : null; }
const buiten = (e, x, z) => { let m = -9e9, i0 = 0; const r = e.r; for (let i = 0; i < r.length; i += 3) { const d = r[i] * x + r[i + 1] * z - r[i + 2]; if (d > m) { m = d; i0 = i; } } return [m, r[i0], r[i0 + 1]]; };
function maak(vloer) {
  const vak = new Map, sl = (i, j) => i * 4096 + j, V = {n: 0, alle: []};
  const zet = e => { V.alle.push(e); for (let i = floor((e.x0 - .4) / 2); i <= floor((e.x1 + .4) / 2); i++) for (let j = floor((e.z0 - .4) / 2); j <= floor((e.z1 + .4) / 2); j++) { const k = sl(i, j), l = vak.get(k); l ? l.push(e) : vak.set(k, [e]); } return e; };
  V.weg = l => { for (const e of l) e.uit = 1; };
  // plat: je kunt erop staan als de bovenkant breed genoeg is. tot: hoe hoog boven de vloer nog telt
  V.bij = (geo, lijst, {plat = 1, tot = 4} = {}) => { const p = geo.attributes.position, I = geo.index, n = I ? I.count : p.count, o = new T.Object3D, v = new T.Vector3, W = new Float32Array(p.count * 3), uit = [];
    for (const q of lijst) { const e = q.s ?? 1; o.position.set(q.x, q.y ?? vloer(q.x, q.z), q.z); o.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); o.scale.set(e, q.sy ?? e, e); o.updateMatrix(); if (q.m) o.matrix.copy(q.m); let y0 = 9e9, y1 = -9e9; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrix); W[i * 3] = v.x; W[i * 3 + 1] = v.y; W[i * 3 + 2] = v.z; y0 = min(y0, v.y); y1 = max(y1, v.y); }
      const f = vloer(q.x, q.z), lo = max(y0, f - 9), hi = min(y1, f + tot); if (hi - lo < .3) continue; const hs = []; for (let h = lo + .2; h < hi - .1; h += .32) hs.push(h); if (y1 <= hi + .01) hs.push(y1 - .1); let vorig = null;
      hs.forEach((h, k) => { const pt = []; for (const g of [max(h - .15, y0 + .02), min(h + .15, y1 - .02)]) for (let i = 0; i < n; i += 3) { for (let a = 0; a < 3; a++) { const A = (I ? I.getX(i + a) : i + a) * 3, B = (I ? I.getX(i + (a + 1) % 3) : i + (a + 1) % 3) * 3, da = W[A + 1] - g, db = W[B + 1] - g; if (da < 0 !== db < 0) { const u = da / (da - db); pt.push([W[A] + (W[B] - W[A]) * u, W[A + 2] + (W[B + 2] - W[A + 2]) * u]); } } } if (pt.length < 3) { vorig = null; return; }
        let x0 = 9e9, x1 = -9e9, z0 = 9e9, z1 = -9e9; for (const [x, z] of pt) { x0 = min(x0, x); x1 = max(x1, x); z0 = min(z0, z); z1 = max(z1, z); } if (max(x1 - x0, z1 - z0) < .12) { vorig = null; return; } const top = k === hs.length - 1 && y1 <= hi + .01, b1 = top ? y1 : h + .17, br = min(x1 - x0, z1 - z0) > .55 && plat;
        if (vorig && abs(vorig.x0 - x0) + abs(vorig.x1 - x1) + abs(vorig.z0 - z0) + abs(vorig.z1 - z1) < .12) { vorig.y1 = b1; if (top) vorig.plat = br; return; } const r = lijn(pt); if (!r) { vorig = null; return; } vorig = zet({x0, x1, z0, z1, y0: h - .17, y1: b1, r, plat: top && br}); uit.push(vorig); }); }
    return uit; };
  // alles in een groep dat vaststaat en groot genoeg is om tegenaan te lopen
  V.groep = l => { const b = new T.Box3, z = new T.Vector3; for (const g of l) g.updateWorldMatrix(true, true), g.traverse(o => { if (!o.isMesh || o.isInstancedMesh || !o.geometry?.attributes.position || !o.visible) return; const m = [].concat(o.material)[0]; if (m.isShaderMaterial || m.userData.zacht || m.depthWrite === false || m.transparent && m.opacity < .9) return; o.geometry.computeBoundingBox(); b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).getSize(z); if (z.y < .5 || max(z.x, z.z) < .3 || z.x > 14 || z.z > 14) return; V.bij(o.geometry, [{x: (b.min.x + b.max.x) / 2, z: (b.min.z + b.max.z) / 2, y: b.min.y, m: o.matrixWorld}]); }); };
  const bij = (x, z) => vak.get(sl(floor(x / 2), floor(z / 2)));
  // hoe diep een lijf op deze plek in iets steekt, met de kant waar het eruit moet
  V.raak = (x, z, y, ik = IK, y2 = y) => { let m = 0, u = null; const l = bij(x, z); if (l) for (const e of l) if (!e.uit && y2 + LANG > e.y0 && y + STAP_ < e.y1 && x > e.x0 - ik && x < e.x1 + ik && z > e.z0 - ik && z < e.z1 + ik) { const b = buiten(e, x, z), d = ik - b[0]; if (d > m) { m = d; u = b; } } return u && [m, u[1], u[2]]; };
  V.top = (x, z, y) => { let h = -9e9; const l = bij(x, z); if (l) for (const e of l) if (!e.uit && e.plat && e.y1 > h && y > e.y1 - .34 && buiten(e, x, z)[0] < .1) h = e.y1; return h; };
  // na elke stap. mag(x, z): mag je hier van de wereld zelf staan? Je eindigt altijd op een vrije plek, en je glijdt langs wat je raakt
  V.stap = (s, x0, z0, mag = () => true) => { const y = s.y, hoog = (x, z) => { const h = s.op ? s.H(x, z) : y; return h < y - .7 ? y : h; }; if (s.op && s.H(s.x, s.z) < y - .7) { s.op = false; s.vy = 0; s.sp = false; } // over een rand: je valt, je glijdt niet door de steen omlaag
    const vrij = (x, z) => { const h = hoog(x, z); return !V.raak(x, z, min(h, y), IK - .02, max(h, y)) && mag(x, z); }; if (vrij(s.x, s.z)) return; let x = s.x, z = s.z; for (let i = 0; i < 6; i++) { const h = hoog(x, z), q = V.raak(x, z, min(h, y), IK, max(h, y)); if (!q) break; x += q[1] * (q[0] + .004); z += q[2] * (q[0] + .004); } const klaar = () => { const nx = x - s.x, nz = z - s.z, l = hypot(nx, nz); if (l > 1e-4) { const i = (s.wx * nx + s.wz * nz) / l; if (i < 0) { s.wx -= i * nx / l; s.wz -= i * nz / l; } } s.x = x; s.z = z; };
    if (hypot(x - s.x, z - s.z) < .6 && vrij(x, z)) return klaar(); if (vrij(x0, z0)) { const dx = s.x - x0, dz = s.z - z0, l = hypot(dx, dz), a = atan2(dx, dz); for (const k of [.35, -.35, .7, -.7, 1.05, -1.05, 1.4, -1.4]) { const L = l * cos(k) + .002; x = x0 + sin(a + k) * L; z = z0 + cos(a + k) * L; if (vrij(x, z)) return klaar(); } x = x0; z = z0; s.wx *= .5; s.wz *= .5; s.x = x; s.z = z; return; }
    // je stond al ergens in (je viel erop, of het kwam omhoog): naar de dichtstbijzijnde vrije plek
    for (let r = .2; r < 6; r += .25) for (let i = 0; i < 16; i++) { x = x0 + sin(i * PI / 8) * r; z = z0 + cos(i * PI / 8) * r; if (vrij(x, z)) { const f = min(1, .22 / r); s.x = x0 + (x - x0) * f; s.z = z0 + (z - z0) * f; return; } } };
  return V; }
return {maak, zetT, IK};
})();
if (typeof window !== 'undefined') window.Vast = Vast;
