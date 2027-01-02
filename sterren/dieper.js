// Dieper: drie dichte plekken op Mars. Je ziet ze vanaf je eerste landing, maar je komt er pas in met gereedschap dat je thuis maakt, en wat erin ligt heb je nodig voor het volgende gereedschap.
//   a  een lavabuis onder een ingestort dak: eruit klimmen lukt alleen met een lier (Uitrusting.ONTWIKKEL.lier). Binnen: grotkristal en titanium
//   b  een hol achter een plaat hard gesteente: eerst een kernboor (ONTWIKKEL.kernboor, vraagt grotkristal). Binnen: sideriet, dus koolstof
//   c  een kloof waar de zon nooit komt: eerst een warmer pak (Smid.lvl('warm') >= 2, vraagt koolstof). Binnen: zuivere zwavel, voor een nog beter pak en voor accu's
// Er is niets op te lossen. Elke plek heeft een eigen regel, die je na een keer snapt:
//   a  donker: met je lamp aan zie je de gaten in de vloer, maar ziet de jager jou van ver. Lamp uit: hij ziet je niet, jij de gaten ook niet
//   b  onstabiel: hakken, rennen en alles wat je draagt laten het plafond scheuren. Dat loopt nooit terug. Hoe meer je meeneemt, hoe korter je hebt
//   c  koud: in de schaduw koel je snel af, in een streep zonlicht warm je op. Je gaat van licht naar licht, en de beste zaal heeft er geen
// Verder is het binnen elke landing anders: andere vorm, de buit ergens anders, vanaf je tweede bezoek iets extra's (indeling) en een andere weg naar buiten.
// De plek zelf ligt vast op de wereld (Wereldplek.begin vraagt plekken op). Binnen is een gewone grot (grot.js), helemaal klaargezet achter het laadscherm.
// Opslag: Smid.s.dpr = {a: {g: 1 van dichtbij gezien, n: keer binnen geweest, l: vorige gevaar, o: 1 opengeboord}, b: ..., c: ...}
// s.dp = {l: [plekken], ruim: [[x, z, straal]]}. Een plek: {k, x, z, h, open, q, K, plan: indeling(...), ...}
const Dieper = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, floor} = Math, t_ = (...a) => BT.t(...a), WERELD = {Mars: 1}, KEYS = ['a', 'b', 'c'], RUIM = {a: 5.5, b: 10.4, c: 9.8}, MAAT = {a: 1, b: 1.4, c: 1.4}; let T = null;
Object.assign(BT.N, {
  dpr_a: ['Lavabuis', 'Lava tube'], dpr_b: ['Harde wand', 'Hard rock face'], dpr_c: ['Vrieskloof', 'Frozen gorge'], dpr_va: ['een lavabuis', 'a lava tube'], dpr_vb: ['een hol achter hard gesteente', 'a cave behind hard rock'], dpr_vc: ['een vrieskloof', 'a frozen gorge'],
  dpr_da: ['Te diep: lier nodig', 'Too deep: needs a winch'], dpr_db: ['Te hard: kernboor nodig', 'Too hard: needs a core drill'], dpr_dc: ['Te koud: warmer pak nodig', 'Too cold: needs a warmer suit'], dpr_in: ['Laat je zakken', 'Lower yourself'], dpr_inb: ['Naar binnen', 'Go inside'], dpr_boor: ['Openboren', 'Drill it open'], dpr_bezig: ['De boor draait', 'Drilling'], dpr_vol: ['Ingestort', 'Caved in'],
  dpr_ijs: ['Je buit is ijskoud. Je koelt sneller af', 'Your loot is freezing. You cool down faster'], dpr_p_a: ['de lavabuis', 'the lava tube'], dpr_p_b: ['de harde wand', 'the hard rock face'], dpr_p_c: ['de vrieskloof', 'the frozen gorge'], dpr_n_a: ['lier nodig', 'needs winch'], dpr_n_b: ['kernboor nodig', 'needs core drill'], dpr_n_c: ['warm pak nodig', 'needs warm suit'], dpr_g_a: ['een lier', 'a winch'], dpr_g_b: ['een kernboor', 'a core drill'], dpr_g_c: ['een warmer pak', 'a warmer suit'],
  dpr_haal: ['Haal {s} uit {p} voor {v}', 'Fetch {s} from {p} for {v}'], dpr_haal1: ['Haal {s} uit {p} voor je {v}', 'Fetch {s} from {p} for your {v}'], dpr_haal0: ['Haal {s} uit {p}', 'Fetch {s} from {p}'], dpr_rijk: ['Haal de rijke ader uit {p}', 'Fetch the rich vein from {p}'], dpr_zoek: ['Verzamel {s} voor {v}', 'Collect {s} for {v}'], dpr_zoek0: ['Verzamel {s}', 'Collect {s}'], dpr_eerst: ['Eerst {s} nodig', 'Needs {s} first'], dpr_maak: ['Maak thuis {v}', 'Build {v} at home'], dpr_en: [' en ', ' and '], dpr_uit: ['Diep uit {p} gehaald', 'Brought up from {p}'], dpr_vol1: ['Genoeg voor {v}', 'Enough for {v}'],
  dpr_x_: ['Nog nooit geweest', 'Never been there'], dpr_x_instort: ['gang kan dichtvallen', 'tunnel may collapse'], dpr_x_gaten: ['meer gaten', 'more holes'], dpr_x_rijk: ['rijke ader', 'rich vein'], dpr_x_zwak: ['dak al gescheurd', 'ceiling already cracked'], dpr_x_jager: ['er jaagt iets', 'something hunts here'], dpr_x_schaduw: ['weinig zon', 'little sunlight'],
  dpr_ma: ['Maak thuis een lier', 'Build a winch at home'], dpr_mb: ['Maak thuis een kernboor', 'Build a core drill at home'], dpr_mc: ['Maak je pak warmer', 'Make your suit warmer'], dpr_los: ['De boor is erdoor', 'The drill is through'], dpr_val: ['De terugweg is dicht. Volg het licht', 'The way back is blocked. Follow the light'], dpr_kou: ['Je koelt af. Zoek zonlicht', 'You are getting cold. Find sunlight'], dpr_lamp: ['Hij ziet je lamp', 'It sees your lamp'], dpr_gat: ['Er zitten gaten in de vloer', 'There are holes in the floor'], dpr_s1: ['Het plafond scheurt. Hoe meer je draagt, hoe sneller', 'The ceiling is cracking. The more you carry, the faster'], dpr_s2: ['Ga er nu uit', 'Get out now'], dpr_s3: ['Alles stort in', 'Everything is collapsing'], dpr_dood: ['Het plafond kwam op je neer.', 'The ceiling came down on you.'], dpr_viel: ['Je viel in een gat.', 'You fell into a hole.'],
  ut_lier: ['Lier met lamp', 'Winch with lamp'], utt_lier: ['Hiermee daal je af in een ingestorte lavabuis op Mars, en kom je er ook weer uit.', 'Lets you go down into a collapsed lava tube on Mars, and back up again.'], pr_ut_lier: ['Daalt af in een lavabuis', 'Goes down a lava tube'],
  ut_kernboor: ['Kernboor', 'Core drill'], utt_kernboor: ['Een boor met een kop van grotkristal. Hij gaat door de harde wand op Mars.', 'A drill tipped with cave crystal. It gets through the hard rock face on Mars.'], pr_ut_kernboor: ['Boort door hard gesteente', 'Drills through hard rock']});
const ob = x => x && typeof x === 'object' && !Array.isArray(x), boek = k => { const b = ob(Smid.s.dpr) ? Smid.s.dpr : (Smid.s.dpr = {}); return ob(b[k]) ? b[k] : (b[k] = {}); };
const aan = p => !!p && !!WERELD[p.wereld] && !p.alarm;
// heb je wat hiervoor nodig is
const HEB = {a: () => Uitrusting.heeft('lier'), b: () => Uitrusting.heeft('kernboor'), c: () => Smid.lvl('warm') >= 2}, MAAK = {a: 'ut:lier', b: 'ut:kernboor', c: 'pak:warm'}, PLAAT = {a: 'u_lier', b: 'u_kernboor', c: 'helm'};
const kan = k => !!HEB[k]();
// het deel van wat je daar vindt, voor de werkplaats (maken.js): die noemt Mars pas als je er ook echt bij kunt
const STOF = {a: {kristal: .35, titaan: .2}, b: {koolstof: .4}, c: {zwavel: .35, kristal: .35}}, deel = (p, s) => aan(p) ? max(0, ...KEYS.map(k => STOF[k][s] && kan(k) ? STOF[k][s] : 0)) : 0;

// ---------------------------------------------------------------- waar ze liggen, voor alle vier de landingsplekken hetzelfde. F: hoogte op de wereld, L: bijzondere plekken, hx: de richting van de eerste plek
// De lavabuis ligt zo dat je hem op je allereerste landing recht voor je ziet, op ruim dertig meter. De harde wand ligt verder, de vrieskloof het verst
function plekken(F, L, k, hx) {
  const g = Wereldplek.bron(Wereldplek.getal(k + ':dicht')), [lx, lz] = L[0], uit = [], a0 = hx + PI / 4;
  // de vier landingsplekken liggen om de eerste plek heen (wereldplek.js)
  const land = [0, 1, 2, 3].map(i => [lx - sin(hx + i * PI / 2) * 49, lz - cos(hx + i * PI / 2) * 49]);
  const zicht = (x, z) => { const [a, b] = land[0], y0 = F(a, b) + 2.6, y1 = F(x, z) + 1; let s = 0; for (let u = .15; u < .9; u += .1) s += max(0, F(a + (x - a) * u, b + (z - b) * u) - y0 - (y1 - y0) * u + .2); return s; };
  const zoek = (r1, r2, a, d, R) => { let b = null, bs = 1e9; for (let i = 0; i < 90; i++) { const r = r1 + g() * (r2 - r1), h = a + (g() - .5) * d, x = lx + sin(h) * r, z = lz + cos(h) * r, y = F(x, z); let s = 0; for (let j = 0; j < 8; j++) for (const f of [.5, 1]) s += abs(F(x + cos(j * .785) * R * f, z + sin(j * .785) * R * f) - y); if (!uit.length) s += 14 * zicht(x, z); for (const q of land) s += 8 * max(0, 21 + R - hypot(q[0] - x, q[1] - z)); for (const l of L) if (l && hypot(l[0] - x, l[1] - z) < R + 13) s += 90; for (const o of uit) if (hypot(o[0] - x, o[1] - z) < R + o[2] + 7) s += 90; if (s < bs) { bs = s; b = [x, z, R]; } } uit.push(b); };
  zoek(23, 30, hx - 2.51, .5, RUIM.a); zoek(52, 66, a0, 1.1, RUIM.b); zoek(62, 76, a0 + 1.6, 2.6, RUIM.c); /* de lage rand van de lavabuis kijkt naar je eerste landingsplek */ uit[0][3] = atan2(land[0][0] - uit[0][0], land[0][1] - uit[0][1]); return uit;
}
// bij welke van de vier landingsplekken je neerkomt als je naar plek k gaat: om de beurt elke plek vanwaar je hem goed ziet liggen, en altijd minstens twee
function landing(D, k, n, lx, lz, hx) { const q = D[max(0, KEYS.indexOf(k))], l = [0, 1, 2, 3].map(i => [hypot(lx - sin(hx + i * PI / 2) * 49 - q[0], lz - cos(hx + i * PI / 2) * 49 - q[1]), i]).sort((a, b) => a[0] - b[0]).filter((q, i) => i < 2 || q[0] < 80); return l[n % l.length][1]; }
const raakt = (s, x, z, r = 0) => !!s.dp?.ruim.some(q => hypot(q[0] - x, q[1] - z) < q[2] + r);
// zodra de landing begint, houden we de plaatsen vrij
function voor(s, p) {
  const D = s.vast?.dicht; s.dp = null; if (!D || !aan(p) || s.tocht === 'eerste' || s.tocht === 'blij') return; const mid = s.vast.L[0];
  s.dp = {ruim: D, hou: D.map(([x, z, r]) => [x, z, r, 1]), l: D.map(([x, z, , hk], i) => ({k: KEYS[i], x, z, h: i ? atan2(mid[0] - x, mid[1] - z) : hk}))}; s.blok.push(...s.dp.hou);
}

