// De expeditie: op elke wereld zit diep in de grond een zeldzame kern. Je peilt hem, boort hem uit en moet er dan mee wegkomen.
// Overal loopt een jager rond, op elke wereld een andere (jagers.js). Verder weg is het land groter, de jager lastiger en de buit zeldzamer.
const Expeditie = (() => {
const $ = i => document.getElementById(i), {sin, cos, PI, min, max, hypot, atan2, random, floor, round, abs, sqrt, exp} = Math, t_ = BT.t; let T = null, b = null;
// per zwaarte: afstand tot de kern, boortijd in tellen, diepte in meter, hoe vaak de boor vastloopt, flessen bij de boor, krediet
const ZWAAR = [
  {van: 52, tot: 74, tijd: 45, diep: 20, vast: [.5], fles: 1, kr: [40], nest: 1, nkg: 4, post: 0},
  {van: 95, tot: 140, tijd: 65, diep: 60, vast: [.3, .68], fles: 2, kr: [80, 130], nest: 3, nkg: 6, post: 3},
  {van: 135, tot: 215, tijd: 75, diep: 140, vast: [.36, .72], fles: 2, kr: [120, 200, 340], nest: 6, nkg: 8, post: 6}];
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
  const as = new T.Group(); as.add(ms(new T.CylinderGeometry(.11, .11, 3, 14), st, 0, 1.4)); for (let i = 0; i < 15; i++) { const q = ms(new T.BoxGeometry(.4, .035, .12), st, 0, .12 + i * .18); q.rotation.y = i * .55; as.add(q); } g.add(as); g.as = as;
  const kast = ms(new T.BoxGeometry(.7, .85, .5), w, 1.5, .45, .9); kast.rotation.y = .5; g.add(kast, ms(new T.CylinderGeometry(.16, .16, .8, 16), mt(0x4a7ff0, {roughness: .25}), 1.1, .4, 1.5), ms(new T.CylinderGeometry(.16, .16, .8, 16), mt(0x4a7ff0, {roughness: .25}), .75, .4, 1.65));
  const la = new T.Mesh(new T.SphereGeometry(.11, 14, 10), new T.MeshBasicMaterial({color: 0xffc46a})); la.position.set(0, 3.78, 0); g.add(la); g.la = la;
  const hoop = ms(new T.ConeGeometry(.9, .3, 20, 2), mt(0x77716a, {roughness: 1}), 0, .02); hoop.scale.setScalar(.2); g.add(hoop); g.hoop = hoop; return g;
}
function kernmodel(k) { const g = new T.Group(); for (let i = 0; i < 6; i++) g.add(ms(new T.CylinderGeometry(.14, .14, .145, 20), mt([0x6b655d, 0x9a8f80, 0x4c4a4a][i % 3], {roughness: .8}), 0, i * .15 - .37)); const e = ms(new T.CylinderGeometry(.146, .146, .16, 20), mt(k, {emissive: k, emissiveIntensity: .7, roughness: .2}), 0, .02); g.add(e); for (const y of [-.47, .47]) g.add(ms(new T.CylinderGeometry(.175, .175, .06, 20), mt(0xd0a24a, {metalness: .6, roughness: .3}), 0, y)); return g; }

// een gevallen voorraadkist met een volle zuurstoffles
function postmodel() { const g = new T.Group(), zt = (a, m, x, y, z) => { const q = ms(a, m, x, y, z); g.add(q); return q; }, w = mt(0xe9e6df), o = mt(0xe9582c), b = mt(0x4a7ff0, {roughness: .25}); const k = zt(new T.BoxGeometry(1.1, .6, .8), w, 0, .35, 0); k.rotation.set(.08, 0, .12); const d = zt(new T.BoxGeometry(1.14, .1, .84), o, .03, .68, 0); d.rotation.copy(k.rotation); for (const z of [-.2, .2]) { const f = zt(new T.CylinderGeometry(.15, .15, .85, 18), b, .95, .22, z); f.rotation.x = PI / 2; } const m = zt(new T.CylinderGeometry(.025, .035, 2.6, 8), w, -.5, 1.4, -.3); m.rotation.z = -.08; const l = new T.Mesh(new T.SphereGeometry(.09, 12, 8), new T.MeshBasicMaterial({color: 0x7fc4ff})); l.position.set(-.4, 2.75, -.3); g.add(l); return g; }

// ---------------------------------------------------------------- begin van een landing
function begin(s, T_, b_) {
  T = T_; b = b_; wis(); if (s.tocht === 'blij') { Jagers.zetT(T); Afloop.zetT(T); Roep.nieuw(s); const e = s.ex = {z: zwaarte(s.p), Z: ZWAAR[0], x: 0, y: 0, nr: 0, fase: 9, peil: [], nest: [], stormen: [], vast: [], donker: 0, lief: 1, klaarV: 1, eng: 1, k: 0, bl: new T.PointLight(0xffb45a, 0, 20, 1.6)}; s.S.add(e.bl); return e; } Bewoner.kies(s, s.p); Zelden.kies(s); const p = s.p, z = zwaarte(p), Z = p.wereld === 'Venus' ? {...ZWAAR[0], van: 34, tot: 46, tijd: 26, fles: 2, post: 2} : ZWAAR[z]; // op Venus gaat je koeling snel op s.ex = null; if ((Smid.s.vl || 0) < 1 && !Smid.s.kern) return null;
  const e = s.ex = {z, Z, x: 0, y: 0, nr: 0, fase: 0, peil: [], diep: 0, vast: Eigen.heeft('stilleboor') ? [] : [...Z.vast], fles: Z.fles, jager: (Smid.s.vl || 0) > 1 && s.tocht !== 'eerste' && !Soorten.lief(p) && !s.bew?.dreig, lief: Soorten.lief(p) ? 1 : 0, klaarV: Soorten.lief(p) ? 1 : 0, eng: 1, nest: [], donker: 0, storm: null, stormen: z === 0 ? [] : [.22, .6], k: 0};
  if (!(LUCHTLOOS.includes(p.wereld || p.bron) || p.k === 'puin' || STOF.includes(p.wereld))) e.stormen = [];
  if (z === 0 && (Smid.s.kernen || 0) < 1) e.stormen = []; e.stof0 = e.stormen.length > 0; // de allereerste kern is om het te leren
  if (s.tocht !== 'expeditie') e.fase = 9; plaats(s);
  // zeldzame grondstoffen: ver weg, zwaar, en het loshakken hoort de jager
  const l = Mineralen.lijst(p), kl = Object.keys(l).sort((a, b) => l[a] - l[b]).slice(0, 3); for (let i = 0; i < Z.nest; i++) { const [x, y] = s.plek(s.rand * (.5 + .06 * i), s.rand * (.72 + .04 * i)); e.nest.push(s.erts(i % 3 ? kl[i % kl.length] : Mineralen.zeldzaam(p), Z.nkg + (i % 2), x, y, {nest: 1, ader: 1, groot: 1.45})); }
  extraBuit(s, e, kl); for (let i = 0; i < Z.post; i++) { const a = i / Z.post * 2 * PI + random() * .7, d = s.rand * (i % 2 ? .72 : .42), x = cos(a) * d, y = sin(a) * d, g = postmodel(); if (s.decor.meer && hypot(s.decor.meer[0] - x, s.decor.meer[1] - y) < s.decor.meer[2] + 4) continue; g.position.set(x, s.H(x, y), y); g.rotation.y = random() * 6; s.S.add(g); s.dk.push({s: 'exp', id: 'post', x, z: y, g, ver: 1.6}); }
  Jagers.zetT(T); Roep.nieuw(s); Afloop.zetT(T); if (e.jager) Jagers.begin(s, e, T); Bewoner.begin(s, T); Zelden.begin(s, T, b); if (z && s.tocht === 'expeditie') { e.fles_ = 0; Klussen.begin(s, e, T); } if (!e.lief && (z === 2 || e.soort?.donker)) voorbereid(s, e); if (e.lief && (Smid.s.vl || 0) > 1 && s.tocht !== 'eerste') Dieren.begin(s, e, T); Schaal.zetT(T); if (Soorten.groen(p)) s.stelt = Schaal.stelt(T, s); if (s.tocht === 'eerste') Jagers.schimMaak(s, T); e.bl = new T.PointLight(0xffb45a, 0, 20, 1.6); s.S.add(e.bl); return e;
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
  const n = z === 2 ? 9 : z ? 5 : 3, m = s.land?.rots(0, {vlak: true}); if (m) m.color.setRGB(...(s.sc.gb || [.4, .4, .4]).map(v => v * .7)); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + random() * .4, d = 10 + (i % 3) * 4.5 + random() * 2, r = 1.7 + random() * .9, x = e.x + cos(a) * d, y = e.y + sin(a) * d; for (const k of z === 2 && i % 2 ? [0, 1] : [0]) { const X = x + k * (r * 2 + .9) * cos(a + 1.5), Y = y + k * (r * 2 + .9) * sin(a + 1.5); if (hypot(X, Y) < 9) continue; const q = new T.Mesh(Grond.blokvorm(T, i * 2 + k + 3), m); q.scale.set(r, r * 1.25, r); q.rotation.y = i * 1.3; q.position.set(X, s.H(X, Y) + r * .35, Y); q.castShadow = q.receiveShadow = true; s.S.add(q); s.blok.push([X, Y, r * .92]); } }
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
const knop = q => { const e = q.e; return q.sg ? Signaal.knop(q) : q.ze ? Zelden.knop(q) : q.dr ? Dieren.knop(q) : q.tc ? Tocht.knop(q) : q.ov ? Uitrusting.knop(q) : q.ei ? Eigen.knop(q) : q.kl ? Klussen.knop(q, Veld.v) : q.id === 'post' ? t_('postPak') : q.id === 'plek' ? t_('boorNeer') : q.id === 'kern' || e?.fase === 3 ? t_('kernPak') : e?.vastNu ? t_('boorLos') : t_(e?.aan ? 'boorUit' : 'boorAan'); };
const naamQ = q => q.sg ? Signaal.naamQ(q) : q.ze ? Zelden.naam(q) : q.dr ? Dieren.naam(q) : q.tc ? Tocht.naam(q) : q.ov ? Uitrusting.naam(q) : q.ei ? Eigen.naam(q) : q.kl ? Klussen.naam(q) : t_(q.id === 'post' ? 'post' : q.id === 'plek' ? 'plek' : q.id === 'kern' ? 'kern' : q.e?.vastNu ? 'boorVast' : 'boor');
function doe(s, q) {
  const e = s.ex; if (q.sg) return Signaal.doe(s, q); if (q.ze) return Zelden.doe(s, q); if (q.dr) return Dieren.doe(s, q); if (q.tc) return Tocht.doe(s, q); if (q.ov) return Uitrusting.doe(s, q); if (q.ei) return Eigen.doe(s, q); if (q.kl) return Klussen.doe(s, q); if (s.zwaar && (q.id === 'kern' || e.fase === 3 && q.id === 'boor')) return s.meldw(t_('handenVol'), 3000); if (q.id === 'post') { q.weg = true; s.o2 = 1; s.flessen++; Klank.adem(); s.meldw(t_('postOp')); }
  else if (q.id === 'plek') { e.fase = 2; e.aan = true; s.S.remove(q.g); const g = e.g = boormodel(); g.li = e.bl; g.position.set(e.x, s.H(e.x, e.y), e.y); e.bl.position.copy(g.position); e.bl.position.y += 3.2; s.S.add(g); Object.assign(q, {id: 'boor', g, e, ver: 2.4}); s.blok.push([e.x, e.y, 1.1]); Klank.bouw(); if (e.z === 2 && !e.lief) s.meldw(t_('donker'), 5000); }
  else if (q.id === 'kern' || e.fase === 3) { pakKern(s, q); }
  else if (e.vastNu) { e.vastNu = false; e.aan = true; s.buk = 1; Klank.bouw(); navigator.vibrate?.(40); }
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
  if (e.nr + 1 < e.Z.kr.length) { e.nr++; Object.assign(e, {fase: 0, peil: [], diep: 0, vast: Eigen.heeft('stilleboor') ? [] : [...e.Z.vast], fles: e.Z.fles, aan: false, vastNu: false, g: null, q: null, rug: null, wacht: 5, stormen: e.stof0 ? [random() < .5 ? .3 : .6] : []}); plaats(s); setTimeout(() => s.ex === e && !s.af && s.meldw(t_('kernNog', {n: round(e.Z.kr[e.nr] * e.eng)}), 7000), 6600); }
}

// ---------------------------------------------------------------- elke tel
function tik(s, dt, n, dicht, sn, klap) {
  const e = s.ex; if (!e) return; if (s.bl) { if (!dicht && !s.af) { Blij.tik(s, dt, n); Afloop.tik(s, dt, n); } return; } if (n - (e.ht || 0) > 160) { e.ht = n; scherm(s); } if (dicht || s.af) return; Jagers.schimTik(s, dt, n); Eigen.tik(s, dt, n); s.stelt?.(dt, n); if (!e.jager) Schaal.stofTik(s, dt); Dieren.tik(s, dt, n); Afloop.tik(s, dt, n); Bewoner.tik(s, dt, n, dicht); Zelden.tik(s, dt, n); s.flik = max(0, (s.flik || 0) - dt); if (e.vertrek > 0) vertrek(s, e, dt); if (e.K) Klussen.regie(s, e, dt, n, sn); Klussen.tik(s, e, dt); if (s.tun) { if (s.tun.grot && e.jager) { e.k += dt; Jagers.tik(s, e, dt, n, sn, klap); grotlamp(s, e, n); } return; }
  e.k += dt; langer(s, e); for (const q of e.nest) if (q.weg && !q.ng) { q.ng = 1; if (e.jager && !Bezig.heeft('toon')) { Klank.dreun(.8); Jagers.hoor(e, s.x, s.z, 85); for (const j of e.J) if (e.soort.zin === 'kijk' && j.st === 'rust') j.t = 0; } } const bijB = e.g ? hypot(e.x - s.x, e.y - s.z) : 99, bijL = hypot(s.x, s.z) < 7;
  if (e.g) {
    const g = e.g; if (e.fase === 2 && e.aan) {
      e.diep = min(1, e.diep + dt / e.Z.tijd); g.as.rotation.y += dt * 7; g.hoop.scale.setScalar(.2 + e.diep); g.as.position.y = -.5 * e.diep + .03 * sin(n / 40); e.gt = (e.gt || 0) - dt; if (e.gt < 0) { e.gt = .33; Klank.boor(max(.06, min(1, 9 / max(5, bijB)))); if (bijB < 14) s.beef = max(s.beef || 0, .05); }
      if (e.vast.length && e.diep > e.vast[0]) { e.vast.shift(); stop(s); }
      if (e.stormen.length && !e.storm && e.diep > e.stormen[0]) { e.stormen.shift(); begStorm(s); }
      if (e.diep >= 1) { e.fase = 3; e.aan = false; const k = kernmodel(0xc9a6ff); k.position.set(.9, .6, 0); g.add(k); Klank.klaar(); s.meldw(t_('taakKern'), 4000); }
    } const mis = e.vastNu; g.la.material.color.set(mis ? (n % 500 < 250 ? 0xff3a1a : 0x330a05) : e.aan ? 0x8fe8c0 : 0xffc46a); g.li.color.set(mis ? 0xff4a22 : 0xffb45a); g.li.intensity = (mis ? n % 500 < 250 : 1) * (14 + 26 * e.donker);
    if (bijB < 5 && s.o2 < .5 && e.fles > 0) { e.fles--; s.o2 = 1; Klank.adem(); s.meldw(t_('flesBoor')); }
  }
  if (bijL && s.W?.mee) Eigen.binnen(s); if (e.fase === 4 && bijL) { binnen(s); Klussen.klaar(s); }
  if (!e.lief && (e.z === 2 || e.soort?.donker)) donker(s, e, dt, n, bijB, bijL); if (e.storm) storm(s, e, dt, n, bijL); if (e.jager) Jagers.tik(s, e, dt, n, sn, klap);
  // een buitenpost of grot krijgt pas een pijl als je er dichtbij komt of hem scant
  if (e.K && !s.tun && (e.zk = (e.zk || 0) - dt) < 0) { e.zk = .7; for (const q of [e.K.st, e.K.in_]) if (q && !q.zicht && hypot(q.x - s.x, q.z - s.z) < 46) { q.zicht = true; Veld.baken(q); } }
}
function stop(s) { const e = s.ex; e.aan = false; e.vastNu = true; s.meldw(t_('taakVast') + '.', 4200); Klank.mis(); navigator.vibrate?.([60, 40, 60]); }

// ---- storm: straling op kale werelden, stof waar lucht is
function begStorm(s, w, vroeg) { const e = s.ex, stof = STOF.includes(s.p.wereld), tel = w || (stof ? 10 : 16); e.storm = {t: tel, f: 0, stof, mist: s.S.fog?.density, raak: 0}; s.meldw((vroeg ? t_('vroeg') + ' ' : '') + t_(stof ? 'stofKomt' : 'stormKomt', {n: tel}), 5200); Klank.let(); navigator.vibrate?.([90, 60, 90]); }
const dekking = s => { if (hypot(s.x, s.z) < 7) return true; const zx = s.zd.x, zz = s.zd.z, l = hypot(zx, zz) || 1; return s.blok.some(q => { if (q[2] < 1.2) return false; const dx = s.x - q[0], dz = s.z - q[1], d = hypot(dx, dz); return d < q[2] + 2.4 && (dx * zx + dz * zz) / (d * l || 1) < -.15; }); };
function storm(s, e, dt, n) {
  const q = e.storm; q.t -= dt;
  if (q.stof) { const a = q.f ? min(1, q.t / 5) : 0; if (!q.pl) { q.pl = 1; let m = null, md = 1e9; for (const k of s.blok) if (k[2] >= 1.2) { const c = hypot(k[0] - s.x, k[1] - s.z); if (c < md) { md = c; m = k; } } e.dek = m && md < hypot(s.x, s.z) ? [m[0], m[1]] : null; } if (q.t < 0 && q.f) e.dek = null; if (!q.f && q.t < 0) { q.f = 1; q.t = 26; Klank.barst(); } if (q.f && q.t > 0) { const d = Overleven.stof(s, dt), w = $('vsch'); w.hidden = false; w.className = d ? 'goed' : ''; w.textContent = t_(d ? 'stofGoed' : 'stofIn', {n: Math.ceil(q.t)}); } else $('vsch').hidden = true; if (s.S.fog && q.mist != null) s.S.fog.density = naar(s.S.fog.density, q.mist * (1 + (q.f ? 7 * max(.0, a) : 0)), dt, 1.6); e.blind = q.f && q.t > 3; if (q.f && q.t < -6) { s.S.fog.density = q.mist; e.storm = null; e.blind = false; } return; }
  const d = dekking(s), w = $('vsch'); w.hidden = false; w.textContent = t_(d ? 'stormGoed' : 'stormIn', {n: Math.ceil(max(0, q.t))}); w.className = d ? 'goed' : '';
  if (!q.f) { // de waarschuwing. Wijs de dichtstbijzijnde dekking aan
    if (n - (q.lt || 0) > 4000) { q.lt = n; Klank.let(); } let m = null, md = 1e9; for (const k of s.blok) if (k[2] >= 1.2) { const c = hypot(k[0] - s.x, k[1] - s.z); if (c < md) { md = c; m = k; } } const l = hypot(s.zd.x, s.zd.z) || 1; e.dek = m && md < hypot(s.x, s.z) ? [m[0] - s.zd.x / l * (m[2] + .9), m[1] - s.zd.z / l * (m[2] + .9)] : [0, 4];
    if (q.t <= 0) { q.f = 1; q.t = 10; Klank.barst(); navigator.vibrate?.([200, 60, 200]); $('vstorm').hidden = false; } return; }
  // in de storm: geladen deeltjes geven witte flitsjes in je camera, net als bij echte ruimtesondes
  spikkels(d ? .25 : 1); Klank.straling(d ? .3 : 1); Overleven.storm(s, dt, d); if (!d) { q.raak += dt; s.beef = max(s.beef || 0, .04); }
  if (q.t <= 0) { $('vstorm').hidden = w.hidden = true; e.dek = null; if (q.raak < 2) { Smid.s.kr = (+Smid.s.kr || 0) + 10; Smid.bewaar(); s.meldw(t_('stormUit'), 4200); Klank.klaar(); } else s.meldw(t_('stormRaak'), 4600); e.storm = null; }
}
function spikkels(k) { const c = $('vstorm'), x = c.getContext('2d'); if (c.width !== 211) { c.width = 211; c.height = 98; } x.clearRect(0, 0, 211, 98); for (let i = 0; i < 70 * k; i++) { x.fillStyle = `rgba(255,255,255,${.35 + random() * .65})`; const l = random() < .12 ? 2 + random() * 7 : 1; x.fillRect(random() * 211, random() * 98, l, 1); } }

// ---- het donker
// alle lampen staan vanaf het begin klaar op nul: een nieuwe lamp halverwege laat het beeld haperen
function voorbereid(s, e) { e.li = s.S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(o => [o, o.intensity]); e.env = s.S.environmentIntensity; e.he = []; s.hemel.traverse(o => { const m = o.material; if (m && !o.isPoints) e.he.push([m, m.color ? m.color.clone() : null, m.opacity]); }); e.fog = s.S.fog && {k: s.S.fog.color.clone(), d: s.S.fog.density}; s.S.fog ??= new T.FogExp2(0x000000, 0);
    const la = e.lamp = new T.SpotLight(0xfff1d8, 0, (e.z === 2 ? 34 : 40) * (Bezig.heeft('keten') ? 1.4 : 1), e.z === 2 ? .52 : .62, .8, 1.35); la.position.set(.16, 1.8, .25); la.target.position.set(0, .5, 9); s.ik.add(la, la.target); e.lampAan = true; }
function donker(s, e, dt, n, bijB, bijL) {
  const wil = max(e.soort?.donker || 0, e.z === 2 ? min(1, .88 + .05 * (e.nr + (e.fase >= 2 ? 1 : 0) + (e.K ? (e.K.accu + e.K.palen) / 3 : 0))) : 0); if (e.k < 1) e.donker = wil * .96; if (!wil && !e.donker) return; e.donker = abs(wil - e.donker) < .004 ? wil : naar(e.donker, wil, dt, wil ? 7 : 3);
  if (!e.li) voorbereid(s, e);
  const d = e.donker * (Eigen.heeft('restlicht') && !e.lampAan ? .8 : 1), u = 1 - .93 * d; for (const [o, i] of e.li) o.intensity = i * (o.isHemisphereLight ? 1 - .88 * d : u); s.S.environmentIntensity = e.env * (1 - .9 * d); for (const [m, k, o] of e.he) { if (k) m.color.copy(k).multiplyScalar(1 - .975 * d); if (m.transparent) m.opacity = o * (1 - .9 * d); }
  s.S.fog.color.copy(e.fog ? e.fog.k : _a.z ??= new T.Color(0)).multiplyScalar(1 - .97 * d); s.S.fog.density = (e.fog ? e.fog.d : 0) + (e.z === 2 ? .03 : .02) * d;
  // alleen bij een enkele jager zakt je lamp even weg (jageraanloop.js), langzaam en zonder flitsen
  const fl = s.flik > 0 ? .35 + .25 * sin(n / 150) : 1; e.lamp.intensity = e.lampAan ? (Bezig.heeft('keten') ? 290 : 170) * min(1, d * 2) * fl * (s.ov.e > .01 || Bezig.heeft('keten') ? 1 : .12) : 0; $('vlamp').hidden = d < .4;
  if (s.p.wereld === 'Pluto') { // kou en krakend ijs
    if (d > .5 && !e.kr) { e.kr = 1; s.meldw(t_('kraak'), 5200); } e.kt = (e.kt ?? 6) - dt; if (d > .5 && e.kt < 0) { e.kt = 5 + random() * 9; Klank.kraak(.5 + random() * .5); s.beef = .22; navigator.vibrate?.(30); } }

}

// in de grot brandt je lamp altijd, tenzij je hem uitzet
function grotlamp(s, e, n) { const l = e.lamp || s.tun.la; if (!l.isLight) return; const d = e.j?.d ?? 99; l.intensity = e.lampAan === false ? 0 : 42 * (s.flik > 0 ? .4 : 1); }
// opstijgen op de moeilijkste werelden: de motoren moeten eerst warm draaien, en dat hoort alles
function vraagStart(s, kaart) { const b = s.best; kaart(t_('vertrekT'), t_('vertrekU'), [[t_('vertrekJa'), () => { s.ex.vertrek = 38; Klank.start(); Jagers.hoor(s.ex, s.x, s.z, 999, 1); s.meldw(t_('vertrekGo'), 5600); }, t_('vertrekSub')], ...(s.flessen && s.o2 < .95 ? [[t_('flesVul'), () => { s.flessen--; s.o2 = 1; Klank.adem(); }, t_('flesNog', {n: s.flessen})]] : []), [t_('blijf'), () => 0]]); }
function vertrek(s, e, dt) { const v = e.vertrek; e.vertrek = v - dt; s.la.traverse?.(o => 0); if (Math.ceil(v) !== Math.ceil(e.vertrek)) { if (e.vertrek > 0 && round(v) % 2 === 0) { Klank.opzij(0, () => Klank.graaf(.5)); for (const j of e.J || []) if (j.st !== 'jaagt') { j.st = 'zoekt'; j.t = 6; j.moe = 0; j.tx = (random() - .5) * 14; j.tz = (random() - .5) * 14; } } } if (hypot(s.x, s.z) < 14) s.beef = max(s.beef || 0, .05); if (e.vertrek <= 0) { e.klaarV = 1; Klank.klaar(); navigator.vibrate?.([80, 60, 200]); s.meldw(t_('vertrekNu'), 5200); } }
// gepakt: geen bloed. Je wordt wakker bij de lander, je spullen liggen waar het gebeurde
// Gegrepen is dood: alles in je rugzak blijft liggen en je begint weer op je basis. Alleen een reservepak uit het lab geeft je een tweede kans
// Hoe langer je blijft, hoe beter wat er vrijkomt, en hoe scherper hij oplet. De speler kiest zelf wanneer het genoeg is
const LANG = [75, 145, 220, 300];
function langer(s, e) {
  const i = e.lok || 0; if (!e.jager || i >= LANG.length || e.k < LANG[i] * (s.tocht === 'verzamel' ? .6 : 1) || s.tun || s.af || s.schrik || e.vertrek > 0) return; e.lok = i + 1;
  let best = null, bs = 1e9; for (let u = 0; u < 24; u++) { const a = random() * 2 * PI, d = 26 + i * 5 + random() * 12, x = s.x + cos(a) * d, z = s.z + sin(a) * d, l = hypot(x, z); if (l > s.rand - 10 || l < 16) continue; let f = abs(s.H(x + 1, z) - s.H(x - 1, z)) * 4 + (s.decor.meer && hypot(s.decor.meer[0] - x, s.decor.meer[1] - z) < s.decor.meer[2] + 3 ? 99 : 0); for (const b of s.blok) if (hypot(b[0] - x, b[1] - z) < b[2] + 2) f += 20; for (const b of s.dk) if (!b.weg && hypot(b.x - x, b.z - z) < 4) f += 9; if (f < bs) { bs = f; best = [x, z]; } }
  if (!best || bs > 60) return; const q = s.erts(Mineralen.zeldzaam(s.p), 5 + i * 2, ...best, {ader: 1, groot: 1.35, lok: 1}); q.zicht = true; Veld.baken(q); Klank.kraak(.7); Klank.dreun(.5); s.beef = max(s.beef || 0, .25); navigator.vibrate?.([60, 40, 60]); s.S.environmentIntensity *= .9; if (s.zon) s.zon.intensity *= .93;
}
function gepakt(s, e) {
  if (s.rijdt) Veld.uitstap?.(); navigator.vibrate?.([400, 80, 200]); const w = $('vvlam'); w.style.background = '#000'; w.style.opacity = 1; const weer = (e.pak || 0) < (Doelen.zwaar() ? 0 : 1) + (Eigen.heeft('reserve') ? 1 : 0), laatste = (e.pak || 0) + 1 >= (Doelen.zwaar() ? 0 : 1) + (Eigen.heeft('reserve') ? 1 : 0); e.pak = (e.pak || 0) + 1; const X = s.x, Z = s.z;
  Overleven.raak(s, .4, 'greep'); if (!weer) { s.jx = s.jy = 0; $('vrand').style.opacity = 0; Veld.dood(t_('uGreep')); setTimeout(() => { w.style.transition = 'opacity 2s'; w.style.opacity = 0; setTimeout(() => { w.style.background = w.style.transition = ''; }, 2100); }, 900); return; }
  s.weg_ = 1; s.laatvallen(X, Z); if (e.accu) Klussen.laatvallen(s, s.tun ? s.tun.x : X, s.tun ? s.tun.z : Z); if (s.tun?.grot) Grot.eruit(s); Jagers.weg(s, e, null, [24, 14, 8][e.z]); if (e.fase === 4) { e.fase = 3.5; s.zwaar = 0; s.ik.remove(e.rug); const g = kernmodel(0xc9a6ff); g.rotation.z = PI / 2; g.scale.setScalar(1.3); g.position.set(X, s.H(X, Z) + .22, Z); s.S.add(g); e.bl.position.set(X, g.position.y + 1, Z); e.bl.color.set(0xc9a6ff); e.bl.intensity = 14; s.dk.push({s: 'exp', id: 'kern', x: X, z: Z, g, e, zicht: true, ver: 1.4}); }
  Object.assign(s, {x: 1.8, z: 5.2, wx: 0, wz: 0, yaw: PI, draai: PI, op: true, hop: false, vy: 0, jx: 0, jy: 0}); s.y = s.cy = s.H(s.x, s.z); s.o2 = max(s.o2, .55); s.bij = null; $('vrand').style.opacity = 0; setTimeout(() => { w.style.transition = 'opacity 1.4s'; w.style.opacity = 0; s.meldw(t_(laatste ? 'jPak' : 'jPakN'), 6200); setTimeout(() => { w.style.background = w.style.transition = ''; }, 1500); }, 1100);
}

// ---------------------------------------------------------------- schermdelen: de opdracht en het kaartje met cirkels
function regel(s) { const e = s.ex, D = e.Z.diep, n = round(e.diep * D); return e.fase === 0 ? t_(e.peil.length > 1 ? 'peil2' : e.peil.length ? 'peil1' : 'peil0') : e.fase === 1 ? t_('gevonden') : e.fase === 2 ? e.vastNu ? t_('taakVast') : t_(e.aan ? 'taakBoor' : 'taakStil', {n, m: D}) : e.fase === 3 ? t_('taakKern') : e.fase === 3.5 ? t_('taakLigt') : e.fase === 4 ? t_('taakDraag') : e.fase === 9 ? Tocht.regel(s) : t_('taakAf'); }
// hoeveel lawaai je maakt, en hoeveel adem je nog hebt: de rand om je duim
function geluidje(s) { const l = $('vlawaai'), v = hypot(s.wx || 0, s.wz || 0), k = v < .4 ? 0 : v < 2.7 ? 1 : v < 4.7 ? 2 : s.sprint > .5 ? 4 : 3; l.style.opacity = 1; l.className = 'g' + k; l.style.setProperty('--a', round((s.lucht_ ?? 1) * 100) + '%'); }
// alleen als je ergens mee bezig bent: hoe ver je bent (0 tot 1). Wat er verder te doen is, staat nergens: dat ontdek je
function bezig(s) { const W = s.W; if (!W || W.klaar) return 0; return W.w === 'licht' ? W.binnen ? W.lad % 1 || .01 : 0 : W.w === 'magneet' ? W.sterk > .25 ? W.sterk : 0 : Bezig.SOORT[W.w] ? W.f || 0 : 0; }
function scherm(s) {
  const e = s.ex, v = $('vtaak'), k = $('vkaartje'), bz = !s.tun && (bezig(s) || Tocht.bezig(s)), r = s.ov?.haal > 0 ? t_('haalT', {n: Math.ceil(s.ov.haal)}) : e.vertrek > 0 ? t_('vertrekT_', {n: Math.ceil(e.vertrek)}) : e.accu ? t_(e.accu.id === 'baken' ? 'tdZetK' : e.accu.doos ? 'tdTerug' : 'accuT') : bz && s.W && !s.W.klaar && bezig(s) ? t_('ue_' + s.W.w) : regel(s); v.hidden = !!s.tun; geluidje(s); k.hidden = !!s.tun || e.fase > 0 || !e.peil.length; if (e.accu) { v.hidden = false; } { const nu = performance.now(), balk = bz || (e.fase === 2 && !(s.ov?.haal > 0) ? e.diep : 0) , blijft = bz || e.fase > 1 && e.fase < 5 || e.accu || s.ov?.haal > 0 || e.vertrek > 0 || s.opd?.maat && !s.opd.klaar; if (v.r !== r) { v.r = r; v.sinds = nu; v.innerHTML = r + '<i><u></u></i>'; } v.querySelector('i').hidden = !(bz || e.fase === 2); v.querySelector('u').style.width = balk * 100 + '%'; if (!blijft && nu - v.sinds > 8000) v.hidden = true; } v.className = e.vastNu ? 'mis' : e.fase === 5 ? 'af' : ''; if (k.hidden) return;
  const N = 176, x = k.getContext('2d'), sc = N / 2 / (s.rand - 6); if (k.width !== N) k.width = k.height = N; x.clearRect(0, 0, N, N); x.save(); x.beginPath(); x.arc(N / 2, N / 2, N / 2 - 1, 0, 7); x.clip(); x.fillStyle = '#07161ae0'; x.fillRect(0, 0, N, N); x.translate(N / 2, N / 2); x.rotate(s.yaw); x.scale(-1, -1); // vooruit is boven
  x.lineWidth = 5; x.strokeStyle = '#c9a6ffcc'; for (const q of e.peil) { x.beginPath(); x.arc(q.x * sc, q.z * sc, q.d * sc, 0, 7); x.stroke(); } if (Eigen.heeft('kompas')) { x.strokeStyle = '#8fe8d0'; for (const q of e.peil) { const a = atan2(e.x - q.x, e.y - q.z); x.beginPath(); x.moveTo(q.x * sc, q.z * sc); x.lineTo((q.x + sin(a) * q.d) * sc, (q.z + cos(a) * q.d) * sc); x.stroke(); } } x.fillStyle = '#fff6e688'; for (const q of e.peil) { x.beginPath(); x.arc(q.x * sc, q.z * sc, 4, 0, 7); x.fill(); }
  x.fillStyle = '#ff7a52'; x.fillRect(-6, -6, 12, 12); x.save(); x.translate(s.x * sc, s.z * sc); x.rotate(-s.draai); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0, 13); x.lineTo(8, -8); x.lineTo(-8, -8); x.fill(); x.restore(); x.restore();
}
$('vlamp').onclick = () => { const e = Veld.v?.ex; if (!e) return; e.lampAan = !e.lampAan; $('vlamp').textContent = t_(e.lampAan ? 'lampUit' : 'lampAan'); Klank.klik(.4); }; $('vlamp').textContent = t_('lampUit');
return {begStorm, spikkels, vraagStart, begin, tik, scan, knop, naamQ, doe, tekst, waarschuw, wis, label, zwaarte, gepakt, stop, dekking, vind, ZWAAR};
})();
