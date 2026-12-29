// Overleven: de omgeving is de vijand. Eén samenhangend systeem voor energie, lichaamswarmte, straling, pakschade en noodsituaties.
// Hoe het in elkaar grijpt:
//   kou en hitte -> je pak verwarmt of koelt -> dat kost energie -> lukt dat niet meer, dan verandert je lichaamstemperatuur -> je conditie zakt
//   schade -> lek -> zuurstof loopt weg          straling -> apparatuur hapert -> bij te veel zakt je conditie
// Je gaat dood aan twee dingen: zuurstof op, of conditie op. Al het andere werkt daarop door en is onderweg op te lossen.
// veld.js maakt s.ov aan met begin(), roept elke tel tik() aan en vraagt adem() hoeveel zuurstof je gebruikt.
const Overleven = (() => {
const $ = i => document.getElementById(i), {sin, cos, PI, min, max, hypot, atan2, random, floor, round, abs, exp} = Math, t_ = BT.t; let T = null;
const naar = (a, b, dt, tau) => a + (b - a) * (1 - exp(-dt / tau)), klem = (x, a = 0, b = 1) => max(a, min(b, x));

// ---------------------------------------------------------------- risicoprofiel per wereld
// str = straling per tel zonder bescherming, tast = hoe snel druk of lucht je pak aantast, weer = [soort, gemiddeld om de zoveel tellen],
// grond = gevaarlijke ondergrond (zie GROND), n = hoeveel plekken, zon = hoe goed zonnepanelen werken, gif = lekken zijn hier ook giftig,
// avond = zoveel graden kouder wordt het terwijl je er bent, dosis = de echte straling per dag (sievert), set = welk pak hier het meest helpt
const PROFIEL = {
  Moon:      {str: .0005, weer: ['zon', 300], grond: 'mul', n: 4, zon: 1, dosis: '0,0014'},
  Mercury:   {str: .0012, weer: ['zon', 210], grond: 'mul', n: 3, zon: 2, set: 'hitte'},
  Venus:     {str: 0, tast: .0021, grond: 'gloed', n: 6, zon: 0, set: 'hitte'},
  Mars:      {str: .0003, weer: ['stof', 115], avond: 23, grond: 'mul', n: 7, zon: .5, dosis: '0,0007', set: 'licht'},
  Io:        {str: .0046, tast: .0004, grond: 'zwavel', n: 9, zon: 0, dosis: '36', set: 'lood'},
  Europa:    {str: .0027, grond: 'ijs', n: 9, zon: 0, dosis: '5,4', set: 'lood'},
  Ganymede:  {str: .0012, weer: ['zon', 230], grond: 'ijs', n: 6, zon: 0, dosis: '0,08', set: 'vorst'},
  Callisto:  {str: .0002, grond: 'ijs', n: 7, zon: 0, dosis: '0,0001', set: 'vorst'},
  Titan:     {str: 0, weer: ['stof', 210], grond: 'slik', n: 8, zon: 0, set: 'vorst'},
  enceladus: {str: .0006, grond: 'ijs', n: 9, zon: 0, set: 'vorst'},
  ceres:     {str: .0007, stat: .0034, weer: ['zon', 260], grond: 'pekel', n: 8, zon: .3, set: 'licht'},
  Pluto:     {str: .0002, grond: 'stikstof', n: 11, zon: 0, set: 'vorst'},
  puin:      {str: .0010, stat: .0030, weer: ['zon', 240], grond: 'scherf', n: 5, zon: .6, set: 'lood'},
  ijs:       {str: .0008, grond: 'ijs', n: 6, zon: 0, set: 'vorst'},
  ster:      {str: .0008, tast: .0030, grond: 'sporen', n: 10, zon: .4, gif: 1, set: 'licht'},
  rood:      {str: .0010, tast: .0012, heet: 165, grond: 'sporen', n: 10, zon: .4, gif: 1, set: 'hitte'},
  blauw:     {str: .0062, tast: .0014, grond: 'sporen', n: 9, zon: 1, gif: 1, set: 'lood'},
  rest:      {str: .0040, tast: .0010, weer: ['zon', 200], grond: 'scherf', n: 8, zon: 0, set: 'lood'}};
const profiel = p => PROFIEL[p.wereld] || PROFIEL[p.bron] || PROFIEL[p.k] || (p.alarm ? PROFIEL.rest : PROFIEL.puin);

// Metingen.van, met de temperatuur die past bij wat er leeft als jagersoort.js die kent: een getal, of [zon, schaduw]
const leeft = p => { const q = typeof Soorten !== 'undefined' && Soorten.temp?.(p); return Number.isFinite(q) ? [q, q] : Array.isArray(q) && Number.isFinite(q[0]) ? [q[0], q[1] ?? q[0]] : null; };
const meet = p => { const m = Metingen.van(p), q = leeft(p); return q ? [q[0] - (profiel(p).heet || 0), q[1] - (profiel(p).heet || 0), ...m.slice(2)] : m; };

// ---------------------------------------------------------------- wat je pak aankan
const set = () => Uitrusting.set(), L = k => Smid.lvl(k);
const kan = {
  warm: (l = L('warm')) => (.34 + .15 * l + (Eigen.heeft('koeling') ? .1 : 0) + (set() === 'vorst' ? .22 : set() === 'hitte' ? -.08 : 0)) / Doelen.factor(),
  koel: (l = L('koel')) => (.34 + .15 * l + (Eigen.heeft('koeling') ? .1 : 0) + (set() === 'hitte' ? .22 : set() === 'vorst' ? -.08 : 0)) / Doelen.factor(),
  straal: () => Doelen.factor() * (1 - .15 * L('straling')) * (set() === 'lood' ? .55 : 1),
  pantser: () => Doelen.factor() * (Eigen.heeft('reserve') ? .67 : 1) * (1 - .13 * L('pantser')) * (set() === 'licht' ? 1.2 : 1),
  accu: () => 1 + .25 * L('energie')};
// hoeveel verwarming of koeling de buitentemperatuur vraagt. Dikke lucht voert warmte sneller af en aan.
const kou = (t, rho = 0) => min(1.4, max(0, -40 - t) / 190 * (rho > 2 ? 1.05 : 1)), hitte = (t, rho = 0) => min(1.5, max(0, t - 45) / 400 * (rho > 20 ? 1.15 : 1));
// onder de grond is er geen wind, geen zon en geen open hemel om warmte aan kwijt te raken: ook een gewoon pak houdt het daar vol, zolang het stroom heeft
const GROT = .22;
const rust = .0008, stook_ = () => .0034 * (Nest.meester('hart') ? .5 : 1), tast_ = P => (P.tast || 0) * (Bezig.heeft('hoos') ? .67 : 1), vlam = () => kan.straal() * (Bezig.heeft('vlamvang') ? .5 : 1); // energie per tel: gewoon verbruik, en voor volle verwarming of koeling
// kou en hitte winnen het niet meer van de spanning: overal ruim half zo snel, behalve op de twee plekken die daar juist om draaien
const TRAAG = P => P === PROFIEL.Venus ? 1 : P === PROFIEL.Pluto ? .36 : P === PROFIEL.Titan || P === PROFIEL.enceladus ? .15 : P === PROFIEL.Mercury ? .36 : .2;
// De eerste vijf tochten bouwen straling en vallende brokken langzamer op, loopt je zuurstof trager weg door een lek, en noodtape dicht een lek helemaal. Daarna is de wereld zoals hij is (B4).
// 1 tot en met je derde tocht, dan in twee stappen naar 0. In de zwaarste stand meteen 0. Het planscherm rekent hier niet mee: dat zegt wat je pak kan
const MILD = {straal: .4, brok: .55, pauze: .9, lek: .35}, nieuw = () => Doelen.zwaar() ? 0 : klem((6 - (+Smid.s.vl || 0)) / 3);
// je thermostaat: heb je het al te warm, dan doet de kou buiten het werk en staat je verwarming uit. Omgekeerd net zo met koelen
const stookt = (ti, w, c) => (ti > 22 ? 0 : w) + (ti < 20 ? 0 : c);
const KOUD = 10, WARM = 32, TEKOUD = 6, TEWARM = 36;

// ---------------------------------------------------------------- begin van een landing
function begin(s, T_) {
  T = T_; const P = profiel(s.p), v = Uitrusting.mee(); s.temp ??= (leeft(s.p) || Metingen.van(s.p))[0]; /* meteen goed, ook achter de landingskaart */
  s.ov = {P, e: 1, cap: kan.accu(), ti: 21, dosis: 0, heel: Uitrusting.heel(), lek: 0, tape: 0, cond: 1, v, zone: null, zones: [], weer: P.weer && (Smid.s.vl || 0) > 1 ? P.weer[1] * (.3 + random() * .4) : 1e9,
    chips: '', adem: 1, o2v: 0, waar: {}, kennis: 0, schade: 0, drone: 0, nieuw: nieuw(), terug: 0, leeft: leeft(s.p), top: null, oorzaak: ''};
  if (s.tocht === 'blij') return s.ov; grond(s); if (Uitrusting.heeft('kijker')) for (const q of s.ov.zones) if (hypot(q.x, q.z) < 70) q.zicht = true; Uitrusting.graf(s, T); return s.ov;
}

// ---------------------------------------------------------------- gevaarlijke grond: altijd te zien, en met een scan benoemd
// traag = loopsnelheid, barst = na zoveel tellen breekt het door (zacht lopen helpt), k = kleuren
const GROND = {
  mul:      {traag: .55, k: ['#00000088', '#ffffff66', '#000000b0'], teken: 'rimpel'},
  ijs:      {barst: 2.6, kou: 4, pijn: .24, k: ['#06283acc', '#0a3a55b0', '#dff6ffcc'], teken: 'barst'},
  zwavel:   {barst: 2.3, kou: -9, pijn: .28, k: ['#5a2a00c0', '#a35a08b0', '#ff7a1ad0'], teken: 'barst'},
  gloed:    {warm: 190, slijt: .014, k: ['#ff5a14c0', '#7a1c04c0', '#ffc46ad0'], teken: 'barst'},
  slik:     {traag: .5, kou_: .26, k: ['#0a0603d8', '#160c05c8', '#c98a4a40'], teken: 'glans'},
  pekel:    {traag: .62, stroom: .011, k: ['#1c2a30d0', '#2c4048b0', '#ffffffa0'], teken: 'glans'},
  stikstof: {traag: .72, kou_: .6, k: ['#dcefffd8', '#eef8ffc8', '#7fb4d0e0'], teken: 'glans'},
  scherf:   {slijt: .02, k: ['#00000090', '#00000070', '#e8eef2e0'], teken: 'punt'},
  sporen:   {slijt: .024, k: ['#3a5a0a80', '#6a8a1a70', '#d8f07090'], teken: 'punt', wolk: 1}};
const tex = {};
function plaat(soort) { // een ronde vlek met eigen tekening, zachte rand
  return tex[soort] ??= (() => { const q = GROND[soort], N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); let z = 7 + soort.length * 31; const r = () => (z = z * 16807 % 2147483647) / 2147483647;
    const g = x.createRadialGradient(N / 2, N / 2, 6, N / 2, N / 2, N / 2); g.addColorStop(0, q.k[0]); g.addColorStop(.72, q.k[1]); g.addColorStop(1, '#00000000'); x.fillStyle = g; x.fillRect(0, 0, N, N); x.strokeStyle = x.fillStyle = q.k[2]; x.lineCap = 'round';
    if (q.teken === 'barst') for (let i = 0; i < 15; i++) { let a = i / 15 * 2 * PI + r() * .4, px = N / 2, py = N / 2; x.lineWidth = 3.4; for (let k = 0; k < 8; k++) { a += (r() - .5) * .9; const l = 9 + r() * 8, nx = px + cos(a) * l, ny = py + sin(a) * l; if (hypot(nx - N / 2, ny - N / 2) > 112) break; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); if (r() < .5) { x.lineWidth = 1.2; x.beginPath(); x.moveTo(nx, ny); x.lineTo(nx + (r() - .5) * 34, ny + (r() - .5) * 34); x.stroke(); } x.lineWidth = max(1, 3.2 - k * .34); px = nx; py = ny; } }
    if (q.teken === 'rimpel') for (let i = 0; i < 17; i++) { x.lineWidth = 2.5; x.strokeStyle = i % 2 ? q.k[1] : q.k[2]; x.beginPath(); const y0 = 20 + i * 13.5, w = Math.sqrt(max(0, 112 ** 2 - (y0 - N / 2) ** 2)); for (let u = -1; u <= 1.01; u += .1) x.lineTo(N / 2 + u * w, y0 + sin(u * 6 + i) * 4); x.stroke(); }
    if (q.teken === 'glans') for (let i = 0; i < 26; i++) { const a = r() * 6.3, d = r() ** .6 * 96, w = 5 + r() * 18; x.globalAlpha = .25 + r() * .6; x.beginPath(); x.ellipse(N / 2 + cos(a) * d, N / 2 + sin(a) * d, w, w * .28, .3, 0, 7); x.fill(); }
    if (q.teken === 'punt') for (let i = 0; i < 190; i++) { const a = r() * 6.3, d = r() ** .6 * 112, w = 1 + r() * 3.4; x.beginPath(); x.moveTo(N / 2 + cos(a) * d, N / 2 + sin(a) * d - w * 1.6); x.lineTo(N / 2 + cos(a) * d + w, N / 2 + sin(a) * d + w); x.lineTo(N / 2 + cos(a) * d - w, N / 2 + sin(a) * d + w); x.fill(); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })(); }
function vlek(s, x, z, r, m) { const nr = 7, na = 30, p = [], uv = [], ix = []; for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) { const a = j / na * 2 * PI, d = i / nr * r, X = x + cos(a) * d, Z = z + sin(a) * d; p.push(X, s.H(X, Z) + .09, Z); uv.push(.5 + cos(a) * i / nr * .5, .5 + sin(a) * i / nr * .5); } for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const q = i * (na + 1) + j; ix.push(q, q + 1, q + na + 1, q + 1, q + na + 2, q + na + 1); } const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const q = new T.Mesh(g, m); q.receiveShadow = true; q.renderOrder = 1; s.S.add(q); return q; }
function grond(s) {
  const o = s.ov, k = o.P.grond, q = GROND[k]; if (!q || s.p.k === 'puin' && k !== 'scherf') return;
  const gl = k === 'gloed', m = new (gl ? T.MeshBasicMaterial : T.MeshStandardMaterial)({map: plaat(k), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, side: 2, ...(gl ? {} : {roughness: ['ijs', 'slik', 'pekel', 'stikstof'].includes(k) ? .16 : .9})});
  const R = s.p.wereld === 'Venus' ? 62 : s.rand * .86, n = round(o.P.n * (s.M > 2 ? 1.5 : s.M > 1 ? 1.2 : 1));
  for (let i = 0; i < n; i++) { let best = null, bs = 1e9; for (let u = 0; u < 26; u++) { const d = 20 + (R - 20) * ((i + random()) / n), a = random() * 2 * PI, x = cos(a) * d, z = sin(a) * d, r = 4.2 + random() * 4.2; let f = 0; for (let j = 0; j < 6; j++) f += abs(s.H(x + cos(j * 1.05) * r, z + sin(j * 1.05) * r) - s.H(x, z)); for (const b of s.blok) if (b[2] > .8 && hypot(b[0] - x, b[1] - z) < r + b[2]) f += 5; for (const b of s.dk) if (b.s !== 'stof' && hypot(b.x - x, b.z - z) < r + 7) f += 40; for (const b of o.zones) if (hypot(b.x - x, b.z - z) < r + b.r + 3) f += 30; if (s.decor.meer && hypot(s.decor.meer[0] - x, s.decor.meer[1] - z) < s.decor.meer[2] + r) f += 99; if (f < bs) { bs = f; best = {x, z, r}; } }
    if (bs > 30) continue; best.g = vlek(s, best.x, best.z, best.r, m); best.t = 0; o.zones.push(best);
    // op een op de drie plekken ligt er iets goeds in: het risico is een keuze
    if (i % 3 === 1) { const id = Mineralen.zeldzaam(s.p); s.erts(id, 4 + floor(random() * 3), best.x + (random() - .5) * best.r * .5, best.z + (random() - .5) * best.r * .5, {groot: 1.15}); }
    if (q.teken === 'punt' && !q.wolk) { const I_ = new T.InstancedMesh(new T.ConeGeometry(.09, .8, 4), new T.MeshStandardMaterial({color: 0xc4ccd2, metalness: .7, roughness: .25, flatShading: true}), 34), O = new T.Object3D; for (let j = 0; j < 34; j++) { const a = random() * 6.28, d = random() ** .6 * best.r * .85, X = best.x + cos(a) * d, Z = best.z + sin(a) * d; O.position.set(X, s.H(X, Z) + .2, Z); O.rotation.set((random() - .5) * 1.3, random() * 6, (random() - .5) * 1.3); O.scale.setScalar(.6 + random() * .9); O.updateMatrix(); I_.setMatrixAt(j, O.matrix); } I_.castShadow = true; s.S.add(I_); }
    if (q.wolk) { const n_ = 40, a = new Float32Array(n_ * 3); for (let j = 0; j < n_; j++) a.set([(random() - .5) * best.r * 1.6, random() * 2.6, (random() - .5) * best.r * 1.6], j * 3); const G = new T.BufferGeometry; G.setAttribute('position', new T.BufferAttribute(a, 3)); const pt = new T.Points(G, new T.PointsMaterial({size: .13, color: 0xd8f070, transparent: true, opacity: .8, depthWrite: false, blending: T.AdditiveBlending})); pt.position.set(best.x, s.H(best.x, best.z) + .2, best.z); s.S.add(pt); best.pt = pt; } }
}
function opGrond(s, dt, n, sn) {
  const o = s.ov, k = o.P.grond, q = GROND[k]; let z = null; if (!s.tun && q) for (const a of o.zones) { if (a.pt && n % 3 < 1) a.pt.rotation.y += .01; const d = hypot(a.x - s.x, a.z - s.z); if (d < a.r * .86) z = a; else if (a.t > 0 && !a.weg) a.t = max(0, a.t - dt * .5); if (!a.gezegd && !o.gz && !Botsen.bijDier(s) && d < a.r + 7 && (Smid.s.vl || 0) < 12) { a.gezegd = o.gz = 1; s.meldw(t_('g_' + k + '_t'), 4000); } }
  const los = !(s.op || s.hop) || s.W?.aan; o.zone = z; s.rem = 1; if (!z || los) return;
  if (q.traag) s.rem = s.rijdt ? (Uitrusting.heeft('cabine') ? .85 : .5) : Math.pow(q.traag, set() === 'licht' ? .5 : 1);
  if (q.kou_) o.ti -= dt * q.kou_ * (s.rijdt ? .2 : 1); if (q.stroom) o.e = max(0, o.e - dt * q.stroom / o.cap); if (q.slijt && !s.rijdt && (k === 'gloed' || k === 'sporen' || sn > 2)) slijt(s, dt * q.slijt, k === 'gloed' ? 'hitte' : k);
  if (q.barst && !z.weg) { z.t += dt * (s.rijdt ? 4 : sn > 6.6 ? 3.2 : sn > 3.2 ? 1.9 : .16); const f = z.t / q.barst; for (const [i, a] of [.25, .55, .8].entries()) if (f > a && !(z.kr > i)) { z.kr = i + 1; Klank.kraak(.35 + i * .3); navigator.vibrate?.(20 + i * 25); s.beef = .08 + i * .06; if (i === 1 && !o.waar.barst) { o.waar.barst = 1; s.meldw(t_('barstT'), 3200); } }
    if (f >= 1) { z.weg = 1; s.S.remove(z.g); s.rem = .12; o.val = 1.5; if (s.rijdt) vast(s); Klank.kraak(1); Klank.barst(); s.beef = .5; o.ti = q.kou > 0 ? min(o.ti, max((o.val_ || 0) < 3 ? KOUD + 1 : 8, o.ti - q.kou)) : o.ti - q.kou; o.val_ = (o.val_ || 0) + 1; raak(s, q.pijn, k); s.meldw(t_('g_' + k + '_door'), 4600); } }
  if (s.rijdt && k === 'mul' && !Uitrusting.heeft('cabine')) { z.t += dt; if (z.t > 1.3 && hypot(s.wx, s.wz) > 2) vast(s); }
}
// je wagen zit vast of is kapot: uitstappen en zelf oplossen
function vast(s, stuk) { const w = s.wagen; if (!w || w.vast) return; w.vast = stuk ? 'stuk' : 'vast'; if (s.rijdt) Veld.uitstap(); Klank.mis(); navigator.vibrate?.([80, 40, 80]); s.meldw(t_(stuk ? 'wagenStuk' : 'wagenVast'), 5200); }

