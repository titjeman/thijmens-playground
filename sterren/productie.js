// Je voorraad: alleen materiaal dat je zelf buiten vindt (Smid.s.m). Tot versie 82 stonden hier ook kassen, ovens, eten, bestellingen en een silo met een grens.
// Wat daarvan in oude spellen staat, wordt hier één keer omgezet in materiaal (omzet). De oude velden (sp, kr, kn, pr, bed, wacht, nv, geb) blijven onaangeroerd in de opslag.
const Productie = (() => {
const {max, floor, round, ceil} = Math, S = () => Smid.s;
const heb = k => Smid.heb(k), bij = (k, n) => { S().m[k] = max(0, (+S().m[k] || 0) + n); }, kan = l => Object.entries(l).every(([k, n]) => heb(k) >= n), betaal = l => { for (const k in l) bij(k, -l[k]); };
// ronde tijden: tellen per 5, dan hele minuten, vanaf een kwartier per 5, vanaf een uur per kwartier, vanaf 3 uur per half uur
const mooi = s => { const st = s < 55 ? 5 : s < 900 ? 60 : s < 3600 ? 300 : s < 10800 ? 900 : 1800; return max(5, round(s / st) * st); };

// ---- de omzetting. RUW: wat er aan materiaal in elk oud product zat, langs alle oude recepten teruggerekend
const RUW = {sla: {ijs: .5}, aardappel: {ijs: .5}, katoen: {ijs: .5}, aardbei: {ijs: .67}, plaat: {ijzer: 1.5}, glas: {silicium: 1}, staal: {ijzer: 1.5, koolstof: 1}, legering: {titaan: 2, ijzer: 1.5, koolstof: 1}, soep: {ijs: 2}, brood: {ijs: 2}, maaltijd: {ijs: 4}, taart: {ijs: 4}, lamp: {silicium: 1, ijzer: 1.5}, kabel: {ijzer: .75, ijs: .25}, filter: {koolstof: 3, ijs: .5}, brandstofcel: {waterstof: 3, zuurstof: 2}, zonnecel: {silicium: 2, ijzer: .75, ijs: .25}, monster: {silicium: 3}, lens: {silicium: 3}, diamantboor: {diamant: 2, ijzer: 1.5, koolstof: 1}, chip: {silicium: .5, goud: .5}, gegevens: {silicium: 9}, sterkaart: {silicium: 9, kristal: 2}};
// oude recepten: [wat eruit kwam, hoeveel]. Alleen nodig voor wat er nog liep
const LIEP = {lucht: ['zuurstof', 2], sla: ['sla', 2], kool: ['koolstof', 2], aardappel: ['aardappel', 2], katoen: ['katoen', 2], aardbei: ['aardbei', 3], plaat: ['plaat', 2], glas: ['glas', 2], staal: ['staal', 2], legering: ['legering', 1], kabel: ['kabel', 2], chip: ['chip', 2]};
// wat gebouwen die er niet meer zijn hebben gekost, per niveau (1 t/m 5)
const GEBOUW = {
  koepel: [{}, {plaat: 6, glas: 4}, {staal: 6, lamp: 3}, {legering: 3, kabel: 6, filter: 2}, {legering: 5, chip: 4, zonnecel: 3}], kas: [{ijs: 6}, {plaat: 4, ijs: 8}, {glas: 8, lamp: 3}, {filter: 3, kabel: 4}, {zonnecel: 3, chip: 2}], silo: [{}, {plaat: 6}, {staal: 6, glas: 4}, {staal: 10, legering: 2}, {legering: 5, chip: 2}],
  smelter: [{ijzer: 10, ijs: 4}, {plaat: 6, koolstof: 6}, {staal: 5, glas: 4}, {legering: 2, filter: 2}, {legering: 5, chip: 3}], keuken: [{plaat: 3, ijzer: 4}, {plaat: 5, glas: 3}, {staal: 4, lamp: 3}, {filter: 3, kabel: 4}, {zonnecel: 2, chip: 2}], werkplaats: [{plaat: 8, glas: 4}, {plaat: 8, lamp: 2}, {staal: 8, kabel: 3}, {legering: 3, lens: 1}, {legering: 5, chip: 3}],
  lab: [{glas: 8, staal: 4, lamp: 2}, {glas: 8, lamp: 3}, {kabel: 6, filter: 2}, {zonnecel: 2, lens: 2}, {chip: 4, gegevens: 1}], ijsput: [{}, {plaat: 3, glas: 2}, {staal: 3, kabel: 2}, {legering: 1, filter: 2}, {zonnecel: 2, chip: 2}], haven: [{plaat: 6, lamp: 2}], antenne: [{kabel: 4, silicium: 10}], museum: [{staal: 6, glas: 8, titaan: 6}], heli: [{titaan: 10, silicium: 20}]};
// krediet: wat je er in de oude winkel voor kreeg, vijf stuks per keer en elke volgende keer de helft van de beginprijs duurder. We kopen om de beurt wat het minst kost
const KOOP = {ijs: 15, ijzer: 20, koolstof: 30, zuurstof: 30, silicium: 35, titaan: 60};
const SONDE = {gordel: {ijzer: 8}, europa: {ijs: 8}, betelgeuze: {koolstof: 7}, krab: {titaan: 3, ijzer: 4}};
// s is de opslag zelf (Smid is bij het laden nog niet klaar). Geeft terug of er iets te melden is
function omzet(s) {
  if (s.k2) return false; const ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, g = ob(s.geb), nv = ob(s.nv), m = s.m, n = x => max(0, +x || 0), oud = !!(s.bh || n(s.vl) || Object.keys(g).length); s.k2 = 1; if (!oud) return false;
  const u = {}, voeg = (l, f = 1) => { for (const k in l) { const q = RUW[k] || {[k]: 1}; for (const r in q) u[r] = (u[r] || 0) + q[r] * l[k] * f; } }, liep = r => { const q = LIEP[r] || (RUW[r] ? [r, 1] : null); if (q) voeg({[q[0]]: q[1]}); };
  for (const k in GEBOUW) { const vast = ['koepel', 'silo', 'ijsput'].includes(k), l = vast || g[k] ? max(1, n(nv[k])) : 0, loopt = [s.bw, s.bw2].some(q => q?.k === k) ? 1 : 0; for (let i = 0; i < Math.min(5, l + loopt); i++) if (GEBOUW[k][i]) voeg(GEBOUW[k][i]); }
  voeg(Object.fromEntries(Object.entries(ob(s.sp)).filter(([k]) => RUW[k]).map(([k, a]) => [k, n(a)]))); for (const k in ob(s.wacht)) if (k !== 'kr') voeg({[k]: n(s.wacht[k])});
  for (const q of Array.isArray(s.bed) ? s.bed : []) if (q?.r) liep(q.r); for (const w in ob(s.pr)) if (Array.isArray(s.pr[w])) for (const q of s.pr[w]) if (q?.r) liep(q.r);
  if (s.sonde?.k) voeg(SONDE[s.sonde.k] || SONDE.gordel); if (n(m.licht)) voeg({kristal: 2 * n(m.licht)});
  { let kr = n(s.kr); const x = {}; for (let i = 0; i < 400; i++) { const [k, p] = Object.keys(KOOP).map(k => [k, KOOP[k] * (1 + .5 * (x[k] || 0))]).sort((a, b) => a[1] - b[1])[0]; if (kr < p) break; kr -= p; x[k] = (x[k] || 0) + 1; u[k] = (u[k] || 0) + 5; } }
  // zonnepanelen zijn nu het niveau van je tank: altijd minstens zo snel als eerst. De grote tank van een hoge koepel blijft ook
  const z = g.zon || nv.tank ? max(1, n(nv.zon)) : 0; s.nv = nv; if (g.zon) nv.tank = Math.min(5, z + 1); if (n(nv.koepel) >= 4) nv.tank = max(4, n(nv.tank)); for (const k of ['bw', 'bw2']) if (s[k]?.k === 'zon') nv.tank = Math.min(5, s[k].n + 1);
  s.bw = [s.bw, s.bw2].find(q => q && (q.k === 'telescoop' || q.k === 'garage')) || null; s.bw2 = null;
  // kennis was er voor uitvindingen: wie er genoeg voor had, heeft het bouwplan. Wat al ontwikkeld was, blijft gewoon van jou
  s.ozk = {...ob(s.ozk), ...Object.fromEntries(Object.keys(ob(s.dbk)).map(k => ['dier:' + k, 1]))}; // wat je van een dier al had gelezen, weet je nog
  { let kn = n(s.kn); s.plan = ob(s.plan); for (const [k, p] of [['seismo', 6], ['weer', 10], ['kijker', 14], ['drone', 18], ['cabine', 24], ['autofix', 32]]) if (!ob(s.ut)[k] && kn >= p) { kn -= p; s.plan[k] = 1; } }
  const gaf = {}; for (const k in u) { const a = round(u[k]); if (a > 0) { m[k] = (+m[k] || 0) + a; gaf[k] = a; } } if (n(s.les2) > 1) s.les2 = 9; for (const k in s.dbk || {}) (s.ozk ??= {})['dier:' + k] = 1; /* wat al in je dierboek stond, blijft leesbaar */ if (Object.keys(gaf).length || n(s.vl) > 1) s.k2m = gaf; return true;
}
// de eerste keer op je basis?
function begin() { Niveau.begin(); omzet(S()); if (!S().k2b) { S().k2b = 1; window.Reuzen?.leeg(); } const eerst = !S().bh, nieuw = eerst && (!(+S().vl > 0) || S().op1 === 1); if (S().bas !== 2) { Mooi.oud(); S().bas = 2; if (!nieuw) S().les2 = 9; } S().bh = 1; if (nieuw && !(S().les2 > 1)) for (const k in Uitrusting.VOORRAAD.fles.m) S().m[k] = Math.max(+S().m[k] || 0, Uitrusting.VOORRAAD.fles.m[k]); /* genoeg voor je eerste zuurstoffles, zodat je meteen iets kunt maken */ Smid.bewaar(); return nieuw; }
return {mooi, heb, bij, geef: bij, kan, betaal, begin, omzet, RUW, KOOP, GEBOUW};
})();