// ---------------------------------------------------------------- de indeling van binnen. Alleen rekenwerk, zodat een test duizend grotten kan narekenen (diepertest.py)
// een plan uit losse zalen: Z [{x, z, r, h}], L [[zaal, zaal, halve breedte, bocht]]
function maakplan(Z, L, r) {
  const G = []; Z.m = {}; for (const q of Z) q.b = []; for (const [a, b, w, bocht = 5] of L) { const A = Z[a], B = Z[b], x = (A.x + B.x) / 2 + (r() - .5) * bocht, z = (A.z + B.z) / 2 + (r() - .5) * bocht; A.b.push(b); B.b.push(a); G.push([A.x, A.z, x, z, w], [x, z, B.x, B.z, w]); Z.m[a + '|' + b] = Z.m[b + '|' + a] = [x, z]; }
  // alles naar de hoek van het raster van grot.js schuiven
  const x0 = min(...Z.map(q => q.x - q.r)), z0 = min(...Z.map(q => q.z - q.r)), dx = Grot.X0 - 10 - x0, dz = -10 - z0; for (const q of Z) { q.x += dx; q.z += dz; } for (const g of G) { g[0] += dx; g[2] += dx; g[1] += dz; g[3] += dz; } for (const k in Z.m) if (k.split('|')[0] < k.split('|')[1]) { Z.m[k][0] += dx; Z.m[k][1] += dz; }
  const N = [], D = 25; Grot.spleten(Z, G, N, r); const [ver, diep] = Grot.verste(Z), mx = max(...Z.map(q => q.x + q.r), ...N.map(q => q.x)) - Grot.X0, mz = max(...Z.map(q => q.z + q.r), ...N.map(q => q.z)); return {Z, G, N, ver, diep, kol: (mx - 10) / D + 1, rij: (mz - 10) / D + 1, D};
}
const lijn = (x, z, [a, b, c, d]) => { const dx = c - a, dz = d - b, u = max(0, min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1))); return hypot(x - a - dx * u, z - b - dz * u); };
const PLAN = {
  // een lavabuis: een kort gangetje en dan een grote, hoge buis van vijftig meter met een paar pilaren, een zijzaal en aan het eind de diepste zaal
  a(r) {
    const n = r() < .5 ? 3 : 4, Z = [{x: 0, z: 0, r: 5, h: 8}], L = [[0, 1, 3, 3]]; let x = 0, z = 6; for (let i = 0; i < n; i++) { const R = 8.5 + r() * 2.2; z += i ? 15 : 14; x += (r() - .5) * 12; Z.push({x, z, r: R, h: 9 + r() * 1.6}); if (i) L.push([i, i + 1, 6, 2]); }
    const e = Z[n], k = r() < .5 ? -1 : 1; Z.push({x: x - k * r() * 8, z: z + e.r + 10, r: 5.6, h: 6}); L.push([n, n + 1, 3, 4]); const j = 1 + floor(r() * (n - 1)) + (n === 2 ? 1 : 0), q = Z[j]; Z.push({x: q.x + k * (q.r + 10), z: q.z + (r() - .5) * 6, r: 4.6, h: 8}); L.push([j, n + 2, 2.9, 3]); const o = Z[1]; Z.push({x: o.x - k * (o.r + 9), z: o.z + (r() - .5) * 6, r: 4.4, h: 5}); L.push([1, n + 3, 2.8, 3]);
    const P = maakplan(Z, L, r); P.diep = n + 1; P.K = []; P.g = []; P.hal = Array.from({length: n}, (_, i) => i + 1);
    for (const i of P.hal) for (let t = 0, m = 0; t < 30 && m < 2; t++) { const q = Z[i], a = r() * 2 * PI, d = q.r * (.35 + .35 * r()), R = 1.1 + r() * .8, X = q.x + cos(a) * d, Y = q.z + sin(a) * d; if (P.G.some(g => lijn(X, Y, g) < R + 2.3) || P.K.some(o => hypot(o[0] - X, o[1] - Y) < 6) || P.N.some(o => hypot(o.vx - X, o.vz - Y) < R + 2.5)) continue; P.K.push([X, Y, R]); m++; }
    return P;
  },
  // de harde wand: lage kamers dicht op elkaar, met korte brede gangen
  b(r) { return Grot.plan(3, 3, floor(r() * 99999), {D: 21, w: 2.9, r0: 4.6, r1: 1.4, h0: 4.8}); },
  // de kloof: een lange smalle spleet met bochten, open aan de bovenkant. Eén doodlopende tak, en één plek waar je omhoog kunt
  c(r) {
    const n = 8, Z = [{x: 0, z: 0, r: 3.6, h: 8}], L = []; let x = 0, k = r() < .5 ? -1 : 1; for (let i = 1; i < n; i++) { x += k * (4 + r() * 7); if (abs(x) > 6 || r() < .5) k = x > 0 ? -1 : 1; Z.push({x, z: i * 12.5, r: 3.1 + r() * .8, h: 8}); L.push([i - 1, i, 2.55 + r() * .4, 4]); }
    const i = 2 + floor(r() * 3), q = Z[i], s = q.x > (Z[i - 1].x + Z[i + 1].x) / 2 ? 1 : -1; Z.push({x: q.x + s * 13, z: q.z + (r() - .5) * 3, r: 3.4, h: 8}); L.push([i, n, 2.6, 2]); let j = 1 + floor(r() * 4); if (j === i) j++; const p = Z[j], u = p.x > (Z[j - 1].x + Z[j + 1].x) / 2 ? 1 : -1; Z.push({x: p.x + u * 12, z: p.z + (r() - .5) * 3, r: 3.2, h: 8}); L.push([j, n + 1, 2.5, 2]);
    const P = maakplan(Z, L, r); P.diep = n - 1; P.kloof = .066; P.op = n; return P;
  }};