// ---------------------------------------------------------------- schade, lekken en straling
function slijt(s, n, door) { const o = s.ov, oud = o.heel; o.heel = max(0, o.heel - n * kan.pantser()); o.schade += oud - o.heel; if (door) o.door = door; if (oud >= .4 && o.heel < .4) { lek(s); } else if (o.heel < .4 && random() < n * 2.2) lek(s); }
// een klap: grote klappen geven een lek
function raak(s, n, door) { const o = s.ov; if (!o || s.af) return; const m = n * kan.pantser(); slijt(s, n, door); $('vklap').classList.remove('aan'); void $('vklap').offsetWidth; $('vklap').classList.add('aan'); navigator.vibrate?.([90, 40, 120]); if (m > .09 && random() < .45 + m * 2) lek(s); if (o.heel <= 0) o.cond = max(0, o.cond - m); }
function lek(s) { const o = s.ov; if (o.lek >= 3) return; o.lek++; o.lekT = 0; Klank.let(); Klank.sis?.(1); navigator.vibrate?.([60, 50, 60, 50, 60]); s.meldw(t_(o.P.gif ? 'lekGif' : 'lek1'), 4200); }
function scannerStuk(s) { const o = s.ov; if (o.scan) return; o.scan = 1; Klank.mis(); s.meldw(t_('scanStuk'), 4600); }
// straling en storing tijdens een zonnestorm, aangeroepen vanuit expeditie.js
function storm(s, dt, dek) { const o = s.ov; o.dosis += dt * (dek ? .005 : .06) * vlam(); if (dek) return; o.e = max(0, o.e - dt * .012 / o.cap); o.ss = (o.ss || 0) + dt; if (o.ss > 4.5 && !o.scan) scannerStuk(s); }
function stof(s, dt) { const o = s.ov, dek = beschut(s) || bijRots(s); if (!dek) { if (!Bezig.heeft('hoos')) slijt(s, dt * (s.p.wereld === 'Mars' ? .006 : .003), 'stof'); o.ss = (o.ss || 0) + dt; } return dek; }

