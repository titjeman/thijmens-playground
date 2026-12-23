// Wolkenvaart: het scherm. Openen, sturen, de meters, het geluid en de thuiskomst.
// Hoe het vliegt staat in reusvlucht.js, hoe het eruitziet in reuswereld.js, wat het oplevert in reuzen.js.
const Reus = (() => {
const $ = i => document.getElementById(i), {min, max, round, abs, floor, hypot, random} = Math, t_ = BT.t, V = ReusVlucht, klem = V.klem; let App = null, T = null, ren = null, w = null, s = null, raf = 0, vt = 0, pauz = false, stap_ = 0, b = '', nr = 0;
const DP = 1.6; // hoger dan dit zie je bij wolken niet, het kost alleen warmte
const tril = p => navigator.vibrate?.(p), rust = () => Instel.S.rust || matchMedia('(prefers-reduced-motion:reduce)').matches, nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d, minimumFractionDigits: d}), barT = y => { const x = V.bar(b, y); return t_('rzBar', {n: nl(x, x < 10 ? 1 : 0)}); };

// ---- openen en sluiten
async function open(app, reus) {
  App = app; b = reus; pauz = false; const e = $('reus'); e.hidden = false; e.classList.remove('klaar'); $('whud').hidden = $('wmeld').hidden = $('wuit').hidden = true; $('wdek').style.opacity = 0; $('wuit').className = ''; const naam = App.obj['p:' + b].naam, ik = await Laden.open(naam, `tex/mini-${WERELD[b].model}.webp`, null, {gas: b, naam}); $('ldtip').textContent = t_('rzp_' + b); const weg = () => e.hidden || Laden.nr !== ik; nr = ik; if (weg()) return;
  try {
    await Laden.stap(.1, 'ld_motor'); const d = await Reis.doos(); T = d.T; Laden.volg(T); if (weg()) return;
    if (!ren) { ren = new T.WebGLRenderer({canvas: $('wcv'), antialias: true, powerPreference: 'high-performance'}); ren.toneMapping = T.NoToneMapping; }
    await Laden.stap(.35, 'ld_wereld'); if (weg()) return; bouw(); const dit = w; await Laden.stap(.6, 'ld_licht'); await Promise.race([w.klaar, new Promise(r => setTimeout(r, 9000))]); if (w !== dit) return;
    // ook wat straks pas in beeld komt, alvast één keer tekenen
    maat(); ReusWereld.beeld(w, .016, rust()); const L = []; w.S.traverse(o => { if (!o.visible) { L.push(o); o.visible = true; } }); await Laden.verf(ren, w.S, w.cam); if (w !== dit) return; for (const o of L) o.visible = false; await Laden.stap(.9, 'ld_beeld'); await Laden.plaatjes(); if (w !== dit) return; Laden.klaar(ik);
  } catch (x) { console.warn('reus', x); ruim(); Laden.stop(); Reuzen.terugboeken(); App.terug(); App.meld(t_('rzMis')); return; }
  begin();
}
function bouw() { ruim(); const q = Reuzen.van(b); s = V.nieuw(b, {zaad: 1 + q.n * 7 + floor(random() * 5), romp: Reuzen.romp(), ballon: q.b?.d || 0}); w = ReusWereld.bouw(T, s); w.kwal = min(DP, Instel.S.px || DP); }
function begin() { $('whud').hidden = false; hudBegin(); les = {}; Klank.start(); Klank.wind(.3, 0); vt = performance.now(); stap_ = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(lus); const zeg_ = () => { if (!s || uit) return; const e = $('draai'); if (e && !e.hidden) return setTimeout(zeg_, 300); zegt(s.fase === 'ring' ? 'rwRing' : matchMedia('(pointer:coarse)').matches ? 'rwStuur' : 'rwStuurP', 5200, 'stuur'); }; zeg_(); }
function maat() { if (!ren || !w) return; const W = Scherm.W(), H = Scherm.H(); ren.setPixelRatio(min(devicePixelRatio || 1, w.kwal || DP)); ren.setSize(W, H, false); w.cam.aspect = W / H; w.cam.updateProjectionMatrix(); barsten(); hudMaat(); } addEventListener('resize', () => { if (!$('reus').hidden) maat(); });
function ruim() { cancelAnimationFrame(raf); if (w) { ReusWereld.ruim(w); w = null; } s = null; if (ren) { ren.renderLists?.dispose(); ren.info.reset(); } }
function dicht() { Laden.stop(); Instel.dicht(); Klank.wind(null); Klank.sfeer(0); Klank.muziek(0); if (s && s.fase !== 'klaar' && !uit) { if (boven()) Reuzen.klaar(b, {goed: true, d: s.diepst, gas: s.gas, dia: s.dia, gezien: s.gezien}); else if (s.t > 1) Reuzen.klaar(b, {goed: false, gezien: s.gezien, kort: s.t < 20}); } uit = null; ruim(); if (ren) { ren.setPixelRatio(1); ren.setSize(2, 2, false); } $('reus').hidden = true; los_(); }

