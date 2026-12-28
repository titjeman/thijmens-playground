// De weg terug naar je lander. Heb je wat je zocht, dan gebeurt er onderweg iets waardoor je kunt kiezen: recht naar huis, of een andere route.
// inslag: er slaat naast je pad een brok ruimtesteen in. Er ligt warm ijzer, maar alles wat daar rondloopt heeft het ook gehoord.
// spoor: een boog van kleine vondsten die je in het voorbijgaan opraapt, met een omweg terug naar de lander.
// Eén keer per landing. Moet je zelf niets van hebben, dan loop je gewoon door.
const Terugweg = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, random} = Math, t_ = BT.t; let T = null;
const DIK = ['Venus', 'Titan']; // in dikke lucht verbrandt een kleine steen voordat hij de grond raakt
const gereed = s => { const o = s.opd; return !!o && o.k !== 'eerste' && !!(o.klaar || o.maat || s.ex?.accu?.id === 'capsule'); };
// een vrij stuk grond, zo dicht mogelijk bij (x, z)
function vrij(s, x, z) { let best = null, bs = 1e9; for (let i = 0; i < 22; i++) { const a = i * 2.4, r = i * .55, X = x + cos(a) * r, Z = z + sin(a) * r; if (hypot(X, Z) > s.rand - 8) continue; let f = r * .3 + abs(s.H(X + 1.5, Z) - s.H(X - 1.5, Z)) * 2; for (const b of s.blok) if (hypot(b[0] - X, b[1] - Z) < b[2] + 2.4) f += 20; for (const d of s.dk) if (!d.weg && hypot(d.x - X, d.z - Z) < 3) f += 8; const m = s.decor.meer; if (m && hypot(m[0] - X, m[1] - Z) < m[2] + 3) f += 60; if (f < bs) { bs = f; best = [X, Z]; } } return bs < 30 ? best : null; }
// een punt langs de terugweg: f = hoe ver (0 hier, 1 bij de lander), opzij in meters
const langs = (s, f, opzij) => { const d = hypot(s.x, s.z) || 1, ux = s.x / d, uz = s.z / d; return [s.x * (1 - f) - uz * opzij, s.z * (1 - f) + ux * opzij]; };
function tik(s, dt) {
  if (s.af || s.tun || !s.opd) return; const w = s.tw; if (w) return w.t > 0 ? val(s, w, dt) : 0; if (!gereed(s) || s.sg && s.sg.st < 9 || s.ex?.storm) return; /* één ding tegelijk: eerst de lichtjes */
  const d = hypot(s.x, s.z); s.twM = max(s.twM || 0, d); if (d < 38 || d > s.twM - 5 || s.ex?.storm || s.ex?.J?.some(j => j.st === 'jaagt')) return; if (d < s.twM * .6) { s.tw = {}; return; }
  T = s.b.T; s.tw = {}; const kant = random() < .5 ? -1 : 1, kan = !DIK.includes(s.p.wereld), spoor = !kan || ((s.zaad >>> 3) + (+Smid.s.vl || 0)) % 2;
  if (spoor) return glinster(s, kant); const p = [kant, -kant].map(k => { const q = langs(s, .42, k * 25); return vrij(s, ...q); }).find(Boolean); if (!p) return glinster(s, kant);
  s.tw = {t: 1.5, x: p[0], z: p[1]};
}
function glinster(s, kant) {
  const n = 6, l = Mineralen.lijst(s.p), k = Object.keys(l).filter(i => Mineralen.L[i].s).sort((a, b) => Mineralen.raar(a) - Mineralen.raar(b) || Mineralen.kg(a) - Mineralen.kg(b))[0]; let i = 0;
  for (let j = 0; j < n; j++) { const f = .16 + j * .125, q = vrij(s, ...langs(s, f, kant * 22 * sin(PI * min(1, f * 1.15)))); if (!q) continue; const e = s.erts(k, 1, q[0], q[1], {glim: 1, vast: 1, groot: .8}); e.zicht = true; Veld.baken(e); i++; } if (i) { Klank.ping(1.2); s.meldw(t_('twSpoor'), 5200); }
}
function val(s, w, dt) {
  w.t -= dt; if (w.t > 0) return; const {x, z} = w, y = s.H(x, z), b = s.b, d = hypot(x - s.x, z - s.z), zij = sin(atan2(x - s.x, z - s.z) - s.yaw) * -.8;
  const g = new T.Group(), ring = new T.InstancedMesh(Grond.blokvorm(T, 5, 2), s.land.rots(0, {vlak: true}), 12), o = new T.Object3D(); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI + random() * .3, r = 2.1 + random() * .7; o.position.set(cos(a) * r, .05, sin(a) * r); o.scale.setScalar(.22 + random() * .34); o.rotation.set(i, i * 2, 0); o.updateMatrix(); ring.setMatrixAt(i, o.matrix); }
  const roet = new T.Mesh(new T.CircleGeometry(3.4, 28).rotateX(-PI / 2), new T.MeshBasicMaterial({color: 0x050506, map: b.gloedT(), transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4})); roet.position.y = .1;
  const flits = w.flits = new T.Sprite(new T.SpriteMaterial({map: b.gloedT(), color: 0xfff0d0, transparent: true, depthWrite: false, fog: false, blending: T.AdditiveBlending})); flits.position.y = 2; flits.scale.setScalar(30); g.add(ring, roet, flits); g.position.set(x, y, z); s.S.add(g);
  const t0 = performance.now(), f = () => { if (Veld.v !== s) return; const k = (performance.now() - t0) / 900; flits.scale.setScalar(max(.01, 30 * (1 - k))); flits.material.opacity = max(0, 1 - k); if (k < 1) requestAnimationFrame(f); else g.remove(flits); }; requestAnimationFrame(f);
  const q = s.erts('meteorijzer', 7, x, z, {ader: 1, hak: 2, groot: 1.3}); q.zicht = true; Veld.baken(q); q.inslag = 1; s.beef = max(s.beef || 0, .45); navigator.vibrate?.([90, 40, 160]); Klank.opzij(zij, () => { Klank.barst(); Klank.dreun(.7); }); s.meldw(t_('twInslag', {m: Math.round(d)}), 5600); if (s.ex?.J) Jagers.hoor(s.ex, x, z, 70, 1);
}
return {tik};
})();
