// De plattegrond van de basis: vijf plekken om een plein. In het midden de werkplaats met de werktafel ervoor; de tank met je lander staat erachter.
// Hier staan alle plekken, paden en de tegels op de grond. basiswereld.js zet de gebouwen neer. x naar rechts, z naar de speler toe.
// Regel voor een nieuwe plek: wat voor een ander gebouw staat, mag er vanuit de vaste kijkhoek niet voor schuiven. sterren-dev/thuistest.py meet dat.
const Plattegrond = (() => {
const {min, max, abs, hypot, sin, cos, PI} = Math;
// x, z, straal en hoogte van het tikvlak, en draai. De werktafel hoort bij de werkplaats: maken en onderzoeken zitten bij elkaar
const PLAATS = {werkplaats: [0, 0, 3.9, 4.4, 0], tafel: [0, 7.4, 1.7, 1.9, 0], tank: [0, -11.4, 3.6, 6, 0], museum: [-9.8, -2.4, 3.2, 3.8, .25], telescoop: [9.6, -2.4, 2.6, 3.8, -.2], garage: [9.4, 8.6, 2.8, 2.6, -.4]};
const WIJK = {alles: [['museum'], 0xb3a9c6], ver: [['telescoop', 'garage'], 0xa3aebf], tank: [['tank'], 0xb9bf98]};
// kruispunten en de lijnen ertussen. Hier lopen je mensen en je robot
const LN = 4.9, PUNT = [[-LN, 6.9], [LN, 6.9], [-LN, 13.4], [LN, 13.4], [-6, .2], [6, .2], [-LN, -5.4], [LN, -5.4], [-LN, -16], [LN, -16]], LIJN = [[0, 2], [1, 3], [2, 3], [0, 4], [1, 5], [4, 6], [5, 7], [6, 7], [6, 8], [7, 9], [8, 9]];
const punten = () => new Set(PUNT.map((_, i) => i));
// van laan naar voordeur
function stoep(k) { const [x, z, r] = PLAATS[k]; if (k === 'werkplaats' || k === 'tafel') return null; if (k === 'tank') return [[0, -5.4], [0, z + r - .4]]; const s = Math.sign(x), l = k === 'garage' ? LN : 5.7; return [[s * l, z], [x - s * (r - .7), z]]; }
function paden(er) { const l = LIJN.filter(([a, c]) => a > 5 || c > 5) /* de rest is plein */.map(([a, c]) => [PUNT[a], PUNT[c]]); for (const k of er) { const s = stoep(k); if (s) l.push(s); } return l; }
const naast = (x, z, a, c) => { const dx = c[0] - a[0], dz = c[1] - a[1], f = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return hypot(x - a[0] - dx * f, z - a[1] - dz * f); };
// ligt dit op een looppad? Alle paden tellen, ook die nog komen
let alle = null; const opPad = (x, z, r = 0) => (alle ??= LIJN.map(([a, c]) => [PUNT[a], PUNT[c]])).some(l => naast(x, z, l[0], l[1]) < r + .75);

// ---- de grond: plein, lanen en een rustige kleur onder elke wijk. Alles plat, in één vorm en één tekenopdracht
const rond = (x0, x1, z0, z1, r, n = 6) => { const p = []; r = min(r, (x1 - x0) / 2, (z1 - z0) / 2); for (const [cx, cz, a] of [[x1 - r, z1 - r, 0], [x0 + r, z1 - r, 1], [x0 + r, z0 + r, 2], [x1 - r, z0 + r, 3]]) for (let i = 0; i <= n; i++) { const q = (a + i / n) * PI / 2; p.push([cx + cos(q) * r, cz + sin(q) * r]); } return p; };
const cirkel = (x, z, r, n = 48) => Array.from({length: n}, (_, i) => [x + cos(i / n * 2 * PI) * r, z + sin(i / n * 2 * PI) * r]);
const streep = (a, c, b) => { const h = Math.atan2(c[1] - a[1], c[0] - a[0]), p = []; for (const [q, s] of [[c, -PI / 2], [a, PI / 2]]) for (let i = 0; i <= 7; i++) { const w = h + s + i / 7 * PI; p.push([q[0] + cos(w) * b, q[1] + sin(w) * b]); } return p; };
function tegels(T, er) {
  const P = [], C = [], U = [], c = new T.Color, zet = (x, y, z) => { P.push(x, y, z); C.push(c.r, c.g, c.b); U.push(x / 9, z / 9); };
  const vlak = (l, y, k) => { c.set(k); let mx = 0, mz = 0; for (const q of l) { mx += q[0] / l.length; mz += q[1] / l.length; } l.forEach((q, i) => { const w = l[(i + 1) % l.length]; zet(mx, y, mz); zet(w[0], y, w[1]); zet(q[0], y, q[1]); }); };
  const band = (x, z, r, b, y, k) => { c.set(k); const a = cirkel(x, z, r), o = cirkel(x, z, r + b); a.forEach((q, i) => { const j = (i + 1) % a.length; zet(...[q[0], y, q[1]]); zet(a[j][0], y, a[j][1]); zet(o[i][0], y, o[i][1]); zet(o[i][0], y, o[i][1]); zet(a[j][0], y, a[j][1]); zet(o[j][0], y, o[j][1]); }); };
  // een wijk groeit mee met wat er staat
  for (const w in WIJK) { const l = WIJK[w][0].filter(k => er.includes(k)); if (!l.length) continue; const m = .55, v = [min(...l.map(k => PLAATS[k][0] - PLAATS[k][2])) - m, max(...l.map(k => PLAATS[k][0] + PLAATS[k][2])) + m, min(...l.map(k => PLAATS[k][1] - PLAATS[k][2])) - m, max(...l.map(k => PLAATS[k][1] + PLAATS[k][2])) + m]; vlak(rond(...v, 2.4), .02, WIJK[w][1]); }
  const L = paden(er), RAND = 0xb9a48f, PAD = 0xefdfca, PLEIN = 0xf4e6d3;
  for (const [y, d, k] of [[.035, .14, RAND], [.05, 0, 0]]) { for (const [a, e] of L) vlak(streep(a, e, .72 + d), y, k || PAD); vlak(cirkel(0, .1, 6.95 + d), y + .004, k || PLEIN); vlak(rond(-5.65 - d, 5.65 + d, 4 - d, 14.15 + d, 1.6 + d), y + .004, k || PLEIN); }
  band(0, .1, 6.2, .15, .062, 0xd99a72);
  const g = new T.BufferGeometry(), n = new Float32Array(P.length); for (let i = 1; i < n.length; i += 3) n[i] = 1; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); return g;
}

// ---- wie al speelde, houdt alles. Staat een versiering waar nu een gebouw of laan is, dan schuift hij naar de dichtstbijzijnde vrije plek
// Opslag: Smid.s.pg = 2 als dat gebeurd is (1 was de indeling tot versie 82)
let verhuisd = false; const blok2 = () => Object.values(PLAATS), blok = () => Object.values(PLAATS).map(q => [q[0], q[1], q[2]]);
function schik() {
  const S = Smid.s; if (S.pg === 2) return 0; S.pg = 2; const al = Mooi.staat(), uit = [];
  for (let i = al.length - 1; i >= 0; i--) { const o = al[i], l = Mooi.L[o.k]; if (!l) continue; const pad = l.s === 'pad'; if (blok().some(([x, z, r]) => hypot(x - o.x, z - o.z) < r + (pad ? .2 : l.r * .8)) || !pad && opPad(o.x, o.z, l.r * .5)) uit.push(al.splice(i, 1)[0]); }
  // het liefst een plek waar je hem ziet en waar hij zelf niets bedekt; anders de eerste die vrij is
  uit.sort((a, c) => Mooi.L[c.k].r - Mooi.L[a.k].r); for (const o of uit) {
    const l = Mooi.L[o.k], r = l.r, h = r * ({pad: 0, zit: .8, speel: .9, groot: 2}[l.s] ?? 1.6), vrij = (x, z) => !opPad(x, z, r * .7), B = blok2(), net = (x, z) => vrij(x, z) && !B.some(([bx, bz, br, bh]) => abs(x - bx) < r * .8 + br && (bz < z ? z - bz < br + r * .5 + h : bz - z < br + bh * .8));
    const p = Mooi.plek(o.k, o.x, o.z, net) || Mooi.plek(o.k, 0, -4, net) || Mooi.plek(o.k, o.x, o.z, vrij) || Mooi.plek(o.k, 0, -4, vrij) || Mooi.plek(o.k, o.x, o.z) || Mooi.plek(o.k, 0, -4); if (p) { o.x = p[0]; o.z = p[1]; al.push(o); } else { const b = Mooi.berging(); b[o.k] = (b[o.k] || 0) + 1; } }
  if (S.vl > 0 && al.length + uit.length) verhuisd = true; Smid.bewaar(); return uit.length;
}
const nieuws = () => { const v = verhuisd; verhuisd = false; return v; };
return {PLAATS, WIJK, PUNT, LIJN, punten, paden, naast, opPad, tegels, schik, nieuws, blok};
})();
