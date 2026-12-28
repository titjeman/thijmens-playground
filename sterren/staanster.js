// Staan bij een andere ster: waar je planeet staat, hoe de ster eruitziet, en waar alle andere sterren (en onze zon) vandaar staan. Zuiver rekenwerk plus de teksten ervan.
// staan.js gebruikt dit in plaats van staanhemel.js als de sleutel met 's:' begint. hemel(o, d) heeft daarom dezelfde functies als Staanhemel.
// Werkt ook in node (sterren-dev/staanster.test.js). Geen opslag, geen three.js.
// Gemeten: richting, afstand, helderheid en kleur van de sterren. Berekend: alles wat daaruit volgt. Verbeeld: de planeet zelf, zijn draaiing en zijn grond.
const Staanster = (() => {
const A = typeof Astronomy !== 'undefined' ? Astronomy : require('./astronomy.js');
const {sin, cos, asin, acos, atan2, sqrt, hypot, log10, max, min, round, abs, PI} = Math, G = PI / 180, AE = 149597870.7, LJ_AE = 63241.08, klem = x => max(-1, min(1, x));
const inp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], uitp = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], een = a => { const l = hypot(...a) || 1; return a.map(x => x / l); }, som = (a, k, b, m) => a.map((x, i) => x * k + b[i] * m);
// de drie sterren van Alfa Centauri staan zo dicht bij elkaar dat een tiende lichtjaar telt (Akeson 2021: 1,3319 parsec; Gaia DR3 voor Proxima: 1,3020 parsec)
const LJ = {71683: 4.344, 71681: 4.344, 70890: 4.2465}, lj = o => LJ[o.hip] || o.lj;
// begeleiders in dezelfde baan: M = absolute helderheid, au = halve lange as van de baan. Hun plaats aan de hemel is verbeeld, hun helderheid volgt uit de gemiddelde afstand
const MEE = {32349: [{n: 'Sirius B', M: 11.18, au: 19.8, kl: 0xcfdcff}], 37279: [{n: 'Procyon B', M: 13, au: 15.1, kl: 0xf4f4ff}], 71683: [{n: 'Toliman', hip: 71681, M: 5.71, au: 23.3, kl: 0xffd9a8}], 71681: [{n: 'Rigil Kentaurus', hip: 71683, M: 4.38, au: 23.3, kl: 0xfff2d8}]};
const EN = {27989: 'Betelgeuse', 11767: 'Polaris'}, en = () => typeof BT !== 'undefined' && BT.en;
const naam = o => (en() && EN[o.hip] || o.naam).replace(/ \(.*/, '');

// de afstand waar een planeet even veel licht krijgt als de aarde, en wat daaruit volgt. d = {R, T, M, L} van Diepte.ster
function planeet(d) { const au = sqrt(d.L); return {au, breed: 2 * asin(min(1, d.R * 695700 / (au * AE))) / G, jaar: d.M ? sqrt(au ** 3 / d.M) : null}; }
// onze zon vandaar gezien: richting, helderheid en in welk sterrenbeeld (alleen zinnig als de andere sterren nog bijna op hun plek staan)
function thuis(o) { const v = o.v.map(x => -x), af = lj(o), r = ((atan2(v[1], v[0]) / G + 360) % 360) / 15, de = asin(klem(v[2])) / G; return {v, d: af, m: 4.83 + 5 * log10(af / 32.6156), beeld: A.Constellation(r, de).symbol}; }
// alle sterren vanaf ster o. vast = zijn afstand kennen we niet goed, dus hij blijft staan waar wij hem zien
function lijst(o, sterren) {
  const H = o.v.map(x => x * lj(o)), mee = (MEE[o.hip] || []).map(q => q.hip), l = [];
  for (const s of sterren) { if (s.hip === o.hip || mee.includes(s.hip)) continue; const a = lj(s); if (!a) { l.push({o: s, v: s.v, m: s.m, c: s.c, vast: 1, weg: 0}); continue; }
    const q = s.v.map((x, i) => x * a - H[i]), af = hypot(...q); if (af < .01) continue; const v = q.map(x => x / af); l.push({o: s, v, m: s.m + 5 * log10(af / a), c: s.c, d: af, weg: acos(klem(inp(v, s.v))) / G}); }
  return l;
}
// figuren die nog lijken op die van ons: elk punt schuift mee met zijn ster. Is er een verder weg dan 12 graden, dan is de figuur kapot en laten we hem weg
function figuren(beelden, l) { const u = []; for (const b of beelden) { let mis = 0; const lijnen = b.lijnen.map(r => r.map(p => { let h = .9998, s = null; for (const q of l) { const k = q.o.v; if (abs(k[0] - p[0]) > .03) continue; const d = inp(k, p); if (d > h) { h = d; s = q; } } if (!s) return p; mis = max(mis, s.weg); return s.v; })); if (mis < 12) u.push({b, lijnen, v: een(lijnen.flat().reduce((a, c) => som(a, 1, c, 1), [0, 0, 0])), weg: mis}); } return u; }

// het stelsel van de plek. De draaias is zo gekozen dat het noorden daar ongeveer ons noorden is en onze zon om middernacht op zijn hoogst staat. Dat is verbeeld: een echte planeet kan anders draaien
const BR = 40;
function hemel(o, d) {
  const k = o.id, P = planeet(d), z = o.v, np = [0, 0, 1], q0 = som(np, 1, z, -inp(np, z)), N = een(hypot(...q0) > 1e-3 ? q0 : [1, 0, 0]), Y = uitp(N, z), DAG = 864e5, T = thuis(o), mee = MEE[o.hip] || [];
  const uur = (_, t) => (+(t?.date || t) / 36e5 % 24 + 24) % 24;
  function voet(_, t) { const a = (uur(0, t) - 12) * 15 * G, U = som(som(z, cos(a), Y, sin(a)), cos(BR * G), N, sin(BR * G)), O = een(uitp(N, U)); return {U, N: uitp(U, O), W: O.map(x => -x), ik: z.map(x => -x), a: {N, X: z, Y}}; }
  const lok = (f, v) => [inp(v, f.W), inp(v, f.U), inp(v, f.N)], hoog = v => asin(klem(v[1])) / G, komp = v => ((atan2(-v[0], v[2]) / G) % 360 + 360) % 360;
  function stand(_, t) {
    const f = voet(0, t), v = lok(f, z), punt = (b, r, x) => { const w = lok(f, r); return {b, v: w, hoogte: hoog(w), kompas: komp(w), breed: 0, fase: 0, vol: 1, zon: v, dicht: false, achter: false, ...x}; };
    const zon = {b: 'Sun', v, afst: P.au * AE, breed: P.breed, hoogte: hoog(v), kompas: komp(v), deel: 1, achter: null}, l = [punt('Thuis', T.v, {mag: T.m, afst: T.d * LJ_AE * AE, lj: T.d})];
    // een begeleider loopt een uur of drie op zijn ster achter: in de late middag staan ze samen aan de hemel, om tien uur is hij weg
    mee.forEach((q, i) => l.push(punt('Mee' + i, som(z, cos(.75), Y, sin(.75)), {mag: q.M + 5 * log10(q.au / (10 * 206264.8)), afst: q.au * AE, mee: q})));
    return {k, t: new Date(+t), zon, l, f, om: null, uur: uur(0, t)};
  }
  const opUur = (_, nu, u) => new Date(+nu + (u - uur(0, nu)) / 24 * DAG);
  return {PLEK: {[k]: {}}, TEMP: {[k]: [15, 15, null]}, stand, voet, lokaal: lok, uur, opUur, dagms: () => DAG, dagloop: (_, nu, n = 48) => Array.from({length: n + 1}, (_, i) => hoog(lok(voet(0, opUur(0, nu, i / n * 24)), z))), temp: () => ({zon: 15, schaduw: 15, nacht: false}), draai: f => [...f.W, ...f.U, ...f.N], ster: (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]], stand3: null, thuis: T, planeet: P, mee, ster_: o, d, kan: () => true};
}

