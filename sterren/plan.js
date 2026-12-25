// Plannen: kiezen waar je heen gaat en inpakken. Links de werelden, in het midden de plek zelf, rechts wat je moet weten en wat je meeneemt.
// De beelden in plan/*.webp zijn opnamen uit het spel (sterren-dev/planbeeld.py). Over wat er rondloopt staat hier bewust niets.
const Plan = (() => {
const $ = i => document.getElementById(i), {min, max, round, abs} = Math, t_ = BT.t; let App = null, b = null, l = [], k = 0, ga = null, acties = null;
const GAS = ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], sl = p => p.gas || p.wereld || p.bron || (p.hip ? 's' + p.hip : p.k);
const BEELD = new Set(['Moon', 'Mercury', 'Venus', 'Mars', 'Io', 'Europa', 'Ganymede', 'Callisto', 'Titan', 'Pluto', 'enceladus', 'ceres', 'bennu', 'psyche', 'miranda', 's71683', 's21421', 's27989', 's65474', 's24436', 's32349', 's91262']), VAL = {ster: 's21421', rood: 's21421', blauw: 's65474', puin: 'psyche', ijs: 'Pluto'};
const beeld = p => { const i = p.alarm ? '' : sl(p); return `plan/${BEELD.has(i) ? i : VAL[p.k] || 's91262'}.webp`; }, globe = p => Weet.BRONBEELD.has(p.bron) ? `<img src="plan/b-${p.bron}.webp" alt="">` : p.gas || p.wereld ? `<img src="tex/mini-${WERELD[p.gas || p.wereld].model}.webp" alt="">` : `<u style="background:${p.o?.c ? `radial-gradient(circle at 35% 35%,#fff,rgb(${p.o.c}) 45%,#0000 72%)` : 'radial-gradient(circle at 35% 35%,#b5a58f,#4a4038)'}"></u>`;
// de achtergrond onder het beeld krijgt de kleur van de wereld
const TINT = {Callisto: '#1e1c1a', Europa: '#1b1c1e', Ganymede: '#1e1d1a', Io: '#20170e', Mars: '#20140c', Mercury: '#1e1c1a', Moon: '#1d1d1e', Pluto: '#1f1815', Titan: '#201509', Venus: '#201607', miranda: '#151b1f', s71683: '#1c2430', bennu: '#1e1d1d', ceres: '#1c1d1e', enceladus: '#151b1f', psyche: '#1e1d1e', s21421: '#20110b', s24436: '#181e1e', s27989: '#20130c', s32349: '#19181f', s65474: '#1e1d1e', s91262: '#1e1e1e'};
const naam = p => Weet.naam(p);
// alles waar je heen kunt, in groepen
function lijst() {
  const w = Smid.bekend(), eigen = p => !p.bron || Smid.BRONNEN.includes(p.bron), gr = n => w.filter(p => eigen(p) && Smid.ring(p) === n), a = Smid.alarmPlek(), g = [];
  if (a) g.push(['plAlarm', [a]]); const vl = +Smid.s.vl || 0, sv = vl > 1 ? Signaal.volgende() : vl ? 'Mars' : 'Moon', top = w.find(p => Uitrusting.sleutel(p) === sv) || w.find(p => p.wereld === (vl ? 'Mars' : 'Moon')); if (top) g.push([!vl || sv === 'Mars' ? 'plBegin' : sv ? 'sgK' : 'plRaadK', [top]]); const bl = q => Blij.soort(q) && Blij.soort(q) !== 'lied' || q.hip === 71683; if (Smid.s.op1 && vl < 4) { if (vl > 1) g.push(['plBlij', ['bennu', 'Titan', 'ceres', 'enceladus'].map(n => w.find(p => (p.bron || p.wereld) === n)).filter(p => p && p !== top && Smid.haalt(p)).slice(0, 2)]); g.push(['plG0', ['Moon', 'Mars', 'Mercury'].map(n => w.find(p => p.wereld === n)).filter(p => p && p !== top).slice(0, 2)]); l = g.flatMap(q => q[1]); return g; } g.push(['plBlij', w.filter(p => bl(p) && p !== top)]); const nb = p => !bl(p) && p !== top; g.push(['plG0', gr(0).filter(nb)], ['plG1', gr(1).filter(nb)], ['plG2', GAS.map(i => ({gas: i, naam: App.obj['p:' + i].naam}))], ['plBijz', [...w.filter(p => !eigen(p) && nb(p)), ...Smid.bijzonder()]], ['plG3', gr(3).filter(nb)]); l = g.flatMap(q => q[1]); return g;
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
  const r = raad(p), P = Overleven.profiel(p), graf = Uitrusting.grafVan(p);
  const kop = recht() ? '' : `<div class="ptab" role="tablist">${['plT0', 'plT1b', 'plT2b'].map((q, i) => `<button role="tab" data-tab="${i}" aria-selected="${tab === i}">${t_(q)}</button>`).join('')}</div>`, gr = graf ? `<p class="pgraf">${t_('plGraf', {n: Object.entries(graf.tas).map(([i, n]) => `${n} ${Mineralen.L[i]?.n.toLowerCase()}`).join(', ')})}</p>` : '';
  if (!tab) return kop + tocht(p) + gr; if (tab === 2) return kop + kaarten(p);
  return `${kop}${gr}<h4>${recht() ? '' : t_('plMee')}<em>${t_('plVak', {n: Uitrusting.vol(), m: Uitrusting.vakken()})}</em></h4>${zak(p, r)}${setRij(P)}`;
}
// tik op een stuk om het in te pakken; eronder staat wat het doet en kun je het er weer uit halen
function zak(p, r) {
  const v = Uitrusting.keus(), V = Uitrusting.VOORRAAD, g = gekozen || r.find(q => !v[q]) || 'kit', n = (v[g] || 0) + (g === 'kit' ? 1 : 0), m = Uitrusting.kanErbij(g, p);
  return `<div class="pz">${Object.keys(V).map(q => { const a = (v[q] || 0) + (q === 'kit' ? 1 : 0); return `<button data-plus="${q}" class="${a ? 'ja' : ''} ${r.includes(q) && !v[q] ? 'raad' : ''} ${g === q ? 'nu' : ''}" aria-label="${t_('vr_' + q)}">${Uitrusting.teken(q)}<span>${t_('vk_' + q)}</span>${a ? `<b>${a}</b>` : ''}</button>`; }).join('')}</div>
  <div class="pzi"><span><b>${t_('vr_' + g)}</b><small>${Object.entries(V[g].k).map(([s, a]) => `<img src="ic/${s}.webp" alt="${t_(s)}">${Smid.heb(s) > 999 ? '' : Smid.heb(s) + '/'}${a}`).join(' ')}</small></span><button data-min="${g}" ${v[g] ? '' : 'disabled'} aria-label="min">−</button><b>${n}</b><button data-plus="${g}" class="${m ? 'dicht_' : ''}" aria-label="plus">+</button></div><p class="pt uitleg">${melding ? `<b>${melding}</b>` : t_('vt_' + g)}</p>`; }
function setRij(P) { const l = Object.keys(Uitrusting.SETS).filter(Uitrusting.heeftSet); return l.length ? `<div class="pst">${l.map(q => `<button data-set="${q}" aria-pressed="${Uitrusting.set() === q}" style="--c:${Uitrusting.SETS[q].c}"><i></i>${t_('set_' + q)}${P.set === q ? ' ★' : ''}</button>`).join('')}</div>` : ''; }
// de drie soorten tochten, en in gewone woorden hoe het er is. Het getal staat achter een tik
const TI = {verzamel: 'M8 7V5a4 4 0 018 0v2M5 9a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2zM5 13h14', ontdek: 'M12 3a9 9 0 100 18 9 9 0 000-18zM15.500 8.500l-2 5-5 2 2-5z', expeditie: 'M12 3v10M8 9l4 4 4-4M5 14l2 6h10l2-6M9 17h6'};
const stand = q => t_('lv' + q.o), kiesT = p => tochtK && tochtK[0] === p.naam ? tochtK[1] : Tocht.raad(p), recht = () => Scherm.H() > Scherm.W();
const PIJL = '<svg class="pijl" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TAS = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M9 6V5a3 3 0 016 0v1M6 11a5 5 0 015-5h2a5 5 0 015 5v8a2 2 0 01-2 2H8a2 2 0 01-2-2zM9 14h6v4H9zM10 10h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// hoe lang je het volhoudt. Is het te gevaarlijk, dan staat erbij wat je eraan kunt doen
function tijd(p, sch, st) {
  if (st < 2) return `<p class="ptd o${st}">${t_('plTijd' + st, {n: Aankomst.duur(sch)})}</p>`; const m = l.find(q => q.wereld === 'Mars'), beter = m && m.naam !== p.naam && Smid.haalt(m) && Overleven.schat(m).t > sch * 1.3;
  return `<div class="pwaar"><p>${t_('plZwaar', {n: Aankomst.duur(sch)})}</p><div><button data-pak="1">${t_('plPak')}</button>${beter ? `<button data-naar="Mars">${t_('plEerst', {n: naam(m)})}</button>` : ''}</div></div>`;
}
const SLOTJE = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 11V8a5 5 0 0110 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>';
const leeg = p => `<div class="pwaar tank"><p>${t_('plLeegT', {n: naam(p)})}</p></div>`;
// de kaarten met alles over deze plek (weet.js). De vreemde vondst en de gevaren komen van hier, want die hangen van je pak af
const kaarten = p => Weet.kaarten(p, b, p.gas ? {} : {uniek: uniek(p), gevaar: `<div class="pgs">${Overleven.gevaren(p).sort((a, c) => c.o - a.o || c.f - a.f).map(gevaarRij).join('')}</div><h4>${t_('plDoen')}</h4><ul>${doen(p).map(q => `<li>${q}</li>`).join('')}</ul>`});
const slot = p => `<div class="pslot"><b>${t_('plSlot', {n: p.slot})}</b><p>${t_('plSlotT', {n: Niveau.nu()})}</p></div>`;
// bij een blije tocht is er geen gevaar: dan geen waarschuwingen en geen tijd
const schat = p => Blij.soort(p) && kiesT(p) === 'blij' ? {...Overleven.schat(p), t: 9999} : Overleven.schat(p);
function tocht(p) {
  const w = [...Overleven.gevaren(p)].sort((a, c) => c.o - a.o || c.f - a.f).slice(0, 4), sch = schat(p).t, st = Aankomst.stand(sch), R = recht(), eerst = Tocht.eerste(p);
  const lv = `<h4>${t_('plAangek')}</h4>${eerst || st > 1 ? '' : tijd(p, sch, st)}<div class="lvs">${w.map((q, i) => `<button class="o${q.o}" data-lv="${i}">${Overleven.I[q.i]}<span>${t_(q.n)} <b>${getal === i && q.w ? q.w : stand(q)}</b></span></button>`).join('')}</div>`;
  const sm = R ? '' : `<div class="smal"><b>${naam(p)}</b><p>${Weet.van(p).z}</p>${Weet.insigne(p)}</div>`, wt = Weet.strook(p), let_ = `${Smid.haalt(p) ? '' : leeg(p)}${st > 1 && !eerst ? tijd(p, sch, st) : ''}`;
  if (p.slot) return `${sm}${wt}${slot(p)}`; if (eerst) return `${sm}${wt}<div class="peerst"><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="${TI.ontdek}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><p><b>${t_('plEersteK')}</b>${t_('tdEerste')}</p></div>${lv}`; const k = kiesT(p), r = Tocht.raad(p);
  return `${sm}${wt}<div class="tks${Blij.soort(p) ? ' blij' : ''}" role="radiogroup" aria-label="${t_('tk_kop')}">${Blij.tochten(p).map(q => q === 'blij' ? `<button role="radio" class="blij" data-tocht="blij" aria-checked="${k === q}">${Blij.icoon(p, 44)}<b>${Blij.doet(p)}</b><small>${Blij.krijgt(p)}</small></button>` : `<button role="radio" data-tocht="${q}" aria-checked="${k === q}"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="${TI[q]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${t_('tk_' + q)}${r === q ? ` <i>${t_('tk_raad')}</i>` : ''}</b><em>${t_('tmOngeveer', {n: Tocht.minuten(q)})}</em><small>${Tocht.doelTekst(p, q)}</small></button>`).join('')}</div>${k === 'blij' ? Blij.record(p) ? `<p class="tkd">${Blij.record(p)}</p>` : '' : `<p class="tkd">${Tocht.doelTekst(p, k)}</p>`}${let_}${k === 'blij' ? '' : lv}`; }
// een gasreus: dezelfde weetjes en kaarten, en wat je ballon daar doet
const gasInfo = (p, haalt) => { const kop = recht() ? '' : `<div class="ptab" role="tablist">${[['plT0', 0], ['plT2b', 2]].map(([q, i]) => `<button role="tab" data-tab="${i}" aria-selected="${tab === i}">${t_(q)}</button>`).join('')}</div>`; return kop + (tab === 2 ? kaarten(p) : Weet.strook(p) + (haalt ? '' : leeg(p)) + `<p class="pt">${t_('rzp_' + p.gas)}</p>` + Reuzen.plan(p.gas)); };
let gekozen = '', melding = '', tab = 0, tochtK = null, getal = -1;
// het grote beeld. Een landing: een opname uit het spel. Een gasreus: de planeet zelf, die langzaam draait. Een ster: een gloed
const GASB = {Jupiter: 'jupiter', Saturn: 'saturn', Uranus: 'uranus', Neptune: 'neptune'};
function achter(e, p) {
  const br = Weet.BRONBEELD.has(p.bron), url = p.alarm ? 'alarm' : br ? p.bron : p.gas ? p.gas : beeld(p), f = [...e.querySelectorAll('.pf')]; if (f.at(-1)?.url === url) return; const n = document.createElement('div'); n.className = 'pf'; n.url = url;
  if (p.alarm) n.innerHTML = '<div class="pgloed knal"></div>'; else if (br) n.innerHTML = `<div class="bbol" style="background-image:url(plan/b-${p.bron}.webp)"></div>`; else if (p.gas) n.innerHTML = `<div class="gbol ${p.gas}" style="--b:url(tex/${GASB[p.gas]}.jpg)">${p.gas === 'Saturn' ? '<s></s>' : ''}<i></i>${p.gas === 'Saturn' ? '<s class="voor"></s>' : ''}</div>`; else n.style.backgroundImage = `url(${url})`;
  e.querySelector('.ps').before(n); if (f.length) setTimeout(() => f.forEach(x => x.remove()), 600);
}
// alleen wat verandert wordt opnieuw neergezet, zodat de rij blijft staan waar je hem liet
const zet = (e, h) => { if (e.h_ !== h) { e.h_ = h; e.innerHTML = h; return true; } };
function teken(scr) {
  const g = lijst(), p = l[k] || l[0], e = $('bplan'), R = recht(), grond = !p.gas; if (!grond && tab === 1) tab = 0; const goed = +Smid.s.vl ? 'Mars' : 'Moon', s = grond ? schat(p) : null, zw = grond && s.t < 240 && !Tocht.eerste(p), wt = Smid.water(p), gas = !!p.gas, haalt = Smid.haalt(p), t = round(Smid.tank()), kanT = min(Smid.heb('ijs'), Math.ceil((Smid.ruimte() - t) / Smid.PERWATER)), kost = Smid.vlucht(p), kanW = Reuzen.kanTanken();
  let i = -1, in_ = e.querySelector('.pin'); if (!in_) { e.innerHTML = `<div class="ps"></div><div class="pin"><div class="pk"></div><div class="pl" role="listbox"></div><div class="pinf"></div><div class="pb"></div><button class="rond" data-dicht="1" aria-label="${t_('dicht')}"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>`; in_ = e.querySelector('.pin'); }
  const D = q => in_.querySelector(q); e.className = (R ? 'recht' : 'plat') + (gas ? ' gasr' : ''); in_.dataset.t = tab; achter(e, p); e.style.setProperty('--w', grond && !p.alarm && !Weet.BRONBEELD.has(p.bron) ? TINT[beeld(p).slice(5, -5)] || '#0a1216' : '#04060a');
  zet(D('.pl'), g.map(([n, q]) => q.length ? `<section><h5>${t_(n)}</h5><div>${q.map(x => { i++; const gv = !x.gas && !x.slot, m = gv && !Blij.soort(x) ? stip(Overleven.schat(x).t) : 0; return `<button role="option" data-i="${i}"${x.slot ? ' class="opslot"' : ''}>${x.alarm ? '<u class="ster"></u>' : globe(x)}<b>${naam(x)}</b>${x.slot ? `<em><span>${t_('plSlotK')} </span>${SLOTJE}${x.slot}</em>` : gv ? `<i class="o${m}"></i>` : ''}${Uitrusting.grafVan(x) && gv ? '<s></s>' : ''}</button>`; }).join('')}</div></section>` : '').join(''));
  for (const q of D('.pl').querySelectorAll('[data-i]')) q.setAttribute('aria-selected', +q.dataset.i === k);
  const W_ = Weet.van(p);
  zet(D('.pk'), R && tab ? `<button class="pterug" data-tab="0"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${naam(p)}</button>${tab === 1 ? `<h2>${t_('plT1b')}</h2>` : ''}` : `<p class="psrt">${W_.k}</p><h2 class="${naam(p).length > 15 ? 'lang' : ''}">${naam(p)}</h2><p class="prd">${W_.z}</p><div class="pkr">${Weet.insigne(p)}${R ? `<button class="pmeer" data-tab="2">${t_('wtMeer')}${PIJL}</button>` : ''}</div>`);
  if (zet(D('.pinf'), grond ? info(p) : gasInfo(p, haalt)) && tab === 2) Weet.luister(D('.pinf'));
  const T = Smid.ruimte(), na = max(0, t - kost);
  zet(D('.pb'), `<div class="ptank">${`<img src="ic/brandstof.webp" alt="${t_('brandstof')}">`}<span><b>${t_('tankVan', {n: t, m: Smid.ruimte()})}</b> <small>${t_('plKost', {n: kost})}${wt && haalt ? `, ${wt} ${t_('ijs').toLowerCase()}` : ''}</small><i class="pbalk ${haalt ? '' : 'op'}"><u style="width:${min(100, t / T * 100)}%"></u><u style="width:${min(100, na / T * 100)}%"></u></i></span>${kanT > 0 && t < T - 3 ? `<button data-tank="1">${t_('plTank')}<small>${kanT} ${t_('ijs').toLowerCase()}</small></button>` : kanW > 0 && t < T - 3 ? `<button data-tankw="1">${t_('rzTank')}<small>${kanW} ${t_('waterstof').toLowerCase()}</small></button>` : ''}</div>${grond && R && tab !== 1 && !p.slot ? `<button class="ptas" data-tab="1">${TAS}<span>${t_('plT1b')}</span><b>${Uitrusting.vol()}/${Uitrusting.vakken()}</b></button>` : ''}${grond && tab === 1 && s.t < 900 ? `<button class="pp" data-pak="1">${t_('plPak')}</button>` : ''}<button class="pga ${zw && !p.slot ? 'zw' : ''}" ${p.slot ? `data-naar="${goed}"` : haalt ? 'data-ga="1"' : 'data-naar="Moon"'}>${p.slot ? t_('plSlotG', {n: naam(l.find(q => q.wereld === goed))}) : haalt ? p.gas ? t_('rzVlieg') : t_(zw ? 'plGaD' : 'plGa') : t_('plNaarMaan')}</button>`);
  window.HemelScherm?.planBij(e, l, k);
  if (scr) { D('.pinf').scrollTop = 0; const q = D(`[data-i="${k}"]`), P = D('.pl'); if (q) { const a = q.getBoundingClientRect(), o = P.getBoundingClientRect(); if (R) P.scrollTo({left: P.scrollLeft + a.left - o.left - (o.width - a.width) / 2, behavior: scr === 1 || Instel.S.rust ? 'auto' : 'smooth'}); else if (a.top < o.top + 30 || a.bottom > o.bottom - 10) P.scrollTop += a.top - o.top - 60; } }
}
// wat je lied nodig heeft staat vooraan, tenzij je je vorige wereld nog niet af hebt
const a_ = () => l[0]?.alarm && l.length > 1 ? 1 : 0;
function open(app, doos, o) { App = app; b = doos; acties = o; gekozen = melding = ''; tab = 0; getal = -1; tochtK = null; lijst(); const w = Smid.s.lw && (+Smid.s.vl || 0) > 1 ? l.findIndex(p => p.naam === Smid.s.lw) : -1; k = w >= 0 && !(Signaal.heeft(Uitrusting.sleutel(l[w])) && Signaal.volgende()) ? w : a_(); $('bplan').hidden = false; $('basis').classList.add('metplan'); teken(1); }
addEventListener('resize', () => { if (!$('bplan').hidden && App) teken(1); });
const dicht = () => { if ($('bplan').hidden) return false; $('bplan').hidden = true; $('bplan').innerHTML = ''; $('basis').classList.remove('metplan'); return true; };
// de terugknop van de telefoon: eerst terug naar de tocht, dan pas dicht
const terug = () => { if (!$('bplan').hidden && recht() && tab) { tab = 0; teken(); return true; } return dicht(); };
function wissel(i) { if (i < 0 || i >= l.length || i === k) return; k = i; gekozen = melding = ''; getal = -1; Klank.stap?.(.4); teken(2); }
const naar = w => { const i = l.findIndex(p => p.wereld === w); if (i >= 0) { tab = 0; wissel(i); } };
// vegen over het grote beeld: de volgende of de vorige wereld
{ const e = $('bplan'); let x = 0, y = 0, t = 0; e.addEventListener('pointerdown', q => { t = recht() && !tab && q.target.closest('.pk') && !q.target.closest('button') ? 1 : 0; x = q.clientX; y = q.clientY; }); e.addEventListener('pointerup', q => { const d = q.clientX - x; if (t && abs(d) > 44 && abs(d) > abs(q.clientY - y) * 1.5) wissel(k + (d < 0 ? 1 : -1)); t = 0; }); }
function kies(n) { lijst(); const i = l.findIndex(p => p.naam === n); if (i >= 0) { k = i; gekozen = melding = ''; teken(1); } }
$('bplan').onclick = e => {
  const q = e.target.closest('button')?.dataset; if (!q) return; const p = l[k]; melding = '';
  if (q.hm) return HemelScherm.klik(e); if (q.krt) return Weet.spring($('bplan'), +q.krt); if (q.dicht) return dicht(); if (q.tab) { tab = +q.tab; return teken(tab || !recht() ? 2 : 0); } if (q.naar) return naar(q.naar); if (q.tocht) { tochtK = [p.naam, q.tocht]; Klank.stap?.(.4); return teken(); } if (q.lv != null) { getal = getal === +q.lv ? -1 : +q.lv; return teken(); } if (q.i != null) return wissel(+q.i);
  if (q.plus) { const m = Uitrusting.kanErbij(q.plus, p); gekozen = q.plus; if (m) { melding = m === 'vol' ? t_('plVolV') : t_('plDuur', {x: Object.keys(Uitrusting.VOORRAAD[q.plus].k).map(s => t_(s)).join(', ')}); Klank.stap?.(.2); } else { Uitrusting.erbij(q.plus, p); Klank.binnen(0); navigator.vibrate?.(12); } return teken(); }
  if (q.min) { gekozen = q.min; Uitrusting.eraf(q.min); Klank.stap?.(.3); return teken(); }
  if (q.set) { Uitrusting.draag(q.set); Klank.binnen(0); return teken(); } if (q.tank) { if (Smid.tanken()) Klank.binnen(2); return teken(); } if (q.tankw) { if (Reuzen.tanken()) Klank.binnen(2); return teken(); } if (q.romp) { if (Reuzen.sterker()) { Klank.bouw(); navigator.vibrate?.([20, 40, 30]); } else Klank.stap?.(.2); return teken(); } if (q.pak) { dicht(); return acties.pak(); }
  if (q.ga) { if (p.slot) return; if (!p.alarm) { Smid.s.lw = p.naam; Smid.bewaar(); } dicht(); if (p.gas) return acties.gas(p.gas); Tocht.kies(Tocht.eerste(p) ? null : kiesT(p)); acties.ga(p); }
};
return {open, dicht, terug, kies, teken: () => teken(), get aan() { return !$('bplan').hidden; }, get lijst() { return l; }, beeld, BEELD, globe};
})();