// alle zalen die je vanaf i kunt halen zonder door zaal `zonder` te gaan, met hoe ver ze zijn
const bereik = (P, i, zonder = -1) => { const v = {[i]: 0}, l = [i]; while (l.length) { const a = l.shift(); for (const b of P.Z[a].b) if (b !== zonder && !(b in v)) { v[b] = v[a] + 1; l.push(b); } } return v; };
function pad(P, a, b, zonder = -1) { const v = bereik(P, b, zonder), l = [a]; if (!(a in v)) return null; while (l.at(-1) !== b) { const q = l.at(-1); l.push(P.Z[q].b.filter(i => i in v).sort((i, j) => v[i] - v[j])[0]); } return l; }
// r: toeval, n: hoe vaak je hier al binnen was, vorig: het extra van toen, jager: kan er een jager in deze landing
const EIGEN = {a: 'lamp', b: 'scheur', c: 'kou'}, EXTRA = {a: ['instort', 'gaten', 'rijk'], b: ['zwak', 'rijk', 'jager'], c: ['instort', 'schaduw', 'rijk']};
// wat er deze keer bij komt: de eerste keer niets, daarna een ding, en vanaf de vijfde keer soms twee. Nooit hetzelfde als de vorige keer
const extras = (k, r, n, vorig, jager = true) => { if (!n) return []; const E = EXTRA[k].filter(q => jager || q !== 'jager'), l = E.map(q => [q]); if (n >= 4) E.forEach((a, i) => E.slice(i + 1).forEach(b => l.push([a, b]))); const m = l.filter(q => q.join() !== vorig); return m[floor(r() * m.length)]; };
// dat ligt vast tot je er geweest bent, zodat je op het planscherm kunt kiezen
const basis = k => { const b = boek(k), n = +b.n || 0; return extras(k, Wereldplek.bron(Wereldplek.getal(k + ':extra:' + n)), n, b.l); };
// kun je overal in, dan ligt er altijd ergens een rijke ader, en nooit op de plek waar je net was. Zo is er ook met alles in huis een reden om te gaan
const bonus = () => { const o = KEYS.filter(kan), l = o.filter(k => k !== Smid.s.dpr?.laatst); return o.length < 3 || l.some(k => basis(k).includes('rijk')) ? '' : l.sort((a, b) => (+boek(a).n || 0) - (+boek(b).n || 0))[0]; };
const vandaag = k => k === bonus() ? [...basis(k).slice(0, 1), 'rijk'] : basis(k);
function indeling(k, r, n = 0, vorig = '', jager = true, vast = null) {
  let P, uit2 = -1, in_; for (let i = 0; i < 60; i++) { P = PLAN[k](r); in_ = bereik(P, P.diep, 0); uit2 = -1; if (P.ver[P.diep] < 3 || P.ver[P.diep] > 8 || P.N.length < 2) continue;
    // de tweede uitgang: een zaal die je vanuit de diepste zaal altijd haalt, ook als de weg langs de ingang dicht is
    const l = Object.keys(in_).map(Number).filter(q => q !== P.diep && P.ver[q] >= 2 && (P.op != null ? q === P.op : P.hal ? !P.hal.includes(q) : in_[q] <= 3)); if (l.length) { uit2 = l[floor(r() * l.length)]; break; } }
  if (uit2 < 0) uit2 = P.Z.findIndex((q, i) => i && i !== P.diep && i in in_);
  // de eigen regel van de plek geldt altijd, met wat er deze keer bij komt
  const schud = l => { for (let i = l.length - 1; i > 0; i--) { const j = floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }, gev = [EIGEN[k], ...(vast ? vast.filter(q => jager || q !== 'jager') : extras(k, r, n, vorig, jager))];
  const zij = schud(P.Z.map((q, i) => i).filter(i => i && i !== P.diep)), meer = gev.length > 2 ? 1 : 0;
  // de buit: [zaal, soort, hoeveel, ader]. Het beste ligt altijd in de diepste zaal en moet je loshakken, en dat hoor je ver
  const B = {a: [[0, 'marsilmeniet', 3], [1, 'grotkristal', 1], [2, 'opaal', 4], ['d', 'grotkristal', 3 + meer + (gev.includes('rijk') ? 3 : 0), 1]], b: [[0, 'sideriet', 4], [1, 'sideriet', 4], [2, 'grotkristal', 1], ['d', 'sideriet', 9 + 3 * meer + (gev.includes('rijk') ? 5 : 0), 1], ...(gev.includes('rijk') ? [[3, 'grotkristal', 2]] : [])], c: [[0, 'marszwavel', 3], [1, 'grotkristal', 2], [2, 'sideriet', 4], ['d', 'marszwavel', 6 + 2 * meer + (gev.includes('rijk') ? 4 : 0), 1], ['d', 'grotkristal', 2 + meer]]}[k].map(([z, ...q]) => [z === 'd' ? P.diep : zij[z % zij.length], ...q]);
  // valt de gang in, dan is alleen de ingang dicht. Alles wat je vanuit de diepste zaal haalt blijft open, en daar hoort de tweede uitgang bij
  const prop = gev.includes('instort') ? P.Z[0].b.filter(b => b in in_) : [], uit = {P, uit2, gev, buit: B, prop, licht: pad(P, P.diep, uit2, 0) || [P.diep], jager: jager && (k === 'a' || gev.includes('jager'))};
  // a: gaten in de vloer van de buis. Er is altijd ruimte om eromheen te lopen
  if (P.hal) { const N = gev.includes('gaten') ? 8 : 6; for (const i of P.hal) for (let t = 0, m = 0; t < 200 && m < N; t++) { const q = P.Z[i], a = r() * 2 * PI, d = q.r * .85 * Math.sqrt(r()), R = 1.25 + r() * .6, w = m < 2 && t < 40 && P.G.filter(g => g[4] >= 4 && (g[0] === q.x && g[1] === q.z || g[2] === q.x && g[3] === q.z)), lg = w && w[floor(r() * w.length)], u = r(), /* de eerste twee gaten liggen op de looplijn */ x = lg ? lg[0] + (lg[2] - lg[0]) * u + (r() - .5) * 2 : q.x + cos(a) * d, z = lg ? lg[1] + (lg[3] - lg[1]) * u + (r() - .5) * 2 : q.z + sin(a) * d; if (P.g.some(o => hypot(o[0] - x, o[1] - z) < o[2] + R + 2.3) || P.K.some(o => hypot(o[0] - x, o[1] - z) < o[2] + R + 2) || P.N.some(o => hypot(o.vx - x, o.vz - z) < R + 1.8) || P.G.some(g => g[4] < 4 && (hypot(g[2] - x, g[3] - z) < R + 4.6 || hypot(g[0] - x, g[1] - z) < R + 4.6 && !P.hal.some(h => P.Z[h].x === g[0] && P.Z[h].z === g[1])))) continue; P.g.push([x, z, R]); m++; } }
  // c: waar de zon tot op de bodem komt. Nooit in de diepste zaal, en nooit te ver uit elkaar
  if (P.kloof) uit.warm = [0, ...(gev.includes('schaduw') ? [] : [2]), 4 + floor(r() * 2), P.op, P.diep - (r() < .5 ? 1 : 2)].filter((v, i, l) => l.indexOf(v) === i);
  return uit;
}

// ---------------------------------------------------------------- hoe ze er buiten uitzien
const staal = 0x8c949b, oranje = 0xe9582c, donker = 0x2c2f33;
// de lier: drie poten over het gat, een trommel met kabel en een lamp eronder
function lier(H, dik = 1) {
  const S = Bundel.stapel(T), top = new T.Vector3(0, 4.3, 0), Y = new T.Vector3(0, 1, 0), q = new T.Quaternion, m = new T.Matrix4; for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5, v = new T.Vector3(cos(a) * 3.25, H(cos(a) * 3.25, sin(a) * 3.25) - .1, sin(a) * 3.25), d = top.clone().sub(v), l = d.length(); m.compose(v.clone().add(top).multiplyScalar(.5), q.setFromUnitVectors(Y, d.normalize()), new T.Vector3(1, 1, 1)); S.bij(new T.CylinderGeometry(.07 * dik, .1 * dik, l, 8), 0xe6e3dc, [.5, .1, 0], m.clone()); S.bij(new T.CylinderGeometry(.24, .3, .12, 12), donker, [.8, 0, 0], {p: v.toArray()}); }
  S.bij(new T.CylinderGeometry(.3 * dik, .3 * dik, .7 * dik, 18).rotateZ(PI / 2), oranje, [.45, .1, 0], {p: [0, 4.05, 0]}); for (const x of [-.4, .4]) S.bij(new T.CylinderGeometry(.42 * dik, .42 * dik, .06 * dik, 18).rotateZ(PI / 2), staal, [.35, .6, 0], {p: [x * dik, 4.05, 0]}); S.bij(new T.CylinderGeometry(.025 * dik, .025 * dik, 4.2, 6), 0xd8d2c4, [.6, .2, 0], {p: [0, 1.9, .28]}); S.bij(new T.CylinderGeometry(.2 * dik, .32 * dik, .3 * dik, 14), oranje, [.45, .1, 0], {p: [0, .35, .28]}); return S.klaar();
}
// de kernboor: een zware boor op een slede, met de kop in de wand
function boor() {
  const S = Bundel.stapel(T); for (const x of [-.45, .45]) S.bij(new T.BoxGeometry(.16, .16, 2.4), donker, [.7, .2, 0], {p: [x, .1, 0]}); S.bij(new T.BoxGeometry(1, .7, 1.3), oranje, [.45, .1, 0], {p: [0, .62, .35]}); S.bij(new T.BoxGeometry(.7, .3, .5), 0xe6e3dc, [.5, .1, 0], {p: [0, 1.1, .6]}); S.bij(new T.CylinderGeometry(.17, .17, 1.5, 14).rotateX(PI / 2), staal, [.3, .7, 0], {p: [0, .85, -.9]}); S.bij(new T.CylinderGeometry(.27, .22, .3, 12).rotateX(PI / 2), 0xffd98a, [.2, .3, 0], {p: [0, .85, -1.6]}); return S.klaar();
}
// een bordje van licht boven een dichte plek: wat je ervoor nodig hebt
function bord(k) {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 128; const tk = i => { x.clearRect(0, 0, 128, 128); x.fillStyle = '#1b1210e0'; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.lineWidth = 6; x.strokeStyle = '#ffb46a'; x.setLineDash([17, 10]); x.stroke(); if (i) x.drawImage(i, 24, 24, 80, 80); }; tk();
  const t = new T.CanvasTexture(c), i = new Image; t.colorSpace = T.SRGBColorSpace; i.onload = () => { tk(i); t.needsUpdate = true; }; i.src = `ic/${PLAAT[k]}.webp`; const o = new T.Sprite(new T.SpriteMaterial({map: t, transparent: true, depthWrite: false, fog: false})); o.renderOrder = 4; return o;
}
const keien = (d, m, l, fijn = 2) => Klussen.keien(T, Grond.blokvorm(T, d, fijn), m, l), kleur = (s, r, g, b) => { const m = s.land.rots(0, {vlak: true}); m.color.setRGB(r, g, b); return m; };
const wereld = (o, u, v) => { u *= MAAT[o.k]; v *= MAAT[o.k]; const c = cos(o.h), q = sin(o.h); return [o.x + u * c + v * q, o.z - u * q + v * c]; };
// een stuk kraterwand van echte lagen. hoogte(u): hoe hoog hij is, voor(u, y): hoever hij naar voren steekt, verf(u, y): kleur
function klif(s, o, W, hoogte, voor, verf) {
  const nu = 44, nv = 21, p = [], c = [], ix = [], vl = 16, y0 = s.H(o.x, o.z); for (let i = 0; i <= nu; i++) { const u = (i / nu - .5) * 2 * W, h = hoogte(u); for (let j = 0; j <= nv; j++) { let y, v; if (j <= vl) { y = h * j / vl; v = voor(u, y) + .1 * sin(u * 3.1 + y * 5) * sin(y * 2.3 - u); } else { const f = (j - vl) / (nv - vl); y = h * (1 - f ** 1.6) + .1 * sin(i * .9 + j * 2); v = voor(u, h) - 5.2 * f; } const [x, z] = wereld(o, u, v), g = (s.H(x, z) - y0) / MAAT[o.k]; p.push(u, max(g - .25, y + g * .8 * (1 - y / 8) - (j ? 0 : .3)), v); c.push(...verf(u, j <= vl ? y : 99)); } }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = s.land.rots(0, {vlak: true}); m.color.setRGB(1, 1, 1); m.vertexColors = true; m.side = 2; const q = new T.Mesh(g, m); q.castShadow = q.receiveShadow = true; return q;
}
const bult = (u, W) => max(0, 1 - (abs(u) / W) ** 3.2), ROOD = [[.36, .16, .085], [.25, .1, .05], [.44, .22, .12], [.29, .12, .065]], trap = y => .32 * (((y * .8) % 1 + 1) % 1) ** 2;
const BUITEN = {
  // het dak is schuin ingezakt: aan de kant waar je landt ligt de rand laag, erachter staat hij omhoog. Zo kijk je van ver al in het zwarte gat
  a(s, o, g) {
    const R = 3, {gat} = Plekopen.hulp, gb = s.sc.gb || [.5, .4, .3], y0 = s.H(o.x, o.z), n = 44, RR = [5.3, 4.5, 3.75, 3.35, 3.1, 2.85], HH = [-.12, .5, .95, 1, .62, .02], KK = [.62, .7, .8, .3, .05, .004], p = [], c = [], ix = [], iz = [];
    const lip = a => .15 + 3.9 * ((1 - cos(a - o.h)) / 2) ** 1.4; for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI, l = lip(a), w = 1 + .05 * sin(a * 5) + .035 * sin(a * 11); for (let j = 0; j < 6; j++) { const X = sin(a) * RR[j] * w, Z = cos(a) * RR[j] * w, gr = s.H(o.x + X, o.z + Z) - y0; p.push(X, gr + HH[j] * l * (j > 0 && j < 4 ? 1 + .13 * sin(a * 7 + j) : 1) + (j === 5 ? .05 : 0), Z); const k = KK[j] * (1 + .16 * sin(a * 9 + j * 2)); c.push(gb[0] * k, gb[1] * k, gb[2] * k); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) { const a = i * 6 + j, b = a + 6; (j < 3 ? ix : iz).push(a, b, a + 1, a + 1, b, b + 1); } const G = new T.BufferGeometry; G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('color', new T.Float32BufferAttribute(c, 3)); G.setIndex(ix); G.computeVertexNormals(); const m = s.land.rots(0, {vlak: true}); m.color.setRGB(1, 1, 1); m.vertexColors = true; m.side = 2; /* de binnenkant vangt geen licht: zwart, ook van ver */ const G2 = G.clone(); G2.setIndex(iz); g.add(new T.Mesh(G2, new T.MeshBasicMaterial({vertexColors: true, side: 2, fog: false}))); const w = new T.Mesh(G, m); w.castShadow = w.receiveShadow = true;
    const l = []; for (let i = 0; i < 9; i++) { const a = o.h + (i - 4) * .5 + .2 * sin(i * 3), q = 4.5 + .7 * sin(i * 2.3), X = sin(a) * q, Z = cos(a) * q, k = .3 + .4 * sin(i * 1.9) ** 2; l.push([X, s.H(o.x + X, o.z + Z) - y0 + k * .2, Z, i, i * 1.7, k, k * .7, k * 1.1]); }
    g.add(gat(s, o.x, o.z, R, gb), w, keien(71, Plekopen.hulp.steen(s, .74), l)); s.blok.push([o.x, o.z, 3.1, 1]); o.ver = 6.2; if (o.open) g.add(lier((x, z) => s.H(o.x + x, o.z + z) - y0));
  },
  // een steile kraterwand met een dikke grijsblauwe laag erin, die uitsteekt omdat hij niet afslijt. Je oude boorgaten zitten erin
  b(s, o, g) {
    const W = 7.4, laag = u => 1 + .1 * u, H_ = u => bult(u, W) * (5.8 + .6 * sin(u * .9 + 1) + .15 * sin(u * 3.1)), voor = (u, y) => { const l = laag(u), in_ = y > l && y < l + 2.5; return .55 - y * .2 - .035 * u * u + (in_ ? .6 : trap(y)) + (abs(u) < 2 ? 0 : .2 * sin(u * 1.4)); };
    const k = klif(s, o, W, H_, voor, (u, y) => { const l = laag(u); if (y > l && y < l + 2.5) return [.13 + .03 * sin(y * 9), .17 + .03 * sin(y * 9), .22 + .04 * sin(y * 9)]; return y > 50 ? [.34, .16, .09] : ROOD[floor(max(0, y * 1.6 + .2 * sin(u * .7))) % 4]; }); g.add(k); for (const [u, v, r] of [[0, -2.2, 2.2], [-3.4, -2, 2.1], [3.4, -2, 2.1], [-5.6, -2.4, 1.6], [5.6, -2.4, 1.6]]) s.blok.push([...wereld(o, u, v), r * MAAT.b, 1]);
    const y0 = s.H(o.x, o.z), zv = y => voor(0, y) + .14, P = o.plaat = new T.Group, K = Bundel.stapel(T); for (const [x, y, r] of [[-.75, 2.1, .3], [.2, 1.75, .36], [1, 2.5, .24], [.35, 2.95, .2]]) { K.bij(new T.TorusGeometry(r * 1.12, .06, 6, 20), 0x9fb0bd, [.6, .2, 0], {p: [x, y, zv(y) + .02]}); K.bij(new T.CircleGeometry(r, 18), 0x0b0d10, [.95, 0, 0], {p: [x, y, zv(y) + .03]}); } P.add(K.klaar()); g.add(P); P.visible = !o.los;
    // het gat dat de boor maakt
    const Q = o.gat = new T.Group, z = new T.Mesh(new T.CircleGeometry(1.45, 26), new T.MeshBasicMaterial({color: 0x030202})); z.scale.y = 1.12; z.position.set(0, 1.45, zv(1.6) + .1); z.rotation.x = -.12; Q.add(z); const l = []; for (let i = 0; i < 11; i++) { const a = -.35 + i / 10 * (PI + .7), q = .38 + .2 * sin(i * 2.7) ** 2; l.push([cos(a) * 1.6, 1.4 + sin(a) * 1.75, zv(1.6) + .12, i, i * 1.7, q, q, q * .8]); } Q.add(keien(66, kleur(s, .2, .25, .31), l)); g.add(Q); Q.visible = o.los; o.ver = 5; o.voor = 2.2;
    if (o.open) { o.boor = boor(); o.boor.scale.setScalar(1 / MAAT.b); /* de machine blijft zo groot als hij is, net als zijn botsvorm */ g.add(o.boor); o.boor.position.set(o.los ? 2.9 : 0, 0, o.los ? 2.8 : 3.4); if (o.los) o.boor.rotation.y = -.8; s.blok.push(o.bb = [...wereld(o, o.los ? 2.9 : 0, o.los ? 2.8 : 3.4), .8, 1]); if (!o.los) o.ver = 6; } },
  // twee hoge rotsen met een smalle zwarte kloof ertussen, wit van de rijp aan de binnenkant
  c(s, o, g) {
    const W = 6.8, sp = (u, y = 0) => abs(u + .25 * sin(y * .9)) - (.95 - .05 * y), H_ = u => bult(u, W) * (7.6 + .9 * sin(u * 1.1 + 1) + .15 * sin(u * 3.3)) * (abs(u) < .75 ? .6 : 1), voor = (u, y) => { const d = sp(u, y); return d < 0 ? -2.6 : .7 - y * .06 - .12 * abs(u) + trap(y) * min(1, d); };
    g.add(klif(s, o, W, H_, voor, (u, y) => { const d = sp(u, min(y, 6)); if (d < 0) return [.012, .016, .022]; const f = max(0, 1 - d / 1.5) * (y > 50 ? .5 : 1 - .08 * y), b = y > 50 ? [.34, .16, .09] : ROOD[floor(max(0, y * 1.6 + .2 * sin(u * .7))) % 4]; return b.map((v, i) => v * (1 - f) + [.72, .84, .95][i] * f); })); for (const [u, v, r] of [[0, -3, 2], [-2.7, -1.7, 1.9], [2.7, -1.7, 1.9], [-4.9, -2.3, 1.6], [4.9, -2.3, 1.6]]) s.blok.push([...wereld(o, u, v), r * MAAT.c, 1]);
    { const v = [], ix = []; for (let j = 0; j <= 8; j++) { const y = j * .72, b = .93 - .05 * y, m = -.25 * sin(y * .9), e = voor(1.4, y) - .55; v.push(m - b, y - .3, e, m + b, y - .3, e); if (j) { const a = j * 2; ix.push(a - 2, a - 1, a, a, a - 1, a + 1); } } const G = new T.BufferGeometry; G.setAttribute('position', new T.Float32BufferAttribute(v, 3)); G.setIndex(ix); g.add(new T.Mesh(G, new T.MeshBasicMaterial({color: 0x040507, side: 2, fog: false}))); }
    // rijp op de grond ervoor, en koude lucht die naar buiten kruipt
    const l = [], N = 34, p = new Float32Array(N * 3); for (let i = 0; i < 14; i++) { const u = (i / 13 - .5) * 6, v = 1 + 1.7 * sin(i * 2.7) ** 2, k = .28 + .34 * sin(i * 1.9) ** 2, [x, z] = wereld(o, u, v); l.push([u, (s.H(x, z) - s.H(o.x, o.z)) / MAAT.c + .02, v, 0, i * 1.7, k * 1.5, k * .4, k * 1.3]); } const w = keien(22, kleur(s, .86, .93, 1), l, 1); w.castShadow = false; g.add(w);
    for (let i = 0; i < N; i++) p.set([(i * .618 % 1 - .5) * 3.4, .3 + .7 * (i * .377 % 1), .6 + 4 * (i * .271 % 1)], i * 3); const G = new T.BufferGeometry; G.setAttribute('position', new T.BufferAttribute(p, 3)); const pt = o.mist = new T.Points(G, new T.PointsMaterial({size: 2.4, map: s.b.gloedT(), color: 0xd8ecff, transparent: true, opacity: .17, depthWrite: false})); g.add(pt); o.ver = 4.4; o.voor = 1.6; }
};
function begin(s, T_) {
  const d = s.dp; if (!d) return; T = T_; Plekopen.hulp.zetT(T); Vulling.zetT(T); const w = new Set(d.hou); for (let i = s.blok.length - 1; i >= 0; i--) { const b = s.blok[i]; if (w.has(b) || !b[3] && raakt(s, b[0], b[1], b[2] * .5)) s.blok.splice(i, 1); } for (const [x, z, r] of d.ruim) s.land.vrij(x, z, r + .5);
  for (const o of d.l) {
    const b = boek(o.k), g = o.g = new T.Group; o.open = kan(o.k); o.los = o.k !== 'b' || !!(o.open && b.o); o.f = 0; o.y = s.H(o.x, o.z); g.position.set(o.x, o.y, o.z); g.scale.setScalar(MAAT[o.k]); if (o.k !== 'a') g.rotation.y = o.h; BUITEN[o.k](s, o, g); s.S.add(g); const [x, z] = wereld(o, 0, o.voor || 0), P0 = new T.Group; P0.position.set(x, s.H(x, z), z); s.S.add(P0);
    o.q = {s: 'exp', di: o, id: 'dieper', x, z, g: P0, ver: o.ver, stil: 1}; s.dk.push(o.q); if (!o.open) { o.bord = bord(o.k); o.bord.position.set(o.x, o.y + 5, o.z); o.bord.material.opacity = 0; s.S.add(o.bord); }
    // een lichtzuil zolang je hem nog nooit van dichtbij zag, en bij de plek waar je nu voor komt
    if (o.k === 'a' && !b.g || o.open && (!b.n || o.k === s.keus)) { o.q.zicht = true; Veld.baken(o.q); } }
}

