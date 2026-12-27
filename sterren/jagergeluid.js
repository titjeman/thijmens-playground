// Stemmen: elke jager en elk dier heeft één eigen klank, opgebouwd uit lagen (ruis door filters, trage tonen, tikken, resonanties) in plaats van één kale toon.
// Alles gaat door dezelfde ruimte: ver weg is doffer, zachter en galmt meer, en het komt uit de richting waar het gebeurt.
// Zuinig: hooguit een paar keer per tocht, en alleen als er echt iets gebeurt (zie mag). reken() rekent een klank uit zonder luidspreker, voor klanktest.py.
const Roep = (() => {
const {min, max, sin, PI, abs, exp, pow} = Math;
// vast toeval: dezelfde klank klinkt elke keer bijna hetzelfde, zodat je hem leert kennen
const dobbel = z => () => (z = z * 16807 % 2147483647) / 2147483647;
let IR = new WeakMap, RUIS = null;
const ruisB = ac => { if (!RUIS) { const b = ac.createBuffer(1, 64000, 32000), d = b.getChannelData(0), r = dobbel(77); for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1; RUIS = b; } return RUIS; }; // één ruis voor alles
// galm: ruis die uitsterft, zonder hoog
const galm = ac => { if (!IR.has(ac)) { const n = ac.sampleRate * 2.1 | 0, b = ac.createBuffer(2, n, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k), r = dobbel(91 + k * 13); let l = 0, e = 0; for (let i = 0; i < n; i++) { const t = i / ac.sampleRate; l += (r() * 2 - 1 - l) * (.32 * exp(-t * 1.5) + .04); d[i] = l * exp(-t * 2.5) * min(1, t * 60); e += d[i] * d[i]; } e = 1 / Math.sqrt(e || 1); for (let i = 0; i < n; i++) d[i] *= e; } IR.set(ac, b); } return IR.get(ac); };
// de gereedschapskist voor één klank: begint op t0, alles naar 'uit'
function kist(ac, uit, t0, zaad = 5, eind = 12) {
  const r = dobbel(zaad * 131 + 7);
  // elke laag zwelt aan (nooit korter dan 20 ms) en sterft uit
  const env = (t, a, h, d, v) => { const g = ac.createGain(), p = g.gain; a = max(.02, a); p.setValueAtTime(0, t0 + t); p.linearRampToValueAtTime(v, t0 + t + a); p.setValueAtTime(v, t0 + t + a + h); p.setTargetAtTime(0, t0 + t + a + h, d / 4); return g; };
  const af = (f, type, q = .7) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  const glij = (p, l, t, duur) => { p.setValueAtTime(l[0], t0 + t); l.slice(1).forEach((f, i) => p.exponentialRampToValueAtTime(max(.01, f), t0 + t + duur * (i + 1) / (l.length - 1))); };
  const bibber = (doel, hz, diep) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz; g.gain.value = diep; o.connect(g).connect(doel); o.start(t0); o.stop(t0 + eind); };
  const slaap = (g, hz, diep, vorm = 'sine') => { const k = ac.createGain(), o = ac.createOscillator(), q = ac.createGain(); k.gain.value = 1 - diep / 2; o.type = vorm; o.frequency.value = hz; q.gain.value = diep / 2; o.connect(q).connect(k.gain); o.start(t0); o.stop(t0 + eind); g.connect(k); return k; };
  const K = {r, env, af,
    // f: vaste hoogte of lijst waar de toon langs glijdt. lp: doffer maken. tr: [snelheid, diepte] van een trilling, am: idem voor de sterkte
    toon({t = 0, f = 100, vorm = 'sine', a = .08, h = .2, d = .6, v = .3, lp, tr, am, naar = uit, vast}) { const l = [].concat(f), duur = a + h + d * .7; if (l[0] < 105 && naar === uit && !vast) { K.toon({t, f: l.map(q => q * 3), vorm: 'triangle', a, h, d: d * .8, v: v * .3, am, lp: 900, vast: 1}); v *= .5; } const o = ac.createOscillator(); o.type = vorm; glij(o.frequency, l.length > 1 ? l : [l[0], l[0]], t, duur); if (tr) bibber(o.frequency, tr[0], l[0] * tr[1]); let g = o; if (lp) { const q = af(lp, 'lowpass', .6); g.connect(q); g = q; } if (am) g = slaap(g, ...am); const e = env(t, a, h, d, v); g.connect(e); e.connect(naar); o.start(t0 + t); o.stop(t0 + t + a + h + d * 1.6); },
    ruis({t = 0, f = 400, q = 1, type = 'bandpass', a = .1, h = .2, d = .6, v = .3, am, sn = 1, naar = uit}) { const s = ac.createBufferSource(), b = af(400, type, q), l = [].concat(f), duur = a + h + d * .7; s.buffer = ruisB(ac); s.loop = true; s.playbackRate.value = sn; glij(b.frequency, l.length > 1 ? l : [l[0], l[0]], t, duur); let g = s.connect(b); if (am) g = slaap(g, ...am); const e = env(t, a, h, d, v); g.connect(e); e.connect(naar); s.start(t0 + t, r() * 1.4); s.stop(t0 + t + a + h + d * 1.6); },
    // metaal, glas of hout: een rijtje eigen tonen die elk op hun eigen tempo uitsterven
    slag({t = 0, f = 200, p = [1, 2.76, 5.4], d = .8, v = .3, a = .02, lp = 2400, naar = uit}) { p.forEach((m, i) => { if (f * m < 2700) K.toon({t: t + i * .004, f: f * m * (1 + (r() - .5) * .006), a, h: 0, d: d / (1 + i * .7), v: v / (1 + i * 1.1), lp, naar}); }); },
    // heel veel kleine korrels: gruis, knetteren, ijs
    korrels({t = 0, over = 1, n = 30, f = [200, 600], q = 5, d = .05, v = .2, op = 1, naar = uit}) { for (let i = 0; i < n; i++) { const u = pow(i / n, op); K.ruis({t: t + u * over + r() * .03, f: f[0] * pow(f[1] / f[0], r()), q, a: .02, h: 0, d: d * (.6 + r()), v: v * (.4 + .6 * r()) * (.5 + .5 * sin(u * PI)), naar}); } },
    // twee klinkerfilters: maakt van een zaagtand een keel
    keel(f1, f2, naar = uit) { const i = ac.createGain(), a = af(f1, 'bandpass', 4), b = af(f2, 'bandpass', 6), g = ac.createGain(), z = af(420, 'lowpass', .5), k = ac.createGain(); g.gain.value = .5; k.gain.value = .35; i.connect(a).connect(naar); i.connect(b).connect(g).connect(naar); i.connect(z).connect(k).connect(naar); return i; }};
  return K;
}
// per moment: p hoger of lager, l langer of korter, v sterkte
const MOMENT = {ver: [.88, 1.25, .8], jaagt: [1, 1, 1], kwijt: [.8, .75, .6], luister: [1.05, .5, .55], grijp: [.7, .8, 1.1]};
const JAGER = {
  // slepend metaal: een as die droogloopt, met een motor eronder
  maaiwagen(K, p, l) { for (const [t, f] of [[0, 1], [.55, .93], [1.05, 1.06]]) { K.ruis({t: t * l, f: [900 * p * f, 620 * p * f], q: 14, a: .12, h: .1, d: .5 * l, v: .9}); K.slag({t: t * l + .05, f: 164 * p * f, p: [1, 1.47, 2.09, 2.95, 4.1], d: .9 * l, v: .2, a: .06}); } K.toon({f: [48 * p, 62 * p, 50 * p], vorm: 'sawtooth', lp: 260, a: .3, h: .9 * l, d: .8, v: .4, am: [9, .5]}); },
  // hijgen door een blikken keel, en een ketting die meetikt
  snuffel(K, p, l) { const g = K.keel(310 * p, 760 * p); for (let i = 0; i < 5; i++) { K.ruis({t: i * .27 * l, f: i % 2 ? 360 * p : 540 * p, q: 1.6, a: .05, h: .05, d: .2, v: .55 - i * .04}); K.toon({t: i * .27 * l, f: [74 * p, 60 * p], vorm: 'sawtooth', a: .05, h: .06, d: .18, v: .5, naar: g}); if (i % 2) K.slag({t: i * .27 * l + .06, f: 330 * p, p: [1, 1.7, 2.3], d: .22, v: .1}); } },
  // een groot wiel dat aan komt rollen: zwaar gonzen dat sneller gaat draaien
  zonnerad(K, p, l) { K.toon({f: [70 * p, 104 * p, 96 * p], vorm: 'triangle', a: .5 * l, h: .7 * l, d: .9, v: .5, am: [11, 1]}); K.toon({f: [140 * p, 209 * p, 192 * p], vorm: 'sawtooth', lp: 520, a: .5 * l, h: .6 * l, d: .8, v: .22, am: [11, 1]}); K.ruis({f: [320, 760, 420], q: 3, a: .4 * l, h: .7 * l, d: .8, v: 1, am: [11, 1]}); },
  // een schild onder druk: dof kreunen, en dan twee klappen van zijn scharen
  drukkrab(K, p, l) { K.toon({f: [92 * p, 71 * p, 84 * p], vorm: 'sawtooth', lp: 300, a: .35, h: .4 * l, d: .7, v: .45, tr: [5, .03]}); K.ruis({f: [160 * p, 240 * p], q: 6, a: .25, h: .5 * l, d: .5, v: .8}); for (const t of [.95, 1.2]) { K.slag({t: t * l, f: 118 * p, p: [1, 1.83, 2.7], d: .3, v: .6}); K.ruis({t: t * l, f: 420, q: 1.2, a: .02, h: 0, d: .12, v: .45}); } },
  // een strak gespannen kabel die wordt aangeraakt
  klemspin(K, p, l) { [0, .38, .62].forEach((t, i) => { const f = [98, 131, 87][i] * p; for (const m of [1, 2, 3, 4, 5.02, 7.05]) K.toon({t: t * l, f: [f * m * 1.05, f * m], vorm: 'triangle', a: .02, h: 0, d: 1.3 * l / (1 + m * .3), v: .3 / m}); K.ruis({t: t * l, f: 700, q: 2, a: .02, h: 0, d: .1, v: .2}); }); },
  // een oven die ademhaalt, met knappende kooltjes
  zwavelgloeier(K, p, l) { K.ruis({f: [300 * p, 780 * p, 260 * p], q: 1.1, a: .7 * l, h: .2, d: 1.1 * l, v: .9}); K.toon({f: [52 * p, 66 * p, 45 * p], a: .5 * l, h: .3, d: 1, v: .4}); K.korrels({t: .35 * l, over: 1.2 * l, n: 26, f: [500, 1300], q: 7, d: .05, v: 1.1}); },
  // ijs dat kilometers ver barst: een fluit die omlaag schiet, en dan de dreun
  ijsduiker(K, p, l) { [[0, 1], [.2, .8], [.72, .62]].forEach(([t, m]) => { K.toon({t: t * l, f: [1250 * p * m, 420 * p * m, 210 * p * m, 150 * p * m], a: .03, h: 0, d: .8 * l, v: .8 * m}); K.ruis({t: t * l, f: [1100 * m, 260 * m], q: 4, a: .03, h: 0, d: .3, v: .35}); }); K.toon({t: .25 * l, f: [66 * p, 41 * p], a: .08, h: .1, d: .9 * l, v: .5}); },
  // glas dat zingt, heel traag en net niet zuiver
  lichtkwal(K, p, l) { [[196, 0], [247.5, .18], [292, .4], [369, .7]].forEach(([f, t], i) => K.toon({t: t * l, f: [f * p * .985, f * p], a: .5 * l, h: .5 * l, d: 1.3, v: .24 - i * .03, tr: [3.2 + i * .4, .006], am: [2.1, .45]})); K.toon({f: 98 * p, a: .6, h: .6 * l, d: 1.2, v: .22}); },
  // steen over steen
  wachter(K, p, l) { for (const [t, d] of [[0, .5], [.75, .8]]) { K.ruis({t: t * l, f: [250 * p, 360 * p, 220 * p], q: 4, a: .1, h: d * .5 * l, d: .3, v: 1.1, am: [13, .9]}); K.ruis({t: t * l, f: [640 * p, 470 * p], q: 2.2, a: .08, h: d * .5 * l, d: .25, v: .6, am: [13, .9]}); } K.toon({t: 1.5 * l, f: [55 * p, 38 * p], a: .03, h: 0, d: .7, v: .8}); },
  // een lange roep, zoals een walvis in een veel te dikke lucht
  nevelrog(K, p, l) { for (const [m, v] of [[1, .4], [2, .16], [3, .07]]) K.toon({f: [128 * p * m, 186 * p * m, 171 * p * m, 97 * p * m], a: .35 * l, h: .8 * l, d: 1.1, v, tr: [4.6, .012]}); K.ruis({f: [240, 340, 180], q: 1, a: .5, h: .7 * l, d: .9, v: .28}); },
  // nat sissen achter in een lange keel
  pluimslang(K, p, l) { K.ruis({f: [760 * p, 1300 * p, 620 * p], q: 1.6, a: .3 * l, h: .6 * l, d: .8, v: .8, am: [17, .95]}); K.toon({f: [88 * p, 73 * p], vorm: 'sawtooth', lp: 240, a: .4, h: .4 * l, d: .8, v: .16, am: [17, .6]}); },
  // gruis dat onder je door wordt geduwd
  pekelworm(K, p, l) { K.korrels({over: 1.7 * l, n: 64, f: [230 * p, 760 * p], q: 4, d: .09, v: 1.3}); K.toon({t: .1, f: [44 * p, 58 * p, 40 * p], a: .5 * l, h: .5 * l, d: .8, v: .55, am: [4.5, .7]}); },
  // het lege pak: adem door een kapotte radio. In de jacht een gorgelende kreet, en als hij je heeft schreeuwt er iets dat ooit een mens was
  scherfzwerm(K, p, l) { if (p < .8 || p === 1) { const v = p < .8 ? 1.25 : .7, d = p < .8 ? 1.5 : .8, b = p < .8 ? 1 : .62; for (const [m, w] of [[1, .8], [1.06, .7], [1.41, .5]]) { const g = K.keel(980 * b, 2300 * b); K.toon({f: [340 * m * b, 760 * m * b, 820 * m * b, 610 * m * b], vorm: 'sawtooth', a: .02, h: d * .6, d: d * .6, v: v * w, tr: [27, .07], naar: g, am: [41, .55]}); } K.ruis({f: [900, 2600, 1700], q: .8, a: .02, h: d * .5, d: d * .6, v: v * .9, am: [33, .6]}); K.toon({f: [92, 58], vorm: 'sawtooth', a: .02, h: d * .5, d, v: .6, am: [19, .7]}); return; }
    for (const [t, a] of [[0, 1], [1.05, .8]]) { K.ruis({t: t * l, f: [620, 1150], q: 2.4, a: .42 * l, h: .08, d: .12, v: .5 * a}); K.ruis({t: (t + .56) * l, f: [880, 420], q: 2.2, a: .05, h: .2 * l, d: .4 * l, v: .6 * a}); K.toon({t: (t + .5) * l, f: [61, 52], vorm: 'sawtooth', a: .06, h: .25 * l, d: .3, v: .3 * a, am: [23, .9]}); } K.korrels({t: 0, over: 1.9 * l, n: 14, f: [1500, 3200], q: 7, d: .02, v: .16}); },
  // bevroren adem en een hoorn die nergens vandaan komt
  vorstganger(K, p, l) { const g = K.keel(230 * p, 520 * p); K.toon({f: [58 * p, 63 * p, 49 * p], vorm: 'sawtooth', a: .8 * l, h: .9 * l, d: 1.3, v: .75, tr: [3, .01], naar: g}); K.toon({f: [116 * p, 126 * p, 87 * p], vorm: 'sawtooth', lp: 420, a: 1 * l, h: .6 * l, d: 1.2, v: .22}); for (const q of [.2, 1.5]) K.ruis({t: q * l, f: [330, 180], q: 5, a: .05, h: 0, d: .3, v: .9}); K.ruis({t: .2, f: [900, 520], q: .9, a: .7 * l, h: .2, d: 1.2, v: .14}); },
  // poten die roffelen op holle grond, steeds sneller
  trilloper(K, p, l) { let t = 0; for (let i = 0; i < 14; i++) { K.slag({t, f: (i % 3 ? 122 : 98) * p, p: [1, 2.3, 3.9], d: .2, v: .35 + i * .025, a: .02}); K.ruis({t, f: 300 * p, q: 2, a: .02, h: 0, d: .07, v: .25}); t += (.24 - i * .012) * l; } },
  // zware stof in de wind, en een stem die neuriet
  roodmantel(K, p, l) { const g = K.keel(340 * p, 820 * p); K.toon({f: [98 * p, 110 * p, 82 * p], vorm: 'sawtooth', a: .5 * l, h: .7 * l, d: .9, v: .6, tr: [4.2, .015], naar: g}); K.toon({f: [98.8 * p, 111.5 * p, 81 * p], vorm: 'sawtooth', a: .6 * l, h: .6 * l, d: .9, v: .45, naar: g}); for (const t of [.05, .62, 1.0, 1.5]) K.ruis({t: t * l, f: [260, 680, 220], q: .9, a: .07, h: 0, d: .26, v: 1.1}); },
  // drie die elkaar antwoorden
  roedel(K, p, l) { [[0, 1], [.5, 1.19], [.95, .84]].forEach(([t, m]) => { const g = K.keel(420 * p * m, 900 * p); K.toon({t: t * l, f: [150 * p * m, 232 * p * m, 224 * p * m, 140 * p * m], vorm: 'sawtooth', a: .12, h: .25 * l, d: .6, v: .6, tr: [6, .012], naar: g}); }); },
  // jouw eigen adem, achterstevoren
  spiegelman(K, p, l) { for (const t of [0, 1.15]) { K.ruis({t: t * l, f: [260 * p, 720 * p], q: 1.3, a: .8 * l, h: 0, d: .09, v: .55}); K.toon({t: t * l, f: [140 * p, 196 * p], a: .8 * l, h: 0, d: .12, v: .25}); K.toon({t: t * l, f: [143 * p, 199 * p], a: .8 * l, h: 0, d: .12, v: .25}); } },
  // onweer dat vlak boven je blijft hangen
  stormrog(K, p, l) { for (const [q, m] of [[0, 1], [.5, .8], [1.25, .65]]) { K.ruis({t: q * l, f: [520 * p * m, 170 * p * m], q: .8, a: .03, h: .03, d: .55 * l, v: 1.4 * m}); K.toon({t: q * l, f: [84 * p * m, 46 * p * m], a: .03, h: .05, d: .6, v: .5}); } if (0) K.ruis({f: [190 * p, 330 * p, 150 * p], q: .7, a: .06, h: .2 * l, d: 2.3 * l, v: 1.5, am: [3.1, .9]}); K.korrels({t: .15, over: .7 * l, n: 18, f: [600, 1500], q: 3, d: .04, v: .7, op: .7}); },
  // een poot die langs een poot strijkt
  sprinkhaak(K, p, l) { [0, .42, .8].forEach((t, i) => { K.toon({t: t * l, f: [430 * p, 520 * p], vorm: 'sawtooth', lp: 1100, a: .06, h: .14 * l, d: .16, v: .4, am: [34, 1]}); K.ruis({t: t * l, f: 640 * p, q: 5, a: .05, h: .14 * l, d: .14, v: .5, am: [34, 1]}); }); K.toon({t: 1.1 * l, f: [120 * p, 70 * p], a: .03, h: 0, d: .4, v: .4}); }};
