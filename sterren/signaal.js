// Het signaal: 19 vreemde vondsten (nest.js) zijn samen één lied. Elke vondst voegt een toon en een lichtpunt toe en wijst de volgende wereld aan.
// Verzonnen, en zo heet het ook in het spel. Geen eigen opslag voor de vondsten: Smid.s.rel telt, dus wie al speelde krijgt alles meteen mee.
// Opslag in Smid.s: sg (hoogste moment dat je op je basis zag, 0 t/m 3), sgh (uitleg op een landing gezien).
// Geluid heeft één ingang: Signaal.toon(n). Wie de klank mooier maakt, hoeft alleen die functie te veranderen.
const Signaal = (() => {
const $ = i => document.getElementById(i), {sin, cos, PI, min, max, hypot, atan2, abs, floor} = Math, t_ = BT.t;
// de volgorde van het lied: van dichtbij naar ver, zoals je ze kunt halen
const LIED = ['Moon', 'Mars', 'Mercury', 'bennu', 'Venus', 'Europa', 'Ganymede', 'Io', 'Callisto', 'ceres', 'psyche', 'enceladus', 'Pluto', 'h21421', 'h27989', 'h91262', 'h65474', 'h24436', 'h32349'], N = LIED.length, KLEUR = 0x8ff5dc;
const heeft = k => Nest.heeft(k), aantal = () => LIED.filter(heeft).length, fase = (n = aantal()) => n >= N ? 3 : n >= 9 ? 2 : n >= 3 ? 1 : 0;
// welke plek op de kaart hoort bij een sleutel
const plekVan = k => Smid.bekend().find(p => Uitrusting.sleutel(p) === k), naam = k => { const p = plekVan(k); return p ? Weet.naam(p).replace(/^de /, '') : ''; };
// de eerstvolgende die je nog niet hebt. Kun je er nog niet heen (tank, of je pak houdt het geen vijf minuten vol), dan een die wel kan; en anders de minst gevaarlijke
function volgende() { const l = LIED.filter(k => !heeft(k)); if (!l.length) return null; const goed = k => { const p = plekVan(k); return p && !p.slot && Smid.haalt(p) && Overleven.schat(p).t >= 330; }, m = l.filter(k => plekVan(k)); return l.find(goed) || m.map(k => [k, Overleven.schat(plekVan(k)).t * (Smid.haalt(plekVan(k)) ? 1 : .7)]).sort((a, b) => b[1] - a[1])[0]?.[0] || l[0]; }

// ---------------------------------------------------------------- geluid. Eén vaste toonladder van vijf tonen (C D E G A): elke combinatie klinkt zuiver
const LADDER = [0, 2, 4, 7, 9], LIJN = [5, 7, 9, 8, 7, 5, 4, 5, 7, 10, 9, 7, 8, 9, 12, 10, 9, 7, 5];
const hoogte = n => { const i = LIJN[(n % N + N) % N]; return 130.81 * 2 ** (floor(i / 5) + LADDER[i % 5] / 12); };
// n: welke vondst (0 = Maan). v: hoe hard, pan: -1 links tot 1 rechts, na: over hoeveel tellen, lang: hoe lang hij uitklinkt
function toon(n, {v = .22, pan = 0, na = 0, lang = 2.6} = {}) {
  const K = Klank.kern(); if (!K) return; const {ac, uit} = K, t = ac.currentTime + .02 + na, f = hoogte(n), p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(); if (p.pan) p.pan.value = max(-1, min(1, pan)); p.connect(uit); let nog = 0;
  // een zachte bel: grondtoon, octaaf en kwint daarboven, plus een echo die wegsterft
  for (const [m, a, d, w] of [[1, 1, 1, 0], [2, .34, .7, 0], [3, .13, .45, 0], [1, .3, .8, .34], [1, .12, .7, .68]]) { const o = ac.createOscillator(), g = ac.createGain(), s = t + w; o.type = 'sine'; o.frequency.value = f * m; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v * a, s + .025); g.gain.exponentialRampToValueAtTime(.0004, s + lang * d); o.connect(g).connect(p); o.start(s); o.stop(s + lang * d + .05); nog++; o.onended = () => { if (!--nog) p.disconnect(); }; }
}
// het lied zoals jij het nu hebt: wat ontbreekt, blijft een stilte. bij(n) loopt mee met het beeld
let speelt = 0; const stil = () => { speelt++; };
function lied(bij, {wat = LIED.map(heeft), tel = .42, v = .22} = {}) {
  const ik = ++speelt, laatst = wat.lastIndexOf(true); if (laatst < 0) return 0; const wacht = i => max(.16, wat[i] ? tel : tel * .45); let t = 0;
  for (let i = 0; i <= laatst; i++) { const j = i; if (wat[i]) setTimeout(() => { if (ik !== speelt) return; toon(j, {v}); bij?.(j); }, t * 1000); t += wacht(i); } return t;
}

// ---------------------------------------------------------------- de tekening: 19 punten in een kring om een leeg midden
const PUNT = LIED.map((k, i) => { const a = -PI / 2 + .5 + i / N * 2 * PI, r = 1 + .07 * sin(i * 2.4); return [cos(a) * r, -sin(a) * r]; });
const kl = k => '#' + Nest.ZIEN[k][0].toString(16).padStart(6, '0');
function svg(vol) {
  const X = i => (PUNT[i][0] * 40 + 50).toFixed(1), Y = i => (50 - PUNT[i][1] * 40).toFixed(1), nu = volgende(), h = LIED.map(heeft); let u = '';
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; if (h[i] && h[j]) u += `<path d="M${X(i)} ${Y(i)}L${X(j)} ${Y(j)}"/>`; }
  if (h.every(Boolean)) u += LIED.map((_, i) => `<path class="in" d="M${X(i)} ${Y(i)}L50 50"/>`).join('') + '<circle class="mid" cx="50" cy="50" r="5"/>';
  LIED.forEach((k, i) => { const v = k === nu; if (h[i] || v || vol) u += `<circle data-n="${i}" class="${h[i] ? 'ja' : v ? 'nu' : ''}" cx="${X(i)}" cy="${Y(i)}" r="${h[i] ? 3.4 : v ? 3 : 1.1}" style="--c:${h[i] ? kl(k) : '#8ff5dc'}"/>`; });
  return `<svg class="sgk" viewBox="0 0 100 100" aria-hidden="true">${u}</svg>`;
}
// dezelfde kaart als ding van licht in de wereld. Zonder bord: losse punten (de opening). Met bord: een donkere schijf met de werelden zelf erop,
// ingezoomd op je laatste vondst en de volgende. Is het lied af, dan zie je de hele kring. lijn(0 tot 1) tekent de weg naar het volgende punt
const PLAAT = {Moon: 'moon', Mars: 'mars', Mercury: 'mercury', Venus: 'venus', Io: 'io', Europa: 'europa', Ganymede: 'ganymede', Callisto: 'callisto', Pluto: 'pluto'}, tex = {};
function plaat(T, k) {
  if (tex[k]) return tex[k]; let t; if (PLAAT[k]) t = new T.TextureLoader().load(`tex/mini-${PLAAT[k]}.webp`); else { const c = document.createElement('canvas'), x = c.getContext('2d'), g = x.createRadialGradient(24, 22, 3, 32, 32, 30); c.width = c.height = 64; g.addColorStop(0, '#fff'); g.addColorStop(.35, kl(k)); g.addColorStop(1, '#16141c'); x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, 7); x.fill(); t = new T.CanvasTexture(c); } t.colorSpace = T.SRGBColorSpace; return tex[k] = t;
}
function kaart3(T, b, r = 1, bord = 0) {
  const g = new T.Group(), add = {transparent: true, depthWrite: false, depthTest: !bord, blending: T.AdditiveBlending, fog: false}, bol = new T.InstancedMesh(new T.IcosahedronGeometry(.055 * r, 2), new T.MeshBasicMaterial({fog: false, depthTest: !bord, transparent: !!bord}), N), o = new T.Object3D, c = new T.Color, V = PUNT.map(([x, y]) => new T.Vector3(x * r, y * r, 0)), S = [];
  const lp = new Float32Array(N * 12), lg = new T.BufferGeometry(); lg.setAttribute('position', new T.BufferAttribute(lp, 3)); const l = new T.LineSegments(lg, new T.LineBasicMaterial({color: KLEUR, opacity: .75, ...add})), weg = new T.Mesh(new T.CylinderGeometry(.018 * r, .018 * r, 1, 6).rotateZ(PI / 2).translate(.5, 0, 0), new T.MeshBasicMaterial({color: KLEUR, opacity: .95, ...add})), nu = b.gloed(KLEUR, .6 * r), gl = b.gloed(KLEUR, .1); for (const m of [bol, l]) m.frustumCulled = false;
  if (bord) { const m = o => ({transparent: true, depthWrite: false, depthTest: false, side: 2, fog: false, ...o}), d = new T.Mesh(new T.CircleGeometry(1.3 * r, 56), new T.MeshBasicMaterial(m({color: 0x0c2a2e, opacity: .9}))), e = new T.Mesh(new T.RingGeometry(1.27 * r, 1.34 * r, 56), new T.MeshBasicMaterial(m({color: KLEUR}))); d.renderOrder = 20; e.renderOrder = 21; for (const m of [l, weg, bol]) m.renderOrder = 22; nu.renderOrder = 23; gl.renderOrder = 25; for (const m of [nu, gl]) m.material.depthTest = false; g.add(d, e); }
  g.add(bol, l, weg, nu, gl); g.bol = bol; nu.visible = weg.visible = false; let v = -1, van = 0;
  g.zet = (h, volg = -1) => { let k = 0, laatst = Math.max(0, h.lastIndexOf(true), h.lastIndexOf(1)); v = volg; van = volg > 0 && h[volg - 1] ? volg - 1 : laatst; const dicht = bord && volg >= 0 && abs(volg - van) < 4, zm = dicht ? 2.5 : .98, mx = dicht ? (PUNT[van][0] + PUNT[volg][0]) / 2 : 0, my = dicht ? (PUNT[van][1] + PUNT[volg][1]) / 2 : 0; if (bord) V.forEach((q, i) => q.set((PUNT[i][0] - mx) * r * zm, (PUNT[i][1] - my) * r * zm, 0)); const erin = i => !dicht || hypot(V[i].x, V[i].y) < 1.08 * r; g.erin = erin;
    for (const s of S.splice(0)) { g.remove(s); s.material.dispose(); } for (let i = 0; i < N; i++) { const s = !erin(i) ? 0 : bord && (h[i] || i === volg) ? 0 : h[i] ? 1.15 : i === volg ? 1 : bord ? .5 : 0; o.position.copy(V[i]); o.scale.setScalar(s || 1e-4); o.updateMatrix(); bol.setMatrixAt(i, o.matrix); bol.setColorAt(i, c.set(h[i] ? Nest.ZIEN[LIED[i]][0] : i === volg ? KLEUR : 0x4d7f7a)); const j = (i + 1) % N; if (h[i] && h[j] && erin(i) && erin(j)) { V[i].toArray(lp, k); V[j].toArray(lp, k + 3); k += 6; } if (bord && volg < 0 && h[i]) { V[i].toArray(lp, k); lp.fill(0, k + 3, k + 6); k += 6; }
      if (bord && erin(i) && (h[i] || i === volg)) { const q = new T.Sprite(new T.SpriteMaterial({map: plaat(T, LIED[i]), transparent: true, depthTest: false, depthWrite: false, fog: false})); q.scale.setScalar(r * (dicht ? i === volg ? .62 : .44 : .24)); q.position.copy(V[i]); q.renderOrder = 24; q.i = i; g.add(q); S.push(q); } }
    bol.instanceMatrix.needsUpdate = true; if (bol.instanceColor) bol.instanceColor.needsUpdate = true; lg.setDrawRange(0, k / 3); lg.attributes.position.needsUpdate = true; nu.visible = weg.visible = v >= 0; if (v >= 0) nu.position.copy(V[v]); g.lijn(1); };
  g.lijn = f => { if (v < 0) return; const a = V[van], q = V[v]; weg.position.copy(a); weg.scale.set(max(1e-4, a.distanceTo(q) * f), 1, 1); weg.rotation.z = atan2(q.y - a.y, q.x - a.x); nu.material.opacity = f >= 1 ? 1 : 0; for (const s of S) if (s.i === v) s.material.opacity = f >= 1 ? 1 : .25 + .4 * f; };
  g.flits = i => { if (g.erin && !g.erin(i)) return; gl.position.copy(V[i]); gl.t = 1; }; g.V = V;
  g.tik = (n, dt) => { if (v >= 0 && nu.material.opacity > 0) { const p = .55 + .45 * sin(n / 300); nu.material.opacity = max(.05, p); nu.scale.setScalar(r * (bord ? 1 + .35 * p : .45 + .3 * p)); } gl.t = max(0, (gl.t || 0) - dt * 1.3); gl.material.opacity = gl.t; gl.scale.setScalar(r * (.2 + .9 * gl.t)); };
  g.zet(LIED.map(() => 0)); return g;
}

