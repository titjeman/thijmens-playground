// Vondsten: tien tot vijftien plekken per landing, en ze liggen waar het landschap ze laat zien: op een rand, onder in een kuil, tegen een rotswand, aan het water of midden in een gevaarlijke plek.
// Vlak bij de lander ligt niets. Hoe verder en gevaarlijker, hoe zeldzamer. Alles is lopend te bereiken: dat rekent kaart() na.
const Vondsten = (() => {
const {min, max, floor, ceil, hypot, sin, cos, abs, PI, round, atan2} = Math, DICHTBIJ = 26, VER = 165, CEL = 2.5, HELLING = .95, AANTAL = [12, 13, 14], MEEST = 15;
const stof = s => s.dk.filter(q => q.s === 'stof' && !q.gelegd);
// welke vakjes van tweeënhalve meter kun je vanaf je landingsplek lopend halen, heen en ook weer terug
function kaart(s) {
  const R = min(s.rand - 6, s.rand * .9 + 4, VER + 8), n = ceil(R / CEL) * 2 + 1, m = (n - 1) / 2, dicht = new Uint8Array(n * n), h = s.kaartH ??= new Float32Array(n * n).fill(NaN), nieuw = new Uint8Array(n * n), op = new Uint8Array(n * n), w = s.decor?.meer, k_ = (x, z) => (floor(z / CEL + .5) + m) * n + floor(x / CEL + .5) + m;
  for (const q of s.blok) if (q[3] || q[2] >= .8) { const r = q[2] + .7, a = ceil(r / CEL); for (let i = -a; i <= a; i++) for (let j = -a; j <= a; j++) { const x = (floor(q[0] / CEL + .5) + i) * CEL, z = (floor(q[1] / CEL + .5) + j) * CEL; if (abs(x) < R && abs(z) < R && hypot(x - q[0], z - q[1]) < r) dicht[k_(x, z)] = 1; } }
  // Wand.vrij is duur: alleen vragen waar een wand binnen bereik loopt. Op Mars scheelt dat vier vijfde van de rekentijd
  const bij = s.muren?.length ? new Uint8Array(n * n) : null; for (const [ax, az, bx, bz, d] of s.muren || []) { const r = d + 3.2, i1 = min(m, ceil((max(ax, bx) + r) / CEL)), j1 = min(m, ceil((max(az, bz) + r) / CEL)); for (let i = max(-m, floor((min(ax, bx) - r) / CEL)); i <= i1; i++) for (let j = max(-m, floor((min(az, bz) - r) / CEL)); j <= j1; j++) bij[(j + m) * n + i + m] = 1; }
  const H = (k, x, z) => { if (h[k] !== h[k]) h[k] = s.H(x, z); if (!nieuw[k]) { nieuw[k] = 1; if (hypot(x, z) > R || w && hypot(x - w[0], z - w[1]) < w[2] - 1 && h[k] < (s.decor.meerH ?? 1e9) || s.decor?.heet && s.decor.heet(x, z) > 50 || bij?.[k] && !Wand.vrij(s, x, z)) dicht[k] = 1; } return h[k]; };
  const X0 = floor(s.x / CEL + .5), Z0 = floor(s.z / CEL + .5), Q = [[X0, Z0]]; op[(Z0 + m) * n + X0 + m] = 1; H((Z0 + m) * n + X0 + m, X0 * CEL, Z0 * CEL);
  for (let a = 0; a < Q.length; a++) { const [i, j] = Q[a], y = h[(j + m) * n + i + m]; for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + p, J = j + q; if (abs(I) >= m || abs(J) >= m) continue; const k = (J + m) * n + I + m; if (op[k]) continue; const v = H(k, I * CEL, J * CEL); if (dicht[k] || abs(v - y) > HELLING * CEL) continue; op[k] = 1; Q.push([I, J]); } }
  // vrij: ook de vakjes eromheen horen erbij, dan loopt er niets klem
  return (x, z, ruim = 1) => { if (hypot(x, z) > R - 4) return false; const i = floor(x / CEL + .5), j = floor(z / CEL + .5); let n_ = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) n_ += op[(j + b + m) * n + i + a + m]; return op[(j + m) * n + i + m] && n_ >= (ruim ? 6 : 4); };
}
// wat voor plek is dit? [soort, hoe goed]
function soort(s, x, z) {
  const y = s.H(x, z); let g = 0, hel = 0; for (let k = 0; k < 8; k++) { const a = k * PI / 4; g += s.H(x + cos(a) * 9, z + sin(a) * 9); hel = max(hel, abs(s.H(x + cos(a) * 1.2, z + sin(a) * 1.2) - y)); } const d = y - g / 8, w = s.decor?.meer, l = [['', 0]];
  if (d > .7) l.push(['rand', min(2.4, .8 + d * .6)]); if (d < -.7) l.push(['kuil', min(2.4, .8 - d * .6)]);
  for (const q of s.blok) if (q[2] >= 1.7) { const e = hypot(q[0] - x, q[1] - z) - q[2]; if (e > .9 && e < 3) { l.push(['wand', 1.5 + min(.8, q[2] * .15)]); break; } }
  for (const q of s.ov?.zones || []) if (hypot(q.x - x, q.z - z) < q.r * .7) { l.push(['gevaar', 2.5]); break; }
  if (w) { const e = hypot(w[0] - x, w[1] - z) - w[2]; if (e > .5 && e < 5) l.push(['water', 2]); }
  const b = l.sort((p, q) => q[1] - p[1])[0]; return [b[0], b[1] - hel * 1.6];
}
const vrijVan = (s, x, z) => s.dk.every(q => q.weg && !q.glim2 || hypot(q.x - x, q.z - z) > (q.s === 'stof' ? 13 : (q.ver || 1.6) + 3.5)) && !(s.ex?.fase < 5 && hypot(s.ex.x - x, s.ex.y - z) < 7) && hypot(s.x - x, s.z - z) > 14 && !(s.dr && Draad.raakt(s, x, z, 2)) && !Dieper.raakt(s, x, z, 2);
function begin(s) {
  s.kan = null; if (s.tocht === 'blij') return; const kan = s.kan = kaart(s); s.kaartH = null;
  // boven op een rots: alleen als je er aan minstens één kant naast kunt staan
  for (const q of stof(s)) if (q.hoog && ![0, 1, 2, 3, 4, 5, 6, 7].some(k => kan(q.x + cos(k * PI / 4) * 3, q.z + sin(k * PI / 4) * 3, 0))) { s.S.remove(q.g); s.dk.splice(s.dk.indexOf(q), 1); }
  const R = s.toeval, z = Expeditie.zwaarte(s.p), L = Mineralen.lijst(s.p), vl = +Smid.s.vl || 0, eerst = s.tocht === 'eerste', e = s.ex, al = stof(s);
  const pronk = s.lees ? Pronk.nog(s.p) : 0, nacht = !eerst && vl > 1 && !e?.lief ? 2 : 0, n0 = max(0, min(MEEST, AANTAL[z] + (R() < .5 ? 1 : 0)) - al.length - pronk - nacht), weg = opWeg(s, kan, al, R, n0), n = n0 - weg.length; if (!n) return;
  // plekken: van dichtbij naar ver, elke keer de sprekendste van een handvol, en niet steeds dezelfde soort
  const P = [], teller = {}, tot = min(s.rand * .84, eerst ? 104 : VER);
  for (let i = 0; i < n; i++) { const r0 = DICHTBIJ + 4 + (tot - DICHTBIJ - 8) * ((i + .5) / n) ** .85; let best = null, bs = -1e9; for (let u = 0; u < 70 || !best && u < 900; u++) { const los = u > 160, r = los ? DICHTBIJ + R() * (tot - DICHTBIJ) : r0 * (.86 + R() * .28), a = R() * 2 * PI; let x = sin(a) * r, y = cos(a) * r;
      if (!los && u % 3 === 1) { const l = s.blok.filter(q => q[2] >= 1.7 && abs(hypot(q[0], q[1]) - r0) < 14); if (l.length) { const q = l[floor(R() * l.length)]; x = q[0] + sin(a) * (q[2] + 1.9); y = q[1] + cos(a) * (q[2] + 1.9); } } else if (!los && u % 3 === 2) { const l = (s.ov?.zones || []).filter(q => abs(hypot(q.x, q.z) - r0) < 16); if (l.length) { const q = l[floor(R() * l.length)], w = R() * q.r * .5; x = q.x + sin(a) * w; y = q.z + cos(a) * w; } }
      if (hypot(x, y) < DICHTBIJ || !kan(x, y, u < 500) || !vrijVan(s, x, y) || P.some(q => hypot(q.x - x, q.z - y) < (los ? 13 : 17))) continue; const [k, v] = soort(s, x, y), w = v - (k ? (teller[k] || 0) * .7 : 0); if (w > bs) { bs = w; best = {x, z: y, k}; } }
    if (best) { P.push(best); teller[best.k] = (teller[best.k] || 0) + 1; } }
  // wat er ligt: elke grondstof van deze wereld minstens één keer, de rest naar kans. Het zeldzaamste gaat naar de verste en gevaarlijkste plekken
  const trek = l => { let r = R() * l.reduce((a, i) => a + L[i], 0); for (const i of l) if ((r -= L[i]) <= 0) return i; return l[0]; }, alle = Object.keys(L).filter(i => Mineralen.L[i].s), heb = new Set([...al, ...weg].map(q => q.k)), ids = [];
  for (const k of new Set(alle.map(i => Mineralen.L[i].s))) if (!heb.has(k)) ids.push(trek(alle.filter(i => Mineralen.L[i].s === k))); while (ids.length < P.length) { const a = trek(alle), b = trek(alle); ids.push(Mineralen.raar(b) > Mineralen.raar(a) && R() < .5 ? b : a); } ids.length = P.length; ids.sort((a, b) => Mineralen.raar(a) - Mineralen.raar(b)); P.sort((a, b) => waarde(a) - waarde(b));
  // de aders: zwaar, zeldzaam, en het loshakken hoort de jager
  const top = Mineralen.zeldzaam(s.p), na = eerst || vl < 1 ? 1 : [1, 2, 3][z] + (Soorten.nu(s.p).buit > 1.3 ? 1 : 0) + (Bezig.heeft('magneet') ? 1 : 0), l = [];
  P.forEach((p, i) => { const ader = i >= P.length - na, id = ader && (P.length - 1 - i) % 2 === 0 ? top : ids[i], q = s.erts(id, ader ? 5 + z : 3 + floor(R() * 1.4 + i / P.length * 1.6), p.x, p.z, ader ? {ader: 1, groot: 1.4} : {}); q.plek = p.k; l.push(q); });
  if (e) e.nest = l.filter(q => q.ader); return l;
}
// je eerste tochten: van wat je werkplaats vraagt (Maken.zeker) ligt er ruim genoeg langs de weg naar je doel. Zo kom je nooit met lege handen thuis
function opWeg(s, kan, al, R, ruimte) {
  const wil = Maken.zeker(s.p), q = s.site || (s.ex && s.ex.fase < 9 ? {x: s.ex.x, z: s.ex.y} : null), a0 = q ? atan2(q.x, q.z) : s.vast?.yaw ?? .12, ver = max(62, min(110, q ? hypot(q.x, q.z) * .92 : 80)), ids = [], u = [];
  for (const k in wil) { let n = wil[k] * 1.4 - al.filter(o => o.k === k && hypot(o.x, o.z) < 90).reduce((a, o) => a + o.n, 0); const l = Mineralen.lijst(s.p), id = Object.keys(l).filter(i => Mineralen.L[i].s === k).sort((a, b) => l[b] - l[a])[0], per = max(1, round(4 * Mineralen.AANTAL[Mineralen.raar(id)])); for (; n > 0 && ids.length < ruimte; n -= per) ids.push(id); }
  ids.sort(() => R() - .5).forEach((id, i) => { const r0 = DICHTBIJ + 3 + (ver - DICHTBIJ - 3) * (i + .5) / ids.length; let best = null, bs = -1e9; for (let t = 0; t < 400 && !(best && t > 60); t++) { const w = .16 + t * .004, r = max(DICHTBIJ, r0 + (R() - .5) * (8 + t * .12)), a = a0 + (R() - .5) * 2 * w, x = sin(a) * r, z = cos(a) * r; if (!kan(x, z) || !vrijVan(s, x, z)) continue; const v = soort(s, x, z)[1] - abs(a - a0) * 2; if (v > bs) { bs = v; best = [x, z]; } } if (best) { const o = s.erts(id, 4, ...best); o.plek = soort(s, ...best)[0]; o.zeker = 1; u.push(o); } }); return u;
}
const waarde = p => hypot(p.x, p.z) + (p.k === 'gevaar' ? 45 : p.k === 'wand' || p.k === 'kuil' ? 12 : 0);
return {begin, opWeg, kaart, soort, stof, AANTAL, MEEST, DICHTBIJ};
})();