// waar het veilig is: bij de lander, bij een werkende buitenpost, of in een wagen met cabine
const bijLander = s => !s.tun && hypot(s.x, s.z) < 7;
const veilig = s => bijLander(s) || Klussen.veilig(s), cabine = s => s.rijdt && Uitrusting.heeft('cabine'), beschut = s => veilig(s) || cabine(s) || !!s.tun;
const bijRots = s => s.blok.some(q => q[2] > 1.2 && hypot(q[0] - s.x, q[1] - s.z) < q[2] + 1.7);

// ---------------------------------------------------------------- elke tel
function tik(s, dt, n, sn, j, klap) {
  const o = s.ov; if (!o || s.af || s.bl) return; const P = o.P, rho = Metingen.van(s.p)[2], v = veilig(s), cab = cabine(s), doet = j > .9 && !s.rijdt ? 1 : 0;
  opGrond(s, dt, n, sn); if (o.val > 0) { o.val -= dt; s.rem = .12; }
  // een val van grote hoogte. Het gaat om de klap: hoogte keer zwaartekracht
  if (!s.op && !s.hop) o.top = max(o.top ?? s.y, s.y); else if (o.top != null) { const val = (o.top - s.y) * s.g; o.top = null; if (val > 20 && s.e?.t !== 'vlieg' && !s.W?.aan && !(L('beweging') >= 3)) { raak(s, min(.5, .1 + (val - 20) / 150), 'val'); s.meldw(t_('valT'), 3200); } }
  // temperatuur: wat de wereld vraagt tegen wat je pak aankan
  let buiten = o.leeft && !s.tun ? (q => s.dn ? Dagnacht.temp(s, q, o.leeft[1]) : q)(o.leeft[s.sch ? 1 : 0]) : (s.temp ?? 0) + (s.tun ? 0 : P.heet || 0); const storm_ = s.ex?.storm; if (storm_?.stof && storm_.f && !beschut(s)) buiten -= 45; if (P.avond && !s.tun && (!s.dn || s.dn.uit)) { buiten -= min(P.avond, (s.duurt || 0) * .33); if (!o.waar.avond && s.duurt > 100) { o.waar.avond = 1; s.meldw(t_('avond'), 4200); } } if (o.zone && GROND[P.grond].warm && s.op) buiten += GROND[P.grond].warm; if (s.W?.koud && !s.tun && hypot(s.x - s.W.koud[0], s.z - s.W.koud[1]) < s.W.koud[2]) buiten = s.W.koud[3]; if (s.p.wereld === 'Mars') buiten = max(buiten, -140); if (s.W?.w === 'ballon' && !s.tun) buiten -= max(0, s.y - (s.W.grond ??= s.H(0, 0))) * 5; o.buiten = buiten;
  let k = kou(buiten, rho), h = hitte(buiten, rho); if (s.tun) { k *= GROT; h *= GROT; } if (v || cab) k = h = 0; if (doet) { k = max(0, k - .07); h += h > .02 ? .07 : 0; }
  const heel = o.heel < .4 ? .75 + .6 * o.heel : 1, stroom = o.e > .001, patroonW = o.pw > 0, patroonK = o.pk > 0, cW = (stroom ? kan.warm() * heel : L('warm') >= 3 ? kan.warm() * .7 : TRAAG(P) < 1 ? .16 : .06) + (patroonW ? .7 : 0), cK = (stroom ? kan.koel() * heel : .06) + (patroonK ? .8 : 0);
  o.pw = max(0, (o.pw || 0) - dt); o.pk = max(0, (o.pk || 0) - dt);
  const tekK = k - cW, tekH = h - cK; let dT = 0; if (tekK > 0) dT -= .7 * tekK * TRAAG(P); if (tekH > 0) dT += .6 * tekH * TRAAG(P); if (dT === 0) dT = klem(21 - o.ti, -1, 1) * (v ? 2.4 : (o.ti < 21 ? .18 + max(0, -tekK) * .6 : (.18 + max(0, -tekH) * .6) * (L('koel') >= 3 ? 2 : 1))); else if (dT > 0 && o.ti < 21 || dT < 0 && o.ti > 21) dT *= 2.2;
  o.ti = klem(o.ti + dT * dt, -5, 48); o.dT = dT; o.k = k; o.h = h;
  // energie
  if (P.stat && !v && !s.tun && !cab) o.e = max(0, o.e - dt * P.stat * kan.pantser() / o.cap);
  const laad = v ? .11 : 0, zonL = !storm_?.f && !s.tun && !s.sch && (L('energie') >= 3 || Bezig.heeft('spiegel')) ? P.zon * .0022 * (Bezig.heeft('spiegel') ? 2 : 1) : 0, licht = s.W?.w === 'licht' && s.W.binnen ? .02 : 0;
  o.e = klem(o.e + dt * (laad + licht + (zonL - (v ? 0 : rust + stook_() * stookt(o.ti, min(k, cW), min(h, cK)) * (1 - .05 * L('energie')) + (s.ex?.lampAan && (s.ex.donker > .4 || s.tun?.grot) && !Bezig.heeft('keten') ? .0006 : 0))) / o.cap));
  // straling. Een grote rots houdt ongeveer de helft tegen, een grot alles
  const dek = s.tun ? 0 : v ? 0 : (cab ? .35 : 1) * (n - (o.rt || 0) > 300 ? (o.rt = n, o.bij = bijRots(s)) : o.bij) ? .5 : 1; o.str = P.str * kan.straal() * (s.tun || v ? 0 : dek * (cab ? .35 : 1)) * (1 - MILD.straal * o.nieuw) + (s.W?.binnen ? .004 * kan.straal() : 0); o.dosis = klem(o.dosis + dt * (o.str - (v ? .022 : s.tun ? .008 : 0)));
  if (!s.ex?.storm?.f || s.ex.storm.stof) Klank.straling(o.str * 120); if (o.dosis > .62 && !(storm_ && !storm_.stof)) { const c = $('vstorm'); c.hidden = false; if (n - (o.sp || 0) > 70) { o.sp = n; Expeditie.spikkels((o.dosis - .6) * .9); } } else if (!(storm_?.f && !storm_.stof)) $('vstorm').hidden = true;
  // pak: druk en bijtende lucht vreten er langzaam aan
  if (P.tast && !v && !s.tun && !cab) slijt(s, dt * tast_(P), P.gif ? 'lucht' : 'druk'); if (o.heel < 1 && v && Uitrusting.heeft('autofix')) o.heel = min(1, o.heel + dt * .02);
  if (o.lek && L('pantser') >= 3 && !o.tape) { o.lekT += dt; if (o.lekT > 22) { o.lek--; o.lekT = 0; s.meldw(t_('lekZelf'), 2600); } }
  // conditie
  const af = max(0, TEKOUD - o.ti, o.ti - TEWARM), kwijt = (af > 0 ? (1 + af / 6) / (TRAAG(P) < 1 ? 70 : 42) : 0) + (o.dosis >= 1 ? 1 / 40 : 0) + (P.gif && o.lek ? o.lek / 70 : 0) + (o.heel <= 0 ? 1 / 45 : 0); if (kwijt) { o.cond = max(0, o.cond - dt * kwijt); o.oorzaak = af > 0 ? o.ti < 21 ? 'kou' : 'hitte' : o.dosis >= 1 ? 'straling' : o.heel <= 0 && !P.gif ? 'druk' : 'gif'; } else o.cond = min(1, o.cond + dt * (v ? .05 : .004));
  if (o.cond <= 0 && Nest.meester('mantel') && !o.mantel) { o.mantel = 1; o.cond = .6; o.ti = 21; o.dosis = min(o.dosis, .4); o.lek = 0; o.heel = max(o.heel, .5); Klank.klaar(); navigator.vibrate?.([200, 60, 200]); s.meldw(t_('mst_mantel'), 4200); }
  if (Nest.meester('oog') && !s.tun && n - (o.og || 0) > 600) { o.og = n; for (const q of s.dk) if (!q.zicht && !q.weg && q.id !== 'gloei' && hypot(q.x - s.x, q.z - s.z) < 45) { q.zicht = true; Veld.baken(q); } for (const q of o.zones) if (hypot(q.x - s.x, q.z - s.z) < 45) q.zicht = true; }
  if (o.cond <= 0) return Veld.dood(t_('u_' + o.oorzaak));
  s.stijf = min(1, 1 - .45 * max(0, .7 - o.cond) - (o.ti < KOUD ? .16 : 0)) * last(s); s.krachtrem = o.cond < .4;
  terug(s, o, dt, n, v);
  // weer
  if (!storm_ && !s.tun && s.ex) { o.weer -= dt; if (o.weer < 0) { o.weer = P.weer[1] * (.7 + random() * .7); const vroeg = !Uitrusting.heeft('weer') && random() < .3; Expeditie.begStorm(s, Uitrusting.heeft('weer') ? 30 : vroeg ? 12 : 18, vroeg); } }
  if (s.tun?.grot) instort(s, dt, n, sn); werk(s, dt, sn); if (o.kd) drone(s, dt); laden(s);
  const b = $('vkou'), kl = af || dT && (o.ti < KOUD || o.ti > WARM) ? o.ti < 21 ? 'kou' : 'hitte' : o.dosis > .7 || o.terug > 0 && !(P.gif && o.lek) ? 'straling' : P.gif && o.lek ? 'gif' : '', st = max(1 - o.cond, o.ti < 14 ? (14 - o.ti) / 14 : 0, o.ti > 30 ? (o.ti - 30) / 10 : 0, o.dosis > .7 ? (o.dosis - .7) * 1.6 : 0, o.terug > 0 ? (.12 + .2 * o.terug) * (.6 + .4 * sin(n / 420)) : 0); if (kl && b.className !== kl) b.className = kl; o.ro = naar(o.ro || 0, min(1, st), dt, .6); b.style.opacity = o.ro.toFixed(2);
  if (n - (o.ht || 0) > 200) { o.ht = n; hud(s); }
}
const laden = s => { const o = s.ov; if (veilig(s) && o.lek && bijLander(s) && !o.werk) { o.lek = 0; o.tape = 0; o.heel = max(o.heel, .6); s.meldw(t_('lekLander'), 3000); Klank.bouw(); } };

