// Gevaar in een rijke wereld: hoogstens één per landing, met vier standen. Het motorblok staat hier; elke wereld geeft op wat hij hoort of ziet, hoe hij beweegt, waar hij niet kan komen en hoe hij eruitziet.
//   ver: zwerft buiten beeld rond   dichtbij: heeft iets gehoord en komt op die plek af, niet op jou   jacht: weet waar je bent   kwijt: zoekt nog even en trekt weg
// Eerlijk: de eerste 40 tellen is er niets, en hij begint nooit dichter dan 45 meter. Wegkomen kan altijd op twee manieren: stil zijn, of naar een plek waar hij niet kan komen (veilig).
// Het spel zegt niets over hem (B7). Gepakt worden loopt via Expeditie.gepakt: het bestaande einde, met de bestaande tweede kans.
// Een wereld doet pas mee als er 'aan: 1' bij staat. Dat mag pas als zijn gevaar af en getest is, en dan gaat dezelfde wereld in jagersoort.js van lief naar spannend. Nu staat er nog geen enkele aan.
const RijkGevaar = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, exp, random} = Math, L = {}, dwing = {}; // dwing[wereld] = naam van een gevaar: alleen voor tests
const hoek = a => atan2(sin(a), cos(a)), naar = (a, b, dt, tau) => a + (b - a) * (1 - exp(-dt / tau));
const RUST = 40, BEGIN = 45, NIEUW = {ver: 45, tot: 72};
// hoe ver je te horen bent, in meters. Stilstaan is stil, slenteren hoor je vlakbij, rennen draagt ver. Een landing na een sprong is één klap
function geluid(s, G, dt) {
  const v = hypot(s.wx || 0, s.wz || 0); let r = v < .5 ? 0 : v < 2.7 ? 7 : 7 + (v - 2.7) * 9; if (G.lucht && s.op) r = max(r, 22); G.lucht = !s.op; if (s.scan > (G.scan || 0)) r = max(r, 30); G.scan = s.scan || 0; return r;
}
const STANDAARD = {hoort: geluid, ziet: () => 0, mag: () => true, veilig: () => false, y: (s, x, z) => s.H(x, z), v: {ver: 2.2, dichtbij: 2.8, jacht: 7.8, kwijt: 4}, grijp: 1.6, lang: 14, klank() {}};
const wereld = w => { const n = dwing[w] || (L[w]?.aan ? w : null); return n && L[n] ? {...STANDAARD, ...L[n], v: {...STANDAARD.v, ...L[n].v}} : null; };

function begin(s, b, R) { const W = wereld(b.w); b.gevaar = null; if (!W || (+Smid.s.vl || 0) < 3) return; // de eerste landingen gebeurt er nooit iets
  const lot = R.lot('gevaar', 1000) / 1000, g = W.lijf(R.T, s); g.visible = false; s.S.add(g);
  b.gevaar = {W, g, st: 'rust', t: 0, komt: RUST + 5 + 75 * lot * lot, x: 0, z: 0, y: 0, h: 0, v: 0, hx: 0, hz: 0, zeker: 0, stil: 0, doof: 0, tijd: 0, n: {}, log: []}; }
const st = (s, G, k) => { if (G.st === k) return; G.log.push([+G.tijd.toFixed(1), k, +hypot(G.x - s.x, G.z - s.z).toFixed(1)]); if (G.log.length > 60) G.log.shift(); G.st = k; G.t = 0; G.n[k] = (G.n[k] || 0) + 1; G.W.klank(s, G, k); };
const buitenBeeld = (s, x, z) => abs(hoek(atan2(x - s.x, z - s.z) - s.yaw)) > 1.15;
// een plek tussen a en c meter van jou waar hij mag komen. Verdwijnen en verschijnen kan alleen buiten beeld
function plek(s, G, a, c, dicht) { let b = null, bs = 1e9; for (let i = 0; i < 40; i++) { const w = random() * 2 * PI, d = a + random() * (c - a), x = s.x + sin(w) * d, z = s.z + cos(w) * d; if (hypot(x, z) > s.rand - 6 || !G.W.mag(s, x, z)) continue; const f = (dicht && !buitenBeeld(s, x, z) ? 50 : 0) + random(); if (f < bs) { bs = f; b = [x, z]; } } return bs < 50 ? b : null; }
function loop(s, G, x, z, v, dt, tot = .4) { const W = G.W, d = hypot(x - G.x, z - G.z); if (d < tot) { G.v = naar(G.v, 0, dt, .2); return true; } G.v = naar(G.v, v, dt, v > 5 ? .5 : .8);
  let w = atan2(x - G.x, z - G.z); for (const [bx, bz, r] of s.blok) { const dx = bx - G.x, dz = bz - G.z, e = hypot(dx, dz); if (e > r + 2.4 || r < 1) continue; const q = hoek(atan2(dx, dz) - w); if (abs(q) < 1.2) w += (q > 0 ? -1 : 1) * (1.2 - abs(q)); } // om stenen heen
  G.h += max(-1, min(1, hoek(w - G.h) * 3)) * dt * (v > 5 ? 3.4 : 2.2); const f = G.v * dt * max(.25, cos(hoek(w - G.h))), X = G.x + sin(G.h) * f, Z = G.z + cos(G.h) * f; if (hypot(X, Z) < s.rand && W.mag(s, X, Z)) { G.x = X; G.z = Z; } else { G.vast = (G.vast || 0) + dt; G.h += dt * 2.5; } return false; }

