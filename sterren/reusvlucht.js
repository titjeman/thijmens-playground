// Wolkenvaart, de rekenkant: hoe je vliegt, waar wolken, gas en wind zijn, en wat de druk met je romp doet.
// Hier zit niets wat tekent of het scherm aanraakt, dus een bot kan dit ook zonder browser spelen (sterren-dev/reusbot.js).
// Eén maat voor alles: y = 0 is de bovenkant van het eerste wolkendek, y = -1000 is het diepste waar je toestel tegen kan.
const ReusVlucht = (() => {
const {min, max, abs, sin, cos, sqrt, floor, hypot, exp, atan2, PI} = Math, klem = (x, a, b) => x < a ? a : x > b ? b : x, glad = (a, b, x) => { x = klem((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const LAAG = [0, -340, -700, -1040, -1420], NL = 5, DIEP = 1000, SCHIP = 170, CEL = 380, ADER = 430, NB = 6;
// toren = kans op een wolkentoren per laag, til = hoe hard de lucht erin stijgt, slijt = hoe snel de romp boven de grens slijt, b0 en b1 = druk in bar bovenin en op het diepst
const REUS = {
  Jupiter: {toren: [.42, .5, .5, .42, .3], til: 27, slijt: 1, b0: .7, b1: 22, storm: .42, stroom: 'vlek'},
  Saturn: {toren: [.34, .44, .42, .38, .3], til: 25, slijt: 1.3, b0: 1, b1: 24, storm: 0, stroom: 'hex', ring: 1},
  Uranus: {toren: [.13, .15, .16, .2, .1], til: 21, slijt: .8, b0: 1.2, b1: 50, storm: 0, stroom: '', dia: .62},
  Neptune: {toren: [.26, .3, .3, .3, .2], til: 24, slijt: 1.32, b0: 1.2, b1: 50, storm: 0, stroom: 'baan', dia: .5}};
const VLEK = {x: 820, z: 1150, r: 640, w: 105}, HEX = {x: 0, z: 1000, r: 1050, w: 120}, BAAN = 270;
const hs = (a, b, c, d) => { let h = (a * 374761393 + b * 668265263 + c * 1274126177 + d * 961748941) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); h = Math.imul(h ^ h >>> 15, 1597334677); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const bar = (b, y) => { const R = REUS[b], d = klem(-y / DIEP, 0, 1.5); return R.b0 * (R.b1 / R.b0) ** d; };
// de zeshoek: hoe ver je van het midden bent, gemeten naar de dichtstbijzijnde zijde
const hexD = (x, z) => { let m = -1e9; for (let i = 0; i < 6; i++) { const a = i * PI / 3; m = max(m, x * cos(a) + z * sin(a)); } return m; };

// ---- wat er in de wereld staat. Alles volgt uit het begingetal, dus dezelfde plek ziet er altijd hetzelfde uit
function toren(s, i, cx, cz, o) {
  const p = s.R.toren[i]; let k = hs(cx, cz, i, s.zaad); if (k > p) return false; const a = hs(cx, cz, i + 10, s.zaad), c = hs(cx, cz, i + 20, s.zaad), e = hs(cx, cz, i + 30, s.zaad);
  o.x = (cx + .2 + .6 * a) * CEL; o.z = (cz + .2 + .6 * c) * CEL; if (i === 0 && abs(o.x) < 130 && o.z > -200 && o.z < 420) return false; // vrij zicht bij het vertrek
  o.r = 62 + e * 48; o.van = LAAG[i] - 350; o.tot = LAAG[i] + 70 + 150 * hs(cx, cz, i + 40, s.zaad); o.v = floor(k / p * 2.999); o.i = i; o.a = k * 91; o.storm = i > 0 && s.R.storm > 0 && hs(cx, cz, i + 50, s.zaad) < s.R.storm; o.k = (cx + 512) * 4096 + (cz + 512) * 4 + i; return true;
}
const hTil = {x: 0, z: 0}; // hulp, geen nieuwe objecten in de lus
// een gasader: zes bollen op een boog die schuin naar beneden loopt. Dieper is meer waard
const WAARD = [1, 2, 3, 4, 5];
function ader(s, i, cx, cz, o) {
  const eerste = i === 0 && cx === 0 && cz === 1; if (!eerste && hs(cx, cz, i + 60, s.zaad) > [.46, .5, .56, .5, .4][i]) return false; const a = hs(cx, cz, i + 70, s.zaad), c = hs(cx, cz, i + 80, s.zaad), e = hs(cx, cz, i + 90, s.zaad);
  o.x = eerste ? 20 : (cx + .15 + .7 * a) * ADER; o.z = eerste ? 500 : (cz + .15 + .7 * c) * ADER; o.y = eerste ? -45 : LAAG[i] - 50 - 210 * e; o.h = eerste ? 0 : hs(cx, cz, i + 100, s.zaad) * 2 * PI; o.b = (hs(cx, cz, i + 110, s.zaad) - .5) * .5; o.w = WAARD[i]; o.i = i; o.k = ((cx + 512) * 1024 + cz + 512) * 4 + i; return true;
}
const bol = (o, j, u) => { const h = o.h + o.b * j, l = j * 30; u.x = o.x + sin(h) * l; u.z = o.z + cos(h) * l; u.y = o.y - j * 5; return u; };
// diamantregen: groepjes van drie die langzaam vallen
function steen(s, cx, cz, j, o) { if (hs(cx, cz, 200, s.zaad) > s.R.dia) return false; o.x = (cx + .1 + .8 * hs(cx, cz, 201 + j, s.zaad)) * 340; o.z = (cz + .1 + .8 * hs(cx, cz, 211 + j, s.zaad)) * 340; const n = 370, p = hs(cx, cz, 221 + j, s.zaad) * n; o.y = -680 - (p + s.t * 13) % n; o.r = floor((p + s.t * 13) / n); o.k = (((cx + 512) * 1024 + cz + 512) * 4 + j) * 64 + o.r % 64; return true; }

// ---- wind: s.wx en s.wz zijn hoe hard je geduwd wordt
function wind(s, x, y, z, o) { baan_(s, x, y, z, o); ReusDiep.zuig(s, x, y, z, o); return o; }
function baan_(s, x, y, z, o) {
  o.x = 0; o.z = 0; o.f = 0; const w = s.R.stroom; if (!w || y > 130) return o;
  if (w === 'vlek') { const dx = x - VLEK.x, dz = z - VLEK.z, d = hypot(dx, dz), f = max(0, 1 - ((d - VLEK.r) / VLEK.w) ** 2) * glad(-330, -240, y); if (f > 0) { o.x = -dz / d * 15 * f; o.z = dx / d * 15 * f; o.f = f; } return o; }
  if (w === 'hex') { const dx = x - HEX.x, dz = z - HEX.z, d = hexD(dx, dz), f = max(0, 1 - ((d - HEX.r) / HEX.w) ** 2) * glad(-420, -300, y); if (f > 0) { let i = 0, m = -1e9; for (let q = 0; q < 6; q++) { const p = dx * cos(q * PI / 3) + dz * sin(q * PI / 3); if (p > m) { m = p; i = q; } } o.x = -sin(i * PI / 3) * 14 * f; o.z = cos(i * PI / 3) * 14 * f; o.f = f; } return o; }
  // Neptunus: brede banen naast elkaar, om en om de andere kant op. Dieper ligt alles een halve baan verschoven
  const q = (x + (y < -520 ? BAAN / 2 : 0)) / BAAN, n = floor(q), f = sin((q - n) * PI) ** .6 * glad(60, -40, y); o.z = (n & 1 ? -1 : 1) * 10 * f; o.f = f; return o;
}

// ---- een vlucht
function nieuw(b, opt = {}) {
  const R = REUS[b], s = {b, R, zaad: (opt.zaad ?? 1) | 0, romp0: opt.romp || 0, t: 0, x: 0, y: SCHIP - 22, z: 0, v: 34, psi: 0, th: 0, rol: 0, jx: 0, jy: 0, st: 1, stT: 0, wilStoot: false, romp: 1, gas: 0, dia: 0, diepst: 0, weg: false, fase: R.ring ? 'ring' : 'vlucht', schok: 0, til: 0, wnd: {x: 0, z: 0, f: 0}, vy: 0, kraakt: 0,
    schip: {x: 0, y: SCHIP, z: 30, psi: 0}, dok: 0, gepakt: new Set(), gebeurt: [], nabij: [], nT: 0, laad: null, flits: 0, laadT: 5, dier: null, dierT: 0, dierN: 0, gezien: false, tel: 0, ballon: opt.ballon || 0, voorbij: 0, u: {x: 0, y: 0, z: 0}, o: {}};
  for (let i = 0; i < 40; i++) s.nabij.push({}); ReusDiep.nieuw(s, opt); if (s.fase === 'ring') ringen(s); return s;
}
const grens = s => ReusDiep.GRENS[s.romp0]; // vanaf deze diepte (0 tot 1) begint de romp te kraken
const meld = (s, k, x) => { if (s.gebeurt.length < 24) s.gebeurt.push(k, x); };
// lading maakt je zwaarder
const last = s => min(1, (s.gas + s.dia * 3 + ReusDiep.nErts(s) * 2) / (90 + 30 * s.dl.vleugel));

// ---- Saturnus begint buiten: een opening in de ringen met brokken ijs eromheen
const RL = 1150; const gang = z => [46 * sin(z / 170) + 18 * sin(z / 71), 22 * sin(z / 130 + 1)];
function ringen(s) {
  const n = 460, r = s.brok = new Float32Array(n * 5); let k = 0; for (let i = 0; i < n * 4 && k < n; i++) { const z = 130 + hs(i, 1, 3, s.zaad) * (RL - 160), a = hs(i, 2, 3, s.zaad) * 2 * PI, d = 26 + hs(i, 3, 3, s.zaad) ** .7 * 200, [gx, gy] = gang(z), g = 1.5 + hs(i, 4, 3, s.zaad) ** 4 * 15, x = gx + cos(a) * d, y = gy + sin(a) * d * .5; if (hypot(x - gx, (y - gy)) < 24 + g) continue; r.set([x, y, z, g, 1], k * 5); k++; } s.nBrok = k; s.y = 0; s.v = 62; s.x = 0; s.z = 0;
}
function ringStap(s, dt) {
  const v = 62 + (s.stT > 0 ? 30 : 0); s.v += (v - s.v) * min(1, dt * 3); s.x = klem(s.x + s.jx * 46 * dt, -150, 150); s.y = klem(s.y + s.jy * 40 * dt, -80, 80); s.z += s.v * dt; s.rol += (s.jx * .8 - s.rol) * min(1, dt * 5); s.th += (s.jy * .45 - s.th) * min(1, dt * 5); s.psi = s.jx * .22;
  for (let i = 0; i < s.nBrok; i++) { const j = i * 5, r = s.brok; if (!r[j + 4] || abs(r[j + 2] - s.z) > 20) continue; const af = hypot(r[j] - s.x, r[j + 1] - s.y, r[j + 2] - s.z); if (r[j + 4] === 1 && af < r[j + 3] + 11 && abs(r[j + 2] - s.z) < 3 && r[j + 3] > 2.4 && af > r[j + 3] + 3.2) { r[j + 4] = 2; ReusDiep.scheer(s, s.x - r[j]); } if (af < r[j + 3] + 3.2) { r[j + 4] = 0; s.romp -= (.035 + r[j + 3] * .006) * (s.sch >= 1 ? .3 : 1); s.vrij = .6; s.reeks = 0; s.schok = 1; s.v *= .7; meld(s, 'bots', i); } }
  if (s.z > RL) { s.fase = 'vlucht'; s.x = 0; s.y = SCHIP - 22; s.z = 0; s.psi = 0; s.th = -.1; s.v = 44; meld(s, 'binnen', 0); }
}

// torens in de buurt, vier keer per tel bijgewerkt
function zoek(s) { let n = 0; const cx = floor(s.x / CEL), cz = floor(s.z / CEL); for (let i = 0; i < NL; i++) { if (s.y > LAAG[i] + 260 || s.y < LAAG[i] - 420) continue; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) if (n < 40 && toren(s, i, cx + a, cz + c, s.nabij[n])) n++; } s.nT = n; }
// 0 tot 1: hoe goed de lucht je hier optilt
function tilt(s, x, y, z) { let b = 0; for (let i = 0; i < s.nT; i++) { const q = s.nabij[i]; if (y < q.van || y > q.tot + 10) continue; const d = hypot(x - q.x, z - q.z) / (q.r * 1.25); if (d < 1) b = max(b, (1 - d ** 3) * (q.storm ? 1.3 : 1) * glad(q.tot + 10, q.tot - 60, y)); } return b; }

function stap(s, dt) {
  s.t += dt; s.tel += dt; if (s.schok > 0) s.schok = max(0, s.schok - dt * 1.7); if (s.stT > 0) s.stT -= dt; else s.st = min(1, s.st + dt / (s.dl.kern ? 3.1 : 5.5));
  if (s.wilStoot) { s.wilStoot = false; if (s.st >= 1 && s.fase !== 'dok' && s.fase !== 'klaar') { s.st = 0; s.stT = s.dl.kern ? .75 : .55; meld(s, 'stoot', 0); } }
  if (s.fase === 'ring') { if (s.vrij > 0) s.vrij -= dt; if (s.reeksT > 0 && (s.reeksT -= dt) <= 0) s.reeks = 0; ringStap(s, dt); if (s.romp <= 0) stuk(s); return; } if (s.fase === 'dok') return dokken(s, dt); if (s.fase !== 'vlucht') return;
  if (s.tel > .22) { s.tel = 0; zoek(s); }
  const d = -s.y / DIEP, L = last(s), W = wind(s, s.x, s.y, s.z, s.wnd);
  // neus: de duim zegt waar je heen wilt, maar zonder vaart zakt hij vanzelf
  const kr = klem((s.v - 12) / 11, 0, 1), wil = s.jy * (s.jy > 0 ? .92 : 1.12), lim = -.38 + kr * 1.35; s.th += (min(wil, lim) - s.th) * min(1, dt * 2.6); s.psi += s.jx * (1.02 + .16 * s.dl.vleugel) * klem(s.v / 42, .62, 1.15) * dt; s.rol += (s.jx * 1.02 - s.rol) * min(1, dt * 3.6);
  const sn = sin(s.th), cs = cos(s.th), hx = sin(s.psi), hz = cos(s.psi), G = 32 * (sn > 0 ? 1 + .45 * L : 1);
  s.v = klem(s.v + (14 + 1.7 * s.dl.vleugel + 1.5 * s.dl.kern - .0079 * s.v * s.v - G * sn + (W.x * hx + W.z * hz) * cs + (s.stT > 0 ? 46 : 0)) * dt, 7, 120);
  // onderin (laag 4) zakt de lucht: omhoog kost daar veel meer
  s.til = tilt(s, s.x, s.y, s.z); let op = s.til * s.R.til - 2.2 * L - 9.5 * glad(1.04, 1.16, d); dier(s, dt); if (s.dier) op = max(op, s.dier.til * 34);
  s.vy = s.v * sn + op; if (s.y > SCHIP + 60) s.vy -= (s.y - SCHIP - 60) * .5; s.x += (hx * cs * s.v + W.x * .8) * dt; s.z += (hz * cs * s.v + W.z * .8) * dt; s.y += s.vy * dt;
  if (s.y < -60) s.weg = true; s.diepst = max(s.diepst, d);
  // druk
  const g = grens(s); let sl = d > -.02 ? (.0011 + .0027 * max(0, d)) * s.R.slijt * (1 - .1 * s.romp0) : 0; s.kraakt = klem((d - g) / .54, 0, 1.4); if (s.kraakt > 0) sl += .004 + .063 * s.kraakt ** 1.5; s.romp -= sl * dt;
  pakken(s); ReusDiep.stap(s, dt); if (s.R.storm && s.y < -160) onweer(s, dt); schip(s, dt); if (typeof ReusBots !== 'undefined') ReusBots.na(s, dt); if (s.romp <= 0) stuk(s);
}
function stuk(s) { s.romp = 0; s.fase = 'klaar'; s.goed = false; meld(s, 'stuk', 0); }

function pakken(s) {
  const PR = 21 * ReusDiep.MAG[s.dl.magneet], o = s.o, u = s.u, cx = floor(s.x / ADER), cz = floor(s.z / ADER); for (let i = 0; i < NL; i++) { if (s.y > LAAG[i] + 20 || s.y < LAAG[i] - 330) continue; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { if (!ader(s, i, cx + a, cz + c, o)) continue; if (hypot(o.x - s.x, o.z - s.z) > 230) continue; for (let j = 0; j < NB; j++) { bol(o, j, u); if (abs(u.y - s.y) > PR + 3) continue; const k = o.k * 8 + j; if (hypot(u.x - s.x, u.y - s.y, u.z - s.z) < PR && !s.gepakt.has(k)) { s.gepakt.add(k); s.gas += o.w; meld(s, 'gas', o.w); } } } }
  if (s.R.dia && s.y < -620) { const qx = floor(s.x / 340), qz = floor(s.z / 340); for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) for (let j = 0; j < 3; j++) if (steen(s, qx + a, qz + c, j, o) && hypot(o.x - s.x, o.y - s.y, o.z - s.z) < PR) { const k = -1 - o.k; if (!s.gepakt.has(k)) { s.gepakt.add(k); s.dia++; meld(s, 'dia', 1); } } }
}
// onweer: een plek gloeit op en er komt een kooi van vonken omheen (wie erin blijft wordt geraakt), en dan pas slaat het in.
// Meestal in een onweerswolk bij je in de buurt, en dieper ook recht voor je neus
const LAAD = 2.4; function onweer(s, dt) {
  if (s.flits > 0) s.flits = max(0, s.flits - dt * 3.2); const diep = klem(-s.y / 1000, 0, 1.1);
  if (s.laad) { const q = s.laad; q.t -= dt; if (q.t <= 0) { s.flits = 1; const dx = s.x - q.x, dz = s.z - q.z, d = hypot(dx, dz); meld(s, 'bliksem', d); if (d < q.R) ReusDiep.klap(s, 'bliksem', dx, 6, dz) && meld(s, 'raak', 0); else if (d < q.R + 30) ReusDiep.scheer(s, dx * cos(s.psi) - dz * sin(s.psi)); s.laatst = q; s.laad = null; s.laadT = (4.6 - 2.9 * diep) * (.7 + .8 * hs(floor(s.t * 10), 7, 7, s.zaad)); } return; }
  s.laadT -= dt; if (s.laadT > 0) return; let b = null, m = 260; for (let i = 0; i < s.nT; i++) { const q = s.nabij[i]; if (!q.storm || s.y < q.van || s.y > q.tot + 60) continue; const d = hypot(q.x - s.x, q.z - s.z); if (d < m) { m = d; b = q; } }
  if (b && m < 170 || b && diep < .3) s.laad = {x: b.x, z: b.z, tot: b.tot, r: b.r, R: b.r + 30, t: LAAD, k: b.k}; else if (diep > .3) { const f = max(70, s.v * LAAD * .95), a = (hs(floor(s.t * 10), 9, 7, s.zaad) - .5) * 60; s.laad = {x: s.x + sin(s.psi) * f + cos(s.psi) * a, z: s.z + cos(s.psi) * f - sin(s.psi) * a, tot: s.y + 240, r: 44, R: 46 + 14 * diep, t: LAAD, k: -1}; } if (s.laad) meld(s, 'laadt', m); else s.laadT = .6;
}
// het reusachtige dier: eerst alleen een schaduw ver onder je. Kom je echt diep, dan stijgt het langs je op. De lucht boven zijn rug tilt je mee
const DL = 430; function dier(s, dt) {
  const d = -s.y / DIEP; let q = s.dier; if (!q) { s.dierT += dt; if (d > .36 && (s.dierN === 0 || s.dierT > (d > .66 ? 9 : 24))) { const dicht = d > .62 && s.dierN > 0, k = s.dierN & 1 ? -1 : 1; q = s.dier = {dicht, psi: s.psi + k * (dicht ? .1 : 1.3), t: 0, d: dicht ? 26 : 22, y: dicht ? s.y - 250 : s.y - 70, til: 0, k, v: dicht ? 40 : 46, x: 0, z: 0, af: 1e9}; const a = dicht ? 0 : -400, vo = dicht ? 235 : 640; q.x = s.x + sin(s.psi) * vo + sin(q.psi) * a; q.z = s.z + cos(s.psi) * vo + cos(q.psi) * a; s.dierN++; s.dierT = 0; meld(s, 'dier', dicht ? 1 : 0); } return; }
  q.t += dt; q.x += sin(q.psi) * q.v * dt; q.z += cos(q.psi) * q.v * dt; if (q.dicht) { const doel = max(-1500, min(-430, s.y - 58)); if (q.t > q.d * .65) q.v += 9 * dt; else q.v += (max(24, s.v * cos(s.th)) - q.v) * min(1, dt * .8); q.y += (q.t < q.d * .72 ? (doel - q.y) * .5 : -34) * dt; q.psi += klem(atan2(sin(s.psi - q.psi), cos(s.psi - q.psi)), -.12, .12) * dt; }
  if (q.schrik > 0) { q.schrik -= dt; q.y += (q.sk || 0) * 17 * q.schrik * dt; q.psi += (q.zw || 0) * .16 * q.schrik * dt; q.v += 6 * dt; } // aangeraakt: hij zakt of zwenkt weg
  const dx = s.x - q.x, dz = s.z - q.z, lz = dx * sin(q.psi) + dz * cos(q.psi), lx = dx * cos(q.psi) - dz * sin(q.psi), h = s.y - q.y; q.af = hypot(lx, h, max(0, abs(lz) - DL / 2)); q.til = q.dicht && abs(lx) < 105 && abs(lz) < DL * .62 && h > -10 && h < 130 ? (1 - (lx / 105) ** 2) * glad(130, 60, h) : 0; if (q.dicht && q.af < 170 && !s.gezien) { s.gezien = true; meld(s, 'gezien', 0); } if (q.dicht && abs(lx) < 30 && abs(lz) < DL * .4 && h < 26 && h > -30) s.y += (26 - h) * min(1, dt * 4); if (q.t > q.d && (q.af > 260 || q.t > q.d + 14)) s.dier = null;
}
// het moederschip wacht boven de wolken, altijd een stukje voor je uit
function schip(s, dt) {
  const q = s.schip; if (s.y < -45) { q.x = s.x + sin(s.psi) * 330; q.z = s.z + cos(s.psi) * 330; q.psi = s.psi; } else { q.x += sin(q.psi) * 16 * dt; q.z += cos(q.psi) * 16 * dt; const d = hypot(q.x - s.x, q.z - s.z); if (d > 420 && s.weg) { const f = min(1, dt * .5); q.x += (s.x + sin(s.psi) * 300 - q.x) * f; q.z += (s.z + cos(s.psi) * 300 - q.z) * f; } }
  if (s.weg && s.y > 55 && hypot(q.x - s.x, q.y - s.y, q.z - s.z) < 150) { s.fase = 'dok'; s.dok = 0; s.dx = s.x; s.dy = s.y; s.dz = s.z; meld(s, 'dok', 0); }
}
function dokken(s, dt) { const q = s.schip; s.dok = min(1, s.dok + dt / 2.6); const f = s.dok * s.dok * (3 - 2 * s.dok), ex = q.x, ey = q.y - 13, ez = q.z; s.x = s.dx + (ex - s.dx) * f; s.y = s.dy + (ey - s.dy) * f; s.z = s.dz + (ez - s.dz) * f; const a = atan2(sin(q.psi - s.psi), cos(q.psi - s.psi)); s.psi += a * min(1, dt * 2); s.th *= 1 - min(1, dt * 3); s.rol *= 1 - min(1, dt * 3); s.v += (12 - s.v) * min(1, dt * 2); if (s.dok >= 1) { s.fase = 'klaar'; s.goed = true; meld(s, 'thuis', 0); } }
return {REUS, LAAD, LAAG, DIEP, SCHIP, CEL, ADER, NB, VLEK, HEX, BAAN, RL, DL, hs, klem, glad, bar, hexD, toren, ader, bol, steen, wind, tilt, nieuw, stap, grens, last, gang};
})();