// ---- elk beeld
function lus(n) {
  if (!s) return; raf = requestAnimationFrame(lus); const ruw = (n - vt) / 1000; vt = n; if (pauz || document.hidden) return; const dt = min(.1, ruw); Kwaliteit.tik(w, ruw, n, min(devicePixelRatio || 1, DP), px => { w.kwal = min(DP, px); maat(); });
  // de wereld heeft x naar links als je vooruit kijkt, vandaar het minteken bij de duim. Vaste kleine stappen: op een trage telefoon vlieg je precies hetzelfde
  s.jx += (-duim.x - s.jx) * min(1, dt * 14); s.jy += (duim.y - s.jy) * min(1, dt * 14); stap_ += dt; while (stap_ >= 1 / 60) { stap_ -= 1 / 60; V.stap(s, 1 / 60); } gebeurt(); ReusWereld.beeld(w, dt, rust()); ren.render(w.S, w.cam); hud(dt); klank(dt);
}
let kraakT = 0; function klank(dt) { Klank.wind(klem((s.v - 18) / 70, 0, 1) * (s.fase === 'ring' ? .25 : 1), klem(-s.y / 1000, 0, 1)); if (s.kraakt > 0 && s.fase === 'vlucht') { kraakT -= dt; if (kraakT <= 0) { kraakT = (.35 + random() * 1.1) * (1.35 - min(1, s.kraakt)); Klank.opzij(random() * 1.6 - .8, () => { Klank.kraak(.35 + .5 * min(1, s.kraakt)); if (random() < .5) Klank.dreun(.25 + .4 * s.kraakt); }); tril(12 + 30 * min(1, s.kraakt)); } } }
function gebeurt() {
  const g = s.gebeurt; for (let i = 0; i < g.length; i += 2) { const k = g[i], x = g[i + 1];
    if (k === 'gas') { toon = min(9, toon + 1); toonT = 1.6; Klank.toon(392 * 1.122 ** toon, .22); ReusWereld.spat(w, 0); tik('gas'); tril(10); if (!les.toren && s.y < -60) les.gas = 9; }
    else if (k === 'dia') { [1047, 1319, 1568].forEach((f, j) => setTimeout(() => Klank.toon(f, .3), j * 70)); ReusWereld.spat(w, 1); tik('dia'); tril([12, 30, 18]); }
    else if (k === 'stoot') { Klank.landen(); tril(25); } else if (k === 'bots') { Klank.barst(); Klank.dreun(.6); tril(60); } else if (k === 'laadt') { if (x < 330) Klank.sis(.35); } else if (k === 'bliksem') { Klank.opzij(random() * 1.4 - .7, () => { Klank.barst(); setTimeout(() => Klank.dreun(klem(1.2 - x / 500, .2, 1)), min(1400, x * 3)); }); }
    else if (k === 'raak') tril([80, 40, 120]); else if (k === 'dier') { Klank.zang(x); if (x) tril([60, 90, 140]); } else if (k === 'binnen') { $('wdek').style.transition = 'none'; $('wdek').style.background = '#f3dfae'; $('wdek').style.opacity = 1; requestAnimationFrame(() => requestAnimationFrame(() => { $('wdek').style.transition = 'opacity 1.6s'; $('wdek').style.opacity = 0; })); Klank.landen(); setTimeout(() => s && !gevaar() && zegt(matchMedia('(pointer:coarse)').matches ? 'rwStuur' : 'rwStuurP', 5000, 'stuur2'), 900); hudMaat(); }
    else if (k === 'dok') { Klank.klaar(); $('wmeld').hidden = true; } else if (k === 'thuis') setTimeout(() => s && einde(), 500); else if (k === 'stuk') { Klank.barst(); Klank.mis(); Klank.dreun(1); tril([120, 60, 200]); Klank.wind(null); $('wbarst').querySelectorAll('g').forEach(q => q.classList.add('aan')); setTimeout(() => { $('wdek').style.transition = 'opacity 1.1s'; $('wdek').style.background = '#05070a'; $('wdek').style.opacity = 1; }, 700); setTimeout(() => s && einde(), 1900); } }
  g.length = 0;
}
let toon = 0, toonT = 0, uit = null;

