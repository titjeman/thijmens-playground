// Plannen: kiezen waar je heen gaat en inpakken. Links de werelden, in het midden de plek zelf, rechts wat je moet weten en wat je meeneemt.
// De beelden in plan/*.webp zijn opnamen uit het spel (sterren-dev/planbeeld.py). Over wat er rondloopt staat hier bewust niets.
const Plan = (() => {
const $ = i => document.getElementById(i), {min, max, round} = Math, t_ = BT.t; let App = null, b = null, l = [], k = 0, ga = null, acties = null;
const GAS = ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], sl = p => p.gas || p.wereld || p.bron || (p.hip ? 's' + p.hip : p.k);
const BEELD = new Set(['Moon', 'Mercury', 'Venus', 'Mars', 'Io', 'Europa', 'Ganymede', 'Callisto', 'Titan', 'Pluto', 'enceladus', 'ceres', 'bennu', 'psyche', 's21421', 's27989', 's65474', 's24436', 's32349', 's91262']), VAL = {ster: 's21421', rood: 's21421', blauw: 's65474', puin: 'psyche', ijs: 'Pluto'};
const beeld = p => { const i = sl(p); return `plan/${BEELD.has(i) ? i : VAL[p.k] || 's91262'}.webp`; }, globe = p => p.gas || p.wereld ? `<img src="tex/mini-${WERELD[p.gas || p.wereld].model}.webp" alt="">` : `<u style="background:${p.o?.c ? `radial-gradient(circle at 35% 35%,#fff,rgb(${p.o.c}) 45%,#0000 72%)` : 'radial-gradient(circle at 35% 35%,#b5a58f,#4a4038)'}"></u>`;
const naam = p => p.naam.replace(/ \(.*/, ''), eenheid = p => Smid.bekend().some(q => q.naam === p.naam);
// alles waar je heen kunt, in groepen
function lijst() {
  const w = Smid.bekend(), gr = n => w.filter(p => Smid.ring(p) === n), a = Smid.alarm(), o = Avond.bestemming(Avond.dag()), g = [];
  if (a) g.push(['plAlarm', [{alarm: a, naam: a.n, t: a.t}]]); const mars = w.find(p => p.wereld === 'Mars'); if (mars) g.push(['plRaadK', [mars]]); g.push(['plG0', gr(0).filter(p => p !== mars)], ['plG1', gr(1)], ['plG2', GAS.map(i => ({gas: i, naam: App.obj['p:' + i].naam}))], ['plG3', gr(3)], ['plRoute', [{route: o, naam: naam(o)}]]); l = g.flatMap(q => q[1]); return g;
}
// wat je er kunt doen, zonder te verklappen wat er rondloopt
function doen(p) { const u = [], z = Expeditie.zwaarte(p), w = p.wereld || p.bron; if (Eigen.soort(p)) u.push(t_('ue_' + Eigen.soort(p))); if (w === 'Titan') u.push(t_('d_vlieg')); if (w === 'Europa') u.push(t_('d_geiser')); u.push(t_('d_kern')); return u; }
// voorraad die bij deze gevaren past
function raad(p) { const g = Overleven.gevaren(p), u = {}; for (const q of g) { if (q.i === 'koud' && q.o) u.warmte = q.o; if (q.i === 'warm' && q.o) u.koelte = q.o; if (q.i === 'dosis' && q.o) u.pil = q.o; if (q.i === 'druk' && q.o) u.kit = q.o; } const z = Expeditie.zwaarte(p); if (z) { u.fles = 1; u.cel = u.cel || (g.some(q => q.i === 'koud') ? 1 : 0); } if (z === 2) u.kist = 1; return Object.keys(u).filter(k => u[k]).sort((a, b) => u[b] - u[a]).slice(0, 4); }
const stip = t => t >= 600 ? 0 : t >= 240 ? 1 : 2;
const gevaarRij = q => `<div class="pg o${q.o}">${Overleven.I[q.i]}<span><b>${t_(q.n)}</b><small>${q.w || t_('oor' + q.o)}</small></span></div>`;
// wat je alleen hier krijgt: het gereedschap van de bezigheid en de vreemde vondst
function uniek(p) { const w = Eigen.soort(p), r = Nest.id(p), l = []; if (w && Bezig.SOORT[w]) l.push([Bezig.heeft(w), t_(Bezig.heeft(w) ? 'gerHeb' : 'gerNog', {n: t_('ger_' + w)}), t_('gert_' + w)]); if (r) l.push([Nest.heeft(r), Nest.heeft(r) ? t_('relHeb', {n: t_('rel_' + r)}) : t_('relNog'), '']); return l.length ? `<h4>${t_('plUniek')}</h4><div class="pun_">${l.map(([h, a, b]) => `<div class="${h ? 'ok' : ''}"><b>${h ? '✓ ' : ''}${a}</b>${b ? `<small>${b}</small>` : ''}</div>`).join('')}</div>` : ''; }
function info(p) {
  if (p.alarm) return `<p class="pt">${p.t}</p>`; if (p.route) return `<p class="pt">${t_('plRouteT', {n: naam(p.route)})}</p>`; if (p.gas) return `<p class="pt">${Basis.GAS[p.gas]}</p><p class="pt">${t_('plGasT')}</p>`;
  const v = Basis.volledig(p), nog = v.l.filter(q => !q[1]).length, r = raad(p), P = Overleven.profiel(p), graf = Uitrusting.grafVan(p);
  const min_ = Object.keys(Mineralen.lijst(p)).sort((a, c) => Mineralen.raar(c) - Mineralen.raar(a)).map(i => `<span class="pm_ ${Smid.ken(i) ? '' : 'on'}" style="--r:${Mineralen.RKL[Mineralen.raar(i)]}">${Smid.ken(i) && b ? `<img src="${Mineralen.plaatje(b, i)}" alt="">` : '<em>?</em>'}<b>${Smid.ken(i) ? Mineralen.L[i].n : t_('r_' + Mineralen.raar(i))}</b></span>`).join('');
  const kop = `<div class="ptab drie_">${['plT0', 'plT1b', 'plT2b'].map((q, i) => `<button data-tab="${i}" aria-pressed="${tab === i}">${t_(q)}</button>`).join('')}</div>`;
  if (!tab) return kop + tocht(p) + (graf ? `<p class="pgraf">${t_('plGraf', {n: Object.entries(graf.tas).map(([i, n]) => `${n} ${Mineralen.L[i]?.n.toLowerCase()}`).join(', ')})}</p>` : '');
  return `${kop}${tab === 2 ? '' : `${graf ? `<p class="pgraf">${t_('plGraf', {n: Object.entries(graf.tas).map(([i, n]) => `${n} ${Mineralen.L[i]?.n.toLowerCase()}`).join(', ')})}</p>` : ''}
  <h4>${t_('plMee')}<em>${t_('plVak', {n: Uitrusting.vol(), m: Uitrusting.vakken()})}</em></h4>${zak(p, r)}${setRij(P)}`}
  ${tab === 2 ? `${uniek(p)}<h4>${t_('plGevaar')}</h4><div class="pgs">${Overleven.gevaren(p).sort((a, c) => c.o - a.o || c.f - a.f).map(gevaarRij).join('')}</div><h4>${t_('plVind')}</h4><div class="pms">${min_}</div>
  <h4>${t_('plDoen')}</h4><ul>${doen(p).map(q => `<li>${q}</li>`).join('')}</ul>
  <h4>${nog ? t_('plOnb') : t_('plOnb0')}<em>${t_('compleet', {n: round(v.f * 100)})}</em></h4>` : ''}`;
}
// tik op een stuk om het in te pakken; eronder staat wat het doet en kun je het er weer uit halen
function zak(p, r) {
  const v = Uitrusting.keus(), V = Uitrusting.VOORRAAD, g = gekozen || r.find(q => !v[q]) || 'kit', n = (v[g] || 0) + (g === 'kit' ? 1 : 0), m = Uitrusting.kanErbij(g, p);
  return `<div class="pz">${Object.keys(V).map(q => { const a = (v[q] || 0) + (q === 'kit' ? 1 : 0); return `<button data-plus="${q}" class="${a ? 'ja' : ''} ${r.includes(q) && !v[q] ? 'raad' : ''} ${g === q ? 'nu' : ''}" aria-label="${t_('vr_' + q)}">${Uitrusting.teken(q)}${a ? `<b>${a}</b>` : ''}</button>`; }).join('')}</div>
  <div class="pzi"><span><b>${t_('vr_' + g)}</b><small>${Object.entries(V[g].k).map(([s, a]) => `<img src="ic/${s}.webp" alt="${t_(s)}">${Smid.heb(s) > 999 ? '' : Smid.heb(s) + '/'}${a}`).join(' ')}</small></span><button data-min="${g}" ${v[g] ? '' : 'disabled'} aria-label="min">−</button><b>${n}</b><button data-plus="${g}" class="${m ? 'dicht_' : ''}" aria-label="plus">+</button></div><p class="pt uitleg">${melding ? `<b>${melding}</b>` : t_('vt_' + g)}</p>`; }
function setRij(P) { const l = Object.keys(Uitrusting.SETS).filter(Uitrusting.heeftSet); return l.length ? `<div class="pst">${l.map(q => `<button data-set="${q}" aria-pressed="${Uitrusting.set() === q}" style="--c:${Uitrusting.SETS[q].c}"><i></i>${t_('set_' + q)}${P.set === q ? ' ★' : ''}</button>`).join('')}</div>` : ''; }
// de drie soorten tochten, en in gewone woorden hoe het er is. Het getal staat achter een tik
const TI = {verzamel: 'M8 7V5a4 4 0 018 0v2M5 9a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2zM5 13h14', ontdek: 'M12 3a9 9 0 100 18 9 9 0 000-18zM15.500 8.500l-2 5-5 2 2-5z', expeditie: 'M12 3v10M8 9l4 4 4-4M5 14l2 6h10l2-6M9 17h6'};
const stand = q => t_('lv' + q.o), kiesT = p => tochtK && tochtK[0] === p.naam ? tochtK[1] : Tocht.raad(p);
function tocht(p) {
  const w = [...Overleven.gevaren(p)].sort((a, c) => c.o - a.o || c.f - a.f).slice(0, 4), lv = `<h4>${t_('plAangek')}</h4><div class="lvs">${w.map((q, i) => `<button class="o${q.o}" data-lv="${i}">${Overleven.I[q.i]}<span>${t_(q.n)} <b>${getal === i && q.w ? q.w : stand(q)}</b></span></button>`).join('')}</div>`;
  const sch = Overleven.schat(p).t, st = Aankomst.stand(sch), sm = `<div class="smal"><b>${naam(p)}</b><p>${Tocht.reden(p)}</p><p class="ptd o${st}">${t_('plTijd' + st, {n: Aankomst.duur(sch)})}</p></div>`;
  if (Tocht.eerste(p)) return `${sm}<p class="pt">${t_('tdEerste')}</p>${lv}`; const k = kiesT(p), r = Tocht.raad(p);
  return `${sm}<div class="tks" role="radiogroup" aria-label="${t_('tk_kop')}">${Tocht.SOORT.map(q => `<button role="radio" data-tocht="${q}" aria-checked="${k === q}"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="${TI[q]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${t_('tk_' + q)}${r === q ? ` <em>${t_('tk_raad')}</em>` : ''}</b><em>${t_('tm_' + q)}</em><small>${Tocht.doelTekst(p, q)}</small></button>`).join('')}</div><p class="tkd">${Tocht.doelTekst(p, k)}</p>${lv}`; }
let gekozen = '', melding = '', tab = 0, tochtK = null, getal = -1;
function teken(scr) {
  const g = lijst(), p = l[k] || l[0], e = $('bplan'), oud = e.querySelector('.pinf')?.scrollTop || 0, oudL = e.querySelector('.pl')?.scrollTop || 0, grond = !p.alarm && !p.gas && !p.route, s = grond ? Overleven.schat(p) : null, zw = grond && s.t < 240, wt = grond ? Smid.water(p) : 0, haalt = !grond || Smid.haalt(p), t = round(Smid.tank()), w = Smid.heb('ijs'), kanT = min(w, Math.ceil((Smid.ruimte() - t) / Smid.PERWATER));
  let i = -1;
  // het beeld blijft staan als alleen de rest verandert, anders knippert het bij elke tik
  const url = grond ? beeld(p) : p.gas ? `tex/${WERELD[p.gas].model.replace('saturnbol', 'saturn')}.jpg` : 'plan/s91262.webp'; let f = [...e.querySelectorAll('.pf')].at(-1), in_ = e.querySelector('.pin'); if (!in_) { e.innerHTML = '<div class="pf"></div><div class="ps"></div><div class="pin"></div>'; f = e.querySelector('.pf'); in_ = e.querySelector('.pin'); } if (f.url !== url) { const nw = f.cloneNode(); nw.url = url; nw.style.backgroundImage = `url(${url})`; f.after(nw); setTimeout(() => { for (const x of [...e.querySelectorAll('.pf')].slice(0, -1)) x.remove(); }, 600); }
  in_.innerHTML = `<div class="pl">${g.map(([n, q]) => q.length ? `<h5>${t_(n)}</h5>${q.map(x => { i++; const gv = !x.alarm && !x.gas && !x.route, m = gv ? stip(Overleven.schat(x).t) : 0; return `<button data-i="${i}" aria-pressed="${i === k}">${x.alarm || x.route ? '<u class="ster"></u>' : globe(x)}<b>${naam(x)}</b>${gv ? `<i class="o${m}"></i>` : ''}${Uitrusting.grafVan(x) && !x.gas && !x.route && !x.alarm ? '<s></s>' : ''}</button>`; }).join('')}` : '').join('')}</div>
  <div class="pk"><h2>${naam(p)}</h2>${grond ? `<p class="prd">${Tocht.reden(p)}</p><p class="ptd o${Aankomst.stand(s.t)}">${t_('plTijd' + Aankomst.stand(s.t), {n: Aankomst.duur(s.t)})}</p>` : ''}</div>
  <div class="pinf">${info(p)}</div>
  <div class="pb"><div class="ptank"><img src="ic/brandstof.webp" alt="${t_('brandstof')}"><span><b>${t}%</b><small>${grond ? t_('plKost', {n: Smid.vlucht(p)}) + (wt && haalt ? `, ${wt} ${t_('ijs')}` : '') : ''}</small></span>${kanT > 0 && t < Smid.ruimte() - 3 ? `<button data-tank="1">${t_('plTank')}<small>${kanT} ${t_('ijs')}</small></button>` : ''}</div>${grond && tab === 1 && s.t < 900 ? `<button class="pp" data-pak="1">${t_('plPak')}</button>` : ''}<button class="pga ${zw ? 'zw' : ''}" data-ga="1" ${haalt ? '' : 'disabled'}>${haalt ? p.gas ? t_('plDuik') : t_(zw ? 'plGaD' : 'plGa') : t_('plLeeg')}</button></div>
  <button class="rond" data-dicht="1" aria-label="${t_('dicht')}"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`;
  window.HemelScherm?.planBij(e, l, k); e.querySelector('.pinf').scrollTop = scr ? 0 : oud; e.querySelector('.pl').scrollTop = oudL; if (scr === 1) e.querySelector(`[data-i="${k}"]`)?.scrollIntoView({block: 'nearest'});
}
function open(app, doos, o) { App = app; b = doos; acties = o; gekozen = melding = ''; tab = 0; getal = -1; tochtK = null; lijst(); if (Smid.s.lw && (+Smid.s.vl || 0) > 1) { const i = l.findIndex(p => p.naam === Smid.s.lw); if (i >= 0) k = i; } else k = max(0, l.findIndex(p => p.wereld === ((+Smid.s.vl || 0) ? 'Mars' : 'Moon'))); $('bplan').hidden = false; $('basis').classList.add('metplan'); teken(1); }
const dicht = () => { if ($('bplan').hidden) return false; $('bplan').hidden = true; $('bplan').innerHTML = ''; $('basis').classList.remove('metplan'); return true; };
function kies(n) { lijst(); const i = l.findIndex(p => p.naam === n); if (i >= 0) { k = i; gekozen = melding = ''; teken(1); } }
$('bplan').onclick = e => {
  const q = e.target.closest('button')?.dataset; if (!q) return; const p = l[k]; melding = '';
  if (q.dicht) return dicht(); if (q.tab) { tab = +q.tab; return teken(2); } if (q.tocht) { tochtK = [p.naam, q.tocht]; Klank.stap?.(.4); return teken(); } if (q.lv != null) { getal = getal === +q.lv ? -1 : +q.lv; return teken(); } if (q.i != null) { k = +q.i; gekozen = ''; getal = -1; Klank.stap?.(.4); return teken(2); }
  if (q.plus) { const m = Uitrusting.kanErbij(q.plus, p); gekozen = q.plus; if (m) { melding = m === 'vol' ? t_('plVolV') : t_('plDuur', {x: Object.keys(Uitrusting.VOORRAAD[q.plus].k).map(s => t_(s)).join(', ')}); Klank.stap?.(.2); } else { Uitrusting.erbij(q.plus, p); Klank.binnen(0); navigator.vibrate?.(12); } return teken(); }
  if (q.min) { gekozen = q.min; Uitrusting.eraf(q.min); Klank.stap?.(.3); return teken(); }
  if (q.set) { Uitrusting.draag(q.set); Klank.binnen(0); return teken(); } if (q.tank) { if (Smid.tanken()) Klank.binnen(2); return teken(); } if (q.pak) { dicht(); return acties.pak(); }
  if (q.ga) { if (!p.alarm && !p.route) { Smid.s.lw = p.naam; Smid.bewaar(); } dicht(); if (p.alarm) return acties.alarm(); if (p.route) return acties.route(); if (p.gas) return acties.gas(p.gas); Tocht.kies(Tocht.eerste(p) ? null : kiesT(p)); acties.ga(p); }
};
return {open, dicht, kies, teken: () => teken(), get aan() { return !$('bplan').hidden; }, get lijst() { return l; }, beeld, BEELD};
})();
