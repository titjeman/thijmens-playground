// Opstijgen: vier en een halve tel tussen 'Opstijgen' en de uitslag. Stof, vlam, en de wereld die onder je kleiner wordt. Een tik slaat het over.
// Gebruikt de lander die er al staat, met de vlam en het stof die lander.js bij het laden al klaarzet: geen nieuwe lamp, geen nieuwe schaduw, geen nieuw tekenprogramma.
// Vertrek.speel(s, klaar): klaar komt altijd precies één keer, en binnen 6 tellen. Ook bij een fout, pauze, een verborgen tabblad of verloren beeld.
const Vertrek = (() => {
const {sin, cos, PI, min, max, hypot, atan2, random, abs} = Math, $ = i => document.getElementById(i);
const DUUR = 4.6, LOS = .95, UITERST = 5400, HOOG = 130; // tellen, wanneer hij loskomt, harde grens in ms, hoe hoog hij eindigt
const kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, gl = q => q * q * (3 - 2 * q), stap = (a, b, x) => gl(kl((x - a) / (b - a)));
Object.assign(BT.N, {vtOver: ['Opstijgen overslaan', 'Skip the launch']});
const st = document.createElement('style'); st.textContent = `#vtrek{position:absolute;inset:0;z-index:4;padding:0;border:0;border-radius:0;min-height:0;background:none;cursor:pointer;touch-action:none}#vtrek::before{content:"";position:absolute;inset:0;background:#1d1210;opacity:var(--d,0)}#vtrek svg{position:absolute;right:calc(var(--r,0px) + 20px);bottom:calc(var(--b) + 14px);color:#fff;opacity:0;transition:opacity .5s;filter:drop-shadow(0 1px 4px #000)}#vtrek.kan svg{opacity:.75}#vtrek.af{pointer-events:none}#vtrek.af svg{display:none}#veld.stijgt :is(#vhud,#vpijl,#vmeld,#vsub,#vterug,#vdoe,#vrand,#vkou,#vlawaai,#vkaartje,#vtaak,#vst){visibility:hidden!important}`; document.head.append(st);
let nu = null;
const rustig = () => { try { return Instel.S.rust || matchMedia('(prefers-reduced-motion:reduce)').matches; } catch { return false; } };

// Een plek voor de camera met vrij zicht op de lander: het liefst met de zon half achter je en de grote bol aan de hemel achter de lander.
// Wat er in de weg staat, vraagt hij aan de wereld zelf: een straal van de lander naar de camera, alleen langs dingen dichtbij. Eén richting per beeld, zodat geen beeld er lang over doet;
// tot hij het weet (meestal na één of twee beelden, hooguit na tien) blijft de camera staan waar hij stond.
function hoek(s) {
  const T = Veld.T, zon = atan2(s.zd.x, s.zd.z), Z = s.zicht?.[0]?.v, bol = Z ? atan2(-Z.x, -Z.z) : null, ik = atan2(s.x, s.z), h0 = s.H(0, 0), L = [];
  for (let i = 0; i < 24; i++) {
    const a = i * PI / 12, x = sin(a), z = cos(a), v = q => abs(atan2(sin(a - q), cos(a - q))); let f = abs(v(zon) - .9) * 1.4 + (bol == null ? 0 : v(bol) * .8) + v(ik) * .3;
    for (const q of s.blok) { const l = q[0] * x + q[1] * z; if (l > 2.5 && l < 14 + q[2] && abs(q[0] * z - q[1] * x) < q[2] + 1.5) f += 6; }
    f += max(0, s.H(x * 11, z * 11) - h0 - 1.2) * 2 + max(0, s.H(x * 6, z * 6) - h0 - 1) * 3; L.push([f, a]);
  }
  L.sort((p, q) => p[0] - q[0]); const dicht = [], c = new T.Vector3, m = new T.Matrix4, bs = new T.Sphere;
  const loop = o => {
    if (!o.visible || o === s.la || o === s.ik) return; for (const k of o.children) loop(k); const g = o.geometry; if (!o.isMesh || !g?.attributes.position || g.attributes.position.count > 12000) return;
    const past = () => { const l = c.set(bs.center.x, 0, bs.center.z).length(); return bs.radius < 60 && bs.radius > .25 && l < 13 + bs.radius; }; if (!g.boundingSphere) g.computeBoundingSphere();
    if (o.isInstancedMesh) { for (let i = 0; i < min(o.count, 400); i++) { o.getMatrixAt(i, m); m.premultiply(o.matrixWorld); bs.copy(g.boundingSphere).applyMatrix4(m); if (past()) return dicht.push(o); } } else { bs.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); if (past()) dicht.push(o); }
  }; loop(s.S);
  return {L, dicht, i: 0, a: L[0][1], ver: -1, van: new T.Vector3, c, r: Object.assign(new T.Raycaster, {camera: s.cam}), l: []};
}
// vanaf 3 meter naast de lander tot voorbij de camera: hoe ver kom je zonder iets te raken? true als hij klaar is met zoeken
function zoek(s, Z) {
  const a = Z.L[Z.i++][1], h0 = s.H(0, 0); let vrij = 99;
  for (const da of [0, .2]) { const x = sin(a + da), z = cos(a + da); Z.van.set(x * 3.4, h0 + 1.7, z * 3.4); Z.c.set(x * 13, max(s.H(x * 10.5, z * 10.5) + 1.25, h0 + .9) + .1, z * 13).sub(Z.van); Z.r.far = Z.c.length(); Z.r.set(Z.van, Z.c.normalize()); for (const o of Z.dicht) { Z.l.length = 0; o.raycast(Z.r, Z.l); for (const q of Z.l) vrij = min(vrij, q.distance); } if (vrij < 99) break; }
  if (vrij > Z.ver) { Z.ver = vrij; Z.a = a; } return vrij === 99 || Z.i >= 10;
}
function speel(s, klaar) {
  nu?.stop(); let af = false; const stop = () => { if (af) return; af = true; clearTimeout(q.uiterst); clearInterval(q.kijk); if (nu === q) nu = null; try { ruim(q); } catch (e) { console.warn('vertrek', e); } klaar?.(); }, q = {s, stop, t0: 0, t: 0, ps: []};
  try {
    if (!s?.la?.vuur || !s.S || s.tun || document.hidden || rustig()) { stop(); return; }
    nu = q; q.uiterst = setTimeout(stop, UITERST); q.kijk = setInterval(() => { if (Veld.v !== s || document.hidden) stop(); }, 120);
    begin(q);
  } catch (e) { console.warn('vertrek', e); stop(); }
}
function begin(q) {
  const s = q.s, V = $('veld'), la = s.la, e = q.e = document.createElement('button'); e.id = 'vtrek'; e.setAttribute('aria-label', BT.t('vtOver'));
  e.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M5 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  $('vtrek')?.remove(); V.append(e); V.classList.add('stijgt'); const t0 = performance.now(); e.onclick = () => { if (performance.now() - t0 > 380) q.stop(); }; setTimeout(() => e.classList.add('kan'), 900);
  q.toets = ev => { if ([' ', 'Enter', 'Escape', 'e'].includes(ev.key) && performance.now() - t0 > 380) { ev.preventDefault(); ev.stopImmediatePropagation(); q.stop(); } }; addEventListener('keydown', q.toets, true);
  q.weg = () => q.stop(); document.addEventListener('visibilitychange', q.weg); q.doek = $('vcv'); q.doek.addEventListener('webglcontextlost', q.weg);
  q.y0 = la.position.y; q.Z = hoek(s); { const m = s.S.fog; q.hoog = !m ? HOOG : max(42, min(HOOG, m.density ? 1 / m.density : m.far * .55)); } /* in mist minder hoog: de grond moet in beeld blijven */ q.lamp = la.children.find(o => o.isPointLight); q.ka = s.gt; s.gt = 9; la.vuur.visible = la.stof.visible = true; la.stof.material.color.set(s.grond || 0x9a9088).lerp(q.wit ??= la.stof.material.color.clone().set(0xffffff), .25);
  Klank.sfeer?.(0); if (!s.bl) Klank.hol?.(0); q.hv = s.S.onBeforeRender; s.S.onBeforeRender = (r, sc, cam) => { try { beeld(q, cam); } catch (er) { console.warn('vertrek', er); q.stop(); } };
}
// vlak voordat het beeld getekend wordt. veld.js zet elke keer zijn eigen camera; deze gaat eroverheen
function beeld(q, cam) {
  const s = q.s, la = s.la, n = performance.now(); if (cam !== s.cam) return;
  if (q.Z) {
    if (!zoek(s, q.Z)) return; q.a = q.Z.a; q.beelden = q.Z.i; q.vrij = q.Z.ver; q.Z = null;
    // jij zit binnen. Alleen de vormen gaan uit: je helmlamp blijft meetellen, anders moet alles opnieuw vertaald worden
    s.ik.traverse(o => { if (o.isMesh || o.isPoints || o.isSprite) o.layers.mask = 0; });
  }
  if (!q.vast) { q.t0 ||= n; const t = (n - q.t0) / 1000; q.dt = min(.05, max(0, t - q.t)); q.t = t; } const t = q.t, dt = q.vast ? 0 : q.dt, u = max(0, t - LOS), y = q.hoog * (u / (DUUR - LOS)) ** 2.7; s.jx = s.jy = 0;
  // de lander: eerst trillen op zijn poten, dan los
  const tril = t < LOS ? .02 * stap(.1, LOS, t) : .012; la.position.set((random() - .5) * tril, q.y0 + y, (random() - .5) * tril); la.rotation.set(.03 * sin(t * 1.7) * kl(u), .25 * u * u * .12, .035 * sin(t * 2.3) * kl(u));
  const gas = stap(.12, .7, t), vl = la.vuur; vl.scale.set(.85 + .2 * gas + random() * .1, max(.01, gas * (1 + .5 * stap(0, 1.4, u)) * (.88 + random() * .24)), .85 + .2 * gas + random() * .1); if (q.lamp) { q.lamp.position.set(0, .1, 0); q.lamp.color.setRGB(1, .66, .34); q.lamp.distance = 34; q.lamp.intensity = 16 + 260 * gas * (.85 + random() * .3) * (1 - .7 * stap(10, 60, y)); }
  stof(q, dt, y, gas); la.updateMatrixWorld(true);
  // de camera staat laag op de grond, gaat mee omhoog en kijkt dan van boven op de lander, met de wereld ver onder je
  const k = stap(.35, 2.05, u), a = q.a + .55 * stap(0, DUUR, t) + .5 * k, r = 10.5 - 3.2 * k, sch = Instel.S.rust ? 0 : .05 * gas * (1 - stap(6, 40, y)), x = sin(a) * r, z = cos(a) * r, laag = max(s.H(x, z) + 1.25, q.y0 + .9), cy = laag + (q.y0 + y + 13.5 - laag) * k;
  cam.position.set(x + (random() - .5) * sch, max(cy, s.H(x, z) + 1), z + (random() - .5) * sch); cam.lookAt(0, q.y0 + 2.6 + y * (1 - .0 * k) - 1.2 * k, 0); cam.updateMatrixWorld();
  if (q.e && !q.vast) q.e.style.setProperty('--d', stap(DUUR - .5, DUUR - .05, t).toFixed(3)); if (t >= DUUR) q.stop();
}
// stof dat van onder de motor plat over de grond wegschiet; later hangt er een sliert onder de lander
function stof(q, dt, y, gas) {
  const s = q.s, P = q.ps, A = s.la.stof.geometry.attributes.position, n = A.count, dun = (s.g || 1) < 3 ? 1 : .55; q.nieuw = (q.nieuw || 0) + dt * (y < 12 ? 190 : y < 60 ? 40 : 0) * gas; q.i ??= 0;
  while (q.nieuw > 1) { q.nieuw--; const a = random() * 2 * PI, v = (5 + random() * 9) * dun, op = y < 5; P[q.i++ % n] = op ? {x: sin(a) * .7, z: cos(a) * .7, y: q.y0 + .25, vx: sin(a) * v, vz: cos(a) * v, vy: .5 + random() * 1.6, t: 0, d: 1.6 + random() * 1.6} : {x: (random() - .5) * .5, z: (random() - .5) * .5, y: q.y0 + y - 1.4, vx: (random() - .5) * 1.8, vz: (random() - .5) * 1.8, vy: -9, t: 0, d: 1 + random() * .8}; }
  const g = min(3, s.g || 1), rem = Math.exp(-dt * 1.1); for (let i = 0; i < n; i++) { const p = P[i]; if (!p || p.t > p.d) { A.setXYZ(i, 0, -999, 0); continue; } p.t += dt; p.vx *= rem; p.vz *= rem; p.vy -= g * dt * .35; p.x += p.vx * dt; p.z += p.vz * dt; p.y = max(s.H(p.x, p.z) + .25, p.y + p.vy * dt); A.setXYZ(i, p.x, p.y - q.y0 - y, p.z); } A.needsUpdate = true; s.la.stof.material.opacity = .5 * stap(.1, .6, q.t);
}
// klaar of overgeslagen: de laatste stand blijft staan tot de uitslag eroverheen ligt
function ruim(q) {
  const {s, e} = q; removeEventListener('keydown', q.toets, true); document.removeEventListener('visibilitychange', q.weg); q.doek?.removeEventListener('webglcontextlost', q.weg); q.vast = 1; if (e) { e.classList.add('af'); e.style.setProperty('--d', 1); setTimeout(() => e.remove(), 900); } setTimeout(() => $('veld').classList.remove('stijgt'), 60);
}
return {speel, DUUR, get bezig() { return !!nu; }, get q() { return nu; }};
})();
window.Vertrek = Vertrek;
