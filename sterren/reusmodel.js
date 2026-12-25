// Modellen voor Wolkenvaart: je zweeftoestel, het moederschip, de oogstballon en het reusachtige dier. Alles eigen ontwerp, in de stijl van de lander.
const ReusModel = (() => {
const {sin, cos, PI, abs, max, min, sqrt} = Math, WIT = [.42, .06, 0], STAAL = [.34, .7, 0], DOF = [.7, .12, 0], FOLIE = [.3, .82, -.55];
const W = 0xf0efe9, GR = 0x8f969b, DO = 0x2f353b, OR = 0xe2582c, GOUD = 0xd9a23c;
const cil = (T, a, b, h, n = 12, o) => new T.CylinderGeometry(a, b, h, n, 1, !!o), doos = (T, x, y, z) => new T.BoxGeometry(x, y, z);
// een vleugel als opgebouwde plaat: L = [spanwijdte, voorrand z, achterrand z, hoogte, dikte]. k = 1 rechts, -1 links
function vleugel(T, L, k) { const P = [], I = [], n = L.length; for (const [x, v, a, y, d] of L) P.push(x * k, y, v, x * k, y + d, v * .55 + a * .45, x * k, y + d * .5, a, x * k, y - d * .45, v * .5 + a * .5); for (let i = 0; i < n - 1; i++) for (let j = 0; j < 4; j++) { const p = i * 4 + j, q = i * 4 + (j + 1) % 4, r = p + 4, t = q + 4; k > 0 ? I.push(p, q, r, q, t, r) : I.push(p, r, q, q, r, t); } const e = (n - 1) * 4; k > 0 ? I.push(e, e + 1, e + 2, e, e + 2, e + 3) : I.push(e, e + 2, e + 1, e, e + 3, e + 2); let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g = g.toNonIndexed(); g.computeVertexNormals(); return g; }

// ---- je toestel: een korte romp met een koepel van glas, een lange geknikte vleugel, een V-staart en twee gastanks in goudfolie. Neus naar +z
// D = onderdelen: romp 0 t/m 4, vleugel, magneet en schild 0 t/m 2, kern 0 of 1. Alles wat je koopt zie je terug
function toestel(T, D = {}) {
  const {romp = 0, vleugel: vg = 0, magneet: mg = 0, schild: sc = 0, kern = 0} = D, g = new T.Group(), s = Bundel.stapel(T), li = Bundel.stapel(T), lo = (L, n = 20) => Bundel.loft(T, L, n).rotateX(PI / 2); // loft staat rechtop: draai hem met de neus naar voren
  // romp
  s.bij(lo([[-3.1, .1, .1, 0, 2], [-3, .26, .24, 0, 2], [-2, .46, .42, 0, 2.2], [-.6, .68, .6, 0, 2.4], [.7, .7, .6, 0, 2.4], [1.9, .52, .44, 0, 2.2], [2.7, .28, .22, 0, 2], [2.98, .06, .05, 0, 2]], 22), (x, y, z, q) => { q.set(z > 2.25 ? OR : W); const n = abs(((z * 1.4) % 1 + 1) % 1 - .5) > .47 ? .78 : 1; q.multiplyScalar(n * (y < -.18 ? .72 : 1)); }, WIT);
  s.bij(lo([[-1.42, .628, .555, 0, 2.4], [-1.4, .65, .58, 0, 2.4], [-1.05, .69, .615, 0, 2.4], [-1.03, .66, .585, 0, 2.4]], 22), OR, WIT);
  // glazen koepel met warm licht erin
  { const k = new T.SphereGeometry(.44, 18, 9, 0, 2 * PI, 0, PI / 2).scale(1, 1.05, 2.05); s.bij(k, (x, y, z, q) => q.set(0x1b2b3a).lerp(new T.Color(0x6fa3c4), max(0, y - .5) * 1.2), [.08, .3, 0], {p: [0, .34, .95]}); s.bij(new T.TorusGeometry(.45, .04, 6, 26).rotateX(PI / 2).scale(1, 1, 2.03), GR, STAAL, {p: [0, .36, .95]}); s.bij(new T.TorusGeometry(.45, .022, 5, 18, PI).scale(1, 1.05, 1), W, WIT, {p: [0, .35, .9]}); li.bij(new T.CircleGeometry(.13, 12), 0xffd79a, WIT, {p: [0, .5, .02], r: [0, PI, 0]}); }
  // vleugels: geknikt, met een oranje punt en een donkere bovenkant van zonnecellen
  const ex = vg * 1.25, tip = 6.1 + ex, V = [[.45, .95 + vg * .15, -1.15, -.05, .2], [1.7, .62 + vg * .1, -1.05, .22, .16], [3.6 + ex * .5, .02, -1.12 - vg * .08, .34, .1], [5.6 + ex, -.78, -1.36 - vg * .12, .3 + vg * .1, .06], [tip, -1.06, -1.42 - vg * .14, .42 + vg * .1, .04]]; g.punt = tip;
  for (const k of [-1, 1]) { s.bij(vleugel(T, V, k), (x, y, z, q) => { const a = abs(x); q.set(a > 5.2 + ex ? OR : W); if (y < .1 && a < 5) q.multiplyScalar(.86); }, WIT);
    for (let i = 0; i < 5; i++) { const x = 1.95 + i * .56, y = .325 + i * .018, z = -.32 - i * .13; s.bij(doos(T, .5, .02, .78 - i * .05), i % 2 ? 0x1d3574 : 0x182c62, [.2, .5, 0], {p: [x * k, y + .02, z - .12], r: [0, 0, k * .05]}); }
    s.bij(doos(T, 1.5, .03, .16), GR, DOF, {p: [k * 4.35, .345, -1.2], r: [0, k * .12, 0]});
    // staartvinnen
    s.bij(vleugel(T, [[0, .5, -.55, 0, .1], [1.15, -.25, -.72, 0, .05]], k), (x, y, z, q) => q.set(abs(x) > .85 ? OR : W), WIT, {p: [k * .22, .16, -2.5], r: [0, 0, k * .72]});
    // gastank onder de vleugelwortel, met inlaat
    s.bij(new T.CapsuleGeometry(.27, 1.35, 6, 14).rotateX(PI / 2), (x, y, z, q) => q.set(GOUD).multiplyScalar(.8 + .2 * sin(z * 11 + x * 5)), FOLIE, {p: [k * 1.02, -.3, -.2]}); for (const z of [-.7, .3]) s.bij(new T.TorusGeometry(.285, .025, 5, 16), DO, DOF, {p: [k * 1.02, -.3, z]}); s.bij(cil(T, .16, .23, .34, 14, 1).rotateX(PI / 2), GR, STAAL, {p: [k * 1.02, -.3, .92]}); s.bij(new T.CircleGeometry(.17, 14), DO, DOF, {p: [k * 1.02, -.3, .86]});
    li.bij(new T.SphereGeometry(.075, 8, 6), k > 0 ? 0xff6a5a : 0x6fffc0, WIT, {p: [k * (tip + .02), .42 + vg * .1, -1.22]}); }
  // vleugels: opstaande punten en een klein extra vleugeltje bij de neus
  if (vg) for (const k of [-1, 1]) { s.bij(vleugel(T, [[0, .42, -.5, 0, .07], [.55 + vg * .3, -.12, -.6, 0, .04]], k), (x, y, z, q) => q.set(abs(x) > .5 ? OR : W), WIT, {p: [k * tip, .42 + vg * .1, -1.1], r: [0, 0, k * 1.25]}); if (vg > 1) s.bij(vleugel(T, [[.2, .4, -.3, 0, .08], [1.7, -.15, -.45, .06, .04]], k), (x, y, z, q) => q.set(abs(x) > 1.3 ? OR : W), WIT, {p: [k * .2, .02, 2.05]}); }
  // romp: stalen banden, en verderop platen op de flank en een kap over de neus
  for (let i = 0; i < min(4, romp); i++) { const z = [-1.9, .15, -.45, 1.75][i], f = [.5, .725, .715, .575][i]; s.bij(new T.TorusGeometry(f, .085, 6, 26).scale(1, .88, 1.9), i % 2 ? 0x5d6870 : 0x76828a, STAAL, {p: [0, 0, z]}); }
  if (romp > 1) for (const k of [-1, 1]) for (let i = 0; i < 3; i++) s.bij(doos(T, .1, .46, .78), i % 2 ? 0x7a868e : 0x68747c, STAAL, {p: [k * (.62 - abs(i - 1.2) * .07), .12, -1.25 + i * .85], r: [0, k * (.06 - i * .05), k * -.12]});
  if (romp > 2) s.bij(lo([[2.05, .5, .43, 0, 2], [2.1, .52, .45, 0, 2], [2.75, .32, .26, 0, 2], [3.12, .07, .06, 0, 2]], 18), 0x59646c, STAAL);
  if (romp > 3) for (const k of [-1, 1]) { s.bij(doos(T, 1.9, .07, .5), 0x59646c, STAAL, {p: [k * 1.75, .42, .28], r: [0, k * .17, k * -.14]}); s.bij(doos(T, .12, .1, 3.4), GOUD, FOLIE, {p: [k * .5, .42, -.9]}); }
  // magneet: koperen spoelen om de tanks, en bij de tweede een grote ring onder de neus
  if (mg) for (const k of [-1, 1]) for (let i = 0; i < 3 + mg * 2; i++) s.bij(new T.TorusGeometry(.33, .05, 6, 18), 0xd0602a, FOLIE, {p: [k * 1.02, -.3, -.75 + i * (.34 - mg * .04)]});
  if (mg > 1) { s.bij(new T.TorusGeometry(.52, .1, 8, 24, PI * 1.5), 0xe2402c, WIT, {p: [0, -.62, 1.5], r: [0, 0, -PI * .25 + PI]}); for (const k of [-1, 1]) li.bij(new T.SphereGeometry(.1, 8, 6), 0xffd27a, WIT, {p: [k * .37, -.24, 1.5]}); }
  // schild: blauwe staven die gloeien
  if (sc) for (const k of [-1, 1]) for (let i = 0; i < sc; i++) { li.bij(new T.CapsuleGeometry(.055, 1.1, 4, 8).rotateX(PI / 2), 0x6fc0ff, WIT, {p: [k * (.3 + i * 2.2), .74 - i * .16, -1.45 + i * .75]}); s.bij(doos(T, .1, .22, .14), DO, DOF, {p: [k * (.3 + i * 2.2), .6 - i * .16, -1.45 + i * .75]}); }
  if (kern) { li.bij(new T.TorusGeometry(.42, .06, 6, 22), 0xb48aff, WIT, {p: [0, 0, -3.1]}); li.bij(new T.OctahedronGeometry(.17), 0xd8b8ff, WIT, {p: [0, .8, -2.1]}); }
  // motor
  s.bij(cil(T, .34, .25, .5, 18, 1).rotateX(-PI / 2), 0x5a5f63, STAAL, {p: [0, 0, -3.15]}); s.bij(new T.TorusGeometry(.335, .035, 6, 20), DO, DOF, {p: [0, 0, -3.4]}); s.bij(new T.CircleGeometry(.24, 16).rotateY(PI), DO, DOF, {p: [0, 0, -3.02]});
  s.bij(cil(T, .012, .02, .7, 5), DO, DOF, {p: [0, .72, -1.1], r: [-.4, 0, 0]}); g.add(s.klaar(2), li.lamp()); g.children[0].castShadow = false;
  // vlam: twee kegels, de kleur en lengte regelt de wereld
  const vl = new T.Mesh(new T.ConeGeometry(.24, 2.2, 12, 1, true).translate(0, 1.1, 0).rotateX(-PI / 2), new T.MeshBasicMaterial({color: kern ? 0xb48aff : 0x9fe4ff, transparent: true, opacity: .75, blending: T.AdditiveBlending, depthWrite: false, fog: false})); vl.position.z = -3.35; g.add(vl); g.vlam = vl; return g;
}

// ---- het moederschip: een lange romp met een ring van gastanks, zonnepanelen en een open dok eronder dat warm verlicht is
function moeder(T) {
  const g = new T.Group(), s = Bundel.stapel(T), li = Bundel.stapel(T), lo = (L, n = 24) => Bundel.loft(T, L, n).rotateX(PI / 2);
  s.bij(lo([[-26, 2, 2, 0, 2], [-25.6, 3.4, 3.2, 0, 2.4], [-14, 4.4, 4, 0, 3], [4, 4.6, 4.2, 0, 3], [17, 4, 3.6, 0, 2.8], [25, 2.4, 2, 0, 2.4], [28, .5, .4, 0, 2]], 28), (x, y, z, q) => { q.set(z > 21.5 ? OR : W); const n = abs(((z * .31) % 1 + 1) % 1 - .5) > .475 || abs(((Math.atan2(y, x) / PI * 6) % 1 + 1) % 1 - .5) > .47 ? .76 : 1; q.multiplyScalar(n * (y < -1.5 ? .7 : 1)); }, WIT);
  s.bij(lo([[-1, 4.72, 4.32, 0, 3], [-.9, 4.86, 4.46, 0, 3], [1.1, 4.86, 4.46, 0, 3], [1.2, 4.7, 4.3, 0, 3]], 28), OR, WIT);
  for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6, x = cos(a) * 6.3, y = sin(a) * 5.8; if (sin(a) < -.8) continue; s.bij(new T.CapsuleGeometry(1.7, 8, 6, 16).rotateX(PI / 2), (x, y, z, q) => q.set(GOUD).multiplyScalar(.8 + .2 * sin(z * 2.3 + y)), FOLIE, {p: [x, y, -15]}); s.bij(new T.TorusGeometry(1.75, .12, 5, 20), DO, DOF, {p: [x, y, -18]}); s.bij(new T.TorusGeometry(1.75, .12, 5, 20), DO, DOF, {p: [x, y, -12]}); }
  // zonnepanelen
  for (const k of [-1, 1]) { s.bij(cil(T, .22, .22, 9, 8).rotateZ(PI / 2), GR, STAAL, {p: [k * 8.4, 1, 6]}); for (let i = 0; i < 4; i++) { s.bij(doos(T, 5.4, .14, 7.4), i % 2 ? 0x1d3574 : 0x182c62, [.2, .5, 0], {p: [k * (12.8 + i * 5.7), 1, 6]}); s.bij(doos(T, 5.6, .1, .18), 0xc9ccca, STAAL, {p: [k * (12.8 + i * 5.7), 1.06, 6]}); } }
  // dok: poten met lichtlijnen die naar beneden wijzen
  s.bij(doos(T, 7, .7, 15), GR, DOF, {p: [0, -5.1, 0]}); s.bij(doos(T, 6.2, .1, 14), DO, DOF, {p: [0, -5.5, 0]}); for (const k of [-1, 1]) { li.bij(doos(T, .3, .14, 13.4), 0xffc476, WIT, {p: [k * 2.7, -5.56, 0]}); for (const z of [-6.4, 6.4]) { s.bij(cil(T, .2, .14, 5.6, 8), W, WIT, {p: [k * 3.4, -8, z], r: [0, 0, k * .16]}); li.bij(new T.SphereGeometry(.32, 10, 8), 0xffd08a, WIT, {p: [k * 3.85, -10.9, z]}); } }
  // ramen langs de flank en motoren
  for (const k of [-1, 1]) for (let i = 0; i < 9; i++) { if (i === 4) continue; li.bij(new T.CircleGeometry(.36, 12), 0xffdf9c, WIT, {p: [k * 4.62, .9, 1.5 + (i - 4) * 1.8 + 6], r: [0, k * PI / 2, 0]}); }
  for (const [x, y] of [[-1.6, 1.2], [1.6, 1.2], [0, -1.5]]) { s.bij(cil(T, 1.25, .8, 2, 16, 1).rotateX(-PI / 2), 0x5a5f63, STAAL, {p: [x, y, -27]}); li.bij(new T.CircleGeometry(.9, 16).rotateY(PI), 0x8fdcff, WIT, {p: [x, y, -26.9]}); }
  s.bij(cil(T, .08, .14, 7, 6), GR, STAAL, {p: [0, 7, 9]}); li.bij(new T.SphereGeometry(.3, 8, 6), 0xff5a3a, WIT, {p: [0, 10.6, 9]}); g.add(s.klaar(2), li.lamp()); g.children[0].castShadow = false; return g;
}

// ---- de oogstballon: een grote peer van stof met een mandje vol tanks
function ballon(T) {
  const g = new T.Group(), s = Bundel.stapel(T), li = Bundel.stapel(T); s.bij(Bundel.loft(T, [[2.2, .5, .5, 0, 2], [4, 2.4, 2.4, 0, 2], [7, 5.1, 5.1, 0, 2], [10, 6.4, 6.4, 0, 2], [13, 5.9, 5.9, 0, 2], [15.4, 3.6, 3.6, 0, 2], [16.4, .6, .6, 0, 2]], 24), (x, y, z, q) => { const b = Math.floor((Math.atan2(z, x) / PI + 1) * 6) % 2; q.set(b ? OR : W).multiplyScalar(.72 + .28 * min(1, y / 13)); }, [.75, 0, .5]);
  for (let i = 0; i < 6; i++) { const a = i * PI / 3, p = [cos(a) * 2, 3.4, sin(a) * 2], q = [cos(a) * .9, -.4, sin(a) * .9], A = new T.Vector3(...p), D = new T.Vector3(...q).sub(A), l = D.length(), m = new T.Matrix4().compose(A.addScaledVector(D, .5), new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), D.normalize()), new T.Vector3(1, 1, 1)); s.bij(cil(T, .04, .04, l, 5), DO, DOF, m); s.bij(new T.CapsuleGeometry(.42, 1.2, 4, 10), GOUD, FOLIE, {p: [cos(a) * .95, -1.4, sin(a) * .95]}); }
  s.bij(cil(T, 1.5, 1.5, .25, 16), GR, STAAL, {p: [0, -.5, 0]}); s.bij(cil(T, 1.5, 1.5, .25, 16), GR, STAAL, {p: [0, -2.4, 0]}); li.bij(new T.SphereGeometry(.42, 10, 8), 0xffc46a, WIT, {p: [0, -3, 0]}); g.add(s.klaar(2), li.lamp()); g.children[0].castShadow = false; return g;
}

