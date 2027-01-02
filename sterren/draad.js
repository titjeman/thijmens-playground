// Draad: wat er te vinden is op een tocht over Mars. Vier plekken per landing, elke keer andere en ergens anders (marsland.js). In een ervan ligt een verdwenen missie, in de andere ligt iets goeds.
// Geen opdrachtjes: je gaat erheen, je pakt het, en dan gaat het mis. Vallende rotsen, inslagen, een stofstorm of een jager, en daarna moet je nog terug naar je lander.
// Welke plek de goede is weet je niet. Dichtbij liggen brokstukken van de missie, en je hoort zijn radio. Na twee keer verkeerd of na een tijd zoeken gaat er een licht aan.
// s.dr = {l: de plekken {k, x, z, h, R, gev, buit, leeg}, doel: de goede plek, poort: de oude poort of null, weet: 1 als je weet waar het is, gv: het gevaar dat nu loopt, x, z: waar de pijl heen wijst}
const Draad = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, floor, random} = Math; let T = null;
Object.assign(BT.N, {td_draad: ['Ergens hier ligt een verdwenen missie', 'A lost mission lies somewhere here'], td_draadO: ['Vind de oude poort en haal eruit wat erin ligt', 'Find the ancient gate and fetch what lies inside'], tdk_draad: ['Vind de verdwenen missie', 'Find the lost mission'], tdk_draadO: ['Vind de oude poort', 'Find the ancient gate'],
  tu_draad: ['De verdwenen missie gevonden', 'Found the lost mission'], dr_rots: ['Rotsen! Ren weg!', 'Rocks! Run!'], dr_inslag: ['Inslagen! Blijf rennen!', 'Impacts! Keep running!'], dr_storm: ['Er komt een storm aan', 'A storm is coming'], dr_jager: ['Je hebt iets wakker gemaakt', 'You woke something up'], dr_spoor: ['Brokstukken. Hij is dichtbij', 'Debris. It is close'], dr_radio: ['Je vangt zijn radio op', 'You pick up its radio']});
const WERELD = {Mars: 1}, CY = 3.35, naar = (a, b, dt, tau) => a + (b - a) * (1 - Math.exp(-dt / tau)), zacht = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); };
const aan = p => !!WERELD[p.wereld] && !p.alarm, eerste = () => !Nest.heeft('Mars');
// u is dwars, v is vooruit
const plek = (p, u, v) => [p.x + u * p.c + v * p.q, p.z - u * p.q + v * p.c], met = p => Object.assign(p, {c: cos(p.h), q: sin(p.h)});
const raakt = (s, x, z, r = 0) => !!s.dr?.l.some(q => hypot(q.x - x, q.z - z) < q.R + r);
// zodra de landing begint, houden we de plaatsen vrij. Schuilen geeft ze terug en zet er de echte wanden neer
function voor(s, pl) {
  const m = s.vast?.ml; s.dr = null; if (!m?.plek || !aan(pl) || s.tocht === 'eerste' || s.tocht === 'blij') return;
  // een opening kijkt altijd ongeveer naar je lander, zodat je hem ziet als je aankomt
  const l = m.plek.map(([k, x, z, R, gev], i) => met({i, k, x, z, R, gev, h: atan2(-x, -z) + ((m.zaad >> i * 4 & 15) / 15 - .5) * (k === 'poort' || k === 'kloof' ? .7 : 1.6)})), doel = l[m.doel], poort = l.find(q => q.k === 'poort') || null;
  s.dr = {l, doel, poort, k: pl.wereld, nw: eerste(), weet: 0, los: 0, hou: l.map(q => [q.x, q.z, q.R, 1]), x: doel.x, z: doel.z}; s.blok.push(...s.dr.hou);
}
const vrijgeven = s => { const w = new Set(s.dr.hou); for (let i = s.blok.length - 1; i >= 0; i--) { const b = s.blok[i]; if (w.has(b) || !b[3] && raakt(s, b[0], b[1], b[2] * .5)) s.blok.splice(i, 1); } };
// achter in een kloof zit een holte: daar kun je je verstoppen
const hollen = s => s.dr.l.filter(p => p.k === 'kloof').map(p => { const [x, z] = plek(p, 0, -6.1); return met({x, z, h: p.h, L: 0, k: 'holte', vast: 1}); });

