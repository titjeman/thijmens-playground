// De geluidsmotor. Eén kanaal voor het hele spel, met een begrenzer aan het eind. Klanken staan in klanken.js, stemmen in jagergeluid.js, achtergronden speelt geluid.js.
// Elke klank wordt één keer uitgerekend, bewaard en daarna alleen afgespeeld: dat kost tijdens het spelen bijna niets.
const Klank = (() => {
const SR = 32000, {min, max, abs, pow, round, random} = Math, klem = (x, a, b) => min(b, max(a, x));
let ac = null, hoofd = null, buiten = null, dof = null, ruisb = null, aan = true, vol_ = .8, stil_ = false, pan = 0, tik_ = -1e9, W = null, plaats = '';
try { aan = localStorage.getItem('sterren.klank') !== '0'; } catch {}
const teller = {}, tel = id => { teller[id] = (teller[id] || 0) + 1; };

// ---------------------------------------------------------------- het kanaal
function kern_() {
  if (ac) return ac;
  try { ac = new (self.AudioContext || self.webkitAudioContext)(); } catch { return null; }
  hoofd = ac.createGain(); hoofd.gain.value = .5 * vol_ * aan; eind(ac, hoofd);
  dof = ac.createBiquadFilter(); dof.type = 'lowpass'; dof.Q.value = .4; dof.frequency.value = 12000; buiten = ac.createGain(); buiten.connect(dof).connect(hoofd); lucht_(W ? W.lucht : 1);
  ruisb = ac.createBuffer(1, SR * 2, SR); const d = ruisb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = random() * 2 - 1;
  return ac;
}
// begrenzer: eerst zacht samendrukken, en wat dan nog te hard is buigt om in plaats van te kraken
let bocht = null;
function eind(c, van) { const k = c.createDynamicsCompressor(), s = c.createWaveShaper(); if (!bocht) { bocht = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1, a = abs(x); bocht[i] = Math.sign(x) * (a < .6 ? a : .6 + .26 * Math.tanh((a - .6) / .26)); } } s.curve = bocht; van.connect(k).connect(s).connect(c.destination); }
// lucht: 1 = gewoon, .5 = dun (Mars), 0 = geen lucht. Dan komt alles van buiten door de grond en je pak naar je toe
const LUCHT = l => l <= 0 ? [620, 1.5] : l < 1 ? [1500, 1] : [9000, 1];
function lucht_(l) { if (!ac) return; const [f, g] = LUCHT(l), t = ac.currentTime; dof.frequency.setTargetAtTime(f, t, .1); buiten.gain.setTargetAtTime(g, t, .1); }
// een telefoon laat geluid pas toe na een tik. Elke tik zet het kanaal open als het dicht zit
const wek = () => { if (aan && !stil_ && kern_() && ac.state !== 'running') ac.resume()?.catch?.(() => 0); };
for (const e of ['touchend', 'pointerup', 'click', 'keydown']) self.addEventListener?.(e, () => { tik_ = Date.now(); wek(); }, {capture: true, passive: true});
// mag er nu iets klinken? Tijdens pauze nooit, en niets opsparen voor later
function op() { if (!aan || stil_ || !kern_()) return null; if (ac.state !== 'running') { ac.resume()?.catch?.(() => 0); if (Date.now() - tik_ > 900) return null; } return ac; }

// ---------------------------------------------------------------- uitrekenen en bewaren
const la = new Map, bezig = new Map; let rij = Promise.resolve(), rekent = 0;
function weeg(b, db, lus) { // even hard maken als bedoeld: het luidste tiende van een tel, met weinig gewicht voor het laag dat een telefoon niet haalt
  const d = b.getChannelData(0), w = SR * (lus ? 2 : .1) | 0; let y = 0, x0 = 0, s = 0, m = 1e-12, pk = 1e-6; const h = new Float32Array(d.length); for (let i = 0; i < d.length; i++) { y = .92 * (y + d[i] - x0); x0 = d[i]; h[i] = y * y; s += h[i]; if (i >= w) s -= h[i - w]; if (s > m) m = s; const a = abs(d[i]); if (a > pk) pk = a; }
  const g = min(pow(10, db / 20) / .4 / Math.sqrt(m / w), 1.6 / pk); for (let i = 0; i < d.length; i++) d[i] *= g; return b;
}
async function reken(id, p = 0, z = 0) {
  const q = Klanken.KL[id], op_ = await Opname.stuk(id, p, z); if (op_) return weeg(op_, q.db); // een echte opname; de regels hieronder zijn voor de rest en voor als laden mislukt
  const over = q.lus ? 2 : 0, O = self.OfflineAudioContext || self.webkitOfflineAudioContext, c = new O(1, (q.duur + (q.lus ? .5 : 0)) * SR | 0, SR);
  let uit = c.destination; for (const [y, f] of [['lowpass', 2500], ['lowpass', 2500], ['highpass', 85]]) { const e = c.createBiquadFilter(); e.type = y; e.frequency.value = f; e.Q.value = .6; e.connect(uit); uit = e; } // geen scherp hoog, geen laag dat een telefoon toch niet haalt
  q.f(Roep.kist(c, uit, 0, z * 17 + p * 3 + id.length * 5 + id.charCodeAt(id.length - 1), q.duur + 1), p); const b = await c.startRendering();
  if (!q.lus) { const d = b.getChannelData(0), n = SR * .03 | 0; for (let i = 0; i < n; i++) d[d.length - 1 - i] *= i / n; return weeg(b, q.db); }
  // het eind vloeit over in het begin
  const s = b.getChannelData(0), n = q.duur * SR | 0, o = over * SR, b0 = SR * .5 | 0, L = n - o - b0, u = c.createBuffer(1, L, SR), d = u.getChannelData(0); for (let i = 0; i < L; i++) { const k = i / o; d[i] = i < o ? s[b0 + i] * Math.sqrt(k) + s[b0 + L + i] * Math.sqrt(1 - k) : s[b0 + i]; } return weeg(u, q.db, 1);
}
function haal(id, p = 0, z = 0) {
  const k = id + '|' + p + '|' + z; if (la.has(k)) { const b = la.get(k); la.delete(k); la.set(k, b); return Promise.resolve(b); }
  if (!bezig.has(k)) { const q = rij.then(async () => { await new Promise(r => setTimeout(r)); /* tussen twee geluiden mag er een beeld getekend worden */ const t = performance.now(), b = await reken(id, p, z); rekent += performance.now() - t; la.set(k, b); bezig.delete(k); let n = 0; for (const x of la.values()) n += x.length; for (const [a, x] of la) { if (n < SR * 110) break; if (a !== k) { la.delete(a); n -= x.length; } } return b; }); rij = q.catch(() => 0); q.catch(e => { bezig.delete(k); console.warn('klank', id, e?.message); }); bezig.set(k, q); }
  return bezig.get(k);
}
const vorig = {};
// p: welke soort, v: hoe hard, r: hoger of lager
function speel(id, {p = 0, v = 1, r = 1, na = 0} = {}) {
  const q = Klanken.KL[id]; if (!q || v <= .01 || !op()) return false; tel(id); const n = q.n; let z = n > 1 ? random() * n | 0 : 0; if (n > 1 && z === vorig[id]) z = (z + 1) % n;
  let k = id + '|' + p + '|' + z; if (!la.has(k)) { haal(id, p, z).catch(() => 0); for (let i = 0; i < n; i++) if (la.has(id + '|' + p + '|' + i)) { z = i; break; } k = id + '|' + p + '|' + z; } vorig[id] = z;
  const pn = pan, t0 = Date.now(), doe = b => { if (Date.now() - t0 > 600 || stil_ || !aan) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = r * (1 + (random() * 2 - 1) * q.j); g.gain.value = v * (1 - .16 * random() * (q.j > 0)); let u = s.connect(g); if (pn && ac.createStereoPanner) { const s_ = ac.createStereoPanner(); s_.pan.value = pn; u = u.connect(s_); } u.connect(q.b === 'buiten' ? buiten : hoofd); s.start(ac.currentTime + na); };
  la.has(k) ? doe(la.get(k)) : haal(id, p, z).then(doe, () => 0); return true;
}
// alvast uitrekenen, terwijl het laadscherm er nog staat
const warm = l => { for (const [id, p = 0] of l) for (let z = 0; z < Klanken.KL[id].n; z++) haal(id, p, z).catch(() => 0); };

// ---------------------------------------------------------------- waar ben je
function opzij(p, f) { const o = pan; pan = klem(p, -1, 1); try { f(); } finally { pan = o; } }
function wereld(p) { if (!p) { W = null; plaats = ''; lucht_(1); Geluid.stop(); return; } W = {...Klanken.plek(p)}; plaats = 'veld'; lucht_(W.lucht); klaarzet(p); Geluid.start(W.achter); return W; }
// tijdens het laadscherm: alles wat in een gewone landing klinkt alvast uitrekenen, dan hapert er later niets
function klaarzet(p) { const q = Klanken.plek(p), h = ['steen', 'ijs', 'metaal', 'glas'].flatMap(k => [['hak_' + k], ['hak_' + k, 1]]); haal('a_' + q.achter).catch(() => 0); warm([['landen'], ['stap_' + q.bodem], ['neer'], ['scan'], ...h, ['vind', 0], ['vind', 1], ['vind', 2], ['vind', 3], ['vind', 4], ['vondst'], ['let'], ['dreun'], ['kraak'], ['adem'], ['opdracht'], ['berg', 1], ['stralen'], ['stralen', 1], ['sis'], ['barst'], ['mis'], ['start'], ...[0, 1, 2, 3].map(i => ['gruis', i])]); }
function reus(b) { W = null; plaats = b ? 'reus' : ''; lucht_(1); b ? Geluid.start(b) : Geluid.stop(); }
function basis(a) { if (!a && plaats !== 'basis') return; W = null; plaats = a ? 'basis' : ''; lucht_(1); if (a) { warm([['tik'], ['stap_vloer'], ['water']]); Geluid.start('basis'); } else if (Geluid.nu === 'basis') Geluid.stop(); }

// ---------------------------------------------------------------- lange klanken: ruis of tonen die blijven staan
function lus_(f, v, q = .7, type = 'bandpass', naar = hoofd) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruisb; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; g.gain.setTargetAtTime(v, ac.currentTime, .8); s.connect(b).connect(g).connect(naar); s.start(); return {s, g, b}; }
// een lage laag die zwelt als er gevaar dreigt, met boventonen zodat een telefoon hem ook haalt
let laagn = null;
function sfeer(l) { if (!l) { if (laagn) { const z = laagn; laagn = null; z.g.gain.setTargetAtTime(0, ac.currentTime, .6); setTimeout(() => { z.o.forEach(o => o.stop()); z.r.s.stop(); z.g.disconnect(); }, 3500); } return; } if (!op()) return; if (!laagn) { const g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; g.gain.value = 0; lp.connect(g).connect(hoofd); const o = [82, 87, 123.5, 185].map((f, i) => { const q = ac.createOscillator(), k = ac.createGain(); q.type = i > 1 ? 'triangle' : 'sawtooth'; q.frequency.value = f; k.gain.value = [.16, .16, .3, .22][i]; q.connect(k).connect(lp); q.start(); return q; }); laagn = {g, o, r: lus_(260, .0001, 1.4)}; } const t = ac.currentTime; laagn.g.gain.setTargetAtTime(.03 + l * .22, t, .5); laagn.o[2].frequency.setTargetAtTime(123.5 + l * 40, t, .8); laagn.r.g.gain.setTargetAtTime(.03 + l * .3, t, .5); }
// spanning uit stilte: alles om je heen valt weg, je hoort alleen jezelf
let hol_ = null; function hol(a) { if (!a) { clearInterval(hol_); hol_ = null; return; } if (hol_ || !op()) return; const h = () => speel('adem', {v: .7}); h(); hol_ = setInterval(h, 3100); }
// de wind langs je toestel: v = hoe hard je gaat (0 tot 1), d = hoe diep
let wn = null; function wind(v, d = 0) { if (v == null) { if (wn) { const w = wn; wn = null; w.forEach(q => q.g.gain.setTargetAtTime(0, ac.currentTime, .35)); setTimeout(() => w.forEach(q => q.s.stop()), 2200); } return; } if (!op()) return; wn ??= [lus_(600, .0001, 1.3), lus_(190, .0001, 1.6)]; const n = ac.currentTime; wn[0].g.gain.setTargetAtTime(.02 + v * v * .3 * (1 - d * .45), n, .25); wn[0].b.frequency.setTargetAtTime(380 + v * 700 - d * 260, n, .3); wn[1].g.gain.setTargetAtTime(.03 + d * .4, n, .6); }
// muziek op het uitslagscherm: vier langzame akkoorden met losse tonen erboven, elke keer een andere volgorde
let mz = null; const AKK = [[130.8, 196, 246.9, 329.6], [110, 164.8, 261.6, 329.6], [87.3, 174.6, 220, 329.6], [98, 146.8, 246.9, 293.7]], HOOG = [523.3, 587.3, 659.3, 784, 987.8];
function muziek(a) { if (!a) { if (mz) { const m = mz; mz = null; clearInterval(m.k); m.g.gain.setTargetAtTime(0, ac.currentTime, .7); setTimeout(() => m.g.disconnect(), 4500); } return; } if (mz || !op()) return; const g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500; g.gain.value = 0; g.gain.setTargetAtTime(.5, ac.currentTime, 1.6); g.connect(f).connect(hoofd); let i = 0, vt = ac.currentTime + .2;
  const toon_ = (h, t, l, v, s) => { const o = ac.createOscillator(), k = ac.createGain(); o.type = s; o.frequency.value = h; o.detune.value = random() * 8 - 4; k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(v, t + l * .3); k.gain.linearRampToValueAtTime(0, t + l); o.connect(k).connect(g); o.start(t); o.stop(t + l + .1); }, tok = (h, t, v) => { const o = ac.createOscillator(), k = ac.createGain(); o.frequency.value = h; k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(v, t + .02); k.gain.exponentialRampToValueAtTime(.0008, t + 2.4); o.connect(k).connect(g); o.start(t); o.stop(t + 2.5); };
  Geluid.demp(.3); const maat_ = () => { if (!mz || ac.state !== 'running') return; vt = max(vt, ac.currentTime + .05); while (vt < ac.currentTime + 5) { const A = AKK[i++ % 4]; for (const h of A) toon_(h, vt, 5.6, h < 150 ? .16 : .085, h < 150 ? 'triangle' : 'sine'); for (let q = 0; q < 3; q++) if (random() < .75) tok(HOOG[random() * 5 | 0], vt + .6 + q * 1.3 + random() * .25, .1); vt += 4.4; } }; mz = {g, k: setInterval(maat_, 1200)}; maat_(); }

