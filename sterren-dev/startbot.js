// Startbot: speelt het eerste uur vanaf een lege opslag, tel voor tel, zonder beeld. Meet dode momenten: langer dan 20 tellen niets zinnigs kunnen doen.
// node sterren-dev/startbot.js [app] [uitvoer.json] [zaad]     KIJK=1 laat elke handeling zien
// Drie spelers: 'thuis' landt na de opening nooit, 'wissel' landt om de zes minuten, 'dag' speelt zes dagen tien minuten met één landing per dag.
const fs = require('fs'), path = require('path');
const APP = process.argv[2] || path.join(__dirname, '..', 'sterren'), UIT = process.argv[3] || '', ZAAD = +(process.argv[4] || 1), DOOD = 20;
const TEL = {oogst: 3, plant: 4, maak: 3, lever: 4, bouw: 5, put: 1.2, bak: 2, eet: 3, koop: 4, verkoop: 3, gast: 4, doel: 4, sier: 8, kist: 2, land: 300}; // hoeveel tellen een gewone speler over een handeling doet, met kijken erbij (geschat)

function speel(wie) {
  const R = require('./regels.js')(APP, ZAAD), {Smid, Niveau, Mooi, Productie: P, Klanten, Werf, Mineralen} = R, S = Smid.s;
  // zo laat de opening je opslag achter: Maan gezien, eerste toon binnen, drie bedden rijp
  S.op1 = 1; S.vl = 1; S.rel = {Moon: 1}; P.begin(); Niveau.begin(); S.les2 = 1;
  const t0 = R.klok, nu = () => (R.klok - t0) / 1000; let sp = 0; // sp: gespeelde tellen
  const log = [], dood = [], zien = [], gezien = new Set(), min_ = {}; let wacht = null, haal = 0, zonderDoel = 0, sluit = 0;
  const M = Math.floor, uur = 3600, noem = (s, k) => { const id = s + ' ' + k; if (gezien.has(id)) return; gezien.add(id); zien.push([Math.round(sp), id]); };
  const mens = () => R.Begin?.mensen ? R.Begin.mensen() : 2 + M(Niveau.nu() / 3);
  const kijk = () => { while (Niveau.volgende()) { noem('niveau', Niveau.volgende()); Niveau.gezien(); } for (const k in Smid.BOUW) if (Smid.geb(k)) noem('gebouw', k); for (const k of ['koepel', 'silo', 'ijsput', ...Object.keys(Smid.BOUW)]) if (Werf.VER[k]) { const n = Werf.niveau(k); if (n > 1) noem('gebouw', k + ' ' + n); } for (let i = 3; i <= mens(); i++) noem('bewoner', i); for (const o of Klanten.lijst()) if (!o.tot) noem('klant', o.w); while (P.nieuws()); if (Klanten.gast()) noem('bezoek', S.gast.w); if (Klanten.vracht()) noem('plek', 'vrachtraket'); if (Niveau.nu() > 1) noem('bewoner', 'robot'); };
  const wens = () => { const l = []; for (const k in Smid.BOUW) if (!Smid.geb(k) && !Smid.BOUW[k].op && Niveau.vrij(Smid.BOUW[k])) l.push([k, 0]); for (const k in Werf.VER) if (Werf.niveau(k) && Werf.niveau(k) < 5 && (k === 'koepel' || Werf.EIGEN?.[k] ? Niveau.nu() >= Werf.vanaf(k) : !Werf.EIGEN?.[k] && Werf.niveau(k) < Werf.kop())) l.push([k, Werf.niveau(k)]); return l.filter(([k]) => !Werf.bezig(k)).sort((x, y) => x[1] - y[1] || (x[0] === 'koepel' ? -1 : 0)).map(q => q[0]); };
  const prijs = k => Smid.prijs(Werf.kosten(k)), receptVan = k => Object.keys(P.RECEPT).find(r => P.uitVan(r) === k && P.open_(r) && Smid.geb(P.RECEPT[r].w));
  // wat is er nodig: voor de eerstvolgende twee wensen en alle bestellingen, tot op de grondstof teruggerekend
  function nodig() {
    const n = {}, erin = (k, a, d = 0) => { if (k === 'kr') return; n[k] = (n[k] || 0) + a; const mis = n[k] - P.heb(k), r = receptVan(k); if (mis > 0 && r && d < 4) for (const q in P.RECEPT[r].in) erin(q, Math.ceil(Math.min(mis, a) / P.RECEPT[r].uit) * P.RECEPT[r].in[q], d + 1); };
    for (const k of wens().slice(0, 2)) for (const [q, a] of Object.entries(prijs(k))) erin(q, a); for (const o of Klanten.lijst()) if (!o.tot) for (const k in o.v) erin(k, o.v[k]); return n;
  }
  const RUIM = 14; // meer dan dit op voorraad en niemand vraagt erom: dan is maken geen zinnige handeling meer
  // alles wat nu zin heeft, op volgorde van hoe een speler kiest
  function kan() {
    const l = [], N = nodig(), w0 = wens()[0], spaar = w0 ? prijs(w0) : {}, mag = v => Object.keys(v).every(k => !spaar[k] || P.heb(k) - v[k] >= spaar[k]);
    for (const k of wens()) if (!Werf.waarom(k)) { l.push(['bouw', k, () => Werf.start(k)]); break; }
    for (const w of P.WERK) if (Smid.geb(w) && P.klaar(w).length && P.plek() > 3) l.push(['oogst', w, () => P.oogst(w)]);
    Klanten.lijst().forEach((o, i) => { if (!o.tot && P.kan(o.v) && mag(o.v)) l.push(['lever', o.w, () => Klanten.lever(i)]); });
    const q = Klanten.gast(); if (q && (q.s === 'geef' || P.heb(q.k) >= q.n)) l.push(['gast', q.w, () => Klanten.gastJa()]);
    const v = Klanten.vracht(); if (v && !v.weg) v.k.forEach((q, i) => { if (!q.af && P.heb(q.k) >= q.n && mag({[q.k]: q.n})) l.push(['kist', q.k, () => Klanten.laadKist(i)]); });
    if (Smid.takenOpen()) l.push(['doel', 'dag', () => Smid.innen(Smid.taken().findIndex(t => !t.af && Smid.taakKlaar(t)))]);
    const water = P.heb('ijs') < 4 + (N.ijs || 0); if (P.plek() > 0 && (P.haal ? water && P.haalKan() : P.put() >= (water ? 1 : 4))) l.push(['put', 'ijs', () => { haal++; return P.haal ? P.haal() : P.putLeeg(); }]);
    if (P.bakN() >= (P.heb('ijzer') < (N.ijzer || 0) ? 2 : 5)) l.push(['bak', 'robot', () => P.bakLeeg()]);
    for (const w of [...P.WERK].reverse()) { if (!Werf.werkt(w)) continue; const vrij = w === 'kas' ? P.beds().filter((q, i) => !q && i < P.bedden()).length : P.plekken(w) - P.rij(w).length; if (!vrij) continue; const onder = u => P.WERK.reduce((a, w) => a + (Smid.geb(w) ? P.rij(w).filter(q => P.uitVan(q.r) === u).length * P.RECEPT[P.rij(w).find(q => P.uitVan(q.r) === u)?.r]?.uit || 0 : 0), 0);
      const r = Object.keys(P.RECEPT).filter(r => P.RECEPT[r].w === w && P.open_(r) && P.kan(P.RECEPT[r].in)).map(r => { const u = P.uitVan(r), o = onder(u), mis = (N[u] || 0) - P.heb(u) - o; return [r, mis > 0 ? 100 + mis : P.heb(u) + o < RUIM ? 20 - P.heb(u) - o - P.RECEPT[r].d / 600 : -1]; }).filter(q => q[1] >= 0).sort((a, b) => b[1] - a[1])[0];
      if (r) l.push([w === 'kas' ? 'plant' : 'maak', r[0], () => { if (w !== 'kas') return P.zetAan(r[0]); for (let i = 0; i < vrij; i++) if (P.zetAan(r[0]) && (S.les2 | 0) < 5 && sp < 120) { const b = P.beds(); for (const q of b) if (q && q.b === R.klok) q.e = Math.min(q.e, q.b + 14000); } return true; }]); }
    for (const k of Object.keys(P.KOOP)) if ((N[k] || 0) > P.heb(k) && k !== 'ijs' && P.heb('kr') - (spaar.kr || 0) >= P.prijsVan(k) && P.prijsVan(k) < P.KOOP[k] * 2.1) { l.push(['koop', k, () => P.koopStof(k)]); break; }
    if (P.heb('soep') > 4 && !P.fit()) l.push(['eet', 'soep', () => P.eet('soep')]);
    const m = Object.keys(Mooi.L).filter(k => Mooi.vrij(k) && !Mooi.L[k].kijk && !Mooi.heeft(k)).sort((x, y) => Mooi.L[x].p - Mooi.L[y].p)[0]; if (m && P.heb('kr') >= Mooi.L[m].p + (spaar.kr || 0) + 15 && Mooi.plek(m)) l.push(['sier', m, () => { const p = Mooi.plek(m); noem('versiering', m); return Mooi.zet(m, ...p); }]);
    if (P.plek() < 8) { const k = [...Object.keys(S.m), ...P.SPUL].filter(k => k !== 'licht' && P.heb(k) - (N[k] || 0) > 5).sort((a, b) => P.heb(b) - P.heb(a))[0]; if (k) l.push(['verkoop', k, () => P.verkoop(k, 5)]); }
    return l;
  }
  // waar wacht je op, als er niets kan
  function waarom() { const N = nodig(), u = []; if (P.heb('ijs') < 1) u.push('water'); for (const k of ['ijzer', 'silicium', 'titaan', 'koolstof']) if ((N[k] || 0) > P.heb(k)) u.push(k); const l = [...P.WERK.filter(w => Smid.geb(w)).flatMap(w => P.rij(w).filter(q => q.e > R.klok)), ...Werf.lijst()].sort((a, b) => a.e - b.e)[0]; if (l) u.push('klaar over ' + Math.round((l.e - R.klok) / 1000) + 's: ' + (l.r || l.k)); return u.join(', ') || 'niets loopt'; }
  const stap = (d, echt = true) => { R.klok += d * 1000; if (echt) sp += d; };
  const eindDood = () => { if (wacht) { const d = Math.round(sp - wacht.t); if (d > DOOD) dood.push({min: +(wacht.t / 60).toFixed(1), tellen: d, op: wacht.op}); wacht = null; } };
  const PLEK = [['Mars', 'Mars', 0], ['Maan', 'Moon', 0], ['Mercurius', 'Mercury', 0], ['Venus', 'Venus', 0]]; let nr = 0;
  function land() { eindDood(); const [naam, w, z] = PLEK[nr++ % 4], p = {naam, k: 'rots', wereld: w, z, ...Smid.PLEK.rots, id: w}; p.b = p.b_ = Mineralen.stoffen({k: 'rots', wereld: w}); if (!Smid.start(p)) return; stap(TEL.land); const l = Mineralen.lijst(p), u = {}, nw = []; let cap = 26; for (let i = 0; i < 6; i++) { const id = Mineralen.trek(l), n = Math.min(3, M(cap / Mineralen.kg(id))); if (n < 1) continue; cap -= n * Mineralen.kg(id); if (Smid.vond(id, n)) nw.push(Mineralen.raar(id)); const s = Mineralen.L[id].s; if (s) u[s] = (u[s] || 0) + n; } Smid.thuis(p, u, {goed: true, opdracht: true, nieuw: nw}); noem('wereld', naam); if ((S.les2 | 0) < 9) S.les2 = 9; log.push([Math.round(sp), 'land', naam, JSON.stringify(u)]); }
  function basis(tot) { // in de basis tot tel 'tot'
    while (sp < tot) {
      const af = Werf.check(); P.schuif(); kijk(); const l = kan(), m = M(sp / 60); min_[m] ??= {kan: new Set(), wacht: 0, op: ''}; for (const q of l) min_[m].kan.add(q[0] + ' ' + q[1]);
      if (R.Begin) { const d = R.Begin.stap(); if (d && !R.Begin.klopt(d)) zonderDoel++; }
      if (!l.length) { if (!wacht) wacht = {t: sp, op: waarom()}; min_[m].wacht++; min_[m].op = waarom(); stap(1); continue; }
      eindDood(); const q = l[0]; q[2](); for (const k in S.gm || {}) noem('product', k); log.push([Math.round(sp), q[0], q[1]]); if (process.env.KIJK) console.log(wie, Math.round(sp), q[0], q[1], 'nv' + Niveau.nu(), JSON.stringify(S.m), JSON.stringify(S.sp || {}), 'kr' + P.heb('kr')); stap(TEL[q[0]]);
    }
  }
  if (wie === 'thuis') basis(uur); else if (wie === 'wissel') { basis(90); while (sp < uur) { land(); basis(Math.min(uur, sp + 360)); } } else for (let d = 0; d < 6; d++) { const b = sp; basis(b + 150); land(); basis(b + 600); eindDood(); R.klok += 23.5 * 36e5; P.rechtzetten(); }
  eindDood(); kijk(); // hoe lang zie je in de basis niets nieuws? Een landing is zelf een plek, dus die tijd telt niet mee
  const gaten = l => { const g = []; let v = 0; const weg = (a, b) => log.filter(q => q[1] === 'land').reduce((s, q) => s + Math.max(0, Math.min(b, q[0]) - Math.max(a, q[0] - TEL.land)), 0), meet = t => { const d = t - v - weg(v, t); if (d > 180) g.push([+(v / 60).toFixed(1), Math.round(d)]); v = t; }; for (const [t] of l) meet(t); meet(sp); return g; };
  const gat = gaten(zien.filter(q => !/^product|^versiering/.test(q[1]))), gatAlles = gaten(zien);
  const uren = {}; for (const [t, id] of zien) if (/^gebouw/.test(id)) uren[id.slice(7)] = +(t / 60).toFixed(1);
  return {wie, niveau: Niveau.nu(), krediet: P.heb('kr'), dood: dood.length, doodTellen: dood.reduce((a, q) => a + q.tellen, 0), langste: Math.max(0, ...dood.map(q => q.tellen)), eerste20: dood.filter(q => q.min < 20).length, haal, zonderDoel, gebouwen: uren, nieuw: zien.length, gatenNieuw: gat, gatenAlles: gatAlles, momenten: dood, zien, minuten: Object.entries(min_).map(([m, q]) => ({min: +m, kan: [...q.kan], wacht: q.wacht, op: q.op}))};
}
const uit = ['thuis', 'wissel', 'dag'].map(speel); if (UIT) fs.writeFileSync(UIT, JSON.stringify(uit, null, 1));
for (const q of uit) { console.log(`\n== ${q.wie}: niveau ${q.niveau}, krediet ${q.krediet}, dode momenten ${q.dood} (samen ${q.doodTellen} tellen, langste ${q.langste}, eerste 20 minuten ${q.eerste20}), putten ${q.haal}, zonder doel ${q.zonderDoel}, iets nieuws ${q.nieuw} keer`); console.log('gebouwen', JSON.stringify(q.gebouwen)); console.log('langer dan 3 minuten geen nieuw gebouw, bewoner of plek [minuut, tellen]:', JSON.stringify(q.gatenNieuw), 'met producten en versieringen erbij:', JSON.stringify(q.gatenAlles)); for (const d of q.momenten.slice(0, 7)) console.log(`  minuut ${d.min}: ${d.tellen} tellen, wacht op ${d.op}`); }
process.exitCode = 0;
module.exports = {speel};
