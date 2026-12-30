// De jacht: elke jager jaagt met zijn eigen spelregel, en die lees je af aan hoe hij beweegt. Nooit een tekst (B7).
// stil: hij loopt zo hard als jij; sta je stil, dan staat hij stil. warm: sta stil tot je bent afgekoeld. licht: hij komt op je lamp af. kijk: kijk hem aan en hij verstijft.
// zicht: blijf ergens achter. rots: hij graaft niet door steen; bij een rots cirkelt hij om je heen. stier: hij mikt, en rent dan rechtdoor: stap opzij.
// draai: hij is snel vooruit maar draait traag; blijf achter hem. buit: hij kan niet van gevallen spullen afblijven. lawaai: hij gaat af op de hardste klap; gooi iets weg. radio: niet scannen.
const Jacht = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, random, exp} = Math, naar = (a, b, dt, tau) => a + (b - a) * (1 - exp(-dt / tau));
const WIE = {ijsduiker: 'stil', sprinkhaak: 'stil', zwavelgloeier: 'warm', vorstganger: 'warm', lichtkwal: 'licht', stormrog: 'licht', wachter: 'kijk', spiegelman: 'kijk', maaiwagen: 'zicht', roodmantel: 'zicht',
  pekelworm: 'rots', pluimslang: 'rots', zonnerad: 'stier', drukkrab: 'draai', roedel: 'buit', snuffel: 'buit', trilloper: 'lawaai', nevelrog: 'lawaai', klemspin: 'lawaai', scherfzwerm: 'radio'};
