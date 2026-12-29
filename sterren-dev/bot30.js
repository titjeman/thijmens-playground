// Bot: 30 dagen Sterrensmid, drie sessies van 20 minuten per dag, met een eigen klok en zonder beeld.
// node sterren-dev/bot30.js [app] [uitvoer.json] [zaad]
// Hij oogst, plant, maakt, levert, bouwt, landt (nagespeeld met dezelfde buitkansen als het echte spel) en koopt versieringen.
const fs = require('fs'), path = require('path');
const APP = process.argv[2] || path.join(__dirname, '..', 'sterren'), UIT = process.argv[3] || '', ZAAD = +(process.argv[4] || 1), DAGEN = +(process.argv[5] || 30);
const R = require('./regels.js')(APP, ZAAD), rnd = R.rnd;
const {Smid, Niveau, Mooi, Productie: P, Klanten, Werf, Mineralen} = R, S = Smid.s;
const PLEK = [['Maan', 'rots', 'Moon', 0], ['Mars', 'rots', 'Mars', 0], ['Mercurius', 'rots', 'Mercury', 0], ['Venus', 'rots', 'Venus', 0], ['Io', 'rots', 'Io', 1], ['Europa', 'ijs', 'Europa', 1], ['Titan', 'ijs', 'Titan', 1], ['Callisto', 'ijs', 'Callisto', 1], ['Ganymedes', 'ijs', 'Ganymede', 1], ['Pluto', 'ijs', 'Pluto', 2]].map(([naam, k, w, z]) => { const p = {naam, k, wereld: w, z, ...Smid.PLEK[k], id: w}; p.b = p.b_ = Mineralen.stoffen({k, wereld: w}); return p; });
PLEK.push(...[['Bennu', 'puin', 'bennu', 0], ['Psyche', 'puin', 'psyche', 1], ['Vesta', 'puin', 'vesta', 1], ['Aldebaran', 'rood', '', 2], ['Spica', 'blauw', '', 2]].map(([naam, k, bron, z]) => { const p = {naam, k, bron, z, ...Smid.PLEK[k], id: naam}; p.b = p.b_ = Mineralen.stoffen({k, bron}); return p; }));