// ---------------------------------------------------------------- het gesteente: dezelfde blokken als de spleten (schuilen.js), dus geen tekenopdracht erbij
function stenen(s, zet, W, B, r) {
  const wand = (p, u0, v0, u1, v1, h, m = 1) => { const a = plek(p, u0, v0), b = plek(p, u1, v1); s.muren.push([...a, ...b, m, p.y + h]); }, paal = (p, u, v, r = .95) => { const [x, z] = plek(p, u, v), b = [x, z, r, 1]; b.jager = 1; s.blok.push(b); };
  const blok = (p, u, v, y, a, b, c, o = {}) => zet(W, p, u, v, y, a, b, c, {los: 1, vorm: 1 /* je botst op de steen zelf */, ry: (r() - .5) * .08 + (r() < .5 ? PI : 0), ...o}), puin = (p, u, v, m) => zet(B, p, u, v, -.3, m * (.8 + .4 * r()), m * (.7 + .5 * r()), m * (.8 + .4 * r()), {ry: r() * 6});
  for (const p of s.dr.l) ({poort, kloof, krater, zuilen, wrak: romp, kamp: tenten})[p.k](p);
  function poort(d) {
  // de rotswand met de poort: links en rechts een massief, een latei erboven, daarachter het dak en de rug van de kamer
  for (const k of [-1, 1]) { blok(d, k * 8.5, .1, -1.6, 4.4, k > 0 ? 15.6 : 14.2, 1.7, {li: .95}); blok(d, k * 14.6, -2.4, -1.6, 2.9, k > 0 ? 9.5 : 11.4, 3); blok(d, k * 9.4, -7.4, -1.6, 4.4, 13.4, 5.6, {li: .9}); blok(d, k * 11.8, 2, -1.2, 2.3, k > 0 ? 6.2 : 4.4, 1.6); blok(d, k * 7.4, 1.7, -1, 1.2, k > 0 ? 2.4 : 3.6, 1); for (let i = 0; i < 9; i++) puin(d, k * (5.6 + r() * 11), 2.2 + r() * 2.6, .4 + 1 * r()); }
  blok(d, .3, -.1, 7.2, 5.6, 7.7, 1.75); blok(d, 0, -7, 8, 6.4, 5.4, 5.8, {li: .9}); blok(d, 0, -13, -1.6, 7.6, 14.6, 2.4, {li: .9});
  for (const k of [-1, 1]) { wand(d, k * 4.2, -.1, k * 12.4, -.1, 14, .95); wand(d, k * 12, -.5, k * 16, -.5, 11, .9); { let h = .6; for (const v of [-1, .2, 1.5]) for (const w of [2, 2.7]) h = min(h, s.H(...plek(d, k * w, v)) - d.y); const u = .55 + Math.sqrt(max(3, 13.84 - (CY - .55 - h) ** 2)); /* de ring is onderaan smaller: precies waar jij erlangs loopt */ wand(d, k * u, -.55, k * u, 1.05, 9, .5); } wand(d, k * 3.6, -1.1, k * 5.2, -1.1, 9, .5); wand(d, k * 3.3, -1.45, k * 5.2, -1.45, 9, .5); wand(d, k * 3.1, 1.3, k * 5.3, 1.3, 9, .5); wand(d, k * 5.9, 1.8, k * 5.9, 2, 9, .65); wand(d, k * 15.2, -.5, k * 12.4, -4, 11, 1.1); wand(d, k * 12.4, -4, k * 12.4, -11.5, 11, 1.1); wand(d, k * 5.1, -2, k * 5.1, -10, 12, 1); wand(d, k * 7.2, -4, k * 7.2, -10.8, 12, 2.4); wand(d, k * 10.4, -2.6, k * 10.4, -10.8, 11, 1.8); /* massief: geen holle plek in de rots */ for (let i = 0; i < 7; i++) paal(d, k * (3 + i * 2), .1, 1.1); for (let i = 1; i < 5; i++) paal(d, k * (15.4 - i * .5), -i * 2.8, 1.6); } wand(d, -12.4, -11.6, 12.4, -11.6, 11, 1.1); wand(d, -6.4, -13.6, 6.4, -13.6, 11, 1.4); wand(d, -5, -10.4, 5, -10.4, 12, .8); for (let i = -4; i <= 4; i++) paal(d, i * 3, -13.4, 1.7);
  paal(d, 0, .2, 1.1); // de poort is te smal voor hem
  { const a = plek(d, -2.4, -.7), b = plek(d, 2.4, -.7); s.muren.push(d.slot = [...a, ...b, .75, d.y + 9]); }
  for (const k of [-1, 1]) for (const v of [-11, -6, -1]) s.land.vrij(...plek(d, k * 14.5, v), 3.6); /* geen losse kei tegen de rots aan */
  }
  // een kloof die doodloopt, met rotsen over de bovenrand: erin is makkelijk
  function kloof(p) {
    const l = 7.4, h = 7.6, n = 5, st = l * 2 / n; for (const k of [-1, 1]) { for (let i = 0; i < n; i++) { blok(p, k * (3.35 + .2 * r()), -l + (i + .5) * st, -1, 1.25, h * (.82 + .36 * r()), st * .58, {rz: k * .04 * r()}); if (r() < .8) blok(p, k * (4.9 + .4 * r()), -l + (i + .3 + .5 * r()) * st, -.8, 1, h * (.35 + .25 * r()), st * .5); puin(p, k * (5.6 + r()), (r() - .5) * 2 * l, .4 + .5 * r()); puin(p, k * 2.35, (r() - .5) * 1.8 * l, .22 + .2 * r()); } wand(p, k * 3.2, -l + .6, k * 3.2, l - .6, h - 1.4, .6); for (let v = -l + .4; v < l; v += 1.7) paal(p, k * 3.15, v); }
    for (const [u, v, a, c, y] of [[.2, -1.7, 3.4, 1.5, 5.4], [-.3, 2.6, 3.3, 1.1, 5.9]]) blok(p, u, v, y, a, 1.5, c, {rz: .06 * (r() - .5)}); blok(p, 0, -l - 1.3, -1, 3.6, 7, 1.3); wand(p, -3.2, -l - .9, 3.2, -l - .9, 6, .6); for (const u of [-2, 0, 2]) paal(p, u, -l - .9);
  }
  // een verse inslag: een kuil (marsland.js) met uitgeworpen brokken op de rand
  function krater(p) { for (let i = 0; i < 30; i++) { const a = i / 30 * 2 * PI + .15 * r(), d = 8.6 + 3.4 * r(); if (abs(sin((a - PI / 2) / 2)) < .22) continue; puin(p, cos(a) * d, sin(a) * d, .35 + 1.1 * r() * r()); } for (let i = 0; i < 9; i++) { const a = r() * 6.28; puin(p, cos(a) * (2 + 3 * r()), sin(a) * (2 + 3 * r()), .2 + .25 * r()); } }
  // een kring van hoge zuilen die de wind heeft laten staan
  function zuilen(p) { for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * 2 * PI, d = 6 + 1.1 * r(), u = cos(a) * d, v = sin(a) * d, b = 1 + .5 * r(), h = 5 + 6.5 * r(); blok(p, u, v, -.8, b, h, b * .95, {ry: r() * 6, rz: .09 * (r() - .5)}); blok(p, u, v, h - 1.5, b * 1.45, 1.5, b * 1.35, {ry: r() * 6}); paal(p, u, v, b); for (let j = 0; j < 3; j++) puin(p, u + (r() - .5) * 4, v + (r() - .5) * 4, .2 + .4 * r()); } }
  function romp(p) { for (const k of [-1, 1]) wand(p, k * 2.75, -4.6, k * 2.75, 4.4, 4, .3); wand(p, -2.5, -4.8, 2.5, -4.8, 4, .5); wand(p, -1.1, -6.2, 1.1, -6.2, 3, .85); /* de motoren */ wand(p, 3.4, -1.3, 5.3, -1.7, 2.4, 1.2); wand(p, -3.6, 1.65, -3.7, 1.65, 2, 1.15); /* de twee vleugels */ for (const k of [-1, 1]) for (let v = -4; v < 4.5; v += 2) paal(p, k * 2.9, v, .6); for (let i = 0; i < 8; i++) puin(p, (r() < .5 ? -1 : 1) * (3.9 + 2 * r()), (r() - .5) * 11, .2 + .45 * r()); s.blok.push([...plek(p, 6.2, -5.6), 1.5, 1]); }
  function tenten(p) { for (const [u, v, q] of KAMP) s.blok.push([...plek(p, u, v), q, 1]); }
}
const KAMP = [[-5, -3.4, 3.1], [5.4, -2.2, 2.5], [.6, -6.9, 1.7], [-5.6, 4.6, .9], [5.8, 4, .5]];

