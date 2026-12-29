// De echte hemel in het spel: alles wat je ervan ziet. Kaart op de infopagina, beloning na een vondst, het paneel op je basis, het sterrenboek en de weg heen en terug.
// Regels staan in hemel.js, vormen en licht in hemelbasis.js, tekst in hemelwoord.js, opmaak in hemel.css. Knoppen dragen data-hm="wat:waarde" en komen uit bij doe().
const HemelScherm = (() => {
const H = Hemel, $ = i => document.getElementById(i), t_ = BT.t, {round, min, max, ceil} = Math, UUR = 36e5; let App = null, uit = null, terugNaar = null, groep = 'beeld', les = 0;
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), ic = (k, c = '') => `<img class="ic ${c}" src="ic/${k}.webp" alt="">`;
const EN = {Moon: 'the Moon', Sun: 'the Sun'}, naam = o => BT.en ? EN[o.b] || (o.soort === 'planeet' ? o.b : o.soort === 'beeld' ? o.la : o.naam.replace(/ \(.*/, '')) : o.b === 'Moon' ? 'de maan' : o.b === 'Sun' ? 'de zon' : o.naam.replace(/ \(.*/, ''), Naam = o => { const n = naam(o).replace(/^(de|the) /, ''); return n[0].toUpperCase() + n.slice(1); };
const PN = {Moon: 'the Moon', Mars: 'Mars', Venus: 'Venus', Mercury: 'Mercury', enceladus: 'Enceladus', ceres: 'Ceres'}, pNaam = p => BT.en ? PN[p.wereld || p.bron] || p.wereld || p.naam : p.wereld === 'Moon' ? 'de maan' : p.naam.replace(/ \(.*/, ''), PNaam = p => { const n = pNaam(p).replace(/^(de|the) /i, ''); return n[0].toUpperCase() + n.slice(1); };
const klok = t => new Date(ceil(t / 6e5) * 6e5).toLocaleTimeString(BT.en ? 'en-GB' : 'nl-NL', {timeZone: Plek.tz, hour: '2-digit', minute: '2-digit'}), datum = t => new Date(t).toLocaleDateString(BT.en ? 'en-GB' : 'nl-NL', {timeZone: Plek.tz, day: 'numeric', month: 'long'}), W8 = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'], wind = a => BT.en ? W8[round(a / 45) % 8] : App.wind(a);
const staat = q => q?.nu ? t_('heNu') : q?.van ? t_('heVan', {t: klok(q.van)}) : '', foto = o => o.soort === 'planeet' && WERELD[o.b]?.model ? `<img class="bol" src="tex/mini-${WERELD[o.b].model}.webp" alt="">` : o.soort === 'beeld' ? HemelBasis.svg(o.k) : o.soort === 'diep' && DIEPDIEP[o.id.slice(2)]?.foto ? `<img class="rnd" src="tex/${DIEPDIEP[o.id.slice(2)].foto}" alt="">` : `<i class="punt_" style="--k:rgb(${o.c || (o.b === 'Sun' ? [255, 214, 120] : o.r?.c?.map(v => round(v * 255)) || [190, 214, 230])})"></i>`;
const mNaam = k => t_('m_' + k), mFoto = k => { const b = Mooi.L[k]?.beeld; if (b) return HemelBasis.svg(b); const p = Basis.sc && BasisWereld.plaatje('m', k); return p ? `<img src="${p}" alt="">` : ic(k === 'h_kijker' ? 'lens' : 'ster'); };
const inBasis = () => !$('basis').hidden, inSpel = () => !$('veld').hidden || !$('reis').hidden || !$('loop').hidden, voor = o => App.obj[o];

// ---- de kaart op de infopagina: wat betekent dit ding in het spel, en andersom
const REDEN = {laag: 'heLaag', dag: 'heDag', schemer: 'heDag', zwak: 'heZwak', zon: 'heZon'};
function reden(o, nee) { const q = nee === 'zwak' || nee === 'zon' ? null : H.boven(o); return t_(REDEN[nee] || 'heLaag') + (q?.kan && !q.nu || q?.kan && (nee === 'dag' || nee === 'schemer') ? ' ' + t_('heLaagT', {t: klok(q.van)}) : ''); }
const chips = (l, een) => `<div class="hchips">${l.map(p => `<button data-hm="plan:${esc(p.naam)}">${p.wereld ? `<img src="tex/mini-${WERELD[p.wereld].model}.webp" alt="">` : '<i></i>'}<b>${esc(een ? t_('heLand', {n: pNaam(p)}) : PNaam(p))}</b></button>`).join('')}</div>`;
const rijStempel = (o, tekst) => { const s = H.stempels(o); return `<div class="stp ${tekst ? 'met' : ''}">${s.map((v, i) => v === null ? tekst ? `<span class="niet"><i>${T3[i]}</i><b>${t_('hbG' + i)}</b><small>${t_('hbKanNiet')}</small></span>` : '' : `<span class="${v ? 'ja' : ''}"><i>${T3[i]}</i>${tekst ? `<b>${t_('hbG' + i)}</b>` : ''}</span>`).join('')}</div>`; };
const sv = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, T3 = [sv('M2 12s3.600-6 10-6 10 6 10 6-3.600 6-10 6S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z'), sv('M12 3c3.500 2.500 4.500 6 4.500 9.500L12 17l-4.500-4.500C7.500 9 8.500 5.500 12 3zM7.500 13L5 18l4-1.500M16.500 13l2.500 5-4-1.500M12 17v4'), sv('M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.300 15.300L21 21')];
function zieBlok(o) {
  if (o.b === 'Earth' || o.soort === 'sat' && o.nr !== 25544) return ''; if (o.b === 'Sun') return ''; const h = H.S(), al = h.av?.d === Avond.dag() && h.av.l.includes(o.id), e = H.echt(o); if (al) return `<p class="hal">✓ ${t_('heAl')}</p>`;
  return e.ja ? `<p>${t_(e.buis ? 'heVraagB' : 'heVraag', {n: esc(naam(o))})}</p><button class="leeg breed" data-hm="zie:${esc(o.id)}">${t_(e.buis ? 'heZieB' : 'heZie')}</button>` : e.nee === 'zwak' ? '' : `<p class="hz">${reden(o, e.nee)}</p>`;
}
const bijbehorend = o => o.soort === 'planeet' && !o.maan ? Smid.bekend().filter(p => H.ding(p) === o) : [];
function info(o) { // wordt aangeroepen als de uitleg van een ding net is opgebouwd
  if (!App || !o) return; const T = $('tekst'), ty = T?.querySelector('.ty'); if (!ty) return; const b = H.binnenRaak(o); if (b) uit = b; const u = uit && uit.o === o ? uit : null; uit = null; const spel = inSpel(), eigen = document.createElement('div'); eigen.className = 'hkaart'; eigen.onclick = klik;
  const p = !spel && H.landing(o), l = spel ? [] : bijbehorend(o).filter(q => q.o !== o), q = H.boven(p ? H.ding(p) || o : o), dub = q?.kan && (p || l.length), bk = H.beeldVan(o), bl = bk && voor('b:' + bk), er = bk && H.heeft('st_' + bk);
  if (u) { const e = document.createElement('div'); e.className = 'hbuit' + (u.nee ? ' nee' : ''); e.id = 'hbuit'; e.onclick = klik; e.innerHTML = buit(u); ty.after(e); if (!u.nee && !u.al) setTimeout(() => e.scrollIntoView({block: 'center', behavior: 'smooth'}), 900); }
  // vanavond extra: één smalle strook bovenaan, zodat je na het scannen meteen ziet waarom het loont. Alleen voor wie het spel speelt
  if (dub && l.length && Smid.s.vl > 0) { const e = document.createElement('div'); e.className = 'hstrook'; e.onclick = klik; e.innerHTML = `<p>${ic('ster')}<span>${t_('heStrip', {s: staat(q)})}</span></p>${chips(l)}`; (T.querySelector('.hbuit') || ty).after(e); }
  eigen.innerHTML = `<h3>${t_('heSpel')}</h3>${zieBlok(o)}${dub ? `<p class="hdub">${ic('ster')}<span><b>${t_('heDubbel')}.</b> ${staat(q)}.</span></p>` : p ? `<p>${t_('heGewoon')}</p>` : ''}${l.length && !(dub && Smid.s.vl > 0) ? chips(l) : ''}${bk ? `<p>${t_(er ? 'heBeeldJa' : o.soort === 'beeld' ? 'heBeeldNog' : 'heSterNog', {n: esc(naam(bl))})}</p>` : ''}${rijStempel(o, 1)}<div class="hkn">${p ? `<button class="vol" data-hm="plan:${esc(p.naam)}">${t_(p.hip ? 'heLandS' : 'heLand', {n: esc(pNaam(p))})}</button>` : ''}${spel ? '' : `<button class="leeg" data-hm="boek:">${t_('bp_boek')}</button>`}${inBasis() && !spel && o.b !== 'Earth' ? `<button class="leeg" data-hm="kijk:${esc(o.id)}">${t_('heKijk')}</button>` : ''}</div>`;
  if (o.b === 'Earth' || o.soort === 'sat' && o.nr !== 25544) return; (T.querySelector('.herken') || T.querySelector('.doe')).after(eigen);
}
// de beloning na een echte vondst
function buit(u) {
  if (u.nee) return `<p>${t_('heNietEcht', {r: reden(u.o, u.nee)})}</p>`; if (u.al) return `<p>✓ ${t_('heAl')}</p>`;
  return `<h3>${ic('ster')}${t_(u.binnen ? 'heBinnenOk' : 'heGevonden')}</h3>${u.binnen ? `<p>${t_('heBinnenT')}</p>` : ''}<div class="hloon">${u.licht ? `<span>${ic('licht')}${t_('heBuit', {n: 1})}</span>` : ''}${u.erv ? `<span>${ic('ster')}${t_('heErv', {n: u.erv})}</span>` : ''}</div>${!u.licht ? `<p>${t_('heVol')}</p>` : ''}${u.nieuw?.length ? `<p>${t_('heKrijg')}:</p><div class="hnieuw">${u.nieuw.map(k => `<figure>${mFoto(k)}<figcaption>${esc(mNaam(k))}</figcaption></figure>`).join('')}</div>` : ''}<div class="hkn"><button class="vol" data-hm="basis:">${t_('heNaar')}</button><button class="leeg" data-hm="dicht:">${t_('heVerder')}</button></div>`;
}
const gescand = o => { uit = H.vond(o, 'cam'); if (uit && !uit.nee && !uit.al) { Klank.klaar('ster'); navigator.vibrate?.([20, 40, 60]); } };

// ---- één plek voor alle knoppen
const klik = e => { const b = e.target.closest('[data-hm]'); if (!b) return; e.stopPropagation(); const [k, ...r] = b.dataset.hm.split(':'); doe(k, r.join(':'), b); };
function doe(k, w, el) {
  const o = w && voor(w);
  if (k === 'plan') return plan(w); if (k === 'basis') return naarBasis(); if (k === 'dicht') return App.sluit(); if (k === 'kijk' && o) return naarHemel(o);
  if (k === 'zie' && o) { uit = H.vond(o, 'oog'); if (uit && !uit.nee && !uit.al) { Klank.klaar('ster'); navigator.vibrate?.([20, 40, 60]); } const s = $('info'); $('tekst').querySelectorAll('.hkaart,.hbuit,.hstrook').forEach(q => q.remove()); info(o); if (s) requestAnimationFrame(() => $('hbuit')?.scrollIntoView({block: 'center', behavior: 'smooth'})); return; }
  if (k === 'boek') { groep = w || groep; if (inBasis() && !document.body.classList.contains('over')) { Basis.paneel('boek'); return; } if (inBasis()) { App.sluit(); return setTimeout(() => Basis.paneel('boek'), 260); } tekenBoek(); return App.toonVel('boekv'); }
  if (k === 'info' && o) return inBasis() ? App.over(o) : App.open(o); if (k === 'groep') { groep = w; return inBasis() ? Basis.paneel('boek') : tekenBoek(); }
  if (k === 'zoek') { const z = Avond.zoekDoel(); return inBasis() ? naarHemel(z) : naar(z); } if (k === 'binnen') { const z = Avond.zoekDoel(); H.binnen(z); return inBasis() ? verlaat(() => binnen(z)) : (App.sluit(), binnen(z)); }
  if (k === 'stof') { Basis.paneel(''); const l = H.stof()?.l.filter(q => !q.af) || []; if (l[0]) Basis.kijk(l[0].x, l[0].z, 34); return; } if (k === 'sier') { Basis.sier(true); return; } if (k === 'plek') return Plek.toon(); if (k === 'echt') return echtVerhaal(w); if (k === 'kaart') return Basis.g.kaartDicht();
  if (k === 'kaartinfo' && o) { Basis.g.kaartDicht(); return App.over(o); } if (k === 'kaartkijk' && o) { Basis.g.kaartDicht(); return naarHemel(o); }
}
// ---- de weg heen en terug. Je basis onthoudt waar je keek en wat openstond, de kijker blijft staan zoals hij stond
function naar(o) { const m = H.boven(o); App.sluit(); if (App.mode() !== 'ar') { const nu = App.straks(o.v, 0); if (nu.alt < 8 && m?.top) App.zetTijd(((m.nu ? Date.now() : m.top.t) - Date.now()) / UUR); } App.naar(o); if (App.mode() === 'ar') App.meld(t_('heWind', {w: wind(H.stand(o).az)})); }
function verlaat(f) { terugNaar = {C: {...Basis.C}, tab: Basis.tab, k: Basis.gekozen}; const ga = () => App.terug(() => setTimeout(() => { App.sluit(); setTimeout(() => { f(); App.klaar(); }, 180); }, 60)); if (document.body.classList.contains('over')) { App.sluit(); setTimeout(() => { Basis.paneel(''); ga(); }, 300); } else { Basis.paneel(''); ga(); } }
const naarHemel = o => verlaat(() => naar(o));
function naarBasis() { if (inBasis()) return App.sluit(); App.basis(); }
function terug() { if (inBasis()) return; App.sluit(); App.basis(terugNaar?.tab || ''); }
// een plek in het spel openen, vanuit de kijker of vanaf de basis. Je komt in het planscherm uit, met die plek gekozen
let wil = ''; function plan(n) { wil = n; if (inBasis()) { const f = () => { Basis.paneel('pad'); naPlan(); }; if (document.body.classList.contains('over')) { App.sluit(); setTimeout(f, 260); } else f(); return; } App.basis('pad'); }
const naPlan = () => { if (wil && Plan.aan) { const n = wil; if (Basis.sc) wil = ''; Plan.kies(n); } };
function binnen(z) { const nu = H.stand(z), q = H.boven(z), top = nu.alt > 20 && H.zonH() < -8 ? {...nu, t: Date.now()} : q?.top || {alt: 40, az: 180, t: Date.now()}; if (App.mode() !== 'ar') App.zetTijd((max(top.t, Date.now()) - Date.now()) / UUR); App.doelWeg(); App.draaiNaar(top.az + 70, 35); App.meld(`${t_('heBinnenH', {n: naam(z)})} ${t_('heWind', {w: wind(top.az)})}`); }
const chip = () => terugNaar && !inBasis() ? `<button data-t="basis" class="tourk hterug"><b>${t_('heTerug')}</b><span>${t_('heTerug2')}</span></button>` : '';
// de basis is klaar met openen
function basisOpen() {
  H.inhalen(); naPlan(); const t = terugNaar; terugNaar = null; App.klaar(); if (t && !Plan.aan) { Object.assign(Basis.C, t.C); if (t.k && !t.tab) Basis.kies(t.k); } HemelBasis.licht(); if (!Smid.s.op1 || Smid.s.vl > 2) HemelBasis.stof(); BasisWereld.schaduwAan();
}
// ---- op de basis: wat is er nieuw? Eerst je nieuwe versiering, dan één keer per avond het bericht bij iets bijzonders
function feest() {
  const h = H.S(), nu = Date.now(); if (nu - les < 3800) return les > 0 && nu - les < 3000; if ((Smid.s.les2 | 0) < 4 || Smid.s.op1 && Smid.s.vl < 3) return false;
  if (h.nw.length) { const k = h.nw.shift(); Smid.bewaar(); if (!Mooi.L[k]) return true; les = nu; const q = Mooi.staat().find(o => o.k === k); if (q) { BasisWereld.versier(); Basis.kijk(q.x, q.z, 30); BasisWereld.wolk(q.x, q.z, 1); BasisWereld.juich(); } Basis.g.zeg(t_(q ? 'heErbij' : 'heBerg', {n: mNaam(k)}), 'licht', 3600); Klank.binnen(2); return true; }
  const g = H.gebeurtenis(), gk = g && g.k + '|' + floorJ(g.t); if (g && h.gvk !== gk && (Smid.s.les2 | 0) >= 9) { h.gvk = gk; Smid.bewaar(); les = nu; Klank.klaar('ster'); Basis.g.kaart(`<div class="hgeb ${g.s}"><i></i><h2>${gKop(g)}</h2>${gTekst(g)}</div><button class="vol breed" data-hm="1">${t_('heStof')}</button>`, () => { Basis.g.kaartDicht(); doe('stof'); }); Basis.g.sluitbaar(); return true; } return false;
}
// het hele verhaal komt één keer, op de kaart. Daarna staat er alleen nog wat je vanavond buiten ziet
const floorJ = t => new Date(t).getFullYear(), zwermZ = g => t_(!g.boven ? 'hgNiet' : g.vol ? 'hgVol' : g.hoog < 25 ? 'hgLaag' : 'hgZie'), gKort = g => g.s === 'zwerm' ? zwermZ(g) : gTekst(g).replace(/<\/?p>/g, '');
const gKop = g => t_('hg_' + g.k), gTekst = g => g.s === 'zwerm' ? `<p>${t_('hgt_' + g.k)} ${zwermZ(g)}</p><p>${t_('hgMaan')}</p>` : g.s === 'maanv' ? `<p>${t_('hgt_' + g.k, {t: klokP(g.t)})} ${t_(g.boven ? 'hgMZie' : 'hgMNiet')}</p>` : g.s === 'zonv' ? `<p>${t_('hgt_zon', {t: klokP(g.t), p: round(g.deel * 100)})}</p>` : `<p>${t_('hgt_super', {k: (round(g.km / 100) * 100).toLocaleString(BT.en ? 'en-GB' : 'nl-NL')})}</p>`, klokP = t => new Date(t).toLocaleTimeString(BT.en ? 'en-GB' : 'nl-NL', {timeZone: Plek.tz, hour: '2-digit', minute: '2-digit'});
// tik op een glinster of een versiering
function tikGrond(p) { const i = p ? HemelBasis.raak(...p) : -1; if (i < 0) return false; const q = H.stof().l[i], r = H.raap(i); if (!r) return false; const g = Basis.g, v = g.punt(q.x, .6, q.z); let n = 0; for (const k in r.u) g.vlieg(v, k, r.u[k], undefined, n++ * 150); g.plus(v, '+' + Object.values(r.u)[0]); HemelBasis.stof(); Klank.korrel?.(.5 + (5 - r.over) * .1); navigator.vibrate?.(15); g.merken(); g.zeg(r.vol ? t_('heStofAl') : t_('heStofN', {n: r.over}), 'licht', 2200); if (r.vol) { Klank.klaar('ster'); les = Date.now() - 1400; } return true; }
function tikMooi(o) { // een bord of bol op je basis: waar hoort hij bij, en wijs hem aan
  const L = Mooi.L[o.k]; if (!L?.kijk) return false; const B = {h_maan: 'p:Moon', h_venus: 'p:Venus', h_mars: 'p:Mars', h_jupiter: 'p:Jupiter', h_saturnus: 'p:Saturn', h_mercurius: 'p:Mercury', h_zeven: 'd:M45', h_iss: 'r:25544'}, x = L.beeld ? voor('b:' + L.beeld) : voor(B[o.k]), d = x && Avond.log.g['c:' + x.id];
  if (!x) { if (o.k === 'h_kijker') { Basis.paneel('hemel'); return true; } return false; } Basis.g.kaart(`<div class="hbordk">${foto(x)}<h2>${esc(Naam(x))}</h2>${d ? `<p>${t_('heOp', {d: datum(d * 864e5 + 432e5)})}</p>` : ''}</div><div class="tw_"><button class="leeg" data-hm="kaartinfo:${x.id}">${t_('heLees')}</button><button class="vol" data-hm="kaartkijk:${x.id}">${t_('heKijk')}</button></div>`, d => { const [k, ...r] = d.hm?.split(':') || []; if (k) doe(k, r.join(':')); }); Basis.g.sluitbaar(); return true;
}
// de telescoop: elke avond één blik, ook als het buiten regent
function telescoop() {
  if (!H.kijkbeurt()) return false; const l = H.vanavond().filter(q => q.o.b !== 'Pluto').map(q => q.o), d = Avond.dag(), kan = [...l, ...['d:M42', 'd:M31', 'd:M45', 'd:M13', 'd:M44', 'd:M8', 'd:M33'].map(voor).filter(o => H.boven(o)?.top.alt > 25)], o = kan[d % max(1, kan.length)] || voor('p:Moon'), n = H.kijk(), f = o.soort === 'diep' ? DIEPDIEP[o.id.slice(2)] : null, kort = String(o.t || '').split(/(?<=\.) /).slice(0, 2).join(' ');
  Klank.klaar('ster'); Basis.g.kaart(`<div class="htel"><div class="hoog">${f?.foto ? `<img src="tex/${f.foto}" alt="">` : foto(o)}</div><small>${t_('heTelT')}</small><h2>${esc(Naam(o))}</h2>${BT.en ? '' : `<p>${esc(kort)}</p>`}${f?.wie ? `<small>${t_('heTelW', {w: esc(f.wie)})}</small>` : ''}<div class="hloon"><span>${ic('licht')}${t_('heBuit', {n})}</span></div><small>${t_('heLichtW')}</small></div><div class="tw_"><button class="leeg" data-hm="kaartinfo:${o.id}">${t_('heTelM')}</button><button class="vol" data-hm="kaart:">${t_('heTelJ')}</button></div>`, q => { const [k, ...r] = q.hm?.split(':') || []; if (k) doe(k, r.join(':')); }); Basis.g.sluitbaar(); Basis.g.merken(); return true;
}
// plekken zonder eigen infopagina (planetoïden, Enceladus): het echte verhaal op een kaart
const echtId = p => { const o = p.wereld ? voor('p:' + p.wereld) || voor('m:' + p.wereld) : p.hip ? voor('s:' + p.hip) : p.o && voor(p.o.id); return o ? 'info:' + o.id : Onderweg.L.some(q => q.id === p.bron) ? 'echt:' + p.bron : ''; };
const echtKnop = (p, c = 'leeg breed') => { const k = echtId(p); return k ? `<button class="${c}" data-hm="${k}">${t_('heEcht', {n: esc(pNaam(p))})}</button>` : ''; };
function echtVerhaal(id) { const q = Onderweg.L.find(q => q.id === id); if (!q) return; Basis.g.kaart(`<div class="hbordk"><h2>${q.n}</h2><p>${q.t}</p>${q.t2 ? `<p>${q.t2}</p>` : ''}</div><button class="vol breed" data-ok="1">${t_('dicht')}</button>`, Basis.g.kaartDicht); Basis.g.sluitbaar(); }

// ---- paneel op de basis en blok in het scherm Vanavond
function gebBlok(kn) { const g = H.gebeurtenis(), s = H.straks(); if (!g) return s ? `<p class="hstraks">${t_('heStraks', {n: esc(s.n), d: datum(+s.d)})}</p>` : ''; const q = H.stof(), n = q ? q.l.filter(x => !x.af).length : 0; return `<article class="hgeb ${g.s}"><i></i><h3>${gKop(g)}</h3><p>${gKort(g)}</p>${kn ? n ? `<button class="vol" data-hm="stof:">${t_('heStofN', {n})}</button>` : `<p class="hal">✓ ${t_('heStofAf')}</p>` : ''}</article>`; }
const rijen = () => H.vanavond().map(q => `<article class="hw"><button class="hwk" data-hm="info:${q.o.id}">${foto(q.o)}<span><b>${esc(Naam(q.o))}</b><small>${q.o.b === 'Pluto' ? t_('heZwakB') : q.nu ? t_('heHoog', {n: round(q.alt)}) : t_('heVanaf', {t: klok(q.van)})}</small></span></button>${q.p.length ? chips(q.p, q.p.length === 1) : ''}</article>`).join('');
function zoekBlok() { const z = Avond.zoekDoel(), af = Avond.log.zoek?.klaar || H.binnenAf(), l = H.loonVan(z).filter(k => !H.heeft(k)); return `<article class="hzoek">${foto(z)}<div><h3>${t_('heZoek')}: ${esc(naam(z))}</h3>${af ? `<p class="hal">✓ ${t_('heZoekAf')}</p>` : `<p>${ic('licht')}${t_('heBuit', {n: 1})}${l.length ? `, ${esc(mNaam(l[0]))}` : ''}</p>`}</div>${af ? '' : `<div class="hkn"><button class="vol" data-hm="zoek:">${t_('heZoekK')}</button><button class="leeg" data-hm="binnen:">${t_('heBinnenK')}</button></div>`}</article>`; }
function maanBlok() { const z = H.maanzon(), w = H.wissel(), u = (w.t - Date.now()) / UUR, tt = u >= 47 ? t_('heDagen', {n: round(u / 24)}) : u >= 1.5 ? t_('heUren', {n: round(u)}) : t_('heUren', {n: 1}), zon = Smid.geb('zon'), tel = Smid.geb('telescoop'); const f = min(1, max(0, (z.lengte - H.BASIS[1] + 90 + 360) % 360 / 180)); return `<article class="hmaan ${z.dag ? 'dag' : 'nacht'}"><div class="hboog"><i style="--f:${z.dag ? 1 - f : .5}"></i><u></u></div><h3>${t_('heMaanK')}</h3><p>${t_(z.dag ? 'heDagT' : 'heNachtT', {t: tt})} ${t_(z.dag ? zon ? 'heDagV' : 'heDagV0' : tel ? 'heNachtV' : 'heNachtV0')}</p><p>${t_('heMaanU', {k: t_(App.plek().lat < 0 ? 'heRechts' : 'heLinks'), l: t_(z.dag ? 'heLicht' : 'heDonker')})}</p></article>`; }
const kopT = a => `<div class="htabs">${['hemel', 'boek'].map(k => `<button data-tab="${k}" aria-pressed="${k === a}">${t_('bp_' + k)}</button>`).join('')}</div>`;
const PN2 = () => App.plek().naam, paneelHemel = () => { const r = rijen(); return `<div class="hmp">${gebBlok(1)}<h3 class="wk">${t_('heBoven', {p: esc(PN2())})}</h3><p class="kopt">${t_(r ? 'heBovenT' : 'heNiks')}</p>${r ? `<div class="hwl">${r}</div>` : ''}${zoekBlok()}${maanBlok()}</div>`; };
const avondBlok = () => { const l = H.vanavond(), p = l.flatMap(q => q.p); return `<div class="hav">${gebBlok(0)}<article class="hdeel"><span>${t_('heSpel')}</span><h3>${p.length ? t_('heDubbel') : t_('heKnop')}</h3><p>${p.length ? t_('heBovenT') : t_('heNiks')}</p>${p.length ? chips(p.slice(0, 8)) : ''}</article></div>`; }, binnenKnop = () => H.binnenAf() ? '' : `<button class="leeg" data-hm="binnen:">${t_('heBinnenK')}</button>`;

// ---- het sterrenboek
function boek() {
  const G = H.GROEP, n = H.telling(), l = G[groep](), vz = o => { const q = o.soort === 'planeet' && o.b !== 'Sun' || o.soort !== 'planeet' ? H.boven(o) : null; return q && q.top.alt > 20 && !(o.m > 6.1) ? 1 : 0; }, r = l.map(o => ({o, s: H.stempels(o), v: vz(o)})).sort((a, b) => (b.s[0] || 0) - (a.s[0] || 0) || b.v - a.v || (a.o.rang || 0) - (b.o.rang || 0));
  return `<div class="hboek"><div class="stp met tel">${[0, 1, 2].map(i => `<span class="${n[i] ? 'ja' : ''}"><i>${T3[i]}</i><b>${n[i]} ${t_('hbG' + i).toLowerCase()}</b><small>${t_('hbU' + i)}</small></span>`).join('')}</div><div class="hgr">${Object.keys(G).map(k => `<button data-hm="groep:${k}" aria-pressed="${k === groep}">${t_('hb_' + k)}</button>`).join('')}</div><div class="hvak">${r.map(({o, s, v}) => `<button data-hm="info:${esc(o.id)}" class="${s[0] ? 'ja' : ''}">${foto(o)}<b>${esc(Naam(o))}</b>${v && !s[0] ? `<small>${t_('hbVan')}</small>` : ''}${rijStempel(o)}</button>`).join('')}</div><p class="fijn">${t_('hbNoot')}</p></div>`;
}
const tekenBoek = () => { $('boekin').innerHTML = `<h2>${t_('bp_boek')}</h2>` + boek(); };
{ const s = document.createElement('section'); s.className = 'vel'; s.id = 'boekv'; s.setAttribute('aria-label', BT.tw('Sterrenboek', 'Star book')); s.innerHTML = '<button class="sluit">' + BT.tw('Sluiten', 'Close') + '</button><div class="in" id="boekin"></div>'; $('logboek').after(s); s.addEventListener('click', klik); }
// uitgelezen: je bent onderaan de pagina
$('info').addEventListener('scroll', () => { const e = $('info'); if (!App || !e.classList.contains('open') || e.scrollHeight < 900 || e.scrollTop + e.clientHeight < e.scrollHeight - 90) return; const o = App.open_(); if (H.gelezen(o)) { App.meld(t_('hbUit')); const s = $('tekst').querySelector('.hkaart .stp'); if (s) s.outerHTML = rijStempel(o, 1); } }, {passive: true});

// ---- kleine haken voor andere schermen
// planscherm: ster bij wat vanavond dubbel is, de reden erbij en een knop naar het echte verhaal
function planBij(e, l, k) {
  if (!App) return; e.querySelectorAll('.hplan').forEach(q => q.remove()); e.querySelectorAll('[data-i]').forEach(b => { const p = l[+b.dataset.i]; if (!b.querySelector('.hster') && p && !p.gas && H.dubbel(p)) { const s = document.createElement('span'); s.className = 'hster'; s.title = t_('heDubbel'); s.innerHTML = ic('ster'); b.append(s); } });
  // één kort label bovenin het beeld. Het verhaal van die planeet zit achter Meer
  const p = l[k], in_ = e.querySelector('.pin'); if (!p || !in_ || p.alarm || p.gas || +in_.dataset.t > 0 || !H.dubbel(p)) return; const d = document.createElement('div'); d.className = 'hplan'; d.innerHTML = ic('ster') + t_('hePlanK'); in_.append(d);
}
// waarom het vandaag dubbel is: één zin bovenaan de kaart Buit (weet.js)
const dubReden = p => { if (!App || !p || p.gas || p.alarm || !H.dubbel(p)) return ''; const o = H.ding(p), q = o && H.boven(o); return q ? `<p class="wdub">${ic('ster')}<span>${t_(q.nu ? 'hePlanNu' : 'hePlanVan', {o: naam(o), t: klok(q.van)})}</span></p>` : ''; };
const klant = w => H.thuisOp(w) ? `<p class="hkl">${ic('ster')}${t_(H.thuisNu(w) ? 'heKlantNu' : 'heKlant')}</p>` : H.factor(w) > 1 ? `<p class="hkl">${ic('ster')}${t_('heKlantR')}</p>` : '';
const kalRegel = q => H.telt(q) ? `<p class="hkalr">${ic('licht')}<span>${t_('heKal')}</span></p>` : '', hint = k => t_('hv_' + k);
return {begin(a) { App = a; H.begin(a); }, info, gescand, doe, klik, chip, terug, basisOpen, feest, naPlan, tikGrond, tikMooi, telescoop, echtKnop, paneelHemel, avondBlok, binnenKnop, boek, tekenBoek, planBij, dubReden, klant, kalRegel, hint, naarHemel, kopT, get terugNaar() { return terugNaar; }};
})();
window.HemelScherm = HemelScherm;
