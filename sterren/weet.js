// Weet: alles wat je over een bestemming wilt weten voor je vertrekt. Teksten staan in weettekst.js, hier staan het rekenwerk en de kaarten.
// Van elke bestemming komt altijd iets terug: een echte wereld heeft een eigen verhaal, een ster wordt uit zijn metingen opgebouwd.
Object.assign(BT.N, {
  wtSprong: ['hoog spring je', 'high you can jump'], wtLicht: ['doet licht erover', 'for light to get here'], wtJr: ['jaar', 'years'], wtMeer: ['Meer', 'More'], wtAlles: ['Alles over {n}', 'All about {n}'], wtNl: ['', 'in Dutch'], wtBekijk: ['Bekijk', 'Look'], wtBekijkL: ['Bekijk deze wereld', 'Look at this world'],
  wt_zien: ['Zien', 'See'], wt_buit: ['Buit', 'Loot'], wt_wie: ['Wie', 'Who'], wt_jij: ['Jij', 'You'], wt_bol: ['Bol', 'Globe'], wt_gevaar: ['Gevaar', 'Danger'],
  wtk_zien: ['Wat zie je hier', 'What you see here'], wtk_buit: ['Wat haal je hier', 'What you find here'], wtk_wie: ['Wie was hier al', 'Who came before you'], wtk_langs: ['Ontdekt en bezocht', 'Found and visited'], wtk_kijk: ['Alleen van ver gezien', 'Only seen from afar'], wtk_gebeurd: ['Wat er gebeurde', 'What happened'], wt_langs: ['Bezoek', 'Visits'], wt_kijk: ['Gezien', 'Seen'], wt_gebeurd: ['Verhaal', 'Story'],
  wtNooitB: ['Hier is nog nooit een sonde geweest.', 'No probe has ever been here.'], wtk_jij: ['Wat jij hier deed', 'What you did here'], wtk_bol: ['Van een afstand', 'From a distance'], wtk_gevaar: ['Waar je op let', 'What to watch for'],
  wtVerz: ['Verzonnen', 'Made up'], wtNooit: ['Je was hier nog niet. Na je eerste tocht staat hier wat je deed.', 'You have not been here yet. After your first trip you will find it here.'], wtTocht: ['keer geland', 'landings'], wtLang: ['langste tocht', 'longest trip'], wtDicht: ['dichtst bij gevaar', 'closest to danger'], wtVond: ['ontdekt van alles hier', 'of everything here found'], wtNogV: ['Nog te vinden', 'Still to find'],
  wtVoor: ['Voor {x}', 'For {x}'], wtVerzam: ['Voor je verzameling', 'For your collection'], wtOnb: ['Nog niet gevonden', 'Not found yet'],
  wtGevaar: ['Gevaar', 'Danger'], wtBuit: ['Buit', 'Loot'], wtS_lief: ['Lief', 'Gentle'], wtS_spannend: ['Spannend', 'Tense'], wtS_meester: ['Meester', 'Master'], wtVan5: ['{n} van 5', '{n} out of 5'],
  wtNiemand: ['Hier was nog nooit iemand, en ook geen sonde. We kennen deze plek alleen door ernaar te kijken.', 'Nobody has ever been here, and no probe either. We only know this place by looking at it.'], wtVoy: ['Voyager 1, het verste ding dat mensen maakten, zou er {n} over doen.', 'Voyager 1, the most distant thing people ever made, would need {n}.'],
  wtBreed: ['Zo breed als {n} keer de aarde.', '{n} times as wide as Earth.'], wtSmal: ['Er passen er {n} naast elkaar in de breedte van de aarde.', '{n} of them fit side by side across Earth.'], wtSterG: ['Zo breed als {n} keer de zon.', '{n} times as wide as the Sun.'],
  wsWarm: ['op de ster zelf', 'on the star itself'], wsBreed: ['zo breed als de zon', 'as wide as the Sun'], wsLicht: ['het licht van de zon', 'the light of the Sun'], wsJaar: ['vertrok het licht dat je ziet', 'when its light set out'], wsLeef: ['jaar oud, ongeveer', 'years old, roughly'], wsVoy: ['onderweg met Voyager 1', 'away for Voyager 1'], wsM: ['helderheid aan je hemel', 'brightness in your sky'],
  wsKl: ['is zijn kleur', 'is its colour'], wsVer: ['zijn afstand is onzeker', 'its distance is uncertain'], wsVC: ['v. Chr.', 'BC'], wsZ: ['Een {k} ster op {n} lichtjaar van huis.', 'A {k} star, {n} light years from home.'], wsZ2: ['Een {k} ster, {r} keer zo breed als de zon.', 'A {k} star, {r} times as wide as the Sun.'], wsZ0: ['Een {k} ster waarvan we de afstand niet goed kennen.', 'A {k} star whose distance is not well known.'],
  wsV: ['De ster is echt. De planeet waar je op landt is verzonnen.', 'The star is real. The planet you land on is made up.'], wsS: ['Een onbekend land onder een {k} zon. Geen telescoop kan zo ver zo scherp zien hoe de grond eruitziet.', 'An unknown land under a {k} sun. No telescope is sharp enough to show what the ground looks like.'],
  wsk_reus: ['reus', 'giant'], wsk_super: ['superreus', 'supergiant'], wsk_ster: ['ster', 'star'], wsc_rood: ['rode', 'red'], wsc_oranje: ['oranje', 'orange'], wsc_geel: ['gele', 'yellow'], wsc_wit: ['witte', 'white'], wsc_blauw: ['blauwe', 'blue'],
  wuSec: ['{n} tel', '{n} sec'], wuMin: ['{n} min', '{n} min'], wuUur: ['{n} uur', '{n} hours'], wuDag: ['{n} dagen', '{n} days'], wuJaar: ['{n} jaar', '{n} years'], wuMln: ['{n} mln', '{n} mln'], wuMljd: ['{n} miljard', '{n} billion'],
  plBijz: ['Bijzondere plekken', 'Special places'], plSlot: ['Vrij vanaf niveau {n}', 'Opens at level {n}'], plSlotT: ['Jij bent niveau {n}. Elke tocht en elk gebouw brengt je verder.', 'You are level {n}. Every trip and every building gets you closer.'], plSlotK: ['niveau', 'level'], plSlotG: ['Ga eerst naar {n}', 'Go to {n} first'], plSlotW: ['{p} opent op niveau {n}', '{p} opens at level {n}']
});
const Weet = (() => {
const t_ = BT.t, {round, max, min, floor} = Math, TL = () => BT.en ? 1 : 0, L = a => a ? a[TL()] : '', nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d}).replace('-', '−'), esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const obj = i => window.__sterren?.App.obj[i];
// ---- tekens bij de weetjes
const P = {warm: 'M10 14V5a2 2 0 014 0v9a4 4 0 11-4 0zM12 9v8', koud: 'M12 3v18M4.500 7.500l15 9M19.500 7.500l-15 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500', dag: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19', sprong: 'M12 15V4M7.500 8.500L12 4l4.500 4.500M4 20c4-3 12-3 16 0', licht: 'M3 12h9M3 7h5M3 17h5M17 8a4 4 0 100 8 4 4 0 000-8z', lucht: 'M3 9h11a3 3 0 10-3-3M3 13h15a3 3 0 11-3 3M3 17h6', maan: 'M19 14.500A8 8 0 119.500 5a6.500 6.500 0 009.500 9.500z', berg: 'M2 20L9 7l4 7 2.500-4L22 20z', zon: 'M12 7a5 5 0 100 10 5 5 0 000-10zM12 1.500v2.500M12 20v2.500M1.500 12H4M20 12h2.500', klok: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3.500 2', vuur: 'M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-2.500 1.500-4 2.500-5.500 .5 2 1.500 3 2.500 3 1.500-3 0-5.500 1-8.500z', planeet: 'M12 6.500a5.500 5.500 0 100 11 5.500 5.500 0 000-11zM7 15c-3.500 2-5.500 3.500-5 4.300 .8 1.300 6.500-.8 11.500-4S22.800 5.700 22 4.500c-.6-.9-3 .1-5.500 1.500', water: 'M12 3c4 5 6 8 6 11.500a6 6 0 01-12 0C6 11 8 8 12 3z', ijs: 'M12 2l7 6-3 13H8L5 8zM5 8h14M12 2v19', maat: 'M3 12h18M6.500 8L3 12l3.500 4M17.500 8l3.500 4-3.500 4', jaar: 'M20 12a8 8 0 11-2.500-5.800M20 3v4h-4', zout: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8', metaal: 'M7 4h10l4 8-4 8H7l-4-8zM12 9a3 3 0 100 6 3 3 0 000-6z', doos: 'M4 8h16v12H4zM8 8V4h8v4M4 13h16', krater: 'M2 16c3-5 5 1 10 1s7-6 10-1M7 9l2 2M17 9l-2 2M12 5v4', schip: 'M12 2c4 3 5 8 4 13H8C7 10 8 5 12 2zM8 12l-4 5h4M16 12l4 5h-4M12 18v4', gewicht: 'M12 3a2.500 2.500 0 100 5 2.500 2.500 0 000-5zM7 8h10l3 12H4z', draai: 'M4 12a8 8 0 0114-5.300M20 12a8 8 0 01-14 5.300M18 2.500v4.500h-4.500M6 21.500V17h4.500', ring: 'M12 7.500a4.500 4.500 0 100 9 4.500 4.500 0 000-9zM12 8.500c6 0 10 1.500 10 3.500s-4 3.500-10 3.500S2 14 2 12s4-3.500 10-3.500z', wind: 'M3 8h12a3 3 0 10-3-3M3 12h16M3 16h10a3 3 0 11-3 3', ver: 'M4 20l5-5M12 3v4M12 17v4M3 12h4M17 12h4M12 9a3 3 0 100 6 3 3 0 000-6z', snel: 'M3 16a9 9 0 0118 0M12 16l5-6', oog: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z', ster: 'M12 3l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300l1.200-6.300L3 9.600l6.300-.8z'};
const teken = (k, n = 18) => `<svg viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true"><path d="${P[k] || P.ster}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// ---- rekenen
const C = 299792.458, getal = (x, k) => t_(k, {n: nl(x, x < 10 ? 1 : 0)});
const duur = s => s < 90 ? getal(s, 'wuSec') : s < 5400 ? getal(s / 60, 'wuMin') : s < 172800 ? getal(s / 3600, 'wuUur') : s < 3.2e7 ? getal(s / 86400, 'wuDag') : jaren(s / 3.15576e7);
const rond2 = x => x < 100 ? x : +x.toPrecision(x < 1000 ? 3 : 2), jaren = j => j >= 1e9 ? getal(j / 1e9, 'wuMljd') : j >= 1e6 ? getal(j / 1e6, 'wuMln') : t_('wuJaar', {n: nl(rond2(j), j < 20 ? 1 : 0)});
// hoe ver weg, in kilometers, zoals het vandaag is
function km(p) {
  if (p.alarm) return p.o.km; if (p.bron) { const q = Onderweg.bij(p.bron), sat = obj('p:Saturn')?.au; return q ? Onderweg.afstand(q, Date.now(), sat) : 0; }
  if (p.o?.lj) return p.o.lj * Onderweg.LJ; const w = p.gas || p.wereld, o = w && obj('p:' + (WERELD[w]?.ouder ? {Jupiter: 'Jupiter', Saturn: 'Saturn'}[WERELD[w].ouder] : w)); return o?.au ? o.au * Onderweg.AE : 0;
}
// een groot aantal jaren: het woord jaar gaat naar de uitleg, zodat het getal past
const inJaren = (j, k) => j >= 1e4 ? {w: j >= 1e9 ? getal(j / 1e9, 'wuMljd') : j >= 1e6 ? getal(j / 1e6, 'wuMln') : nl(rond2(j)), l: `${t_('wtJr')} ${t_(k)}`} : {w: jaren(j), l: t_(k)}, inLicht = p => { const s = km(p) / C; return {i: 'licht', ...(s < 3.2e7 ? {w: duur(s), l: t_('wtLicht')} : inJaren(s / 3.15576e7, 'wtLicht'))}; };
const hoog = Feit.hoog;
const kleur = T => T < 4000 ? 'rood' : T < 5300 ? 'oranje' : T < 6200 ? 'geel' : T < 8500 ? 'wit' : 'blauw', K = k => t_('wsc_' + k);
const keer = x => nl(rond2(x), x < 10 ? 1 : 0) + '×', graden = T => nl(round((T - 273) / 100) * 100) + '°';
// ---- een ster: alles uit de metingen
function ster(p) {
  const o = p.o, q = Diepte.ster(o), k = K(kleur(q.T)), eigen = WEET_S[p.hip], soort = q.R > 100 ? 'super' : q.R > 9 ? 'reus' : 'ster', f = [];
  if (o.lj) f.push(inLicht(p)); f.push({i: 'warm', w: graden(q.T), l: t_('wsWarm')});
  if (q.R) f.push({i: 'maat', w: keer(q.R), l: t_('wsBreed')}); if (q.L) f.push({i: 'zon', w: keer(q.L), l: t_('wsLicht')});
  if (o.lj) { const j = new Date().getFullYear() - round(o.lj); f.push({i: 'klok', w: j > 0 ? String(j) : `${1 - j} ${t_('wsVC')}`, l: t_('wsJaar')}); }
  if (q.leef) f.push({i: 'jaar', w: q.leef >= 1000 ? getal(q.leef / 1000, 'wuMljd') : t_('wuMln', {n: nl(q.leef)}), l: t_('wsLeef')}); else if (o.lj) f.push({i: 'schip', ...inJaren(km(p) / 61000 / 8766, 'wsVoy')});
  if (f.length < 4) f.push({i: 'oog', w: nl(o.m, 1), l: t_('wsM')}, {i: 'ster', w: k, l: t_('wsKl')}, {i: 'ver', w: '?', l: t_('wsVer')});
  const z = eigen ? L(eigen.z) : !o.lj ? t_('wsZ0', {k}) : q.R >= 1.5 ? t_('wsZ2', {k, r: nl(rond2(q.R), q.R < 10 ? 1 : 0)}) : t_('wsZ', {k, n: nl(rond2(o.lj), o.lj < 20 ? 1 : 0)});
  return {k: `${k} ${t_('wsk_' + soort)}`.replace(/^./, c => c.toUpperCase()), z, f: f.slice(0, 6), s: t_('wsS', {k}), v: t_('wsV'), r: null, x: o.lj ? t_('wtVoy', {n: jaren(km(p) / 61000 / 8766)}) : '', ster: q};
}
const bron_ = p => p.gas ? WEET_W[p.gas] : p.alarm ? WEET_A[p.alarm.i] : WEET_W[p.wereld] || WEET_W[p.bron];
// dag en temperatuur van een echte wereld komen uit werelden.js, dezelfde bron als de planeetkaart
const getalVan = (p, q) => { const b = !p.alarm && (p.gas || p.wereld || p.bron), f = b && WERELD[b] && ['dag', 'warm', 'koud'].includes(q[0]) && Feit[q[0]]; return f ? f(b) : q[1 + TL()]; };
function van(p) {
  const w = bron_(p); if (!w) return ster(p); const a = p.alarm ? WEET_AS : w;
  const f = w.f.map(q => q === 'S' ? {i: 'sprong', w: hoog(WERELD[p.wereld || p.bron]?.g || p.g || 9.81), l: t_('wtSprong')} : q === 'L' ? inLicht(p) : {i: q[0], w: getalVan(p, q), l: q[3 + TL()]});
  return {k: L(w.k), z: L(w.z), f, s: L(a.s), v: L(a.v), r: w.r?.map(q => [q[0], q[1 + TL()]]), x: L(w.x)};
}
const naam = p => { const w = bron_(p), n = BT.en && w?.n || p.naam; return n.replace(/ \(.*/, '').replace(/^(Planetoïde|Dwergplaneet|Komeet) /, ''); };
const steen = i => BT.en && WEET_M[i] || Mineralen.L[i].n;
// ---- lief, spannend of meester (jagers.js). Over wie er rondloopt staat hier niets (B7)
function soort(p) { if (p.gas) return null; try { const q = typeof Jagers !== 'undefined' && Jagers.soort?.(p); return q && BT.N['wtS_' + q.k] ? q : null; } catch { return null; } }
// de buit loopt altijd gelijk op met het gevaar: daarom één rij puntjes met een kristal erachter
const KRIS = '<svg class="wkr" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l5 6.500L12 22 2 9.500z" fill="#ffd27a"/><path d="M7 3l5 6.500L17 3zM2 9.500h10V22z" fill="#fff3cf"/></svg>';
const punten = (k, n, b) => `<span class="wp" aria-label="${t_(k)} ${t_('wtVan5', {n})}${b ? `, ${t_('wtBuit')} ${t_('wtVan5', {n: b})}` : ''}"><small>${t_(k)}</small><i>${[1, 2, 3, 4, 5].map(i => `<u class="${i <= n ? 'ja' : ''}"></u>`).join('')}${b ? KRIS : ''}</i></span>`;
const insigne = p => { const q = soort(p); return q ? `<div class="ws ${q.k}"><b>${t_('wtS_' + q.k)}</b>${punten('wtGevaar', q.sterren, q.buit)}</div>` : ''; };
// ---- de rij weetjes
const strook = p => { const f = van(p).f; return `<div class="wf n${f.length}">${f.map(q => `<button data-tab="2"${q.w.length > 9 ? ' class="lang"' : ''}><b>${teken(q.i)}${q.w}</b><small>${q.l}</small></button>`).join('')}</div>`; };

// ---- de kaarten
const BRONBEELD = new Set(['vesta', 'halley', 'arrokoth', 'eris', 'proxima', 'trappist', 'siriusb', 'pulsar']), MET_TEX = {Moon: 'moon', Mercury: 'mercury', Venus: 'venus', Mars: 'mars', Io: 'io', Europa: 'europa', Ganymede: 'ganymede', Callisto: 'callisto', Titan: 'titan', Pluto: 'pluto', Jupiter: 'jupiter', Saturn: 'saturn', Uranus: 'uranus', Neptune: 'neptune'};
const verz = v => v ? `<p class="wv"><b>${t_('wtVerz')}</b> ${v}</p>` : '';
const zien = (p, w) => `<div class="wplaat" style="background-image:url(${Plan.beeld(p)})"></div><p>${w.s}</p>${verz(w.v)}${BT.N['z_' + (p.wereld || p.bron)] ? `<p>${t_('z_' + (p.wereld || p.bron))}</p>` : ''}`;
function buit(p, w, b, uniek) {
  const l = Object.keys(Mineralen.lijst(p)).sort((a, c) => Mineralen.raar(c) - Mineralen.raar(a));
  return `${window.HemelScherm?.dubReden(p) || ''}<p>${Tocht.reden(p)}</p><ul class="wb">${l.map(i => { const q = Mineralen.L[i], r = Mineralen.raar(i), ken = Smid.ken(i), nd = q.s ? Rugzak.nodig(q.s).slice(0, 2) : []; return `<li class="${ken ? '' : 'on'}" style="--r:${Mineralen.RKL[r]}">${ken && b ? `<img src="${Mineralen.plaatje(b, i)}" alt="">` : '<em>?</em>'}<span><b>${steen(i)}</b><small><i>${Mineralen.kris(i)}</i>${ken ? '' : ` ${t_('wtOnb').toLowerCase()}`}</small><small>${q.s ? `<img src="ic/${q.s}.webp" alt=""> ${t_(q.s)}${nd.length && !BT.en ? `. ${t_('wtVoor', {x: nd.join(', ').toLowerCase()})}` : ''}` : t_('wtVerzam')}</small></span></li>`; }).join('')}</ul>${uniek}`;
}
const jr = j => j < 0 ? `${-j} ${t_('wsVC')}` : j;
// 'Wie was hier al' klopt alleen waar echt iets de grond raakte. Elders vloog er iets langs, of we kennen de plek alleen door te kijken
const GELAND = ['Moon', 'Venus', 'Mars', 'Titan', 'bennu', 'dimorphos', 'staart'], LANGS = ['Mercury', 'Io', 'Europa', 'Ganymede', 'Callisto', 'Pluto', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'enceladus', 'ceres', 'miranda', 'vesta', 'halley', 'arrokoth'];
const bezoek = p => { const k = p.gas || p.wereld || p.bron || ''; return GELAND.includes(k) ? 'wie' : LANGS.includes(k) ? 'langs' : k === 'schroot' ? 'gebeurd' : 'kijk'; };
const wie = (p, w) => (w.r?.length && bezoek(p) === 'kijk' ? `<p>${t_('wtNooitB')}</p>` : '') + (w.r?.length ? `<ol class="wr ${w.r.some(q => q[0] < 0) ? 'vc' : ''}">${w.r.map(([j, q]) => `<li><b>${jr(j)}</b><span>${q}</span></li>`).join('')}</ol>` : `<p>${t_('wtNiemand')}</p>${w.x ? `<p>${w.x}</p>` : ''}`);
const tijd = t => t < 60 ? t_('uSec', {n: round(t)}) : t_('uMin', {n: floor(t / 60), s: String(round(t % 60)).padStart(2, '0')});
const log = p => { const q = Smid.s.wr?.[Uitrusting.sleutel(p)], b = +Avond.log?.bez?.['v:' + p.id] || 0; return {n: max(+q?.n || 0, b), l: +q?.l || 0, d: q?.d}; };
function jij(p) {
  const q = log(p), v = Basis.volledig(p), af = v.l.filter(a => a[1]).length, nog = v.l.filter(a => !a[1]); if (!q.n) return `<p>${t_('wtNooit')}</p>`;
  const T = [[q.n, 'wtTocht'], [q.l ? tijd(q.l) : '–', 'wtLang'], [q.d != null ? nl(max(1, round(q.d))) + ' m' : '–', 'wtDicht'], [`${af}/${v.l.length}`, 'wtVond']];
  return `<div class="wt">${T.map(([a, k]) => `<div><b>${a}</b><small>${t_(k)}</small></div>`).join('')}</div>${nog.length ? `<h4>${t_('wtNogV')}</h4><ul class="wn">${nog.map(a => `<li>${a[0] === 'bk_min' ? steen(a[3]) : a[0] === 'bk_nest' ? t_('relNog') : a[0] === 'bk_plek' && BT.en ? t_('tp_' + Tocht.sleutel(p)) : a[2]}</li>`).filter((a, i, l) => l.indexOf(a) === i).join('')}</ul>` : ''}`;
}
const infoId = p => p.gas ? 'p:' + p.gas : p.wereld ? (obj('p:' + p.wereld) ? 'p:' : 'm:') + p.wereld : WERELD[p.bron] ? 'm:' + p.bron : p.hip ? 's:' + p.hip : '';
const ruimteBol = p => { const w = p.gas || p.wereld; return MET_TEX[w] ? `<div class="wbol ${w}" data-tex="tex/${MET_TEX[w]}.jpg">${w === 'Saturn' ? '<s></s>' : ''}<i></i>${w === 'Saturn' ? '<s class="voor"></s>' : ''}</div>` : BRONBEELD.has(p.bron) ? `<div class="wfoto" style="background-image:url(plan/b-${p.bron}.webp)"></div>` : p.o?.c ? `<div class="wster" style="--c:rgb(${p.o.c})"></div>` : ''; };
function bol(p, w) {
  const W_ = WERELD[p.gas || p.wereld], f = W_ && W_.straal / 6371, m = f ? f >= 1 ? t_('wtBreed', {n: nl(f, 1)}) : t_('wtSmal', {n: nl(1 / f, 1)}) : w.ster?.R ? t_('wtSterG', {n: nl(rond2(w.ster.R), w.ster.R < 10 ? 1 : 0)}) : '', id = infoId(p);
  return `${ruimteBol(p)}${m ? `<p>${m}</p>` : ''}${w.x ? `<p>${w.x}</p>` : ''}${id && obj(id) ? `<button class="walles" data-hm="info:${esc(id)}">${t_('wtAlles', {n: esc(naam(p))})}${BT.en && p.hip ? ` <small>${t_('wtNl')}</small>` : ''}</button>` : ''}`;
}
// o.uniek en o.gevaar maakt plan.js, want daar staan de regels over je pak
function kaarten(p, b, o) {
  const w = van(p), K_ = [w.s && !p.gas && ['zien', zien(p, w)], !p.gas && ['buit', buit(p, w, b, o.uniek)], ['wie', wie(p, w)], !p.gas && ['jij', jij(p)], ['bol', bol(p, w)], !p.gas && ['gevaar', o.gevaar]].filter(Boolean);
  return `<div class="wkrt"><nav class="wn_" style="--n:${K_.length}">${K_.map(([k], i) => `<button data-krt="${i}" class="${i ? '' : 'nu'}">${t_('wt_' + (k === 'wie' ? bezoek(p) : k))}</button>`).join('')}</nav><div class="wks">${K_.map(([k, h]) => `<article data-k="${k}"><h3>${t_('wtk_' + (k === 'wie' ? bezoek(p) : k))}</h3>${h}</article>`).join('')}</div></div>`;
}
// welke kaart staat voor? De wereldbol laadt en draait pas als je hem ziet
function voor(e) { const q = e.querySelector('.wks'); if (!q) return; const i = round(q.scrollLeft / max(1, q.clientWidth)); e.querySelectorAll('.wn_ button').forEach((b, j) => b.classList.toggle('nu', j === i)); q.querySelectorAll('article').forEach((a, j) => { const g = a.querySelector('.wbol'); if (g) { if (j === i && !g.style.getPropertyValue('--b')) g.style.setProperty('--b', `url(${g.dataset.tex})`); g.classList.toggle('draait', j === i); } }); }
function luister(e) { const q = e.querySelector('.wks'); if (!q || q.vol_) return; q.vol_ = 1; let f = 0; q.addEventListener('scroll', () => { f ||= requestAnimationFrame(() => { f = 0; voor(e); }); }, {passive: true}); voor(e); }
const spring = (e, i) => { const q = e.querySelector('.wks'); q?.scrollTo({left: i * q.clientWidth, behavior: Instel.S.rust ? 'auto' : 'smooth'}); };

// ---- na elke landing: wat jij hier deed (uitslag.js roept dit aan). Smid.s.wr[plek] = {n: tochten, l: langste levend, d: dichtst bij gevaar}
function bij(s, goed) { try { const k = Uitrusting.sleutel(s.p), q0 = Smid.s.wr, A = q0 && typeof q0 === 'object' && !Array.isArray(q0) ? q0 : (Smid.s.wr = {}), oud = log(s.p).n, q = A[k] = A[k] && typeof A[k] === 'object' ? A[k] : {n: max(0, oud - 1)}, m = s.ex?.jager ? s.ex.dichtst : null; q.n = (+q.n || 0) + 1; if (goed) q.l = max(+q.l || 0, round(s.duurt || 0)); if (Number.isFinite(m) && m < 200 && (s.ex.ontk || s.ex.gejaagd > 0)) q.d = q.d == null ? round(m) : min(q.d, round(m)); Smid.bewaar(); } catch (e) { console.warn('weet', e); } }
// ---- voor het laadscherm: waar ga je heen, en één ding om te onthouden
let beurt = 0; const laad = p => { const w = van(p), q = w.f[beurt++ % w.f.length]; return `<b>${w.z}</b><span>${teken(q.i, 22)}<em>${q.w}</em> ${q.l}</span>`; };
return {infoId, van, naam, steen, km, soort, insigne, strook, kaarten, voor, luister, spring, bij, laad, log, BRONBEELD};
})();
window.Weet = Weet;
