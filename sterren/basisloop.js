// Rondlopen op je eigen basis: dezelfde wereld als van boven, maar je staat er zelf. Beweging komt uit stappen.js, net als op de planeten.
const BasisLoop = (() => {
const $ = i => document.getElementById(i), {min, max, sin, cos, abs, hypot, PI} = Math, t_ = BT.t, B = BasisWereld; let ik = null, s = null, bij = '', cam = null, h = null;
// h = {kies, merk, open}: wat basis.js aanlevert
function begin(b, hulp) { h = hulp; cam = B.cam; ik = Veld.astronaut(b); B.sc.add(ik); s = {x: 3.6, z: 10, y: 0, vy: 0, yaw: -PI * .9, draai: -PI * .9, pit: .2, g: 1.62, H: B.hoogte, jx: 0, jy: 0, op: true, stap: 0, spoor: 0, decor: {}, blok: [], dk: [], af: 6.4}; blokken(); }
function stop() { if (ik) B.sc.remove(ik); ik = s = null; bij = ''; }
// waar je niet doorheen kunt
function blokken() { if (!s) return; s.blok = [-1.3, 0, 1.3].map(x => [B.PLAATS.tafel[0] + x, B.PLAATS.tafel[1], .8]); for (const k in B.bouw) { const q = B.PLAATS[k]; if (q && B.bouw[k].naam) s.blok.push([q[0], q[1], q[2] * .86]); } for (const o of Mooi.staat()) if (Mooi.L[o.k].s !== 'pad') s.blok.push([o.x, o.z, Mooi.L[o.k].r * .85]); }
function tik(dt) {
  const open = h.open(), {sn, gr, klap} = Stappen.tik(s, dt, {jx: open ? 0 : s.jx, jy: open ? 0 : s.jy, motor: 0, bocht: () => 0}); s.x = max(-32, min(32, s.x)); s.z = max(-37, min(30, s.z)); if (klap > 0) Klank.loop(1); if (s.op && sn > .4 && s.stap - s.spoor > 1.65) { s.spoor = s.stap; Klank.loop(.4); }
  const gaat = sn > .4 && (s.op || s.hop), zw = sin(s.stap * 1.9) * (gaat ? .62 * min(1, sn / 4) : 0), lucht = s.op || s.hop ? 0 : min(1, (s.y - gr) * 1.4);
  ik.been[0].rotation.x = zw - lucht * .35; ik.been[1].rotation.x = -zw - lucht * .12; ik.arm[0].rotation.x = -zw * .8 - lucht * .7; ik.arm[1].rotation.x = zw * .8 - lucht * .7; ik.arm[0].rotation.z = -.13; ik.arm[1].rotation.z = .13; Reiziger.buig(ik, zw, lucht, 0); ik.lf.rotation.x = gaat ? .07 * sn / 4 : 0; ik.lf.position.y = gaat ? abs(cos(s.stap * 1.9)) * .045 : sin(performance.now() / 900) * .008;
  ik.position.set(s.x, s.y + .04, s.z); ik.rotation.set(0, s.draai, 0); Ontwaak.sta(s, ik, dt); B.schaduwAan();
  // camera over de schouder; staat er iets achter je, dan schuift hij dichterbij
  // staat er iets achter je, dan blijft de camera op afstand en kijkt hij eroverheen; anders vult je rugzak het hele beeld
  let d = 6.4, hoog = 0; for (const f of [2, 3, 4, 5, 6.4]) { const x = s.x - sin(s.yaw) * f, z = s.z - cos(s.yaw) * f; if (s.blok.some(q => q[2] > 1 && hypot(q[0] - x, q[1] - z) < q[2] + .4)) { d = max(4.2, f - .9); hoog = f < 5 ? min(3.4, 5.6 - f) : 0; break; } } s.af += (d - s.af) * min(1, dt * (d < s.af ? 6 : 2)); s.hoog = (s.hoog || 0) + (hoog - (s.hoog || 0)) * min(1, dt * 4); s.cy ??= s.y;
  const cy = s.yaw + PI, x = s.x + sin(cy) * s.af * cos(s.pit), z = s.z + cos(cy) * s.af * cos(s.pit), rx = -cos(s.yaw) * .6, rz = sin(s.yaw) * .6, y = max(B.hoogte(x, z) + .6, s.cy + 1.6 + s.af * sin(s.pit) + s.hoog); cam.position.set(x + rx, y, z + rz); cam.lookAt(s.x + rx + sin(s.yaw) * 1.6, s.cy + 1.7 - s.pit * .6, s.z + rz + cos(s.yaw) * 1.6);
  // het dichtstbijzijnde gebouw
  let w = '', wd = 2.4; for (const k in B.bouw) { const q = B.PLAATS[k]; if (!q || !B.bouw[k].naam) continue; const e = hypot(q[0] - s.x, q[1] - s.z) - q[2] * .9; if (e < wd) { wd = e; w = k; } } { const q = B.PLAATS.tafel, e = max(0, abs(q[0] - s.x) - 2) + abs(q[1] - s.z) - .9; if (e < min(wd, 1.6)) w = 'tafel'; } const kl = w ? h.merk(w) : ''; if (w + kl !== bij) { bij = w + kl; const e = $('bdoe'); e.hidden = !w; if (w) { e.dataset.k = w; e.innerHTML = (kl || '') + BasisPaneel.bNaam(w); } }
}
const L = {w: [0, 1], s: [0, -1], a: [-1, 0], d: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]}, j = $('bstok'), kn = j.firstElementChild; let id = null, m = null, kijkt = null, p = null;
// linkerhelft van het scherm is je duim, rechts kijk je rond
const zet = q => { const R = j.offsetWidth / 2; let x = (q[0] - m[0]) / (R * .75), y = -(q[1] - m[1]) / (R * .75); const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } if (s) { s.jx = x; s.jy = y; } kn.style.transform = `translate(${x * R * .6}px,${-y * R * .6}px)`; };
const neer = e => { if (e.isPrimary && id != null) los({pointerId: id}); const q = Scherm.xy(e); if (id == null && e.pointerType !== 'mouse' && q[0] < Scherm.W() * .46 && q[1] > Scherm.H() * .4) { id = e.pointerId; const R = j.offsetWidth / 2; m = [max(R * .8, q[0]), min(Scherm.H() - R * .7, max(R, q[1]))]; j.style.transform = `translate(${m[0] - j.offsetLeft - R}px,${m[1] - j.offsetTop - R}px)`; zet(q); } else { kijkt = e.pointerId; p = q; s.houd = true; } };
const beweeg = e => { const q = Scherm.xy(e); if (e.pointerId === id) zet(q); else if (e.pointerId === kijkt) { s.yaw -= (q[0] - p[0]) * .006; s.pit = max(-.12, min(1, s.pit + (q[1] - p[1]) * .004)); p = q; } };
const los = e => { if (e.pointerId === id) { id = null; if (s) s.jx = s.jy = 0; kn.style.transform = j.style.transform = ''; } if (e.pointerId === kijkt) { kijkt = null; if (s) s.houd = false; } };
addEventListener('keydown', e => { if (!s || $('basis').hidden) return; if (L[e.key]) [s.jx, s.jy] = L[e.key]; if (e.key === ' ') { e.preventDefault(); $('bspring').click(); } if (e.key === 'e') $('bdoe').click(); }); addEventListener('keyup', e => { if (s && L[e.key]) s.jx = s.jy = 0; });
return {begin, stop, tik, blokken, neer, beweeg, los, get aan() { return !!ik; }, get s() { return s; }, zet(x, z, k) { s.x = x; s.z = z; s.y = B.hoogte(x, z); const q = B.PLAATS[k]; if (q) s.yaw = s.draai = Math.atan2(q[0] - x, q[1] - z); }};
})();
