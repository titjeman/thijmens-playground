// Je basis: vijf plekken om een plein. Je schuift eroverheen, tikt op een gebouw en ziet alles in het beeld zelf.
// Hier staan camera, vingers, knoppen en de eerste keer. De wereld staat in basiswereld.js, gebouwen in gebouwen.js, versieringen in mooi.js en mooimodel.js,
// de vellen van de vijf plekken in basisdok.js, de werktafel in werktafel.js, panelen in prent.js, rondlopen in basisloop.js, vormgeving in basis.css.
const Basis = (() => {
const $ = i => document.getElementById(i), {min, max, sin, cos, tan, PI, hypot, exp, abs, round, floor, random} = Math, t_ = BT.t, P = BasisPaneel, W = BasisWereld, {ic, bNaam, tijd, foto, REDEN, GAS, volledig, tekst, BOEK} = P, DOK = BasisDok.DOK;
let App = null, b = null, ren = null, sc = null, cam = null, raf = 0, t0 = 0, tab = '', gekozen = '', vertrek = 0;
const tril = p => navigator.vibrate?.(p);

// ---- camera. Hij kijkt altijd dezelfde kant op; schuiven met één vinger, zoomen met twee
const C = {x: 0, z: 2, R: 60, dx: 0, dz: 2, dR: 60, ox: 0, oy: 0};
const recht = () => cam.aspect < 1, ver = () => max(recht() ? 15.3 / (tan(cam.fov * PI / 360) * cam.aspect) : 80, 40), EL = () => recht() ? .76 : .68;
// de beginstand: het plein met je werkplaats mooi in beeld. Eén tik op het knopje rechtsboven brengt je hier terug
const THUIS = () => recht() ? [0, -2.6] : [4, 1.5], isThuis = () => { const [x, z] = THUIS(); return abs(C.dx - x) < 3 && abs(C.dz - z) < 3 && C.dR / ver() > .88 /* helemaal uitgezoomd is ook thuis */; }, naarThuis = () => kijk(...THUIS(), ver());
function kijk(x, z, R) { C.dx = max(-24, min(24, x)); C.dz = max(-31, min(24, z)); if (R) C.dR = max(gekozen === 'tafel' ? 10 : 18, min(ver() * 1.25, R)); }
// het stuk beeld dat vrij is: onder de tellers en boven (plat: links van) het open paneel. [x0, y0, x1, y1]
function ruimte() { const w = $('bcv').clientWidth, h = $('bcv').clientHeight, u = $('bhud'), y0 = recht() ? u.offsetTop + u.offsetHeight : 0, e = tab ? $('bpan') : gekozen ? $('bdok') : V.aan ? $('bsier') : null; if (!e || e.hidden) return [0, y0, w, h]; return recht() ? [0, y0, w, h - min(e.offsetHeight, h * .7)] : [0, y0, w - min(e.offsetWidth, w * .6), h]; }
// een gebouw komt midden in het vrije stuk, en zo ver weg dat het er helemaal in past
const naarGebouw = (k, R) => { const q = W.PLAATS[k]; if (!q || !cam) return; if (k === 'tafel') { const [x, z, r] = Werktafel.mik(recht()); return kijk(x, z - .9 / tan(EL()), r); } const [x0, y0, x1, y1] = ruimte(), el = EL(), per = 2 * tan(cam.fov * PI / 360) / $('bcv').clientHeight, hoog = 2 * q[2] * sin(el) + q[3] * cos(el), past = max(hoog / (y1 - y0), 2 * q[2] / (x1 - x0)) / per * 1.18 + q[2]; kijk(q[0], q[1] - (q[3] / 2 - .8) / tan(el), max(past, R || min(C.dR, recht() ? 40 : 38))); };
// welk deel van een gebouw staat in het vrije stuk? 0 tot 1
function zicht(k) { const q = W.PLAATS[k], [x0, y0, x1, y1] = ruimte(); if (!q || !cam) return 1; const X = [], Y = []; for (let i = 0; i < 8; i++) for (const y of [0, q[3]]) { const p = schermPunt(q[0] + cos(i * PI / 4) * q[2], y, q[1] + sin(i * PI / 4) * q[2]); X.push(p[0]); Y.push(p[1]); } const a = min(...X), b = max(...X), c = min(...Y), d = max(...Y); return max(0, min(b, x1) - max(a, x0)) * max(0, min(d, y1) - max(c, y0)) / ((b - a) * (d - c)); }
// hoeveel van het beeld een paneel bedekt: het midden schuift mee naar wat vrij is
function vrij() { const w = $('bcv').clientWidth, h = $('bcv').clientHeight, e = tab ? $('bpan') : gekozen ? $('bdok') : V.aan ? $('bsier') : null; if (!e || e.hidden) return [0, 0]; return recht() ? [0, h / 2 - (ruimte()[1] + ruimte()[3]) / 2] : [min(e.offsetWidth, w * .6) / 2, 0]; }
function stand(dt) {
  if (BasisLoop.aan) { cam.clearViewOffset(); return BasisLoop.tik(dt); } const f = 1 - exp(-dt * 7), [ox, oy] = vrij(); C.x += (C.dx - C.x) * f; C.z += (C.dz - C.z) * f; C.R += (C.dR - C.R) * f; C.ox += (ox - C.ox) * f; C.oy += (oy - C.oy) * f; const el = EL(); cam.position.set(C.x, sin(el) * C.R, C.z + cos(el) * C.R); cam.lookAt(C.x, .8, C.z); const c = $('bcv'); cam.setViewOffset(c.clientWidth, c.clientHeight, C.ox, C.oy, c.clientWidth, c.clientHeight);
}
function maat() { if (!ren || $('basis').hidden) return; const c = $('bcv'), w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); const was = cam.aspect; cam.aspect = w / h; cam.fov = BasisLoop.aan ? 56 : w < h ? 38 : 27; cam.near = BasisLoop.aan ? .15 : 1; cam.updateProjectionMatrix(); if ((was < 1) !== (cam.aspect < 1)) C.dR = C.R = min(ver(), C.dR); }
addEventListener('resize', maat);
let raakt = 0; function lus(n) {
  raf = requestAnimationFrame(lus); if (document.hidden || Plan.aan || Instel.open) { t0 = n; return; } if (n - raakt > 2500 && n - t0 < 30 && !BasisLoop.aan && !SignaalBasis.bezig) return; // niemand raakt iets aan: 30 beelden per tel is genoeg en spaart de accu
  const ruw = (n - t0) / 1000, dt = min(.05, ruw); t0 = n; lus.ft = (lus.ft || .016) * .97 + ruw * .03;
  if (n - (lus.kt || 0) > 2500) { lus.kt = n; if (lus.ft > .042 && (lus.kw ||= min(devicePixelRatio || 1, 2)) > .8) { lus.kw *= .82; ren.setPixelRatio(lus.kw); maat(); } } // te traag? dan iets minder scherp
  if (sleept && V.q) duw(dt); stand(dt); W.tik(n, dt, !!Instel.S.rust); SignaalBasis.tik(n, dt); window.Plekopen2?.basis.tik(n, dt); Werktafel.tik(n, dt); if (n - (lus.mt || 0) > 250) { lus.mt = n; merken(); midden(); } plaats(n, dt); ren.render(sc, cam);
}

// ---- bovenin: niveau, brandstof en je kist
function hud() {
  const q = Niveau.balk(), t = round(Smid.tank()), tv = Smid.ruimte(), z = Proef.aan, i = Object.keys(Smid.STOF).reduce((a, k) => a + (k === 'licht' ? 0 : Smid.heb(k)), 0);
  const s = `<button id="bniv" data-p="niveau" aria-label="${t_('bdNivA', {n: q.n, m: q.nodig - q.heb})}"><span class="nst"><b>${q.n}</b></span><i class="tb"><u style="width:${round(q.f * 100)}%"></u></i></button><button id="btank" data-k="tank" aria-label="${t_('brandstof')} ${t_('tankVan', {n: t, m: tv})}">${ic('brandstof')}<span>${z ? '∞' : t}<small>/${z ? '∞' : tv}</small></span></button><button id="bsilo" data-p="kist" aria-label="${t_('kiK')} ${i}">${ic('kist')}<span>${z ? '∞' : i}</span></button>`;
  if (hud.s !== s) { hud.s = s; $('bhud').innerHTML = s; } $('basis').classList.toggle('proef_', z);
}
// ---- knopjes boven de plekken: hooguit één per plek, en alleen als er echt iets te doen of te zien is
const M = {}; let mv = null;
function merkLijst() {
  const l = {}, les = Smid.s.les2 | 0; if (V.aan) return l; const pw = Werf.pw, ring = q => `<b style="--f:${round(Werf.deel(q) * 100)}%"></b>`;
  if (gekozen !== 'werkplaats') { if (pw) l.werkplaats = ['bezig', ring(pw) + ic('hamer'), t_('wfBezig')]; else if (Maken.keuzes().some(k => Maken.waarom(k) === '')) l.werkplaats = ['klaar', ic('hamer'), t_('wpMaak')]; }
  if (les < 2) return l; if (gekozen !== 'tafel') { const a = Werktafel.klaar(), o = Werktafel.loopt(); if (a.length) l.tafel = ['klaar', ic('monster'), t_('wtAf')]; else if (Werktafel.kandidaten().length) l.tafel = ['vrij', ic('monster'), t_('wpOnd')]; else if (o.length) l.tafel = ['bezig', `<b style="--f:${round(o[0].f() * 100)}%"></b>${ic('monster')}`, t_('wpOnd')]; }
  if (Smid.geb('telescoop') && window.Hemel?.kijkbeurt()) l.telescoop = ['klaar', ic('lens'), t_('heTel')]; { const k = Object.keys(Smid.BOUW).find(k => W.bouw[k]?.soort === 'kavel' && !Werf.waarom(k)); if (k) l[k] = ['bouw', ic('hamer'), bNaam(k)]; } for (const q of Werf.lijst()) l[q.k] = ['bezig', ring(q) + ic('hamer'), t_('wfBezig')]; return l;
}
// ook wie op een belletje begint, mag schuiven en zoomen: het beeld volgt je vinger, en pas als die stil bleef telt het als een tik
let merkVeeg = 0, mversie = 0; { const m = $('bmerk'); m.addEventListener('pointerdown', e => { if (!cam || BasisLoop.aan) return; merkVeeg = 0; vg.set(e.pointerId, hier(e)); sleept = null; if (vg.size > 1) { afst = 99; const [a, q] = [...vg.values()]; knijp = hypot(a[0] - q[0], a[1] - q[1]); } else afst = 0; try { e.target.closest('button')?.setPointerCapture(e.pointerId); } catch {} });
  m.addEventListener('pointermove', e => { if (vg.has(e.pointerId) && !BasisLoop.aan) { c.onpointermove(e); if (afst > 9) merkVeeg = 1; } }); addEventListener('pointerup', e => vg.delete(e.pointerId)); addEventListener('pointercancel', e => vg.delete(e.pointerId)); }
// wie naast zijn basis belandt, ziet alleen maanzand: dan komt er een knop terug
const mid = document.createElement('button'); mid.id = 'bmid'; mid.hidden = true; $('bmerk').before(mid); mid.onclick = () => { raakt = performance.now(); naarThuis(); };
function midden() { const w = $('bcv').clientWidth, h = $('bcv').clientHeight; let n = 0; const P_ = Object.keys(W.PLAATS).filter(k => W.bouw[k] && W.bouw[k].soort !== 'kavel').map(k => W.PLAATS[k]); for (const q of window.Plekopen2?.basis.l || []) P_.push([q.x, q.z]); /* ook wat je uit een zaal meebracht hoort bij je basis */ for (const q of P_) { const [x, y, z] = schermPunt(q[0], 1, q[1]); if (z < 1 && x > 10 && x < w - 10 && y > 60 && y < h - 60) n++; } const kan = !tab && !gekozen && !V.aan && !BasisLoop.aan && !SignaalBasis.bezig && (Smid.s.les2 | 0) > 2, s = !kan || n && isThuis() ? '' : n ? 'klein' : 'groot'; if (mid.s !== s) { mid.s = s; mid.hidden = !s; mid.className = s; mid.innerHTML = s === 'groot' ? ic('kaart') + t_('bdMid') : HUISJE; mid.setAttribute('aria-label', t_('bdMid')); lagen = null; } }
const HUISJE = '<svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><path d="M3.500 12L12 4.500l8.500 7.500M6 10.500V19.500h12v-9M10 19.500v-5h4v5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// nooit een knop vervangen terwijl er een vinger op ligt, anders gaat de tik verloren
let druk = 0; $('basis').addEventListener('pointerdown', () => { druk = 1; }, true); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { setTimeout(() => { druk = 0; }, 60); }, true);
function merken() {
  const af = Werf.gereed(); if (af) { const [s, k] = af.split(':'); if (k) zeg(s === 'pak' ? t_('wfPakAf', {n: t_('sch_' + k)}) : t_('mvAf', {n: Maken.naam(af)}), 'hamer', 4200); else gebouwd(af); Klank.klaar(); tril([20, 50, 40]); if (tab) teken(); if (gekozen) dok(); }
  const wil = merkLijst(); for (const k in M) if (!wil[k]) { M[k].e.remove(); delete M[k]; mversie++; }
  for (const k in wil) { const [s, h, l] = wil[k]; if (!M[k]) { const e = document.createElement('button'); e.dataset.k = k; $('bmerk').append(e); M[k] = {e, k, zicht: true, ox: 0, oy: 0}; e.innerHTML = '<span class="bol"></span>'; mversie++; } const m = M[k]; if (m.h !== s + h) { m.h = s + h; m.s = s; m.i = h; m.l = l; m.p = BasisMerk.RANG[s]; mversie++; m.e.className = s; m.e.firstChild.innerHTML = h; m.e.setAttribute('aria-label', l); } }
  $('bboek').classList.toggle('punt', !!Doelen.klaar().length); $('bbouw').classList.toggle('punt', !Werf.pw && Maken.keuzes().some(k => Maken.waarom(k) === ''));
  if (gekozen && W.PLAATS[gekozen] && !vg.size && !V.aan && !BasisLoop.aan && abs(C.R - C.dR) + abs(C.x - C.dx) + abs(C.z - C.dz) < .3 && gekozen !== 'tafel' && zicht(gekozen) < .92) naarGebouw(gekozen, C.dR); doel(); if (gekozen && !druk && !$('bdok').hidden && (merken.n = (merken.n || 0) + 1) % 4 === 0) dok(); if (!druk) hud(); lesTik(); feest();
}
// één doel met een plaatje, vlak boven de knoppen. Zo weet je altijd wat je nu kunt doen
// Staat er een gebouw open en is daar niets meer te doen, dan komt het volgende doel boven het vel te staan. Zo hoef je het vel niet eerst dicht te doen om te zien wat er nu kan
{ const c = document.createElement('style'); c.textContent = '#basis.elders.metdok:not(.metpan):not(.metsier):not(.metkaart):not(.metplan):not(.loop):not(:has(#bzeg:not([hidden]))) #bdoel:not([hidden]){display:flex!important;animation:bop .25s ease-out}@media(orientation:portrait){#basis.elders.metdok #bdoel{bottom:var(--db)}}'; document.head.append(c); }
let eld = 0; function elders(q) { const e = $('basis'), ja = !!q && !!gekozen && !tab && (Smid.s.les2 | 0) > 2 && q.bij !== gekozen && !['werkplaats', 'tafel'].includes(gekozen); eld = ja ? eld || performance.now() : 0; const aan = ja && performance.now() - eld > 900; if (aan) e.style.setProperty('--db', $('bdok').offsetHeight + 12 + 'px'); if (e.classList.contains('elders') !== aan) { e.classList.toggle('elders', aan); lagen = null; } }
function doel() {
  const e = $('bdoel'), S = Smid.s; $('basis').classList.toggle('sgeerst', !!S.op1 && !(S.vl > 1)); if (druk || SignaalBasis.bezig) return; const q = SignaalBasis.doel(); elders(q); if (!q) { e.hidden = true; e.h = ''; return; }
  const h = q.s + q.k + q.t; if (e.h !== h) { e.h = h; e.innerHTML = (q.s === 'ic' ? ic(q.k) : q.s === 'g' ? foto('g', q.k, 1) : Plan.globe(q.p)) + '<span></span>'; e.lastChild.textContent = q.t; lagen = null; } e.doe = q.doe; if (e.hidden) { e.hidden = false; lagen = null; }
}
$('bdoel').onclick = () => { Klank.stap?.(.4); $('bdoel').doe?.(); };
function schermPunt(x, y, z, uit = []) { const c = $('bcv'); mv ??= new b.T.Vector3; mv.set(x, y, z).project(cam); uit[0] = (mv.x * .5 + .5) * c.clientWidth; uit[1] = (-mv.y * .5 + .5) * c.clientHeight; uit[2] = mv.z; return uit; }
// het stuk beeld waar symbolen mogen staan: niet over tellers, knoppen, berichten of een open vel
let lagen = null; function vrijStuk(n) {
  if (lagen && n - lagen.t < 300) return lagen; const w = $('bcv').clientWidth, h = $('bcv').clientHeight, r = recht(), H = [], doos = (e, ox = 0, oy = 0) => { if (e && !e.hidden && e.offsetWidth) H.push([ox + e.offsetLeft - 3, oy + e.offsetTop - 3, ox + e.offsetLeft + e.offsetWidth + 3, oy + e.offsetTop + e.offsetHeight + 6]); }, hud_ = $('bhud'), bar = $('bbar'), hoek = $('bhoek'), vel = tab ? $('bpan') : gekozen ? $('bdok') : V.aan ? $('bsier') : null;
  for (const q of [hud_, hoek, bar]) for (const e of q.children) doos(e, q.offsetLeft, q.offsetTop); if (!r) doos($('bdoel')); doos(vel); const vast = H.length; if (!mid.hidden) { const s = mid.s === 'groot' ? mid.offsetWidth / 2 : 0; doos(mid, -s); } const z = $('bzeg'); if (!z.hidden && !tab) doos(z, z.offsetLeft > w * .4 ? -z.offsetWidth / 2 : 0); /* liggend staat het bericht links, anders in het midden (opening.css) */
  return lagen = {t: n, hinder: H, vast, x0: 0, x1: !r && vel ? vel.offsetLeft : w, y0: r ? hud_.offsetTop + hud_.offsetHeight : 0, y1: r ? vel ? vel.offsetTop : $('bdoel').offsetWidth ? $('bdoel').offsetTop - 4 : bar.offsetWidth ? bar.offsetTop : h : h};
}
const mp = [0, 0, 0]; function merkPunt(k, m) { const g = W.bouw[k]?.soort, q = W.PLAATS[k]; return schermPunt(q[0], g === 'kavel' ? 1.2 : q[3] * .9 + .1, q[1], mp); }
function plaats(n, dt = .016) { if (BasisLoop.aan) BasisMerk.weg(M); else BasisMerk.leg(M, mversie, merkPunt, vrijStuk(n), $('bcv').clientHeight / (2 * C.R * tan(cam.fov * PI / 360)), dt, !tab && !gekozen && !V.aan); vinger(n); }
// iets vliegt naar de balk bovenin. van = [x, y] in het beeld of een element
const plek = e => { const r = Scherm.vak(e), o = Scherm.vak($('basis')); return [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top]; };
function vlieg(van, k, n, naar = $('bsilo'), wacht = 0) { if (!naar || $('basis').hidden) return; const [x, y] = Array.isArray(van) ? van : plek(van), [x2, y2] = plek(naar); for (let i = 0; i < min(4, n); i++) { const e = document.createElement('div'); e.className = 'vl'; e.innerHTML = ic(k); $('bvl').append(e); const zx = (random() - .5) * 50; e.animate([{transform: `translate(${x}px,${y}px) scale(.6)`, opacity: 0}, {transform: `translate(${x + zx}px,${y - 34 - random() * 18}px) scale(1.25)`, opacity: 1, offset: .3}, {transform: `translate(${x2}px,${y2}px) scale(.55)`, opacity: 1}], {duration: 640 + i * 60, delay: wacht + i * 50, easing: 'cubic-bezier(.4,0,.5,1)', fill: 'both'}).onfinish = () => { e.remove(); if (!i) naar.animate([{transform: 'scale(1)'}, {transform: 'scale(1.14)'}, {transform: 'scale(1)'}], 220); }; } }
const erv = (van, n) => { if (n > 0) vlieg(van, 'ster', 1 + (n > 8) + (n > 30), $('bniv'), 120); };
function plus([x, y], tx) { const e = document.createElement('div'); e.className = 'plus'; e.textContent = tx; $('bvl').append(e); e.animate([{transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(.7)`, opacity: 0}, {transform: `translate(${x}px,${y - 26}px) translate(-50%,-50%) scale(1.1)`, opacity: 1, offset: .25}, {transform: `translate(${x}px,${y - 62}px) translate(-50%,-50%)`, opacity: 0}], {duration: 950, easing: 'ease-out', fill: 'both'}).onfinish = () => e.remove(); }
// korte berichten staan altijd op dezelfde vrije plek, net boven de knoppen
function zegPlek() { const e = $('bzeg'); e.classList.toggle('in', !!tab); if (tab) $('bkopw').after(e); else if (e.parentElement !== $('basis')) $('basis').insertBefore(e, $('bstok')); const d = gekozen ? $('bdok') : V.aan ? $('bsier') : null; e.style.bottom = d && !tab ? d.offsetHeight + 12 + 'px' : ''; }
let mt = 0, laatste = null;
function zeg(t, plaatje = '', ms = 3600) { if (typeof plaatje === 'number') { ms = plaatje; plaatje = ''; } laatste = [t, plaatje, ms]; if (!$('bkaart').hidden) { naKaart = laatste; return; } const e = $('bzeg'); e.innerHTML = plaatje ? ic(plaatje) : ''; e.append(t); e.hidden = false; zegPlek(); lagen = null; clearTimeout(mt); mt = setTimeout(() => { e.hidden = true; lagen = null; }, ms); }

// ---- één plek kiezen
function kies(k) {
  if (!k) { if (gekozen && cam && !BasisLoop.aan) naarThuis(); gekozen = ''; Werktafel.leeg(); $('bdok').hidden = true; $('basis').classList.remove('metdok'); if (!$('bzeg').hidden) zegPlek(); return; } if (k === 'haven' || k === 'schip' || k === 'gastank') k = 'tank'; if (V.aan) sier(false);
  if (k === 'robot') return robotKaart(); if (k === 'museum') return paneel('verz'); if (!DOK[k]) return;
  const wissel = gekozen && gekozen !== k; paneel(''); gekozen = k; $('bdok').h = ''; dok(); $('bdok').scrollTop = 0; naarGebouw(k); if (!wissel) Klank.stap?.(.5); if (k === 'werkplaats' && !(Smid.s.les2 | 0)) { Smid.s.les2 = 1; Smid.bewaar(); }
}
const punt = k => { const q = W.PLAATS[k]; return schermPunt(q[0], 2, q[1]); };
// ---- het vel onderin (plat: rechts): één plek tegelijk
// Alleen aanpassen wat anders is. Een knop die je net indrukt of een zaadje dat je sleept, blijft zo hetzelfde element.
function ververs(e, h) { const s = document.createElement('template'); s.innerHTML = h; gelijk(e, s.content); }
function gelijk(a, b) {
  const x = [...a.childNodes], y = [...b.childNodes];
  y.forEach((n, i) => {
    const o = x[i]; if (!o) return a.append(n); if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) return o.replaceWith(n);
    if (n.nodeType !== 1) { if (o.data !== n.data) o.data = n.data; return; }
    for (const q of [...o.attributes]) if (!n.hasAttribute(q.name)) o.removeAttribute(q.name); for (const q of n.attributes) if (o.getAttribute(q.name) !== q.value) o.setAttribute(q.name, q.value); gelijk(o, n);
  });
  for (const o of x.slice(y.length)) o.remove();
}
function dok() {
  const k = gekozen, e = $('bdok'); if (!k) return; const h = DOK[k]();
  if (e.h !== h) { const oud = e.k === k; e.h = h; if (oud) ververs(e, h); else e.innerHTML = h; e.k = k; } e.hidden = false; $('basis').classList.add('metdok'); if (!$('bzeg').hidden) zegPlek();
}
const naarReis = w => { paneel('pad'); Plan.kies(w); };
$('bdok').onclick = e => {
  const el = e.target.closest('button'), q = el?.dataset; if (!q) return; if (q.dicht) return kies(''); if (q.ga) return kies(q.ga); if (q.tab) return paneel(q.tab); if (q.reis) return naarReis(q.reis); if (q.maak) return maak(q.maak, el);
  if (q.anders) { if (Maken.anders(q.anders)) Klank.stap?.(.4); return dok(); } if (q.tanken) { const n = Smid.tanken(+q.tanken); if (n) { vlieg(el, 'ijs', 3, $('btank')); Klank.water?.(); } merken(); return dok(); }
  if (q.heel) { if (Uitrusting.herstel()) Klank.bouw(); return dok(); } if (q.set) { Uitrusting.draag(q.set); Klank.bouw(); return dok(); } if (q.kijk) return void window.HemelScherm?.telescoop(); if (Werktafel.klik(q)) { if (gekozen === 'tafel') { dok(); naarGebouw('tafel'); } merken(); }
};
// iets maken: het materiaal vliegt uit je kist, en je team begint meteen
function maak(id, el) { const K = Maken.kosten(id); if (!Maken.start(id)) return; for (const k in K) vlieg($('bsilo'), k, min(3, K[k]), el || $('bpad')); const s = Smid.s; if ((s.les2 | 0) === 1) { s.les2 = 2; Smid.bewaar(); } if (Maken.soort(id) === 'geb') return bouwAan(Maken.van(id)); Klank.bouw(); tril(20); W.juich(); merken(); dok(); }
function bouwAan(k) { Klank.bouw(); tril(20); kies(''); paneel(''); if (sc) { W.opbouw(); BasisLoop.blokken(); } naarGebouw(k); const q = Werf.bezig(k); if (q) zeg(t_('wfStart', {n: bNaam(k), t: tijd(Werf.rest(q))}), 'hamer', 3600); merken(); }
function koopTerrein(k) { if (!Mooi.koopTerrein(k)) return; Klank.bouw(); tril([20, 50, 40]); kies(''); paneel(''); if (sc) { W.opbouw(); W.perken(); } const v = Mooi.TERREIN[k].v; kijk((v[0] + v[1]) / 2, (v[2] + v[3]) / 2, 40); W.wolk?.((v[0] + v[1]) / 2, (v[2] + v[3]) / 2, 2.5); merken(); }
$('bmerk').onclick = e => { const el = e.target.closest('button'), k = el?.dataset.k; if (!k || merkVeeg) return; raakt = performance.now(); if (el.dataset.weg) { const q = W.PLAATS[k]; return kijk(q[0], q[1] - 1.2); } kies(k); };

// ---- kaarten midden in beeld: niveau omhoog, robot, bezoek, een ansicht
// een bericht nooit achter een kaart: het wacht tot de kaart weg is
let naKaart = null; function kaart(h, doe) { const e = $('bkaart'); if (!$('bzeg').hidden) { naKaart ??= laatste; clearTimeout(mt); $('bzeg').hidden = true; } e.innerHTML = `<div class="kaart_">${h}</div>`; e.hidden = false; e.doe = doe; $('basis').classList.add('metkaart'); }
const kaartDicht = () => { const w = naKaart; naKaart = null; if (w) setTimeout(() => { if ($('basis').hidden || !$('bzeg').hidden) return; zeg(...w); }, 350); $('bkaart').hidden = true; $('bkaart').doe = null; $('basis').classList.remove('metkaart'); };
$('bkaart').onclick = e => { const q = e.target.closest('button'); if (e.target === $('bkaart') && $('bkaart').doe?.sluit) return kaartDicht(); if (q) $('bkaart').doe?.(q.dataset, q); };
// niveau omhoog en andere mijlpalen: één tegelijk, en alleen als je niets anders open hebt
function feest() {
  if (!sc || !$('bkaart').hidden || tab || gekozen || V.aan || BasisLoop.aan || Plan.aan || !$('laad').hidden || vertrek || SignaalBasis.bezig || SignaalBasis.komt() || window.Plekopen2?.basis.komt()) return; const n = Niveau.volgende(); if (!n && Smid.s.op1 && !Smid.s.robotn && Niveau.nu() > 1 && Smid.s.vl > 2) return robotNaam();
  if (!n) return void window.HemelScherm?.feest(); Klank.klaar('niveau'); tril([20, 50, 40, 50, 80]); W.juich(); const rij = [...Smid.s.nvq], top = rij.at(-1), l = rij.flatMap(Niveau.geeft).filter(q => !q[1].startsWith('x_post')).sort((a, c) => 'grtxm'.indexOf(a[0]) - 'grtxm'.indexOf(c[0])), rob = l.some(q => q[1] === 'x_robot'); kaart(`<div class="nst groot"><b>${top}</b></div><h2>${t_('nivK', {n: top})}</h2>${l.length ? `<p>${t_('nivNieuw')}</p><div class="nds">${l.map(P.ding).join('')}</div>` : ''}<button class="vol breed" data-ok="1">${t_('nivVer')}</button>`, () => { rij.forEach(() => Niveau.gezien()); kaartDicht(); W.opbouw(); W.perken(); if (rob && !Smid.s.op1) robotNaam(); merken(); });
}
const NAMEN = ['Pip', 'Moes', 'Bolt', 'Keet', 'Stip'], esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), rk = [0xf5bf4d, 0xe8693f, 0x4fb8b0, 0x9a78e0, 0xe889a8].map(c => '#' + c.toString(16));
function robotNaam() { kaart(`${ic('robot', 'groot')}<h2>${t_('rbVraag')}</h2><input id="rbn" maxlength="12" autocomplete="off" aria-label="${t_('rbVraag')}" value="${esc(Smid.s.robotn || '')}"><div class="tw_">${NAMEN.map(n => `<button class="leeg" data-n="${n}">${n}</button>`).join('')}</div><div class="kl_" role="group" aria-label="${t_('rbKleur')}">${rk.map((c, i) => `<button data-c="${i}" style="--k:${c}" aria-label="${t_('rbKleur')} ${i + 1}" aria-pressed="${i === (+Smid.s.robotk || 0)}"></button>`).join('')}</div><button class="vol breed" data-ok="1">${t_('rbKies')}</button>`, (d, el) => { if (d.n) { $('rbn').value = d.n; return; } if (d.c) { Smid.s.robotk = +d.c; for (const q of el.parentElement.children) q.setAttribute('aria-pressed', q === el); W.robotModel(); return; } Smid.s.robotn = $('rbn').value.trim().slice(0, 12) || NAMEN[0]; Smid.bewaar(); kaartDicht(); W.robotModel(); if (W.robot) W.robot.w.zwaai = 2; Klank.binnen(2); zeg(t_('rbHoi', {n: Smid.s.robotn}), 'robot'); }); }
function robotKaart() { const n = Smid.s.robotn || NAMEN[0]; if (Niveau.nu() < 2) return; if (W.robot) W.robot.w.zwaai = 1.2; Klank.binnen(1); tril(12); kaart(`${ic('robot', 'groot')}<h2>${esc(n)}</h2><div class="tw_"><button class="leeg" data-naam="1">${t_('rbNaam')}</button><button class="leeg" data-loop="1">${t_('rondlopen')}</button><button class="vol" data-ok="1">${t_('dicht')}</button></div>`, d => { kaartDicht(); if (d.naam) robotNaam(); if (d.loop) loop(true); }); $('bkaart').doe.sluit = 1; }

// ---- versieren: kies iets, sleep het naar zijn plek, draai en kleur het
const V = {aan: false, soort: 'groen', q: null, oud: null}; let sleept = null;
function sier(aan) { if (!sc && aan) return; if (V.q) neerleggen(false); V.aan = aan; $('bsier').hidden = !aan; $('basis').classList.toggle('metsier', aan); if (aan) { kies(''); paneel(''); V.soort = Mooi.SOORT.find(s => Object.values(Mooi.L).some(q => q.s === s && Niveau.vrij(q))) || 'groen'; sierTeken(); kijk(C.dx, C.dz, min(C.dR, recht() ? 46 : 42)); } merken(); }
function sierTeken() {
  const e = $('bsier'); if (V.q) { const q = V.q, ok = Mooi.past(q.k, q.x, q.z, V.oud), kan = V.oud || Mooi.kanKopen(q.k); e.innerHTML = `<p class="hoe">${ok ? t_('siHoe') : t_('siPast')}</p><div class="sk">${Mooi.L[q.k] ? `<div class="kl_">${Mooi.KLEUR.map((c, i) => `<button data-c="${i}" style="--k:#${(c || MooiModel.KL[q.k]).toString(16).padStart(6, '0')}" aria-label="${t_('siKl')} ${i + 1}" aria-pressed="${i === q.c}"></button>`).join('')}</div>` : ''}</div><div class="sb"><button class="leeg" data-s="stop">${t_(V.oud ? 'siBerg' : 'siStop')}</button><button class="leeg" data-s="draai">${t_('siDraai')}</button><button class="vol" data-s="zet" ${ok && kan ? '' : 'disabled'}>${t_('siZet')}</button></div>`; return; }
  const l = Object.entries(Mooi.L).filter(([k, q]) => q.s === V.soort && (!q.beeld || Hemel.heeft(k))).sort((a, c) => (a[1].lv > Niveau.nu()) - (c[1].lv > Niveau.nu()) || a[1].lv - c[1].lv); const sl = e.querySelector('.sl')?.scrollLeft || 0, sb = e.querySelector('.st_')?.scrollLeft ?? V.sb ?? 0, zelfde = e.soort === V.soort; e.soort = V.soort;
  e.innerHTML = `<div class="st_">${Mooi.SOORT.map(s => `<button data-soort="${s}" aria-pressed="${s === V.soort}">${t_('s_' + s)}</button>`).join('')}</div><div class="sl">${l.map(([k, q]) => { const v = Niveau.vrij(q), bg = Mooi.berging()[k] || 0; if (q.kijk) return `<button data-m="${k}" ${bg ? '' : 'disabled'} class="${bg || Mooi.heeft(k) ? '' : 'dicht_'}">${foto('m', k)}<strong>${t_('m_' + k)}</strong><small>${bg ? t_('siBez', {n: bg}) : Mooi.heeft(k) ? t_('heStaat') : HemelScherm.hint(k)}</small></button>`; return `<button data-m="${k}" ${v ? '' : 'disabled'} class="${v ? '' : 'dicht_'}">${foto('m', k)}<strong>${t_('m_' + k)}</strong>${v ? bg ? `<small>${t_('siBez', {n: bg})}</small>` : '' : `<small>${t_('vanafNiv', {n: q.lv})}</small>`}</button>`; }).join('')}</div><button class="vol breed" data-s="klaar">${t_('bdKlaar')}</button>`; if (zelfde) e.querySelector('.sl').scrollLeft = sl;
  // de rij met soorten blijft staan waar je hem had; alleen als je keuze half buiten beeld valt, schuift hij een stukje mee
  const rij = e.querySelector('.st_'), nu = rij.querySelector('[aria-pressed=true]'); rij.scrollLeft = sb; if (nu) { const a = nu.offsetLeft - rij.offsetLeft - 16, b = a + nu.offsetWidth + 32 - rij.clientWidth; if (rij.scrollLeft > a) rij.scrollLeft = a; else if (rij.scrollLeft < b) rij.scrollLeft = b; } V.sb = rij.scrollLeft;
}
// een plek waar je hem echt ziet: niet achter een gebouw, niet op een looppad en niet waar net iemand loopt
const vrijZicht = (x, z) => !Object.values(W.PLAATS).some(q => abs(q[0] - x) < q[2] + .8 && z < q[1] + q[2] + .6 && z > q[1] - q[2] - q[3] * 1.35) && !Plattegrond.opPad(x, z, .6) && !W.poppen.some(p => hypot(p.x - x, p.z - z) < 1.2);
// sleep je tegen de rand van het vrije stuk, dan schuift het beeld mee. Zo komt wat je bouwt nooit onder het paneel
let sp = null; function zetSchim(p) { const g = W.grondPunt(...nd(p)); if (!g) return; const x = round((g[0] + sleept[0]) * 2) / 2, z = round((g[1] + sleept[1]) * 2) / 2; if (x === V.q.x && z === V.q.z) return; V.q.x = x; V.q.z = z; const ok = Mooi.past(V.q.k, x, z, V.oud); W.schimNaar(x, z, ok); if (ok !== V.ok) { V.ok = ok; sierTeken(); } }
function duw(dt) { if (!sp) return; const L = vrijStuk(performance.now()), B = 46, d = (v, a, b) => v < a + B ? (v - a - B) / B : v > b - B ? (v - b + B) / B : 0, k = v => max(-1.6, min(1.6, v)), dx = k(d(sp[0], L.x0, L.x1)), dz = k(d(sp[1], L.y0, L.y1)); if (!dx && !dz) return; const v = C.R * .34 * dt; kijk(C.dx + dx * v, C.dz + dz * v); zetSchim(sp); }
function pakVast(k, oud) { if (oud) { V.oud = oud; V.q = {...oud}; W.versier(oud); } else { if (!Mooi.kanKopen(k)) return zeg(t_(Mooi.staat().length >= Mooi.MAX ? 'siMax' : 'bwMis')); const [x, z] = (V.l && Mooi.L[k].s === 'pad' && [[V.l[0] + V.l[2], V.l[1] + V.l[3]]].find(q => Mooi.past(k, ...q))) || Mooi.plek(k, C.dx, C.dz + 1, vrijZicht) || Mooi.plek(k, C.dx, C.dz, (x, z) => !Plattegrond.opPad(x, z, .3)) || Mooi.plek(k, C.dx, C.dz) || [C.dx, C.dz]; kijk(x, z); V.oud = null; V.q = {k, x, z, d: 0, c: V.c?.[0] === k ? V.c[1] : 0}; } W.schim(V.q); W.schimNaar(V.q.x, V.q.z, Mooi.past(V.q.k, V.q.x, V.q.z, V.oud)); sierTeken(); Klank.stap?.(.4); }
function neerleggen(ja) { const q = V.q, o = V.oud; if (!q) return; if (ja) { if (!Mooi.past(q.k, q.x, q.z, o)) return; if (o) Object.assign(o, {x: q.x, z: q.z, d: q.d, c: q.c}); else if (!Mooi.zet(q.k, q.x, q.z, q.d, q.c)) return; Smid.bewaar(); Klank.bouw(); tril(20); W.wolk(q.x, q.z, .5); } V.q = V.oud = null; W.schim(null); if (ja && !o && Mooi.L[q.k].s === 'pad') { const p = V.l; V.l = [q.x, q.z, p && hypot(p[0] - q.x, p[1] - q.z) < 1.6 ? q.x - p[0] : 1, p && hypot(p[0] - q.x, p[1] - q.z) < 1.6 ? q.z - p[1] : 0]; V.c = [q.k, q.c]; hud(); if (Mooi.kanKopen(q.k)) return pakVast(q.k); } if (V.aan) sierTeken(); hud(); }
$('bsier').onclick = e => { const el = e.target.closest('button'), q = el?.dataset; if (!q) return; if (q.soort) { V.soort = q.soort; return sierTeken(); } if (q.m) { V.l = null; return pakVast(q.m); } if (q.c) { V.q.c = +q.c; W.schim(V.q); W.schimNaar(V.q.x, V.q.z, Mooi.past(V.q.k, V.q.x, V.q.z, V.oud)); return sierTeken(); } if (q.s === 'klaar') return sier(false); if (q.s === 'draai') { V.q.d = (V.q.d + 1) % 8; W.schimNaar(V.q.x, V.q.z, Mooi.past(V.q.k, V.q.x, V.q.z, V.oud), V.q.d); Klank.stap?.(.3); return; } if (q.s === 'zet') return neerleggen(true); if (q.s === 'stop') { if (V.oud) Mooi.berg(V.oud); V.l = null; neerleggen(false); } };

// ---- panelen: lijsten die echt een eigen vel nodig hebben
function paneel(k) {
  P.st.zeker = 0; P.st.meld2 = ''; Plan.dicht(); if (k === 'pad') { paneel(''); kies(''); sier(false); Plan.open(App, b, ACTIES); return; } if (['schip', 'bouw', 'lab'].includes(k)) return kies('werkplaats'); if (k && V.aan) sier(false); tab = k; $('bpan').hidden = !tab; $('basis').classList.toggle('metpan', !!tab); lagen = null; if (!$('bzeg').hidden) zegPlek(); if (!tab) return; kies(''); teken(); $('binh').scrollTop = 0;
}
function teken() { if (!tab) return; const punt = {taak: Doelen.klaar().length}; $('bkop').innerHTML = ['hemel', 'boek'].includes(tab) ? HemelScherm.kopT(tab) : BOEK.includes(tab) ? BOEK.map(q => `<button data-tab="${q}" aria-pressed="${q === tab}" class="${punt[q] ? 'punt' : ''}">${t_({verz: 'vondsten', dier: 'dbTab', taak: 'doelen'}[q])}</button>`).join('') : `<h2>${P.titel(tab)}</h2>`; P.st.b = b; P.st.App = App; $('binh').innerHTML = tekst[tab](); hud(); }
// waarheen: het planscherm is van plan.js
const ACTIES = {pak: () => kies('werkplaats'), ga: p => ga(p), gas: g => gaGas(g)};
function eind() { Smid.s.eind = 1; Smid.bewaar(); const e = $('beind'), S = Smid.s; e.innerHTML = `<div><h2>${t_('eindK')}</h2><p>${t_('eindT')}</p><dl>${[[S.vl || 0, 'eindL'], [S.dn || 0, 'eindD'], [S.kernen || 0, 'eindC'], [Object.keys(S.min || {}).length, 'eindM']].map(([n, k]) => `<div><dt>${n}</dt><dd>${t_(k)}</dd></div>`).join('')}</dl><p>${t_('zwaarT')}</p><div class="kn_"><button class="vol" data-e="z">${t_('eindZ')}</button><button class="leeg" data-e="v">${t_('eindV')}</button></div></div>`; e.hidden = false; Klank.klaar('niveau'); }
$('beind').onclick = e => { const k = e.target.closest('button')?.dataset.e; if (!k) return; if (k === 'z') Doelen.zetZwaar(true); $('beind').hidden = true; teken(); };
$('binh').onclick = e => {
  const el = e.target.closest('button'), q = el?.dataset, st = P.st; if (!q) return; const feest_ = () => { Klank.klaar(); tril([20, 50, 40]); };
  if (q.wk) { const l = Smid.bekend(); st.wk = q.wk === 'terug' ? null : l[+q.wk]; teken(); $('binh').scrollTop = 0; return; }
  if (q.sk) { st.sk = st.sk === q.sk ? '' : q.sk; return teken(); } if (q.terrein) return koopTerrein(q.terrein); if (q.mz) { st.kz = st.kz === q.mz ? '' : q.mz; teken(); $('binh').scrollTop = 0; return; }
  if (q.mp) { if (Doelen.pak(q.mp)) feest_(); teken(); merken(); if (Doelen.uit() && !Smid.s.eind) eind(); return; } if (q.zwaar) { Doelen.zetZwaar(!Doelen.zwaar()); Klank.bouw(); return teken(); }
  if (q.code) { const c = Doelen.code(), k = () => { st.meld2 = t_('meeneemOk'); teken(); }; navigator.clipboard?.writeText(c).then(k, () => { $('codeveld').value = c; $('codeveld').select(); }) ?? ($('codeveld').value = c); return; }
  if (q.laad) { const c = $('codeveld').value; if (!st.zeker) { st.zeker = 1; st.meld2 = ''; teken(); $('codeveld').value = c; return; } st.zeker = 0; if (Doelen.leesCode(c)) return location.reload(); st.meld2 = t_('meeneemF'); return teken(); }
  if (q.ga) { const o = App.obj[q.ga], p = Smid.bekend().find(x => o ? x.o === o : x.bron === q.ga); return p ? ga(p) : paneel('pad'); } if (q.plan) return naarReis(q.plan); if (q.naark) return kies(q.naark); if (q.tab) paneel(q.tab);
};
$('bkop').onclick = e => { const k = e.target.closest('button')?.dataset.tab; if (k) { P.st.wk = null; paneel(k); } };
$('bhud').onclick = e => { const q = e.target.closest('button')?.dataset; if (!q) return; if (q.k) return kies(gekozen === q.k ? '' : q.k); if (q.p) paneel(tab === q.p ? '' : q.p); };
$('bhemel').onclick = () => paneel(tab === 'hemel' ? '' : 'hemel'); $('binh').addEventListener('click', e => HemelScherm.klik(e)); $('binstel').onclick = () => Instel.toon(false); $('bterug').onclick = () => weg(); $('bpdicht').onclick = () => paneel(''); $('bbouw').onclick = () => kies(gekozen === 'werkplaats' ? '' : 'werkplaats'); $('bsierk').onclick = () => sier(!V.aan); $('bboek').onclick = () => { P.st.wk = null; paneel(Doelen.klaar().length ? 'taak' : 'verz'); };
$('bpad').onclick = () => { if (Smid.s.op1 && Smid.s.vl === 1) { const p = Signaal.plekVan('Mars'); if (p && Smid.haalt(p)) { if ((Smid.s.les2 | 0) < 2) Smid.s.les2 = 2; if (!Uitrusting.kanErbij('fles', p)) Uitrusting.erbij('fles', p); Smid.bewaar(); Tocht.kies('ontdek'); return ga(p); } } if (!(Smid.s.vl > 0)) { Smid.s.les2 = max(2, Smid.s.les2 | 0); Smid.bewaar(); return ga(App.maan()); } paneel('pad'); };

// ---- de eerste keer: een vinger die voordoet wat je kunt, zonder tekst. les2: 0 werkplaats openen, 1 iets maken, 2 op reis, 9 klaar
function lesTik() { const S = Smid.s, l = S.les2 | 0; if (l >= 9 || !sc || !$('laad').hidden || SignaalBasis.bezig) return; if (l < 2 && Werf.pw) { S.les2 = 2; Smid.bewaar(); } else if (l === 2 && S.vl > (S.op1 ? 1 : 0)) { S.les2 = 9; Smid.bewaar(); } }
function vinger(n) {
  const e = $('bvinger'), l = Smid.s.les2 | 0; if (l >= 9 || SignaalBasis.bezig || !$('bkaart').hidden || tab || V.aan || BasisLoop.aan || Plan.aan || n - raakt < 900 && l < 2) { if (!e.hidden) e.hidden = true; return; } let p = null; const d = $('bdok'), zie = q => q && q.style.visibility !== 'hidden' ? plek(q) : null;
  if (l === 0) p = gekozen ? null : zie(M.werkplaats?.e) || punt('werkplaats'); else if (l === 1) p = gekozen === 'werkplaats' ? zie(d.querySelector('[data-maak]')) : gekozen ? null : zie(M.werkplaats?.e) || plek($('bpad')); else p = gekozen ? zie(d.querySelector('[data-dicht]')) : plek($('bpad'));
  // ligt er een bericht in de weg, dan wacht het handje tot je het gelezen hebt
  if ($('bzeg').hidden) e.wacht = 0; else if (e.wacht) p = null; if (p && !$('bzeg').hidden) { const z = Scherm.vak($('bzeg')), o = Scherm.vak($('basis')), x = p[0] + o.left - 22, y = p[1] + o.top - 4; if (x < z.right + 6 && x + 64 > z.left - 6 && y < z.bottom + 6 && y + 72 > z.top - 6) { p = null; e.wacht = 1; } }
  e.hidden = !p; if (p) e.style.transform = `translate(${p[0]}px,${p[1]}px) scale(${1 - .14 * abs(sin(n / 260))})`; e.style.opacity = 1;
}

// ---- openen en sluiten
async function open(app, t) {
  App = app; if (Proef.aan) Smid.bewaar(); /* testaccount: alles op zijn hoogst */ Klank.basis(1); Scherm.recht(true); $('basis').hidden = false; const nieuw = Productie.begin(); kies(''); kaartDicht(); vertrek = 0; P.st.wk = null; $('bpad').innerHTML = ic('raket') + `<span>${t_('bdPad')}</span>`; $('bboek').innerHTML = ic('boek') + `<span>${t_('bdBoek')}</span>`; $('bbouw').innerHTML = ic('hamer') + `<span>${t_('g_werkplaats')}</span>`; $('bsierk').innerHTML = ic('palet') + `<span>${t_('bdSier')}</span>`; $('bterug').setAttribute('aria-label', t_('bdHemel')); $('binstel').setAttribute('aria-label', t_('inKop')); $('bhemel').setAttribute('aria-label', t_('heKnop')); loop(false); hud(); paneel(t || ''); const naPlan = t === 'pad';
  const eerst = !sc, ik_ = eerst ? await Laden.open(t_('basisN'), 'plan/basis.webp') : 0;
  try {
    if (eerst) await Laden.stap(.1, 'ld_motor'); b ??= await Reis.doos(); Laden.volg(b.T); if ($('basis').hidden) return; if (eerst) await Laden.stap(.35, 'ld_basis');
    if (!ren) { ren = new b.T.WebGLRenderer({canvas: $('bcv'), antialias: true, powerPreference: 'high-performance'}); ren.setPixelRatio(min(devicePixelRatio || 1, 2)); ren.shadowMap.enabled = true; ren.shadowMap.type = b.T.PCFSoftShadowMap; ren.shadowMap.autoUpdate = false; ren.toneMapping = b.T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.12; ({sc, cam} = W.begin(b, ren)); }
    W.opbouw(); W.perken(); SignaalBasis.zet(b, W); window.Plekopen2?.basis.zet(b, W); Werktafel.zet(b, W); maat(); const les = (Smid.s.les2 | 0) < 2; Object.assign(C, {x: 0, z: 2, dx: THUIS()[0], dz: THUIS()[1], R: ver() * 1.1, dR: ver(), ox: 0, oy: 0}); if (les) Object.assign(C, {dx: 0, dz: 1.5, dR: recht() ? 34 : 32}); draai();
    if (eerst) { cancelAnimationFrame(raf); stand(1); await Laden.stap(.7, 'ld_licht'); await Laden.verf(ren, sc, cam); await Laden.plaatjes(); if ($('basis').hidden) return Laden.klaar(ik_); draai(); Laden.klaar(ik_); } merken();
    if (tab) teken(); if (naPlan) Plan.open(App, b, ACTIES); else buitIn(900); if (nieuw) Smid.bewaar(); Plattegrond.nieuws(); omgezet(); window.HemelScherm?.basisOpen(); if (Smid.s.vtr) { delete Smid.s.vtr; Smid.bewaar(); zeg(t_('vluchtTerug'), 'brandstof', 6500); }
  } catch (e) { console.warn('basis', e); Laden.stop(); $('bcv').style.display = 'none'; }
}
// een oud spel: wat verdween, is materiaal geworden. Dat zeggen we één keer, met wat je ervoor kreeg
function omgezet() { const u = Smid.s.k2m; if (!u) return; if (Proef.aan) return; const l = Object.keys(u).filter(k => u[k] > 0); if (!l.length) { delete Smid.s.k2m; return Smid.bewaar(); } kaart(BasisDok.k2(Object.fromEntries(l.map(k => [k, u[k]]))), () => { delete Smid.s.k2m; Smid.bewaar(); kaartDicht(); for (const [i, k] of l.entries()) vlieg([$('bcv').clientWidth / 2, $('bcv').clientHeight / 2], k, 2, $('bsilo'), i * 110); }); }
// de opening nog eens bekijken: de basis wacht eronder, je opslag blijft zoals hij is
function opening() { paneel(''); kies(''); cancelAnimationFrame(raf); App.opening(() => { if ($('basis').hidden || !sc) return; Scherm.recht(true); maat(); draai(); }); }
const weg = f => { loop(false); paneel(''); kies(''); App.terug(f); }, draai = () => { cancelAnimationFrame(raf); t0 = performance.now(); raakt = t0; raf = requestAnimationFrame(lus); }, herstel = () => { if (sc) { W.opbouw(); W.perken(); W.schaduwAan(); maat(); } };
function dicht() { Klank.basis(0); Laden.stop(); Instel.dicht(); kaartDicht(); if (V.aan) sier(false); if (SignaalBasis.bezig) SignaalBasis.klaar(); cancelAnimationFrame(raf); $('basis').hidden = true; Scherm.recht(false); }
function gebouwd(k) { zeg(t_('wfAf', {n: bNaam(k), l: Werf.niveau(k)}), 'hamer', 4200); if (!sc) return; W.opbouw(); BasisLoop.blokken(); W.poef(k); W.juich(); const q = W.PLAATS[k]; if (!tab && !gekozen && !V.aan) kijk(q[0], q[1]); W.wolk(q[0], q[1], 1.4); }
// terug van een landing: je lander komt binnen, je team juicht
const weer = () => { if ($('basis').hidden || !sc) return; Scherm.recht(true); setTimeout(() => { if (!$('basis').hidden && $('veld').hidden) Klank.basis(1); }, 60); vertrek = 0; paneel(''); kies(''); W.opbouw(); W.perken(); Werktafel.zet(b, W); maat(); kijk(W.PLAATS.tank[0], W.PLAATS.tank[1] + 3, recht() ? 56 : 46); draai(); if (W.bouw.schip && !Instel.S.rust && !Ontwaak.bezig) { W.vlieg(W.bouw.schip, 0); setTimeout(() => W.juich(), 1900); } merken(); buitIn(Ontwaak.bezig ? 2600 : W.bouw.schip && !Instel.S.rust ? 1900 : 500); };
// wat je meebracht, vliegt van je lander naar de silo
function buitIn(na) { const u = Uitslag.mee(); let i = 0; for (const k in u) setTimeout(() => { if ($('basis').hidden || Plan.aan || !W.PLAATS.tank) return; const p = schermPunt(W.PLAATS.tank[0], 2, W.PLAATS.tank[1]); vlieg(p, k, u[k], $('bsilo')); plus(p, '+' + u[k]); Klank.korrel?.((i % 5) / 5); tril(12); }, na + 330 * i++); }
// wegvliegen: eerst zie je je lander opstijgen
function ga(p) { if (vertrek) return; if (!(+Smid.s.vl > 0) && p.wereld !== 'Moon') { p = App.maan(); App.meld(t_('eerstMaan')); } if (!Smid.haalt(p)) { App.meld(Smid.heb('ijs') ? BT.tw('Te weinig brandstof en water. Vlieg eerst naar een ijswereld dichterbij, of haal water op de maan.', 'Not enough fuel and water. Fly to an ice world closer by first, or get water on the Moon.') : BT.tw('Je tank is te leeg. De maan haal je altijd, en daar ligt ijs.', 'Your tank is too empty. You can always reach the Moon, and there is ice there.')); return; } const nu = () => { vertrek = 0; cancelAnimationFrame(raf); App.veld(p, {}, weer); }; Plan.dicht(); paneel(''); kies(''); loop(false); if (Instel.S.rust || !W.bouw.schip) return nu(); vertrek = 1; naarGebouw('tank'); draai(); W.vlieg(W.bouw.schip, 1, () => 0); Klank.start(); setTimeout(() => { if (!$('basis').hidden && vertrek) nu(); }, 1500); }
// naar een gasreus: ook je lander stijgt eerst op
function gaGas(g) { if (vertrek) return; if (!Smid.haalt({gas: g})) { App.meld(t_('rzVolT', {n: App.obj['p:' + g].naam})); return; } const nu = () => { vertrek = 0; cancelAnimationFrame(raf); Scherm.recht(false); App.reus(g, weer); }; Plan.dicht(); paneel(''); kies(''); loop(false); if (Instel.S.rust || !W.bouw.schip) return nu(); vertrek = 1; naarGebouw('tank'); draai(); W.vlieg(W.bouw.schip, 1, () => 0); Klank.start(); setTimeout(() => { if (!$('basis').hidden && vertrek) nu(); }, 1500); }
// terugknop van de telefoon: eerst dicht wat openstaat
function terug() { if (Instel.dicht()) return true; if ($('basis').hidden) return false; if (Plan.terug()) return true; if (!$('bkaart').hidden) { if ($('bkaart').doe?.sluit) kaartDicht(); return true; } if (V.q) { neerleggen(false); return true; } if (V.aan) { sier(false); return true; } if (tab) { paneel(''); return true; } if (gekozen) { kies(''); return true; } if (BasisLoop.aan) { loop(false); return true; } return false; }
function loop(aan) { if (BasisLoop.aan) BasisLoop.stop(); $('basis').classList.toggle('loop', !!aan); if (!$('basis').hidden) Scherm.recht(!aan); /* rondlopen doe je liggend, net als op de planeten */ $('bloop').innerHTML = ic('kaart') + t_('overzicht'); $('bspring').textContent = t_('spring'); $('bdoe').hidden = true; if (aan && sc) { sier(false); kies(''); paneel(''); BasisLoop.begin(b, {open: () => !!tab || !!gekozen, merk: k => M[k]?.s === 'klaar' ? M[k].i : ''}); } if (cam) { cam.clearViewOffset(); maat(); } }
$('bloop').onclick = () => loop(false); $('bspring').onclick = () => { const s = BasisLoop.s; if (s && Stappen.wil(s)) { Stappen.spring(s); Klank.stap(1); } }; $('bdoe').onclick = e => kies(e.currentTarget.dataset.k);
addEventListener('proefwissel', () => { if ($('basis').hidden) return; Productie.begin(); paneel(''); kies(''); if (sc) { W.opbouw(); Werktafel.zet(b, W); merken(); } hud(); zeg(t_(Proef.aan ? 'proefJa' : 'proefNee'), '', 5200); });

// ---- vingers op het beeld: schuiven, zoomen, tikken en slepen
const c = $('bcv'), vg = new Map(); let afst = 0, knijp = 0; c.style.touchAction = 'none';
const nd = p => [p[0] / c.clientWidth * 2 - 1, 1 - p[1] / c.clientHeight * 2], hier = e => { const o = Scherm.vak(c), q = Scherm.xy(e); return [q[0] - o.left, q[1] - o.top]; };
c.onpointerdown = e => {
  if (!cam) return; raakt = performance.now(); try { c.setPointerCapture(e.pointerId); } catch {} if (BasisLoop.aan) return BasisLoop.neer(e); const p = hier(e); vg.set(e.pointerId, p); if (vg.size > 1) { afst = 99; sleept = null; const [a, q] = [...vg.values()]; knijp = hypot(a[0] - q[0], a[1] - q[1]); return; } afst = 0; sleept = null;
  if (V.q) { const g = W.grondPunt(...nd(p)); if (g && hypot(g[0] - V.q.x, g[1] - V.q.z) < Mooi.L[V.q.k].r + 1.8) { sleept = [V.q.x - g[0], V.q.z - g[1]]; sp = p; } return; } if (V.aan) return; if (SignaalBasis.bezig) { afst = 99; if (SignaalBasis.m.k > 1.2) SignaalBasis.klaar(); return; } if (window.HemelScherm?.tikGrond(W.grondPunt(...nd(p), .6))) { afst = 99; return; }
};
c.onpointermove = e => {
  if (BasisLoop.aan) return BasisLoop.beweeg(e); const o = vg.get(e.pointerId); if (!o) return; raakt = performance.now(); const p = hier(e); vg.set(e.pointerId, p); if (vg.size === 2) { const [a, q] = [...vg.values()], d = hypot(a[0] - q[0], a[1] - q[1]); if (knijp > 20 && d > 20) kijk(C.dx, C.dz, C.dR * knijp / d); knijp = d; return; }
  if (sleept) { sp = p; zetSchim(p); afst += 9; return; }
  const dx = p[0] - o[0], dy = p[1] - o[1]; afst += abs(dx) + abs(dy); if (afst < 7) return; const m = 2 * C.R * tan(cam.fov * PI / 360) / c.clientHeight; kijk(C.dx - dx * m, C.dz - dy * m / sin(EL()));
};
const los = e => {
  if (BasisLoop.aan) return BasisLoop.los(e); const p = vg.get(e.pointerId); vg.delete(e.pointerId); if (sleept) { sleept = null; sierTeken(); return; }
  if (!p || e.type !== 'pointerup' || afst > 9 || !Tik.mag()) return; if (!V.aan && !tab && !gekozen && W.raak(...nd(p))?.s === 'robot') return robotKaart(); if (!V.aan && !tab && !gekozen && (SignaalBasis.raak(W.grondPunt(...nd(p), .2)) || SignaalBasis.raak(W.grondPunt(...nd(p), 1.8)))) { Klank.stap?.(.4); return SignaalBasis.tikOp(); } if (!V.aan && !tab && !gekozen && window.Plekopen2?.basis.tikOp([.2, 1, 1.8].map(y => W.grondPunt(...nd(p), y)))) return; if (gekozen === 'tafel') { const k = [1.2, 1.6, 2].map(y => Werktafel.raakt(W.grondPunt(...nd(p), y))).find(Boolean); if (k && Werktafel.klaar().includes(k)) return Werktafel.onthul(k); if (k) return; } const q = W.raak(...nd(p), {alleenMooi: V.aan}); if (!V.aan && !tab && !gekozen && (!q || q.s === 'mooi') && [.2, 1.6, 3].some(y => SignaalBasis.raakSteen(W.grondPunt(...nd(p), y)))) return SignaalBasis.open(); if (V.aan) { if (V.q) return; if (q?.o) pakVast(q.o.k, q.o); return; } if (q?.s === 'mooi' && q.o.k === 'monstertafel' && !tab && !gekozen) return kies('tafel'); if (q?.s === 'mooi' && !tab && !gekozen && window.HemelScherm?.tikMooi(q.o)) return; if (!q || q.s === 'mooi') { kies(''); paneel(''); return; } if (q.s === 'robot') return robotKaart(); if (q.s === 'terrein') return koopTerrein(q.k); kies(q.k);
};
c.onpointerup = c.onpointercancel = los; c.onwheel = e => { e.preventDefault(); raakt = performance.now(); if (cam && !BasisLoop.aan) kijk(C.dx, C.dz, C.dR * (1 + e.deltaY * .001)); };
addEventListener('ervaring', () => { if (!$('basis').hidden) hud(); });
return {opening, g: {zeg, kaart, kaartDicht, vlieg: (v, k, n, naar, w) => vlieg(v, k, n, naar || $('bsilo'), w), plus, punt: schermPunt, merken, sluitbaar() { const d = $('bkaart').doe; if (d) d.sluit = 1; }}, TABS: ['hemel', 'boek', 'niveau', 'kist', 'taak', 'verz', 'dier', 'pad'], KIESBAAR: ['werkplaats', 'tafel', 'tank', 'telescoop', 'garage', 'museum', 'robot', 'sier'], maak, naarReis,
  get ren() { return ren; }, get cam() { return cam; }, get sc() { return sc; }, get tab() { return tab; }, get gekozen() { return gekozen; }, get s_() { return BasisLoop.s; }, get ik() { return BasisLoop.s && [BasisLoop.s.x, BasisLoop.s.z]; }, zet: (...a) => BasisLoop.zet(...a), herstel, REDEN, GAS, volledig, open, dicht, terug, kies: k => { kaartDicht(); if (k !== 'sier' && V.aan) sier(false); k === 'sier' ? sier(true) : kies(k); }, paneel, kijk, sier, pakVast, feest, stap: loop, V, C, zicht, punt};
})();
