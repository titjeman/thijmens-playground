// Het signaal op je basis: de Stille knoop op het plein met de kaart erboven, drie beslissende momenten (3, 9 en 19 tonen) en je volgende doel.
// Rond je basis staan 19 stenen onder het stof. Bij 3 tonen komen ze omhoog, bij 9 loopt er licht tussen, bij 19 wijst alles naar het midden.
// Opslag in Smid.s: sg (hoogste moment dat je zag), sga (hoeveel tonen de basis al liet horen).
const SignaalBasis = (() => {
const $ = i => document.getElementById(i), {sin, cos, PI, min, max, hypot, atan2, abs, exp, floor} = Math, t_ = BT.t, G = Signaal, N = G.N, gl = q => q * q * (3 - 2 * q), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, stap = (a, b, x) => gl(kl((x - a) / (b - a)));
let b = null, T = null, W = null, sc = null, g = null, kn = null, kaart = null, gloed = null, ring = null, licht = null, lijn = null, golf = null, plek = [3.4, 12.3], m = null, op_ = 0, stand = '', uit = 0;
const heb = () => G.LIED.map(G.heeft), nr = () => G.LIED.indexOf(G.volgende());
// 19 plekken in een wijde kring om alles heen
const STEEN = G.LIED.map((_, i) => { const a = -PI / 2 + .5 + i / N * 2 * PI, x = cos(a) * 28.6, z = -4.6 - sin(a) * 31.4; return [x, z]; });
// het liefst op het plein, maar nooit boven op iets wat jij daar neerzette
function kiesPlek() { const S = Mooi.staat(), vrij = ([x, z]) => S.every(o => hypot(o.x - x, o.z - z) > (Mooi.L[o.k]?.r || 1) + 1.05); return [[3.4, 12.3], [-3.4, 12.3], [3.4, 5.6], [-3.4, 5.6], [6.9, 13.6], [-6.9, 13.8]].find(vrij) || [3.4, 12.3]; }
function bouw() {
  if (g) { sc.remove(g); g.traverse(o => { o.geometry?.dispose?.(); }); } g = new T.Group(); g.name = 'signaal'; sc.add(g); plek = kiesPlek(); const mt = (c, o = {}) => new T.MeshStandardMaterial({color: c, roughness: .7, ...o}), voet = new T.Mesh(new T.LatheGeometry([[0, .34], [.86, .34], [.95, .28], [.95, .2], [1.12, .16], [1.2, 0]].map(q => new T.Vector2(...q)), 28), mt(0xe9e1d2)); voet.position.set(plek[0], .05, plek[1]); voet.castShadow = voet.receiveShadow = true; g.add(voet);
  ring = new T.Mesh(new T.TorusGeometry(.72, .045, 8, 40).rotateX(PI / 2), new T.MeshBasicMaterial({color: G.KLEUR})); ring.position.set(plek[0], .4, plek[1]); g.add(ring);
  kn = Nest.model(T, 'Moon'); kn.q.position.y = 0; kn.position.set(plek[0], 1.5, plek[1]); kn.scale.setScalar(1.2); kn.q.material.emissiveIntensity = .12; kn.q.material.color.set(0xd9b25a); kn.visible = G.aantal() > 0; g.add(kn); gloed = b.gloed(G.KLEUR, 3.4); gloed.position.copy(kn.position); g.add(gloed);
  kaart = G.kaart3(T, b, 1.25, 1); kaart.position.set(plek[0] + (plek[0] > 0 ? .8 : -.8), 1.5, plek[1] + 2.9); kaart.scale.setScalar(1e-3); kaart.rotation.x = -.72; kaart.zet(heb(), nr()); g.add(kaart);
  // de stenen: één vorm, één opdracht. Het lichtje bovenop is de tweede
  const v = new T.CylinderGeometry(.34, .62, 3, 6); v.translate(0, 1.5, 0); const S = g.stenen = new T.InstancedMesh(v, mt(0x6f6a76, {flatShading: true}), N), L = licht = new T.InstancedMesh(new T.OctahedronGeometry(.42, 0), new T.MeshBasicMaterial(), N); S.castShadow = true; S.frustumCulled = L.frustumCulled = false; g.add(S, L);
  const lp = new Float32Array(N * 12), lg = new T.BufferGeometry(); lg.setAttribute('position', new T.BufferAttribute(lp, 3)); lijn = new T.LineSegments(lg, new T.LineBasicMaterial({color: G.KLEUR, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false})); lijn.frustumCulled = false; g.add(lijn);
  golf = new T.Mesh(new T.RingGeometry(.94, 1, 90).rotateX(-PI / 2), new T.MeshBasicMaterial({color: G.KLEUR, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false})); golf.position.set(0, .3, -1); golf.visible = false; g.add(golf); stenen(G.fase() ? 1 : 0, 9); stand = heb().join();
}
let o = null; // op: hoe ver de stenen uit de grond zijn. n: tot welke steen het licht al is
function stenen(op, n, binnen = G.fase() > 2 ? 1 : 0, rand = G.fase() > 1 ? 1 : 0) {
  op_ = op; const S = g.stenen, h = heb(), c = new T.Color; o ??= new T.Object3D; let k = 0; const lp = lijn.geometry.attributes.position.array; S.visible = licht.visible = op > 0; lijn.visible = op > 0 && !!(rand || binnen);
  STEEN.forEach(([x, z], i) => { const f = stap(0, 1, op * 3 - i * .1), y = W.hoogte(x, z) - 3.2 * (1 - f), aan = h[i] && (n === 9 || n >= i); o.position.set(x, y, z); o.rotation.set(.05 * sin(i * 3), i, .05 * cos(i * 2)); o.scale.set(1, .82 + .18 * sin(i * 5), 1); o.updateMatrix(); S.setMatrixAt(i, o.matrix); o.rotation.set(0, 0, 0); o.position.y = y + 3.3; o.scale.setScalar(aan ? 1.7 : .5); o.updateMatrix(); licht.setMatrixAt(i, o.matrix); licht.setColorAt(i, c.set(aan ? Nest.ZIEN[G.LIED[i]][0] : 0x3a3f4a));
    const j = (i + 1) % N, P = q => [STEEN[q][0], W.hoogte(...STEEN[q]) + 3.3, STEEN[q][1]]; if (rand && h[i] && h[j]) { lp.set([...P(i), ...P(j)], k); k += 6; } if (binnen && h[i] && (n === 9 || n >= i)) { lp.set([...P(i), 0, 5.4, 0], k); k += 6; } });
  S.instanceMatrix.needsUpdate = licht.instanceMatrix.needsUpdate = true; if (licht.instanceColor) licht.instanceColor.needsUpdate = true; lijn.geometry.setDrawRange(0, k / 3); lijn.geometry.attributes.position.needsUpdate = true;
}
function zet(b_, W_) { b = b_; T = b.T; W = W_; sc = W.sc; bouw(); }

// ---------------------------------------------------------------- wat er te laten zien is als je binnenkomt
function komt() {
  if (!g || m) return !!m; const S = Smid.s, n = G.aantal(), f = G.fase(n); if (n <= (+S.sga || 0) && f <= (+S.sg || 0)) return false; m = {f: f > (+S.sg || 0) ? f : 0, k: 0, h: heb(), n}; S.sga = n; S.sg = max(f, +S.sg || 0); if (S.op1 === 1) { S.op1 = 2; m.eerst = 1; } Smid.bewaar(); $('basis').classList.add('moment'); if (stand !== heb().join()) bouw(); if (m.f === 1) stenen(0, -1); if (m.f) Basis.kijk(0, m.f > 1 ? -4 : -1, 99); else Basis.kijk(plek[0] + .4, plek[1] + 1.4, 22); kaart.lijn(0); return true;
}
function klaar() { if (!m) return; const f = m.f, eerst = m.eerst; m = null; $('basis').classList.remove('moment'); $('bmoment').hidden = true; golf.visible = false; G.stil(); stenen(G.fase() ? 1 : 0, 9); kaart.lijn(1); if (eerst && (Smid.s.les2 | 0) < 2) Basis.kijk(W.PLAATS.kas[0], W.PLAATS.kas[1], 32); else if (f) Basis.kijk(0, -2.6, 60); if (f) open(); }
const zin = k => { const e = $('bmoment'); e.textContent = t_(k); e.hidden = false; };
const DUUR = [4.6, 9.5, 10.5, 19];
function verloop(dt) {
  const k = m.k += dt; if (!m.a && k > .9) { m.a = 1; if (m.f === 0) G.lied(i => kaart.flits(i), {wat: m.h}); }
  if (m.f === 0) kaart.lijn(stap(1.6, 3.2, k));
  if (m.f === 1) { if (k < 5) { if (k > 1 && !m.b) { m.b = 1; if (!Instel.S.rust) Klank.dreun?.(.35); navigator.vibrate?.([40, 60, 40, 60, 80]); } stenen(stap(1, 4.6, k), -1); W.schaduwAan(); } else if (!m.c) { m.c = 1; m.n_ = -1; G.lied(i => { m && (m.n_ = i, stenen(1, i), kaart.flits(i)); }, {wat: m.h, tel: .6}); zin('sgM1'); } }
  if (m.f === 2) { if (k > 1 && !m.c) { m.c = 1; G.lied(i => { if (!m) return; stenen(1, i, 1, 1); kaart.flits(i); }, {wat: m.h, tel: .5}); } if (k > 5.6 && !m.d) { m.d = 1; zin('sgM2'); stenen(1, 9, 1, 1); G.toon(0, {v: .2}); G.toon(12, {v: .14, na: .2}); } }
  if (m.f === 3) { if (k > 1 && !m.c) { m.c = 1; G.lied(i => { if (!m) return; stenen(1, i, 1, 1); kaart.flits(i); }, {wat: m.h, tel: .44, v: .2}); }
    if (k > 10.4 && !m.d) { m.d = 1; stenen(1, 9, 1, 1); for (const [n, na] of [[0, 0], [5, .05], [3, .1], [14, .3]]) G.toon(n, {v: .2, na, lang: 5}); golf.visible = true; W.juich(); navigator.vibrate?.([60, 60, 60, 60, 200]); Basis.kijk(0, -1, 34); zin('sgM3'); }
    if (golf.visible) { const q = (k - 10.4) % 3; golf.scale.setScalar(4 + q * 12); golf.material.opacity = max(0, .9 - q * .32); } }
  if (k > DUUR[m.f]) klaar();
}
function tik(n, dt) {
  if (!g) return; if (stand !== heb().join() && !m) bouw(); kn.rotation.y += dt * .6; kn.position.y = 1.5 + .08 * sin(n / 800); const p = .5 + .5 * sin(n / 900); gloed.material.opacity = kn.visible ? .08 + .1 * p : .05; kaart.tik(n, dt); lijn.material.opacity = .45 + .3 * p; uit = max(0, uit - dt); const wil = m && !m.f || uit > 0 ? 1 : 0; /* dicht, tot er iets te zien is of je erop tikt */ kaart.scale.setScalar(max(1e-3, kaart.scale.x + (wil - kaart.scale.x) * min(1, dt * 6))); kaart.visible = kaart.scale.x > .02; { const R = Basis.ren, wil = m?.f ? .42 : 1.12, e = R.toneMappingExposure; if (abs(e - wil) > .004) R.toneMappingExposure = e + (wil - e) * min(1, dt * 1.6); } if (m) verloop(dt); // bij een groot moment wordt het even schemerig, zodat het licht telt
}
const raak = p => !!p && !!g && (hypot(p[0] - plek[0], p[1] - plek[1]) < 2.1 || kaart.visible && hypot(p[0] - kaart.position.x, p[1] - kaart.position.z) < 1.9);
// tik je op een steen van de ring, dan hoor je waar hij voor is
const raakSteen = p => !!p && !!g && op_ > .5 && STEEN.some(([x, z]) => hypot(p[0] - x, p[1] - z) < 1.8);
// eerste tik: de schijf gaat even open en het lied klinkt. Nog een tik: het hele lied op een kaart
function tikOp() { if (uit > 0 || !G.aantal()) { uit = 0; return open(); } uit = 6.5; Basis.kijk(plek[0], plek[1] + 1.2, 26); kaart.lijn(1); G.lied(i => kaart.flits(i)); }
// de kaart van het lied: hoeveel je hebt, waar de volgende ligt, en dat het verzonnen is
const roep = () => { for (let i = G.fase(); i > 0; i--) if (!G.hoorde(i)) return i; return 0; }; // op welke wereld een kring op je wacht
function open() {
  const n = G.aantal(), v = G.volgende(), p = v && G.plekVan(v); Basis.g.kaart(`<div class="sgb">${G.svg(1)}<h2>${t_('sgK')}</h2><p>${n >= N ? t_('sgAf') : n ? t_('sgN', {n, m: N}) : t_('sgLeeg')}</p>${roep() ? `<p class="sgv">${t_('sgW' + roep())}</p>` : G.fase() ? `<p>${t_('sgRing')}</p>` : ''}${p ? `<p class="sgv">${t_('dlToon', {n: G.naam(v)})}</p>` : ''}<small>${t_('sgVerz')}</small></div><div class="tw_">${n ? `<button class="leeg" data-hoor="1">${t_('sgHoor')}</button>` : ''}<button class="vol" data-ga="${p ? 1 : ''}">${t_(p ? 'sgGa' : 'dicht')}</button></div>`, (d, el) => { if (d.hoor) { const s = $('bkaart').querySelector('.sgk'); G.lied(i => { const c = s?.querySelector(`[data-n="${i}"]`); c?.classList.remove('flits'); void c?.getBBox?.(); c?.classList.add('flits'); }); return; } G.stil(); Basis.g.kaartDicht(); if (d.ga) naar(v); }); Basis.g.sluitbaar();
}
function naar(k) { const p = G.plekVan(k); Basis.paneel('pad'); if (p) Plan.kies(p.naam); }

const klein = t => t[0].toLowerCase() + t.slice(1);
// naar een plek die op je wacht. Op een vrolijke wereld ligt die alleen bij een gewone tocht
function naarPlek(p) { Basis.paneel('pad'); Plan.kies(p.naam); if (Blij.soort(p)) document.querySelector('#bplan [data-tocht="ontdek"]')?.click(); }

// in het begin: wat er nu op je basis kan, en waarvoor (begin.js). Loopt alles al, dan wijst de balk naar je volgende tocht
// waar haal je dit? Waar het genoeg ligt en waar je pak het langst meegaat. Is dat gelijk, dan de wereld waarvan je de toon nog mist, en anders de eerste op je pad (LIED)
function waarLigt(k) { let b = null, m = 0; for (const w of G.LIED) { const p = G.plekVan(w); if (!p || !Smid.haalt(p)) continue; const l = Mineralen.lijst(p); let n = 0, som = 0; for (const i in l) { som += l[i]; if (Mineralen.L[i]?.s === k) n += l[i]; } if (n < .12 * som) continue; const t = Overleven.schat(p).t; if (t < 330) continue; const v = t + (['Moon', 'Mars'].includes(w) ? 40 : 0) + (G.heeft(w) ? 0 : 20); if (v > m) { m = v; b = p; } } return b; }
const stapNu = () => stapDoel(Begin.stap()) || stapDoel(Begin.stap(true));
function stapDoel(q) {
  if (q?.d === 'tocht') { const p = waarLigt(q.k), a = p && t_('dlHaal', {g: BasisPaneel.naam(q.k).toLowerCase(), w: Weet.naam(p).replace(/^de /, '')}); return p ? {s: 'ic', k: q.k, p, t: t_('bgVoor', {a, g: BasisPaneel.bNaam(q.voor).toLowerCase()}), doe: () => { Basis.paneel('pad'); Plan.kies(p.naam); }} : null; }
  if (!q) return null; const {naam, cap, bNaam} = BasisPaneel; if (q.d === 'bouw') return {s: 'g', k: q.k, bij: q.k, t: t_(Smid.geb(q.k) || Werf.niveau(q.k) ? 'bgVer' : 'dlBouw', {n: bNaam(q.k)}), doe: () => q.k === 'silo' ? Basis.paneel('silo') : Basis.kies(q.k)};
  const a = q.d === 'lever' ? t_('dlLever') : q.d === 'put' ? t_('bgPut') : t_({oogst: q.w === 'kas' ? 'bgOogst' : 'bgHaal', plant: 'bgPlant', maak: 'bgMaak', bak: 'bgBak', koop: 'bgKoop'}[q.d], {n: naam(q.k)});
  const bij = {lever: 'bord', put: 'ijsput', bak: 'robot', koop: 'silo'}[q.d] || q.w; return {s: 'ic', k: q.k, bij, t: q.voor ? t_('bgVoor', {a, g: bNaam(q.voor).toLowerCase()}) : a, doe: () => q.d === 'koop' ? Basis.paneel('silo') : (Basis.kies(q.d === 'lever' ? 'bord' : q.d === 'put' ? 'ijsput' : q.d === 'bak' ? 'robot' : q.w), q.d === 'plant' && Basis.zaai(q.r))};
}
// ---------------------------------------------------------------- één volgend doel, altijd zichtbaar. bouwbaar: het gebouw dat nu kan
function doel(bouwbaar) {
  const S = Smid.s, l = S.les2 | 0; if (S.op1 && l === 0) return {s: 'ic', k: 'zuurstof', t: t_('dlOogst'), doe: () => Basis.kijk(W.PLAATS.kas[0], W.PLAATS.kas[1], 32)}; if (S.op1 && l === 1 && Productie.heb('ijs') < 1 && Productie.haalKan()) return stapDoel({d: 'put', k: 'ijs'}); if (S.op1 && l === 1) return {s: 'ic', k: 'zuurstof', t: t_('dlPlant'), doe: () => Basis.kies('kas')}; if ((l === 2 || l === 3) && Productie.teLeveren()) return {s: 'ic', k: 'pakket', bij: 'bord', t: t_('dlLever'), doe: () => Basis.kies('bord')}; if (!S.op1 && l < 2) return null;
  // leveren kan nog niet: wijs naar wat er nu wel kan, en als alles al loopt naar buiten
  if (l === 2 || l === 3) { const q = stapNu(); if (q) return q; }
  { const d = S.dz; if (d) { if (Smid.lvl(d.k) > d.l || Werf.pw?.k === d.k) { delete S.dz; } else if (S.vl > 1 && !Werf.pakWaarom(d.k)) return {s: 'ic', k: 'helm', bij: 'schip', t: t_('dlPak', {n: t_('sch_' + d.k).toLowerCase()}), doe: () => { Basis.paneel('schip'); requestAnimationFrame(() => document.querySelector(`.deel [data-s="${d.k}"]`)?.closest('.deel').scrollIntoView({block: 'center'})); }}; } }
  if (bouwbaar && S.vl > 1) return {s: 'g', k: bouwbaar, bij: bouwbaar, t: t_('dlBouw', {n: BasisPaneel.bNaam(bouwbaar)}), doe: () => Basis.kies(bouwbaar)}; { const q = S.vl > 1 && Begin.vroeg() ? stapNu() : null; if (q) return q; } const v = G.volgende(), p = v && G.plekVan(v); { const r = Plekopen.raad(p), w = r?.p; if (w) return {s: 'w', k: Uitrusting.sleutel(w), p: w, t: t_('dlPlek', {w: Weet.naam(w).replace(/^de /, ''), d: klein(t_(r.plek ? 'po_' + (w.wereld || w.bron) : 'ue_' + Bezig.soort(w)))}), doe: () => naarPlek(w)}; } if (!p) return null; return {s: 'w', k: v, p, t: t_('dlToon', {n: G.naam(v)}), doe: () => S.op1 && S.vl === 1 ? $('bpad').click() : naar(v)};
}
return {zet, tik, komt, klaar, raak, raakSteen, tikOp, open, get uit() { return uit; }, doel, get bezig() { return !!m; }, get m() { return m; }, get plek() { return plek; }};
})();
