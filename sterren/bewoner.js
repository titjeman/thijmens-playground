// Bewoner: wie er deze landing rondloopt. Elke wereld heeft drie of vier bewoners die er passen; de bekende komt de eerste keer, daarna nooit twee keer dezelfde.
// Elk dier en elke jager is ook een persoon: eigen grootte, kleur, kenmerk en karakter. Op spannende werelden is er soms geen jager, maar gevaar uit de lucht of de grond.
// Het planscherm weet hier niets van (B7): soort, sterren en buit horen bij de wereld en komen uit Soorten.rij.
// Opslag: Smid.s.bwn[wereld] = {n: aantal landingen, w: wie er al was, de laatste achteraan, g: landingen sinds het laatste andere gevaar}
const Bewoner = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, floor, round, random} = Math; let T = null;
// binnen één wereld altijd verschillende lijven. Echte reuzen staan alleen in het rijtje van hun eigen wereld
const WERELD = {
  Moon: ['stofpluis', 'krukel', 'gapper'], Titan: ['dobber', 'krukel', 'gapper'], ceres: ['krukel', 'stofpluis', 'sneeuwneus'], enceladus: ['sneeuwneus', 'stofpluis', 'krukel'],
  Mars: ['snuffel', 'maaiwagen', 'klemspin', 'pekelworm'], Mercury: ['zonnerad', 'klemspin', 'maaiwagen', 'scherfzwerm'], Venus: ['drukkrab', 'nevelrog', 'roodmantel', 'klemspin'], bennu: ['stofpluis', 'krukel', 'gapper'], miranda: ['sneeuwneus', 'stofpluis', 'krukel'], vesta: ['stofpluis', 'gapper', 'krukel'], halley: ['sneeuwneus', 'stofpluis', 'krukel'], arrokoth: ['krukel', 'sneeuwneus', 'stofpluis'], trappist: ['gapper', 'krukel', 'stofpluis'], 71683: ['gapper', 'stofpluis', 'krukel'],
  Ganymede: ['lichtkwal', 'pekelworm', 'klemspin', 'maaiwagen'], Europa: ['ijsduiker', 'klemspin', 'scherfzwerm', 'maaiwagen'], Callisto: ['wachter', 'pluimslang', 'klemspin', 'snuffel'],
  Io: ['zwavelgloeier', 'drukkrab', 'pluimslang', 'roedel'], psyche: ['scherfzwerm', 'klemspin', 'zonnerad', 'maaiwagen'], Pluto: ['vorstganger', 'ijsduiker', 'roedel', 'spiegelman'],
  27989: ['roedel', 'roodmantel', 'spiegelman', 'nevelrog'], zwerver: ['vorstganger', 'ijsduiker', 'roedel', 'spiegelman'], barnard: ['zonnerad', 'maaiwagen', 'klemspin', 'roodmantel']};
const GROEP = {ster: ['trilloper', 'nevelrog', 'sprinkhaak', 'pekelworm'], rood: ['roodmantel', 'nevelrog', 'trilloper', 'sprinkhaak'], blauw: ['stormrog', 'spiegelman', 'roedel', 'sprinkhaak'], ijs: ['pekelworm', 'klemspin', 'scherfzwerm', 'spiegelman'], puin: ['klemspin', 'scherfzwerm', 'maaiwagen', 'zonnerad'], rest: ['scherfzwerm', 'maaiwagen', 'spiegelman', 'roedel'], kaal: ['maaiwagen', 'zonnerad', 'klemspin', 'roodmantel'], lief: ['gapper', 'krukel', 'stofpluis']};
const lijf = k => Jagers.LIJST[k]?.lijf || k;
// de vaste bewoners van een wereld, de bekende voorop
function lijst(p) { const r = Soorten.rij(p), b = r[3], L = WERELD[p.wereld || p.bron || p.hip] || GROEP[p.alarm ? 'rest' : r[0] === 'lief' ? 'lief' : p.k === 'ster' && !p.scene ? 'kaal' : p.k] || GROEP.puin, uit = [b]; for (const k of L) if (!uit.some(q => lijf(q) === lijf(k) || new Set([lijf(q), lijf(k)]).size === 2 && ['tril', 'klein'].includes(lijf(q)) && ['tril', 'klein'].includes(lijf(k)))) uit.push(k); return uit.slice(0, 4); }

