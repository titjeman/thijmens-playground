// Niveau 1 t/m 30 met één ervaringsbalk. Iedereen mag ervaring geven: window.Niveau?.geef('land', 1)
// Opslag in Smid.s: erv (ervaring), nvl (bereikt niveau), nvq (niveaus die je nog te zien krijgt op je basis)
const Niveau = (() => {
const {min, max, round, floor} = Math, S = () => Smid.s, MAX = 30;
// wat één keer waard is. Bij 'oogst' en 'lever' is aantal gewoon het aantal punten, want dat hangt af van wat je oogst of levert
const BRON = {oogst: 1, lever: 1, land: 1, vondst: 1, scan: 8, bouw: 1, bezoek: 1, kern: 1};
// ervaring die nodig is voor de stap van niveau n naar n+1. Bijgesteld met sterren-dev/bot30.py
const STAP = [0, 10, 90, 100, 700, 900, 900, 1050, 1150, 1250, 1300, 1400, 1600, 1800, 2100, 2400, 2700, 3000, 3300, 3600, 3900, 4100, 4200, 4200, 4200, 4200, 4500, 5000, 6500, 7500];
// eerdere trappen, om oude opslag op hetzelfde punt van dezelfde balk te laten uitkomen. Sleutel: S.ervt
const OUD = {
  1: [0, 10, 40, 60, 85, 230, 330, 440, 560, 700, 880, 1080, 1280, 1500, 1720, 1950, 2180, 2420, 2660, 2850, 2800, 2900, 3050, 3250, 3550, 4000, 4600, 5300, 6100, 7000], // voor 23 december 2026
  2: [0, 10, 40, 60, 85, 230, 340, 470, 620, 800, 1080, 1360, 1650, 2000, 2350, 2700, 3030, 3350, 3650, 3850, 3900, 3950, 4050, 4250, 4550, 5000, 5600, 6300, 7000, 7700]}, VERSIE = 3; // tot en met versie 70
const TOT = STAP.reduce((a, n) => (a.push((a.at(-1) ?? 0) + n), a), []); // TOT[n-1]: ervaring waarmee je op niveau n staat
const vanErv = x => { let n = 1; while (n < MAX && x >= TOT[n]) n++; return n; };
// iemand die al speelde voordat er niveaus waren: kijk wat er staat en geef een niveau dat daarbij past
function schat() {
  const g = S().geb || {}, nv = S().nv || {}; let n = 1;
  for (const k in g) if (g[k]) n = max(n, Smid.BOUW[k]?.op ? 14 : Smid.BOUW[k]?.lv0 || Smid.BOUW[k]?.lv || 1);
  const boven = Object.values(nv).reduce((a, q) => a + max(0, (+q || 1) - 1), 0), pak = Smid.PAK.reduce((a, k) => a + Smid.lvl(k), 0);
  n += floor(boven / 3) + floor(pak / 5) + min(2, floor((+S().kernen || 0) / 6)); if (n < 5) n = max(n, 1 + min(4, floor((+S().vl || 0) / 2)));
  return min(20, n);
}
function begin() {
  verdeel(); if (S().erv != null && S().nvl) { if (S().ervt === VERSIE) return; const n = min(MAX, S().nvl), O = OUD[S().ervt] || OUD[1], a = O.slice(0, n).reduce((x, y) => x + y, 0), f = n >= MAX ? 0 : max(0, min(.99, (S().erv - a) / O[n])); S().erv = round(TOT[n - 1] + f * STAP[n]) || 0; S().ervt = VERSIE; S().nvv = n; return; }
  S().ervt = VERSIE; const n = schat(); S().erv = max(+S().erv || 0, TOT[n - 1]); S().nvl = n; S().nvq = []; if (n > 1) S().nvo = S().nvv = n;
}
// Per niveau hoogstens één nieuw gebouw, één recept, één stuk land en één bijzonder ding, en hooguit twee versieringen. Dit schuift de 'lv' uit de lijsten op hun plek; lv0 is waar het vroeger zat.
// Wie al verder was (S.nvv: je niveau bij de overgang), houdt alles wat hij toen had.
const PLAATS = {
  g: {keuken: 4, zon: 5, werkplaats: 6, haven: 7, telescoop: 8, garage: 10, lab: 12, antenne: 15, museum: 18}, t: {oost: 9, west: 14, noordoost: 17, noordwest: 20},
  r: {soep: 5, lamp: 6, aardappel: 7, katoen: 8, kabel: 9, staal: 10, brood: 11, monster: 12, filter: 13, legering: 14, zonnecel: 15, chip: 16, lens: 17, maaltijd: 18, aardbei: 19, brandstofcel: 20, gegevens: 21, taart: 22, diamantboor: 23, sterkaart: 24, kool: 25},
  m: {lantaarn: 3, plantenbak: 3, wegwijzer: 4, slinger: 4, struik: 5, hek: 5, cactus: 6, bank: 6, bollamp: 7, kabouter: 7, kei: 8, parasol: 8, pad_licht: 9, bloemen: 9, doel: 10, pop: 10, warmtelamp: 11, picknick: 11, ballonnen: 12, boom: 12, schommel: 13, pad_metaal: 13, glijbaan: 14, hangmat: 14, afdruk: 15, modelraket: 15, klok: 16, lichtboog: 16, palm: 17, trampoline: 17, veld: 18, vijver: 18, standbeeld: 19, bonsai: 19, totem: 20, schaak: 20, discobol: 21, bloemboog: 21, globe: 22, poort: 22, aquarium: 23, lavalamp: 23, fontein: 24, zonnestelsel: 24, vuurtoren: 25}}; let klaar_ = 0;
// wie langer op een niveau blijft, verdient er ook meer: gebouwen en land kosten daarom wat een dag of twee oplevert. Zo blijft er iets om voor te sparen
const PRIJS = {g: {werkplaats: 180, haven: 420, telescoop: 700, garage: 1000, lab: 1200, antenne: 1300, museum: 1600}, t: {oost: 700, west: 1300, noordoost: 1900, noordwest: 2200}};
function verdeel() {
  if (klaar_ || typeof Mooi === 'undefined' || typeof Productie === 'undefined' || typeof Werf === 'undefined' || !Smid.BOUW) return; klaar_ = 1;
  for (const [k, l] of [['g', Smid.BOUW], ['r', Productie.RECEPT], ['t', Mooi.TERREIN], ['m', Mooi.L]]) for (const i in PLAATS[k]) if (l[i]) { l[i].lv0 = l[i].lv; l[i].lv = PLAATS[k][i]; }
  for (const i in PRIJS.g) Smid.BOUW[i].k.kr = PRIJS.g[i]; for (const i in PRIJS.t) Mooi.TERREIN[i].p = PRIJS.t[i];
}
const nu = () => { begin(); return S().nvl; };
// hoe ver ben je naar het volgende niveau
function balk() { const n = nu(), a = TOT[n - 1], b = TOT[n]; return n >= MAX ? {n, f: 1, heb: 0, nodig: 0} : {n, f: max(0, min(1, (S().erv - a) / (b - a))), heb: round(S().erv - a), nodig: b - a}; }
const krediet = n => 10 + n * 5;
function geef(bron, aantal = 1) {
  if (!BRON[bron] || !(aantal > 0)) return 0; begin(); const p = max(1, round(BRON[bron] * aantal)); S().erv += p; (S().ervb = S().ervb && typeof S().ervb === 'object' ? S().ervb : {})[bron] = (S().ervb[bron] || 0) + p;
  while (S().nvl < MAX && S().erv >= TOT[S().nvl]) { S().nvl++; S().kr = (+S().kr || 0) + krediet(S().nvl); (S().nvq = Array.isArray(S().nvq) ? S().nvq : []).push(S().nvl); }
  Smid.bewaar(); try { dispatchEvent(new CustomEvent('ervaring', {detail: {bron, p}})); } catch {} return p;
}
// Een tocht telt pas als hij voorbij is. Levend thuis: een vast stuk van je balk, dus op elk niveau zie je hem bewegen, met een extraatje voor je opdracht en voor elke nieuwe soort.
// Opgehaald is de helft. Doodgaan is altijd veel minder dan wat dezelfde tocht levend had gegeven: nieuwe soorten staan dan wel in je boek, maar tellen niet.
const TOCHT = {deel: [.035, .045, .06], vloer: 22, opdracht: .4, op: .5, dood: .12};
// Een kern is de gevaarlijkste klus van het spel en moet dus meer geven dan elke gewone tocht. Per kern: een stuk van je balk, met een vloer; dieper is meer, en de eerste van een wereld telt anderhalf keer.
const KERN = {deel: [.05, .065, .08], vloer: 70, eerste: 1.5, op: .5, dood: .25}; let kernErv = 0;
function tocht({z = 0, goed = true, op = false, opdracht = false, nieuw = [], leeg = false, kernen = 0, eerste = false} = {}) {
  kernErv = 0;
  const b = nu() >= MAX ? STAP[MAX - 1] : STAP[nu()], basis = max(TOCHT.vloer * (1 + z * .6), b * TOCHT.deel[min(2, z)]), extra = nieuw.reduce((a, r) => a + 9 * (1 + r * .5), 0);
  if (goed) { geef('land', basis * (leeg && !opdracht ? .6 : 1) * (opdracht ? 1 + TOCHT.opdracht : 1)); if (extra) geef('vondst', extra); } else geef('land', basis * (op ? TOCHT.op : TOCHT.dood));
  for (let i = 0; i < kernen; i++) kernErv += geef('kern', max(KERN.vloer * (1 + i * .3), b * KERN.deel[min(2, i)]) * (eerste && !i ? KERN.eerste : 1) * (goed ? 1 : op ? KERN.op : KERN.dood));
}
// bijzondere dingen die bij een niveau horen. Gebouwen, recepten, versieringen en terrein hebben hun eigen 'lv'
const EXTRA = {2: ['x_robot'], 4: ['x_bord'], 3: ['x_bed'], 5: ['x_gast'], 6: ['x_vracht'], 8: ['x_bouw2'], 11: ['x_bord'], 13: ['x_bed'], 18: ['x_bord'], 7: ['x_post0'], 12: ['x_kist'], 16: ['x_post1'], 17: ['x_bed'], 19: ['x_post2'], 21: ['x_bed'], 22: ['x_post3'], 24: ['x_kist'], 25: ['x_post4'], 27: ['x_post5'], 29: ['x_post6'], 30: ['x_top']};
// alles wat vrijkomt op niveau n, als lijst [soort, sleutel]
function geeft(n) {
  verdeel();
  const l = [], voeg = (s, o) => { for (const [k, q] of Object.entries(o)) if (q.lv === n && !q.op && !(q.lv0 <= (+S().nvv || 0))) l.push([s, k]); };
  voeg('g', Smid.BOUW); voeg('r', Productie.RECEPT); voeg('t', Mooi.TERREIN); for (const k of EXTRA[n] || []) l.push(['x', k]); voeg('m', Mooi.L); return l;
}
const vrij = q => !(q?.lv > nu()) || q.lv0 <= (+S().nvv || 0);
const volgende = () => { const q = S().nvq; return Array.isArray(q) && q.length ? q[0] : 0; }, gezien = () => { S().nvq?.shift(); Smid.bewaar(); };
const tel = x => Object.keys(EXTRA).filter(n => +n <= nu() && EXTRA[n].includes(x)).length;
return {MAX, BRON, TOT, STAP, EXTRA, begin, nu, balk, geef, geeft, vrij, volgende, gezien, tel, krediet, vanErv, schat, tocht, TOCHT, KERN, get kernErv() { return kernErv; }};
})();
window.Niveau = Niveau;