// ---------------------------------------------------------------- van binnen. Alles staat klaar voordat je de landing ziet
async function klaar(s, even, f) {
  const d = s.dp; if (!d || !T) return; Grot.zetT(T); const J = !!s.ex?.jager && !!s.ex.J && !(s.ex.soort?.sc > 2);
  for (const o of d.l) { if (!o.open) continue; const b = boek(o.k), r = Wereldplek.bron(Wereldplek.getal(o.k + ':dieper:' + s.zaad)); o.r = r; o.plan = indeling(o.k, r, Dieper.dwing?.n ?? (+b.n || 0), b.l, J && Dieper.dwing?.jager !== 0, Dieper.dwing ? null : vandaag(o.k)); if (Dieper.dwing?.gev != null) { const n = Dieper.dwing.gev; for (let i = 0; i < 200 && o.plan.gev.slice(1).join() !== n; i++) o.plan = indeling(o.k, r, n.includes(',') ? 9 : n ? 1 : 0, '', J); }
    zaalklaar(s, o); await even(f); const G = o.K.G; o.K.dk = o.K.vul(G); G.g.visible = false; for (const q of o.K.dk) if (q.g) q.g.visible = false; await even(f); }
}
// sfeer: [licht van rondom, weerkaatsing, dikte van het donker, kleur ervan], cam: hoe ver de camera achter je hangt, steen: druipstenen per zaal, hoog: hoe hoog het raster is
const SFEER = {a: {sfeer: [.1, .02, .042, 0x020203], cam: 4.6, steen: 5, hoog: 14}, b: {sfeer: [.5, .1, .045, 0x070403], cam: 3.9, steen: 2, hoog: 10}, c: {sfeer: [.85, .2, .026, 0x39424e], cam: 4.6, steen: 2, hoog: 11}};
// het gesteente per plek: a donker basalt met de randen waar de lava ooit stroomde, b lagen roest en grijsblauw, c rode rots met witte rijp in de schaduw
const VERF = {
  a: (x, h, z, n) => { const k = (.75 + .5 * n(x * .3, h * .3, z * .3)) * (h < .5 ? 1.25 : 1) * (abs((h * .8 + .3 * n(x * .1, 1, z * .1)) % 1 - .5) < .12 && h > .6 ? .55 : 1); return [.27 * k, .19 * k, .16 * k]; },
  b: (x, h, z, n) => { if (h < .45) return [.42, .24, .16]; const b = ((h * .62 + x * .02 + n(x * .15, 2, z * .15) * .5) % 1 + 1) % 1, k = .85 + .3 * n(x * .5, h, z * .5); return (b < .3 ? [.23, .28, .34] : b < .62 ? [.45, .22, .13] : b < .72 ? [.62, .4, .26] : [.36, .17, .1]).map(v => v * k); },
  c: (x, h, z, n) => { const b = floor(h * .9 + n(x * .1, 3, z * .1) * 2) % 3, k = .85 + .3 * n(x * .6, h * .6, z * .6), r = [[.42, .2, .12], [.52, .27, .16], [.34, .15, .09]][max(0, b)], f = max(0, min(1, (n(x * .22 + 9, h * .16, z * .22) * 1.5 + n(x, h, z) * .4 - .55 - h * .035) * 2.4)) * .85; return r.map((v, i) => (v * (1 - f) + [.66, .76, .86][i] * f) * k); }};
