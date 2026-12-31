// Dieper: drie dichte plekken op Mars. Je ziet ze vanaf je eerste landing, maar je komt er pas in met gereedschap dat je thuis maakt, en wat erin ligt heb je nodig voor het volgende gereedschap.
//   a  een lavabuis onder een ingestort dak: eruit klimmen lukt alleen met een lier (Uitrusting.ONTWIKKEL.lier). Binnen: grotkristal en titanium
//   b  een hol achter een plaat hard gesteente: eerst een kernboor (ONTWIKKEL.kernboor, vraagt grotkristal). Binnen: sideriet, dus koolstof
//   c  een kloof waar de zon nooit komt: eerst een warmer pak (Smid.lvl('warm') >= 2, vraagt koolstof). Binnen: zuivere zwavel, voor een nog beter pak en voor accu's
// Er is niets op te lossen. Binnen is het elke landing anders: andere gangen, de buit ergens anders, een ander gevaar en een andere weg naar buiten.
// De plek zelf ligt vast op de wereld (Wereldplek.begin vraagt plekken op). Binnen is een gewone grot (grot.js), helemaal klaargezet achter het laadscherm.
// Opslag: Smid.s.dpr = {a: {g: 1 van dichtbij gezien, n: keer binnen geweest, l: vorige gevaar, o: 1 opengeboord}, b: ..., c: ...}
// s.dp = {l: [plekken], ruim: [[x, z, straal]]}. Een plek: {k, x, z, h, open, q, K, plan: indeling(...), ...}
const Dieper = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, floor} = Math, t_ = (...a) => BT.t(...a), WERELD = {Mars: 1}, KEYS = ['a', 'b', 'c'], RUIM = {a: 5.5, b: 7, c: 7}; let T = null;
Object.assign(BT.N, {
  dpr_a: ['Lavabuis', 'Lava tube'], dpr_b: ['Harde wand', 'Hard rock face'], dpr_c: ['Vrieskloof', 'Frozen gorge'], dpr_va: ['een lavabuis', 'a lava tube'], dpr_vb: ['een hol achter hard gesteente', 'a cave behind hard rock'], dpr_vc: ['een vrieskloof', 'a frozen gorge'],
  dpr_da: ['Te diep: lier nodig', 'Too deep: needs a winch'], dpr_db: ['Te hard: kernboor nodig', 'Too hard: needs a core drill'], dpr_dc: ['Te koud: warmer pak nodig', 'Too cold: needs a warmer suit'], dpr_in: ['Laat je zakken', 'Lower yourself'], dpr_inb: ['Naar binnen', 'Go inside'], dpr_boor: ['Openboren', 'Drill it open'], dpr_bezig: ['De boor draait', 'Drilling'], dpr_vol: ['Ingestort', 'Caved in'],
  dpr_ma: ['Maak thuis een lier', 'Build a winch at home'], dpr_mb: ['Maak thuis een kernboor', 'Build a core drill at home'], dpr_mc: ['Maak je pak warmer', 'Make your suit warmer'], dpr_los: ['De boor is erdoor', 'The drill is through'], dpr_val: ['De terugweg is dicht. Volg het licht', 'The way back is blocked. Follow the light'], dpr_kou: ['Koude mist. Loop door', 'Cold mist. Keep moving'],
  ut_lier: ['Lier met lamp', 'Winch with lamp'], utt_lier: ['Hiermee daal je af in een ingestorte lavabuis op Mars, en kom je er ook weer uit.', 'Lets you go down into a collapsed lava tube on Mars, and back up again.'], pr_ut_lier: ['Daalt af in een lavabuis', 'Goes down a lava tube'],
  ut_kernboor: ['Kernboor', 'Core drill'], utt_kernboor: ['Een boor met een kop van grotkristal. Hij gaat door de harde wand op Mars.', 'A drill tipped with cave crystal. It gets through the hard rock face on Mars.'], pr_ut_kernboor: ['Boort door hard gesteente', 'Drills through hard rock']});
const ob = x => x && typeof x === 'object' && !Array.isArray(x), boek = k => { const b = ob(Smid.s.dpr) ? Smid.s.dpr : (Smid.s.dpr = {}); return ob(b[k]) ? b[k] : (b[k] = {}); };
const aan = p => !!p && !!WERELD[p.wereld] && !p.alarm;
// heb je wat hiervoor nodig is
const HEB = {a: () => Uitrusting.heeft('lier'), b: () => Uitrusting.heeft('kernboor'), c: () => Smid.lvl('warm') >= 2}, MAAK = {a: 'ut:lier', b: 'ut:kernboor', c: 'pak:warm'}, PLAAT = {a: 'u_lier', b: 'u_kernboor', c: 'helm'};
const kan = k => !!HEB[k]();
// het deel van wat je daar vindt, voor de werkplaats (maken.js): die noemt Mars pas als je er ook echt bij kunt
const STOF = {a: {kristal: .35, titaan: .2}, b: {koolstof: .4}, c: {zwavel: .35, kristal: .35}}, deel = (p, s) => aan(p) ? max(0, ...KEYS.map(k => STOF[k][s] && kan(k) ? STOF[k][s] : 0)) : 0;

