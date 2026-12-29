// De opening: Het gat. De allereerste minuut van het spel. Je staat op de maan, er pulst licht uit een gat, en daar ligt iets.
// Eigen kleine wereld met een eigen canvas (alleen hier, daarna opgeruimd). Schrijft zelf niets op: Opening.klaar() doet dat, en alleen de eerste keer.
// Opslag in Smid.s: op1 = 1 (opening gehad, je basis laat hem nog zien) of 2 (ook dat gezien). Opnieuw spelen via Instellingen verandert niets.
const Opening = (() => {
const $ = i => document.getElementById(i), {sin, cos, PI, min, max, hypot, atan2, abs, exp, random, floor} = Math, t_ = BT.t, G2 = 2 * PI;
const GAT = [.9, 14.5], LAN = [-5.4, 9.6], L = 42, KNOOP = L + 4.5, gl = q => q * q * (3 - 2 * q), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, stap = (a, b, x) => gl(kl((x - a) / (b - a)));
let App = null, T = null, b = null, v = null, raf = 0, her = false, nr = 0;
// alleen voor wie echt nog niets deed
const nodig = () => { const S = Smid.s; return !S.op1 && !(+S.vl > 0) && !(S.les2 > 0) && !S.open && !Object.keys(S.rel || {}).length && !(+S.erv > 0) && !['m', 'sch', 'geb', 'klaar'].some(k => Object.keys(S[k] || {}).length); };
function klaar() { const S = Smid.s; if (S.op1) return; S.op1 = 1; S.rel = {...(S.rel || {}), Moon: 1}; if (!(+S.vl > 0)) S.vl = 1; Smid.bewaar(); }
// alvast ophalen terwijl het startscherm er nog staat
const vast = () => { if (nodig()) Reis.doos().catch(() => 0); };

// ---------------------------------------------------------------- boven: de maan
function boven() {
  const S = new T.Scene(), p = {wereld: 'Moon', k: 'rots', naam: BT.tw('Maan', 'Moon'), g: 1.62}, sc = {...(Landschap.W.Moon || {}), zon: [-.85, .34, -.05], ga: [.2, .195, .185], gb: [.47, .46, .44], zaad: 3}, H0 = Veld.maakH(sc, Grond.vorm(p), 122), d2 = (x, z) => hypot(x - GAT[0], z - GAT[1]);
  // vlak pad naar het gat, en het gat zelf: een rand die oploopt en een echte diepte
  const H = (x, z) => { const d = d2(x, z), pad = stap(7, 24, hypot(x * 1.4, z - 7)), rand = .55 * exp(-(((d - 3.2) / 1.1) ** 2)); return H0(x, z) * pad + rand - 9 * (1 - stap(1.9, 2.6, d)); };
  const zd = new T.Vector3(...sc.zon).normalize(), zon = new T.DirectionalLight(0xfff4e6, 3.2), hemi = new T.HemisphereLight(0x8fa4c8, 0x4a4640, .34); zon.castShadow = true; zon.shadow.mapSize.set(1024, 1024); Object.assign(zon.shadow.camera, {left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 90}); zon.shadow.bias = -.0015; zon.shadow.normalBias = .09; zon.position.set(0, 0, 7).addScaledVector(zd, 40); zon.target.position.set(0, 0, 7); S.add(zon, zon.target, hemi);
  const land = Grond.maak(T, {M: 1, S, H, p, sc, grond: 0x6a6660, lijn: null}); land.vrij(...GAT, 4.4); land.vrij(0, 0, 3); land.vrij(.4, 7, 2.6); land.vrij(...LAN, 4.5);
  { const a = [], c = []; for (let i = 0; i < 1400; i++) { const q = new T.Vector3().randomDirection(); q.y = abs(q.y); a.push(...q.multiplyScalar(640).toArray()); const f = .4 + random() ** 3 * .6; c.push(f, f, f * 1.05); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); S.add(new T.Points(g, new T.PointsMaterial({size: 1.7, sizeAttenuation: false, vertexColors: true}))); }
  const aarde = b.bolletje('earth2', 27); aarde.position.set(-30, 128, 420); aarde.rotation.set(.3, 2.2, .2); aarde.traverse(o => o.material?.color?.multiplyScalar?.(2.6)); const lu = b.lucht(27, 0x6fb0ff, 1); lu.position.copy(aarde.position); S.add(aarde, lu);
  const la = Lander.maak(T); la.position.set(LAN[0], H(...LAN), LAN[1]); la.rotation.y = .5; S.add(la); la.traverse(o => { if (o.isMesh) o.castShadow = true; });
  // de rand van het gat: brokken in een kring
  const bl = land.blok; for (let i = 0; i < 13; i++) { const a = i / 13 * G2 + .2, r = 2.75 + .35 * sin(i * 2.7), s = .34 + .3 * abs(sin(i * 5.1)), q = Grond.steen(T, s, 0x7a756d, i); const x = GAT[0] + cos(a) * r, z = GAT[1] + sin(a) * r; q.position.set(x, H(x, z) + s * .2, z); q.rotation.set(i, i * 2, i * 3); S.add(q); }
  // licht uit de diepte: een kegel die naar boven oplost, een gloed en een lamp
  const kg = new T.CylinderGeometry(3.4, 1.9, 9, 40, 12, true), kc = [], kp = kg.attributes.position; for (let i = 0; i < kp.count; i++) { const f = 1 - (kp.getY(i) + 4.5) / 9; kc.push(f ** 2.2, f ** 2.2, f ** 2.2); } kg.setAttribute('color', new T.Float32BufferAttribute(kc, 3)); const kf = {value: 0}, kegel = new T.Mesh(kg, new T.ShaderMaterial({uniforms: {f: kf, k: {value: new T.Color(Signaal.KLEUR)}}, transparent: true, side: 2, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying float h;varying vec3 n,p;void main(){h=color_.r;n=normalMatrix*normal;vec4 m=modelViewMatrix*vec4(position,1.);p=m.xyz;gl_Position=projectionMatrix*m;}'.replace('color_', 'color').replace('varying float h', 'attribute vec3 color;varying float h'), fragmentShader: 'uniform float f;uniform vec3 k;varying float h;varying vec3 n,p;void main(){float r=abs(dot(normalize(n),normalize(p)));gl_FragColor=vec4(k*h*f*pow(r,2.2),1.);}'})); kegel.position.set(GAT[0], 3.2, GAT[1]);
  const put = new T.Mesh(new T.CircleGeometry(3, 48).rotateX(-PI / 2), new T.ShaderMaterial({uniforms: {f: kf, k: {value: new T.Color(Signaal.KLEUR)}}, vertexShader: 'varying vec2 q;void main(){q=position.xz/3.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float f;uniform vec3 k;varying vec2 q;void main(){float r=length(q);gl_FragColor=vec4(vec3(.004,.006,.007)+k*pow(max(0.,1.-r*1.05),1.6)*(.12+f*1.1),1.);}'})); put.position.set(GAT[0], -.12, GAT[1]); S.add(put); const gloed = b.gloed(Signaal.KLEUR, 9); gloed.position.set(GAT[0], -.2, GAT[1]); const lamp = new T.PointLight(Signaal.KLEUR, 0, 26, 1.4); lamp.position.set(GAT[0], 1.3, GAT[1]); const ring = new T.Mesh(new T.RingGeometry(.93, 1, 72).rotateX(-PI / 2), new T.MeshBasicMaterial({color: Signaal.KLEUR, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4})); ring.position.set(GAT[0], .22, GAT[1]);
  // stof dat bij elke puls opspringt
  const n = 160, sp = new Float32Array(n * 3), S0 = []; for (let i = 0; i < n; i++) { const a = random() * G2, r = 2.7 + random() ** 1.6 * 6; S0.push([GAT[0] + cos(a) * r, GAT[1] + sin(a) * r, .3 + random() * .9, r]); } const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); const stof = new T.Points(sg, new T.PointsMaterial({size: .13, map: b.gloedT(), color: 0xd8f4ec, transparent: true, opacity: .8, depthWrite: false})); stof.frustumCulled = false; S.add(kegel, gloed, lamp, ring, stof);
  return {S, H, land, la, blok: [...bl, [LAN[0], LAN[1], 2.9]], licht(f, t) { // f: hoe fel nu, t: tellen sinds de puls
    kf.value = .13 + .75 * f; gloed.material.opacity = .14 + .34 * f; lamp.intensity = 3 + 24 * f; ring.scale.setScalar(2.6 + t * 9); ring.material.opacity = max(0, .55 - t * .55); for (let i = 0; i < n; i++) { const [x, z, h, r] = S0[i], u = t - (r - 2.7) * .1, y = u > 0 ? max(0, h * u * 2.1 - .81 * u * u) : 0; sp[i * 3] = x; sp[i * 3 + 1] = y > 0 ? H(x, z) + y : -99; sp[i * 3 + 2] = z; } sg.attributes.position.needsUpdate = true; }};
}

// ---------------------------------------------------------------- onder: de lavatunnel, met een zaal aan het eind
const bocht = z => sin(z * .095) * 4.4 * stap(0, 12, z), wijd = z => (2.7 + .25 * sin(z * .5) + 4.6 * stap(L - 6, L + 1, z)) * max(.001, Math.sqrt(max(0, 1 - max(0, (z - KNOOP - 1) / 7.2) ** 2)));
const ruis = (x, y, z) => sin(x * 1.7 + 2 * sin(y * 1.3 + z)) * .5 + sin(y * 2.9 + 1.7 * sin(z * 1.9 + x)) * .3 + sin(z * 3.7 + x * 2.3) * .2;
function onder() {
  const S = new T.Scene(), Z1 = KNOOP + 8.4, nz = 170, na = 46, P = [], C = [], I = [], k = new T.Color; S.background = new T.Color(0x020304); S.fog = new T.Fog(0x030506, 9, 46);
  const straal = (a, z) => wijd(z) * (1 + .1 * ruis(cos(a) * 2, sin(a) * 2, z * .8) + .035 * ruis(cos(a) * 7, sin(a) * 7, z * 3)), punt = (a, z, f = 1) => { const r = straal(a, z) * f, h = z > L - 6 ? .92 : 1, y = sin(a) * r * h + 1.25; return [bocht(z) + cos(a) * r, max(y, .05 * ruis(cos(a) * r, z, 1)), z]; };
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= na; i++) { const a = i / na * G2, z = -3 + (Z1 + 3) * j / nz, q = punt(a, z); P.push(...q); const s = .5 + .5 * ruis(q[0] * 1.3, q[1] * 1.6, q[2] * 1.1), w = q[1] < .2 ? 1.25 : 1; k.setRGB(.3, .255, .225).lerp(new T.Color(.13, .12, .125), s).multiplyScalar(w); C.push(k.r, k.g, k.b); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < na; i++) { const q = j * (na + 1) + i; I.push(q, q + 1, q + na + 1, q + 1, q + na + 2, q + na + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); S.add(new T.Mesh(g, new T.MeshStandardMaterial({vertexColors: true, roughness: .88, side: 2, flatShading: true})));
  // aders in de wand die oplichten: de golf komt uit de diepte naar je toe
  const uz = {t: {value: 9}, f: {value: 0}, k: {value: new T.Color(Signaal.KLEUR)}}, ap = [], ai = []; for (let u = 0; u < 7; u++) { const a0 = [.35, .95, 1.5, 2.1, 2.75, -.25, 3.4][u], n = 200, br = .035 + .02 * (u % 3); for (let i = 0; i <= n; i++) { const z = 3 + (KNOOP - 1) * i / n, a = a0 + .22 * sin(z * .33 + u * 2) + .06 * sin(z * 1.7 + u); for (const s of [-1, 1]) ap.push(...punt(a + s * br / wijd(z) * 1.6, z, .955)); if (i < n) { const q = ap.length / 3 - 2; ai.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } }
  const ag = new T.BufferGeometry(); ag.setAttribute('position', new T.Float32BufferAttribute(ap, 3)); ag.setIndex(ai); S.add(new T.Mesh(ag, new T.ShaderMaterial({uniforms: uz, transparent: true, depthWrite: false, side: 2, blending: T.AdditiveBlending, vertexShader: 'varying float z;varying float d;void main(){z=position.z;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}', fragmentShader: `uniform float t,f;uniform vec3 k;varying float z,d;void main(){float w=${KNOOP.toFixed(1)}-t*34.;float g=exp(-pow((z-w)*(z>w?.16:.6),2.));gl_FragColor=vec4(k*(.05+1.5*g)*f*exp(-d*.022)*smoothstep(2.,6.,d),1.);}`})));
  for (let i = 0; i < 70; i++) { const z = 2 + random() * (Z1 - 6), w = wijd(z), x = (random() < .5 ? -1 : 1) * (w * (.62 + random() * .25)), r = .12 + random() ** 2 * .5; const q = Grond.steen(T, r, 0x5a5049, i); q.position.set(bocht(z) + x, r * .3, z); q.rotation.set(i, i, i); S.add(q); }
  const hemi = new T.HemisphereLight(0x6f88a0, 0x33281f, .32), dag = b.gloed(0xcfe2f2, 7); dag.position.set(0, 3.4, -.5); const zl = new T.PointLight(0xcfe2f2, 26, 11); zl.position.set(0, 3, .6); S.add(hemi, dag, zl);
  // de Stille knoop. Hij ligt niet, hij zweeft
  const kx = bocht(KNOOP), kn = new T.Group(), kg = new T.TorusKnotGeometry(.3, .085, 200, 14), km = new T.MeshStandardMaterial({color: 0xe8e2d0, metalness: .55, roughness: .22, emissive: Signaal.KLEUR, emissiveIntensity: .2}), kq = new T.Mesh(kg, km); kn.add(kq); kn.position.set(kx, 1.95, KNOOP); const kgl = b.gloed(Signaal.KLEUR, 3.4), li = new T.PointLight(Signaal.KLEUR, 20, 24, 1.5); li.position.set(kx, 3.3, KNOOP - 1.4); kgl.position.copy(kn.position);
  const stn = Grond.steen(T, .8, 0x5d5650, 4); stn.scale.set(1.3, .5, 1.3); stn.position.set(kx, .1, KNOOP); const kaart = Signaal.kaart3(T, b, 3); kaart.bol.visible = false; kaart.hart = kaart.V[0].clone().add(kaart.V[1]).multiplyScalar(.5); kaart.rotation.y = PI; kaart.visible = false; const mars = new T.Mesh(new T.SphereGeometry(.15, 24, 16), new T.MeshBasicMaterial({color: 0xffffff})); new T.TextureLoader().load('tex/mini-mars.webp', t => { t.colorSpace = T.SRGBColorSpace; mars.material = new T.SpriteMaterial({map: t, transparent: true}); const s = new T.Sprite(mars.material); s.position.copy(mars.position); s.visible = mars.visible; kaart.remove(mars); kaart.add(s); kaart.mars = s; }); mars.visible = false; mars.position.copy(kaart.V[1]).multiplyScalar(1); kaart.add(mars); kaart.mars = mars; new T.TextureLoader().load('tex/mini-moon.webp', t => { t.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({map: t})); s.scale.setScalar(.34); s.position.copy(kaart.V[0]); kaart.add(s); }); S.add(kn, kgl, li, stn, kaart);
  return {S, H: () => 0, uz, kn, kq, km, kg, kgl, li, kaart, hemi, zl, nI: kg.index.count, kx};
}

// ---------------------------------------------------------------- openen
const tel = () => new Promise(r => { requestAnimationFrame(() => setTimeout(r)); setTimeout(r, 90); });
async function open(app, opnieuw) {
  App = app; her = !!opnieuw; const ik = ++nr, e = $('opening'); e.hidden = false; e.className = 'scherm vast'; $('ozwart').className = ''; $('oover').textContent = t_('opOver'); $('opauze').setAttribute('aria-label', t_('opPauze')); $('olucht').setAttribute('aria-label', t_('opLucht')); $('ovinger').innerHTML = $('bvinger').innerHTML; $('odoe').hidden = $('ozin').hidden = $('ovinger').hidden = true; $('olucht').querySelector('u').style.transform = ''; Scherm.recht(true); Scherm.weg();
  // terwijl de maan laadt, hoor en zie je het al
  const puls = () => { if (nr === ik && !v && !document.hidden) Signaal.toon(0, {v: .13}); }; puls(); const klok = setInterval(() => v || nr !== ik ? clearInterval(klok) : puls(), 2400);
  try {
    b = await Reis.doos(); T = b.T; if (nr !== ik) return; await tel(); const c = $('ocv'), ren = new T.WebGLRenderer({canvas: c, antialias: true, powerPreference: 'high-performance'}); ren.setPixelRatio(min(devicePixelRatio || 1, 1.75)); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.ACESFilmicToneMapping;
    const A = boven(); await tel(); if (nr !== ik) return weg(ren); const O = onder(); await tel(); if (nr !== ik) return weg(ren); const ik_ = Reiziger.maak(T, {}, 0x6a6660); A.S.add(ik_); const cam = new T.PerspectiveCamera(60, 1, .1, 900);
    const s = {ren, A, O, ik: ik_, cam, S: A.S, H: A.H, fase: 'boven', x: 0, z: 0, y: A.H(0, 0), vy: 0, g: 1.62, yaw: .03, draai: .03, pit: .1, jx: 0, jy: 0, op: true, stap: 0, spoor: 0, decor: {}, blok: A.blok, dk: [], rand: 99, t: performance.now(), k: 0, ft: 0, pt: 9, pn: 0, lucht: 1, liep: 0, af: 5.4};
    const lamp = s.lamp = new T.SpotLight(0xfff1d8, 0, 30, .66, .75, 1.4); lamp.position.set(0, 1.75, .2); lamp.target.position.set(0, .6, 8); ik_.add(lamp, lamp.target); const rug = s.rug = new T.PointLight(0xbfd8e6, 0, 7, 1.5); rug.position.set(.9, 2.7, -2.3); ik_.add(rug); v = s; maat(); camera(s, 1, 1); await Laden.verf(ren, O.S, cam); await tel(); await Laden.verf(ren, A.S, cam); await Laden.plaatjes(2500); if (nr !== ik || v !== s) return; clearInterval(klok); s.t = performance.now(); e.classList.add('er'); if (!bezig) e.classList.remove('vast'); raf = requestAnimationFrame(lus); setTimeout(() => window.OPSTART?.rest(), 400);
  } catch (x) { console.warn('opening', x); if (nr === ik) einde(); }
}
function maat() { if (!v || $('opening').hidden) return; const w = Scherm.W(), h = Scherm.H(); v.ren.setSize(w, h, false); v.cam.aspect = w / h; v.cam.fov = w < h ? 62 : 50; v.cam.updateProjectionMatrix(); } addEventListener('resize', maat);
function weg(ren) { try { ren.dispose(); ren.forceContextLoss(); } catch {} const c = $('ocv'), n = c.cloneNode(false); c.replaceWith(n); luister(n); }
// alles opruimen. Het canvas wordt vervangen, want een opgeruimd canvas kan niet nog eens
function dicht() { nr++; cancelAnimationFrame(raf); Signaal.stil(); Klank.hol(0); clearTimeout(tm); const s = v; v = null; if (s) { for (const S of [s.A.S, s.O.S]) S.traverse(o => { o.geometry?.dispose?.(); for (const m of [].concat(o.material || [])) m.dispose?.(); }); weg(s.ren); } $('opening').hidden = true; $('opening').className = 'scherm'; Scherm.recht(false); }
// klaar of overgeslagen: door naar de basis. Bij opnieuw spelen ga je terug naar waar je was
let bezig = false; function einde() { if (bezig) return; if (window.OPSTART?.wacht) { bezig = true; wachtRest(() => { bezig = false; einde(); }); return; } bezig = true; setTimeout(() => { bezig = false; }, 900); if (her) return App.terug(); klaar(); App.terug(() => App.basis()); }

// Een nieuwe speler haalt eerst alleen het beginscherm en de opening op (index.html, OPSTART). Zo loop je op een trage verbinding tellen eerder. De rest komt binnen terwijl je speelt.
// Is iemand eerder klaar dan het ophalen, dan zegt het zwarte scherm dat
function wachtRest(f) { OPSTART.rest(); $('opening').classList.add('vast'); $('ozwart').classList.add('aan'); $('odoe').hidden = true; $('ozin').textContent = t_('stLaden'); $('ozin').hidden = false; const i = setInterval(() => { if (OPSTART.mis()) return clearInterval(i); if (OPSTART.wacht) return; clearInterval(i); $('ozin').hidden = true; f(); }, 60); }
const vroeg = () => { $('metbasis').classList.remove('wacht'); $('metbasis').onclick(); };
if (window.OPSTART) {
  // zonder vraag: speelt iemand de opening al? 'begin': alles voor het beginscherm en de opening is binnen
  window.Opening_ = wat => {
    if (!wat) return !$('opening').hidden; 
    // terug tijdens de opening, terwijl de rest nog komt: dat is overslaan. app.js kent de andere schermen dan nog niet
    if (wat === 'terug') { if ($('opening').hidden) return false; history.pushState(history.state, ''); einde(); return true; }
    if (!nodig()) return OPSTART.rest(); const w = $('start').querySelector('.wacht'); if (w?.id === 'metbasis') return vroeg(); if (w) return OPSTART.rest();
    $('stlaad').hidden = true; Reis.doos().then(() => Laden.plaatjes(3000)).catch(() => 0).then(() => { if ($('opening').hidden) OPSTART.rest(); });
  };
  addEventListener('click', e => { if (!OPSTART.wacht && $('opening').hidden) return; const k = e.target.closest?.('#start button'); if (!k) return; if (k.id !== 'metbasis' || !nodig()) { $('stlaad').hidden = false; return OPSTART.rest(); } e.stopImmediatePropagation(); e.preventDefault(); if ($('opening').hidden) vroeg(); }, true);
}

// ---------------------------------------------------------------- elke tel
let tm = 0; const zwart = (f, na = 480) => { $('ozwart').classList.add('aan'); $('odoe').hidden = true; tm = setTimeout(() => { if (!v) return; f(); $('ozwart').classList.remove('aan'); }, na); };
const knop = (k, f) => { const e = $('odoe'); if (!k) { e.hidden = true; e.f = null; return; } if (!e.hidden && e.f === f) return; e.textContent = t_(k); e.f = f; e.hidden = false; };
const DOE = {
  gat() { const s = v; s.fase = 'val'; s.jx = s.jy = 0; Klank.stap(1); zwart(() => { s.A.S.remove(s.ik); s.O.S.add(s.ik); Object.assign(s, {fase: 'onder', S: s.O.S, H: s.O.H, x: 0, z: 1.2, y: 0, cy: 0, yaw: .05, draai: .05, blok: [], wx: 0, wz: 0, af: 3.4, pt: 9, pit: .06}); s.lamp.intensity = 95; s.rug.intensity = 9; Klank.hol(1); Klank.binnen(0); }); },
  pak() { const s = v; s.fase = 'los'; s.k = 0; s.jx = s.jy = 0; $('opening').classList.add('vast'); knop(); Klank.hol(0); Klank.stap(1); s.buk = 1; navigator.vibrate?.([30, 60, 20]); },
  op() { const s = v; s.fase = 'val'; knop(); $('ozin').hidden = true; Klank.stap(1); zwart(() => { s.O.S.remove(s.ik); s.lamp.intensity = s.rug.intensity = 0; s.S = s.A.S; s.fase = 'weg'; s.k = 0; Klank.start(); }); }
};
// één puls: toon en licht tegelijk
function puls(s, n, v_) { s.pt = 0; Signaal.toon(n, {v: v_, lang: 2.2}); }
function lus(n) {
  if (!v) return; raf = requestAnimationFrame(lus); const s = v; if (document.hidden || Instel.open) { s.t = n; return; } const dt = min(.05, (n - s.t) / 1000); s.t = n; s.k += dt; s.pt += dt;
  const loopt = s.fase === 'boven' || s.fase === 'onder', on = s.fase === 'onder', f = on ? .56 : 1; let sn = 0, gr = s.y;
  if (loopt) {
    const x0 = s.x, z0 = s.z; ({sn, gr} = Stappen.tik(s, dt, {jx: s.jx * f, jy: s.jy * f, motor: 0, bocht: () => 0}));
    if (on) { s.z = kl(s.z, .6, KNOOP + 3); const w = wijd(s.z) - 1.15, m = bocht(s.z); s.x = kl(s.x, m - w, m + w); if (s.z > KNOOP - 1.5 && s.z > z0) s.z = z0; } else { const d = hypot(s.x - GAT[0], s.z - GAT[1]); if (d < 3.6) { s.x = x0; s.z = z0; s.wx = s.wz = 0; } /* aan de rand sta je stil: niet eromheen glijden */ }
    s.liep += hypot(s.x - x0, s.z - z0); if (s.stap - s.spoor > 1.65) { s.spoor = s.stap; Klank.stap(on ? .5 : .35); } s.lucht = max(.62, s.lucht - dt * (.004 + .004 * min(1, sn / 4))); if (n - (s.ln || 0) > 300) { s.ln = n; $('olucht').querySelector('u').style.transform = `scaleX(${s.lucht.toFixed(3)})`; }
  }
  if (s.fase === 'los') { const f = 1 - exp(-dt * 1.6), dx = s.O.kx + (s.cam.aspect < 1 ? .72 : 1.05) - s.x, dz = KNOOP - 2.1 - s.z; s.x += dx * f; s.z += dz * f; s.draai += atan2(sin(-.35 - s.draai), cos(-.35 - s.draai)) * f; }
  s.buk = max(0, (s.buk || 0) - dt * 1.2); Reiziger.houding(s.ik, dt, {fase: s.stap * 1.9, sn, op: true, hoog: 0, vy: 0, g: s.g, buk: s.buk, sprint: 0, dr: 0, n}); s.ik.position.set(s.x, s.y, s.z); s.ik.rotation.y = s.draai;
  // de pulsen komen sneller naarmate je dichterbij bent
  if (s.fase === 'boven') { const d = hypot(s.x - GAT[0], s.z - GAT[1]); if (s.pt > 1.5 + min(.9, d * .06)) puls(s, 0, .12 + .14 * (1 - min(1, d / 15))); knop(d < 5 ? 'opGat' : '', DOE.gat); }
  if (on) { const d = KNOOP - s.z; s.lamp.intensity = 95 * (.16 + .84 * stap(2.5, 13, d)); if (s.pt > .75 + min(1.4, d * .036)) puls(s, 0, .12 + .16 * (1 - min(1, d / KNOOP))); knop(d < 3.4 ? 'opPak' : '', DOE.pak); }
  const fel = exp(-s.pt * 2.1) * min(1, s.pt * 14); if (s.S === s.A.S) s.A.licht(s.fase === 'weg' ? .15 : fel, s.fase === 'weg' ? 9 : s.pt); else diep(s, dt, n, fel); if (s.fase === 'weg') vertrek(s, dt);
  vinger(s, n); camera(s, dt); s.A.land.volg(s.x, s.z, s.cam, 1, s.S !== s.A.S); s.ren.render(s.S, s.cam);
  // hapert het, dan iets minder scherp
  s.ft = (s.ft || .016) * .95 + dt * .05; if (s.ft > .04 && s.k > 2 && n - (s.kw || 0) > 2500 && s.ren.getPixelRatio() > .8) { s.kw = n; s.ren.setPixelRatio(s.ren.getPixelRatio() * .8); maat(); }
}
// onder de grond: aders, knoop, en na het pakken de stilte en het kaartje van licht
function diep(s, dt, n, fel) {
  const O = s.O, k = s.k, los = s.fase === 'los'; O.kn.rotation.y += dt * (los ? 1.6 : .5); O.kn.rotation.x = .3 * sin(n / 1900); O.uz.t.value = s.pt; O.uz.f.value = los ? max(0, 1 - k * 2.2) + .5 * stap(2.4, 5, k) : 1;
  if (!los) { O.kn.position.y = 1.95 + .09 * sin(n / 900); O.km.emissiveIntensity = .1 + .45 * fel; O.kgl.material.opacity = .1 + .32 * fel; O.kgl.position.copy(O.kn.position); O.li.intensity = 7 + 34 * fel; return; }
  // 0 tot 1,6: alles valt stil en donker. Daarna gaat de knoop los en tekent hij
  const uit = 1 - stap(.1, .55, k), aan = stap(1.6, 2.4, k); s.lamp.intensity = 18 * uit + 26 * stap(3, 5, k); O.hemi.intensity = .32 * (uit * .8 + .2) + .25 * aan; O.li.intensity = 20 * uit + 24 * aan; O.kgl.material.opacity = uit * .3 + aan * .3; O.km.emissiveIntensity = .2 * uit + .7 * aan; const y = 1.95 + .6 * stap(.6, 2.6, k); O.kn.position.y = y; O.kgl.position.y = y; 
  const op = 1 - stap(2, 4, k); O.kg.setDrawRange(0, 3 * floor(O.nI / 3 * op)); O.kgl.scale.setScalar(3.4 * (1 - .5 * stap(3, 4, k)));
  if (k > 1.7 && !s.t1) { s.t1 = 1; O.kaart.visible = true; O.kaart.zet(Signaal.LIED.map((_, i) => i === 0), 1); O.kaart.lijn(0); Signaal.toon(0, {v: .3, lang: 3.4}); navigator.vibrate?.(25); O.kaart.flits(0); }
  if (O.kaart.visible) { const q = .3 + .7 * stap(1.7, 3, k); O.kaart.scale.setScalar(q); O.kaart.position.set(O.kx + O.kaart.hart.x * q, 2.75 - O.kaart.hart.y * q, KNOOP - .3); O.kaart.lijn(stap(2.6, 4, k)); O.kaart.tik(n, dt); }
  if (k > 4 && !s.t2) { s.t2 = 1; Signaal.toon(1, {v: .3, lang: 3.6}); O.kaart.mars.visible = true; O.kaart.flits(1); $('ozin').textContent = t_('opNog'); $('ozin').hidden = false; navigator.vibrate?.([20, 60, 30]); } if (s.t2) O.kaart.mars.scale.setScalar(.56 * (1 + .25 * exp(-(k - 4) * 3)) * stap(4, 4.4, k));
  if (k > 5.4) knop('opOp', DOE.op);
}
// je lander gaat omhoog, het gat blijft achter
function vertrek(s, dt) {
  const la = s.A.la, k = s.k; la.y0 ??= la.position.y; la.position.y = la.y0 + max(0, k - .35) ** 2 * 2.6; if (!la.vlam) { la.vlam = b.gloed(0xffc890, 3.4); la.vl = new T.PointLight(0xffc890, 60, 22, 1.4); la.add(la.vlam, la.vl); la.vlam.position.y = la.vl.position.y = .25; } la.vlam.scale.setScalar(2.8 + random() * 1.1); if (k > 2.9 && !s.uit) { s.uit = 1; $('ozwart').classList.add('aan'); tm = setTimeout(einde, 420); }
}
function camera(s, dt, meteen) {
  const c = s.cam, los = s.fase === 'los'; if (los || s.fase === 'weg') s.ik.visible = true; if (s.fase === 'weg') { const y = s.A.la.position.y; c.position.set(2.6, 1.7, -1.5); c.lookAt(LAN[0] * .72, 2.6 + (y - (s.A.la.y0 ?? y)) * .82, LAN[1]); return; }
  if (los) { const f = stap(.2, 2.6, s.k), O = s.O, m = O.kx; s.c0 ??= c.position.clone(); s.l0 ??= new T.Vector3(s.x + sin(s.yaw) * 3, 1.5, s.z + cos(s.yaw) * 3); const smal = c.aspect < 1, E = new T.Vector3(m + .3, 1.75, KNOOP - (smal ? 5.9 : 4.8)); c.position.lerpVectors(s.c0, E, f); c.lookAt(new T.Vector3().lerpVectors(s.l0, new T.Vector3(m, smal ? 2.15 : 2.3, KNOOP), f)); return; }
  const on = s.fase === 'onder' || s.fase === 'val' && s.S === s.O.S, smal = c.aspect < 1 /* rechtop past hij anders niet in beeld */, d = on ? smal ? 4.2 : 3.5 : 5.4; s.af += (d - s.af) * min(1, dt * 3); if (on && !s.kijkt) { const z = min(KNOOP, s.z + 5), w = atan2(bocht(z) - s.x, z - s.z), q = atan2(sin(w - s.yaw), cos(w - s.yaw)); if (s.jy > .2) s.yaw += q * min(1, dt * 1.7); }
  const zij = on ? smal ? .3 : .8 : smal ? .5 : .7, y0 = (s.cy ?? s.y) + 1.6, P = [0, 0, 0], plek = o => { const h = s.yaw + o; P[0] = s.x - sin(h) * s.af * cos(s.pit) - cos(h) * zij; P[2] = s.z - cos(h) * s.af * cos(s.pit) + sin(h) * zij; P[1] = max(s.H(P[0], P[2]) + .7, y0 + s.af * sin(s.pit)); };
  // onder de grond: van je hoofd naar de camera lopen en stoppen voor de wand, ook om een bocht heen
  const vrij = () => { let f = 0; for (let i = 1; i <= 24; i++) { const u = i / 24, X = s.x + (P[0] - s.x) * u, Y = y0 + (P[1] - y0) * u, Z = s.z + (P[2] - s.z) * u, zz = max(0, Z); if (Z < -1.6 || hypot(X - bocht(zz), max(0, Y - 1.25)) > wijd(zz) - .55) break; f = u; } return f; };
  let q = 1, op = 0; if (on) {
    // is er achter je geen plek, dan zwaait hij opzij, de gang in. Dichtbij komt snel, terug gaat rustig
    let bo = 0, top = -9; for (const o of [0, .25, -.25, .5, -.5, .8, -.8, 1.1, -1.1]) { plek(o); const w = vrij() * s.af - abs(o) * .9 + (o === s.co ? .4 : 0); if (w > top) { top = w; bo = o; } } s.co = bo; s.cz = meteen || s.cz == null ? bo : s.cz + (bo - s.cz) * min(1, dt * 4); plek(s.cz); const f = vrij();
    s.cq ??= f; s.cq = meteen ? f : f < s.cq ? max(f, s.cq - dt * 9 * max(.25, s.cq - f)) : s.cq + (f - s.cq) * min(1, dt * 2); q = s.cq = min(s.cq, f + .04); op = max(0, .62 - q) * 1.1;
  } else plek(0);
  c.position.set(s.x + (P[0] - s.x) * q, y0 + (P[1] - y0) * q + op, s.z + (P[2] - s.z) * q); const rx = -cos(s.yaw) * zij * q, rz = sin(s.yaw) * zij * q;
  s.ik.visible = !on || q * s.af > .95; c.lookAt(s.x + rx + sin(s.yaw) * 2, (s.cy ?? s.y) + 1.65 - s.pit * .7 - op * .5, s.z + rz + cos(s.yaw) * 2);
}
// een vinger doet voor hoe je loopt, tot je het zelf doet
function vinger(s, n) { const e = $('ovinger'), aan = s.fase === 'boven' && s.liep < 1.2 && !s.duim && s.k > .5; e.hidden = !aan; if (!aan) return; const j = $('ostok'), f = n / 1700 % 1, g = kl((f - .15) / .6), x = j.offsetLeft + j.offsetWidth / 2 - 20, y = j.offsetTop + j.offsetHeight / 2 - 6 - 54 * gl(g); e.style.transform = `translate(${x}px,${y}px)`; e.style.opacity = f < .1 ? f * 10 : f > .85 ? (1 - f) * 6.6 : 1; j.firstElementChild.style.transform = `translateY(${-38 * gl(g) * (f > .85 ? (1 - f) * 6.6 : 1)}px)`; }

// ---------------------------------------------------------------- duim en knoppen. Je duim mag overal onderin beginnen; hoger in beeld kijk je rond
let id = null, mid = null, kid = null, kp = null; const straal = () => $('ostok').offsetWidth / 2;
function zet(q) { const R = straal(); let x = (q[0] - mid[0]) / (R * .75), y = -(q[1] - mid[1]) / (R * .75); const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } if (v) { v.jx = x; v.jy = y; v.duim = 1; } $('ostok').firstElementChild.style.transform = `translate(${x * R * .6}px,${-y * R * .6}px)`; }
const rust = () => { id = null; if (v) v.jx = v.jy = 0; $('ostok').style.transform = $('ostok').firstElementChild.style.transform = ''; };
function luister(c) {
  c.onpointerdown = e => { if (!v || v.fase === 'los' || v.fase === 'weg') return; const q = Scherm.xy(e), j = $('ostok'), R = straal(); if (e.isPrimary && id != null) rust(); try { c.setPointerCapture(e.pointerId); } catch {} if (id == null && q[1] > Scherm.H() * .42) { id = e.pointerId; const tx = j.offsetLeft + R, ty = j.offsetTop + R, bij = hypot(q[0] - tx, q[1] - ty) < R * 1.15; mid = bij ? [tx, ty] : [kl(q[0], R * .8, Scherm.W() - R * .8), min(Scherm.H() - R * .7, q[1])]; j.style.transform = bij ? '' : `translate(${mid[0] - tx}px,${mid[1] - ty}px)`; zet(q); return; } { kid = e.pointerId; kp = q; v.kijkt = v.houd = true; } };
  c.onpointermove = e => { const q = Scherm.xy(e); if (e.pointerId === id) return zet(q); if (e.pointerId !== kid || !v) return; v.yaw -= (q[0] - kp[0]) * .006 * Instel.S.gev; v.pit = kl(v.pit + (q[1] - kp[1]) * .004 * Instel.S.gev, -.1, .7); kp = q; };
  c.onpointerup = c.onpointercancel = e => { if (e.pointerId === id) rust(); if (e.pointerId === kid) { kid = null; if (v) v.kijkt = v.houd = false; } };
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); if (v && !$('opening').hidden) einde(); });
}
function begin() {
  luister($('ocv')); $('odoe').onclick = () => $('odoe').f?.(); $('oover').onclick = einde; $('opauze').onclick = () => { if (v) Instel.toon(true, () => 0, einde); };
  const K = {w: [0, 1], s: [0, -1], a: [-1, 0], d: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]}; addEventListener('keydown', e => { if (!v || $('opening').hidden) return; if (K[e.key]) { [v.jx, v.jy] = K[e.key]; v.duim = 1; } if (e.key === 'e' || e.key === 'Enter') $('odoe').f?.(); if (e.key === 'Escape') einde(); }); addEventListener('keyup', e => { if (v && K[e.key]) v.jx = v.jy = 0; });
  setTimeout(vast, window.OPSTART?.wacht ? 0 : 1200);
}
begin();
return {nodig, klaar, open, dicht, vast, get v() { return v; }, get her() { return her; }};
})();
