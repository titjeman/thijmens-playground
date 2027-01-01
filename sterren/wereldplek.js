// Wereldplek: elke wereld heeft één vast landschap met vier landingsplekken. Heuvels, kraters, rotsen en de bijzondere plek liggen altijd op dezelfde plaats;
// jij landt er steeds ergens anders, met een andere kijkrichting en een ander dagdeel. Wat je achterliet staat er de volgende keer nog.
// Alles in het veld rekent vanaf je lander (0, 0). Een plaats op de wereld = plaats bij de lander + v.vast.off.
// Opslag: Smid.s.wld[wereld] = {n: aantal landingen, d: laatste dagdeel, l: vaste plek van de eerste bijzonderheid, z: [[soort, x, z, extra], ...]}
const Wereldplek = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, round, sqrt} = Math; let T = null, stroom = null, nu = null;
const ob = x => x && typeof x === 'object' && !Array.isArray(x), boek = () => ob(Smid.s.wld) ? Smid.s.wld : (Smid.s.wld = {});
const sl = p => Uitrusting.sleutel(p), van = p => { const B = boek(), k = sl(p), q = ob(B[k]) ? B[k] : (B[k] = {}); q.n = +q.n || 0; if (!Array.isArray(q.z)) q.z = []; q.z = q.z.filter(o => Array.isArray(o) && isFinite(o[1]) && isFinite(o[2])); return q; };
const getal = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const bron = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// het toeval van grond, vulling en decor. Zonder begingetal gewoon het toeval van altijd (de eerste landing ooit)
const r = () => stroom ? stroom() : Math.random(), zaai = (v, naam, plaats) => { stroom = v?.vast?.vast ? bron(getal(v.vast.k + ':' + naam + (plaats ? v.vast.nr : ''))) : null; }, klaar = () => { stroom = null; };

