// Het gevaar van de nachtvlakte ('nacht'): de stronk. Stap 5 van game-design/rework/PLAN_SPANNING.md.
// Verzonnen, maar denkbaar: een hinderlaagjager die eruitziet als een dode boom tussen de dode bomen. Op aarde
// verstoppen veel dieren zich door stil te staan en op hun omgeving te lijken (wandelende takken, uilen tegen een stam).
// Zijn ogen hebben een spiegellaag achter het netvlies, net als bij katten: in jouw lamp lichten ze op. Dat is zijn teken.
// Wat hij doet:
//   - Zolang hij in beeld is, staat hij stil. Helemaal: geen stap, geen draai.
//   - Buiten beeld verspringt hij, steeds naar een plek die klopt: achter een boom of steen, aan de kant van jou af.
//   - Vlakbij hoor je het: bij elke sprong onder de 30 meter kraakt er hout. Pas na drie sprongen dichtbij mag hij je pakken.
//   - Hij verschijnt nooit in de eerste 40 tellen en nooit dichter dan 45 meter, en na een tijd trekt hij weer weg.
// Het spel zegt niets over hem (B7). Staat nog niet aan: dat gebeurt in stap 6, als ontkomen (achteruit lopen, licht) werkt.
(() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, random} = Math;
const RUST = RijkGevaar.RUST, BEGIN = RijkGevaar.BEGIN, LANG = 160, st = RijkGevaar.st;
let V = null; // één vector, hergebruikt

// in beeld: binnen het beeld van de camera, met een randje speling. Achter een boom telt ook als in beeld: liever te vaak stil dan iets dat verspringt terwijl je kijkt
function inBeeld(s, x, y, z, T) {
  V = V || new T.Vector3; s.cam.updateMatrixWorld(); const q = [[0, .3], [0, 1.4], [0, 2.5]];
  for (const [, h] of q) { V.set(x, y + h, z).project(s.cam); if (V.z > -1 && V.z < 1 && abs(V.x) < 1.15 && abs(V.y) < 1.2) return true; }
  return false;
}
const vrij = (s, x, z) => { if (hypot(x, z) > s.rand - 6) return false; for (const [bx, bz, r] of s.blok) if (hypot(bx - x, bz - z) < r + .45) return false; return true; };
// een plek half achter een boom of steen (naast de stam: wie omkijkt, ziet een schouder en twee ogen), tussen a en c meter van jou, en buiten beeld
function dekking(s, G, a, c, T) {
  let best = null, bs = 1e9; const doel = (a + c) / 2;
  for (const [bx, bz, r] of s.blok) {
    if (r < .35) continue; const dx = bx - s.x, dz = bz - s.z, d = hypot(dx, dz); if (d < a - r - 1 || d > c + r + 1) continue;
    const k = random() < .5 ? -1 : 1, e = r + .5, x = bx + (dx * .45 - dz * k) / d * e, z = bz + (dz * .45 + dx * k) / d * e, D = hypot(x - s.x, z - s.z); if (D < a || D > c || !vrij(s, x, z)) continue;
    if (inBeeld(s, x, s.H(x, z), z, T)) continue; const f = abs(D - doel) + random() * 3; if (f < bs) { bs = f; best = [x, z, bx, bz, r]; }
  }
  return best;
}
// een plek vlak bij jou en buiten beeld: alleen voor de laatste greep
function greep(s, T) { for (let i = 0; i < 40; i++) { const w = random() * 2 * PI, d = 1.6 + random() * 2.4, x = s.x + sin(w) * d, z = s.z + cos(w) * d; if (vrij(s, x, z) && !inBeeld(s, x, s.H(x, z), z, T)) return [x, z]; } return null; }

function spring(s, G, p, T) { G.px = G.x; G.pz = G.z; G.x = p[0]; G.z = p[1]; G.y = s.H(G.x, G.z); G.h = atan2(s.x - G.x, s.z - G.z) + (random() - .5) * .5; G.pose = random() * 3 | 0; G.sprong = (G.sprong || 0) + 1; G.hops.push([+G.tijd.toFixed(1), +hypot(G.x - s.x, G.z - s.z).toFixed(1), p[4] ? 1 : 0]); if (G.hops.length > 80) G.hops.shift(); }