// ---------------------------------------------------------------- waar ze liggen, voor alle vier de landingsplekken hetzelfde. F: hoogte op de wereld, L: bijzondere plekken, D: de oude poort en zijn vorken, hx: de richting van de eerste plek
// De lavabuis ligt zo dat je hem op je allereerste landing recht voor je ziet, op ruim dertig meter. De harde wand ligt verder, de vrieskloof het verst
function plekken(F, L, D, k, hx) {
  const g = Wereldplek.bron(Wereldplek.getal(k + ':dicht')), [lx, lz] = L[0], uit = [], a0 = D ? atan2(D[0][0] - lx, D[0][1] - lz) + PI : hx + PI / 4;
  // de vier landingsplekken liggen om de eerste plek heen (wereldplek.js)
  const land = [0, 1, 2, 3].map(i => [lx - sin(hx + i * PI / 2) * 49, lz - cos(hx + i * PI / 2) * 49]);
  const zoek = (r1, r2, a, d, R) => { let b = null, bs = 1e9; for (let i = 0; i < 90; i++) { const r = r1 + g() * (r2 - r1), h = a + (g() - .5) * d, x = lx + sin(h) * r, z = lz + cos(h) * r, y = F(x, z); let s = 0; for (let j = 0; j < 8; j++) for (const f of [.5, 1]) s += abs(F(x + cos(j * .785) * R * f, z + sin(j * .785) * R * f) - y); for (const q of land) s += 8 * max(0, 21 + R - hypot(q[0] - x, q[1] - z)); for (const l of L) if (l && hypot(l[0] - x, l[1] - z) < R + 13) s += 90; for (const o of [...(D || []), ...uit]) if (hypot(o[0] - x, o[1] - z) < R + o[2] + 7) s += 90; if (s < bs) { bs = s; b = [x, z, R]; } } uit.push(b); };
  zoek(23, 30, hx - 2.51, .5, RUIM.a); zoek(52, 66, a0, 1.1, RUIM.b); zoek(80, 96, a0 + .9, 2.6, RUIM.c); return uit;
}
const raakt = (s, x, z, r = 0) => !!s.dp?.ruim.some(q => hypot(q[0] - x, q[1] - z) < q[2] + r);
// zodra de landing begint, houden we de plaatsen vrij
function voor(s, p) {
  const D = s.vast?.dicht; s.dp = null; if (!D || !aan(p) || s.tocht === 'eerste' || s.tocht === 'blij') return; const mid = s.vast.L[0];
  s.dp = {ruim: D, hou: D.map(([x, z, r]) => [x, z, r, 1]), l: D.map(([x, z], i) => ({k: KEYS[i], x, z, h: atan2(mid[0] - x, mid[1] - z)}))}; s.blok.push(...s.dp.hou);
}

