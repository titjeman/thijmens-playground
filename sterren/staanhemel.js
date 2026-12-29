// Staanhemel: waar zon, planeten, manen en sterren staan, gezien vanaf een echte plek op een andere wereld. Zuiver rekenwerk: geen scherm, geen three.js, geen opslag.
// Werkt in de browser (na astronomy.js) en in node (staanhemel.test.js).
// Rekenrichtingen: alles komt binnen in J2000-equator (EQJ, km). Het resultaat is het stelsel van het beeld: y omhoog, z noord, x west.
// Kijkrichting yaw in het spel: (sin yaw, cos yaw) = (x, z). Een kompasrichting (graden, van noord naar oost) is dus -yaw.
// Bron van de assen en draaiingen: IAU-werkgroep (Archinal e.a. 2018), voor planeten, Maan en Pluto via astronomy.js. Van Titan, Enceladus en Miranda kennen we hier geen baan:
// die staan op een cirkel met de bekende draaiing, want ze keren hun planeet altijd dezelfde kant toe. Dat heet 'benaderd'.
const Staanhemel = (() => {
const A = typeof Astronomy !== 'undefined' ? Astronomy : require('./astronomy.js');
const {sin, cos, asin, acos, atan2, sqrt, hypot, PI, min, max, log10, abs, floor} = Math, G = PI / 180, AE = 149597870.7;
const plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], min_ = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], maal = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const inp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], uitp = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], een = a => { const l = hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const klem = x => max(-1, min(1, x)), rond = (x, n) => ((x % n) + n) % n;

// straal in km. H = helderheid op 1 AE van zon en kijker (voor de stipjes)
const STRAAL = {Sun: 695700, Mercury: 2439.7, Venus: 6051.8, Earth: 6371, Moon: 1737.4, Mars: 3389.5, Jupiter: 69911, Saturn: 58232, Uranus: 25362, Neptune: 24622, Pluto: 1188.3, Charon: 606, Io: 1821.6, Europa: 1560.8, Ganymede: 2634.1, Callisto: 2410.3, Titan: 2574.7, enceladus: 252.1, miranda: 235.8, ceres: 469.7, bennu: .245, Phobos: 11.1, Deimos: 6.2};
const HELD = {Mercury: -.4, Venus: -4.4, Earth: -3.9, Moon: .2, Mars: -1.5, Jupiter: -9.4, Saturn: -8.9, Uranus: -7.2, Neptune: -6.9, Pluto: -1, Phobos: 11.8, Deimos: 12.9, Io: -1.7, Europa: -1.4, Ganymede: -2.1, Callisto: -1, Titan: -1.3};
// plek: breedte noord en lengte oost in graden. zondag = gemiddelde zonnedag in uren. om = planeet waar hij om draait. keer = -1 als de zon er van west naar oost gaat
const PLEK = {
  Moon: {b: 20.2, l: 30.8, zondag: 708.73, om: 'Earth'}, Mars: {b: 18.4, l: 77.5, zondag: 24.6597}, Mercury: {b: -56.3, l: 321.7, zondag: 4222.6}, Venus: {b: -7.5, l: 303, zondag: 2802, keer: -1},
  Io: {b: 13, l: 51, zondag: 42.476, om: 'Jupiter'}, Europa: {b: -16.7, l: 25.5, zondag: 85.3, om: 'Jupiter'}, Ganymede: {b: 11.1, l: 332.7, zondag: 171.99, om: 'Jupiter'}, Callisto: {b: 14.7, l: 304, zondag: 402.1, om: 'Jupiter'},
  Titan: {b: -10.6, l: 167.7, zondag: 383.7, om: 'Saturn', ca: 1}, enceladus: {b: -78, l: 20, zondag: 32.89, om: 'Saturn', ca: 1}, miranda: {b: -18.3, l: 347.8, zondag: 33.93, om: 'Uranus', ca: 1, keer: -1},
  Pluto: {b: 10, l: 60, zondag: 153.3, om: 'Charon'}, ceres: {b: 20, l: 239.3, zondag: 9.076, ca: 1}, bennu: {b: 56, l: 43.5, zondag: 4.2976, ca: 1}};
const LANGS = {Io: 'io', Europa: 'europa', Ganymede: 'ganymede', Callisto: 'callisto'};
// draaiing: [rechte klimming, declinatie, W op J2000, W per dag, extra per eeuw in het kwadraat], en bij manen de straal van de baan
const DRAAI = {Titan: [39.4827, 83.4279, 186.5855, 22.5769768, 0, 1221870], enceladus: [40.66, 83.52, 6.32, 262.7318996, 0, 238042], miranda: [257.43, -15.08, 30.7, -254.6906892, 0, 129900],
  Phobos: [317.68, 52.9, 35.06, 1128.844585, 8.864, 9376], Deimos: [316.65, 53.52, 79.41, 285.161897, -.52, 23463], ceres: [291.418, 66.764, 170.65, 952.1532], bennu: [85.65, -60.17, 135.39, 2011.1457]};
// kleine werelden zonder eigen formule in astronomy.js: baan op een vast moment [a AE, e, i, knoop, perihelium, M, dag (dagen na J2000)]
const BAAN = {ceres: [2.76604, .0785, 10.588, 80.268, 73.64, 291.38, 8055], bennu: [1.12639, .20375, 6.0349, 2.0609, 66.2231, 101.7039, 4017]};

const tijd = d => d && d.ut !== undefined ? d : A.MakeTime(d instanceof Date ? d : new Date(d));
const v3 = q => [q.x * AE, q.y * AE, q.z * AE];
const as = (ra, de, W) => { const N = [cos(de * G) * cos(ra * G), cos(de * G) * sin(ra * G), sin(de * G)], Q = [-sin(ra * G), cos(ra * G), 0], E = uitp(N, Q), c = cos(W * G), s = sin(W * G), X = plus(maal(Q, c), maal(E, s)); return {N, X, Y: uitp(N, X)}; };
const eigen = (k, t) => { const q = DRAAI[k], T = t.tt / 36525; return as(q[0], q[1], q[2] + q[3] * t.tt + (q[4] || 0) * T * T); };
// het assenstelsel van een wereld: N = noordpool, X = lengte 0 op de evenaar, Y = 90 graden oost
function assen(k, t) {
  if (DRAAI[k]) return eigen(k, t);
  if (LANGS[k]) { const q = manen(t)[LANGS[k]], r = [q.x, q.y, q.z], N = een(uitp(r, [q.vx, q.vy, q.vz])), X = maal(een(r), -1); return {N, X, Y: uitp(N, X)}; }
  if (k === 'Charon') { const p = assen('Pluto', t); return {N: p.N, X: maal(p.X, -1), Y: maal(p.Y, -1)}; }
  const q = A.RotationAxis(k === 'Sun' ? 'Sun' : k, t); return as(q.ra * 15, q.dec, q.spin);
}
function kepler(k, t) {
  const [a, e, i, kn, pe, M0, d0] = BAAN[k], M = (M0 + .9856076686 / a ** 1.5 * (t.tt - d0)) * G; let E = M; for (let j = 0; j < 12; j++) E -= (E - e * sin(E) - M) / (1 - e * cos(E));
  const x = a * (cos(E) - e), y = a * sqrt(1 - e * e) * sin(E), w = pe * G, o = kn * G, I = i * G, u = x * cos(w) - y * sin(w), v = x * sin(w) + y * cos(w), X = u * cos(o) - v * cos(I) * sin(o), Y = u * sin(o) + v * cos(I) * cos(o), Z = v * sin(I), ep = 23.4392911 * G;
  return maal([X, Y * cos(ep) - Z * sin(ep), Y * sin(ep) + Z * cos(ep)], AE);
}
// plaats van het midden van een wereld ten opzichte van de zon, in km
let plT = NaN, plM = {}, jmT = NaN, jm = null; // één tijdstip vraagt vaak dezelfde plaats
const manen = t => { if (t.ut !== jmT) { jm = A.JupiterMoons(t); jmT = t.ut; } return jm; };
function plaats(k, t) { if (t.ut !== plT) { plT = t.ut; plM = {}; } return plM[k] ??= plaats_(k, t); }
function plaats_(k, t) {
  if (k === 'Sun') return [0, 0, 0]; if (BAAN[k]) return kepler(k, t);
  if (k === 'Moon') return plus(baan('Earth', t), v3(A.GeoMoon(t)));
  if (LANGS[k]) { const q = manen(t)[LANGS[k]]; return plus(baan('Jupiter', t), v3(q)); }
  if (k === 'Charon') return plus(plaats('Pluto', t), maal(assen('Pluto', t).X, 19596));
  if (DRAAI[k]) { const om = {Titan: 'Saturn', enceladus: 'Saturn', miranda: 'Uranus', Phobos: 'Mars', Deimos: 'Mars'}[k]; return plus(plaats(om, t), maal(eigen(k, t).X, -DRAAI[k][5])); }
  return baan(k, t);
}
// planeten bewegen traag: om de twee dagen echt rekenen en ertussen een kromme leggen (fout onder 0,01 graad). Anders kost elk beeld tijdens het schuiven milliseconden
const knoop = new Map; function baan(k, t) {
  const d = t.ut / 2, i = floor(d), f = d - i, P = [-1, 0, 1, 2].map(j => { const n = k + (i + j); let q = knoop.get(n); if (!q) { if (knoop.size > 1200) knoop.clear(); q = v3(A.HelioVector(k, A.MakeTime((i + j) * 2))); knoop.set(n, q); } return q; });
  const w = [-f * (f - 1) * (f - 2) / 6, (f + 1) * (f - 1) * (f - 2) / 2, -(f + 1) * f * (f - 2) / 2, (f + 1) * f * (f - 1) / 6]; return [0, 1, 2].map(j => P[0][j] * w[0] + P[1][j] * w[1] + P[2][j] * w[2] + P[3][j] * w[3]);
}
const PLAN = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'], ZIEN = {Moon: [], Mars: ['Phobos', 'Deimos'], Io: ['Europa', 'Ganymede', 'Callisto'], Europa: ['Io', 'Ganymede', 'Callisto'], Ganymede: ['Io', 'Europa', 'Callisto'], Callisto: ['Io', 'Europa', 'Ganymede'], Titan: [], enceladus: ['Titan'], miranda: [], Pluto: ['Charon']};
const BENADERD = {Titan: 1, enceladus: 1, miranda: 1, Phobos: 1, Deimos: 1, ceres: 1, bennu: 1};

// waar je staat: midden, omhoog, noord, west en de plaats van je voeten
function voet(k, t) {
  const p = PLEK[k], a = assen(k, t), c = cos(p.b * G), l = p.l * G, U = plus(maal(plus(maal(a.X, cos(l)), maal(a.Y, sin(l))), c), maal(a.N, sin(p.b * G))), O = een(uitp(a.N, U)), M = uitp(U, O), m = plaats(k, t);
  return {a, m, U, N: M, W: maal(O, -1), ik: plus(m, maal(U, STRAAL[k]))};
}
const lokaal = (f, v) => [inp(v, f.W), inp(v, f.U), inp(v, f.N)];
// alles aan de hemel op tijdstip d. Richtingen v zijn eenheidsvectoren in het beeldstelsel
function stand(k, d) {
  const t = tijd(d), f = voet(k, t), zie = (naam, pos) => { const r = min_(pos, f.ik), af = hypot(...r), v = lokaal(f, maal(r, 1 / af)); return {b: naam, v, afst: af, breed: 2 * asin(min(1, STRAAL[naam] / af)) / G, hoogte: asin(klem(v[1])) / G, kompas: rond(atan2(-v[0], v[2]) / G, 360), benaderd: !!(BENADERD[naam] || PLEK[k].ca && (PLEK[k].om === naam || BAAN[k]))}; };
  const zon = zie('Sun', [0, 0, 0]), l = [], om = PLEK[k].om;
  for (const b of [...PLAN, ...(k === 'Moon' ? [] : ['Moon']), ...(ZIEN[k] || [])]) {
    if (b === k) continue; const pos = plaats(b, t), q = zie(b, pos), zr = hypot(...pos); q.zon = lokaal(f, maal(pos, -1 / zr)); // richting naar de zon, gezien vanaf dat lichaam
    const fase = acos(klem(-inp(q.v, q.zon))); q.fase = fase / G; q.vol = (1 + cos(fase)) / 2; q.dicht = b === om || (ZIEN[k] || []).includes(b);
    const lam = max(1e-4, (sin(fase) + (PI - fase) * cos(fase)) / PI); q.mag = HELD[b] == null ? 9 : HELD[b] + 5 * log10(zr / AE * q.afst / AE) - 2.5 * log10(lam);
    if (q.dicht && b !== om && om && om !== 'Charon' && om !== 'Earth' || k === 'Mars' && q.dicht) { const pl = plaats(k === 'Mars' ? 'Mars' : om, t), r = min_(pos, pl), z = een(maal(pl, -1)), langs = inp(r, z); q.schaduw = langs < 0 && hypot(...min_(r, maal(z, langs))) < STRAAL[k === 'Mars' ? 'Mars' : om]; }
    l.push(q);
  }
  // staat er iets groots voor? Dan zie je hem niet
  for (const q of l) q.achter = l.some(o => o !== q && o.dicht && o.afst < q.afst && acos(klem(inp(o.v, q.v))) / G < o.breed / 2 - q.breed / 2 * .5);
  // hoeveel van de zon je nog ziet als er een planeet of maan voor schuift: 1 = alles, 0 = helemaal weg
  let deel = 1, wie = null; for (const q of l) { if (q.breed < .02) continue; const a = acos(klem(inp(q.v, zon.v))) / G, r = zon.breed / 2, R = q.breed / 2; if (a >= r + R) continue; const o = a <= abs(R - r) ? min(1, (R / r) ** 2) : min(1, (r + R - a) / (2 * r)) * min(1, (R / r) ** 2); if (1 - o < deel) { deel = 1 - o; wie = q.b; } }
  zon.deel = deel; zon.achter = deel < .02 ? wie : null;
  return {k, t: t.date, zon, l, f, om, uur: uur(k, t, f)};
}
// een vaste richting (sterren) van J2000-equator naar het beeld; m = 9 getallen, rij voor rij
const draai = f => [...f.W, ...f.U, ...f.N], ster = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
// stand van een bol aan de hemel: de drie assen van dat lichaam in het beeld, zodat de kaart goed zit
const stand3 = (b, t, f) => { const a = assen(b, tijd(t)); return {X: lokaal(f, a.X), Y: lokaal(f, a.Y), N: lokaal(f, a.N)}; };

// ---- tijd van de dag. 12 = de zon op zijn hoogst, net als thuis. Een dag duurt overal 24 plaatselijke uren
function uur(k, d, f_) { const t = tijd(d), f = f_ || voet(k, t), z = een(maal(f.m, -1)), lz = atan2(inp(z, f.a.Y), inp(z, f.a.X)) / G; return rond(12 + (PLEK[k].keer || 1) * rond(PLEK[k].l - lz + 180, 360) / 15 - 12, 24); }
const dagms = k => PLEK[k].zondag * 36e5;
// het moment waarop het hier u uur is, in dezelfde dag als 'nu' (tussen nu - uur en het einde van die dag)
const opUur = (k, nu, u) => new Date(+nu + (u - uur(k, nu)) / 24 * dagms(k));
// hoogte van de zon over de hele dag, voor de kleuren van de schuif
const dagloop = (k, nu, n = 48) => Array.from({length: n + 1}, (_, i) => { const t = tijd(opUur(k, nu, i / n * 24)), f = voet(k, t); return asin(klem(inp(een(maal(f.ik, -1)), f.U))) / G; });

// ---- temperatuur: berekend tussen gemeten uitersten [warmste moment, koudste moment, in de schaduw overdag of null]. In graden Celsius
const TEMP = {Moon: [117, -173, -130], Mercury: [300, -180, -160], Venus: [464, 464, null], Mars: [-15, -83, -40], Io: [-143, -183, -175], Europa: [-150, -200, -190], Ganymede: [-121, -190, -180], Callisto: [-108, -190, -180], Titan: [-179, -179, null], Pluto: [-226, -238, -234], enceladus: [-190, -210, -205], miranda: [-187, -213, -210], ceres: [-38, -130, -110], bennu: [115, -73, -50]};
function temp(k, hoogte, u, deel = 1) {
  const [w, kd, sch] = TEMP[k]; if (w === kd) return {zon: w, schaduw: w, nacht: false};
  if (k === 'Mars') { const f = u < 6 ? 0 : u < 14 ? sin((u - 6) / 8 * PI / 2) ** 1.2 : Math.exp(-(u - 14) / 4.2), n = kd + (u < 6 ? (6 - u) * 1.2 : 0), T = n + (w - n) * f; return {zon: T, schaduw: hoogte > 0 ? T - 12 : T, nacht: hoogte <= 0}; } // lucht op 2 meter, naar metingen van Perseverance
  const K = x => x + 273.15; if (hoogte > 0 && deel > .02) { const T = max(K(sch) + 4, K(w) * (sin(hoogte * G) * deel) ** .25) - 273.15; return {zon: T, schaduw: min(sch, T), nacht: false}; }
  const n = rond(u - 18, 24) / 12, T = K(sch) + (K(kd) - K(sch)) * min(1, sqrt(max(0, n))); return {zon: T - 273.15, schaduw: T - 273.15, nacht: true};
}
const uit = {PLEK, STRAAL, TEMP, stand, voet, lokaal, draai, ster, stand3, assen, plaats, uur, opUur, dagms, dagloop, temp, baan, kan: k => !!PLEK[k]};
if (typeof module !== 'undefined' && module.exports) module.exports = uit;
return uit;
})();