// de lieve dieren: warm, rond en een beetje mal. m: groet, blij, schrik, eet, moe
const hum = (K, t, f, d, v = .3, vorm = 'triangle', h2 = .25) => { K.toon({t, f, vorm, lp: 1500, a: .04, h: d * .4, d: d * .7, v, tr: [6, .012]}); K.toon({t, f: [].concat(f).map(x => x * 2), a: .05, h: d * .3, d: d * .5, v: v * h2}); };
const DIER = {
  stofpluis(K, m) { if (m === 'schrik') return hum(K, 0, [620, 380], .2); if (m === 'eet') { for (let i = 0; i < 3; i++) hum(K, i * .16, [360, 420], .08, .22); return; } if (m === 'nies') { K.ruis({f: [300, 900], q: 1.2, a: .22, h: 0, d: .05, v: .16}); K.ruis({t: .3, f: [900, 280], q: .8, a: .02, h: .02, d: .22, v: .5}); hum(K, .5, [430, 520], .12, .2); return; } const l = m === 'blij' ? [[0, 440, 590], [.17, 520, 700], [.36, 590, 780]] : [[0, 390, 540], [.26, 480, 430]]; for (const [t, a, b] of l) hum(K, t, [a, b], .16); },
  dobber(K, m) { const g = K.keel(380, 880), w = (t, f, d, v = .55) => K.toon({t, f, vorm: 'sawtooth', a: .05, h: d * .4, d: d * .7, v, tr: [7, .02], naar: g}); if (m === 'eet') { for (let i = 0; i < 4; i++) { K.ruis({t: i * .2, f: [420, 240], q: 1.5, a: .02, h: 0, d: .1, v: .45}); w(i * .2 + .05, [130, 150], .07, .3); } return; } if (m === 'schrik') return w(0, [210, 130], .25); if (m === 'blij') { w(0, [140, 230], .18); w(.24, [170, 280, 190], .3); K.korrels({t: .3, over: .3, n: 8, f: [300, 700], q: 8, d: .06, v: .25}); return; } w(0, [132, 196, 150], .4); w(.55, [165, 150], .2, .4); },
  sneeuwneus(K, m) { const p = (t, a, b, d = .1, v = .28) => hum(K, t, [a, b], d, v, 'sine', .35); if (m === 'schrik') return p(0, 700, 520, .12); if (m === 'klein') { p(0, 720, 860); p(.18, 760, 900); p(.46, 690, 640, .16); return; } if (m === 'blij') { [0, .13, .26, .39].forEach((t, i) => p(t, 480 + i * 70, 640 + i * 70)); K.toon({t: .5, f: [190, 260], vorm: 'triangle', lp: 700, a: .06, h: .2, d: .3, v: .3}); return; } K.toon({f: [175, 235, 180], vorm: 'triangle', lp: 800, a: .1, h: .25, d: .35, v: .4, tr: [5, .02]}); p(.5, 520, 460, .14, .18); },
  krukel(K, m) { const tok = (t, f, v = .4) => K.slag({t, f, p: [1, 2.6, 4.1], d: .16, v, lp: 1600}); if (m === 'schrik') { tok(0, 330); tok(.07, 250); return; } if (m === 'blij') { [330, 392, 494, 392].forEach((f, i) => tok(i * .15, f)); hum(K, .62, [220, 262], .3, .26); return; } tok(0, 294); tok(.18, 330); hum(K, .38, [196, 208, 185], .5, .26); },
  // heel groot en heel vriendelijk: een zucht zo lang als een misthoorn
  wolkhals(K) { for (const [q, v] of [[1, .4], [2, .22], [3, .1]]) K.toon({f: [82 * q, 104 * q, 98 * q, 69 * q], vorm: 'triangle', lp: 700, a: .7, h: 1, d: 1.6, v, tr: [3.4, .01]}); K.ruis({t: .2, f: [260, 420, 200], q: .8, a: .7, h: .8, d: 1.4, v: .3}); },
  gapper(K, m) { const k = (t, f, v = .5) => { const g = K.keel(620, 1150); K.toon({t, f: [f * .8, f * 1.25, f], vorm: 'sawtooth', a: .03, h: .03, d: .12, v, naar: g}); }; if (m === 'schrik') { k(0, 330); k(.12, 360); k(.24, 390); return; } if (m === 'blij') { k(0, 210); k(.14, 260); k(.28, 235); k(.42, 330, .6); return; } if (m === 'pak') { k(0, 250); hum(K, .15, [300, 520], .16, .25); return; } k(0, 190); k(.3, 180); k(.42, 240); },
  schildloper(K) { K.toon({f: [180, 236, 168], vorm: 'triangle', lp: 620, a: .3, h: .5, d: .6, v: .3, tr: [4, .02]}); }};
