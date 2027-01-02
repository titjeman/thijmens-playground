// Draad: de rode draad van een landing. Op Mars staat een grote oude poort in een rotswand. Drie staande ringen eromheen, steeds dieper en gevaarlijker, geven elk een toon; samen openen ze hem.
// Bij elke ring wacht een korte proef (marsproef.js), elke landing andere. Achter de poort ligt de eerste keer de vondst van deze wereld (nest.js), daarna elke ronde iets nieuws. Breng je het levend thuis, dan gaat de poort weer dicht.
// Alles ligt vast op de wereld (Wereldplek.begin vraagt plekken op), dus een toon die je hebt, heb je de volgende landing nog.
// Opslag: Smid.s.drd = {Mars: bits van de tonen die je levend thuisbracht, 7 = open, n en v: zie marsproef.js}. Wie gegrepen wordt, houdt alleen wat er al stond.
// s.dr = {x, z, h, y, V: [drie ringen], had: opgeslagen bits, bits: nu, nw: tonen van deze landing, deur: 0 dicht tot 1 open, P: de proeven, ...}
const Draad = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, floor} = Math; let T = null;
Object.assign(BT.N, {td_draad: ['Drie tonen openen de oude poort', 'Three tones open the ancient gate'], td_draadO: ['Haal wat er in de oude poort ligt', 'Fetch what lies in the ancient gate'], tdk_draad: ['Vind de drie tonen', 'Find the three tones'], tdk_draadO: ['De poort is open', 'The gate is open'],
  tu_draad: ['Uit de oude poort gehaald', 'Taken from the ancient gate'], tu_toon: ['Oude poort: {n} van 3 tonen', 'Ancient gate: {n} of 3 tones']});
const WERELD = {Mars: 1}, KL = [0xffcf70, 0x8ff5dc, 0xa9b4ff], LAWAAI = [34, 52, 80], BIJ = 3.3, CY = 3.35, naar = (a, b, dt, tau) => a + (b - a) * (1 - Math.exp(-dt / tau)), zacht = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); };
const ob = x => x && typeof x === 'object' && !Array.isArray(x), bits = k => ob(Smid.s.drd) ? (+Smid.s.drd[k] || 0) & 7 : 0, tel = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1), aan = p => !!WERELD[p.wereld] && !p.alarm, open = p => bits(p.wereld) === 7;
// u is dwars, v is vooruit
const plek = (p, u, v) => [p.x + u * p.c + v * p.q, p.z - u * p.q + v * p.c], met = p => Object.assign(p, {c: cos(p.h), q: sin(p.h)});

// ---------------------------------------------------------------- waar het staat, voor alle vier de landingsplekken hetzelfde. F: hoogte op de wereld, L: de bijzondere plekken, hx: de richting van de eerste
function plekken(F, L, k, hx) {
  const g = Wereldplek.bron(Wereldplek.getal(k + ':draad')), [lx, lz] = L[0], a0 = hx + PI / 4 + floor(g() * 4) * PI / 2, z = g() < .5 ? -1 : 1, uit = [];
  const zoek = (r1, r2, a, d, R, laag) => { let b = null, bs = 1e9; for (let i = 0; i < 70; i++) { const r = r1 + g() * (r2 - r1), h = a + (g() - .5) * d, x = lx + sin(h) * r, z = lz + cos(h) * r, y = F(x, z); let s = y * laag; for (let j = 0; j < 8; j++) for (const f of [.5, 1]) s += abs(F(x + cos(j * .785) * R * f, z + sin(j * .785) * R * f) - y); for (const l of L) if (l && hypot(l[0] - x, l[1] - z) < R + 14) s += 80; for (const o of uit) if (hypot(o[0] - x, o[1] - z) < R + o[2] + 8) s += 80; if (s < bs) { bs = s; b = [x, z, R]; } } uit.push(b); return b; };
  zoek(62, 70, a0, .3, 14, 0); zoek(25, 31, a0, .9, 5, .1); zoek(56, 64, a0 - z * PI / 2, .3, 8, .5); zoek(62, 70, a0 + z * PI / 2, .3, 9.5, 1.5); return uit;
}
// hoe breed elk ding is, om er niets anders neer te zetten: [x, z, straal]
const raakt = (s, x, z, r = 0) => !!s.dr?.ruim.some(q => hypot(q[0] - x, q[1] - z) < q[2] + r);
// zodra de landing begint, houden we de plaatsen vrij. Schuilen geeft ze terug en zet er de echte wanden neer
function voor(s, pl) {
  const D = s.vast?.draad; s.dr = null; if (!D || !aan(pl) || s.tocht === 'eerste' || s.tocht === 'blij') return; const mid = s.vast.L[0], P = D.map(([x, z]) => ({x, z, h: atan2(mid[0] - x, mid[1] - z)})); P[2].h += PI / 2 + .3; P[3].h += .9; P.forEach(met);
  s.dr = {...P[0], V: P.slice(1), k: pl.wereld, had: bits(pl.wereld), bits: bits(pl.wereld), nw: 0, ruim: D, hou: D.map(([x, z, r]) => [x, z, r, 1])}; s.blok.push(...s.dr.hou);
}
const vrijgeven = s => { const w = new Set(s.dr.hou); for (let i = s.blok.length - 1; i >= 0; i--) { const b = s.blok[i]; if (w.has(b) || !b[3] && raakt(s, b[0], b[1], b[2] * .5)) s.blok.splice(i, 1); } };