// Je pak zegt ruim op tijd dat je terug moet. Je hoort je eigen adem zwaarder worden, met een toon uit de richting van je lander, de rand van je vizier trekt aan en je lander staat vooraan in beeld.
// 0 = niets aan de hand, 1 = nu echt gaan. Onder de grond en bij onderdak zwijgt het
const TREK = {dosis: [.42, .8], heel: [.55, .15], cond: [.85, .4]};
function terug(s, o, dt, n, v) {
  const f = (x, [a, b]) => klem((x - a) / (b - a)), l = {dosis: f(o.dosis, TREK.dosis), heel: f(o.heel, TREK.heel), cond: o.cond < TREK.cond[0] ? .4 + .6 * f(o.cond, TREK.cond) : 0}, k = Object.keys(l).sort((a, b) => l[b] - l[a])[0], u = v || s.tun ? 0 : l[k];
  o.terug = u > 0 || o.terug > 0 && l[k] > 0 && !v && !s.tun ? max(u, .01) : 0; if (!o.terug) { o.tt = 1; return; } o.waarom = 'trg_' + k;
  if (s.schrik || (o.tt = (o.tt ?? 1) - dt) > 0) return; o.tt = 5.5 - 3 * u; Klank.hijg(.35 + .65 * u); if ((o.ti_ = !o.ti_)) Klank.opzij(-.9 * sin(atan2(-s.x, -s.z) - s.yaw), () => Klank.toon(392, .1 + .2 * u)); if (u > .6) navigator.vibrate?.(25);
}

