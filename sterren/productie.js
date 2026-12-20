// Productie en bestellingen. Alles staat in dezelfde opslag als Smid (sterren.smid), in nieuwe velden:
// pr = wat er loopt per gebouw, sp = gemaakte spullen, kr = krediet, nv = niveau per gebouw, be = bestellingen, lv = aantal geleverd
const Productie = (() => {
const {min, max, floor, round, random, ceil} = Math, SEC = 1000;
// Alles op de basis dient je tochten: de kas maakt lucht en koolstof voor flessen en pakonderdelen, de smelterij platen en glas
const RECEPT = { // w = in welk gebouw, in = kost, uit = hoeveel, d = seconden, s = wat eruit komt (anders de naam zelf)
  lucht: {w: 'kas', in: {ijs: 2}, uit: 3, d: 90, s: 'zuurstof'}, kool: {w: 'kas', in: {ijs: 3}, uit: 2, d: 180, s: 'koolstof'},
  plaat: {w: 'smelter', in: {ijzer: 4}, uit: 2, d: 120}, glas: {w: 'smelter', in: {silicium: 3}, uit: 2, d: 180},
  // gesmolten combinaties: staal is ijzer met koolstof, de legering titaan met staal, een chip glas met goud
  staal: {w: 'smelter', in: {ijzer: 3, koolstof: 2}, uit: 2, d: 240, lv: 2}, legering: {w: 'smelter', in: {titaan: 2, staal: 1}, uit: 1, d: 480, lv: 3}, chip: {w: 'smelter', in: {glas: 1, goud: 1}, uit: 2, d: 600, lv: 4}};
RECEPT.kool.lv = 2;
const WAARDE = {groente: 3, maaltijd: 12, plaat: 7, glas: 9, staal: 12, legering: 30, chip: 40, ijzer: 2, ijs: 2, koolstof: 4, zuurstof: 4, silicium: 4, titaan: 7};
const BETER = [null, {kr: 60, plaat: 4, glas: 2}, {kr: 180, plaat: 10, glas: 6}], TEAM = ['Europa', 'Mars', 'Titan', 'Io', 'Ceres', 'Pluto', 'Ganymedes'];
const S = () => Smid.s, ob = k => (S()[k] && typeof S()[k] === 'object' ? S()[k] : (S()[k] = {}));
const SPUL = ['plaat', 'glas', 'staal', 'legering', 'chip'], uitVan = r => RECEPT[r]?.s || r, isSpul = k => SPUL.includes(k), heb = k => k === 'kr' ? +S().kr || 0 : isSpul(k) ? +ob('sp')[k] || 0 : Smid.heb(k);
const geef = (k, n) => { if (k === 'kr') S().kr = heb(k) + n; else if (isSpul(k)) ob('sp')[k] = heb(k) + n; else Smid.geef(k, n); };
const kan = l => Object.entries(l).every(([k, n]) => heb(k) >= n), betaal = l => { for (const k in l) geef(k, -l[k]); };
const niveau = w => max(1, Werf.niveau(w)), plekken = w => 1 + ceil(niveau(w) / 2), duur = r => RECEPT[r].d * .85 ** (niveau(RECEPT[r].w) - 1) * SEC, open_ = r => niveau(RECEPT[r].w) >= (RECEPT[r].lv || 1);
const rij = w => Array.isArray(ob('pr')[w]) ? S().pr[w] : (S().pr[w] = []);

// oude opslag: groente en maaltijden bestaan niet meer. Wat je had, wordt krediet, en wat groeide wordt lucht
function oud() { const sp = ob('sp'); for (const k of ['groente', 'maaltijd']) if (sp[k]) { S().kr = heb('kr') + (Proef.aan ? 0 : sp[k] * WAARDE[k]); delete sp[k]; } for (const w in ob('pr')) for (const q of rij(w)) if (!RECEPT[q.r]) q.r = q.r === 'maaltijd' ? 'kool' : 'lucht'; if (Array.isArray(S().be)) S().be = S().be.filter(o => Object.keys(o.v).every(k => k !== 'groente' && k !== 'maaltijd')); }
function begin() { // elke basis begint met een werkende kas en een eerste oogst
  oud(); if (S().bh) return false; S().bh = 1; S().geb ??= {};
  if (!S().geb.kas) S().geb.kas = Avond.dag();
  if (Smid.heb('ijs') < 4) Smid.geef('ijs', 4);
  rij('kas').push({r: 'lucht', b: Date.now() - 1, e: Date.now()}); Smid.bewaar(); return true;
}
// klok teruggezet? dan duurt iets nooit langer dan zijn eigen rij
function rechtzetten() { const n = Date.now(); for (const w in ob('pr')) { let vorige = n; for (const q of rij(w)) { const m = vorige + duur(q.r); if (q.e > m) { q.e = m; q.b = vorige; } vorige = max(n, q.e); } } }
function zetAan(r) {
  const R = RECEPT[r], l = rij(R.w); if (!Werf.werkt(R.w) || !open_(r) || l.length >= plekken(R.w) || !kan(R.in)) return false;
  betaal(R.in); const b = max(Date.now(), l.at(-1)?.e || 0); l.push({r, b, e: b + duur(r)}); Smid.bewaar(); return true;
}
const klaar = w => rij(w).filter(q => q.e <= Date.now());
function oogst(w) { const l = klaar(w), u = {}; if (!l.length) return null; for (const q of l) u[uitVan(q.r)] = (u[uitVan(q.r)] || 0) + RECEPT[q.r].uit; S().pr[w] = rij(w).filter(q => !l.includes(q)); for (const k in u) geef(k, u[k]); Smid.bewaar(); return u; }
// hoe ver is wat er nu loopt: 0 tot 1
function voortgang(w) { const n = Date.now(), q = rij(w).find(q => q.e > n); return q ? {r: q.r, f: max(0, min(1, (n - q.b) / (q.e - q.b))), rest: ceil((q.e - n) / SEC)} : null; }
// een landing telt als een volle ronde: thuis ligt alles klaar
function ronde() { const n = Date.now(); for (const w in ob('pr')) for (const q of rij(w)) if (q.e > n) { q.e = n; q.b = min(q.b, n - 1); } }
const beter = w => Werf.start(w);

// ---- aankleden: alleen voor de sier, betaald met krediet. de = wat er staat
const MOOI = {slinger: 60, kei: 120, boom: 250, bank: 400, veld: 700};
const heeft = k => !!ob('de')[k];
function koop(k) { if (heeft(k) || heb('kr') < MOOI[k]) return false; geef('kr', -MOOI[k]); ob('de')[k] = 1; Smid.bewaar(); return true; }

// ---- bestellingen: drie tegelijk, geen tijdslimiet
function nieuw(i) {
  const lv = +S().lv || 0; if (!lv && !i && !S().be0) { S().be0 = 1; return {w: 'Europa', v: {zuurstof: 3}, kr: 20}; }
  const kies = l => l.splice(floor(random() * l.length), 1)[0], maak = Smid.geb('smelter') ? ['plaat', 'glas', 'zuurstof', ...(niveau('smelter') >= 2 ? ['staal'] : [])] : ['zuurstof', 'koolstof', 'ijs'], v = {};
  const n = 1 + (random() < min(.7, .2 + lv * .03)); for (let k = 0; k < n; k++) { if (!maak.length) break; const s = kies(maak); v[s] = 2 + floor(random() * (1.5 + min(4, lv / 6))) + (SPUL.includes(s) ? 0 : 1); }
  if (random() < .4) { const ruw = ['ijzer', 'ijs', 'koolstof', 'zuurstof', 'silicium', 'titaan'].filter(k => Smid.heb(k) > 0 && !v[k]); if (ruw.length) v[kies(ruw)] = 2 + floor(random() * 4); }
  const som = Object.entries(v).reduce((a, [k, q]) => a + WAARDE[k] * q, 0), o = {w: TEAM[floor(random() * TEAM.length)], v, kr: round(som * 1.5) + 3};
  if (random() < .25) o.x = random() < .5 ? {titaan: 2} : random() < .7 ? {koolstof: 4} : {goud: 1};
  return o;
}
function bestellingen() { if (!Array.isArray(S().be)) S().be = []; while (S().be.length < 3) S().be.push(nieuw(S().be.length)); return S().be; }
const anders = i => { bestellingen()[i] = nieuw(3); Smid.bewaar(); };
function lever(i) { const o = bestellingen()[i]; if (!o || !kan(o.v)) return null; betaal(o.v); geef('kr', o.kr); if (o.x) for (const k in o.x) geef(k, o.x[k]); S().lv = (+S().lv || 0) + 1; S().be[i] = nieuw(3); Smid.bewaar(); return o; }
const teLeveren = () => bestellingen().filter(o => kan(o.v)).length;
// krediet koopt wat je tekortkomt, vijf tegelijk. Duurder dan zelf halen, nooit onmogelijk
const KOOP = {ijs: 15, ijzer: 20, koolstof: 30, zuurstof: 30, silicium: 35, titaan: 60};
// elke aankoop van dezelfde stof is die dag de helft duurder: de handel vult gaten, de tochten blijven nodig
const kp = () => { const d = Avond.dag(); if (S().kp?.d !== d) S().kp = {d, n: {}}; return S().kp.n; }, prijsVan = k => Math.round(KOOP[k] * (1 + .5 * (kp()[k] || 0)));
function koopStof(k) { if (!KOOP[k]) return false; const p = prijsVan(k); if (heb('kr') < p) return false; geef('kr', -p); kp()[k] = (kp()[k] || 0) + 1; Smid.geef(k, 5); Smid.bewaar(); return true; }
function ruil() { if (heb('kr') < 15) return false; geef('kr', -15); geef('ijs', 5); Smid.bewaar(); return true; }
return {open_, KOOP, prijsVan, koopStof, uitVan, SPUL, RECEPT, WAARDE, BETER, begin, rechtzetten, zetAan, klaar, oogst, voortgang, ronde, beter, niveau, plekken, duur, rij, heb, kan, bestellingen, anders, lever, teLeveren, ruil, isSpul, betaal, geef, MOOI, heeft, koop};
})();