// ---------------------------------------------------------------- de indeling van binnen. Alleen rekenwerk, zodat een test duizend grotten kan narekenen (diepertest.py)
const VORM = {a: [2, 4, {r0: 3.6, r1: 2.6, h0: 5}], b: [3, 3, {r0: 3.8, r1: 2.2, h0: 4.6}], c: [2, 4, {r0: 4.4, r1: 3, h0: 6}]};
// alle zalen die je vanaf i kunt halen zonder door zaal `zonder` te gaan, met hoe ver ze zijn
const bereik = (P, i, zonder = -1) => { const v = {[i]: 0}, l = [i]; while (l.length) { const a = l.shift(); for (const b of P.Z[a].b) if (b !== zonder && !(b in v)) { v[b] = v[a] + 1; l.push(b); } } return v; };
function pad(P, a, b, zonder = -1) { const v = bereik(P, b, zonder), l = [a]; if (!(a in v)) return null; while (l.at(-1) !== b) { const q = l.at(-1); l.push(P.Z[q].b.filter(i => i in v).sort((i, j) => v[i] - v[j])[0]); } return l; }
// r: toeval, n: hoe vaak je hier al binnen was, vorig: het gevaar van toen, jager: kan er een jager in deze landing
function indeling(k, r, n = 0, vorig = '', jager = true) {
  const [kol, rij, o] = VORM[k]; let P, uit2 = -1, in_; for (let i = 0; i < 60; i++) { P = Grot.plan(kol, rij, floor(r() * 99999), o); in_ = bereik(P, P.diep, 0); uit2 = -1; if (P.ver[P.diep] < 4 || P.ver[P.diep] > 6 || P.N.length < 3) continue;
    // de tweede uitgang: een zaal die je vanuit de diepste zaal altijd haalt, ook als de weg langs de ingang dicht is
    const l = Object.keys(in_).map(Number).filter(q => in_[q] >= 1 && in_[q] <= 3 && P.ver[q] >= 2); if (l.length) { uit2 = l[floor(r() * l.length)]; break; } }
  if (uit2 < 0) uit2 = P.diep;
  // welk gevaar: de eerste keer één, vast per plek. Daarna elke keer een ander, en vanaf de vierde keer twee tegelijk
  const kies = ['instort', 'nevel', ...(jager ? ['jager'] : [])], eerst = {a: 'instort', b: jager ? 'jager' : 'instort', c: 'nevel'}[k], gev = []; if (!n) gev.push(eerst); else { const l = kies.filter(q => q !== vorig); gev.push(l[floor(r() * l.length)]); if (n >= 3) { const m = kies.filter(q => q !== gev[0]); gev.push(m[floor(r() * m.length)]); } }
  const schud = l => { for (let i = l.length - 1; i > 0; i--) { const j = floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }, zij = schud(P.Z.map((q, i) => i).filter(i => i && i !== P.diep)), meer = gev.length > 1 ? 1 : 0;
  // de buit: [zaal, soort, hoeveel, ader]. Het beste ligt altijd in de diepste zaal en moet je loshakken, en dat hoor je ver
  const B = {a: [[0, 'marsilmeniet', 3], [1, 'grotkristal', 1], [2, 'opaal', 4], ['d', 'grotkristal', 3 + meer, 1]], b: [[0, 'sideriet', 4], [1, 'sideriet', 4], [2, 'grotkristal', 1], ['d', 'sideriet', 9 + 3 * meer, 1]], c: [[0, 'marszwavel', 3], [1, 'grotkristal', 2], [2, 'sideriet', 4], ['d', 'marszwavel', 6 + 2 * meer, 1], ['d', 'grotkristal', 2 + meer]]}[k].map(([z, ...q]) => [z === 'd' ? P.diep : zij[z % zij.length], ...q]);
  const weg = pad(P, 0, P.diep), nevel = gev.includes('nevel') ? schud(weg.slice(1)).slice(0, 2 + meer) : [];
  // valt het dak van de gang in, dan is alleen de ingang dicht. Alles wat je vanuit de diepste zaal haalt blijft open, en daar hoort de tweede uitgang bij
  const prop = gev.includes('instort') ? P.Z[0].b.filter(b => b in in_) : []; return {P, uit2, gev, buit: B, nevel, prop, licht: pad(P, P.diep, uit2, 0) || [P.diep]};
}

// ---------------------------------------------------------------- hoe ze er buiten uitzien
const staal = 0x8c949b, oranje = 0xe9582c, donker = 0x2c2f33;
// de lier: drie poten over het gat, een trommel met kabel en een lamp eronder
function lier(H, dik = 1) {
  const S = Bundel.stapel(T), top = new T.Vector3(0, 4.3, 0), Y = new T.Vector3(0, 1, 0), q = new T.Quaternion, m = new T.Matrix4; for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5, v = new T.Vector3(cos(a) * 3.25, H(cos(a) * 3.25, sin(a) * 3.25) - .1, sin(a) * 3.25), d = top.clone().sub(v), l = d.length(); m.compose(v.clone().add(top).multiplyScalar(.5), q.setFromUnitVectors(Y, d.normalize()), new T.Vector3(1, 1, 1)); S.bij(new T.CylinderGeometry(.07 * dik, .1 * dik, l, 8), 0xe6e3dc, [.5, .1, 0], m.clone()); S.bij(new T.CylinderGeometry(.24, .3, .12, 12), donker, [.8, 0, 0], {p: v.toArray()}); }
  S.bij(new T.CylinderGeometry(.3 * dik, .3 * dik, .7 * dik, 18).rotateZ(PI / 2), oranje, [.45, .1, 0], {p: [0, 4.05, 0]}); for (const x of [-.4, .4]) S.bij(new T.CylinderGeometry(.42 * dik, .42 * dik, .06 * dik, 18).rotateZ(PI / 2), staal, [.35, .6, 0], {p: [x * dik, 4.05, 0]}); S.bij(new T.CylinderGeometry(.025 * dik, .025 * dik, 4.2, 6), 0xd8d2c4, [.6, .2, 0], {p: [0, 1.9, .28]}); S.bij(new T.CylinderGeometry(.2 * dik, .32 * dik, .3 * dik, 14), oranje, [.45, .1, 0], {p: [0, .35, .28]}); return S.klaar();
}
// de kernboor: een zware boor op een slede, met de kop in de wand
function boor() {
  const S = Bundel.stapel(T); for (const x of [-.45, .45]) S.bij(new T.BoxGeometry(.16, .16, 2.4), donker, [.7, .2, 0], {p: [x, .1, 0]}); S.bij(new T.BoxGeometry(1, .7, 1.3), oranje, [.45, .1, 0], {p: [0, .62, .35]}); S.bij(new T.BoxGeometry(.7, .3, .5), 0xe6e3dc, [.5, .1, 0], {p: [0, 1.1, .6]}); S.bij(new T.CylinderGeometry(.17, .17, 1.5, 14).rotateX(PI / 2), staal, [.3, .7, 0], {p: [0, .85, -.9]}); S.bij(new T.CylinderGeometry(.27, .22, .3, 12).rotateX(PI / 2), 0xffd98a, [.2, .3, 0], {p: [0, .85, -1.6]}); return S.klaar();
}
// een bordje van licht boven een dichte plek: wat je ervoor nodig hebt
function bord(k) {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 128; const tk = i => { x.clearRect(0, 0, 128, 128); x.fillStyle = '#1b1210e0'; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.lineWidth = 6; x.strokeStyle = '#ffb46a'; x.setLineDash([17, 10]); x.stroke(); if (i) x.drawImage(i, 24, 24, 80, 80); }; tk();
  const t = new T.CanvasTexture(c), i = new Image; t.colorSpace = T.SRGBColorSpace; i.onload = () => { tk(i); t.needsUpdate = true; }; i.src = `ic/${PLAAT[k]}.webp`; const o = new T.Sprite(new T.SpriteMaterial({map: t, transparent: true, depthWrite: false, fog: false})); o.renderOrder = 4; return o;
}
const keien = (d, m, l, fijn = 2) => Klussen.keien(T, Grond.blokvorm(T, d, fijn), m, l), kleur = (s, r, g, b) => { const m = s.land.rots(0, {vlak: true}); m.color.setRGB(r, g, b); return m; };
const wereld = (o, u, v) => { const c = cos(o.h), q = sin(o.h); return [o.x + u * c + v * q, o.z - u * q + v * c]; };
const BUITEN = {
  a(s, o, g) { const R = 3, {gat, rand, steen} = Plekopen.hulp; g.add(gat(s, o.x, o.z, R, s.sc.gb || [.5, .4, .3]), rand(s, o.x, o.z, R, 14, .92, steen(s, .74), .22)); s.blok.push([o.x, o.z, 3.1, 1]); o.ver = 5; if (o.open) g.add(lier((x, z) => s.H(o.x + x, o.z + z) - s.H(o.x, o.z))); },
  b(s, o, g) {
    const f = 1.35, e = Klussen.model.ingang(s, 2); e.scale.setScalar(f); g.add(e); for (const [u, v, r] of [[0, -2.7, 2.7], [-3.5, -.7, 1.6], [3.5, -.7, 1.6]]) s.blok.push([...wereld(o, u, v), r, 1]);
    // de plaat: grijsblauw en glad tussen al het rood, met de krassen van een boor die het niet redde
    const P = o.plaat = new T.Group, m = kleur(s, .13, .16, .2), v = new T.SphereGeometry(2.6, 24, 14), a = v.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), l = 1 + .03 * sin(Y * 5 + X) + .04 * sin(X * 3 + Y * 2); a.setXYZ(i, X * l, Y * l, max(-.3, min(.62, Z * .5)) + .05 * sin(Y * 7 + X * .8) + .04 * sin(X * 6 - Y * 3)); } v.computeVertexNormals(); const p = new T.Mesh(v, m); p.position.set(0, 1.45, .5); p.castShadow = p.receiveShadow = true; P.add(p);
    const K = Bundel.stapel(T); for (const [x, y, r] of [[-.7, 1.7, .26], [.15, 1.35, .3], [.85, 1.9, .2]]) K.bij(new T.CircleGeometry(r, 16), 0x14171b, [.9, 0, 0], {p: [x, y, 1.23]}); for (let i = 0; i < 9; i++) K.bij(new T.PlaneGeometry(.5 + .3 * sin(i * 3) ** 2, .035), 0xb9c4cc, [.5, .3, 0], {p: [-.9 + i * .23, .75 + .5 * abs(sin(i * 2.1)), 1.24], r: [0, 0, .5 + .3 * sin(i)]}); P.add(K.klaar()); g.add(P); P.visible = !o.los; o.ver = 4.4; o.voor = 2.2;
    if (o.open) { o.boor = boor(); g.add(o.boor); o.boor.position.set(o.los ? 2.6 : 0, 0, o.los ? 2.8 : 3.2); if (o.los) o.boor.rotation.y = -.8; s.blok.push(o.bb = [...wereld(o, o.los ? 2.6 : 0, o.los ? 2.8 : 3.2), .8, 1]); if (!o.los) o.ver = 6; } },
  c(s, o, g) {
    const f = 1.3, e = Klussen.model.ingang(s, 2); e.scale.set(f * .8, f * 1.25, f); g.add(e); for (const [u, v, r] of [[0, -2.6, 2.4], [-2.7, -.6, 1.5], [2.7, -.6, 1.5]]) s.blok.push([...wereld(o, u, v), r, 1]); const l = [], N = 34, p = new Float32Array(N * 3);
    // rijp van bevroren koolzuur rond de ingang, en koude lucht die over de grond naar buiten kruipt
    for (let i = 0; i < 16; i++) { const u = (i / 15 - .5) * 8.4, v = .9 + 1.5 * sin(i * 2.7) ** 2 + abs(u) * .12, k = .28 + .34 * sin(i * 1.9) ** 2, [x, z] = wereld(o, u, v); l.push([u, s.H(x, z) - s.H(o.x, o.z) + .02, v, 0, i * 1.7, k * 1.5, k * .5, k * 1.3]); } const w = keien(22, kleur(s, .86, .93, 1), l, 1); w.castShadow = false; g.add(w);
    for (let i = 0; i < N; i++) p.set([(i * .618 % 1 - .5) * 6, .3 + .7 * (i * .377 % 1), .6 + 4 * (i * .271 % 1)], i * 3); const G = new T.BufferGeometry; G.setAttribute('position', new T.BufferAttribute(p, 3)); const pt = o.mist = new T.Points(G, new T.PointsMaterial({size: 2.4, map: s.b.gloedT(), color: 0xd8ecff, transparent: true, opacity: .2, depthWrite: false})); g.add(pt); o.ver = 3.6; o.voor = 1.8; }
};
function begin(s, T_) {
  const d = s.dp; if (!d) return; T = T_; Plekopen.hulp.zetT(T); Vulling.zetT(T); const w = new Set(d.hou); for (let i = s.blok.length - 1; i >= 0; i--) { const b = s.blok[i]; if (w.has(b) || !b[3] && raakt(s, b[0], b[1], b[2] * .5)) s.blok.splice(i, 1); } for (const [x, z, r] of d.ruim) s.land.vrij(x, z, r + .5);
  for (const o of d.l) {
    const b = boek(o.k), g = o.g = new T.Group; o.open = kan(o.k); o.los = o.k !== 'b' || !!(o.open && b.o); o.f = 0; o.y = s.H(o.x, o.z); g.position.set(o.x, o.y, o.z); if (o.k !== 'a') g.rotation.y = o.h; BUITEN[o.k](s, o, g); s.S.add(g); const [x, z] = wereld(o, 0, o.voor || 0), P0 = new T.Group; P0.position.set(x, s.H(x, z), z); s.S.add(P0);
    o.q = {s: 'exp', di: o, id: 'dieper', x, z, g: P0, ver: o.ver, stil: 1}; s.dk.push(o.q); if (!o.open) { o.bord = bord(o.k); o.bord.position.set(o.x, o.y + 5, o.z); o.bord.material.opacity = 0; s.S.add(o.bord); }
    // een lichtzuil zolang je hem nog nooit van dichtbij zag, en zodra je erin kunt en er nog nooit was
    if (o.k === 'a' && !b.g || o.open && !b.n) { o.q.zicht = true; Veld.baken(o.q); } }
}