// blije werelden: vaste buit en een gave voor de basis (blij.js, gaven.js). Elke landing daar is een blije tocht
PLEK.push(...[['Enceladus', 'ijs', 'enceladus', 1], ['Ceres', 'ijs', 'ceres', 1], ['Miranda', 'ijs', 'miranda', 1], ['Alfa Centauri', 'ster', '', 2]].map(([naam, k, bron, z]) => { const p = {naam, k, bron, z, ...Smid.PLEK[k], id: naam}; p.b = p.b_ = Mineralen.stoffen({k, bron}); return p; }));
const BLIJ = {Titan: ['vlucht', {koolstof: 6}], Enceladus: ['water', {ijs: 8}], Ceres: ['kas', {ijs: 3, silicium: 4}], Miranda: ['oven', {ijs: 5, kristal: 1}], Bennu: ['bouw', {ijzer: 8}], 'Alfa Centauri': ['plein', {koolstof: 5, zuurstof: 3}]};
// gereedschap (bezig.js), wat het elders opent (plekopen.js en plekopen2.js, de tabel komt uit het spel) en de tonen van het lied (signaal.js). Aanname: de helft van de goede tochten doet de klus van die wereld af, en wie het gereedschap heeft, vindt de opening in drie van de vijf goede tochten.
// Elke dag volgt hij één keer, in de tweede sessie, het doel op zijn basis (SignaalBasis.doel): om de beurt een plek die op hem wacht, een klus die gereedschap geeft en de volgende toon (Plekopen.raad, dezelfde functie als het spel). Wie zo komt, zoekt de plek op en vindt hem in vier van de vijf goede tochten. Wie voor zo.n klus komt, maakt hem in zeven van de tien goede tochten af
const GER = {Moon: 'schaduw', Mercury: 'spiegel', Mars: 'hoos', Io: 'lava', Europa: 'luister', Callisto: 'toon', Pluto: 'keten', psyche: 'magneet', Aldebaran: 'vlamvang', Spica: 'gloei'}, OPEN = R.Plekopen ? Object.fromEntries(Object.entries(R.Plekopen.alle()).map(([k, D]) => [k, D.ger])) : {}, TOON = ['Moon', 'Mars', 'Mercury', 'Bennu', 'Venus', 'Europa', 'Ganymede', 'Io', 'Callisto', 'Ceres', 'Psyche', 'Enceladus', 'Pluto', 'Aldebaran', 'Spica', 'Alfa Centauri'], ger = new Set(), tonen = new Set();
// ---- wat er nieuw was, per dag en sessie
const nieuw = [], gezien = new Set(); let dag = 1, sessie = 1, speel = 0; const punt = {};
const iets = (soort, k) => { const id = soort + ':' + k; if (gezien.has(id)) return; if (soort === 'gereedschap') (S.ger = S.ger || {})[k] = 1; if (soort === 'opening') R.Plekopen.zet(k, {o: 1, d: R.Plekopen.dag()}); gezien.add(id); nieuw.push({dag, sessie, min: Math.round(speel), soort, k}); };
const stand = {}; const kijk = () => { for (const k of ['koepel', 'silo', ...Object.keys(Smid.BOUW)]) { const n = Werf.niveau(k); if (stand[k] === undefined) stand[k] = k === 'koepel' || k === 'silo' || k === 'kas' ? 1 : 0; if (n > stand[k]) { stand[k] = n; iets('gebouw', k + n); } } while (Niveau.volgende()) { const n = Niveau.volgende(); iets('niveau', n); punt[n] ??= {dag, sessie, min: Math.round(speel)}; Niveau.gezien(); } for (const o of Klanten.lijst()) if (!o.tot) iets('bemanning', o.w); for (let q; q = P.nieuws();) iets(q.s, q.k + q.n); };
let verdiend = 0, uitgegeven = 0, vorigKr = 0; const teller = {landingen: 0, geleverd: 0, vracht: 0, vrachtVol: 0, bezoek: 0, oogst: 0};
const boek = () => { const k = P.heb('kr'), d = k - vorigKr; if (d > 0) verdiend += d; else uitgegeven -= d; vorigKr = k; };

