// Bouwen en maken kost echte tijd: één werkbank in de werkplaats (pw) en één bouwplaats voor de plekken op je basis (bw).
// Landen kan altijd gewoon door. Opslag: bw (bouwplaats), pw (werkbank), nv.tank (niveau van je brandstoftank)
const Werf = (() => {
const {max, min, ceil} = Math, S = () => Smid.s, nv = () => (S().nv && typeof S().nv === 'object' ? S().nv : (S().nv = {}));
// alleen de tank wordt groter: elk niveau vult hij zich sneller, vanaf niveau 4 past er anderhalf keer zoveel in
const VER = {tank: {2: {silicium: 14, ijzer: 10}, 3: {silicium: 18, ijzer: 12, koolstof: 6}, 4: {titaan: 12, silicium: 22, kristal: 2}, 5: {titaan: 20, goud: 4, silicium: 26, kristal: 3}}};
const EIGEN = {tank: [0, 0, 3, 7, 12, 17]}, UUR = 3600; // vanaf welk niveau van jou. TB: hoe lang een tank erover doet, TP: pak naar niveau 1 t/m 5 (seconden)
const TB = [0, 300, 1800, 2 * UUR, 6 * UUR, 12 * UUR], TP = [600, UUR, 3 * UUR, 6 * UUR, 12 * UUR], KLUS = UUR; // KLUS: een paktype of uitvinding
const snel = () => Proef.aan ? 1 / 60 : 1, nu = () => Date.now(), kan = l => Productie.kan(l), betaal = l => Productie.betaal(l);
const niveau = k => k === 'tank' ? min(5, max(1, +nv().tank || 1)) : Smid.geb(k) ? 1 : 0;
const pw = () => S().pw || null, bw = () => S().bw || null, bezig = k => bw()?.k === k ? bw() : null, lijst = () => [bw()].filter(Boolean);
const werkt = k => !!Smid.geb(k) && !bezig(k), rest = q => q ? max(0, ceil((q.e - nu()) / 1000)) : 0, deel = q => q ? min(1, max(0, (nu() - q.b) / (q.e - q.b))) : 0;
// waarom kan het (nog) niet? '' = het kan
function waarom(k) { const n = niveau(k), B = Smid.BOUW[k]; if (bezig(k)) return 'wfBezig'; if (n ? !VER[k] || n >= 5 : !B || B.op) return 'wfMax'; if (Niveau.nu() < vanaf(k) && !(!n && Niveau.vrij(B))) return 'wfNiv'; if (bw()) return 'wfRobot'; return kan(kosten(k)) ? '' : 'mist'; }
const vanaf = k => niveau(k) ? EIGEN[k]?.[niveau(k) + 1] || 1 : Smid.BOUW[k]?.lv || 1, kosten = k => { const n = niveau(k); return n ? VER[k]?.[n + 1] : Smid.BOUW[k]?.k; };
const tel = s => Productie.mooi(Begin.kort(s) * snel()) * Gaven.bouw(), duur = k => tel(niveau(k) ? TB[min(5, niveau(k) + 1)] : Smid.BOUW[k]?.d || TB[1]);
function start(k) { if (waarom(k)) return false; const n = niveau(k) + 1, d = duur(k) * 1000; betaal(kosten(k)); S().bw = {k, n, b: nu(), e: nu() + d}; Gaven.gebouwd(); Smid.bewaar(); check(); return true; }
// is er iets af? geeft de naam van wat klaar is
function check() {
  let af = null; const q = bw(), p = pw();
  if (q && q.e <= nu()) { if (q.n === 1 || !VER[q.k]) (S().geb ??= {})[q.k] = Avond.dag(); else nv()[q.k] = q.n; S().bw = null; af = q.k; Niveau.geef('bouw', [0, 12, 12, 20, 30, 40][q.n] || 12); }
  if (!af && p && p.e <= nu()) {
    S().pw = null; Niveau.geef('bouw', 12); if (p.mv) { Uitrusting.speelVrij(p.k); af = 'mv:' + p.k; } else if (p.st) { (S().sets ??= {})[p.k] = 1; S().pakset = p.k; af = 'set:' + p.k; } else if (p.ut) { (S().ut ??= {})[p.k] = 1; af = 'ut:' + p.k; } else { S().sch[p.k] = Smid.lvl(p.k) + 1; af = 'pak:' + p.k; }
  }
  if (af) { af_.push(af); Smid.bewaar(); } return af;
}
// Wat af is, kan ook door een ander zijn nagekeken (Smid). De basis haalt het hier op, zodat je het altijd te zien krijgt
const af_ = [], gereed = () => { check(); return af_.shift() || null; };
// ---- de werkbank: één ding tegelijk. Tot het klaar is, land je met wat je had. Je niveau bepaalt hoe ver je pak kan
const pakMax = () => { const n = Niveau.nu(); return n >= 15 ? 5 : n >= 10 ? 4 : n >= 5 ? 3 : 2; }, bank = k => pw() ? pw().k === k ? 'wfBezig' : 'wfBank' : '';
function op(q, prijs, d) { betaal(prijs); S().pw = {...q, b: nu(), e: nu() + d * 1000}; Gaven.gebouwd(); Smid.bewaar(); check(); return true; }
function pakWaarom(k) { const l = Smid.lvl(k), v = Smid.SCHIP[k]?.k[l]; return bank(k) || (!v || l >= 5 ? 'wfMax' : l >= pakMax() ? 'wfNiv' : kan(v) ? '' : 'mist'); }
const pakDuur = k => tel(TP[min(4, Smid.lvl(k))]), pak = k => !pakWaarom(k) && op({k}, Smid.SCHIP[k].k[Smid.lvl(k)], pakDuur(k));
// iets om mee te nemen voor het eerst maken: altijd het eerstvolgende
const meeDuur = k => tel(Uitrusting.VOORRAAD[k].d), meeWaarom = k => bank(k) || (k !== Uitrusting.volgende() ? 'wfMax' : kan(Uitrusting.VOORRAAD[k].m) ? '' : 'mist'), meeMaak = k => !meeWaarom(k) && op({k, mv: 1}, Uitrusting.VOORRAAD[k].m, meeDuur(k));
// een ander pak, of een uitvinding waarvan je het bouwplan hebt (onderzoek.js)
const klusDuur = () => tel(KLUS), setWaarom = k => bank(k) || (Uitrusting.heeftSet(k) ? 'wfMax' : kan(Uitrusting.SETS[k].k) ? '' : 'mist'), setMaak = k => !setWaarom(k) && op({k, st: 1}, Uitrusting.SETS[k].k, klusDuur());
const utWaarom = k => bank(k) || (Uitrusting.heeft(k) || !Uitrusting.plan(k) ? 'wfMax' : Uitrusting.ONTWIKKEL[k].eis && !Smid.geb(Uitrusting.ONTWIKKEL[k].eis) ? 'wfMax' : kan(Uitrusting.ONTWIKKEL[k].k) ? '' : 'mist'), utMaak = k => !utWaarom(k) && op({k, ut: 1}, Uitrusting.ONTWIKKEL[k].k, klusDuur());
// op welke werelden houd je het uit zonder dat iets je zeker doodt
const haalbaar = () => Smid.bekend().filter(p => { try { return Overleven.gevaren(p).every(g => g.o < 2); } catch { return true; } });
function erbij(k) { const s = S().sch, oud = s[k], voor = new Set(haalbaar().map(p => p.naam)); s[k] = Smid.lvl(k) + 1; const na = haalbaar().filter(p => !voor.has(p.naam)).map(p => p.naam); if (oud === undefined) delete s[k]; else s[k] = oud; return na; }
return {gereed, VER, EIGEN, vanaf, niveau, lijst, bezig, werkt, waarom, kosten, duur, start, check, rest, deel, pakMax, pakWaarom, pakDuur, pak, meeDuur, meeWaarom, meeMaak, klusDuur, setWaarom, setMaak, utWaarom, utMaak, haalbaar, erbij, get bw() { return bw(); }, get pw() { return pw(); }};
})();
