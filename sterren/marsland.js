// Marsland: elke landing op Mars is een ander stuk Mars. Eén getal (het zaad) bepaalt het soort gebied, de heuvels, de kleuren, welke plekken er liggen, waar ze liggen,
// waar de verdwenen missie is en wat er misgaat als je iets pakt. Hetzelfde zaad geeft altijd precies hetzelfde gebied terug, dus een gebied is na te spelen en te testen.
// s.vast.ml = {zaad, geb, plek: [[soort, x, z, straal, gevaar], ...], doel: welke plek, ...}. De plekken zelf staan in draad.js.
// Opslag: Smid.s.drd.v = [laatste gebied, laatste soort doel], zodat je nooit twee keer achter elkaar hetzelfde krijgt.
const Marsland = (() => {
const {sin, cos, PI, min, max, hypot, abs, floor, exp, random} = Math, ob = x => x && typeof x === 'object' && !Array.isArray(x);
const MAAT = 1.7; // zo groot als Io en Europa: 231 meter van je lander tot de rand
const hs = (x, z) => { const s = sin(x * 127.1 + z * 311.7) * 43758.5453; return s - floor(s); }, gl = q => q * q * (3 - 2 * q), stap = (a, b, x) => gl(max(0, min(1, (x - a) / (b - a)))), ru = (x, z) => { const i = floor(x), k = floor(z), u = gl(x - i), w = gl(z - k), a = hs(i, k), c = hs(i + 1, k), d = hs(i, k + 1), e = hs(i + 1, k + 1); return a + (c - a) * u + (d - a) * w + (a - c - d + e) * u * w; };

// ---------------------------------------------------------------- de gebieden. sc: wat er anders is aan land en lucht, vorm: extra hoogte, st: de losse stenen, berg: [hoogte, spiegel mag] van de wand in de verte
const GEB = {
  heuvels: {sc: {ruw: 1.05, krater: .25}, berg: 1},
  duinen: {sc: {ruw: .5, krater: 0, golf: 1.3, ga: [.3, .15, .08], gb: [.7, .41, .21], lo: [.78, .58, .4], mk: [.76, .55, .37]}, st: .35, berg: .45, vorm: (x, z) => { const p = (x * .8 + z * .6) * .045 + 1.1 * ru(x * .014, z * .014), s = p - floor(p); return 3.4 * (s < .72 ? gl(s / .72) : 1 - gl((s - .72) / .28)) * (.35 + .65 * ru(x * .017 + 4, z * .017)); }},
  kraters: {sc: {ruw: .55, krater: 1.05, golf: .2, ga: [.25, .13, .09], gb: [.5, .29, .19], lo: [.62, .46, .36], hi: [.28, .21, .18], mk: [.58, .42, .33], mist: .008}, berg: .7},
  tafels: {sc: {ruw: .5, krater: .1, ga: [.36, .13, .06], gb: [.66, .29, .13]}, berg: 1.35, vorm: (x, z) => 5.2 * stap(.5, .59, ru(x * .021, z * .021) + .06 * ru(x * .11, z * .11)) + 3.4 * stap(.66, .74, ru(x * .021, z * .021) + .05 * ru(x * .13, z * .13))},
  geulen: {sc: {ruw: .6, krater: .15, ga: [.3, .15, .1], gb: [.58, .34, .22], lo: [.68, .5, .38], mk: [.64, .46, .35]}, berg: .85, vorm: (x, z) => { const q = (ru(x * .015 + 2, z * .015) + .25 * ru(x * .05, z * .05) - .6) * 11; return -5.5 * exp(-q * q); }},
  keien: {sc: {ruw: .4, krater: .35, golf: .3, ga: [.2, .11, .09], gb: [.44, .27, .2], lo: [.7, .52, .4], hi: [.4, .3, .25], mist: .013}, st: 1.7, berg: 0}};
const GK = Object.keys(GEB);
// de plekken: [straal, gevaren die erbij passen]
const PLEK = {poort: [14, ['jager', 'rots']], kloof: [10, ['rots', 'jager']], wrak: [9, ['jager', 'storm']], krater: [13, ['inslag', 'storm']], kamp: [11, ['storm', 'jager', 'inslag']], zuilen: [9, ['rots', 'inslag']]}, PK = Object.keys(PLEK);

// de natuur per gebied: [vorm, aantal, kleinste, grootste, materiaal, kleuren, opties] zoals in vulling.js. Zout, ijs en steen kan echt op Mars, de planten zijn verzonnen: taai spul dat laag blijft en 's nachts oplicht
const GROEN = [0x24403a, 0x86b89a, 0x4a3226, 0x7dffd8], PAARS = [0x34183c, 0xa8689c, 0x3c2230, 0xff9ad8], GEEL = [0x5c4212, 0xdcb85a, 0x4e2e1c, 0xffe08a], STEEN = [0xa85c38, 0x5c2a1c, 0x7c4028];
// hoeden en schermbomen zijn zo hoog dat je eronderdoor loopt: kleiner hangt hun blad precies op hoofdhoogte en loop je erdoorheen (botstest.py)
// hoop: zoveel bij elkaar, dus kleine groepjes verspreid over het hele gebied in plaats van een paar grote bossen
const NATUUR = {
  heuvels: [['knol', 90, .7, 2.2, 'groei', GROEN, {kl: 1, hoop: 5}], ['krul', 84, 1.8, 5, 'groei', GROEN, {kl: 1, hoop: 4, d: .1}], ['gras', 990, .5, 1.3, 'groei', GROEN, {kl: 1, hoop: 18, ver: 62}], ['boog', 4, 4, 8, 'steen', STEEN, {poort: 1}]],
  duinen: [['ribben', 13, 2.4, 5.5, 'bot', [0xe6dcc4, 0x8f8268], {zand: 1}], ['kristal', 86, .8, 2.6, 'ijs', [0xffe6d2, 0xc07a58], {kl: 1, hoop: 5}], ['gras', 990, .7, 1.7, 'groei', GEEL, {kl: 1, hoop: 18, ver: 62}], ['waaier', 42, 2, 4.4, 'groei', GEEL, {kl: 1, hoop: 3, d: .12}], ['hoodoo', 8, 4, 9, 'steen', STEEN, {d: .3, x: 1}]],
  kraters: [['kristal', 114, .9, 4, 'ijs', [0xd2f2ff, 0x4f8aa8, 0x7fd8ff], {kl: 1, hoop: 5}], ['penitent', 48, 1, 3, 'ijs', [0xf2f8fc, 0x86b4cc], {kl: 1, hoop: 5}], ['schots', 22, 1.4, 4.6, 'ijs', [0xc8dce4, 0x6b5048], {d: .5}], ['zwam', 58, 3.5, 5, 'groei', PAARS, {kl: 1, hoop: 4, d: .13}]],
  tafels: [['parasol', 52, 3.8, 7.5, 'groei', GROEN, {kl: 1, hoop: 3, d: .1}], ['hoodoo', 16, 4, 10, 'steen', STEEN, {d: .3, x: 1}], ['gras', 960, .5, 1.2, 'groei', GEEL, {kl: 1, hoop: 18, ver: 62}], ['knol', 44, .7, 1.8, 'groei', GROEN, {kl: 1, hoop: 5}]],
  geulen: [['koraal', 90, .9, 3, 'groei', PAARS, {kl: 1, hoop: 4}], ['waaier', 68, 2.4, 5.8, 'groei', GROEN, {kl: 1, hoop: 3, d: .12}], ['varen', 176, .7, 1.7, 'groei', GROEN, {kl: 1, hoop: 6}], ['gras', 960, .5, 1.3, 'groei', GROEN, {kl: 1, hoop: 18, ver: 62}]],
  keien: [['splinter', 34, 2, 7.5, 'steen', STEEN, {d: .5}], ['zwam', 112, 3.5, 6.5, 'groei', PAARS, {kl: 1, hoop: 4, d: .13}], ['schoorsteen', 16, 2, 6, 'steen', [0xb88a6c, 0x4c281c, 0xe8c890], {d: .5}], ['knol', 90, .7, 2, 'groei', PAARS, {kl: 1, hoop: 5}]]};
// wat er om je voeten groeit: [kleuren, halmen, bloemen, vanaf welke plekken]. Het komt in velden, met kale grond ertussen
const TAPIJT = {heuvels: [GROEN, .55, .2, .34], duinen: [GEEL, .4, .08, .42], kraters: [PAARS, .22, .22, .42], tafels: [GEEL, .5, .16, .36], geulen: [GROEN, .7, .28, .28], keien: [PAARS, .4, .25, .36]}, tapijt = m => TAPIJT[m.geb];
const natuur = m => NATUUR[m.geb] || [];

const aan = (p, tocht, bl) => p.wereld === 'Mars' && !p.alarm && !bl && tocht !== 'eerste' && tocht !== 'blij';
// alles wat uit het zaad volgt en geen landschap nodig heeft
function lees(zaad, eerst) {
  const g = Wereldplek.bron(zaad), sch = l => l.map(k => [g(), k]).sort((a, b) => a[0] - b[0]).map(q => q[1]), geb = GK[floor(g() * GK.length)]; const P5 = sch(PK.filter(k => k !== 'poort')), oud = g() < .3; /* de oude poort is zeldzaam: dan blijft hij bijzonder */ let l = oud ? sch(['poort', ...P5.slice(0, 3)]) : P5.slice(0, 4); let doel = floor(g() * 4); const ver = sch([0, 1, 2, 3]), a0 = g() * 2 * PI;
  if (eerst) { /* het lied van Mars ligt achter de oude poort, en de eerste keer niet te ver */ l = ['poort', ...l.filter(k => k !== 'poort')].slice(0, 4); doel = 0; const i = ver.indexOf(1); [ver[0], ver[i]] = [ver[i], ver[0]]; }
  return {zaad, geb, soort: l, doel, ver, a0, gev: l.map(k => PLEK[k][1][floor(g() * PLEK[k][1].length)]), vind: floor(g() * 9), nv: 1 + (g() < .5), spiegel: g() < .5 ? -1 : 1, berg: GEB[geb].berg * (.75 + .5 * g()), nr: floor(g() * 4)};
}
// een nieuw zaad: echt toeval, maar nooit hetzelfde gebied of hetzelfde soort doel als de vorige keer
function kies(opt) {
  const eerst = !Nest.heeft('Mars'); if (Marsland.dwing != null) return lees(Marsland.dwing >>> 0, eerst); if (opt.zaad != null || Wereldplek.dwing) return lees(Wereldplek.getal(`mars:${opt.zaad ?? ''}:${Wereldplek.dwing?.nr ?? ''}`), eerst); // alleen tests
  const d = ob(Smid.s.drd) ? Smid.s.drd : (Smid.s.drd = {}), v = Array.isArray(d.v) ? d.v : []; let m; for (let i = 0; i < 40; i++) { m = lees(random() * 4294967296 >>> 0, eerst); if (m.geb !== v[0] && (eerst || m.soort[m.doel] !== v[1])) break; } d.v = [m.geb, m.soort[m.doel]]; return m;
}
const licht = (sc, m) => ({...sc, ...GEB[m.geb].sc, zaad: 3 + m.zaad % 1800 / 2, ml: m});
const vorm = (oud, m) => { const f = GEB[m.geb].vorm, k = GEB[m.geb].sc.ruw < .55 ? .6 : 1; return f ? (x, z) => oud(x, z) * k + f(x, z) : oud; };
const bodem = (w, m) => { const k = GEB[m.geb].st ?? 1; return {...w, kb: GEB[m.geb].sc.ga ? GEB[m.geb].sc.ga.map((x, i) => x * .45 + GEB[m.geb].sc.gb[i] * .32) : w.kb, st: m.geb === 'keien' ? [['blok', 330, .2, 2.4], ['rond', 120, .2, 1.1]] : m.geb === 'tafels' ? [['plaat', 200, .4, 2.2], ['blok', 120, .16, 1.2]] : w.st.map(([a, n, b, c]) => [a, Math.round(n * k), b, c])}; };

// ---------------------------------------------------------------- waar de plekken liggen: vier richtingen, van dichtbij tot ver weg, elk op het vlakste stuk. L: wat er al staat
const RING = [[58, 76], [88, 112], [124, 152], [165, 196]];
function leg(F, L, m) {
  const g = Wereldplek.bron(m.zaad ^ 0x5bd1e995), uit = []; m.soort.forEach((k, i) => { const R = PLEK[k][0], [r1, r2] = RING[m.ver[i]], a = m.a0 + i * PI / 2; let b = null, bs = 1e9; for (let n = 0; n < 60; n++) { const r = r1 + g() * (r2 - r1), h = a + (g() - .5) * 1.1, x = sin(h) * r, z = cos(h) * r, y = F(x, z); let s = 0; for (let j = 0; j < 8; j++) for (const f of [.6, 1.3]) s += abs(F(x + cos(j * .785) * R * f, z + sin(j * .785) * R * f) - y); for (const l of L) if (l && hypot(l[0] - x, l[1] - z) < R + 16) s += 80; for (const o of uit) if (hypot(o[1] - x, o[2] - z) < R + o[3] + 14) s += 80; if (s < bs) { bs = s; b = [x, z]; } } uit.push([k, ...b, R, m.gev[i]]); }); return m.plek = uit;
}
// de grond onder een plek is vlakker, en een inslag is echt een kuil
function grond(H, m) {
  const P = m.plek.map(([k, x, z, R]) => [x, z, R, H(x, z), k === 'krater']); return (x, z) => { let y = H(x, z); for (const [a, b, R, y0, kr] of P) { const d = hypot(x - a, z - b); if (d > R * 1.75) continue; y += (y0 - y) * (1 - stap(R * .85, R * 1.75, d)) * .92; if (kr) y += d < 9 ? -3.4 + 5 * (d / 9) ** 2.4 : 1.6 * exp(-(((d - 9) / 2.2) ** 2)); break; } return y; };
}
// welke echte vondsten van Mars je hier tegenkomt: een of twee van het hele lijstje, telkens andere
const vind = (l, m) => l.length ? Array.from({length: min(m.nv, l.length)}, (_, i) => l[(m.vind + i * 2) % l.length]) : l;
return {MAAT, natuur, tapijt, GEB, PLEK, aan, lees, kies, licht, vorm, bodem, leg, grond, vind, dwing: null};
})();
