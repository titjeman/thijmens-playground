// De echte hemel in het spel. Hier staan alleen de regels en het rekenwerk, geen schermen (die staan in hemelscherm.js) en geen vormen (hemelbasis.js).
// Alles over planeten, maan, verduisteringen en zwermen wordt uitgerekend met astronomy.js voor de plek van de speler. Niets hiervan is geraden.
// Opslag in Smid.s.hm: av {d, l} wat je deze avond zelf zag, ok {versiering: 1} wat je met kijken verdiende, nw [wat de basis nog moet laten zien],
// st {d, k, af} stof op je terrein, gl {id: 1} verhaal uitgelezen, tl avond van je laatste blik door de telescoop, bn zoekopdracht binnen, gv avond waarvan je het bericht zag
const Hemel = (() => {
const A = Astronomy, {PI, sin, cos, asin, atan2, acos, min, max, floor, round, abs} = Math, G = PI / 180, UUR = 36e5, DAG = 864e5; let App = null;
const ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const S = () => { const s = Smid.s, h = s.hm = ob(s.hm); for (const k of ['ok', 'gl']) h[k] = ob(h[k]); if (!Array.isArray(h.nw)) h.nw = []; return h; };
const plek = () => App.plek(), dag = t => Avond.dag(t);
// kleine geheugensteun: rekenwerk geldt tien minuten en alleen voor deze plek
const mem = new Map; function onthoud(k, f) { const p = plek(), s = `${k}|${p.lat.toFixed(1)}|${p.lon.toFixed(1)}|${floor(Date.now() / 6e5)}`; if (mem.has(s)) return mem.get(s); if (mem.size > 900) mem.clear(); const v = f(); mem.set(s, v); return v; }

// ---- waar staat iets echt, op dit moment? Los van de tijd die je in de app hebt gekozen
const OUDER = {Io: 'Jupiter', Europa: 'Jupiter', Ganymede: 'Jupiter', Callisto: 'Jupiter', Titan: 'Saturn', enceladus: 'Saturn'}, lichaam = o => o.soort === 'planeet' ? OUDER[o.b] || o.b : '';
const kijker = () => new A.Observer(plek().lat, plek().lon, 10); let mk = '', mv = null; const draai = (t, obs) => { const k = `${+t.date}|${obs.latitude}|${obs.longitude}`; if (k !== mk) { mk = k; mv = A.Rotation_EQJ_HOR(t, obs); } return mv; };
function stand(o, ms = Date.now()) {
  const t = A.MakeTime(new Date(ms)), obs = kijker(), b = lichaam(o); if (b) { const e = A.Equator(b, t, obs, true, true), h = A.Horizon(t, obs, e.ra, e.dec, 'normal'); return {alt: h.altitude, az: h.azimuth}; }
  const r = A.RotateVector(draai(t, obs), new A.Vector(...o.v, t)); return {alt: asin(max(-1, min(1, r.z))) / G, az: ((atan2(-r.y, r.x) / G) + 360) % 360};
}
const zonH = (ms = Date.now()) => stand({soort: 'planeet', b: 'Sun'}, ms).alt;
const helder = o => { const b = lichaam(o); return b && !o.maan ? A.Illumination(b, A.MakeTime(new Date)).mag : o.m; };
// kun je dit nu echt buiten zien? Geeft {ja} of de reden waarom niet: laag, dag, schemer, zwak, zon
function echt(o) {
  if (!o || o.b === 'Sun') return {nee: 'zon'}; if (o.b === 'Earth') return {nee: 'zwak'}; const z = zonH();
  if (o.soort === 'sat') return o.nr === 25544 && o.zicht && o.licht && z < -4 && Ruimte.vers?.() ? {ja: 1} : {nee: 'laag'};
  const s = stand(o), m = helder(o); if (s.alt < (o.soort === 'beeld' ? 12 : 4)) return {nee: 'laag', ...s}; if (o.b === 'Moon') return A.Illumination('Moon', A.MakeTime(new Date)).phase_fraction > .02 ? {ja: 1, ...s} : {nee: 'zwak', ...s};
  if (z > -1) return o.b === 'Venus' && s.alt > 12 && A.Elongation('Venus', A.MakeTime(new Date)).elongation > 35 ? {ja: 1, ...s} : {nee: 'dag', ...s};
  if (o.maan) return z < -9 ? {ja: 1, buis: 1, ...s} : {nee: 'schemer', ...s}; if (m > 6.1) return {nee: 'zwak', ...s};
  if (o.soort === 'beeld' ? z > -9 : z > -6 ? m > .2 : z > -11 && m > 3.2) return {nee: 'schemer', ...s}; return {ja: 1, buis: o.soort === 'diep' && m > 3 ? 1 : 0, ...s};
}
// ---- wat staat er vanavond boven jouw huis? kan: hoog genoeg voor de bonus, nu: op dit moment, van: vanaf wanneer
function boven(o) {
  if (!o?.v || o.alarm || o.soort === 'sat') return null;
  return onthoud('b' + (lichaam(o) || o.id), () => { const [van, tot] = Avond.avondtijd(); let v = 0, top = null; for (let t = van; t <= tot + 1; t += 12e5) { const s = stand(o, t); if (s.alt > 10 && !v) v = t; if (!top || s.alt > top.alt) top = {...s, t}; } const nu = stand(o); return {kan: top.alt > 10, nu: nu.alt > 10, alt: nu.alt, az: nu.az, van: v, top}; });
}
// het hemelding dat bij een landingsplek hoort: bij een maan zijn planeet
const ding = p => p?.alarm || p?.o?.alarm ? null : p?.hip ? App.obj['s:' + p.hip] || p.o : OUDER[p?.wereld || p?.bron] ? App.obj['p:' + OUDER[p.wereld || p.bron]] : p?.wereld ? App.obj['p:' + p.wereld] || p.o : p?.o?.v ? p.o : null;
const dubbel = p => { const o = App && ding(p); return !!(o && boven(o)?.kan); };
// planeten die vanavond meetellen, met de landingsplekken die daardoor dubbele buit geven
const RIJ = ['Moon', 'Venus', 'Jupiter', 'Mars', 'Saturn', 'Mercury', 'Pluto'];
function vanavond() { return onthoud('v' + (+Smid.s.vl || 0), () => { const l = Smid.bekend(); return RIJ.map(b => App.obj['p:' + b]).map(o => ({o, ...boven(o), p: l.filter(q => ding(q) === o)})).filter(q => q.kan).sort((a, b) => (b.nu ? 1 : 0) - (a.nu ? 1 : 0) || a.van - b.van); }); }

// ---- bestellingen: staat hun wereld boven jouw huis, dan betalen ze een kwart meer. Staat er niemand, dan geeft iedereen een tiende extra
const CREW = {Europa: 'Jupiter', Io: 'Jupiter', Ganymedes: 'Jupiter', Titan: 'Saturn', Mars: 'Mars', Pluto: 'Pluto'}, thuisOp = w => !!(App && CREW[w] && boven(App.obj['p:' + CREW[w]])?.kan);
const thuisNu = w => thuisOp(w) && !!boven(App.obj['p:' + CREW[w]])?.nu, rustig = () => !!App && !Klanten.ploeg().some(thuisOp), factor = w => !App ? 1 : thuisOp(w) ? 1.25 : rustig() ? 1.1 : 1;

// ---- zelf gezien: één keer per ding per avond. De eerste vijf van een avond geven sterrenlicht, een stempel krijg je altijd
const MAXL = 5, PLANEET = {Moon: 'h_maan', Venus: 'h_venus', Mars: 'h_mars', Jupiter: 'h_jupiter', Saturn: 'h_saturnus', Mercury: 'h_mercurius'}, IN = {M45: 'Tau', Hyaden: 'Tau', M42: 'Ori', M31: 'And', M44: 'Cnc', M13: 'Her', 'h+chi': 'Per', M33: 'Tri', M8: 'Sgr'};
const beeldVan = o => o.soort === 'beeld' ? o.k : o.soort === 'ster' ? (App.obj['b:' + o.beeld] ? o.beeld : '') : o.soort === 'diep' ? IN[o.id.slice(2)] || '' : '';
// wat je met kijken verdient: versieringen die nergens te koop zijn
const loonVan = o => { const l = [], b = beeldVan(o); if (b) l.push('st_' + b); if (!o.maan && PLANEET[o.b]) l.push(PLANEET[o.b]); if (o.id === 'd:M45') l.push('h_zeven'); if (o.nr === 25544) l.push('h_iss'); return l; };
const heeft = k => !!S().ok[k], hemelding = () => Mooi.staat().filter(q => Mooi.L[q.k]?.kijk).length;
function ontgrendel(k) {
  if (!Mooi.L[k] || heeft(k)) return false; const h = S(); h.ok[k] = 1;
  // de eerste drie staan er meteen, daarna kies je zelf een plek bij Versieren
  const p = hemelding() < 3 && Mooi.staat().length < Mooi.MAX ? VOORAAN.find(q => Mooi.past(k, ...q)) || Mooi.plek(k, 2, 9) : null; if (p) Mooi.staat().push({k, x: p[0], z: p[1], d: 0, c: 0}); else Mooi.berging()[k] = (Mooi.berging()[k] || 0) + 1; h.nw.push(k); return true;
}
const VOORAAN = [[-9, 14], [9, 13.5], [-9.5, 4], [9.5, 4], [-12, 14], [12, 13.5]];
let laatst = null;
function vond(o, hoe = 'oog') {
  laatst = null; if (o.soort === 'sat' && o.nr !== 25544) return null; const e = echt(o); if (!e.ja) return {o, nee: e.nee, hoe}; const h = S(), d = dag(); if (h.av?.d !== d || !Array.isArray(h.av.l)) h.av = {d, l: []}; if (h.av.l.includes(o.id)) return {o, al: 1, hoe};
  const nieuw = [], g = Avond.log.g, had = Object.keys(g), licht = h.av.l.length < MAXL; h.av.l.push(o.id); const eerste = Avond.zie('c:' + o.id), b = beeldVan(o); if (b) Avond.zie('c:b:' + b);
  if (licht) Smid.licht(1); else window.Niveau?.geef('scan'); if (ontgrendel('h_kijker')) nieuw.push('h_kijker'); for (const k of loonVan(o)) if (ontgrendel(k)) nieuw.push(k); Avond.stempel(); if (Avond.zoekDoel().id === o.id) Avond.zoekKlaar(); Smid.bewaar();
  const u = {o, hoe, licht: licht ? 1 : 0, erv: Niveau.BRON.scan, eerste, nieuw, beeld: b}; laatst = {u, nieuw, licht, weg: Object.keys(g).filter(k => !had.includes(k) && k.startsWith('c:'))}; return u;
}
// de camera koos eerst het verkeerde lichtpunt: draai de beloning terug
function ongedaan() {
  if (!laatst) return; const {u, nieuw, licht, weg} = laatst, h = S(); laatst = null; for (const k of weg) delete Avond.log.g[k]; h.av.l = h.av.l.filter(i => i !== u.o.id); if (licht) Smid.s.m.licht = max(0, Smid.heb('licht') - 1);
  for (const k of nieuw) { delete h.ok[k]; h.nw = h.nw.filter(q => q !== k); const i = Mooi.staat().findIndex(q => q.k === k); if (i >= 0) Mooi.staat().splice(i, 1); else if (Mooi.berging()[k] > 0) Mooi.berging()[k]--; } Avond.bewaar(); Smid.bewaar();
}
// wie al eerder sterren scande, krijgt zijn beelden en versieringen alsnog
function inhalen() { const l = Object.keys(Avond.log.g).filter(k => k.startsWith('c:')).map(k => App.obj[k.slice(2)]).filter(Boolean); let n = 0; for (const o of l) { const b = beeldVan(o); if (b && !(`c:b:${b}` in Avond.log.g)) Avond.zie('c:b:' + b); if (ontgrendel('h_kijker')) n++; for (const k of loonVan(o)) if (ontgrendel(k)) n++; } if (n) Smid.bewaar(); return n; }
const gezien = o => Avond.heeft('c:' + o.id);

// ---- bewolkt of binnen: zoek hetzelfde ding in de getekende hemel. Eén keer per avond, geeft ook sterrenlicht
function binnen(o) { S().bn = {d: dag(), id: o.id}; Smid.bewaar(); }
function binnenRaak(o) { const b = S().bn; if (!b || b.d !== dag() || b.id !== o.id || b.af || App.mode() === 'ar') return null; b.af = 1; Smid.geef('licht', 1); Avond.zoekKlaar(); Avond.stempel(); Smid.bewaar(); return {o, binnen: 1, licht: 1}; }
const binnenAf = () => { const b = S().bn; return !!(b && b.d === dag() && b.af); };

// ---- de telescoop op je basis: elke avond één blik. In de maannacht ziet hij het meest
const kijkbeurt = () => Smid.geb('telescoop') && S().tl !== dag(), kijkLicht = () => maanzon().dag ? 1 : 2; function kijk() { if (!kijkbeurt()) return 0; const n = kijkLicht(); S().tl = dag(); Smid.geef('licht', n); Smid.bewaar(); return n; }

// ---- de zon boven je maanbasis. De basis ligt bij de plek waar Luna 9 in 1966 landde: 7,08 graden noord, 64,37 graden west op de maan
const BASIS = [7.08, -64.37];
function opMaan(v, t) { // richting v (EQJ, vanaf de maan) naar noord, oost en omhoog op de basis
  const r = A.RotationAxis('Moon', t), a = r.ra * 15 * G, n = r.north, Q = [-sin(a), cos(a), 0], K = [n.y * Q[2] - n.z * Q[1], n.z * Q[0] - n.x * Q[2], n.x * Q[1] - n.y * Q[0]], l = Math.hypot(v.x, v.y, v.z), d = q => (v.x * q[0] + v.y * q[1] + v.z * q[2]) / l;
  const breed = asin(max(-1, min(1, d([n.x, n.y, n.z])))), lengte = atan2(d(K), d(Q)) - r.spin * G, f = BASIS[0] * G, h = lengte - BASIS[1] * G; return {op: sin(f) * sin(breed) + cos(f) * cos(breed) * cos(h), oost: cos(breed) * sin(h), noord: cos(f) * sin(breed) - sin(f) * cos(breed) * cos(h), breed: breed / G, lengte: ((lengte / G + 540) % 360 + 360) % 360 - 180};
}
const naarZon = t => { const h = A.HelioVector('Moon', t); return {x: -h.x, y: -h.y, z: -h.z}; }, zonOp = ms => { const t = A.MakeTime(new Date(ms)); return opMaan(naarZon(t), t); }, aardeOp = (ms = Date.now()) => { const t = A.MakeTime(new Date(ms)), g = A.GeoVector('Moon', t, false); return opMaan({x: -g.x, y: -g.y, z: -g.z}, t); };
function maanzon(ms = Date.now()) { const q = zonOp(ms), h = asin(q.op) / G; return {...q, alt: h, dag: h > 0}; }
let wis = null; function wissel(ms = Date.now()) { // wanneer gaat de zon op of onder bij je basis
  if (wis && wis.van <= ms && ms < wis.t) return wis; const d = maanzon(ms).dag; let a = ms, b = ms; for (let i = 0; i < 70; i++) { b += 6 * UUR; if (maanzon(b).dag !== d) break; a = b; } while (b - a > 6e4) { const m = (a + b) / 2; if (maanzon(m).dag === d) a = m; else b = m; } return wis = {van: ms, t: b, dag: d};
}
// zonnepanelen leveren overdag een vijfde meer. 's Nachts vangen de accu's het op en krijg je gewoon wat je altijd kreeg
const paneel = () => App && maanzon().dag ? 1.2 : 1;

// ---- verduisteringen, zwermen en de volle maan dichtbij
let vm = null; function maanV(ms = Date.now()) { if (!vm || ms > +vm.peak.date + 5 * UUR || ms < vm.v) { vm = A.SearchLunarEclipse(A.MakeTime(new Date(ms - 5 * UUR))); while (vm.kind === 'penumbral') vm = A.NextLunarEclipse(vm.peak); vm.v = ms; } return vm; }
// hoe ver de aarde nu voor de zon schuift, gezien vanaf je basis: 0 niets, 1 helemaal
function schaduw(ms = Date.now()) { const e = maanV(ms), m = abs(ms - e.peak.date) / 6e4; return m > e.sd_partial ? 0 : e.sd_total && m <= e.sd_total ? 1 : min(1, (e.sd_partial - m) / max(1, e.sd_partial - e.sd_total)) * (e.sd_total ? 1 : e.obscuration); }
// zonnelengte van de piek, uitstraalpunt (rechte klimming en declinatie) en aantal per uur. Bron: jaarlijkse kalender van de International Meteor Organization
const ZWERM = {Quadrantiden: [283.5, 230, 49, 'qua'], Lyriden: [32.7, 272, 33, 'lyr'], 'Perseïden': [140.4, 48, 58, 'per'], Orioniden: [208.4, 95, 16, 'ori'], Leoniden: [235.6, 152, 22, 'leo'], Geminiden: [262.5, 112, 33, 'gem'], Ursiden: [271, 217, 76, 'urs']};
const hoogst = (n, lat) => ZWERM[n] ? 90 - abs(lat - ZWERM[n][2]) : 90;
const jaar = {}; function piek(n) { const k = n + floor(Date.now() / DAG); return jaar[k] ??= (() => { const q = A.SearchSunLongitude(ZWERM[n][0], A.MakeTime(new Date(Date.now() - 6 * DAG)), 14); return q ? +q.date : 0; })(); }
// waarvan is er vanavond iets te merken op je basis? s: soort, n: naam, k: sleutel, d: avond, t: moment
function gebeurtenis() {
  return onthoud('g', () => { const d = dag(), nu = Date.now(), e = maanV(nu); if (dag(+e.peak.date) === d) return {s: 'maanv', k: e.kind === 'total' ? 'totaal' : 'deel', t: +e.peak.date, boven: stand(App.obj['p:Moon'], +e.peak.date).alt > 0, kleur: 'ijzer'};
    try { const z = A.SearchLocalSolarEclipse(A.MakeTime(new Date(nu - 12 * UUR)), kijker()); if (dag(+z.peak.time.date) === d && z.obscuration > .02 && z.peak.altitude > 0) return {s: 'zonv', k: 'zon', t: +z.peak.time.date, deel: z.obscuration, boven: true, kleur: 'zuurstof'}; } catch {}
    for (const n in ZWERM) { const t = piek(n); if (t && abs(dag(t) - d) <= 1) return {s: 'zwerm', n, k: ZWERM[n][3], t, hoog: hoogst(n, plek().lat), vol: A.Illumination('Moon', A.MakeTime(new Date(max(nu, t)))).phase_fraction > .7, boven: hoogst(n, plek().lat) > 5, kleur: 'koolstof'}; }
    const v = A.SearchMoonPhase(180, A.MakeTime(new Date(nu - 2 * DAG)), 5); if (v && abs(dag(+v.date) - d) <= 1) { const km = A.GeoVector('Moon', v, false).Length() * 149597870.7; if (km < 361e3) return {s: 'super', k: 'super', t: +v.date, km, boven: true, kleur: 'silicium'}; } return null; });
}
// de eerstvolgende uit de hemelkalender die ook in je basis iets doet
const telt = q => q.soort === 'zwerm' || /verduistering/i.test(q.n) || /Extra grote/.test(q.n), straks = () => { try { const d = dag(); return Kalender.maak().find(q => telt(q) && dag(+q.d) > d) || null; } catch { return null; } };
// vijf glinsters op je terrein. Elke avond van de gebeurtenis opnieuw
const STOF = {zwerm: {ijzer: 2, koolstof: 2, silicium: 1}, super: {silicium: 2, titaan: 1}, maanv: {ijzer: 3, titaan: 1}, zonv: {zuurstof: 3, silicium: 2}}, NST = 5;
// niet vlak achter een gebouw, want daar zie je hem niet
const achter = (x, z) => Object.values(BasisWereld.PLAATS).some(q => abs(q[0] - x) < q[2] + .7 && z < q[1] + q[2] + .5 && z > q[1] - q[2] - q[3] * 1.3);
function stof() { const g = App && gebeurtenis(); if (!g) return null; const h = S(), d = dag(); if (h.st?.d !== d || h.st.k !== g.k || !Array.isArray(h.st.af)) h.st = {d, k: g.k, af: []}; const l = []; const r = Onderweg.zaad('stof' + d + g.k); for (let i = 0; l.length < NST && i < 400; i++) { const x = round((r() * 22 - 11) * 2) / 2, z = round((r() * 26 - 9) * 2) / 2; if (!l.some(q => Math.hypot(q.x - x, q.z - z) < 4) && Mooi.past('pad_tegel', x, z) && !achter(x, z)) l.push({x, z}); } return {g, l: l.map((q, i) => ({...q, i, af: h.st.af.includes(i)}))}; }
function raap(i) {
  const q = stof(), h = S(); if (!q || !q.l[i] || q.l[i].af) return null; const M = STOF[q.g.s], k = Object.keys(M)[i % Object.keys(M).length], u = {[k]: M[k]}; Smid.geef(k, M[k]); h.st.af.push(i); let vol = false, nieuw = '';
  if (h.st.af.length >= q.l.length) { vol = true; Smid.geef('licht', 1); u.licht = 1; const c = {zwerm: 'h_meteoor', maanv: 'h_bloedmaan', super: 'h_volle', zonv: 'h_corona'}[q.g.s]; if (ontgrendel(c)) nieuw = c; } Smid.bewaar(); return {u, vol, nieuw, over: q.l.length - h.st.af.length};
}

// ---- het sterrenboek: één verzameling, drie stempels
const NEV = ['M42', 'M45', 'Hyaden', 'M31', 'M44', 'M13', 'h+chi', 'M33', 'M8', 'GC', 'M1', 'M57', 'Helix', 'Paard', 'M16', 'Carina', 'LMC', 'SMC', 'M51', 'M104', 'M82'], GROEP = {beeld: () => App.beelden, planeet: () => ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'].map(b => App.obj['p:' + b]), maan: () => ['p:Moon', 'm:Io', 'm:Europa', 'm:Ganymede', 'm:Callisto', 'm:Titan', 'p:Sun'].map(i => App.obj[i]), nevel: () => NEV.map(i => App.obj['d:' + i]).filter(Boolean)};
const landing = o => o.soort === 'planeet' && o.b !== 'Earth' ? Smid.plek({n: o.naam, w: o.b, o}) : o.soort === 'ster' ? Smid.plek({n: o.naam.replace(/ \(.*/, ''), ster: o, o}) : null;
const erGeweest = p => !!(Object.keys(ob(Smid.s.kern)).includes(Smid.vnaam(p)) || ob(Smid.s.onderz)[Uitrusting.sleutel(p)]);
let bez = null, bezK = ''; function bezocht() { const k = Object.keys(Avond.log.g).length + '|' + (Smid.s.vl || 0); if (bezK !== k) { bezK = k; bez = new Set; for (const i of Object.keys(Avond.log.g)) if (i.startsWith('w:')) { const o = App.obj[i.slice(2)]; if (!o) continue; bez.add(o.id); const b = beeldVan(o); if (b) bez.add('b:' + b); } } return bez; }
// geeft per stempel 1 (heb je), 0 (nog niet) of null (kan hier niet)
function stempels(o) { const p = landing(o), zon = o.b === 'Sun', kan = zon ? null : o.soort === 'diep' && o.m > 6.1 || ['Neptune', 'Pluto', 'Uranus'].includes(o.b) ? null : gezien(o) ? 1 : 0; return [kan, bezocht().has(o.id) || p && (erGeweest(p) || Object.keys(ob(Smid.s.graf)).includes(Uitrusting.sleutel(p))) ? 1 : 0, p ? erGeweest(p) ? 1 : 0 : S().gl[o.id] ? 1 : 0]; }
function gelezen(o) { if (!App || !o || landing(o) || S().gl[o.id] || !Object.values(GROEP).some(f => f().includes(o))) return false; S().gl[o.id] = 1; Smid.bewaar(); return true; }
const telling = () => { const n = [0, 0, 0]; for (const g in GROEP) for (const o of GROEP[g]()) stempels(o).forEach((v, i) => { if (v) n[i]++; }); return n; }, aantal = () => Object.values(GROEP).reduce((a, f) => a + f().length, 0);
return {begin(a) { App = a; }, get App() { return App; }, S, stand, zonH, echt, boven, ding, dubbel, vanavond, thuisOp, thuisNu, achter, rustig, factor, vond, ongedaan, inhalen, gezien, beeldVan, loonVan, heeft, ontgrendel, binnen, binnenRaak, binnenAf, kijkbeurt, kijkLicht, kijk, maanzon, aardeOp, wissel, paneel, schaduw, maanV, ZWERM, hoogst, gebeurtenis, telt, straks, stof, raap, STOF, GROEP, landing, stempels, gelezen, telling, aantal, MAXL, BASIS, vergeet() { mem.clear(); vm = wis = null; }};
})();
window.Hemel = Hemel;