// ---------------------------------------------------------------- het gesteente: dezelfde blokken als de spleten (schuilen.js), dus geen tekenopdracht erbij
// het hol achter in de diepste kloof: een gewone verstopplek, op een vaste plaats
const hol = s => { const p = s.dr.V[2], [x, z] = plek(p, 0, -6.1); return met({x, z, h: p.h, L: 0, k: 'holte', vast: 1}); };
function stenen(s, zet, W, B, r) {
  const d = s.dr, wand = (p, u0, v0, u1, v1, h, m = 1) => { const a = plek(p, u0, v0), b = plek(p, u1, v1); s.muren.push([...a, ...b, m, p.y + h]); }, paal = (p, u, v, r = .95) => { const [x, z] = plek(p, u, v), b = [x, z, r, 1]; b.jager = 1; s.blok.push(b); };
  const blok = (p, u, v, y, a, b, c, o = {}) => zet(W, p, u, v, y, a, b, c, {los: 1, vorm: 1 /* je botst op de steen zelf */, ry: (r() - .5) * .08 + (r() < .5 ? PI : 0), ...o}), puin = (p, u, v, m) => zet(B, p, u, v, -.3, m * (.8 + .4 * r()), m * (.7 + .5 * r()), m * (.8 + .4 * r()), {ry: r() * 6});
  // de rotswand met de poort: links en rechts een massief, een latei erboven, daarachter het dak en de rug van de kamer
  for (const k of [-1, 1]) { blok(d, k * 8.5, .1, -1.6, 4.4, k > 0 ? 15.6 : 14.2, 1.7, {li: .95}); blok(d, k * 14.6, -2.4, -1.6, 2.9, k > 0 ? 9.5 : 11.4, 3); blok(d, k * 9.4, -7.4, -1.6, 4.4, 13.4, 5.6, {li: .9}); blok(d, k * 11.8, 2, -1.2, 2.3, k > 0 ? 6.2 : 4.4, 1.6); blok(d, k * 7.4, 1.7, -1, 1.2, k > 0 ? 2.4 : 3.6, 1); for (let i = 0; i < 9; i++) puin(d, k * (5.6 + r() * 11), 2.2 + r() * 2.6, .4 + 1 * r()); }
  blok(d, .3, -.1, 7.2, 5.6, 7.7, 1.75); blok(d, 0, -7, 8, 6.4, 5.4, 5.8, {li: .9}); blok(d, 0, -13, -1.6, 7.6, 14.6, 2.4, {li: .9});
  for (const k of [-1, 1]) { wand(d, k * 4.2, -.1, k * 12.4, -.1, 14, .95); wand(d, k * 12, -.5, k * 16, -.5, 11, .9); { let h = .6; for (const v of [-1, .2, 1.5]) for (const w of [2, 2.7]) h = min(h, s.H(...plek(d, k * w, v)) - d.y); const u = .55 + Math.sqrt(max(3, 13.84 - (CY - .55 - h) ** 2)); /* de ring is onderaan smaller: precies waar jij erlangs loopt */ wand(d, k * u, -.55, k * u, 1.05, 9, .5); } wand(d, k * 3.6, -1.1, k * 5.2, -1.1, 9, .5); wand(d, k * 3.7, 1.3, k * 5.3, 1.3, 9, .5); wand(d, k * 5.9, 1.8, k * 5.9, 2, 9, .65); wand(d, k * 15.2, -.5, k * 12.4, -4, 11, 1.1); wand(d, k * 12.4, -4, k * 12.4, -11.5, 11, 1.1); wand(d, k * 5.1, -2, k * 5.1, -10, 12, 1); wand(d, k * 7.2, -4, k * 7.2, -9.5, 12, 2.4); wand(d, k * 10.4, -2.6, k * 10.4, -9.8, 11, 1.8); /* massief: geen holle plek in de rots */ for (let i = 0; i < 7; i++) paal(d, k * (3 + i * 2), .1, 1.1); for (let i = 1; i < 5; i++) paal(d, k * (15.4 - i * .5), -i * 2.8, 1.6); } wand(d, -12.4, -11.6, 12.4, -11.6, 11, 1.1); wand(d, -6.4, -13.6, 6.4, -13.6, 11, 1.4); wand(d, -5, -10.4, 5, -10.4, 12, .8); for (let i = -4; i <= 4; i++) paal(d, i * 3, -13.4, 1.7);
  paal(d, 0, .2, 1.1); // de poort is te smal voor hem
  if (d.bits !== 7 || !(d.deur >= 1)) { const a = plek(d, -2.4, -1.5), b = plek(d, 2.4, -1.5); s.muren.push(d.slot = [...a, ...b, .7, d.y + 9]); }
  for (const k of [-1, 1]) for (const v of [-11, -6, -1]) s.land.vrij(...plek(d, k * 14.5, v), 3.6); /* geen losse kei tegen de rots aan */
  // 1: een vork voor een losse wand, open naar drie kanten
  { const p = d.V[0]; for (const [u, v, a, h] of [[-3, -2.2, 1.7, 4.4], [0, -2.9, 1.9, 6.6], [3.1, -2.1, 1.7, 3.5]]) blok(p, u, v, -.8, a, h, 1, {ry: -u * .13}); for (let i = 0; i < 6; i++) puin(p, (r() - .5) * 9, -1.2 - r() * 3.4, .3 + .5 * r()); wand(p, -4, -2.2, 0, -2.9, 3.6, .5); wand(p, 0, -2.9, 4, -2.1, 3, .5); for (const u of [-3.6, -1.8, 0, 1.8, 3.6]) paal(p, u, -2.6); }
  // 2 en 3: een kloof. De eerste is aan twee kanten open, de tweede loopt dood en heeft rotsen over de bovenrand
  for (const [p, l, h, dood] of [[d.V[1], 5.6, 6, 0], [d.V[2], 7.4, 7.6, 1]]) {
    const n = dood ? 5 : 4, st = l * 2 / n; for (const k of [-1, 1]) { for (let i = 0; i < n; i++) { blok(p, k * (3.35 + .2 * r()), -l + (i + .5) * st, -1, 1.25, h * (.82 + .36 * r()), st * .58, {rz: k * .04 * r()}); if (r() < .8) blok(p, k * (4.9 + .4 * r()), -l + (i + .3 + .5 * r()) * st, -.8, 1, h * (.35 + .25 * r()), st * .5); puin(p, k * (5.6 + r()), (r() - .5) * 2 * l, .4 + .5 * r()); puin(p, k * 2.35, (r() - .5) * 1.8 * l, .22 + .2 * r()); } wand(p, k * 3.2, -l + .6, k * 3.2, l - .6, h - 1.4, .6); for (let v = -l + .4; v < l; v += 1.7) paal(p, k * 3.15, v); }
    if (dood) { for (const [u, v, a, c, y] of [[.2, -1.7, 3.4, 1.5, 5.4], [-.3, 2.6, 3.3, 1.1, 5.9]]) blok(p, u, v, y, a, 1.5, c, {rz: .06 * (r() - .5)}); blok(p, 0, -l - 1.3, -1, 3.6, 7, 1.3); wand(p, -3.2, -l - .9, 3.2, -l - .9, 6, .6); for (const u of [-2, 0, 2]) paal(p, u, -l - .9); }
  }
  for (const p of d.V) s.blok.push([...plek(p, p.fu, p.fv), .75, 1]);
}