// ---------------------------------------------------------------- van binnen. Alles staat klaar voordat je de landing ziet
async function klaar(s, even, f) {
  const d = s.dp; if (!d || !T) return; Grot.zetT(T); const J = !!s.ex?.jager && !!s.ex.J && !(s.ex.soort?.sc > 2);
  for (const o of d.l) { if (!o.open) continue; const b = boek(o.k), r = Wereldplek.bron(Wereldplek.getal(o.k + ':dieper:' + s.zaad)); o.r = r; o.plan = indeling(o.k, r, Dieper.dwing?.n ?? (+b.n || 0), b.l, J && Dieper.dwing?.jager !== 0); if (Dieper.dwing?.gev) { const n = Dieper.dwing.gev; for (let i = 0; i < 200 && o.plan.gev.join() !== n; i++) o.plan = indeling(o.k, r, n.includes(',') ? 9 : 1, '', J); }
    zaalklaar(s, o); await even(f); const G = o.K.G; o.K.dk = o.K.vul(G); G.g.visible = false; for (const q of o.K.dk) if (q.g) q.g.visible = false; await even(f); }
}
const WAND = {a: [[.27, .17, .13], [0xffd98a, 0x8a4a12, 0xffa63a]], b: [[.4, .3, .26], [0xe8c9a0, 0x7a4a2a, 0xe08a4a]], c: [[.42, .47, .54], [0xfff6b0, 0xb89a20, 0xe8d23a]]}, DAG = 0xffd9b0;
function zaalklaar(s, o) {
  const {P, uit2, gev, prop, nevel, licht} = o.plan, [wand, kl] = WAND[o.k], jager = gev.includes('jager'), E = {P, kleur: wand, kl, li: [], naam: t_('dpr_v' + o.k), jager, klaar: G => binnen(s, o, G)}, G = Grot.maak(T, s, 0, E); o.K = {T, E, G, klaar: 1};
  s.S.add(G.g); const pl = (i, k, st, r, y) => { const q = P.Z[i], l = new T.PointLight(k, st, r, 1.6); l.position.set(q.x, G.H(q.x, q.z) + y, q.z); G.g.add(l); return l; }; pl(P.diep, kl[2], 30, 17, 2.6); o.li2 = pl(uit2, DAG, 34, 16, 4);
  // twee bundels daglicht: waar je binnenkwam en waar je er ook uit kunt
  { const v = new T.CylinderGeometry(.75, 1.5, 7, 20, 6, true).translate(0, 3.4, 0), a = v.attributes.position, c = []; for (let i = 0; i < a.count; i++) { const h = max(0, a.getY(i) / 7); c.push(h, h, h); } v.setAttribute('color', new T.Float32BufferAttribute(c, 3)); const I = o.bundel = new T.InstancedMesh(v, new T.MeshBasicMaterial({color: 0x4e3c2b, vertexColors: true, transparent: true, side: 2, depthWrite: false, blending: T.AdditiveBlending}), 2), m = new T.Matrix4; [0, uit2].forEach((i, j) => { const q = P.Z[i]; I.setMatrixAt(j, m.makeTranslation(q.x, G.H(q.x, q.z), q.z)); }); I.frustumCulled = false; G.g.add(I); }
  // het spoor van de diepste zaal naar de tweede uitgang: licht op als de terugweg dichtvalt
  if (prop.length) { const L = []; for (let i = 1; i < licht.length; i++) { const a = P.Z[licht[i - 1]], b = P.Z[licht[i]], m = P.Z.m[licht[i - 1] + '|' + licht[i]]; for (const [p, q] of [[[a.x, a.z], m], [m, [b.x, b.z]]]) { const n = Math.ceil(hypot(q[0] - p[0], q[1] - p[1]) / 2.2); for (let j = 0; j < n; j++) L.push([p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]); } } if (!L.length) L.push([P.Z[uit2].x, P.Z[uit2].z]);
    const I = o.spoor = new T.InstancedMesh(new T.OctahedronGeometry(.11, 0), new T.MeshBasicMaterial({color: DAG}), L.length), m = new T.Matrix4; L.forEach(([x, z], i) => I.setMatrixAt(i, m.makeTranslation(x, G.H(x, z) + .16, z))); I.visible = false; I.frustumCulled = false; G.g.add(I);
    // het puin dat de gang achter je dichtgooit. Het ligt er al, maar je ziet het pas als het valt
    const l = []; o.dicht = prop.map(b => P.Z.m['0|' + b]); for (const [x, z] of o.dicht) for (let i = 0; i < 26; i++) { const a = i * 2.4, R = .55 * Math.sqrt(i), X = x + cos(a) * R, Z = z + sin(a) * R, k = .8 + .5 * sin(i * 1.7) ** 2; l.push([X, G.H(X, Z) + (i % 4) * .85 + .2, Z, i, i * 1.3, k, k, k]); } o.puin = keien(66, kleur(s, ...wand.map(v => v * 1.15)), l); o.puin.visible = false; o.puin.frustumCulled = false; G.g.add(o.puin);
    const duw = G.duw, vrij = G.vrij; G.duw = (q, m) => { duw(q, m); if (o.val !== 0) return; for (const [x, z] of o.dicht) { const a = q.x - x, b = q.z - z, l = hypot(a, b) || .01, R = 3.3 + m * .6; if (l < R) { q.x = x + a / l * R; q.z = z + b / l * R; if (q.wx !== undefined) { const w = (q.wx * a + q.wz * b) / l; if (w < 0) { q.wx -= w * a / l; q.wz -= w * b / l; } } } } }; G.vrij = (ax, az, bx, bz, m) => vrij(ax, az, bx, bz, m) && !(o.val === 0 && o.dicht.some(([x, z]) => { const dx = bx - ax, dz = bz - az, u = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return hypot(ax + dx * u - x, az + dz * u - z) < 2.6; })); }
  // koude lucht is zwaar en blijft in de lage zalen hangen
  if (nevel.length) { const I = o.nevel = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), new T.MeshBasicMaterial({map: s.b.gloedT(), color: 0xbfdcf2, transparent: true, opacity: .34, depthWrite: false, side: 2}), nevel.length * 7), m = new T.Matrix4; nevel.forEach((i, j) => { const q = P.Z[i]; for (let u = 0; u < 7; u++) { const a = u * 2.4, r = u ? q.r * .5 : 0, w = q.r * (u ? 1.7 : 2.7); m.makeScale(w, 1, w); m.setPosition(q.x + cos(a) * r, G.H(q.x, q.z) + .35 + u * .14, q.z + sin(a) * r); I.setMatrixAt(j * 7 + u, m); } }); I.frustumCulled = false; G.g.add(I); }
  // het gruis van een instorting door lawaai (overleven.js) wordt pas gemaakt als het valt: hier één korrel, zodat de telefoon het al vertaald heeft
  { const B = new T.BufferGeometry; B.setAttribute('position', new T.Float32BufferAttribute([0, -300, 0], 3)); const pt = new T.Points(B, new T.PointsMaterial({size: .07, color: 0xd8c8b0, transparent: true, opacity: .8, depthWrite: false})); pt.frustumCulled = false; G.g.add(pt); }
  o.K.vul = G => vul(s, o, G); boven(s, o);
}
// waar de tweede uitgang boven uitkomt: op vaste grond, een stukje van de ingang vandaan
function boven(s, o) {
  let b = null, bs = 1e9; for (let i = 0; i < 160; i++) { const a = o.r() * 2 * PI, d = 15 + o.r() * 15 + i * .05, x = o.x + sin(a) * d, z = o.z + cos(a) * d; if (s.kan && !s.kan(x, z) || !Wand.vrij(s, x, z) || Schuilen.bezet(s, x, z) || raakt(s, x, z, 1.5) || s.dr && Draad.raakt(s, x, z, 2) || hypot(x, z) < 9 || s.dk.some(q => q.g && hypot(q.x - x, q.z - z) < 3)) continue; const f = abs(s.H(x + 1.5, z) - s.H(x - 1.5, z)) + abs(s.H(x, z + 1.5) - s.H(x, z - 1.5)) + s.blok.reduce((n, q) => n + (hypot(q[0] - x, q[1] - z) < q[2] + 2.2 ? 9 : 0), 0); if (f < bs) { bs = f; b = [x, z]; } if (bs < .5) break; } o.boven = b;
}
function vul(s, o, G) {
  const {P, uit2, buit} = o.plan, Z = P.Z, dk = [{s: 'uit', x: Z[0].x, z: Z[0].z, g: new T.Group, ver: 1.8}], r = o.r; if (o.boven) dk.push({s: 'uit', x: Z[uit2].x, z: Z[uit2].z, g: new T.Group, ver: 1.8, naar: o.boven});
  for (const [i, id, n, ader] of buit) { const q = Z[i]; let x = q.x, z = q.z; for (let t = 0; t < 60; t++) { const a = r() * 2 * PI, l = q.r * (i === P.diep ? .55 : .3 + .5 * r()), X = q.x + cos(a) * l, Y = q.z + sin(a) * l; if (G.f(X, G.H(X, Y) + 1, Y) < -1 && dk.every(d => hypot(d.x - X, d.z - Y) > 2.6)) { x = X; z = Y; break; } } const e = Veld.erts(id, n, x, z, {y: G.H(x, z), vast: 1, groot: ader ? 1.5 : 1.15, ...(ader ? {ader: 1} : {})}); s.dk.pop(); e.diep = i === P.diep ? 1 : 0; dk.push(e); } return dk;
}