// ---------------------------------------------------------------- één individu
const KENMERK = ['', '', 'mast', 'steen'], AARD = ['rustig', 'nieuwsgierig', 'schuw', 'fel'];
function individu(r, eerste) { const u = r(); return eerste ? {f: 1, kl: 0, km: '', aard: 'rustig'} : {f: u < .3 ? .7 + r() * .2 : u < .7 ? .92 + r() * .2 : 1.25 + r() * .35, kl: floor(r() * 3), km: KENMERK[floor(r() * 4)], aard: AARD[floor(r() * 4)]}; }
const kleur = (k, i, licht) => { const c = new T.Color(k), h = {}; c.getHSL(h); if (i === 1) c.setHSL((h.h + (licht ? .12 : .06)) % 1, min(1, h.s * 1.15 + (licht ? 0 : .06)), h.l * (licht ? 1 : .72)); if (i === 2) c.setHSL((h.h + (licht ? .45 : .5)) % 1, h.s * (licht ? 1 : .7), min(.8, h.l * (licht ? 1 : 1.3) + (licht ? 0 : .05))); return c.getHex(); };
// de jager zoals Jagers hem gebruikt. Een reus blijft een reus en een kleine blijft klein, want daar hangt gedrag aan
function soort(T_, q, b) {
  T = T_; const v = b?.ind; if (!v || v.f === 1 && !v.kl && v.aard === 'rustig') return q; const s0 = q.sc || 1, reus = s0 > 2; let s = s0 * (reus ? max(.86, min(1.18, v.f)) : v.f); s = reus ? max(2.05, s) : min(1.95, s); const f = s / s0, n = v.aard === 'nieuwsgierig', fel = v.aard === 'fel', sch = v.aard === 'schuw';
  // groot is trager maar ziet verder, klein is sneller en merkt minder. Samen blijft het even zwaar
  return {...q, sc: s === 1 ? undefined : s, r1: (q.r1 || 2.1) * max(.85, min(1.25, f)), onder: q.onder && q.onder * f, v: q.v * (1 + max(-.05, min(.05, (1 - f) * .12))) * (fel ? 1.04 : n ? .97 : 1), r: q.r * (1 + max(-.08, min(.08, (f - 1) * .2))) * (fel ? .92 : n ? 1.06 : sch ? .95 : 1), k: [kleur(q.k[0], v.kl), kleur(q.k[1], v.kl, 1)]};
}
// wat er op zijn rug zit: een oude zendmast met een lampje, of aangegroeide steen
function versier(T_, s, g, q, b) {
  T = T_; const m = b?.ind?.km; if (!m || !['hond', 'wagen', 'krab', 'spin', 'gloeier', 'lang', 'tril', 'klein', 'beeld'].includes(q.lijf)) return; const w = g.in_ || g, v = new T.Vector3; w.updateMatrixWorld(true); const inv = w.matrixWorld.clone().invert(); let y = 0, br = 0;
  w.traverse(o => { if (!o.isMesh || o.isInstancedMesh || !o.visible) return; const p = o.geometry.attributes.position, st = max(1, floor(p.count / 900)); for (let i = 0; i < p.count; i += st) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv); if (abs(v.x) < .16 && abs(v.z) < .3) { y = max(y, v.y); } br = max(br, abs(v.x)); } }); if (y < .2 || y > 6) return;
  const h = new T.Group, me = (k, o = {}) => new T.MeshStandardMaterial({color: k, roughness: .8, ...o}); h.position.y = y - .06; h.scale.setScalar(max(.5, min(1.3, br * .7)));
  if (m === 'mast') { const a = new T.Mesh(new T.CylinderGeometry(.018, .03, 1.1, 6).translate(0, .5, 0), me(0x4a4e52, {metalness: .6})), c = new T.Mesh(new T.SphereGeometry(.05, 8, 6), new T.MeshBasicMaterial({color: 0xff6a4a})); a.rotation.z = .35; c.position.set(-.37, .98, 0); h.add(a, c); h.lamp = c; }
  else { const I = new T.InstancedMesh(new T.OctahedronGeometry(.16, 0), me(kleur(q.k[1], 0, 1), {roughness: .3, flatShading: true}), 7), o = new T.Object3D; for (let i = 0; i < 7; i++) { o.position.set(.12 * sin(i * 2.4) * (i / 5), .02, .14 * cos(i * 2.4) * (i / 4)); o.rotation.set(i, i * 2, 0); o.scale.set(.6, .7 + .7 * abs(sin(i * 3)), .6); o.updateMatrix(); I.setMatrixAt(i, o.matrix); } h.add(I); }
  w.add(h); return h;
}
// dieren: zelfde model, andere maat en tint
const TINT = [[1, 1, 1], [1, .84, .7], [.76, .93, 1.12]];
function dier(s, D) { const v = s.bew?.ind; if (!v || v.f === 1 && !v.kl) return; const f = max(.82, min(1.25, v.f)), t = TINT[v.kl], zie = new Set; for (const a of D.l) { a.sch *= f; a.g.scale.multiplyScalar(f); if (a.q) a.q.ver *= max(1, f); a.g.traverse(o => { const m = o.material; if (m?.isMeshStandardMaterial && !zie.has(m)) { zie.add(m); m.color.r *= t[0]; m.color.g *= t[1]; m.color.b *= t[2]; } }); } }