// ---------------------------------------------------------------- het oude ding zelf: donker ijzer met roest, een ronde deur van drie ringen, en drie stemvorken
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
const VORK = 4.9; function bouwVorken(s, d) {
  const k = roest(), m4 = new T.Matrix4, q = new T.Quaternion, e = new T.Euler; d.V.forEach((p, i) => { const S = Bundel.stapel(T); [p.fx, p.fz] = plek(p, p.fu, p.fv); p.fy = s.H(p.fx, p.fz); m4.compose(new T.Vector3(p.fx, p.fy, p.fz), q.setFromEuler(e.set(.05 * (i - 1), p.h, .06 * (1 - i))), new T.Vector3(1, 1, 1)); p.M = m4.clone(); const bij = (g, o) => S.bij(g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...(o.p || [0, 0, 0])), new T.Quaternion().setFromEuler(new T.Euler(...(o.r || [0, 0, 0]))), new T.Vector3(1, 1, 1))), k, [.5, .55, 0], m4);
    bij(ring(1.02, 1.5, .2, 28), {p: [0, 3.35, 0]}); for (let j = 0; j < 9; j++) { const h = j / 9 * 2 * PI; bij(new T.BoxGeometry(.3, .34, .56), {p: [sin(h) * 1.5, 3.35 + cos(h) * 1.5, 0], r: [0, 0, -h]}); } bij(new T.CylinderGeometry(.34, .62, 1.9, 6), {p: [0, .9, 0]}); bij(new T.CylinderGeometry(.95, 1.25, .5, 7), {p: [0, 0, 0]}); s.S.add(S.klaar()); });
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