// ---------------------------------------------------------------- meters: alleen horen als er iets verandert
const nu = () => performance.now();
let sk = 0, st = -1e9; // straling: rustig, licht, sterk, fel
function straling(x) { const g = [.12, .4, .75]; let k = sk; while (k < 3 && x > g[k] * 1.12) k++; while (k > 0 && x < g[k - 1] * .8) k--; if (k === sk || nu() >= st && nu() - st < 9000) return; const omhoog = k > sk; sk = k; st = nu(); if (k) speel('stralen', {p: k - 1, v: omhoog ? 1 : .6}); }
let zk = -1, zt = -1e9; // metaalzoeker: een stap dichterbij of verder weg
function zoeker(x) { const k = klem(x * 7 | 0, 0, 6); if (k === zk || nu() >= zt && nu() - zt < 7000 && !(k > zk && k > 4 && nu() - zt > 1500)) return; const dichter = k > zk; zk = k; zt = nu(); speel('zoek', {p: k, v: dichter ? 1 : .45}); }

const SOORT = ['vondst', 'opdracht', 'bestelling', 'niveau', 'dier', 'ster'];
return {speel, reken, haal, warm, eind, LUCHT, opzij, wereld, klaarzet, reus, basis, sfeer, hol, wind, muziek, straling, zoeker, teller, wek,
  kern: () => op() ? {ac, uit: buiten} : null, kanaal: () => kern_() && {ac, hoofd, buiten, eigen: !!W}, get toestand() { return ac?.state || 'geen'; }, get W() { return W; }, get plaats() { return plaats; }, get rekent() { return rekent; }, get bewaard() { let n = 0; for (const x of la.values()) n += x.length; return [la.size, n * 4]; },
  vol(x) { vol_ = x; if (hoofd) hoofd.gain.value = .5 * x * aan; }, stilte(a) { stil_ = a; if (ac) a ? ac.suspend() : wek(); },
  zet(a) { aan = !!a; try { localStorage.setItem('sterren.klank', a ? '1' : '0'); } catch {} if (hoofd) hoofd.gain.value = .5 * vol_ * aan; if (ac) aan ? wek() : ac.suspend(); }, get aan() { return aan; },
  // de vier tonen van het begin, en losse tonen uit dezelfde familie (a c d e g)
  motief: () => speel('motief'), signaal: n => speel('sein', {p: klem(n | 0, 0, 12)}),
  bodem(k) { if (W && Klanken.KL['stap_' + k]) { W.bodem = k; warm([['stap_' + k]]); } },
  // in een landing is dit een voetstap, overal anders een zachte knop
  stap(v = .4) { if (plaats !== 'veld' || !W) return speel('tik', {v: .5 + v * .5}); speel('stap_' + W.bodem, {v: v < .7 ? 1 : 1.25, r: v < .7 ? 1 : .9}); if (v >= .7) speel('neer', {v: v * .8}); },
  loop: v => { speel('stap_vloer', {v: .5 + v * .5, r: v > .7 ? .85 : 1}); }, knop: v => speel('tik', {v}),
  hak: (m, los) => speel('hak_' + Klanken.stof(m), {p: los ? 1 : 0}),
  klaar: (k = 'opdracht') => speel(SOORT.includes(k) ? k : 'opdracht'), binnen: (n = 0) => n > 0 ? speel('berg', {p: min(2, n - 1)}) : speel('zak'),
  water: () => speel('water'),
  ping: (m = 1) => speel('vind', {p: klem(round((m - .7) * 5), 0, 5)}), korrel: (p = 0) => speel('gruis', {p: klem(round(p * 4), 0, 4)}), toon: (f, l = .3) => speel('klok', {p: round(f), v: klem(.6 + l * .5, .6, 1.1)}),
  let: () => speel('let'), mis: () => speel('mis'), bouw: () => speel('bouw'), adem: () => speel('adem', {v: 1.3}), hijg: v => speel('hijg', {v: .5 + v * .6}), klik: v => speel('klik', {v: .5 + v * .5}), sis: v => speel('sis', {v: .5 + v * .5}), scan: () => speel('scan'), geiger: v => straling(v),
  barst: () => speel('barst'), dreun: v => speel('dreun', {v: .15 + v}), kraak: v => speel('kraak', {v: .3 + v * .8}), knars: v => speel('knars', {v}), graaf: v => speel('graaf', {v}), vleugel: v => speel('vleugel', {v}), boor: v => speel('boor', {v: .2 + v}), landen: () => speel('landen'), start: () => speel('start'), zang: v => speel('zang', {p: v ? 1 : 0, v: v ? 1.2 : .7})};
})();
