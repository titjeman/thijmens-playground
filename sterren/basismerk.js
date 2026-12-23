// De symbolen boven de gebouwen. Eén per gebouw, op een vaste plek boven het dak, en nooit over elkaar, over een teller of over een knop.
// Belangrijkste eerst. Past een groot symbool niet, dan wijkt het een stukje uit, wordt kleiner, en als laatste een stip. Wat buiten beeld ligt, krijgt een pijl aan de rand.
const BasisMerk = (() => {
const {min, max, abs, hypot, atan2, PI} = Math, RANG = {klaar: 2, gezicht: 1, bouw: 3, vrij: 5, bezig: 6}, HIT = 44;
// uitwijken: eerst op zijn plek, dan steeds een stukje verder
const UIT = [[0, 0], [0, -12], [16, -4], [-16, -4], [0, 14], [28, 0], [-28, 0], [0, -26], [26, -20], [-26, -20], [0, 28], [38, 10], [-38, 10]];
const vol = new Float32Array(4 * 80); let nv = 0;
const leg_ = (a, b, c, d) => { if (nv < 80) vol.set([a, b, c, d], 4 * nv++); };
function vrij(a, b, c, d, V, rand) { if (a < V.x0 + 4 || c > V.x1 - 4 || b < V.y0 + 4 || d > V.y1 - 4) return false; for (let i = 0; i < nv; i++) { const j = 4 * i; if (a < vol[j + 2] + rand && c > vol[j] - rand && b < vol[j + 3] + rand && d > vol[j + 1] - rand) return false; } return true; }
// maten bij deze zoomstand: [hoeveel grote, maat groot, is klein een stip]
const trap = pu => pu >= 11.6 ? [5, 48, 0] : pu >= 9 ? [3, 44, 1] : [0, 32, 1];
function maat(m, t) { if (m.t === t[0] && m.g === t[1]) return; m.t = t[0]; m.g = t[1]; m.e.dataset.m = t[0]; m.e.style.setProperty('--g', t[1] + 'px'); const b = max(HIT, t[1]); m.e.style.width = m.e.style.height = b + 'px'; }
// ligt dit punt achter een vaste knop of teller? Berichten tellen niet mee, die gaan vanzelf weg
const bedekt = (V, x, y, n) => { for (let i = 0; i < n; i++) { const h = V.hinder[i]; if (x > h[0] && x < h[2] && y > h[1] && y < h[3]) return true; } return false; };
let rij = [], rv = -1;
// M: de symbolen (p = rang), punt(k, m): [x, y, diepte] in beeld, V: het vrije stuk {x0, y0, x1, y1, hinder, vast}, pu: punten per stap, dt: tijd
function leg(M, versie, punt, V, pu, dt, pijl) {
  if (versie !== rv) { rv = versie; rij = Object.keys(M).map(k => M[k]).sort((a, c) => a.p - c.p); }
  nv = 0; for (const h of V.hinder) leg_(h[0], h[1], h[2], h[3]); const [ng, G, stipt] = trap(pu); let groot = 0; for (const r in pijlen) pijlen[r].m = null;
  for (const m of rij) {
    const q = punt(m.k, m), x = q[0], y = q[1], wilG = m.p < 5 && groot < ng; let klaar = false; m.x = x; m.y = y;
    const buiten = q[2] > 1 || x < V.x0 + 14 || x > V.x1 - 14 || y - 22 < V.y0 || y - 10 > V.y1 || bedekt(V, x, y - 20, V.vast);
    if (!buiten) for (let s = wilG ? 0 : stipt && m.p >= 5 ? 2 : 1; s < 3 && !klaar; s++) { const g = s === 0 ? G : s === 1 ? 32 : 14, b = max(HIT, g), st = s === 0 ? 8 : 0;
      for (let i = 0; i < (s === 2 ? 5 : UIT.length); i++) { const u = UIT[i], zelfde = m.s_ === s && m.i_ === i && m.zicht, a = x + u[0] - b / 2, d = y + u[1]; if (!vrij(a, d - b, a + b, d + st, V, zelfde ? 1 : 6)) continue; leg_(a, d - b, a + b, d + st); m.s_ = s; m.i_ = i; maat(m, [['groot', 'klein', 'stip'][s], g]); if (!m.zicht) { m.ox = u[0]; m.oy = u[1]; } m.ox += (u[0] - m.ox) * min(1, dt * 12); m.oy += (u[1] - m.oy) * min(1, dt * 12); if (abs(u[0] - m.ox) + abs(u[1] - m.oy) < .6) { m.ox = u[0]; m.oy = u[1]; } if (s === 0) groot++; klaar = true; break; } }
    if (klaar !== m.zicht) { m.zicht = klaar; m.e.style.visibility = klaar ? '' : 'hidden'; } if (klaar) m.e.style.transform = `translate(${(x + m.ox).toFixed(1)}px,${(y + m.oy).toFixed(1)}px) translate(-50%,-100%)`;
    if (buiten && pijl && m.p < 4 && q[2] <= 1) { const cx = (V.x0 + V.x1) / 2, cy = (V.y0 + V.y1) / 2, dx = (x - cx) / (V.x1 - V.x0), dy = (y - 20 - cy) / (V.y1 - V.y0), r = abs(dx) > abs(dy) ? dx > 0 ? 'r' : 'l' : dy > 0 ? 'o' : 'b'; if (!pijlen[r].m) pijlen[r].m = m; }
  }
  for (const r in pijlen) wijs(r, pijlen[r], V);
}
// ---- pijlen aan de rand: hooguit één per kant, met het belangrijkste erin
const pijlen = {l: {}, r: {}, b: {}, o: {}}, HOEK = {r: 0, o: 90, l: 180, b: 270};
function wijs(r, p, V) {
  const m = p.m; let goed = false; if (m) { if (!p.e) { p.e = document.createElement('button'); p.e.className = 'pijl'; p.e.innerHTML = `<span class="bol"></span><i style="--h:${HOEK[r]}deg"></i>`; document.getElementById('bmerk').append(p.e); }
    const staand = r === 'l' || r === 'r', B = 26, vast = r === 'l' ? V.x0 + B + 6 : r === 'r' ? V.x1 - B - 6 : r === 'b' ? V.y0 + B + 6 : V.y1 - B - 6, w0 = staand ? V.y0 + 34 : V.x0 + 34, w1 = staand ? V.y1 - 34 : V.x1 - 34, wil = max(w0, min(w1, staand ? m.y - 20 : m.x));
    for (let i = 0; i < 15 && !goed; i++) { const u = wil + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 26; if (u < w0 || u > w1) continue; const x = staand ? vast : u, y = staand ? u : vast; if (!vrij(x - B, y - B, x + B, y + B, V, 4)) continue; goed = true; leg_(x - B, y - B, x + B, y + B); p.e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; }
    if (goed && p.h !== m.k + m.i) { p.h = m.k + m.i; p.e.dataset.k = m.k; p.e.dataset.weg = 1; p.e.firstChild.innerHTML = m.i; p.e.setAttribute('aria-label', m.l); } }
  if (p.e) p.e.style.visibility = goed ? '' : 'hidden';
}
const weg = M => { for (const k in M) { M[k].zicht = false; M[k].e.style.visibility = 'hidden'; } for (const r in pijlen) if (pijlen[r].e) pijlen[r].e.style.visibility = 'hidden'; };
return {RANG, leg, weg, trap};
})();
