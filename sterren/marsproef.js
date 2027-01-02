// Marsproef: wat je bij de drie ringen rond de oude poort moet doen, en wat er daarna achter de poort ligt.
// Zes proeven. Elke landing krijgt er drie, waarvan er minstens twee nieuw zijn ten opzichte van de vorige landing, en altijd in een andere volgorde. Je begint door bij een ring te gaan staan; mislukken kost niets, je probeert het gewoon opnieuw.
// Achter de poort ligt elke ronde het volgende van twaalf dingen die de mens op Mars kwijtraakte. De missies zijn echt, dat iemand ze verzamelt is verzonnen.
// Opslag: in Smid.s.drd (draad.js) staan ook n = hoeveel je er thuisbracht en v = de drie proeven van de vorige landing.
// s.dr.P = {nu: de lopende proef of null, K: wat er getekend wordt}. Alles wordt achter het laadscherm gemaakt: tijdens de tocht komt er niets bij.
const Marsproef = (() => {
const {sin, cos, PI, min, max, hypot, atan2, floor, random} = Math, t_ = BT.t; let T = null;
Object.assign(BT.N, {
  mp_jacht: ['Vang het licht', 'Catch the light'], mp_ringen: ['Ren door ringen', 'Run through rings'], mp_echo: ['Loop het na', 'Walk the tune'], mp_hoos: ['In de wervel', 'Into the whirl'], mp_bal: ['Duw de bol', 'Push the ball'], mp_regen: ['Vang de sterren', 'Catch the stars'], // met plaatje: korttekst.js
  mvKop: ['Achter de oude poort', 'Behind the ancient gate'], mvTel: ['{n} van {m} verdwenen missies', '{n} of {m} lost missions'], mvNog: ['Nu achter de poort', 'Behind the gate now'], mvEcht: ['De missie is echt. Dat iemand hem hier bewaart, is verzonnen.', 'The mission is real. That someone keeps it here is made up.'],
  mvLees: ['Lees wat je vond', 'Read what you found'], mvNw: ['{n}: {a} van {m}', '{n}: {a} of {m}'], mvAlles: ['Je hebt ze alle {m}. Er ligt nu elke keer een zeldzame steen.', 'You have all {m}. Now there is a rare stone every time.'],
  mvG4: ['4 missies: 5 kilo meer in je rugzak', '4 missions: 5 kilos more in your backpack'], mvG8: ['8 missies: je scan reikt verder', '8 missions: your scan reaches further'], mvG12: ['12 missies: een vijfde meer lucht', '12 missions: a fifth more air']});
// naam, hint voor je hem hebt, het echte verhaal
const L = [
  ['mars3', ['Mars 3', 'Mars 3'], ['Landde als eerste. Zweeg bijna meteen.', 'First to land. Fell silent almost at once.'], ['In 1971 de eerste zachte landing op Mars. Nog geen twee minuten later viel het signaal weg.', 'In 1971 the first soft landing on Mars. Less than two minutes later the signal was lost.']],
  ['sojourner', ['Sojourner', 'Sojourner'], ['Zes wielen, niet groter dan een magnetron.', 'Six wheels, no bigger than a microwave oven.'], ['In 1997 het eerste wagentje dat op Mars reed. Het was gemaakt voor een week en hield het bijna drie maanden vol.', 'In 1997 the first rover to drive on Mars. Built for a week, it lasted almost three months.']],
  ['beagle', ['Beagle 2', 'Beagle 2'], ['Elf jaar zoek, en toch heel.', 'Missing for eleven years, yet in one piece.'], ['Landde met Kerstmis 2003 en zweeg. Pas in 2015 lieten foto’s zien dat hij er staat. Zijn panelen gingen niet helemaal open.', 'Landed at Christmas 2003 and stayed silent. Only in 2015 did photos show it standing there. Its panels had not fully opened.']],
  ['spirit', ['Het wiel van Spirit', 'The wheel of Spirit'], ['Het draaide niet meer, en vond daardoor iets.', 'It stopped turning, and so it found something.'], ['In 2006 liep een voorwiel vast. Spirit sleepte het mee en krabde zo wit zand bloot: een spoor van heet water.', 'In 2006 a front wheel jammed. Spirit dragged it along and so scraped up white soil: a trace of hot water.']],
  ['viking', ['Viking 1', 'Viking 1'], ['Uitgezet door één verkeerd bericht.', 'Switched off by one wrong message.'], ['Werkte ruim zes jaar. In 1982 draaide een verkeerd commando zijn antenne weg, en niemand hoorde hem ooit nog.', 'Worked for over six years. In 1982 a wrong command turned its antenna away, and nobody ever heard it again.']],
  ['phoenix', ['Phoenix', 'Phoenix'], ['Hij zag het sneeuwen.', 'It saw snow falling.'], ['Groef in 2008 ijs op bij de noordpool van Mars en zag sneeuw uit de wolken vallen. De poolwinter overleefde hij niet.', 'In 2008 it dug up ice near the north pole of Mars and saw snow fall from the clouds. It did not survive the polar winter.']],
  ['polar', ['Mars Polar Lander', 'Mars Polar Lander'], ['Niemand weet waar hij ligt.', 'Nobody knows where it lies.'], ['Verdween in december 1999 tijdens de landing bij de zuidpool. Hij is nooit teruggevonden.', 'Vanished in December 1999 while landing near the south pole. It was never found.']],
  ['schiaparelli', ['Schiaparelli', 'Schiaparelli'], ['Dacht dat hij er al was.', 'Thought it was already there.'], ['Zijn computer dacht in 2016 even dat hij al onder de grond zat. De parachute ging te vroeg los en hij stortte neer.', 'In 2016 its computer briefly thought it was already below the ground. It let go of its parachute too early and crashed.']],
  ['insight', ['InSight', 'InSight'], ['Hij luisterde naar de grond.', 'It listened to the ground.'], ['Voelde meer dan 1300 marsbevingen. In 2022 lag er zoveel stof op zijn panelen dat hij geen stroom meer had.', 'Felt more than 1,300 marsquakes. By 2022 so much dust lay on its panels that it ran out of power.']],
  ['zhurong', ['Zhurong', 'Zhurong'], ['Ging slapen voor de winter.', 'Went to sleep for the winter.'], ['Het eerste Chinese wagentje op Mars. Ging in mei 2022 in winterslaap en werd niet meer wakker.', 'The first Chinese rover on Mars. It went into hibernation in May 2022 and did not wake up.']],
  ['opportunity', ['Opportunity', 'Opportunity'], ['Negentig dagen werden veertien jaar.', 'Ninety days became fourteen years.'], ['Gemaakt voor negentig dagen, reed ruim veertien jaar en 45 kilometer. In 2018 nam een stofstorm zijn zonlicht weg.', 'Built for ninety days, it drove for over fourteen years and 45 kilometres. In 2018 a dust storm took its sunlight.']],
  ['ingenuity', ['Ingenuity', 'Ingenuity'], ['Het enige dat hier ooit vloog.', 'The only one that ever flew here.'], ['De eerste helikopter op een andere planeet. Vloog 72 keer, tot in januari 2024 zijn bladen braken.', 'The first helicopter on another planet. It flew 72 times, until its blades broke in January 2024.']]];
const M = L.length, ob = x => x && typeof x === 'object' && !Array.isArray(x), aantal = () => ob(Smid.s.drd) ? max(0, min(M, floor(+Smid.s.drd.n) || 0)) : 0, naam = i => t_('mv_' + L[i][0]);
for (const [k, n, h, t] of L) Object.assign(BT.N, {['mv_' + k]: n, ['mvh_' + k]: h, ['mvt_' + k]: t});
// wat de verzameling je geeft, op elke wereld
const gave = () => { const n = aantal(); return {kg: n >= 4 ? 5 : 0, scan: n >= 8 ? 1.15 : 1, lucht: n >= 12 ? 1.2 : 1}; };

// ---------------------------------------------------------------- welke drie proeven
const SOORT = ['jacht', 'ringen', 'echo', 'hoos', 'bal', 'regen'];
function kies(s, had) {
  const d = ob(Smid.s.drd) ? Smid.s.drd : (Smid.s.drd = {}), oud = Array.isArray(d.v) ? d.v : [], R = Tocht.bron((s.zaad >>> 0) * 31 + 7), sch = l => l.map(k => [R(), k]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
  // de allereerste keer: wat zonder uitleg het duidelijkst is
  const l = Marsproef.dwing || (!oud.length && !aantal() && !had ? ['jacht', 'ringen', 'regen'] : (() => { const nw = sch(SOORT.filter(k => !oud.includes(k))), al = sch(oud.filter(k => SOORT.includes(k))); /* soms komt er een terug: anders wisselen telkens dezelfde twee drietallen elkaar af */ return sch(al.length && R() < .7 ? [...nw.slice(0, 2), al[0]] : nw.slice(0, 3)); })()); d.v = l; return l;
}

// ---------------------------------------------------------------- een plek op de grond waar je kunt rennen
let MEMO = null; // alleen tijdens het laden gevuld: op een rooster van een halve meter onthouden hoe goed een plek is
const goed = (s, x, z, r = 1.6) => { if (!MEMO) return goed_(s, x, z, r); x = Math.round(x * 2) / 2; z = Math.round(z * 2) / 2; const k = `${x},${z},${r}`; let f = MEMO.get(k); if (f === undefined) MEMO.set(k, f = goed_(s, x, z, r)); return f; };
// eerst kijken of er iets staat (goedkoop, per vak van acht meter), dan pas de grond meten
const vakken = s => { const V = new Map, zet = (x0, z0, x1, z1, k, q) => { for (let i = floor((x0 - 4) / 8); i <= floor((x1 + 4) / 8); i++) for (let j = floor((z0 - 4) / 8); j <= floor((z1 + 4) / 8); j++) { const n = i * 1000 + j; V.has(n) || V.set(n, [[], []]); V.get(n)[k].push(q); } }; for (const b of s.blok) zet(b[0] - b[2], b[1] - b[2], b[0] + b[2], b[1] + b[2], 0, b); for (const m of s.muren || []) zet(min(m[0], m[2]), min(m[1], m[3]), max(m[0], m[2]), max(m[1], m[3]), 1, m); return V; };
const goed_ = (s, x, z, r) => { const R = hypot(x, z); if (R > s.rand - 12 || R < 11) return 99; const [B, W] = MEMO ? MEMO.V.get(floor(x / 8) * 1000 + floor(z / 8)) || [[], []] : [s.blok, s.muren || []]; for (const b of B) if (hypot(b[0] - x, b[1] - z) < b[2] + r) return 40; for (const [a, b, c, d] of W) { const l = (c - a) ** 2 + (d - b) ** 2, u = max(0, min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / (l || 1))); if (hypot(a + (c - a) * u - x, b + (d - b) * u - z) < r + 1) return 40; } let f = 0; const y = s.H(x, z); for (let k = 0; k < 6; k++) f = max(f, Math.abs(s.H(x + cos(k * 1.05) * r, z + sin(k * 1.05) * r) - y) / r); return f > .55 ? 20 + f * 10 : f * 4; };
// hoe goed je van a naar b kunt lopen
const weg = (s, a, b) => { let f = 0; const l = hypot(b[0] - a[0], b[1] - a[1]), n = max(2, floor(l / 1.3)); for (let i = 1; i < n; i++) f += goed(s, a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, .8) > 15 ? 12 : 0; return f; };
// het open veld bij deze ring: niet in een kloof
function veld(s, p, r) { let b = null, bs = 1e9; const mond = p.i === 1 ? [[0, 8], [0, -8]] : p.i === 2 ? [[0, 10.5]] : [[0, 2.5]], M_ = mond.map(([u, v]) => Draad.plek(p, u, v)); for (let i = 0; i < 90; i++) { const a = random() * 6.28, d = 11 + random() * 20, x = p.fx + sin(a) * d, z = p.fz + cos(a) * d; if (Draad.raakt(s, x, z, r * .6)) continue; let f = d * .25; for (let k = 0; k < 7 && f < bs; k++) f += goed(s, x + (k ? cos(k) * r * .8 : 0), z + (k ? sin(k) * r * .8 : 0), 1.2); if (f >= bs) continue; f += min(...M_.map(m => weg(s, m, [x, z]) * 2 + hypot(m[0] - x, m[1] - z) * .4)); /* vanaf de ring zie je hem en loop je er zo heen */ if (f < bs) { bs = f; b = [x, z]; } } return b || [p.fx + sin(p.h) * 14, p.fz + cos(p.h) * 14]; }
// een slinger van n punten, telkens stap meter verder, zonder scherpe bochten
function slinger(s, van, n, stap, bocht) { let best = null, bs = 1e9; for (let k = 0; k < 14; k++) { let h = k / 14 * 6.28 + random() * .3, [x, z] = van, f = 0; const l = [[x, z, h]]; for (let i = 1; i < n; i++) { let c = null, cs = 1e9; for (let j = -3; j <= 3; j++) { const a = h + j / 3 * bocht, X = x + sin(a) * stap, Z = z + cos(a) * stap, e0 = goed(s, X, Z) + random() * 2, e = e0 < cs ? e0 + weg(s, [x, z], [X, Z]) : e0; if (e < cs) { cs = e; c = [X, Z, a]; } } f += cs; [x, z, h] = c; l.push(c); } if (f < bs) { bs = f; best = l; } } best.f = bs; return best; }
// een slinger die je ook echt kunt lopen: zit er een rots in de weg, dan een ander veld proberen (hooguit vier keer)
function pad(s, p, r, n, stap, bocht) { let b = null; for (let i = 0; i < 4; i++) { const l = slinger(s, veld(s, p, r), n, stap, bocht); if (!b || l.f < b.f) b = l; if (b.f < 11.5) break; } return b; }

// ---------------------------------------------------------------- wat je ziet: één stel vormen voor alle proeven samen
const glans = (o = {}) => new T.MeshBasicMaterial({transparent: true, depthWrite: false, side: 2, fog: false, blending: T.AdditiveBlending, ...o}), NR = 12, NS = 9;
function begin(s, d, T_) {
  T = T_; const K = {o: new T.Object3D, c: new T.Color}, in_ = (g, m, n) => { const q = new T.InstancedMesh(g, m, n); for (let i = 0; i < n; i++) q.setColorAt(i, K.c.set(0)); q.frustumCulled = false; q.count = 0; q.visible = false; s.S.add(q); return q; };
  K.ring = in_(new T.TorusGeometry(1, .055, 6, 40), new T.MeshBasicMaterial({fog: false}), NR); K.schijf = in_(new T.RingGeometry(.8, 1, 44).rotateX(-PI / 2), glans(), NS); K.vlak = in_(new T.CircleGeometry(.82, 36).rotateX(-PI / 2), glans(), NS);
  { const z = new T.CylinderGeometry(1, 1, 1, 10, 8, true).translate(0, .5, 0), p = z.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i), f = (1 - y) ** 1.6; C.push(f, f, f); } z.setAttribute('color', new T.Float32BufferAttribute(C, 3)); K.zuil = in_(z, glans({vertexColors: true, side: 0}), NS); }
  { const g = new T.IcosahedronGeometry(1, 2), p = g.attributes.position, C = []; for (let i = 0; i < p.count; i += 3) { const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, f = .45 + .4 * y + (i / 3 % 4 ? 0 : .35); for (let e = 0; e < 3; e++) C.push(f, f, f); } g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); K.bol = new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, fog: false})); K.bol.visible = false; s.S.add(K.bol); }
  K.li = Array.from({length: 5}, () => { const q = s.b.gloed(0xffffff, 3); q.visible = false; s.S.add(q); return q; }); d.P = {nu: null, K, soort: kies(s, d.had)};
}
// elk beeld opnieuw vullen: wis, dan zet(...), dan klaar
const LIJST = ['ring', 'schijf', 'vlak', 'zuil']; function wis(K) { for (const k of LIJST) K[k].count = 0; for (const q of K.li) q.visible = false; K.bol.visible = false; }
function zet(K, k, x, y, z, a, b, c, kl, f = 1, ry = 0, rx = 0) { const q = K[k], i = q.count; if (i >= q.instanceMatrix.count) return; K.o.position.set(x, y, z); K.o.rotation.set(rx, ry, 0, 'YXZ'); K.o.scale.set(a, b, c); K.o.updateMatrix(); q.setMatrixAt(i, K.o.matrix); q.setColorAt(i, K.c.set(kl).multiplyScalar(f)); q.count = i + 1; }
function klaar(K) { for (const k of LIJST) { const q = K[k]; q.visible = q.count > 0; if (q.count) q.instanceMatrix.needsUpdate = q.instanceColor.needsUpdate = true; } }
const licht = (K, i, x, y, z, kl, m = 3) => { const q = K.li[i]; q.visible = true; q.position.set(x, y, z); q.material.color.set(kl); q.scale.set(m, m, 1); };
// een merk op de grond, met een zuil die je van ver ziet
const merk = (s, K, x, z, r, kl, f, hoog = 0) => { const y = s.H(x, z); zet(K, 'schijf', x, y + .16, z, r, 1, r, kl, f); if (hoog && hypot(x - s.x, z - s.z) > 6) zet(K, 'zuil', x, y, z, .16, hoog, .16, kl, .5); };
const pan = (s, x, z) => -sin(atan2(x - s.x, z - s.z) - s.yaw) * .85, klok = (s, n, v = .5, x = s.x, z = s.z) => Klank.opzij(pan(s, x, z), () => Klank.speel('klok', {p: Math.round(294 * 2 ** ([0, 2, 4, 7, 9, 12, 14][n % 7] / 12)), v})), tril = (...a) => navigator.vibrate?.(a);

