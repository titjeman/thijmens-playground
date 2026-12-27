// Productie op de basis. Alles staat in dezelfde opslag als Smid (sterren.smid):
// bed = bedden in de kas, pr = wat er loopt in de andere gebouwen, sp = gemaakte spullen, kr = krediet, nv = niveau per gebouw,
// wacht = wat niet in de silo paste (gaat nooit verloren), put = wanneer je de ijsput voor het laatst leegde, fit = tot wanneer het team goed gegeten heeft
const Productie = (() => {
const {min, max, floor, round, ceil} = Math, SEC = 1000, MIN = 60, UUR = 3600;
// w = gebouw, in = kost, uit = hoeveel, d = seconden, s = wat eruit komt (anders de naam zelf), lv = vanaf welk niveau van de speler
// x = pas te bestellen als je een keer heelhuids uit een gasreus terugkwam (reuzen.js)
const RECEPT = {
  lucht: {w: 'kas', in: {ijs: 1}, uit: 2, d: 90, s: 'zuurstof', lv: 1}, sla: {w: 'kas', in: {ijs: 1}, uit: 2, d: 5 * MIN, lv: 2}, kool: {w: 'kas', in: {ijs: 1}, uit: 2, d: 3 * MIN, s: 'koolstof', lv: 3},
  aardappel: {w: 'kas', in: {ijs: 1}, uit: 2, d: 30 * MIN, lv: 5}, katoen: {w: 'kas', in: {ijs: 1}, uit: 2, d: 75 * MIN, lv: 9}, aardbei: {w: 'kas', in: {ijs: 2}, uit: 3, d: 5 * UUR, lv: 14},
  plaat: {w: 'smelter', in: {ijzer: 3}, uit: 2, d: 2 * MIN, lv: 3}, glas: {w: 'smelter', in: {silicium: 2}, uit: 2, d: 5 * MIN, lv: 4}, staal: {w: 'smelter', in: {ijzer: 3, koolstof: 2}, uit: 2, d: 40 * MIN, lv: 8}, legering: {w: 'smelter', in: {titaan: 2, staal: 1}, uit: 1, d: 4 * UUR, lv: 15},
  soep: {w: 'keuken', in: {sla: 2, ijs: 1}, uit: 1, d: 8 * MIN, lv: 4}, brood: {w: 'keuken', in: {aardappel: 2, ijs: 1}, uit: 1, d: 45 * MIN, lv: 6}, maaltijd: {w: 'keuken', in: {soep: 1, brood: 1}, uit: 1, d: 90 * MIN, lv: 10}, taart: {w: 'keuken', in: {aardbei: 3, brood: 1}, uit: 1, d: 4 * UUR, lv: 16},
  lamp: {w: 'werkplaats', in: {glas: 1, plaat: 1}, uit: 1, d: 15 * MIN, lv: 7}, kabel: {w: 'werkplaats', in: {plaat: 1, katoen: 1}, uit: 2, d: 50 * MIN, lv: 9}, brandstofcel: {w: 'werkplaats', in: {waterstof: 3, zuurstof: 2}, uit: 1, d: 100 * MIN, lv: 10, x: 1}, filter: {w: 'werkplaats', in: {koolstof: 3, katoen: 1}, uit: 1, d: 2 * UUR, lv: 11}, zonnecel: {w: 'werkplaats', in: {glas: 2, kabel: 1}, uit: 1, d: 5 * UUR, lv: 13},
  monster: {w: 'lab', in: {glas: 1, silicium: 2}, uit: 1, d: 25 * MIN, lv: 11}, lens: {w: 'lab', in: {glas: 3}, uit: 1, d: 3 * UUR, lv: 12}, diamantboor: {w: 'lab', in: {diamant: 2, staal: 1}, uit: 1, d: 5 * UUR, lv: 14, x: 1}, chip: {w: 'lab', in: {glas: 1, goud: 1}, uit: 2, d: 6 * UUR, lv: 17}, gegevens: {w: 'lab', in: {monster: 2, lens: 1}, uit: 1, d: 7 * UUR, lv: 18}, sterkaart: {w: 'lab', in: {gegevens: 1, licht: 1}, uit: 1, d: 8 * UUR, lv: 20}};
// wat iets ongeveer waard is in krediet, en hoeveel ervaring je krijgt als je het binnenhaalt
const WAARDE = {ijzer: 2, ijs: 2, koolstof: 4, zuurstof: 3, silicium: 3, titaan: 6, goud: 14, zwavel: 5, vluchtig: 5, kristal: 12, licht: 25, waterstof: 5, diamant: 30, ammoniakijs: 5, methaanijs: 6, zwavelijs: 9, helium3: 22, kernvonk: 45, brandstofcel: 34, diamantboor: 105, sla: 5, aardappel: 9, katoen: 13, aardbei: 16, plaat: 5, glas: 6, staal: 15, legering: 50, soep: 18, brood: 32, maaltijd: 64, taart: 100, lamp: 22, kabel: 18, filter: 42, zonnecel: 64, monster: 26, lens: 50, chip: 44, gegevens: 140, sterkaart: 240};
const ERV = r => max(1, round(WAARDE[uitVan(r)] * RECEPT[r].uit / 7));
const WERK = ['kas', 'keuken', 'smelter', 'werkplaats', 'lab'], SPUL = ['sla', 'aardappel', 'katoen', 'aardbei', 'plaat', 'glas', 'staal', 'legering', 'soep', 'brood', 'maaltijd', 'taart', 'lamp', 'kabel', 'filter', 'brandstofcel', 'zonnecel', 'monster', 'lens', 'diamantboor', 'chip', 'gegevens', 'sterkaart'];
const S = () => Smid.s, ob = k => (S()[k] && typeof S()[k] === 'object' && !Array.isArray(S()[k]) ? S()[k] : (S()[k] = {}));
const uitVan = r => RECEPT[r]?.s || r, isSpul = k => SPUL.includes(k), heb = k => k === 'kr' ? +S().kr || 0 : isSpul(k) ? +ob('sp')[k] || 0 : Smid.heb(k);

// ---- de silo: één grens voor alles samen. Er bederft niets. Wat niet past, wacht ernaast tot er plek is
const CAP = [0, 150, 240, 360, 520, 750], cap = () => Proef.aan ? 1e6 : CAP[max(1, min(5, niveau('silo')))] + (+S().sx || 0); // sx: extra ruimte voor wie bij de omzetting al meer had dan de grootste silo
const DIEP = ['ammoniakijs', 'methaanijs', 'zwavelijs', 'helium3', 'kernvonk'], telt = k => k !== 'licht' && k !== 'kr' && !DIEP.includes(k), // wat je diep uit een gasreus haalt neemt geen plek in de silo in
  inhoud = () => { let n = 0; for (const k in S().m) if (telt(k)) n += +S().m[k] || 0; for (const k of SPUL) n += +ob('sp')[k] || 0; return round(n); };
const plek = () => max(0, cap() - inhoud()), wachtend = () => Object.values(ob('wacht')).reduce((a, n) => a + (+n || 0), 0);
const erin = (k, n) => { if (isSpul(k)) ob('sp')[k] = (+ob('sp')[k] || 0) + n; else S().m[k] = (+S().m[k] || 0) + n; };
// alles wat binnenkomt loopt hierlangs, ook wat je lander meebrengt (Smid.geef roept dit aan)
function bij(k, n) { if (n <= 0 || !telt(k) || Proef.aan) return erin(k, n); const p = min(n, plek()); if (p) erin(k, p); if (n > p) ob('wacht')[k] = (+ob('wacht')[k] || 0) + n - p; }
function schuif() { pomp(); const w = ob('wacht'); let p = plek(), n = 0; for (const k in w) { if (p < 1) break; const q = min(p, w[k]); erin(k, q); p -= q; n += q; w[k] -= q; if (w[k] <= 0) delete w[k]; } if (n) Smid.bewaar(); return n; }
const geef = (k, n) => { if (k === 'kr') S().kr = heb(k) + n; else bij(k, n); };
const kan = l => Object.entries(l).every(([k, n]) => heb(k) >= n), betaal = l => { for (const k in l) geef(k, -l[k]); schuif(); };
// verkopen: minder dan een bestelling oplevert. Zo loop je nooit vast met een volle silo
const verkoopprijs = (k, n = 5) => max(1, floor(WAARDE[k] * n * .4)); function verkoop(k, n = 5) { n = min(n, heb(k)); if (n < 1 || k === 'licht' || k === 'kr') return 0; const p = verkoopprijs(k, n); if (k === 'ijs') S().pv = [verkocht() + n, Date.now()]; geef(k, -n); geef('kr', p); schuif(); Smid.bewaar(); return p; }

// ---- gebouwen
const niveau = w => max(1, Werf.niveau(w)), plekken = w => w === 'kas' ? bedden() : 1 + niveau(w), bedden = () => min(9, 2 + niveau('kas') + Niveau.tel('x_bed'));
// ronde tijden: tellen per 5, dan hele minuten, vanaf een kwartier per 5, vanaf een uur per kwartier, vanaf 3 uur per half uur
const mooi = s => { const st = s < 55 ? 5 : s < 900 ? 60 : s < 3600 ? 300 : s < 10800 ? 900 : 1800; return max(5, round(s / st) * st); };
const fit = () => (+S().fit || 0) > Date.now(), echt = r => mooi(Begin.kort(RECEPT[r].d) * .87 ** (niveau(RECEPT[r].w) - 1) * (fit() ? .75 : 1) * (1 - .04 * sterren(uitVan(r)))) * (RECEPT[r].w === 'kas' ? Gaven.kas() : Gaven.oven(RECEPT[r].w)) * SEC, duur = r => Proef.aan ? mooi(echt(r) / SEC / 10) * SEC : echt(r), open_ = r => Niveau.vrij(RECEPT[r]);
const beds = () => { if (!Array.isArray(S().bed)) S().bed = []; const b = S().bed; while (b.length < bedden()) b.push(null); return b; };
// wat er loopt: in de kas een bed per plant naast elkaar, in de andere gebouwen een rij achter elkaar
const rij = w => w === 'kas' ? beds().filter(Boolean) : Array.isArray(ob('pr')[w]) ? S().pr[w] : (S().pr[w] = []);
const klaar = w => rij(w).filter(q => q.e <= Date.now());
function oud() { // oude opslag: de kas was een rij, en chips kwamen uit de smelterij
  const pr = ob('pr'); if (Array.isArray(pr.kas)) { const b = beds(); for (const q of pr.kas) { const i = b.findIndex(x => !x); if (i < 0) break; b[i] = {r: RECEPT[q.r]?.w === 'kas' ? q.r : 'lucht', b: q.b, e: q.e}; } delete pr.kas; }
  if (S().sp?.groente) { S().kr = heb('kr') + (Proef.aan ? 0 : S().sp.groente * 3); delete S().sp.groente; }
  for (const w in pr) if (Array.isArray(pr[w])) for (const q of [...pr[w]]) if (!RECEPT[q.r] || RECEPT[q.r].w !== w) { pr[w].splice(pr[w].indexOf(q), 1); if (RECEPT[q.r]) geef(uitVan(q.r), RECEPT[q.r].uit); }
}
function begin() { // elke basis begint met een kas waar drie bedden klaar zijn
  Niveau.begin(); S().geb ??= {}; const eerst = !S().bh, nieuw = eerst && (!(+S().vl > 0) || S().op1 === 1); if (S().bas !== 2) { // omzetting naar de nieuwe basis (dec 2026)
    if (!nieuw) { let i = 1; while (i < 5 && CAP[i] < inhoud() + 30) i++; (S().nv ??= {}).silo = max(+S().nv.silo || 1, i); S().sx = max(0, inhoud() + 100 - CAP[S().nv.silo]) || undefined; } oud(); Mooi.oud(); S().bas = 2; if (!nieuw) { if ((+S().nv?.smelter || 1) >= 4 || heb('chip')) { S().geb.lab ??= Avond.dag(); } S().les2 = 9; } }
  if (eerst) { S().bh = 1; if (!S().geb.kas) S().geb.kas = Avond.dag(); const m = Smid.heb('ijs'); if (m < 6) Smid.geef('ijs', 6 - m); const n = Date.now(); S().bed = beds().map((q, i) => q || (i < bedden() ? {r: 'lucht', b: n - 1, e: n - 1} : null)); S().put = n - 30 * MIN * SEC; }
  Smid.bewaar(); return nieuw;
}
// klok teruggezet? dan duurt iets nooit langer dan zijn eigen tijd
function rechtzetten() { const n = Date.now(); for (const q of rij('kas')) { const m = n + RECEPT[q.r].d * SEC; if (q.e > m) { q.e = m; q.b = n; } } for (const w in ob('pr')) { let v = n; for (const q of rij(w)) { const m = v + RECEPT[q.r].d * SEC; if (q.e > m) { q.e = m; q.b = v; } v = max(n, q.e); } } if (S().put > n) S().put = n; }
const kanPlanten = r => RECEPT[r]?.w === 'kas' && open_(r) && Werf.werkt('kas') && kan(RECEPT[r].in);
function plant(i, r) { const b = beds(); if (i < 0 || i >= bedden() || b[i] || !kanPlanten(r)) return false; betaal(RECEPT[r].in); const n = Date.now(); b[i] = {r, b: n, e: n + duur(r)}; S().lz = r; Smid.bewaar(); return true; }
// één bed oogsten. 'vol' als het niet in de silo past: dan blijft de plant gewoon staan
function oogstBed(i) { const q = beds()[i]; if (!q || q.e > Date.now()) return null; const R = RECEPT[q.r], k = uitVan(q.r); if (plek() < R.uit) return 'vol'; S().bed[i] = null; geef(k, R.uit); const erv = Niveau.geef('oogst', ERV(q.r)); gemaakt(k); Smid.bewaar(); return {k, n: R.uit, erv}; }
function zetAan(r) {
  const R = RECEPT[r]; if (!R) return false; if (R.w === 'kas') return plant(beds().findIndex((q, i) => !q && i < bedden()), r);
  const l = rij(R.w); if (!Werf.werkt(R.w) || !open_(r) || l.length >= plekken(R.w) || !kan(R.in)) return false;
  betaal(R.in); const b = max(Date.now(), l.at(-1)?.e || 0); l.push({r, b, e: b + duur(r)}); Smid.bewaar(); return true;
}
// hoe vaker je iets maakt, hoe beter je het kunt: één tot vijf sterren. Elke ster maakt het 4 procent sneller
const STER = [8, 20, 45, 90, 160], sterren = k => STER.filter(n => (+S().gm?.[k] || 0) >= n).length, tel_ = k => { const n = +S().gm?.[k] || 0; return {n, naar: STER.find(q => q > n) || 0}; };
const gemaakt = k => { const g = ob('gm'), v = sterren(k); g[k] = (g[k] || 0) + 1; const n = sterren(k); if (n > v) { meld({s: 'ster', k, n}); Niveau.geef('bouw', 5 * n * n); } };
// kleine mijlpalen die je op de basis te zien krijgt: sterren en vriendschap
const meld = q => { (S().nws = Array.isArray(S().nws) ? S().nws : []).push(q); if (S().nws.length > 12) S().nws.shift(); }, nieuws = () => S().nws?.shift?.() || null;
// alles ophalen wat klaar is en past
function oogst(w) {
  const u = {}; let erv = 0, vol = false; if (w === 'kas') { beds().forEach((q, i) => { const o = oogstBed(i); if (o === 'vol') vol = true; else if (o) { u[o.k] = (u[o.k] || 0) + o.n; erv += o.erv; } }); }
  else for (const q of klaar(w)) { const R = RECEPT[q.r], k = uitVan(q.r); if (plek() < R.uit) { vol = true; break; } S().pr[w].splice(S().pr[w].indexOf(q), 1); geef(k, R.uit); u[k] = (u[k] || 0) + R.uit; erv += Niveau.geef('oogst', ERV(q.r)); gemaakt(k); }
  Smid.bewaar(); oogst.vol = vol; oogst.erv = erv; return Object.keys(u).length ? u : null;
}
// hoe ver is wat er nu loopt: 0 tot 1
function voortgang(w) { const n = Date.now(), l = rij(w).filter(q => q.e > n).sort((a, b) => a.e - b.e), q = l[0]; return q ? {r: q.r, f: max(0, min(1, (n - q.b) / (q.e - q.b))), rest: ceil((q.e - n) / SEC)} : null; }
// een landing schuift alles een half uur op: thuiskomen loont, maar lange dingen blijven lang
const RONDE = 30 * MIN * SEC; function ronde() { for (const w of WERK) for (const q of rij(w)) { q.b -= RONDE; q.e -= RONDE; } if (S().put) S().put -= RONDE; if (S().bak) S().bak -= RONDE; }

// ---- de ijsput. Zelf putten: elke emmer geeft meteen water, tot je watervoorraad vol is (haalMax). Daarnaast loopt de tank vanzelf vol, ook als je weg bent.
// Vanaf niveau 2 staat er een pomp: de tank loopt sneller vol, en zolang je voorraad niet vol is gaat dat water zonder tik naar binnen.
// Opslag: put = wanneer je de tank voor het laatst leegde, pv = [hoeveel water je net verkocht, sinds wanneer]. Wat je verkoopt, kun je niet meteen weer putten: zo is de put geen geldpers
const PUTT = 5 * MIN * SEC, putNiv = () => niveau('ijsput'), putTijd = () => PUTT / [1, 1, 2, 3, 4, 6][putNiv()], putMax = () => 8 + 4 * Werf.kop() + 4 * (putNiv() - 1), put = () => { const n = Date.now(); if (!(S().put <= n)) S().put = n; return min(putMax(), floor((n - S().put) / putTijd())); };
function putLeeg(stil) { const n = min(put(), Proef.aan ? 99 : plek()); if (n < 1) return 0; S().put = Date.now() - (put() - n) * putTijd(); geef('ijs', n); if (stil !== 1) Niveau.geef('oogst', max(1, round(n / 6))); Smid.bewaar(); return n; }
const EMMER = 4, verkocht = () => { const q = S().pv; return Array.isArray(q) ? max(0, (+q[0] || 0) - max(0, Date.now() - q[1]) / 6e4) : 0; }, haalMax = () => putMax() + EMMER, haalN = () => { const n = put(); return n + max(0, min(EMMER, floor(haalMax() - verkocht()) - heb('ijs') - n)); }, haalKan = () => haalN() > 0 && (Proef.aan || plek() > 0);
// één emmer omhoog: wat er in de tank stond plus een volle emmer. Geeft hoeveel water je kreeg
function haal() { const n = min(haalN(), Proef.aan ? 99 : plek()); if (n < 1) return 0; const t = putLeeg(); if (n > t) { geef('ijs', n - t); Smid.bewaar(); } return n; }
const pomp = () => { if (putNiv() > 1 && !Proef.aan && put() > 0 && heb('ijs') + put() <= haalMax()) putLeeg(1); };
// ---- je robotje schept maangrond en zeeft er ijzer en silicium uit. Dat zit er echt in, ook een beetje titanium
const BAKT = 4 * MIN * SEC, bakTijd = () => BAKT * Begin.schep(), bakMax = () => Niveau.tel('x_robot') ? 10 + 4 * Werf.kop() : 0, bakN = () => { const n = Date.now(); if (!bakMax()) return 0; if (S().bak == null) S().bak = n - bakMax() * bakTijd(); if (!(S().bak <= n)) S().bak = n; return min(bakMax(), floor((n - S().bak) / bakTijd())); }; // hij komt aan met een volle bak
const bak = () => { const n = bakN(), t = floor(n / 9), si = floor((n - t) * .45), u = {ijzer: n - t - si, silicium: si, titaan: t}; for (const k in u) if (!u[k]) delete u[k]; return u; };
function bakLeeg() { const u = bak(), n = bakN(); if (n < 1) return null; if (!Proef.aan && plek() < n) return 'vol'; S().bak = Date.now(); for (const k in u) geef(k, u[k]); Niveau.geef('oogst', max(1, round(n / 5))); Smid.bewaar(); return u; }
// ---- eten voor het team: daarna gaat alles wat je aanzet een kwart sneller
const ETEN = {soep: 1, maaltijd: 4, taart: 12}; function eet(k) { if (!ETEN[k] || heb(k) < 1) return false; betaal({[k]: 1}); S().fit = max(Date.now(), +S().fit || 0) + ETEN[k] * UUR * SEC; Smid.bewaar(); return true; }

// ---- krediet koopt grondstoffen die je tekortkomt, vijf tegelijk. Duurder dan zelf halen, nooit onmogelijk
const KOOP = {ijs: 15, ijzer: 20, koolstof: 30, zuurstof: 30, silicium: 35, titaan: 60};
// elke aankoop van dezelfde stof is die dag de helft duurder: de handel vult gaten, de tochten blijven nodig
const kp = () => { const d = Avond.dag(); if (S().kp?.d !== d) S().kp = {d, n: {}}; return S().kp.n; }, prijsVan = k => round(KOOP[k] * (1 + .5 * (kp()[k] || 0)));
function koopStof(k) { if (!KOOP[k]) return false; const p = prijsVan(k); if (heb('kr') < p) return false; geef('kr', -p); kp()[k] = (kp()[k] || 0) + 1; Smid.geef(k, 5); Smid.bewaar(); return true; }
// waar heb je iets voor nodig? recepten, verbeteringen en altijd: bestellingen
function voor(k) { const u = []; for (const [r, R] of Object.entries(RECEPT)) if (R.in[k] && !u.includes(uitVan(r))) u.push(uitVan(r)); return u; }
const klaarTotaal = () => WERK.reduce((a, w) => a + (Smid.geb(w) ? klaar(w).length : 0), 0);
return {mooi, echt, WERK, SPUL, RECEPT, WAARDE, ERV, CAP, KOOP, ETEN, uitVan, isSpul, heb, geef, bij, kan, betaal, cap, inhoud, plek, wachtend, schuif, verkoop, verkoopprijs, begin, rechtzetten, zetAan, plant, kanPlanten, beds, bedden, oogstBed, klaar, klaarTotaal, oogst, voortgang, ronde, niveau, plekken, duur, rij, open_, put, putMax, putLeeg, putTijd, haal, haalN, haalKan, haalMax, PUTT, BAKT, bakTijd, bak, bakN, bakMax, bakLeeg, eet, fit, STER, sterren, tel: tel_, meld, nieuws, koopStof, prijsVan, voor,
  // doorgegeven aan klanten.js, zodat oude aanroepen blijven werken
  bestellingen: () => Klanten.lijst(), anders: i => Klanten.anders(i), lever: i => Klanten.lever(i), teLeveren: () => Klanten.teLeveren()};
})();