// ---------------------------------------------------------------- begin van een landing, achter het laadscherm (vanuit Signaal.begin)
function begin(s, T_) {
  const d = s.dr; if (!d) return; T = T_; d.y = s.H(d.x, d.z); d.V.forEach((p, i) => { p.y = s.H(p.x, p.z); p.i = i; p.f = 0; [p.fu, p.fv] = [[0, -.4], [1.25, 0], [-1.2, -1.8]][i]; }); for (const [x, z, r] of d.ruim) s.land.vrij(x, z, r + 1);
  const L = Signaal.LIED, id = d.k, n = L.find(k => k !== id && !Nest.heeft(k) && Signaal.plekVan(k)); d.volgende = n || 'Moon'; d.zie = Nest.ZIEN[d.volgende]?.[0] ?? 0x8ff5dc; d.deur = d.bits === 7 ? 1 : 0; d.t = 0; d.puls = [0, 0, 0, 0]; d.kt = 2; d.stap = -1; d.R = [2.1, -1.8, 2.8].map((a, i) => ({a: d.bits >> i & 1 ? 0 : a, a0: a}));
  const g = d.g = new T.Group; g.position.set(d.x, d.y, d.z); g.rotation.y = d.h; bouwLijst(g); d.D = new T.Group; d.D.position.set(0, CY, -1.5); d.ringen = bouwDeur(d.D); g.add(d.D);
  // binnen: alles in een groep die pas te zien is als de poort opengaat
  const b = d.bin = new T.Group; b.add(bouwKamer(s, d)); d.bol = bouwBol(d.volgende); d.bol.position.set(0, 4.15, -7.3); b.add(d.bol); d.bg = s.b.gloed(d.zie, 7.5); d.bg.position.set(0, 4.15, -8.6); d.bg.material.opacity = .5; b.add(d.bg);
  { const S = Bundel.stapel(T), k = roest(); S.bij(new T.CylinderGeometry(.5, .8, .95, 8), k, [.5, .5, 0], {p: [0, .3, -5]}); S.bij(ring(1.95, 2.12, .08, 40), 0x9a7a52, [.35, .7, 0], {p: [0, 4.15, -7.3], r: [.5, .35, 0]}); b.add(S.klaar()); } b.visible = d.deur > 0; g.add(b); s.S.add(g); bouwVorken(s, d);
  // al het kleine licht samen: drie strepen op de ringen, 19 punten op de lijst (het lied, zoals jij het hebt) en twee strepen op elke vork
  d.li = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({fog: false}), 3 + 19 + 6); d.li.frustumCulled = false; d.o = new T.Object3D; d.kleur = new T.Color; d.m = new T.Matrix4; s.S.add(d.li);
  // vier zuilen, van ver te zien: een boven elke vork en een boven de poort
  { const z = new T.CylinderGeometry(1, 1, 1, 10, 14, true).translate(0, .5, 0), p = z.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i), f = (1 - y) ** 1.6 * min(1, y * 7); C.push(f, f, f); } z.setAttribute('color', new T.Float32BufferAttribute(C, 3)); d.zuil = new T.InstancedMesh(z, glans({vertexColors: true, side: 0}), 4); d.zuil.frustumCulled = false; d.V.forEach((p, i) => { d.o.position.set(p.fx, p.fy + 1.5, p.fz); d.o.scale.set(.15, 48, .15); d.o.updateMatrix(); d.zuil.setMatrixAt(i, d.o.matrix); }); const [x, z_] = plek(d, 0, -1); d.o.position.set(x, d.y + 13, z_); d.o.scale.set(.85, 70, .85); d.o.updateMatrix(); d.zuil.setMatrixAt(3, d.o.matrix); s.S.add(d.zuil); }
  // een draad van licht van elke vork naar de poort
  { const P = [], C = [], ix = []; d.boog = d.V.map(p => { const [x, z] = plek(d, 0, 1), A = new T.Vector3(p.fx, p.fy + VORK, p.fz), E = new T.Vector3(x, d.y + CY + 5.6, z), M = A.clone().add(E).multiplyScalar(.5); M.y += 17; return new T.QuadraticBezierCurve3(A, M, E); }); d.boog.forEach((b, i) => { const g = new T.TubeGeometry(b, 26, .075, 3), o = P.length / 3; P.push(...g.attributes.position.array); for (const q of g.index.array) ix.push(q + o); C.push(...new Array(g.attributes.position.count * 3).fill(0)); d.nd = g.attributes.position.count; }); const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(ix); d.dr_ = new T.Mesh(g, glans({vertexColors: true})); d.dr_.frustumCulled = false; s.S.add(d.dr_); }
  // de proeven, en de vonk die na een proef naar de poort vliegt
  Marsproef.begin(s, d, T); d.vonk = s.b.gloed(0xffffff, 5); d.vonk.visible = false; s.S.add(d.vonk);
  // wat je hier zoekt. De poort zelf heeft geen knop; wat erin ligt wel
  const doel = s.tocht === 'ontdek' ? 1 : 0, P0 = new T.Group; P0.position.set(d.x, d.y + 6, d.z); s.S.add(P0); { const [x, z] = plek(d, 0, 2); s.dk.push(d.pq = {s: 'exp', sg: 1, dr: 1, id: 'poort', x, z, g: P0, ver: -40, zicht: !!doel, stil: 1, doel}); }
  const [x, z] = plek(d, 0, -5), nw = !Nest.heeft(id); if (nw) { const g = Nest.model(T, id); g.position.set(x, d.y + .1, z); g.q.scale.setScalar(1.7); s.S.add(g); s.dk.push(d.buit = {s: 'exp', sg: 1, dr: 1, id: 'toon', x, z, g, ver: 1.7, stil: 1}); } else if (Marsproef.aantal() < Marsproef.M) { const i = Marsproef.aantal(), g = Marsproef.model(T, i); g.position.set(x, d.y + .82, z); g.scale.setScalar(2.1); s.S.add(g); s.dk.push(d.buit = {s: 'exp', sg: 1, dr: 1, id: 'vondst', i, x, z, g, ver: 2.4, stil: 1}); } else d.buit = s.erts(Mineralen.zeldzaam(s.p), 8 + 2 * (s.ex?.z || 0), x, z, {y: d.y + .85, vast: 1, groot: 1.3});
  d.buit.g.visible = d.deur > 0; if (!d.deur) d.buit.weg = true; licht(s, d, 0); kleuren(d);
}
// de strepen, punten en zuilen op hun plaats en in hun kleur
const _z = [0, 0, 1];
function licht(s, d, n) {
  const {o, kleur: c, li} = d; let i = 0; const zet = (M, x, y, z, a, b, e, rz, kl, f) => { o.position.set(x, y, z); o.rotation.set(0, 0, rz); o.scale.set(a, b, e); o.updateMatrix(); d.m.multiplyMatrices(M, o.matrix); li.setMatrixAt(i, d.m); li.setColorAt(i++, c.set(kl).multiplyScalar(f)); };
  d.g.updateMatrix(); d.D.updateMatrix(); const G = d.g.matrix, D = d.M1 ??= new T.Matrix4; D.multiplyMatrices(G, d.D.matrix);
  d.R.forEach((r, k) => { const [a, b, z] = [[2.93, 3.95, .5], [1.78, 2.86, .58], [.25, 1.6, .68]][k], h = r.a, m = (a + b) / 2, heb = d.bits >> k & 1; zet(D, -sin(h) * m, cos(h) * m, z, .42, (b - a) * .86, .14, h, KL[k], (heb ? 1.1 : .4) + .7 * d.puls[k]); });
  Signaal.LIED.forEach((k, j) => { const h = j / 19 * 2 * PI, a = Nest.heeft(k), f = a ? .9 + .3 * d.puls[3] : .1 + .25 * d.puls[3]; zet(G, sin(h) * 4.42, CY + cos(h) * 4.42, 1.78, .16, .34, .14, -h, a ? Nest.ZIEN[k][0] : 0x4d7f7a, f); });
  d.V.forEach((p, k) => { const heb = d.bits >> k & 1, tril = p.klinkt ? .05 * sin(n / 9) : 0; for (const u of [-1, 1]) zet(p.M, u * 1.26 + tril * u, 3.35, 0, .16, 1.15, .46, 0, KL[k], heb ? .8 : .35 + .9 * d.puls[k] + .8 * p.f); });
  li.instanceMatrix.needsUpdate = true; li.instanceColor.needsUpdate = true;
  for (let k = 0; k < 4; k++) { const heb = k < 3 && d.bits >> k & 1, f = k === 3 ? .16 + .1 * tel(d.bits) + .3 * d.puls[3] : heb ? .07 : .2 + .45 * d.puls[k] + .5 * d.V[k].f; d.zuil.setColorAt(k, c.set(k === 3 ? Signaal.KLEUR : KL[k]).multiplyScalar(f)); } d.zuil.instanceColor.needsUpdate = true;
}
// de draden: zwak zolang een toon ontbreekt, helder als je hem hebt
function kleuren(d) { const a = d.dr_.geometry.attributes.color; for (let k = 0; k < 3; k++) { d.kleur.set(KL[k]).multiplyScalar(d.bits >> k & 1 ? .55 : .1); for (let j = 0; j < d.nd; j++) a.setXYZ(k * d.nd + j, d.kleur.r, d.kleur.g, d.kleur.b); } a.needsUpdate = true; }