// ---- zuurstof: last die je draagt, kou en warmte, en wat er uit lekken wegloopt
const voelt = g => .7 + .3 * min(1.15, g / 9.81), druk_ = s => s.kg / s.max * voelt(s.g) * (Nest.meester('anker') ? .5 : 1); // op de maan weegt je rugzak minder, maar zijn massa blijft: afremmen en draaien is net zo zwaar
const last = s => { const b = druk_(s); return (b > .5 ? 1 - min(.5, (b - .5) * .75) : 1) * (set() === 'licht' ? 1.1 : set() === 'lood' ? .93 : 1); };
const adem = s => { const o = s.ov; if (!o) return 1; return (1 + max(0, druk_(s) - .3) * .55 + (o.ti < KOUD || o.ti > WARM ? .25 : 0) + (o.cond < .5 ? .2 : 0)) * (cabine(s) ? .45 : 1) * (Bezig.heeft('bloem') ? .88 : 1); };
const lekt = s => { const o = s.ov; return o ? o.lek * (o.tape ? .0014 : .0036) * (1 - MILD.lek * o.nieuw) : 0; };
function schokLucht(s, rate, dt) { const o = s.ov; if (o) o.o2v = o.o2v ? naar(o.o2v, rate, dt, 5) : rate; }

// ---------------------------------------------------------------- onder de grond: lawaai maakt het plafond los
function schok(s, k) { const o = s.ov; if (!o || !s.tun?.grot) return; o.los = (o.los || 0) + k; }
function instort(s, dt, n, sn) {
  const o = s.ov, G = s.tun.grot; o.los = max(0, (o.los || 0) + (sn > 6.4 ? dt * .16 : -dt * .05)); const q = o.ins; if (o.los > .55 && !(o.kr > n)) { o.kr = n + 2600; Klank.kraak(.35); s.beef = .07; if (!o.waar.los) { o.waar.los = 1; s.meldw(t_('losT'), 3600); } }
  if (!q) { if (o.los > 1 && !(n < (o.insW || 0))) { o.los = 0; const g = new T.Group(), m = 60, a = new Float32Array(m * 3); for (let i = 0; i < m; i++) a.set([(random() - .5) * 5, random() * 5, (random() - .5) * 5], i * 3); const B = new T.BufferGeometry; B.setAttribute('position', new T.BufferAttribute(a, 3)); const pt = new T.Points(B, new T.PointsMaterial({size: .07, color: 0xd8c8b0, transparent: true, opacity: .8, depthWrite: false})); const r = new T.Mesh(new T.RingGeometry(2.3, 2.6, 40).rotateX(-PI / 2), new T.MeshBasicMaterial({color: 0xff9a5a, transparent: true, opacity: .8, depthWrite: false, side: 2})); r.position.y = .12; g.add(pt, r); g.position.set(s.x, s.H(s.x, s.z), s.z); s.S.add(g); o.ins = {x: s.x, z: s.z, t: Uitrusting.heeft('seismo') ? 5 : 3.2, g, a, pt, r}; Klank.kraak(1); Klank.dreun(.8); navigator.vibrate?.([100, 50, 100, 50, 200]); s.meldw(t_('instort'), 3000); } return; }
  q.t -= dt; s.beef = max(s.beef || 0, .1); for (let i = 1; i < q.a.length; i += 3) { q.a[i] -= dt * 5; if (q.a[i] < 0) q.a[i] = 5; } q.pt.geometry.attributes.position.needsUpdate = true; q.r.material.opacity = .4 + .4 * sin(n / 60);
  if (q.t <= 0) { const m = s.land.rots(0, {vlak: true}); for (let i = 0; i < 9; i++) { const r = new T.Mesh(Grond.blokvorm(T, i + 40, 2), m), a = i * .7, d = i ? .5 + random() * 1.6 : 0; r.position.set(q.x + cos(a) * d, G.H(q.x + cos(a) * d, q.z + sin(a) * d) + .2, q.z + sin(a) * d); r.scale.setScalar(.35 + random() * .5); s.tun.g.add(r); } s.S.remove(q.g); Klank.barst(); Klank.dreun(1); s.beef = .6; if (hypot(q.x - s.x, q.z - s.z) < 2.7) { raak(s, .42, 'steen'); o.cond = max(.12, o.cond - .3); s.meldw(t_('instortRaak'), 4200); } Jagers.hoor(s.ex, q.x, q.z, 60, 1); o.ins = null; o.insW = n + 15000; }
}