function tik(s, b, R, dt, n) {
  const G = b.gevaar; if (!G || !(dt > 0) || s.af || s.tun) return; const W = G.W; G.tijd += dt; G.t += dt; if (b.fase === 'feest' || R.bezig) { if (G.st === 'jacht' || G.st === 'dichtbij') st(s, G, 'kwijt'); } // tijdens een spel of feest laat hij je met rust
  if (G.st === 'rust') { if (G.tijd < G.komt) return; const p = plek(s, G, BEGIN, NIEUW.tot, 1); if (!p) { G.komt = G.tijd + 2; return; } [G.x, G.z] = p; G.h = random() * 6.28; G.g.visible = true; st(s, G, 'ver'); }
  const d = hypot(G.x - s.x, G.z - s.z), H = R.bezig || b.fase === 'feest' ? 0 : W.hoort(s, G, dt), oog = W.ziet(s, G, d), hoort = G.doof > 0 ? 0 : H >= d || oog ? 1 : 0, veilig = W.veilig(s, G); G.doof = max(0, G.doof - dt); if (hoort) { G.hx = s.x; G.hz = s.z; G.stil = 0; } else G.stil += dt; G.hoort = hoort; G.d = d;
  if (G.st === 'ver') { if (hoort) { G.zeker = 0; st(s, G, 'dichtbij'); } else if (!G.doel || G.t > G.tot) { G.doel = plek(s, G, NIEUW.ver, NIEUW.tot); G.t = 0; G.tot = 8 + 6 * random(); } if (G.doel && G.st === 'ver') loop(s, G, ...G.doel, W.v.ver, dt); }
  else if (G.st === 'dichtbij') { // hij loopt naar het geluid, niet naar jou: wie stilstaat of rustig opzij gaat, wordt niet gevonden
    G.zeker = hoort ? G.zeker + dt * (H > d * 2 ? 2 : 1) : max(0, G.zeker - dt * .5); const er = loop(s, G, G.hx, G.hz, d < 3 ? 0 : W.v.dichtbij * (hoort ? 1.7 : 1), dt, 2.4); if (veilig) st(s, G, 'kwijt'); else if (d < 30 && G.zeker > 1.3) st(s, G, 'jacht'); else if (er && G.stil > 6 || G.stil > 22) st(s, G, 'kwijt'); }
  else if (G.st === 'jacht') { if (G.t < 1.2) { G.v = naar(G.v, 0, dt, .15); G.h += hoek(atan2(G.hx - G.x, G.hz - G.z) - G.h) * min(1, dt * 5); } // eerst richt hij zich op: dat is het teken
    else { const er = loop(s, G, G.hx, G.hz, W.v.jacht, dt, 1); if (veilig || G.stil > 3.5 || er && G.stil > 1.2 || G.t > W.lang) st(s, G, 'kwijt'); else if (d < W.grijp && abs(G.y - s.y) < 2.2) { G.n.gepakt = (G.n.gepakt || 0) + 1; const los = Expeditie.gepakt(s, s.ex); if (!los) return; st(s, G, 'kwijt'); G.doof = 40; } } }
  else if (G.st === 'kwijt') { if (G.t < 4 && !veilig && !(G.doof > 20)) { loop(s, G, G.hx + 5 * sin(G.t * 1.7), G.hz + 5 * cos(G.t * 1.7), d < 3.5 ? 0 : 1.6, dt); if (hoort && H > d * 1.5) { G.zeker = 1; st(s, G, 'dichtbij'); } }
    else { G.weg = G.weg && G.t > 4.1 ? G.weg : plek(s, G, NIEUW.ver, NIEUW.tot); if (!G.weg || loop(s, G, ...G.weg, W.v.kwijt, dt, 2) || G.t > 30) { G.weg = null; if (d > 32) { G.doof = max(G.doof, 8); G.doel = null; st(s, G, 'ver'); } } } }
  G.y = W.y(s, G.x, G.z, G, dt); G.g.position.set(G.x, G.y, G.z); G.g.rotation.y = G.h; W.zet?.(s, G, dt, n);
}
// het grijze blok waarmee het motorblok getest is. Niet voor spelers
L.blok = {lijf(T) { const g = new T.Group, m = new T.Mesh(new T.BoxGeometry(1.2, 2.2, 1.2), new T.MeshStandardMaterial({color: 0x808080, roughness: .9})); m.position.y = 1.1; g.add(m); return g; }};
return {L, dwing, begin, tik, geluid, RUST, get WERELDEN() { return Object.keys(L).filter(k => L[k].aan); }};
})();
window.RijkGevaar = RijkGevaar;