// ---------------------------------------------------------------- elke tel
const jaagt = s => !!s.ex?.J?.some(j => j.st === 'jaagt'), pan = (s, x, z) => -sin(atan2(x - s.x, z - s.z) - s.yaw) * .85;
// hij hoort het. De eerste toon maakt hem wakker, elke volgende brengt hem dichterbij
function lawaai(s, r) { const e = s.ex; if (!e?.J?.length || s.schrik) return; if (e.fz >= 3) Schuilen.hoor(s, e, s.x, s.z, r); else if (!(e.fz > 0)) { e.v0 = min(e.v0 ?? 99, (e.k || 0) + 5); const q = e.vloop; /* welk verloop deze landing ook heeft (jagerverloop.js) */ if (q?.t > 0) q.t = min(q.t, 5); if (q?.k === 'terug') q.n = max(q.n || 0, 165); } }
// de poort en de vorken roepen om de beurt, elk uit hun eigen richting: wat je hebt klinkt bij de poort, wat ontbreekt klinkt waar je het moet halen
function roep(s, d, dt) {
  if ((d.kt -= dt) > 0) return; d.stap = (d.stap + 1) % 4; d.kt = d.stap === 3 ? 3.4 : .62; const k = d.stap; if (jaagt(s) || s.schuil?.in) return; if (k === 3) { const a = hypot(d.x - s.x, d.z - s.z); d.puls[3] = 1; Klank.opzij(pan(s, d.x, d.z), () => Klank.dreun(.45 * max(0, 1 - a / 130))); return; }
  const q = d.bits >> k & 1 ? d : {x: d.V[k].fx, z: d.V[k].fz}, a = hypot(q.x - s.x, q.z - s.z); d.puls[k] = 1; if (a < 150 && !d.V.some(p => p.klinkt)) Signaal.toon(k, {v: .03 + .13 * max(0, 1 - a / 110) ** 1.4, pan: pan(s, q.x, q.z), lang: 2.2});
}
function vork(s, d, p) {
  const i = p.i, P = d.P; p.klinkt = P.nu?.p === p; if (d.bits >> i & 1 || P.nu || s.rijdt || s.schrik || s.schuil?.in) return; const bij = hypot(p.fx - s.x, p.fz - s.z) < BIJ; if (!bij) return void (p.uit = 0);
  if (!p.uit) { p.uit = 1; Marsproef.start(s, d, p); Signaal.toon(i, {v: .24, lang: 2}); lawaai(s, LAWAAI[i] * .5); }
}
// een toon erbij: hij vliegt naar de poort en draait daar zijn ring recht
function raak(s, d, p) { const i = p.i; d.bits |= 1 << i; d.nw |= 1 << i; p.klinkt = false; p.f = 0; if (d.vl) d.R[d.vl.i].t = 0; /* de vorige toon was nog onderweg: die komt ook gewoon aan */ d.vl = {i, t: 0}; Signaal.toon(i, {v: .34, lang: 4.5}); Signaal.toon(i, {v: .12, na: .1, lang: 5}); navigator.vibrate?.([40, 40, 160]); s.beef = max(s.beef || 0, .05); if (s.ov) s.ov.kennis += 2; lawaai(s, LAWAAI[i] + 10); kleuren(d); Veld.knop(); }
const VLUCHT = 2.6;
function tik(s, dt, n) {
  const d = s.dr; if (!d?.g || s.af || s.tun) return; const a = hypot(d.x - s.x, d.z - s.z); for (let i = 0; i < 4; i++) d.puls[i] = max(0, d.puls[i] - dt * 1.1); if (dt > 0) roep(s, d, dt); for (const p of d.V) vork(s, d, p); { const p = Marsproef.tik(s, d, dt, n, !!s.schrik || !!s.schuil?.in); if (p) raak(s, d, p); }
  if (d.vl) { const o = d.vl; o.t += dt; const u = min(1, o.t / VLUCHT); d.vonk.visible = true; d.boog[o.i].getPoint(zacht(u), d.vonk.position); d.vonk.material.color.set(KL[o.i]); if (u >= 1) { d.vonk.visible = false; d.vl = null; d.R[o.i].t = 0; d.puls[3] = 1; Klank.opzij(pan(s, d.x, d.z), () => Klank.dreun(max(.12, .8 - a / 130))); } }
  d.R.forEach((r, i) => { if (r.t != null && r.t < 1) { r.t = min(1, r.t + dt / 2.4); r.a = r.a0 * (1 - zacht(r.t)); if (r.t === 1) Signaal.toon(i, {v: .04 + .16 * max(0, 1 - a / 110), pan: pan(s, d.x, d.z)}); } });
  // drie ringen recht: hij gaat pas open als jij het kunt zien
  if (d.bits === 7 && !d.vl && !d.gaat && d.deur < 1 && d.R.every(r => r.a === 0) && a < 34 && (a < 12 || cos(atan2(d.x - s.x, d.z - s.z) - s.yaw) > .75)) { d.gaat = 1; d.t = 0; for (const i of [0, 1, 2]) Signaal.toon(i, {v: .24, na: i * .28, lang: 5}); navigator.vibrate?.([80, 60, 80, 60, 400]); d.bin.visible = d.buit.g.visible = true; }
  if (d.gaat && d.deur < 1) { d.t += dt; d.puls.fill(1); const u = zacht((d.t - 1.1) / 3.4); if (d.t > 1.1 && (d.st = (d.st || 0) - dt) < 0) { d.st = .55; Klank.opzij(pan(s, d.x, d.z), () => Klank.dreun(max(.2, .9 - a / 60))); s.beef = max(s.beef || 0, .09 * max(0, 1 - a / 40)); } d.deur = min(.9999, u); if (d.t > 4.5) { d.deur = 1; if (d.slot) { s.muren.splice(s.muren.indexOf(d.slot), 1); d.slot = null; } d.buit.weg = false; lawaai(s, 60); } }
  d.D.position.x = 8 * d.deur; d.ringen.forEach((m, i) => { m.rotation.z = d.R[i].a - 8 * d.deur / 3.95; m.visible = d.deur < 1; }); if (d.deur >= 1) for (const r of d.R) r.a = 0;
  if (d.deur > 0) { d.bin.visible = a < 95; if (d.bol.material.map) d.bol.material.map.offset.x = n / 60000 % 1; else d.bol.rotation.y = 0; const w = d.weg_ != null ? min(1, (d.weg_ += dt) / 1.5) : 0; d.bg.material.opacity = .42 + .1 * sin(n / 900) + .35 * w; d.bol.scale.setScalar(1 + .22 * zacht(w)); if (d.buit.g.q && !d.buit.weg) d.buit.g.q.rotation.y += dt * .7; }
  if (d.deur >= 1 && d.buit.weg && !d.pak) gepakt(s, d); licht(s, d, n);
}
// je hebt wat erin lag. Alleen levend thuis telt het (Nest.thuis)
function gepakt(s, d) { d.pak = 1; d.weg_ = 0; const o = s.opd; if (o?.w === 'draad' && !o.klaar) { o.klaar = 1; Tocht.bereikt(s); Klank.klaar(); } lawaai(s, 80); for (const i of [0, 1, 2]) Signaal.toon(i, {v: .16, na: .2 + i * .3, lang: 4}); }
function doe(s, q) { if (q.id === 'vondst') { q.weg = true; q.g.visible = false; s.ov.kennis += 8; s.buk = 1; s.huis = (s.duurt || 0) + 26; Klank.binnen(2); navigator.vibrate?.([20, 50, 40]); s.bij = null; Marsproef.pak(s, q.i); return; } if (q.id !== 'toon') return; const k = s.dr.k; q.weg = true; q.g.visible = false; s.relik = k; s.ov.kennis += 8; s.buk = 1; s.huis = (s.duurt || 0) + 26; Klank.binnen(2); navigator.vibrate?.([20, 50, 40]); s.meldw(BT.t('sgThuis', {n: BT.t('rel_' + k)}), 4600); s.bij = null; Veld.knop(); }
// levend terug: de tonen van deze landing blijven. Heb je ook wat erachter lag, dan gaat de poort weer dicht en begint een nieuwe ronde
function thuis(s) { const d = s.dr; if (!d || !d.nw && !d.pak) return; if (!ob(Smid.s.drd)) Smid.s.drd = {}; Smid.s.drd[d.k] = d.pak ? 0 : bits(d.k) | d.nw; Marsproef.thuis(s); Smid.bewaar(); }
const gedaan = s => s.marsvondst != null ? BT.t('mvNw', {n: Marsproef.naam(s.marsvondst), a: s.marsvondst + 1, m: Marsproef.M}) : s.dr?.nw && !(s.opd?.w === 'draad' && s.opd.klaar) ? BT.t('tu_toon', {n: tel(s.dr.bits)}) : '';
const tekst = (k, o) => BT.t(k + '_draad' + (o ? 'O' : ''));
return {WERELD, KL, aan, open, bits, plekken, raakt, voor, vrijgeven, hol, stenen, begin, tik, doe, raak, thuis, gedaan, tekst, plek};
})();
