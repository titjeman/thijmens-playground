// De gasreuzen als onderdeel van het spel: wat je er haalde, hoe diep je was, je oogstballonnen en de romp van je toestel.
// Geen beeld hier, dus de bot van 30 dagen gebruikt dezelfde regels. Het vliegen zelf staat in reusvlucht.js en reus.js.
// Opslag in Smid.s.rz: per reus {n: vluchten, g: geslaagd, d: diepste (0 tot 1,2), b: {d: diepte van de ballon, t en td: tot waar gas en diamant al zijn uitbetaald}}, Smid.s.rzr: versterkte romp 0 t/m 4, en Smid.s.rzo: {vleugel, magneet, schild, kern}. Per reus ook e: {element: hoeveel je er ooit vond}
const Reuzen = (() => {
const {min, max, floor, round, ceil} = Math, S = () => Smid.s, L = ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], DAG = 864e5, VOL = 3, PERGAS = 6, DIAM = {Uranus: 1, Neptune: 1};
const ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, getal = x => +x > 0 && isFinite(x) ? +x : 0;
function van(b) { const r = S().rz = ob(S().rz), q = r[b] = ob(r[b]); q.n = getal(q.n); q.g = getal(q.g); q.d = min(ReusLagen.L[b].bodem, getal(q.d)); { const e = ob(q.e); q.e = {}; for (const k of ReusDiep.NIEUW) if (getal(e[k])) q.e[k] = floor(getal(e[k])); } if (q.b) { q.b = ob(q.b); if (!getal(q.b.d)) q.b = null; else for (const k of ['t', 'td']) if (!(q.b[k] > 0 && q.b[k] <= Date.now())) q.b[k] = k === 'td' && q.b.t ? q.b.t : Date.now(); } return q; }
const gevlogen = () => L.some(b => ob(ob(S().rz)[b]).g > 0), ballonnen = () => L.filter(b => ob(ob(S().rz)[b]).b);
// trede 1 t/m 5: elke 200 meter dieper is een trede. Een diepere ballon levert meer
const trede = d => 1 + min(4, floor(max(0, d) * 5)), perDag = d => 1 + trede(d), diaPerDag = (b, d) => DIAM[b] && trede(d) >= 3 ? .5 : 0;
// wat er in de ballon zit. Na drie dagen is hij vol, en dan wacht hij gewoon op je
const deel = t => min(VOL, max(0, Date.now() - t) / DAG), inBallon = b => { const q = van(b).b; return q ? {w: floor(deel(q.t) * perDag(q.d) + 1e-6), d: floor(deel(q.td) * diaPerDag(b, q.d) + 1e-6)} : {w: 0, d: 0}; };
const inhoud = () => ballonnen().reduce((a, b) => { const q = inBallon(b); a.w += q.w; a.d += q.d; return a; }, {w: 0, d: 0}), grens = () => ballonnen().reduce((a, b) => a + VOL * perDag(van(b).b.d), 0);
// alles in één tik naar je silo. Past het niet, dan blijft de rest in de tank
function leeg() {
  const u = {}, pak = (k, wil, q, klok, tempo) => { const n = min(wil, Proef.aan ? 1e6 : Productie.plek()); if (n < 1) return; q[klok] = Date.now() - max(0, deel(q[klok]) - n / tempo) * DAG; Productie.geef(k, n); u[k] = (u[k] || 0) + n; };
  for (const b of ballonnen()) { const q = van(b).b, i = inBallon(b); if (i.d) pak('diamant', i.d, q, 'td', diaPerDag(b, q.d)); if (i.w) pak('waterstof', i.w, q, 't', perDag(q.d)); }
  const n = (u.waterstof || 0) + (u.diamant || 0); if (n) { Niveau.geef('oogst', max(1, round(n / 4))); Smid.bewaar(); } return n ? u : null;
}
const hang = (b, d) => { const q = van(b); if (q.b && trede(q.b.d) >= trede(d)) return false; if (q.b) leeg(); const eerste = !ballonnen().length; q.b = {d: round(d * 100) / 100, t: Date.now(), td: Date.now()}; if (eerste) maakPlek(); Smid.bewaar(); return true; }, beter = (b, d) => { const q = van(b); return !q.b || trede(d) > trede(q.b.d); };
// staat er een versiering waar de gastank komt? Die gaat netjes in je berging
function maakPlek() { const [x, z, r] = [5.6, 21.4, 2.1], l = Mooi.staat(), m = Mooi.berging(); for (let i = l.length - 1; i >= 0; i--) { const o = l[i]; if (Math.hypot(o.x - x, o.z - z) < r + (Mooi.L[o.k]?.r || 1)) { m[o.k] = (m[o.k] || 0) + 1; l.splice(i, 1); } } }

// ---- vertrekken: brandstof zoals bij elke vlucht. Lukt het openen niet, dan krijg je alles terug
let voor = null; const p = b => ({gas: b});
function start(b) { if (!Smid.haalt(p(b))) return false; const w = min(Smid.water(p(b)), Smid.heb('ijs')); Smid.tank(); voor = [S().tk, Smid.heb('ijs')]; if (w) S().m.ijs = Smid.heb('ijs') - w; S().tk = max(0, S().tk + w * Smid.PERWATER - Smid.vlucht(p(b))); Smid.bewaar(); return true; }
function terugboeken() { if (!voor) return; S().tk = voor[0]; S().m.ijs = voor[1]; S().tkt = Date.now(); voor = null; Smid.bewaar(); }
// tanken met waterstof, want dat is echte raketbrandstof. Eén is 6 procent van je tank
const kanTanken = () => max(0, min(Smid.heb('waterstof'), ceil((Smid.ruimte() - Smid.tank()) / PERGAS)));
function tanken() { const n = kanTanken(); if (n < 1) return 0; Productie.betaal({waterstof: n}); S().tk = min(Smid.ruimte(), S().tk + n * PERGAS); Smid.bewaar(); return n; }
// ---- thuis of niet. Mislukt: de lading van deze vlucht is weg, en verder niets
function klaar(b, v) { const q = van(b); q.n++; voor = null; const rec = v.goed && v.d > q.d + .005, eerst = v.goed && !q.g, u = {}, nw = []; if (v.goed) { q.g++; q.d = max(q.d, round(v.d * 100) / 100); if (floor(v.gas)) u.waterstof = floor(v.gas); if (v.dia) u.diamant = v.dia; const e = ob(v.e); for (const k in e) if (ReusDiep.NIEUW.includes(k) && getal(e[k])) u[k] = e[k]; for (const k in u) Productie.geef(k, u[k]); Productie.ronde?.(); Avond.zie('r:' + b); if (v.dia) Avond.zie('r:dia'); for (const k of ReusDiep.E[b]) if (u[k]) { if (!q.e[k]) nw.push(k); q.e[k] = (q.e[k] || 0) + u[k]; Avond.zie('r:e_' + k); } } if (v.school) Avond.zie('r:school'); if (v.kwal) Avond.zie('r:kwal'); if (v.gezien) Avond.zie('r:dier'); if (v.goed || !v.kort) Niveau.geef('land', v.goed ? .8 + min(1, v.d) * 1.1 : .3); Smid.bewaar(); return {u, nw, rec, eerst, beter: v.goed && v.d >= .06 && beter(b, v.d)}; }

// ---- je toestel verbeteren. Elke stap vraagt het element van de laag die je nu net haalt, en opent zo de volgende
// romp: dieper voor hij kraakt. vleugel: krapper draaien en sneller klimmen. magneet: gas en elementen komen naar je toe. schild: vangt een klap op en laadt weer bij. kern: stoot die bijna meteen weer klaar is
const DEEL = {
  romp: [{plaat: 6, ammoniakijs: 6}, {staal: 5, zwavelijs: 8}, {legering: 3, zwavelijs: 6, diamant: 4}, {legering: 5, helium3: 8, diamant: 4, diamantboor: 1}],
  vleugel: [{plaat: 5, methaanijs: 6}, {staal: 5, helium3: 4}], magneet: [{plaat: 4, waterstof: 25, zwavelijs: 5}, {kabel: 4, diamant: 5}], schild: [{glas: 6, zwavelijs: 6}, {lens: 1, helium3: 5}], kern: [{staal: 4, kernvonk: 6}]};
const romp = () => min(DEEL.romp.length, floor(getal(S().rzr))), trap = k => k === 'romp' ? romp() : min(DEEL[k].length, floor(getal(ob(S().rzo)[k]))), kostDeel = k => DEEL[k][trap(k)] || null, kanDeel = k => !!kostDeel(k) && Productie.kan(kostDeel(k)), delen = () => ({vleugel: trap('vleugel'), magneet: trap('magneet'), schild: trap('schild'), kern: trap('kern')});
function koopDeel(k) { if (!DEEL[k] || !kanDeel(k)) return false; Productie.betaal(kostDeel(k)); if (k === 'romp') S().rzr = romp() + 1; else { const n = trap(k) + 1; (S().rzo = ob(S().rzo))[k] = n; } Niveau.geef('bouw', 20 * trap(k)); Smid.bewaar(); return true; }
const ROMP = DEEL.romp, kostRomp = () => kostDeel('romp'), kanRomp = () => kanDeel('romp'), sterker = () => koopDeel('romp');
// vier versieringen die je nergens koopt: je maakt ze van wat je beneden vond. Ze komen klaar te liggen bij Versieren
const MOOI = {zeslamp: {plaat: 4, ammoniakijs: 8}, stormglas: {glas: 5, zwavelijs: 8}, kristaltuin: {glas: 4, methaanijs: 8}, kernster: {staal: 4, kernvonk: 3}};
const kanMooi = k => !!MOOI[k] && Productie.kan(MOOI[k]); function maakMooi(k) { if (!kanMooi(k)) return false; Productie.betaal(MOOI[k]); const m = Mooi.berging(); m[k] = (m[k] || 0) + 1; (S().mk ??= {})[k] = 1; Niveau.geef('bouw', 25); Smid.bewaar(); return true; }
const kent = k => L.some(b => ob(ob(ob(S().rz)[b]).e)[k] > 0) || k === 'diamant' && Avond.heeft('r:dia'); // al eens gevonden, waar dan ook

// ---- wat er in het planscherm staat
// de lagen onder elkaar, zoals je er doorheen valt. Wat je nog niet vond is een vraagteken, en een slotje zegt hoe sterk je romp daar moet zijn
const pijl = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 11V8a5 5 0 0110 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>';
const stip = (n, m) => `<i class="rzst">${Array.from({length: m}, (_, i) => `<b${i < n ? ' class="aan"' : ''}></b>`).join('')}</i>`;
const kost = k => Object.entries(k).map(([a, n]) => `<span class="${Productie.heb(a) >= n ? 'ja' : ''}"><img src="ic/${a}.webp" alt="${BT.t(a)}">${min(Productie.heb(a), n)}/${n}</span>`).join('');
// per laag wat er te halen is: ook voor andere schermen
const lagen = b => ReusDiep.E[b].map((k, i) => ({k, i, van: ReusLagen.L[b].top[i], tot: ReusLagen.L[b].tot(i), bekend: (van(b).e[k] || 0) > 0 || kent(k), hier: van(b).e[k] || 0, romp: ReusLagen.L[b].nodig[i], open: romp() >= ReusLagen.L[b].nodig[i]}));
function plan(b, taal = BT.t) {
  const q = van(b), B = d => ReusVlucht.bar(b, -d * 1000), bar = d => taal('rzBar', {n: B(d) < 10 ? B(d).toFixed(1).replace('.', BT.en ? '.' : ',') : round(B(d))}), i = inBallon(b);
  const rij = lagen(b).map(l => `<li style="--k:${ReusLagen.L[b].k[l.i]}" class="${l.open ? '' : 'opslot'}">${l.bekend ? `<img src="ic/${l.k}.webp" alt="">` : '<u>?</u>'}<div><b>${l.bekend ? taal(l.k) : '???'}</b><small>${bar(l.van)}</small></div><i class="rzw" aria-hidden="true">${'<b></b>'.repeat(l.i + 1)}</i>${l.open ? l.hier ? `<em>${l.hier}×</em>` : '<em></em>' : `<em class="slot">${pijl}${stip(l.romp, l.romp)}</em>`}</li>`).join('');
  const D_ = {bliksem: '<path d="M13 2L5 13h5l-2 9 9-12h-5z" fill="#ffd45c"/>', surf: '<path d="M2 15c4-7 8-7 11-2s6 4 9 0M2 20c4-7 8-7 11-2s6 4 9 0" fill="none" stroke="#ffd45c" stroke-width="2.4" stroke-linecap="round"/>', kou: '<path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10" fill="none" stroke="#bfeaff" stroke-width="2.4" stroke-linecap="round"/>', lift: '<path d="M2 9c6-1 7 3 10 3s4-4 10-3c-3 2-5 6-10 6S5 11 2 9zM12 17v5m-3-3l3 3 3-3" fill="none" stroke="#8fd0ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'}[ReusLagen.L[b].daad];
  const deel = Object.keys(DEEL).map(k => { const c = kostDeel(k), t = trap(k); return `<button data-rzd="${k}" ${c ? '' : 'disabled'} class="${c && !kanDeel(k) ? 'dicht_' : ''}"><img class="rzi" src="ic/d_${k}.webp" alt=""><b>${taal('rzd_' + k)}</b>${stip(t, DEEL[k].length)}<small>${taal('rzdt_' + k)}</small>${c ? `<div class="rzk">${kost(c)}</div>` : ''}</button>`; }).join('');
  const mooi = Object.keys(MOOI).map(k => `<button data-rzm="${k}" class="${kanMooi(k) ? '' : 'dicht_'}"><b>${taal('m_' + k)}</b><div class="rzk">${kost(MOOI[k])}</div></button>`).join('');
  return `<div class="rzp" data-reus="${b}"><h4>${taal('rzLagen')}<span class="ov"><svg viewBox="0 0 24 24" width="26" height="26" role="img" aria-label="${taal('rzDaad_' + ReusLagen.L[b].daad)}">${D_}</svg></span></h4><ol class="rzl">${rij}${q.d ? `<li class="punt" style="top:${(diepPlek(b, q.d) * 100).toFixed(1)}%"></li>` : ''}</ol>
<div class="rzs"><div><small>${taal('rzDiepst')}</small><b>${q.d ? bar(q.d) : taal('rzNooit')}</b></div><div><small>${taal('rzBallon')}</small><b>${q.b ? taal('rzHangt', {b: bar(q.b.d)}) : taal('rzGeen')}</b>${q.b ? `<small>${taal('rzDag', {n: perDag(q.b.d)})}${i.w ? `, ${taal('rzIn', {n: i.w})}` : ''}</small>` : ''}</div></div>
<h4>${taal('rzToestel')}</h4><div class="rzd">${deel}</div><h4>${taal('rzMooi')}</h4><div class="rzd mooi">${mooi}</div></div>`;
}
// waar een diepte op de even hoge rijen valt (0 tot 1)
const diepPlek = (b, d) => { const Q = ReusLagen.L[b], i = max(0, ReusLagen.laag(b, d)); return (i + min(1, (d - Q.top[i]) / Q.dik(i))) / Q.n; };
// de knoppen van het planscherm voor de onderdelen en de versieringen (het scherm zelf staat in plan.js)
if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', e => {
  const q = e.target.closest?.('.rzp [data-rzd],.rzp [data-rzm]'); if (!q) return; const p = q.closest('.rzp'), k = q.dataset.rzd || q.dataset.rzm, ok = q.dataset.rzd ? koopDeel(k) : maakMooi(k); if (!ok) { Klank.stap?.(.2); q.classList.remove('nee'); void q.offsetWidth; q.classList.add('nee'); return; }
  Klank.bouw(); navigator.vibrate?.([20, 40, 30]); const n = document.createElement('div'); n.innerHTML = plan(p.dataset.reus); const v = n.firstElementChild; p.replaceWith(v); v.querySelector(`[data-rzd="${k}"],[data-rzm="${k}"]`)?.classList.add('ja_');
});
// ---- het logboek. Wat verzonnen is, staat er zo
const ALLES = [...L, 'e_ammoniakijs', 'e_methaanijs', 'e_zwavelijs', 'e_helium3', 'dia', 'e_kernvonk', 'dier', 'kwal', 'school'], VERZ = ['dier', 'kwal', 'school', 'e_kernvonk'];
function boek() { const t = BT.t, l = ALLES.filter(k => Avond.heeft('r:' + k)); return l.length ? `<h3>${t('rzBoek')}<span>${l.length} ${t('rzVan')} ${ALLES.length}</span></h3><div class="vondst">${l.map(k => `<details><summary>${k.startsWith('e_') || k === 'dia' ? `<img src="ic/${k === 'dia' ? 'diamant' : k.slice(2)}.webp" alt="" width="30" height="30" style="vertical-align:middle;margin-right:8px">` : ''}${t(k.startsWith('e_') ? k.slice(2) : 'rzk_' + k)}${VERZ.includes(k) ? `<em>${t('rzVerz')}</em>` : k === 'dia' ? `<em>${t('rzTheo')}</em>` : ''}</summary><p>${t('rzt_' + k)}</p></details>`).join('')}</div>` : ''; }
return {L, DEEL, MOOI, trap, delen, kostDeel, kanDeel, koopDeel, kanMooi, maakMooi, kent, lagen, van, gevlogen, ballonnen, trede, perDag, diaPerDag, inBallon, inhoud, grens, leeg, hang, beter, start, terugboeken, kanTanken, tanken, PERGAS, klaar, ROMP, romp, kostRomp, kanRomp, sterker, plan, boek};
})();
window.Reuzen = Reuzen;