// ---------------------------------------------------------------- kiezen, één keer per landing (expeditie.js)
const DREIG = p => { const w = p.wereld || p.bron; return w === 'Mars' ? ['storm', 'regen'] : p.k === 'ijs' ? ['ijs', 'storm'] : p.scene ? ['regen', 'vlam'] : w === 'Venus' ? ['regen'] : ['regen', 'storm']; };
let dwing = null; // alleen voor tests: {wie, dreig, ind}
function kies(s, p) {
  delete p.bew; s.bew = null; if (s.tocht === 'eerste' || (+Smid.s.vl || 0) < 2) return; const ob = x => x && typeof x === 'object' && !Array.isArray(x), B = ob(Smid.s.bwn) ? Smid.s.bwn : (Smid.s.bwn = {}), k = Uitrusting.sleutel(p), q = ob(B[k]) ? B[k] : (B[k] = {}); q.n = +q.n || 0; q.g = +q.g || 0;
  const r = Wereldplek.bron(Wereldplek.getal(k + ':' + q.n + ':' + s.zaad)), L = lijst(p), l0 = (Array.isArray(q.w) ? q.w : q.w ? [q.w] : []).filter(i => L.includes(i)), vers = L.filter(i => !l0.includes(i)), kan = vers.length ? vers : L.filter(i => !l0.slice(-(L.length > 3 ? 2 : 1)).includes(i)), soort_ = Soorten.rij(p)[0]; let wie = q.n ? kan[floor(r() * kan.length)] || L[0] : L[0], ind = individu(r, !q.n), dreig = null;
  // ongeveer één op de vier, nooit de eerste keer en nooit twee keer achter elkaar
  if (soort_ === 'spannend' && !p.alarm && q.n && q.g >= 1 && r() < (q.g >= 5 ? 1 : .32)) { const l = DREIG(p); dreig = l[floor(r() * l.length)]; }
  if (dwing) { wie = dwing.wie || wie; dreig = dwing.dreig !== undefined ? dwing.dreig : null; ind = dwing.ind || ind; }
  q.g = dreig ? 0 : q.g + 1; if (!dreig) q.w = [...l0.filter(i => i !== wie), wie]; q.n++; s.bew = p.bew = {wie, ind, dreig}; Smid.bewaar();
}
// karakter, elke tel (jagers.js). Schuw: kijk je hem aan, dan gaat hij ervandoor. Nieuwsgierig: sta je stil, dan komt hij kijken en houdt afstand
function aard(s, e, dt, sn, ziet) {
  const a = s.bew?.ind?.aard, j = e.J[0]; if (s.bew?.lamp) s.bew.lamp.visible = floor(e.k * 1.4) % 3 > 0; if (!a || a === 'rustig' || a === 'fel' || s.tun || j.st === 'rust' || j.st === 'jaagt' || e.mee.k === 'meester') return; const d = hypot(j.x - s.x, j.z - s.z);
  if (a === 'schuw') { e.sw = d < 27 && ziet(s, j, d) ? (e.sw || 0) + dt : max(0, (e.sw || 0) - dt); if (e.sw > 1.1 && !(e.swr > e.k)) { const h = atan2(j.x - s.x, j.z - s.z), l = min(1, (s.rand - 10) / hypot(j.x + sin(h) * 40, j.z + cos(h) * 40)); e.sw = 0; e.swr = e.k + 25; e.gaat = [(j.x + sin(h) * 40) * l, (j.z + cos(h) * 40) * l, 8]; j.op = 5; j.al = 0; j.st = 'ver'; } }
  else if (sn < .4 && d > 15 && d < 46 && j.st === 'ver') { const h = atan2(j.x - s.x, j.z - s.z); j.tx = s.x + sin(h) * 14; j.tz = s.z + cos(h) * 14; j.pt = 3; j.op = max(j.op || 0, .5); }
}