const ster = k => typeof k === 'string' && k.startsWith('s:') ? (typeof window !== 'undefined' && window.__sterren?.obj?.[k]) || null : null;
const kan = k => { const o = ster(k); return !!(o?.lj && Diepte.ster(o).L); };
const uit = {MEE, naam, planeet, thuis, lijst, figuren, hemel, ster, kan, lj};
if (typeof BT === 'undefined') { if (typeof module !== 'undefined' && module.exports) module.exports = uit; return uit; }

// ---------------------------------------------------------------- teksten
Object.assign(BT.N, {
  zsPlek: ['Bij {n}', 'Near {n}'], zsNaam: ['Denkbeeldige planeet', 'Imagined planet'], zsWaar: ['{a} keer de afstand aarde–zon', '{a} times the Earth–Sun distance'], zsDruk: ['verbeeld, zoals thuis', 'imagined, like at home'],
  zsT: ['Op deze afstand is een planeet even warm als de aarde. {n} is hier {b}. {j}De grond is verbeeld.', 'At this distance a planet is as warm as Earth. {n} looks {b} here. {j}The ground is imagined.'],
  zsJaar: ['Eén rondje duurt {j}. ', 'One orbit takes {j}. '], zsB: ['{x} keer zo breed als de zon thuis', '{x} times as wide as our Sun from home'], zsG: ['even breed als de zon thuis', 'as wide as our Sun from home'], zsJ: ['{n} jaar', '{n} years'], zsD: ['{n} dagen', '{n} days'],
  zsZoek: ['Zoek onze zon', 'Find our Sun'], zsThuis: ['Onze zon', 'Our Sun'], zsThuisZ: ['Onze zon (te zwak voor je oog)', 'Our Sun (too faint for your eye)'],
  zsDaar: ['Daar is onze zon', 'There is our Sun'], zsDaarM: ['Helderheid {m}: {h}.', 'Magnitude {m}: {h}.'], zsDaarB: ['Hij staat in {b}.', 'It is in {b}.'], zsDaarL: ['Het licht dat je hier ziet, vertrok {n} jaar geleden. De aarde staat er vlak naast, maar die zie je niet.', 'The light you see here left {n} years ago. Earth is right beside it, but too faint to see.'],
  zsH0: ['een van de helderste sterren', 'one of the brightest stars'], zsH1: ['een heldere ster', 'a bright star'], zsH2: ['een gewone, zwakke ster', 'an ordinary, faint star'], zsH3: ['net te zien als het heel donker is', 'just visible when it is very dark'], zsH4: ['te zwak voor je oog. De ring wijst de plek aan', 'too faint for your eye. The ring marks the spot'],
  zsLucht: ['gemiddeld, zo gekozen', 'on average, by choice'], zsDag: ['Een dag van 24 uur, zo gekozen', 'A 24-hour day, by choice'], zsVal: ['We gaven deze planeet lucht zoals thuis. De veer wordt dus net zo afgeremd.', 'We gave this planet air like at home, so the feather is slowed in the same way.'],
  zsZon: ['{n} is hier {b}.', '{n} looks {b} here.'], zsZonF: ['Kijk ook hier nooit recht in de ster.', 'Never look straight at the star here either.'], zsAf: ['Afstand: {n} miljoen km.', 'Distance: {n} million km.'],
  zsSter: ['Op {d} lichtjaar van hier. Vanaf de aarde is het {l} lichtjaar.', '{d} light years from here. From Earth it is {l} light years.'], zsFel: ['Hier {x} keer zo helder als thuis.', '{x} times as bright here as at home.'], zsZwak: ['Hier {x} keer zo zwak als thuis.', '{x} times fainter here than at home.'], zsGelijk: ['Hier ongeveer even helder als thuis.', 'About as bright here as at home.'], zsVast: ['Zijn afstand is niet goed bekend. Daarom staat hij hier op dezelfde plek als thuis.', 'Its distance is not well known, so it is drawn in the same place as at home.'],
  zsMee: ['Een begeleider: hij en {n} draaien om elkaar, gemiddeld {a} keer zo ver uit elkaar als de aarde en de zon. {h}', 'A companion: it and {n} circle each other, on average {a} times as far apart as Earth and the Sun. {h}'], zsMeeF: ['Hij schijnt hier {x} keer zo fel als onze volle maan.', 'It shines {x} times as bright as our full Moon.'], zsMeeV: ['Hij schijnt hier ongeveer zo fel als onze volle maan.', 'It shines about as bright as our full Moon.'], zsMeeP: ['Waar hij nu staat, is verbeeld.', 'Where it is right now is imagined.'],
  zsG_af: ['Afstand tot {n}: {l} lichtjaar', 'Distance to {n}: {l} light years'], zsG_kl: ['Kleur en helderheid van {n}', 'Colour and brightness of {n}'], zsG_rt: ['Temperatuur en grootte van {n}, uit metingen', 'Temperature and size of {n}, from measurements'], zsG_st: ['Richting, afstand en helderheid van {n} andere sterren', 'Direction, distance and brightness of {n} other stars'],
  zsB_au: ['Waar een planeet even veel licht krijgt als de aarde: {a} keer zo ver als wij van de zon', 'Where a planet gets as much light as Earth: {a} times as far as we are from the Sun'], zsB_br: ['Hoe breed {n} is aan de hemel, en hoe lang een jaar duurt', 'How wide {n} looks in the sky, and how long a year lasts'], zsB_st: ['Waar elke ster vandaar staat en hoe helder hij is. Dichtbije sterren verspringen, verre blijven staan', 'Where each star is from there and how bright. Nearby stars jump, distant ones stay put'], zsB_zon: ['Onze zon: helderheid {m}', 'Our Sun: magnitude {m}'], zsB_schat: ['Geschat: temperatuur en grootte van {n}, uit zijn kleur, helderheid en afstand', 'Estimated: temperature and size of {n}, from its colour, brightness and distance'],
  zsV_pl: ['De planeet zelf. Niemand weet of hij bestaat', 'The planet itself. Nobody knows if it exists'], zsV_gr: ['De grond, de lucht, de dag van 24 uur en de zwaartekracht', 'The ground, the air, the 24-hour day and the gravity'], zsV_as: ['Hoe de planeet draait, dus welke sterren hoog staan', 'How the planet spins, so which stars stand high'], zsV_vast: ['Van {n} sterren kennen we de afstand niet goed. Die staan waar wij ze thuis zien', 'We do not know the distance of {n} stars well. They are drawn where we see them from home'], zsV_mis: ['Zwakke sterren die thuis niet te zien zijn, ontbreken', 'Faint stars that cannot be seen from home are missing'], zsV_slot: ['Zo dicht bij zijn ster keert een planeet waarschijnlijk altijd dezelfde kant naar hem toe. Dan komt de ster nooit op of onder', 'This close, a planet probably always keeps the same side to its star. The star would then never rise or set'], zsV_jong: ['Deze ster is pas {n} miljoen jaar oud. De aarde deed er tientallen miljoenen jaren over om af te komen', 'This star is only {n} million years old. Earth took tens of millions of years to form'], zsV_mee: ['In het echt trekt {n} een planeet hier waarschijnlijk uit zijn baan', 'In reality {n} would probably pull a planet here out of its orbit'],
  zsBron: ['Bronnen: Hipparcos en Gaia (richting en afstand van sterren). De rest is hier uitgerekend.', 'Sources: Hipparcos and Gaia (direction and distance of stars). The rest is calculated here.'],
});
const t_ = BT.t, nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d}).replace('-', '−'), get2 = x => nl(+x.toPrecision(2), x < .1 ? 3 : x < 1 ? 2 : x < 10 ? 1 : 0), breed = P => { const x = P.breed / .533; return x > .93 && x < 1.07 ? t_('zsG') : t_('zsB', {x: get2(x)}); };
const jaar = P => P.jaar == null ? '' : P.jaar < 2 ? t_('zsD', {n: nl(+(P.jaar * 365.25).toPrecision(3))}) : t_('zsJ', {n: get2(P.jaar)});
// de wereld zoals staan.js hem in zijn tabel K heeft staan
function wereld(k) { const o = ster(k), d = Diepte.ster(o), sc = {...Diepte.sterLand(o).scene}; delete sc.zongr; return {g: 9.81, lucht: 4, ster: o, d, k: 'aards', sc, uur: 17.1, kijk: 0}; }
function tekst(k) { const o = ster(k), P = planeet(Diepte.ster(o)), n = naam(o), j = jaar(P); return {naam: t_('zsNaam'), plek: t_('zsPlek', {n}), waar: t_('zsWaar', {a: get2(P.au)}), druk: t_('zsDruk'), t: t_('zsT', {n, b: breed(P), j: j && t_('zsJaar', {j})}), foto: 0}; }
const hoeHelder = m => t_(m < 1.5 ? 'zsH0' : m < 3 ? 'zsH1' : m < 5 ? 'zsH2' : m < 6.3 ? 'zsH3' : 'zsH4'), beeldNaam = s => BT.en ? FIGUREN[s]?.[0] || s : BEELDNL[s] || s;
function overThuis(o) { const h = thuis(o); return [t_('zsDaarM', {m: nl(h.m, 1), h: hoeHelder(h.m)}), h.d < 40 ? t_('zsDaarB', {b: beeldNaam(h.beeld)}) : '', t_('zsDaarL', {n: nl(h.d, h.d < 100 ? 1 : 0)})].filter(Boolean).join(' '); }
function overSter(q, o) { if (q.vast) return t_('zsVast'); const x = 10 ** ((q.o.m - q.m) / 2.5); return `${t_('zsSter', {d: get2(q.d), l: nl(lj(q.o), lj(q.o) < 100 ? 1 : 0)})} ${x > 1.15 ? t_('zsFel', {x: get2(x)}) : x < .87 ? t_('zsZwak', {x: get2(1 / x)}) : t_('zsGelijk')}`; }
function overMee(p, o) { const x = 10 ** ((-12.7 - p.mag) / 2.5); return `${t_('zsMee', {n: naam(o), a: get2(p.mee.au), h: x > 1.6 ? t_('zsMeeF', {x: get2(x)}) : t_('zsMeeV')})} ${t_('zsMeeP')}`; }
// 'Wat is echt?': [gemeten, berekend, verbeeld]
function echt(o, l) { const d = Diepte.ster(o), P = planeet(d), n = naam(o), vast = l.filter(q => q.vast).length, m = MEE[o.hip]?.[0];
  return [[t_('zsG_af', {n, l: nl(lj(o), lj(o) < 100 ? 1 : 0)}), t_('zsG_kl', {n}), ...(d.schat ? [] : [t_('zsG_rt', {n})]), t_('zsG_st', {n: nl(l.length - vast)})],
    [t_('zsB_au', {a: get2(P.au)}), t_('zsB_br', {n}), t_('zsB_st'), t_('zsB_zon', {m: nl(thuis(o).m, 1)}), ...(d.schat ? [t_('zsB_schat', {n})] : [])],
    [t_('zsV_pl'), t_('zsV_gr'), t_('zsV_as'), t_('sogE_melk'), ...(vast ? [t_('zsV_vast', {n: nl(vast)})] : []), t_('zsV_mis'), ...(P.au < .3 ? [t_('zsV_slot')] : []), ...(d.leef && d.leef < 60 ? [t_('zsV_jong', {n: nl(d.leef)})] : []), ...(o.hip === 32349 ? [t_('zsV_mee', {n: m.n})] : [])]]; }
return {...uit, wereld, tekst, breed, jaar, hoeHelder, beeldNaam, overThuis, overSter, overMee, echt, get2};
})();