const WAND = {a: [[.27, .17, .13], [0xffd98a, 0x8a4a12, 0xffa63a]], b: [[.4, .3, .26], [0xe8c9a0, 0x7a4a2a, 0xe08a4a]], c: [[.42, .47, .54], [0xfff6b0, 0xb89a20, 0xe8d23a]]}, DAG = 0xffd9b0;
function zaalklaar(s, o) {
  const {P, uit2, prop, licht, jager, warm} = o.plan, [wand, kl] = WAND[o.k], E = {P, kleur: wand, kl, li: [], ...SFEER[o.k], verf: VERF[o.k], naam: t_('dpr_v' + o.k), jager, klaar: G => binnen(s, o, G)}, G = Grot.maak(T, s, 0, E); o.K = {T, E, G, klaar: 1};
  G.eigen = 1; G.ziet = () => [o.k === 'c' ? 10 : 14, .95]; /* in krappe gangen vol stof of mist ziet hij niet ver */ EIGENDOM[o.k](s, o, G); s.S.add(G.g); const pl = (i, k, st, r, y) => { const q = P.Z[i], l = new T.PointLight(k, st, r, 1.6); l.position.set(q.x, G.H(q.x, q.z) + y, q.z); G.g.add(l); return l; }; pl(P.diep, kl[2], o.k === 'c' ? 5 : 13, 17, 2.6); o.li2 = pl(uit2, DAG, 34, 16, 4);
  // bundels daglicht: waar je binnenkwam, waar je er ook uit kunt, en in de kloof waar de zon de bodem haalt
  { const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 64; const D = x.createImageData(64, 64); for (let i = 0; i < 4096; i++) { const u = (i % 64 - 31.5) / 32, v = (i >> 6) / 63, b = .42 + .5 * v, q = max(0, 1 - (u / b) ** 2) ** 2 * (1 - v * .75) * min(1, (1 - v) * 6) * 255; D.data.set([q, q, q, 255], i * 4); } x.putImageData(D, 0, 0);
    const wl = [...new Set([0, uit2, ...(warm || [])])], I = o.bundel = new T.InstancedMesh(new T.PlaneGeometry(4.6, 9).translate(0, 4.4, 0), new T.MeshBasicMaterial({map: new T.CanvasTexture(c), color: 0x3a2c1e, transparent: true, side: 2, depthWrite: false, blending: T.AdditiveBlending}), wl.length * 3), m = new T.Matrix4; wl.forEach((i, j) => { const q = P.Z[i]; for (let k = 0; k < 3; k++) { m.makeRotationY(k * PI / 3); m.setPosition(q.x, G.H(q.x, q.z), q.z); I.setMatrixAt(j * 3 + k, m); } }); I.frustumCulled = false; G.g.add(I); }
  // het spoor van de diepste zaal naar de tweede uitgang: licht op als de terugweg dichtvalt
  if (prop.length) { const L = []; for (let i = 1; i < licht.length; i++) { const a = P.Z[licht[i - 1]], b = P.Z[licht[i]], m = P.Z.m[licht[i - 1] + '|' + licht[i]]; for (const [p, q] of [[[a.x, a.z], m], [m, [b.x, b.z]]]) { const n = Math.ceil(hypot(q[0] - p[0], q[1] - p[1]) / 2.2); for (let j = 0; j < n; j++) L.push([p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]); } } if (!L.length) L.push([P.Z[uit2].x, P.Z[uit2].z]);
    const I = o.spoor = new T.InstancedMesh(new T.OctahedronGeometry(.11, 0), new T.MeshBasicMaterial({color: DAG}), L.length), m = new T.Matrix4; L.forEach(([x, z], i) => I.setMatrixAt(i, m.makeTranslation(x, G.H(x, z) + .16, z))); I.visible = false; I.frustumCulled = false; G.g.add(I);
    // het puin dat de gang achter je dichtgooit. Het ligt er al, maar je ziet het pas als het valt
    const l = []; o.dicht = prop.map(b => P.Z.m['0|' + b]); for (const [x, z] of o.dicht) for (let i = 0; i < 26; i++) { const a = i * 2.4, R = .55 * Math.sqrt(i), X = x + cos(a) * R, Z = z + sin(a) * R, k = .8 + .5 * sin(i * 1.7) ** 2; l.push([X, G.H(X, Z) + (i % 4) * .85 + .2, Z, i, i * 1.3, k, k, k]); } o.puin = keien(66, kleur(s, ...wand.map(v => v * 1.15)), l); o.puin.visible = false; o.puin.frustumCulled = false; G.g.add(o.puin);
    const duw = G.duw, vrij = G.vrij; G.duw = (q, m) => { duw(q, m); if (o.val !== 0) return; for (const [x, z] of o.dicht) { const a = q.x - x, b = q.z - z, l = hypot(a, b) || .01, R = 3.3 + m * .6; if (l < R) { q.x = x + a / l * R; q.z = z + b / l * R; if (q.wx !== undefined) { const w = (q.wx * a + q.wz * b) / l; if (w < 0) { q.wx -= w * a / l; q.wz -= w * b / l; } } } } }; G.vrij = (ax, az, bx, bz, m) => vrij(ax, az, bx, bz, m) && !(o.val === 0 && o.dicht.some(([x, z]) => { const dx = bx - ax, dz = bz - az, u = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return hypot(ax + dx * u - x, az + dz * u - z) < 2.6; })); }
  o.K.vul = G => vul(s, o, G); boven(s, o);
}
// waar de tweede uitgang boven uitkomt: op vaste grond, een stukje van de ingang vandaan
function boven(s, o) {
  let b = null, bs = 1e9; for (let i = 0; i < 160; i++) { const a = o.r() * 2 * PI, d = 15 + o.r() * 15 + i * .05, x = o.x + sin(a) * d, z = o.z + cos(a) * d; if (s.kan && !s.kan(x, z) || !Wand.vrij(s, x, z) || Schuilen.bezet(s, x, z) || raakt(s, x, z, 1.5) || hypot(x, z) < 9 || s.dk.some(q => q.g && hypot(q.x - x, q.z - z) < 3)) continue; const f = abs(s.H(x + 1.5, z) - s.H(x - 1.5, z)) + abs(s.H(x, z + 1.5) - s.H(x, z - 1.5)) + s.blok.reduce((n, q) => n + (hypot(q[0] - x, q[1] - z) < q[2] + 2.2 ? 9 : 0), 0); if (f < bs) { bs = f; b = [x, z]; } if (bs < .5) break; } o.boven = b;
}
function vul(s, o, G) {
  const {P, uit2, buit} = o.plan, Z = P.Z, dk = [{s: 'uit', x: Z[0].x, z: Z[0].z, g: new T.Group, ver: 1.8}], r = o.r; if (o.boven) dk.push({s: 'uit', x: Z[uit2].x, z: Z[uit2].z, g: new T.Group, ver: 1.8, naar: o.boven});
  for (const [i, id, n, ader] of buit) { const q = Z[i]; let x = q.x, z = q.z; for (let t = 0; t < 160; t++) { const a = r() * 2 * PI, l = q.r * (i === P.diep ? .5 : .3 + .5 * r()) + (t > 50 ? r() * 3.5 : 0), /* in een smalle kloof mag het ook net in de gang liggen, nooit onder de uitgang */ X = q.x + cos(a) * l, Y = q.z + sin(a) * l; if (G.f(X, G.H(X, Y) + 1, Y) < (t > 90 ? -.7 : -1) && G.vrij(q.x, q.z, X, Y, .5) && dk.every(d => hypot(d.x - X, d.z - Y) > 2.6) && !(P.g || []).some(g => hypot(g[0] - X, g[1] - Y) < g[2] + 2)) { x = X; z = Y; break; } } const e = Veld.erts(id, n, x, z, {y: G.H(x, z), vast: 1, groot: ader ? 1.5 : 1.15, ...(ader ? {ader: 1} : {})}); s.dk.pop(); e.diep = i === P.diep ? 1 : 0; dk.push(e); } return dk;
}

