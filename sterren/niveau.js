// Niveau 1 t/m 30 met één ervaringsbalk. Iedereen mag ervaring geven: window.Niveau?.geef('land', 1)
// Opslag in Smid.s: erv (ervaring), nvl (bereikt niveau), nvq (niveaus die je nog te zien krijgt op je basis)
const Niveau = (() => {
const {min, max, round, floor} = Math, S = () => Smid.s, MAX = 30;
// wat één keer waard is. Bij 'oogst' en 'lever' is aantal gewoon het aantal punten, want dat hangt af van wat je oogst of levert
const BRON = {oogst: 1, lever: 1, land: 22, vondst: 9, scan: 8, bouw: 1, bezoek: 1};
// ervaring die nodig is voor de stap van niveau n naar n+1. Bijgesteld met sterren-dev/bot30.py
const STAP = [0, 10, 40, 60, 85, 230, 330, 440, 560, 700, 880, 1080, 1280, 1500, 1720, 1950, 2180, 2420, 2660, 2900, 3200, 3700, 4200, 4800, 5400, 6100, 6800, 7600, 8400, 9300];
const TOT = STAP.reduce((a, n) => (a.push((a.at(-1) ?? 0) + n), a), []); // TOT[n-1]: ervaring waarmee je op niveau n staat
const vanErv = x => { let n = 1; while (n < MAX && x >= TOT[n]) n++; return n; };
// iemand die al speelde voordat er niveaus waren: kijk wat er staat en geef een niveau dat daarbij past
function schat() {
  const g = S().geb || {}, nv = S().nv || {}; let n = 1;
  for (const k in g) if (g[k]) n = max(n, Smid.BOUW[k]?.op ? 14 : Smid.BOUW[k]?.lv || 1);
  const boven = Object.values(nv).reduce((a, q) => a + max(0, (+q || 1) - 1), 0), pak = Smid.PAK.reduce((a, k) => a + Smid.lvl(k), 0);
  n += floor(boven / 3) + floor(pak / 5) + min(2, floor((+S().kernen || 0) / 6)); if (n < 5) n = max(n, 1 + min(4, floor((+S().vl || 0) / 2)));
  return min(20, n);
}
function begin() { if (S().erv != null && S().nvl) return; const n = schat(); S().erv = max(+S().erv || 0, TOT[n - 1]); S().nvl = n; S().nvq = []; if (n > 1) S().nvo = n; }
const nu = () => { begin(); return S().nvl; };
// hoe ver ben je naar het volgende niveau
function balk() { const n = nu(), a = TOT[n - 1], b = TOT[n]; return n >= MAX ? {n, f: 1, heb: 0, nodig: 0} : {n, f: max(0, min(1, (S().erv - a) / (b - a))), heb: round(S().erv - a), nodig: b - a}; }
const krediet = n => 10 + n * 5;
function geef(bron, aantal = 1) {
  if (!BRON[bron] || !(aantal > 0)) return 0; begin(); const p = max(1, round(BRON[bron] * aantal)); S().erv += p; (S().ervb = S().ervb && typeof S().ervb === 'object' ? S().ervb : {})[bron] = (S().ervb[bron] || 0) + p;
  while (S().nvl < MAX && S().erv >= TOT[S().nvl]) { S().nvl++; S().kr = (+S().kr || 0) + krediet(S().nvl); (S().nvq = Array.isArray(S().nvq) ? S().nvq : []).push(S().nvl); }
  Smid.bewaar(); try { dispatchEvent(new CustomEvent('ervaring', {detail: {bron, p}})); } catch {} return p;
}
// bijzondere dingen die bij een niveau horen. Gebouwen, recepten, versieringen en terrein hebben hun eigen 'lv'
const EXTRA = {2: ['x_robot'], 4: ['x_bord'], 5: ['x_bed', 'x_gast'], 6: ['x_vracht'], 8: ['x_bouw2'], 11: ['x_bord'], 13: ['x_bed'], 18: ['x_bord'], 7: ['x_post0'], 12: ['x_kist'], 16: ['x_post1'], 17: ['x_bed'], 19: ['x_post2'], 21: ['x_bed'], 22: ['x_post3'], 24: ['x_kist'], 25: ['x_post4'], 27: ['x_post5'], 29: ['x_post6'], 30: ['x_top']};
// alles wat vrijkomt op niveau n, als lijst [soort, sleutel]
function geeft(n) {
  const l = [], voeg = (s, o) => { for (const [k, q] of Object.entries(o)) if (q.lv === n && !q.op) l.push([s, k]); };
  voeg('g', Smid.BOUW); voeg('r', Productie.RECEPT); voeg('t', Mooi.TERREIN); for (const k of EXTRA[n] || []) l.push(['x', k]); voeg('m', Mooi.L); return l;
}
const vrij = q => !(q?.lv > nu());
const volgende = () => { const q = S().nvq; return Array.isArray(q) && q.length ? q[0] : 0; }, gezien = () => { S().nvq?.shift(); Smid.bewaar(); };
const tel = x => Object.keys(EXTRA).filter(n => +n <= nu() && EXTRA[n].includes(x)).length;
return {MAX, BRON, TOT, STAP, EXTRA, begin, nu, balk, geef, geeft, vrij, volgende, gezien, tel, krediet, vanErv, schat};
})();
window.Niveau = Niveau;