// ---- het dier. Een lijf van 430 meter met brede vleugels van huid, ribben van licht en een rij slepende draden. Verzonnen.
// Eén ontwerp: per reus een andere kleur, vleugelbreedte en andere lichtjes. De beweging zit in de punten (reuswereld.js)
const DIER = {Jupiter: {a: 0x2a1410, b: 0xb06a42, l: 0xffb060, br: 1, st: 7}, Saturn: {a: 0x2b2010, b: 0xc9a25e, l: 0xffe6a0, br: 1.25, st: 5}, Uranus: {a: 0x062a2e, b: 0x4fa6a4, l: 0xa8fff0, br: .8, st: 10}, Neptune: {a: 0x040c28, b: 0x2f58b0, l: 0x7ab8ff, br: 1.1, st: 8}};
function dier(T, b) {
  const D = DIER[b], P = [], C = [], G = [], I = [], a = new T.Color(D.a), c = new T.Color(D.b), l = new T.Color(D.l), k = new T.Color, NL = 74, NB = 26, L = 430, glad = (e0, e1, x) => { x = max(0, min(1, (x - e0) / (e1 - e0))); return x * x * (3 - 2 * x); };
  // u: 0 = staart, 1 = kop. Het lijf is een druppel, de vleugels lopen er vloeiend in over
  const lijf = u => 24 * sqrt(max(0, glad(-.02, .55, u) * (1 - glad(.8, 1.0, u) ** 2 * .96))) * (.5 + .5 * glad(0, .35, u)) + .6, vl = u => D.br * (118 * glad(.3, .62, u) * (1 - glad(.62, .9, u)) + 26 * glad(.02, .1, u) * (1 - glad(.1, .2, u)));
  for (const kant of [1, -1]) { const z0 = P.length / 3; for (let i = 0; i <= NL; i++) { const u = i / NL, r = lijf(u), w = vl(u); for (let j = 0; j <= NB; j++) { const v = j / NB * 2 - 1, av = abs(v), t = v * PI / 2, x = sin(t) * r + Math.sign(v) * w * glad(.42, 1, av) , y = kant * cos(t) * r * (kant > 0 ? .72 : .6) * (1 - glad(.55, 1, av) * .7) + (av > .42 ? 6 * glad(.42, 1, av) * (w / 118) : 0), z = (u - .5) * L - glad(.5, 1, av) * w * .52; P.push(x, y, z);
    const rib = abs(((u * 34) % 1) - .5) < .13 && kant < 0 && av < .4 ? 1 : 0, stip = kant > 0 && abs(((u * 22) % 1) - .5) < .16 && abs(av - .3 - .1 * sin(u * 21)) < .045 && u > .12 && u < .9 ? 1 : 0, rand = av > .93 && w > 8 ? .55 : 0, oog = kant > 0 && u > .925 && u < .955 && abs(av - .62) < .1 ? 1.6 : 0; k.copy(a).lerp(c, kant < 0 ? .75 * (1 - av) + .1 : .16 + .4 * av * (.5 + .5 * sin(u * D.st * 6 + av * 5))); C.push(k.r, k.g, k.b); G.push(max(rib * .8, stip, rand, oog)); } }
    for (let i = 0; i < NL; i++) for (let j = 0; j < NB; j++) { const p = z0 + i * (NB + 1) + j, q = p + NB + 1; kant > 0 ? I.push(p, q, p + 1, q, q + 1, p + 1) : I.push(p, p + 1, q, q, p + 1, q + 1); } }
  // slepende draden onder de buik
  for (let d = 0; d < 9; d++) { const x = (d - 4) * 4.4, z = 40 - abs(d - 4) * 12, n = 16, z0 = P.length / 3; for (let i = 0; i <= n; i++) { const f = i / n, br = 1.1 * (1 - f) + .25; for (const q of [-1, 1]) { P.push(x + q * br, -13 - 46 * sin(f * 1.5) * (1 - .1 * abs(d - 4)), z - f * 150); C.push(a.r, a.g, a.b); G.push(i % 4 === 3 ? .9 : .06); } if (i < n) { const p = z0 + i * 2; I.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); } } }
  // twee grote, rustige ogen op zijn kop, met een lichte ring en een donkere pupil, en een plooi erboven
  for (const s of [-1, 1]) for (const [r, plooi] of [[5.6, 0], [6.5, 1]]) { const z0 = P.length / 3, na = 14, nb = plooi ? 4 : 8, m = new T.Vector3(s * 15.5, 9.5, 171), v = new T.Vector3(s * .86, .36, .36).normalize(), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), plooi ? v.clone().add(new T.Vector3(0, .95, -.2)).normalize() : v), w = new T.Vector3; for (let i = 0; i <= nb; i++) for (let j = 0; j <= na; j++) { const h = i / nb * PI * (plooi ? .42 : .6), f = j / na * 2 * PI; w.set(sin(h) * cos(f), sin(h) * sin(f), cos(h)).multiplyScalar(r).applyQuaternion(q).add(m); P.push(w.x, w.y, w.z); if (plooi) { k.copy(c).multiplyScalar(.8); C.push(k.r, k.g, k.b); G.push(0); } else { C.push(.01, .008, .012); G.push(h > .5 && h < 1.02 ? 1.5 : h >= 1.02 && h < 1.3 ? .35 : 0); } } for (let i = 0; i < nb; i++) for (let j = 0; j < na; j++) { const p = z0 + i * (na + 1) + j, q = p + na + 1; I.push(p, q, p + 1, q, q + 1, p + 1); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('gl', new T.Float32BufferAttribute(G, 1)); g.setIndex(I); g.computeVertexNormals(); return {g, l};
}
return {toestel, moeder, ballon, dier, DIER};
})();