function eigen(s, G, R, dt, b) {
  const T = R.T, rustig = R.bezig || b.fase === 'feest';
  if (G.st === 'rust') {
    if (G.tijd < G.komt) return; const p = dekking(s, G, BEGIN, 72, T); if (!p) { G.komt = G.tijd + 2; return; }
    G.hops = []; G.bij = 0; G.sinds = G.tijd; spring(s, G, p, T); G.g.visible = true; G.wacht = 7 + 5 * random(); st(s, G, 'ver'); return;
  }
  const zie = inBeeld(s, G.x, G.y, G.z, T), d = hypot(G.x - s.x, G.z - s.z); G.d = d; G.zie = zie; G.v = 0;
  if (zie) { G.gezien = (G.gezien || 0) + dt; return; } // stil als een boom
  G.wacht -= dt; if (rustig || G.wacht > 0) return;
  if (G.st === 'kwijt') { // weg van jou, van dekking naar dekking, en dan is hij er niet meer
    const p = d < 70 && dekking(s, G, d + 8, d + 25, T); if (p) { spring(s, G, p, T); G.wacht = 3 + 3 * random(); return; }
    G.g.visible = false; G.st = 'rust'; G.komt = G.tijd + 60 + 60 * random(); return;
  }
  if (G.tijd - G.sinds > LANG) { st(s, G, 'kwijt'); return; }
  if (G.st === 'jacht' && d < 10) { const p = greep(s, T); if (!p) return; spring(s, G, p, T); G.n.gepakt = (G.n.gepakt || 0) + 1; const los = Expeditie.gepakt(s, s.ex); if (los) { st(s, G, 'kwijt'); G.wacht = 4; } return; }
  const wil = d > 30 ? d * .7 : d > 14 ? d - 8 : max(4, d - 5), p = dekking(s, G, max(4.5, wil - 3), wil + 3, T);
  if (!p) { G.wacht = 1; return; }
  spring(s, G, p, T); const n = hypot(G.x - s.x, G.z - s.z);
  if (n < 30) { G.bij++; kraak(s, G); }
  G.wacht = n > 30 ? 6 + 5 * random() : 2.4 + 2 * random();
  if (G.bij >= 3 && n < 14) st(s, G, 'jacht'); else if (n < 30 && G.st === 'ver') st(s, G, 'dichtbij');
}

// ---- het kraken: één geluid dat iets betekent. Droog hout dat breekt, zachter hoe verder weg
Roep.DIER.stronk = (K, m) => {
  if (m === 'kraak') { K.korrels({over: .22, n: 6, f: [700, 2200], q: 6, d: .03, v: .55}); K.slag({t: .05, f: 180, p: [1, 2.7], d: .12, v: .3, a: .01, lp: 900}); K.korrels({t: .3, over: .12, n: 3, f: [900, 1800], q: 6, d: .03, v: .3}); return; }
  K.ruis({f: [300, 180], q: 1.2, a: .2, h: .2, d: .8, v: .4}); };
const kraak = (s, G) => Roep.klink(s, 'stronk', 'kraak', {x: G.x, z: G.z}, {v: .9, pauze: .5});

// ---- het lijf: een kale stam van ruim 3 meter (2,6 keer 1,2) met takken die armen zijn. Drie houdingen: na elke sprong staat hij net anders
const HOUDING = [ // per ledemaat: [hoogte op de stam, draaiing om de stam, hoek omhoog, lengte, knik]
  [[2.05, .6, 1.0, 1.1, -.5], [2.15, -2.3, 1.2, 1.0, -.7], [1.0, .5, -.55, .9, -.75], [1.0, -.6, -.55, .9, -.75]],
  [[2.0, 1.2, .3, 1.3, -.2], [2.2, -1.4, 1.35, .9, -1.0], [1.05, .9, -.6, .95, -.7], [.95, -.3, -.5, .85, -.8]],
  [[1.9, .2, .1, 1.4, .6], [2.1, -.5, .15, 1.35, .5], [1.0, .4, -.5, .9, -.8], [1.0, -.9, -.6, .9, -.7]]];
