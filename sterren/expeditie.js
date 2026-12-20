// De expeditie: op elke wereld zit diep in de grond een zeldzame kern. Je peilt hem, boort hem uit en moet er dan mee wegkomen.
// Dichtbij is dat kort en rustig. Verder weg is het langer, met stralingsstormen, en bij andere sterren met een jager in het donker.
const Expeditie = (() => {
const $ = i => document.getElementById(i), {sin, cos, PI, min, max, hypot, atan2, random, floor, round, abs, sqrt, exp} = Math, t_ = BT.t; let T = null, b = null;
// per zwaarte: afstand tot de kern, boortijd in tellen, diepte in meter, hoe vaak de boor vastloopt, flessen bij de boor, krediet
const ZWAAR = [
  {van: 50, tot: 66, tijd: 45, diep: 20, vast: [.5], fles: 1, kr: [40]},
  {van: 76, tot: 96, tijd: 70, diep: 60, vast: [.3, .68], fles: 1, kr: [60, 100]},
  {van: 88, tot: 116, tijd: 80, diep: 140, vast: [.36, .72], fles: 2, kr: [80, 130, 220]}];
const LUCHTLOOS = ['Moon', 'Mercury', 'Europa', 'Ganymede', 'Callisto', 'enceladus', 'ceres'], STOF = ['Mars', 'Titan'];
const zwaarte = p => p.scene && p.k !== 'puin' || p.alarm || p.wereld === 'Pluto' ? 2 : Smid.ring(p) ? 1 : 0;
const leeft = p => !!p.scene && ['ster', 'rood', 'blauw'].includes(p.k) && !p.alarm;
const label = p => t_(['kort', 'lang', leeft(p) ? 'zwaar' : 'zwaar0'][zwaarte(p)]);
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
  const la = new T.Mesh(new T.SphereGeometry(.11, 14, 10), new T.MeshBasicMaterial({color: 0xffc46a})); la.position.set(0, 3.78, 0); g.add(la); g.la = la; const li = new T.PointLight(0xffb45a, 30, 20, 1.6); li.position.set(0, 3.2, 0); g.add(li); g.li = li;
  const hoop = ms(new T.ConeGeometry(.9, .3, 20, 2), mt(0x77716a, {roughness: 1}), 0, .02); hoop.scale.setScalar(.2); g.add(hoop); g.hoop = hoop; return g;
}
function kernmodel(k) { const g = new T.Group(); for (let i = 0; i < 6; i++) g.add(ms(new T.CylinderGeometry(.14, .14, .145, 20), mt([0x6b655d, 0x9a8f80, 0x4c4a4a][i % 3], {roughness: .8}), 0, i * .15 - .37)); const e = ms(new T.CylinderGeometry(.146, .146, .16, 20), mt(k, {emissive: k, emissiveIntensity: .7, roughness: .2}), 0, .02); g.add(e); for (const y of [-.47, .47]) g.add(ms(new T.CylinderGeometry(.175, .175, .06, 20), mt(0xd0a24a, {metalness: .6, roughness: .3}), 0, y)); return g; }

// De trilloper: blind, op zes hoge poten. Verzonnen, maar schorpioenen in het zand vinden hun prooi echt zo.
function jagermodel() {
  const g = new T.Group(), lijf = new T.Group(), sch = mt(0x17130f, {roughness: .42, metalness: .15}), huid = mt(0x2a211b, {roughness: .75}), glim = new T.MeshBasicMaterial({color: 0x8fe8c0}); g.add(lijf);
  for (let i = 0; i < 6; i++) { const r = [.5, .78, .86, .74, .52, .28][i], q = ms(new T.SphereGeometry(1, 26, 16), i % 2 ? sch : huid, 0, .08 * sin(i), 1.15 - i * .5); q.scale.set(r, r * .62, .46); lijf.add(q); const rug = ms(new T.ConeGeometry(.1, .45, 6), sch, 0, r * .62, 1.1 - i * .5); rug.rotation.x = -.8; lijf.add(rug); if (i < 5) for (const s of [-1, 1]) { const l = new T.Mesh(new T.SphereGeometry(.035, 8, 6), glim); l.position.set(s * r * .8, .12, 1.15 - i * .5); lijf.add(l); } }
  // kop zonder ogen, met een waaier van voelharen
  const kop = new T.Group(); kop.position.set(0, -.05, 1.6); const k = ms(new T.SphereGeometry(.42, 24, 16), sch); k.scale.set(.85, .6, 1.25); kop.add(k); g.haar = []; for (let i = 0; i < 12; i++) { const a = (i / 11 - .5) * 2.3, q = new T.Mesh(new T.CylinderGeometry(.006, .02, 1.5, 5).translate(0, .75, 0), huid); q.rotation.set(PI / 2 - .25 - (i % 2) * .35, 0, -a); q.position.z = .35; kop.add(q); g.haar.push(q); } for (const s of [-1, 1]) { const q = ms(new T.ConeGeometry(.07, .75, 8).translate(0, .3, 0), sch, s * .24, -.16, .4); q.rotation.set(1.9, 0, s * -.35); kop.add(q); } lijf.add(kop); g.kop = kop; g.lijf = lijf;
  g.poten = []; for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, r = floor(i / 2), p = {s, r, a: [1.05, 0, -1.1][r], voet: new T.Vector3, van: new T.Vector3, doel: new T.Vector3, f: 1, heup: new T.Vector3(s * .62, 0, [.75, 0, -.7][r])}; p.b1 = ms(new T.CylinderGeometry(.075, .13, 1, 9), sch); p.b2 = ms(new T.CylinderGeometry(.02, .08, 1, 8), huid); p.kn = ms(new T.SphereGeometry(.11, 12, 8), sch); g.add(p.b1, p.b2, p.kn); g.poten.push(p); }
  return g;
}

