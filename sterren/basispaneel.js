// Gereedschap voor de panelen van de basis: plaatjes, prijzen, tijden, namen, en hoe compleet een wereld is. De panelen zelf tekent prent.js, de vellen van de vijf plekken basisdok.js.
const BasisPaneel = (() => {
const {min, max, round, ceil, floor} = Math, t_ = BT.t;
// wat er gekozen is: wereld (wk), mineraal (kz), melding bij meenemen (meld2, zeker)
const st = {b: null, App: null, wk: null, kz: '', sk: '', meld2: '', zeker: 0};
// ---- klein gereedschap, ook voor basis.js
const ic = (k, c = '') => `<img class="ic ${c}" src="ic/${k}.webp" alt="" draggable="false">`, cap = s => s.charAt(0).toUpperCase() + s.slice(1), naam = k => t_(k), bNaam = k => BT.N['g_' + k] ? t_('g_' + k) : Smid.BOUW[k]?.n || t_(k);
const nl = (x, d = 1) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d}), tijd = s => { s = ceil(s - .01); if (s < 60) return `${max(1, s)} ${t_('sec')}`; const m = ceil(s / 60), u = floor(m / 60), r = m % 60; return u ? `${u} ${t_('uur')}${r ? ` ${r} ${t_('min')}` : ''}` : `${m} ${t_('min')}`; }; /* nooit een komma: 6,9 minuten zegt niemand iets */
const prijs = (l, f = Productie.heb) => Object.entries(l).map(([k, n]) => `<span class="pr ${f(k) < n ? 'mis' : ''}" role="img" aria-label="${n} ${naam(k)}">${ic(k)}${min(f(k), n)}/${n}</span>`).join('');
const sterren_ = (n, van = 3) => `<span class="strn">${Array.from({length: van}, (_, i) => `<i class="${i < n ? 'aan' : ''}"></i>`).join('')}</span>`;
const foto = (soort, k, n) => `<img class="foto" src="${BasisWereld.plaatje(soort, k === 'tank' ? 'gastank' : k, n)}" alt="">`;
// waarom zou je erheen gaan? Eén zin per plek.
const REDEN={Moon:'Spring zes keer zo hoog als thuis.',Mercury:'Een enorme zon. Alleen in de schaduw van een rots kun je op adem komen.',Venus:'Zo heet als een pizzaoven. Pak wat je kunt en wegwezen.',Mars:'Volg de stofhozen: waar ze langskomen, waait de grond schoon.',Io:'Lavameren en vallende brokken. De gevaarlijkste maan die er is.',Europa:'Ga op een geiser staan en vlieg mee omhoog.',Ganymede:'Noorderlicht, want dit is de enige maan met een eigen magneetveld.',Callisto:'Een bos van ijstorens onder Jupiter.',Titan:'Met vleugels aan je armen kun je hier echt vliegen.',Pluto:'Blauwe nevel en bergen van ijs, in eeuwige schemer.',enceladus:'Fonteinen uit een warme oceaan, recht de ruimte in.',ceres:'Witte zoutvlekken uit een verborgen zee.',puin:'Bijna gewichtloos: spring van rots naar rots.',ster:'Er groeit iets. En er loopt iets rond.',rood:'Zwarte planten onder een reusachtige rode zon.',blauw:'Fel, heet en vol edelstenen. Schuil op tijd.',ijs:'Oud ijs van voor de planeten.'};
// hoe compleet een wereld is: mineralen, bijzondere plekken, het eigen onderzoek en de diepe kern
const volledig=p=>{const B=p.wereld||p.bron,l=[...Object.keys(Mineralen.lijst(p)).map(i=>['bk_min',Smid.ken(i),Mineralen.L[i].n,i]),...(B?(Loop.VIND[B]||[]).filter(q=>q.n!=='Yutu-2').map(q=>['bk_plek',Avond.heeft(`l:${B}:${q.n}`),BT.en&&q.e||q.n]):[]),...(Eigen.soort(p)?[['bk_ond',!!Smid.s.onderz?.[Uitrusting.sleutel(p)],t_('ue_'+Eigen.soort(p))]]:[]),['bk_kern',!!Smid.s.kern?.[Smid.vnaam(p)],t_('bk_kern')],...(Nest.id(p)?[['bk_nest',Nest.heeft(Nest.id(p)),t_('rel_'+Nest.id(p))]]:[])];return{l,f:l.filter(q=>q[1]).length/l.length}};
// gasreuzen hebben geen grond: daar duik je de wolken in
const GAS={Jupiter:'Duik langs wolken van ammoniak en water, tot waar een sonde in 1995 stilviel.',Saturn:'Val door gele nevel, met ringen boven je hoofd.',Uranus:'De koudste wolken van alle planeten. Ze ruiken naar rotte eieren.',Neptune:'De hardste wind van het zonnestelsel, ruim 2.000 km per uur.'};
const tekst = {};
tekst.hemel = () => HemelScherm.paneelHemel(); tekst.boek = () => HemelScherm.boek(); tekst.dier = () => Dierboek.boek();
// ---- je niveau: wat er straks komt
const NAAM = {g: k => bNaam(k), m: k => t_('m_' + k), t: k => t_('te_' + k), x: k => t_(k)}, XIC = {x_pak3: 'helm', x_pak4: 'helm', x_pak5: 'helm', x_tank: 'brandstof', x_proef: 'monster', x_top: 'ster'};
const ding = ([s, k]) => `<div class="nd">${s === 'g' ? foto('g', k, 1) : s === 'm' ? foto('m', k) : ic(s === 't' ? 'kaart' : XIC[k] || 'ster')}<span>${NAAM[s](k)}</span></div>`;
tekst.niveau = () => { const q = Niveau.balk(), n = q.n, straks = Array.from({length: max(0, Niveau.MAX - n)}, (_, i) => n + 1 + i).filter(i => Niveau.geeft(i).length).slice(0, 3); return `<article class="nivk"><div class="nst"><b>${n}</b></div><div><h3>${t_('nivK', {n})}</h3><i class="tb"><u style="width:${q.f * 100}%"></u></i><p>${q.nodig ? t_('nivNog', {n: q.nodig - q.heb}) : t_('nivTop')}</p></div></article><p class="kopt">${t_('nivHoe')}</p>${straks.map(i => `<h3 class="wk">${t_('nivStraks', {n: i})}</h3><div class="nds">${Niveau.geeft(i).map(ding).join('')}</div>`).join('')}`; };
const TITEL = {niveau: 'nivK', kist: 'kiK'}, BOEK = ['verz', 'dier', 'taak'];
const titel = tab => t_(TITEL[tab], {n: Niveau.nu()});
return {st, ic, cap, naam, bNaam, nl, tijd, prijs, sterren_, foto, ding, XIC, REDEN, GAS, volledig, tekst, titel, BOEK};
})();
