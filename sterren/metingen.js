// Metingen: temperatuur in zon en schaduw, hoe hoog je springt, en een valproef met hamer en veer.
const Metingen = (() => {
const {sqrt, hypot, round, max, min, abs} = Math;
// zon en schaduw in graden, rho = dichtheid van de lucht (kg per m3; op aarde 1,2), dan de nacht, en diep onder de grond.
// Een paar meter diep merk je niets meer van dag en nacht: daar is het zo warm als die wereld gemiddeld is. De getallen horen bij Feit (werelden.js) en staanhemel.js.
// Kleine werelden zonder eigen meting: berekend uit hun afstand tot de zon, 394 K gedeeld door de wortel van de afstand in AE
const M = {
  Moon: [120, -130, 0, -173, 17], Mercury: [430, -170, 0, -180, 75], Venus: [464, 464, 65, 464, 464], Mars: [5, -60, .02, -83, -60], Io: [-145, -165, 0, -183, -163], Europa: [-150, -185, 0, -200, -160],
  Ganymede: [-120, -170, 0, -190, -163], Callisto: [-115, -175, 0, -190, -139], Titan: [-179, -179, 5.4, -179, -179], Pluto: [-226, -236, 0, -238, -229], enceladus: [-190, -205, 0, -210, -198], ceres: [-40, -120, 0, -130, -110], miranda: [-190, -210, 0, -213, -207],
  vesta: [-20, -110, 0, -150, -105], psyche: [-50, -125, 0, -155, -115], bennu: [115, -50, 0, -73, -5], apophis: [110, -60, 0, -90, 0], dimorphos: [100, -65, 0, -95, -5], trojaan: [-100, -165, 0, -185, -145], schroot: [120, -100, 0, -150, 0], staart: [50, -90, 0, -120, -60],
  chariklo: [-175, -205, 0, -220, -200], halley: [-207, -225, 0, -232, -222], arrokoth: [-214, -228, 0, -235, -228], eris: [-231, -241, 0, -243, -240], oumuamua: [-215, -228, 0, -235, -228], oort: [-265, -266, 0, -267, -266],
  aards: [15, 15, 1.2], // denkbeeldige planeet bij een ster (staanster.js): lucht en warmte zoals thuis
  puin: [80, -70, 0], ijs: [-70, -150, 0], ster: [28, 6, 1.2], rood: [74, 38, .9], blauw: [145, 70, .6], rest: [-40, -180, 0], wit: [-40, -180, 0], kilo: [-40, -180, 0], nevel: [-200, -220, 0],
};
// bij een verre ster is alles verzonnen, maar elke ster houdt altijd dezelfde waarden
const van = p => { const b = M[p.wereld] || M[p.bron] || M[p.k] || M.puin; if (!p.hip) return b; const a = (p.hip * 13 % 97) / 97, c = (p.hip * 29 % 89) / 89; return [b[0] - 30 + round(a * 60), b[1] - 45 + round(a * 50), round((.25 + c * c * 3.2) * 100) / 100]; };
// diep onder de grond: het gemiddelde van die wereld. Bij een andere ster het midden tussen zon en schaduw; in een schacht waar nooit zon komt (Mercurius) blijft het zo koud als in de schaduw
const onder = (p, ijs) => { const b = van(p); if (ijs && p.wereld === 'Mercury') return b[1]; if (!p.hip && Number.isFinite(b[4])) return b[4]; const [z, d] = Overleven.temp(p); return round((z + d) / 2); };
const echt = p => !!(p.wereld || p.bron);
const nl = (x, d = 0) => x.toLocaleString('nl-NL', {minimumFractionDigits: d, maximumFractionDigits: d});
const graden = t => nl(round(t)) .replace('-', '−') + '°';
// met dezelfde afzet kom je op aarde ongeveer 45 cm hoog
const sprong = g => .45 * 9.81 / g;
const afst = m => m >= 3000 ? 'de ruimte in' : m >= 100 ? 'honderden meters' : m >= 10 ? nl(m) + ' m' : m >= 1 ? nl(m, 1) + ' m' : nl(m * 100) + ' cm';
const lucht = r => r === 0 ? 'geen lucht' : r < .1 ? 'bijna geen lucht' : r < 2 ? 'lucht zoals thuis' : r < 10 ? 'dikke lucht' : 'de druk van 900 m onder water';
function tegels(p) { const r = van(p)[2], [z, s] = Overleven.temp(p), g = p.g || 9.81; return `<div class="meet"><div><b>${graden(z)}</b><span>${z === s ? 'overal even warm' : `in de zon, ${graden(s)} in de schaduw`}</span></div><div><b>${afst(sprong(g))}</b><span>${sprong(g) >= 3000 ? 'spring je zonder stuurraketjes' : g < .3 ? 'zou je springen; stuurraketjes houden je bij de grond' : sprong(g) > .4 && sprong(g) < .5 ? 'zo hoog spring je, net als thuis' : 'zo hoog spring je hier, thuis 45 cm'}</span></div><div><b>${g < .005 ? 'bijna 0' : nl(100 * g / 9.81, g < .5 ? 1 : 0)}%</b><span>van je gewicht, ${lucht(r)}</span></div></div>`; }

// sta je achter een rots of in de schaduw van de lander?
function schaduw(s) { const [a, , c] = [s.zd.x, 0, s.zd.z], l = hypot(a, c) || 1, ux = a / l, uz = c / l, hel = s.zd.y / l; for (const [x, z, r] of [[0, 0, 2.1], ...s.blok]) { if (r < .75) continue; const dx = x - s.x, dz = z - s.z, langs = dx * ux + dz * uz; if (langs > -r * .4 && langs < r * 1.5 / max(.2, hel) && abs(dx * uz - dz * ux) < r) return true; } return false; }
function tik(s, dt, n) { const [z, d] = Overleven.leeft(s.p) || van(s.p); /* waar iets leeft geldt Soorten.temp, ook voor het allereerste getal linksboven */ if (n - (s.mt || 0) > 220) { s.mt = n; s.sch = s.tun || s.dn && !s.dn.uit && s.dn.h < -.3 ? true : schaduw(s); } let doel = s.tun ? onder(s.p, s.tun.E) : s.sch ? d : z; if (s.dn && !s.tun) doel = Dagnacht.temp(s, doel, d); if (s.decor?.heet) { const h = s.decor.heet(s.x, s.z); if (h) doel = max(doel, h); } s.temp = s.temp == null ? doel : s.temp + (doel - s.temp) * min(1, dt * 1.4); if (s.proef) val(s, dt); if (s.e?.t === 'zon' && !s.sch && s.temp > 300 && !s.zw && hypot(s.x, s.z) > 14) { s.zw = 1; s.meldw?.('Je pak gloeit.'); } if (s.e?.t === 'zon' && s.sch && s.zw === 1 && s.temp < 60) { s.zw = 2; s.meldw?.('Schaduw. Je pak koelt af. Blijf niet te lang: hier vriest het weer hard.'); } }

// ---- valproef: hamer en veer, met de echte zwaartekracht en luchtweerstand
function valtijd(g, r, vt0, h = 1.5) { const vt = r ? vt0 * sqrt(g / 9.81 * 1.2 / r) : Infinity; let y = h, v = 0, t = 0; while (y > 0 && t < 60) { v += (g - (r ? g * (v / vt) ** 2 : 0)) * .002; y -= v * .002; t += .002; } return t; }
const HAMER = 45, VEER = 1.1;
function proef(s, T, meld) { if (s.proef) return; const st = (k, o) => new T.MeshStandardMaterial({color: k, roughness: .5, ...o}), h = new T.Group(), v = new T.Group(); const st_ = new T.Mesh(new T.CylinderGeometry(.018, .02, .3, 10), st(0xb98a4a)), ko = new T.Mesh(new T.BoxGeometry(.15, .06, .06), st(0xaab0b4, {metalness: .9, roughness: .25})); ko.position.y = .15; h.add(st_, ko);
  const sh = new T.Shape(); sh.moveTo(0, -.16); sh.quadraticCurveTo(.06, 0, 0, .17); sh.quadraticCurveTo(-.06, 0, 0, -.16); v.add(new T.Mesh(new T.ShapeGeometry(sh), st(0xf6f2ea, {side: 2}))); v.rotation.z = 1.2; h.rotation.z = 1.5;
  for (const q of [h, v]) { q.scale.setScalar(2.3); q.rotation.y = s.yaw; /* de veer is plat: draai hem naar je toe */ q.traverse(o => { o.castShadow = true; }); s.S.add(q); }
  s.draai = s.yaw + Math.PI; const rx = Math.cos(s.yaw), rz = -Math.sin(s.yaw), vx = Math.sin(s.yaw) * -.5, vz = Math.cos(s.yaw) * -.5; const r = van(s.p)[2], g = s.p.g || 9.81;
  s.proef = {h, v, y: [1.5, 1.5], sn: [0, 0], t: 0, d: [0, 0], r, g, p: [[s.x + rx * .75 + vx, s.z + rz * .75 + vz], [s.x - rx * .75 + vx, s.z - rz * .75 + vz]], w: 1.1, meld}; }
function val(s, dt) { const q = s.proef; if (q.w > 0) q.w -= dt; else { q.t += dt; [HAMER, VEER].forEach((vt0, i) => { if (q.y[i] <= 0) return; const vt = q.r ? vt0 * sqrt(q.g / 9.81 * 1.2 / q.r) : Infinity; for (let k = 0; k < 4; k++) { q.sn[i] += (q.g - (q.r ? q.g * (q.sn[i] / vt) ** 2 : 0)) * dt / 4; q.y[i] -= q.sn[i] * dt / 4; } if (q.y[i] <= 0) { q.y[i] = 0; q.d[i] = q.t; } }); }
  [q.h, q.v].forEach((m, i) => { const [x, z] = q.p[i]; m.position.set(x + (i && q.r > .5 && q.y[i] > 0 ? Math.sin(q.t * 5) * .12 : 0), s.H(x, z) + q.y[i] + .05, z); if (i && q.r > .5 && q.y[i] > 0) m.rotation.z = 1.2 + Math.sin(q.t * 5) * .6; });
  if (!q.klaar && q.y[0] <= 0 && (q.y[1] <= 0 || q.t > 9)) { q.klaar = true; const a = valtijd(q.g, q.r, HAMER), b = valtijd(q.g, q.r, VEER), ta = valtijd(9.81, 1.2, HAMER), tb = valtijd(9.81, 1.2, VEER), se = x => nl(x, x < 10 ? 2 : 0) + ' s'; const uit = q.r === 0 ? 'Zonder lucht vallen ze precies even snel. Astronaut David Scott liet dat in 1971 op de maan zien.' : q.r < .1 ? 'De lucht is zo dun dat de veer bijna net zo snel valt als de hamer.' : q.r < 2 ? 'De lucht houdt de veer tegen, net als thuis.' : q.r < 10 ? 'Dikke lucht en weinig zwaartekracht: de veer dwarrelt, en zelfs jij zou hier kunnen vliegen.' : 'De lucht is zo dik dat de veer bijna blijft hangen. Zelfs de hamer wordt merkbaar afgeremd.';
    setTimeout(() => q.meld(`<table class="val"><tr><td></td><th>hier</th><th>thuis</th></tr><tr><th>Hamer</th><td>${se(a)}</td><td>${se(ta)}</td></tr><tr><th>Veer</th><td>${se(b)}</td><td>${se(tb)}</td></tr></table>${uit}`, {a, b, ta, tb, r: q.r, g: q.g}), 500); setTimeout(() => { s.S.remove(q.h, q.v); if (s.proef === q) s.proef = null; }, 9000); } }
return {M, onder, van, echt, tegels, tik, val, schaduw, proef, graden, sprong, valtijd};
})();