// ---------------------------------------------------------------- elke tel
// je staat ernaast: vanaf nu weet de werkplaats wat je hiervoor nodig hebt, en zet hij het bij de drie dingen die je hierna kunt maken
function leer(o) {
  const b = boek(o.k); if (!b.g) { b.g = 1; Smid.bewaar(); } if (o.open || o.geleerd) return; o.geleerd = 1; opLijst(o.k); }
function opLijst(k_) { const id = MAAK[k_], [s, k] = id.split(':'); if (s === 'ut') { if (!ob(Smid.s.plan)) Smid.s.plan = {}; Smid.s.plan[k] = 1; }
  const l = (Array.isArray(Smid.s.wil) ? Smid.s.wil : []).slice(0, 3); if (!l.includes(id)) { if (l.length < 3) l.push(id); else { /* wat je voor een andere dichte plek nodig hebt gaat er niet voor weg */ const eigen = Object.values(MAAK); let i = l.findIndex(q => Maken.groep(q) === Maken.groep(id) && !eigen.includes(q)); if (i < 0) i = l.findLastIndex(q => !eigen.includes(q)); l[i < 0 ? 2 : i] = id; } Smid.s.wil = l; } Smid.bewaar();
}
function binnen(s, o, G) { const b = boek(o.k); if (!o.was) { o.was = 1; o.nr = Dieper.dwing?.n ?? (+b.n || 0); b.n = (+b.n || 0) + 1; b.l = o.plan.gev.slice(1).join(); Smid.s.dpr.laatst = o.k; b.g = 1; Smid.bewaar(); } if (o.k === 'c') s.pit = -.1; const m = document.getElementById('vmeld'); if (m) m.hidden = true; /* een tip over de grond buiten hoort hier niet */ o.kg0 = s.kg; o.druk = (o.plan.gev.includes('zwak') ? .22 : 0) + (o.druk || 0) * .5; o.tk = s.ov?.ti ?? 21; o.goed = [s.x, s.z]; }
function tik(s, dt, n) {
  const d = s.dp; if (!d || s.af || !(dt > 0)) return; const G = s.tun?.grot; if (G) { const o = d.l.find(q => q.K?.G === G); if (o) onder(s, o, G, dt, n); return; } if (s.tun) return;
  for (const o of d.l) { const a = hypot(o.x - s.x, o.z - s.z); if (a < 9.5) leer(o);
    if (o.bord) { const c = hypot(o.x - s.cam.position.x, o.z - s.cam.position.z), m = max(1.5, min(4, c * .075)), B = o.bord; B.scale.setScalar(m); B.position.y = o.y + (o.k === 'a' ? 2.4 : 7.8) + m / 2; B.material.opacity = max(0, min(1, (72 - c) / 14)); B.visible = B.material.opacity > .02; }
    if (o.mist) { const p = o.mist.geometry.attributes.position; if (a < 70) { for (let i = 0; i < p.count; i++) { let z = p.getZ(i) + dt * .55; if (z > 5) z = .5; p.setZ(i, z); } p.needsUpdate = true; } }
    // klaar met boren: hij rijdt opzij, anders staat hij in de ingang
    if (o.opzij > 0) { o.opzij = max(0, o.opzij - dt); const u = 1 - o.opzij / 1.6, f = u * u * (3 - 2 * u); o.boor.position.set(2.9 * f, 0, 2.5 + 1.1 * sin(f * PI) + .3 * f); o.boor.rotation.y = -.8 * f; const [x, z] = wereld(o, 2.9 * f, o.boor.position.z); o.bb[0] = x; o.bb[1] = z; }
    if (o.bt > 0) { o.bt = max(0, o.bt - dt); const u = 1 - o.bt / BOREN; o.boor.position.set(.04 * sin(n / 21), .03 * sin(n / 17), 3.4 - .9 * u); if ((o.pt = (o.pt || 0) - dt) < 0) { o.pt = .55; Klank.opzij(-sin(atan2(o.x - s.x, o.z - s.z) - s.yaw) * .8, () => Klank.dreun(max(.12, .55 - a / 70))); s.beef = max(s.beef || 0, .06 * max(0, 1 - a / 16)); if (s.ex?.J) Jagers.hoor(s.ex, o.x, o.z, 46, 1); }
      if (!o.bt) { o.los = 1; o.opzij = 1.6; o.plaat.visible = false; o.gat.visible = true; boek(o.k).o = 1; Smid.bewaar(); Klank.barst(); Klank.dreun(1); s.beef = max(s.beef || 0, .3 * max(0, 1 - a / 30)); s.meldw(t_('dpr_los'), 3000); s.bij = null; Veld.knop(); } } }
}
const BOREN = 2.5, VAL = 3.4;
function onder(s, o, G, dt, n) {
  const P = o.plan.P; if (!s.ex?.jager) { const l = s.ex?.lamp || s.tun.la; if (l.isLight) l.intensity = s.ex?.lampAan === false ? 0 : 42; }
  if (s.ex?.jager && s.ex.J) {
    // hij begint niet altijd bij de buit, wel altijd ver weg
    if (!o.start) { o.start = 1; if (!o.gewekt) { const l = P.Z.map((q, i) => i).filter(i => P.ver[i] >= P.ver[P.diep] - 1), z = P.Z[l[floor(o.r() * l.length)]]; s.ex.J.forEach((j, i) => { j.x = z.x + i; j.z = z.z; j.op = 13; j.g.zet(s, j); }); } /* en de eerste tellen merkt hij je niet */ }
  }
  if (!s.diepMee && s.dk.some(q => q.diep && (q.mee > 0 || q.weg))) s.diepMee = o.k;
  // je pakt het beste: het dak van de heenweg houdt het nog een paar tellen. Nooit waar jij staat
  if (o.dicht && o.val == null && s.dk.some(q => q.diep && (q.mee > 0 || q.weg))) { o.val = VAL; Klank.kraak(1); navigator.vibrate?.([80, 60, 160]); }
  if (o.val > 0) { s.beef = max(s.beef || 0, .08); if (o.val > dt) o.val -= dt; else if (o.dicht.every(([x, z]) => hypot(x - s.x, z - s.z) > 7)) { o.val = 0; o.puin.visible = o.spoor.visible = true; o.li2.intensity = 70; for (const b of o.plan.prop) { P.Z[0].b = P.Z[0].b.filter(q => q !== b); P.Z[b].b = P.Z[b].b.filter(q => q); } Klank.barst(); Klank.dreun(1); s.beef = .5; s.meldw(t_('dpr_val'), 5200); if (s.ex?.jager) Jagers.hoor(s.ex, ...o.dicht[0], 60, 1); else if (o.nr > 0) gewekt(s, o, G); } }
  if (s.ov) REGEL[o.k](s, o, G, dt, n);
}

