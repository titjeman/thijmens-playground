// Een speler die Titan niet kent. Hij weet alleen wat hij ziet: pictogrammen dichterbij dan 60 meter, dingen die vlakbij liggen, knoppen die in beeld komen, en waar hij al is geweest.
// Waar iets heen moet onthoudt hij pas als hij het pictogram heeft gezien. Mikken doet hij met een fout van een kwart. Gebruikt de gewone stok en knoppen.
window.TitanBot = (() => {
const {sin, cos, atan2, hypot, abs, max, min, sqrt, floor, random} = Math, hoek = a => atan2(sin(a), cos(a)), PI = Math.PI;
const K = {gezien: new Map, meer: {}, cel: new Set, doel: null, t: 0, vast: 0, fout: 0, ken: {}}, C = 26;
function stuur(s, x, z, y, langzaam) { const b = s.bl, e = hoek(atan2(x - s.x, z - s.z) - s.yaw); s.jx = max(-1, min(1, -e * 2)); if (!b.vlucht) { s.jy = 1; s.jx = 0; s.yaw += e * .1; s.druk = true; Blij.druk(s); return; } const gr = s.H(s.x + sin(s.yaw) * 14, s.z + cos(s.yaw) * 14); y = max(y, gr + 3.5); s.druk = s.y < y - .6; s.jy = s.druk ? 0 : s.y > y + 9 ? .85 : s.y > y + 3 ? .62 : langzaam ? -.2 : .2; }
function kijk(s, D) { // wat ziet hij nu?
  const c = floor(s.x / C) + ',' + floor(s.z / C); K.cel.add(c); for (const q of D.wensen) if (q.u > .6) K.gezien.set(q, {x: q.x, y: q.y, z: q.z}); for (const [i, q] of D.h.MEER.entries()) if (hypot(q.x - s.x, q.z - s.z) < q.r + 45) K.meer[['goud', 'jade', 'roze'][i]] = q; for (const q of D.dingen) if (q.st === 'ligt' && hypot(q.x - s.x, q.z - s.z) < 55) K.ken[q.id] = q; }
const nodig = q => q.q.material.map && [...'x'] && q; // alleen het plaatje telt
function soort(D, q) { return q.soort_ ; }
function kies(s, D) { const l = [], st = D.st, h = D.h, af = q => hypot(q.x - s.x, q.z - s.z);
  if (D.last) { const id = D.last.id, so = D.last.soort; for (const [q] of K.gezien) { if (q.klaar()) continue; if (so === 'steen' && q.k === 'steen' || so === 'jong' && q.k === 'jong' && q.altijd || so === 'hor' && q.k === 'schotel' && q.altijd) l.push({w: 'laat', x: q.x, z: q.z, y: q.y + 5, f: 0}); } if (so === 'hor' && h.d.hu && af(h.HUY) < 60) l.push({w: 'laat', x: h.HUY.x, z: h.HUY.z, y: 9, f: 0}); if (D.wensen.some(q => q.altijd && !q.klaar())) for (const q of D.wensen) if (q.altijd && !q.klaar()) l.push({w: 'laat', x: q.x, z: q.z, y: q.y + 5, f: 0}); }
  else { for (const [q] of K.gezien) { if (q.klaar()) continue; const kl = q.k === 'drup' ? (q.kl === '#ffb52e' ? 'goud' : 'jade') : ''; if (kl && (K.mis?.get(q) || 0) < 5) { if (D.tank.k === kl && D.tank.n > .3) l.push({w: 'giet', q, x: q.x, z: q.z, y: q.y + 4, f: -40}); else if (K.meer[kl]) l.push({w: 'schep', k: kl, x: K.meer[kl].x + (kl === 'goud' ? 0 : 9), z: K.meer[kl].z + 9, y: h.WY + 1, f: 0}); } }
    if (D.h.TUIN && K.tuin && !st.tuin) { if (D.tank.k === 'goud' && D.tank.n > .3) l.push({w: 'giet', x: h.TUIN.x, z: h.TUIN.z, y: h.TUIN.y + 7, f: -20}); }
    for (const id in K.ken) { const q = K.ken[id]; if (q.st === 'ligt' && (q.soort !== 'steen' || [...K.gezien.keys()].some(e => e.k === 'steen' && !e.klaar()))) l.push({w: 'pak', q, x: q.x, z: q.z, y: q.y + 2.5, f: 0}); }
    for (const q of s.bl.rijk.bronnen) if (!q.weg && af(q) < 50 && (!q.kan || q.kan(s)) && (K.b?.get(q) || 0) < 3) l.push({w: 'bron', q, x: q.x, z: q.z, y: q.y + 1, f: -10}); }
  if (!l.length) { let m = null, bd = 1e9; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const x = (i + .5) * C, z = (j + .5) * C; if (hypot(x, z) > 158 || K.cel.has(i + ',' + j)) continue; const d = hypot(x - s.x, z - s.z) + 30 * abs(hoek(atan2(x - s.x, z - s.z) - s.yaw)) + 12 * random(); if (d < bd) { bd = d; m = {w: 'zoek', x, z, y: 9 + 12 * random(), f: 0}; } } if (!m) { K.cel.clear(); return kies(s, D); } return m; }
  return l.sort((a, c) => af(a) + a.f - af(c) - c.f)[0]; }
function stap(s, dt) { const D = s.bl.td, b = s.bl, R = b.rijk; K.t += dt; K.d = (K.d || 0) + dt; kijk(s, D); if (D.greep || D.rit) { s.jx = s.jy = 0; s.druk = false; return; } if (hypot(s.x - D.h.TUIN.x, s.z - D.h.TUIN.z) < 34) K.tuin = 1;
  if (b.fase !== 'vrij') return; if (R.knop_ && K.t > (K.kt || 0)) { K.kt = K.t + 1.2; Blij.druk(s); }
  if (D.st.tuin && D.st.jong && D.st.bui && D.hor.n >= 4) { const p = D.slot; if (!p.wek || !D.st.knop) return stuur(s, D.h.ROZE.x + (p.wek ? 9 * sin(K.t) : 0), D.h.ROZE.z + 12, D.h.WY + 7, 1); }
  // stilte en rimpels: na de eerste keer weet hij dat hij omhoog moet
  if (D.diep.fz === 'loert' && D.diep.n > 1 && K.t % 60 < 40) { stuur(s, 0, 0, D.h.WY + 24); return; }
  let q = K.doel; if (!q || K.d > (q.w === 'zoek' ? 22 : 34)) { if (q && q.w === 'bron') (K.b ??= new Map).set(q.q, (K.b.get(q.q) || 0) + 1); q = K.doel = kies(s, D); K.d = 0; K.fout = .75 + .5 * random(); }
  const a = hypot(q.x - s.x, q.z - s.z); let y = q.y; if (q.w === 'schep') { if (D.tank.k === q.k && D.tank.n > .95) return void (K.doel = null); y = a < 30 ? D.h.WY + 1 : 12; } if (q.w === 'pak') { if (D.last || q.q.st !== 'ligt') return void (K.doel = null); q.x = q.q.x; q.z = q.q.z; if (D.bijding === q.q) { TitanDaad.doe(s); return void (K.doel = null); } if (a > 25) y = max(y, 10); }
  if (q.w === 'laat' || q.w === 'giet') { if (q.w === 'laat' ? !D.last : D.tank.n < .28) return void (K.doel = null); y = max(q.y, 8); const val = sqrt(2 * max(1, s.y - (q.y - 6)) / 8.5), v = b.v * .87 * val, e = abs(hoek(atan2(q.x - s.x, q.z - s.z) - s.yaw)); if (a < v * K.fout + 1.5 && a > v * K.fout - 3 && e < .3 && s.y > q.y - 4) { TitanDaad.doe(s); (K.mis ??= new Map).set(q.q, (K.mis.get(q.q) || 0) + 1); return void (K.doel = null); } if (a < 6 && e > 1) { q.uit = K.t + 2.2; } if (q.uit > K.t) { stuur(s, s.x + sin(s.yaw) * 30, s.z + cos(s.yaw) * 30, y); return; } }
  if (q.w === 'zoek' && a < 12) return void (K.doel = null); if (q.w === 'bron' && q.q.weg) return void (K.doel = null);
  stuur(s, q.x, q.z, y, q.w === 'pak' || q.w === 'bron'); }
return {stap, K};
})();