// ---------------------------------------------------------------- de zes proeven. begin(s, o, p) zet klaar, tik geeft true als het gelukt is. o.f: hoe ver je bent, 0 tot 1. o.doel: waar je heen moet
const PROEF = {
  // een licht dat telkens wegschiet als je er bijna bent
  jacht: {
    begin(s, o, p) { o.l = pad(s, p, 5, 5, 13, 1.5); o.i = 0; o.x = p.fx; o.z = p.fz; o.h = 3; },
    tik(s, o, dt, n, K) {
      const q = o.l[o.i], a = hypot(q[0] - o.x, q[1] - o.z), v = min(a, 13 * dt); if (a > .05) { o.x += (q[0] - o.x) / a * v; o.z += (q[1] - o.z) / a * v; } const ver = hypot(s.x - o.x, s.z - o.z); o.h = (o.h ?? 1.5) + ((a > 1 ? 2.8 : 1.3) - o.h) * min(1, dt * 4);
      const y = s.H(o.x, o.z) + o.h + .25 * sin(n / 260); licht(K, 0, o.x, y, o.z, o.kl, 4 + .5 * sin(n / 120)); licht(K, 1, o.x, y, o.z, 0xffffff, 1.3); if (a > 1) licht(K, 2, o.x - (q[0] - o.x) / a * 1.1, y, o.z - (q[1] - o.z) / a * 1.1, o.kl, 2.2); merk(s, K, o.x, o.z, 1.3 + .15 * sin(n / 200), o.kl, .55, 26);
      if ((o.kt = (o.kt || 0) - dt) < 0) { o.kt = 1.5; klok(s, o.i, .3, o.x, o.z); } o.doel = [o.x, o.z]; if (a < 1 && ver < 2.3) { o.i++; o.f = o.i / o.l.length; klok(s, o.i + 1, .7); tril(25); Afloop.vonk(s, o.x, o.z, o.kl, 8, 50, 1.6); return o.i >= o.l.length; }
    }},
  // zeven ringen achter elkaar, met een klok. Te laat: terug naar de eerste, en je krijgt iets meer tijd
  ringen: {
    begin(s, o, p) { o.l = pad(s, p, 4, 7, 9.5, .9); o.l2 = pad(s, p, 4, 7, 9.5, .9); o.i = 0; o.t = 0; o.tijd = 4.6; o.mis = 0; },
    tik(s, o, dt, n, K) {
      const N = o.l.length; if (o.i) { o.t -= dt; if (o.t < 0) { o.i = 0; o.f = 0; o.tijd += .8; Klank.mis(); if (++o.mis % 2 === 0) [o.l, o.l2] = [o.l2, o.l]; /* twee keer mis: een ander pad, zodat je nooit vastzit */ } }
      o.l.forEach(([x, z, h], i) => { if (i < o.i) return; const nu = i === o.i, y = s.H(x, z) + 1.55, r = 1.75 + (nu ? .1 * sin(n / 110) : 0); zet(K, 'ring', x, y, z, r, r, nu ? 1.9 : 1, nu ? 0xffffff : o.kl, nu ? 1 : .55, h); if (nu) { zet(K, 'ring', x, y, z, r * .82 * max(.05, o.i ? o.t / o.tijd : 1), r * .82 * max(.05, o.i ? o.t / o.tijd : 1), 1, o.kl, 1, h); merk(s, K, x, z, 1.1, o.kl, .5, 22); } });
      const q = o.l[o.i]; o.doel = q; if (hypot(s.x - q[0], s.z - q[1]) < 1.9) { o.i++; o.t = o.tijd; o.f = o.i / N; klok(s, o.i, .7); tril(20); return o.i >= N; }
    }},
  // vier stenen spelen een wijsje voor, jij loopt het na
  echo: {
    begin(s, o, p) { [o.x, o.z] = veld(s, p, 6); const h = atan2(p.fx - o.x, p.fz - o.z); o.st = [0, 1, 2, 3].map(i => [o.x + sin(h + .785 + i * 1.571) * 3.7, o.z + cos(h + .785 + i * 1.571) * 3.7]); o.n = 3; PROEF.echo.nieuw(o); },
    nieuw(o) { o.w = []; while (o.w.length < o.n) { const k = floor(random() * 4); if (k !== o.w.at(-1)) o.w.push(k); } o.voor = -1; o.t = 1; o.i = 0; },
    tik(s, o, dt, n, K) {
      const bij = hypot(s.x - o.x, s.z - o.z) < 10; o.doel = [o.x, o.z]; o.aan ??= [0, 0, 0, 0]; const KLR = [0xff8a5a, 0xffe07a, 0x7affb0, 0x8ab4ff];
      // pas als jij er bent speelt hij voor. Daarna is het jouw beurt
      if (o.voor < o.w.length && bij && (o.t -= dt) < 0) { o.voor++; o.t = .62; if (o.voor < o.w.length) { const k = o.w[o.voor]; o.aan[k] = 1; klok(s, k * 2 % 7, .8, ...o.st[k]); } }
      const op = o.st.findIndex(q => hypot(s.x - q[0], s.z - q[1]) < 1.35); if (op !== o.op) { o.op = op; if (op >= 0 && o.voor >= o.w.length) { o.aan[op] = 1; if (op === o.w[o.i]) { klok(s, op * 2 % 7, .9); tril(20); o.i++; o.f = ((o.n - 3) * 3 + o.i) / 7; if (o.i >= o.w.length) { if (o.n > 3) return true; o.n = 4; PROEF.echo.nieuw(o); o.t = 1.3; } } else { Klank.mis(); o.voor = -1; o.i = 0; o.t = 1.2; } } }
      o.st.forEach(([x, z], k) => { o.aan[k] = max(0, o.aan[k] - dt * 1.7); const y = s.H(x, z), f = .35 + 1.1 * o.aan[k]; zet(K, 'schijf', x, y + .16, z, 1.5, 1, 1.5, KLR[k], f); zet(K, 'vlak', x, y + .14, z, 1.5, 1, 1.5, KLR[k], .08 + .6 * o.aan[k]); zet(K, 'zuil', x, y, z, .9, 1.2 + 4 * o.aan[k], .9, KLR[k], .12 + .4 * o.aan[k]); }); if (!bij) merk(s, K, o.x, o.z, 1, o.kl, .6, 26);
    }},
  // een wervel die je optilt: bovenin draaien vijf lichten om je heen, en daar stuur je naartoe
  hoos: {
    begin(s, o, p) { [o.x0, o.z0] = veld(s, p, 7); o.a = random() * 6; o.b = [7, 7.5, 7.2, 7.7, 7.1].map((h, i) => ({h, a: i * 1.257})); },
    tik(s, o, dt, n, K) {
      o.a += dt * .22; const x = o.x = o.x0 + sin(o.a) * 2.6, z = o.z = o.z0 + cos(o.a) * 2.6, y = s.H(x, z), d = hypot(s.x - x, s.z - z), gr = s.H(s.x, s.z), op = s.y - gr; o.doel = [x, z]; 
      for (let i = 0; i < 9; i++) { const u = (i / 9 + n / 5200) % 1, r = .8 + u * 1.9, w = .25 * sin(n / 300 + i * 2); zet(K, 'ring', x + w, y + .2 + u * 7.6, z + w, r, r, .8, o.kl, .55 * sin(u * PI), n / 400 + i, PI / 2 + .12 * sin(n / 250 + i)); } merk(s, K, x, z, 2.4, o.kl, .6, 30);
      // erin: omhoog, en zacht naar het midden
      if (d < (o.was ? 3.4 : 2.6) && !s.rijdt) { if (s.op && !o.was) { Klank.let?.(); tril(30, 30, 30); } o.was = s.dr.P.val = 1; s.op = false; s.sp = false; s.hop = false; if (op < 7.2) s.vy = min(4.6, max(s.vy || 0, 0) + 15 * dt); const tr = dt * (d > 2.2 ? 2.2 : .5); s.x += (x - s.x) * tr; s.z += (z - s.z) * tr; } else o.was = 0;
      let nog = 0; if (o.was) { /* welk licht het dichtst bij is: voor de testbot */ const ver = b => hypot(s.x - x - sin(b.a) * 2.5, s.z - z - cos(b.a) * 2.5), q = o.b.filter(b => !b.weg).sort((a, c) => ver(a) - ver(c))[0]; if (q) o.stuur = [x + sin(q.a) * 2.5, z + cos(q.a) * 2.5]; } o.b.forEach((b, i) => { if (b.weg) return; b.a += dt * .8; const bx = x + sin(b.a) * 2.5, bz = z + cos(b.a) * 2.5; licht(K, i, bx, y + b.h, bz, i ? o.kl : 0xffffff, 2.4); if (hypot(s.x - bx, s.z - bz) < 1.9 && Math.abs(s.y + 1 - y - b.h) < 1.8) { b.weg = 1; klok(s, i * 2 + 1, .8); tril(25); } else nog++; }); o.f = 1 - nog / 5; return !nog;
    }},
  // een lichte steen: loop ertegenaan en hij rolt
  bal: {
    begin(s, o, p) { const [x, z] = veld(s, p, 8); let b = null, bs = 1e9; for (let i = 0; i < 30; i++) { const a = random() * 6.28, q = [x + sin(a) * 13, z + cos(a) * 13], f = goed(s, ...q, 2.4) + weg(s, [x, z], q) + random() * 2; if (f < bs) { bs = f; b = q; } } o.b0 = [x, z]; o.g = b; PROEF.bal.terug(o); o.q = new T.Quaternion; o.as = new T.Vector3; },
    terug(o) { [o.x, o.z] = o.b0; o.vx = o.vz = 0; },
    tik(s, o, dt, n, K) {
      const R = .95, [gx, gz] = o.g, dx = o.x - s.x, dz = o.z - s.z, d = hypot(dx, dz) || 1; if (d < R + .5 && s.y - s.H(s.x, s.z) < 1.8) { const v = hypot(s.wx || 0, s.wz || 0), k = 1.5 + v * 1.25; if (hypot(o.vx, o.vz) < k * .9) { o.vx = dx / d * k; o.vz = dz / d * k; if ((o.kt || 0) < n) { o.kt = n + 260; klok(s, 0, .5); tril(18); } } o.x = s.x + dx / d * (R + .5); o.z = s.z + dz / d * (R + .5); }
      const a = hypot(gx - o.x, gz - o.z), v0 = hypot(o.vx, o.vz); /* de cirkel trekt een beetje, zodat net ernaast ook telt */ if (a < 4.5) { o.vx += (gx - o.x) / a * 5 * dt; o.vz += (gz - o.z) / a * 5 * dt; } const sx = s.H(o.x + .5, o.z) - s.H(o.x - .5, o.z), sz = s.H(o.x, o.z + .5) - s.H(o.x, o.z - .5); if (v0 > .3) { o.vx -= sx * 1.3 * dt; o.vz -= sz * 1.3 * dt; } const w = Math.exp(-dt * (v0 < .5 ? 3 : .75)); o.vx *= w; o.vz *= w;
      const mx = o.vx * dt, mz = o.vz * dt, m = hypot(mx, mz); o.x += mx; o.z += mz; for (const b of s.blok) { const e = o.x - b[0], c = o.z - b[1], l = hypot(e, c) || 1, r = b[2] + R * .8; if (l < r) { o.x = b[0] + e / l * r; o.z = b[1] + c / l * r; const q = o.vx * e / l + o.vz * c / l; if (q < 0) { o.vx -= 1.7 * q * e / l; o.vz -= 1.7 * q * c / l; } } }
      if (m > 1e-5) { o.as.set(mz / m, 0, -mx / m); K.bol.quaternion.premultiply(o.q.setFromAxisAngle(o.as, m / R)); } const y = s.H(o.x, o.z); K.bol.visible = true; K.bol.scale.setScalar(R); K.bol.position.set(o.x, y + R * .95, o.z); K.bol.material.color.set(o.kl); licht(K, 0, o.x, y + R, o.z, o.kl, 4.4); merk(s, K, o.x, o.z, 1.25, 0xffffff, .3);
      merk(s, K, gx, gz, 2.5 + .12 * sin(n / 200), o.kl, 1, 26); zet(K, 'vlak', gx, s.H(gx, gz) + .14, gz, 2.5, 1, 2.5, o.kl, .16); o.doel = d > 6 ? [o.x, o.z] : o.g; o.f = max(0, min(.95, 1 - a / 13)); if (a < 1.7) { Afloop.golf(s, gx, gz, o.kl, 18, 1.6); return true; }
      if (hypot(o.x - o.b0[0], o.z - o.b0[1]) > 32 || hypot(o.x, o.z) > s.rand - 8) PROEF.bal.terug(o);
    }},
  // vallende lichten: sta op tijd op de cirkel
  regen: {
    begin(s, o, p) { [o.x0, o.z0] = veld(s, p, 8); o.n = 0; o.l = []; o.t = 0; },
    tik(s, o, dt, n, K) {
      const bij = hypot(s.x - o.x0, s.z - o.z0) < 17; o.doel = o.l[0] ? [o.l[0].x, o.l[0].z] : [o.x0, o.z0]; if (!bij) merk(s, K, o.x0, o.z0, 1.4, o.kl, .7, 28);
      if (bij && o.l.length < 2 && (o.t -= dt) < 0) { let b = null, bs = 1e9; for (let i = 0; i < 14; i++) { const a = random() * 6.28, r = 4.5 + random() * 5, x = s.x + sin(a) * r, z = s.z + cos(a) * r, f = goed(s, x, z, 1.3) + max(0, hypot(x - o.x0, z - o.z0) - 11) * 3 + random(); if (f < bs) { bs = f; b = [x, z, r]; } } const t = 2.1 + b[2] * .24 + (o.mis || 0) * .3; o.l.push({x: b[0], z: b[1], t, t0: t}); o.t = 1.5; klok(s, 5, .35, b[0], b[1]); }
      o.l = o.l.filter((q, i) => { q.t -= dt; const u = max(0, q.t / q.t0), y = s.H(q.x, q.z), in_ = hypot(s.x - q.x, s.z - q.z) < 1.95; licht(K, i, q.x + u * 7, y + .6 + u * 24, q.z + u * 3, i ? o.kl : 0xffffff, 3.2); zet(K, 'schijf', q.x, y + .17, q.z, 1.8, 1, 1.8, in_ ? 0xffffff : o.kl, 1); zet(K, 'schijf', q.x, y + .16, q.z, 1.8 + u * 3.4, 1, 1.8 + u * 3.4, o.kl, .45); zet(K, 'zuil', q.x, y, q.z, .12, 14, .12, o.kl, .5); if (q.t > 0) return true; if (in_) { o.n++; o.f = o.n / 5; klok(s, o.n, .8); tril(30); Afloop.vonk(s, q.x, q.z, o.kl, 10, 60, 1.6); } else { o.mis = min(5, (o.mis || 0) + 1); Klank.dreun(.25); Schaal.stof(s, q.x, q.z, 1.2); } return false; }); return o.n >= 5;
    }}};

