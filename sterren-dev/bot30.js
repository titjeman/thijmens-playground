// Bot: 30 dagen Sterrensmid, drie sessies van 20 minuten per dag, met een eigen klok en zonder beeld.
// node sterren-dev/bot30.js [app] [uitvoer.json] [zaad]
// Hij oogst, plant, maakt, levert, bouwt, landt (nagespeeld met dezelfde buitkansen als het echte spel) en koopt versieringen.
const fs = require('fs'), vm = require('vm'), path = require('path');
const APP = process.argv[2] || path.join(__dirname, '..', 'sterren'), UIT = process.argv[3] || '', ZAAD = +(process.argv[4] || 1), DAGEN = +(process.argv[5] || 30);
// ---- een nagemaakte browser: genoeg om de rekenregels te laden, zonder scherm
const niets = new Proxy(function () {}, {get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k === 'hidden' ? true : niets, set: () => true, apply: () => niets, construct: () => niets});
const opslag = {}, ls = {getItem: k => opslag[k] ?? null, setItem: (k, v) => { opslag[k] = String(v); }, removeItem: k => { delete opslag[k]; }};
let a = ZAAD * 7919; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let klok = Date.UTC(2027, 0, 4, 7, 0); class D extends Date { constructor(...x) { x.length ? super(...x) : super(klok); } static now() { return klok; } }
const M = Object.create(Math); for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k]; M.random = rnd;
const g = {document: niets, localStorage: ls, navigator: {}, location: {hostname: 'x.github.io', search: '', protocol: 'https:'}, matchMedia: () => niets, addEventListener() {}, dispatchEvent() {}, CustomEvent: class {}, URLSearchParams, performance: {now: () => klok}, requestAnimationFrame() {}, setTimeout() {}, clearTimeout() {}, setInterval() {}, speechSynthesis: niets, Image: niets, fetch: () => new Promise(() => {}), console, Date: D, Math: M, history: niets, structuredClone};
g.Klank = niets; g.window = g.self = g; vm.createContext(g);
const laad = f => vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), g, {filename: f});
for (const f of ['proef.js', 'basistekst.js', 'basiswoord.js', 'bezigtekst.js', 'overtekst.js', 'onderweg.js', 'avond.js', 'mineralen.js', 'smid.js', 'niveau.js', 'mooi.js', 'productie.js', 'klanten.js', 'werf.js', 'uitrusting.js', 'nest.js']) laad(f);
// de werelden die de bot kent: naam, soort plek, zwaarte. De rest van de app is hier niet nodig
vm.runInContext(`const Bezig = {GER: [], heeft: () => false}, Expeditie = {zwaarte: p => p.z}, Overleven = {gevaren: () => []}, Eigen = {}; Smid.begin({obj: {}, meld() {}});
 globalThis.B = {Smid, Niveau, Mooi, Productie, Klanten, Werf, Mineralen, Uitrusting};`, g);
const {Smid, Niveau, Mooi, Productie: P, Klanten, Werf, Mineralen} = g.B, S = Smid.s;
const PLEK = [['Maan', 'rots', 'Moon', 0], ['Mars', 'rots', 'Mars', 0], ['Mercurius', 'rots', 'Mercury', 0], ['Venus', 'rots', 'Venus', 0], ['Io', 'rots', 'Io', 1], ['Europa', 'ijs', 'Europa', 1], ['Titan', 'ijs', 'Titan', 1], ['Callisto', 'ijs', 'Callisto', 1], ['Pluto', 'ijs', 'Pluto', 2]].map(([naam, k, w, z]) => { const p = {naam, k, wereld: w, z, ...Smid.PLEK[k], id: w}; p.b = p.b_ = Mineralen.stoffen({k, wereld: w}); return p; });
PLEK.push(...[['Bennu', 'puin', 'bennu', 0], ['Psyche', 'puin', 'psyche', 1], ['Aldebaran', 'rood', '', 2], ['Spica', 'blauw', '', 2]].map(([naam, k, bron, z]) => { const p = {naam, k, bron, z, ...Smid.PLEK[k], id: naam}; p.b = p.b_ = Mineralen.stoffen({k, bron}); return p; }));

