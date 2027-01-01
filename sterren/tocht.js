// Tocht: waarom je deze landing doet. Drie soorten die anders spelen, één opdracht, en per wereld één plek die je gezien moet hebben.
// verzamel: een spoor van vondsten dat steeds verder van je lander af loopt. ontdek: één bijzondere plek met een opdracht. expeditie: kern, klussen en grot (expeditie.js).
// eerste: de allereerste keer op de maan. Nieuwe willekeur loopt via s.toeval (vast begingetal), zodat een landing na te spelen is.
const Tocht = (() => {
const {sin, cos, PI, min, max, hypot, atan2, floor, round, abs, exp} = Math, t_ = BT.t; let T = null, gekozen = null;
const SOORT = ['verzamel', 'ontdek', 'expeditie'], sleutel = p => { const s = p.wereld || p.bron || p.k; return BT.N['tp_' + s] ? s : p.k === 'puin' ? 'bennu' : BT.N['tp_' + p.k] ? p.k : 'rest'; }; // een plek zonder eigen naam (zoals Sirius B) krijgt de naam van zijn soort
// ---- toeval met een vast begingetal
const getal = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const bron = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const zaad = (p, vl) => getal(Uitrusting.sleutel(p) + ':' + vl);

// ---------------------------------------------------------------- kiezen, op het planscherm
const kies = k => { gekozen = k; }, eerste = p => p.wereld === 'Moon' && (+Smid.s.vl || 0) === 0;
// wat je basis nu nodig heeft en hier ligt: eerst wat je in de werkplaats wilt maken, anders waar je het minst van hebt
function nodig(p) {
  const hier = [...new Set(Object.keys(Mineralen.lijst(p)).map(i => Mineralen.L[i].s).filter(Boolean))]; if (!hier.length) return null; let be = null;
  for (const id of Maken.keuzes()) for (const k in Maken.mist(id)) if (!be && hier.includes(k)) be = k;
  return {k: be || hier.sort((a, b) => Smid.heb(a) - Smid.heb(b))[0], be: !!be};
}
// ---- Een wereld kan een eigen speelwijze hebben. Dan gelden de drie soorten tochten en de vijf opdrachten daar niet. Zo'n speelwijze is een object met:
// keuzes(p): [{k, naam, tekst, bij, beeld, dicht}] voor het planscherm, raad(p): de beste k, begin(s, T): op de grond, mik(s): waar je naar kijkt als je landt,
// doel(s) de hele zin, regel(s) de korte, tik(s, dt), gedaan(s) voor de uitslag, thuis(s): levend terug. s.keus is wat je koos. Roep Tocht.klaar(s) als het doel gehaald is
const WIJZEN = {Mars: () => Dieper.wijze}, wijze = p => p && !p.alarm && WIJZEN[p.wereld]?.() || null;
const keuze = p => { const W = wijze(p); return W ? W.keuzes(p).some(q => q.k === gekozen && !q.dicht) ? gekozen : W.raad(p) : null; };
const raad = p => wijze(p) ? wijze(p).raad(p) : Blij.soort(p) ? 'blij' : nodig(p)?.be ? 'verzamel' : !Smid.s.plk?.[sleutel(p)] ? 'ontdek' : 'expeditie';
const DOEL = {foto: 'foto', meten: 'meten', halen: 'halen', redden: 'redden', zetten: 'zetten'}, DL = Object.keys(DOEL);
// dezelfde opdracht op het planscherm als straks op de grond. Elke volgende tocht een andere
const opdracht = (p, vl = (+Smid.s.vl || 0) + 1) => DL[(getal(sleutel(p)) + vl) % DL.length];
const aantal = z => [9, 11, 13][z];
function doelTekst(p, k) { if (k === 'blij') return Blij.doet(p); const pl = plekNaam(p); if (k === 'verzamel') { const q = nodig(p); return q ? t_(q.be ? 'tdVerzB' : 'tdVerz', {n: aantal(Expeditie.zwaarte(p)), s: t_(q.k).toLowerCase()}) : t_('tk_verzamel'); } if (k === 'ontdek') return t_('td_' + opdracht(p), {p: pl}); return k === 'eerste' ? t_('tdEerste') : kernDoel(p); }
// wat de kern juist op deze wereld bijzonder maakt
const kernDoel = p => { let k = 'tdE_' + sleutel(p); if (k === 'tdE_rood' && Diepte.ster(p.ster || p.o)?.T > 3800) k = 'tdE_ster'; return t_(BT.N[k] ? k : 'tdExp'); };
const reden = p => Keuzes.reden(p) || t_('tr_' + sleutel(p)), plekNaam = p => Keuzes.plek(p)?.naam || t_('tp_' + sleutel(p));
// hoe lang zo'n tocht echt duurt: het gemiddelde van jouw eigen tochten. Tot je er een deed een schatting (de klantronde deed er op Mars 1:10 over)
const DUUR = {eigen: 200, blij: 150, verzamel: 100, ontdek: 100, expeditie: 420}, minuten = k => max(1, round((+Smid.s.tdr?.[k] || DUUR[k]) / 60));
function gemeten(s) { const k = s.tocht, t = s.duurt; if (!DUUR[k] || !(t > 20)) return; const o = Smid.s.tdr && typeof Smid.s.tdr === 'object' ? Smid.s.tdr : (Smid.s.tdr = {}); o[k] = round(o[k] ? o[k] * .6 + t * .4 : (DUUR[k] + t) / 2); }

// ---------------------------------------------------------------- begin van een landing (veld.js)
// voor het neerzetten: welke soort is dit, en waar komt de bijzondere plek
function voor(s, p, opt) { const vl = +Smid.s.vl || 0; s.tocht = opt.tocht || (p.wereld === 'Moon' && vl <= 1 ? 'eerste' : gekozen) || 'expeditie'; const keuze0 = keuze(p); gekozen = null; if (p.alarm || s.tocht === 'blij' && !Blij.nu) s.tocht = 'expeditie'; s.zaad = opt.zaad ?? zaad(p, vl); s.toeval = bron(s.zaad); s.wijs = wijze(p); if (s.wijs) { s.keus = opt.keus || keuze0; s.tocht = 'eigen'; } Dieper.voor(s, p); }
// [van, tot, richting, spreiding] voor de eerste bijzondere plek. Hij ligt altijd voor je, zodat je hem na de landing ziet
const plek = (s, p) => { const R = s.rand, k = s.tocht, V = s.vast; if (V?.L?.[0]) return [V.d - 3, V.d + 3, V.h, .08]; const h = V?.yaw ?? .12; return k === 'eerste' ? [98, 110, .12 - .45, .22] : k === 'ontdek' ? [min(R * .55, 100), min(R * .66, 118), h + (s.toeval() < .5 ? -.34 : .34), .5] : [40, 58, h + (s.toeval() < .5 ? -.36 : .36), .7]; };

// geen echte plek bekend op deze wereld: een boog van steen die je van ver ziet
function boog(s) {
  const [a, b, h, d] = s.plekA, g = new T.Group(), I = new T.InstancedMesh(Grond.blokvorm(T, 7, 3), s.land.rots(0, {vlak: true}), 17), o = new T.Object3D(), los = s.p.k === 'puin'; let best = null, bs = 1e9;
  for (let i = 0; i < 50; i++) { const r = a + s.toeval() * (b - a), q = h + (s.toeval() - .5) * d, x = sin(q) * r, z = cos(q) * r; let f = 0; for (let k = 0; k < 6; k++) f += abs(s.H(x + cos(k) * 5, z + sin(k) * 5) - s.H(x, z)); for (const c of s.blok) if (hypot(c[0] - x, c[1] - z) < 9 + c[2]) f += 14; for (const c of s.dk) if (hypot(c.x - x, c.z - z) < 9) f += 14; if (f < bs) { bs = f; best = [x, z]; } }
  const [x, z] = best, ry = atan2(-x, -z), W = 5.2, y0 = s.H(x, z), vorm = Keuzes.plek(s.p); if (vorm) { vorm.bouw(T, s, g, x, z); I.count = 0; } else for (let i = 0; i < 17; i++) { if (los) { const l = i % 6, a_ = i * 2.4; o.position.set(cos(a_) * (i < 6 ? 2.6 : i < 12 ? 1.7 : .6), i < 6 ? 1 : i < 12 ? 4 : 6.8, sin(a_) * (i < 6 ? 2.6 : i < 12 ? 1.7 : .6)); o.scale.setScalar(2.6 - l * .1); } else { const u = i / 16 * PI, r = 1.5 + .5 * sin(i * 2.3); o.position.set(cos(u) * W, sin(u) * 8.2 - .4, .5 * sin(i * 1.9)); o.scale.set(r, r * 1.1, r * 1.15); } o.rotation.set(i, i * 2.1, 0); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }
  I.castShadow = I.receiveShadow = true; g.add(I); g.position.set(x, y0, z); g.rotation.y = ry; s.S.add(g); const c = cos(ry), q = sin(ry); if (vorm) s.blok.push(...vorm.blok.map(([a, b, r]) => [x + a * c + b * q, z - a * q + b * c, r, 1])); else if (los) s.blok.push([x, z, 4.4, 1]); else for (const k of [-1, 1]) s.blok.push([x + k * W * c, z - k * W * q, 1.9, 1]);
  s.land.vrij(x, z, 7); const d_ = {s: 'plaats', q: {n: plekNaam(s.p).replace(/^(de|het|the) /, '').replace(/^./, c => c.toUpperCase()), t: vorm ? vorm.tekst : t_(los ? 'tpt_rots' : 'tpt_boog'), open: 1}, x, z, g, ver: vorm ? vorm.ver : los ? 6 : 3.4}; s.dk.push(d_); return d_;
}
const mt = (k, o = {}) => new T.MeshStandardMaterial({color: k, roughness: .5, ...o}), ms = (g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = true; return q; };
// ---- wat je meeneemt of neerzet. Klein, met een lampje dat je van ver ziet
const MODEL = {
  capsule() { const g = new T.Group(), w = mt(0xe6e2d8), o = mt(0xe07a3a); g.add(ms(new T.CapsuleGeometry(.3, .5, 6, 18).rotateZ(PI / 2), w, 0, .3), ms(new T.CylinderGeometry(.315, .315, .16, 20).rotateZ(PI / 2), o, 0, .3)); g.la = ms(new T.SphereGeometry(.06, 10, 8), new T.MeshBasicMaterial({color: 0xffb46a}), 0, .64); g.add(g.la); return g; },
  baken() { const g = new T.Group(), d = mt(0x3a3f44, {metalness: .4}), w = mt(0xe6e2d8); for (let i = 0; i < 3; i++) { const a = i * 2.094, q = ms(new T.CylinderGeometry(.03, .045, 1.1, 8), d, cos(a) * .24, .48, sin(a) * .24); q.rotation.set(sin(a) * .45, 0, -cos(a) * .45); g.add(q); } g.add(ms(new T.CylinderGeometry(.09, .12, 1, 14), w, 0, 1.4)); g.la = ms(new T.SphereGeometry(.17, 16, 12), new T.MeshBasicMaterial({color: 0x5a4a34}), 0, 2.02); g.add(g.la); return g; },
  meter() { const g = new T.Group(), w = mt(0xe6e2d8), d = mt(0x3a3f44, {metalness: .4}); g.add(ms(new T.BoxGeometry(.7, .4, .5), w, 0, .3), ms(new T.CylinderGeometry(.025, .025, 1.3, 8), d, .22, 1), ms(new T.SphereGeometry(.3, 18, 8, 0, 2 * PI, 0, 1.1).rotateX(2), w, -.14, .8)); g.la = ms(new T.SphereGeometry(.07, 10, 8), new T.MeshBasicMaterial({color: 0x8fe8d0}), .22, 1.7); g.add(g.la); return g; },
  // een verkenner die vastzat. Hij rijdt achter je aan en wacht als je te ver weg bent
  maat() { const g = new T.Group(), w = mt(0xe9e4d8), o = mt(0xe07a3a), d = mt(0x2c3034, {roughness: .8}); g.add(ms(new T.BoxGeometry(.62, .34, .84), w, 0, .5), ms(new T.BoxGeometry(.66, .08, .4), o, 0, .7, -.18)); g.w = []; for (const x of [-.4, .4]) for (const z of [-.32, 0, .32]) { const q = ms(new T.CylinderGeometry(.17, .17, .15, 14).rotateZ(PI / 2), d, x, .17, z); g.add(q); g.w.push(q); } const k = g.kop = new T.Group(); k.position.set(0, .72, .3); k.add(ms(new T.CylinderGeometry(.045, .06, .34, 10), d, 0, .16), ms(new T.BoxGeometry(.44, .24, .26), w, 0, .42)); g.la = ms(new T.SphereGeometry(.065, 12, 10), new T.MeshBasicMaterial({color: 0x3a5a5a}), -.11, .43, .13); const o2 = g.la.clone(); o2.position.x = .11; k.add(g.la, o2); g.add(k); return g; }};
function begin(s, T_) {
  T = T_; if (s.tocht === 'blij') { s.opd = {k: 'blij', w: 'blij', klaar: 0, f: 0}; return; } const e = s.ex, k = s.tocht, p = s.p, z = e.z; let q = s.dk.find(o => o.s === 'plaats' && o.eerst); if (!q && k !== 'eerste') q = boog(s); s.site = q; const o = s.opd = {k, w: '', klaar: 0, f: 0};
  if (k === 'ontdek' && e.J) e.v0 = 60; if (k !== 'expeditie') { e.fase = 9; if (q) { e.x = q.x; e.y = q.z; } }
  if (q && (k === 'ontdek' || k === 'eerste')) { q.zicht = true; q.doel = 1; Veld.baken(q); if (q.straal) { q.straal.scale.set(2.2, 2.4, 2.2); q.straal.position.y += 11; } }
  else if (s.wijs) { o.w = k; s.wijs.begin(s, T); return; } else if (q) { q.zicht = true; Veld.baken(q); }
  if (k === 'verzamel') spoor(s, o); if (k === 'eerste') pad(s, q); if (k !== 'ontdek' || !q) return;
  o.w = opdracht(p, +Smid.s.vl || 1); const a = atan2(q.x, q.z), r = q.q.open ? 2 : q.ver + 1.4, x = q.x - sin(a) * r + cos(a) * 1.8, y = q.z - cos(a) * r - sin(a) * 1.8, zet = (id, g, u = {}) => { g.position.set(x, s.H(x, y), y); s.S.add(g); const d = {s: 'exp', tc: 1, id, x, z: y, g, ver: 1.6, ...u}; s.dk.push(d); s.land.vrij(x, y, 1.6); return d; };
  if (o.w === 'foto') { const lv = s.decor?.lava?.length ? s.decor.lava.reduce((a, b) => hypot(b[0], b[1]) < hypot(a[0], a[1]) ? b : a) : null; /* op Io is dat een meer dat echt gloeit, niet de gestolde lava */ if (lv) o.mik = {x: lv[0], z: lv[1], lava: 1}; const m = o.mik || q; o.q = zet('foto', new T.Group(), {ver: lv ? lv[2] + 16 : 17, x: m.x, z: m.z}); if (lv) { o.q.g.position.set(m.x, lv[3], m.z); o.q.zicht = true; o.q.doel = 1; q.zicht = false; q.doel = 0; if (q.straal) q.straal.visible = false; Veld.baken(o.q); if (o.q.straal) { o.q.straal.scale.set(2.2, 2.4, 2.2); o.q.straal.position.y += 11; } } } if (o.w === 'meten') o.q = zet('meter', ring()); if (o.w === 'halen') o.q = zet('capsule', MODEL.capsule(), {doos: 1}); if (o.w === 'redden') { o.q = zet('maat', MODEL.maat()); o.q.h = random_(s) * 6; o.q.g.rotation.set(.12, o.q.h, .3); }
  if (o.w === 'zetten') { o.doel = [x, y]; const g = ring(); g.position.set(x, s.H(x, y), y); s.S.add(g); o.ring = g; const b = MODEL.baken(), h = {s: 'exp', tc: 1, id: 'baken', doos: 1, x: 0, z: 0, g: b, ver: 1.6}; rug(s, h); }
}
const random_ = s => s.toeval();
const ring = () => { const g = new T.Group(), r = new T.Mesh(new T.RingGeometry(1.25, 1.5, 40).rotateX(-PI / 2), new T.MeshBasicMaterial({color: 0xffd9a0, transparent: true, opacity: .8, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -5})); r.position.y = .13; g.add(r); return g; };
const rug = (s, q) => { q.weg = true; s.ex.accu = q; s.zwaar = 1; q.g.scale.setScalar(q.id === 'baken' ? .62 : 1); q.g.position.set(0, q.id === 'baken' ? .95 : 1.35, -.48); q.g.rotation.set(0, 0, q.id === 'baken' ? .25 : 0); s.ik.add(q.g); };

// ---- verzamelen: elke vondst ligt verder weg en is groter dan de vorige. De volgende zie je pas als je de vorige hebt
function spoor(s, o) {
  const q = nodig(s.p), z = s.ex.z, st = q?.k || 'ijzer', kan = Vondsten.kaart(s), a0 = (s.vast?.yaw ?? .12) + (s.toeval() - .5) * .8, id = Mineralen.voor(s.p, st), n = [3, 3, 4, 4, 5, 6]; o.s = st; o.n = aantal(z); o.l = []; let a = a0;
  for (let i = 0; i < 6; i++) { const r = [27, 38, 51, 66, 83, 102][i] * (s.M > 1 ? 1.15 : 1), l = s.rand - 12; a += (s.toeval() - .5) * .55; let x = 0, y = 0, best = 1e9; for (let u = 0; u < 42; u++) { const b = a + (u % 7 - 3) * (u > 13 ? .12 : .05), c = min(l, r + (u > 6 ? 5 : 0) + (u > 13 ? (u % 3 - 1) * 5 : 0)), X = sin(b) * c, Z = cos(b) * c; let f = 0; for (const k of s.blok) if (hypot(k[0] - X, k[1] - Z) < k[2] + 2.4) f += 20; if (s.decor.meer && hypot(s.decor.meer[0] - X, s.decor.meer[1] - Z) < s.decor.meer[2] + 3) f += 99; if (!kan(X, Z)) f += 60; f += abs(s.H(X + 1.5, Z) - s.H(X - 1.5, Z)) + u * .1; if (f < best) { best = f; x = X; y = Z; } }
    const e = s.erts(i > 3 ? Mineralen.zeldzaam(s.p) : id, n[i] + min(1, z), x, y, {ader: 1, spoor: i, groot: 1 + i * .09}); o.l.push(e); if (!i) { e.zicht = true; Veld.baken(e); } else e.stil_ = 1; }
}
// ---- de eerste keer op de maan: een paar vondsten op weg naar iets wat in de verte staat te blinken
function pad(s, q) { if (!q) return; const a = atan2(q.x, q.z), d = hypot(q.x, q.z); ['anorthosiet', 'oranjeglas', 'maanijs', 'ilmeniet'].forEach((m, i) => { const r = max(28, d * (.3 + .18 * i)), b = a + (i % 2 ? -.12 : .12) / (1 + i * .5); let x = sin(b) * r, z = cos(b) * r; for (const k of s.blok) { const c = hypot(k[0] - x, k[1] - z); if (c < k[2] + 1.6) { x += (x - k[0]) / (c || 1) * (k[2] + 2 - c); z += (z - k[1]) / (c || 1) * (k[2] + 2 - c); } } s.erts(m, 3 + (i > 2 ? 2 : 0), x, z); });
  const g = s.glim = new T.Sprite(new T.SpriteMaterial({map: s.b.gloedT(), color: 0xfff2d0, transparent: true, depthWrite: false, blending: T.AdditiveBlending})); g.position.set(q.x, s.H(q.x, q.z) + 3.4, q.z); g.scale.setScalar(5); s.S.add(g); }

// ---------------------------------------------------------------- elke tel
const gehaald = s => { const o = s.opd, m = Mineralen.naarStof(s.tas); return (s.ruim[o.s] || 0) + (m[o.s] || 0); };
// je doel is gehaald: deze plek heb je gezien, en vanaf nu wordt de terugweg spannend
function bereikt(s) { if (s.tocht === 'ontdek') { const l = Smid.s.plk && typeof Smid.s.plk === 'object' ? Smid.s.plk : (Smid.s.plk = {}); l[sleutel(s.p)] = 1; Smid.bewaar(); } wek(s); }
const wek = s => { const e = s.ex; if (e?.J && !(e.fz > 0) && s.tocht !== 'expeditie') e.v0 = min(e.v0 ?? 99, (e.k || 0) + 3); };
// je staat na de landing naast je lander, met vrij zicht op waar je heen gaat
const mikpunt = s => s.opd?.mik || s.wijs?.mik(s) || s.site;
function opstelling(s) { const q = mikpunt(s); if (!q || s.tocht !== 'ontdek' && s.tocht !== 'eerste' && !s.wijs) return; const a = atan2(q.x, q.z), P = [-1, 1].map(k => [sin(a) * -4.4 + cos(a) * 5.4 * k, cos(a) * -4.4 - sin(a) * 5.4 * k]), vrij = ([x, z]) => s.blok.every(c => hypot(c[0] - x, c[1] - z) > c[2] + 1) && !(s.wagen && hypot(s.wagen.x - x, s.wagen.z - z) < 3), p = P.find(vrij); if (!p) return; s.x = p[0]; s.z = p[1]; s.y = s.cy = s.H(s.x, s.z); s.yaw = s.draai = atan2(q.x - s.x, q.z - s.z); }
function af(s, k = 'tcKlaar') { const o = s.opd; if (o.klaar) return; o.klaar = 1; bereikt(s); Klank.klaar(); navigator.vibrate?.([30, 50, 90]); const w = o.w || o.k, P = o.w === 'meten' ? o.m : o.w === 'zetten' ? {x: o.doel[0], z: o.doel[1]} : null; if (w !== 'eerste') Afloop.klaar(s, w, P?.x, P?.z); }
// iets zwaars voor de lander: binnen LAAD meter neerzetten is inladen, en een kring op de grond laat zien waar dat is
const LAAD = 12, laadbaar = s => { const q = s.ex?.accu; return !!q?.doos && q.id !== 'baken' && !s.tun; }, bijRuim = s => laadbaar(s) && hypot(s.x, s.z) < LAAD;
function inlaadkring(s) {
  const l = laadbaar(s), b = l && hypot(s.x, s.z) < LAAD; if (b !== !!s.ruimNu) { s.ruimNu = b; Veld.knop(); } if (l && !s.lkr) { const n = 96, a = new Float32Array(n * 6 + 6), ix = []; for (let i = 0; i <= n; i++) { const h = i / n * 2 * PI; for (const [j, r] of [[0, LAAD - .3], [1, LAAD]]) { const x = sin(h) * r, z = cos(h) * r; a.set([x, s.H(x, z) + .16, z], i * 6 + j * 3); } if (i < n) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const g = new T.BufferGeometry; g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setIndex(ix); s.lkr = new T.Mesh(g, new T.MeshBasicMaterial({color: 0xffb46a, transparent: true, opacity: .8, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -5})); s.S.add(s.lkr); }
  if (s.lkr && s.lkr.visible !== l) s.lkr.visible = l;
}
const lawaai = (s, r) => s.ex.J && Jagers.hoor(s.ex, s.x, s.z, r, 1);
function tik(s, dt, n) {
  const o = s.opd; if (!o || s.af) return; inlaadkring(s); if (s.glim) { const d = hypot(s.site.x - s.x, s.site.z - s.z); s.glim.material.opacity = max(0, sin(n / 620)) ** 6 * min(1, max(0, (d - 14) / 20)); }
  if (opPlek(s) !== !!o.oud_) { o.oud_ = opPlek(s); Veld.knop(); }
  tips(s, dt); if (s.tun) return;
  if (s.wijs) return s.wijs.tik(s, dt); if (o.k === 'verzamel') { for (const [i, q] of o.l.entries()) if (q.weg && !q.nv) { q.nv = 1; const v = o.l[i + 1]; if (v && !v.weg) { v.zicht = true; v.stil_ = 0; Veld.baken(v); Afloop.stapGoed(s, q, v, 0xffe0a0, 0); } } if (!o.klaar && gehaald(s) >= o.n) af(s, 'tcVol'); o.f = min(1, gehaald(s) / o.n); return; }
  if (o.w === 'meten' && o.m && !o.klaar) { const d = hypot(o.m.x - s.x, o.m.z - s.z); if (d < 13) { o.f = min(1, o.f + dt / 16); o.pt = (o.pt || 0) - dt; if (o.pt < 0) { o.pt = 1.5 - o.f; Klank.ping(.7 + o.f * .6); lawaai(s, 30 + o.f * 26); } o.m.g.la.visible = n % 500 < 250; Afloop.ringVol(s, o.m, o.f, 3, 0x8fe8d0); if (o.f >= 1) { o.m.g.la.visible = true; o.m.weg = 1; Afloop.ringVol(s, o.m, 1, 3, 0); af(s, 'tcMeten'); } } else o.f = max(0, o.f - dt * .03); }
  if (o.w === 'redden' && o.maat) volg(s, o, dt, n);
}
// de verkenner rijdt achter je aan
function volg(s, o, dt, n) {
  const q = o.maat, g = q.g, d = hypot(s.x - q.x, s.z - q.z), thuis = hypot(q.x, q.z) < 9; if (o.in_) return; if (o.f > 0 && thuis && hypot(s.x, s.z) < 11) { o.in_ = 1; g.visible = false; q.weg = true; af(s, 'tcThuis'); Klank.binnen(2); return; }
  const wil = d > 17 ? 0 : d > 3.2 ? min(5, 1.4 + d * .45) : 0, a = atan2(s.x - q.x, s.z - q.z), da = atan2(sin(a - q.h), cos(a - q.h)); q.v = (q.v || 0) + (wil * max(.15, cos(da)) - (q.v || 0)) * min(1, dt * 3); q.h += max(-1, min(1, da * 2)) * dt * 2.4; let x = q.x + sin(q.h) * q.v * dt, z = q.z + cos(q.h) * q.v * dt; for (const k of s.blok) if (k[2] > .7) { const c = hypot(k[0] - x, k[1] - z), R = k[2] + .6; if (c < R) { x = k[0] + (x - k[0]) / (c || 1) * R; z = k[1] + (z - k[1]) / (c || 1) * R; } } q.x = x; q.z = z;
  g.position.set(x, s.H(x, z), z); g.rotation.set(0, q.h, 0); g.kop.rotation.y = max(-.8, min(.8, da)) * .6 + .1 * sin(n / 700); for (const w of g.w) w.rotation.x += q.v * dt / .17; o.f = 1; g.la.material.color.set(d > 17 ? n % 700 < 350 ? 0xff9a5a : 0x3a2a20 : 0x8fe8d0); o.pt = (o.pt || 0) - dt; if (o.pt < 0) { o.pt = d > 17 ? 2.4 : 6 + s.toeval() * 5; Klank.opzij(sin(a + PI - s.yaw) * -.7, () => Klank.toon(d > 17 ? 620 : 880, .16)); }
}
// uitleg op het moment dat het telt, één keer ooit per onderwerp
function tips(s, dt) {
  const v = s.ov; if (!v || s.komt > 0 || (s.tpT = (s.tpT ?? 3) - dt) > 0) return; s.tpT = 1; const G = Smid.s.uitl && typeof Smid.s.uitl === 'object' ? Smid.s.uitl : (Smid.s.uitl = {}), zeg = (k, t) => { G[k] = 1; Smid.bewaar(); s.meldw(t_(t || 'tl_' + k), 6500); s.tpT = 9; };
  if (s.ex?.J?.some(j => j.st === 'jaagt')) return; if (!G.lucht && s.o2 < .6) return zeg('lucht'); if (!G.warmte && v.dT < 0 && v.ti < 19) return zeg('warmte'); if (!G.hitte && v.dT > 0 && v.ti > 24) return zeg('hitte'); if (!G.stroom && v.e < .6) return zeg('stroom');
  const k = 'w' + sleutel(s.p); if (!s.wijs /* daar zo min mogelijk tekst: er is al genoeg te zien */ && !G[k] && (Smid.s.vl || 0) > 1 && (s.duurt || 0) > 7 && BT.N['tw_' + sleutel(s.p)]) return zeg(k, 'tw_' + sleutel(s.p));
}

// ---------------------------------------------------------------- aanraken
const naam = q => t_(q.id === 'foto' ? 'tp_' + (q.pn || 'hier') : 'tn_' + q.id), knop = q => t_('tb_' + q.id);
const opPlek = s => !!s.opd?.doel && s.ex?.accu?.id === 'baken' && hypot(s.x - s.opd.doel[0], s.z - s.opd.doel[1]) < 7;
function doe(s, q) {
  const o = s.opd, weg = () => { q.weg = true; if (q.straal) q.straal.visible = false; }; s.bij = null;
  if (q.id === 'foto') return Foto.open(s); s.buk = 1;
  if (q.id === 'meter') { weg(); s.S.remove(q.g); const g = MODEL.meter(); g.position.set(q.x, s.H(q.x, q.z), q.z); s.S.add(g); o.m = {x: q.x, z: q.z, g}; Klank.bouw(); Wereldplek.laat(s, 'meter', q.x, q.z); }
  if (q.id === 'capsule' || q.id === 'baken') { if (s.zwaar) return s.meldw(t_('handenVol'), 3000); rug(s, q); if (q.straal) q.straal.visible = false; Klank.bouw(); if (q.id === 'capsule') wek(s); if (q.id === 'baken' && o.doel) Afloop.lijn(s, q, {x: o.doel[0], z: o.doel[1]}, 0xffd890, 2.4); else Afloop.lijn(s, q, {x: 0, z: 3}, 0xffb46a, 2.4); lawaai(s, 30); }
  if (q.id === 'maat') { weg(); q.weg = true; o.maat = q; wek(s); q.g.rotation.set(0, q.h, 0); Afloop.stapGoed(s, q, {x: 0, z: 3}, 0x8fe8d0, 0); lawaai(s, 34); }
}
// het baken neerzetten: het licht laat zien wat er om je heen ligt, en het is van ver te zien
function zet(s) { const o = s.opd, q = s.ex.accu; s.ex.accu = null; s.zwaar = 0; s.ik.remove(q.g); const [x, z] = o.doel, g = q.g; g.scale.setScalar(1.25); g.position.set(x, s.H(x, z), z); g.rotation.set(0, 0, 0); g.la.material.color.set(0xffd890); s.S.add(g); if (o.ring) o.ring.visible = false; if (s.ex.bl) { s.ex.bl.position.set(x, g.position.y + 2.8, z); s.ex.bl.color.set(0xffd890); s.ex.bl.intensity = 60; } for (const d of s.dk) if (!d.weg && !d.zicht && hypot(d.x - x, d.z - z) < 90) { d.zicht = true; Veld.baken(d); } Klank.bouw(); lawaai(s, 60); s.buk = 1; Wereldplek.laat(s, 'baken', x, z); af(s, 'tcBaken'); }
// iets zwaars bij de lander afgeven (klussen.js roept dit aan)
function binnen(s) { const q = s.ex.accu; if (!q?.tc || q.id === 'baken') return false; s.ik.remove(q.g); s.ex.accu = null; s.zwaar = 0; af(s, 'tcIn'); Klank.binnen(2); return true; }
// er is een foto gemaakt (foto.js). Staat de plek erop?
function foto(s, cam) { const o = s.opd; if (o?.w !== 'foto' || o.klaar || !s.site) return false; const q = mikpunt(s), v = new T.Vector3, c = cam.position, A = [c.x, c.y, c.z];
  // in beeld, dichtbij genoeg, en niet achter een heuvel of een rots
  const raak = (x, y, z, los) => { v.set(x, y, z).project(cam); return v.z < 1 && abs(v.x) < .9 && abs(v.y) < .95 && hypot(x - s.x, z - s.z) < 48 && Zicht.ziet(s, A, [x, y, z], los); };
  if (q.lava) { let n = 0; for (const [x, z, r, y] of s.decor.lava) { let m = 0; for (let i = 0; i < 12; i++) if (raak(x + cos(i * PI / 6) * r * .7, y + .1, z + sin(i * PI / 6) * r * .7, 1.5)) m++; n = max(n, m); } if (n < 3) return false; }
  else { const y = s.H(q.x, q.z); if (![1.4, 3].some(h => raak(q.x, y + h, q.z, 5))) return false; } o.q.weg = true; o.klaar = 1; bereikt(s); setTimeout(() => Veld.v === s && !s.af && Afloop.klaar(s, 'foto', q.x, q.z), 900); return true; }
// de plek zelf bekijken. De eerste keer op de maan kies je daar hoe je verdergaat
function bekijk(s, q) {
  if (q !== s.site) return false; { const l = Smid.s.plk && typeof Smid.s.plk === 'object' ? Smid.s.plk : (Smid.s.plk = {}); l[sleutel(s.p)] = 1; Smid.bewaar(); } if (s.tocht !== 'eerste' || s.opd.keus) return false; s.opd.keus = 1; q.weg = true; s.wk.push(q.q.n); Klank.klaar('vondst'); const Tn = s.dk.find(o => o.s === 'keus' && o.q.tunnel), schim = () => setTimeout(() => Veld.v === s && !s.af && Jagers.schim(s), 7000);
  Veld.kaart(q.q.n, q.q.t + '<br>' + t_('teK'), Object.assign([[t_('teA'), () => { if (Tn) { Tn.zicht = true; Tn.doel = 1; Veld.baken(Tn); } af(s, 'teA1'); }, t_('teAs')], [t_('teB'), () => { Veld.pak({oranjeglas: 4}); s.opd.klaar = 1; Klank.korrel(.4); s.meldw(t_('teB1'), 5200); schim(); }, t_('teBs')]], {dwing: 1})); if (Tn) s.opd.na = schim; return true;
}
// de regel linksboven, alleen als er iets te zeggen is
function regel(s) { const o = s.opd; if (!o) return ''; if (s.wijs && !o.klaar) return s.wijs.regel(s); if (o.k === 'verzamel') return o.klaar ? t_('tcVolK') : t_('tdkVerz', {n: o.n, s: t_(o.s).toLowerCase()}); if (o.k === 'eerste') return t_(o.keus ? 'tdTerug' : 'tdEersteK'); if (o.klaar) return s.sg?.st === 1 ? '' : t_('tdTerug'); /* wijzen de lichtjes de weg, dan zegt de regel niets anders */ if (o.mik) return t_('tdLavaK'); if (o.w === 'meten' && o.m) return t_('tdMeetK'); if (o.w === 'redden' && o.maat) return t_('tdMaatK'); return t_('tdk_' + o.w); }
// de hele zin, voor de kaart na de landing
const doelNu = s => { const o = s.opd; return s.wijs ? s.wijs.doel(s) : !o || o.k === 'expeditie' ? kernDoel(s.p) : o.k === 'eerste' ? t_('tdEerste') : o.k === 'verzamel' ? t_('tdVerz', {n: o.n, s: t_(o.s).toLowerCase()}) : o.mik ? t_('tdLava') : t_('td_' + o.w, {p: plekNaam(s.p)}); };
const bezig = s => { const o = s.opd; return !o || o.klaar ? 0 : o.w === 'meten' && o.m || o.k === 'verzamel' && o.f ? max(.02, o.f) : 0; };
// levend terug: wat de opdracht oplevert
function thuis(s) { gemeten(s); s.wijs?.thuis(s); const o = s.opd, z = s.ex?.z || 0; if (!o || !o.klaar || o.betaald) return; o.betaald = 1; const kr = {verzamel: 25, ontdek: 45, eigen: 45, eerste: 30, blij: 20}[o.k] * (z + 1) || 0; if (kr) { Niveau.eer(kr); if (s.ov) s.ov.kennis += o.k === 'ontdek' || o.k === 'eigen' ? 4 + 2 * z : 1; const q = Smid.s.tcht && typeof Smid.s.tcht === 'object' ? Smid.s.tcht : (Smid.s.tcht = {}); q[o.w || o.k] = (+q[o.w || o.k] || 0) + 1; Smid.bewaar(); } }
const gedaan = s => { const o = s.opd; return o?.klaar && s.wijs ? s.wijs.gedaan(s) : o?.klaar ? t_('tu_' + (o.w || o.k), {p: plekNaam(s.p), n: o.n, s: o.s ? t_(o.s).toLowerCase() : ''}) : ''; };
return {wijze, keuze, klaar: af, mikpunt, bijRuim, zetT: q => { T = q; }, minuten, SOORT, sleutel, bron, kies, get gekozen() { return gekozen; }, eerste, raad, nodig, opdracht, doelTekst, reden, voor, plek, begin, tik, naam, knop, doe, zet, opPlek, binnen, foto, bekijk, bereikt, opstelling, doelNu, regel, bezig, thuis, gedaan, gehaald, MODEL};
})();
// De kaart als je net staat: drie getallen en één doel. De rest zit achter een tik.
const Aankomst = (() => {
const {round} = Math, t_ = BT.t, nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d}), naam = p => p.wereld === 'Moon' ? t_('uMaan') : p.naam;
const duur = t => t < 75 ? t_('plSec', {n: round(t / 10) * 10}) : t < 90 ? t_('plMin1') : t_('plMin', {n: round(t / 60)}), stand = t => t >= 600 ? 0 : t >= 240 ? 1 : 2;
function kaart(s, toon) {
  const p = s.p, q = Overleven.schat(p), [z] = Overleven.temp(p), lucht = s.duur / Overleven.adem(s), pak = q.t < lucht, tt = pak ? q.t : lucht, h = Metingen.sprong(p.g || 9.81), kop = p.wereld === 'Moon' ? t_('uMaan').replace(/^./, c => c.toUpperCase()) : p.naam, tg = (w, l, k = 0) => `<div class="o${k}"><b>${w}</b><span>${l}</span></div>`;
  const eerst = () => toon(kop, `<div class="drie">${tg(Metingen.graden(z), t_('kGraad'))}${tg(h > 100 ? t_('kRuimte') : nl(h, 1) + ' m', t_('kSprong'))}${tg(duur(tt), t_(pak ? 'kTijd' : 'kLucht'), pak ? stand(q.t) : 0)}</div><p class="kdoel"><small>${t_('kDoel')}</small>${Tocht.doelNu(s)}</p>`, [[t_('kGa'), () => 0], [t_('kMeer', {n: naam(p)}), meer]], 'land'), meer = () => { toon(kop, s.meer(), [[t_('kGa'), () => 0]], 'land'); };
  eerst();
}
return {kaart, duur, stand};
})();
