// Wat maak je hierna? De werkplaats laat hooguit drie dingen tegelijk zien, elk met wat je nog mist en op welke wereld dat ligt.
// Een ding heet 'soort:naam': pak (ook rugzak, scanner en motor), mv (iets om mee te nemen), set (ander pak), ut (uitvinding), geb (plek op je basis). Opslag: Smid.s.wil (de drie die je ziet), wilw (wat je wegschoof)
const Maken = (() => {
const {min, max} = Math, S = () => Smid.s, deel = id => id.split(':'), t_ = (...a) => BT.t(...a), PAK = () => [...Smid.PAK, 'ruim', 'boor', 'motor'];
const F = {
  pak: {waarom: k => Werf.pakWaarom(k), kosten: k => Smid.SCHIP[k].k[Smid.lvl(k)], duur: k => Werf.pakDuur(k), start: k => Werf.pak(k)}, mv: {waarom: k => Werf.meeWaarom(k), kosten: k => Uitrusting.VOORRAAD[k].m, duur: k => Werf.meeDuur(k), start: k => Werf.meeMaak(k)},
  set: {waarom: k => Werf.setWaarom(k), kosten: k => Uitrusting.SETS[k].k, duur: () => Werf.klusDuur(), start: k => Werf.setMaak(k)}, ut: {waarom: k => Werf.utWaarom(k), kosten: k => Uitrusting.ONTWIKKEL[k].k, duur: () => Werf.klusDuur(), start: k => Werf.utMaak(k)},
  geb: {waarom: k => Werf.waarom(k), kosten: k => Werf.kosten(k), duur: k => Werf.duur(k), start: k => Werf.start(k)}};
const roep = f => id => { const [s, k] = deel(id); return F[s][f](k); }, waarom = roep('waarom'), kosten = id => roep('kosten')(id) || {}, duur = roep('duur'), start = id => { const g = roep('start')(id); if (g) { ververs(id); Smid.bewaar(); } return g; };
// het eerstvolgende om mee te nemen. Ligt dat al op de werkbank, dan vast het ding daarna: zo weet je onderweg waar je voor spaart
const naMee = () => Uitrusting.ORDE.find(k => !Uitrusting.vrij(k) && Werf.pw?.k !== k);
// alles wat nu aan de beurt kan zijn: niet af, niet bezig, en je niveau is hoog genoeg
function alle() {
  const l = [], vrij = (id, w = waarom(id)) => { if (['', 'mist', 'wfBank', 'wfRobot'].includes(w)) l.push(id); }; for (const k of PAK()) if (Smid.lvl(k) < Werf.pakMax() && Werf.pw?.k !== k) vrij('pak:' + k);
  { const m = naMee(); if (m) vrij('mv:' + m); } for (const k in Uitrusting.ONTWIKKEL) if (Uitrusting.plan(k) && !Uitrusting.heeft(k) && Werf.pw?.k !== k) vrij('ut:' + k);
  if (Niveau.nu() >= 6) for (const k in Uitrusting.SETS) if (!Uitrusting.heeftSet(k) && Werf.pw?.k !== k) vrij('set:' + k);
  for (const k of ['telescoop', 'garage', 'tank']) if (Smid.BOUW[k]) vrij('geb:' + k); return l;
}
const mist = id => { const u = {}, K = kosten(id); for (const k in K) if (Smid.heb(k) < K[k]) u[k] = K[k] - Smid.heb(k); return u; }, klaar = id => { const K = kosten(id); let a = 0, b = 0; for (const k in K) { a += min(K[k], Smid.heb(k)); b += K[k]; } return b ? a / b : 1; };
// groepen: van elk hooguit één op tafel, zodat je altijd echt iets te kiezen hebt
const groep = id => { const [s, k] = deel(id); return s === 'pak' ? ['ruim', 'boor', 'motor'].includes(k) ? 'tas' : 'pak' : s === 'geb' ? 'tas' : 'los'; };
// hoe graag wil je dit? Bijna af telt het zwaarst, dan wat achterloopt, en waar je de vorige keer aan doodging gaat voor
function zin(id) { const [s, k] = deel(id), l = s === 'pak' ? Smid.lvl(k) : s === 'geb' && Werf.niveau(k) ? Werf.niveau(k) : 0; return klaar(id) * 1.2 - l * .55 + (S().dz?.k === k ? 2 : 0) + (s === 'ut' ? .6 : 0) + (s === 'mv' ? .5 - Uitrusting.ORDE.indexOf(k) * .22 : 0) + (s === 'geb' && !l ? .5 : 0) - (s === 'set' ? .6 : 0) - (S().wilw?.[id] || 0); }
function ververs(weg) { if (S().dz && Smid.lvl(S().dz.k) > (+S().dz.l || 0)) delete S().dz; // geleerd en gemaakt
  const kan = alle(), oud = (Array.isArray(S().wil) ? S().wil : []).filter(id => id !== weg && kan.includes(id)).slice(0, 3), bezet = new Set(oud.map(groep)), rest = kan.filter(id => !oud.includes(id)).sort((a, b) => zin(b) - zin(a));
  for (const id of rest) { if (oud.length >= 3) break; if (!bezet.has(groep(id))) { bezet.add(groep(id)); oud.push(id); } } for (const id of rest) { if (oud.length >= 3) break; if (!oud.includes(id)) oud.push(id); }
  // ligt er al genoeg voor iets anders en voor geen van deze drie, dan komt dat erbij te staan. Zo sta je nooit met een volle kist en niets te doen
  if (oud.length && !oud.some(id => klaar(id) >= 1)) { const n = rest.find(id => !oud.includes(id) && klaar(id) >= 1); if (n) { const i = oud.findIndex(id => groep(id) === groep(n)); oud[i < 0 ? oud.length - 1 : i] = n; } }
  // waar je net aan doodging, staat er altijd bij
  { const d = S().dz && 'pak:' + S().dz.k; if (d && kan.includes(d) && !oud.includes(d)) { const i = oud.findIndex(id => groep(id) === 'pak'); oud[i < 0 ? 0 : i] = d; } } return S().wil = oud;
}
const dood = id => id === 'pak:' + S().dz?.k, ORDE = {los: 0, pak: 1, tas: 2}, keuzes = () => ververs().slice().sort((a, b) => (dood(b) - dood(a)) || klaar(b) - klaar(a) || ORDE[groep(a)] - ORDE[groep(b)]);
// liever iets anders: het volgende uit dezelfde groep, en pas daarna de rest
function anders(id) { const l = ververs(), i = l.indexOf(id); if (i < 0) return false; const w = S().wilw && typeof S().wilw === 'object' ? S().wilw : (S().wilw = {}); w[id] = (w[id] || 0) + 1.5; const kan = alle().filter(q => !l.includes(q)); if (!kan.length) return false; const n = kan.filter(q => groep(q) === groep(id)).sort((a, b) => zin(b) - zin(a))[0] || kan.sort((a, b) => zin(b) - zin(a))[0]; l[i] = n; Smid.bewaar(); return n; }
// ---- waar ligt het? Per wereld: welk deel van wat daar ligt is deze stof
const aandeel = (p, k) => { const l = Mineralen.lijst(p); let som = 0, n = 0; for (const i in l) { som += l[i]; if (Mineralen.L[i]?.s === k) n += l[i]; } return Math.max(som ? n / som : 0, Dieper.deel(p, k)); };
const veilig = p => { try { const e = Overleven.schat(p).t; return e < 330 ? 0 : min(1, e / 900); } catch { return 1; } };
// de beste wereld voor alles wat je mist: waar het meeste ervan ligt, waar je pak het uithoudt en waar je tank ver genoeg voor is. Kristal ligt diep in de grotten van zware werelden
function waar(nodig, lijst = Smid.bekend()) {
  const G = Object.values(nodig).reduce((a, n) => a + n, 0) || 1; let b = null, m = 0; for (const p of lijst) { let v = 0; for (const k in nodig) v += (k === 'kristal' ? (Expeditie.zwaarte(p) ? .3 : 0) : min(1, aandeel(p, k) * 1.8)) * nodig[k] / G; if (v < .08) continue; v *= .35 + .65 * veilig(p); if (!Smid.haalt(p)) v *= .5; if (p.half || Smid.half(p)) v *= 1.15; { const n = Niveau.nu(), z = typeof Expeditie === 'undefined' ? 0 : Expeditie.zwaarte?.(p) || 0; v *= (1 - .45 * min(1, Smid.vlucht(p) / Smid.ruimte())) / (1 + z * z * 1.4 * max(0, 1 - n / 12)); } /* wie net begint, gaat eerst dichtbij en rustig kijken */ if (v > m) { m = v; b = p; } } return b;
}
// Je eerste drie tochten: wat er zeker op weg naar je doel ligt (vondsten.js). Dat is precies wat je nog mist voor één ding, zolang dat hier allemaal te vinden is. De allereerste keer is dat het volgende om mee te nemen
const ZEKER = 3, tocht = () => (+S().vl || 0) - (S().op1 ? 1 : 0); // de opening telt als je eerste vlucht
function zeker(p) {
  const n = tocht(); if (n < 1 || n > ZEKER) return {}; const hier = new Set(Object.keys(Mineralen.lijst(p)).map(i => Mineralen.L[i]?.s)), som = m => Object.values(m).reduce((a, x) => a + x, 0), mv = naMee();
  const l = [...new Set([...(mv ? ['mv:' + mv] : []), ...keuzes()])].map(mist).filter(m => som(m) > 0 && som(m) <= 24); if (n > 1) l.sort((a, b) => som(a) - som(b)); const heel = l.find(m => Object.keys(m).every(k => hier.has(k))); if (heel) return heel;
  // ligt niet alles hier, dan het deel dat hier wel ligt van wat je daarna het dichtst bij klaar brengt
  const over = m => som(m) - Object.keys(m).reduce((a, k) => a + (hier.has(k) ? m[k] : 0), 0), b = l.filter(m => over(m) < som(m)).sort((a, c) => over(a) - over(c))[0]; return b ? Object.fromEntries(Object.entries(b).filter(([k]) => hier.has(k))) : {};
}
// alle werelden waar deze stof ligt, de rijkste eerst
const waarAl = (k, lijst = Smid.bekend()) => lijst.map(p => [p, k === 'kristal' ? (Expeditie.zwaarte(p) ? .2 : 0) : aandeel(p, k)]).filter(q => q[1] >= .08).sort((a, b) => b[1] - a[1]).map(q => q[0]);
const naam = id => { const [s, k] = deel(id); return s === 'pak' ? t_('sch_' + k) : s === 'mv' ? t_('vr_' + k) : s === 'set' ? t_('set_' + k) : s === 'ut' ? t_('ut_' + k) : t_('g_' + k); };
// waar je deze stof voor nodig hebt: eerst wat er op je lijstje staat
function voor(k) { const w = ververs().filter(id => kosten(id)[k] > Smid.heb(k)), r = w.length ? [] : ververs().filter(id => kosten(id)[k]); return [...w, ...r].slice(0, 3); }
return {ZEKER, zeker, alle, waarom, kosten, duur, start, mist, klaar, groep, keuzes, ververs, anders, waar, waarAl, aandeel, naam, voor, soort: id => deel(id)[0], van: id => deel(id)[1]};
})();