// ---------------------------------------------------------------- begin van een landing
function begin(s, T_, b_) {
  T = T_; b = b_; wis(); const p = s.p, z = zwaarte(p), Z = ZWAAR[z]; s.ex = null; if ((Smid.s.vl || 0) < 1 && !Smid.s.kern) return null;
  const e = s.ex = {z, Z, x: 0, y: 0, nr: 0, fase: 0, peil: [], diep: 0, vast: [...Z.vast], fles: Z.fles, jager: z === 2 && leeft(p), eng: 1, donker: 0, storm: null, stormen: z === 0 ? [.55] : [.22, .6], k: 0};
  if (!(LUCHTLOOS.includes(p.wereld || p.bron) || p.k === 'puin' || STOF.includes(p.wereld))) e.stormen = [];
  if (z === 0 && (Smid.s.kernen || 0) < 1) e.stormen = []; e.stof0 = e.stormen.length > 0; // de allereerste kern is om het te leren
  plaats(s); return e;
}
// een nieuwe plek voor de kern, ver van de vorige
function plaats(s) {
  const e = s.ex, {z, Z} = e, ox = e.x, oy = e.y, land = s.land;
  let best = null, bs = 1e9; for (let i = 0; i < 90; i++) { const r = Z.van + random() * (Z.tot - Z.van), a = random() * 2 * PI, x = cos(a) * r, y = sin(a) * r; let q = e.nr && hypot(x - ox, y - oy) < 60 ? 50 : 0; for (let k = 0; k < 8; k++) q += abs(s.H(x + cos(k * .785) * 4, y + sin(k * .785) * 4) - s.H(x, y)); for (const o of s.dk) if (hypot(o.x - x, o.z - y) < 11) q += 20; for (const o of s.blok) if (hypot(o[0] - x, o[1] - y) < 4 + o[2]) q += 20; if (s.decor.meer && hypot(s.decor.meer[0] - x, s.decor.meer[1] - y) < s.decor.meer[2] + 8) q += 200; if (q < bs) { bs = q; best = [x, y]; } }
  e.x = best[0]; e.y = best[1];
  // grote rotsen rond de boorplek: dekking tegen straling, en te nauw voor een jager
  const n = z === 2 ? 9 : z ? 5 : 3, m = s.land?.rots(0, {vlak: true}); if (m) m.color.setRGB(...(s.sc.gb || [.4, .4, .4]).map(v => v * .7)); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + random() * .4, d = 10 + (i % 3) * 4.5 + random() * 2, r = 1.7 + random() * .9, x = e.x + cos(a) * d, y = e.y + sin(a) * d; for (const k of z === 2 && i % 2 ? [0, 1] : [0]) { const X = x + k * (r * 2 + .9) * cos(a + 1.5), Y = y + k * (r * 2 + .9) * sin(a + 1.5); if (hypot(X, Y) < 9) continue; const q = new T.Mesh(Grond.blokvorm(T, i * 2 + k + 3), m); q.scale.set(r, r * 1.25, r); q.rotation.y = i * 1.3; q.position.set(X, s.H(X, Y) + r * .35, Y); q.castShadow = q.receiveShadow = true; s.S.add(q); s.blok.push([X, Y, r * .92]); } }
}
const tekst = s => { const e = s.ex; return e ? `<br><i class="nw">${t_('exIntro')} ${e.Z.kr.length > 1 ? t_('exMeer', {m: e.Z.kr.length}) + ' ' : ''}${e.z === 2 ? t_(e.jager ? 'exJager' : 'exDonker') : ''}</i>` : ''; };
const knoppen = s => s.ex?.jager ? [[t_('rustig'), () => { if (s.ex) { s.ex.jager = false; s.ex.eng = .5; } }, t_('rustig2')]] : [];
function wis() { for (const i of ['vkaartje', 'vtaak', 'vlamp', 'vgooi', 'vstorm']) $(i).hidden = true; $('vrand').style.opacity = 0; }