// ---------------------------------------------------------------- het oude ding zelf: donker ijzer met roest en een ronde deur van drie ringen
const roest = () => { const a = new T.Color(0x4a4340), b = new T.Color(0x9a4f2a), g = new T.Color(0x5f9486); return (x, y, z, k) => { const n = Rotsen.n3(x * 1.3, y * 1.3, z * 1.3), m = Rotsen.n3(x * 4 + 7, y * 2, z * 4); k.copy(a).lerp(b, max(0, min(1, (n - .42) * 3.2)) * (.5 + .5 * m)).lerp(g, m > .62 ? .6 : 0).multiplyScalar(.75 + .5 * m); }; };
// een ring met schuine randen, plat naar voren (z)
const ring = (r0, r1, d, n = 48) => new T.LatheGeometry([[r1, -d], [r1, d * .7], [r1 - .1, d], [r0 + .1, d], [r0, d * .7], [r0, -d]].map(q => new T.Vector2(...q)), n).toNonIndexed().rotateX(PI / 2);
function bouwDeur(g) {
  const k = roest(), D = [[2.93, 3.95, .42, 16], [1.78, 2.86, .5, 11], [0, 1.7, .6, 6]]; return D.map(([a, b, d, n]) => { const S = Bundel.stapel(T), m = (a + b) / 2; S.bij(ring(a, b, d, 44), k, [.62, .45, 0]);
    for (let i = 0; i < n; i++) { const h = (i + .5) / n * 2 * PI; S.bij(new T.BoxGeometry(a ? .34 : .22, (b - a) * (i % 3 ? .34 : .62), .16), k, [.5, .5, 0], {p: [sin(h) * m, cos(h) * m, d], r: [0, 0, -h]}); } const q = S.klaar(); q.castShadow = false; g.add(q); return q; });
}
function bouwLijst(g) {
  const k = roest(), S = Bundel.stapel(T); S.bij(ring(3.72, 5.05, 1.3, 40), k, [.7, .35, 0], {p: [0, CY, .25]}); S.bij(ring(4.9, 5.5, .9, 40), k, [.75, .3, 0], {p: [0, CY, .3]});
  for (let i = 0; i < 19; i++) { const h = i / 19 * 2 * PI; S.bij(new T.BoxGeometry(.52, .7, .5), k, [.6, .4, 0], {p: [sin(h) * 4.42, CY + cos(h) * 4.42, 1.5], r: [0, 0, -h]}); }
  // twee stijlen als halve stemvorken langs de poort, en platen in het zand ervoor
  for (const q of [-1, 1]) { S.bij(new T.CylinderGeometry(.34, .62, 12.4, 4), k, [.6, .45, 0], {p: [q * 5.9, 5, 1.9], r: [0, PI / 4, 0]}); S.bij(new T.BoxGeometry(1.5, 1.7, 1.4), k, [.7, .3, 0], {p: [q * 5.9, .2, 1.9]}); }
  for (const [u, v, a, c, h] of [[0, 3, 2.6, 1.1, .02], [.5, 5.6, 2, 1, -.06], [-.4, 8, 1.5, .9, .07]]) S.bij(new T.BoxGeometry(a * 2, .3, c * 2), k, [.85, .15, 0], {p: [u, .02, v], r: [.03, h * 3, h * .4]}); const m = S.klaar(); g.add(m); return m;
}
// de kamer: een gewelf dat licht vangt van de bol, zwart naar de randen. Geen lamp: het licht zit in de verf
function bouwKamer(s, d) {
  const P = [], C = [], ix = [], k = new T.Color, a = new T.Color(0x6a2c18), t = new T.Color(Signaal.KLEUR), n = 14, R = 4.3, zet = (x, y, z, f) => { const l = hypot(x, y - 3.6, z + 7), u = max(0, 1 - l / 8.5) ** 1.5; k.copy(a).lerp(t, .12 + .7 * u).multiplyScalar((.1 + .62 * u) * f); P.push(x, y, z); C.push(k.r, k.g, k.b); };
  const V = [-1.6, -3, -4.4, -5.8, -7.2, -8.6, -9.5]; V.forEach((z, j) => { for (let i = 0; i <= n; i++) { const h = PI * i / n, w = j % 2 ? .93 : 1; zet(cos(h) * R * w, i === 0 || i === n ? -.8 : 2.4 + sin(h) * 4 * w, z, j % 2 ? 1.25 : .8); } }); for (let j = 0; j < V.length - 1; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i; ix.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); }
  { const o = P.length / 3; zet(0, 3.2, -9.5, .5); for (let i = 0; i <= n; i++) { const h = PI * i / n; zet(cos(h) * R, i === 0 || i === n ? -.8 : 2.4 + sin(h) * 4, -9.5, .8); } for (let i = 0; i < n; i++) ix.push(o, o + 1 + i, o + 2 + i); ix.push(o, o + 1 + n, o + 1); }
  { const o = P.length / 3; for (let j = 0; j <= 16; j++) for (let i = 0; i <= 16; i++) { const u = (i / 8 - 1) * R, v = -1.2 - j * .525, [x, z] = plek(d, u, v); zet(u, s.H(x, z) - d.y + .2, v, .9 + .2 * ((i >> 1) + (j >> 1) & 1)); } for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { const q = o + j * 17 + i; ix.push(q, q + 1, q + 17, q + 1, q + 18, q + 17); } }
  const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(ix); return new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, side: 2, fog: false}));
}
const BOL = {Moon: 'moon', Mercury: 'mercury', Venus: 'venus', Io: 'io', Europa: 'europa', Ganymede: 'ganymede', Callisto: 'callisto', Pluto: 'pluto'};
// de volgende wereld als bol: aan een kant licht, zoals je hem straks aan de hemel ziet
function bouwBol(k) {
  const g = new T.SphereGeometry(1.7, 26, 18), p = g.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const l = max(0, (p.getX(i) * -.55 + p.getY(i) * .4 + p.getZ(i) * .74) / 1.7), f = .06 + 1.25 * l ** .8; C.push(f, f, f); } g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); const o = {vertexColors: true, fog: false};
  if (BOL[k]) { const t = o.map = new T.TextureLoader().load(`tex/${BOL[k]}.jpg`); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; } else o.color = Nest.ZIEN[k]?.[0] ?? 0xffffff; return new T.Mesh(g, new T.MeshBasicMaterial(o));
}
const glans = (o = {}) => new T.MeshBasicMaterial({transparent: true, depthWrite: false, side: 2, fog: false, blending: T.AdditiveBlending, ...o});

