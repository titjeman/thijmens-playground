// Versieringen: je koopt ze met krediet, zet ze zelf neer, draait, kleurt en verplaatst ze. Hier staan de gegevens en regels, de vormen in mooimodel.js.
// Opslag in Smid.s: mo (wat er staat: k soort, x, z, d achtste slag, c kleur), mb (wat in de berging ligt), tr (gekocht terrein)
const Mooi = (() => {
const {hypot, round, min, max} = Math, S = () => Smid.s;
// p = prijs, lv = vanaf niveau, r = hoeveel ruimte het inneemt, s = soort, g = 1: beweegt
const L = {
  pad_tegel: {p: 20, lv: 2, r: .5, s: 'pad'}, pad_metaal: {p: 35, lv: 9, r: .5, s: 'pad'}, pad_licht: {p: 45, lv: 6, r: .5, s: 'pad'},
  lantaarn: {p: 40, lv: 2, r: .5, s: 'licht'}, slinger: {p: 60, lv: 3, r: 1.4, s: 'licht'}, bollamp: {p: 90, lv: 5, r: .6, s: 'licht'}, warmtelamp: {p: 160, lv: 7, r: .8, s: 'licht'}, lichtboog: {p: 380, lv: 11, r: 1.3, s: 'licht'}, discobol: {p: 900, lv: 17, r: .8, s: 'licht', g: 1},
  plantenbak: {p: 50, lv: 2, r: .6, s: 'groen'}, struik: {p: 65, lv: 3, r: .7, s: 'groen'}, cactus: {p: 75, lv: 4, r: .7, s: 'groen'}, bloemen: {p: 110, lv: 6, r: .9, s: 'groen'}, boom: {p: 250, lv: 8, r: 1.4, s: 'groen'}, palm: {p: 320, lv: 12, r: 1.4, s: 'groen'}, bonsai: {p: 480, lv: 15, r: 1, s: 'groen'}, bloemboog: {p: 650, lv: 18, r: 1.4, s: 'groen'},
  bank: {p: 120, lv: 4, r: 1, s: 'zit'}, parasol: {p: 150, lv: 5, r: 1.1, s: 'zit'}, picknick: {p: 180, lv: 7, r: 1.2, s: 'zit'}, hangmat: {p: 240, lv: 10, r: 1.4, s: 'zit'},
  doel: {p: 200, lv: 6, r: 1.3, s: 'speel'}, schommel: {p: 280, lv: 8, r: 1.4, s: 'speel'}, glijbaan: {p: 340, lv: 9, r: 1.5, s: 'speel'}, trampoline: {p: 450, lv: 12, r: 1.4, s: 'speel'}, schaak: {p: 520, lv: 16, r: 1.5, s: 'speel'}, veld: {p: 700, lv: 13, r: 3, s: 'speel'},
  vlag: {p: 25, lv: 2, r: .4, s: 'kunst'}, hek: {p: 30, lv: 4, r: .6, s: 'kunst'}, wegwijzer: {p: 45, lv: 3, r: .5, s: 'kunst'}, kabouter: {p: 95, lv: 5, r: .5, s: 'kunst'}, kei: {p: 120, lv: 5, r: .9, s: 'kunst'}, ballonnen: {p: 130, lv: 8, r: .6, s: 'kunst'}, pop: {p: 140, lv: 7, r: .8, s: 'kunst'}, afdruk: {p: 300, lv: 10, r: 1, s: 'kunst'}, klok: {p: 360, lv: 11, r: .7, s: 'kunst'}, modelraket: {p: 420, lv: 10, r: .8, s: 'kunst'}, totem: {p: 560, lv: 15, r: .7, s: 'kunst'}, standbeeld: {p: 800, lv: 14, r: 1.1, s: 'kunst'}, poort: {p: 1000, lv: 19, r: 1.8, s: 'kunst'}, globe: {p: 1200, lv: 18, r: 1.3, s: 'kunst', g: 1},
  vijver: {p: 600, lv: 14, r: 1.6, s: 'groot'}, aquarium: {p: 1100, lv: 20, r: 1.3, s: 'groot'}, lavalamp: {p: 1400, lv: 21, r: 1, s: 'groot'}, fontein: {p: 1500, lv: 22, r: 1.8, s: 'groot'}, zonnestelsel: {p: 1800, lv: 23, r: 2, s: 'groot', g: 1}, vuurtoren: {p: 2200, lv: 24, r: 1.5, s: 'groot', g: 1}, uitkijk: {p: 2400, lv: 25, r: 1.8, s: 'groot'}, ijspaleis: {p: 2600, lv: 26, r: 2.2, s: 'groot'}, draaimolen: {p: 3000, lv: 27, r: 2.2, s: 'groot', g: 1}, trein: {p: 3600, lv: 28, r: 2.6, s: 'groot', g: 1}, reuzenrad: {p: 4500, lv: 29, r: 2.6, s: 'groot', g: 1}, goudraket: {p: 5000, lv: 30, r: 1.5, s: 'groot'}};
// 'hemel' (hemelbasis.js) is nergens te koop: die krijg je door zelf naar de echte hemel te kijken (kijk: 1)
Object.assign(L, {zeslamp: {p: 0, lv: 1, r: .8, s: 'hemel', kijk: 1}, stormglas: {p: 0, lv: 1, r: .9, s: 'hemel', kijk: 1}, kristaltuin: {p: 0, lv: 1, r: 1.1, s: 'hemel', kijk: 1}, kernster: {p: 0, lv: 1, r: 1, s: 'hemel', kijk: 1}, zingbloem: {p: 0, lv: 1, r: .6, s: 'hemel', kijk: 1}, ballenbak: {p: 0, lv: 1, r: 1.6, s: 'hemel', kijk: 1}}); // zingbloem en ballenbak: van de blije werelden (gaven.js). De andere vier zijn // gemaakt van wat je diep in de gasreuzen vond (reuzen.js)
const SOORT = ['groen', 'licht', 'zit', 'pad', 'speel', 'kunst', 'groot', 'hemel'];
// kleuren die je kunt kiezen. 0 is hoe het gemaakt is
const KLEUR = [0, 0xe8693f, 0xf2b84a, 0x7cbf63, 0x4fb8b0, 0x5a8fe0, 0x9a78e0, 0xe889a8, 0xf3eee2, 0x4a4540];
// stukken terrein die je erbij koopt. Het midden is altijd van jou
const MIDDEN = [-13, 13, -32, 24], TERREIN = {oost: {lv: 6, p: 200, v: [13, 26, -5, 24]}, west: {lv: 10, p: 600, v: [-26, -13, -5, 24]}, noordoost: {lv: 15, p: 1500, v: [13, 26, -32, -5]}, noordwest: {lv: 20, p: 3200, v: [-26, -13, -32, -5]}};
const MAX = 220, in_ = (v, x, z, m = 0) => x >= v[0] + m && x <= v[1] - m && z >= v[2] + m && z <= v[3] - m;
const staat = () => Array.isArray(S().mo) ? S().mo : (S().mo = []), berging = () => S().mb && typeof S().mb === 'object' ? S().mb : (S().mb = {}), stuk = k => !!S().tr?.[k];
const open = (x, z) => in_(MIDDEN, x, z) || Object.keys(TERREIN).some(k => stuk(k) && in_(TERREIN[k].v, x, z));
// blok = lijst [x, z, r] van gebouwen, komt uit de wereld van de basis
let blok = () => []; const gebruik = f => { blok = f; };
function past(k, x, z, zelf) {
  const r = L[k].r, pad = L[k].s === 'pad'; if (!open(x, z)) return false; for (const [a, c, q] of blok()) if (hypot(a - x, c - z) < q + (pad ? .2 : r * .8)) return false;
  for (const o of staat()) { if (o === zelf) continue; const p2 = L[o.k]?.s === 'pad', d = hypot(o.x - x, o.z - z); if (pad && p2 ? d < .9 : pad || p2 ? d < max(r, L[o.k].r) * .9 : d < (r + L[o.k].r) * .9) return false; } return true;
}
const heeft = k => staat().some(o => o.k === k) || (berging()[k] || 0) > 0, prijs = k => berging()[k] > 0 ? 0 : L[k].p, vrij = k => Niveau.vrij(L[k]);
const kanKopen = k => (!L[k].kijk || berging()[k] > 0) && vrij(k) && staat().length < MAX && Productie.heb('kr') >= prijs(k);
function zet(k, x, z, d = 0, c = 0) { if (!kanKopen(k) || !past(k, x, z)) return null; const p = prijs(k); if (p) { Productie.geef('kr', -p); if (!(S().mk ??= {})[k]) S().mk[k] = 1; } else berging()[k]--; const o = {k, x: round(x * 2) / 2, z: round(z * 2) / 2, d, c}; staat().push(o); Smid.bewaar(); return o; }
function verplaats(o, x, z) { if (!past(o.k, x, z, o)) return false; o.x = round(x * 2) / 2; o.z = round(z * 2) / 2; Smid.bewaar(); return true; }
function berg(o) { const i = staat().indexOf(o); if (i < 0) return; staat().splice(i, 1); berging()[o.k] = (berging()[o.k] || 0) + 1; Smid.bewaar(); }
function koopTerrein(k) { const q = TERREIN[k]; if (!q || stuk(k) || !Niveau.vrij(q) || Productie.heb('kr') < q.p) return false; Productie.geef('kr', -q.p); (S().tr ??= {})[k] = 1; Smid.bewaar(); return true; }
const teKoop = () => Object.keys(TERREIN).filter(k => !stuk(k) && Niveau.vrij(TERREIN[k]));
// een vrije plek zoeken, het liefst dicht bij waar je kijkt
function plek(k, x0 = 0, z0 = 6, goed) { for (let r = 0; r < 26; r += .5) for (let i = 0; i < max(1, r * 6); i++) { const a = i / max(1, r * 6) * 6.283 + 1.2, x = round((x0 + Math.cos(a) * r) * 2) / 2, z = round((z0 + Math.sin(a) * r) * 2) / 2; if (past(k, x, z) && (!goed || goed(x, z))) return [x, z]; } return null; }
// oude opslag: vijf versieringen op een vaste plek. Ze staan er nog, en vanaf nu kun je ze verplaatsen
function oud() { const de = S().de; if (!de) return; const P = {kei: [-3.5, 13.5, 0], boom: [3.5, 14, 0], bank: [11.5, 1.5, 6], veld: [-4, -30, 0], slinger: [3.5, 5, 0]}; for (const k in P) if (de[k]) { (S().mk ??= {})[k] = 1; const p = past(k, P[k][0], P[k][1]) ? P[k] : plek(k); if (p) staat().push({k, x: p[0], z: p[1], d: p[2] || 0, c: 0}); else berging()[k] = 1; } delete S().de; }
return {L, SOORT, KLEUR, MIDDEN, TERREIN, MAX, staat, berging, stuk, open, gebruik, past, heeft, prijs, vrij, kanKopen, zet, verplaats, berg, koopTerrein, teKoop, plek, oud};
})();
