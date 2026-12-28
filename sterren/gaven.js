// Gaven: wat je van een blije wereld meebrengt voor je basis. Elke wereld iets anders, en nergens anders te krijgen.
// Opslag: Smid.s.gv = {water: tot, wt: laatst bijgewerkt, kas: tot, oven: tot, plein: tot, vlucht: hoeveel vluchten nog, bouw: hoeveel gebouwen nog}
// De rest van het spel vraagt alleen: Gaven.kas(), Gaven.oven(w), Gaven.brandstof(p), Gaven.bouw(), Gaven.plein() (een getal om mee te vermenigvuldigen) en Gaven.water() (roep hem aan voor je de put afleest).
const Gaven = (() => {
const {min, max, round, ceil} = Math, UUR = 36e5, t_ = (...a) => BT.t(...a);
Object.assign(BT.N, {
  gv_vlucht: ['Methaan in de tank', 'Methane in the tank'], gv_water: ['De put stroomt', 'The well is flowing'], gv_kas: ['Mest in de kas', 'Fertiliser in the greenhouse'], gv_oven: ['IJslens boven de oven', 'Ice lens over the furnace'], gv_bouw: ['Bouwsteen van Bennu', 'Building stone from Bennu'], gv_plein: ['Zingbloemen', 'Singing flowers'],
  gvt_vlucht: ['Je volgende {n} vluchten kosten de helft.', 'Your next {n} flights cost half.'], gvt_vlucht1: ['Je volgende vlucht kost de helft.', 'Your next flight costs half.'], gvt_water: ['Je ijsput is meteen vol en loopt {t} lang drie keer zo snel vol.', 'Your ice well is full right away and refills three times as fast for {t}.'], gvt_kas: ['Je kas groeit {t} lang dubbel zo snel.', 'Your greenhouse grows twice as fast for {t}.'],
  gvt_oven: ['Smelterij en werkplaats werken {t} lang dubbel zo snel.', 'Smelter and workshop run twice as fast for {t}.'], gvt_bouw: ['Je volgende {n} gebouwen zijn in de helft van de tijd klaar.', 'Your next {n} buildings take half the time.'], gvt_bouw1: ['Je volgende gebouw is in de helft van de tijd klaar.', 'Your next building takes half the time.'], gvt_plein: ['{t} lang een tiende meer krediet voor elke bestelling, en een zingbloem om neer te zetten.', 'A tenth more credits for every order for {t}, and a singing flower to place.'],
  gvu_uur: ['{n} uur', '{n} hours'], gvu_uur1: ['een uur', 'an hour'], gvu_min: ['{n} minuten', '{n} minutes'], gvk_uur: ['{n} u', '{n} h'], gvk_min: ['{n} m', '{n} m']});
const S = () => { const s = Smid.s; return s.gv && typeof s.gv === 'object' && !Array.isArray(s.gv) ? s.gv : (s.gv = {}); }, nu = () => Date.now();
// hoe lang een gave werkt. Klok teruggezet? dan nooit langer dan dit
const DUUR = {water: 6 * UUR, kas: 24 * UUR, oven: 12 * UUR, plein: 24 * UUR}, AANTAL = {vlucht: 3, bouw: 2}, rest = k => { const q = S(); if (DUUR[k]) { const r = (+q[k] || 0) - nu(); if (r > DUUR[k]) q[k] = nu() + DUUR[k]; return max(0, min(DUUR[k], r)); } return max(0, min(AANTAL[k], +q[k] || 0)); }, aan = k => rest(k) > 0;
// ---- wat het spel vraagt
const kas = () => aan('kas') ? .5 : 1, oven = w => (w === 'smelter' || w === 'werkplaats') && aan('oven') ? .5 : 1, bouw = () => aan('bouw') ? .5 : 1, plein = () => aan('plein') ? 1.1 : 1, brandstof = p => aan('vlucht') && p?.wereld !== 'Moon' ? .5 : 1;
// de put: schuif het begin naar achteren zolang de gave loopt. Zo maakt het niet uit hoe snel de put zelf is
function water() { const q = S(); if (!(q.water > 0)) return; const t = nu(), a = max(+q.wt || t, t - DUUR.water), b = min(t, q.water); if (b > a && Smid.s.put) Smid.s.put -= (b - a) * 2; q.wt = t; if (q.water <= t) { delete q.water; delete q.wt; } }
const gevlogen = p => { if (brandstof(p) < 1) S().vlucht = max(0, rest('vlucht') - 1); }, gebouwd = () => { if (aan('bouw')) S().bouw = rest('bouw') - 1; };
// ---- krijgen
function geef(k) {
  const q = S(), t = nu(), n = +q.n?.[k] || 0; if (DUUR[k]) { const was = aan(k); q[k] = t + DUUR[k];
    // wat er al groeit of loopt, gaat ook sneller
    if (!was && (k === 'kas' || k === 'oven')) for (const w of k === 'kas' ? ['kas'] : ['smelter', 'werkplaats']) { let v = t; for (const o of Productie.rij(w)) if (o.e > t) { if (w === 'kas') { o.b = t - (t - o.b) / 2; o.e = t + (o.e - t) / 2; } else { const d = (o.e - max(o.b, t)) / 2; o.b = o.b > t ? v : t - (t - o.b) / 2; o.e = v + d; v = o.e; } } }
    if (k === 'water') { q.wt = t; Smid.s.put = t - 72 * UUR; } } else if (AANTAL[k]) q[k] = AANTAL[k];
  // wie door de pluim van Enceladus sprong, houdt er ook de fles aan over (bezig.js, pluim)
  if (k === 'water' && !Smid.s.ger?.pluim) { (Smid.s.ger = Smid.s.ger || {}).pluim = 1; const s = typeof Veld === 'undefined' ? null : Veld.v; if (s) { s.gerNw = 'pluim'; setTimeout(() => Veld.v === s && s.meldw?.(t_('bz_ger', {n: t_('ger_pluim'), t: t_('gert_pluim')}), 6000), 1800); } }
  if (k === 'plein') bergop('zingbloem', 6); if (k === 'bouw' && !n) bergop('ballenbak', 1); (q.n && typeof q.n === 'object' ? q.n : (q.n = {}))[k] = n + 1; Smid.bewaar(); teken();
}
// een versiering die nergens te koop is, in de berging
function bergop(k, m) { const b = Mooi.berging(), n = (+b[k] || 0) + Mooi.staat().filter(o => o.k === k).length; if (n < m) b[k] = (+b[k] || 0) + 1; }
// ---- laten zien
const duur = (ms, kort) => { const m = ceil(ms / 6e4), u = round(ms / UUR); return m < 90 && u < 2 ? kort ? t_('gvk_min', {n: m}) : m > 55 ? t_('gvu_uur1') : t_('gvu_min', {n: m}) : t_(kort ? 'gvk_uur' : 'gvu_uur', {n: u}); };
const tekst = (k, vol) => { const r = vol ? DUUR[k] || AANTAL[k] : rest(k); return DUUR[k] ? t_('gvt_' + k, {t: duur(r)}) : t_('gvt_' + k + (r === 1 ? '1' : ''), {n: r}); }, K = ['vlucht', 'water', 'kas', 'oven', 'bouw', 'plein'];
const P = {vlucht: '<path d="M12 2c4 3 5 8 4 13H8C7 10 8 5 12 2z" fill="#fff1d6"/><path d="M8 11l-4 5 4-1zM16 11l4 5-4-1z" fill="#ff8a4a"/><circle cx="12" cy="9" r="2" fill="#4fb8e0"/><path d="M9.500 16h5L12 22z" fill="#ffc04a"/>', water: '<path d="M12 2c4 5 7 8.500 7 12.500a7 7 0 01-14 0C5 10.500 8 7 12 2z" fill="#5cc8f4"/><path d="M8.500 14a3.500 3.500 0 003 4" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>', kas: '<path d="M12 22V11" stroke="#4f9a4a" stroke-width="2.400" stroke-linecap="round"/><path d="M12 13C6 13 4 9 4 5c5 0 8 3 8 8zM12 11c0-5 3-7 8-7 0 5-3 7-8 7z" fill="#8fdc6a"/>', oven: '<circle cx="12" cy="8" r="6" fill="#bfeaff" stroke="#fff" stroke-width="1.500"/><path d="M8 15l4 7 4-7z" fill="#ffc04a"/><path d="M9 6.500a3.500 3.500 0 013-2" stroke="#fff" stroke-width="1.600" fill="none" stroke-linecap="round"/>', bouw: '<path d="M4 21l1-6 7-1 7 1 1 6z" fill="#ff9a6a"/><path d="M6 14l1-5 6-1 4 2 1 4z" fill="#ffd36a"/><path d="M8.500 8l1-4 4-1 2 3-.500 2z" fill="#7fe0c4"/>', plein: '<path d="M12 22v-9" stroke="#4f9a4a" stroke-width="2.400" stroke-linecap="round"/><g fill="#ff9ad0"><circle cx="12" cy="4.500" r="3"/><circle cx="16.500" cy="8" r="3"/><circle cx="14.800" cy="13" r="3"/><circle cx="9.200" cy="13" r="3"/><circle cx="7.500" cy="8" r="3"/></g><circle cx="12" cy="9" r="2.800" fill="#ffe08a"/>'};
const teken_ = (k, n = 24) => `<svg viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true">${P[k]}</svg>`;
// een rijtje op je basis: wat er nu werkt en hoe lang nog. Tik erop en je leest wat het doet
let el = null; function teken() {
  if (typeof document === 'undefined') return; const B = document.getElementById('basis'); if (!B?.append) return; if (!el) { el = document.createElement('div'); el.id = 'bgaven'; el.onclick = e => { if (e.target.closest?.('[data-tafel]')) return Tafel.open(); const k = e.target.closest?.('button')?.dataset.gv; if (k && window.Basis?.g) Basis.g.zeg(tekst(k), '', 4600); else if (k) try { Basis.g.zeg(tekst(k), '', 4600); } catch {} }; B.append(el); }
  const h = (window.Tafel ? Tafel.knop() : '') + K.filter(aan).map(k => `<button data-gv="${k}" aria-label="${t_('gv_' + k)}">${teken_(k, 26)}<b>${DUUR[k] ? duur(rest(k), 1) : rest(k) + '×'}</b></button>`).join(''); if (el.h !== h) { el.h = h; el.innerHTML = h; } }
if (typeof setInterval === 'function') setInterval(() => { const B = document.getElementById('basis'); if (B && B.hidden === false) teken(); }, 1500);
return {geef, kas, oven, bouw, plein, brandstof, water, gevlogen, gebouwd, rest, aan, tekst, duur, icoon: teken_, teken, K, DUUR, AANTAL};
})();
if (typeof window !== 'undefined') window.Gaven = Gaven;