// ---- korte aanwijzingen, alleen in je eerste vluchten en pas op het moment dat je ze nodig hebt (geheugen: Smid.s.uitl)
// Een tip verdwijnt zodra je doet wat er staat, en staat er nooit tegelijk met gevaar
let les = {}, mt = 0, tipK = '', stuurT = 0; const tipWeg = () => { clearTimeout(mt); $('wmeld').hidden = true; tipK = ''; }, gevaar = () => s.kraakt > 0 || s.schok > .3 || !!s.laad || s.romp < .35;
function tipKlopt(dt) { if ($('wmeld').hidden) return; stuurT = hypot(duim.x, duim.y) > .3 ? stuurT + dt : 0; if (['rwStuur', 'rwStuurP', 'rwRing'].includes(tipK) && stuurT > .7 || tipK === 'rwGas' && s.gas > 0 || tipK === 'rwToren' && s.til > .3 || tipK === 'rwOp' && s.vy > 8 || tipK === 'rwKraak' && s.kraakt <= 0 || gevaar() && !['rwKraak', 'rwOp'].includes(tipK)) tipWeg(); }
const gezien = k => ((+(Smid.s.uitl && Smid.s.uitl['rz_' + k])) || 0) >= 2;
function zegt(k, ms = 4200, sl) { if (sl) { if (les[sl] || gezien(sl)) return; les[sl] = 1; (Smid.s.uitl = Smid.s.uitl && typeof Smid.s.uitl === 'object' ? Smid.s.uitl : {})['rz_' + sl] = ((+Smid.s.uitl?.['rz_' + sl]) || 0) + 1; Smid.bewaar(); } tipK = k; stuurT = 0; const e = $('wmeld'); e.textContent = t_(k); e.hidden = false; clearTimeout(mt); mt = setTimeout(tipWeg, ms); }
function lessen() { if (s.fase !== 'vlucht' || !$('wmeld').hidden) return; if (gevaar() && !(s.kraakt > 0)) return; const d = -s.y / 1000; if (!les.licht && !gevaar() && s.t > (s.R.ring ? 26 : 6.5) && !s.gas) { zegt('rwGas', 3800, 'licht'); les.licht = 1; } else if (s.kraakt > .02 && !les.kraak) { zegt('rwKraak', 3200, 'kraak'); les.kraak = 1; les.kt = s.t; } else if (les.kraak && !les.op && s.t - (les.kt || 0) > 3.4 && d > .3) { zegt('rwOp', 3600, 'op'); les.op = 1; les.ot = s.t; } else if (!les.toren && !gevaar() && (s.weg && s.jy > .3 && d > .1 || les.op && s.t - les.ot > 4)) { zegt('rwToren', 4200, 'toren'); les.toren = 1; } }

