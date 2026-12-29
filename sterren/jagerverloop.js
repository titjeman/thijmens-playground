// Verloop: hoe een landing met een jager gaat. Er is geen vast stramien van plagen en dan pas gevaar: per landing kiest het spel een ander verloop, nooit twee keer achter elkaar hetzelfde.
// aanloop: eerst een teken (jageraanloop.js). direct: hij valt al snel aan. lang: heel lang niets. schijn: hij stormt op je af, draait vlak voor je weg en komt later echt.
// slaap: hij ligt er al als je landt. buit: hij wacht bij het beste erts. terug: hij wacht op je weg terug. Opslag: Smid.s.vrl = het vorige verloop.
const Verloop = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, random} = Math; let J = null, dwing = null;
const KANS = {meester: {direct: 3, lang: 2, schijn: 2, slaap: 2.5, buit: 3, terug: 3, aanloop: 1.5}, spannend: {direct: 1, lang: 1.5, schijn: 2, slaap: 2.5, buit: 2, terug: 1.5, aanloop: 3}};
const sterren = p => Soorten.rij(p)[1];
function kies(s, e) {
  e.ster = sterren(s.p); const K = {...KANS[e.mee.k] || KANS.spannend}, r = Wereldplek.bron(Wereldplek.getal('verloop' + s.zaad)); if ((+Smid.s.vl || 0) < 3) delete K.slaap; /* de eerste landingen beginnen rustig */ if ((+Smid.s.vl || 0) < 4 && e.ster < 4) for (const k of ['direct', 'lang', 'buit', 'terug', 'schijn']) delete K[k]; if (e.sid === 'zwavelgloeier') { delete K.buit; delete K.terug; } if (e.sid === 'scherfzwerm') { if (K.slaap) K.slaap *= 2.5; if (K.buit) K.buit *= 2; } /* het lege pak staat het liefst gewoon ergens te staan */ if (Object.keys(K).length > 1) delete K[Smid.s.vrl]; let t = r() * Object.values(K).reduce((a, b) => a + b, 0), k = 'aanloop'; for (const i in K) if ((t -= K[i]) <= 0) { k = i; break; } if (dwing) k = dwing; Smid.s.vrl = k; Smid.bewaar();
  const u = r(), wild = e.ster >= 4 ? 1 : 1.5; e.vloop = {k, t: {direct: 7 + 12 * u, lang: 80 + 70 * u, schijn: 12 + 22 * u}[k] * wild || 0, u, ver: 0};
}
const buiten = s => hypot(s.x, s.z);
const klem = (s, x, z) => { let l = hypot(x, z) || 1; const m = s.rand - 9, u = l > m ? m / l : l < 15 ? 15 / l : 1; return [x * u, z * u]; };
function zet(s, e, x, z, o = {}) { const q = e.soort; e.fz = 3; e.kr3 = e.k; if (e.ao) Aanloop.uit(s, e); for (const j of e.J) { [j.x, j.z] = klem(s, x + j.i * 3, z + j.i * 1.5); Object.assign(j, {y: null, v: 0, al: 0, moe: 0, op: 0, los: 0, boven: 0, lucht: 0, klaar: 0, lt: 0, t: 6, st: 'zoekt', tx: s.x, tz: s.z, diep: 0, h: atan2(s.x - j.x, s.z - j.z)}, o); if (o.wacht) j.wacht = {...o.wacht}; j.g.visible = true; j.g.zet(s, j); } if (e.thuis?.[2]) e.thuis[2] = max(e.thuis[2], hypot(s.x - e.thuis[0], s.z - e.thuis[1]) * .9); }
// hij komt van opzij of van achter, net buiten beeld. Een reus staat op uit de grond
function val(s, e, schijn) { const reus = e.soort.sc > 2, a = s.yaw + (random() < .5 ? 1 : -1) * (1.15 + random() * 1.2), r = (reus ? 30 : 26) + (e.soort.r1 || 2) + random() * 8; const [x, z] = e.berg || [s.x + sin(a) * r, s.z + cos(a) * r]; zet(s, e, x, z, reus ? {diep: .55, staat: 1} : {}); for (const j of e.J) { if (schijn) j.schijn = 1; J.wil(s, e, j, e.soort, hypot(j.x - s.x, j.z - s.z)); j.t = 5; j.tx = s.x; j.tz = s.z; } }
// elke tel zolang hij nog niet bezig is. bij: je bent bij je lander of ergens veilig
function tik(s, e, dt, bij) {
  const q = e.vloop; if (e.k < 1.5) return; if (q.k === 'slaap') { const h = e.berg || e.thuis; if (!h) { q.k = 'direct'; q.t = 20; return; } if (e.berg) { e.fz = 3; e.kr3 = e.k; for (const j of e.J) { j.wacht = {tot: 70 + 60 * q.u, op: 10}; j.g.visible = true; } } else zet(s, e, h[0] + 2.5, h[1], {wacht: {tot: 70 + 70 * q.u}}); return; }
  if (q.k === 'buit') { let b = null, bs = -1; for (const o of s.dk) if (o.s === 'stof' && !o.weg && !o.gelegd) { const d = buiten({x: o.x, z: o.z}), f = Mineralen.raar(o.m) * 10 + o.n * .1 - (d < 26 ? 99 : 0) - (hypot(o.x - s.x, o.z - s.z) < 18 ? 50 : 0); if (f > bs) { bs = f; b = o; } } if (!b) { q.k = 'direct'; q.t = 15; return; } const a = atan2(b.x, b.z) + (q.u - .5), r = 2.5 + (e.soort.r1 || 2) * .8, reus = e.soort.sc > 2; zet(s, e, b.x + sin(a) * r, b.z + cos(a) * r, {wacht: {tot: 130 + 60 * q.u}, ...(reus ? {diep: .5, staat: 0} : {})}); return; }
  if (q.k === 'terug') { const d = buiten(s); q.ver = max(q.ver, d); q.n = (q.n || 0) + dt; if (q.n > 170) return val(s, e); if (q.ver > 38 && d < q.ver - 7 && d > 26) { const a = atan2(s.x, s.z) + (q.u < .5 ? .28 : -.28), r = max(17, d * .5); if (abs(Math.atan2(sin(a + PI - s.yaw), cos(a + PI - s.yaw))) > .7 || e.donker > .4 || e.soort.sc > 2) zet(s, e, sin(a) * r, cos(a) * r, {wacht: {tot: 45}, ...(e.soort.sc > 2 ? {diep: .6, staat: 0} : {})}); } return; }
  if (!bij) q.t -= dt; if (q.t < 0 && !bij && !(s.vrede > 5)) val(s, e, q.k === 'schijn');
}
// hij wacht. Kom je te dichtbij, dan merkt hij je: hoe harder je loopt, hoe eerder
function wacht(s, e, j, dt, d, sn, veilig) { const w = j.wacht; w.t = (w.t || 0) + dt; j.st = 'rust'; j.t = 9; j.v = 0; j.slp = 1; const r = (w.op || e.soort.r1 || 2.1) + (sn > 4.7 ? 13 : sn > 2.6 ? 9 : sn > .4 ? 6.5 : 3.5) * (e.ster >= 4 ? 1.25 : 1); w.z = d < r && !veilig ? (w.z || 0) + dt : max(0, (w.z || 0) - dt); if (w.z > .3 || w.t > w.tot && !veilig) wek(s, e, j, d); }
function wek(s, e, j, d) { for (const o of e.J) { o.wacht = null; o.slp = 0; o.t = 5; o.moe = o.op = 0; if (o.diep > 0) o.staat = 1; if (e.fz < 3) { e.fz = 3; e.kr3 = e.k; } if (d < 48) { J.wil(s, e, o, e.soort, d); o.tx = s.x; o.tz = s.z; } else { o.st = 'zoekt'; o.t = 25; o.tx = s.x; o.tz = s.z; } } }
// schijnaanval: vlak voor je buigt hij af
function schijn(s, e, j, d) { if (d > (e.soort.r1 || 2.1) + 4.5) return false; for (const o of e.J) { o.schijn = 0; const a = atan2(o.x - s.x, o.z - s.z) + (random() < .5 ? 1 : -1) * .9, [x, z] = klem(s, s.x + sin(a) * 62, s.z + cos(a) * 62), t = 12 + 26 * e.vloop.u; Object.assign(o, {st: 'ver', al: 0, moe: t, op: t, los: 3, tx: x, tz: z, pt: 13}); } e.slw = 0; return true; }
return {kies, tik, wacht, wek, schijn, sterren, zetJ: q => { J = q; }, get dwing() { return dwing; }, set dwing(v) { dwing = v; }};
})();
