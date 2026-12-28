// Het eerste uur: korte tijden die met je niveau oplopen, en altijd een volgende stap die nu kan. Alleen rekenregels, geen beeld (ook startbot.js en bot30.js gebruiken dit).
const Begin = (() => {
const {max, min, ceil, floor} = Math, S = () => Smid.s, P = () => Productie;
// Tijden: in het begin duurt alles tellen, en lange dingen worden sterker ingekort dan korte. Vanaf niveau 7 (dag twee) is het de volle tijd uit RECEPT en BOUW.
// [zoveel tellen duurt iets van normaal 90 tellen, macht waarmee langere dingen langer duren]
const KORT = [0, [12, .3], [12, .35], [13, .37], [19, .5], [32, .64], [70, .93]], SCHEP = [0, .05, .05, .05, .045, .06, .35];
const kort = d => { const q = KORT[Niveau.nu()]; return q ? min(d, q[0] * (d / 90) ** q[1]) : d; }, schep = () => { const v = SCHEP[Niveau.nu()] ?? 1; return v > .06 && Object.values(Smid.s.geb || {}).filter(Boolean).length < 3 ? .06 : v; };
// hoeveel mensen er rondlopen: de eerste komen snel, daarna zoals het was
const mensen = () => { const n = Niveau.nu(); return max(2 + floor(n / 3), 2 + (n > 1) + (n > 3) + (n > 6)); };
const VROEG = 6, vroeg = () => Niveau.nu() < VROEG;
// waar je naartoe bouwt: eerst wat er nog niet staat, dan de pomp, dan de rest
function doel() { const l = []; for (const k in Smid.BOUW) if (!Smid.geb(k) && !Smid.BOUW[k].op && !Werf.bezig(k) && Niveau.vrij(Smid.BOUW[k])) l.push([k, Smid.BOUW[k].lv]); for (const k of ['ijsput', 'koepel', 'kas', 'silo', 'smelter', 'keuken']) if (Werf.niveau(k) === 1 && !Werf.bezig(k) && ['', 'mist', 'wfRobot'].includes(Werf.waarom(k))) l.push([k, 20 + l.length]); return l.sort((a, b) => a[1] - b[1])[0]?.[0] || null; }
const maker = k => Object.keys(P().RECEPT).find(r => P().uitVan(r) === k && P().open_(r) && Smid.geb(P().RECEPT[r].w)), kanMaken = r => { const w = P().RECEPT[r].w; return Werf.werkt(w) && P().kan(P().RECEPT[r].in) && (w === 'kas' ? P().beds().some((q, i) => !q && i < P().bedden()) : P().rij(w).length < P().plekken(w)); };
const onderweg = k => P().WERK.reduce((a, w) => a + (Smid.geb(w) ? P().rij(w).reduce((b, q) => b + (P().uitVan(q.r) === k ? P().RECEPT[q.r].uit : 0), 0) : 0), 0);
// hoe kom ik nu een stukje dichter bij n keer k? Geeft een stap die meteen kan, of null als het al loopt
function weg(k, n, voor, d = 0) {
  const mis = n - P().heb(k); if (mis <= 0 || d > 3) return null;
  if (k === 'ijs') return P().haalKan() ? {d: 'put', k: 'ijs', voor} : null;
  if (P().bakMax() && ['ijzer', 'silicium', 'titaan'].includes(k) && P().bak()[k] >= min(mis, 3) && P().plek() >= P().bakN()) return {d: 'bak', k, voor};
  const r = maker(k); if (r) { if (onderweg(k) >= mis) return null; if (kanMaken(r)) return {d: P().RECEPT[r].w === 'kas' ? 'plant' : 'maak', k, r, w: P().RECEPT[r].w, voor}; for (const q in P().RECEPT[r].in) { const s = weg(q, P().RECEPT[r].in[q], voor, d + 1); if (s) return s; } return null; }
  if (P().KOOP[k] && !P().bakMax() && P().heb('kr') >= P().prijsVan(k)) return {d: 'koop', k, voor}; return null;
}
// Welke grondstof ontbreekt er echt voor n keer k, ook door een recept heen? Alleen wat je buiten raapt en je robot de komende tijd niet bij elkaar schept
const RUW = ['ijzer', 'silicium', 'titaan'];
function tekort(k, n, d = 0) {
  const mis = n - P().heb(k) - (RUW.includes(k) ? P().bak()[k] || 0 : 0); if (mis <= 0 || d > 3) return null; if (RUW.includes(k)) return mis >= 2 ? k : null;
  const r = maker(k); if (!r) return null; const nog = mis - onderweg(k); if (nog <= 0) return null; const keer = ceil(nog / P().RECEPT[r].uit); for (const q in P().RECEPT[r].in) { const s = tekort(q, P().RECEPT[r].in[q] * keer, d + 1); if (s) return s; } return null;
}
// staat alles er al, dan zijn dit de gebouwen van je volgende twee niveaus
const straks = () => Object.keys(Smid.BOUW).filter(k => !Smid.geb(k) && !Smid.BOUW[k].op && !Werf.bezig(k) && Smid.BOUW[k].lv <= Niveau.nu() + 2).sort((a, b) => Smid.BOUW[a].lv - Smid.BOUW[b].lv);
// binnen: sla de stap naar buiten over (er is geen wereld die nu kan)
// de eerstvolgende stap op je basis. null: alles loopt, dus tijd voor een tocht
function stap(binnen) {
  const D = doel(); if (D && !Werf.waarom(D)) return {d: 'bouw', k: D}; const K = D ? Smid.prijs(Werf.kosten(D)) : {}, mag = v => Object.keys(v).every(k => !K[k] || P().heb(k) - v[k] >= K[k]);
  for (const w of P().WERK) if (Smid.geb(w) && Werf.werkt(w)) { const q = P().klaar(w)[0]; if (q && P().plek() >= P().RECEPT[q.r].uit) return {d: 'oogst', w, k: P().uitVan(q.r)}; }
  const L = Klanten.lijst().filter(o => !o.tot), o = L.find(o => P().kan(o.v) && mag(o.v)); if (o) return {d: 'lever', k: 'pakket', wie: o.w};
  for (const k in K) if (k !== 'kr') { const s = weg(k, K[k], D); if (s) return s; }
  // je volgende gebouw wacht op iets wat buiten ligt: dan is een tocht de stap (zodra er iets groeit), en niet nog een rondje op je basis
  if (!binnen && P().beds().some(q => q)) for (const B of D ? [D] : straks()) { const V = Smid.prijs(Werf.kosten(B)); for (const k in V) if (k !== 'kr') { const s = tekort(k, V[k]); if (s) return {d: 'tocht', k: s, voor: B}; } }
  for (const o of L) for (const k in o.v) { const s = weg(k, o.v[k], ''); if (s) return s; }
  if (P().beds().slice(0, P().bedden()).every(q => !q)) { if (P().heb('ijs') < 1) return P().haalKan() ? {d: 'put', k: 'ijs', voor: ''} : null; return Werf.werkt('kas') ? {d: 'plant', k: 'zuurstof', r: 'lucht', w: 'kas', voor: ''} : null; }
  return null;
}
// kan deze stap op dit moment echt? Voor de tests
function klopt(s) { switch (s?.d) { case 'bouw': return !Werf.waarom(s.k); case 'oogst': return P().klaar(s.w).length > 0; case 'lever': return P().teLeveren() > 0; case 'put': return P().haalKan(); case 'bak': return P().bakN() > 0; case 'plant': case 'maak': return P().open_(s.r) && kanMaken(s.r); case 'tocht': return RUW.includes(s.k); case 'koop': return P().heb('kr') >= P().prijsVan(s.k); } return false; }
return {kort, schep, mensen, vroeg, VROEG, doel, stap, klopt};
})();