// ---------------------------------------------------------------- elke tel
// je staat ernaast: vanaf nu weet de werkplaats wat je hiervoor nodig hebt, en zet hij het bij de drie dingen die je hierna kunt maken
function leer(o) {
  const b = boek(o.k); if (!b.g) { b.g = 1; Smid.bewaar(); } if (o.open || o.geleerd) return; o.geleerd = 1; const id = MAAK[o.k], [s, k] = id.split(':'); if (s === 'ut') { if (!ob(Smid.s.plan)) Smid.s.plan = {}; Smid.s.plan[k] = 1; }
  const l = (Array.isArray(Smid.s.wil) ? Smid.s.wil : []).slice(0, 3); if (!l.includes(id)) { if (l.length < 3) l.push(id); else { /* wat je voor een andere dichte plek nodig hebt gaat er niet voor weg */ const eigen = Object.values(MAAK); let i = l.findIndex(q => Maken.groep(q) === Maken.groep(id) && !eigen.includes(q)); if (i < 0) i = l.findLastIndex(q => !eigen.includes(q)); l[i < 0 ? 2 : i] = id; } Smid.s.wil = l; } Smid.bewaar();
}
function binnen(s, o, G) { const b = boek(o.k); if (!o.was) { o.was = 1; o.nr = Dieper.dwing?.n ?? (+b.n || 0); b.n = (+b.n || 0) + 1; b.l = o.plan.gev[0]; b.g = 1; Smid.bewaar(); } if (o.k === 'c') s.S.fog.color.set(0x0a1018); }
function tik(s, dt, n) {
  const d = s.dp; if (!d || s.af || !(dt > 0)) return; const G = s.tun?.grot; if (G) { const o = d.l.find(q => q.K?.G === G); if (o) onder(s, o, G, dt, n); return; } if (s.tun) return;
  for (const o of d.l) { const a = hypot(o.x - s.x, o.z - s.z); if (a < 9.5) leer(o);
    if (o.bord) { const c = hypot(o.x - s.cam.position.x, o.z - s.cam.position.z), m = max(1.5, min(4, c * .075)), B = o.bord; B.scale.setScalar(m); B.position.y = o.y + (o.k === 'a' ? 2.4 : 5.4) + m / 2; B.material.opacity = max(0, min(1, (72 - c) / 14)); B.visible = B.material.opacity > .02; }
    if (o.mist) { const p = o.mist.geometry.attributes.position; if (a < 70) { for (let i = 0; i < p.count; i++) { let z = p.getZ(i) + dt * .55; if (z > 5) z = .5; p.setZ(i, z); } p.needsUpdate = true; } }
    // klaar met boren: hij rijdt opzij, anders staat hij in de ingang
    if (o.opzij > 0) { o.opzij = max(0, o.opzij - dt); const u = 1 - o.opzij / 1.6, f = u * u * (3 - 2 * u); o.boor.position.set(2.6 * f, 0, 2.3 + 1.1 * sin(f * PI) + .5 * f); o.boor.rotation.y = -.8 * f; const [x, z] = wereld(o, 2.6 * f, o.boor.position.z); o.bb[0] = x; o.bb[1] = z; }
    if (o.bt > 0) { o.bt = max(0, o.bt - dt); const u = 1 - o.bt / BOREN; o.boor.position.set(.04 * sin(n / 21), .03 * sin(n / 17), 3.2 - .9 * u); if ((o.pt = (o.pt || 0) - dt) < 0) { o.pt = .55; Klank.opzij(-sin(atan2(o.x - s.x, o.z - s.z) - s.yaw) * .8, () => Klank.dreun(max(.12, .55 - a / 70))); s.beef = max(s.beef || 0, .06 * max(0, 1 - a / 16)); if (s.ex?.J) Jagers.hoor(s.ex, o.x, o.z, 46, 1); }
      if (!o.bt) { o.los = 1; o.opzij = 1.6; o.plaat.visible = false; boek(o.k).o = 1; Smid.bewaar(); Klank.barst(); Klank.dreun(1); s.beef = max(s.beef || 0, .3 * max(0, 1 - a / 30)); s.meldw(t_('dpr_los'), 3000); s.bij = null; Veld.knop(); } } }
}
const BOREN = 7, VAL = 3.4;
function onder(s, o, G, dt, n) {
  const P = o.plan.P; if (!s.ex?.jager) { const l = s.ex?.lamp || s.tun.la; if (l.isLight) l.intensity = s.ex?.lampAan === false ? 0 : 42; }
  if (s.ex?.jager && s.ex.J) {
    // hij begint niet altijd bij de buit
    if (!o.start) { o.start = 1; if (!o.gewekt) { const l = P.Z.map((q, i) => i).filter(i => P.ver[i] >= 3), z = P.Z[l[floor(o.r() * l.length)]]; s.ex.J.forEach((j, i) => { j.x = z.x + i; j.z = z.z; j.op = 10; j.g.zet(s, j); }); } /* en de eerste tellen merkt hij je niet */ }
  }
  // je pakt het beste: het dak van de heenweg houdt het nog een paar tellen. Nooit waar jij staat
  if (o.dicht && o.val == null && s.dk.some(q => q.diep && (q.mee > 0 || q.weg))) { o.val = VAL; Klank.kraak(1); navigator.vibrate?.([80, 60, 160]); }
  if (o.val > 0) { s.beef = max(s.beef || 0, .08); if (o.val > dt) o.val -= dt; else if (o.dicht.every(([x, z]) => hypot(x - s.x, z - s.z) > 7)) { o.val = 0; o.puin.visible = o.spoor.visible = true; o.li2.intensity = 70; for (const b of o.plan.prop) { P.Z[0].b = P.Z[0].b.filter(q => q !== b); P.Z[b].b = P.Z[b].b.filter(q => q); } Klank.barst(); Klank.dreun(1); s.beef = .5; s.meldw(t_('dpr_val'), 5200); if (s.ex?.jager) Jagers.hoor(s.ex, ...o.dicht[0], 60, 1); else if (o.nr > 0) gewekt(s, o, G); } }
  if (s.ov) { const w = 1 - .13 * Smid.lvl('warm'), in_ = o.plan.nevel.some(i => hypot(P.Z[i].x - s.x, P.Z[i].z - s.z) < P.Z[i].r * .95); if (o.k === 'c') s.ov.ti -= dt * .1 * w; if (in_) { s.ov.ti -= dt * 2.6 * w; if (!o.kouT) { o.kouT = 1; Klank.sis?.(.5); s.meldw(t_('dpr_kou'), 3200); } } if (o.nevel) o.nevel.material.opacity = .3 + .06 * sin(n / 900); }
}