// de wereld zelf en jij
const PENTA = [1, 1.125, 1.25, 1.5, 1.6875, 2, 2.25, 2.5];
const DING = {
  // je eigen hart en adem, van binnen gehoord
  hart(K, m, v = 1) { for (const [t, k] of [[0, 1], [.24, .7]]) { K.toon({t, f: [74, 46], a: .02, h: 0, d: .2, v: .8 * k * v}); K.toon({t, f: [148, 92], a: .02, h: 0, d: .1, v: .2 * k * v}); } },
  adem(K) { K.ruis({f: [380, 620], q: .8, a: .5, h: .1, d: .4, v: .16}); K.ruis({t: 1.3, f: [520, 260], q: .8, a: .25, h: .1, d: .9, v: .2}); },
  stap(K) { K.toon({f: [82, 44], a: .02, h: 0, d: .32, v: .8}); K.ruis({f: [340, 120], q: .8, a: .02, h: 0, d: .16, v: .4}); K.toon({f: [190, 110], a: .02, h: 0, d: .1, v: .18}); },
  // een voet van iets dat tien meter hoog is: je voelt hem eerder dan je hem hoort
  reus(K) { K.toon({f: [58, 27], a: .03, h: .06, d: 1.1, v: 1.1}); K.ruis({f: [210, 80], q: .8, a: .04, h: .05, d: .7, v: .9}); K.toon({f: [148, 70], vorm: 'triangle', a: .03, h: .03, d: .4, v: .35}); K.korrels({t: .18, over: .7, n: 12, f: [240, 620], q: 4, d: .06, v: .3, op: .6}); },
  // iets groots gaat open: diep schuiven, dan lucht
  opent(K) { K.ruis({f: [110, 190, 150], q: 2.4, a: .5, h: 1.3, d: .8, v: 1, am: [11, .6]}); K.toon({f: [41, 55], a: .5, h: 1.4, d: 1, v: .6}); K.korrels({t: .3, over: 1.6, n: 26, f: [180, 620], q: 4, d: .09, v: .5}); K.ruis({t: 1.6, f: [300, 900, 500], q: .7, a: .4, h: .3, d: 1.4, v: .22}); K.toon({t: 1.9, f: [70, 38], a: .03, h: .1, d: 1.1, v: .8}); },
  // de klank van een ijstoren: groot is laag. m = welke (0 tot 3)
  toren(K, m) { const f = [98, 146.8, 220, 329.6][m] || 98; for (const [q, v, d] of [[1, .42, 2.4], [2.003, .16, 1.6], [2.76, .12, 1.1], [4.07, .05, .7]]) K.toon({f: f * q, a: .025, h: .05, d, v}); K.ruis({f: f * 4, q: 9, a: .02, h: 0, d: .12, v: .5}); K.toon({f: f * .5, a: .06, h: .1, d: 1.6, v: .18}); },
  // alles klinkt samen en stijgt op. m = grondtoon
  akkoord(K, m = 98) { [1, 1.5, 2.25, 3, 3.375, 4.5].forEach((q, i) => { K.toon({t: i * .16, f: m * q, a: .4, h: 1.2, d: 2, v: .26 / (1 + i * .3), tr: [4 + i * .3, .003]}); K.toon({t: i * .16, f: m * q * 1.004, vorm: 'triangle', lp: 900, a: .6, h: 1, d: 1.8, v: .1 / (1 + i * .2)}); }); K.toon({f: m / 2, a: .5, h: 1.6, d: 1.6, v: .3}); },
  // een goede stap: elke volgende een trede hoger. m = welke stap
  stapje(K, m) { const f = 220 * PENTA[min(7, +m || 0)]; K.slag({f, p: [1, 2, 3.01], d: .7, v: .4, a: .025, lp: 2200}); K.toon({t: .1, f: f * 1.5, vorm: 'triangle', lp: 1600, a: .05, h: .05, d: .6, v: .22}); K.toon({f: f / 2, vorm: 'triangle', lp: 800, a: .03, h: .03, d: .5, v: .2}); K.ruis({f: f * 2, q: 1.1, a: .02, h: .03, d: .3, v: 1.6}); K.ruis({f: f * 1.4, q: 1.5, a: .05, h: .08, d: .6, v: 1.7}); },
  // iets dooft en zakt terug
  dooft(K) { K.toon({f: [196, 110], vorm: 'triangle', lp: 700, a: .04, h: .08, d: .6, v: .35}); K.ruis({f: [480, 200], q: 1, a: .04, h: .08, d: .55, v: 1.1}); },
  // iets groeit of komt omhoog: zachte glasnoten omhoog
  bloei(K, m = 220) { PENTA.forEach((q, i) => K.slag({t: i * .13, f: m * q, p: [1, 2.76], d: 1.1, v: .22, a: .025, lp: 2200})); K.toon({f: [m / 2, m * .75], a: .5, h: .6, d: 1, v: .2}); },
  fontein(K) { K.ruis({f: [180, 700, 420], q: .7, a: .35, h: .8, d: 1.4, v: .55}); K.toon({f: [52, 78, 60], a: .3, h: .7, d: 1, v: .5}); K.korrels({t: .9, over: 1.4, n: 22, f: [400, 1300], q: 6, d: .06, v: .25}); },
  golf(K) { K.ruis({f: [140, 520, 160], q: .8, a: .5, h: .1, d: 1.2, v: .6}); K.toon({f: [58, 90, 48], a: .4, h: .2, d: 1, v: .4}); },
  inslag(K) { K.toon({f: [70, 30], a: .02, h: .1, d: 1.4, v: 1}); K.ruis({f: [600, 90], type: 'lowpass', a: .02, h: .1, d: 1.2, v: .9}); }};