// ---------------------------------------------------------------- noodprocedures. Steeds één knop met het dringendste probleem en de oplossing
// werk: even stilstaan. Lopen breekt het af, zonder verlies.
const WERK = {kit: 3.2, tape: 6, scan: 5, wagen: 4.5, herstel: 6};
function nood(s) {
  const o = s.ov, v = o.v; if (o.lek && !o.tape) return v.kit ? ['lek', 'doKit', {n: v.kit}, 'kit', 2] : ['lek', o.nieuw > 0 ? 'doTapeN' : 'doTape', {}, 'tape', 2];
  if (o.ti < KOUD && o.dT < 0 || o.ti < TEKOUD) return v.warmte && !(o.pw > 0) ? ['koud', 'doWarmte', {n: v.warmte}, 'warmte', 2] : ['koud', s.tun ? 'raadLander' : o.e < .02 ? 'raadLeeg' : 'raadKou', {}, '', 2];
  if (o.ti > WARM && o.dT > 0 || o.ti > TEWARM) return v.koelte && !(o.pk > 0) ? ['warm', 'doKoelte', {n: v.koelte}, 'koelte', 2] : ['warm', s.p.wereld === 'Mercury' ? 'raadSchaduw' : 'raadHitte', {}, '', 2];
  if (o.dosis > .78) return v.pil ? ['dosis', 'doPil', {n: v.pil}, 'pil', 2] : ['dosis', 'raadDosis', {}, '', 2];
  if (s.krap) return v.fles ? ['lucht', 'doFles', {n: v.fles}, 'fles', 2] : ['lucht', 'raadLucht', {}, '', 2];
  if (o.e < .14) return v.cel ? ['stroom', 'doCel', {n: v.cel}, 'cel', o.e < .05 ? 2 : 1] : ['stroom', L('energie') >= 3 && o.P.zon ? 'raadZon' : 'raadStroom', {}, '', o.e < .05 ? 2 : 1];
  if (o.scan) return ['scan', 'doScan', {}, 'scan', 1]; if (o.heel < .42 && v.kit) return ['pak', 'doKit', {n: v.kit}, 'kit', 1]; if (o.lek && o.tape && v.kit) return ['tape', 'doKit', {n: v.kit}, 'kit', 1];
  if (o.terug > 0) return ['terug', o.waarom, {}, '', 1];
  return null;
}
function doe(s, wat) {
  const o = s?.ov, v = o?.v; if (!o || s.af) return; if (o.werk) return;
  if (WERK[wat]) { if (wat === 'kit' && !v.kit) return; o.werk = {w: wat, t: 0, d: WERK[wat] * (Uitrusting.heeft('autofix') ? .5 : 1), x: s.x, z: s.z}; s.meldw(t_('stilstaan'), 2200); Klank.knop(.7); return hud(s); }
  if (!v[wat]) return; v[wat]--; if (wat === 'fles') { s.o2 = 1; s.waar = 0; Klank.adem(); } if (wat === 'cel') { o.e = min(1, o.e + .7 / o.cap); Klank.binnen(1); } if (wat === 'warmte') { o.pw = Bezig.heeft('lava') ? 100 : 50; o.ti = max(o.ti, 12); Klank.binnen(0); } if (wat === 'koelte') { o.pk = Bezig.heeft('lava') ? 100 : 50; o.ti = min(o.ti, 30); Klank.binnen(0); } if (wat === 'pil') { o.dosis = max(0, o.dosis - .5); Klank.binnen(0); }
  if (wat === 'kist') Uitrusting.zetKist(s, T); navigator.vibrate?.(30); if (wat !== 'kist') s.meldw(t_('vr_' + wat + '_ok'), 3000); hud(s);
}
function werk(s, dt, sn) {
  const o = s.ov, w = o.werk; if (!w) return; if (hypot(w.x - s.x, w.z - s.z) > .7 || s.schrik) { o.werk = null; s.meldw(t_('afgebroken'), 2200); return hud(s); } w.t += dt; s.buk = .7; if (floor(w.t / .55) !== floor((w.t - dt) / .55)) Klank.klik(.5); if (w.t < w.d) return; o.werk = null; Klank.bouw(); navigator.vibrate?.([30, 40, 60]);
  if (w.w === 'kit') { o.v.kit--; o.lek = o.tape = 0; o.heel = min(1, o.heel + .4); s.meldw(t_('kitOk'), 2800); } if (w.w === 'tape') { if (o.nieuw > 0) { o.lek = o.tape = 0; o.heel = max(o.heel, .45); s.meldw(t_('kitOk'), 2800); } else { o.tape = 1; s.meldw(t_('tapeOk'), 4200); } } if (w.w === 'scan') { o.scan = 0; o.ss = 0; s.meldw(t_('scanOk'), 2800); }
  if (w.w === 'wagen' && s.wagen) { if (s.wagen.vast === 'stuk') s.accu = max(s.accu ?? 0, .5); s.wagen.vast = ''; const q = o.zones.find(q => hypot(q.x - s.wagen.x, q.z - s.wagen.z) < q.r + 1); if (q) { const a = atan2(s.wagen.x - q.x, s.wagen.z - q.z); s.wagen.x = q.x + sin(a) * (q.r + 2.6); s.wagen.z = q.z + cos(a) * (q.r + 2.6); s.wagen.g.position.set(s.wagen.x, s.H(s.wagen.x, s.wagen.z), s.wagen.z); q.t = 0; } s.meldw(t_('wagenOk'), 2800); s.bij = null; Veld.knop(); } hud(s);
}
// de draagdrone brengt je rugzak naar de lander en is dan een paar minuten leeg
function roepDrone(s) { const o = s.ov; if (o.kd || !s.kg || s.tun || !(o.drone <= 0)) return false; if (s.ex?.storm) { s.meldw(t_('droneStorm'), 3200); return false; } const g = new T.Group(), m = new T.MeshStandardMaterial({color: 0xe6e3dc, roughness: .4}), d = new T.MeshStandardMaterial({color: 0x2c2f33}); g.add(new T.Mesh(new T.BoxGeometry(.7, .25, .7), m), new T.Mesh(new T.BoxGeometry(.5, .4, .4).translate(0, -.35, 0), d)); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(new T.Mesh(new T.CylinderGeometry(.34, .34, .05, 18).translate(x * .55, .16, z * .55), d)); s.S.add(g); const mee = {}; let kg = 0; for (const id of Object.keys(s.tas).sort((a, b) => Mineralen.raar(b) - Mineralen.raar(a))) { const w = Mineralen.kg(id), k = min(s.tas[id], floor((22 - kg) / w)); if (k > 0) { mee[id] = k; kg += k * w; s.tas[id] -= k; if (!s.tas[id]) delete s.tas[id]; } } s.kg = max(0, s.kg - kg); o.kd = {g, mee, t: 0, x: s.x, z: s.z, y: s.y}; o.drone = 200; Klank.start(); s.meldw(t_('droneWeg', {n: round(kg)}), 3600); Veld.borg(); return true; }
function drone(s, dt) { const q = s.ov.kd; q.t += dt; const L_ = hypot(q.x, q.z), f = klem((q.t - 1.6) * 9 / max(9, L_)); q.g.position.set(q.x * (1 - f), q.y + 2 + min(1, q.t / 1.6) * 14 - (f > .9 ? (f - .9) * 100 : 0), q.z * (1 - f)); q.g.rotation.y += dt * 2; if (f >= 1) { s.S.remove(q.g); Uitrusting.inLander(s, q.mee); s.ov.kd = null; s.meldw(t_('droneOk'), 3000); Klank.binnen(2); } }