function lijf(T) {
  const g = new T.Group, hout = new T.MeshStandardMaterial({color: 0x46505a, emissive: 0x0c1c20, roughness: .5, metalness: .15, flatShading: true}), gloed = new T.MeshBasicMaterial({color: 0x3fd8d0}), oog = new T.MeshBasicMaterial({color: 0xf2f0a0});
  const stam = new T.CylinderGeometry(.13, .3, 2.6, 7, 5), P = stam.attributes.position; // krom en knoestig, geen rechte buis
  for (let i = 0; i < P.count; i++) { const y = P.getY(i) + 1.3, k = .9 + .25 * sin(i * 12.9898) * cos(y * 3.1); P.setXYZ(i, P.getX(i) * k + sin(y * 1.7) * .07, y, P.getZ(i) * k + cos(y * 1.3) * .05); }
  stam.computeVertexNormals(); g.add(new T.Mesh(stam, hout));
  const kop = new T.Mesh(new T.SphereGeometry(.22, 7, 5), hout); kop.scale.set(1, 1.35, .8); kop.position.set(.06, 2.55, .02); g.add(kop);
  g.ogen = [-1, 1].map(k => { const o = new T.Mesh(new T.SphereGeometry(.07, 6, 4), oog); o.position.set(.06 + k * .1, 2.6, .19); g.add(o); return o; }); // naar voren (+z), naar jou toe na elke sprong
  const tak = new T.CylinderGeometry(.025, .06, 1, 5); tak.translate(0, .5, 0);
  g.led = HOUDING[0].map(() => { const a = new T.Group, m1 = new T.Mesh(tak, hout), b = new T.Group, m2 = new T.Mesh(tak, hout); b.add(m2); a.add(m1, b); g.add(a); return {a, m1, b, m2}; });
  for (let i = 0; i < 3; i++) { const t = new T.Mesh(tak, hout); t.scale.set(.6, .5 + .2 * i, .6); t.position.set(.06, 2.7, 0); t.rotation.set((i - 1) * .5, i * 2.1, .35); g.add(t); const p = new T.Mesh(new T.SphereGeometry(.035, 5, 3), gloed); p.position.set(.06 + sin(i * 2.1) * .2, 2.7 + (.5 + .2 * i) * .85, cos(i * 2.1) * .2 + (i - 1) * .25); g.add(p); } // dorre twijgen op de kop, met lichtpuntjes zoals de bomen hier
  g.houd = k => { HOUDING[k].forEach(([y, w, o, l, kn], i) => { const L = g.led[i]; L.a.position.set(0, y, 0); L.a.rotation.set(0, w, 0); L.m1.rotation.set(0, 0, -(PI / 2 - o)); L.m1.scale.set(1, l, 1);
    L.b.position.set(cos(o) * l, sin(o) * l, 0); L.b.rotation.set(0, 0, -(PI / 2 - o - kn)); L.m2.scale.set(.75, l * .8, .75); }); g.k = k; };
  g.houd(0);
  // oogglans: een warme goudgroene gloed om elk oog, zoals een kattenoog in een zaklamp, en niet wit zoals de sterren. Hij groeit mee met de afstand, zodat twee
  // puntjes ook op 30 meter nog te zien zijn (meer dan een paar pixels), maar nooit als een lamp die de grond verlicht
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,250,200,1)'); r.addColorStop(.25, 'rgba(215,235,90,.6)'); r.addColorStop(1, 'rgba(150,200,40,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64);
  const glans = new T.SpriteMaterial({map: new T.CanvasTexture(c), blending: T.AdditiveBlending, depthWrite: false, transparent: true});
  g.glans = g.ogen.map(o => { const sp = new T.Sprite(glans); sp.position.copy(o.position); sp.position.z += .04; g.add(sp); return sp; });
  g.scale.setScalar(1.2); // iets hoger dan de dode bomen om hem heen: zijn kop steekt net tegen de lucht af
  return g;
}
// de ogen knipperen samen, zo nu en dan: sterren doen dat nooit als paar
// de ogen lichten alleen op als jij ze kunt zien: ze kijken jouw kant op en je bent binnen 50 meter
function zet(s, G) { const g = G.g; if (g.k !== G.pose) g.houd(G.pose || 0); const d = G.d ?? 99, kijkt = abs(atan2(sin(atan2(s.x - G.x, s.z - G.z) - G.h), cos(atan2(s.x - G.x, s.z - G.z) - G.h))) < 1.2; const knip = (G.tijd || 0) % 3.3 < .16, aan = kijkt && d < 50 && !knip, m = max(.28, d * .016); for (const o of g.ogen) o.visible = aan; for (const sp of g.glans) { sp.visible = aan; sp.scale.set(m, m, 1); } }

RijkGevaar.L.nacht = {lijf, eigen, zet, y: (s, x, z) => s.H(x, z), inBeeld, dekking, LANG};
})();