// ---------------------------------------------------------------- wat mensen hier achterlieten: een neergestort schip en een verlaten kamp
const verf = (k, d = 0x6b3a22) => { const a = new T.Color(k), b = new T.Color(d); return (x, y, z, q) => { const n = Rotsen.n3(x * .9, y * .9 + 4, z * .9), m = Rotsen.n3(x * 5, y * 5, z * 5 + 3); q.copy(a).lerp(b, max(0, min(1, (n - .48) * 3 + (1.2 - y) * .22))).multiplyScalar(.8 + .35 * m); }; };
function bouwWrak() {
  const S = Bundel.stapel(T), w = verf(0xb9b4a8), o = verf(0xa85a34), d = verf(0x4b4d50), B = (x, y, z, k, p, r) => S.bij(new T.BoxGeometry(x, y, z), k, [.6, .5, 0], {p, r}); const buis = ring(2.72, 2.98, 4.4, 34), q = buis.attributes.position; for (let i = 0; i < q.count; i++) { const a = atan2(q.getY(i), q.getX(i)), z = q.getZ(i); if (z > 3) q.setZ(i, z + .9 * sin(a * 3 + 1) + .5 * sin(a * 7)); } buis.computeVertexNormals(); S.bij(buis, w, [.55, .5, 0], {p: [0, 1.15, 0]});
  for (const z of [-4, -2, 0, 2]) S.bij(ring(2.5, 3.06, .1, 34), z === 0 ? o : d, [.6, .5, 0], {p: [0, 1.15, z]}); S.bij(new T.CylinderGeometry(2.7, 1.5, 1.8, 30).rotateX(-PI / 2), d, [.6, .5, 0], {p: [0, 1.15, -5.2], r: [PI, 0, 0]});
  for (const k of [-1, 1]) { S.bij(ring(.55, .85, .8, 18), d, [.5, .6, 0], {p: [k * 1.1, 1.2, -6.3]}); } B(5.4, .16, 2.6, w, [5, 1.1, -1.6], [0, .2, -.36]); B(3.4, .14, 2.2, w, [-4.6, .5, 1.4], [0, -.3, .5]); B(.16, 3.6, 2.2, o, [.2, 5.1, -3.2], [-.3, 0, .12]);
  S.bij(new T.CylinderGeometry(1.3, 1.3, 2.2, 20), w, [.55, .5, 0], {p: [6.2, .5, -5.6], r: [1.3, .5, 0]}); for (let i = 0; i < 9; i++) B(.5 + .5 * abs(sin(i * 3)), .08, .6, i % 3 ? w : o, [sin(i * 2.4) * (4 + i * .5), .12, cos(i * 2.4) * (4.6 + i * .4)], [.3 * sin(i), i, .3 * cos(i * 2)]); B(2, .1, .1, d, [1.4, 1.9, 1], [0, .5, .9]); return S.klaar();
}
function bouwKamp() {
  const S = Bundel.stapel(T), w = verf(0xd8d2c4), o = verf(0xb8683a), d = verf(0x4b4d50), z = verf(0x26345a, 0x8a5a3c), B = (x, y, l, k, p, r) => S.bij(new T.BoxGeometry(x, y, l), k, [.65, .25, 0], {p, r});
  for (const [u, v, q] of KAMP.slice(0, 2)) { S.bij(new T.SphereGeometry(q, 28, 9, 0, 2 * PI, 0, PI / 2), w, [.7, .05, 0], {p: [u, -.1, v], s: [1, .82, 1]}); for (let i = 0; i < 4; i++) S.bij(new T.TorusGeometry(q * 1.01, .07, 5, 24, PI), d, [.6, .4, 0], {p: [u, -.1, v], r: [0, i * PI / 4, 0], s: [1, .82, 1]}); const h = atan2(-u, -v); S.bij(new T.CylinderGeometry(.85, .85, 1.1, 18).rotateX(PI / 2), o, [.6, .3, 0], {p: [u + sin(h) * q, .8, v + cos(h) * q], r: [0, h, 0]}); S.bij(new T.CylinderGeometry(.66, .66, .1, 18).rotateX(PI / 2), d, [.5, .5, 0], {p: [u + sin(h) * (q + .55), .8, v + cos(h) * (q + .55)], r: [0, h, 0]}); }
  B(3, 1.7, 1.9, w, [.6, .7, -6.9], [0, .1, .05]); B(3.06, .3, 1.96, o, [.6, 1, -6.9], [0, .1, .05]); for (const [x, v, h, r] of [[-5.6, 4.6, 0, .35], [-3.4, 6, .4, 1.25]]) { B(2.4, .07, 1.4, z, [x, r > 1 ? .5 : 1.1, v], [r, h, .1]); B(.1, 1.2, .1, d, [x, .5, v]); } S.bij(new T.CylinderGeometry(.06, .09, 6.5, 8), d, [.5, .5, 0], {p: [5.8, 3, 4], r: [.06, 0, .12]}); S.bij(new T.SphereGeometry(.9, 20, 6, 0, 2 * PI, 0, 1), w, [.6, .2, 0], {p: [5.4, 5.6, 4], r: [1, 0, 0]}); for (let i = 0; i < 6; i++) B(.7, .55, .55, i % 2 ? o : w, [2.8 + sin(i * 2) * 1.3, .2, 5.6 + cos(i * 3)], [.1 * i, i, 0]); return S.klaar();
}