// ---------------------------------------------------------------- zoeken: elke scan geeft een afstand, en dus een cirkel op je kaartje
function scan(s) {
  const e = s.ex; if (!e || e.fase) return false; const d = hypot(e.x - s.x, e.y - s.z); if (d < 15) { vind(s); return true; }
  if (e.peil.some(q => hypot(q.x - s.x, q.z - s.z) < 18)) { s.meldw(t_('peilDicht')); return true; }
  const f = 1 + (random() - .5) * [.04, .07, .1][e.z]; e.peil.push({x: s.x, z: s.z, d: d * f}); if (e.peil.length > 4) e.peil.shift(); s.meldw(t_('peilD', {n: round(d * f)}), 4600); Klank.dreun(.5); return true;
}
function vind(s) { const e = s.ex; e.fase = 1; const g = new T.Group(), r = new T.Mesh(new T.RingGeometry(1.5, 1.75, 48).rotateX(-PI / 2), new T.MeshBasicMaterial({color: 0xc9a6ff, transparent: true, opacity: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, side: 2})); r.position.y = .14; g.add(r); g.position.set(e.x, s.H(e.x, e.y), e.y); s.S.add(g); e.q = {s: 'exp', id: 'plek', x: e.x, z: e.y, g, zicht: true, ver: 1.6}; s.dk.push(e.q); s.meldw(t_('gevonden'), 4200); Klank.klaar(); navigator.vibrate?.([20, 40, 60]); }
const knop = q => { const e = q.e; return q.id === 'plek' ? t_('boorNeer') : q.id === 'kern' || e?.fase === 3 ? t_('kernPak') : e?.vastNu ? t_('boorLos') : t_(e?.aan ? 'boorUit' : 'boorAan'); };
const naamQ = q => t_(q.id === 'plek' ? 'plek' : q.id === 'kern' ? 'kern' : q.e?.vastNu ? 'boorVast' : 'boor');
function doe(s, q) {
  const e = s.ex; if (q.id === 'plek') { e.fase = 2; e.aan = true; s.S.remove(q.g); const g = e.g = boormodel(); g.position.set(e.x, s.H(e.x, e.y), e.y); s.S.add(g); Object.assign(q, {id: 'boor', g, e, ver: 2.4}); s.blok.push([e.x, e.y, 1.1]); Klank.bouw(); if (e.z === 2) s.meldw(t_('donker'), 5000); }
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
  Klank.klaar(); navigator.vibrate?.([30, 50, 30, 50, 120]); s.meldw(t_('kernVeilig', {n: kr, x: Object.entries(u).map(([k, n]) => `${n} ${t_(k)}`).join(', ')}), 6500); if (e.j) { e.j.st = 'weg'; Wezens.zie('trilloper'); if (!e.gez) { e.gez = 1; s.wk.push('een trilloper, en ontkomen'); } }
  // dieper zit er nog een die meer waard is. Opstijgen mag altijd
  if (e.nr + 1 < e.Z.kr.length) { e.nr++; Object.assign(e, {fase: 0, peil: [], diep: 0, vast: [...e.Z.vast], fles: e.Z.fles, aan: false, vastNu: false, g: null, q: null, rug: null, wacht: 5, stormen: e.stof0 ? [random() < .5 ? .3 : .6] : []}); plaats(s); setTimeout(() => s.ex === e && !s.af && s.meldw(t_('kernNog', {n: round(e.Z.kr[e.nr] * e.eng)}), 7000), 6600); }
}