// ---------------------------------------------------------------- op een landing: is je opdracht klaar, dan hoor je hem en wijst een spoor van licht de weg
let T = null;
function begin(s, T_) { T = T_; if (s.dr) { Draad.begin(s, T); kring(s); return; } /* hier is de poort het doel (draad.js) */ kring(s); const k = Uitrusting.sleutel(s.p); if (LIED.includes(k) && !heeft(k) && s.tocht !== 'eerste' && !s.p.alarm) s.sg = {k, i: LIED.indexOf(k), st: 0, t: 0}; }
const klaar = s => s.tocht === 'expeditie' ? (s.ex?.nr || 0) > 0 || s.ex?.fase === 5 : !!s.opd?.klaar;
// een vrije, vlakke plek die je dwingt een stukje om te lopen, maar nooit verder van de lander dan je al bent
function zoek(s) {
  const L = hypot(s.x, s.z), dicht = L < 28, a0 = atan2(s.x, s.z); let best = null, bs = 1e9;
  for (let i = 0; i < 60; i++) { let x, z; if (dicht) { const a = s.yaw + (Math.random() - .5) * 2.4, r = 34 + Math.random() * 12; x = s.x + sin(a) * r; z = s.z + cos(a) * r; } else { const f = L * (.42 + Math.random() * .22), a = a0 + (i % 2 ? 1 : -1) * (18 + Math.random() * 14) / f; x = sin(a) * f; z = cos(a) * f; }
    if (hypot(x, z) > s.rand - 12 || hypot(x, z) < 14) continue; let q = 0; for (let k = 0; k < 6; k++) q += abs(s.H(x + cos(k) * 3, z + sin(k) * 3) - s.H(x, z)); for (const b of s.blok) if (hypot(b[0] - x, b[1] - z) < b[2] + 2.6) q += 25; for (const d of s.dk) if (!d.weg && hypot(d.x - x, d.z - z) < 6 + (d.ver > 3 ? min(9, d.ver) : 0)) q += 20; const m = s.decor?.meer; if (m && hypot(m[0] - x, m[1] - z) < m[2] + 4) q += 300; if (q < bs) { bs = q; best = [x, z]; } }
  return best;
}
function verschijn(s) {
  const o = s.sg, p = zoek(s); if (!p) return false; const [x, z] = p, g = new T.Group(), ding = Nest.model(T, o.k); g.add(ding); g.ding = ding; ding.scale.setScalar(1.35); const gl = o.gl = s.b.gloed(KLEUR, 5); gl.position.y = 1.6; g.add(gl); g.position.set(x, s.H(x, z), z); s.S.add(g); s.land.vrij(x, z, 2);
  const q = o.q = {s: 'exp', sg: 1, id: 'toon', x, z, g, ver: 1.7, zicht: true, doel: 0}; s.dk.push(q); Veld.baken(q); q.straal?.material.color.set(KLEUR);
  // twee goede vondsten ernaast: een omweg levert altijd iets op
  for (const h of [1, 3.6]) s.erts(Mineralen.zeldzaam(s.p), 4 + (s.ex?.z || 0), x + cos(h) * 3.2, z + sin(h) * 3.2, {vast: 1}).zicht = true;
  const n = 16, m = o.pad = new T.InstancedMesh(new T.IcosahedronGeometry(.13, 1), new T.MeshBasicMaterial({color: KLEUR, transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false}), n), d = new T.Object3D; o.P = []; for (let i = 0; i < n; i++) { const f = (i + 1) / (n + 1), X = s.x + (x - s.x) * f + sin(f * PI * 2) * 1.6, Z = s.z + (z - s.z) * f; o.P.push([X, s.H(X, Z) + .5, Z]); d.position.set(...o.P[i]); d.scale.setScalar(1e-4); d.updateMatrix(); m.setMatrixAt(i, d.matrix); } m.frustumCulled = false; s.S.add(m); o.o = d; return true;
}
function tik(s, dt, n) {
  if (s.dr) Draad.tik(s, dt, n);
  kringTik(s, dt, n); const o = s.sg; if (!o || s.af || s.tun || s.zwaar) return; o.t += dt;
  if (o.st === 0) { if (!klaar(s)) { o.t = 0; return; } if (o.t < 1.6) return; if (!verschijn(s)) { o.st = 9; return; } o.st = 1; o.p = 0; if (!Smid.s.sgh) { Smid.s.sgh = 1; Smid.bewaar(); s.meldw(t_('sgVolg'), 5200); } return; }
  if (o.st === 1) { const q = o.q, d = hypot(q.x - s.x, q.z - s.z); q.g.ding.q.rotation.y += dt * .7; o.p -= dt;
    if (o.p < 0) { o.p = 1.1 + min(2.6, d * .045); o.w = 0; const a = atan2(q.x - s.x, q.z - s.z) - s.yaw; if (!(s.ex?.J?.some(j => j.st === 'jaagt'))) toon(o.i, {v: .08 + .16 * (1 - min(1, d / 60)), pan: -sin(a) * .8}); }
    o.w = min(1.6, (o.w ?? 1.6) + dt * 1.5); o.gl.material.opacity = .35 + .65 * max(0, 1 - abs(o.w - 1) * 2); for (let i = 0; i < o.P.length; i++) { const f = i / o.P.length, h = max(0, 1 - abs(o.w - f) * 5), voorbij = hypot(o.P[i][0] - q.x, o.P[i][2] - q.z) > d + 2; o.o.position.set(...o.P[i]); o.o.scale.setScalar(voorbij ? 1e-4 : .55 + 1.7 * h); o.o.updateMatrix(); o.pad.setMatrixAt(i, o.o.matrix); } o.pad.instanceMatrix.needsUpdate = true; }
  if (o.st === 2) { const f = o.t, k = o.k3; k.quaternion.copy(s.cam.quaternion); { const h = Math.tan(s.cam.fov * PI / 360) * 5, w = h * s.cam.aspect; k.position.set(w * .1, -h * .05, -5).applyQuaternion(s.cam.quaternion).add(s.cam.position); } /* midden in beeld, vrij van tellers en knoppen */ k.tik(n, dt); k.lijn(max(0, min(1, (f - 1.2) / 1.4))); k.scale.setScalar(min(1, f * 1.6) * (f > 7 ? max(0, 1 - (f - 7) * 1.4) : 1)); if (f > 7.8) { s.S.remove(k); o.st = 9; } }
}
// oppakken: de kaart van licht laat zien waar de volgende ligt
function doe(s, q) {
  if (q.dr) return Draad.doe(s, q);
  if (q.id === 'kring') return speel(s); const o = s.sg; q.weg = true; if (q.straal) q.straal.visible = false; s.S.remove(o.pad); q.g.visible = false; s.relik = o.k; s.ov.kennis += 8; s.buk = 1; o.st = 2; o.t = 0; const h = LIED.map((k, i) => heeft(k) || i === o.i), v = h.findIndex((x, i) => !x && plekVan(LIED[i])); s.huis = (s.duurt || 0) + 26; o.k3 = kaart3(T, s.b, .86, 1); o.k3.scale.setScalar(1e-3); o.k3.zet(h, v); o.k3.lijn(0); s.S.add(o.k3); Klank.binnen(2); navigator.vibrate?.([20, 50, 40]); lied(i => o.k3.flits(i), {wat: h}); $('vmeld').hidden = true; setTimeout(() => Veld.v === s && !s.af && s.meldw(t_('sgThuis', {n: t_('rel_' + o.k)}), 4600), 7900); s.bij = null; Veld.knop();
}
// ---------------------------------------------------------------- drie plekken op de grond: bij 3 tonen op Mars, bij 9 op Europa, en als het lied af is 's nachts op de Maan, vlak bij je basis
// Een kring van 19 stenen. Loop langs een steen die brandt en je hoort zijn toon; in het midden klinkt alles wat je hebt. Zonder stem: licht en klank vertellen het.
// Opslag in Smid.s.sgp: bits, 1 = Mars, 2 = Europa, 4 = Maan gehoord
const KRING = {Mars: 1, Europa: 2, Moon: 3}, hoorde = n => !!((+Smid.s.sgp || 0) >> n - 1 & 1), R_ = 6.4;
function kring(s) {
  const k = Uitrusting.sleutel(s.p), f = KRING[k]; if (!f || fase() < f || s.tocht === 'eerste' || s.p.alarm || s.bl || !s.land) return; const laatst = f === 3, nacht = laatst && !hoorde(3), V = s.vast || {}, h0 = V.h ?? s.yaw, m = s.decor?.meer; let best = null, bs = 1e9;
  for (let i = 0; i < 80; i++) { const a = h0 + (nacht ? (Math.random() - .5) * 1 : (Math.random() - .5) * 4.4), r = nacht ? 27 + Math.random() * 9 : 32 + Math.random() * 20, x = sin(a) * r, z = cos(a) * r, y = s.H(x, z); let q = 0; for (let j = 0; j < 8; j++) q += abs(s.H(x + cos(j * .785) * R_, z + sin(j * .785) * R_) - y); for (const b of s.blok) if (b[2] > 1.2 && hypot(b[0] - x, b[1] - z) < R_ + b[2] + 1) q += b[3] ? 60 : 4; for (const d of s.dk) if (!d.weg && hypot(d.x - x, d.z - z) < R_ + (d.s === 'plaats' ? 10 : 5)) q += d.s === 'stof' ? 12 : 90; if (s.po && hypot(s.po.x - x, s.po.z - z) < R_ + 8) q += 80; if (m && hypot(m[0] - x, m[1] - z) < m[2] + R_ + 3) q += 300; if (q < bs) { bs = q; best = [x, z]; } }
  const [x, z] = best, g = new T.Group(), y0 = s.H(x, z), h = LIED.map(heeft), kr = s.kring = {f, x, z, g, h, nacht, fl: new Float32Array(N), d: new T.Object3D, c: new T.Color, P: []}; g.position.set(x, y0, z); s.land.vrij(x, z, R_ + 1); for (let i = s.blok.length - 1; i >= 0; i--) if (!s.blok[i][3] && hypot(s.blok[i][0] - x, s.blok[i][1] - z) < R_ + 1.4) s.blok.splice(i, 1);
  for (let i = 0; i < N; i++) { const a = -PI / 2 + .5 + i / N * 2 * PI, X = cos(a) * R_, Z = -sin(a) * R_; kr.P.push([X, s.H(x + X, z + Z) - y0, Z]); s.blok.push([x + X, z + Z, .42, 1]); }
  const st = new T.InstancedMesh(new T.CylinderGeometry(.2, .4, 1.9, 6).translate(0, .85, 0), new T.MeshStandardMaterial({color: 0x6f6a76, roughness: .8, flatShading: true}), N); st.castShadow = true; kr.P.forEach(([X, Y, Z], i) => { kr.d.position.set(X, Y, Z); kr.d.rotation.set(.06 * sin(i * 3), i, .06 * cos(i * 2)); kr.d.scale.set(1, .85 + .25 * sin(i * 5) ** 2, 1); kr.d.updateMatrix(); st.setMatrixAt(i, kr.d.matrix); }); kr.d.rotation.set(0, 0, 0); g.add(st);
  kr.li = new T.InstancedMesh(new T.OctahedronGeometry(.2, 0), new T.MeshBasicMaterial({fog: false}), N); kr.str = new T.InstancedMesh(new T.CylinderGeometry(.05, .16, 1, 8, 1, true).translate(0, .5, 0), new T.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: .5, side: 2, blending: T.AdditiveBlending, depthWrite: false, fog: false}), N); for (const q of [st, kr.li, kr.str]) q.frustumCulled = false; g.add(kr.li, kr.str);
  kr.golf = new T.Mesh(new T.RingGeometry(.94, 1, 72).rotateX(-PI / 2), new T.MeshBasicMaterial({color: KLEUR, transparent: true, opacity: 0, side: 2, blending: T.AdditiveBlending, depthWrite: false})); kr.golf.position.y = .5; const mid = new T.Mesh(new T.CylinderGeometry(.7, .85, .22, 24), new T.MeshStandardMaterial({color: 0x8d8794, roughness: .6})); mid.position.y = .08; kr.gl = s.b.gloed(KLEUR, 3.2); kr.gl.position.y = .7; g.add(kr.golf, mid, kr.gl);
  if (laatst) { kr.kaart = kaart3(T, s.b, 3.2); kr.kaart.position.y = 7; kr.kaart.scale.setScalar(1e-3); kr.kaart.zet(h); g.add(kr.kaart); } licht_(kr, 0); s.S.add(g); kr.q = {s: 'exp', sg: 1, id: 'kring', x, z, g, ver: 2.1}; s.dk.push(kr.q); if (nacht) maannacht(s, kr);
}
// nacht op de Maan. Het licht dat er dan nog is, komt van de aarde: die schijnt er tientallen keren feller dan de volle maan bij ons. Het is er dan ongeveer 170 graden onder nul (kringTik)
function maannacht(s, kr) {
  if (s.dn) s.dn.uit = 1; // hier is het de hele tocht al nacht
  const zd = s.zd; for (const o of s.hemel.children) if (o.position.lengthSq() > 1e4 && o.position.clone().normalize().dot(zd) > .9995) o.visible = false; s.zon.intensity = .62; s.zon.color.set(0x9dbdff); for (const o of s.S.children) if (o.isHemisphereLight) o.intensity *= .45; s.S.environmentIntensity *= .4;
  if (s.ex) { s.ex.jager = false; for (const j of s.ex.J || []) j.g.visible = false; }
  // je basis: de ramen branden
  const a = atan2(kr.x, kr.z) + .42, r = min(s.rand - 14, 64), x = sin(a) * r, z = cos(a) * r, g = new T.Group(), P = Bundel.stapel(T), L = Bundel.stapel(T), bol = (R, X, Z) => { P.bij(new T.SphereGeometry(R, 28, 12, 0, 2 * PI, 0, PI / 2), 0x9fb4c0, [.35, .1, 0], {p: [X, 0, Z]}); P.bij(new T.CylinderGeometry(R * 1.04, R * 1.08, .5, 28), 0xd8d4c8, [.6, .1, 0], {p: [X, .2, Z]}); for (let i = 0; i < 12; i++) { const h = i / 12 * 2 * PI; L.bij(new T.SphereGeometry(R * .075, 8, 6), 0xffcf8a, [1, 0, 0], {p: [X + cos(h) * R * .93, R * .34, Z + sin(h) * R * .93]}); } }; bol(5, 0, 0); bol(2.6, 7.4, 1.4); bol(2.2, -6.6, 2); P.bij(new T.CylinderGeometry(.06, .1, 8, 8), 0xd8d4c8, [.5, .3, 0], {p: [3.6, 4, -4]}); L.bij(new T.SphereGeometry(.16, 8, 6), 0xff6a4a, [1, 0, 0], {p: [3.6, 8.1, -4]}); g.add(P.klaar(), L.lamp()); const gl = s.b.gloed(0xffc070, 20); gl.position.y = 2.6; gl.material.opacity = .35; g.add(gl); s.land.vrij(x, z, 10); g.position.set(x, s.H(x, z) - .15, z); g.rotation.y = atan2(-x, -z); s.S.add(g); s.blok.push([x, z, 5.4, 1]);
}
function licht_(kr, op) { const {d, c, li, str} = kr; kr.P.forEach(([X, Y, Z], i) => { const f = kr.fl[i], a = kr.h[i], y = Y + 2.05; d.position.set(X, y, Z); d.scale.setScalar(a ? 1 + 1.2 * f : .4); d.updateMatrix(); li.setMatrixAt(i, d.matrix); li.setColorAt(i, c.set(a ? Nest.ZIEN[LIED[i]][0] : 0x2c3038).multiplyScalar(a ? .55 + .7 * f : 1)); const h = a ? max(f * 7, op * 26) : 0; d.scale.set(1 + op, max(.001, h), 1 + op); d.updateMatrix(); str.setMatrixAt(i, d.matrix); str.setColorAt(i, c.set(Nest.ZIEN[LIED[i]][0]).multiplyScalar(min(1, f + op * .7))); }); for (const m of [li, str]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } }
function speel(s) {
  const kr = s.kring; if (!kr || kr.t > 0) return; kr.t = .001; kr.q.ver = -9; const eerst = !hoorde(kr.f), duur = lied(i => { if (Veld.v === s) kr.fl[i] = 1.4; }, {tel: kr.f === 3 && eerst ? .62 : .42}); kr.duur = duur + 1; kr.eerst = eerst;
}
function slot(s, kr) {
  kr.eind = .001; if (kr.kaart) kr.kaart.position.set(sin(s.yaw) * 13, 6.6, cos(s.yaw) * 13); for (const [n, na] of [[0, 0], [5, .05], [3, .1], [14, .3]]) if (kr.f === 3 || kr.h[n]) toon(n, {v: .2, na, lang: 5}); navigator.vibrate?.([60, 60, 60, 60, 200]);
  if (!kr.eerst) return; Smid.s.sgp = (+Smid.s.sgp || 0) | 1 << kr.f - 1; Uitrusting.inLander(s, {[Mineralen.zeldzaam(s.p)]: 4 + kr.f * 2}); Productie.geef('licht', kr.f); Productie.geef('kr', 100 * kr.f); s.ov.kennis += 8 * kr.f; Smid.bewaar(); setTimeout(() => Veld.v === s && !s.af && s.meldw(t_('sgP' + kr.f), 9000), kr.f === 3 ? 5200 : 2200);
}
function kringTik(s, dt, n) {
  const kr = s.kring; if (!kr || s.af || s.tun) return; if (kr.nacht && s.ov?.P) { if (!kr.kou) { kr.kou = 1; s.ov.P = {...s.ov.P}; } s.ov.P.heet = -170 - (s.temp || 0); } const X = s.x - kr.x, Z = s.z - kr.z, d = hypot(X, Z); if (d > 70 && !kr.t) return; let w = 0; for (let i = 0; i < N; i++) if (kr.fl[i] > 0) { kr.fl[i] = max(0, kr.fl[i] - dt * .9); w = 1; }
  if (!kr.t) { // langs een steen lopen laat hem klinken; van ver hoor je er af en toe een
    let bij = -1; if (d < R_ + 2) for (let i = 0; i < N; i++) if (kr.h[i] && hypot(kr.P[i][0] - X, kr.P[i][2] - Z) < 1.5) bij = i; if (bij >= 0 && bij !== kr.bij) { toon(bij, {v: .2}); kr.fl[bij] = 1.2; w = 1; } kr.bij = bij;
    if (d > 9 && d < 60 && (kr.r = (kr.r ?? 3) - dt) < 0 && !(s.ex?.J?.some(j => j.st === 'jaagt'))) { kr.r = 5 + Math.random() * 5; const l = kr.h.map((q, i) => q ? i : -1).filter(i => i >= 0), i = l[floor(Math.random() * l.length)], a = atan2(-X, -Z) - s.yaw; toon(i, {v: .03 + .09 * (1 - d / 60), pan: -sin(a) * .8}); kr.fl[i] = 1.3; w = 1; }
  } else { kr.t += dt; if (kr.t > kr.duur && !kr.eind) slot(s, kr); if (kr.eind) { kr.eind += dt; const e = kr.eind, L = kr.f === 3 ? 13 : 5; kr.op = min(1, e / 1.4) * min(1, max(0, L - e) / 2.2); const q = e % 2.6; kr.golf.scale.setScalar(2 + q * 11); kr.golf.material.opacity = max(0, .8 - q * .32) * kr.op; if (kr.kaart) { kr.kaart.scale.setScalar(max(1e-3, kr.op)); kr.kaart.quaternion.copy(s.cam.quaternion); } if (e > L) { kr.t = kr.eind = kr.op = 0; kr.q.ver = 2.1; kr.golf.material.opacity = 0; } w = 1; } }
  kr.kaart?.tik(n, dt); kr.gl.material.opacity = .3 + .2 * sin(n / 500) + .4 * (kr.op || 0); if (w || !kr.net) { kr.net = 1; licht_(kr, kr.op || 0); }
}
return {LIED, N, KLEUR, PUNT, heeft, aantal, fase, volgende, plekVan, naam, toon, lied, stil, hoogte, svg, kaart3, begin, tik, doe, naamQ: q => q.id === 'kring' ? t_('sgKring') : '?', knop: q => t_(q.id === 'kring' ? 'sgSpeel' : 'sgPak'), KRING, hoorde, kring};
})();