// ---------------------------------------------------------------- begin van een landing, achter het laadscherm (vanuit Signaal.begin). Alles wat straks valt of gloeit ligt dan al klaar
const IN = {poort: [0, -5, .85], kloof: [.2, -2.3, .1], wrak: [0, -2.6, .15], krater: [0, 0, .1], kamp: [0, .4, .1], zuilen: [0, 0, .1]}, NB = 14, HOOG = 48;
function begin(s, T_) {
  const d = s.dr; if (!d) return; T = T_; d.t = 0; d.o = new T.Object3D; d.kl = new T.Color; for (const p of d.l) { p.y = s.H(p.x, p.z); s.land.vrij(p.x, p.z, p.R + 1); }
  for (const p of d.l) { if (p.k === 'poort') bouwPoort(s, d, p); else if (p.k === 'wrak' || p.k === 'kamp') { const m = p.k === 'wrak' ? bouwWrak() : bouwKamp(); m.position.set(p.x, p.y, p.z); m.rotation.y = p.h; s.S.add(m); } p.buit = buit(s, d, p); }
  if (d.poort) { d.poort.buit.g.visible = false; d.poort.buit.weg = true; }
  // op het scherm is elke plek een vraagteken: wat het is zie je als je er bent
  for (const p of d.l) { const g = new T.Group; g.position.set(p.x, p.y + 6, p.z); s.S.add(g); s.dk.push(p.pq = {s: 'exp', sg: 1, dr: 1, id: 'plek', x: p.x, z: p.z, g, ver: -40, zicht: true, stil: 1, doel: 0}); }
  // een dunne zuil licht boven elke plek, van ver te zien
  { const z = new T.CylinderGeometry(1, 1, 1, 10, 14, true).translate(0, .5, 0), p = z.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i), f = (1 - y) ** 1.6 * min(1, y * 7); C.push(f, f, f); } z.setAttribute('color', new T.Float32BufferAttribute(C, 3)); d.zuil = new T.InstancedMesh(z, glans({vertexColors: true, side: 0}), 4); d.zuil.frustumCulled = false; d.l.forEach((p, i) => { d.o.position.set(p.x, p.y + (p.k === 'poort' ? 12 : p.k === 'kloof' ? 7 : 2), p.z); d.o.scale.set(.14, HOOG, .14); d.o.updateMatrix(); d.zuil.setMatrixAt(i, d.o.matrix); d.zuil.setColorAt(i, d.kl.set(0)); }); s.S.add(d.zuil); }
  spoor(s, d); { d.rots = new T.InstancedMesh(Grond.blokvorm(T, 5, 3), s.land.rots(0, {vlak: true}), NB); d.rots.castShadow = true; d.rots.frustumCulled = false; d.merk = new T.InstancedMesh(new T.RingGeometry(.78, 1, 36).rotateX(-PI / 2), glans(), NB); d.merk.frustumCulled = false; d.val = Array.from({length: NB}, () => ({t: -1})); d.vn = 0; d.gloed = Array.from({length: 3}, () => { const q = s.b.gloed(0xff8a3a, 9); q.position.set(0, -60, 0); s.S.add(q); return q; }); s.S.add(d.rots, d.merk); teken(s, d); }
  kleuren(d); wijs(s, d);
}
// wat er ligt: het lied van Mars (de eerste keer), een verdwenen missie, of iets goeds
function buit(s, d, p) {
  const [u, v, h] = IN[p.k], [x, z] = plek(p, u, v), y = s.H(x, z) + h, bij = (id, g, o) => { g.position.set(x, y, z); s.S.add(g); const q = {s: 'exp', sg: 1, dr: 1, id, x, z, g, stil: 1, ...o}; s.dk.push(q); return q; };
  if (p === d.doel && d.nw) { const g = Nest.model(T, d.k); g.q.scale.setScalar(1.7); return bij('toon', g, {ver: 1.9}); }
  if (p === d.doel && Marsmissie.aantal() < Marsmissie.M) { const i = Marsmissie.aantal(), g = Marsmissie.model(T, i); g.scale.setScalar(2.1); return bij('vondst', g, {i, ver: 2.6}); }
  // echt zeldzaam ligt alleen op de plek waar je heen wilt, op de andere plekken iets gewoons maar wel veel
  const l = Object.keys(Mineralen.lijst(s.p)).filter(i => Mineralen.L[i].s && Mineralen.raar(i) < 3).sort((a, b) => Mineralen.raar(b) - Mineralen.raar(a)), id = p === d.doel || !l.length ? Mineralen.zeldzaam(s.p) : l[p.i % min(2, l.length)];
  return s.erts(id, (p === d.doel ? 9 : 4) + 2 * (s.ex?.z || 0), x, z, {y: y + .05, vast: 1, groot: p === d.doel ? 1.4 : 1.1});
}
// brokstukken van de missie, in een losse baan van je lander af naar de goede plek
function spoor(s, d) {
  const p = d.doel, L = hypot(p.x, p.z), a = atan2(p.x, p.z), S = Bundel.stapel(T), w = verf(0xd8d2c4), o = verf(0xc98a3a), z_ = verf(0x24365e, 0x8a5a3c); d.sp = []; if (d.nw) return; /* de poort heeft geen brokstukken */
  for (let i = 0; i < 15; i++) { const r = p.R + 3 + i * min(4.2, (L - p.R - 24) / 15), u = sin(i * 2.7) * (1.2 + i * .22), x = p.x - sin(a) * r + cos(a) * u, z = p.z - cos(a) * r - sin(a) * u; if (s.blok.some(b => hypot(b[0] - x, b[1] - z) < b[2] + .5)) continue; const m = .5 + .5 * abs(sin(i * 5)); d.sp.push([x, z]); S.bij(i % 3 === 2 ? new T.CylinderGeometry(.16 * m, .2 * m, .9 * m, 10) : new T.BoxGeometry(1.1 * m, .06, .8 * m), i % 3 ? w : i % 2 ? o : z_, [.5, .4, 0], {p: [x, s.H(x, z) + .1, z], r: [.35 * sin(i * 3), i, .4 * cos(i * 2)]}); }
  if (d.sp.length) s.S.add(S.klaar());
}
function bouwPoort(s, d, p) {
  const L = Signaal.LIED, n = L.find(k => k !== d.k && !Nest.heeft(k) && Signaal.plekVan(k)); d.volgende = n || 'Moon'; d.zie = Nest.ZIEN[d.volgende]?.[0] ?? 0x8ff5dc; p.deur = 0; p.t = 0; p.puls = 0;
  const g = p.g = new T.Group; g.position.set(p.x, p.y, p.z); g.rotation.y = p.h; bouwLijst(g); p.D = new T.Group; p.D.position.set(0, CY, -1.5); p.ringen = bouwDeur(p.D); g.add(p.D);
  // binnen: alles in een groep die pas te zien is als de poort opengaat
  const b = p.bin = new T.Group; b.add(bouwKamer(s, p)); p.bol = bouwBol(d.volgende); p.bol.position.set(0, 4.15, -7.3); b.add(p.bol); p.bg = s.b.gloed(d.zie, 7.5); p.bg.position.set(0, 4.15, -8.6); p.bg.material.opacity = .5; b.add(p.bg);
  { const S = Bundel.stapel(T), k = roest(); S.bij(new T.CylinderGeometry(.5, .8, .95, 8), k, [.5, .5, 0], {p: [0, .3, -5]}); S.bij(ring(1.95, 2.12, .08, 40), 0x9a7a52, [.35, .7, 0], {p: [0, 4.15, -7.3], r: [.5, .35, 0]}); b.add(S.klaar()); } b.visible = false; g.add(b); s.S.add(g);
  // 19 punten op de lijst: het lied, zoals jij het hebt
  p.li = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({fog: false}), 19); p.li.frustumCulled = false; g.add(p.li); L.forEach((k, j) => { const h = j / 19 * 2 * PI, a = Nest.heeft(k); d.o.position.set(sin(h) * 4.42, CY + cos(h) * 4.42, 1.78); d.o.rotation.set(0, 0, -h); d.o.scale.set(.16, .34, .14); d.o.updateMatrix(); p.li.setMatrixAt(j, d.o.matrix); p.li.setColorAt(j, d.kl.set(a ? Nest.ZIEN[k][0] : 0x4d7f7a).multiplyScalar(a ? 1 : .2)); }); d.o.rotation.set(0, 0, 0);
}