// zoveel lawaai blijft niet onopgemerkt: vanaf je tweede bezoek komt er dan een jager op af. Hij begint in de zaal die het verst van jou en van je uitweg ligt
function gewekt(s, o, G) {
  const e = s.ex, P = o.plan.P, ik = bereik(P, G.zaal(s.x, s.z)), uit = bereik(P, o.plan.uit2); if (!s.tun.jager || !e?.J || e.soort?.sc > 2) return;
  const z = Object.keys(ik).map(Number).filter(i => i && ik[i] >= 2 && uit[i] >= 1).sort((a, b) => ik[b] * 2 + uit[b] - ik[a] * 2 - uit[a])[0]; if (z === undefined) return; e.jager = s.tun.jager; Jagers.grotIn(s, e, G);
  e.J.forEach((j, i) => { j.x = P.Z[z].x + i; j.z = P.Z[z].z; j.moe = 5; j.op = 0; j.g.visible = true; j.g.zet(s, j); }); Jagers.hoor(e, s.x, s.z, 90, 1); for (const j of e.J) j.moe = 5; o.gewekt = 1;
}

// ---------------------------------------------------------------- aanraken
const vast = o => o.val === 0 || o.val > 0, naam = q => t_('dpr_' + q.di.k), knop = ({di: o}) => t_(!o.open ? 'dpr_d' + o.k : o.bt > 0 ? 'dpr_bezig' : !o.los ? 'dpr_boor' : vast(o) ? 'dpr_vol' : o.k === 'a' ? 'dpr_in' : 'dpr_inb');
function doe(s, {di: o}) {
  if (!o.open) { leer(o); Klank.mis(); return s.meldw(t_('dpr_m' + o.k), 4200); } if (o.bt > 0) return; if (!o.los) { o.bt = BOREN; Klank.bouw(); return; }
  if (vast(o)) { Klank.mis(); return s.meldw(t_('dpr_vol'), 2600); } if (s.zwaar) return s.meldw(t_('handenVol'), 3000); if (!o.K || s.ex?.vertrek > 0) return; if (o.q.straal) o.q.straal.visible = false; Klank.adem(); Grot.erin(s, o.K);
}
return {plekken, voor, raakt, begin, klaar, tik, naam, knop, doe, indeling, bereik, pad, aan, kan, deel, boek, KEYS, model: {lier, boor}, zetT: q => { T = q; }, dwing: null};
})();
