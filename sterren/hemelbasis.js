// Wat je van de echte hemel op je basis ziet: borden met sterrenbeelden als lichtjes, versieringen die je alleen met kijken verdient,
// het echte licht van de zon op de maan, de aarde in haar echte stand, en glinsters bij een sterrenregen. Regels staan in hemel.js.
const HemelBasis = (() => {
const {sin, cos, PI, min, max, hypot, atan2, abs, random, floor} = Math, K = Vorm.K, G = PI / 180, L = {m: 'licht'}, LG = MooiModel.G;
// ---- sterrenbeeld als figuur in een vlak: [punten, lijnen], passend in een vak van 2 bij 1,5. Oost is links, zoals aan de hemel
const fig = {}; function figuur(k) {
  return fig[k] ??= (() => { const r = (a, d) => [cos(d * G) * cos(a * G), cos(d * G) * sin(a * G), sin(d * G)], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nm = a => { const l = hypot(...a) || 1; return a.map(x => x / l); }, kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const S = FIGUREN[k][3].map(l => l.map(p => r(...p))), m = nm(S.flat().reduce((a, b) => a.map((v, i) => v + b[i]), [0, 0, 0])), e = nm(kr([0, 0, 1], m)), n = kr(m, e), P = v => { const z = max(.2, dot(v, m)); return [-dot(v, e) / z, dot(v, n) / z]; };
    const lijn = S.map(l => l.map(P)), al = lijn.flat(), a = [0, 1].map(i => min(...al.map(p => p[i]))), b = [0, 1].map(i => max(...al.map(p => p[i]))), s = min(2 / max(.01, b[0] - a[0]), 1.4 / max(.01, b[1] - a[1])), Z = p => [(p[0] - (a[0] + b[0]) / 2) * s, (p[1] - (a[1] + b[1]) / 2) * s];
    const ster = STERREN.filter(q => q[7] === k && q[2] < 5).map(q => ({p: Z(P(r(q[0], q[1]))), m: q[2]})), knoop = [...new Map(al.map(p => { const z = Z(p); return [z.map(x => x.toFixed(2)).join(), z]; })).values()].map(z => { const q = ster.filter(s => hypot(s.p[0] - z[0], s.p[1] - z[1]) < .05).sort((x, y) => x.m - y.m)[0]; return {p: z, m: q ? q.m : 4}; });
    return {lijn: lijn.map(l => l.map(Z)), ster: knoop}; })();
}
// kleine tekening voor het sterrenboek
const svg = k => { const f = figuur(k), p = q => `${(q[0] * 44 + 50).toFixed(1)},${(38 - q[1] * 44).toFixed(1)}`; return `<svg viewBox="0 0 100 76" aria-hidden="true">${f.lijn.map(l => `<polyline points="${l.map(p).join(' ')}"/>`).join('')}${f.ster.map(q => `<circle cx="${p(q.p).split(',')[0]}" cy="${p(q.p).split(',')[1]}" r="${max(1.3, 4.2 - q.m * .7).toFixed(1)}"/>`).join('')}</svg>`; };
const zuid = () => Hemel.App?.plek().lat < 0 ? -1 : 1;
function bord(V, a, k) { // schuin naar je toe, zodat je de figuur van boven goed ziet
  const f = figuur(k), z = zuid(); for (const s of [-1, 1]) { V.staaf([s * .85, 0, .2], [s * .85, 1.05, -.35], .07, K.houtD, {n: 6}); V.staaf([s * .85, 0, -.75], [s * .85, 1.25, -.5], .06, K.houtD, {n: 6}); }
  V.in(0, 1.25, -.15, 0, 1, V => { V.blok(2.6, 2, .16, a, 0, 0, -.06, {r: .08}); V.plat(2.36, 1.76, .06, 0x17204a, 0, 0, .03); for (const l of f.lijn) for (let i = 1; i < l.length; i++) V.staaf([l[i - 1][0] * z, l[i - 1][1] * z, .08], [l[i][0] * z, l[i][1] * z, .08], .017, 0x7fb6e8, {n: 4, ...L}); for (const q of f.ster) V.bol(max(.045, .125 - q.m * .018), q.m < 1.2 ? 0xffffff : 0xfff0c0, q.p[0] * z, q.p[1] * z, .1, {n: 7, ...L}); }, -.62);
}
for (const k in FIGUREN) { const s = 'st_' + k; Mooi.L[s] = {p: 0, lv: 0, r: 1.35, s: 'hemel', kijk: 1, beeld: k, gl: [4.5, 0x4f86d8]}; MooiModel.KL[s] = K.hout; LG[s] = (V, a) => bord(V, a, k); BT.N['m_' + s] = [BEELDNL[k] || FIGUREN[k][0], FIGUREN[k][0]]; }

// ---- versieringen die je alleen met kijken krijgt
const voet = (V, a) => { V.pot(.5, .22, K.creme, 0, 0, 0, {n: 18}); V.cil(.09, .7, a, 0, .5, 0, {n: 8}); V.ring(.3, .05, a, 0, .86, 0, {rx: PI / 2, n: 16}); }, Y = 1.42;
const N = {
h_kijker(V, a) { for (let i = 0; i < 3; i++) { const q = i * 2.09 + .5; V.staaf([cos(q) * .55, 0, sin(q) * .55], [0, 1.05, 0], .045, K.houtD, {n: 6}); } V.bol(.13, K.nacht, 0, 1.08, 0, {n: 8}); V.in(0, 1.22, 0, -.6, 1, V => { V.cil(.2, 1.3, a, 0, 0, .1, {rx: PI / 2, n: 14}); V.cil(.24, .2, K.goud, 0, 0, .78, {rx: PI / 2, n: 14}); V.cil(.1, .26, K.nacht, 0, 0, -.66, {rx: PI / 2, n: 10}); V.schijf(.19, 0x9fd8ff, 0, 0, .89, L); }, -.6); },
h_maan(V, a) { voet(V, a); V.bol(.56, 0xd9d5cb, 0, Y, 0, {n: 20}); for (const [x, y, s] of [[-.2, .15, .17], [.05, .3, .13], [.22, .05, .12], [-.05, -.2, .1], [.12, -.33, .07]]) V.in(0, Y, 0, 0, 1, V => V.bol(s, 0x9a978f, x, y, Math.sqrt(max(0, .56 * .56 - x * x - y * y)) - s * .82, {n: 9})); V.bol(.07, 0xff8a4a, -.42, Y + .06, .37, {n: 7, ...L}); },
h_venus(V, a) { voet(V, a); V.bol(.54, 0xf3dfae, 0, Y, 0, {n: 20, k2: 0xfff6dc}); for (const [y, t] of [[.2, .2], [-.05, -.15], [-.26, .1]]) V.ring(Math.sqrt(.29 - y * y), .035, 0xe2bd7c, 0, Y + y, 0, {rx: PI / 2 + t, n: 22, k: 5}); },
h_mars(V, a) { voet(V, a); V.bol(.5, 0xc4603a, 0, Y, 0, {n: 20, k2: 0xe08a58}); V.bol(.2, 0xfff4ea, 0, Y + .36, 0, {n: 10, s: [1, .75, 1]}); V.ring(.5, .03, 0x7c3a28, 0, Y - .02, 0, {rx: PI / 2 + .2, n: 22, k: 5}); for (const [x, y] of [[-.2, .1], [.18, -.16]]) V.bol(.15, 0x93462c, x, Y + y, .37, {n: 8}); },
h_jupiter(V, a) { voet(V, a); V.bol(.68, 0xecd2a8, 0, Y + .12, 0, {n: 22}); for (const [y, c, r] of [[.3, 0xc99a68, .07], [.12, 0xb67a50, .08], [-.12, 0xf7e8cc, .07], [-.28, 0xb98458, .08], [-.45, 0xc99a68, .06]]) V.ring(Math.sqrt(.68 * .68 - y * y) - .04, r, c, 0, Y + .12 + y, 0, {rx: PI / 2, n: 26, k: 6}); V.bol(.16, 0xd9553a, .26, Y - .14, .56, {n: 9, s: [1.3, .8, .5]}); for (let i = 0; i < 4; i++) { const q = i * 1.45 + .4, r = .95 + i * .12; V.bol(.055 + (i === 2) * .02, [0xf2e27a, 0xeaf2f6, 0xb5a892, 0x8c8478][i], cos(q) * r, Y + .12, sin(q) * r, {n: 7, ...L}); } },
h_saturnus(V, a) { voet(V, a); V.in(0, Y + .08, 0, 0, 1, V => { V.bol(.5, 0xe6c88c, 0, 0, 0, {n: 20, s: [1, .9, 1], k2: 0xf6e4b8}); for (const [r, d, c] of [[.68, .05, 0xc9a874], [.8, .055, 0xf0dcae], [.93, .045, 0xb9986a]]) V.ring(r, d, c, 0, 0, 0, {rx: PI / 2, n: 34, k: 5, s: [1, 1, .3]}); }, .42, .25); },
h_mercurius(V, a) { voet(V, a); V.bol(.42, 0x9c948c, 0, Y - .08, 0, {n: 18, k2: 0xc0b6aa}); for (const [x, y, s] of [[-.12, .12, .11], [.16, .02, .13], [-.02, -.18, .09]]) V.bol(s, 0x6f6862, x, Y - .08 + y, .42 - s * .72 - hypot(x, y) * .25, {n: 8}); },
h_zeven(V, a) { V.pot(.75, .26, a, 0, 0, 0, {n: 20}); V.schijf(.62, K.aarde, 0, .265, 0, {rx: -PI / 2}); for (const [x, y, z, r] of [[0, 1.55, 0, .15], [-.3, 1.3, .1, .12], [.3, 1.3, -.05, .12], [-.42, 1.7, -.1, .11], [.16, 1.95, -.12, .11], [.5, 1.68, .05, .1], [-.12, 1.08, .25, .09]]) { V.staaf([x * .35, .26, z], [x, y, z], .018, K.staal, {n: 4}); V.bol(r, 0xbfe0ff, x, y, z, {n: 9, ...L}); } },
h_iss(V, a) { V.pot(.45, .2, K.creme, 0, 0, 0, {n: 16}); V.staaf([0, .2, 0], [0, 1.4, 0], .05, K.staal); V.in(0, 1.55, 0, .3, 1, V => { V.cil(.05, 2.3, K.staal, 0, 0, 0, {rz: PI / 2, n: 6}); V.cil(.14, .8, K.wit, 0, 0, .1, {rx: PI / 2, n: 12}); V.cil(.12, .5, K.wit, 0, 0, -.35, {rx: PI / 2, n: 12}); for (const s of [-1, 1]) for (const q of [.62, 1]) for (const z of [-.42, .42]) V.plat(.28, .03, .66, a, s * q, 0, z); for (const s of [-1, 1]) V.plat(.2, .03, .36, K.wit, s * .3, 0, -.3); V.bol(.05, K.licht, 0, .15, .5, {n: 6, ...L}); }, -.35); },
h_meteoor(V, a) { V.ring(.8, .2, K.steen, 0, .02, 0, {rx: PI / 2, n: 22, k: 7, s: [1, 1, .8]}); V.schijf(.72, 0x3a3230, 0, .05, 0, {rx: -PI / 2}); V.kei(.42, 0x4a3a34, 0, .32, 0); for (const [x, y, z] of [[.2, .45, .26], [-.24, .3, .28], [.05, .66, .05], [.32, .24, .05]]) V.bol(.07, 0xffa24a, x, y, z, {n: 6, ...L}); for (let i = 0; i < 5; i++) { const q = i * 1.26; V.kei(.1, a, cos(q) * 1.05, .06, sin(q) * 1.05); } },
h_bloedmaan(V, a) { V.pot(.5, .2, K.nacht, 0, 0, 0, {n: 16}); V.ring(.78, .06, a, 0, 1.05, 0, {n: 28}); V.staaf([0, .2, 0], [0, .3, 0], .07, a); V.bol(.5, 0xb5452a, 0, 1.05, 0, {n: 20, ...L, k2: 0xe8784a}); },
h_volle(V, a) { V.pot(.42, .22, K.nacht, 0, 0, 0, {n: 14}); V.staaf([0, .2, 0], [0, 1.1, 0], .05, a); V.bol(.52, 0xfff2cc, 0, 1.55, 0, {n: 20, ...L}); for (const [x, y, s] of [[-.16, .14, .13], [.14, .2, .1], [.05, -.16, .12]]) V.bol(s, 0xe0cb98, x, 1.55 + y, .5 - s * .75 - hypot(x, y) * .2, {n: 8, ...L}); },
h_corona(V, a) { V.pot(.45, .2, K.nacht, 0, 0, 0, {n: 14}); V.staaf([0, .2, 0], [0, .8, 0], .05, a); V.bol(.4, 0x14121c, 0, 1.3, 0, {n: 18}); V.ring(.44, .045, 0xfff0c4, 0, 1.3, 0, {n: 28, ...L}); for (let i = 0; i < 12; i++) { const q = i * PI / 6, l = i % 2 ? .24 : .4; V.staaf([cos(q) * .48, 1.3 + sin(q) * .48, 0], [cos(q) * (.48 + l), 1.3 + sin(q) * (.48 + l), 0], .02, 0xffd88a, {n: 4, ...L}); } }
};
const KLR = {h_kijker: K.oranje, h_maan: K.teal, h_venus: K.goud, h_mars: K.nacht, h_jupiter: K.hout, h_saturnus: K.goud, h_mercurius: K.staal, h_zeven: K.teal, h_iss: 0x2f58b0, h_meteoor: K.staal, h_bloedmaan: K.goud, h_volle: K.hout, h_corona: K.goud}, GL = {h_zeven: [4, 0x6fa8ff], h_bloedmaan: [5, 0xe0502a], h_volle: [6, 0xffe2a0], h_corona: [5, 0xffc070], h_meteoor: [3.5, 0xff7a2a]};
for (const k in N) { LG[k] = N[k]; MooiModel.KL[k] = KLR[k]; Mooi.L[k] = {p: 0, lv: 0, r: k === 'h_meteoor' ? 1.1 : k === 'h_jupiter' || k === 'h_iss' ? 1.05 : .85, s: 'hemel', kijk: 1, gl: GL[k]}; }

// ---- licht: de zon staat waar hij nu echt boven je basis staat. -z is het oosten, waar de aarde laag aan de hemel hangt
let W = null, T = null, laatste = 0, st = {dag: true, sch: 0}, uSun = null, stip = null, stipK = '', flits = null, ft = 3;
const richt = (q, laag) => { const e = max(laag * G, Math.asin(max(-1, min(1, q.op)))), l = hypot(q.noord, q.oost) || 1; return new T.Vector3(-q.noord / l * cos(e), sin(e), -q.oost / l * cos(e)); };
function begin(w) { // w: b, sc, ren, zon, hemi, aarde
  W = w; T = w.b.T; uSun = {value: new T.Vector3(0, 0, 1)};
  // de aarde krijgt haar eigen licht, anders klopt haar schijngestalte niet met de echte
  w.aarde.traverse(o => { if (!o.isMesh || !o.material.map) return; const oud = o.material; o.material = new T.ShaderMaterial({uniforms: {map: {value: oud.map}, zon: uSun}, vertexShader: 'varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D map;uniform vec3 zon;varying vec2 u;varying vec3 n;void main(){float d=dot(normalize(n),zon);vec3 c=texture2D(map,u).rgb;gl_FragColor=vec4(c*(smoothstep(-.12,.35,d)*2.1+.05),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}); });
}
function licht(nu = Date.now()) {
  if (!W) return; laatste = performance.now(); const z = Hemel.maanzon(nu), a = Hemel.aardeOp(nu), sch = z.dag ? Hemel.schaduw(nu) : 0, dag = z.dag && sch < 1; st = {dag: z.dag, sch, alt: z.alt};
  // schijngestalte van de aarde: de zon in het stelsel waarin de aarde recht voor je staat
  const A3 = q => new T.Vector3(-q.noord, q.op, -q.oost).normalize(), ea = A3(a), so = A3(z), re = new T.Vector3().crossVectors(ea, new T.Vector3(0, 1, 0)).normalize(), bo = new T.Vector3().crossVectors(re, ea); uSun.value.set(so.dot(re), so.dot(bo), -so.dot(ea)).normalize();
  const r = z.dag ? richt(z, 27) : richt(a, 34), tegen = max(0, -r.z); W.zon.position.copy(r).multiplyScalar(56).add(new T.Vector3(0, 0, -4)); W.zon.target.position.set(0, 0, -4);
  if (z.dag) { const s = 1 - sch * .82; W.zon.intensity = 3.1 * s; W.zon.color.set(0xffe3bd).lerp(new T.Color(0xff4a20), min(1, sch * 1.1)); W.hemi.intensity = (.85 + tegen * .75) * (1 - sch * .35); W.hemi.color.set(0xa9c4ff).lerp(new T.Color(0xff7a50), sch * .7); W.hemi.groundColor.set(0xc08a62); W.sc.environmentIntensity = (.55 + tegen * .3) * (1 - sch * .4); }
  else { W.zon.intensity = 1.05; W.zon.color.set(0xa8c8ff); W.hemi.intensity = 1.15; W.hemi.color.set(0x7f9be6); W.hemi.groundColor.set(0x4c4668); W.sc.environmentIntensity = .34; }
  W.nacht(dag ? 0 : z.dag ? sch : 1);
}
// ---- glinsters op je terrein bij een sterrenregen, verduistering of volle maan dichtbij. Eén tekenopdracht
const STK = {zwerm: 0xffa01e, super: 0xffe27a, maanv: 0xff5a28, zonv: 0xffc83c};
function stof() {
  if (!W) return; const q = Hemel.stof(), l = q ? q.l.filter(x => !x.af) : [], k = l.map(x => x.i).join() + (q?.g.k || ''); if (k === stipK) return; stipK = k; if (stip) { W.sc.remove(stip); stip.geometry.dispose(); stip = null; } if (!l.length) return;
  const g = new T.BufferGeometry(), p = []; for (const x of l) p.push(x.x, .55, x.z); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); stip = new T.Points(g, new T.PointsMaterial({map: ster(), size: 6, color: STK[q.g.s], transparent: true, depthWrite: false, depthTest: false})); stip.l = l; stip.frustumCulled = false; stip.renderOrder = 4; stip.zwerm = q.g.s === 'zwerm'; W.sc.add(stip);
}
let sterT = null; function ster() { if (sterT) return sterT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 30); g.addColorStop(0, '#fff'); g.addColorStop(.22, '#ffffffd0'); g.addColorStop(.5, '#ffffff38'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); x.globalCompositeOperation = 'lighter'; x.fillStyle = '#fff'; for (const r of [0, PI / 2]) { x.save(); x.translate(32, 32); x.rotate(r); x.beginPath(); x.moveTo(-31, 0); x.quadraticCurveTo(0, 0, 0, -5); x.quadraticCurveTo(0, 0, 31, 0); x.quadraticCurveTo(0, 0, 0, 5); x.quadraticCurveTo(0, 0, -31, 0); x.fill(); x.restore(); } return sterT = new T.CanvasTexture(c); }
function tik(t, dt, rust) {
  if (!W) return; if (performance.now() - laatste > 3e5 || st.sch && performance.now() - laatste > 15e3) { licht(); W.schaduw(); }
  if (stip) { const p = stip.geometry.attributes.position; for (let i = 0; i < stip.l.length; i++) p.setY(i, .6 + (rust ? 0 : sin(t / 420 + i * 1.7) * .14)); p.needsUpdate = true; stip.material.size = 6 + (rust ? 0 : sin(t / 260) * .6); }
  // op de maan is geen lucht, dus geen strepen: een brokje slaat in en je ziet een flits in de verte
  if (stip?.zwerm && !rust) { ft -= dt; if (ft < 0 && !flits) { flits = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([(random() - .5) * 60, 1, -34 - random() * 14], 3)), new T.PointsMaterial({map: ster(), size: 7, transparent: true, depthWrite: false, blending: T.AdditiveBlending})); flits.f = 0; W.sc.add(flits); } if (flits) { flits.f += dt * 2.6; flits.material.opacity = max(0, 1 - flits.f); if (flits.f >= 1) { W.sc.remove(flits); flits.geometry.dispose(); flits.material.dispose(); flits = null; ft = 4 + random() * 6; } } }
}
// welke glinster ligt onder je vinger? raakt: geeft [x, z] op de grond
const raak = (x, z) => { const q = Hemel.stof(); if (!q) return -1; const r = q.l.filter(p => !p.af).map(p => [hypot(p.x - x, p.z - z), p.i]).sort((a, b) => a[0] - b[0])[0]; return r && r[0] < 1.5 ? r[1] : -1; };
return {figuur, svg, begin, licht, stof, tik, raak, NAMEN: Object.keys(N), get stand() { return st; }, get stip() { return stip; }};
})();
window.HemelBasis = HemelBasis;
