// De weg door het spel: mijlpalen die uitwijzen wat je nu kunt doen, een einde, en daarna een zwaardere stand. Geen verhaal.
// Opslag in Smid.s: mp (opgehaalde mijlpalen), eind (gezien), zwaar (zware stand aan), dn (keer doodgegaan)
const Doelen = (() => {
const t_ = BT.t, S = () => Smid.s, tel = o => Object.values(o || {}).filter(Boolean).length, kernen = () => +S().kernen || 0;
const gedaan = () => new Set(Object.keys(S().ger || {})).size, eigen = () => Object.keys(S().onderz || {}).length;
// [sleutel, hoever, doel, beloning]
const LIJST = [
  ['land', () => Math.min(1, tel(S().min)), 1, {kr: 30}], ['pak', () => Smid.PAK.reduce((a, k) => a + Smid.lvl(k), 0), 1, {ijzer: 8}], ['kern', kernen, 1, {silicium: 6}], ['bezig', eigen, 1, {kn: 5}], ['nest', () => Nest.aantal(), 1, {kn: 6}],
  ['lang', () => Object.keys(S().kern || {}).filter(n => ['Europa', 'Io', 'Ganymedes', 'Callisto', 'Titan', 'Enceladus', 'Dwergplaneet Ceres', 'Ceres'].includes(n)).length, 1, {titaan: 6}], ['set', () => tel(S().sets), 1, {kr: 120}], ['ger5', gedaan, 5, {kristal: 3}], ['kennis', () => tel(S().ut), 3, {goud: 3}],
  ['meester', () => tel(S().mst), 1, {licht: 3}], ['ver', () => Object.keys(S().kern || {}).filter(n => !['Maan', 'Mars', 'Mercurius', 'Venus', 'Io', 'Europa', 'Ganymedes', 'Callisto', 'Titan'].includes(n) && !/Planeto|Ceres|Enceladus|Bennu|Psyche/.test(n)).length, 1, {goud: 5}], ['basis', () => Object.keys(Smid.BOUW).filter(k => !Smid.BOUW[k].op && Smid.geb(k)).length, Object.keys(Smid.BOUW).filter(k => !Smid.BOUW[k].op).length, {titaan: 10}],
  ['ger', gedaan, Bezig.GER.length, {licht: 5}], ['rel', () => Nest.aantal(), Nest.PLEK.length, {goud: 8}], ['mst', () => tel(S().mst), Object.keys(Nest.MEESTER).length, {kr: 1500}], ['top', () => Niveau.nu(), 20, {kr: 500}]];
const af = q => q[1]() >= q[2], opgehaald = k => !!S().mp?.[k] || k === 'top' && !!S().mp?.schip, klaar = () => LIJST.filter(q => af(q) && !opgehaald(q[0])), volgende = () => LIJST.find(q => !opgehaald(q[0])), deel = () => LIJST.reduce((a, q) => a + Math.min(1, q[1]() / q[2]), 0) / LIJST.length;
function pak(k) { const q = LIJST.find(q => q[0] === k); if (!q || !af(q) || opgehaald(k)) return false; (S().mp = S().mp || {})[k] = 1; for (const r in q[3]) r === 'kr' ? S().kr = (+S().kr || 0) + q[3][r] : r === 'kn' ? Uitrusting.geefKennis(q[3][r]) : Smid.geef(r, q[3][r]); Smid.bewaar(); return true; }
const uit = () => LIJST.every(q => opgehaald(q[0])), zwaar = () => !!S().zwaar && uit(), 
  // wie net begint, krijgt buiten Mars wat ruimte: kou, hitte, straling en druk tellen tot niveau 6 voor driekwart en vanaf niveau 12 helemaal. Tegen die tijd is je pak twee stappen verder
  zacht = () => 1 - .25 * Math.max(0, Math.min(1, (12 - Niveau.nu()) / 6)), factor = () => zwaar() ? 1.35 : zacht();
function zetZwaar(a) { if (!uit()) return; S().zwaar = a ? 1 : 0; Smid.bewaar(); }
// ---- voortgang meenemen naar een ander toestel: een code met beide opslagsleutels
const SL = ['sterren.smid', 'sterren.log'];
function code() { Smid.bewaar(); const o = {}; for (const k of SL) o[k] = localStorage.getItem(k) || ''; return 'SMID1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))); }
function leesCode(c) { try { const m = /SMID1\.([A-Za-z0-9+/=]+)/.exec(String(c).replace(/\s/g, '')); if (!m) return false; const o = JSON.parse(decodeURIComponent(escape(atob(m[1])))), q = JSON.parse(o['sterren.smid']); if (!q || typeof q !== 'object' || !q.m) return false; JSON.parse(o['sterren.log'] || '{}'); for (const k of SL) { localStorage.setItem(k + '.oud', localStorage.getItem(k) || ''); if (o[k]) localStorage.setItem(k, o[k]); } window.OPSLAG_DICHT = 1; return true; } catch { return false; } }
return {LIJST, af, opgehaald, klaar, volgende, deel, pak, uit, zwaar, factor, zetZwaar, code, leesCode};
})();
