// Botsen in de wolken: het reuzendier, de kwallen en het schooltje zijn vriendelijk en massief. Je schampt of stuitert af, je raakt nooit romp kwijt en je kunt er nooit doorheen.
// Het lijf wordt hier met dezelfde sommen beschreven als het model (reusmodel.js) en de golfslag (reuswereld.js). Tussen twee tellen kijken we het hele stuk na, dus ook op topsnelheid.
// Vlieg je dicht langs hem mee, dan trekt zijn zog je vooruit: vaart, gas en een oplopende toon.
const ReusBots = (() => {
const {sin, cos, PI, min, max, abs, hypot, atan2, sqrt, ceil, exp} = Math, L = 430, BR = {Jupiter: 1, Saturn: 1.25, Uranus: .8, Neptune: 1.1}, glad = (a, b, x) => { x = max(0, min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const lijf = u => 24 * sqrt(max(0, glad(-.02, .55, u) * (1 - glad(.8, 1, u) ** 2 * .96))) * (.5 + .5 * glad(0, .35, u)) + .6, vl = (u, br) => br * (118 * glad(.3, .62, u) * (1 - glad(.62, .9, u)) + 26 * glad(.02, .1, u) * (1 - glad(.1, .2, u)));
// hoe hij in de lucht hangt: reuswereld.js zet het model met dezelfde getallen neer
const stand = q => [q.dicht ? sin(q.t * .3) * .05 - .06 : 0, q.psi, sin(q.t * .4) * .08];
// wereld naar dier en terug (draaiing X, dan Y, dan Z, zoals three.js standaard doet)
const P = [0, 0, 0], W = [0, 0, 0];
function binnen(q, x, y, z, uit) { const [a, b, c] = stand(q), ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), cc = cos(c), sc = sin(c); x -= q.x; y -= q.y; z -= q.z; const y1 = y * ca + z * sa, z1 = -y * sa + z * ca, x2 = x * cb - z1 * sb, z2 = x * sb + z1 * cb; uit[0] = x2 * cc + y1 * sc; uit[1] = -x2 * sc + y1 * cc; uit[2] = z2; return uit; }
function buiten(q, p, uit) { const [a, b, c] = stand(q), ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), cc = cos(c), sc = sin(c), x1 = p[0] * cc - p[1] * sc, y1 = p[0] * sc + p[1] * cc, x2 = x1 * cb + p[2] * sb, z2 = -x1 * sb + p[2] * cb; uit[0] = q.x + x2; uit[1] = q.y + y1 * ca - z2 * sa; uit[2] = q.z + y1 * sa + z2 * ca; return uit; }
// onder- en bovenkant van zijn lijf op deze plek, met de halve maat van je toestel erbij. Naast hem: null
const ZIJ = 3.6, HOOG = 2.6, uitk = [0, 0];
function lijn(b, t, x, z) { const br = BR[b] || 1; const golfx = sin(t * .6 + z * .012) * max(0, -z) * .05; x = max(0, abs(x - golfx) - ZIJ); let u = z / L + .5; if (u < -.012 || u > 1.012) { if (u < -.4 || u > 1.012) return null; } let av = 0, r = 0, w = 0; for (let i = 0; i < 4; i++) { const k = max(0, min(1, u)); r = lijf(k); w = vl(k, br); if (x > r + w) { av = 1; } else { let a = 0, e = 1; for (let j = 0; j < 9; j++) { const m = (a + e) / 2; if (sin(m * PI / 2) * r + w * glad(.42, 1, m) < x) a = m; else e = m; } av = (a + e) / 2; } u = (z + glad(.5, 1, av) * w * .52) / L + .5; } if (x > r + w + .01 || u < -.012 || u > 1.012) return null;
  const c = cos(av * PI / 2) * r * (1 - glad(.55, 1, av) * .7), bult = av > .42 ? 6 * glad(.42, 1, av) * (w / 118) : 0, f = x, g = sin(t * .85 - z * .011 - f * .012) * (f * f * .0016 + max(0, -z - 40) * .09); uitk[0] = bult + g - c * .6 - HOOG; uitk[1] = bult + g + c * .72 + HOOG; return uitk; }
const vrij = (b, t, p) => { const h = lijn(b, t, p[0], p[2]); return !h || p[1] >= h[1] || p[1] <= h[0]; };

function dier(s, dt) {
  const q = s.dier; if (!q) { s.zogT = 0; return; } q.rT = max(0, (q.rT || 0) - dt); if (q.raak) { q.raak.t += dt; if (q.raak.t > 3) q.raak = null; }
  binnen(q, s.x, s.y, s.z, P); const V = q.vorig; if (V) { const dx = P[0] - V[0], dy = P[1] - V[1], dz = P[2] - V[2], n = min(60, max(1, ceil(hypot(dx, dy, dz) / 1.2))); let k = 0, hit = false; const p = q.hulp ??= [0, 0, 0]; for (k = 1; k <= n; k++) { const f = k / n; p[0] = V[0] + dx * f; p[1] = V[1] + dy * f; p[2] = V[2] + dz * f; if (!vrij(s.b, s.t, p)) { hit = true; break; } }
    if (hit) { const h = lijn(s.b, s.t, p[0], p[2]), bo = h[1], on = h[0], vd = lijn(s.b, s.t, V[0], V[2]), boven = vd ? V[1] >= (vd[0] + vd[1]) / 2 : p[1] >= (bo + on) / 2, diep = boven ? bo - p[1] : p[1] - on; let nx = 0, ny = boven ? 1 : -1, nz = 0;
      if (vd || diep < 3.2) { // schampen: je glijdt over zijn huid verder
        const e = lijn(s.b, s.t, P[0], P[2]); if (e) P[1] = boven ? max(P[1], e[1] + .15) : min(P[1], e[0] - .15); else if (!vrij(s.b, s.t, P)) { P[0] = V[0]; P[1] = V[1]; P[2] = V[2]; } }
      else { P[0] = V[0]; P[1] = V[1]; P[2] = V[2]; const l = hypot(V[0], V[2] * .15) || 1; nx = V[0] / l; nz = V[2] * .15 / l; ny = 0; if (abs(V[2]) > L * .46 && abs(V[0]) < 26) { nx = (V[0] || 1) / 26; nz = Math.sign(V[2]) * .5; ny = .5; } }
      if (!vrij(s.b, s.t, P)) { const e = lijn(s.b, s.t, P[0], P[2]); P[1] = P[1] > (e[0] + e[1]) / 2 ? e[1] + .15 : e[0] - .15; }
      buiten(q, P, W); s.x = W[0]; s.y = W[1]; s.z = W[2]; const cb = cos(q.psi), sb = sin(q.psi), wx = nx * cb + nz * sb, wz = -nx * sb + nz * cb; stuit(s, q, wx, ny, wz, p); } }
  (q.vorig ??= [0, 0, 0])[0] = P[0]; q.vorig[1] = P[1]; q.vorig[2] = P[2];
  // zijn zog: dicht erlangs en ongeveer dezelfde kant op
  const lz = abs(P[2]), h = lijn(s.b, s.t, P[0], P[2]), af = h ? (P[1] > h[1] ? P[1] - h[1] : h[0] - P[1]) : hypot(max(0, abs(P[0]) - 30), P[1]), bij = lz < L * .62 && af < 42 && cos(s.psi - q.psi) > .3; s.zog = max(0, min(1, (s.zog || 0) + (bij && q.rT <= 0 ? dt * 1.4 : -dt))); if (s.zog > .2) s.v = min(112, s.v + 13 * s.zog * dt); if (bij && q.rT <= 0) { s.zogT = (s.zogT || 0) + dt; if (s.zogT > 2.4) { s.zogT = 0; s.zogN = min(6, (s.zogN || 0) + 1); s.gas += 2 + s.zogN * 2; s.st = min(1, s.st + .25); s.skant = Math.sign(-P[0]) || 1; meld(s, 'zog', s.zogN); } } else s.zogT = max(0, (s.zogT || 0) - dt * 2);
}
const meld = (s, k, x) => { if (s.gebeurt.length < 24) s.gebeurt.push(k, x); };
// terugkaatsen, hij schrikt op: rimpeling, een duik of een zwenk, en een diepe toon (reus.js)
function stuit(s, q, nx, ny, nz, p) { const kr = q.rT > 0 ? .35 : 1; s.sl.x += nx * 34 * kr; s.sl.y += ny * 20 * kr; s.sl.z += nz * 34 * kr; const l = hypot(s.sl.x, s.sl.y, s.sl.z); if (l > 46) { s.sl.x *= 46 / l; s.sl.y *= 46 / l; s.sl.z *= 46 / l; } if (ny > 0) s.th = max(s.th, .12); else if (ny < 0) s.th = min(s.th, -.12); if (q.rT > 0) return; s.v = max(20, s.v * .86); s.schok = max(s.schok, .3); const zij = nx * cos(s.psi) - nz * sin(s.psi); s.tol = zij ? Math.sign(zij) * .45 : .12; q.raak = {x: p[0], z: p[2], t: 0, k: ny || .6}; q.schrik = 1.6; q.sk = ny ? -ny : 0; q.zw = nx ? -Math.sign(p[0]) : 0; q.rT = 1.3; s.zogN = 0; if (!s.gezien) { s.gezien = true; meld(s, 'gezien', 0); } meld(s, 'stuit', 1); }

// kwallen: zacht als een kussen. Ze deuken in, wippen weg en jij ook
function kwallen(s, dt) { const X = s.vor_; for (const o of s.hin) { if (o.k !== 'kwal') continue; if (o.vx) { o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const f = exp(-dt * 1.4); o.vx *= f; o.vy *= f; o.vz *= f; } if (o.boT > 0) o.boT -= dt; const R = o.r * o.g + 3.4; let dx = s.x - o.x, dy = s.y - o.y, dz = s.z - o.z, d = hypot(dx, dy, dz); if (X) { // het dichtste punt op het stuk dat je deze tel aflegde
      const ax = X[0] - o.x, ay = X[1] - o.y, az = X[2] - o.z, vx = dx - ax, vy = dy - ay, vz = dz - az, vv = vx * vx + vy * vy + vz * vz, t = vv > .001 ? max(0, min(1, -(ax * vx + ay * vy + az * vz) / vv)) : 1, mx = ax + vx * t, my = ay + vy * t, mz = az + vz * t, m = hypot(mx, my, mz); if (m < R && m < d) { dx = mx; dy = my; dz = mz; d = m; } }
    if (d >= R) continue; if (d < .5) { dx = X ? X[0] - o.x : 0; dy = X ? X[1] - o.y : 1; dz = X ? X[2] - o.z : 0; d = hypot(dx, dy, dz) || 1; } const nx = dx / d, ny = dy / d, nz = dz / d; s.x = o.x + nx * (R + .1); s.y = o.y + ny * (R + .1); s.z = o.z + nz * (R + .1); s.sl.x += nx * 15; s.sl.y += ny * 11; s.sl.z += nz * 15; o.vx = -nx * 20; o.vy = -ny * 14; o.vz = -nz * 20; if (!(o.boT > 0)) { o.boT = .7; o.boing = s.t; o.af = 1; s.v = max(18, s.v * .9); s.schok = max(s.schok, .18); (s.soort ??= {}).kwal = (s.soort.kwal || 0) + 1; meld(s, 'stuit', 0); } } }
function na(s, dt) { if (s.fase !== 'vlucht') return; kwallen(s, dt); dier(s, dt); const X = s.vor_ ??= [0, 0, 0]; X[0] = s.x; X[1] = s.y; X[2] = s.z; }
return {na, stand, binnen, buiten, lijn, vrij, L};
})();
