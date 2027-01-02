// Grond en rotsen per wereld: eigen materiaal, eigen landvormen, rotsen met breukvlakken.
// Alles wordt op de telefoon zelf berekend, er zijn geen plaatjes nodig. veld.js roept Grond.vorm (hoogte) en Grond.maak aan.
const Grond = (() => {
const {sin, cos, PI, floor, abs, min, max, sqrt, hypot, exp, round} = Math; const random = () => Wereldplek.r(); let T = null;
const gl = q => q * q * (3 - 2 * q), klem = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, stap = (a, b, x) => gl(klem((x - a) / (b - a)));
const hs = (x, z) => { const s = sin(x * 127.1 + z * 311.7) * 43758.5453; return s - floor(s); };
const ru = (x, z) => { const i = floor(x), k = floor(z), u = gl(x - i), w = gl(z - k), a = hs(i, k), c = hs(i + 1, k), d = hs(i, k + 1), e = hs(i + 1, k + 1); return a + (c - a) * u + (d - a) * w + (a - c - d + e) * u * w; };

// ---------------------------------------------------------------- texturen
// Elke soort is een hoogtekaart van 512 x 512 die naadloos herhaalt. Daaruit komen de helling (rood, groen), de helderheid (blauw) en de hoogte (alfa).
const N = 512, cache = new Map();
// ruis die na f vakken precies aansluit
function ruis(f, zaad) {
  const g = new Float32Array(f * f); for (let i = 0; i < f * f; i++) g[i] = hs(i % f + zaad * 7.3, floor(i / f) + zaad * 3.1);
  // elke rasterrij wordt één keer over de breedte uitgerekend; daarna is een beeldrij alleen nog mengen tussen twee rijen
  const o = new Float32Array(N * N), I = new Uint16Array(N), J = new Uint16Array(N), K = new Float64Array(N), R = []; for (let x = 0; x < N; x++) { const u = x * f / N, i = u | 0; I[x] = i; J[x] = (i + 1) % f; K[x] = gl(u - i); }
  const rij_ = j => R[j] ??= (() => { const r = new Float64Array(N), a = j * f; for (let x = 0; x < N; x++) { const p = g[a + I[x]]; r[x] = p + (g[a + J[x]] - p) * K[x]; } return r; })();
  for (let y = 0, n = 0; y < N; y++) { const v = y * f / N, j = v | 0, w = gl(v - j), P = rij_(j), Q = rij_((j + 1) % f); for (let x = 0; x < N; x++, n++) { const p = P[x]; o[n] = p + (Q[x] - p) * w; } } return o;
}
function* wolk(f, n, zaad, af = .5) { const o = new Float32Array(N * N); let a = 1, t = 0; for (let i = 0; i < n && f <= N; i++) { const r = ruis(f, zaad + i); for (let k = 0; k < o.length; k++) o[k] += r[k] * a; yield; t += a; a *= af; f *= 2; } for (let k = 0; k < o.length; k++) o[k] /= t; return o; }
// cellen: afstand tot de rand tussen twee cellen, en een vast getal per cel. Een beetje verbogen met ruis b.
function* cellen(f, zaad, b, sterk = 0) {
  const px = new Float32Array(f * f), pz = new Float32Array(f * f); for (let i = 0; i < f * f; i++) { px[i] = hs(i + zaad, 1.7); pz[i] = hs(i + zaad, 9.2); }
  const rand = new Float32Array(N * N), id = new Float32Array(N * N), vast = new Float64Array(f * f), om = new Int32Array(f * 5); for (let i = 0; i < f * f; i++) vast[i] = hs(i, zaad); for (let i = 0; i < f * 5; i++) om[i] = i % f;
  for (let y = 0; y < N; y++) { if (y % 32 === 31) yield; for (let x = 0; x < N; x++) { const n = y * N + x, w = b ? (b[n] - .5) * sterk : 0, u = x * f / N + w, v = y * f / N + (b ? (b[((y + 131) % N) * N + x] - .5) * sterk : 0), i = floor(u), j = floor(v); let a = 9, c = 9, q = 0;
    for (let dj = -1; dj < 2; dj++) { const r = om[j + dj + f * 2] * f; for (let di = -1; di < 2; di++) { const k = r + om[i + di + f * 2], dx = i + di + px[k] - u, dz = j + dj + pz[k] - v, d = dx * dx + dz * dz; if (d < a) { c = a; a = d; q = k; } else if (d < c) c = d; } }
    rand[n] = sqrt(c) - sqrt(a); id[n] = vast[q]; } }
  return {rand, id};
}
// rondjes (kraters, stenen) die over de rand doorlopen
function* rondjes(o, n, r1, r2, zaad, f) { for (let k = 0; k < n; k++) { if (k % 40 === 39) yield; const cx = hs(k, zaad) * N, cy = hs(k, zaad + 5) * N, r = r1 + (r2 - r1) * hs(k, zaad + 9) ** 3, R = r * 1.5 | 0, q = hs(k, zaad + 2), m = (r * 1.5 + .01) ** 2; for (let y = -R; y <= R; y++) { const rij = ((cy + y + N) % N | 0) * N; for (let x = -R; x <= R; x++) { if (x * x + y * y > m) continue; const d = sqrt(x * x + y * y) / r; if (d < 1.5) { const i = rij + ((cx + x + N) % N | 0); o[i] = f(o[i], d, q, r); } } } } }
const kuil = (diep = 1) => (h, d, q, r) => h + diep * r * .004 * (d < 1 ? -1 + 1.45 * d * d : .45 * exp(-(d - 1) * 7));
const steen = (hoog = 1) => (h, d, q, r) => d < 1 ? max(h, h * .4 + hoog * r * .011 * sqrt(1 - d * d) * (.6 + q * .6) + .25) : h;

const SOORT = {
  // stof vol inslagen, met losse steentjes
  *regoliet() { const h = yield* wolk(6, 6, 3), f = yield* wolk(64, 3, 8); for (let i = 0; i < h.length; i++) h[i] = h[i] * .6 + f[i] * .13; yield* rondjes(h, 150, 5, 46, 4, kuil(1)); yield* rondjes(h, 520, 1.6, 6, 7, kuil(1.6)); yield* rondjes(h, 260, 1.2, 5, 12, steen(1.5)); return h; },
  // puin zonder stof: alles is steen
  *puin() { const h = yield* wolk(8, 5, 31); for (let i = 0; i < h.length; i++) h[i] *= .45; yield* rondjes(h, 900, 2, 9, 33, steen(1.2)); yield* rondjes(h, 260, 6, 30, 35, steen(.8)); yield* rondjes(h, 1500, 1, 3, 37, steen(2)); return h; },
  // gesteente: lagen en scherpe breuken
  *rots() { const w = yield* wolk(4, 5, 41), f = yield* wolk(32, 4, 47), c = yield* cellen(7, 43, w, 1.6), d = yield* cellen(19, 44, w, 1.4), h = new Float32Array(N * N); for (let i = 0; i < h.length; i++) h[i] = .3 * w[i] + .28 * c.id[i] + .13 * d.id[i] + .22 * f[i] - .35 * exp(-c.rand[i] * 26) - .16 * exp(-d.rand[i] * 18); return h; },
  // windribbels: flauwe loefzijde, steile lijzijde, met korrels
  *zand() { const w = yield* wolk(3, 4, 51), f = yield* wolk(128, 2, 55), m = yield* wolk(3, 2, 57), h = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, p = y / N * 26 + (w[i] - .5) * 9 + sin(x / N * 2 * PI) * .5, s = p - floor(p); h[i] = (s < .72 ? gl(s / .72) : 1 - gl((s - .72) / .28)) * (.05 + .5 * stap(.46, .64, m[i])) + f[i] * .16 + w[i] * .34; } yield* rondjes(h, 90, 1.2, 5, 58, steen(1.6)); return h; },
  // platte platen gestolde lava met donkere voegen
  *platen() { const w = yield* wolk(5, 5, 61), f = yield* wolk(48, 4, 65), c = yield* cellen(6, 63, w, 1.1), h = new Float32Array(N * N); for (let i = 0; i < h.length; i++) h[i] = .5 + .22 * c.id[i] + .1 * f[i] + .06 * w[i] - .5 * exp(-c.rand[i] * 20); yield* rondjes(h, 160, 1.2, 5, 66, steen(1.2)); return h; },
  // zwavel: zachte korsten over elkaar, met putjes
  *zwavel() { const w = yield* wolk(4, 5, 71), f = yield* wolk(40, 4, 75), c = yield* cellen(9, 73, w, 2.2), h = new Float32Array(N * N); for (let i = 0; i < h.length; i++) { const t = w[i] * 5, r = t - floor(t); h[i] = .18 * (floor(t) + stap(.55, 1, r)) * .5 + .2 * f[i] + .16 * c.id[i] - .16 * exp(-c.rand[i] * 12); } yield* rondjes(h, 230, 2, 8, 77, kuil(2)); return h; },
  // lavakorst: touwen en scherpe schollen
  *korst() { const w = yield* wolk(4, 5, 81), c = yield* cellen(8, 83, w, 1.5), f = yield* wolk(32, 4, 87), h = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; h[i] = .32 * c.id[i] + .3 * (.5 + .5 * sin((w[i] * 15 + c.id[i] * 20) * 2 * PI * .5)) * stap(.1, .4, c.rand[i]) + .25 * f[i] - .5 * exp(-c.rand[i] * 14); } return h; },
  // ijs: glad, met lange kruisende barsten en vage vlekken
  *ijs() { const w = yield* wolk(4, 5, 91), f = yield* wolk(24, 5, 95), a = yield* cellen(3, 93, w, 1.2), c = yield* cellen(8, 96, w, 1.3), h = new Float32Array(N * N); for (let i = 0; i < h.length; i++) h[i] = .62 + .16 * w[i] + .14 * f[i] + .05 * a.id[i] - .5 * exp(-a.rand[i] * 60) + .12 * exp(-(((a.rand[i] - .07) / .03) ** 2)) - .2 * exp(-c.rand[i] * 42) * stap(.45, .62, w[i]); return h; },
  // gegroefd ijs: evenwijdige ruggen
  *groef() { const w = yield* wolk(3, 4, 101), f = yield* wolk(32, 4, 105), h = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, p = y / N * 11 + (w[i] - .5) * 2.2, s = abs(p - floor(p) - .5) * 2, q = y / N * 34 + (w[i] - .5) * 4; h[i] = .26 * s ** 1.4 * (.35 + w[i]) + .05 * (.5 + .5 * sin(q * 2 * PI)) + .34 * f[i] + .3 * w[i]; } yield* rondjes(h, 90, 3, 18, 107, kuil(1.4)); return h; },
  // poedersneeuw: zachte bulten en korrels. Zonder harde lijnen, anders lijkt het op houtnerf
  *sneeuw() { const w = yield* wolk(4, 4, 111), f = yield* wolk(90, 3, 115), r = yield* wolk(12, 3, 117), h = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, p = (x + y * 2) / N * 5 + (w[i] - .5) * 6; h[i] = .4 * w[i] + .26 * r[i] + .24 * f[i] + .06 * sin(p * 6.283 + r[i] * 5) * r[i]; } return h; },
  // stikstofijs: bolle veelhoeken met een geul ertussen
  *veelhoek() { const w = yield* wolk(6, 4, 121), f = yield* wolk(32, 4, 125), c = yield* cellen(5, 123, w, .5), h = new Float32Array(N * N); for (let i = 0; i < h.length; i++) h[i] = .3 + .45 * stap(0, .5, c.rand[i]) + .1 * f[i] + .06 * w[i] - .25 * exp(-c.rand[i] * 30) + .1 * exp(-(((c.rand[i] - .1) / .04) ** 2)); yield* rondjes(h, 160, 2, 7, 127, kuil(1.4)); return h; },
};
// De plaatjes zijn in stappen uit te rekenen (elke yield is een plek om even te pauzeren), zodat het laadscherm blijft bewegen. kaart rekent alles in één keer uit
function kaart(n) { if (!cache.has(n)) for (const _ of teken(n)); return cache.get(n); }
function* teken(n) {
  const h = yield* SOORT[n](); let lo = 9, hi = -9; for (const q of h) { if (q < lo) lo = q; if (q > hi) hi = q; } const s = 1 / (hi - lo), d = new Uint8Array(N * N * 4);
  for (let y = 0, i = 0; y < N; y++) for (let x = 0, o = ((y + 1) % N) * N, l = ((y + N - 1) % N) * N; x < N; x++, i++) { const a = h[x < N - 1 ? i + 1 : i + 1 - N], b = h[x ? i - 1 : i + N - 1], c = h[o + x], e = h[l + x], q = (h[i] - lo) * s, v = klem((a + b + c + e - 4 * h[i]) * s * -5, -.3, .3); d[i * 4] = klem((b - a) * s * 5 + .5) * 255; d[i * 4 + 1] = klem((e - c) * s * 5 + .5) * 255; d[i * 4 + 2] = klem(.36 + q * .52 + v) * 255; d[i * 4 + 3] = q * 255; }
  const t = new T.DataTexture(d, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; cache.set(n, t);
}

// ---------------------------------------------------------------- per wereld
// a: de vlakte, b: wat eronder of ertussen ligt (kb = kleur daarvan). sa, sb: hoeveel meter een tegel beslaat. n: diepte van het reliëf.
// waar: [helling van, tot, vlekken van, tot]. kd: kleur in de diepte van barsten. gl: kans op glinsterende kristallen.
// st: rotsvormen [soort, aantal, kleinste, grootste]. kr: rotskleur. vul, weer: extra licht uit de hemel en van de planeet erboven.
const WERELD_ = {
  Moon: {a: 'regoliet', b: 'rots', sa: 7, sb: 9, n: .8, kb: [.46, .45, .43], waar: [.6, 1, .84, 1], st: [['blok', 90, .25, 1.5], ['rond', 34, .3, 1.1]], kr: [.46, .45, .43], vul: .5, weer: [0x9fc4ff, .5]},
  Mercury: {a: 'regoliet', b: 'rots', sa: 5, sb: 11, n: .95, kb: [.52, .42, .33], waar: [.42, .8, .74, .92], st: [['blok', 130, .25, 2]], kr: [.42, .34, .27], vul: .55},
  Venus: {a: 'platen', b: 'rots', sa: 9, sb: 7, n: 1.1, hel: .62, kb: [.17, .09, .045], waar: [.3, .6, .72, .9], st: [['plaat', 260, .5, 2.4], ['blok', 60, .2, .9]], kr: [.3, .165, .08]},
  Mars: {a: 'zand', b: 'rots', sa: 8, sb: 10, n: .72, kb: [.34, .155, .085], waar: [.3, .55, .5, .66], st: [['blok', 260, .16, 1.5], ['plaat', 90, .4, 1.8]], kr: [.36, .17, .1]},
  Io: {a: 'zwavel', b: 'korst', sa: 8, sb: 9, n: 1, kb: [.075, .045, .03], waar: [.42, .8, .62, .72], kd: [.5, .12, .02], st: [['blok', 90, .25, 1.5]], kr: [.2, .12, .06], vul: .5, weer: [0xffc890, .55]},
  Europa: {a: 'ijs', b: 'sneeuw', sa: 13, sb: 6, n: .7, kb: [.66, .74, .82], waar: [.4, .75, .6, .85], kd: [.06, .25, .42], hel: .78, gl: .02, glad: .42, st: [['scherf', 120, .25, 1.7]], kr: [.72, .85, .94], vul: .5, weer: [0xffd9b0, .5]},
  Ganymede: {a: 'groef', b: 'regoliet', sa: 17, sb: 7, n: .62, kb: [.13, .105, .085], waar: [.6, 1.1, .52, .64], hel: .95, gl: .008, glad: .75, st: [['scherf', 60, .25, 1.3], ['blok', 60, .25, 1.2]], kr: [.42, .39, .35], vul: .5, weer: [0xffd9b0, .4]},
  Callisto: {a: 'regoliet', b: 'ijs', sa: 6, sb: 9, n: 1, kb: [.78, .84, .88], waar: [.78, 1.1, .74, .84], gl: .01, st: [['blok', 80, .25, 1.4], ['scherf', 40, .2, 1]], kr: [.2, .165, .135], vul: .95, weer: [0xffd9b0, .6]},
  Titan: {a: 'zand', b: 'puin', sa: 10, sb: 9, n: .75, kb: [.15, .085, .04], waar: [.5, .9, .58, .7], st: [['rond', 420, .12, 1]], kr: [.42, .3, .18], vul: 1.1},
  Pluto: {a: 'veelhoek', b: 'rots', sa: 24, sb: 9, n: .9, kb: [.3, .12, .06], waar: [.4, .7, .62, .75], hel: .8, gl: .01, glad: .6, st: [['scherf', 90, .3, 1.9], ['rond', 30, .2, .7]], kr: [.8, .82, .86], vul: .6},
  enceladus: {a: 'sneeuw', b: 'ijs', sa: 9, sb: 12, n: .55, kb: [.42, .7, .88], waar: [.22, .5, .72, .9], kd: [.1, .42, .66], hel: .85, gl: .03, glad: .6, st: [['scherf', 130, .25, 1.8]], kr: [.82, .92, .98], vul: .5, weer: [0xffe6c0, .45]},
  ceres: {a: 'regoliet', b: 'puin', sa: 8, sb: 6, n: 1, kb: [.24, .25, .27], waar: [.26, .55, .6, .8], st: [['blok', 150, .25, 2]], kr: [.2, .2, .21], vul: .95, zout: 1},
  puin: {a: 'puin', b: 'rots', sa: 5, sb: 8, n: 1.15, kb: [.17, .16, .15], waar: [.9, 1.3, .84, 1], st: [['blok', 460, .2, 2.8], ['plaat', 60, .4, 1.6]], kr: [.17, .16, .15], vul: 1},
};
// drie planetoïden die je op een klein plaatje uit elkaar moet kunnen houden: houtskool, lichte basalt en metaal. metaal: hoe sterk grond en rotsen spiegelen (dat Psyche zo glanst is verbeeld, het metaal is gemeten)
Object.assign(WERELD_, {
  bennu: {...WERELD_.puin, kb: [.085, .085, .095], kr: [.1, .1, .11]},
  vesta: {a: 'regoliet', b: 'rots', sa: 6, sb: 9, n: 1, kb: [.62, .57, .48], waar: [.34, .7, .6, .8], st: [['blok', 190, .25, 1.9]], kr: [.52, .47, .4], vul: .5},
  psyche: {a: 'platen', b: 'korst', sa: 11, sb: 8, n: .8, kb: [.5, .36, .2], waar: [.4, .8, .66, .84], glad: .34, metaal: .72, st: [['plaat', 150, .4, 2.2], ['scherf', 70, .3, 1.6]], kr: [.56, .42, .26], vul: .7}});
const PUINW = new Set(['bennu', 'vesta', 'psyche']);
const STER = [ // planeten bij andere sterren: niemand kent hun grond, dus vijf verzonnen maar mogelijke soorten
  {a: 'zand', b: 'rots', sa: 9, sb: 10, n: .9, waar: [.3, .55, .62, .8], st: [['blok', 110, .25, 1.8]]},
  {a: 'platen', b: 'korst', sa: 10, sb: 9, n: 1, waar: [.3, .6, .66, .82], st: [['plaat', 120, .4, 2], ['blok', 50, .25, 1.4]]},
  {a: 'regoliet', b: 'rots', sa: 7, sb: 10, n: 1, waar: [.28, .55, .68, .85], st: [['blok', 130, .25, 2]]},
  {a: 'zwavel', b: 'rots', sa: 9, sb: 9, n: 1, waar: [.3, .6, .6, .8], st: [['rond', 90, .2, 1.2], ['blok', 60, .25, 1.6]]},
  {a: 'korst', b: 'zand', sa: 10, sb: 8, n: .95, waar: [.4, .8, .5, .68], st: [['blok', 120, .25, 1.8]]},
];
function kies(p, sc) { if (sc.bodem) return sc.bodem; // een wereld mag zijn eigen bodem meegeven (velden als in WERELD_)
  const k = p.k === 'puin' ? WERELD_[PUINW.has(p.bron) ? p.bron : 'puin'] : WERELD_[p.wereld || p.bron]; if (k) return sc.kb ? {...k, kb: sc.kb, kr: sc.kr || k.kr} : k; if (p.k === 'ijs') return WERELD_.Europa; const q = STER[(p.hip || 2) % 5], m = sc.gb || [.4, .36, .32]; return {...q, kb: (sc.ga || m).map((x, i) => x * .55 + m[i] * .22), kr: m.map((x, i) => x * .6 + (sc.ga || m)[i] * .35), vul: 1.1}; }

// ---------------------------------------------------------------- landvormen van 2 tot 20 meter. Komt bovenop de hoogte uit veld.js.
// kuilen op een raster; r1 is de grootste straal als deel van het raster
const kuilL = {}; // per vak onthouden welke kuilen eromheen liggen: [midden x, midden z, straal, ...]
function kuilen(x, z, s, kans, r1, zaad) { const i = floor(x / s), k = floor(z / s), M = kuilL[s + '|' + zaad + '|' + kans + '|' + r1] ??= new Map, n = (i + 32768) * 65536 + k + 32768; let l = M.get(n), y = 0;
  if (!l) { l = []; for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) if (hs(i + a + zaad, k + c - zaad) <= kans) l.push((i + a + .5 + (hs(i + a, k + c) - .5) * .6) * s, (k + c + .5 + (hs(k + c, i + a) - .5) * .6) * s, s * r1 * (.35 + .65 * hs(i + a, k + c + zaad))); if (M.size > 9000) M.clear(); M.set(n, l); }
  for (let q = 0; q < l.length; q += 3) { const r = l[q + 2], e = l[q] - x, f = l[q + 1] - z, d = sqrt(e * e + f * f) / r; if (d < 1.7) y += r * (d < 1 ? -.24 + .36 * d * d * d : .12 * exp(-(d - 1) * 4.5)); } return y; }
