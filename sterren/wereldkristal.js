// Wereldkristal: op elke enge wereld uit ons zonnestelsel groeit een kristal dat nergens anders bestaat (verzonnen). Eén per landing, hooguit drie per wereld.
// Je hakt het los (dat hoort een jager ook) en je hebt het pas als je zelf opstijgt. Thuis groeit het naast het gebouw dat er voorgoed beter van wordt.
// Opslag: Smid.s.wkr = {Mars: 2, Io: 1}. De rest van het spel vraagt alleen Wereldkristal.maal(gebouw): een getal om mee te vermenigvuldigen.
const Wereldkristal = (() => {
const {sin, cos, PI, min, max, hypot, abs, round} = Math, t_ = BT.t, MAX = 3, SLAG = 3; let T = null, thuisG = null;
// wereld: [gebouw, kleur]. De vrolijke werelden hebben hun eigen gaven (gaven.js) en staan hier niet
const L = {Mars: ['smelter', 0xff5a3c], Mercury: ['werkplaats', 0xffc23c], Venus: ['keuken', 0xff8ad0], Europa: ['kas', 0x5fe0ff], Ganymede: ['lab', 0x9a7cff], Callisto: ['schip', 0x7dffb0], Io: ['koepel', 0xe8f03a], psyche: ['vracht', 0xffa24a], Pluto: ['silo', 0xc4d8ff]};
const PER = {vracht: .04, silo: 15}, deel = w => PER[w] ?? .06;
Object.assign(BT.N, {
  wkr_naam: ['Wereldkristal', 'World crystal'], wkr_hak: ['Loshakken', 'Break loose'], wkr_mee: ['Pas van jou als je opstijgt.', 'Only yours once you take off.'], wkr_heb: ['Wereldkristal {n} van 3: {t}', 'World crystal {n} of 3: {t}'],
  wkr_smelter: ['smelterij {p}% sneller', 'smelter {p}% faster'], wkr_werkplaats: ['werkplaats {p}% sneller', 'workshop {p}% faster'], wkr_keuken: ['keuken {p}% sneller', 'kitchen {p}% faster'], wkr_kas: ['kas {p}% sneller', 'greenhouse {p}% faster'], wkr_lab: ['lab {p}% sneller', 'lab {p}% faster'],
  wkr_schip: ['vluchten {p}% goedkoper', 'flights {p}% cheaper'], wkr_koepel: ['bouwen {p}% sneller', 'building {p}% faster'], wkr_vracht: ['{p}% meer krediet', '{p}% more credits'], wkr_silo: ['silo {p} plekken groter', 'silo holds {p} more']});
const boek = () => { const s = Smid.s; return s.wkr && typeof s.wkr === 'object' && !Array.isArray(s.wkr) ? s.wkr : {}; }, sl = p => p && !p.alarm && Object.hasOwn(L, Uitrusting.sleutel(p)) ? Uitrusting.sleutel(p) : '';
const aantal = k => max(0, min(MAX, boek()[k] | 0)), van = w => Object.keys(L).find(k => L[k][0] === w), som = w => { const k = van(w); return k ? aantal(k) * deel(w) : 0; };
// ---- wat het spel vraagt. Sneller en goedkoper: onder 1. Meer krediet: boven 1. De silo krijgt er plekken bij
const maal = w => w === 'vracht' ? 1 + som(w) : 1 - som(w), plekken = () => som('silo');
const tekst = (k, n) => { const w = L[k][0], d = deel(w); return t_('wkr_' + w, {p: w === 'silo' ? n * d : round(n * d * 100)}); };

// ---- het model: zes schachten uit één voet, als één vorm
let vorm_ = null; function vorm() {
  if (vorm_) return vorm_; const P = [], R = Wereldplek.bron(41), o = new T.Object3D(); for (let i = 0; i < 6; i++) { const a = i * 1.26, h = i ? .75 + R() * .7 : 2, d = i ? .34 : 0, g = new T.LatheGeometry([[0, 0], [.2, 0], [.25, .7], [0, 1]].map(q => new T.Vector2(...q)), 6).toNonIndexed(); o.position.set(cos(a) * d, 0, sin(a) * d); o.rotation.set(sin(a) * (i ? .5 : .06), a, -cos(a) * (i ? .5 : 0)); o.scale.set(i ? .85 : 1.3, h, i ? .85 : 1.3); o.updateMatrix(); g.applyMatrix4(o.matrix); P.push(...g.attributes.position.array); }
  vorm_ = new T.BufferGeometry(); vorm_.setAttribute('position', new T.Float32BufferAttribute(P, 3)); vorm_.computeVertexNormals(); return vorm_; }
const stof = (kl, e = .5) => new T.MeshStandardMaterial({color: kl, emissive: kl, emissiveIntensity: e, roughness: .12, metalness: .05, flatShading: true});

// ---- op een landing: vanaf je derde vlucht, ook als er die keer een ander gevaar is dan een jager
function begin(s, T_, b) {
  T = T_; s.wkr = null; const k = sl(s.p); if (!k || (+Smid.s.vl || 0) < 3 || s.tocht === 'eerste' || s.tocht === 'blij' || !s.ex || aantal(k) >= MAX) return;
  const R = Wereldplek.bron(Wereldplek.getal('wkr' + k + s.zaad)), M = s.decor?.meer; let B = null, bs = 1e9;
  for (let i = 0; i < 90; i++) { const a = R() * 2 * PI, r = min(s.rand - 14, 58 + R() * 34), x = sin(a) * r, z = cos(a) * r; let f = 0; for (const q of [[2.5, 0], [-2.5, 0], [0, 2.5], [0, -2.5]]) f += abs(s.H(x + q[0], z + q[1]) - s.H(x, z)); for (const q of s.blok) if (hypot(q[0] - x, q[1] - z) < q[2] + 3) f += 20; for (const q of s.dk) if (hypot(q.x - x, q.z - z) < 10) f += 14; for (const q of s.ov?.zones || []) if (hypot(q.x - x, q.z - z) < q.r + 3) f += 30; if (M && hypot(M[0] - x, M[1] - z) < M[2] + 5) f += 300; if (s.decor?.heet && s.decor.heet(x, z) > 50) f += 300; if (f < bs) { bs = f; B = [x, z]; } }
  if (!B || bs >= 300) return; const [x, z] = B, kl = L[k][1], g = new T.Group(), m = new T.Mesh(vorm(), stof(kl)); m.scale.setScalar(1.5); g.add(m); const gl = b.gloed(kl, 9); gl.position.y = 1.8; gl.material.opacity = .6; g.add(gl); g.position.set(x, s.H(x, z) - .1, z); s.S.add(g); s.land.vrij(x, z, 2.4);
  s.wkr = {k, hp: SLAG, tr: 0, m, gl, kl, q: {s: 'exp', wkr: 1, id: 'wkr', x, z, g, ver: 2.2, zicht: true}}; s.dk.push(s.wkr.q);
}
function tik(s, dt, n) { const o = s.wkr; if (!o || o.mee) return; o.tr = max(0, o.tr - dt); o.m.rotation.z = o.tr * .25 * sin(n / 18); o.m.material.emissiveIntensity = .5 + .22 * sin(n / 620) + o.tr; o.gl.material.opacity = .5 + .16 * sin(n / 620); }
const knop = () => t_('wkr_hak'), naam = () => t_('wkr_naam');
function doe(s, q) {
  const o = s.wkr; if (!o || o.mee) return; o.hp--; o.tr = .4; s.buk = 1; s.beef = max(s.beef || 0, .12); navigator.vibrate?.(25); Klank.hak('kwarts', o.hp <= 0); if (s.ex?.J) Jagers.hoor(s.ex, s.x, s.z, 40, 1); if (o.hp > 0) return;
  o.mee = 1; q.weg = true; if (q.straal) q.straal.visible = false; s.S.remove(q.g); s.bij = null; Afloop.golf(s, q.x, q.z, o.kl, 30, 2.2); Klank.binnen(2); navigator.vibrate?.([30, 40, 90]); s.meldw(t_('wkr_mee'), 4200);
}
// zelf opgestegen: nu is het van jou. Ga je dood of laat je je ophalen, dan ligt er de volgende keer weer een
function thuis(s) { const o = s.wkr; if (!o?.mee || o.nr) return; const n = aantal(o.k) + 1; if (n > MAX) return; Smid.s.wkr = {...boek(), [o.k]: n}; o.nr = n; Smid.bewaar(); }
const gedaan = s => s.wkr?.nr ? t_('wkr_heb', {n: s.wkr.nr, t: tekst(s.wkr.k, s.wkr.nr)}) : '';

// ---- planscherm: drie kristallen, gevuld wat je hebt, en wat het volgende doet
function plan(p) { const k = sl(p); if (!k || (+Smid.s.vl || 0) < 2) return ''; const n = aantal(k), c = '#' + L[k][1].toString(16).padStart(6, '0'), t = tekst(k, min(MAX, n + 1)); return `<p class="wkp" style="display:flex;align-items:center;gap:4px;margin:0 0 8px;font-size:15px" aria-label="${t_('wkr_naam')} ${n}/${MAX}: ${t}">${Array.from({length: MAX}, (_, i) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 1.500l6 7V19l-6 3.500L6 19V8.500z" fill="${i < n ? c : 'none'}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/></svg>`).join('')}<span style="margin-left:6px">${t}</span></p>`; }

// ---- thuis: per wereld een groepje naast het gebouw, één kristal erbij per vondst
function zet(b, W) {
  T = b.T; if (thuisG) { thuisG.parent?.remove(thuisG); thuisG.traverse(o => o.material?.dispose?.()); } thuisG = new T.Group(); thuisG.name = 'wereldkristal'; const S = Mooi.staat(), vrij = (x, z) => S.every(o => hypot(o.x - x, o.z - z) > (Mooi.L[o.k]?.r || 1) + 1.1) && !Plattegrond.opPad(x, z, .5);
  for (const k in L) { const n = aantal(k), w = L[k][0], P = W.PLAATS[w]; if (!n || !P || Smid.BOUW[w] && !Smid.geb(w)) continue; const [x, z, r] = P, u = x < 0 ? -1 : 1, l = [[x + u * r * .55, z + r + 1.1], [x + u * (r + .9), z + r * .8], [x - u * r * .4, z + r + 1.1], [x + u * (r + 1), z]], [X, Z] = l.find(q => vrij(...q)) || l[0];
    const I = new T.InstancedMesh(vorm(), stof(L[k][1], .35), n), o = new T.Object3D(); for (let i = 0; i < n; i++) { const a = i * 2.2 + .6; o.position.set(X + (i ? cos(a) * .95 : 0), W.hoogte(X, Z), Z + (i ? sin(a) * .95 : 0)); o.rotation.y = a; o.scale.setScalar([1.5, 1.1, .95][i]); o.updateMatrix(); I.setMatrixAt(i, o.matrix); } I.castShadow = true; I.frustumCulled = false; thuisG.add(I); }
  W.sc.add(thuisG);
}
return {L, MAX, sl, aantal, maal, plekken, tekst, begin, tik, knop, naam, doe, thuis, gedaan, plan, zet};
})();
globalThis.Wereldkristal = Wereldkristal;