// ---- wat er nieuw was, per dag en sessie
const nieuw = [], gezien = new Set(); let dag = 1, sessie = 1, speel = 0; const punt = {};
const iets = (soort, k) => { const id = soort + ':' + k; if (gezien.has(id)) return; gezien.add(id); nieuw.push({dag, sessie, min: Math.round(speel), soort, k}); };
const stand = {}; const kijk = () => { for (const k of ['koepel', 'silo', ...Object.keys(Smid.BOUW)]) { const n = Werf.niveau(k); if (stand[k] === undefined) stand[k] = k === 'koepel' || k === 'silo' || k === 'kas' ? 1 : 0; if (n > stand[k]) { stand[k] = n; iets('gebouw', k + n); } } while (Niveau.volgende()) { const n = Niveau.volgende(); iets('niveau', n); punt[n] ??= {dag, sessie, min: Math.round(speel)}; Niveau.gezien(); } for (const o of Klanten.lijst()) if (!o.tot) iets('bemanning', o.w); for (let q; q = P.nieuws();) iets(q.s, q.k + q.n); };
let verdiend = 0, uitgegeven = 0, vorigKr = 0; const teller = {landingen: 0, geleverd: 0, vracht: 0, vrachtVol: 0, bezoek: 0, oogst: 0};
const boek = () => { const k = P.heb('kr'), d = k - vorigKr; if (d > 0) verdiend += d; else uitgegeven -= d; vorigKr = k; };