// ---------------------------------------------------------------- elke tel
function tik(s, dt, n, dicht, sn, klap) {
  const e = s.ex; if (!e) return; if (n - (e.ht || 0) > 160) { e.ht = n; scherm(s); } if (dicht || s.af || s.tun) return;
  e.k += dt; if (e.j) $('vgooi').disabled = e.k < (e.gt_ || 0); const bijB = e.g ? hypot(e.x - s.x, e.y - s.z) : 99, bijL = hypot(s.x, s.z) < 7;
  if (e.g) {
    const g = e.g; if (e.fase === 2 && e.aan) {
      e.diep = min(1, e.diep + dt / e.Z.tijd); g.as.rotation.y += dt * 7; g.hoop.scale.setScalar(.2 + e.diep); g.as.position.y = -.5 * e.diep + .03 * sin(n / 40); e.gt = (e.gt || 0) - dt; if (e.gt < 0) { e.gt = .33; Klank.boor(max(.06, min(1, 9 / max(5, bijB)))); if (bijB < 14) s.beef = max(s.beef || 0, .05); }
      if (e.vast.length && e.diep > e.vast[0]) { e.vast.shift(); stop(s); }
      if (e.stormen.length && !e.storm && e.diep > e.stormen[0]) { e.stormen.shift(); begStorm(s); }
      if (e.diep >= 1) { e.fase = 3; e.aan = false; const k = kernmodel(0xc9a6ff); k.position.set(.9, .6, 0); g.add(k); Klank.klaar(); s.meldw(t_('taakKern'), 4000); }
    } const mis = e.vastNu; g.la.material.color.set(mis ? (n % 500 < 250 ? 0xff3a1a : 0x330a05) : e.aan ? 0x8fe8c0 : 0xffc46a); g.li.color.set(mis ? 0xff4a22 : 0xffb45a); g.li.intensity = (mis ? n % 500 < 250 : 1) * (14 + 26 * e.donker);
    if (bijB < 5 && s.o2 < .5 && e.fles > 0) { e.fles--; s.o2 = 1; Klank.adem(); s.meldw(t_('flesBoor')); }
  }
  if (e.fase === 4 && bijL) binnen(s);
  if (e.z === 2) donker(s, e, dt, n, bijB, bijL); if (e.storm) storm(s, e, dt, n, bijL); if (e.j) jager(s, e, dt, n, sn, klap);
  for (const q of e.stenen || []) { q.t += dt; const f = min(1, q.t / .9); q.m.position.set(q.a[0] + (q.c[0] - q.a[0]) * f, q.a[1] + (q.c[1] - q.a[1]) * f + sin(f * PI) * 5, q.a[2] + (q.c[2] - q.a[2]) * f); q.m.rotation.x += dt * 9; if (f === 1 && !q.af) { q.af = 1; Klank.stap(1.2); Klank.dreun(.25); if (e.j) hoor(e.j, q.c[0], q.c[2], 46, 1); } }
}
function stop(s) { const e = s.ex; e.aan = false; e.vastNu = true; s.meldw(t_('taakVast') + '.', 4200); Klank.mis(); navigator.vibrate?.([60, 40, 60]); }

// ---- storm: straling op kale werelden, stof waar lucht is
function begStorm(s) { const e = s.ex, stof = STOF.includes(s.p.wereld); e.storm = {t: stof ? 8 : 16, f: 0, stof, mist: s.S.fog?.density, raak: 0}; s.meldw(stof ? t_('stofKomt') : t_('stormKomt', {n: 16}), 5200); Klank.let(); navigator.vibrate?.([90, 60, 90]); }
const dekking = s => { if (hypot(s.x, s.z) < 7) return true; const zx = s.zd.x, zz = s.zd.z, l = hypot(zx, zz) || 1; return s.blok.some(q => { if (q[2] < 1.2) return false; const dx = s.x - q[0], dz = s.z - q[1], d = hypot(dx, dz); return d < q[2] + 2.4 && (dx * zx + dz * zz) / (d * l || 1) < -.15; }); };
function storm(s, e, dt, n) {
  const q = e.storm; q.t -= dt;
  if (q.stof) { const a = q.f ? min(1, q.t / 5) : 0; if (!q.f && q.t < 0) { q.f = 1; q.t = 26; Klank.barst(); } if (s.S.fog && q.mist != null) s.S.fog.density = naar(s.S.fog.density, q.mist * (1 + (q.f ? 7 * max(.0, a) : 0)), dt, 1.6); e.blind = q.f && q.t > 3; if (q.f && q.t < -6) { s.S.fog.density = q.mist; e.storm = null; e.blind = false; } return; }
  const d = dekking(s), w = $('vsch'); w.hidden = false; w.textContent = t_(d ? 'stormGoed' : 'stormIn', {n: Math.ceil(max(0, q.t))}); w.className = d ? 'goed' : '';
  if (!q.f) { // de waarschuwing. Wijs de dichtstbijzijnde dekking aan
    if (n - (q.lt || 0) > 4000) { q.lt = n; Klank.let(); } let m = null, md = 1e9; for (const k of s.blok) if (k[2] >= 1.2) { const c = hypot(k[0] - s.x, k[1] - s.z); if (c < md) { md = c; m = k; } } const l = hypot(s.zd.x, s.zd.z) || 1; e.dek = m && md < hypot(s.x, s.z) ? [m[0] - s.zd.x / l * (m[2] + .9), m[1] - s.zd.z / l * (m[2] + .9)] : [0, 4];
    if (q.t <= 0) { q.f = 1; q.t = 10; Klank.barst(); navigator.vibrate?.([200, 60, 200]); $('vstorm').hidden = false; } return; }
  // in de storm: geladen deeltjes geven witte flitsjes in je camera, net als bij echte ruimtesondes
  spikkels(d ? .25 : 1); if (random() < dt * (d ? 6 : 26)) Klank.geiger(d ? .25 : .8); if (!d) { s.o2 -= dt * [.018, .03, .03][e.z]; q.raak += dt; s.beef = max(s.beef || 0, .04); }
  if (q.t <= 0) { $('vstorm').hidden = w.hidden = true; e.dek = null; if (q.raak < 2) { Smid.s.kr = (+Smid.s.kr || 0) + 10; Smid.bewaar(); s.meldw(t_('stormUit'), 4200); Klank.klaar(); } else s.meldw(t_('stormRaak'), 4600); e.storm = null; }
}
function spikkels(k) { const c = $('vstorm'), x = c.getContext('2d'); if (c.width !== 211) { c.width = 211; c.height = 98; } x.clearRect(0, 0, 211, 98); for (let i = 0; i < 70 * k; i++) { x.fillStyle = `rgba(255,255,255,${.35 + random() * .65})`; const l = random() < .12 ? 2 + random() * 7 : 1; x.fillRect(random() * 211, random() * 98, l, 1); } }

