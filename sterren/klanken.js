// Alle gewone spelgeluiden, uitgerekend uit lagen (korrels, resonanties, ademruis) met dezelfde gereedschapskist als de stemmen in jagergeluid.js. Geen opnames.
// Elke klank wordt één keer uitgerekend en daarna alleen nog afgespeeld (zie klank.js). db = hoe hard, n = hoeveel uitvoeringen, j = hoeveel de hoogte per keer schommelt, b = 'pak' (in je helm) of 'buiten'.
const Klanken = (() => {
const {pow, min, max} = Math;
// a-klein pentatonisch, overal dezelfde familie van tonen: a c d e g
const TR = [1, 1.2, 4 / 3, 1.5, 1.8], noot = n => 220 * TR[((n % 5) + 5) % 5] * pow(2, Math.floor(n / 5));
// een zachte snaar met adem: nooit een kale toon
const snaar = (K, t, f, v = .3, d = .9) => { K.toon({t, f: [f * 1.012, f], vorm: 'triangle', lp: 1700, a: .025, h: .02, d, v: v * .55}); K.toon({t, f: f * 1.004, vorm: 'sawtooth', lp: min(1500, f * 2.6), a: .05, h: .04, d: d * .7, v: v * .3}); K.toon({t, f: f / 2, vorm: 'triangle', lp: 900, a: .03, h: .03, d: d * .9, v: v * .4}); K.toon({t: t + .015, f: f * 1.5, a: .04, h: 0, d: d * .5, v: v * .16}); K.ruis({t, f: f * 2, q: 1.1, a: .02, h: .01, d: d * .3, v: v * 1.6}); K.ruis({t, f: f * 1.5, q: 2, a: .04, h: .08, d: d * .8, v: v * 1.4}); };
const glas = (K, t, f, v = .3, d = .8) => { S(K, {t, f, p: [1, 1.52, 2.76, 3.9], d, v, a: .02, lp: 2600}); K.ruis({t, f: f * 2.2, q: 3, a: .02, h: 0, d: .14, v: v * 1.3}); K.ruis({t, f: f * 1.2, q: 2, a: .02, h: .04, d: d * .7, v: v * 1.5}); };
// een klap op iets hards: alle eigen tonen tellen bijna even zwaar mee, met een korte krak erbij. Zo wordt het nooit één toon
const S = (K, {t = 0, f, p, d = .3, v = .3, a = .02, lp = 2500}) => { p.forEach((m, i) => { if (f * m < 2700) K.toon({t: t + i * .003, f: f * m * (1 + (K.r() - .5) * .03), vorm: i % 2 ? 'triangle' : 'sine', a, h: 0, d: d / (1 + i * .22), v: v * pow(.93, i) * (i ? 1 : .7), lp}); }); K.ruis({t, f: f * p[p.length >> 1], q: .9, a: .02, h: 0, d: min(.12, d * .5), v: v * 1.7}); K.ruis({t, f: f * p[0] * 1.3, q: 2.5, a: .02, h: .01, d: d * .5, v: v}); };
const plof = (K, t, f, v = .5, d = .3) => { K.toon({t, f: [f, f * .55], a: .02, h: 0, d, v}); K.toon({t, f: [f * 2.4, f * 1.5], vorm: 'triangle', a: .02, h: 0, d: d * .6, v: v * .5}); K.ruis({t, f: [f * 4, f * 1.6], q: .8, a: .02, h: 0, d: d * .6, v: v * .9}); };
const KL = {};
const zet = (id, b, duur, db, f, o = {}) => { KL[id] = {b, duur, db, f, n: 3, j: .03, ...o}; };

// ---- lopen: elke bodem een eigen stap, vijf uitvoeringen, en elke stap een tikje anders van hoogte
// korrels en harde randjes klinken in een rij als getik: hier worden ze lager, langer en veel zachter gemaakt. Wat overblijft is een doffe, zachte pas
const zacht = K => ({...K, r: () => K.r(), ruis: o => K.ruis({...o, a: max(.045, o.a || 0), d: (o.d || .1) * 1.25, f: [].concat(o.f).map(x => max(230, min(x, 900) * .75)), q: min(o.q || 1, 1.4)}), toon: o => K.toon({...o, a: max(.03, o.a || 0), lp: min(o.lp || 900, 900), v: (o.v || .3) * (o.f?.[0] < 260 || o.f < 260 ? .4 : .22)}), korrels: o => K.korrels({...o, over: (o.over || .1) * 1.4, f: [].concat(o.f).map(x => min(x, 1300) * .5), q: min(o.q || 1, 1.6), d: (o.d || .04) * 2.4, v: (o.v || .5) * .3})});
const stap = (id, f) => zet('stap_' + id, 'buiten', .7, -43, K => f(zacht(K)), {n: 5, j: .05});
stap('poeder', K => { K.ruis({f: [300, 170], q: .8, a: .03, h: .02, d: .16, v: .8}); K.korrels({t: .02, over: .12, n: 9, f: [260, 700], q: 2, d: .04, v: .35}); K.toon({f: [120, 70], a: .02, h: 0, d: .1, v: .3}); });
stap('zand', K => { K.ruis({f: [900, 500], q: 1, a: .04, h: .03, d: .14, v: .5}); K.korrels({over: .2, n: 22, f: [600, 2100], q: 3, d: .03, v: .6}); K.toon({f: [130, 80], a: .02, h: 0, d: .1, v: .25}); });
stap('ijs', K => { K.korrels({over: .09, n: 7, f: [1100, 2500], q: 9, d: .03, v: .9, op: 1.4}); S(K, {f: 520 + 160 * K.r(), p: [1, 1.7, 2.9], d: .16, v: .3, lp: 2600}); K.ruis({f: [700, 300], q: 1.2, a: .02, h: 0, d: .08, v: .5}); });
stap('sneeuw', K => { K.ruis({f: [480 + 90 * K.r(), 760, 560], q: 3, a: .06, h: .07, d: .12, v: .9, am: [38, .8]}); K.korrels({over: .16, n: 14, f: [400, 1100], q: 5, d: .04, v: .5}); });
stap('metaal', K => { S(K, {f: 210 + 50 * K.r(), p: [1, 1.47, 2.09, 2.95, 4.1, 5.3], d: .42, v: .5, lp: 2400}); K.ruis({f: 900, q: 1.4, a: .02, h: 0, d: .05, v: .5}); K.toon({f: [110, 90], vorm: 'triangle', a: .02, h: 0, d: .14, v: .3}); });
stap('glas', K => { K.korrels({over: .16, n: 12, f: [1200, 2700], q: 14, d: .05, v: .9}); for (let i = 0; i < 3; i++) S(K, {t: i * .045 + K.r() * .02, f: 700 + 600 * K.r(), p: [1, 1.52, 2.3], d: .18, v: .2, lp: 2800}); });
stap('slik', K => { K.ruis({f: [380, 210], q: 2, a: .03, h: .03, d: .1, v: .7}); const u = .11 + .05 * K.r(), h = .8 + .5 * K.r(); K.toon({t: u, f: [170 * h, 390 * h], vorm: 'triangle', a: .03, h: .01, d: .07, v: .5}); K.ruis({t: u, f: [300 * h, 900 * h], q: 4, a: .03, h: .01, d: .08, v: .7}); });
stap('korst', K => { K.korrels({over: .07, n: 6, f: [350, 1000], q: 3, d: .05, v: 1, op: .7}); S(K, {f: 190 + 40 * K.r(), p: [1, 1.9, 3.1], d: .12, v: .4}); K.ruis({t: .08, f: [500, 260], q: 1.2, a: .02, h: 0, d: .12, v: .4}); });
stap('zout', K => { K.korrels({over: .2, n: 18, f: [800, 1700], q: 8, d: .035, v: .9, op: .8}); K.ruis({f: [420, 240], q: 1, a: .02, h: .01, d: .1, v: .4}); });
stap('mos', K => { K.ruis({f: [420, 300], q: 1.2, a: .05, h: .03, d: .16, v: .7}); K.toon({f: [190, 150], vorm: 'triangle', a: .03, h: 0, d: .1, v: .22}); K.ruis({t: .05, f: [1300, 900], q: 1, a: .06, h: 0, d: .1, v: .14}); });
stap('vloer', K => { S(K, {f: 150 + 20 * K.r(), p: [1, 1.8, 2.7], d: .16, v: .4}); K.ruis({f: [600, 300], q: 1, a: .02, h: 0, d: .1, v: 1.1}); });
zet('neer', 'buiten', .8, -34, K => { K.toon({f: [230 + 40 * K.r(), 120], vorm: 'triangle', a: .02, h: 0, d: .14, v: .3}); K.ruis({f: [520, 260], q: .9, a: .02, h: .02, d: .2, v: 1}); K.toon({f: [120, 80], a: .02, h: 0, d: .16, v: .25}); K.korrels({t: .05, over: .3, n: 14, f: [250, 900], q: 2.5, d: .06, v: .5, op: .7}); }, {j: .06});

// ---- hakken per stof. p: 0 = er zit nog meer, 1 = hij breekt los
const hak = (id, f) => zet('hak_' + id, 'buiten', 1.2, -31, f, {n: 4, j: .05});
const gruis = (K, p, a, b, q) => K.korrels({t: .04, over: p ? .5 : .16, n: p ? 30 : 9, f: [a, b], q, d: .05, v: .6, op: .7});
hak('steen', (K, p) => { S(K, {f: 180 + 30 * K.r(), p: [1, 1.9, 3.2, 4.4], d: .2, v: .6}); K.ruis({f: [900, 350], q: .9, a: .02, h: 0, d: .12, v: .9}); gruis(K, p, 260, 900, 2.5); });
hak('ijs', (K, p) => { S(K, {f: 460 + 90 * K.r(), p: [1, 1.52, 2.7, 4.2], d: .3, v: .4, lp: 2700}); K.ruis({f: [1900, 500], q: 1.4, a: .02, h: 0, d: .1, v: .7}); K.toon({f: [900, 260], a: .02, h: 0, d: .16, v: .22}); gruis(K, p, 900, 2500, 9); });
hak('metaal', (K, p) => { S(K, {f: 236 + 30 * K.r(), p: [1, 1.47, 2.09, 2.95, 4.1, 5.4], d: p ? 1 : .6, v: .5, lp: 2600}); K.ruis({f: [1300, 700], q: 1, a: .02, h: 0, d: .07, v: .9}); gruis(K, p, 400, 1200, 5); });
hak('glas', (K, p) => { for (let i = 0; i < (p ? 6 : 3); i++) S(K, {t: i * .05 + K.r() * .03, f: 560 + 700 * K.r(), p: [1, 1.52, 2.24, 3.4], d: .4, v: .3, lp: 2800}); K.ruis({f: [1700, 900], q: 1.4, a: .02, h: 0, d: .09, v: .7}); gruis(K, p, 1100, 2700, 12); });
zet('gruis', 'pak', .6, -39, (K, p) => { K.korrels({over: .2, n: 14, f: [350 + p * 130, 1000 + p * 260], q: 4, d: .04, v: .7}); S(K, {t: .12, f: 200 + p * 45, p: [1, 1.8, 2.9], d: .16, v: .3}); }, {n: 4});

// ---- meten en vinden
zet('scan', 'pak', 2, -34, K => { K.ruis({f: [260, 1500, 700], q: 4, a: .3, h: .1, d: .7, v: .8}); K.toon({f: [110, 330], vorm: 'sawtooth', lp: 900, a: .25, h: .1, d: .5, v: .2, am: [13, .7]}); K.toon({f: [112, 336], vorm: 'triangle', a: .25, h: .1, d: .5, v: .2, am: [13, .7]}); K.ruis({t: .75, f: [600, 420], q: 6, a: .05, h: .05, d: .6, v: .5}); });
zet('vind', 'pak', 1.2, -33, (K, p) => { const f = noot(3 + p); glas(K, 0, f, .3, .45); K.toon({t: .02, f: [f * .5, f * .52], vorm: 'triangle', lp: 800, a: .04, h: .02, d: .4, v: .25}); K.ruis({t: .05, f: [f * .8, f * 1.6], q: 1.4, a: .05, h: .05, d: .4, v: 1.6}); });
zet('stralen', 'pak', 1.1, -40, (K, p) => { const n = [3, 5, 8][p] || 5; for (let i = 0; i < n; i++) { const t = pow(i / n, .8) * .75 + K.r() * .05; S(K, {t, f: 330 + 90 * K.r(), p: [1, 2.6, 4.1], d: .06, v: .4, lp: 1800}); K.ruis({t, f: 900, q: 2, a: .02, h: 0, d: .04, v: .6}); } });
zet('zoek', 'pak', .8, -36, (K, p) => { const f = 130 + p * 34; K.toon({f: [f, f * 1.12], vorm: 'sawtooth', lp: 600, a: .06, h: .08, d: .25, v: .3, am: [21, .8]}); S(K, {t: .1, f: f * 2, p: [1, 1.47, 2.95], d: .3, v: .22}); K.ruis({f: [f * 3, f * 4], q: 3, a: .06, h: .08, d: .2, v: .7}); });

// een emmer uit de put: diep geplons, de lier die kort meedraait, en dan water dat in de tank loopt
zet('water', 'pak', 1.5, -31, K => { K.ruis({f: [300, 820, 420], q: 1.6, a: .03, h: .03, d: .18, v: .8}); K.toon({f: [130, 78], a: .02, h: 0, d: .16, v: .4}); for (let i = 0; i < 4; i++) S(K, {t: .14 + i * .06, f: 250 + 18 * i, p: [1, 2.1, 3.3], d: .05, v: .16, lp: 1700}); K.ruis({t: .42, f: [620, 1250, 760], q: 2.2, a: .07, h: .2, d: .3, v: .75, am: [17, .45]}); for (let i = 0; i < 9; i++) { const h = 300 + 420 * K.r(); K.toon({t: .44 + i * .05 + K.r() * .03, f: [h, h * (1.5 + .5 * K.r())], a: .02, h: .01, d: .07, v: .26}); } }, {n: 4, j: .06});

// ---- vijf families: vondst, opdracht af, bestelling, niveau omhoog, opbergen
// vondst: iets opent zich en glinstert na
zet('vondst', 'pak', 3, -29, K => { K.ruis({f: [220, 1300, 600], q: 1.2, a: .3, h: .05, d: .8, v: .5}); [0, 3, 4, 7].forEach((n, i) => glas(K, .22 + i * .13, noot(n + 5) * .75, .3 - i * .03, 1.1)); K.toon({t: .2, f: [110, 165], vorm: 'triangle', lp: 700, a: .2, h: .3, d: .9, v: .35}); K.korrels({t: .7, over: .9, n: 16, f: [900, 2300], q: 12, d: .07, v: .35}); }, {j: .015});
// opdracht af: twee warme stappen, alsof een grote deur dichtvalt en alles klopt
zet('opdracht', 'pak', 2.8, -29, K => { for (const [t, l] of [[0, [110, 165, 220]], [.42, [130.8, 196, 261.6, 330]]]) { l.forEach((f, i) => K.toon({t, f: [f * .99, f], vorm: 'sawtooth', lp: 780, a: .07, h: .16, d: t ? 1.1 : .3, v: .26 - i * .03, tr: [4.5, .004]})); plof(K, t, 88, .5, .25); K.ruis({t, f: [500, 240], q: .8, a: .03, h: .04, d: t ? .7 : .25, v: .6}); } }, {j: .012});
// bestelling: twee houten tikken, munten in een la
zet('bestelling', 'pak', 1.6, -31, K => { for (const [t, f] of [[0, 294], [.12, 392]]) S(K, {t, f, p: [1, 2.6, 4.1], d: .18, v: .5, lp: 1800}); for (let i = 0; i < 7; i++) S(K, {t: .26 + i * .055 + K.r() * .03, f: 640 + 420 * K.r(), p: [1, 1.52, 2.4], d: .22, v: .22, lp: 2800}); K.ruis({t: .22, f: [420, 760], q: 1.4, a: .08, h: .1, d: .2, v: .8}); plof(K, .72, 118, .5, .2); });
// niveau omhoog: de vier tonen van het begin, voluit
const zin = (K, t0, st, v, d) => [0, 3, 4, 5].forEach((n, i) => snaar(K, t0 + i * st, noot(n), v, i === 3 ? d * 1.7 : d));
zet('niveau', 'pak', 4.6, -28, K => { K.ruis({f: [160, 900], q: .8, a: .9, h: 0, d: .5, v: .4}); zin(K, .1, .26, .36, .8); for (const f of [110, 165, 220, 330]) K.toon({t: .95, f, vorm: 'sawtooth', lp: 900, a: .3, h: .8, d: 1.3, v: .13, tr: [4, .004]}); K.korrels({t: 1.1, over: 1.4, n: 20, f: [700, 2200], q: 10, d: .08, v: .3}); }, {n: 1, j: 0});
// opbergen: iets zakt in een tas of kist en de klep gaat dicht. p = hoeveel
zet('zak', 'pak', .7, -36, K => { K.ruis({f: [520, 260], q: 1.1, a: .05, h: .02, d: .12, v: .8}); S(K, {t: .13, f: 230, p: [1, 2.1, 3.3], d: .1, v: .4}); K.ruis({t: .13, f: 1100, q: 2, a: .02, h: 0, d: .04, v: .4}); }, {n: 4, j: .05});
zet('berg', 'pak', 1.5, -31, (K, p) => { K.korrels({over: .25 + p * .2, n: 10 + p * 9, f: [280, 900], q: 3, d: .07, v: .8}); for (let i = 0; i <= p; i++) S(K, {t: .1 + i * .15, f: 210 - i * 18, p: [1, 1.7, 2.6], d: .18, v: .4}); const t = .42 + p * .2; plof(K, t, 98, .7, .22); S(K, {t: t + .02, f: 320, p: [1, 1.47, 2.95], d: .16, v: .25}); });
zet('dier', 'pak', 2, -30, K => { for (const [t, f] of [[0, 220], [.24, 330], [.5, 294]]) { const g = K.keel(420, 980); K.toon({t, f: [f * .9, f * 1.06, f], vorm: 'sawtooth', a: .06, h: .08, d: .3, v: .5, tr: [6, .012], naar: g}); K.ruis({t, f: f * 2, q: 2, a: .06, h: .05, d: .2, v: .6}); } });
zet('ster', 'pak', 3.4, -30, K => { [5, 8, 9].forEach((n, i) => { const f = noot(n); K.toon({t: i * .4, f: f * .5, vorm: 'triangle', lp: 1200, a: .35, h: .2, d: 1.2, v: .22, tr: [3, .005]}); K.toon({t: i * .4, f: f * .5025, vorm: 'sawtooth', lp: 1000, a: .4, h: .2, d: 1, v: .12}); K.ruis({t: i * .4, f: f, q: 3, a: .3, h: .2, d: .9, v: 1.5}); }); });

// ---- knoppen, opletten, mis
zet('tik', 'pak', .3, -42, K => { S(K, {f: 340 + 60 * K.r(), p: [1, 2.6, 4.1], d: .06, v: .4, lp: 1800}); K.ruis({f: [900, 500], q: 1.6, a: .02, h: 0, d: .04, v: .7}); }, {n: 4, j: .05});
zet('let', 'pak', 1.5, -31, K => { for (const [t, f] of [[0, 196], [.3, 165]]) { K.toon({t, f: [f, f * .97], vorm: 'sawtooth', lp: 700, a: .05, h: .08, d: .22, v: .35, am: [27, .5]}); S(K, {t, f: f * 1.5, p: [1, 1.8, 2.9], d: .2, v: .3}); K.ruis({t, f: [700, 420], q: 1.4, a: .03, h: .04, d: .15, v: .8}); } });
zet('mis', 'pak', 1.6, -31, K => { K.toon({f: [220, 132], vorm: 'sawtooth', lp: 620, a: .04, h: .1, d: .5, v: .35}); K.toon({t: .2, f: [165, 98], vorm: 'triangle', lp: 700, a: .05, h: .1, d: .6, v: .35}); K.ruis({f: [620, 200], q: .9, a: .03, h: .1, d: .5, v: .8}); plof(K, .22, 86, .5, .3); });
zet('bouw', 'pak', 1.9, -30, K => { [0, .17, .34].forEach((t, i) => { S(K, {t, f: [262, 247, 294][i], p: [1, 1.9, 2.95, 4.3], d: .2, v: .5}); K.ruis({t, f: [1100, 500], q: 1, a: .02, h: 0, d: .06, v: .8}); }); plof(K, .62, 82, .8, .4); K.ruis({t: .62, f: [400, 220], q: .8, a: .05, h: .08, d: .5, v: .7}); S(K, {t: .66, f: 220, p: [1, 1.5, 2, 3], d: .7, v: .18}); });
zet('klik', 'pak', .4, -37, K => { S(K, {f: 300, p: [1, 1.9, 3.4], d: .07, v: .4}); K.ruis({f: [1200, 600], q: 1.5, a: .02, h: 0, d: .05, v: .8}); K.ruis({t: .09, f: [800, 500], q: 2, a: .02, h: 0, d: .05, v: .5}); });
zet('adem', 'pak', 2.4, -40, K => { K.ruis({f: [420, 760], q: .9, a: .4, h: .1, d: .35, v: .5}); K.ruis({t: 1, f: [640, 300], q: .9, a: .2, h: .15, d: .7, v: .6}); K.ruis({t: .02, f: 1500, q: 1, a: .3, h: 0, d: .3, v: .06}); });
zet('hijg', 'pak', 1.1, -39, K => { K.ruis({f: [520, 900], q: 1, a: .14, h: .03, d: .14, v: .6}); K.ruis({t: .42, f: [760, 380], q: 1, a: .07, h: .04, d: .25, v: .7}); });
zet('sis', 'pak', 1.5, -36, K => { K.ruis({f: [1900, 900], q: .9, a: .04, h: .2, d: .8, v: .6}); K.ruis({f: [600, 380], q: 2, a: .05, h: .2, d: .6, v: .5, am: [23, .5]}); });

// ---- zwaar spul. Altijd met boventonen, zodat je het ook op een telefoon hoort. mat: één bouwsteen, met gewicht en stof
zet('dreun', 'buiten', 1.2, -33, K => { plof(K, 0, 74, 1, .5); K.toon({f: [196, 108], vorm: 'triangle', a: .02, h: .02, d: .3, v: .5}); K.ruis({f: [380, 170], q: .9, a: .02, h: .02, d: .3, v: .8}); K.korrels({t: .08, over: .3, n: 8, f: [250, 600], q: 3, d: .05, v: .3}); }, {n: 4, j: .06});
const MAT = {knars: [[260, 420, 300], 9, [31, .9], .2], graaf: [[420, 210], 1.2, null, .28], boor: [[240, 280], 3, [26, 1], .36], vleugel: [[200, 420, 220], 1, [8, .7], .4], kraak: [[700, 260], 5, [17, .8], .45]};
for (const id in MAT) { const [f, q, am, d] = MAT[id]; zet(id, 'buiten', 1.3, {vleugel: -39, boor: -38, kraak: -34}[id] || -37, K => { K.ruis({f, q, a: .05, h: d * .5, d, v: .9, ...(am ? {am} : {})}); if (id === 'knars') { S(K, {f: 236, p: [1, 1.47, 2.95], d: .3, v: .14}); K.ruis({f: [600, 900, 500], q: 2, a: .05, h: .1, d: .2, v: .9, am: [31, .9]}); } if (id === 'boor') K.toon({f: [104, 98], vorm: 'sawtooth', lp: 700, a: .05, h: .15, d: .2, v: .4, am: [26, .8]}); if (id === 'graaf') { K.korrels({over: .25, n: 14, f: [300, 900], q: 2.5, d: .05, v: .8}); } if (id === 'kraak') { K.toon({f: [240, 90], vorm: 'sawtooth', lp: 600, a: .03, h: 0, d: .3, v: .4}); K.korrels({over: .5, n: 12, f: [400, 1500], q: 7, d: .04, v: .9, op: 1.5}); plof(K, .3, 76, .5, .4); } if (id === 'vleugel') K.toon({f: [120, 170, 110], vorm: 'triangle', a: .1, h: .1, d: .2, v: .3}); }, {n: 4, j: .06}); }
zet('barst', 'buiten', 2.2, -27, K => { K.ruis({f: [1300, 260], q: .7, a: .02, h: .05, d: .8, v: 1}); plof(K, 0, 80, 1, .8); K.korrels({t: .1, over: .9, n: 34, f: [260, 1300], q: 3, d: .07, v: .8, op: .6}); K.toon({f: [230, 90], vorm: 'sawtooth', lp: 520, a: .02, h: .05, d: .6, v: .3}); });
zet('landen', 'buiten', 4, -29, K => { K.ruis({f: [520, 760, 300], q: .7, a: .15, h: .7, d: 1, v: .9, am: [19, .5]}); K.toon({f: [110, 130, 82], vorm: 'sawtooth', lp: 420, a: .15, h: .7, d: .7, v: .35}); plof(K, 1.35, 72, 1, .5); S(K, {t: 1.4, f: 160, p: [1, 1.47, 2.09, 2.95], d: .7, v: .3}); K.korrels({t: 1.45, over: 1, n: 20, f: [300, 1000], q: 3, d: .06, v: .4, op: .7}); }, {n: 1});
zet('start', 'buiten', 4.4, -28, K => { K.ruis({f: [200, 1100, 700], q: .7, a: .7, h: 1, d: 1.6, v: 1, am: [23, .4]}); K.toon({f: [82, 165, 247], vorm: 'sawtooth', lp: 620, a: .5, h: 1, d: 1.3, v: .4}); plof(K, 0, 70, .8, .6); K.korrels({t: .1, over: 1.5, n: 24, f: [260, 900], q: 3, d: .07, v: .4}); }, {n: 1});
zet('zang', 'buiten', 7, -28, (K, p) => { const h = p ? 1 : .74; for (const [m, v] of [[1, .4], [2, .34], [3.01, .2], [4.02, .1]]) K.toon({f: [104 * h * m, 78 * h * m, 131 * h * m, 98 * h * m], vorm: 'triangle', lp: 900, a: .9, h: 2.2, d: 2, v, tr: [3.1, .01]}); K.ruis({f: [280, 460, 220], q: 1.6, a: 1, h: 2, d: 1.8, v: .5}); K.toon({t: 2.6, f: [165 * h, 247 * h, 147 * h], vorm: 'sawtooth', lp: 480, a: .8, h: .6, d: 1.6, v: .16}); }, {n: 2});
zet('klok', 'pak', 1.5, -31, (K, p) => { const f = p > 700 ? p / 2 : p; S(K, {f, p: [1, 2, 3.01], d: .5, v: .35, a: .02, lp: 2200}); K.ruis({f: f * 2, q: 1.4, a: .02, h: .04, d: .3, v: 1.3}); K.toon({f: f * .5, vorm: 'triangle', lp: 900, a: .03, h: .02, d: .4, v: .3}); K.ruis({f: f * 1.3, q: 2, a: .04, h: .06, d: .4, v: 1}); }, {n: 1, j: .008});
// ---- het begin: vier tonen in a-klein, rustig. sein: één zo'n toon, voor vreemde vondsten
zet('motief', 'pak', 6.5, -28, K => { K.ruis({f: [180, 420, 260], q: .7, a: 1.2, h: 1.2, d: 2.4, v: .35}); zin(K, .1, .62, .36, 1.5); K.toon({t: 1.9, f: 110, vorm: 'sawtooth', lp: 420, a: .7, h: .9, d: 1.8, v: .22, tr: [3, .004]}); }, {n: 1, j: 0});
zet('sein', 'pak', 2.6, -30, (K, p) => { snaar(K, .02, noot(p), .4, 1.5); K.ruis({f: [noot(p) * 1.5, noot(p) * 2.4, noot(p)], q: 1.2, a: .3, h: .1, d: .8, v: .7}); }, {n: 2, j: .004});

// ================================================================ achtergronden. 18 tellen die in elkaar overlopen; een langzame golf erover zorgt dat je geen herhaling hoort
const A = {}; const D = 18;
const bg = (id, db, f) => { A[id] = 1; zet('a_' + id, 'buiten', D, db - 6, f, {n: 1, j: 0, lus: 1}); };
const vol = (K, f, q, v, am, o) => K.ruis({f, q, a: .3, h: D, d: .5, v, ...(am ? {am} : {}), ...o});
const hum = (K, f, v, o) => K.toon({f, vorm: 'triangle', a: .3, h: D, d: .5, v, ...o});
const vaak = (n, K, f) => { for (let i = 0; i < n; i++) f(.8 + (D - 4) * (i + K.r() * .7) / n, i); };
const pak = K => { vol(K, 300, 1.6, .16, [.9, .5]); vol(K, 205, 4, .16, [.17, .5]); vol(K, 430, 2, .09, [.23, .6]); }; // de pomp in je rug
// werelden met lucht
bg('Venus', -36, K => { vol(K, [150, 260, 180, 240, 150], .8, 1.2, [.11, .7]); vol(K, 420, 1, .25, [.17, .6]); hum(K, 76, .16); vaak(3, K, t => K.ruis({t, f: [300, 130], q: .8, a: .4, h: .4, d: 1.6, v: .9})); });
bg('Mars', -40, K => { vol(K, [420, 700, 380, 860, 420], 1.6, .8, [.22, .9]); vol(K, [900, 1500, 1000, 900], 2.5, .22, [.13, .9]); vaak(7, K, t => K.korrels({t, over: .7, n: 9, f: [700, 1900], q: 4, d: .04, v: .18})); });
bg('Titan', -38, K => { vol(K, [210, 320, 190, 260, 210], 1.1, 1, [.07, .7]); vaak(16, K, t => { const f = 260 + 190 * K.r(); K.toon({t, f: [f, f * .45], vorm: 'triangle', a: .02, h: 0, d: .14, v: .3}); K.ruis({t, f: f * 2, q: 3, a: .02, h: 0, d: .1, v: .3}); }); });
bg('ster', -40, K => { vol(K, [520, 800, 480, 640, 520], 1.2, .5, [.19, .8]); vol(K, 230, 1, .5, [.08, .6]); vaak(5, K, t => { for (const m of [0, .16, .3]) K.toon({t: t + m, f: [300, 360, 280], vorm: 'triangle', lp: 900, a: .05, h: .02, d: .12, v: .08}); }); });
bg('rood', -39, K => { vol(K, [180, 300, 200, 180], .9, 1, [.31, .6]); hum(K, 98, .12, {tr: [.4, .02]}); vaak(9, K, t => K.korrels({t, over: .8, n: 8, f: [400, 1200], q: 7, d: .05, v: .35})); });
bg('blauw', -40, K => { for (const f of [294, 441, 589]) K.toon({f, a: .3, h: D, d: .5, v: .05, am: [.21 + f / 4000, .9]}); vol(K, [1100, 1700, 900, 1100], 3, .3, [.35, .9]); vol(K, 260, 1, .3); });
// zonder lucht: je hoort je pak, en wat er door de grond je laarzen in komt
bg('Moon', -45, K => { pak(K); vaak(2, K, t => K.ruis({t, f: [420, 240], q: 6, a: .5, h: .3, d: 1.4, v: .4})); });
bg('Mercury', -43, K => { pak(K); vaak(12, K, t => S(K, {t, f: 310 + 230 * K.r(), p: [1, 1.9, 3.1, 4.4], d: .16, v: .09})); });
bg('Io', -40, K => { pak(K); vol(K, [170, 230, 160, 170], 2, 1, [.7, .7]); hum(K, 172, .06, {am: [5.3, .6]}); vaak(3, K, t => K.ruis({t, f: [190, 420, 170], q: 1.6, a: .6, h: .3, d: 1.2, v: 1})); });
bg('Europa', -42, K => { pak(K); vaak(4, K, t => { const m = .7 + .5 * K.r(); K.toon({t, f: [620 * m, 250 * m, 170 * m], a: .12, h: .1, d: 1, v: .05}); K.ruis({t, f: [500, 220], q: 5, a: .1, h: .1, d: .7, v: .22}); }); hum(K, 220, .03, {tr: [.13, .05]}); });
bg('Ganymede', -43, K => { pak(K); for (const [f, a] of [[196, .13], [294, .19], [392, .29]]) K.ruis({f, q: 22, a: .3, h: D, d: .5, v: .5, am: [a, 1]}); });
bg('Callisto', -45, K => { pak(K); hum(K, 220, .014, {am: [.09, .9]}); vaak(2, K, t => S(K, {t, f: 196, p: [1, 1.5, 2.76], d: 2.2, v: .04, a: .2})); });
bg('enceladus', -42, K => { pak(K); vol(K, [340, 620, 380, 560, 340], 1.3, .5, [.27, .95]); vaak(4, K, t => K.ruis({t, f: [260, 760, 400], q: 1.2, a: .7, h: .4, d: 1, v: .5})); });
bg('ceres', -44, K => { pak(K); vaak(9, K, t => K.korrels({t, over: .9, n: 9, f: [380, 900], q: 9, d: .05, v: 1.4})); });
bg('Pluto', -45, K => { pak(K); vol(K, [280, 340, 250, 280], 7, .5, [.06, .9]); vaak(3, K, t => K.toon({t, f: [165, 156], vorm: 'triangle', a: 1, h: .3, d: 1.5, v: .06})); });
bg('psyche', -43, K => { pak(K); vaak(5, K, t => S(K, {t, f: 168 + 70 * K.r(), p: [1, 1.47, 2.09, 2.95, 4.1], d: 1.8, v: .045, a: .08})); hum(K, 176, .015, {am: [.4, .7]}); });
bg('komeet', -43, K => { pak(K); vol(K, [520, 760, 560, 520], 2, .3, [.43, .8]); vaak(8, K, t => K.ruis({t, f: [700, 1300], q: 4, a: .15, h: .05, d: .3, v: .3})); });
bg('puin', -44, K => { pak(K); vaak(6, K, (t, i) => { S(K, {t, f: 150 + 90 * K.r(), p: [1, 1.8, 2.7], d: .3, v: .06}); K.korrels({t, over: .4, n: 5, f: [260, 600], q: 3, d: .05, v: .2}); }); });
bg('rest', -41, K => { pak(K); vaak(26, K, (t, i) => S(K, {t: 1 + i * .56, f: 175, p: [1, 1.6, 2.9], d: .16, v: .06})); vol(K, [300, 900, 320, 300], 5, .35, [.11, .9]); });
// de vier gasreuzen
bg('Jupiter', -36, K => { vol(K, [260, 420, 240, 340, 260], .7, 1, [.13, .7]); hum(K, 82, .16, {tr: [.2, .03]}); vaak(4, K, t => { K.ruis({t, f: [520, 170], q: .8, a: .05, h: .1, d: 1.6, v: 1.6}); K.toon({t, f: [150, 82], vorm: 'triangle', a: .05, h: .2, d: 1.2, v: .3}); }); });
bg('Saturn', -37, K => { vol(K, [700, 1050, 640, 900, 700], 2.6, .9, [.18, .5]); vol(K, 360, 1.2, .4); K.toon({f: [294, 300, 290, 294], vorm: 'triangle', lp: 800, a: .3, h: D, d: .5, v: .05, am: [.1, .9]}); });
bg('Uranus', -39, K => { vol(K, [1200, 900, 1500, 1200], 5, .7, [.09, .8]); vol(K, 420, 3, .3, [.05, .8]); vaak(10, K, t => S(K, {t, f: 520 + 420 * K.r(), p: [1, 1.52, 2.24], d: .6, v: .07, lp: 2400})); });
bg('Neptune', -35, K => { vol(K, [320, 760, 280, 980, 320], 1.1, 1, [.41, .95]); vol(K, [520, 1300, 480, 520], 4, .35, [.41, .95]); hum(K, 92, .16, {am: [.23, .8]}); });
// de basis: een kamer waar het warm is. Lage laag, en af en toe een toon uit dezelfde familie
bg('basis', -43, K => { vol(K, 210, 1, .35, [.12, .4]); for (const [f, a] of [[110, .07], [165, .11], [220, .09]]) K.toon({f, vorm: 'triangle', lp: 600, a: .3, h: D, d: .5, v: .07, am: [a, .9]}); [[1.5, 3], [5.2, 2], [8.1, 0], [12.4, 4]].forEach(([t, n]) => snaar(K, t, noot(n) , .07, 2.2)); });

// welke bodem en welke achtergrond hoort bij een plek
const BODEM = {mul: 'poeder', gloed: 'korst', zwavel: 'korst', ijs: 'ijs', slik: 'slik', pekel: 'zout', stikstof: 'sneeuw', scherf: 'glas', sporen: 'mos'}, EIGEN = {Mars: 'zand', psyche: 'metaal', schroot: 'metaal', enceladus: 'sneeuw', bennu: 'korst', dimorphos: 'korst', apophis: 'korst', blauw: 'glas', rood: 'korst'};
const KOMEET = ['staart', 'halley', 'arrokoth', 'oort', 'chariklo', 'eris'];
const plek = p => { const w = p.wereld || p.bron || '', g = typeof Overleven !== 'undefined' && Overleven.profiel?.(p)?.grond; return {bodem: EIGEN[w] || EIGEN[p.k] || BODEM[g] || 'poeder', achter: A[w] ? w : KOMEET.includes(w) || p.k === 'ijs' ? 'komeet' : A[p.k] ? p.k : p.k === 'wit' || p.k === 'nevel' || p.alarm ? 'rest' : 'puin', lucht: w === 'Mars' ? .5 : ['Venus', 'Titan'].includes(w) || ['ster', 'rood', 'blauw'].includes(p.k) ? 1 : 0}; };
// waar een steen van gemaakt is, voor het hakken
const stof = m => { const q = Mineralen.L[m] || {}; return q.s === 'ijs' || /ijs|rijp/.test(m) ? 'ijs' : q.v === 'metaal' || q.s === 'titaan' || q.s === 'goud' || m === 'goudader' ? 'metaal' : /glas|kwarts|kristal|diamant|amethist|korund|opaal|olivijn|silica|sic/.test(m) ? 'glas' : 'steen'; };
return {KL, A, plek, stof, noot};
})();