// ---------------------------------------------------------------- waar je landt. F(x, z) is de hoogte op de wereld, zonder het vlakke stuk onder de lander
const PLEKKEN = 4, vlak = (F, x, z) => { let s = 0; const y = F(x, z); for (let i = 0; i < 8; i++) s += abs(F(x + cos(i * PI / 4) * (i % 2 ? 9 : 5), z + sin(i * PI / 4) * (i % 2 ? 9 : 5)) - y); return s; };
// Het eerste beeld: de blikvanger op een derde links, de lander rechts, zodat ook de landingskaart (rechterhelft) niets belangrijks bedekt.
// a en h: waar de blikvanger aan de hemel staat, in graden naast (links is +) en boven de kijkrichting. lander: [graden naast de kijkrichting, afstand in meters]. naam: alleen voor tests.
// Een ster of rijke wereld geeft zijn eigen kader met Rijk.kader(p) of Rijk.L[wereld].kader, een deel van deze velden is genoeg. zon: false laat de zon staan waar hij staat
const KADER = {Moon: {h: 9}, Io: {a: 9}, Europa: {a: 12}, Ganymede: {a: 13}, enceladus: {a: 8, h: 9}, miranda: {a: 9, h: 11}}, LANDERS = [[-27, 12], [-30, 13], [-26, 14], [-32, 12.5]];
function kader(p, nr = nu?.nr || 0) { let e = null; try { e = window.Rijk?.kader?.(p) || Blij.nu && window.Rijk?.L?.[Blij.nu]?.kader; if (typeof e === 'function') e = e(p); } catch (q) { console.warn('kader', q?.message); } return {a: p.hip ? 11 : 15, h: 9.5, lander: LANDERS[nr % 4], ...KADER[p.wereld || p.bron], ...e}; }
// zover moet je naast de bijzondere plek kijken om hem links van jezelf te zien staan, en niet achter je helm of achter de lander
const naast = (p, d, nr) => { const [g, r] = kader(p, nr).lander, a = g * PI / 180; return Math.asin(min(.8, max(0, (.3 * (d + r * cos(a)) - r * sin(a)) / d))); };
function begin(p, o) {
  const k = sl(p); if (o.eerste) return nu = {k, nr: 0, off: [0, 0], yaw: o.maan ? -.33 - naast(p, 104, 0) : .12, dag: 0, h: .12}; const Q = van(p), g = bron(getal(k + ':plek')), F = o.F, D = Q.d; let nr = Q.n % PLEKKEN, dag = Q.n ? [0, 1, 2, 3].filter(i => i !== D)[(getal(k + Q.n) >>> 3) % 3] : 0;
  if (Wereldplek.dwing) { nr = Wereldplek.dwing.nr ?? nr; dag = Wereldplek.dwing.dag ?? dag; } const zij = g() < .5 ? -1 : 1, M = o.M, L = []; let h0 = .12 + zij * .3;
  // niet vlak naast het grote landschap van deze wereld (zuilen, kristalwoud): dan loop je daar steeds tegenaan
  if (o.groot) { const ag = atan2(...o.groot), v = atan2(sin(h0 - ag), cos(h0 - ag)); if (abs(v) < 1.05) h0 = ag + (v < 0 ? -1.05 : 1.05); }
 
  // de bijzonderheden van deze wereld, elk op hun eigen vaste plaats
  const zoek = (r1, r2, h, d, ruim) => { let b = null, bs = 1e9; for (let i = 0; i < 46; i++) { const q = r1 + g() * (r2 - r1), a = h == null ? g() * 2 * PI : h + (g() - .5) * d, x = sin(a) * q, z = cos(a) * q; let s = vlak(F, x, z); for (const l of L) { const e = hypot(l[0] - x, l[1] - z); if (e < ruim) s += 40; } if (o.groot && hypot(o.groot[0] - x, o.groot[1] - z) < 31) s += 60; if (s < bs) { bs = s; b = [x, z]; } } return b; };
  L.push(Array.isArray(Q.l) && isFinite(Q.l[0]) && isFinite(Q.l[1]) ? Q.l : zoek(40, 58, h0, .34, 36)); for (let i = 1; i < (o.open || []).length; i++) L.push(o.open[i] ? zoek(30 + i * 8 * M, 62 + i * 12 * M, null, 0, 36) : zoek(28 + i * 14 * M * M, 52 + i * 16 * M * M, null, 0, 18));
  const dicht = L[0] && !o.meer && typeof Dieper !== 'undefined' && Dieper.aan(p) ? Dieper.plekken(F, L, k, atan2(L[0][0], L[0][1])) : null; const ver = o.tocht === 'ontdek' && !dicht ? [min(o.rand * .55, 100), min(o.rand * .66, 118)] : [40, 58], [lx, lz] = L[0], hx = atan2(lx, lz); let off = [0, 0], h = hx;
  // je landt bij de plek die je koos, om de beurt aan een van de twee kanten die er het dichtst bij liggen
  if (dicht && Q.n && !Wereldplek.dwing) nr = Dieper.landing(dicht, Tocht.keuze(p), Q.n, lx, lz, hx);
  if (o.meer) { // Titan: vier plekken aan de oever van hetzelfde meer
    const a = nr * PI / 2, a0 = atan2(-o.meer[1], -o.meer[0]); off = [o.meer[0] + cos(a0 + a) * 88, o.meer[1] + sin(a0 + a) * 88]; if (!nr) off = [0, 0]; h = h0 - a; L[0] = null;
  } else if (nr || ver[0] > 58 || Q.l) { let bs = 1e9; for (let i = 0; i < 26; i++) { const a = hx + nr * PI / 2 + (g() - .5) * .8, d = ver[0] + 4 + g() * (ver[1] - ver[0] - 8), x = lx - sin(a) * d, z = lz - cos(a) * d; let s = vlak(F, x, z) * .4; for (const q of [...L.slice(1), ...Q.z.map(q => [q[1], q[2]])]) if (hypot(q[0] - x, q[1] - z) < 19) s += 60; if (o.groot) { const [gx, gz] = o.groot, u = max(0, min(1, ((gx - x) * (lx - x) + (gz - z) * (lz - z)) / (d * d))); if (hypot(gx - x, gz - z) < 33) s += 90; if (hypot(gx - x - (lx - x) * u, gz - z - (lz - z) * u) < 22) s += 50; } for (const q of L.slice(1)) if (hypot(q[0] - x, q[1] - z) > o.rand - 16) s += 30; for (const q of dicht || []) { const e = hypot(q[0] - x, q[1] - z); if (e < q[2] + 22) s += 60; if (e > o.rand - 7 - q[2]) s += 60; } if (s < bs) { bs = s; off = [x, z]; h = a; } } }
  Q.n++; Q.d = dag; Smid.bewaar(); return nu = {vast: 1, k, nr, off, dag, h, zij: nr % 2 ? -zij : zij, dicht: dicht && dicht.map(q => [q[0] - off[0], q[1] - off[1], q[2], q[3]]), yaw: h - naast(p, L[0] ? hypot(lx - off[0], lz - off[1]) : 60, nr), d: L[0] ? hypot(lx - off[0], lz - off[1]) : (ver[0] + ver[1]) / 2, L: L.map(q => q && [q[0] - off[0], q[1] - off[1]]), meer: o.meer && [o.meer[0] - off[0], o.meer[1] - off[1]]};
}
// rotsen liggen vast op de wereld. Wat buiten beeld valt, schuift gespiegeld naar het lege stuk aan de andere kant, zodat het nergens kaal is
const naar = (v, x, z, R) => { const o = v?.off; if (!o || !o[0] && !o[1]) return [x, z]; const X = x - o[0], Z = z - o[1]; return hypot(X, Z) > R && hypot(x, z) <= R ? [-o[0] - X, -o[1] - Z] : [X, Z]; };