// ---------------------------------------------------------------- elke tel, vanuit draad.js. Geeft de ring terug waarvan de proef gelukt is
function start(s, d, p) { const k = d.P.soort[p.i]; d.P.nu = {k, p, kl: Draad.KL[p.i], f: 0, t_: 0}; if (d.P.af?.[p.i]?.k === k) { Object.assign(d.P.nu, d.P.af[p.i]); d.P.af[p.i] = null; } else PROEF[k].begin(s, d.P.nu, p); s.meldw(t_('mp_' + k), 3000); klok(s, 0, .7); klok(s, 2, .4); tril(20, 40, 20); return d.P.nu; }
// de paden zoeken kost te veel rekenwerk voor onderweg (gemeten: tot een halve seconde), dus dat gebeurt achter het laadscherm, als alle stenen staan
function reken(s) { const d = s.dr; if (!d?.P) return; MEMO = new Map; MEMO.V = vakken(s); try { d.P.af = {}; for (const p of d.V) { const k = d.P.soort[p.i], o = {k, p, kl: Draad.KL[p.i], f: 0, t_: 0}; if (d.bits >> p.i & 1) continue; PROEF[k].begin(s, o, p); d.P.af[p.i] = o; } } finally { MEMO = null; } }
function stop(s, d) { const P = d.P, o = P.nu; if (!o) return; o.p.f = 0; P.nu = null; wis(P.K); klaar(P.K); }
function tik(s, d, dt, n, rust) {
  const P = d.P; if (!P) return null; if (P.val) { if (s.op) P.val = 0; else if (s.ov) s.ov.top = s.y; } /* uit de wervel vallen doet geen pijn */ const o = P.nu; if (dt <= 0) return null; if (!o) return null; o.t_ += dt; if (rust) return null; wis(P.K); const af = PROEF[o.k].tik(s, o, dt, n, P.K); klaar(P.K); o.p.f = o.f;
  // te ver weggelopen: dan is hij weer stil, en begin je opnieuw bij de ring
  const ver = min(hypot(s.x - o.doel[0], s.z - o.doel[1]), hypot(s.x - o.p.fx, s.z - o.p.fz)); o.weg = ver > 46 ? (o.weg || 0) + dt : 0; if (af) { const p = o.p; stop(s, d); return p; } if (o.weg > 3) stop(s, d); return null;
}