// ---------------------------------------------------------------- schermdelen: zuurstof in minuten, stroom, en alleen tekens voor wat afwijkt
const tijd = s => s >= 600 ? round(s / 60) + ' min' : `${floor(s / 60)}:${String(floor(s % 60)).padStart(2, '0')}`;
const graden = t => Metingen.graden(t);
function hud(s) {
  const o = s.ov; o.drone = max(0, o.drone - .2); const over = s.o2 / (adem(s) / s.duur + lekt(s)); // bij gewoon doorlopen, zodat het getal niet springt
  $('vo2').style.width = max(0, s.o2 * 100) + '%'; $('vo2').className = s.o2 < .15 || s.krap ? 'laag_' : ''; $('vo2n').textContent = tijd(min(5940, over)); $('vo2t').style.left = min(100, (s.nodig_ || 0) * 100) + '%'; $('vo2t').hidden = veilig(s);
  $('ven').style.width = o.e * 100 + '%'; $('ven').className = o.e < .14 ? 'laag_' : ''; $('venn').textContent = o.e < .5 ? round(o.e * 100) + '%' : '';
  const c = [], W_ = {koud: 'lijf', warm: 'lijf'}, ch = (i, t, n) => c.push(`<b class="n${n}">${I[i]}<span>${t_('ch_' + (W_[i] || i))}</span> ${t}</b>`); if (abs(o.ti - 21) > 4 || o.dT && abs(o.dT) > .05) ch(o.ti < 21 ? 'koud' : 'warm', `${graden(o.ti)}${o.dT < -.03 ? ' ↓' : o.dT > .03 ? ' ↑' : ''}`, o.ti < KOUD || o.ti > WARM ? 2 : 1); if (o.dosis > .12) ch('dosis', round(o.dosis * 100) + '%', o.dosis > .78 ? 2 : o.dosis > .45 ? 1 : 0); if (o.lek) ch('lek', o.tape ? t_('chTape') : o.lek + '×', o.tape ? 1 : 2); if (o.heel < .75) ch('pak', round(o.heel * 100) + '%', o.heel < .4 ? 2 : o.heel < .6 ? 1 : 0); if (o.cond < .97) ch('cond', round(o.cond * 100) + '%', o.cond < .5 ? 2 : 1);
  const h = (c.length > 3 && Scherm.W() < 800 ? c.map(q => q.replace(/<span>.*?<\/span> /, '')) : c).join(''); if (o.chips !== h) { o.chips = h; $('vst').innerHTML = h; $('vst').hidden = !h; }
  const q = o.werk ? null : nood(s), k = $('vnood'), w = o.werk, sl = w ? 'w' + w.w + floor(w.t / w.d * 20) : q ? q.join() + JSON.stringify(q[2]) : ''; if (o.nk !== sl) { o.nk = sl; k.hidden = !sl; if (w) { k.className = 'bezig'; k.dataset.w = ''; k.style.setProperty('--f', round(w.t / w.d * 100) + '%'); k.innerHTML = `<b>${t_('wb_' + w.w)}</b>`; } else if (q) { k.className = 'n' + q[4] + (q[3] ? '' : ' raad'); k.dataset.w = q[3]; k.innerHTML = `${I[q[0]]}<span><b>${t_('nd_' + q[0])}</b><small>${t_(q[1], q[2])}</small></span>`; } }
  if (q && q[4] === 2 && o.lw !== q[0]) { o.lw = q[0]; Klank.let(); navigator.vibrate?.([50, 50, 50]); } if (!q) o.lw = '';
}
Object.assign(BT.N, {nd_terug: ['Terug naar je lander', 'Back to your lander'], trg_dosis: ['Je krijgt veel straling', 'You are taking in radiation'], trg_heel: ['Je pak raakt versleten', 'Your suit is wearing out'], trg_cond: ['Je conditie zakt', 'Your health is dropping'], doTapeN: ['Tik: plak het dicht', 'Tap: tape it shut']});
const sv = (d, f = 0) => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="${d}" ${f ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`;
const I = {terug: sv('M9 7l-5 5 5 5M4 12h11a5 5 0 010 10h-2'), koud: sv('M12 2v20M4 7l16 10M20 7L4 17M9.500 3.500L12 6l2.500-2.500M9.500 20.500L12 18l2.500 2.500'), warm: sv('M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-2.500 1.500-4 2.500-5.500C9 11 10 12 11 12c1.500-3 0-6 1-10z', 1), dosis: sv('M12 10a2 2 0 100 4 2 2 0 000-4zM8.500 11L2.500 10A10 10 0 017 3.400l3.200 5.200A4 4 0 008.500 11zm7 0l6-1A10 10 0 0017 3.400l-3.200 5.200a4 4 0 011.700 2.400zM9.800 15.300L7 21a10 10 0 0010 0l-2.800-5.700a4 4 0 01-4.400 0z', 1), lek: sv('M4 8h9a3 3 0 10-3-3M4 12h13a3 3 0 11-3 3M4 16h6'), pak: sv('M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z'), cond: sv('M12 20S4 15 4 9a4 4 0 018-1.500A4 4 0 0120 9c0 6-8 11-8 11z', 1), stroom: sv('M13 2L5 14h6l-1 8 8-12h-6z', 1), lucht: sv('M9 7h6v13a2 2 0 01-2 2h-2a2 2 0 01-2-2zM10 7V4h4v3M8 3h8'), scan: sv('M12 12l6-6M4 12a8 8 0 018-8M8 12a4 4 0 014-4M12 21a9 9 0 009-9'), tape: sv('M3 12h18M7 8v8M12 8v8M17 8v8'), storm: sv('M4 7h12a3 3 0 10-3-3M4 12h15M4 17h9a3 3 0 11-3 3'), grond: sv('M3 16l5-6 3 3 4-6 6 9M3 20h18'), druk: sv('M12 3v6M9 6l3 3 3-3M12 21v-6M9 18l3-3 3 3M4 12h16')};

// ---------------------------------------------------------------- vooraf inschatten: dezelfde regels als tik(), zonder beeld
// wat je thermometer daar aanwijst, in de zon en in de schaduw. Eén bron voor kaart, planscherm en onderweg
const temp = p => { const P = profiel(p), [z, d] = meet(p); return [z + (P.heet || 0), d + (P.heet || 0)]; };
// Een beter pak mag nooit een kortere tijd geven. Sterker verwarmen of koelen trekt je accu eerder leeg, maar je mag je pak altijd lager zetten.
// Dus telt de beste stand tot en met wat jij kunt. Het antwoord wordt onthouden, want het planscherm vraagt dit steeds voor alle werelden
const onthoud = new Map();
// dag = 1: zonder de nacht mee te tellen (daar rekent dagnacht.js de lengte van de middag mee uit). Anders telt de nacht mee vanaf het moment dat hij valt
const nachtT = (p, schaduw, M) => !p.hip && Number.isFinite(M[3]) ? min(schaduw, M[3]) : schaduw - 14; // dezelfde regel als Dagnacht.temp
function schat(p, dag = 0) {
  const P = profiel(p), M = meet(p), D = dag ? null : Dagnacht.plan(p), nt = D && nachtT(p, M[1] + (P.heet || 0), M), hoogst = max(M[0], M[1]) + (P.heet || 0), laagst = min(min(M[0], M[1]) + (P.heet || 0), D ? nt : 1e9) - (D ? 0 : P.avond || 0), W = L('warm'), C = L('koel');
  const s = [Object.keys(PROFIEL).find(k => PROFIEL[k] === P), ...M.slice(0, 3), D?.tel, nt, kan.warm(), kan.koel(), kan.straal(), kan.pantser(), kan.accu(), stook_(), tast_(P), Uitrusting.heel(), W, C].join(); let u = onthoud.get(s); if (u) return {...u};
  for (let w = W; w >= (laagst < -40 ? 0 : W); w--) for (let c = C; c >= (hoogst > 45 ? 0 : C); c--) if (!(u?.t >= 900)) { const q = duurt(P, M, w, c, D, nt); if (!u || q.t > u.t) u = q; }
  if (onthoud.size > 400) onthoud.clear(); onthoud.set(s, u); return {...u};
}
function duurt(P, [z1, d1, rho], lw, lk, D, nt) {
  const z = z1 + (P.heet || 0), d = d1 + (P.heet || 0), cap = kan.accu(), warm = kan.warm(lw), koel = kan.koel(lk), pan = kan.pantser(), str = P.str * kan.straal(), stk = stook_(), tst = tast_(P) * pan, tr = TRAAG(P), leegW = lw >= 3 ? warm * .7 : tr < 1 ? .16 : .06; let e = 1, ti = 21, ds = 0, co = 1, he = Uitrusting.heel(), t = 0, wie = '';
  for (; t < 900; t++) { const T0 = floor(t / 25) % 3 === 2 ? d : z, T_ = D ? T0 + (nt - T0) * D.kou(t) : T0, k = kou(T_, rho), h = hitte(T_, rho), cw = e > 0 ? warm : leegW, ck = e > 0 ? koel : .06; e = klem(e - (rust + stk * stookt(ti, min(k, cw), min(h, ck)) + (P.stat || 0) * pan) / cap); const a = k - cw, b = h - ck; if (a > 0) ti -= .7 * tr * a * (ti > 21 ? 2.2 : 1); else if (b > 0) ti += .6 * tr * b * (ti < 21 ? 2.2 : 1); else ti += klem(21 - ti, -1, 1) * .3; ds = klem(ds + str); he = max(0, he - tst); const af = max(0, TEKOUD - ti, ti - TEWARM), kw = (af ? (1 + af / 6) / (tr < 1 ? 70 : 42) : 0) + (ds >= 1 ? 1 / 40 : 0) + (he < .4 && P.gif ? 1 / 60 : 0) + (he <= 0 ? 1 / 45 : 0); if (kw) { co -= kw; wie = af ? ti < 21 ? 'kou' : 'hitte' : ds >= 1 ? 'straling' : P.gif ? 'gif' : 'druk'; } if (co <= 0) break; } return {t, wie};
}
// de gevaren van een wereld tegenover je pak. oordeel: 0 goed, 1 krap, 2 te zwak
function gevaren(p) {
  const P = profiel(p), [z0, d0, rho] = meet(p).map((x, i) => i < 2 ? x + (P.heet || 0) : x), D = Dagnacht.plan(p), z = z0, d = D ? min(d0, nachtT(p, d0, meet(p))) : d0, l = [], k = max(kou(z, rho), kou(d, rho)), kz = kou(z, rho), h = max(hitte(z, rho), hitte(d, rho)), oor = (n, c) => n <= c ? 0 : n <= c + .16 ? 1 : 2;
  if (k > .06) l.push({i: 'koud', n: 'gv_kou', w: abs(min(z, d) - z0) > 25 ? t_('totT', {t: graden(min(z, d))}) : graden(min(z, d)), f: min(1, k), o: max(oor(kz, kan.warm()), min(1, oor(k, kan.warm()))), h: 'warm'}); if (h > .06) l.push({i: 'warm', n: 'gv_hitte', w: graden(max(z0, d0)), f: min(1, h), o: oor(h, kan.koel()), h: 'koel'});
  if (P.str > .0004) { const t = 1 / (P.str * kan.straal()); l.push({i: 'dosis', n: 'gv_straling', w: P.dosis ? t_('svDag', {n: P.dosis}) : '', f: min(1, (P.str / .0062) ** .6), o: t > 560 ? 0 : t > 260 ? 1 : 2, h: 'straling'}); }
  if (P.tast) { const t = .6 / (tast_(P) * kan.pantser()); l.push({i: 'druk', n: P.gif ? 'gv_gif' : p.wereld === 'Io' ? 'gv_gas' : 'gv_druk', w: rho > 20 ? '92 bar' : '', f: min(1, P.tast / .003), o: t > 500 ? 0 : t > 250 ? 1 : 2, h: 'pantser'}); }
  if (P.stat) l.push({i: 'stroom', n: 'gv_stat', w: t_('gv_statT'), f: .6, o: L('energie') + L('pantser') > 5 ? 0 : 1, h: 'energie'});
  if (P.weer) l.push({i: 'storm', n: P.weer[0] === 'stof' ? p.wereld === 'Titan' ? 'gv_wind' : 'gv_stof' : 'gv_zon', w: t_('omde', {n: round(P.weer[1] / 60)}), f: klem(1.2 - P.weer[1] / 320, .2), o: Uitrusting.heeft('weer') ? 0 : 1, h: 'weer'});
  if (p.scene && ['ster', 'rood', 'blauw'].includes(p.k)) l.push({i: 'storm', n: 'gv_vlam', w: '', f: .7, o: 1}); if (p.wereld === 'Io') l.push({i: 'grond', n: 'gv_brok', w: '', f: .7, o: 1}); if (GROND[P.grond]) l.push({i: 'grond', n: 'gv_' + P.grond, w: '', f: .25 + P.n * .05, o: 1}); return l;
}
// het volle overzicht van je pak, met alles wat je bij je hebt
function paneel(s) { const o = s.ov, v = o.v, r = (i, n, w, f, k) => `<div class="pr_ ${k ? 'n' + k : ''}">${I[i]}<span>${t_(n)}</span><i><u style="width:${round(klem(f) * 100)}%"></u></i><b>${w}</b></div>`;
  return `<div class="pakr">${r('stroom', 'p_stroom', round(o.e * 100) + '%', o.e, o.e < .14 ? 2 : 0)}${r(o.ti < 21 ? 'koud' : 'warm', 'p_lijf', graden(o.ti), (o.ti + 5) / 53, o.ti < KOUD || o.ti > WARM ? 2 : 0)}${r('dosis', 'p_dosis', round(o.dosis * 100) + '%', o.dosis, o.dosis > .78 ? 2 : o.dosis > .45 ? 1 : 0)}${r('pak', 'p_heel', round(o.heel * 100) + '%', o.heel, o.heel < .4 ? 2 : 0)}${r('cond', 'p_cond', round(o.cond * 100) + '%', o.cond, o.cond < .5 ? 2 : 0)}</div><p class="uitz">${t_(o.k > kan.warm() ? 'pu_koud' : o.h > kan.koel() ? 'pu_warm' : o.k > .06 ? 'pu_stook' : o.h > .06 ? 'pu_koel' : 'pu_goed', {n: graden(o.buiten ?? 0)})}</p><div class="vrr">${Object.keys(Uitrusting.VOORRAAD).filter(k => v[k] > 0).map(k => `<button data-vr="${k}">${Uitrusting.teken(k)}<b>${v[k]}×</b><span>${t_('vr_' + k)}</span></button>`).join('') || `<p>${t_('vrLeeg')}</p>`}</div>`; }
$('vnood').onclick = e => { const w = e.currentTarget.dataset.w; if (w && $('vkaart').hidden) doe(Veld.v, w); };
$('vpakk').onclick = () => { const s = Veld.v; if (!s?.ov || s.af || !$('vkaart').hidden) return; Veld.kaart(t_('p_titel'), paneel(s), [[t_('dicht'), () => 0]], 'land'); for (const b of $('vkaart').querySelectorAll('[data-vr]')) b.onclick = () => { $('vkaart').hidden = true; s.bij = null; Veld.knop(); doe(s, b.dataset.vr); }; };
return {MILD, GROT, leeft, breekt: s => !!GROND[s.ov?.P.grond]?.barst, temp, vlam, voelt, PROFIEL, GROND, profiel, begin, tik, adem, lekt, schokLucht, druk: druk_, raak, slijt, lek, vast, storm, stof, scannerStuk, schok, doe, roepDrone, schat, gevaren, kan, veilig, beschut, tijd, I, hud, KOUD, WARM};
})();