// ---------------------------------------------------------------- de eigen regel van elke plek. EIGENDOM zet klaar wat je ervan ziet, REGEL loopt elke tel
const pijn = (s, n, heel, waarom) => { const o = s.ov; Overleven.raak(s, heel, 'steen'); o.cond = max(0, o.cond - n); if (o.cond <= 0) { Veld.dood(t_(waarom)); return true; } };
const plat = (G, x, z, r, m, op = .05) => { const q = new T.Mesh(new T.CircleGeometry(r, 28).rotateX(-PI / 2), m); q.position.set(x, G.H(x, z) + op, z); return q; };
const EIGENDOM = {
  a(s, o, G) {
    const {P} = o.plan, m = new T.MeshBasicMaterial({color: 0x000000, fog: false, polygonOffset: true, polygonOffsetFactor: -4}), I = new T.InstancedMesh(new T.CircleGeometry(1, 26).rotateX(-PI / 2), m, max(1, P.g.length)), M = new T.Matrix4, l = [];
    P.g.forEach(([x, z, R], i) => { let y = -1e9; for (let k = 0; k < 10; k++) y = max(y, G.H(x + cos(k * .628) * R, z + sin(k * .628) * R)); M.makeScale(R, 1, R); M.setPosition(x, y + .06, z); I.setMatrixAt(i, M); const N = 11; for (let k = 0; k < N; k++) { const a = k / N * 2 * PI + .2 * sin(k * 3 + i), q = R * 1.06, X = x + cos(a) * q, Z = z + sin(a) * q, w = .24 + .2 * sin(k * 2.3 + i) ** 2; l.push([X, G.H(X, Z) + .05, Z, k + i, k * 1.7, w, w * .7, w * 1.2]); } }); I.frustumCulled = false; const K = keien(44, kleur(s, .5, .36, .28), l, 1); K.castShadow = false; K.frustumCulled = false; G.g.add(I, K);
    // de jager ziet je lamp in het donker van heel ver, ook schuin achter zich. Zonder lamp moet hij bijna op je staan
    G.ziet = () => s.ex?.lampAan === false ? [3.5, .9] : [30, 1.5]; const duw = G.duw; G.duw = (q, m) => { duw(q, m); if (m > .8) for (const [x, z, R] of P.g) { const a = q.x - x, b = q.z - z, d = hypot(a, b) || .01, r = R + 1; if (d < r) { const u = (r - d) / d; q.x += a * u - b * u * .5; q.z += b * u + a * u * .5; } } };
  },
  b(s, o, G) {
    // scheuren in het plafond en de wand: ze liggen klaar en worden een voor een zichtbaar
    const {P} = o.plan, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 256; const r = o.r; x.lineCap = 'round'; for (let b = 0; b < 5; b++) { let a = b * 1.256 + r(), X = 128, Y = 128; for (let i = 0, w = 13; i < 11; i++, w *= .82) { a += (r() - .5) * 1.1; const X1 = X + cos(a) * 14, Y1 = Y + sin(a) * 14; for (const [q, e] of [['#7a5f45', 6], ['#000', 0]]) { x.globalCompositeOperation = e ? 'destination-over' : 'source-over'; x.strokeStyle = q; x.lineWidth = w + e; x.beginPath(); x.moveTo(X, Y); x.lineTo(X1, Y1); x.stroke(); } if (i > 2 && r() < .4) { x.lineWidth = w * .5; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + cos(a + 1) * 20, Y + sin(a + 1) * 20); x.stroke(); } X = X1; Y = Y1; } }
    const t = new T.CanvasTexture(c), L = [], M = new T.Matrix4, Q = new T.Quaternion, Z0 = new T.Vector3(0, 0, 1), V = new T.Vector3, S = new T.Vector3, C = new T.Vector3; for (const g of [...P.G.map(g => [(g[0] + g[2]) / 2, (g[1] + g[3]) / 2, 2]), ...P.Z.map(q => [q.x, q.z, q.r * .6]), ...P.Z.map(q => [q.x, q.z, q.r * .7])]) L.push(g); for (let i = L.length - 1; i > 0; i--) { const j = floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; }
    const I = o.barst = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({map: t, transparent: true, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -6}), L.length); L.forEach(([x, z, R], i) => { const a = r() * 6.28, d = R * r(), h = i % 4 ? r() * .55 : .6 + r() * .6; let X = x + cos(a) * d, Z = z + sin(a) * d, Y = G.H(X, Z) + 1.5 + r(); const vx = cos(a) * (1 - h) * .9, vz = sin(a) * (1 - h) * .9, vy = h, vl = hypot(vx, vy, vz) * 10; for (let k = 0; k < 160 && G.f(X, Y, Z) < -.12; k++) { X += vx / vl; Y += vy / vl; Z += vz / vl; } const e = .3; V.set(G.f(X - e, Y, Z) - G.f(X + e, Y, Z), G.f(X, Y - e, Z) - G.f(X, Y + e, Z), G.f(X, Y, Z - e) - G.f(X, Y, Z + e)).normalize(); C.set(X, Y, Z).addScaledVector(V, .3); M.compose(C, Q.setFromUnitVectors(Z0, V), S.setScalar(3.4 + r() * 2.4)); I.setMatrixAt(i, M); }); I.count = 0; I.frustumCulled = false; G.g.add(I);
    // gruis dat naar beneden komt, de kring op de grond en de stenen die vallen. Eén keer gemaakt, daarna verplaatst
    const n = 170, a = o.gr = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(r() - .5) * 13, r() * 5, (r() - .5) * 13], i * 3); const B = new T.BufferGeometry; B.setAttribute('position', new T.BufferAttribute(a, 3)); B.setDrawRange(0, 0); o.gruis = new T.Points(B, new T.PointsMaterial({size: .1, color: 0xf0dcc0, transparent: true, opacity: .85, depthWrite: false})); o.gruis.frustumCulled = false; o.kring = new T.Mesh(new T.RingGeometry(1.9, 2.2, 40).rotateX(-PI / 2), new T.MeshBasicMaterial({color: 0xff9a5a, transparent: true, opacity: .8, depthWrite: false, side: 2})); o.kring.visible = false; o.kring.frustumCulled = false; o.brok = keien(66, kleur(s, .4, .3, .26), Array.from({length: 56}, (_, i) => [0, -300, 0, i, i * 1.3, .3, .3, .3]), 1); o.brok.frustumCulled = false; o.brok.castShadow = false; G.g.add(o.gruis, o.kring, o.brok);
  },
  c(s, o, G) {
    // de lucht boven de kloof, en strepen zonlicht op de bodem
    const {P, warm} = o.plan, h = new T.Mesh(new T.PlaneGeometry(260, 260).rotateX(PI / 2), new T.MeshBasicMaterial({color: 0xe0b48c, fog: false, side: 2})); h.position.set(Grot.X0 + 25, Grot.Y0 + 13, 40); h.frustumCulled = false; const m = new T.MeshBasicMaterial({map: s.b.gloedT(), color: 0xffc27a, transparent: true, opacity: .34, depthWrite: false, blending: T.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4}), I = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), m, warm.length), M = new T.Matrix4; warm.forEach((i, j) => { const q = P.Z[i], w = WARM * 2.9; M.makeScale(w, 1, w); M.setPosition(q.x, G.H(q.x, q.z) + .14, q.z); I.setMatrixAt(j, M); }); I.frustumCulled = false; G.g.add(h, I);
    for (const i of warm) if (i && i !== o.plan.uit2) { const q = P.Z[i], l = new T.PointLight(DAG, 30, 13, 1.6); l.position.set(q.x, G.H(q.x, q.z) + 4, q.z); G.g.add(l); }
  }};
const WARM = 2.7; // zo ver van het midden van een streep zonlicht word je nog warm
const REGEL = {
  a(s, o, G, dt) {
    const P = o.plan.P, e = s.ex, lamp = e?.lampAan !== false, j = e?.jager && e.J?.[0]; if (o.glij > 0) o.glij -= dt; o.don = lamp ? 0 : (o.don || 0) + dt; if (o.don > .3 && j?.st === 'jaagt' && j.d > 2.6) { j.t = -6; j.al = 0; } /* hij jaagt op licht: lamp uit en een paar meter voorsprong, en hij is je kwijt */ /* met je lamp uit wennen je ogen: je ziet een paar meter ver, genoeg om een gat te zien als je loopt */ o.oog = (o.oog ?? .1) + ((lamp ? .1 : .75) - (o.oog ?? .1)) * min(1, dt * 1.6); for (const [l] of s.tun.li2) if (l.isHemisphereLight) l.intensity = o.oog;
    if (lamp && !o.zegG && P.g.some(g => hypot(g[0] - s.x, g[1] - s.z) < 8)) { o.zegG = 1; s.meldw(t_('dpr_gat'), 3000); } if (j && lamp && !o.zegL && j.d < 34 && j.st !== 'jaagt' && Jagers.vrij(s, j.x, j.z, s.x, s.z)) { o.zegL = 1; s.meldw(t_('dpr_lamp'), 3200); const k = document.getElementById('vlamp'); k.classList.remove('klop'); void k.offsetWidth; k.classList.add('klop'); }
    if (!s.op || s.hop || o.glij > 0) return; for (const [x, z, R] of P.g) { const d = hypot(x - s.x, z - s.z), hard = hypot(s.wx, s.wz) / Stappen.MENS > 6; /* rennend val je veel harder */ if (d > R * .82) continue;
      // je valt erin en klimt er aan de kant weer uit: dat kost je veel, en iedereen hoort het
      const [gx, gz] = o.goed, l = hypot(gx - x, gz - z) || 1; s.x = x + (gx - x) / l * (R + .7); s.z = z + (gz - z) / l * (R + .7); s.wx = s.wz = 0; s.y = s.cy = s.H(s.x, s.z); o.glij = 1.6; s.ov.val = 1.6; s.beef = .5; Klank.dreun(.8); navigator.vibrate?.([140, 60, 90]); if (pijn(s, hard ? .56 : .34, .16, 'dpr_viel')) return; if (e?.jager) Jagers.hoor(e, s.x, s.z, 45, 1); return; }
    if (!P.g.some(g => hypot(g[0] - s.x, g[1] - s.z) < g[2] + .8)) o.goed = [s.x, s.z];
  },
  b(s, o, G, dt, n) {
    // druk: 0 stil, 1 alles komt naar beneden. Hij loopt alleen op
    const sn = hypot(s.wx, s.wz) / Stappen.MENS, kg = max(0, s.kg - o.kg0), was = o.druk; if (o.kgl != null && s.kg > o.kgl + .01) { o.druk += .04 + .011 * (s.kg - o.kgl); Klank.kraak(.3); s.beef = max(s.beef || 0, .1); } o.kgl = s.kg; o.druk += dt * (.0015 + kg * .0018 + (sn > 6 ? .02 : 0)); const u = min(1, o.druk);
    for (const [i, g, v] of [[1, .32, .4], [2, .68, .7], [3, 1, 1]]) if (was < g && o.druk >= g || o.druk >= g && !(o.zeg >= i)) { o.zeg = i; s.meldw(t_('dpr_s' + i), 3400); Klank.kraak(v); Klank.dreun(v * .7); s.beef = max(s.beef || 0, .15 + v * .25); navigator.vibrate?.(i > 1 ? [90, 50, 160] : 60); }
    o.barst.count = min(o.barst.instanceMatrix.count, Math.ceil(max(0, u - .18) / .82 * o.barst.instanceMatrix.count)); const m = floor(170 * max(0, u - .15) ** 1.3); o.gruis.geometry.setDrawRange(0, m); if (m) { o.gruis.position.set(s.x, s.H(s.x, s.z), s.z); const a = o.gr; for (let i = 1; i < m * 3; i += 3) { a[i] -= dt * 4; if (a[i] < 0) a[i] += 5; } o.gruis.geometry.attributes.position.needsUpdate = true; } if (u > .5) s.beef = max(s.beef || 0, (u - .5) * .1);
    // stenen: eerst een kring op de grond, twee tellen later vallen ze. Doorlopen is genoeg
    const q = o.val2; if (!q && u > .5 && (o.vw = (o.vw ?? 2) - dt) < 0) { const v = o.r() * .8; o.val2 = {x: s.x + s.wx * v, z: s.z + s.wz * v, t: 2.1}; o.kring.position.set(o.val2.x, G.H(o.val2.x, o.val2.z) + .12, o.val2.z); o.kring.visible = true; Klank.kraak(.6); navigator.vibrate?.(50); }
    if (q) { q.t -= dt; o.kring.material.opacity = .4 + .4 * sin(n / 60); if (q.t <= 0) { o.kring.visible = false; o.val2 = null; o.vw = 6.5 - 5 * u; const O = new T.Object3D; for (let i = 0; i < 8; i++) { const a = i * .8, d = i ? .4 + 1.3 * o.r() : 0, X = q.x + cos(a) * d, Z = q.z + sin(a) * d, k = .25 + .35 * o.r(); O.position.set(X, G.H(X, Z) + k * .3, Z); O.rotation.set(i, i * 2, 0); O.scale.setScalar(k); O.updateMatrix(); o.brok.setMatrixAt(o.bi = ((o.bi ?? -1) + 1) % 56, O.matrix); } o.brok.instanceMatrix.needsUpdate = true; Klank.barst(); Klank.dreun(.8); s.beef = max(s.beef || 0, .35); if (hypot(q.x - s.x, q.z - s.z) < 2.3 && pijn(s, .34, .2, 'dpr_dood')) return; if (s.ex?.jager) Jagers.hoor(s.ex, q.x, q.z, 40, 1); } }
    // te lang gebleven: nog een paar tellen, en dan is er geen plafond meer
    if (o.druk >= 1) { o.eind = (o.eind ?? 6) - dt; s.beef = max(s.beef || 0, .22); if (o.eind <= 0) { Klank.barst(); Klank.dreun(1); s.ov.cond = 0; Veld.dood(t_('dpr_dood')); } }
  },
  c(s, o, G, dt) {
    const {P, warm} = o.plan, v = s.ov, kg = max(0, s.kg - o.kg0), ijs = 1 + max(0, kg - 10) * .075, /* wat hier ligt is zo koud als de kloof zelf: met meer dan tien kilo op je rug koel je sneller af */ w = 1.27 - .135 * min(4, Smid.lvl('warm')), zon = warm.some(i => hypot(P.Z[i].x - s.x, P.Z[i].z - s.z) < WARM); o.tk = zon ? min(21, o.tk + 2.8 * dt) : max(-5, o.tk - (G.zaal(s.x, s.z) === P.diep ? 1.2 : .85) * w * ijs * dt + (v.pw > 0 ? 1.4 * dt : 0)); v.ti = o.tk; if (!zon && o.tk < 5) v.cond = max(0, v.cond - dt * .08); if (kg > 11 && !o.zegI) { o.zegI = 1; s.meldw(t_('dpr_ijs'), 3400); } if (o.tk < 14 && !o.zegK) { o.zegK = 1; s.meldw(t_('dpr_kou'), 3400); Klank.sis?.(.5); }
    if (v.cond <= 0) Veld.dood(t_('u_kou'));
  }};