// ---------------------------------------------------------------- elke tel
const jaagt = s => !!s.ex?.J?.some(j => j.st === 'jaagt'), pan = (s, x, z) => -sin(atan2(x - s.x, z - s.z) - s.yaw) * .85;
// hij hoort het
function lawaai(s, r) { const e = s.ex; if (!e?.J?.length || s.schrik) return; if (e.fz >= 3) Schuilen.hoor(s, e, s.x, s.z, r); else if (!(e.fz > 0)) { e.v0 = min(e.v0 ?? 99, (e.k || 0) + 5); const q = e.vloop; /* welk verloop deze landing ook heeft (jagerverloop.js) */ if (q?.t > 0) q.t = min(q.t, 5); if (q?.k === 'terug') q.n = max(q.n || 0, 165); } }
// waar de pijl en het doel heen wijzen: de goede plek als je die kent, anders de dichtstbijzijnde waar je nog niet was
function wijs(s, d) { const l = d.weet ? [d.doel] : d.l.filter(p => !p.leeg); let b = null, bs = 1e9; for (const p of l) { const a = hypot(p.x - s.x, p.z - s.z); if (a < bs) { bs = a; b = p; } } if (b) { d.x = b.x; d.z = b.z; } }
function kleuren(d) { d.l.forEach((p, i) => d.zuil.setColorAt(i, d.kl.set(d.weet && p === d.doel ? 0xffb45a : 0xbfe4ff).multiplyScalar(p.leeg ? 0 : d.weet ? p === d.doel ? .5 : .06 : .17))); d.zuil.instanceColor.needsUpdate = true; }
// je weet nu welke plek het is
function weet(s, d, t) { if (d.weet) return; d.weet = 1; d.doel.pq.doel = 1; kleuren(d); wijs(s, d); if (t) s.meldw(BT.t(t), 3600); Veld.knop(); }
const ZOEK = 200; // zoveel tellen zoeken, dan gaat het licht aan
function tik(s, dt, n) {
  const d = s.dr; if (!d?.zuil || s.af || s.tun) return; if (dt > 0) { d.t += dt; val(s, d, dt); gevaar(s, d, dt); } const p = d.doel, a = hypot(p.x - s.x, p.z - s.z);
  if (!d.weet && dt > 0) { if (d.nw ? a < 60 : d.sp.some(q => hypot(q[0] - s.x, q[1] - s.z) < 7)) weet(s, d, d.nw ? '' : 'dr_spoor'); else if (d.t > ZOEK || d.los >= 2) weet(s, d, d.nw ? '' : 'dr_radio'); else if ((d.wt = (d.wt || 0) - dt) < 0) { d.wt = .5; wijs(s, d); } }
  // zijn radio: drie tikken, harder als je dichterbij komt, van de kant waar hij ligt
  if (!p.leeg && dt > 0 && (d.kt = (d.kt ?? 4) - dt) < 0) { d.kt = 2.2 + min(6, a / 22); if (!jaagt(s) && !s.schuil?.in && a < 130) for (let i = 0; i < 3; i++) Signaal.toon(i, {v: .02 + .12 * max(0, 1 - a / 130) ** 1.5, na: i * .16, pan: pan(s, p.x, p.z), lang: .5}); }
  if (d.poort) deurtik(s, d, d.poort, dt, n); for (const q of d.l) { if (q.leeg) continue; if (q.k === 'poort' && q.deur < 1) continue; if (q.buit.weg) gepakt(s, d, q); else if (q.buit.g.q && q.buit.id === 'toon') q.buit.g.q.rotation.y += dt * .7; }
}
// de oude poort hoort je aankomen
function deurtik(s, d, p, dt, n) {
  const a = hypot(p.x - s.x, p.z - s.z); if (!p.gaat && a < 17 && dt > 0) { p.gaat = 1; p.t = 0; for (const i of [0, 1, 2]) Signaal.toon(i, {v: .24, na: i * .28, lang: 5}); navigator.vibrate?.([80, 60, 80, 60, 400]); p.bin.visible = p.buit.g.visible = true; }
  if (p.gaat && p.deur < 1) { p.t += dt; const u = zacht((p.t - .8) / 3); if (p.t > .8 && (p.st = (p.st || 0) - dt) < 0) { p.st = .55; Klank.opzij(pan(s, p.x, p.z), () => Klank.dreun(max(.2, .9 - a / 60))); s.beef = max(s.beef || 0, .09 * max(0, 1 - a / 40)); } p.deur = min(.9999, u); if (p.t > 3.8) { p.deur = 1; if (p.slot) { s.muren.splice(s.muren.indexOf(p.slot), 1); p.slot = null; } p.buit.weg = false; lawaai(s, 40); } }
  p.D.position.x = 8 * p.deur; p.ringen.forEach((m, i) => { m.rotation.z = (i % 2 ? 1 : -1) * 2 * zacht(p.t / 1.1) - 8 * p.deur / 3.95; m.visible = p.deur < 1; });
  if (p.deur > 0) { p.bin.visible = a < 95; if (p.bol.material.map) p.bol.material.map.offset.x = n / 60000 % 1; else p.bol.rotation.y = 0; const w = p.weg_ != null ? min(1, (p.weg_ += dt) / 1.5) : 0; p.bg.material.opacity = .42 + .1 * sin(n / 900) + .35 * w; p.bol.scale.setScalar(1 + .22 * zacht(w)); }
}
// je hebt wat hier lag. Dan gaat het mis
function gepakt(s, d, p) {
  p.leeg = 1; p.weg_ = 0; p.pq.weg = true; p.pq.zicht = false; const o = s.opd; if (p === d.doel) { d.pak = 1; if (o?.w === 'draad' && !o.klaar) { o.klaar = 1; Tocht.bereikt(s); Klank.klaar(); } } else d.los++;
  if (!d.gv) mis(s, d, p, p === d.doel ? 1 : .55); kleuren(d); wijs(s, d); Veld.knop();
}