// ---- de speler
const wens = () => { // wat willen we bouwen of verbeteren
  const l = []; for (const k in Smid.BOUW) if (!Smid.geb(k) && !Smid.BOUW[k].op && Niveau.vrij(Smid.BOUW[k])) l.push([k, 0]); for (const k in Werf.VER) if (Werf.niveau(k) && Werf.niveau(k) < 5 && (k === 'koepel' ? Niveau.nu() >= Werf.vanaf(k) : Werf.niveau(k) < Werf.kop())) l.push([k, Werf.niveau(k)]);
  return l.filter(([k]) => !Werf.bezig(k)).sort((x, y) => x[1] - y[1] || (x[0] === 'koepel' ? -1 : 0));
};
const prijs = k => Smid.prijs(Werf.kosten(k));
const receptVan = k => Object.keys(P.RECEPT).find(r => P.uitVan(r) === k && P.open_(r) && Smid.geb(P.RECEPT[r].w));
function tekort() { // wat missen we voor bestellingen, vracht en de volgende twee wensen
  const t = {}; const wil = (k, n) => { if (k !== 'kr') t[k] = (t[k] || 0) + n; };
  for (const [k] of wens().slice(0, 2)) for (const [q, n] of Object.entries(prijs(k))) wil(q, n);
  for (const o of Klanten.lijst()) if (!o.tot) for (const k in o.v) wil(k, o.v[k]); const v = Klanten.vracht(); if (v && !v.weg) for (const q of v.k) if (!q.af) wil(q.k, q.n); return t;
}
function maak(lang) {
  const t = tekort(), onder = {}; for (const w of P.WERK) if (Smid.geb(w)) for (const q of P.rij(w)) { const u = P.uitVan(q.r); onder[u] = (onder[u] || 0) + P.RECEPT[q.r].uit; }
  const vraag = {}; const zak = (k, n, d = 0) => { const mis = n - Math.max(0, P.heb(k) + (onder[k] || 0) - (vraag[k] || 0)); vraag[k] = (vraag[k] || 0) + n; const r = receptVan(k); if (mis > 0 && r && d < 4) for (const q in P.RECEPT[r].in) zak(q, Math.ceil(mis / P.RECEPT[r].uit) * P.RECEPT[r].in[q], d + 1); };
  for (const k in t) zak(k, t[k]);
  for (let ronde = 0; ronde < 12; ronde++) { let iets_ = false;
    for (const w of ['lab', 'werkplaats', 'keuken', 'smelter', 'kas']) { if (!Werf.werkt(w)) continue; const vrij = w === 'kas' ? P.beds().filter((q, i) => !q && i < P.bedden()).length : P.plekken(w) - P.rij(w).length; if (!vrij) continue;
      const kan = Object.keys(P.RECEPT).filter(r => P.RECEPT[r].w === w && P.open_(r) && P.kan(P.RECEPT[r].in)); if (!kan.length) continue;
      const score = r => { const u = P.uitVan(r), nodig = (vraag[u] || 0) - P.heb(u) - (onder[u] || 0); return (nodig > 0 ? 100 + Math.min(nodig, 20) : -P.heb(u) * 2 - (onder[u] || 0) * 2) + (lang ? Math.min(P.RECEPT[r].d / 600, 45) : -Math.min(P.RECEPT[r].d / 600, 25)) + rnd() * 6; };
      const r = kan.sort((x, y) => score(y) - score(x))[0], u = P.uitVan(r); if (!lang && score(r) < 20 && P.heb(u) > 12) continue; if (lang && P.heb(u) > 20) continue; if (P.zetAan(r)) { onder[u] = (onder[u] || 0) + P.RECEPT[r].uit; iets_ = true; } }
    if (!iets_) break; }
}
function bouwen() {
  const af = Werf.check(); if (af?.startsWith('pak:')) iets('pak', af.slice(4) + Smid.lvl(af.slice(4)));
  const pot = Niveau.nu() > 14 ? 500 : 0, mag = k => !Werf.waarom(k) && P.heb('kr') - (prijs(k).kr || 0) >= pot; for (const [k] of wens()) if (mag(k)) Werf.start(k); if (Werf.lijst().length < Werf.robots()) for (const [k] of wens()) if (mag(k)) { Werf.start(k); break; }
  if (!Werf.pw) { const l = Smid.PAK.concat(['ruim', 'boor', 'motor']).filter(k => !Werf.pakWaarom(k)).sort((x, y) => Smid.lvl(x) - Smid.lvl(y)); const w = wens()[0], k = l.find(k => { if (!w) return true; const a = prijs(w[0]), c = Smid.prijs(Smid.SCHIP[k].k[Smid.lvl(k)]); return Object.keys(c).every(q => !a[q] || P.heb(q) - c[q] >= a[q]); }); if (k) Werf.pak(k); }
}
function leveren() {
  const w = wens()[0], a = w ? prijs(w[0]) : {}, mag = v => Object.keys(v).every(k => !a[k] || P.heb(k) - v[k] >= a[k]);
  for (let k = 0; k < 6; k++) { const l = Klanten.lijst(), i = l.findIndex(o => !o.tot && P.kan(o.v) && mag(o.v)); if (i < 0) break; Klanten.lever(i); teller.geleverd++; }
  const v = Klanten.vracht(); if (v) { iets('vracht', 'raket'); v.k.forEach((q, i) => { if (!mag({[q.k]: q.n})) return; const r = Klanten.laadKist(i); if (r) { teller.vracht++; if (r.vol) teller.vrachtVol++; } }); }
  const q = Klanten.gast(); if (q) { iets('bezoek', q.w); if (Klanten.gastJa()) teller.bezoek++; }
}
const extra = {}; function kopen() { // een versiering als er genoeg over is na de eerstvolgende verbetering
  const spaar = Math.min(...wens().map(([k]) => prijs(k).kr || 0), 1e9), r = Math.max(Niveau.nu() > 14 ? 500 : 0, spaar > 1e8 ? 150 : Math.min(spaar, 700)); // boven niveau 14 houdt hij een spaarpot van 500
  for (const t of Mooi.teKoop()) if (P.heb('kr') > Mooi.TERREIN[t].p + r && Mooi.koopTerrein(t)) iets('terrein', t);
  const l = Object.keys(Mooi.L).filter(k => Mooi.vrij(k) && !Mooi.heeft(k)).sort((x, y) => Mooi.L[x].p - Mooi.L[y].p); for (const k of l) { if (P.heb('kr') < Mooi.L[k].p + r) break; const p = Mooi.plek(k); if (p && Mooi.zet(k, ...p)) { iets('versiering', k); break; } }
  // en zoals iedereen: af en toe nog een lantaarn, plantje of pad erbij (hooguit drie per dag, telt niet als nieuw).
  // Heeft hij ruim krediet, dan mag het ook een tweede boom of schommel zijn
  const klein = ['pad_tegel', 'pad_licht', 'lantaarn', 'plantenbak', 'struik', 'cactus', 'bloemen'].concat(P.heb('kr') > 2500 ? ['boom', 'palm', 'bank', 'schommel', 'bloemboog', 'standbeeld', 'vijver'] : []).filter(Mooi.vrij); if (extra.dag !== dag) { extra.dag = dag; extra.n = 0; } if (extra.n < 3 && P.heb('kr') > r + 300) { const k = klein[Math.floor(rnd() * klein.length)], p = Mooi.plek(k); if (p && Mooi.zet(k, ...p)) extra.n++; }
}
function verkoop() { if (P.plek() > 30) return; const t = tekort(); for (let n = 0; n < 40 && P.plek() < 45; n++) { const k = [...Object.keys(S.m), ...P.SPUL].filter(k => !['licht', 'goud', 'kristal'].includes(k)).map(k => [k, P.heb(k) - (t[k] || 0) - (k === 'ijs' ? 15 : 6)]).sort((x, y) => y[1] - x[1])[0]; if (!k || k[1] < 3) break; P.verkoop(k[0], Math.min(5, k[1])); } }
function basis(lang) { P.schuif(); if (P.put()) P.putLeeg(); if (P.bakN() > 5) P.bakLeeg(); for (const w of P.WERK) if (Smid.geb(w)) { const u = P.oogst(w); if (u) for (const k in u) { teller.oogst += u[k]; iets('product', k); } } if (!P.fit() && P.heb('soep') > 4) P.eet('soep'); leveren(); bouwen(); maak(lang); while (P.heb('ijs') < 6 && P.heb('kr') > 400) if (!P.koopStof('ijs')) break; { const t = tekort(); for (const k of ['ijzer', 'silicium', 'titaan']) if (P.heb(k) < 5 && P.plek() > 20 && P.heb('kr') > 250 && P.prijsVan(k) < P.KOOP[k] * 2.1) P.koopStof(k); } verkoop(); kopen(); kijk(); boek(); }
const wie = {};
function land() { // één landing: kiest een wereld die heeft wat er mist
  const t = tekort(), mist = Object.keys(t).filter(k => Smid.STOF[k] && P.heb(k) < t[k]), pak = Smid.lvl('schild'); const k = PLEK.filter(p => Smid.haalt(p) && (p.z <= pak + (teller.landingen > 3 ? 1 : 0)) && (teller.landingen > 1 || p.wereld === 'Moon')).map(p => ({p, v: mist.reduce((s, m) => s + (p.b_[m] || 0), 0) + rnd() * .5 - (wie[p.id] || 0) * .04 + (Object.keys(Mineralen.lijst(p)).some(i => !Smid.ken(i)) ? .4 : 0)})).sort((x, y) => y.v - x.v)[0]; if (!k) return false;
  const p = k.p; if (!wie[p.id]) iets('wereld', p.naam); wie[p.id] = (wie[p.id] || 0) + 1; if (!Smid.start(p)) return false; const l = Mineralen.lijst(p); let cap = 30 + 10 * Smid.lvl('ruim'); const u = {}; const z = Mineralen.zeldzaam(p), vond = [[z, 5]]; for (let i = 0; i < 6; i++) { const q = Mineralen.trek(l); vond.push([q, Math.max(1, Math.round((2 + Math.floor(rnd() * 3.5)) * Mineralen.AANTAL[Mineralen.raar(q)]))]); } if (p.z) vond.push(['grotkristal', 2]);
  if (rnd() < .82) for (const [i, n] of vond) { const m = Math.min(n, Math.floor(cap / Mineralen.kg(i))); if (m < 1) continue; cap -= m * Mineralen.kg(i); if (Smid.vond(i, m)) iets('mineraal', i); const s = Mineralen.L[i].s; if (s) u[s] = (u[s] || 0) + m; }
  Smid.thuis(p, u); if (rnd() < .6) { P.geef('kr', [40, 90, 160][p.z]); Smid.s.kernen = (S.kernen || 0) + 1; } teller.landingen++; return true;
}
P.begin(); vorigKr = P.heb('kr'); boek(); const dagen = [], stil = []; let zonder = 0;
for (dag = 1; dag <= DAGEN; dag++) { if (process.env.KIJK) console.log(dag, JSON.stringify(S.m), JSON.stringify(S.sp), wens().slice(0,3).map(([k])=>k+Werf.waarom(k)).join(' '), JSON.stringify(P.WERK.map(w=>Smid.geb(w)?P.rij(w).map(q=>q.r):0)));
  const begin = Date.UTC(2027, 0, 3 + dag, 6, 30); const vorig = nieuw.length;
  for (sessie = 1; sessie <= 3; sessie++) {
    klok = Math.max(klok, begin + [0, 5.5, 13][sessie - 1] * 36e5 + rnd() * 18e5); const v = nieuw.length; let t = 0; if (dag === 1 && sessie === 1) t = .5;
    const wil = dag === 1 ? [3, 11.5] : [5]; while (t < 20) { basis(t > 18.5); if (wil.length && t >= wil[0]) { wil.shift(); const s = 6.5; klok += s * 6e4; t += s; speel += s; land(); } else { klok += 3e4; t += .5; speel += .5; } }
    if (nieuw.length > v) zonder = 0; else { zonder++; stil.push([dag, sessie, zonder]); } }
  const l = nieuw.slice(vorig); dagen.push({dag, niveau: Niveau.nu(), krediet: P.heb('kr'), verdiend: Math.round(verdiend), uitgegeven: Math.round(uitgegeven), nieuw: l.length, dingen: l.map(q => q.soort + ' ' + q.k), silo: P.inhoud() + '/' + P.cap(), koepel: Werf.kop()});
}
const uit = {zaad: ZAAD, dagen, niveaus: punt, langste_stil: Math.max(0, ...stil.map(q => q[2])), sessies_zonder: stil.length, teller, versieringen: Mooi.staat().length, soorten: Object.keys(S.mk || {}).length, gebouwen: Object.fromEntries(Object.keys(Werf.VER).map(k => [k, Werf.niveau(k)])), pak: Smid.PAK.map(Smid.lvl).join(''), ervaring: S.ervb};
if (UIT) fs.writeFileSync(UIT, JSON.stringify(uit, null, 1));
console.log('dag  niveau krediet verdiend nieuw silo'); for (const d of dagen) console.log(String(d.dag).padStart(3), String(d.niveau).padStart(5), String(d.krediet).padStart(8), String(d.verdiend).padStart(8), String(d.nieuw).padStart(5), d.silo.padStart(9), d.dingen.slice(0, 7).join(', '));
console.log('stil:', stil.filter(q => q[2] > 1).map(q => 'd' + q[0] + 's' + q[1]).join(' ')); console.log('niveaus:', Object.entries(punt).map(([n, q]) => `${n}: d${q.dag}s${q.sessie} (${q.min}m)`).join('  ')); console.log('langste stil:', uit.langste_stil, 'sessies zonder nieuws:', stil.length, teller, 'versieringen', uit.soorten, 'gebouwen', uit.gebouwen, 'pak', uit.pak, uit.ervaring);
const e = dagen.at(-1), mis = []; if (dagen.some(d => !d.nieuw)) mis.push('dag zonder nieuws'); if (uit.langste_stil > 2) mis.push('langer dan 2 sessies niets nieuws'); if (!(punt[5]?.min <= 60)) mis.push('niveau 5 niet in het eerste uur'); if (!(punt[10]?.dag >= 2 && punt[10]?.dag <= 5)) mis.push('niveau 10 niet rond dag 3'); if (DAGEN >= 28 && !(punt[20]?.dag >= 17 && punt[20]?.dag <= 26)) mis.push('niveau 20 niet rond week 3'); if (DAGEN === 30 && !(e.krediet >= 500 && e.krediet <= 3000)) mis.push('krediet op dag 30: ' + e.krediet);
console.log(mis.length ? 'MIS ' + mis.join('; ') : 'ok   alle doelen gehaald'); process.exit(mis.length ? 1 : 0);