// ---- meters
let H = {}, dh = 100; const tik = k => { const e = $('wlad').querySelector(`[data-k=${k}]`); if (e) { e.classList.remove('tik'); void e.offsetWidth; e.classList.add('tik'); } };
function hudBegin() { H = {}; $('wlad').innerHTML = `<div data-k="gas"><img src="ic/waterstof.webp" alt="${t_('waterstof')}"><span>0</span></div><div data-k="dia" hidden><img src="ic/diamant.webp" alt="${t_('diamant')}"><span>0</span></div>`; $('wromp').firstElementChild.textContent = t_('rwRomp'); const q = Reuzen.van(b), g = V.grens(s), Y = d => (d / 1.08 * 100).toFixed(1) + '%'; $('wdiep').style.setProperty('--g', Y(g)); $('wdiep').innerHTML = `<svg class="sch" viewBox="0 0 26 20"><path d="M2 12l4-5h13l5 5-4 3H5zM8 7l1-4h6l2 4" fill="#fff" stroke="#07161a" stroke-width="1.4" stroke-linejoin="round"/></svg>${q.d ? `<i class="rec" style="top:${Y(min(1.06, q.d))}"></i>` : ''}${q.b ? `<img class="bal" src="ic/oogstballon.webp" alt="" style="top:${Y(q.b.d)}">` : ''}<div class="ik"><span></span></div>`; $('wpijl').innerHTML = `<svg viewBox="0 0 40 34" width="40" height="34"><path d="M20 4l15 24-15-7-15 7z" fill="#ffd27a" stroke="#241405" stroke-width="2" stroke-linejoin="round"/></svg><span>${t_('rwSchip')}</span>`; $('wstoot').innerHTML = `<span><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M5 13l7-8 7 8M5 20l7-8 7 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>${t_('rwStoot')}</span>`; $('wstoot').className = ''; $('wbarst').querySelectorAll('g').forEach(q => q.classList.remove('aan')); hudMaat(); }
function hudMaat() { dh = $('wdiep').offsetHeight || 100; if (s) $('wdiep').style.visibility = $('wromp').style.visibility = ''; if (s?.fase === 'ring') $('wdiep').style.visibility = 'hidden'; }
const zet = (k, v, f) => { if (H[k] !== v) { H[k] = v; f(v); } };
function hud(dt) {
  if (toonT > 0 && (toonT -= dt) <= 0) toon = 0; tipKlopt(dt); lessen(); zet('gas', s.gas, v => { $('wlad').firstElementChild.lastElementChild.textContent = v; }); zet('dia', s.dia, v => { const e = $('wlad').lastElementChild; e.hidden = !v; e.lastElementChild.textContent = v; });
  const r = max(0, s.romp); zet('r', round(r * 100), v => { $('wromp').querySelector('u').style.transform = `scaleX(${v / 100})`; $('wromp').setAttribute('aria-valuenow', v); }); zet('rs', r < .3 ? 'laag' : r < .6 ? 'half' : '', v => { H.k = null; $('wromp').className = v; }); zet('k', s.kraakt > 0 && s.fase === 'vlucht', v => $('wromp').classList.toggle('kraak', v));
  zet('b', r < .16 ? 4 : r < .32 ? 3 : r < .48 ? 2 : r < .64 ? 1 : 0, v => $('wbarst').querySelectorAll('g').forEach((g, i) => g.classList.toggle('aan', i < v))); $('wdruk').style.opacity = max(s.kraakt > 0 ? .25 + .5 * min(1, s.kraakt) : 0, r < .3 ? .55 : 0, s.schok * .7).toFixed(2);
  const ik = $('wdiep').lastElementChild; ik.style.transform = `translateY(${(klem(-s.y / 1080, 0, 1) * dh).toFixed(1)}px) translateY(-50%)`; zet('d', s.y > 0 ? '' : barT(s.y), v => { ik.firstElementChild.textContent = v; });
  zet('st', round(s.st * 25), v => { $('wstoot').style.setProperty('--v', v * 4 + '%'); $('wstoot').classList.toggle('leeg_', v < 25); });
  // de weg naar je schip: alleen als je op de terugweg bent of je romp het niet lang meer houdt
  const e = $('wpijl'), aan = s.weg && s.fase === 'vlucht' && (s.vy > 3 || s.romp < .5 || s.y > -60); zet('p', aan, v => { e.style.opacity = v ? 1 : 0; }); if (aan) { const q = s.schip, W = Scherm.W(), Hh = Scherm.H(), v = w.tmp.v.set(q.x, q.y - 6, q.z).project(w.cam), achter = v.z > 1; let x = achter ? -v.x : v.x, y = achter ? 1 : v.y; const buiten = achter || abs(x) > .9 || y > .62 || y < -.8; x = klem(x, -.62, .62); y = klem(y, -.6, .56); if (buiten && y > .5) y = .56; if (y > .3 && !$('wmeld').hidden) y = .3; e.style.transform = `translate(${((x + 1) / 2 * W).toFixed(0)}px,${((1 - y) / 2 * Hh).toFixed(0)}px) translate(-50%,-50%)`; }
}
// barsten in het glas: vier groepen, vanuit de hoeken naar binnen. Vast begingetal, dus ze springen niet
function barsten() { const W = 844, Hh = 390, e = $('wbarst'); if (e.childElementCount) return; let z = 11; const R = () => { z = z * 16807 % 2147483647; return z / 2147483647; }, P = [[.9, .02], [.04, .8], [.12, 0], [1, .74]]; e.innerHTML = P.map(([px, py]) => { let d = ''; const cx = px * W, cy = py * Hh; for (let i = 0; i < 7; i++) { let a = Math.atan2(Hh / 2 - cy, W / 2 - cx) + (R() - .5) * 2.3, x = cx, y = cy; d += `M${x | 0} ${y | 0}`; const n = 3 + R() * 4 | 0; for (let j = 0; j < n; j++) { const l = 16 + R() * 34; a += (R() - .5) * .8; x += Math.cos(a) * l; y += Math.sin(a) * l; d += `L${x | 0} ${y | 0}`; if (R() < .5) { const c = a + (R() < .5 ? -1 : 1) * (.6 + R() * .5), m = 10 + R() * 22; d += `l${Math.cos(c) * m | 0} ${Math.sin(c) * m | 0}M${x | 0} ${y | 0}`; } } } return `<g><path d="${d}" vector-effect="non-scaling-stroke"/></g>`; }).join(''); }