// ---- het donker
function donker(s, e, dt, n, bijB, bijL) {
  const wil = e.fase < 5 && (e.fase >= 2 || e.nr) ? 1 : 0; if (!wil && !e.donker) return; e.donker = abs(wil - e.donker) < .004 ? wil : naar(e.donker, wil, dt, wil ? 7 : 3);
  if (!e.li) { e.li = s.S.children.filter(o => o.isHemisphereLight || o.isDirectionalLight).map(o => [o, o.intensity]); e.env = s.S.environmentIntensity; e.he = []; s.hemel.traverse(o => { const m = o.material; if (m && !o.isPoints) e.he.push([m, m.color ? m.color.clone() : null, m.opacity]); }); e.fog = s.S.fog && {k: s.S.fog.color.clone(), d: s.S.fog.density}; s.S.fog ??= new T.FogExp2(0x000000, 0);
    const la = e.lamp = new T.SpotLight(0xfff1d8, 0, 40, .62, .75, 1.35); la.position.set(.16, 1.8, .25); la.target.position.set(0, .5, 9); s.ik.add(la, la.target); e.lampAan = true; }
  const d = e.donker, u = 1 - .93 * d; for (const [o, i] of e.li) o.intensity = i * (o.isHemisphereLight ? 1 - .88 * d : u); s.S.environmentIntensity = e.env * (1 - .9 * d); for (const [m, k, o] of e.he) { if (k) m.color.copy(k).multiplyScalar(1 - .975 * d); if (m.transparent) m.opacity = o * (1 - .9 * d); }
  s.S.fog.color.copy(e.fog ? e.fog.k : _a.z ??= new T.Color(0)).multiplyScalar(1 - .97 * d); s.S.fog.density = (e.fog ? e.fog.d : 0) + .02 * d;
  // de lamp flikkert als er iets in de buurt is
  const bang = e.j && e.j.d < 26 ? 1 - e.j.d / 26 : 0, fl = bang && random() < bang * .12 ? .25 : 1; e.lamp.intensity = e.lampAan ? 170 * min(1, d * 2) * fl : 0; $('vlamp').hidden = d < .4; if (s.e?.t === 'vlam' && !s.e.let) s.e.k = 0;
  if (!e.jager) { // geen leven hier, wel kou en kraken
    if (d > .5 && !e.kr) { e.kr = 1; s.meldw(t_('kraak'), 5200); } e.kt = (e.kt ?? 6) - dt; if (d > .5 && e.kt < 0) { e.kt = 5 + random() * 9; Klank.kraak(.5 + random() * .5); s.beef = .22; navigator.vibrate?.(30); } if (d > .5 && bijB > 9 && !bijL) s.o2 -= dt * .0007; }
  else if (d > .45 && !e.j && e.fase >= 2 && e.fase < 5) { e.wacht = (e.wacht ?? 9) - dt; if (e.wacht < 0) roep(s, e); }
}