function maak(ac, uit, t, id, m, v = 1) { const z = [...(id + m)].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7), K = kist(ac, uit, t, abs(z) % 9973 + 1); if (JAGER[id]) { const [p, l] = MOMENT[m] || MOMENT.jaagt; JAGER[id](K, p, l); if (m === 'grijp') K.toon({f: [90, 34], a: .02, h: .1, d: .9, v: .9}); } else if (DIER[id]) DIER[id](K, m); else DING[id]?.(K, m, v); }
// gemeten in klanktest.py: zo klinkt alles even hard als de rest
const HARD = {maaiwagen: 1.46, snuffel: 2.16, zonnerad: 1.3, drukkrab: 1.15, klemspin: 1.87, zwavelgloeier: 1.12, ijsduiker: 0.69, lichtkwal: 0.97, wachter: 1.62, nevelrog: 0.74, pluimslang: 2.67, pekelworm: 1.15, scherfzwerm: 1.45, vorstganger: 0.93, trilloper: 0.86, roodmantel: 1.18, roedel: 1.41, spiegelman: 1.0, stormrog: 1.24, sprinkhaak: 1.58, stofpluis: 1.48, dobber: 1.58, sneeuwneus: 0.71, krukel: 0.93, gapper: 3.2, schildloper: 0.71, adem: 3};
// de weg naar je oren: afstand, richting en galm. Eén galm voor alle klanken samen: elke keer een nieuwe kostte zo'n veertig milliseconden per geluid
const GALM = new WeakMap, deel = (ac, naar) => { let q = GALM.get(ac); if (!q || q.naar !== naar) { const c = ac.createConvolver(); c.buffer = galm(ac); c.connect(naar); GALM.set(ac, q = {c, naar}); } return q.c; };
function ruimte(ac, naar, {d = 0, pan = 0, v = 1, nat} = {}) { const i = ac.createGain(), lp = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(), c = deel(ac, naar), w = ac.createGain(), hp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .3; lp.frequency.value = max(420, 2600 / (1 + d / 22)); hp.type = 'highpass'; hp.frequency.value = 32; g.gain.value = v / (1 + d / 26); if (p.pan) p.pan.value = max(-1, min(1, pan)); w.gain.value = nat ?? min(.95, .22 + d / 70); i.connect(hp).connect(lp).connect(g); g.connect(p).connect(naar); g.connect(w).connect(c); return i; }

