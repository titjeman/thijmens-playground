// De gasreuzen als onderdeel van het spel: wat je er haalde, hoe diep je was, je oogstballonnen en de romp van je toestel.
// Geen beeld hier, dus de bot van 30 dagen gebruikt dezelfde regels. Het vliegen zelf staat in reusvlucht.js en reus.js.
// Opslag in Smid.s.rz: per reus {n: vluchten, g: geslaagd, d: diepste (0 tot 1,2), b: {d: diepte van de ballon, t en td: tot waar gas en diamant al zijn uitbetaald}}, en Smid.s.rzr: versterkte romp 0 t/m 3
const Reuzen = (() => {
const {min, max, floor, round, ceil} = Math, S = () => Smid.s, L = ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], DAG = 864e5, VOL = 3, PERGAS = 6, DIAM = {Uranus: 1, Neptune: 1};
const ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, getal = x => +x > 0 && isFinite(x) ? +x : 0;
function van(b) { const r = S().rz = ob(S().rz), q = r[b] = ob(r[b]); q.n = getal(q.n); q.g = getal(q.g); q.d = min(1.3, getal(q.d)); if (q.b) { q.b = ob(q.b); if (!getal(q.b.d)) q.b = null; else for (const k of ['t', 'td']) if (!(q.b[k] > 0 && q.b[k] <= Date.now())) q.b[k] = k === 'td' && q.b.t ? q.b.t : Date.now(); } return q; }
const gevlogen = () => L.some(b => ob(ob(S().rz)[b]).g > 0), ballonnen = () => L.filter(b => ob(ob(S().rz)[b]).b);
// trede 1 t/m 5: elke 200 meter dieper is een trede. Een diepere ballon levert meer
const trede = d => 1 + min(4, floor(max(0, d) * 5)), perDag = d => 1 + trede(d), diaPerDag = (b, d) => DIAM[b] && trede(d) >= 4 ? .5 : 0;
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
function klaar(b, v) { const q = van(b); q.n++; voor = null; const rec = v.goed && v.d > q.d + .005, eerst = v.goed && !q.g, u = {}; if (v.goed) { q.g++; q.d = max(q.d, round(v.d * 100) / 100); if (v.gas) u.waterstof = v.gas; if (v.dia) u.diamant = v.dia; for (const k in u) Productie.geef(k, u[k]); Productie.ronde?.(); Avond.zie('r:' + b); if (v.dia) Avond.zie('r:dia'); } if (v.gezien) Avond.zie('r:dier'); if (v.goed || !v.kort) Niveau.geef('land', v.goed ? .8 + min(1, v.d) * 1.1 : .3); Smid.bewaar(); return {u, rec, eerst, beter: v.goed && v.d >= .06 && beter(b, v.d)}; }

// ---- de romp van je toestel: dieper voor hij kraakt, en hij slijt trager
const ROMP = [{plaat: 6, waterstof: 15}, {staal: 5, waterstof: 30, diamant: 2}, {legering: 3, waterstof: 45, diamant: 6}], romp = () => min(3, floor(getal(S().rzr))), kostRomp = () => ROMP[romp()] || null, kanRomp = () => !!kostRomp() && Productie.kan(kostRomp());
function sterker() { if (!kanRomp()) return false; Productie.betaal(kostRomp()); S().rzr = romp() + 1; Niveau.geef('bouw', 20 * romp()); Smid.bewaar(); return true; }

// ---- wat er in het planscherm staat
const I = (k, n, t) => `<span class="rzg"><img src="ic/${k}.webp" alt="">${n}<small>${t}</small></span>`;
function plan(b, taal = BT.t) {
  const q = van(b), B = d => ReusVlucht.bar(b, -d * 1000), bar = d => taal('rzBar', {n: B(d) < 10 ? B(d).toFixed(1).replace('.', BT.en ? '.' : ',') : round(B(d))}), k = kostRomp(), i = inBallon(b);
  return `<div class="rzp"><h4>${taal('rzHaal')}</h4><div class="rzh">${I('waterstof', taal('waterstof'), taal('rzHw'))}${DIAM[b] ? I('diamant', taal('diamant'), taal('rzHd')) : ''}</div>
<div class="rzs"><div><small>${taal('rzDiepst')}</small><b>${q.d ? bar(q.d) : taal('rzNooit')}</b></div><div><small>${taal('rzBallon')}</small><b>${q.b ? taal('rzHangt', {b: bar(q.b.d)}) : taal('rzGeen')}</b>${q.b ? `<small>${taal('rzDag', {n: perDag(q.b.d)})}${i.w ? `, ${taal('rzIn', {n: i.w})}` : ''}</small>` : ''}</div></div>
<h4>${taal('rzRomp')}<em>${romp()}/3</em></h4><div class="rzr"><p>${taal(k ? 'rzRompT' : 'rzRompAf')}</p>${k ? `<button data-romp="1" class="${kanRomp() ? '' : 'dicht_'}">${taal('rzSterker')}<span>${Object.entries(k).map(([a, n]) => `<img src="ic/${a}.webp" alt="${taal(a)}">${min(Productie.heb(a), n)}/${n}`).join(' ')}</span></button>` : ''}</div></div>`;
}
// ---- het logboek. Wat verzonnen is, staat er zo
const ALLES = [...L, 'dier', 'dia'];
function boek() { const t = BT.t, l = ALLES.filter(k => Avond.heeft('r:' + k)); return l.length ? `<h3>${t('rzBoek')}<span>${l.length} ${t('rzVan')} ${ALLES.length}</span></h3><div class="vondst">${l.map(k => `<details><summary>${t('rzk_' + k)}${k === 'dier' ? `<em>${t('rzVerz')}</em>` : k === 'dia' ? `<em>${t('rzTheo')}</em>` : ''}</summary><p>${t('rzt_' + k)}</p></details>`).join('')}</div>` : ''; }
return {L, van, gevlogen, ballonnen, trede, perDag, diaPerDag, inBallon, inhoud, grens, leeg, hang, beter, start, terugboeken, kanTanken, tanken, PERGAS, klaar, ROMP, romp, kostRomp, kanRomp, sterker, plan, boek};
})();
window.Reuzen = Reuzen;