// ---- de jager. Hij hoort alleen trillingen: rennen, springen, de boor, een gegooide steen
function roep(s, e) { const g = jagermodel(), a = atan2(e.x, e.y) + (random() - .5) * 1.6, x = e.x + sin(a) * 62, z = e.y + cos(a) * 62, l = hypot(x, z), f = l > 128 ? 128 / l : 1; s.S.add(g); e.j = {g, x: x * f, z: z * f, h: a + PI, v: 0, st: 'ver', tx: e.x, tz: e.y, al: 0, t: 0, d: 99, stap: 0}; const j = e.j; for (const p of g.poten) { zetvoet(s, j, p, p.voet); p.van.copy(p.voet); p.doel.copy(p.voet); } s.meldw(t_('jKomt'), 5200); Klank.brul(.35); $('vgooi').hidden = false; navigator.vibrate?.([300, 100, 300]); setTimeout(() => s.ex === e && !s.af && s.meldw(t_('jTip1'), 5600), 6500); setTimeout(() => s.ex === e && !s.af && s.meldw(t_('jTip2'), 6000), 14500); }
const zetvoet = (s, j, p, uit, vo = 0) => { const a = j.h + p.s * -1 * (p.r === 0 ? .75 : p.r === 1 ? 1.5 : 2.3), r = 1.75, x = j.x + sin(a) * r + sin(j.h) * vo, z = j.z + cos(a) * r + cos(j.h) * vo; return uit.set(x, s.H(x, z), z); };
function hoor(j, x, z, bereik, zeker) { const d = hypot(j.x - x, j.z - z); if (d > bereik || j.st === 'rust') return false; j.tx = x; j.tz = z; if (zeker) { j.lok = 1; if (j.st !== 'jaagt' || d < 30) { j.st = 'zoekt'; j.t = 7; j.al = 0; } } return true; }
function jager(s, e, dt, n, sn, klap) {
  const j = e.j, g = j.g, dx = s.x - j.x, dz = s.z - j.z, d = j.d = hypot(dx, dz), bijL = hypot(s.x, s.z) < 7; j.t -= dt;
  // hoeveel trilling maak je? Sluipen hoort hij pas vlakbij
  const luid = klap > 0 ? 32 : sn > 4.7 ? 30 : sn > 3 ? 13 : sn > .4 ? 5 : 1.2, bereik = luid * (s.zwaar ? 1.2 : 1) * (1 + .12 * e.nr), gehoord = !bijL && d < bereik && j.st !== 'rust' && j.st !== 'weg';
  if (j.st === 'weg') { j.tx = j.x + sin(j.h) * 20; j.tz = j.z + cos(j.h) * 20; if (d > 70) { s.S.remove(g); e.j = null; $('vgooi').hidden = true; return; } }
  else if (j.st === 'rust') { if (j.t < 0) j.st = 'ver'; }
  else if (gehoord) { j.al = min(1.6, j.al + dt * (d < 9 ? 3.5 : 1.15)); if (j.al > 1) { if (j.st !== 'jaagt') { j.st = 'jaagt'; Klank.brul(min(1, 22 / d)); s.meldw(t_('jJaagt'), 2600); navigator.vibrate?.([120, 40, 220]); e.gejaagd = (e.gejaagd || 0) + 1; } j.tx = s.x; j.tz = s.z; j.t = 2.4; } else if (j.st !== 'jaagt') { j.st = 'zoekt'; j.tx = s.x; j.tz = s.z; j.t = 5; } }
  else { j.al = max(0, j.al - dt * .4); if (j.st === 'jaagt' && j.t < 0 && hypot(j.tx - j.x, j.tz - j.z) < 3) { j.st = 'zoekt'; j.t = 8; s.meldw(t_('jKwijt'), 3000); } if (j.st === 'zoekt' && j.t < 0) { j.st = 'ver'; j.lok = 0; } }
  const bx = e.x - j.x, bz = e.y - j.z, bd = hypot(bx, bz);
  if (j.st === 'ver') { if (e.fase === 2 && e.aan) { j.tx = e.x; j.tz = e.y; if (bd < 3.4) { stop(s); s.meldw(t_('jBoor'), 4200); j.st = 'zoekt'; j.t = 10; const a = random() * 6.3; j.tx = j.x + cos(a) * 24; j.tz = j.z + sin(a) * 24; } } else if (hypot(j.tx - j.x, j.tz - j.z) < 3 || j.t < -14) { j.t = 0; const a = random() * 6.3, r = 12 + random() * 26, m = random() < .45 ? [s.x, s.z] : [e.x, e.y]; j.tx = m[0] + cos(a) * r; j.tz = m[1] + sin(a) * r; } }
  else if (j.st === 'zoekt' && hypot(j.tx - j.x, j.tz - j.z) < 2.2) { const a = random() * 6.3, r = 5 + random() * 7; j.tx = j.x + cos(a) * r; j.tz = j.z + sin(a) * r; if (random() < .6) Klank.klik(min(1, 14 / d)); }
  // snel rechtuit, traag in de bocht. Grote rotsen moet hij omheen
  const wh = atan2(j.tx - j.x, j.tz - j.z), da = hoek(wh - j.h), max_ = {jaagt: 7.1 + .25 * e.nr, zoekt: 3.1, ver: 3.6, rust: 4, weg: 6}[j.st]; j.h += max(-1, min(1, da * 2.5)) * dt * (j.st === 'jaagt' ? 1.25 : 1.6); j.v = naar(j.v, max_ * max(.2, cos(da)), dt, .5); j.x += sin(j.h) * j.v * dt; j.z += cos(j.h) * j.v * dt;
  for (const [X, Z, r] of s.blok) { if (r < .9) continue; const ox = j.x - X, oz = j.z - Z, q = hypot(ox, oz), R = r + 1.25; if (q < R) { j.x = X + ox / (q || 1) * R; j.z = Z + oz / (q || 1) * R; j.v *= 1 - 2 * dt; j.h += dt * 1.4 * (hoek(atan2(ox, oz) - j.h) > 0 ? 1 : -1); } }
  { const q = hypot(j.x, j.z); if (q < 10) { j.x *= 10 / (q || 1); j.z *= 10 / (q || 1); if (j.st === 'jaagt' && bijL) { j.st = 'zoekt'; j.t = 6; } } if (q > 134) { j.x *= 134 / q; j.z *= 134 / q; } }
  beweeg(s, j, dt, n, d); rand(s, e, j, dt, n, d);
  // hij moet je eerst gehoord hebben. Loopt hij tegen je aan, dan heb je nog een tel om weg te komen
  if (d < 2.1 && !bijL && j.st !== 'rust' && j.st !== 'weg') { if (j.st !== 'jaagt') { j.st = 'jaagt'; j.al = 1.6; j.t = 2.4; j.tx = s.x; j.tz = s.z; j.v = 0; j.gr = 1.6; Klank.brul(1); s.meldw(t_('jJaagt'), 2600); navigator.vibrate?.([120, 40, 220]); e.gejaagd = (e.gejaagd || 0) + 1; } else if (!(j.gr > 0)) gepakt(s, e); }
  j.gr = max(0, (j.gr || 0) - dt); if (j.gr > 0) j.v *= .6;
}
// poten: elke voet blijft staan tot hij te ver achterblijft, dan stapt hij
function beweeg(s, j, dt, n, d) {
  const g = j.g, hg = 1.75 + .12 * sin(n / 420) - (j.st === 'zoekt' ? .45 : 0); let y = 0; for (const p of g.poten) y += p.voet.y / 6; j.y = naar(j.y ?? y, y, dt, .25); g.lijf.position.set(j.x, j.y + hg, j.z); g.lijf.rotation.set(j.st === 'zoekt' ? .22 + .08 * sin(n / 300) : .05, j.h, .05 * sin(n / 260)); g.kop.rotation.set(.1 * sin(n / 170), .35 * sin(n / (j.st === 'jaagt' ? 120 : 520)), 0); for (const [i, h] of g.haar.entries()) h.rotation.x = PI / 2 - .25 - (i % 2) * .35 + .09 * sin(n / 90 + i * 1.7);
  const tmp = _a.t ??= new T.Vector3, kn = _a.k ??= new T.Vector3, hp = _a.h ??= new T.Vector3; let bezig = 0; for (const p of g.poten) if (p.f < 1) bezig++;
  for (const p of g.poten) { zetvoet(s, j, p, tmp, j.v * .16); if (p.f >= 1 && bezig < 3 && tmp.distanceTo(p.voet) > .75 + j.v * .07) { p.van.copy(p.voet); p.doel.copy(tmp); p.f = 0; bezig++; } if (p.f < 1) { p.f = min(1, p.f + dt * (3.2 + j.v * .75)); p.voet.lerpVectors(p.van, p.doel, p.f); p.voet.y += sin(p.f * PI) * .65; if (p.f === 1 && n - j.stap > 110) { j.stap = n; const v = min(1, 11 / max(4, d)); if (d < 60) Klank.dreun(v * .8); if (d < 15) { s.beef = max(s.beef || 0, .16 * (1 - d / 15)); navigator.vibrate?.(round(18 + 30 * (1 - d / 15))); } } }
    hp.copy(p.heup).applyEuler(g.lijf.rotation).add(g.lijf.position); kn.addVectors(hp, p.voet).multiplyScalar(.5); const a = atan2(p.voet.x - j.x, p.voet.z - j.z); kn.x += sin(a) * .55; kn.z += cos(a) * .55; kn.y = max(hp.y, p.voet.y) + .95; tussen(p.b1, hp, kn); tussen(p.b2, kn, p.voet); p.kn.position.copy(kn); }
}
// hartslag en donkere randen: hoe dichterbij, hoe sneller
function rand(s, e, j, dt, n, d) { const b_ = max(0, min(1, 1 - (d - 4) / 30)) * (j.st === 'jaagt' ? 1 : .7); $('vrand').style.opacity = (b_ * (.75 + .25 * sin(n / 170))).toFixed(2); e.ha = (e.ha || 0) - dt; if (b_ > .12 && e.ha < 0) { e.ha = 1.15 - .72 * b_; Klank.hart(.25 + .6 * b_); } }
function gepakt(s, e) {
  const j = e.j; Klank.brul(1); navigator.vibrate?.([400, 80, 200]); e.pak = (e.pak || 0) + 1; const w = $('vvlam'); w.style.background = '#000'; w.style.opacity = 1; const X = s.x, Z = s.z; s.weg_ = 1; j.st = 'rust'; j.t = 24; const a = atan2(j.x, j.z) + 1.2; j.x = sin(a) * 100; j.z = cos(a) * 100; j.tx = j.x; j.tz = j.z; for (const p of j.g.poten) { zetvoet(s, j, p, p.voet); p.f = 1; }
  s.laatvallen(X, Z); if (e.fase === 4) { e.fase = 3.5; s.zwaar = 0; s.ik.remove(e.rug); const g = kernmodel(0xc9a6ff); g.rotation.z = PI / 2; g.scale.setScalar(1.3); g.position.set(X, s.H(X, Z) + .22, Z); s.S.add(g); const li = new T.PointLight(0xc9a6ff, 12, 9); li.position.y = 1; g.add(li); s.dk.push({s: 'exp', id: 'kern', x: X, z: Z, g, e, zicht: true, ver: 1.4}); }
  Object.assign(s, {x: 1.8, z: 5.2, wx: 0, wz: 0, yaw: PI, draai: PI, op: true, hop: false, vy: 0, jx: 0, jy: 0}); s.y = s.cy = s.H(s.x, s.z); s.o2 = max(s.o2, .55); s.bij = null; $('vrand').style.opacity = 0; setTimeout(() => { w.style.transition = 'opacity 1.4s'; w.style.opacity = 0; s.meldw(t_('jPak'), 5600); setTimeout(() => { w.style.background = w.style.transition = ''; }, 1500); }, 1100);
}
function gooi(s) { const e = s?.ex; if (!e?.j || s.tun || e.k < (e.gt_ || 0)) return; e.gt_ = e.k + 3; const m = Grond.steen(T, .16, 0x8c8579, 3), r = 24, x = s.x + sin(s.yaw) * r, z = s.z + cos(s.yaw) * r; s.S.add(m); (e.stenen ??= []).push({m, t: 0, a: [s.x, s.y + 1.6, s.z], c: [x, s.H(x, z) + .1, z]}); s.buk = .6; Klank.stap(.5); }

