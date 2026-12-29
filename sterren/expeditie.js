// De expeditie: op elke wereld zit diep in de grond een zeldzame kern. Je peilt hem, boort hem uit en moet er dan mee wegkomen.
// Overal loopt een jager rond, op elke wereld een andere (jagers.js). Verder weg is het land groter, de jager lastiger en de buit zeldzamer.
const Expeditie = (() => {
const $ = i => document.getElementById(i), {sin, cos, PI, min, max, hypot, atan2, random, floor, round, abs, sqrt, exp} = Math, t_ = BT.t; let T = null, b = null;
// per zwaarte: afstand tot de kern, boortijd in tellen als je het goed doet, diepte in meter, flessen bij de boor, krediet
const ZWAAR = [
  {van: 52, tot: 74, tijd: 25, diep: 20, fles: 1, kr: [40], nest: 1, nkg: 4, post: 0},
  {van: 95, tot: 140, tijd: 35, diep: 60, fles: 2, kr: [80, 130], nest: 3, nkg: 6, post: 3},
  {van: 135, tot: 215, tijd: 45, diep: 140, fles: 2, kr: [120, 200, 340], nest: 6, nkg: 8, post: 6}];
const LUCHTLOOS = ['Moon', 'Mercury', 'Europa', 'Ganymede', 'Callisto', 'enceladus', 'ceres'], STOF = ['Mars', 'Titan'];
const zwaarte = p => p.scene && p.k !== 'puin' || p.alarm || p.wereld === 'Pluto' ? 2 : Smid.ring(p) ? 1 : 0;
const label = p => { const q = Overleven.schat(p); return (Eigen.soort(p) ? t_('ue_' + Eigen.soort(p)) + ', ' : '') + t_(['kort', 'lang', 'zwaar'][zwaarte(p)]) + (q.t < 420 ? `, ${t_('houdtVol', {n: Overleven.tijd(q.t)})}` : ''); };
const naar = (a, c, dt, tau) => a + (c - a) * (1 - exp(-dt / tau)), hoek = a => atan2(sin(a), cos(a));

// ---------------------------------------------------------------- modellen
const mt = (k, o = {}) => new T.MeshStandardMaterial({color: k, roughness: .55, ...o});
const ms = (g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; return q; };
// zet een cilinder tussen twee punten
const _a = {}; function tussen(m, p, q) { const d = (_a.d ??= new T.Vector3).subVectors(q, p), l = d.length() || .01; m.position.copy(p).addScaledVector(d, .5); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(_a.y ??= new T.Vector3(0, 1, 0), d.multiplyScalar(1 / l)); }
function boormodel() {
  const g = new T.Group(), or = mt(0xe9582c, {roughness: .4}), st = mt(0x8c949b, {metalness: .6, roughness: .35}), w = mt(0xe6e3dc), d = mt(0x2c2f33), poot = (x, z) => { const q = ms(new T.CylinderGeometry(.06, .08, 1, 10), w); tussen(q, new T.Vector3(x * 1.35, 0, z * 1.35), new T.Vector3(x * .22, 3, z * .22)); g.add(q, ms(new T.CylinderGeometry(.22, .26, .09, 16), d, x * 1.35, .05, z * 1.35)); };
  for (let i = 0; i < 3; i++) poot(cos(i * 2.094 + .5), sin(i * 2.094 + .5));
  g.add(ms(new T.CylinderGeometry(.34, .34, .5, 20), or, 0, 3.05), ms(new T.CylinderGeometry(.2, .28, .35, 20), d, 0, 3.45), ms(new T.TorusGeometry(.62, .05, 8, 30).rotateX(PI / 2), st, 0, 1.5));
  const as = new T.Group(), hm = g.heetm = mt(0x8c949b, {metalness: .6, roughness: .35}); as.add(ms(new T.CylinderGeometry(.11, .11, 3, 14), hm, 0, 1.4)); for (let i = 0; i < 15; i++) { const q = ms(new T.BoxGeometry(.4, .035, .12), hm, 0, .12 + i * .18); q.rotation.y = i * .55; as.add(q); } g.add(as); g.as = as;
  const kast = ms(new T.BoxGeometry(.7, .85, .5), w, 1.5, .45, .9); kast.rotation.y = .5; g.add(kast, ms(new T.CylinderGeometry(.16, .16, .8, 16), mt(0x4a7ff0, {roughness: .25}), 1.1, .4, 1.5), ms(new T.CylinderGeometry(.16, .16, .8, 16), mt(0x4a7ff0, {roughness: .25}), .75, .4, 1.65));
  const la = new T.Mesh(new T.SphereGeometry(.11, 14, 10), new T.MeshBasicMaterial({color: 0xffc46a})); la.position.set(0, 3.78, 0); g.add(la); g.la = la;
  const hoop = ms(new T.ConeGeometry(.9, .3, 20, 2), mt(0x77716a, {roughness: 1}), 0, .02); hoop.scale.setScalar(.2); g.add(hoop); g.hoop = hoop; return g;
}
function kernmodel(k) { const g = new T.Group(); for (let i = 0; i < 6; i++) g.add(ms(new T.CylinderGeometry(.14, .14, .145, 20), mt([0x6b655d, 0x9a8f80, 0x4c4a4a][i % 3], {roughness: .8}), 0, i * .15 - .37)); const e = ms(new T.CylinderGeometry(.146, .146, .16, 20), mt(k, {emissive: k, emissiveIntensity: .7, roughness: .2}), 0, .02); g.add(e); for (const y of [-.47, .47]) g.add(ms(new T.CylinderGeometry(.175, .175, .06, 20), mt(0xd0a24a, {metalness: .6, roughness: .3}), 0, y)); return g; }

// een gevallen voorraadkist met een volle zuurstoffles
function postmodel() { const g = new T.Group(), zt = (a, m, x, y, z) => { const q = ms(a, m, x, y, z); g.add(q); return q; }, w = mt(0xe9e6df), o = mt(0xe9582c), b = mt(0x4a7ff0, {roughness: .25}); const k = zt(new T.BoxGeometry(1.1, .6, .8), w, 0, .35, 0); k.rotation.set(.08, 0, .12); const d = zt(new T.BoxGeometry(1.14, .1, .84), o, .03, .68, 0); d.rotation.copy(k.rotation); for (const z of [-.2, .2]) { const f = zt(new T.CylinderGeometry(.15, .15, .85, 18), b, .95, .22, z); f.rotation.x = PI / 2; } const m = zt(new T.CylinderGeometry(.025, .035, 2.6, 8), w, -.5, 1.4, -.3); m.rotation.z = -.08; const l = new T.Mesh(new T.SphereGeometry(.09, 12, 8), new T.MeshBasicMaterial({color: 0x7fc4ff})); l.position.set(-.4, 2.75, -.3); g.add(l); return g; }

// ---------------------------------------------------------------- begin van een landing
function begin(s, T_, b_) {
  T = T_; b = b_; wis(); Botsen.zetT(T); if (s.tocht === 'blij') { Jagers.zetT(T); Afloop.zetT(T); Roep.nieuw(s); const e = s.ex = {z: zwaarte(s.p), Z: ZWAAR[0], x: 0, y: 0, nr: 0, fase: 9, peil: [], nest: [], stormen: [], vast: [], donker: 0, lief: 1, klaarV: 1, eng: 1, k: 0, bl: new T.PointLight(0xffb45a, 0, 20, 1.6)}; s.S.add(e.bl); return e; } Bewoner.kies(s, s.p); Zelden.kies(s); const p = s.p, z = zwaarte(p), Z = p.wereld === 'Venus' ? {...ZWAAR[0], van: 34, tot: 46, tijd: 20, fles: 2, post: 2} : ZWAAR[z]; // op Venus gaat je koeling snel op s.ex = null; if ((Smid.s.vl || 0) < 1 && !Smid.s.kern) return null;
  const e = s.ex = {z, Z, x: 0, y: 0, nr: 0, fase: 0, peil: [], diep: 0, heet: 0, fles: Z.fles, jager: (Smid.s.vl || 0) > 1 && s.tocht !== 'eerste' && !Soorten.lief(p) && !s.bew?.dreig, lief: Soorten.lief(p) ? 1 : 0, klaarV: Soorten.lief(p) ? 1 : 0, eng: 1, nest: [], donker: 0, storm: null, stormen: z === 0 ? [] : z === 1 ? [.4] : [.3, .7], k: 0};
  if (!(LUCHTLOOS.includes(p.wereld || p.bron) || p.k === 'puin' || STOF.includes(p.wereld))) e.stormen = [];
  if (z === 0 && (Smid.s.kernen || 0) < 1) e.stormen = []; e.stof0 = e.stormen.length > 0; // de allereerste kern is om het te leren
  if (s.tocht !== 'expeditie') e.fase = 9; else { e.g0 = boormodel(); e.g0.visible = false; s.S.add(e.g0); } /* staat klaar: neerzetten geeft geen hapering */ plaats(s);
  // zeldzame grondstoffen: ver weg, zwaar, en het loshakken hoort de jager
  const l = Mineralen.lijst(p), kl = Object.keys(l).sort((a, b) => l[a] - l[b]).slice(0, 3); for (let i = 0; i < Z.nest; i++) { const [x, y] = s.plek(s.rand * (.5 + .06 * i), s.rand * (.72 + .04 * i)); e.nest.push(s.erts(i % 3 ? kl[i % kl.length] : Mineralen.zeldzaam(p), Z.nkg + (i % 2), x, y, {nest: 1, ader: 1, groot: 1.45})); }
  extraBuit(s, e, kl); for (let i = 0; i < Z.post; i++) { const a = i / Z.post * 2 * PI + random() * .7, d = s.rand * (i % 2 ? .72 : .42), x = cos(a) * d, y = sin(a) * d, g = postmodel(); if (s.decor.meer && hypot(s.decor.meer[0] - x, s.decor.meer[1] - y) < s.decor.meer[2] + 4) continue; g.position.set(x, s.H(x, y), y); g.rotation.y = random() * 6; s.S.add(g); s.dk.push({s: 'exp', id: 'post', x, z: y, g, ver: 1.6}); }
  Jagers.zetT(T); Roep.nieuw(s); Afloop.zetT(T); if (e.jager) Jagers.begin(s, e, T); Bewoner.begin(s, T); Zelden.begin(s, T, b); if (z && s.tocht === 'expeditie') { e.fles_ = 0; Klussen.begin(s, e, T); } if (!e.lief && (z === 2 || e.soort?.donker || s.dn)) voorbereid(s, e); if (e.lief && (Smid.s.vl || 0) > 1 && s.tocht !== 'eerste') Dieren.begin(s, e, T); Schaal.zetT(T); Botsen.zetT(T); if (Soorten.groen(p)) s.stelt = Steltloper.begin(T, s); if (s.tocht === 'eerste') Jagers.schimMaak(s, T); e.bl = new T.PointLight(0xffb45a, 0, 20, 1.6); s.S.add(e.bl); return e;
}
// Meer gevaar is meer buit, en het beste ligt niet naast je lander. Op een meesterwereld ligt er veel, en altijd ook iets zeldzaams.
function extraBuit(s, e, kl) {
  if ((Smid.s.vl || 0) < 2 || s.tocht === 'eerste') return; const M = Soorten.nu(s.p), mees = M.k === 'meester', n = mees ? round(3 + M.buit * 2) : round((M.buit - 1) * 5), top = Object.keys(Mineralen.lijst(s.p)).filter(i => Mineralen.L[i].s).sort((a, b) => Mineralen.raar(b) - Mineralen.raar(a)); e.extra = [];
  for (let i = 0; i < n; i++) { const [x, y] = s.plek(s.rand * (.28 + .06 * (i % 6)), s.rand * (.5 + .06 * (i % 6))), id = mees && i < 2 ? top[0] : top[min(top.length - 1, 1 + i % 2)]; e.extra.push(s.erts(id, Mineralen.raar(id) > 2 ? 3 : mees ? 6 : 4, x, y, {ader: 1, vast: mees && i < 2 ? 1 : 0, hak: 2, groot: mees ? 1.3 : 1.1})); }
}
// een nieuwe plek voor de kern, ver van de vorige
function plaats(s) {
  const e = s.ex, {z, Z} = e, ox = e.x, oy = e.y, land = s.land;
  let best = null, bs = 1e9; for (let i = 0; i < 90; i++) { const r = Z.van + random() * (Z.tot - Z.van), a = random() * 2 * PI, x = cos(a) * r, y = sin(a) * r; let q = e.nr && hypot(x - ox, y - oy) < 60 ? 50 : 0; for (let k = 0; k < 8; k++) q += abs(s.H(x + cos(k * .785) * 4, y + sin(k * .785) * 4) - s.H(x, y)); for (const o of s.dk) if (hypot(o.x - x, o.z - y) < 11) q += 20; for (const o of s.blok) if (hypot(o[0] - x, o[1] - y) < 4 + o[2]) q += 20; if (s.decor.meer && hypot(s.decor.meer[0] - x, s.decor.meer[1] - y) < s.decor.meer[2] + 8) q += 200; if (q < bs) { bs = q; best = [x, y]; } }
  e.x = best[0]; e.y = best[1];
  // grote rotsen rond de boorplek: dekking tegen straling, en te nauw voor een jager
  const n = z === 2 ? 9 : z ? 5 : 3, ring = [[], []], m = s.land?.rots(0, {vlak: true}); if (m) m.color.setRGB(...(s.sc.gb || [.4, .4, .4]).map(v => v * .7)); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + random() * .4, d = 10 + (i % 3) * 4.5 + random() * 2, r = 1.7 + random() * .9, x = e.x + cos(a) * d, y = e.y + sin(a) * d; for (const k of z === 2 && i % 2 ? [0, 1] : [0]) { const X = x + k * (r * 2 + .9) * cos(a + 1.5), Y = y + k * (r * 2 + .9) * sin(a + 1.5); if (hypot(X, Y) < 9 || hypot(X - s.x, Y - s.z) < r + 7 /* daar sta jij, met de camera vlak achter je */ || s.dk.some(o => o !== e.q && hypot(o.x - X, o.z - Y) < r + 2.6 + min(3, o.ver || 0)) /* en niets wat er al ligt raakt ingesloten */) continue; ring[(i + k) % 2].push([X, s.H(X, Y) + r * .35, Y, 0, i * 1.3 + k, r, r * 1.25, r]); s.blok.push([X, Y, r * .92]); } } ring.forEach((l, i) => l.length && s.S.add(Klussen.keien(T, Grond.blokvorm(T, [3, 8][i], 3), m, l)));
}
const waarschuw = s => { const q = Overleven.schat(s.p); return q.t < 600 ? `<p class="uitz pakm">${t_('pakZwak', {o: t_('o_' + q.wie), n: Overleven.tijd(q.t)})}</p>` : ''; };
const tekst = s => { const e = s.ex; return e && !(+Smid.s.kernen > 0) ? `<br><i class="nw">${t_('exIntro')}</i>` : ''; };
function wis() { for (const i of ['vkaartje', 'vtaak', 'vlamp', 'vstorm']) $(i).hidden = true; $('vrand').style.opacity = 0; $('vst').hidden = $('vnood').hidden = true; $('vkou').style.opacity = 0; $('vlawaai').style.opacity = 0; Klank.sfeer(0); Klank.hol(0); Geluid.demp?.(1); }

// ---------------------------------------------------------------- zoeken: elke scan geeft een afstand, en dus een cirkel op je kaartje
function scan(s) {
  const e = s.ex; for (const q of s.dk) if (q.id === 'spoor' && !q.zicht && !q.weg) { q.zicht = true; Veld.baken(q); }
  if (!e || e.fase) return false; const d = hypot(e.x - s.x, e.y - s.z); if (d < (Bezig.heeft('luister') ? 35 : 15) || Nest.meester('kompas')) { vind(s); return true; }
  if (e.peil.some(q => hypot(q.x - s.x, q.z - s.z) < 18)) { s.meldw(t_('peilDicht')); return true; }
  const f = 1 + (random() - .5) * [.04, .07, .1][e.z]; e.peil.push({x: s.x, z: s.z, d: d * f}); if (e.peil.length > 4) e.peil.shift(); s.meldw(t_('peilD', {n: round(d * f)}), 4600); Klank.dreun(.5); return true;
}
function vind(s) { const e = s.ex; e.fase = 1; const g = new T.Group(), r = new T.Mesh(new T.RingGeometry(1.5, 1.75, 48).rotateX(-PI / 2), new T.MeshBasicMaterial({color: 0xc9a6ff, transparent: true, opacity: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, side: 2})); r.position.y = .14; g.add(r); g.position.set(e.x, s.H(e.x, e.y), e.y); s.S.add(g); e.q = {s: 'exp', id: 'plek', x: e.x, z: e.y, g, zicht: true, ver: 1.6}; s.dk.push(e.q); s.meldw(t_('gevonden'), 4200); Klank.klaar('vondst'); navigator.vibrate?.([20, 40, 60]); }
const knop = q => { const e = q.e; return q.pr ? Pronk.knop(q) : q.sg ? Signaal.knop(q) : q.ze ? Zelden.knop(q) : q.stl ? Steltloper.knop(q) : q.dr ? Dieren.knop(q) : q.tc ? Tocht.knop(q) : q.ov ? Uitrusting.knop(q) : q.ei ? Eigen.knop(q) : q.kl ? Klussen.knop(q, Veld.v) : q.id === 'post' ? t_('postPak') : q.id === 'plek' ? t_('boorNeer') : q.id === 'kern' || e?.fase === 3 ? t_('kernPak') : e?.vastNu ? t_('boorLos') : t_(e?.aan ? 'boorUit' : 'boorAan'); };
const naamQ = q => q.pr ? Pronk.naam(q) : q.sg ? Signaal.naamQ(q) : q.ze ? Zelden.naam(q) : q.stl ? Steltloper.naam(q) : q.dr ? Dieren.naam(q) : q.tc ? Tocht.naam(q) : q.ov ? Uitrusting.naam(q) : q.ei ? Eigen.naam(q) : q.kl ? Klussen.naam(q) : t_(q.id === 'post' ? 'post' : q.id === 'plek' ? 'plek' : q.id === 'kern' ? 'kern' : q.e?.vastNu ? 'boorVast' : 'boor');
function doe(s, q) {
  const e = s.ex; if (q.pr) return Pronk.doe(s, q); if (q.sg) return Signaal.doe(s, q); if (q.ze) return Zelden.doe(s, q); if (q.stl) return Steltloper.aai(s); if (q.dr) return Dieren.doe(s, q); if (q.tc) return Tocht.doe(s, q); if (q.ov) return Uitrusting.doe(s, q); if (q.ei) return Eigen.doe(s, q); if (q.kl) return Klussen.doe(s, q); if (s.zwaar && (q.id === 'kern' || e.fase === 3 && q.id === 'boor')) return s.meldw(t_('handenVol'), 3000); if (q.id === 'post') { q.weg = true; s.o2 = 1; s.flessen++; Klank.adem(); s.meldw(t_('postOp')); }
  else if (q.id === 'plek') { e.fase = 2; e.aan = true; s.S.remove(q.g); const g = e.g = e.g0 || boormodel(); e.g0 = null; g.visible = true; e.heet = 0; g.li = e.bl; g.position.set(e.x, s.H(e.x, e.y), e.y); e.bl.position.copy(g.position); e.bl.position.y += 3.2; s.S.add(g); Object.assign(q, {id: 'boor', g, e, ver: 2.4}); s.blok.push([e.x, e.y, 1.1]); Klank.bouw(); if (e.z === 2 && !e.lief) s.meldw(t_('donker'), 5000); }
  else if (q.id === 'kern' || e.fase === 3) { pakKern(s, q); }
  else if (e.vastNu) { e.vastNu--; s.buk = 1; navigator.vibrate?.(40); if (e.vastNu > 0) Klank.knars(.5); else { e.vastNu = 0; e.aan = true; Klank.bouw(); } }
  else { e.aan = !e.aan; Klank.binnen(0); }
  s.bij = null;
}
function pakKern(s, q) { const e = s.ex; e.fase = 4; s.zwaar = 1; if (q.id === 'kern') { q.weg = true; s.S.remove(q.g); } else q.weg = true; if (q.straal) q.straal.visible = false; const k = e.rug = kernmodel(0xc9a6ff); k.scale.setScalar(1.15); k.rotation.z = PI / 2; k.position.set(0, 1.62, -.42); s.ik.add(k); s.buk = 1; Klank.klaar(); s.meldw(t_('kernKlaar'), 5000); }
// veilig in de lander
function binnen(s) {
  const e = s.ex; e.fase = 5; s.zwaar = 0; s.ik.remove(e.rug); const u = {}, lijst = Object.keys(s.p.b || {}), h = lijst[0] || 'ijzer'; u[h] = [6, 6, 7][e.z]; if (e.z) u.titaan = (u.titaan || 0) + 1 + e.nr; if (e.z === 2 && e.nr) { u.goud = 2; u.licht = 2; }
  const kr = round(e.Z.kr[e.nr] * e.eng); for (const k in u) Smid.geef(k, u[k]); Smid.s.kr = (+Smid.s.kr || 0) + kr; Smid.s.kernen = (Smid.s.kernen || 0) + 1; const kn = Smid.s.kern && typeof Smid.s.kern === 'object' ? Smid.s.kern : (Smid.s.kern = {}); kn[s.p.naam] = (kn[s.p.naam] || 0) + 1; Smid.bewaar(); s.wk.push(t_('kern').toLowerCase());
  Klank.klaar(); Afloop.klaar(s, 'kern'); navigator.vibrate?.([30, 50, 30, 50, 120]); s.meldw(t_('kernVeilig', {n: kr, x: Object.entries(u).map(([k, n]) => `${n} ${t_(k)}`).join(', ')}), 6500); 
  // dieper zit er nog een die meer waard is. Opstijgen mag altijd
  if (e.nr + 1 < e.Z.kr.length) { e.nr++; Object.assign(e, {fase: 0, peil: [], diep: 0, heet: 0, fles: e.Z.fles, aan: false, vastNu: 0, g: null, q: null, rug: null, wacht: 5, stormen: e.stof0 ? [random() < .5 ? .3 : .6] : []}); plaats(s); setTimeout(() => s.ex === e && !s.af && s.meldw(t_('kernNog', {n: round(e.Z.kr[e.nr] * e.eng)}), 7000), 6600); }
}

// Boren doe je zelf: hoe heter hij is, hoe sneller hij gaat, maar te heet loopt hij vast. Zet hem op tijd even uit. De lamp, de gloed, de klank en de damp vertellen hoe heet hij is.
// Loop je weg, dan zakt hij terug naar een rustig tempo: veilig en stiller, maar traag.
const HEET = {op: 11, af: 6, sis: .72}, WARM = [0x8fe8c0, 0xffb040, 0xff3a1a];
function damp(s, x, y, z) { const D = s.dampw ??= (() => { const n = 24, a = new Float32Array(n * 3).fill(-99), g = new T.BufferGeometry; g.setAttribute('position', new T.BufferAttribute(a, 3)); const p = new T.Points(g, new T.PointsMaterial({size: 1.1, map: s.b?.gloedT?.(), color: 0xe8eef2, transparent: true, opacity: .3, depthWrite: false})); p.frustumCulled = false; s.S.add(p); return {a, g, n, i: 0, t: Array(n).fill(9)}; })(); if (y == null) return D; const k = D.i++ % D.n; D.t[k] = 0; D.a[k * 3] = x + (random() - .5) * .5; D.a[k * 3 + 1] = y; D.a[k * 3 + 2] = z + (random() - .5) * .5; }
function boren(s, e, dt, n, bijB) {
  const g = e.g, stil = Eigen.heeft('stilleboor'), ver = bijB > 12, D = damp(s); s.camVrij = e.fase === 2 && bijB < 6; let h = e.heet || 0; if (e.fase !== 2) e.aan = false;
  if (e.aan) {
    const op = dt / HEET.op * (stil ? .7 : 1); h = ver ? h > .5 ? max(.5, h - op) : min(.5, h + op) : h + op;
    e.diep = min(1, e.diep + dt / (e.Z.tijd * .7) * (ver ? .45 : .75 + .6 * h)); g.as.rotation.y += dt * (4 + 9 * h); g.hoop.scale.setScalar(.2 + e.diep); g.as.position.y = -.5 * e.diep + (.02 + .05 * h * h) * sin(n / 40);
    if ((e.gt = (e.gt || 0) - dt) < 0) { e.gt = .38 - .15 * h; Klank.speel('boor', {v: .2 + max(.06, min(1, 9 / max(5, bijB))) * (ver || stil ? .6 : 1), r: .82 + .5 * h}); if (bijB < 14) s.beef = max(s.beef || 0, .03 + .07 * h * h); }
    if (h > HEET.sis && (e.st_ = (e.st_ || 0) - dt) < 0) { e.st_ = .75; if (bijB < 20) Klank.sis(.5 + h); if (bijB < 6) navigator.vibrate?.(25); }
    if (h >= 1) { h = .6; e.diep = max(0, e.diep - .12); stop(s, 3); Klank.knars(1); s.beef = max(s.beef || 0, .35); for (let i = 0; i < 9; i++) damp(s, e.x, g.position.y + .4 + i * .25, e.y); Jagers.hoor(e, e.x, e.y, 70, 1); }
    if (e.stormen.length && !e.storm && e.diep > e.stormen[0]) { e.stormen.shift(); begStorm(s); }
    if (e.diep >= 1) { e.fase = 3; e.aan = false; s.bij = null; const k = kernmodel(0xc9a6ff); k.position.set(.9, .6, 0); g.add(k); Klank.klaar(); s.meldw(t_('taakKern'), 4000); }
  } else h = max(0, h - dt / HEET.af);
  e.heet = h; if (h > .55 && (e.dt_ = (e.dt_ || 0) - dt) < 0) { e.dt_ = .34 - .28 * h; damp(s, e.x, g.position.y + .3, e.y); }
  for (let k = 0; k < D.n; k++) if (D.t[k] < 9) { D.t[k] += dt; D.a[k * 3 + 1] += dt * 1.6; D.a[k * 3] += dt * .3; if (D.t[k] > 1.8) { D.t[k] = 9; D.a[k * 3 + 1] = -99; } } D.g.attributes.position.needsUpdate = true;
  const mis = e.vastNu, knip = mis ? n % 500 < 250 : h > HEET.sis && e.aan ? n % 300 < 190 : true, c = _a.c ??= new T.Color, w = _a.w ??= new T.Color; c.set(WARM[h < .5 ? 0 : 1]).lerp(w.set(WARM[h < .5 ? 1 : 2]), h < .5 ? h * 2 : min(1, (h - .5) * 3)); if (e.fase >= 3) c.set(0xc9a6ff); else if (mis) c.set(WARM[2]); g.la.material.color.copy(c).multiplyScalar(knip ? 1 : .15); g.li.color.copy(c); g.li.intensity = (knip ? 1 : .15) * (14 + 26 * e.donker) * (1 + .8 * h);
  if (g.heetm) { g.heetm.emissive.setHex(0xff4a18); g.heetm.emissiveIntensity = 1.6 * max(0, h - .3) ** 1.5; }
}

// ---------------------------------------------------------------- elke tel
function tik(s, dt, n, dicht, sn, klap) {
  const e = s.ex; if (!e) return; if (s.bl) { if (!dicht && !s.af) { Blij.tik(s, dt, n); Afloop.tik(s, dt, n); } return; } if (n - (e.ht || 0) > 160) { e.ht = n; scherm(s); } if (dicht || s.af) return; Jagers.schimTik(s, dt, n); Eigen.tik(s, dt, n); s.stelt?.(dt, n); if (!e.jager) Schaal.stofTik(s, dt); Dieren.tik(s, dt, n); Afloop.tik(s, dt, n); Bewoner.tik(s, dt, n, dicht); Zelden.tik(s, dt, n); Dekking.tik(s, dt); s.flik = max(0, (s.flik || 0) - dt); if (e.vertrek > 0) vertrek(s, e, dt); if (e.K) Klussen.regie(s, e, dt, n, sn); Klussen.tik(s, e, dt); if (s.tun) { if (s.tun.grot && e.jager) { e.k += dt; Jagers.tik(s, e, dt, n, sn, klap); grotlamp(s, e, n); } return; }
  e.k += dt; langer(s, e); for (const q of e.nest) if (q.weg && !q.ng) { q.ng = 1; if (e.jager && !Bezig.heeft('toon')) { Klank.dreun(.8); Jagers.hoor(e, s.x, s.z, 85); for (const j of e.J) if (e.soort.zin === 'kijk' && j.st === 'rust') j.t = 0; } } const bijB = e.g ? hypot(e.x - s.x, e.y - s.z) : 99, bijL = hypot(s.x, s.z) < 7;
  if (e.g) {
    boren(s, e, dt, n, bijB);
    if (bijB < 5 && s.o2 < .5 && e.fles > 0) { e.fles--; s.o2 = 1; Klank.adem(); s.meldw(t_('flesBoor')); }
  }
  if (bijL && s.W?.mee) Eigen.binnen(s); if (e.fase === 4 && bijL) { binnen(s); Klussen.klaar(s); }
  if (!e.lief && (e.z === 2 || e.soort?.donker || s.dn)) donker(s, e, dt, n, bijB, bijL); if (e.storm) storm(s, e, dt, n, bijL); if (e.jager) Jagers.tik(s, e, dt, n, sn, klap);
  // een buitenpost of grot krijgt pas een pijl als je er dichtbij komt of hem scant
  if (e.K && !s.tun && (e.zk = (e.zk || 0) - dt) < 0) { e.zk = .7; for (const q of [e.K.st, e.K.in_]) if (q && !q.zicht && hypot(q.x - s.x, q.z - s.z) < 46) { q.zicht = true; Veld.baken(q); } }
}
function stop(s, tik = 2) { const e = s.ex; e.aan = false; e.vastNu = tik; s.bij = null; /* de knop krijgt zijn nieuwe tekst */ s.meldw(t_('taakVast') + '.', 4200); Klank.mis(); navigator.vibrate?.([60, 40, 60]); }

// ---- storm: straling op kale werelden, stof waar lucht is
function begStorm(s, w, vroeg) { const e = s.ex, stof = STOF.includes(s.p.wereld), tel = w || (stof ? 10 : 16); e.storm = {t: tel, f: 0, stof, mist: s.S.fog?.density, raak: 0}; Klank.let(); navigator.vibrate?.([90, 60, 90]); }
const dekking = s => { if (hypot(s.x, s.z) < 7) return true; const zx = s.zd.x, zz = s.zd.z, l = hypot(zx, zz) || 1; return s.blok.some(q => { if (q[2] < 1.2) return false; const dx = s.x - q[0], dz = s.z - q[1], d = hypot(dx, dz); return d < q[2] + 2.4 && (dx * zx + dz * zz) / (d * l || 1) < -.15; }); };
function storm(s, e, dt, n) {
  const q = e.storm; q.t -= dt;
  if (q.stof) { const a = q.f ? min(1, q.t / 5) : 0; if (!q.f && q.t < 0) { q.f = 1; q.t = 26; Klank.barst(); } if (q.f && q.t > 0) Overleven.stof(s, dt); if (s.S.fog && q.mist != null) s.S.fog.density = naar(s.S.fog.density, q.mist * (1 + (q.f ? 7 * max(.0, a) : 0)), dt, 1.6); e.blind = q.f && q.t > 3; if (q.f && q.t < -6) { s.S.fog.density = q.mist; e.storm = null; e.blind = false; } return; }
  const d = dekking(s);
  if (!q.f) { // de waarschuwing: stralen, schaduw en je vizier laten zien waar het veilig is (dekking.js)
    if (n - (q.lt || 0) > 4000) { q.lt = n; Klank.let(); }
    if (q.t <= 0) { q.f = 1; q.t = 10; Klank.barst(); navigator.vibrate?.([200, 60, 200]); $('vstorm').hidden = false; } return; }
  // in de storm: geladen deeltjes geven witte flitsjes in je camera, net als bij echte ruimtesondes
  spikkels(d ? .25 : 1); Klank.straling(d ? .3 : 1); Overleven.storm(s, dt, d); if (!d) { q.raak += dt; s.beef = max(s.beef || 0, .04); }
  if (q.t <= 0) { $('vstorm').hidden = true; if (q.raak < 2) { Smid.s.kr = (+Smid.s.kr || 0) + 10; Smid.bewaar(); s.meldw(t_('stormUit'), 4200); Klank.klaar(); } else s.meldw(t_('stormRaak'), 4600); e.storm = null; }
}
function spikkels(k) { const c = $('vstorm'), x = c.getContext('2d'); if (c.width !== 211) { c.width = 211; c.height = 98; } x.clearRect(0, 0, 211, 98); for (let i = 0; i < 70 * k; i++) { x.fillStyle = `rgba(255,255,255,${.35 + random() * .65})`; const l = random() < .12 ? 2 + random() * 7 : 1; x.fillRect(random() * 211, random() * 98, l, 1); } }

// ---- het donker
// alle lampen staan vanaf het begin klaar op nul: een nieuwe lamp halverwege laat het beeld haperen
function voorbereid(s, e) { e.li = s.S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(o => [o, o.intensity]); e.env = s.S.environmentIntensity; e.he = []; s.hemel.traverse(o => { const m = o.material; if (m && !o.isPoints) e.he.push([m, m.color ? m.color.clone() : null, m.opacity]); }); e.fog = s.S.fog && {k: s.S.fog.color.clone(), d: s.S.fog.density}; s.S.fog ??= new T.FogExp2(0x000000, 0);
    const la = e.lamp = new T.SpotLight(0xfff1d8, 0, (e.z === 2 ? 34 : 40) * (Bezig.heeft('keten') ? 1.4 : 1), e.z === 2 ? .52 : .62, .8, 1.35); la.position.set(.16, 1.8, .25); la.target.position.set(0, .5, 9); s.ik.add(la, la.target); e.lampAan = true; }
function donker(s, e, dt, n, bijB, bijL) {
  const wil = max(e.soort?.donker || 0, e.z === 2 ? min(1, .88 + .05 * (e.nr + (e.fase >= 2 ? 1 : 0) + (e.K ? (e.K.accu + e.K.palen) / 3 : 0))) : s.dn ? .45 : 0) * (s.dn ? s.dn.donker : 1); /* je landt in het licht: het donker komt met de nacht (dagnacht.js) */ if (e.k < 1) e.donker = wil * .96; if (!wil && !e.donker) return; e.donker = abs(wil - e.donker) < .004 ? wil : naar(e.donker, wil, dt, wil ? 7 : 3);
  if (!e.li) voorbereid(s, e);
  const d = e.donker * (Eigen.heeft('restlicht') && !e.lampAan ? .8 : 1), u = 1 - .93 * d; for (const [o, i] of e.li) o.intensity = i * (o.isHemisphereLight ? 1 - .88 * d : u); s.S.environmentIntensity = e.env * (1 - .9 * d); for (const [m, k, o] of e.he) { if (k) m.color.copy(k).multiplyScalar(1 - .975 * d); if (m.transparent) m.opacity = o * (1 - .9 * d); }
  s.S.fog.color.copy(e.fog ? e.fog.k : _a.z ??= new T.Color(0)).multiplyScalar(1 - .97 * d); s.S.fog.density = (e.fog ? e.fog.d : 0) + (e.z === 2 ? .03 : e.soort?.donker ? .02 : .004) * d;
  // alleen bij een enkele jager zakt je lamp even weg (jageraanloop.js), langzaam en zonder flitsen
  const fl = s.flik > 0 ? .35 + .25 * sin(n / 150) : 1; e.lamp.intensity = e.lampAan ? (Bezig.heeft('keten') ? 290 : 170) * min(1, d * 2) * fl * (e.lampf ?? 1) * (s.ov.e > .01 || Bezig.heeft('keten') ? 1 : .12) : 0; $('vlamp').hidden = d < .4;
  if (s.p.wereld === 'Pluto') { // kou en krakend ijs
    if (d > .5 && !e.kr) { e.kr = 1; s.meldw(t_('kraak'), 5200); } e.kt = (e.kt ?? 6) - dt; if (d > .5 && e.kt < 0) { e.kt = 5 + random() * 9; Klank.kraak(.5 + random() * .5); s.beef = .22; navigator.vibrate?.(30); } }

}

// in de grot brandt je lamp altijd, tenzij je hem uitzet
function grotlamp(s, e, n) { const l = e.lamp || s.tun.la; if (!l.isLight) return; const d = e.j?.d ?? 99; l.intensity = e.lampAan === false ? 0 : 42 * (s.flik > 0 ? .4 : 1); }
// opstijgen op de moeilijkste werelden: de motoren moeten eerst warm draaien, en dat hoort alles
function vraagStart(s, kaart) { const b = s.best; kaart(t_('vertrekT'), t_('vertrekU'), [[t_('vertrekJa'), () => { s.ex.vertrek = 26; Klank.start(); Jagers.hoor(s.ex, s.x, s.z, 999, 1); s.meldw(t_('vertrekGo'), 5600); }, t_('vertrekSub')], ...(s.flessen && s.o2 < .95 ? [[t_('flesVul'), () => { s.flessen--; s.o2 = 1; Klank.adem(); }, t_('flesNog', {n: s.flessen})]] : []), [t_('blijf'), () => 0]]); }
function vertrek(s, e, dt) { const v = e.vertrek; e.vertrek = v - dt; if (Math.ceil(v) !== Math.ceil(e.vertrek)) { if (e.vertrek > 0 && round(v) % 2 === 0) { Klank.opzij(0, () => Klank.graaf(.5)); for (const j of e.J || []) if (j.st !== 'jaagt') { j.st = 'zoekt'; j.t = 6; j.moe = 0; j.tx = (random() - .5) * 14; j.tz = (random() - .5) * 14; } } } if (hypot(s.x, s.z) < 14) s.beef = max(s.beef || 0, .05); if (e.vertrek <= 0) { e.klaarV = 1; Klank.klaar(); navigator.vibrate?.([80, 60, 200]); s.meldw(t_('vertrekNu'), 5200); } }
// Gegrepen is dood (geen bloed): alles in je rugzak blijft liggen en je wordt wakker op je basis, nooit bij je lander.
// De eerste keer per landing ruk je je los waar je staat: je buit ligt om je heen en hij druipt af. Een reservepak uit het lab geeft je nog zo'n kans, in de zwaarste stand krijg je er geen
// Hoe langer je blijft, hoe beter wat er vrijkomt, en hoe scherper hij oplet. De speler kiest zelf wanneer het genoeg is
const LANG = [75, 145, 220, 300];
function langer(s, e) {
  const i = e.lok || 0; if (!e.jager || i >= LANG.length || e.k < LANG[i] * (s.tocht === 'verzamel' ? .6 : 1) || s.tun || s.af || s.schrik || e.vertrek > 0) return; e.lok = i + 1;
  let best = null, bs = 1e9; for (let u = 0; u < 24; u++) { const a = random() * 2 * PI, d = 26 + i * 5 + random() * 12, x = s.x + cos(a) * d, z = s.z + sin(a) * d, l = hypot(x, z); if (l > s.rand - 10 || l < 16) continue; let f = abs(s.H(x + 1, z) - s.H(x - 1, z)) * 4 + (s.decor.meer && hypot(s.decor.meer[0] - x, s.decor.meer[1] - z) < s.decor.meer[2] + 3 ? 99 : 0); for (const b of s.blok) if (hypot(b[0] - x, b[1] - z) < b[2] + 2) f += 20; for (const b of s.dk) if (!b.weg && hypot(b.x - x, b.z - z) < 4) f += 9; if (f < bs) { bs = f; best = [x, z]; } }
  if (!best || bs > 60) return; const q = s.erts(Mineralen.zeldzaam(s.p), 5 + i * 2, ...best, {ader: 1, groot: 1.35, lok: 1}); q.zicht = true; Veld.baken(q); Klank.kraak(.7); Klank.dreun(.5); s.beef = max(s.beef || 0, .25); navigator.vibrate?.([60, 40, 60]); s.S.environmentIntensity *= .9; if (s.zon) s.zon.intensity *= .93;
}
const kansen = () => (Doelen.zwaar() ? 0 : 1) + (Eigen.heeft('reserve') ? 1 : 0);
function gepakt(s, e) {
  const w = $('vvlam'), los = (e.pak || 0) < kansen(), laatste = (e.pak || 0) + 1 >= kansen(), X = s.x, Z = s.z; e.pak = (e.pak || 0) + 1; w.style.transition = ''; w.style.background = '#000'; w.style.opacity = 1; s.jx = s.jy = 0; $('vrand').style.opacity = 0; Overleven.raak(s, .4, 'greep'); $('vklap').classList.remove('aan');
  if (!los) { s.zwart = 1; Veld.dood(t_('uGreep')); return false; }
  s.weg_ = 1; s.laatvallen(X, Z); if (e.accu) Klussen.laatvallen(s, s.tun ? s.tun.x : X, s.tun ? s.tun.z : Z); if (e.fase === 4) { e.fase = 3.5; s.zwaar = 0; s.ik.remove(e.rug); const g = kernmodel(0xc9a6ff); g.rotation.z = PI / 2; g.scale.setScalar(1.3); g.position.set(X, s.H(X, Z) + .22, Z); s.S.add(g); e.bl.position.set(X, g.position.y + 1, Z); e.bl.color.set(0xc9a6ff); e.bl.intensity = 14; s.dk.push({s: 'exp', id: 'kern', x: X, z: Z, g, e, zicht: true, ver: 1.4}); }
  s.o2 = max(s.o2, .4); s.buk = 1; s.bij = null; setTimeout(() => { w.style.transition = 'opacity 1s'; w.style.opacity = 0; if (Veld.v === s && !s.af) s.meldw(t_(laatste ? 'jPak' : 'jPakN'), 6200); setTimeout(() => { w.style.background = w.style.transition = ''; }, 1100); }, 250); return true;
}

// ---------------------------------------------------------------- schermdelen: de opdracht en het kaartje met cirkels
function regel(s) { const e = s.ex, D = e.Z.diep, n = round(e.diep * D); return e.fase === 0 ? t_(e.peil.length > 1 ? 'peil2' : e.peil.length ? 'peil1' : 'peil0') : e.fase === 1 ? t_('gevonden') : e.fase === 2 ? e.vastNu ? t_('taakVast') : t_(e.aan ? 'taakBoor' : 'taakStil', {n, m: D}) : e.fase === 3 ? t_('taakKern') : e.fase === 3.5 ? t_('taakLigt') : e.fase === 4 ? t_('taakDraag') : e.fase === 9 ? Tocht.regel(s) : t_('taakAf'); }
// je adem: een ringetje naast je astronaut, daar kijk je al. Alleen te zien als je hem gebruikt; vol en uitgerust is hij weg
function geluidje(s) {
  const l = $('vlawaai'), a = s.lucht_ ?? 1, aan = a < .985 && !s.tun && !s.rijdt; l.style.opacity = aan ? 1 : 0; if (!aan) return;
  l.className = s.moe ? 'moe' : a < .35 ? 'laag' : ''; l.style.setProperty('--a', round(a * 100) + '%'); const v = (s.ademv ??= s.cam.position.clone()).set(s.x, s.y + 1.75, s.z).project(s.cam);
  l.style.left = max(90, min(Scherm.W() - 200, (v.x + 1) / 2 * Scherm.W() + 34)) + 'px'; l.style.top = max(70, min(Scherm.H() - 90, (1 - v.y) / 2 * Scherm.H() - 17)) + 'px';
}
// alleen als je ergens mee bezig bent: hoe ver je bent (0 tot 1). Wat er verder te doen is, staat nergens: dat ontdek je
function bezig(s) { const W = s.W; if (!W || W.klaar) return 0; return W.w === 'licht' ? W.binnen ? W.lad % 1 || .01 : 0 : W.w === 'magneet' ? W.sterk > .25 ? W.sterk : 0 : Bezig.SOORT[W.w] ? W.f || 0 : 0; }
function scherm(s) {
  const e = s.ex, v = $('vtaak'), k = $('vkaartje'), bz = !s.tun && (bezig(s) || Tocht.bezig(s)), r = e.vertrek > 0 ? t_('vertrekT_', {n: Math.ceil(e.vertrek)}) : e.accu ? t_(e.accu.id === 'baken' ? 'tdZetK' : e.accu.doos ? 'tdTerug' : 'accuT') : bz && s.W && !s.W.klaar && bezig(s) ? t_('ue_' + s.W.w) : regel(s); v.hidden = !!s.tun; geluidje(s); k.hidden = !!s.tun || e.fase > 0 || !e.peil.length; if (e.accu) { v.hidden = false; } { const nu = performance.now(), balk = bz || (e.fase === 2 ? e.diep : 0) , blijft = bz || e.fase > 1 && e.fase < 5 || e.accu || e.vertrek > 0 || s.opd?.maat && !s.opd.klaar; if (v.r !== r) { v.r = r; v.sinds = nu; v.innerHTML = r + '<i><u></u></i>'; } v.querySelector('i').hidden = !(bz || e.fase === 2); v.querySelector('u').style.width = balk * 100 + '%'; if (!r || !blijft && nu - v.sinds > 8000) v.hidden = true; } v.className = e.vastNu ? 'mis' : e.fase === 5 ? 'af' : ''; if (k.hidden) return;
  const N = 176, x = k.getContext('2d'), sc = N / 2 / (s.rand - 6); if (k.width !== N) k.width = k.height = N; x.clearRect(0, 0, N, N); x.save(); x.beginPath(); x.arc(N / 2, N / 2, N / 2 - 1, 0, 7); x.clip(); x.fillStyle = '#07161ae0'; x.fillRect(0, 0, N, N); x.translate(N / 2, N / 2); x.rotate(s.yaw); x.scale(-1, -1); // vooruit is boven
  x.lineWidth = 5; x.strokeStyle = '#c9a6ffcc'; for (const q of e.peil) { x.beginPath(); x.arc(q.x * sc, q.z * sc, q.d * sc, 0, 7); x.stroke(); } if (Eigen.heeft('kompas')) { x.strokeStyle = '#8fe8d0'; for (const q of e.peil) { const a = atan2(e.x - q.x, e.y - q.z); x.beginPath(); x.moveTo(q.x * sc, q.z * sc); x.lineTo((q.x + sin(a) * q.d) * sc, (q.z + cos(a) * q.d) * sc); x.stroke(); } } x.fillStyle = '#fff6e688'; for (const q of e.peil) { x.beginPath(); x.arc(q.x * sc, q.z * sc, 4, 0, 7); x.fill(); }
  x.fillStyle = '#ff7a52'; x.fillRect(-6, -6, 12, 12); x.save(); x.translate(s.x * sc, s.z * sc); x.rotate(-s.draai); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0, 13); x.lineTo(8, -8); x.lineTo(-8, -8); x.fill(); x.restore(); x.restore();
}
$('vlamp').onclick = () => { const e = Veld.v?.ex; if (!e) return; e.lampAan = !e.lampAan; $('vlamp').textContent = t_(e.lampAan ? 'lampUit' : 'lampAan'); Klank.klik(.4); }; $('vlamp').textContent = t_('lampUit');
// de lamp en de nacht alvast klaar tijdens het laadscherm (veld.js)
const nacht = s => { const e = s.ex; if (e && !e.lief && (e.z === 2 || e.soort?.donker || s.dn) && !e.li) voorbereid(s, e); };
return {nacht, begStorm, spikkels, vraagStart, begin, tik, scan, knop, naamQ, doe, tekst, waarschuw, wis, label, zwaarte, gepakt, stop, dekking, vind, ZWAAR};
})();