// zoveel lawaai blijft niet onopgemerkt: vanaf je tweede bezoek komt er dan een jager op af. Hij begint in de zaal die het verst van jou en van je uitweg ligt
function gewekt(s, o, G) {
  const e = s.ex, P = o.plan.P, ik = bereik(P, G.zaal(s.x, s.z)), uit = bereik(P, o.plan.uit2); if (o.k === 'c' || Dieper.dwing?.jager === 0 || !s.tun.jager || !e?.J || e.soort?.sc > 2) return;
  const z = Object.keys(ik).map(Number).filter(i => i && ik[i] >= 2 && uit[i] >= 1).sort((a, b) => ik[b] * 2 + uit[b] - ik[a] * 2 - uit[a])[0]; if (z === undefined) return; e.jager = s.tun.jager; Jagers.grotIn(s, e, G);
  e.J.forEach((j, i) => { j.x = P.Z[z].x + i; j.z = P.Z[z].z; j.moe = 5; j.op = 0; j.g.visible = true; j.g.zet(s, j); }); Jagers.hoor(e, s.x, s.z, 90, 1); for (const j of e.J) j.moe = 5; o.gewekt = 1;
}

// ---------------------------------------------------------------- aanraken
const vast = o => o.val === 0 || o.val > 0, naam = q => t_('dpr_' + q.di.k), knop = ({di: o}) => t_(!o.open ? 'dpr_d' + o.k : o.bt > 0 ? 'dpr_bezig' : !o.los ? 'dpr_boor' : vast(o) ? 'dpr_vol' : o.k === 'a' ? 'dpr_in' : 'dpr_inb');
function doe(s, {di: o}) {
  if (!o.open) { leer(o); Klank.mis(); return s.meldw(t_('dpr_m' + o.k), 4200); } if (o.bt > 0) return; if (!o.los) { o.bt = BOREN; Klank.bouw(); return; }
  if (vast(o)) { Klank.mis(); return s.meldw(t_('dpr_vol'), 2600); } if (s.zwaar) return s.meldw(t_('handenVol'), 3000); if (!o.K || s.ex?.vertrek > 0) return; if (o.q.straal) o.q.straal.visible = false; Klank.adem(); Grot.erin(s, o.K);
}

// ---------------------------------------------------------------- de speelwijze van Mars (Tocht.wijze): je komt altijd om iets uit de diepte te halen, of voor het gereedschap waarmee je daar komt.
// Wat je in de werkplaats wilt maken bepaalt welke plek het spel aanraadt. Jij kiest op het planscherm, en je landt daar in de buurt
const DIEP = {a: ['kristal'], b: ['koolstof'], c: ['zwavel', 'kristal']}, HOOFD = {a: 'kristal', b: 'koolstof', c: 'zwavel'}, hier = p => new Set(Object.keys(Mineralen.lijst(p)).map(i => Mineralen.L[i].s)), plekNaam = k => t_('dpr_p_' + k), voorNaam = id => { const k = KEYS.find(q => MAAK[q] === id); return k ? t_('dpr_g_' + k) : Maken.naam(id).toLowerCase(); }, stoffen = m => Object.keys(m).map(k => `${m[k]} ${t_(k).toLowerCase()}`).join(t_('dpr_en'));
// wat kom je op plek k doen? w: haal (iets uit de diepte), rijk (de werkplaats vraagt er niets van, maar er zit nu extra), zoek (spullen voor het gereedschap), maak (alles ligt al thuis). dicht: kan nu nog niet
function waarvoor(p, k) {
  if (kan(k)) { for (const id of [...KEYS.filter(q => !kan(q)).map(q => MAAK[q]), ...Maken.keuzes()]) for (const s in Maken.mist(id)) if (DIEP[k].includes(s)) return {w: 'haal', k, s, v: id}; return {w: vandaag(k).includes('rijk') ? 'rijk' : 'haal', k, s: HOOFD[k]}; }
  const v = MAAK[k], m = Maken.mist(v), h = hier(p), diep = Object.keys(m).find(s => !h.has(s)); return diep ? {w: 'eerst', k, s: diep, v, dicht: 1} : Object.keys(m).length ? {w: 'zoek', k, m, v} : {w: 'maak', k, v};
}
const zin = d => d.w === 'haal' ? t_(!d.v ? 'dpr_haal0' : Object.values(MAAK).includes(d.v) ? 'dpr_haal' : 'dpr_haal1', {s: t_(d.s).toLowerCase(), p: plekNaam(d.k), v: d.v && voorNaam(d.v)}) : d.w === 'rijk' ? t_('dpr_rijk', {p: plekNaam(d.k)}) : d.w === 'zoek' ? t_('dpr_zoek', {s: stoffen(d.m), v: voorNaam(d.v)}) : d.w === 'eerst' ? t_('dpr_eerst', {s: t_(d.s).toLowerCase()}) : t_('dpr_maak', {v: voorNaam(d.v)});
const wijze = {
  keuzes: p => KEYS.map(k => { const d = waarvoor(p, k), e = kan(k) ? +boek(k).n ? vandaag(k) : [''] : null; return {k, naam: t_('dpr_' + k), tekst: zin(d), bij: e ? e.map(q => t_('dpr_x_' + q)).join(', ') : t_('dpr_n_' + k), beeld: e ? HOOFD[k] : PLAAT[k], dicht: d.dicht}; }),
  raad(p) {
    for (const k of KEYS) if (!kan(k)) { const d = waarvoor(p, k); if (!d.dicht) return k; const m = Maken.mist(MAAK[k]), o = KEYS.find(q => kan(q) && Object.keys(m).some(s => DIEP[q].includes(s))); if (o) return o; }
    // alles open: niet twee keer achter elkaar dezelfde plek. Eerst wat de werkplaats vraagt, dan een rijke ader, dan waar je het minst was
    const open = KEYS.filter(q => kan(q) && (q !== Smid.s.dpr?.laatst || KEYS.filter(kan).length < 2)); return open.find(k => waarvoor(p, k).v) || open.find(k => vandaag(k).includes('rijk')) || open.sort((a, b) => (+boek(a).n || 0) - (+boek(b).n || 0))[0] || 'a';
  },
  begin(s) { const d = s.opd.d = waarvoor(s.p, s.keus); if (d.w === 'maak') { /* alles ligt al thuis: dan is dit een gewone raaptocht voor wat je daarna wilt */ const h = hier(s.p), m = Maken.keuzes().map(id => [id, Maken.mist(id)]).find(([, m]) => Object.keys(m).some(k => h.has(k))); d.w = 'zoek'; d.v = m?.[0]; d.m = m ? Object.fromEntries(Object.entries(m[1]).filter(([k]) => h.has(k))) : {ijzer: 8}; } if (!kan(s.keus)) opLijst(s.keus); },
  // nooit meer vragen dan er deze keer voor het oprapen ligt
  past(s) { const d = s.opd.d; if (!d.m || d.past) return d; d.past = 1; for (const k in d.m) { const n = s.dk.reduce((a, q) => a + (q.s === 'stof' && !q.weg && Mineralen.L[q.m]?.s === k ? q.n : 0), 0); d.m[k] = min(d.m[k], max(1, floor(n * .7))); } return d; },
  mik: s => s.dp?.l.find(o => o.k === s.keus), doel(s) { const d = wijze.past(s); return d.w === 'zoek' && !d.v ? t_('dpr_zoek0', {s: stoffen(d.m)}) : zin(d); }, regel(s) { const d = wijze.past(s); return d.w === 'zoek' ? t_('dpr_zoek0', {s: stoffen(d.m)}) : d.w === 'haal' ? t_('dpr_haal0', {s: t_(d.s).toLowerCase(), p: plekNaam(d.k)}) : zin(d); },
  tik(s) { const o = s.opd, d = wijze.past(s); if (o.klaar) return; if (s.diepMee) return Tocht.klaar(s); if (d.w !== 'zoek') return; const l = Object.keys(d.m), m = Mineralen.naarStof(s.tas); o.f = l.reduce((a, k) => a + min(1, ((s.ruim[k] || 0) + (m[k] || 0)) / d.m[k]), 0) / l.length; if (o.f >= 1) Tocht.klaar(s); },
  gedaan(s) { const d = s.opd.d; return s.diepMee ? t_('dpr_uit', {p: plekNaam(s.diepMee)}) : d.v ? t_('dpr_vol1', {v: voorNaam(d.v)}) : t_('dpr_zoek0', {s: stoffen(d.m)}); },
  // levend thuis met iets uit de diepte: dat is het onderzoek van Mars, en de eerste keer levert het je stoffilter op
  thuis(s) { if (!s.diepMee) return; const S = Smid.s; for (const k of ['ger', 'onderz']) if (!ob(S[k])) S[k] = {}; if (!S.ger.hoos) { S.ger.hoos = 1; s.gerNw = 'hoos'; } S.onderz.Mars = (+S.onderz.Mars || 0) + 1; }
};
return {wijze, waarvoor, vandaag, landing, plekken, voor, raakt, begin, klaar, tik, naam, knop, doe, indeling, bereik, pad, aan, kan, deel, boek, KEYS, model: {lier, boor}, zetT: q => { T = q; }, dwing: null};
})();
