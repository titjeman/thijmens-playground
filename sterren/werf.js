// Bouwen en verbeteren kost tijd. Eén bouwrobot voor gebouwen en vanaf niveau 8 een tweede, één werkbank voor je pak.
// Je koepel is het hoofdgebouw: geen gebouw komt hoger dan je koepel, je pak hooguit één niveau erboven.
// Een gebouw dat wordt verbeterd, werkt zolang niet. Wat erin liep, staat even stil.
// Opslag: bw en bw2 (de twee robots), pw (werkbank), nv (niveau per gebouw)
const Werf = (() => {
const {max, min, ceil} = Math, S = () => Smid.s, nv = () => (S().nv && typeof S().nv === 'object' ? S().nv : (S().nv = {}));
// wat een niveau hoger kost. Elk gebouw vraagt iets wat een ander gebouw maakt
const VER = {
  koepel: {2: {plaat: 6, glas: 4, kr: 60}, 3: {staal: 6, lamp: 3, kr: 260}, 4: {legering: 3, kabel: 6, filter: 2, kr: 1050}, 5: {legering: 5, chip: 4, zonnecel: 3, kr: 3300}},
  kas: {2: {plaat: 4, ijs: 8, kr: 30}, 3: {glas: 8, lamp: 3, kr: 160}, 4: {filter: 3, kabel: 4, kr: 700}, 5: {zonnecel: 3, chip: 2, kr: 2200}},
  silo: {2: {plaat: 6, kr: 40}, 3: {staal: 6, glas: 4, kr: 200}, 4: {staal: 10, legering: 2, kr: 850}, 5: {legering: 5, chip: 2, kr: 2600}},
  smelter: {2: {plaat: 6, koolstof: 6, kr: 40}, 3: {staal: 5, glas: 4, kr: 200}, 4: {legering: 2, filter: 2, kr: 850}, 5: {legering: 5, chip: 3, kr: 2400}},
  keuken: {2: {plaat: 5, glas: 3, kr: 50}, 3: {staal: 4, lamp: 3, kr: 220}, 4: {filter: 3, kabel: 4, kr: 800}, 5: {zonnecel: 2, chip: 2, kr: 2200}},
  werkplaats: {2: {plaat: 8, lamp: 2, kr: 90}, 3: {staal: 8, kabel: 3, kr: 300}, 4: {legering: 3, lens: 1, kr: 1000}, 5: {legering: 5, chip: 3, kr: 2700}},
  lab: {2: {glas: 8, lamp: 3, kr: 150}, 3: {kabel: 6, filter: 2, kr: 400}, 4: {zonnecel: 2, lens: 2, kr: 1150}, 5: {chip: 4, gegevens: 1, kr: 3000}},
  ijsput: {2: {plaat: 3, glas: 2, kr: 25}, 3: {staal: 3, kabel: 2, kr: 180}, 4: {legering: 1, filter: 2, kr: 900}, 5: {zonnecel: 2, chip: 2, kr: 2600}},
  zon: {2: {glas: 4, plaat: 2, kr: 40}, 3: {glas: 8, staal: 3, kr: 180}, 4: {zonnecel: 2, glas: 8, kr: 800}, 5: {zonnecel: 4, chip: 2, kr: 2400}}};
const KOEPEL = [0, 0, 5, 10, 15, 21]; // de koepel zelf vraagt een niveau van de speler: zo is er elke week iets groots om naartoe te werken
const PUT = [0, 0, 4, 9, 14, 19]; // ook de pomp op je put volgt jouw niveau en wacht niet op de koepel
const EIGEN = {koepel: KOEPEL, ijsput: PUT}, VAST = ['koepel', 'silo', 'ijsput'], UUR = 3600; // seconden. TB: elk niveau van een gebouw, TP: pak naar niveau 1 t/m 5
const TB = [0, 300, 1800, 2 * UUR, 6 * UUR, 12 * UUR], TP = [600, UUR, 3 * UUR, 6 * UUR, 12 * UUR];
const snel = () => Proef.aan ? 1 / 60 : 1, nu = () => Date.now();
const prijs = l => Smid.prijs(l), kan = l => Productie.kan(prijs(l)), betaal = l => Productie.betaal(prijs(l));
function niveau(k) {
  if (VAST.includes(k) || k === 'mkoepel' && Smid.geb(k)) { if (nv()[k] == null) nv()[k] = k === 'koepel' ? max(1, min(4, Math.max(0, ...Smid.PAK.map(Smid.lvl)) - 1, +nv().kas || 1, +nv().smelter || 1)) : 1; return min(5, +nv()[k] || 1); }
  return Smid.geb(k) ? min(5, max(1, +nv()[k] || 1)) : 0;
}
const kop = () => niveau('koepel'), robots = () => 1 + Niveau.tel('x_bouw2'), lijst = () => [S().bw, S().bw2].filter(Boolean), bezig = k => lijst().find(q => q.k === k) || null, pw = () => S().pw || null;
const werkt = k => !!Smid.geb(k) && !bezig(k), rest = q => q ? max(0, ceil((q.e - nu()) / 1000)) : 0, deel = q => q ? min(1, max(0, (nu() - q.b) / (q.e - q.b))) : 0;
// waarom kan het (nog) niet? '' = het kan
function waarom(k) {
  const n = niveau(k), B = Smid.BOUW[k]; if (bezig(k)) return 'wfBezig'; if (!n && B?.op) return 'wfMax'; if (!n && !Niveau.vrij(B)) return 'wfNiv'; if (n && (!VER[k] || n >= 5)) return 'wfMax'; if (EIGEN[k] && Niveau.nu() < EIGEN[k][n + 1]) return 'wfNiv'; if (n && !EIGEN[k] && n >= kop()) return 'wfKoepel';
  if (lijst().length >= robots()) return 'wfRobot'; return kan(kosten(k)) ? '' : 'mist';
}
const vanaf = k => EIGEN[k] ? EIGEN[k][niveau(k) + 1] : Smid.BOUW[k]?.lv || 1;
const kosten = k => { const n = niveau(k); return n ? VER[k]?.[n + 1] : Smid.BOUW[k]?.k; }, duur = k => { const n = niveau(k); return Productie.mooi(Begin.kort(n ? TB[min(5, n + 1)] || 0 : Smid.BOUW[k]?.d || TB[1]) * snel()) * Gaven.bouw(); };
function start(k) {
  if (waarom(k)) return false; const n = niveau(k) + 1, d = duur(k) * 1000; betaal(kosten(k)); S()[S().bw ? 'bw2' : 'bw'] = {k, n, b: nu(), e: nu() + d}; Gaven.gebouwd();
  // wat er liep, wacht tot het gebouw klaar is
  if (Productie.WERK.includes(k)) for (const q of Productie.rij(k)) if (q.e > nu()) { q.b += d; q.e += d; } Smid.telt('smeed'); Smid.bewaar(); check(); return true;
}
// is er iets af? geeft de naam van wat klaar is
function check() {
  let af = null; for (const s of ['bw', 'bw2']) { const q = S()[s]; if (!q || q.e > nu() || af) continue; if (q.n === 1) (S().geb ??= {})[q.k] = Avond.dag(); nv()[q.k] = q.n; S()[s] = null; af = q.k; Niveau.geef('bouw', q.n === 1 ? 12 : [0, 0, 25, 60, 120, 220][q.n] || 20); }
  const p = pw(); if (!af && p && p.e <= nu()) { S().pw = null; if (p.mv) { Uitrusting.speelVrij(p.k); af = 'mv:' + p.k; } else { S().sch[p.k] = Smid.lvl(p.k) + 1; af = 'pak:' + p.k; Niveau.geef('bouw', [15, 30, 60, 110, 180][S().sch[p.k] - 1] || 20); } } if (af) { af_.push(af); Smid.bewaar(); } return af;
}
// Wat af is, kan ook door een ander zijn nagekeken (Smid). De basis haalt het hier op, zodat het gebouw er altijd komt te staan
const af_ = [], gereed = () => { check(); return af_.shift() || null; };
// het pak: één onderdeel tegelijk in de werkplaats. Tot het klaar is, land je met het oude niveau
const pakMax = () => min(5, kop() + 1);
function pakWaarom(k) { const l = Smid.lvl(k), v = Smid.SCHIP[k]?.k[l]; if (pw()) return pw().k === k ? 'wfBezig' : 'wfBank'; if (!v || l >= 5) return 'wfMax'; if (l >= pakMax()) return 'wfKoepel'; return kan(v) ? '' : 'mist'; }
const pakDuur = k => Productie.mooi(Begin.kort(TP[min(4, Smid.lvl(k))]) * snel());
function pak(k) { if (pakWaarom(k)) return false; const l = Smid.lvl(k); betaal(Smid.SCHIP[k].k[l]); S().pw = {k, b: nu(), e: nu() + pakDuur(k) * 1000}; Smid.telt('smeed'); Smid.bewaar(); check(); return true; }
// iets om mee te nemen voor het eerst maken: op dezelfde werkbank, altijd het eerstvolgende
const meeDuur = k => Productie.mooi(Begin.kort(Uitrusting.VOORRAAD[k].d) * snel()), meeWaarom = k => pw() ? pw().k === k ? 'wfBezig' : 'wfBank' : k !== Uitrusting.volgende() ? 'wfMax' : kan(Uitrusting.VOORRAAD[k].m) ? '' : 'mist';
function meeMaak(k) { if (meeWaarom(k)) return false; betaal(Uitrusting.VOORRAAD[k].m); S().pw = {k, mv: 1, b: nu(), e: nu() + meeDuur(k) * 1000}; Smid.telt('smeed'); Smid.bewaar(); check(); return true; }
// op welke werelden houd je het uit zonder dat iets je zeker doodt
const haalbaar = () => Smid.bekend().filter(p => { try { return Overleven.gevaren(p).every(g => g.o < 2); } catch { return true; } });
function erbij(k) { const s = S().sch, oud = s[k], voor = new Set(haalbaar().map(p => p.naam)); s[k] = Smid.lvl(k) + 1; const na = haalbaar().filter(p => !voor.has(p.naam)).map(p => p.naam); if (oud === undefined) delete s[k]; else s[k] = oud; return na; }
return {gereed, EIGEN, VER, VAST, vanaf, niveau, kop, robots, lijst, bezig, werkt, waarom, kosten, duur, start, check, rest, deel, pakMax, pakWaarom, pakDuur, pak, meeDuur, meeWaarom, meeMaak, haalbaar, erbij, get bw() { return lijst()[0] || null; }, get pw() { return pw(); }};
})();
