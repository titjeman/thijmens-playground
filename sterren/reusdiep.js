// Wolkenvaart, wat er in de weg hangt en wat er per laag te halen is. Alleen rekenwerk, geen beeld: de bot gebruikt precies dit.
// Alles verschijnt een kleine zeven tellen voor je neus en blijft dan staan (of valt, of trekt). Zo zie je het altijd aankomen.
// Twee dingen die altijd gelden: buit straalt en draait, gevaar is donker en kleurt aan de rand rood zodra je erop afvliegt (reusgevaar.js).
const ReusDiep = (() => {
const {min, max, abs, sin, cos, hypot, floor, PI} = Math, klem = (x, a, b) => x < a ? a : x > b ? b : x, glad = (a, b, x) => { x = klem((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
// welke lagen en elementen een reus heeft, staat in reuslagen.js. Elk mineraal hangt al ver voor je in de lucht, dus je ziet het aankomen en kiest een lijn
const RL = ReusLagen, E = Object.fromEntries(Object.keys(RL.L).map(b => [b, RL.L[b].e])), NIEUW = ['ammoniakijs', 'methaanijs', 'zwavelijs', 'helium3', 'kernvonk', 'ijs'];
const MAG = [1, 1.35, 1.7], NH = 34, NE = 34, VER = 245, ZICHT = 780, MR = 118, MW = 125, MH = 84;
const KLAP = {ijs: .2, cel: .15, kristal: .17, dbrok: .21, kwal: .05, wervel: .15, muur: .2, bliksem: .16};
function nieuw(s, opt) {
  s.dl = {vleugel: 0, magneet: 0, schild: 0, kern: 0, ...(opt.deel || {})}; s.e = {}; s.hin = Array.from({length: NH}, () => ({k: ''})); s.erts = Array.from({length: NE}, () => ({aan: false})); s.hT = 3; s.eT = 1; s.sl = {x: 0, y: 0, z: 0}; s.tol = 0; s.vrij = 0; s.reeks = 0; s.reeksT = 0; s.sch = s.dl.schild; s.schT = 0; s.laag = -1; s.puls = 0; s.school = null; s.scT = 14; s.rn = (s.zaad * 7919 + 13) % 2147483646 + 1; s.klappen = 0; s.scheren = 0; s.eerst = !!opt.eerst; s.gn = 0; s.kt = 13; s.ijs = 0; s.surf = 0; s.surfs = 0; s.lading = 0; s.mee = 0; s.vlT = 4;
}
const rnd = s => (s.rn = s.rn * 16807 % 2147483647) / 2147483647;
const meld = (s, k, x) => { if (s.gebeurt.length < 28) s.gebeurt.push(k, x); };
const buit = (s, k, n = 1) => { if (k === 'diamant') { s.dia += n; meld(s, 'dia', n); } else { s.e[k] = (s.e[k] || 0) + n; meld(s, 'erts', k); } };
const nErts = s => { let n = 0; for (const k in s.e) n += s.e[k]; return n; };

// ---- neerzetten. a = opzij, h = omhoog, ver = hoe ver voor je. De plek volgt je neus, dus je moet echt sturen
const P = {x: 0, y: 0, z: 0}; function voor(s, ver, a, h) { const th = klem(s.th, -.5, .4), f = cos(th) * ver, c = cos(s.psi), q = sin(s.psi); P.x = s.x + q * f + c * a; P.z = s.z + c * f - q * a; P.y = klem(s.y + sin(th) * ver + h, 35 - RL.L[s.b].bodem * 1000, -46); return P; }
function hang(s, k, ver, a, h, r, q = 1) { let o = null; for (const x of s.hin) if (!x.k) { o = x; break; } if (!o) return null; voor(s, ver, a, h); o.k = k; o.x = P.x; o.y = P.y; o.z = P.z; o.r = r; o.q = q; o.t = 0; o.g = 0; o.raak = 0; o.vn = -1; o.m = 1e9; o.af = 0; o.gv = 0; o.zd = rnd(s); o.id = ++s.gn; o.nx = sin(s.psi); o.nz = cos(s.psi); return o; }
const los = (s, n, k, r0, r1, q) => { let i0 = rnd(s) < .5 ? -1 : 1; for (let i = 0; i < n; i++) { const r = r0 + (r1 - r0) * rnd(s), a = i ? i0 * (44 + 27 * ((i + 1) >> 1) + 12 * rnd(s)) * (i & 1 ? 1 : -1) : (rnd(s) - .5) * 22; hang(s, k, VER + i * 26 * rnd(s), a, (rnd(s) - .5) * (i ? 64 : 14), r, q); } };
const muur = s => { const o = hang(s, 'muur', VER, 0, 0, MW); if (o) { o.gx = (rnd(s) - .5) * 104; o.gy = (rnd(s) - .5) * 52; o.gr = 25 - 10 * klem(-s.y / 1200, 0, 1); } return o; };
function groep(s, d) {
  d = RL.maat(s.b, d);
  const b = s.b, r = rnd(s), n = 1 + floor(rnd(s) * (1 + d * 3.6)), tel = k => s.hin.reduce((a, o) => a + (o.k === k ? 1 : 0), 0);
  if (d > .13 && r < .15) { const m = 3 + floor(rnd(s) * 3), a = (rnd(s) - .5) * 30, w = rnd(s) < .5 ? 0 : 1; for (let i = 0; i < m; i++) hang(s, 'kwal', VER - 20 + i * 7, a + (w ? (i - m / 2) * 26 : sin(i * 2) * 8), w ? sin(i) * 9 : (i - m / 2) * 24, 6.5 + 2.5 * rnd(s)); return; }
  if (b === 'Jupiter') { if (d > .5) los(s, min(3, n), 'cel', 12, 16 + 8 * d, .8); if (tel('wervel') < 2) hang(s, 'wervel', VER + 20, (rnd(s) - .5) * 70, 0, 13 + 5 * d); return; }
  if (b === 'Saturn') { if (d > .42 && r < .62 && !tel('muur')) return muur(s); return los(s, n, 'ijs', 13, 21 + 10 * d, .85); }
  if (b === 'Uranus') return los(s, n + (d > .6 ? 1 : 0), 'kristal', 11, 15 + 7 * d, 1.75);
  if (d > .42) los(s, d > 1.04 ? 3 + floor(rnd(s) * 2) : 1, 'dbrok', 11, 15 + 7 * d, 1.1); if ((r < .55 || d < .36) && !tel('muur')) return muur(s); los(s, n, 'dbrok', 11, 15 + 8 * d, 1.1);
}
// een ader van mineralen, ver weg en een stuk naast je lijn. De diepte kiest hij rond waar je heen vliegt, soms net een laag dieper: dat lokt. Dieper staan er wachters naast
function ader(s, d, kant = rnd(s) < .5 ? -1 : 1) {
  const Q = RL.L[s.b], wil = klem(d - sin(s.th) * .16 + (rnd(s) - .35) * .2, .04, Q.bodem - .05), i = RL.laag(s.b, wil), [b0, b1] = Q.band[i], y = -klem(wil, b0, b1) * 1000, f = i / (Q.n - 1), n = 4 - floor(f * 2.4), a = kant * (50 + 150 * rnd(s)), ver = ZICHT * (.86 + .14 * rnd(s)), hx = sin(s.psi), hz = cos(s.psi);
  return strook(s, i, s.x + hx * ver + hz * a, y, s.z + hz * ver - hx * a, s.psi + (rnd(s) - .5) * .9, n, true); }
function strook(s, i, x, y, z, p, n, wacht) {
  const Q = RL.L[s.b]; let j = 0; for (const q of s.erts) { if (q.aan) continue; q.aan = true; q.i = i; q.k = Q.e[i]; const l = (j - (n - 1) / 2) * 21; q.x = x + sin(p) * l; q.y = y + sin(j * 1.4) * 5; q.z = z + cos(p) * l; q.t = 0; q.zd = rnd(s); if (++j >= n) break; }
  const k = {Jupiter: 'cel', Saturn: 'ijs', Uranus: 'kristal', Neptune: 'dbrok'}[s.b]; if (wacht && i > 0) for (let w = 0; w < min(3, i + 1); w++) { const o = hang(s, k, 200, 0, 0, 9 + 5 * rnd(s), k === 'kristal' ? 1.75 : 1); if (!o) break; const h = p + PI / 2 * (w & 1 ? -1 : 1), r = o.r + 23 + 8 * rnd(s); o.x = x + sin(h) * r + sin(p) * (w - 1) * 26; o.z = z + cos(h) * r + cos(p) * (w - 1) * 26; o.y = y + (rnd(s) - .5) * 26; }
  if (s.school) { s.school.x = x; s.school.z = z; s.school.y = y; s.school.doel = 1; } return j; }

// ---- geraakt: een klap, je wordt weggeslingerd en verliest vaart. Een halve tel later kun je weer sturen. rx, ry, rz = de kant op waar je heen vliegt
function klap(s, k, rx, ry, rz) {
  if (s.vrij > 0) return false; let sch = KLAP[k] * (1 + 1.6 * max(0, RL.maat(s.b, -s.y / 1000) - .5)); s.vrij = 1.15; if (k !== 'kwal') s.reeks = 0; if (s.sch >= 1 && k !== 'kwal') { s.sch--; sch *= k === 'bliksem' ? 0 : .25; meld(s, 'schild', 0); }
  s.romp -= sch * (1 - .06 * s.romp0); s.klappen++; (s.soort ??= {})[k] = (s.soort[k] || 0) + 1; s.schok = k === 'kwal' ? .35 : 1; s.v = max(16, s.v * (k === 'kwal' ? .8 : .58)); const l = hypot(rx, ry, rz) || 1, f = k === 'kwal' ? 14 : 44; s.sl.x = rx / l * f; s.sl.y = ry / l * f * .7; s.sl.z = rz / l * f; const zij = rx * cos(s.psi) - rz * sin(s.psi); s.tol = (zij < 0 ? -1 : 1) * (k === 'kwal' ? .4 : 1); meld(s, 'klap', k); return true;
}
// rakelings erlangs: vaart, een stuk van je stoot terug en wat extra gas. Een paar op rij levert steeds meer op, en elke derde een stukje van het element van deze laag
function scheer(s, kant = 0) { if (s.vrij > 0) return; s.reeks = s.reeksT > 0 ? min(5, s.reeks + 1) : 1; s.reeksT = 9; s.scheren++; s.v = min(110, s.v + 11); s.st = min(1, s.st + .3); s.gas += s.reeks; s.skant = kant; meld(s, 'scheer', s.reeks); const i = RL.laag(s.b, -s.y / 1000); if (s.reeks % 3 === 0 && i >= 0 && s.fase === 'vlucht') buit(s, E[s.b][i]); }

const W0 = {x: 0, z: 0}; // een wervel trekt je naar binnen en draait je rond
function zuig(s, x, y, z, o) { if (s.b !== 'Jupiter') return; for (const q of s.hin) { if (q.k !== 'wervel' || abs(y - q.y) > 190) continue; const dx = x - q.x, dz = z - q.z, d = hypot(dx, dz); if (d > MR || d < 1) continue; const f = (1 - d / MR) * q.g; o.x += (-dz * 25 - dx * 16) / d * f; o.z += (dx * 25 - dz * 16) / d * f; o.f = max(o.f, f); } }

function stap(s, dt) {
  const d = -s.y / 1000, dm = RL.maat(s.b, d), hx = sin(s.psi), hz = cos(s.psi); if (s.vrij > 0) s.vrij -= dt; if (s.reeksT > 0 && (s.reeksT -= dt) <= 0) s.reeks = 0; s.puls = max(0, s.puls - dt * .55); const dem = Math.exp(-dt * 2.6); s.x += s.sl.x * dt; s.y += s.sl.y * dt; s.z += s.sl.z * dt; s.sl.x *= dem; s.sl.y *= dem; s.sl.z *= dem; s.psi += s.tol * 1.1 * dt; s.tol *= dem; if (s.sch < s.dl.schild && (s.schT += dt) > 34) { s.schT = 0; s.sch++; meld(s, 'schildterug', 0); }
  const L = RL.laag(s.b, d); if (L > s.laag) { s.laag = L; s.puls = 1; meld(s, 'laag', L); s.eT = min(s.eT, 1.2); }
  // nieuwe hindernissen en aders. Bovenin rustig, en in je allereerste vlucht nog wat rustiger
  if (dm > (s.eerst ? .22 : .13) && (s.hT -= dt) <= 0) { groep(s, d); s.hT = (s.eerst ? 8 : 5 - 2.5 * klem(dm, 0, 1) - 6 * klem(dm - 1.02, 0, .15)) * (.8 + .4 * rnd(s)); }
  // steeds twee aders tegelijk, links en rechts en op een andere hoogte: je haalt er één
  if (d > -.04 && (s.eT -= dt) <= 0) { const k = rnd(s) < .5 ? -1 : 1; ader(s, max(.02, d), k); ader(s, max(.02, d), -k); s.eT = (13 + 9 * min(1, dm / 1.2)) * (.85 + .3 * rnd(s)); }
  // meevliegers: een schooltje dat naast je komt vliegen, je wat vaart geeft en naar de volgende ader wijst. Verzonnen
  if (s.school) { const q = s.school; q.t += dt; if (q.t > q.d || d < .04) s.school = null; else s.v += 5 * dt * (q.t > 1 ? 1 : 0); } else if (d > .1 && (s.scT -= dt) <= 0) { s.school = {t: 0, d: 15, k: rnd(s) < .5 ? -1 : 1, doel: 0, x: 0, y: 0, z: 0}; s.scT = 30 + 14 * rnd(s); s.eT = min(s.eT, 1.6); meld(s, 'school', 0); }
  for (const o of s.hin) {
    if (!o.k) continue; o.t += dt; const dx = s.x - o.x, dy = s.y - o.y, dz = s.z - o.z, vr = -(dx * hx + dz * hz), af = hypot(dx, dy, dz); if (vr < -150 || af > 980 || o.t > 40) { o.k = ''; continue; }
    if (o.k === 'dbrok') o.y -= 15 * dt; else if (o.k === 'wervel') { o.x += cos(s.zaad + o.id) * 6 * dt; o.z += sin(s.zaad + o.id) * 6 * dt; o.y += (s.y - o.y) * min(1, dt * .6); } else if (o.k === 'kwal') o.y += sin(s.t * .9 + o.zd * 6) * 2.4 * dt;
    if (o.raak && o.k === 'wervel') { if ((o.g -= dt * 1.2) <= 0) o.k = ''; continue; } // een geraakte wervel waait uit
    // kristallen stollen pas als je dichterbij komt: eerst een glinstering, dan staat het er
    o.g = o.k === 'kristal' ? max(o.g, .12 + .88 * glad(225, 140, af)) : min(1, o.g + dt * (o.k === 'muur' || o.k === 'wervel' ? .7 : 1.3)); const r = o.r * o.g;
    if (o.k === 'muur') { // een gordijn van wind of hagel met een gat erin
      const n = dx * o.nx + dz * o.nz, a = dx * o.nz - dz * o.nx, in_ = hypot(a - o.gx, dy - o.gy); if (!o.af && o.vn < 0 && n >= 0) { o.af = 1; if (abs(a) < MW && abs(dy) < MH) { if (in_ < o.gr) scheer(s); else klap(s, 'muur', -o.nx * .8 + o.nz * (a < o.gx ? -.6 : .6), .1, -o.nz * .8 - o.nx * (a < o.gx ? -.6 : .6)); } } o.vn = n; o.gv = !o.af && n < 0 && n > -190 && abs(a) < MW + 20 && in_ > o.gr ? glad(190, 70, -n) : 0; continue; }
    const wv = o.k === 'wervel', c = wv ? hypot(dx, dz) : hypot(dx, dy / o.q, dz); if (c < o.m) o.m = c; if (o.k !== 'kwal' && c < r + 3.4 && (!wv || abs(dy) < 170)) { if (klap(s, o.k, dx, wv ? 14 : dy, dz)) { o.af = 1; o.raak = s.t; if (o.k === 'kwal') o.k = ''; continue; } }
    if (!o.af && vr < -2) { o.af = 1; if (o.k !== 'kwal' && o.m < r + (wv ? 30 : 15)) scheer(s, dx * hz - dz * hx); }
    // gevaar: ligt het binnen drie tellen op je lijn?
    { const vx = hx * cos(s.th) * s.v, vz = hz * cos(s.th) * s.v, vy = s.vy, vv = vx * vx + vy * vy + vz * vz, t = klem(-(dx * vx + dy * vy + dz * vz) / vv, 0, 4), m = hypot(dx + vx * t, wv ? 0 : (dy + vy * t) / o.q, dz + vz * t), g = !o.af && t > 0 && m < r + 12 ? glad(3.6, 1.6, t) : 0; o.gv += (g - o.gv) * min(1, dt * 7); }
  }
  const mg = MAG[s.dl.magneet]; for (const q of s.erts) { if (!q.aan) continue; q.t += dt; const dx = s.x - q.x, dy = s.y - q.y, dz = s.z - q.z, a = hypot(dx, dy, dz); if (a > 1150 || q.t > 48 || q.t > 6 && dx * hx + dz * hz > 190) { q.aan = false; continue; } if (q.k === 'diamant') q.y -= 3.2 * dt; if (a < 46 * mg) { const f = min(1, dt * (s.dl.magneet ? 3.4 : 1.6)); q.x += dx * f; q.y += dy * f; q.z += dz * f; } if (a < 15 * mg) { q.aan = false; buit(s, q.k); } }
}
return {E, MAG, NIEUW, MR, MW, MH, NH, NE, strook, ader, nieuw, stap, klap, scheer, zuig, nErts, buit, groep, ader};
})();