const U = {v: 1, st: 1};
// elke tel, voor hij een stap zet. Geeft terug hoeveel harder (v) en hoe scherp (st) hij mag bewegen; mag ook zijn doel verzetten
function pas(s, e, j, q, dt, {d, sn, rest, G}) {
  U.v = U.st = 1; const k = WIE[e.sid], jaagt = j.st === 'jaagt'; j.los = max(0, (j.los || 0) - dt); lok(s, e, j, k, dt, sn, d);
  if (k === 'stil' && jaagt) { j.sf = naar(j.sf ?? 1, sn < .4 ? 0 : sn < 2.7 ? .5 : 1.05, dt, .22); U.v = j.sf; }
  else if (k === 'warm' && jaagt) { j.sf = naar(j.sf ?? 1, e.koel > 1.6 ? .15 : sn < .4 ? .6 : 1.03, dt, .3); U.v = j.sf; }
  else if (k === 'licht' && jaagt) { j.sf = naar(j.sf ?? 1, e.lampAan === false ? .4 : 1.03, dt, .5); U.v = j.sf; }
  else if (k === 'draai') { U.st = jaagt ? .5 : .8; U.v = jaagt ? 1.12 : 1; }
  else if (k === 'rots' && !G && !(rest > 0) && (jaagt || j.st === 'zoekt') && d < 20) { let b = null; for (const r of s.blok) if (r[2] >= 1.1 && hypot(r[0] - s.x, r[1] - s.z) < r[2] + 1.7) b = r; if (b) { const a = atan2(j.x - b[0], j.z - b[1]) + .55, R = b[2] + 3.6; j.tx = b[0] + sin(a) * R; j.tz = b[1] + cos(a) * R; U.v = .85; U.st = 1.6; } }
  else if (k === 'stier' && !G) stier(s, e, j, dt, d, jaagt && !(rest > 0));
  if (!G) window.Gruwels2?.regel[e.sid]?.(s, e, j, dt, U, {d, sn, rest});
  return U;
}
// mikken, rennen, uitblazen. Tijdens het rennen stuurt hij niet. Raakt hij een rots, dan ligt hij even stil
function stier(s, e, j, dt, d, mag) {
  if (!mag) { if (j.sr !== 'duizel') j.sr = null; if (!j.sr) return; } if (!j.sr) { if (d > 26) return; j.sr = 'mik'; j.srt = 1.05; } j.srt -= dt;
  if (j.sr === 'mik') { U.v = 0; U.st = 2.6; j.tx = s.x; j.tz = s.z; if ((j.srs = (j.srs || 0) - dt) < 0) { j.srs = .28; Schaal.stof(s, j.x - sin(j.h) * 1.5, j.z - cos(j.h) * 1.5, .8); } if (j.srt < 0) { j.sr = 'ren'; j.srt = min(2.6, .9 + d / 13); } }
  else if (j.sr === 'ren') { U.v = 1.4; U.st = .04; j.t = max(j.t, .5); j.v = max(j.v, 6); for (const [x, z, r] of s.blok) { if (r < 1.1) continue; const a = j.x - x, b = j.z - z, l = hypot(a, b) || 1; if (l < r + 1.5) { j.x = x + a / l * (r + 1.6); j.z = z + b / l * (r + 1.6); j.v = 0; j.sr = 'duizel'; j.srt = 4; Schaal.stof(s, j.x, j.z, 2.5); Klank.dreun(min(.8, 9 / max(5, d))); return; } } if (j.srt < 0) { j.sr = 'blaas'; j.srt = .9; } }
  else { U.v = j.sr === 'duizel' ? 0 : .15; U.st = j.sr === 'duizel' ? 0 : 1; if (j.sr === 'duizel') { j.op = max(j.op || 0, .1); j.los = max(j.los, .1); } if (j.srt < 0) j.sr = null; }
}
// iets wat gevallen is: de een kan er niet afblijven, de ander hoort de klap
function lok(s, e, j, k, dt, sn, d) { const o = j.lok; if (!o) return; o.t -= dt * (k === 'lawaai' && sn > 4.7 && d < 14 ? 3 : 1); if (o.t < 0 || o.q?.weg) { j.lok = null; return; } if (j.st === 'rust') return; j.op = max(j.op || 0, .2); j.los = max(j.los, .2); j.st = 'zoekt'; j.al = 0; j.t = 2; j.tx = o.x; j.tz = o.z; if (hypot(j.x - o.x, j.z - o.z) < (e.soort.r1 || 2.1) + .4) { U.v = 0; o.bij = (o.bij || 0) + dt; if (o.bij > 6) j.lok = null; } }
// het brok komt neer: een ring in het stof, en wie daarop let gaat kijken
function neer(s, q) { const e = s.ex, k = WIE[e?.sid]; q.zicht = true; Veld.baken(q); Klank.dreun(.25); if (!e?.J || !(e.fz >= 3)) return; e.glf = {x: q.x, z: q.z, t: 0}; if (k !== 'buit' && k !== 'lawaai') return; const r = k === 'buit' ? 34 : 60; for (const j of e.J) if (hypot(j.x - q.x, j.z - q.z) < r) j.lok = {x: q.x + (j.i || 0) * .9, z: q.z, t: 12, q: k === 'buit' ? q : null}; }
// vanuit de rugzak (veld.js, gooi). Is er iets in de buurt, dan gooi je het brok een eind weg, de kant op die je op kijkt. Anders leg je het gewoon neer
function gooi(s, q) { const e = s.ex; if (s.schuil || s.tun || !e?.J || !(e.fz >= 3) || !e.J.some(j => hypot(j.x - s.x, j.z - s.z) < 70)) return; const a = s.yaw, [x, z] = Grepen.plek(s, s.x + sin(a) * 15, s.z + cos(a) * 15, 6); if (q.straal) { s.S.remove(q.straal); q.straal = null; } (s.worp ??= []).push({q, t: 0, x0: s.x, y0: s.y + 1.5, z0: s.z, x, z}); q.x = x; q.z = z; }
function vlieg(s, dt) { if (!s.worp?.length) return; for (const w of s.worp) { w.t += dt / 1.1; const u = min(1, w.t); w.q.g.position.set(w.x0 + (w.x - w.x0) * u, w.y0 + (s.H(w.x, w.z) - .06 - w.y0) * u + 5 * u * (1 - u), w.z0 + (w.z - w.z0) * u); if (u >= 1) { w.af = 1; neer(s, w.q); } } s.worp = s.worp.filter(w => !w.af); }
// doe je nu precies wat bij hem werkt?
function goed(s, e, j, sn, {bijRots, schaduw}) { const k = WIE[e.sid]; return k === 'stil' || k === 'warm' ? sn < .4 : k === 'licht' ? (e.lampAan === false || !(e.donker > .3)) && sn < 4.7 : k === 'zicht' ? bijRots(s, 1.7) && sn < .7 : k === 'stier' ? schaduw(s, s.x, s.z) : k === 'draai' ? sn < .4 || Math.abs(Math.atan2(sin(atan2(s.x - j.x, s.z - j.z) - j.h), cos(atan2(s.x - j.x, s.z - j.z) - j.h))) > 1.7 && sn < 4.7 : k === 'radio' ? !(e.ping > 0) && sn < 2.7 : k === 'rots' ? sn < 2.9 || bijRots(s, 1.7) : sn < 2.9; }
return {WIE, pas, goed, gooi, vlieg};
})();