// ---------------------------------------------------------------- het gevaar. f: hoe erg
function mis(s, d, p, f) {
  let k = p.gev; if (k === 'jager' && !s.ex?.J?.length) k = p.k === 'wrak' || p.k === 'kamp' ? 'storm' : 'inslag'; if (k === 'storm' && s.ex?.storm) k = 'inslag';
  d.gv = {k, p, f, t: 0, w: k === 'rots' ? .7 : 1.6, duur: k === 'rots' ? 9 + 8 * f : k === 'inslag' ? 12 + 14 * f : 6}; d.laatst = k; s.meldw(BT.t('dr_' + k), 3200); s.beef = max(s.beef || 0, .22); navigator.vibrate?.([90, 50, 160]); if (k === 'jager') { lawaai(s, 120); Klank.dreun(.6); } else { lawaai(s, 45); if (k === 'storm') Expeditie.begStorm(s, 7); else Klank.barst?.(); }
}
function gevaar(s, d, dt) {
  const g = d.gv; if (!g) return; g.t += dt; if (g.t > g.duur) { d.gv = null; return; } if (g.k !== 'rots' && g.k !== 'inslag' || s.schrik || s.komt || (g.w -= dt) > 0) return; const rots = g.k === 'rots', ver = hypot(s.x - g.p.x, s.z - g.p.z); if (rots && ver > g.p.R + 12) { d.gv = null; return; } /* uit de buurt van de wand ben je veilig */ if (hypot(s.x, s.z) < 16) return; /* niet op je lander */
  g.w = (rots ? .5 : .85) / (.6 + .4 * g.f) * (.8 + .5 * random()); const t = rots ? 1.05 : 1.7, a = random() * 6.28, r = (rots ? .6 : 2) + random() * (rots ? 3.4 : 7), vx = s.wx || 0, vz = s.wz || 0, n = hypot(vx, vz) < 1 ? .7 : 1; /* stilstaan helpt niet */
  // ze vallen voor je uit, maar je ziet altijd eerst een cirkel: een stap opzij is genoeg
  val_(s, d, s.x + vx * t * .85 + sin(a) * r * n, s.z + vz * t * .85 + cos(a) * r * n, t, rots);
}
function val_(s, d, x, z, t, rots) { const q = d.val[d.vn++ % NB]; Object.assign(q, {x, z, y: s.H(x, z), t, t0: t, m: rots ? .55 + random() * .55 : .8 + random() * .6, h: rots ? 12 : 62, dx: rots ? 0 : 26 * (random() - .5), dz: rots ? 0 : 26 * (random() - .5), rots, d: random() * 6, uit: 0}); }
function val(s, d, dt) {
  let nog = 0; d.val.forEach(q => { if (q.t < 0 && !q.uit) return; nog = 1; if (q.uit) { q.uit = max(0, q.uit - dt); return; } q.t -= dt; if (q.t > 0) return; q.t = -1; q.uit = 1e-9; const a = hypot(s.x - q.x, s.z - q.z), R = q.rots ? 1.25 : 2.1, hard = max(.12, .9 - a / 40);
    Klank.opzij(pan(s, q.x, q.z), () => Klank.dreun(hard)); s.beef = max(s.beef || 0, .28 * max(0, 1 - a / 22)); Schaal.stof(s, q.x, q.z, q.rots ? 1.4 : 2.6); if (!q.rots) Afloop.golf(s, q.x, q.z, 0xffa860, 9, .7); if (a < R && s.y - q.y < 2.2 && !s.schrik && d.t > (d.rt || 0)) { d.rt = d.t + 4; /* na een klap even adem */ Overleven.raak(s, q.rots ? .11 : .15, 'steen'); d.raak = (d.raak || 0) + 1; const k = a || 1; s.wx = (s.x - q.x) / k * 5; s.wz = (s.z - q.z) / k * 5; } });
  if (nog || d.nog) teken(s, d); d.nog = nog;
}
function teken(s, d) {
  const o = d.o; let g = 0; for (const q of d.gloed) q.position.y = -60; d.val.forEach((q, i) => { const los = q.t > 0, u = los ? q.t / q.t0 : 0, v = q.rots ? 1 - (1 - u) ** 2 : u, ligt = q.uit; o.rotation.set(q.d + u * 7, q.d * 2, u * 5); o.position.set(q.x + (q.dx || 0) * v, q.t0 ? q.y + q.m * .3 + v * q.h : -50, q.z + (q.dz || 0) * v); o.scale.setScalar(q.t0 ? q.m : 1e-4); o.updateMatrix(); d.rots.setMatrixAt(i, o.matrix); if (los && !q.rots && g < 3) d.gloed[g++].position.copy(o.position);
    o.rotation.set(0, 0, 0); o.position.set(q.x || 0, (q.y || 0) + .18, q.z || 0); const R = (q.rots ? 1.25 : 2.1) * (1 + 1.6 * u); o.scale.set(los ? R : 1e-4, 1, los ? R : 1e-4); o.updateMatrix(); d.merk.setMatrixAt(i, o.matrix); d.merk.setColorAt(i, d.kl.set(0xff7a3a).multiplyScalar(.35 + .9 * (1 - u))); }); d.rots.instanceMatrix.needsUpdate = d.merk.instanceMatrix.needsUpdate = d.merk.instanceColor.needsUpdate = true;
}
function doe(s, q) { if (q.id !== 'vondst' && q.id !== 'toon') return; q.weg = true; q.g.visible = false; s.ov.kennis += 8; s.buk = 1; s.huis = (s.duurt || 0) + 26; Klank.binnen(2); navigator.vibrate?.([20, 50, 40]); s.bij = null; if (q.id === 'vondst') { Marsmissie.pak(s, q.i); return; } s.relik = s.dr.k; s.meldw(BT.t('sgThuis', {n: BT.t('rel_' + s.dr.k)}), 4600); Veld.knop(); }
// levend terug: dan pas telt het
function thuis(s) { if (s.dr?.pak) { Marsmissie.thuis(s); Smid.bewaar(); } }
const gedaan = s => s.marsvondst != null ? BT.t('mvNw', {n: Marsmissie.naam(s.marsvondst), a: s.marsvondst + 1, m: Marsmissie.M}) : '';
const tekst = k => BT.t(k + '_draad' + (k !== 'tu' && eerste() ? 'O' : ''));
return {WERELD, KAMP, aan, raakt, voor, vrijgeven, hollen, stenen, begin, tik, doe, thuis, gedaan, tekst, plek, weet, mis};
})();