// ---- de thuiskomst
const boven = () => s && s.y > -20 && s.fase !== 'ring';
const stuk = (k, n, i) => `<div style="--i:${i}"><img src="ic/${k}.webp" alt=""><b data-n="${n}">${n}</b>${t_(k).toLowerCase()}</div>`;
function einde(gestopt) {
  if (!s || uit) return; const v = {goed: !!s.goed, d: s.diepst, gas: s.gas, dia: s.dia, gezien: s.gezien, kort: s.t < 20}, r = uit = Reuzen.klaar(b, v); Klank.wind(null); $('reus').classList.add('klaar'); if (v.goed) Klank.muziek(1); const nv = Uitslag.reus(r.u), d = barT(-v.d * 1000), q = Reuzen.van(b), pd = Reuzen.perDag(v.d), buit = [['waterstof', v.gas], ['diamant', v.dia]].filter(x => x[1] > 0), nog = Smid.haalt({gas: b});
  const bal = !v.goed ? '' : r.beter ? `<button class="wbal" data-w="ballon"><img src="ic/oogstballon.webp" alt=""><span>${t_('ruBal')}<small>${t_(Reuzen.diaPerDag(b, v.d) ? 'ruBalD' : 'ruBalN', {b: d, n: pd})}</small></span></button>` : q.b ? `<div class="wbal"><img src="ic/oogstballon.webp" alt=""><span>${t_('ruBalH', {b: barT(-q.b.d * 1000)})}</span></div>` : '';
  $('wuit').className = v.goed ? 'goed' : 'mis'; $('wuit').innerHTML = `<section><h3>${t_(v.goed ? 'ruGoed' : gestopt ? 'ruWeg' : 'ruMis')}</h3><p>${t_('ruDiep', {b: d})}</p>${r.rec && q.g > 1 ? `<div class="rec">${t_('ruRec')}</div>` : ''}${!v.goed && !gestopt ? `<p>${t_('ruLes')}</p>` : ''}${nv}</section><section class="${v.goed ? '' : 'weg_'}"><div><h4>${t_(v.goed ? 'ruMee' : 'ruKwijt')}</h4>${buit.length ? `<div class="wb">${buit.map(([k, n], i) => stuk(k, n, i)).join('')}</div>` : `<p>${t_(v.goed ? 'ruLeeg' : 'ruNiets')}</p>`}</div>${v.goed ? bal : `<p>${t_('ruRest')}</p>`}</section><div class="wk_"><button class="${v.goed ? 'vol' : nog ? 'leeg' : 'vol'}" data-w="basis">${t_('ruBasis')}</button>${nog ? `<button class="${v.goed ? 'leeg' : 'vol'}" data-w="nog">${t_('ruNog')}</button>` : ''}</div>`;
  $('wuit').hidden = false; if (v.goed && !rust()) { $('wuit').querySelectorAll('.wb b').forEach((e, i) => { const n = +e.dataset.n; e.textContent = 0; setTimeout(() => { if (!$('wuit').hidden) { Klank.stap(.8); Uitslag.tel(e, n, '', () => !$('wuit').hidden); } }, 420 + i * 260); }); const E = $('wuit').querySelector('.uerv'); if (E) { const u = E.querySelector('u'); u.style.transition = 'none'; u.style.width = E.dataset.van * 100 + '%'; setTimeout(() => { u.style.transition = ''; u.style.width = E.dataset.tot * 100 + '%'; }, 1200); } }
}
$('wuit').onclick = e => {
  const k = e.target.closest('button')?.dataset.w; if (!k) return;
  if (k === 'ballon') { const d = s?.diepst; if (d && Reuzen.hang(b, d)) { Klank.bouw(); tril([20, 40, 30]); const x = document.createElement('div'); x.className = 'wbal'; x.innerHTML = `<img src="ic/oogstballon.webp" alt=""><span>${t_('ruBalOk')}</span>`; e.target.closest('button').replaceWith(x); } return; }
  if (k === 'verder') { $('wuit').hidden = true; pauz = false; vt = performance.now(); Klank.stilte(false); return; }
  if (k === 'stop') { $('wuit').hidden = true; Klank.stilte(false); s.goed = boven() && s.weg; s.fase = 'klaar'; einde(1); return; }
  if (k === 'nog') { if (!Reuzen.start(b)) return; Klank.muziek(0); Uitslag.mee(); uit = null; ruim(); open(App, b); return; }
  if (k === 'basis') return App.terug();
};
// ---- pauze en stoppen
function pauze() { if (!s || uit || pauz || !$('laad').hidden && !$('laad').classList.contains('weg')) return; pauz = true; los_(); Instel.toon(true, () => { pauz = false; vt = performance.now(); }, () => vraag()); }
function vraag() { if (!s || uit) return; pauz = true; Klank.stilte(true); $('wuit').className = 'vraag'; $('wuit').innerHTML = `<section><h3>${t_('rwStopK')}</h3><p>${t_(boven() && s.weg ? 'rwBoven' : 'rwStopT')}</p></section><div class="wk_"><button class="vol" data-w="verder">${t_('rwStopN')}</button><button class="leeg" data-w="stop">${t_('rwStopJ')}</button></div>`; $('wuit').hidden = false; }
function terug() { if (Instel.dicht()) return true; if (!s || uit || !$('laad').hidden && !$('laad').classList.contains('weg')) return false; if (!$('wuit').hidden) { $('wuit').querySelector('[data-w=verder]')?.click(); return true; } vraag(); return true; }
$('wterug').onclick = pauze; $('wterug').setAttribute('aria-label', 'Pauze');

