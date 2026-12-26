// De mensen voor wie je werkt: zeven bemanningen met een eigen karakter, een dagelijkse vrachtraket en af en toe bezoek.
// Alle namen en bemanningen zijn verzonnen. Teksten staan in basiswoord.js onder or_<wie><nummer>.
// Opslag in Smid.s: be (bestellingen), lv (aantal geleverd), vr (vrachtraket van vandaag), gast (wie er op bezoek is), gt (tijd van het laatste bezoek)
const Klanten = (() => {
const {min, max, floor, round, random} = Math, S = () => Smid.s, P = () => Productie, UUR = 36e5;
// lv = vanaf wanneer je ze leert kennen, wil = waar ze graag om vragen, c = kleur van hun pak
const WIE = {Europa: {p: 'otto', lv: 1, c: 0x5fb4e8, wil: ['zuurstof', 'soep', 'lamp', 'filter', 'waterstof']}, Mars: {p: 'mila', lv: 1, c: 0xf08a4a, wil: ['sla', 'aardappel', 'brood', 'maaltijd', 'katoen']}, Titan: {p: 'yara', lv: 4, c: 0xf2b84a, wil: ['kabel', 'zonnecel', 'staal', 'soep', 'brandstofcel']}, Ceres: {p: 'kofi', lv: 6, c: 0x9ac07a, wil: ['plaat', 'staal', 'legering', 'brood', 'diamantboor']}, Io: {p: 'ines', lv: 9, c: 0xe2604a, wil: ['glas', 'filter', 'legering', 'aardbei']}, Ganymedes: {p: 'tove', lv: 12, c: 0x8fe3cb, wil: ['kabel', 'lamp', 'chip', 'lens', 'taart']}, Pluto: {p: 'lin', lv: 16, c: 0xb79bff, wil: ['monster', 'lens', 'gegevens', 'sterkaart', 'taart']}};
// wat iemand schrijft, past altijd bij wat hij vraagt. Achter elke eigen zin staat bij welk product hij hoort; de rest past overal
const ETEN = ['sla', 'aardappel', 'aardbei', 'soep', 'brood', 'maaltijd', 'taart'], BIJ = {otto: {0: ['zuurstof'], 2: ETEN, 3: ['lamp']}, mila: {0: ['sla'], 1: ['sla', 'katoen'], 3: ['soep'], 4: ['taart', 'maaltijd', 'aardbei']}, yara: {2: ['staal', 'plaat', 'legering', 'kabel']}, kofi: {0: ['staal', 'legering', 'plaat'], 3: ETEN}, ines: {2: ['filter']}, tove: {2: ['taart']}, lin: {0: ['lens'], 2: ['soep', 'maaltijd', 'sla']}};
function zin(o) { const p = WIE[o.w].p, ks = Object.keys(o.v || {}), B = BIJ[p] || {}, eigen = [], vrij = []; for (let i = 0; i < 5; i++) if (!B[i]) vrij.push(`or_${p}${i}`); else if (ks.some(k => B[i].includes(k))) eigen.push(`or_${p}${i}`); const l = [...eigen, ...ks.map(k => 'op_' + k).filter(k => BT.N[k])]; for (let i = 0; i < vrij.length && l.length < 5; i++) l.push(vrij[(i + (+o.z || 0)) % vrij.length]); return BT.t(l[(+o.z || 0) % l.length]); }
const ZINNEN = 4, kent = w => WIE[w] && Niveau.vrij(WIE[w]), ploeg = () => Object.keys(WIE).filter(kent);
const vakken = () => 3 + Niveau.tel('x_bord');
// wat iemand nu kan vragen: alles wat jij kunt maken, met voorkeur voor wat je pas kunt
function maakbaar() { const l = new Map(); for (const [r, R] of Object.entries(P().RECEPT)) if (Niveau.vrij(R) && Smid.geb(R.w) && (!R.x || window.Reuzen?.gevlogen())) l.set(P().uitVan(r), R); if (window.Reuzen?.gevlogen() && Niveau.nu() >= 5) l.set('waterstof', {lv: 5}); return l; }
function kies(l, gewicht) { let som = 0; for (const q of l) som += gewicht(q); let r = random() * som; for (const q of l) { r -= gewicht(q); if (r <= 0) return q; } return l[0]; }
const aantal = (k, deel = 1) => { const w = P().WAARDE[k], n = Niveau.nu(), m = w < 8 ? 3 + min(5, n / 4) : w < 20 ? 2 + min(4, n / 6) : w < 50 ? 1 + min(3, n / 8) : 1 + min(1.6, n / 16); return max(1, round((.6 + random() * .6) * m * deel)); };
const waarde = v => Object.entries(v).reduce((a, [k, n]) => a + P().WAARDE[k] * n, 0);
function nieuw() {
  const nv = Niveau.nu(), M = maakbaar(), al = (Array.isArray(S().be) ? S().be : []).filter(Boolean), druk = al.map(o => o.w), wie = kies(ploeg(), w => druk.includes(w) ? .25 : nv - WIE[w].lv < 3 ? 1.6 : 1), v = {};
  const vraag = al.flatMap(o => Object.keys(o.v || {})), g = k => (WIE[wie].wil.includes(k) ? 2.6 : 1) * (vraag.includes(k) ? .35 : 1) * (nv - (M.get(k)?.lv || 1) < 4 ? 1.7 : 1) * (v[k] ? 0 : 1);
  const n = min(M.size, 1 + (random() < min(.75, .15 + nv * .04)) + (nv > 11 && random() < .3)); for (let i = 0; i < n; i++) { const k = kies([...M.keys()], g); if (!v[k]) v[k] = aantal(k, n > 1 ? .75 : 1); }
  const w = waarde(v); return {w: wie, z: 1 + floor(random() * ZINNEN), v, kr: round(w * .8) + 6, e: max(3, round(w / 3.4) + 2)};
}
const eerste = () => ({w: 'Europa', z: 0, v: {zuurstof: 3}, kr: 20, e: 8});
function lijst() {
  let b = S().be; if (!Array.isArray(b)) b = S().be = []; const M = maakbaar(), n = Date.now();
  // oude bestellingen: geen bericht of iets wat je nog niet kunt maken? dan maken ze plaats
  for (let i = 0; i < b.length; i++) if (b[i] && !b[i].tot && (!b[i].e || !WIE[b[i].w] || Object.keys(b[i].v).some(k => !M.has(k) && P().heb(k) < b[i].v[k]))) b[i] = null;
  if (!S().be0) { S().be0 = 1; if (!(+S().lv > 0)) b[0] = eerste(); }
  while (b.length < vakken()) b.push(null); for (let i = 0; i < b.length; i++) if (!b[i] || b[i].tot && b[i].tot <= n) b[i] = nieuw(); return b;
}
// wegsturen mag altijd: na drie minuten vraagt er iemand anders iets
const anders = i => { const b = lijst(); if (!b[i] || b[i].tot) return; b[i] = {tot: Date.now() + 18e4}; Smid.bewaar(); };
// staat hun wereld vanavond echt boven jouw huis, dan betalen ze meer (hemel.js)
const loon = o => round(o.kr * Gaven.plein() * (globalThis.Wereldkristal?.maal('vracht') ?? 1) * (window.Hemel?.factor(o.w) ?? 1));
function lever(i) { let o = lijst()[i]; if (!o || o.tot || !P().kan(o.v)) return null; o = {...o, kr: loon(o)}; P().betaal(o.v); P().geef('kr', o.kr); if (o.x) for (const k in o.x) P().geef(k, o.x[k]); S().lv = (+S().lv || 0) + 1; const v = S().vrd && typeof S().vrd === 'object' ? S().vrd : (S().vrd = {}); v[o.w] = (v[o.w] || 0) + 1; { const h = VRIEND.indexOf(v[o.w]); if (h >= 0) { const c = CADEAU[h]; for (const k in c) P().geef(k, c[k]); P().meld({s: 'vriend', k: o.w, n: h + 1, c}); Niveau.geef('bouw', 10 * (h + 1)); } } S().be[i] = null; Niveau.geef('lever', o.e); lijst(); Smid.bewaar(); return o; }
// na 4, 12 en 26 leveringen ben je steeds betere vrienden, met een cadeau
const VRIEND = [4, 12, 26], CADEAU = [{kr: 40, titaan: 3}, {kr: 120, goud: 3}, {kr: 300, licht: 2}], vriend = w => { const n = +S().vrd?.[w] || 0; return {n, h: VRIEND.filter(q => n >= q).length, naar: VRIEND.find(q => q > n) || 0}; };
const teLeveren = () => lijst().filter(o => !o.tot && P().kan(o.v)).length;

// ---- de vrachtraket: elke dag een nieuwe, met zes tot negen kisten. Vol vertrekken geeft meer. Halfvol krijg je gewoon wat je leverde
const vrachtOpen = () => Niveau.nu() >= 6;
function vracht() {
  if (!vrachtOpen()) return null; const d = Avond.dag(); let q = S().vr; if (q?.d === d) return q; const vorig = q && !q.weg ? q.k.filter(x => x.af).length : 0, M = [...maakbaar().keys()], nv = Niveau.nu(), n = nv < 12 ? 6 : nv < 18 ? 7 : nv < 24 ? 8 : 9, k = [], v = {};
  for (let i = 0; i < n; i++) { const s = kies(M, x => (v[x] ? .12 : 1) * (P().WAARDE[x] > 150 ? .3 : 1)); v[s] = 1; const a = max(1, round(aantal(s) * .9)), w = P().WAARDE[s] * a; k.push({k: s, n: a, kr: round(w * .8) + 4, e: max(3, round(w / 3.6) + 1)}); }
  S().vr = {d, k, w: ploeg()[floor(random() * ploeg().length)], vorig}; Smid.bewaar(); return S().vr;
}
const vrachtBonus = () => { const n = Niveau.nu(); return {kr: 25 + n * 7, e: 12 + n * 4, x: n < 12 ? 'titaan' : n < 18 ? 'goud' : 'licht', a: n < 12 ? 4 : n < 18 ? 2 : 1}; };
function laadKist(i) { const q = vracht(), k = q?.k[i]; if (!k || k.af || q.weg || P().heb(k.k) < k.n) return null; P().betaal({[k.k]: k.n}); k.af = 1; P().geef('kr', k.kr); Niveau.geef('lever', k.e); const vol = q.k.every(x => x.af), b = vol ? vrachtBonus() : null; if (vol) { q.weg = Date.now(); P().geef('kr', b.kr); P().geef(b.x, b.a); Niveau.geef('lever', b.e); S().vrv = (+S().vrv || 0) + 1; } Smid.bewaar(); return {...k, vol, b}; }
const vrachtKan = () => { const q = vracht(); return q && !q.weg ? q.k.filter(k => !k.af && P().heb(k.k) >= k.n).length : 0; };

// ---- bezoek: iemand landt, blijft tot jij tijd hebt, en komt nooit met een klok
function gast() {
  if (Niveau.nu() < 5) return null; if (S().gast) return S().gast; if (Date.now() - (+S().gt || 0) < 7 * UUR) return null; const w = kies(ploeg(), () => 1), M = [...maakbaar().keys()], heb = M.filter(k => P().heb(k) >= 1), cadeau = random() < .3 || !heb.length;
  if (cadeau) { const k = kies(['silicium', 'titaan', 'koolstof', 'ijzer'], () => 1); S().gast = {w, s: 'geef', k, n: k === 'titaan' ? 3 : 6}; }
  else { const k = kies(heb, k => 1), n = min(P().heb(k), aantal(k)), a = P().WAARDE[k] * n; S().gast = {w, s: 'koop', k, n, kr: round(a * 1.25) + 8, e: max(4, round(a / 3))}; }
  Smid.bewaar(); return S().gast;
}
function gastJa() { const q = S().gast; if (!q) return null; if (q.s === 'geef') { P().geef(q.k, q.n); Niveau.geef('bezoek', 6); } else { if (P().heb(q.k) < q.n) return null; P().betaal({[q.k]: q.n}); P().geef('kr', q.kr); Niveau.geef('bezoek', q.e); } S().gast = null; S().gt = Date.now(); Smid.bewaar(); return q; }
function gastNee() { S().gast = null; S().gt = Date.now(); Smid.bewaar(); }
return {zin, loon, VRIEND, vriend, WIE, ZINNEN, kent, ploeg, vakken, lijst, anders, lever, teLeveren, vracht, vrachtOpen, vrachtBonus, laadKist, vrachtKan, gast, gastJa, gastNee, maakbaar, waarde};
})();
