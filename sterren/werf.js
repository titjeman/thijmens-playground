// Bouwen en verbeteren kost tijd. Eén bouwrobot voor gebouwen, één werkbank voor je pak.
// Je koepel is het hoofdgebouw: geen gebouw komt hoger dan je koepel, je pak hooguit één niveau erboven.
// Een gebouw dat wordt verbeterd, werkt zolang niet. Wat erin liep, staat even stil.
const Werf = (() => {
const {max, min, ceil} = Math, S = () => Smid.s, nv = () => (S().nv && typeof S().nv === 'object' ? S().nv : (S().nv = {}));
// wat een niveau hoger kost. Vanaf niveau 3 alleen met gesmolten materiaal en legeringen
const VER = {
  koepel: {2: {plaat: 6, glas: 4}, 3: {staal: 8, glas: 6, kristal: 2}, 4: {legering: 4, staal: 8}, 5: {legering: 6, chip: 4, goud: 2}},
  kas: {2: {plaat: 4, ijs: 10}, 3: {staal: 4, glas: 4}, 4: {staal: 8, glas: 6, legering: 1}, 5: {legering: 4, chip: 2}},
  smelter: {2: {plaat: 6, koolstof: 6}, 3: {staal: 6, glas: 4}, 4: {legering: 3, staal: 6}, 5: {legering: 5, chip: 3}},
  zon: {2: {glas: 4, plaat: 2}, 3: {glas: 8, staal: 3}, 4: {chip: 2, glas: 8}, 5: {chip: 4, legering: 2}}};
const TB = [0, 300, 1800, 10800, 36000, 86400], TP = [600, 3600, 14400, 36000, 86400]; // seconden. TB: nieuw gebouw (1) en elk niveau erna, TP: pak naar niveau 1 t/m 5
const snel = () => Proef.aan ? 1 / 60 : 1, nu = () => Date.now();
const prijs = l => Smid.prijs(l), kan = l => Productie.kan(prijs(l)), betaal = l => Productie.betaal(prijs(l));
function niveau(k) { if (k === 'koepel' || k === 'mkoepel' && Smid.geb(k)) { if (nv()[k] == null) nv()[k] = k === 'koepel' ? max(1, min(4, Math.max(0, ...Smid.PAK.map(Smid.lvl)) - 1, +nv().kas || 1, +nv().smelter || 1)) : 1; return min(5, +nv()[k] || 1); } return Smid.geb(k) ? min(5, max(1, +nv()[k] || 1)) : 0; }
const kop = () => niveau('koepel'), bw = () => S().bw || null, pw = () => S().pw || null;
const werkt = k => Smid.geb(k) && bw()?.k !== k, rest = q => q ? max(0, ceil((q.e - nu()) / 1000)) : 0, deel = q => q ? min(1, max(0, (nu() - q.b) / (q.e - q.b))) : 0;
// waarom kan het (nog) niet? '' = het kan
function waarom(k) { const n = niveau(k), op = Smid.BOUW[k]?.op; if (bw()) return bw().k === k ? 'wfBezig' : 'wfRobot'; if (!n) { if (op && !Smid.marsOpen()) return 'marsDicht'; return kan(Smid.BOUW[k].k) ? '' : 'mist'; } if (!VER[k] || n >= 5) return 'wfMax'; if (k !== 'koepel' && n >= kop()) return 'wfKoepel'; return kan(VER[k][n + 1]) ? '' : 'mist'; }
const kosten = k => { const n = niveau(k); return n ? VER[k]?.[n + 1] : Smid.BOUW[k]?.k; }, duur = k => (TB[min(5, niveau(k) + 1)] || 0) * (k === 'koepel' ? 1.5 : 1) * snel();
function start(k) { if (waarom(k)) return false; const n = niveau(k) + 1, d = duur(k) * 1000; betaal(kosten(k)); S().bw = {k, n, b: nu(), e: nu() + d};
  // wat in de kas of smelterij liep, wacht tot het gebouw klaar is
  for (const q of Productie.rij(k)) { q.b += d; q.e += d; } Smid.telt('smeed'); Smid.bewaar(); check(); return true; }
// is er iets af? geeft de naam van wat klaar is
let bz = 0;
function check() { if (bz) return null; const q = bw(); let af = null; if (q && q.e <= nu()) { if (q.n === 1) S().geb[q.k] = Avond.dag(); nv()[q.k] = q.n; S().bw = null; af = q.k; }
  const p = pw(); if (p && p.e <= nu()) { S().pw = null; S().sch[p.k] = Smid.lvl(p.k) + 1; af = af || 'pak:' + p.k; } if (af) Smid.bewaar(); return af; }
// het pak: één onderdeel tegelijk in de werkplaats. Tot het klaar is, land je met het oude niveau
const pakMax = () => min(5, kop() + 1);
function pakWaarom(k) { const l = Smid.lvl(k), v = Smid.SCHIP[k]?.k[l]; if (pw()) return pw().k === k ? 'wfBezig' : 'wfBank'; if (!v || l >= 5) return 'wfMax'; if (l >= pakMax()) return 'wfKoepel'; return kan(v) ? '' : 'mist'; }
const pakDuur = k => TP[min(4, Smid.lvl(k))] * snel();
function pak(k) { if (pakWaarom(k)) return false; const l = Smid.lvl(k); betaal(Smid.SCHIP[k].k[l]); S().pw = {k, b: nu(), e: nu() + pakDuur(k) * 1000}; Smid.telt('smeed'); Smid.bewaar(); check(); return true; }
// op welke werelden houd je het uit zonder dat iets je zeker doodt
const haalbaar = () => Smid.bekend().filter(p => { try { return Overleven.gevaren(p).every(g => g.o < 2); } catch { return true; } });
function erbij(k) { const s = S().sch, oud = s[k], voor = new Set(haalbaar().map(p => p.naam)); s[k] = Smid.lvl(k) + 1; const na = haalbaar().filter(p => !voor.has(p.naam)).map(p => p.naam); if (oud === undefined) delete s[k]; else s[k] = oud; return na; }
return {VER, niveau, kop, werkt, waarom, kosten, duur, start, check, rest, deel, pakMax, pakWaarom, pakDuur, pak, haalbaar, erbij, get bw() { return bw(); }, get pw() { return pw(); }};
})();