// donkere en lichte banen in de grond, alleen kleur: een lavastroom op Venus, duinen van teerkorrels op Titan. x en z tellen vanaf de lander, de baan ligt dwars voor je na de landing
const ruis = (x, z) => { const h = (a, b) => { const s = sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), k = Math.floor(z), g = q => q * q * (3 - 2 * q), u = g(x - i), w = g(z - k); return (h(i, k) * (1 - u) + h(i + 1, k) * u) * (1 - w) + (h(i, k + 1) * (1 - u) + h(i + 1, k + 1) * u) * w; };
function tint(p, yaw) { const c = cos(yaw), e = sin(yaw), zacht = (a, b, x) => { const q = max(0, min(1, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
  if (p.wereld === 'Venus') return (x, z, k) => { const l = x * c - z * e, v = x * e + z * c, w = 9 * ruis(l * .06, v * .06) + 4 * ruis(l * .2 + 3, v * .2), m = -5 + l * .22 + .0016 * l * l, d = abs(v - m) + w - 4, f = zacht(11, 7.5, d); k.r *= 1 - .8 * f; k.g *= 1 - .84 * f; k.b *= 1 - .8 * f; };
  if (p.wereld === 'Titan') return (x, z, k) => { const l = x * c - z * e, v = x * e + z * c, q = v * .075 + l * .02 + 1.3 * ruis(l * .03, v * .03), s = q - Math.floor(q), f = zacht(.4, .7, s) * zacht(1, .9, s) * zacht(150, 60, hypot(x, z)); k.r *= 1 - .86 * f; k.g *= 1 - .89 * f; k.b *= 1 - .88 * f; };
  // Ceres: wit zout uit de diepte in aderen en vlekken, en hier en daar roestbruin. Dat bruin is echt: bij de krater Ernutet vond de sonde Dawn stoffen met koolstof
  if (p.bron === 'ceres') { const [ox, oz] = nu?.off || [0, 0], n = (a, b, d) => Rotsen.n3(a, d, b), V = [[-7, 17, 6.5], [9, 30, 8], [-20, 34, 9]]; return (x, z, k) => { const X = x + ox, Z = z + oz, l = -x * c + z * e, v = x * e + z * c, w = n(X * .11, Z * .11, 2) - .5, r = .8 * zacht(.6, .72, n(X * .03, Z * .03, 21)); k.r += (.2 - k.r) * r; k.g += (.115 - k.g) * r; k.b += (.07 - k.b) * r;
    let u = max(zacht(.05, .012, abs(n(X * .034, Z * .034, 4) - .5 + .05 * w)), zacht(.62, .7, n(X * .045, Z * .045, 13) + .12 * w)); for (const [a, b, q] of V) u = max(u, zacht(1.12, .72, hypot(l - a, v - b) / q + .9 * w)); u *= .75 + .5 * n(X * .7, Z * .7, 6); u = min(1, u); k.r += (.7 - k.r) * u; k.g += (.8 - k.g) * u; k.b += (.92 - k.b) * u; }; }
  return null; }

// ---------------------------------------------------------------- dagdeel: ochtend, laag licht, middag en avond. Waar lucht is, kleurt die mee
const meng = (a, b, f) => a.map((x, i) => x + (b[i] - x) * f);
function licht(sc, dag, p) {
  if (!dag) return sc; const z = sc.zon || [-.7, .35, .6], a = atan2(z[0], z[2]) + [0, 2.1, .9, -1.9][dag], el = [0, .24, .95, .3][dag], c = cos(el), u = {...sc, zon: [sin(a) * c, sin(el), cos(a) * c]}, som = q => q.reduce((x, y) => x + y, 0), lo = sc.lo || [0, 0, 0], hi = sc.hi || [0, 0, 0];
  if ((sc.mist || 0) > .002 && p.wereld !== 'Venus' && p.wereld !== 'Titan') { const mars = p.wereld === 'Mars', L = max(...lo, .1), warm = mars ? [.62, .5, .46] : [1, .56, .34]; // op Mars is het bij een lage zon juist blauwig rond de zon
    if (dag === 2) { u.lo = lo.map(x => min(1, x * 1.1)); u.hi = hi.map(x => min(1, x * 1.18)); } else { const f = dag === 1 ? .3 : .55; u.lo = meng(lo, warm.map(x => x * L), f); u.hi = hi.map(x => x * (dag === 1 ? .85 : .6)); if (som(hi) >= .12 && som(u.hi) < .13) u.hi = u.hi.map(x => x * .13 / som(u.hi)); u.zk = meng(sc.zk || [1, 1, 1], mars ? [.86, .95, 1.1] : [1.25, .8, .52], f); } if (sc.mk) u.mk = meng(sc.mk, u.lo, .5); }
  return u;
}

// ---------------------------------------------------------------- wat je achterlaat
const HOEVEEL = {baken: 3, paal: 6, post: 1, meter: 2, nest: 2, klus: 3};
function laat(s, soort, x, z, extra) { if (!s.vast?.vast || s.tun || !isFinite(x) || !isFinite(z)) return; const Q = van(s.p), X = round(x + s.vast.off[0]), Z = round(z + s.vast.off[1]); let l = Q.z.filter(q => !(q[0] === soort && hypot(q[1] - X, q[2] - Z) < 5)); l.push(extra == null ? [soort, X, Z] : [soort, X, Z, extra]); const te = l.filter(q => q[0] === soort).length - (HOEVEEL[soort] || 2); let weg = max(0, te); l = l.filter(q => q[0] !== soort || weg-- <= 0); Q.z = l; Smid.bewaar(); }
const mt = (k, o = {}) => new T.MeshStandardMaterial({color: k, roughness: .7, ...o}), gl = k => new T.MeshBasicMaterial({color: k});
const MODEL = {
  baken() { const g = Tocht.MODEL.baken(); g.la.material.color.set(0xffd890); g.scale.setScalar(1.25); return g; },
  meter() { const g = Tocht.MODEL.meter(); g.la.material.color.set(0x8fe8d0); return g; },
  paal: () => Klussen.model.paal(), post() { const g = Klussen.model.station(3); for (const l of g.lampen) l.color.set(0xfff4dc); g.raam.color.set(0xffd890); return g; },
  // een leeg nest: een krans van takken of staven
  nest(k) { const g = new T.Group, I = new T.InstancedMesh(new T.CylinderGeometry(.03, .08, 1.4, 5), mt(k || 0xb8a88c), 24), o = new T.Object3D; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, q = 1.6 + .25 * sin(i * 2.3); o.position.set(cos(a) * q, .3, sin(a) * q); o.rotation.set(sin(a) * 1, i, -cos(a) * 1); o.scale.setScalar(.8 + .3 * sin(i * 5)); o.updateMatrix(); I.setMatrixAt(i, o.matrix); } I.castShadow = true; g.add(I); return g; },
  // hier loste je ooit iets op: kristallen in de kleur van toen
  klus(k) { const g = new T.Group, I = new T.InstancedMesh(new T.OctahedronGeometry(.2, 0).scale(1, 3.2, 1).translate(0, .42, 0), mt(k || 0xbfe8ff, {emissive: k || 0xbfe8ff, emissiveIntensity: .45, roughness: .2, flatShading: true}), 26), o = new T.Object3D; for (let i = 0; i < 26; i++) { const a = i * 2.4, q = .8 + sqrt(i) * .62; o.position.set(cos(a) * q, 0, sin(a) * q); o.rotation.set(.35 * sin(i * 3), i, .35 * cos(i * 2)); o.scale.setScalar(.6 + .7 * abs(sin(i * 7.1))); o.updateMatrix(); I.setMatrixAt(i, o.matrix); } g.add(I); g.volg = 1; return g; }};
// neerzetten wat er van vorige keren nog staat
function terug(s, T_) {
  T = T_; if (!s.vast?.vast || s.tocht === 'eerste') return; s.oudwerk = []; Jagers.zetT(T); Tocht.zetT(T);
  for (const [soort, X, Z, ex] of van(s.p).z) { const x = X - s.vast.off[0], z = Z - s.vast.off[1], d = hypot(x, z); if (!MODEL[soort] || Tocht.wijze(s.p) && soort !== 'nest' /* een meter of een buitenpost hoort daar niet meer bij het spel */ || d > s.rand - 5 || d < (soort === 'post' ? 15 : 6) || s.decor.meer && hypot(x - s.decor.meer[0], z - s.decor.meer[1]) < s.decor.meer[2] + 1 || Dieper.raakt(s, x, z, 2)) continue;
    let g; try { g = MODEL[soort](ex); } catch (e) { console.warn('wereldplek', soort, e?.message); continue; } g.position.set(x, s.H(x, z), z); if (soort !== 'klus') g.rotation.y = (X * 7 + Z) % 6; s.S.add(g); s.land.vrij(x, z, soort === 'post' ? 5 : 2); if (soort !== 'post') Bundel.pas(T, g, []); else s.blok.push([x, z, 3.2, 1]);
    s.oudwerk.push({s: soort, x, z, g}); }
}
return {PLEKKEN, begin, kader, tint, naar, licht, laat, terug, r, zaai, klaar, getal, bron, van, get nu() { return nu; }, dwing: null};
})();