// treden: vlakke platen met een steil randje
const treden = (h, t, r) => { const q = h / t, i = floor(q); return (i + stap(1 - r, 1, q - i)) * t; };
const LAND = {
  Moon: (x, z) => kuilen(x, z, 8, .5, .42, 3) + kuilen(x, z, 3.4, .35, .36, 9),
  Mercury: (x, z) => kuilen(x, z, 9, .62, .46, 5) + kuilen(x, z, 4, .5, .4, 11),
  // met een pannenkoekkoepel: een brede, platte berg van stroperige lava, zoals er op Venus tientallen zijn
  Venus: (x, z, X, Z) => 11 * stap(44, 33, hypot(X - 14, Z - 84) + 3 * ru(X * .2, Z * .2)) + 5 * stap(25, 18, hypot(X + 30, Z - 62) + 2 * ru(X * .2, Z * .2)) + treden(ru(x * .07, z * .07) * 3.2 + ru(x * .21, z * .21) * .8, .42, .22) - 1.6,
  Mars: (x, z) => { const m = stap(.42, .62, ru(x * .03 + 5, z * .03)), p = (x * .9 + z * .42) * .19 + 2.2 * ru(x * .05, z * .05), s = p - floor(p); return m * .62 * (s < .7 ? gl(s / .7) : 1 - gl((s - .7) / .3)) + (1 - m) * (treden(ru(x * .09, z * .09) * 2.4, .4, .25) - 1); },
  Io: (x, z) => treden(ru(x * .06 + 3, z * .06) * 3 + ru(x * .24, z * .24) * .7, .5, .3) - 1.6 + .16 * ru(x * .9, z * .9),
  // dubbele ruggen: twee richels met een geul ertussen, zoals op de foto's van Galileo
  Europa: (x, z) => { let y = 0; for (const [a, b, c, h] of [[.8, .6, .045, 1.1], [-.45, .9, .06, .75], [.98, -.2, .07, .6]]) { const p = (x * a + z * b) * c + .9 * ru(x * .022 + c * 90, z * .022), q = abs(p - floor(p) - .5) / c, m = .35 + .65 * ru(x * .03 + c * 200, z * .03); y += h * m * (exp(-(((q - 1.5) / .85) ** 2)) - .5 * exp(-((q / .55) ** 2))); } return y; },
  Ganymede: (x, z) => { const m = stap(.36, .5, ru(x * .017 + 8, z * .017)), r = ru(x * .013, z * .013 + 4) > .5, p = (r ? x * .3 + z * .95 : x * .9 - z * .42) * .21 + .8 * ru(x * .04, z * .04), s = abs(p - floor(p) - .5) * 2; return m * .85 * gl(s) + (1 - m) * kuilen(x, z, 7, .55, .42, 6); },
  Callisto: (x, z) => kuilen(x, z, 11, .75, .48, 2) + kuilen(x, z, 5, .6, .42, 7) + .5 * gl(ru(x * .28, z * .28)),
  Titan: (x, z) => { const p = (x * .25 + z * .97) * .062 + .8 * ru(x * .018, z * .018), s = p - floor(p); return 1.5 * (s < .66 ? gl(s / .66) : 1 - gl((s - .66) / .34)) * (.45 + .55 * ru(x * .02 + 4, z * .02)) - .4; },
  Pluto: (x, z) => { const s = 11, i = floor(x / s), k = floor(z / s); let a = 9, b = 9; for (let dj = -1; dj < 2; dj++) for (let di = -1; di < 2; di++) { const d = hypot(i + di + hs(i + di, k + dj) - x / s, k + dj + hs(k + dj, i + di + 4) - z / s); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return .75 * stap(0, .42, b - a) - .5; },
  enceladus: (x, z) => .8 * ru(x * .16, z * .16) + .3 * ru(x * .5, z * .42) - .55 - .9 * exp(-((abs(ru(x * .035 + 3, z * .02) - .5) * 34) ** 2)),
  ceres: (x, z) => kuilen(x, z, 10, .6, .46, 8) + kuilen(x, z, 4, .5, .42, 13) + .35 * ru(x * .4, z * .4),
  puin: (x, z) => .75 * ru(x * .3, z * .3) + .45 * ru(x * .8, z * .8) + kuilen(x, z, 13, .4, .42, 4) - .6,
};
const LANDSTER = [LAND.Mars, LAND.Venus, LAND.Moon, LAND.Io, LAND.Io];
const vorm = p => p.k === 'puin' ? LAND.puin : LAND[p.wereld || p.bron] || (p.k === 'ijs' ? LAND.Europa : LANDSTER[(p.hip || 2) % 5]);

// ---------------------------------------------------------------- materiaal
const GLSL = `varying vec3 gP;varying vec3 gN;uniform sampler2D tA,tB;uniform vec3 kB,kD;uniform vec4 waar,maat_;uniform vec3 eig;
float gH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float gR(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gH(i),gH(i+vec2(1,0)),f.x),mix(gH(i+vec2(0,1)),gH(i+1.),f.x),f.y);}`;
const VERT = m => { m.vertexShader = 'varying vec3 gP;varying vec3 gN;\n' + m.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
 vec4 gq=vec4(transformed,1.);vec3 gn=objectNormal;
 #ifdef USE_INSTANCING
 gq=instanceMatrix*gq;gn=mat3(instanceMatrix)*gn;
 #endif
 gP=(modelMatrix*gq).xyz;gN=normalize(mat3(modelMatrix)*gn);`); };
function grondMat(w) {
  const m = new T.MeshStandardMaterial({vertexColors: true, roughness: 1}), glad = w.glad ?? .95;
  const u = {tA: {value: kaart(w.a)}, tB: {value: kaart(w.b)}, kB: {value: new T.Color(...w.kb)}, kD: {value: new T.Color(...(w.kd || [0, 0, 0]))}, waar: {value: new T.Vector4(...w.waar)}, maat_: {value: new T.Vector4(1 / w.sa, 1 / w.sb, w.n, w.kd ? 1 : 0)}, eig: {value: new T.Vector3(glad, w.gl || 0, w.a === 'veelhoek' ? 1 : 0)}};
  // alleen waar een rijke wereld erom vraagt (Rijk.L[w].steil = [donker, licht]): steile wanden krijgen hun textuur van opzij, met lagen steen. Elders verandert er niets
  const st = Blij.nu && window.Rijk?.L[Blij.nu]?.steil, v3 = q => `vec3(${q.map(x => x.toFixed(3)).join()})`, ZIJ = st ? [`float gst=smoothstep(.12,.42,1.-normalize(gN).y);vec2 gzw=vec2(gN.x*gN.x,gN.z*gN.z);gzw/=max(.0001,gzw.x+gzw.y);vec4 gz1=texture2D(tB,gP.zy*maat_.y)*gzw.x+texture2D(tB,gP.xy*maat_.y)*gzw.y,gz2=texture2D(tB,gP.zy*maat_.y*.29+.4)*gzw.x+texture2D(tB,gP.xy*maat_.y*.29+.4)*gzw.y;b1=mix(b1,vec4(mix(gz1.xy,gz2.xy,.5),gz1.b*.6+gz2.b*.4,1.),gst);`,
    `{float gl=gP.y*.9+gR(gP.xz*.07)*5.+gz2.b*1.6;float gb_=.5+.32*sin(gl)+.18*sin(gl*2.7+1.);gcB=mix(gcB,mix(${v3(st[0])},${v3(st[1])},gb_)*(.45+1.1*b1.b),gst);}`] : ['', '']; if (st) m.customProgramCacheKey = () => 'grondsteil' + st.join();
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u); VERT(s);
    s.fragmentShader = GLSL + '\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
 vec2 gu=gP.xz*maat_.x;float gaf=length(vViewPosition),gna=smoothstep(16.,3.,gaf);
 // twee maten door elkaar, gedraaid, zodat je de herhaling niet ziet; vlak voor je voeten komt er een derde bij
 vec4 a1=texture2D(tA,gu),a2=texture2D(tA,mat2(.8,.6,-.6,.8)*gu*.31+.37),a3=texture2D(tA,mat2(.28,.96,-.96,.28)*gu*3.7);
 float gm=gR(gP.xz*.045+3.)*.62+gR(gP.xz*.17)*.38;
 float gmi=smoothstep(.3,.7,gR(gP.xz*.09+9.));vec4 gA=mix(a1,a2,eig.z>.5?.0:.25+.3*gmi);
 vec2 gnx=(gA.xy-.5)*1.+(a3.xy-.5)*.5*gna;
 vec4 b1=texture2D(tB,mat2(.94,-.34,.34,.94)*gP.xz*maat_.y);
 ${ZIJ[0]}
 float ghel=1.-normalize(gN).y;ghel=sqrt(max(0.,ghel*2.));
 float gk=max(smoothstep(waar.x,waar.y,ghel+(b1.a-.5)*.22),smoothstep(waar.z,waar.w,gm+(b1.a-gA.a)*.16));
 float ghA=gA.b*(1.+(a3.b-.55)*.7*gna);
 vec3 gcA=diffuseColor.rgb*(.42+1.12*ghA),gcB=kB*(.36+1.2*b1.b);
 ${ZIJ[1]}
 gcA=mix(gcA,kD*(.5+ghA),maat_.w*smoothstep(.62,.3,gA.a)*.9);
 diffuseColor.rgb=mix(gcA,gcB,gk);
 gnx=mix(gnx,(b1.xy-.5)*1.25,gk);`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
 roughnessFactor=mix(mix(eig.x,1.,.35*gA.b),.92,gk*(1.-step(.001,eig.y)*.4));
 float ggl=step(1.-eig.y,gH(floor(gP.xz*46.)))*gna;roughnessFactor=mix(roughnessFactor,.16,ggl);`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 {float gv=maat_.z*2.1*mix(.55,1.,smoothstep(90.,10.,gaf));vec3 gw=normalize(normalize(gN)+vec3(gnx.x,0.,gnx.y)*gv+ggl*(vec3(gH(floor(gP.xz*46.)+3.),0.,gH(floor(gP.zx*46.)+7.))-.5)*.9);normal=normalize((viewMatrix*vec4(gw,0.)).xyz);}`);
  }; if (w.zout) { // wit zout geeft in de schaduw blauw licht: in de zon zie je er niets van. Verbeeld
    const was = m.onBeforeCompile; m.onBeforeCompile = s => { was(s); s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
 {float gz=smoothstep(.34,.72,vColor.b);totalEmissiveRadiance+=vec3(.022,.115,.36)*gz*(.55+.7*gm);}`).replace('gnx=mix(gnx,(b1.xy-.5)*1.25,gk);', 'gnx=mix(gnx,(b1.xy-.5)*1.25,gk);{float gz=smoothstep(.34,.72,vColor.b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.82,.92)*(.6+.55*ghA),gz*.85);gnx*=1.-.5*gz;}'); }; m.customProgramCacheKey = () => 'grondzout'; }
  if (w.metaal) { m.metalness = w.metaal; m.envMapIntensity = 2.4; } return m;
}
// rots: de breuktextuur van de drie kanten, met stof van de grond op de bovenkant
function rotsMat(w, stofk, o = {}) {
  const ijzig = o.ijs && !w.metaal, m = new T.MeshStandardMaterial({color: 0xffffff, metalness: w.metaal || 0, roughness: ijzig || w.metaal ? .38 : .93, flatShading: !!o.vlak, envMapIntensity: w.metaal ? 2.4 : ijzig ? 1.3 : 1}), u = {tB: {value: kaart(ijzig ? 'ijs' : w.a === 'korst' || w.b === 'korst' ? 'korst' : 'rots')}, kB: {value: new T.Color(...stofk)}, maat_: {value: new T.Vector4(.42, o.stof ?? .75, ijzig ? .5 : 1, 0)}};
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u); VERT(s);
    s.fragmentShader = 'varying vec3 gP;varying vec3 gN;uniform sampler2D tB;uniform vec3 kB;uniform vec4 maat_;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
 vec3 gw=normalize(cross(dFdx(gP),dFdy(gP)));if(dot(gw,gN)<0.)gw=-gw;vec3 gz=abs(gw);vec2 gu=gz.y>gz.x&&gz.y>gz.z?gP.xz:gz.x>gz.z?gP.zy:gP.xy;
 vec4 r1=texture2D(tB,gu*maat_.x),r2=texture2D(tB,gu*maat_.x*3.1+.4);diffuseColor.rgb*=(.34+.95*r1.b)*(.62+.66*r2.b);
 float gs=smoothstep(.5,.85,gw.y+(r1.a-.5)*.5)*maat_.y;diffuseColor.rgb=mix(diffuseColor.rgb,kB*(.7+.55*r2.b),gs);`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 {vec2 gx=((r1.xy-.5)+(r2.xy-.5)*.6)*maat_.z*1.5*(1.-gs*.6);vec3 gt=gz.y>gz.x&&gz.y>gz.z?vec3(gx.x,0.,gx.y):gz.x>gz.z?vec3(0.,gx.y,gx.x):vec3(gx.x,gx.y,0.);normal=normalize((viewMatrix*vec4(normalize(${o.vlak ? 'gw' : 'gN'}+gt),0.)).xyz);}`);
  }; return m;
}

// ---------------------------------------------------------------- rotsvormen
const VORM = {
  blok: (z, d = 0) => Rotsen.brok(T, {z, d: d ? 1 : 3, k: 10, s: [.95, .68, .85], rand: 15, ruw: .13, kreuk: .6}),
  plaat: (z, d = 0) => Rotsen.brok(T, {z, d: d ? 1 : 3, k: 8, s: [1.05, .22, .85], rand: 18, ruw: .1, kreuk: .6, top: .7, laag: d ? 0 : 3, diep: .1}),
  scherf: (z, d = 0) => Rotsen.brok(T, {z, d: d ? 1 : 3, k: 8, s: [.55, .95, .4], rand: 26, ruw: .07, kreuk: .75, plat: 0}),
  rond: (z, d = 0) => Rotsen.brok(T, {z, d: d ? 1 : 3, k: 16, s: [1, .66, .88], rand: 5, ruw: .14, kreuk: .12}),
};
// gladde overgang tussen de vlakken van een bol
function glad(g) { const p = g.attributes.position, n = g.attributes.normal, M = new Map, k = i => `${round(p.getX(i) * 400)},${round(p.getY(i) * 400)},${round(p.getZ(i) * 400)}`; for (let i = 0; i < p.count; i++) { const e = M.get(k(i)) || [0, 0, 0]; e[0] += n.getX(i); e[1] += n.getY(i); e[2] += n.getZ(i); M.set(k(i), e); } for (let i = 0; i < p.count; i++) { const e = M.get(k(i)), l = hypot(...e) || 1; n.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); } return g; }
// verweerde ijstoren: gelaagd, ingevallen en met een afgebroken top
function toren(z) { const R = 22, S = 17, p = [], ix = []; for (let j = 0; j <= R; j++) { const v = j / R, rk = (1 - v) ** .75 * (.8 + .34 * hs(j, z)) + .07, ox = .16 * (ru(v * 3 + z, 1) - .5) * v * 3, oz = .16 * (ru(v * 3, z + 4) - .5) * v * 3; for (let i = 0; i < S; i++) { const a = i / S * 2 * PI, f = rk * (.5 + .62 * ru(cos(a) * 2 + z * 3, sin(a) * 2 + v * 3) + .3 * ru(cos(a) * 5 + z, sin(a) * 5 + v * 9)) * (1 - .13 * hs(j, z + 8)) * (.92 + .16 * hs(i * 3 + j, z)); p.push(cos(a) * f + ox, v * (1 - .06 * hs(i, z)) , sin(a) * f + oz); } } for (let j = 0; j < R; j++) for (let i = 0; i < S; i++) { const a = j * S + i, b = j * S + (i + 1) % S; ix.push(a, a + S, b, b, a + S, b + S); } const c = p.length / 3; p.push(0, .98, 0); for (let i = 0; i < S; i++) ix.push(R * S + i, c, R * S + (i + 1) % S); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); const q = g.toNonIndexed(); q.computeVertexNormals(); return q; }

// ---------------------------------------------------------------- grote werelden: de grond in tegels van 60 meter
// Dichtbij één punt per meter, verder weg grover. Per beeld wordt hooguit één tegel gemaakt, dus het hapert niet.
const D = 60, NT = [50, 20, 8]; // tegelmaat en punten per tegel, van fijn naar grof
const hoogten = (H, X, Z, lv) => { const n = NT[lv], w = n + 3, s = D / n, h = new Float32Array(w * w); for (let j = 0, i = 0; j < w; j++) for (let q = 0; q < w; q++, i++) h[i] = H(X + (q - 1) * s, Z + (j - 1) * s); return h; };
function tegels(S, H, mat, kleur, R, klaar) {
  const L = [], k = new T.Color, m = Math.ceil(R / D), idx = {};
  const index = n => idx[n] ??= (() => { const w = n + 3, a = []; for (let j = 0; j < n + 2; j++) for (let i = 0; i < n + 2; i++) { const q = j * w + i; a.push(q, q + w, q + 1, q + 1, q + w, q + w + 1); } return new T.BufferAttribute(new Uint16Array(a), 1); })();
  // de buitenste rij punten hangt omlaag: zo zie je geen kier tussen fijne en grove tegels
  const bouw = (t, lv) => { const n = NT[lv], w = n + 3, s = D / n, ps = new Float32Array(w * w * 3), ns = new Float32Array(ps.length), cs = new Float32Array(ps.length), h = klaar?.get(t.x + '|' + t.z + '|' + lv) || hoogten(H, t.x, t.z, lv);
    for (let j = 0, i = 0; j < w; j++) for (let q = 0; q < w; q++, i++) { const a = max(1, min(w - 2, q)), b = max(1, min(w - 2, j)), o = b * w + a, x = t.x + (a - 1) * s, z = t.z + (b - 1) * s, y = h[o], rand = a !== q || b !== j; ps.set([x, y - (rand ? 1.2 + lv * 1.4 : 0), z], i * 3); const nx = (h[o - 1] - h[o + 1]) / (2 * s), nz = (h[o - w] - h[o + w]) / (2 * s), l = sqrt(nx * nx + nz * nz + 1); ns.set([nx / l, 1 / l, nz / l], i * 3); kleur(x, z, y, k); cs.set([k.r, k.g, k.b], i * 3); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(ps, 3)); g.setAttribute('normal', new T.BufferAttribute(ns, 3)); g.setAttribute('color', new T.BufferAttribute(cs, 3)); if (lv === 2) return [ps, ns, cs]; g.setIndex(index(n)); const q = new T.Mesh(g, mat); q.receiveShadow = true; S.add(q); t.m[lv] = q; };
  for (let i = -m; i < m; i++) for (let j = -m; j < m; j++) if (hypot((i + .5) * D, (j + .5) * D) < R + D * .7) L.push({x: i * D, z: j * D, m: [], lv: -1, bk: floor(i / 3) + '|' + floor(j / 3)});
  // de verste laag verandert nooit van vorm: per blok van drie bij drie tegels in één opdracht. Alleen de lijst driehoeken wisselt
  const blokken = {}; for (const t of L) (blokken[t.bk] ??= {t: []}).t.push(t); const maakBlok = B => { const w = (NT[2] + 3) ** 2, n = B.t.length, P = new Float32Array(n * w * 3), Q = new Float32Array(n * w * 3), C = new Float32Array(n * w * 3); B.t.forEach((t, i) => { const [a, b, c] = bouw(t, 2); P.set(a, i * w * 3); Q.set(b, i * w * 3); C.set(c, i * w * 3); t.nr = i; t.B = B; }); const g = new T.BufferGeometry; g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(Q, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3)); B.ix = index(NT[2]).array; g.setIndex(new T.BufferAttribute(new Uint16Array(n * B.ix.length), 1)); g.computeBoundingSphere(); B.w = w; B.q = new T.Mesh(g, mat); S.add(B.q); }; const legBlok = B => { const a = B.q.geometry.index, l = B.ix.length; let k = 0; for (const t of B.t) if (t.lv === 2) for (let i = 0; i < l; i++) a.array[k++] = B.ix[i] + t.nr * B.w; B.q.geometry.setDrawRange(0, k); B.q.visible = k > 0; a.needsUpdate = true; B.vuil = 0; };
  for (const k in blokken) maakBlok(blokken[k]); const toon = (t, lv) => { if (lv < 2 && !t.m[lv]) bouw(t, lv); t.m.forEach((q, i) => q && (q.visible = i === lv)); if (lv === 2 || t.lv === 2 || t.lv < 0) t.B.vuil = 1; t.lv = lv; }; let eerste = true; const ruim = window.Rijk?.klf ? 12 : 0; // een kloof heeft scherpe randen: daar blijft het fijne raster verder doorlopen
  return (x, z) => { let best = null, bd = 1e9, b = 0; for (const t of L) { const d = max(Math.abs(t.x + D / 2 - x), Math.abs(t.z + D / 2 - z)) - D / 2, lv = d < (t.lv === 0 ? 34 : 24) + ruim ? 0 : d < (t.lv === 1 ? 135 : 120) ? 1 : 2; if (d > 170 && t.m[0]) { t.m[0].geometry.dispose(); S.remove(t.m[0]); t.m[0] = null; } if (lv === t.lv) continue; if (eerste || lv === 2 || t.m[lv]) toon(t, lv); else if (d < bd) { bd = d; best = t; b = lv; } } if (best) toon(best, b); eerste = false; for (const k in blokken) if (blokken[k].vuil) legBlok(blokken[k]); };
}

// ---------------------------------------------------------------- kleine werelden: één raster, maar alleen tekenen wat voor de camera ligt
// Het raster (96.800 driehoeken) blijft zoals het is. Per beeld kiezen we uit 11 bij 11 vakken wat in beeld kan komen, en ver weg slaan we om en om een punt over. Alles samen blijft één tekenopdracht:
// alleen de lijst driehoeken wisselt. Naast een grof vak slaat een fijn vak op de rand dezelfde punten over, dus er zijn geen kieren.
const VAK = 20, FIJN = 50;
function snij(S, g, n) {
  const w = n + 1, m = n / VAK, P = g.attributes.position, V = [], at = g.index, uit = at.array; at.setUsage(T.DynamicDrawUsage); g.computeBoundingSphere();
  for (let b = 0; b < m; b++) for (let a = 0; a < m; a++) { const p = (b * VAK) * w + a * VAK, q = p + VAK * w + VAK, x0 = P.getX(p), x1 = P.getX(q), z0 = P.getZ(p), z1 = P.getZ(q); V.push({a, b, x: (x0 + x1) / 2, z: (z0 + z1) / 2, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2, r: hypot(x1 - x0, z1 - z0) / 2, grof: false, l: {}}); }
  const lijst = (v, kant) => v.l[kant] ??= (() => { const s = kant === 16 ? 2 : 1, i0 = v.a * VAK, j0 = v.b * VAK, l = new Uint16Array((VAK / s) ** 2 * 6); let k = 0;
    // kant: 1 links, 2 rechts, 4 boven, 8 onder ligt een grof vak
    const punt = (i, j) => { if (i & 1 && (kant & 4 && j === 0 || kant & 8 && j === VAK)) i--; if (j & 1 && (kant & 1 && i === 0 || kant & 2 && i === VAK)) j--; return (j0 + j) * w + i0 + i; };
    for (let j = 0; j < VAK; j += s) for (let i = 0; i < VAK; i += s) { const a = punt(i, j), b = punt(i, j + s), c = punt(i + s, j), d = punt(i + s, j + s); l[k++] = a; l[k++] = b; l[k++] = c; l[k++] = c; l[k++] = b; l[k++] = d; } return l; })();
  let X = 1e9, Z = 0, A = 0, H = 0; const doe = cam => {
    const c = Rotsen.zicht(T, cam); let da = abs(c.a - A) % (2 * PI); if (da > PI) da = 2 * PI - da; if (hypot(c.x - X, c.z - Z) < 2 && da < .08 && abs(c.h - H) < .04) return; X = c.x; Z = c.z; A = c.a; H = c.h;
    const h = H + .16, ks = sin(h), kc = cos(h), sx = sin(A), cz = cos(A); let k = 0;
    for (const v of V) { const d = hypot(max(0, abs(v.x - X) - v.hx), max(0, abs(v.z - Z) - v.hz)); v.grof = d > (v.grof ? FIJN - 6 : FIJN); }
    for (const v of V) { if (h < PI / 2) { const dx = v.x - X, dz = v.z - Z, vo = dx * sx + dz * cz, zij = abs(dx * cz - dz * sx); if (vo * ks - zij * kc < -v.r - 3) continue; }
      const {a, b} = v, G = (i, j) => i >= 0 && j >= 0 && i < m && j < m && V[j * m + i].grof, l = lijst(v, v.grof ? 16 : (G(a - 1, b) && 1) | (G(a + 1, b) && 2) | (G(a, b - 1) && 4) | (G(a, b + 1) && 8)); uit.set(l, k); k += l.length; }
    at.clearUpdateRanges(); at.addUpdateRange(0, k); at.needsUpdate = true; g.setDrawRange(0, k); };
  // vlak voor elk beeld, met de camera die echt gebruikt wordt (ook in de fotostand en bij het opstijgen). Wie zelf iets aan de wereld hangt, gaat eerst: hij kan de camera nog verzetten
  let eerst = null; const haak = (r, s, cam) => { eerst?.(r, s, cam); doe(cam); }; Object.defineProperty(S, 'onBeforeRender', {configurable: true, enumerable: true, get: () => haak, set: f => { eerst = f === haak ? null : f; }});
}

// de plaatjes van deze grond alvast uitrekenen, met een adempauze ertussen (elk plaatje is een kwart miljoen punten)
// ook de hoogte van de grond, het meeste rekenwerk van een landing (tot 50.000 punten), in stukjes. maak krijgt het antwoord terug als 'hoog'
async function klaarzet(T_, p, sc, even, H, M) { T = T_; let hoog = null;
  if (H && M === 1) { const n = 220; hoog = new Float32Array((n + 1) ** 2); for (let j = 0, i = 0; j <= n; j++) { for (let q = 0; q <= n; q++, i++) hoog[i] = H(rij(q / n * 2 - 1), rij(j / n * 2 - 1)); if (j % 4 === 3) await even(); } }
  else if (H) { hoog = new Map; const R = 168 * M + 26, m = Math.ceil(R / D); for (let i = -m; i < m; i++) for (let j = -m; j < m; j++) { const x = i * D, z = j * D; if (hypot(x + D / 2, z + D / 2) >= R + D * .7) continue; const d = max(abs(x + D / 2), abs(z + D / 2)) - D / 2; for (const lv of d < 34 ? [2, 0] : d < 120 ? [2, 1] : [2]) hoog.set(x + '|' + z + '|' + lv, hoogten(H, x, z, lv)); await even(); } }
  const w = kies(p, sc), ijs = (w.st || []).some(q => q[0] === 'scherf'); for (const n of new Set([w.a, w.b, w.a === 'korst' || w.b === 'korst' ? 'korst' : 'rots', ...(ijs ? ['ijs'] : [])])) { if (!cache.has(n)) for (const _ of teken(n)) await even(); await even(); } return hoog; }
const rij = u => 200 * (.4 * u + .6 * u * u * u); // fijn bij de lander, grof aan de rand
// ---------------------------------------------------------------- neerzetten
// s: {S, H, p, sc, lijn, grond}. Geeft {blok, licht} terug: waar je tegenaan loopt.
function maak(T_, {S, H, p, sc, lijn, grond, M = 1, hoog, dr = 0}) {
  T = T_; const w = kies(p, sc), z0 = sc.zaad || 0, kl = a => new T.Color().setRGB(...a.map(x => klem(x))), A = kl(sc.ga), B = kl(sc.gb), blok = [];
  const f3 = (x, z) => .55 * ru(x, z) + .28 * ru(x * 2.1 + 3, z * 2.1) + .17 * ru(x * 4.3, z * 4.3 + 7), Q = p.wereld || p.bron, lo = A.clone().multiplyScalar(1.3 * (w.hel || 1)), hi = B.clone().multiplyScalar(1.25 * (w.hel || 1));
  const [ox, oz] = sc.off || [0, 0], kleur = (x, z, y, k) => { x += ox; z += oz;
      let m = klem((f3(x * .05 + 9 + z0, z * .05) - .3) * 2 + y * .03); k.copy(lo).lerp(hi, m);
      // grote kleurvlekken die bij de wereld horen
      if (Q === 'Io') { const r = f3(x * .02 + 4, z * .02); k.lerp(kl([.86, .84, .72]), stap(.66, .8, r) * .7); k.lerp(kl([.55, .2, .05]), stap(.42, .3, r) * .75); }
      if (Q === 'Pluto') k.lerp(kl([.34, .13, .06]), stap(.52, .68, f3(x * .016 + 7, z * .016)) * .85);
      if (Q === 'Mercury') k.lerp(kl([.5, .5, .54]), stap(.6, .78, f3(x * .03, z * .03 + 5)) * .5);
      if (Q === 'Mars') k.lerp(kl([.17, .1, .08]), stap(.57, .72, f3(x * .018 + 2, z * .018)) * .6);
      if (lijn) { const a = abs(f3(x * .022 + z0, z * .022) - .5), b = abs(ru(x * .05 + 7, z * .02 + 3) - .5); k.lerp(lijn, max(exp(-a * 46) * .85, exp(-b * 60) * .5)); }
      sc.tint?.(x - ox, z - oz, k); // eigen tint per streek (rijke werelden)
  };
  if (M === 1) { // fijn raster bij de lander, grof aan de rand
    const n = 220, as = rij, ps = new Float32Array((n + 1) ** 2 * 3), cs = new Float32Array(ps.length), ix = new Uint16Array(n * n * 6), k = new T.Color;
    for (let j = 0, i = 0; j <= n; j++) for (let q = 0; q <= n; q++, i++) {
      const x = as(q / n * 2 - 1), z = as(j / n * 2 - 1), y = hoog ? hoog[i] : H(x, z); ps[i * 3] = x; ps[i * 3 + 1] = y; ps[i * 3 + 2] = z;
      kleur(x, z, y, k);
      cs[i * 3] = k.r; cs[i * 3 + 1] = k.g; cs[i * 3 + 2] = k.b;
    }
    for (let j = 0, i = 0; j < n; j++) for (let q = 0; q < n; q++) { const a = j * (n + 1) + q, b = a + n + 1; ix[i++] = a; ix[i++] = b; ix[i++] = a + 1; ix[i++] = a + 1; ix[i++] = b; ix[i++] = b + 1; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(ps, 3)); g.setAttribute('color', new T.BufferAttribute(cs, 3)); g.setIndex(new T.BufferAttribute(ix, 1)); g.computeVertexNormals(); const m = new T.Mesh(g, grondMat(w)); m.receiveShadow = true; m.name = 'grond'; S.add(m); snij(S, g, n);
  }
  const vloer = M > 1 ? tegels(S, H, grondMat(w), kleur, 168 * M + 26, hoog) : null;
  const stofk = sc.ga.map((x, i) => x * .5 + sc.gb[i] * .6), kr = kl(w.kr || stofk), o = new T.Object3D, c = new T.Color, hel = (x, z) => hypot(H(x + .5, z) - H(x - .5, z), H(x, z + .5) - H(x, z - .5));
  const reg = [], stuks = [], zet = (g, m, lijst, sch = 19, ver = 170) => { const items = lijst.map(([x, z, r, diep, plat, zd]) => { let n_ = 0; const random = () => zd == null ? Wereldplek.r() : hs(zd * 97, ++n_); o.position.set(x, H(x, z) + r * diep, z); o.rotation.set(plat ? (random() - .5) * .16 : (random() - .5) * .7, random() * 6.3, plat ? (random() - .5) * .16 : (random() - .5) * .7); o.scale.set(r * (.85 + random() * .35), r * (.8 + random() * .35), r * (.85 + random() * .35)); o.updateMatrix(); const e = {x, z, r, m: o.matrix.clone(), c: c.copy(kr).multiplyScalar(.72 + random() * .6).clone()}; reg.push(e); return e; }); stuks.push(new Rotsen.Stuks(T, S, {items, mat: m, naam: 'rots', schaduw: sch, lod: g.length > 1 ? [[g[0], q => 10 + q * 9], [g[1], q => min(ver, 20 + q * 95)]] : [[g[0], ver]]})); };
  // rotsvelden: hoopjes van groot naar klein, met kale stukken ertussen
  for (const [soort, n, r1, r2] of w.st) {
    const ijs = soort === 'scherf', mat = rotsMat(w, stofk, {ijs, stof: ijs ? .35 : .8}), L = [[], [], []]; let hx = 0, hz = 0, hr = 1;
    for (let i = 0; i < n; i++) { if (i % 11 === 0) { let ok = 0; for (let t = 0; t < 12; t++) { const r = 14 + sqrt(random()) * 108, a = random() * 2 * PI; if (ok) continue; hx = cos(a) * r; hz = sin(a) * r; ok = hel(hx - ox, hz - oz) < .7; } hr = 3 + random() * 7; } const eerst = i % 11 === 0, los = random() < .22, a = random() * 2 * PI, d = (eerst ? 0 : 1) * hr * (.3 + random()), x_ = los ? cos(a) * (12 + sqrt(random()) * 112) : hx + cos(a) * d, z_ = los ? sin(a) * (12 + sqrt(random()) * 112) : hz + sin(a) * d, r = eerst ? r2 * (.6 + random() * .4) : r1 + (r2 - r1) * .62 * random() ** (p.k === 'puin' ? 1.7 : 2.3), dp = random(), [x, z] = Wereldplek.naar({off: sc.off}, x_, z_, 126); if (hypot(x, z) < 8 + r) continue; L[i % 3].push([x, z, r, soort === 'plaat' ? .06 : ijs ? .28 : .12 + dp * .2, soort === 'plaat', dp]); if (r > .55 && soort !== 'plaat') blok.push([x, z, r * (ijs ? .7 : .85)]); }
    for (const l of [L[0], L[1].concat(L[2])]) if (l.length) { const z_ = (l === L[0] ? 3 : 10) + soort.length; zet([VORM[soort](z_), VORM[soort](z_, 1)], mat, l); }
  }
  { // losse keitjes en gruis waar je loopt: veel en klein
    const ijs = w.st[0]?.[0] === 'scherf', g = Rotsen.brok(T, {z: 4, d: 0, s: [1, .7, .85], kreuk: .6}), m = new T.MeshStandardMaterial({color: 0xffffff, roughness: ijs ? .4 : .95, }), l = [];
    for (let i = 0, hx = 0, hz = 0; i < 1700; i++) { if (i % 24 === 0) { const r = 6 + sqrt(random()) * 84, a = random() * 2 * PI; hx = cos(a) * r; hz = sin(a) * r; } const a = random() * 2 * PI, v = i % 24 < 17, d = v ? random() * 4.5 : 4 + sqrt(random()) * 82, x = (v ? hx : 0) + cos(a) * d, z = (v ? hz : 0) + sin(a) * d; if (hypot(x, z) > 4) l.push([x, z, .025 + random() ** 3.4 * .2, .25, false]); } zet([g], m, l, 0, 34);
  }
  // groot land: rotsvelden verder weg, per vak van 90 meter, zodat alleen tekent wat dichtbij is
  if (M > 1) { const rand = 136 * M;
    for (const [soort, n, r1, r2] of w.st) { const ijs = soort === 'scherf'; const mat = rotsMat(w, stofk, {ijs, stof: ijs ? .35 : .8}), G = [VORM[soort](3 + soort.length), VORM[soort](3 + soort.length, 1)], l_ = []; const aantal = round(min(n, 150) * (M * M - 1) * .62); let hx = 0, hz = 0, hr = 1; for (let i = 0; i < aantal; i++) { const eerst = i % 9 === 0; if (eerst) { const r = sqrt(.12 / M + random() * (1 - .12 / M)) * rand, a = random() * 2 * PI; hx = cos(a) * r; hz = sin(a) * r; hr = 4 + random() * 9; } const a = random() * 2 * PI, d = eerst ? 0 : hr * (.3 + random()), r = eerst ? r2 * (.8 + random() * .9) : r1 + (r2 - r1) * .7 * random() ** 2, dp = random(), [x, z] = Wereldplek.naar({off: sc.off}, hx + cos(a) * d, hz + sin(a) * d, rand); if (hypot(x, z) < 104) continue; l_.push([x, z, r, soort === 'plaat' ? .06 : ijs ? .28 : .15 + dp * .15, soort === 'plaat', dp]); if (r > .5) blok.push([x, z, r * .86]); } if (l_.length) zet(G, mat, l_); } }
  const volg = (x, z, cam, k, diep) => { if (!diep) vloer?.(x, z); if (cam) { const c = Rotsen.zicht(T, cam); for (const q of stuks) q.tik(c.x, c.z, c.a, c.h, k); } else for (const q of stuks) q.tik(x, z, 0, PI, 1); }; volg(0, 0);
  // weerschijn van de planeet aan de hemel, en wat extra licht uit de ruimte
  if (w.weer && sc.bol) { const q = new T.DirectionalLight(w.weer[0], w.weer[1]); q.position.set(...sc.bol).multiplyScalar(50); S.add(q); }
  for (const q of blok) q.rots = 1;
  // haal stenen weg die in iets staan dat later wordt neergezet, en hun botsing ook
  const vrij = (x, z, R) => { const w = []; for (const e of reg) if (!e.weg && hypot(e.x - x, e.z - z) < R + e.r) { e.weg = 1; w.push(e); } for (const q of stuks) q.vuil = 1; for (let i = blok.length - 1; i >= 0; i--) { const b = blok[i]; if (b.rots && (hypot(b[0] - x, b[1] - z) < R + b[2] * .6 || w.some(e => hypot(b[0] - e.x, b[1] - e.z) < .06))) blok.splice(i, 1); } }; /* een steen die weggaat, neemt zijn botsing mee */
  const uit = {vrij, blok, volg, stuks, vul: w.vul, rots: (k, opt) => rotsMat(w, stofk, opt), stofk};
  if (!Blij.nu) blikvanger(p, {S, H, sc, blok, stofk, dr}, M); return uit;
}
// losse steen in elke kleur, voor vondsten en herkenningspunten. Met fijne breuken, ook van dichtbij.
const brokken = []; function steen_(T_, r, k, z) { T = T_; const n = ((z | 0) % 7 + 7) % 7, gr = r > .9 ? 7 : 0; brokken[n + gr] ??= Rotsen.brok(T, {z: n * 5 + 2, d: gr ? 6 : 3, k: 11, s: [1, .8, .92], rand: 14, ruw: .15, kreuk: .5}); const c = new T.Color(k), licht = c.r + c.g + c.b > 1.7; const m = rotsMat({a: '', b: ''}, [c.r, c.g, c.b], {stof: .25, ijs: licht}); m.color.copy(c).multiplyScalar(1.25); const q = new T.Mesh(brokken[n + gr].clone().scale(r, r, r), m); q.castShadow = q.receiveShadow = true; return q; }
// ---------------------------------------------------------------- blikvangers: één groot landschap dat je bij de landing meteen ziet
// f geeft de hoogte op (x, z) rond het midden, k de kleur. Het raster ligt buiten het gebied waar je loopt.
function berg(w, b, d, nx, nz, f, k, schaal = 5) { const g = new T.PlaneGeometry(b, d, nx, nz); g.rotateX(-PI / 2); const q = g.attributes.position, c = []; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i), y = f(x, z); q.setY(i, y); c.push(...k(x, z, y)); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return new T.Mesh(g, grondMat({...w, sa: w.sa * schaal, sb: w.sb * schaal, n: w.n * 1.2})); }
const f4 = (x, z) => .5 * ru(x, z) + .27 * ru(x * 2.1 + 3, z * 2.1) + .15 * ru(x * 4.3, z * 4.3 + 7) + .08 * ru(x * 8.7, z * 8.7);
const BLIK = {
  // Ahuna Mons: een losse berg van bijna vier kilometer hoog, met lichte strepen op steile flanken
  ceres(w) { const m = berg(w, 190, 190, 62, 62, (x, z) => { const r = hypot(x, z * 1.15) / 72 + .13 * (f4(x * .05, z * .05) - .5); return 58 * (1 - stap(.34, 1, r)) + 3.5 * f4(x * .09, z * .09) - 4 - 10 * stap(1, 1.3, r); }, (x, z, y) => { const a = Math.atan2(z, x), fl = stap(8, 22, y) * stap(56, 44, y), s = stap(.48, .66, ru(a * 17, y * .025)) * fl, q = .11 + .07 * f4(x * .1, z * .1) + .62 * s; return [q, q * (1 + .1 * s), q * (1.04 + .28 * s)]; }, 4); m.position.set(62, 0, 176); return [m]; },
  // lichte, gegroefde banden die trapsgewijs omhoog komen, zoals in Uruk Sulcus
  Ganymede(w) { const m = berg(w, 420, 130, 210, 90, (x, z) => { const u = klem((z + 60) / 115), p = u * 7.5 + .55 * ru(x * .02, 3) + .16 * ru(x * .09, u * 9), s = abs(p - floor(p) - .5) * 2; return 46 * u ** 1.3 * (.8 + .4 * ru(x * .012, 8)) + 7.5 * gl(s) * stap(0, .12, u) + 2.2 * f4(x * .12, z * .12) - 7; }, (x, z) => { const u = klem((z + 60) / 115), p = u * 7.5 + .55 * ru(x * .02, 3) + .16 * ru(x * .09, u * 9), s = abs(p - floor(p) - .5) * 2, q = .1 + .5 * gl(s) ** 1.6; return [q * .98, q * .97, q * .95]; }, 3); m.position.set(10, 0, 186); return [m]; },
  // een rupes: de korst schoof over zichzelf toen Mercurius afkoelde en kromp
  Mercury(w) { const m = berg(w, 440, 130, 200, 90, (x, z) => { const rand = -22 + 26 * ru(x * .013, 5) + 9 * ru(x * .06, 9); return 46 * stap(rand - 15, rand + 9, z) * (.82 + .3 * ru(x * .01, 2)) + 4 * f4(x * .06, z * .06) + 3 * f4(x * .2, z * .05) - 6; }, (x, z, y) => { const q = .16 + .2 * f4(x * .07, z * .07) + .05 * sin(y * .9); return [q * 1.08, q * .95, q * .82]; }, 4); m.position.set(20, 0, 178); m.rotation.y = -.5; return [m]; },
  // chaosterrein: schollen zo groot als huizen die ooit losbraken, kantelden en weer vastvroren
  Europa(w, s) { const l = [], m = rotsMat(w, s.stofk, {ijs: true, stof: .55}); m.color.setRGB(.66, .78, .88); for (let i = 0; i < 17; i++) { const a = (hs(i, 1) - .5) * 1.5, d = 139 + hs(i, 2) * 26, g = Rotsen.brok(T, {z: i + 20, d: 6, k: 8, s: [1, .26, .8], rand: 24, ruw: .1, kreuk: .7, plat: 0, top: .7}), q = new T.Mesh(g, m), r = 13 + hs(i, 3) ** 2 * 22; q.position.set(sin(a) * d, 5 + r * .16, cos(a) * d); q.scale.set(r, r * 1.5, r * .8); q.rotation.set((hs(i, 4) - .35) * .95, hs(i, 5) * 6, (hs(i, 6) - .5) * .8); l.push(q); } return l; },
  // de rand van een oude krater: gelaagd, met puin eronder, en links het hoogst. Ver weg is de lucht ervoor lichter
  Mars(w, s) { const ml = s.sc.ml, hg = ml ? ml.berg : 1, sp = ml ? ml.spiegel : 1, zd = ml ? ml.zaad % 97 : 0; if (!hg) return []; const lo = s.sc.lo || [.7, .5, .34], m = berg(w, 330, 100, ml ? 96 : 128, ml ? 26 : 38, (x, z) => { x *= sp; const top = 13 + 43 * stap(-70, 45, x) * stap(170, 95, x), v = 9 * (ru(x * .05, 3 + zd) - .5) + 16 * abs(ru(x * .022, 7 + zd) - .5), t = klem((z + 34 + v) / 46), u = .34 * stap(0, .5, t) + .4 * stap(.5, .62, t) + .26 * stap(.7, .8, t); return top * u * hg + 2 * f4(x * .1, z * .1) - 6; }, (x, z, y) => { const b = .5 + .5 * sin(y * .95 + 2 * ru(x * .03, 1)), q = .55 + .5 * f4(x * .08, z * .08), d = .3; return [.4 + .16 * b, .17 + .09 * b, .1 + .05 * b].map((k, i) => k * q * (1 - d) + lo[i] * d * .8); }, 5); m.material.fog = false; m.position.set(66, 0, 172); return [m]; },
  // Rheasilvia: een wand van kilometers hoog, met lichte en donkere banen die van de rand naar beneden zijn gegleden
  vesta(w) { const m = berg(w, 470, 120, 210, 38, (x, z) => { const top = 24 + 32 * stap(-120, 60, x) + 9 * ru(x * .03, 2), v = 13 * (ru(x * .035, 5) - .5) + 5 * (ru(x * .13, 9) - .5); return top * (.25 * stap(-46 + v, -14 + v, z) + .75 * stap(-20 + v, 8 + v, z)) + 3 * f4(x * .1, z * .1) - 14; }, (x, z, y) => { const p = x + y * .22, s = ru(p * .085, 3), t = ru(p * .21, 8 + y * .01), h = stap(4, 20, y), l = stap(.56, .68, s * .7 + t * .3) * h, d = stap(.5, .38, s * .75 + t * .25) * h, q = .15 + .06 * f4(x * .1, z * .1) + .42 * l - .11 * d; return [q * 1.03, q, q * .92]; }, 3); m.position.set(20, 0, 158); return [m]; },
  // Verona Rupes: misschien wel de hoogste klif die we kennen, zo'n twintig kilometer lichte ijswand met groeven van boven naar beneden
  miranda(w) { const m = berg(w, 380, 90, 128, 38, (x, z) => { const top = 14 + 58 * stap(75, 8, x) + 6 * ru(x * .03, 4), v = 12 * (ru(x * .045, 5) - .5) + 5 * abs(ru(x * .16, 9) - .5); return top * stap(-16 + v, 6 + v, z) + 3 * f4(x * .1, z * .1) - 9; }, (x, z, y) => { const g = ru(x * .3, 2 + y * .012), h = stap(2, 14, y), q = .26 + .1 * f4(x * .1, z * .1) + h * (.18 + .4 * stap(.35, .75, g)); return [q * .94, q * .98, q * 1.04]; }, 4); m.position.set(-24, 0, 168); m.rotation.y = .3; return [m]; },
  // twee koepels van gestold metaal. Of Psyche ooit ijzervulkanen had, is een idee van onderzoekers dat nog niet is bewezen
  psyche(w) { return [[60, 150, 66, 50, 4], [-84, 176, 58, 30, 9]].map(([X, Z, R, h, i]) => { const m = berg(w, R * 2.5, R * 2.5, 74, 74, (x, z) => { const r = hypot(x, z) / R, a = Math.atan2(z, x), g = abs(ru(a * 4 + i, r * 2.2) - .5); return h * ((1 - stap(.06, 1.05, r)) ** 1.25 - .28 * stap(.2, .08, r)) + 5 * (1 - min(1, r)) * r * 4 * (.25 - g) + 1.4 * f4(x * .1, z * .1) - 5 - 9 * stap(1, 1.25, r); }, (x, z, y) => { const r = hypot(x, z) / R, a = Math.atan2(z, x), s = stap(.1, .02, abs(ru(a * 4 + i, r * 2.2) - .5)), q = .42 + .2 * f4(x * .1, z * .1) + .3 * s; return [q * 1.12, q * .84, q * .54]; }, 3); m.position.set(X, 0, Z); return m; }); },
  // Benben Saxum: een steen van tientallen meters, groter dan een huis, op een wereld van 500 meter
  puin(w, s) { const m = rotsMat(w, s.stofk, {stof: .3}); m.color.setRGB(.2, .19, .18); const l = []; for (const [x, z, r, i] of [[17, 42, 12, 4], [-19, 34, 5, 9], [40, 26, 4, 13], [-34, 8, 6, 17]]) { const q = new T.Mesh(Rotsen.brok(T, {z: i, d: 9, k: 13, s: [1, .85, .95], rand: 16, ruw: .22, kreuk: .5}), m); const c = cos(s.dr || 0), e = sin(s.dr || 0), X = x * c + z * e, Z = z * c - x * e; q.scale.setScalar(r); q.position.set(x, s.H(X, Z) + r * .42, z); q.rotation.set(.3, i, .2); l.push(q); s.blok.push([X, Z, r * .86]); } return l; },
};
// Ceres: een felle vlek zout op de donkere vlakte, zoals in de krater Occator. Hij ligt op de grond, je loopt er gewoon overheen
function zoutvlek(s) { const c = cos(s.dr || 0), e = sin(s.dr || 0), P = [], C = [], ix = [], nr = 14, na = 44; for (const [X0, Z0, R, z] of [[17, 62, 15, 1], [36, 84, 8, 5], [-9, 88, 6, 8]]) { const b = P.length / 3; for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) { const a = j / na * 2 * PI, r = i / nr, q = R * r * (.62 + .8 * ru(cos(a) * 1.7 + 5 + z, sin(a) * 1.7 + 5)), x = X0 + cos(a) * q, y = Z0 + sin(a) * q, X = x * c + y * e, Z = y * c - x * e, k = .8 + .2 * ru(X * 1.3, Z * 1.3); P.push(X, s.H(X, Z) + .5 * (1 - r ** 3) - .14, Z); C.push(k, k * .99, k * .95); } for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const q = b + i * (na + 1) + j; ix.push(q, q + 1, q + na + 1, q + 1, q + na + 2, q + na + 1); } } const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshStandardMaterial({vertexColors: true, roughness: .8, emissive: 0x3f8cff, emissiveIntensity: .42, side: 2})); m.receiveShadow = true; m.name = 'zout'; s.S.add(m); }
function blikvanger(p, s, M = 1) { const k = p.k === 'puin' ? BLIK[p.bron] ? p.bron : 'puin' : p.wereld || p.bron, f = BLIK[k]; if (k === 'ceres') zoutvlek(s); if (!f) return; const dr = s.dr || 0, G = new T.Group; G.rotation.y = dr; s.S.add(G); for (const m of f(kies(p, s.sc), s)) { m.castShadow = k === 'puin'; m.receiveShadow = k === 'puin'; if (k !== 'puin' && M > 1) { m.position.multiplyScalar(M); m.scale.multiplyScalar(M); } G.add(m); } }
return {klaarzet, blikvanger, steen: steen_, maak, vorm, kies, toren: (T_, z) => { T = T_; return toren(z); }, blokvorm: (T_, z, d = 8) => { T = T_; return Rotsen.brok(T, {z, d, k: 11, s: [1, .74, .9], rand: 15, ruw: .17, kreuk: .5}); }, SOORT, kaart};
})();
