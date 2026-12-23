// Eén tik, één gevolg. Gaat er door een tik een scherm open of dicht, dan ligt er ineens een andere knop onder je vinger.
// Een tweede tik op die nieuwe knop telt even niet. Knoppen die er al stonden, reageren altijd meteen: oogsten, scannen, springen en vegen worden dus niet trager.
// Dit bestand luistert vóór alle andere en hoeft geen enkel scherm bij naam te kennen.
const Tik = (() => {
const DICHT = 420, VER = 250, BIJ = 64, KORT = 1500; // ms op dezelfde plek, ms ergens anders op een nieuw scherm (sneller kan niemand een nieuw scherm lezen), punten, en alleen vlak na een vorige tik
const KNOP = 'button,a[href],input,select,summary,label,[role=button],[data-b],[data-o],[data-k]', nieuw = new WeakMap(); let weg = -1e9, om_ = -1e9, vorig = null, neer = null; const vingers = new Map();
// het moment waarop je iets kunt zien is het eerstvolgende beeld, niet het moment waarop de code het neerzet
const laat = f => { f(performance.now()); requestAnimationFrame(() => f(performance.now())); };
const scherm = e => e.nodeType === 1 && !e.matches(KNOP) && !!e.querySelector(KNOP);
const kijk = l => { for (const m of l) {
  if (m.type === 'childList') { for (const n of m.addedNodes) if (n.nodeType === 1 && (n.matches(KNOP) || n.querySelector(KNOP))) laat(t => nieuw.set(n, {t})); continue; }
  const e = m.target, dicht = m.attributeName === 'hidden' ? e.hidden : !e.classList.contains('open'), was = m.attributeName === 'hidden' ? m.oldValue !== null : !/(^| )open( |$)/.test(m.oldValue || ''); if (!scherm(e)) continue;
  if (dicht && !was) laat(t => { weg = om_ = t; }); else if (!dicht && was) laat(t => { om_ = t; nieuw.set(e, {t, open: 1}); });
} };
const O = new MutationObserver(kijk), OPT = {attributes: true, attributeOldValue: true};
function begin() { O.observe(document.body, {...OPT, subtree: true, childList: true, attributeFilter: ['hidden']}); for (const e of document.querySelectorAll('.vel,#menu')) { const V = new MutationObserver(kijk); V.observe(e, {...OPT, attributeFilter: ['class']}); } }
if (document.body) begin(); else addEventListener('DOMContentLoaded', begin);
// waaraan je een knop herkent, ook als het scherm intussen opnieuw is neergezet, zoals bij + en −
const naam = e => e && [e.tagName, e.id, JSON.stringify({...e.dataset}), e.dataset.ok || !e.id && !Object.keys(e.dataset).length ? '#' : ''].join('|');
// welke knoppen lagen er al onder of vlak naast je vinger, voordat je tik iets deed?
const RING = [[0, 0], [30, 0], [-30, 0], [0, 30], [0, -30], [55, 0], [-55, 0], [0, 55], [0, -55]];
const rond = p => { const u = new Set(); if (p.doel?.id === 'vcv') return u; for (const [x, y] of RING) { const k = document.elementFromPoint(p.x + x, p.y + y)?.closest?.(KNOP); if (k) { u.add(k); u.add(naam(k)); } } return u; };
const erAl = k => !!k && (vorig.om.has(k) || !naam(k).endsWith('#') && vorig.om.has(naam(k)));
const dichtbij = p => !!vorig && Math.hypot(p.x - vorig.x, p.y - vorig.y) < BIJ;
// telt deze tik niet? p = {x, y, t, k}: plek, tijd en knop
function vers(p) {
  kijk(O.takeRecords()); if (!vorig || p.t - vorig.af > KORT) return false; const bij = dichtbij(p); let open = -1e9, bij_ = -1e9; for (let e = p.k || p.doel; e; e = e.parentElement) { const q = nieuw.get(e); if (q?.open) open = Math.max(open, q.t); else if (q) bij_ = Math.max(bij_, q.t); }
  if (p.t - open < (bij ? DICHT : VER)) return true; if (!bij || erAl(p.k)) return false;
  return p.t - weg < DICHT || !!p.k && p.t - bij_ < DICHT;
}
// een trage telefoon verwerkt twee snelle tikken pas na elkaar: ging er tussen het neerzetten van je vinger en nu een scherm open of dicht, dan was deze tik voor het vorige scherm bedoeld
const tussen = p => { kijk(O.takeRecords()); return !!vorig && p !== vorig && p.t - vorig.af < KORT && dichtbij(p) && om_ > p.t; };
const punt = e => ({x: e.clientX, y: e.clientY, t: Math.min(performance.now(), e.timeStamp || 1e15), k: e.target.closest?.(KNOP), doel: e.target});
addEventListener('pointerdown', e => { neer = e.isTrusted ? punt(e) : null; if (vingers.size > 9) vingers.clear(); if (neer) { vingers.set(e.pointerId, neer); neer.nee = vers(neer); if (!neer.nee) neer.om = rond(neer); } }, true);
addEventListener('click', e => { const p = vingers.get(e.pointerId) || neer; if (!e.isTrusted || !p || !e.detail) return; vingers.delete(e.pointerId); if (p.nee || tussen(p)) { e.stopImmediatePropagation(); e.preventDefault(); return; } vorig = p; p.af = performance.now(); }, true);
// voor vlakken die zelf op vingers letten (de basis en de hemel): mag deze tik iets kiezen?
return {mag: () => !neer?.nee, vers};
})();