// ---------------------------------------------------------------- wat er achter de poort ligt: twaalf kleine modellen, elk één tekening
const W = 0xe8e4da, G = 0xc9a24a, D = 0x2c3034, B = 0x24365e, O = 0xc0683a;
function model(T_, i) {
  T = T_; const S = Bundel.stapel(T), g = new T.Group, d = (x, y, z, k, p, r) => S.bij(new T.BoxGeometry(x, y, z), k, [.55, .25, 0], {p, r}), c = (a, b, h, k, p, r, n = 14) => S.bij(new T.CylinderGeometry(a, b, h, n), k, [.5, .35, 0], {p, r}), bol = (r, k, p, s = [1, 1, 1]) => S.bij(new T.SphereGeometry(r, 16, 10), k, [.5, .3, 0], {p, s}), poot = (n, r, h) => { for (let j = 0; j < n; j++) { const a = j / n * 2 * PI; c(.025, .035, h, D, [sin(a) * r, h / 2 - .05, cos(a) * r], [cos(a) * .35, 0, -sin(a) * .35], 6); c(.09, .1, .04, D, [sin(a) * (r + .1), .02, cos(a) * (r + .1)], [0, 0, 0], 8); } };
  const wagen = (b, l, h, m) => { d(b, .16, l, W, [0, h, 0]); for (const x of [-1, 1]) for (const z of [-.42, 0, .42]) c(m, m, .1, D, [x * (b / 2 + .1), m, z * l], [0, 0, PI / 2]); }, schotel = (r, p, x) => S.bij(new T.SphereGeometry(r, 16, 6, 0, 2 * PI, 0, 1), W, [.5, .2, 0], {p, r: [x, 0, 0]}), paneel = (b, l, p, r) => { d(b, .03, l, B, p, r); };
  [() => { bol(.3, W, [0, .34, 0], [1, .8, 1]); for (let j = 0; j < 4; j++) { const a = j * 1.571 + .6; c(.34, .3, .04, O, [sin(a) * .45, .1, cos(a) * .45], [cos(a) * .5, 0, -sin(a) * .5]); } for (const x of [-.12, .12]) c(.012, .012, .6, D, [x, .8, 0], [0, 0, -x * 2], 5); },
   () => { wagen(.42, .62, .24, .1); paneel(.5, .6, [0, .35, 0]); d(.1, .1, .1, G, [.12, .24, .32]); c(.01, .01, .4, D, [-.18, .55, -.2], [0, 0, 0], 5); },
   () => { c(.34, .3, .12, W, [0, .08, 0]); c(.28, .28, .04, B, [0, .16, 0]); for (const a of [.3, 1.5, 2.7]) c(.27, .27, .03, B, [sin(a) * .58, .1, cos(a) * .58]); c(.32, .32, .05, G, [-.45, .3, -.3], [.3, 0, 1]); },
   () => { c(.42, .42, .28, D, [0, .42, 0], [0, 0, PI / 2], 20); c(.3, .3, .3, 0x6d7074, [0, .42, 0], [0, 0, PI / 2], 20); for (let j = 0; j < 12; j++) { const a = j / 12 * 2 * PI; d(.3, .04, .07, 0x55585c, [0, .42 + cos(a) * .42, sin(a) * .42], [a, 0, 0]); } c(.05, .05, .6, W, [.3, .5, .1], [0, 0, 1.1], 8); },
   () => { c(.42, .42, .22, W, [0, .5, 0], [0, 0, 0], 6); poot(3, .42, .5); schotel(.3, [0, 1.15, -.05], .9); c(.03, .03, .45, D, [.05, .8, 0], [0, 0, 0], 6); c(.07, .07, .3, W, [-.22, .75, .15]); c(.07, .07, .3, W, [.24, .75, .15]); },
   () => { c(.3, .3, .16, W, [0, .42, 0], [0, 0, 0], 8); poot(3, .32, .42); for (const x of [-1, 1]) c(.36, .36, .03, B, [x * .66, .48, 0], [0, 0, 0], 10); d(.05, .05, .6, W, [.1, .58, .35], [-.5, 0, 0]); d(.14, .1, .1, D, [.1, .42, .62]); },
   () => { c(.34, .26, .2, W, [0, .4, 0], [0, 0, 0], 6); poot(3, .32, .4); paneel(.5, .36, [-.52, .55, 0], [0, 0, .5]); paneel(.5, .36, [.52, .55, 0], [0, 0, -.5]); bol(.13, G, [.1, .2, .18]); bol(.13, G, [-.14, .2, -.1]); },
   () => { S.bij(new T.ConeGeometry(.52, .34, 20, 1, true), O, [.8, .1, 0], {p: [0, .24, 0], r: [.5, 0, .25]}); bol(.26, D, [.02, .3, .03], [1, .7, 1]); for (let j = 0; j < 5; j++) d(.12, .05, .16, D, [sin(j * 1.3) * .62, .03, cos(j * 1.3) * .62], [.3 * j, j, .2]); },
   () => { d(.5, .2, .4, W, [0, .42, 0]); poot(3, .34, .42); for (const x of [-1, 1]) c(.44, .44, .03, B, [x * .78, .52, 0], [0, 0, 0], 10); bol(.17, W, [.1, .1, .62], [1, .7, 1]); S.bij(new T.TorusGeometry(.2, .02, 5, 18), G, [.4, .7, 0], {p: [.1, .08, .62], r: [PI / 2, 0, 0]}); },
   () => { wagen(.5, .7, .3, .12); for (const x of [-1, 1]) { paneel(.34, .34, [x * .42, .45, .16], [0, x * .3, 0]); paneel(.34, .34, [x * .42, .45, -.2], [0, -x * .3, 0]); } c(.03, .04, .5, W, [0, .62, .28], [0, 0, 0], 8); d(.26, .1, .1, W, [0, .9, .28]); },
   () => { wagen(.52, .78, .34, .14); S.bij(new T.CylinderGeometry(.62, .62, .03, 3), B, [.4, .3, 0], {p: [0, .46, -.08], r: [0, PI, 0], s: [1, 1, .8]}); c(.035, .045, .55, W, [0, .74, .3], [0, 0, 0], 8); d(.34, .1, .1, W, [0, 1.04, .3]); schotel(.13, [.22, .62, -.2], .6); },
   () => { d(.24, .22, .22, W, [0, .42, 0]); for (let j = 0; j < 4; j++) { const a = j * 1.571 + .785; c(.012, .016, .62, D, [sin(a) * .26, .22, cos(a) * .26], [cos(a) * .75, 0, -sin(a) * .75], 5); } c(.02, .02, .5, D, [0, .72, 0], [0, 0, 0], 6); d(1.3, .015, .09, D, [0, .72, 0], [0, .5, .03]); d(.9, .015, .09, D, [-.2, .84, 0], [0, 2, -.03]); paneel(.24, .18, [0, .98, 0]); }][i]();
  const m = S.klaar(); g.add(m); g.q = m; return g;
}
// het verhaal erbij, ook straks op het planscherm
const verhaal = i => `${t_('mvt_' + L[i][0])}<br><small>${t_('mvEcht')}</small>`;
function pak(s, i) { s.marsvondst = i; Veld.kaart(naam(i), verhaal(i), [[t_('kmVerder'), () => 0]]); }
// levend thuis: hij is van jou
function thuis(s) { const i = s.marsvondst; if (i == null) return; Smid.s.drd.n = max(aantal(), i + 1); }
// op het planscherm: wat je hebt, wat er nu achter de poort ligt en wat de volgende stap je geeft
function lijst() {
  const n = aantal(); return `<h4>${t_('mvKop')}</h4><div class="mvl" role="img" aria-label="${t_('mvTel', {n, m: M})}">${L.map((q, i) => `<i class="${i < n ? 'ja' : i === n ? 'nu' : ''}"></i>`).join('')}</div><p class="mvt">${t_('mvTel', {n, m: M})}</p><div class="pun_">${n < M ? `<div><b>${t_('mvNog')}</b><small>${t_('mvh_' + L[n][0])}</small></div>` : `<div class="ok"><b>${t_('mvAlles', {m: M})}</b></div>`}${[4, 8, 12].filter(k => n >= k || k === [4, 8, 12].find(q => n < q)).map(k => `<div class="${n >= k ? 'ok' : ''}"><b>${n >= k ? '✓ ' : ''}${t_('mvG' + k)}</b></div>`).join('')}</div>${n ? `<details class="mvd"><summary>${t_('mvLees')}</summary>${L.slice(0, n).map((q, i) => `<p><b>${naam(i)}</b> ${t_('mvt_' + q[0])}</p>`).join('')}</details>` : ''}`;
}
const hint = () => { const n = aantal(); return n < M ? t_('mvh_' + L[n][0]) : ''; };
return {hint, reken, SOORT, M, kies, aantal, naam, gave, begin, start, stop, tik, model, pak, thuis, verhaal, lijst, zetT: q => { T = q; }, dwing: null};
})();