// ---- de duim: de ronde knop, of ergens anders op je eigen helft van het scherm
const duim = {x: 0, y: 0}; let los_ = () => 0; {
  const j = $('wstok'), k = j.firstElementChild, c = $('wcv'); let id = null, mid = null; const straal = () => j.offsetWidth / 2, zet_ = e => { const [X, Y] = Scherm.xy(e), q = straal(); let x = (X - mid[0]) / (q * .78), y = -(Y - mid[1]) / (q * .78); const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } const m = l < .09 ? 0 : 1; duim.x = x * m; duim.y = y * m; k.style.transform = `translate(${x * q * .6}px,${-y * q * .6}px)`; };
  los_ = () => { id = null; duim.x = duim.y = 0; k.style.transform = j.style.transform = ''; };
  const pak = (e, vrij) => { const [X, Y] = Scherm.xy(e), q = straal(), h = Scherm.H(); id = e.pointerId; const tx = j.offsetLeft + q, ty = j.offsetTop + q; if (vrij) { mid = [Instel.S.links ? min(Scherm.W() - q * .8, X) : max(q * .8, X), min(h - q * .7, max(q, Y))]; j.style.transform = `translate(${mid[0] - tx}px,${mid[1] - ty}px)`; } else mid = [tx, ty]; zet_(e); };
  j.onpointerdown = e => { if (id != null) return; try { j.setPointerCapture(e.pointerId); } catch {} pak(e, false); }; c.onpointerdown = e => { const [X] = Scherm.xy(e); if (id != null || (Instel.S.links ? X < Scherm.W() * .42 : X > Scherm.W() * .58)) return; try { c.setPointerCapture(e.pointerId); } catch {} pak(e, true); };
  for (const q of [j, c]) { q.onpointermove = e => { if (e.pointerId === id) zet_(e); }; q.onpointerup = q.onpointercancel = e => { if (e.pointerId === id) los_(); }; }
  const stoot = () => { if (s && !pauz && s.st >= 1) s.wilStoot = true; else if (s) Klank.stap(.25); }; $('wstoot').onpointerdown = e => { e.preventDefault(); stoot(); }; $('wstoot').onclick = e => { if (e.detail === 0) stoot(); };
  const K = {w: [0, 1], s: [0, -1], a: [-1, 0], d: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]}, in_ = new Set, som = () => { duim.x = duim.y = 0; for (const q of in_) { duim.x += K[q][0]; duim.y += K[q][1]; } };
  addEventListener('keydown', e => { if (!s || $('reus').hidden || uit) return; if (K[e.key]) { in_.add(e.key); som(); e.preventDefault(); } if (e.key === ' ') { e.preventDefault(); stoot(); } if (e.key === 'Escape' || e.key === 'p') pauze(); }); addEventListener('keyup', e => { if (in_.delete(e.key)) som(); });
}
const herstel = () => { if (w) maat(); };
return {open, dicht, terug, pauze, herstel, einde, get s() { return s; }, get w() { return w; }, get ren() { return ren; }, get bezig() { return !!s && !uit && $('reus').hidden === false; }, duim};
})();
window.Reus = Reus;