// ---------------------------------------------------------------- zuinig zijn. Een jager laat hooguit een paar keer per tocht van zich horen
let laatst = -1e9, teller = 0, tocht = null; const PER = 7;
function nieuw(s) { tocht = s; teller = 0; laatst = -1e9; per = {}; log.length = 0; } let per = {}; const log = [];
// moet: dit mag niet gemist worden (hij komt, of hij heeft je)
function mag(m, moet) { const nu = performance.now() / 1000; if (moet) { if (nu - laatst < 6 && m !== 'grijp') return false; } else if (teller >= PER || nu - laatst < 22) return false; laatst = nu; teller++; return true; }
const richting = (s, x, z) => { const h = Math.atan2(x - s.x, z - s.z) - s.yaw; return -sin(h) * .9; };
// een stem opbouwen kost een telefoon meer dan honderd milliseconden, en dat zag je als hapering precies als hij je pakte. Daarom worden ze tijdens het laadscherm vast uitgerekend
let bak_ = new Map; function bak(id) { if (!JAGER[id] || bak_.has(id + 'grijp')) return; const A = self.OfflineAudioContext || self.webkitOfflineAudioContext; if (!A) return; bak_ = new Map; const k = Klank.kern?.(); if (k) try { deel(k.ac, k.uit); } catch {} for (const m in MOMENT) try { const ac = new A(1, 5 * 32000, 32000); maak(ac, ac.destination, .01, id, m); bak_.set(id + m, null); const p = ac.startRendering(), t = bak_; p?.then(b => t.set(id + m, b)).catch(() => 0); } catch (e) { console.warn('stem vooraf', id, e?.message); } }
function speel(id, m, o = {}) { const k = Klank.kern?.(); if (!k) return false; const b = bak_.get(id + m); if (b) try { const q = k.ac.createBufferSource(); q.buffer = b; q.connect(ruimte(k.ac, k.uit, {...o, v: (o.v ?? 1) * (HARD[id] || 1)})); q.start(k.ac.currentTime + .01); return true; } catch {} try { maak(k.ac, ruimte(k.ac, k.uit, {...o, v: (o.v ?? 1) * (HARD[id] || 1)}), k.ac.currentTime + .03, id, m, o.kracht); } catch (e) { console.warn('stem', id, e?.message); } return true; }
// een jager. j: waar hij is
function roep(s, id, m, j, moet) { if (!mag(m, moet)) return false; log.push([m, Math.round(s.duurt || 0)]); const d = j ? Math.hypot(j.x - s.x, j.z - s.z) : 0; speel(id, m, {d, pan: j && d > 2 ? richting(s, j.x, j.z) : 0, v: (MOMENT[m]?.[2] || 1) * (typeof Instel !== 'undefined' && Instel.S.rust && m === 'grijp' ? .5 : 1)}); return true; }
// een dier of iets in het landschap. Per klank een eigen pauze, zodat niets gaat ratelen
function klink(s, id, m, plek, {v = 1, pauze = 1.2} = {}) { const nu = performance.now() / 1000; if (nu - (per[id] ?? -99) < pauze) return false; per[id] = nu; const d = plek ? Math.hypot(plek.x - s.x, plek.z - s.z) : 0; if (d > 90) return false; return speel(id, m, {d: d * .8, pan: plek && d > 1.5 ? richting(s, plek.x, plek.z) : 0, v}); }
// uitrekenen zonder luidspreker
async function reken(id, m, o = {}, duur = 5, sr = 32000) { const ac = new (self.OfflineAudioContext || self.webkitOfflineAudioContext)(2, duur * sr, sr), g = ac.createGain(); g.gain.value = .5 * .8; const c = ac.createDynamicsCompressor(); g.connect(c).connect(ac.destination); maak(ac, ruimte(ac, g, {...o, v: (o.v ?? 1) * (HARD[id] || 1)}), .03, id, m); return ac.startRendering(); }
return {kist, bak, roep, klink, speel, nieuw, reken, HARD, JAGER, DIER, DING, MOMENT, log, get teller() { return teller; }};
})();