// ---------------------------------------------------------------- schermdelen: de opdracht en het kaartje met cirkels
function regel(s) { const e = s.ex, D = e.Z.diep, n = round(e.diep * D); return e.fase === 0 ? t_(e.peil.length > 1 ? 'peil2' : e.peil.length ? 'peil1' : 'peil0') : e.fase === 1 ? t_('gevonden') : e.fase === 2 ? e.vastNu ? t_('taakVast') : t_(e.aan ? 'taakBoor' : 'taakStil', {n, m: D}) : e.fase === 3 ? t_('taakKern') : e.fase === 3.5 ? t_('taakLigt') : e.fase === 4 ? t_('taakDraag') : t_('taakAf'); }
function scherm(s) {
  const e = s.ex, v = $('vtaak'), k = $('vkaartje'), m = e.Z.kr.length, r = (m > 1 && e.fase < 5 ? t_('kernNr', {n: e.nr + 1, m}) + ' ' : '') + regel(s); v.hidden = !!s.tun; k.hidden = !!s.tun || e.fase > 0 || !e.peil.length; if (v.r !== r + (e.fase === 2)) { v.r = r + (e.fase === 2); v.innerHTML = `<span></span>${e.fase === 2 ? '<i><u></u></i>' : ''}`; v.firstChild.textContent = r; } if (e.fase === 2) v.querySelector('u').style.width = e.diep * 100 + '%'; v.className = e.vastNu ? 'mis' : e.fase === 5 ? 'af' : ''; if (k.hidden) return;
  const N = 176, x = k.getContext('2d'), sc = N / 2 / 128; if (k.width !== N) k.width = k.height = N; x.clearRect(0, 0, N, N); x.save(); x.beginPath(); x.arc(N / 2, N / 2, N / 2 - 1, 0, 7); x.clip(); x.fillStyle = '#07161ae0'; x.fillRect(0, 0, N, N); x.translate(N / 2, N / 2); x.rotate(s.yaw); x.scale(-1, -1); // vooruit is boven
  x.lineWidth = 5; x.strokeStyle = '#c9a6ffcc'; for (const q of e.peil) { x.beginPath(); x.arc(q.x * sc, q.z * sc, q.d * sc, 0, 7); x.stroke(); } x.fillStyle = '#fff6e688'; for (const q of e.peil) { x.beginPath(); x.arc(q.x * sc, q.z * sc, 4, 0, 7); x.fill(); }
  x.fillStyle = '#ff7a52'; x.fillRect(-6, -6, 12, 12); x.save(); x.translate(s.x * sc, s.z * sc); x.rotate(-s.draai); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0, 13); x.lineTo(8, -8); x.lineTo(-8, -8); x.fill(); x.restore(); x.restore();
}
$('vlamp').onclick = () => { const e = Veld.v?.ex; if (!e) return; e.lampAan = !e.lampAan; $('vlamp').textContent = t_(e.lampAan ? 'lampUit' : 'lampAan'); Klank.stap(.3); }; $('vgooi').onclick = () => gooi(Veld.v); $('vlamp').textContent = t_('lampUit'); $('vgooi').textContent = t_('gooi');
return {begin, tik, scan, knop, naamQ, doe, tekst, knoppen, wis, label, zwaarte, leeft, gooi, dekking, vind, ZWAAR};
})();