// ---------------------------------------------------------------- ander gevaar: iets valt uit de lucht, of het ijs breekt open. Een kring op de grond waarschuwt altijd
function begin(s, T_) {
  T = T_; const w = s.bew?.dreig; if (!w) return; const D = s.dreig = {w, t: 26, n: 0, l: [], buit: 0}; if (w === 'regen' || w === 'ijs') { const ijs = w === 'ijs'; D.kl = new T.Color(ijs ? 0x7fd4ff : 0xffa040); const rg = new T.RingGeometry(.86, 1, 44).rotateX(-PI / 2), sg = ijs ? new T.ConeGeometry(.5, 4.6, 6).translate(0, 1.6, 0) : new T.IcosahedronGeometry(.75, 1), sm = ijs ? new T.MeshStandardMaterial({color: 0xbfe6f8, roughness: .15, flatShading: true, emissive: 0x2a6a90, emissiveIntensity: .3}) : new T.MeshStandardMaterial({color: 0x2a1a12, emissive: 0xff5a14, emissiveIntensity: .9, flatShading: true});
    for (let i = 0; i < 6; i++) { const r = new T.Mesh(rg, new T.MeshBasicMaterial({color: D.kl, transparent: true, opacity: 0, depthWrite: false, side: 2, blending: T.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -5})), st = new T.Group; for (let k = 0; k < (ijs ? 4 : 1); k++) { const m = new T.Mesh(sg, sm); m.castShadow = true; if (ijs) { m.position.set(cos(k * 1.9) * .8 * (k ? 1 : 0), -.2 * k, sin(k * 1.9) * .8 * (k ? 1 : 0)); m.rotation.set(.3 * sin(k * 2), k, .3 * cos(k * 2)); m.scale.setScalar(k ? .65 : 1); } st.add(m); } r.visible = st.visible = false; s.S.add(r, st); D.l.push({r, st, t: -1}); } }
}
const LOPEN = 2.5, STRAAL = 2.5;
function tik(s, dt, n, dicht) {
  const D = s.dreig, e = s.ex; if (!D || dicht || s.af) return; const veilig = s.tun || hypot(s.x, s.z) < 9 || Klussen.veilig(s);
  if (D.w === 'vlam') { if (s.e?.t === 'vlam' && !s.e.let && s.e.w > 34) s.e.w = 26 + random() * 8; return; }
  D.t -= veilig ? 0 : dt; if (D.w === 'storm') { if (e.storm) D.t = 38 + random() * 14; else if (D.t < 0) { D.t = 45; Expeditie.begStorm(s); } return; }
  if (D.t < 0) { if (!D.nog) { D.nog = 5 + min(4, D.n); D.n++; } const q = D.l.find(q => q.t < 0); if (q) { const eerst = D.nog % 3 === 0, a = random() * 2 * PI, u = eerst ? 0 : 5 + random() * 13, x = s.x + (eerst ? (s.wx || 0) * 1.7 : 0) + sin(a) * u, z = s.z + (eerst ? (s.wz || 0) * 1.7 : 0) + cos(a) * u; if (hypot(x, z) > 9 && hypot(x, z) < s.rand) Object.assign(q, {x, z, y: s.H(x, z), t: 0, k: 0}); D.nog--; } D.t = D.nog ? .75 + random() * .5 : 24 + random() * 12; }
  for (const q of D.l) { if (q.t < 0) continue; q.t += dt; const u = min(1, q.t / LOPEN), ijs = D.w === 'ijs'; q.r.visible = u < 1; q.r.position.set(q.x, q.y + .22, q.z); q.r.scale.setScalar(STRAAL * (1.5 - .5 * u)); q.r.material.opacity = .35 + .6 * u;
    if (!ijs) { q.st.visible = q.t > .5 && u < 1; q.st.position.set(q.x + (1 - u) * 26, q.y + (1 - u) * 62, q.z + (1 - u) * 10); q.st.rotation.x = q.t * 5; } else { const v = q.t - LOPEN; q.st.visible = v > -.12 && v < 5; q.st.position.set(q.x, q.y - 3.4 + 3.4 * min(1, max(0, v + .12) * 6) - max(0, v - 3.6) * 3, q.z); }
    if (u >= 1 && !q.k) { q.k = 1; const d = hypot(q.x - s.x, q.z - s.z); Klank.dreun(min(1, 14 / max(8, d))); Schaal.stof(s, q.x, q.z, 2); s.beef = max(s.beef || 0, .22 * max(0, 1 - d / 40)); if (d < STRAAL && s.y - s.H(s.x, s.z) < 2.4) { Klank.mis(); Overleven.raak(s, .2, 'brok'); const a = atan2(s.x - q.x, s.z - q.z); s.x += sin(a) * 1.2; s.z += cos(a) * 1.2; } else if (D.buit < 7 && random() < .34) { D.buit++; const L = Mineralen.lijst(s.p), m = Object.keys(L).filter(i => Mineralen.L[i].s).sort((a, b) => Mineralen.raar(b) - Mineralen.raar(a)), o = Veld.erts(m[min(m.length - 1, D.buit % 3 ? 1 : 0)], 4, q.x, q.z, {vast: 1}); o.zicht = true; Veld.baken(o); } }
    if (q.t > (ijs ? LOPEN + 5 : LOPEN + .2)) { q.t = -1; q.st.visible = q.r.visible = false; } }
}
return {WERELD, GROEP, lijst, lijf, kies, soort, versier, dier, aard, begin, tik, individu, AARD, KENMERK, get dwing() { return dwing; }, set dwing(v) { dwing = v; }};
})();