// ---- de speler
const wens = () => { // wat willen we bouwen of verbeteren
  const l = []; for (const k in Smid.BOUW) if (!Smid.geb(k) && !Smid.BOUW[k].op && Niveau.vrij(Smid.BOUW[k])) l.push([k, 0]); for (const k in Werf.VER) if (Werf.niveau(k) && Werf.niveau(k) < 5 && (k === 'koepel' || Werf.EIGEN?.[k] ? Niveau.nu() >= Werf.vanaf(k) : !Werf.EIGEN?.[k] && Werf.niveau(k) < Werf.kop())) l.push([k, Werf.niveau(k)]);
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
  const l = Object.keys(Mooi.L).filter(k => Mooi.vrij(k) && !Mooi.L[k].kijk && !Mooi.heeft(k)).sort((x, y) => Mooi.L[x].p - Mooi.L[y].p); for (const k of l) { if (P.heb('kr') < Mooi.L[k].p + r) break; const p = Mooi.plek(k); if (p && Mooi.zet(k, ...p)) { iets('versiering', k); break; } }
  // en zoals iedereen: af en toe nog een lantaarn, plantje of pad erbij (hooguit drie per dag, telt niet als nieuw).
  // Heeft hij ruim krediet, dan mag het ook een tweede boom of schommel zijn
  const klein = ['pad_tegel', 'pad_licht', 'lantaarn', 'plantenbak', 'struik', 'cactus', 'bloemen'].concat(P.heb('kr') > 2500 ? ['boom', 'palm', 'bank', 'schommel', 'bloemboog', 'standbeeld', 'vijver'] : []).filter(Mooi.vrij); if (extra.dag !== dag) { extra.dag = dag; extra.n = 0; } if (extra.n < 3 && P.heb('kr') > r + 300) { const k = klein[Math.floor(rnd() * klein.length)], p = Mooi.plek(k); if (p && Mooi.zet(k, ...p)) extra.n++; }
}
const DIEP = ['ammoniakijs', 'methaanijs', 'zwavelijs', 'helium3', 'kernvonk']; function verkoop() { for (const k of DIEP) while (P.heb(k) > 16) if (!P.verkoop(k, 5)) break; if (P.plek() > 30) return; const t = tekort(); for (let n = 0; n < 40 && P.plek() < 45; n++) { const k = [...Object.keys(S.m), ...P.SPUL].filter(k => !['licht', 'goud', 'kristal', ...DIEP].includes(k)).map(k => [k, P.heb(k) - (t[k] || 0) - (k === 'ijs' ? 15 : 6)]).sort((x, y) => y[1] - x[1])[0]; if (!k || k[1] < 3) break; P.verkoop(k[0], Math.min(5, k[1])); } }
function basis(lang) { P.schuif(); if (RZ === 'ballon') { const u = R.Reuzen.leeg(); if (u) teller.ballon = (teller.ballon || 0) + (u.waterstof || 0); } if (P.haal) for (let i = 0; i < 5 && P.haalKan(); i++) P.haal(); else if (P.put()) P.putLeeg(); if (P.bakN() > 5) P.bakLeeg(); for (const w of P.WERK) if (Smid.geb(w)) { const u = P.oogst(w); if (u) for (const k in u) { teller.oogst += u[k]; iets('product', k); } } if (!P.fit() && P.heb('soep') > 4) P.eet('soep'); leveren(); bouwen(); maak(lang); while (P.heb('ijs') < 6 && P.heb('kr') > 400) if (!P.koopStof('ijs')) break; { const t = tekort(); for (const k of ['ijzer', 'silicium', 'titaan']) if (P.heb(k) < 5 && P.plek() > 20 && P.heb('kr') > 250 && P.prijsVan(k) < P.KOOP[k] * 2.1) P.koopStof(k); } verkoop(); kopen(); kijk(); boek(); }
// elke sessie één dagdoel ophalen, zoals een gewone speler
function dagdoel() { const l = Smid.taken(), i = l.findIndex(t => !t.af); if (i < 0 || teller.landingen < 1) return; l[i].n = 9; if (Smid.innen(i)) teller.doelen = (teller.doelen || 0) + 1; }
const wie = {};
// REUZEN=vlucht: elke dag één vlucht in een gasreus erbij (uitkomsten van sterren-dev/reusbot.js), zonder ballonnen. REUZEN=ballon: met ballonnen die hij elke sessie leegt
const RZ = process.env.REUZEN || '', VL = RZ ? require('./reusbot.js') : null; let rzn = 0; function reus() { const Z = R.Reuzen, b = Z.L[rzn % 4], wie_ = ['voorzichtig', 'voorzichtig', 'gewoon', 'gewoon', 'hebberig'][Math.floor(rnd() * 5)]; if (!Z.start(b)) return; const v = VL.vlieg(b, wie_, 100 + rzn * 13 + ZAAD, Z.romp(), Z.delen()); rzn++; const k = Z.klaar(b, {goed: v.goed, d: v.d, gas: v.gas, dia: v.dia, e: v.e, gezien: v.gezien}); teller.reus = (teller.reus || 0) + (v.goed ? 1 : 0); if (v.goed && !gezien.has('reus:' + b)) iets('reus', b); if (RZ === 'ballon' && k.beter) Z.hang(b, v.d); for (const d in Z.DEEL) if (Z.koopDeel(d)) iets('toestel', d + Z.trap(d)); for (const m in Z.MOOI) if (!Mooi.heeft(m) && Z.maakMooi(m)) iets('versiering', m); Z.tanken(); }
// waar het doel op zijn basis heen wijst. Hij kan er alleen heen als hij er ook uit zichzelf heen kon
function doelWereld(lijst) { const toon = lijst.filter(p => TOON.includes(p.wereld || p.naam) && !tonen.has(p.wereld || p.naam)).sort((a, b) => TOON.indexOf(a.wereld || a.naam) - TOON.indexOf(b.wereld || b.naam))[0], w = R.Plekopen?.raad(toon, lijst); return w || (toon ? {p: toon} : null); }
function land() { // één landing: kiest een wereld die heeft wat er mist
  const t = tekort(), mist = Object.keys(t).filter(k => Smid.STOF[k] && P.heb(k) < t[k]), pak = Smid.lvl('schild'), kan = PLEK.filter(p => Smid.haalt(p) && (p.bron !== 'vesta' || Niveau.nu() >= 3) && (p.z <= pak + (teller.landingen > 3 ? 1 : 0)) && (teller.landingen > 1 || p.wereld === 'Moon')), wijst = sessie === 2 && dag > 1 ? doelWereld(kan) : null; const k = wijst || kan.map(p => ({p, v: mist.reduce((s, m) => s + (p.b_[m] || 0), 0) + rnd() * .5 - (wie[p.id] || 0) * .04 + (Object.keys(Mineralen.lijst(p)).some(i => !Smid.ken(i)) ? .4 : 0) - (R.Soorten.meester(p) ? .5 : 0) + (R.Gaven && BLIJ[p.naam] && !R.Gaven.aan(BLIJ[p.naam][0]) ? .15 : 0)})).sort((x, y) => y.v - x.v)[0]; if (!k) return false;
  const p = k.p; if (!wie[p.id]) iets('wereld', p.naam); wie[p.id] = (wie[p.id] || 0) + 1; if (!Smid.start(p)) return false; const l = Mineralen.lijst(p); let cap = 30 + 10 * Smid.lvl('ruim'); const u = {}; const z = Mineralen.zeldzaam(p), vond = [[z, 5]]; for (let i = 0; i < 6; i++) { const q = Mineralen.trek(l); vond.push([q, Math.max(1, Math.round((2 + Math.floor(rnd() * 3.5)) * Mineralen.AANTAL[Mineralen.raar(q)]))]); } if (p.z) vond.push(['grotkristal', 2]);
  // extra aders volgens de soort wereld (expeditie.js, extraBuit): de speler vindt er ongeveer de helft van
  const M = R.Soorten.nu(p), mees = M.k === 'meester', top = Object.keys(l).filter(i => Mineralen.L[i].s).sort((a, b) => Mineralen.raar(b) - Mineralen.raar(a)), nx = Math.round((mees ? 3 + M.buit * 2 : M.k === 'lief' ? 2 : (M.buit - 1) * 5) / 2); for (let i = 0; i < nx; i++) { const id = mees && i % 2 === 0 ? top[0] : top[Math.min(top.length - 1, 1 + i % 2)]; vond.push([id, Mineralen.raar(id) > 2 ? 3 : mees ? 6 : 4]); }
  const B = R.Gaven && BLIJ[p.naam]; if (B && !k.plek && !k.klus) { Smid.thuis(p, {...B[1]}, {goed: true, opdracht: true, nieuw: []}); P.geef('kr', 20 * (p.z + 1)); R.Gaven.geef(B[0]); R.Soorten.klaar(p, 'goed', 100); if (B[0] === 'water' && !ger.has('pluim')) { ger.add('pluim'); iets('gereedschap', 'pluim'); } if (p.naam === 'Bennu' && !ger.has('zweef') && vast() < .5) { ger.add('zweef'); iets('gereedschap', 'zweef'); } if (TOON.includes(p.naam) && !tonen.has(p.naam) && vast() < .6) { tonen.add(p.naam); if ([3, 9, 19].includes(tonen.size)) iets('lied', tonen.size); } teller.landingen++; teller.blij = (teller.blij || 0) + 1; return true; }
  // grote vondsten (pronk.js): meestal de eerste, soms een verder weg. Die gaan los van de rugzak mee
  const prk = []; if (teller.landingen > 1 && M.k !== 'lief') { const w = Object.keys(l).filter(i => Mineralen.L[i].s).sort((a, b) => Mineralen.raar(a) - Mineralen.raar(b)), f = [.7, .4, .2, .1]; for (let i = 0; i < 4; i++) if (rnd() < f[i]) prk.push([i > 2 ? z : w[Math.min(w.length - 1, Math.round(i / 3 * (w.length - 1)))], [4, 6, 9, 14][i] + p.z]); }
  const goed = rnd() < (mees ? .65 : M.k === 'lief' ? .98 : .82), nw = []; let ep = 0; R.Soorten.klaar(p, goed ? 'goed' : 'dood', 100); if (goed) for (const [i, n] of vond) { if (Mineralen.raar(i) > 2 && ep++ > (mees ? 2 : 0)) continue;  const m = Math.min(n, Math.floor(cap / Mineralen.kg(i))); if (m < 1) continue; cap -= m * Mineralen.kg(i); if (Smid.vond(i, m)) { iets('mineraal', i); nw.push(Mineralen.raar(i)); } const s = Mineralen.L[i].s; if (s) u[s] = (u[s] || 0) + m; }
  if (goed) for (const [i, n] of prk) { if (Smid.vond(i, n)) nw.push(Mineralen.raar(i)); const s = Mineralen.L[i].s; u[s] = (u[s] || 0) + n; }
  if (goed) extraPlek(p, k.plek, k.klus);
  const op = goed && rnd() < .6; Smid.thuis(p, u, {goed, opdracht: op, nieuw: goed ? nw : []}); if (op) { P.geef('kr', [40, 90, 160][p.z]); Smid.s.kernen = (S.kernen || 0) + 1; } teller.landingen++; return true;
}
function extraPlek(p, gericht, klus) { const w = p.wereld || p.id, sl = p.wereld || p.bron, g = GER[w] || GER[p.bron]; if (g && !ger.has(g) && vast() < (klus ? .7 : .5)) { ger.add(g); iets('gereedschap', g); } if (OPEN[sl] && ger.has(OPEN[sl]) && vast() < (gericht ? .8 : .6)) iets('opening', sl); if (TOON.includes(w) && !tonen.has(w) && vast() < .6) { tonen.add(w); if ([3, 9, 19].includes(tonen.size)) iets('lied', tonen.size); } }
let vz = ZAAD * 104729; const vast = () => { vz = (vz * 16807) % 2147483647; return vz / 2147483647; }; // eigen toeval, zodat de rest van de bot hetzelfde blijft
P.begin(); vorigKr = P.heb('kr'); boek(); const dagen = [], stil = []; let zonder = 0;
for (dag = 1; dag <= DAGEN; dag++) { if (process.env.KIJK) console.log(dag, JSON.stringify(S.m), JSON.stringify(S.sp), wens().slice(0,3).map(([k])=>k+Werf.waarom(k)).join(' '), JSON.stringify(P.WERK.map(w=>Smid.geb(w)?P.rij(w).map(q=>q.r):0)));
  const begin = Date.UTC(2027, 0, 3 + dag, 6, 30); const vorig = nieuw.length;
  for (sessie = 1; sessie <= 3; sessie++) {
    R.klok = Math.max(R.klok, begin + [0, 5.5, 13][sessie - 1] * 36e5 + rnd() * 18e5); const v = nieuw.length; let t = 0; if (dag === 1 && sessie === 1) t = .5;
    const wil = dag === 1 ? [3, 11.5] : [5]; while (t < 20) { R.Gaven?.water(); basis(t > 18.5); if (wil.length && t >= wil[0]) { wil.shift(); const s = 6.5; R.klok += s * 6e4; t += s; speel += s; land(); if (RZ && sessie === 2 && dag > 1) { R.klok += 24e4; t += 4; speel += 4; reus(); } dagdoel(); } else { R.klok += 3e4; t += .5; speel += .5; } }
    if (nieuw.length > v) zonder = 0; else { zonder++; stil.push([dag, sessie, zonder]); } }
  const l = nieuw.slice(vorig); dagen.push({dag, niveau: Niveau.nu(), krediet: P.heb('kr'), verdiend: Math.round(verdiend), uitgegeven: Math.round(uitgegeven), nieuw: l.length, dingen: l.map(q => q.soort + ' ' + q.k), silo: P.inhoud() + '/' + P.cap(), koepel: Werf.kop()});
}
const uit = {zaad: ZAAD, dagen, niveaus: punt, langste_stil: Math.max(0, ...stil.map(q => q[2])), sessies_zonder: stil.length, teller, versieringen: Mooi.staat().length, soorten: Object.keys(S.mk || {}).length, gebouwen: Object.fromEntries(Object.keys(Werf.VER).map(k => [k, Werf.niveau(k)])), pak: Smid.PAK.map(Smid.lvl).join(''), ervaring: S.ervb};
if (UIT) fs.writeFileSync(UIT, JSON.stringify(uit, null, 1));
console.log('dag  niveau krediet verdiend nieuw silo'); for (const d of dagen) console.log(String(d.dag).padStart(3), String(d.niveau).padStart(5), String(d.krediet).padStart(8), String(d.verdiend).padStart(8), String(d.nieuw).padStart(5), d.silo.padStart(9), d.dingen.slice(0, 7).join(', '));
console.log('stil:', stil.filter(q => q[2] > 1).map(q => 'd' + q[0] + 's' + q[1]).join(' ')); console.log('niveaus:', Object.entries(punt).map(([n, q]) => `${n}: d${q.dag}s${q.sessie} (${q.min}m)`).join('  ')); console.log('langste stil:', uit.langste_stil, 'sessies zonder nieuws:', stil.length, teller, 'versieringen', uit.soorten, 'gebouwen', uit.gebouwen, 'pak', uit.pak, uit.ervaring);
// een nieuwe handeling of plek: wereld, gereedschap, opening, plek van het lied, stuk land of een gebouw dat er nog niet stond
const plek_ = d => d.dingen.filter(q => /^(wereld|gereedschap|opening|lied|terrein|reus) |^gebouw [a-z]+1$/.test(q)), kaal = []; { let l = 0; for (const d of dagen.slice(0, 20)) { l = plek_(d).length ? 0 : l + 1; if (l > 1) kaal.push(d.dag); } } console.log('handeling of plek:', dagen.slice(0, 20).map(d => d.dag + ': ' + (plek_(d).map(q => q.replace(/^\w+ /, '')).join('+') || '-')).join(' | '));
const e = dagen.at(-1), mis = []; if (dagen[0].niveau > 6) mis.push('dag 1 geeft meer dan vijf niveaus'); if (kaal.length) mis.push('meer dan een dag zonder nieuwe handeling of plek, op dag ' + kaal.join()); if (dagen.some(d => !d.nieuw)) mis.push('dag zonder nieuws'); if (uit.langste_stil > 2) mis.push('langer dan 2 sessies niets nieuws'); if (!(punt[5]?.min <= 60)) mis.push('niveau 5 niet in het eerste uur'); if (!(punt[10]?.dag >= 2 && punt[10]?.dag <= 5)) mis.push('niveau 10 niet rond dag 3'); if (DAGEN >= 28 && !(punt[20]?.dag >= 17 && punt[20]?.dag <= 26)) mis.push('niveau 20 niet rond week 3'); if (DAGEN === 30 && !(e.krediet >= 500 && e.krediet <= 3000)) mis.push('krediet op dag 30: ' + e.krediet);
console.log(mis.length ? 'MIS ' + mis.join('; ') : 'ok   alle doelen gehaald'); process.exit(mis.length ? 1 : 0);
