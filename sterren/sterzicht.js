// Staan bij een willekeurige ster in een sterrenstelsel. Op een ster zelf kun je niet staan, dus je staat op een verzonnen wereld ernaast.
// Echt: de soort ster (temperatuur, grootte, licht), hoe groot hij aan de hemel staat, hoe lang het jaar duurt, de kleur van de lucht en de sterrenhemel van die plek. Verzonnen: de wereld en haar lucht.
// maak() geeft bij dezelfde ster altijd dezelfde gegevens. Beeld en tekst komen allebei uit die gegevens, dus ze kunnen elkaar niet tegenspreken.
// Feiten en bronnen: game-design/rework/stelsel.md
Object.assign(BT.N, {
  uzs_O: ['Blauwe reuzenster', 'Blue giant star'], uzs_B: ['Blauwe ster', 'Blue star'], uzs_A: ['Witte ster', 'White star'], uzs_F: ['Geelwitte ster', 'Yellow-white star'], uzs_G: ['Gele dwerg, zoals de zon', 'Yellow dwarf, like the sun'], uzs_K: ['Oranje dwerg', 'Orange dwarf'], uzs_M: ['Rode dwerg', 'Red dwarf'], uzs_RG: ['Rode reus', 'Red giant'], uzs_RS: ['Rode superreus', 'Red supergiant'], uzs_BS: ['Blauwe superreus', 'Blue supergiant'], uzs_HB: ['Oude blauwe reus', 'Old blue giant'],
  uzk_zwart: ['zwart', 'black'], uzk_blauw: ['blauw', 'blue'], uzk_lichtblauw: ['lichtblauw', 'pale blue'], uzk_paars: ['paars', 'purple'], uzk_roze: ['roze', 'pink'], uzk_oranje: ['oranje', 'orange'], uzk_geel: ['geel', 'yellow'], uzk_wit: ['wit', 'white'], uzk_groenblauw: ['groenblauw', 'blue-green'], uzk_rood: ['rood', 'red'], uzk_bruin: ['bruin', 'brown'], uzk_groen: ['groen', 'green'],
  uz_geen: ['De hemel is overdag zwart, want hier is geen lucht die licht rondkaatst.', 'The sky is black by day, because there is no air here to scatter light.'],
  uz_gas: ['De lucht is {k}, want gas kaatst blauw licht het vaakst alle kanten op.', 'The sky is {k}, because gas scatters blue light the most.'],
  uz_laag: ['Gas kaatst blauw licht het vaakst rond, dus hoog is de lucht {k}. Laag is dat blauw onderweg kwijtgeraakt.', 'Gas scatters blue light the most, so high up the sky is {k}. Low down, that blue got lost along the way.'],
  uz_gasrood: ['De lucht is {k}. Gas kaatst blauw het best rond, maar deze ster geeft bijna geen blauw.', 'The sky is {k}. Gas scatters blue best, but this star gives hardly any blue.'],
  uz_gastwee: ['Hoog is de lucht {k}, laag {h}. Gas kaatst blauw het best rond, maar deze ster geeft bijna geen blauw.', 'High up the sky is {k}, low down {h}. Gas scatters blue best, but this star gives hardly any blue.'],
  uz_gaslang: ['De lucht is {k}: het licht komt laag binnen en raakt onderweg zijn blauw kwijt.', 'The sky is {k}: the light comes in low and loses its blue along the way.'],
  uz_gasblauw: ['De lucht is diep {k}: gas kaatst blauw het best rond, en deze hete ster geeft er veel van.', 'The sky is deep {k}: gas scatters blue best, and this hot star gives plenty of it.'],
  uz_stof: ['De lucht is {k}, want roestig stof slikt blauw licht in en kaatst de rest rond.', 'The sky is {k}, because rusty dust absorbs blue light and scatters the rest.'],
  uz_as: ['De lucht is {k}: vulkaanstof kaatst rood licht rond, het gas eronder blauw, en samen wordt dat paars.', 'The sky is {k}: volcanic dust scatters red light, the gas below scatters blue, and together that makes purple.'],
  uz_asrood: ['De lucht is {k}, want hoog vulkaanstof kaatst vooral rood licht rond.', 'The sky is {k}, because high volcanic dust scatters mostly red light.'],
  uz_nevel: ['De lucht is {k}, want een nevel van koolstofdeeltjes slikt blauw en groen licht in.', 'The sky is {k}, because a haze of carbon-rich specks absorbs blue and green light.'],
  uz_dik: ['De lucht is {k}, want ze is zo dik dat blauw licht al verstrooid is voordat het je bereikt.', 'The sky is {k}, because it is so thick that blue light is scattered away before it reaches you.'],
  uz_methaan: ['De lucht is {k}, want methaangas slikt rood licht in en laat groen en blauw over.', 'The sky is {k}, because methane gas absorbs red light and leaves green and blue.'],
  uzp_kern: ['Zo dicht bij het hart staan de sterren op elkaar gepakt, dus echt donker wordt het hier nooit.', 'This close to the heart the stars are packed together, so it never gets truly dark.'],
  uzp_schijf: ['De band aan de hemel is het stelsel zelf: je zit erin en kijkt er van opzij doorheen.', 'The band across the sky is the galaxy itself: you are inside it, looking through it edge-on.'],
  uzp_rand: ['Dit is de buitenkant: aan een kant hangt het hele stelsel, aan de andere kant is het bijna leeg.', 'This is the outer edge: the whole galaxy hangs on one side, and the other side is almost empty.'],
  uzp_halo: ['Je zit buiten de schijf, dus je ziet het stelsel van een afstand aan de hemel hangen.', 'You are outside the disc, so you see the galaxy hanging in the sky from a distance.'],
  uzp_bol: ['Je zit in een bolhoop. In het midden van zo’n hoop is de nacht zo’n 25 keer lichter dan bij ons.', 'You are inside a globular cluster. In the middle of one, the night is about 25 times brighter than ours.'],
  uzp_kraam: ['De roze gloed is waterstof, die licht geeft door de hete jonge sterren hier.', 'The pink glow is hydrogen, lit up by the hot young stars here.'],
  uzp_buur: ['Je zit in een klein buurstelsel en kijkt uit op het grote.', 'You are in a small neighbour galaxy, looking out at the big one.'],
  uzp_staart: ['Je zit in een sliert sterren die door de botsing naar buiten is getrokken.', 'You are in a stream of stars pulled outward by the collision.'],
  uzp_leeg: ['Buiten dit kleine stelsel is het bijna leeg. De slierten in de verte zijn duizenden andere stelsels.', 'Outside this small galaxy it is almost empty. The threads in the distance are thousands of other galaxies.'],
  uzp_dicht: ['De lucht is hier zo dicht dat je ’s nachts geen ster ziet.', 'The air is so thick here that you see no stars at night.'],
  uz_dubbel: ['Er staan hier twee sterren, dus alles heeft twee schaduwen. Jij ook.', 'There are two stars here, so everything has two shadows. You too.'],
  uzh_ster: ['De ster', 'The star'], uzh_hemel: ['Aan de hemel', 'In the sky'], uzh_jaar: ['Een jaar hier', 'A year here'], uzh_plek: ['De plek', 'The place'], uzh_nacht: ['De nacht', 'The night'], uzh_grond: ['De grond', 'The ground'], uzh_echt: ['Echt', 'Real'], uzh_verz: ['Verzonnen', 'Made up'], uzh_weten: ['Hoe weten we dat', 'How we know'],
  uzr_ster: ['{t} graden, {r} zo breed als de zon en {l} zoveel licht.', '{t} degrees, {r} as wide as the sun, with {l} the light.'], uzr_keer: ['{n} keer', '{n} times'], uzr_net: ['net', 'just'],
  uzr_hemel: ['De ster staat hier {n} zo breed aan de hemel als de zon bij ons.', 'The star looks {n} as wide in the sky here as the sun does to us.'], uzr_punt: ['De ster is hier een stip, {n} smaller dan de zon bij ons. Zo’n hete ster moet ver weg staan, anders smelt alles.', 'The star is a dot here, {n} narrower than the sun looks to us. A star this hot has to be far away, or everything melts.'],
  uzr_koud: ['De ster is hier een stip, {n} smaller dan de zon bij ons. Deze wereld draait er ver vandaan en is daarom zo koud.', 'The star is a dot here, {n} narrower than the sun looks to us. This world orbits far from it, which is why it is so cold.'],
  uzr_dag: ['{n} dagen', '{n} days'], uzr_uur: ['{n} uur', '{n} hours'], uzr_jaar: ['{n} jaar', '{n} years'],
  uzr_plek: ['Ongeveer {n} lichtjaar van het hart.', 'About {n} light-years from the heart.'], uzr_nacht: ['Met het blote oog zie je hier naar schatting {n} sterren. Op aarde zijn dat er op een donkere plek ongeveer 3.000.', 'With the naked eye you would see an estimated {n} stars here. From a dark place on Earth it is about 3,000.'],
  uzr_vroeg: ['Zo vroeg in het heelal waren rotswerelden waarschijnlijk nog heel zeldzaam.', 'This early in the universe, rocky worlds were probably still very rare.'],
  uzr_echt: ['De soort ster, zijn kleur, zijn grootte aan de hemel en de hemel van deze plek. De kleuren van de nacht zijn feller dan je oog ze zou zien.', 'The kind of star, its colour, its size in the sky and the sky of this place. The night colours are stronger than your eye would see.'],
  uzr_verz: ['Deze wereld, haar grond en haar lucht. Losse planeten in andere stelsels kunnen we nog niet zien.', 'This world, its ground and its air. We cannot yet see single planets in other galaxies.'],
  uzr_weten: ['Kleur verraadt hoe heet een ster is: rood is koel, blauw is heet. Uit warmte en licht samen volgt hoe groot hij is.', 'Colour tells how hot a star is: red is cool, blue is hot. Heat and light together tell how big it is.'],
  uzg_roest: ['Rood zand. Dat is roest: ijzer dat zuurstof heeft gepakt.', 'Red sand. That is rust: iron that has taken up oxygen.'], uzg_basalt: ['Zwart zand van basalt, gestolde lava.', 'Black sand of basalt, solidified lava.'], uzg_gips: ['Wit zand van gips, dat achterblijft als water verdampt.', 'White sand of gypsum, left behind when water evaporates.'], uzg_olivijn: ['Groen zand van olivijn, een kristal uit lava.', 'Green sand of olivine, a crystal from lava.'], uzg_rots: ['Grijs gruis, fijngeslagen door inslagen.', 'Grey rubble, ground down by impacts.'], uzg_ijs: ['Waterijs, hier zo hard als steen.', 'Water ice, as hard as rock here.'], uzg_roodijs: ['IJs met een rode korst: straling maakt van methaan donkerrode stof.', 'Ice with a red crust: radiation turns methane into dark red matter.'], uzg_zout: ['Een zoutvlakte. Hier stond ooit een zee.', 'A salt flat. There was once a sea here.'], uzg_lava: ['Gesmolten gesteente onder een dunne korst. De ster staat zo dichtbij dat steen smelt.', 'Molten rock under a thin crust. The star is so close that rock melts.'], uzg_zee: ['Water, want de ster staat op de goede afstand: niet te heet en niet te koud.', 'Water, because the star is at the right distance: not too hot and not too cold.'], uzg_meer: ['Een meer van vloeibaar methaan. Water is hier hard als steen.', 'A lake of liquid methane. Water is as hard as rock here.'], uzg_mesa: ['Rotslagen, een voor een blootgelegd door de wind.', 'Layers of rock, laid bare one by one by the wind.'],
});
const Sterzicht = (() => {
const {PI, sin, cos, min, max, abs, exp, sqrt, pow, log, floor, hypot, round} = Math, klem = (x, a, b) => min(b, max(a, x)), mix = (a, b, x) => a + (b - a) * x, vloei = (a, b, x) => { x = klem((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, t_ = BT.t;
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }, reeks = z => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---------------------------------------------------------------- soorten sterren: temperatuur (kelvin), breedte (zon = 1), gewicht
const STER = {O: [31000, 41000, 7.5, 12, 25], B: [11500, 26000, 2.6, 6.5, 6], A: [7700, 9900, 1.6, 2.4, 2], F: [6150, 7400, 1.15, 1.6, 1.25], G: [5350, 6000, .86, 1.08, 1], K: [3950, 5200, .6, .84, .7], M: [2700, 3750, .13, .56, .25], RG: [3500, 4700, 11, 60, 1.2], RS: [3400, 3950, 350, 800, 15], BS: [12000, 24000, 22, 55, 20], HB: [7800, 10500, 3, 4.2, .65]};
const KANS = {blauw: {B: 30, A: 28, F: 15, O: 9, BS: 14, HB: 4}, warm: {G: 20, K: 21, M: 27, RG: 24, RS: 3, F: 5}, roze: {O: 32, B: 50, A: 12, BS: 6}, oud: {RG: 36, K: 22, M: 18, G: 10, HB: 14}, kern: {RG: 34, K: 25, M: 24, G: 17}};
const kies = (o, r) => { const l = Object.entries(o); let x = r() * l.reduce((s, q) => s + q[1], 0); for (const [k, v] of l) if ((x -= v) < 0) return k; return l[0][0]; };
// kleur van een gloeiend lichaam op 615, 535 en 450 nanometer, de helderste op 1
const planck = (l, T) => 1 / (pow(l, 5) * (exp(14388 / (l * T)) - 1)), gloei = T => { const k = [.615, .535, .45].map(l => planck(l, T) / planck(l, 6200)), m = max(...k); return k.map(v => v / m); };

// ---------------------------------------------------------------- lucht. ray: gas (Rayleigh, sterker naar blauw), stof: deeltjes, alb: wat ze terugkaatsen, g: hoe ver vooruit, slik: wat gas inslikt
const RAY = [.052, .098, .2];
const LUCHT = {
  geen: r => ({ray: 0, stof: 0, alb: [1, 1, 1], g: [.5, .5, .5], slik: [0, 0, 0]}),
  gas: r => ({ray: mix(.35, 2.1, r()), stof: mix(.01, .06, r()), alb: [1, 1, 1], g: [.76, .76, .76], slik: [0, .01, 0]}),
  stof: r => ({ray: .03, stof: mix(.35, .95, r()), alb: [.98, mix(.54, .67, r()), mix(.26, .4, r())], g: [.5, .54, .6], slik: [0, 0, 0]}),
  as: r => ({ray: mix(1.1, 1.8, r()), stof: mix(.2, .32, r()), alb: [1, .32, .8], g: [.3, .3, .3], slik: [0, .16, .0]}),
  nevel: r => ({ray: .4, stof: mix(1.3, 2.2, r()), alb: [.97, mix(.66, .74, r()), mix(.2, .34, r())], g: [.45, .45, .45], slik: [0, .06, .3]}),
  dik: r => ({ray: mix(9, 14, r()), stof: .5, alb: [1, .9, .7], g: [.5, .5, .5], slik: [0, .28, .95], dik: 1}),
  methaan: r => ({ray: mix(1.3, 2.4, r()), stof: .03, alb: [1, 1, 1], g: [.6, .6, .6], slik: [mix(.55, .9, r()), .04, 0]}),
};
// welke wereld past bij hoeveel licht hij krijgt (aarde = 1)
const WERELD_ = {
  rots: {S: [.3, 7], l: {geen: 1}, g: ['rots', 'basalt', 'roest'], v: ['krater', 'mesa', 'naald']}, lava: {S: [160, 340], l: {geen: 1}, g: ['lava'], v: ['lava']},
  ijs: {S: [.03, .3], l: {geen: 4, gas: 5, methaan: 5}, g: ['ijs', 'ijs', 'roodijs'], v: ['schots', 'naald', 'berg']}, zee: {S: [.4, 1.05], l: {gas: 6, as: 3}, g: ['zee'], v: ['kust']},
  duin: {S: [.4, 1.9], l: {stof: 5, gas: 5, as: 3}, g: ['roest', 'basalt', 'gips', 'olivijn', 'roest'], v: ['duin', 'duin', 'mesa']}, zout: {S: [.8, 1.8], l: {gas: 4, stof: 2, as: 2}, g: ['zout'], v: ['zout']}, meer: {S: [.008, .03], l: {nevel: 6, methaan: 2}, g: ['meer'], v: ['kust']}, oven: {S: [1.5, 2.6], l: {dik: 1}, g: ['basalt', 'rots'], v: ['krater', 'mesa']}, berg: {S: [.35, 1.4], l: {gas: 5, as: 3, stof: 2}, g: ['mesa', 'basalt', 'rots'], v: ['berg', 'mesa', 'naald']},
};
const GRONDKL = {roest: [[.62, .3, .16], [.42, .18, .1]], basalt: [[.13, .125, .13], [.07, .068, .075]], gips: [[.86, .84, .8], [.7, .68, .66]], olivijn: [[.34, .4, .2], [.2, .24, .13]], rots: [[.4, .38, .36], [.24, .23, .225]], ijs: [[.74, .84, .92], [.42, .6, .74]], roodijs: [[.8, .74, .7], [.42, .19, .13]], zout: [[.88, .85, .82], [.66, .6, .57]], lava: [[.1, .085, .085], [.05, .042, .045]], zee: [[.5, .44, .36], [.3, .27, .23]], meer: [[.36, .27, .19], [.2, .14, .1]], mesa: [[.66, .42, .27], [.42, .22, .15]]};

// ---------------------------------------------------------------- hetzelfde licht als in de tekening, voor de naam van de kleur en de belichting
const massa = h => 1 / (max(h, 0) * .97 + .03);
function luchtkleur(d, h, mu, zon) { // d gegevens, h sinus van de kijkhoogte, mu cosinus van de hoek met de ster, zon: sinus van de hoogte van de ster
  const u = [0, 0, 0], a = d.lucht, m = massa(h); if (d.l === 'geen') return u; const ms = zon > 0 ? massa(zon) : 33 + min(90, -zon * 420), dag = vloei(-.24, .06, zon), F = .75 * (1 + mu * mu);
  for (const s of d.sterren) for (let i = 0; i < 3; i++) { const R = RAY[i] * a.ray, H = a.stof, tau = R + H, T = exp(-tau * m), g = a.g[i], hg = min(2.6, (1 - g * g) / pow(1 + g * g - 2 * g * mu, 1.5)), weg = exp(-(R * .16 + H * (1 - a.alb[i] * .55) * .22) * min(ms, 14)), diep = a.dik ? exp(-R * .42) * 1.6 : 1;
    u[i] += s.k[i] * s.deel * (R * F + H * a.alb[i] * hg) / tau * (1 - T) * weg * diep * dag * (a.dik ? 1 : mix(1, exp(-R * min(ms, m) * .42) * [1.25, 1.05, .9][i], vloei(.45, 0, h) * vloei(-.2, 1, mu))) * exp(-a.slik[i] * min(m, 3.2)); }
  return u;
}
const beeldkleur = (d, c) => { const M = max(...c, 1e-6), f = (1 - exp(-M * d.licht)) / M, u = c.map(v => mix(v * f, 1 - exp(-v * d.licht), .3)), g = (u[0] + u[1] + u[2]) / 3; return u.map(v => mix(v, g, .1)); };
function naamKleur(c) { const [r, g, b] = c, M = max(r, g, b), m = min(r, g, b), s = M ? (M - m) / M : 0; if (M < .05) return 'zwart'; let h = 0; if (M > m) h = M === r ? ((g - b) / (M - m) + 6) % 6 : M === g ? (b - r) / (M - m) + 2 : (r - g) / (M - m) + 4; h *= 60;
  if (s < .13) return 'wit'; if (h < 16 || h >= 345) return s < .4 ? 'roze' : 'rood'; if (h < 44) return M < .42 ? 'bruin' : 'oranje'; if (h < 72) return 'geel'; if (h < 150) return 'groen'; if (h < 199) return 'groenblauw'; if (h < 243) return s < .34 ? 'lichtblauw' : 'blauw'; if (h < 312) return 'paars'; return 'roze'; }

// ---------------------------------------------------------------- alles over deze plek, altijd hetzelfde bij dezelfde ster
// q: {g stelsel, i nummer, soort plek, kleur, r afstand tot het hart (0..1), h hoogte, lj, dicht}
const vast = {};
function maak(q) {
  const id = q.g + ':' + q.i, r = reeks(hash(id)), d = {id, g: q.g, i: q.i, q}; for (let i = 0; i < 4; i++) r();
  const bak = q.g === 'JADES' ? (r() < .8 ? 'roze' : 'warm') : q.soort === 'kern' ? 'kern' : q.soort === 'bol' || q.soort === 'halo' ? 'oud' : q.kleur, een = k => { const [t0, t1, r0, r1, m] = STER[k], f = r(), T = mix(t0, t1, f), R = mix(r0, r1, klem(f + (r() - .5) * .3, 0, 1)); return {s: k, T, R, L: R * R * pow(T / 5772, 4), M: m * mix(.85, 1.15, f), k: gloei(T)}; };
  const A = een(kies(KANS[bak], r)), st = [A]; d.twee = r() < .24; if (d.twee) { const l = {O: 'BA', B: 'AFG', A: 'FGK', F: 'GK', G: 'KM', K: 'M', M: 'M', RG: 'AGK', RS: 'BA', BS: 'BR', HB: 'GK'}[A.s]; const k = l[floor(r() * l.length)]; st.push(een(k === 'R' ? 'RG' : k)); }
  // de wereld
  const jong = {O: 1, BS: 1, RS: 1}[A.s], w = kies(q.g === 'JADES' ? {rots: 3, ijs: 5, lava: 3} : {rots: 13, lava: 9, ijs: 19, zee: jong ? 3 : 15, duin: 17, zout: 8, meer: 8, oven: 5, berg: 16}, r), W = WERELD_[w]; d.w = w; d.l = kies(W.l, r); if (d.l === 'as' && A.T < 4900) d.l = 'gas'; d.lucht = LUCHT[d.l](r); d.grond = W.g[floor(r() * W.g.length)]; d.vorm = W.v[floor(r() * W.v.length)];
  d.S = W.S[0] * pow(W.S[1] / W.S[0], r()); const L = st.reduce((s, x) => s + x.L, 0); d.a = sqrt(L / d.S); d.jaar = 365.25 * sqrt(d.a ** 3 / st.reduce((s, x) => s + x.M, 0)); for (const s of st) { s.hoek = 2 * Math.asin(min(.6, s.R * .00465 / d.a)); s.deel = s.L / L; } if (d.twee && st[1].deel < .08) { st[1].echt = st[1].deel; st[1].deel = .08; st[0].deel = .92; }
  d.groot = st[0].hoek / .0093; d.sterren = st;
  // waar alles aan de hemel staat: het hart van het stelsel mooi boven de horizon, de ster ernaast
  const dicht = d.l === 'dik' || d.l === 'nevel'; d.dicht = dicht; d.hart = mix(24, 43, r()) * PI / 180; d.rol = r() * 6.2832; const kant = r() < .5 ? -1 : 1; st[0].az = kant * mix(.1, .21, r()); st[0].el = (d.l === 'as' ? mix(3, 7, r()) : d.l === 'geen' ? mix(9, 23, r()) : d.l === 'dik' ? mix(16, 30, r()) : mix(5, 17, r())) * PI / 180 + st[0].hoek * .3; if (st[1]) { st[1].az = st[0].az - kant * mix(.16, .34, r()); st[1].el = st[0].el + mix(-.02, .16, r()); }
  if (r() < .3 && !dicht) d.maan = {az: -kant * mix(.18, .36, r()), el: mix(.34, .62, r()), r: mix(.02, .11, pow(r(), 1.6)), soort: r() < .45 ? 1 : 0, k: [[.8, .72, .6], [.55, .66, .82], [.72, .7, .68], [.8, .56, .42]][floor(r() * 4)], z: r() * 50, ring: r() < .4};
  d.kijk = [st[0].az * .55, .13]; d.zaad = r() * 1000; d.kl = GRONDKL[d.grond].map(k => k.map(v => v * mix(.9, 1.1, r())));
  // belichting: helder genoeg om te zien, en een dunne lucht blijft donkerder dan een dikke
  d.licht = 1; { const c = luchtkleur(d, .57, .2, max(.12, sin(st[0].el))), e = luchtkleur(d, .3, .9, max(.12, sin(st[0].el))), M = max(...c) * .6 + max(...e) * .4; d.licht = M > 0 ? klem((d.lucht.ray < .6 && d.l === 'gas' ? .6 : 1) * .8 / M, .1, 9) : 1; } d.hemelkl = beeldkleur(d, luchtkleur(d, .44, .8, sin(st[0].el))); d.kleur = d.l === 'geen' ? 'zwart' : naamKleur(d.hemelkl); d.laagkl = beeldkleur(d, luchtkleur(d, .19, .96, sin(st[0].el))); d.laag = d.l === 'geen' ? 'zwart' : naamKleur(d.laagkl); if (d.l !== 'geen' && d.l !== 'gas') d.kleur = naamKleur(d.beeldkl = beeldkleur(d, luchtkleur(d, .34, .9, sin(st[0].el))));
  d.nacht = q.soort === 'kern' ? 3000 * mix(40, 400, r()) : q.soort === 'bol' ? 3000 * mix(8, 40, r()) : 3000 * klem(exp((.45 - q.r) * 3.2), .12, 6) * (q.soort === 'halo' ? .08 : q.soort === 'staart' ? .1 : q.soort === 'buur' ? 1.5 : 1); return d;
}

// ---------------------------------------------------------------- de tekst, uit dezelfde gegevens
const nl = (x, n = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: n}), rond = (x, n = 2) => { const v = Number(x.toPrecision(n)); return nl(v, v < 1 ? 3 : v < 10 ? 1 : 0); }, keer = x => x > .94 && x < 1.06 ? t_('uzr_net') : t_('uzr_keer', {n: rond(x)});
const netKeer = x => { const k = keer(x); return x > .94 && x < 1.06 ? (BT.en ? 'just as' : 'net') : k; };
function zinnen(d) {
  const T = d.sterren[0].T, c = {k: t_('uzk_' + d.kleur), h: t_('uzk_' + d.laag)}; const dag = d.l === 'gas' ? t_(/blauw/.test(d.kleur) ? (/blauw/.test(d.laag) ? T > 7600 && d.kleur === 'blauw' ? 'uz_gasblauw' : 'uz_gas' : 'uz_laag') : T >= 4600 ? 'uz_gaslang' : d.laag !== d.kleur ? 'uz_gastwee' : 'uz_gasrood', c) : t_('uz_' + (d.l === 'as' && d.kleur !== 'paars' ? 'asrood' : d.l), c);
  return {dag: d.twee && d.l === 'geen' ? dag + ' ' + t_('uz_dubbel') : dag, nacht: d.dicht ? t_('uzp_dicht') : t_('uzp_' + (d.q.soort === 'schijf' && d.q.r > .72 ? 'rand' : d.q.soort))};
}
function rijen(d) {
  const s = d.sterren[0], j = d.jaar, u = [], vol = (x) => BT.en ? (x > .94 && x < 1.06 ? 'just' : rond(x) + ' times') : keer(x);
  u.push(['ster', t_('uzr_ster', {t: rond(s.T - 273), r: netKeer(s.R), l: BT.en && s.L > .94 && s.L < 1.06 ? 'about' : s.L > .94 && s.L < 1.06 ? 'even' : rond(s.L) + (BT.en ? ' times' : ' keer')}) + (d.twee ? ' ' + t_('uz_dubbel') : '')]);
  u.push(['hemel', d.groot < .3 ? t_(d.S < .3 ? 'uzr_koud' : 'uzr_punt', {n: t_('uzr_keer', {n: rond(1 / d.groot)})}) : t_('uzr_hemel', {n: netKeer(d.groot)})]);
  u.push(['jaar', j < 3 ? t_('uzr_uur', {n: rond(j * 24)}) : j < 900 ? t_('uzr_dag', {n: rond(j)}) : t_('uzr_jaar', {n: rond(j / 365.25)})]); u.push(['grond', t_('uzg_' + d.grond)]);
  const p = []; if (d.q.lj) p.push(t_('uzr_plek', {n: rond(d.q.lj)})); if (d.g === 'JADES') p.push(t_('uzr_vroeg')); if (p.length) u.push(['plek', p.join(' ')]); u.push(['nacht', d.dicht ? t_('uzp_dicht') : t_('uzr_nacht', {n: rond(d.nacht, 1)})]);
  u.push(['weten', t_('uzr_weten')], ['echt', t_('uzr_echt')], ['verz', t_('uzr_verz')]); return u.map(([k, t]) => [t_('uzh_' + k), t, k]);
}
const css = k => `rgb(${k.map(v => round(255 * pow(klem(v, 0, 1), .8))).join()})`;
// de ster naast de zon, echt op schaal. Is het verschil te groot, dan past er maar een stuk van
function tekening(d) {
  const s = d.sterren[0], R = s.R, k = css(s.k), zon = '#fff0d8'; const g = R > 1 ? min(62, 62) : 62 * R, z = R > 1 ? 62 / R : 62; const naam = `<text x="{x}" y="150" text-anchor="middle">{t}</text>`, deze = BT.en ? 'this star' : 'deze ster', dz = BT.en ? 'our sun' : 'onze zon';
  return `<svg class="stteken" viewBox="0 0 320 160" role="img" aria-label="${deze}, ${dz}"><circle cx="105" cy="70" r="${max(.8, g)}" fill="${k}"/><circle cx="238" cy="70" r="${max(.8, z)}" fill="${zon}"/>${max(z, g) && min(z, g) < 3 ? `<circle cx="${z < g ? 238 : 105}" cy="70" r="9" fill="none" stroke="#fff6" stroke-dasharray="2 3"/>` : ''}${naam.replace('{x}', 105).replace('{t}', deze)}${naam.replace('{x}', 238).replace('{t}', dz)}</svg>`;
}

// ---------------------------------------------------------------- het landschap
const RUIS = `precision highp float;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64)*p*2.03+7.1;a*=.5;}return s*1.06;}
uniform vec3 zr[2],zk[2];uniform float zd[2],zh[2];uniform vec3 ray,alb,gg,slik;uniform float stof,dik,licht,tijd,hemel;
float am(float h){return 1./(max(h,0.)*.97+.03);}
vec3 lucht(vec3 d){vec3 u=vec3(0.);if(hemel<.5)return u;float m=am(d.y);vec3 tau=ray+stof,T=exp(-tau*m);for(int i=0;i<2;i++){if(zd[i]<=0.)continue;float z=zr[i].y,ms=z>0.?am(z):33.+min(90.,-z*420.),dag=smoothstep(-.24,.06,z),mu=dot(d,zr[i]);vec3 hg=min(vec3(2.6),(1.-gg*gg)/pow(1.+gg*gg-2.*gg*mu,vec3(1.5)));
vec3 weg=exp(-(ray*.16+stof*(1.-alb*.55)*.22)*min(ms,14.));vec3 bijzon=vec3(1.);if(dik<.5)bijzon=mix(vec3(1.),exp(-ray*min(ms,m)*.42)*vec3(1.25,1.05,.9),smoothstep(.45,.0,d.y)*smoothstep(-.2,1.,mu));
u+=zk[i]*zd[i]*(ray*.75*(1.+mu*mu)+stof*alb*hg)/tau*(1.-T)*weg*(dik>.5?exp(-ray*.42)*1.6:vec3(1.))*dag*bijzon;}return u*exp(-slik*min(m,3.2));}
vec3 beeld(vec3 c){float M=max(1e-6,max(c.r,max(c.g,c.b)));vec3 u=mix(c*(1.-exp(-M*licht))/M,1.-exp(-c*licht),.3);return mix(u,vec3(dot(u,vec3(.3333))),.1);}
`;
const HEMEL = RUIS + `varying vec2 v;uniform mat3 F;uniform vec2 asp;uniform vec4 maan,mk;uniform vec3 mz;uniform float pool,dagl,mist;
void main(){vec3 d=normalize(F*vec3((v*2.-1.)*asp,-1.));float m=am(d.y);vec3 tau=hemel>.5?ray+stof:vec3(0.),T=exp(-tau*min(m,20.));vec3 s=beeld(lucht(d)),c=vec3(0.);float a=0.;
// een maan of buurplaneet, verlicht door dezelfde ster
if(maan.w>0.){vec3 x=normalize(cross(vec3(0,1,0),maan.xyz)),y=cross(maan.xyz,x);float z=dot(d,maan.xyz);vec2 p=vec2(dot(d,x),dot(d,y))/maan.w;float r=length(p);if(z>0.){if(r<1.){vec3 n=normalize(x*p.x+y*p.y-maan.xyz*sqrt(1.-r*r));float l=max(0.,dot(n,normalize(zr[0]-maan.xyz*.25)));vec2 q=vec2(dot(n,x),dot(n,y));float b=mz.y>.5?fb(vec3(q.y*7.+fb(vec3(q*2.,mz.x))*.9,q.x*.7,mz.x)):fb(vec3(n*3.+mz.x))*.65+fb(vec3(n*9.+mz.x))*.45;vec3 k=mk.rgb*(.45+.85*b)*zk[0];float rd=smoothstep(1.,.985,r);c=mix(c,k*pow(l,.8)*1.15+k*.006,rd);a=rd;}
if(mz.z>.5){vec2 q=vec2(p.x*.94+p.y*.34,(-p.x*.34+p.y*.94)*4.2);float e=length(q);if((q.y<0.||r>1.)&&e>1.35&&e<2.3){float g=smoothstep(1.35,1.42,e)*smoothstep(2.3,2.2,e)*(.35+.65*n3(vec3(e*26.,mz.x,0.)))*(1.-.85*smoothstep(.03,.0,abs(e-1.93)));c=mix(c,mk.rgb*zk[0]*.75,g*.8);a=max(a,g*.8);}}}}
for(int i=0;i<2;i++){if(zd[i]<=0.)continue;float h=acos(clamp(dot(d,zr[i]),-1.,1.)),R=zh[i];vec3 dof=exp(-tau*min(m,9.)*.55),K=zk[i]/max(zk[i].r,max(zk[i].g,zk[i].b));vec3 wit=mix(K,vec3(1.),.62);float ster=sqrt(zd[i]),q=max(0.,h-R),g=exp(-q/(.011+R*.3))*.95+exp(-q*15.)*.34+exp(-q*4.2)*.15;
vec3 ex=normalize(cross(vec3(0,1,0),zr[i])),ey=cross(zr[i],ex);vec2 u=vec2(dot(d,ex),dot(d,ey));float klein=smoothstep(.035,.004,R),sp=0.;for(int k=0;k<3;k++){float w=float(k)*1.0472+.35;vec2 e=vec2(cos(w),sin(w));sp+=exp(-abs(dot(u,vec2(-e.y,e.x)))*520.)*exp(-abs(dot(u,e))*19.);}g+=sp*klein*.6*step(0.,dot(d,zr[i]));
float zicht=1.-dik*.75-min(.6,stof*.3);c+=mix(K,vec3(1.),exp(-q*60.)*.7)*g*ster*mix(vec3(1.),dof,.8)*smoothstep(-.05,.01,zr[i].y+R)*zicht;
if(h<R){float e=h/R,l=sqrt(1.-e*e);vec3 k=mix(K,wit,.35+.65*l)*1.25;if(R>.02){vec3 n=(d-zr[i]*cos(h))/sin(R);float f=fb(n*5.+vec3(0.,tijd*.02,float(i)*9.))*.6+fb(n*15.-tijd*.02)*.4;k=mix(K,wit,l*.8)*(.86+.75*f)*(.72+.45*l);}float rd=smoothstep(R,R-max(.0006,R*.02),h);c=mix(c,max(k*dof,c*.75*step(R,.02)),rd);a=max(a,rd);}
}
// poollicht: zuurstof geeft groen licht, hoger ook rood
if(pool>0.){vec2 q=d.xz/(max(d.y,.0)+.16);float w=fb(vec3(q*.6,tijd*.03)),b=pow(max(0.,1.-abs(n3(vec3(q.x*.8+w*3.,q.y*.45,tijd*.04))*2.-1.)),5.),st=.55+.45*n3(vec3(q*7.+w*3.,tijd*.3));float e=smoothstep(.05,.2,d.y)*smoothstep(.95,.3,d.y);c+=(vec3(.12,1.,.42)*b*st+vec3(.7,.1,.3)*b*b*smoothstep(.3,.7,d.y))*e*pool*.6;}
float lum=max(s.r,max(s.g,s.b)),al=1.-(1.-clamp(dot(1.-T,vec3(.33))*.75,0.,1.))*(1.-smoothstep(.02,.34,lum));al=max(al,max(a,max(dagl*.76,mist)));c=c+s*(1.-min(1.,max(c.r,max(c.g,c.b)))*.55);c+=(h3(vec3(v*917.,tijd))-.5)*.008;gl_FragColor=vec4(clamp(c,0.,1.),al);}`;
const GROND = RUIS + `varying vec3 w,n;varying float dk;uniform vec3 A,B,gal,galr;uniform float soort,waas,Z,gl;uniform vec4 st[14];
float schaduw(vec3 p,vec3 l){float s=1.;if(l.y<=0.)return 0.;for(int i=0;i<14;i++){vec3 c=st[i].xyz-p;float t=dot(c,l);if(t>0.&&st[i].w>0.){float d=length(c-l*t);s=min(s,smoothstep(st[i].w*.62,st[i].w*1.04+t*.012,d));}}
// jij staat hier ook: een pak met een helm
vec2 q=-p.xz;float t=dot(q,l.xz)/max(1e-4,dot(l.xz,l.xz));if(t>0.){float d=length(q-l.xz*t),y=p.y+l.y*t,b=y<1.36?.23+.05*sin(y*4.):.0;float k=min(1.,smoothstep(b*.8,b+.02+t*.006,d)+smoothstep(1.34,1.44,y)),e=length(vec2(d,y-1.6));s=min(s,min(k,smoothstep(.17,.21+t*.006,e)));}return s;}
void main(){vec3 N=normalize(n),V=normalize(vec3(0.,1.7,0.)-w),L0=vec3(0.);float af=length(w-vec3(0.,1.7,0.)),dicht=smoothstep(90.,4.,af);vec3 P=w;float e=.03+af*.004;
float vv=smoothstep(140.,620.,af);float f=mix(fb(P*.35+Z),fb(P*.018+Z),vv),g=mix(fb(P*1.7+Z),fb(P*.05+Z),vv),k=smoothstep(.36,.66,f*.6+g*.4);vec3 al=mix(B,A,k);float water=0.,gloed=0.,ruw=.22;
if(soort<1.5){float rb=sin((P.x*.8+P.z*.5+fb(P*.22)*5.)*6.);N=normalize(N+vec3(rb*.3,0.,rb*.19)*smoothstep(55.,3.,af)*(.4+.6*g));al*=.93+.09*rb*dicht;ruw=.1;}
else if(soort<2.5){vec3 q=P*.22;q.xy+=fb(P*.12)*2.;float cr=abs(n3(q+Z)*2.-1.);float bl=smoothstep(.0,.09,cr);al=mix(B*vec3(.5,.8,1.05),al,.35+.65*bl);ruw=.14;}
else if(soort<3.5){vec2 q=P.xz*.42;q+=vec2(fb(P*.3),fb(P*.3+9.))*.8;vec2 ip=floor(q),fp=fract(q);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),r=o+vec2(h3(vec3(ip+o,1.)),h3(vec3(ip+o,2.)))-fp;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}float rd=smoothstep(.13,.03,sqrt(b)-sqrt(a));al=mix(al,A*1.12,rd*dicht);N=normalize(N+vec3(rd*.25*(h3(vec3(ip,3.))-.5),0.,rd*.2)*dicht);ruw=.09;}
else if(soort<4.5){float z=abs(fb(P*.16+Z)*2.-1.),y=abs(fb(P*.6+Z+3.)*2.-1.);gloed=(smoothstep(.085,.0,z)*1.5+smoothstep(.05,.0,y)*.7*smoothstep(.4,.05,z))*(1.-smoothstep(90.,520.,af)*.82)*(.65+.35*sin(tijd*.5+f*20.));ruw=.3;}
else if(soort<5.5){float y=P.y+(fb(P*.5+Z)-.5)*.5;al*=.75+.5*smoothstep(.35,.65,n3(vec3(y*1.3,Z,0.)))+.18*n3(vec3(y*5.,P.x*.05,Z));}
else if(soort<6.5){water=smoothstep(.02,-.02,P.y);al*=mix(.5,1.,smoothstep(.0,.3,P.y));}
float d1=smoothstep(130.,20.,af),d2=smoothstep(34.,5.,af),d3=smoothstep(9.,2.,af);vec3 X=vec3(1.,0.,0.),Zv=vec3(0.,0.,1.);vec3 du=vec3(0.);
if(d1>0.)du+=d1*vec3(n3(P*1.3+X*.12+Z)-n3(P*1.3-X*.12+Z),0.,n3(P*1.3+Zv*.12+Z)-n3(P*1.3-Zv*.12+Z))*1.6;if(d2>0.)du+=d2*vec3(n3(P*6.+X*.2)-n3(P*6.-X*.2),0.,n3(P*6.+Zv*.2)-n3(P*6.-Zv*.2))*.85;if(d3>0.)du+=d3*vec3(n3(P*27.+X*.3)-n3(P*27.-X*.3),0.,n3(P*27.+Zv*.3)-n3(P*27.-Zv*.3))*.55;
N=normalize(N-du*ruw*3.4);al*=1.+(n3(P*7.+Z)-.5)*.35*d2+(n3(P*31.)-.5)*.45*d3+(n3(P*.7+Z)-.5)*.3*(1.-vv);
if(water>.5){vec2 q=P.xz;float a1=tijd*.5,s=smoothstep(260.,6.,af);vec3 r=vec3(n3(vec3(q*.9+a1*.6,a1*.6))-.5,0.,n3(vec3(q*.9-a1*.4,a1*.6+9.))-.5)*.09+vec3(n3(vec3(q*3.1+a1,a1))-.5,0.,n3(vec3(q*3.1-a1,a1+9.))-.5)*.05;N=normalize(vec3(0.,1.,0.)+r*(.25+s));}
vec3 c=vec3(0.),top=lucht(vec3(0.,1.,0.)),hz=lucht(normalize(vec3(w.x,40.,w.z)));for(int i=0;i<2;i++){if(zd[i]<=0.)continue;vec3 l=normalize(zr[i]+vec3(0.,zh[i]*.5,0.));float ms=am(l.y);vec3 E=zk[i]*sqrt(zd[i])*exp(-(ray*.5+stof*(1.-alb*.6)*.6)*min(ms,9.))*(dik>.5?vec3(.35,.2,.08):vec3(1.))*smoothstep(-.03,.03,zr[i].y+zh[i]*.5);float s=schaduw(P,l);c+=al*E*(max(0.,dot(N,l))*.94+.06*max(0.,dot(N,l)*.5+.5))*s*2.7*gl*(1.-water);
if(water>.5||soort>1.5&&soort<3.5){vec3 h=normalize(l+V);float sp=pow(max(0.,dot(N,h)),water>.5?420.:60.)*(water>.5?5.:.35)*s;c+=E*sp;}}
c+=al*(top*.75+hz*.35)*licht*.62*(1.-water)*(.6+.4*N.y)*mix(1.,gl,.5);
// het licht van het stelsel zelf, als de ster onder is
c+=al*gal*(.35+.65*max(0.,dot(N,galr)))*(1.-water);c+=vec3(1.,.27,.04)*gloed*1.7+vec3(1.,.75,.25)*gloed*gloed*.5;
if(water>.5){vec3 r=reflect(-V,N);r.y=abs(r.y);float fr=.03+.97*pow(1.-max(0.,dot(N,V)),4.);c+=beeld(lucht(r))*fr*.95+gal*fr*pow(max(0.,dot(r,galr)),6.)*2.2+gal*fr*.35+B*top*licht*.12;}
c=1.-exp(-c*1.25);float nev=hemel>.5?1.-exp(-af*waas):0.;vec3 hor=normalize(vec3(w.x,max(4.,w.y*.6),w.z));c=mix(c,beeld(lucht(hor)),nev);gl_FragColor=vec4(c,1.);}`;
const VSOORT = {roest: 1, basalt: 0, gips: 1, olivijn: 1, rots: 0, ijs: 2, roodijs: 2, zout: 3, lava: 4, zee: 6, meer: 6, mesa: 5};

// ruis in gewone code, voor de vorm van het land
function ruis2(z) { const p = new Float32Array(4096), r = reeks(floor(z * 9973) + 7); for (let i = 0; i < 4096; i++) p[i] = r(); const h = (x, y) => p[((x * 57 + y * 131) & 4095 ^ (x >> 5) * 17 & 4095) & 4095], n = (x, y) => { const i = floor(x), j = floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return mix(mix(h(i, j), h(i + 1, j), u), mix(h(i, j + 1), h(i + 1, j + 1), u), v); }; const fb = (x, y, o = 5) => { let a = .5, s = 0; for (let i = 0; i < o; i++) { s += a * n(x, y); const X = x * 1.6 - y * 1.2 + 5.3; y = x * 1.2 + y * 1.6 + 1.7; x = X; a *= .5; } return s; }; return {n, fb, kam: (x, y, o = 5) => { let a = .5, s = 0; for (let i = 0; i < o; i++) { const q = 1 - abs(n(x, y) * 2 - 1); s += a * q * q; const X = x * 1.6 - y * 1.2 + 5.3; y = x * 1.2 + y * 1.6 + 1.7; x = X; a *= .5; } return s; }}; }
function hoogte(d) {
  const R = ruis2(d.zaad), {fb, kam, n} = R, z = d.zaad, v = d.vorm, a0 = d.zaad % 6.28, kr = []; const r = reeks(hash(d.id + 'k')); if (v === 'krater') for (let i = 0; i < 46; i++) { const a = r() * 6.28, q = 14 + 900 * pow(r(), 1.7), s = (3 + 90 * pow(r(), 3)) * min(1, q / 60); if (q - s * 1.5 > 4) kr.push([cos(a) * q, sin(a) * q, s]); }
  const berg = {krater: .75, duin: .35, mesa: .35, naald: .9, schots: .8, berg: 1.7, kust: .8, zout: 1.1, lava: .7}[v];
  return (x, y) => {
    const q = hypot(x, y), dicht = vloei(2, 34, q), az = Math.atan2(y, x); let h = 0;
    if (v === 'duin') { const w = fb(x * .006 + z, y * .006) * 90, u = (x * cos(a0) + y * sin(a0) + w) / 95, f = u - floor(u), k = f < .72 ? pow(f / .72, 1.5) : pow(1 - (f - .72) / .28, 1.25); h = k * (9 + 13 * fb(x * .004 + 3, y * .004 + z)) * dicht + fb(x * .05, y * .05) * .8 * dicht; }
    else if (v === 'mesa') { const m = fb(x * .0042 + z, y * .0042, 5), s = klem((m - .47) * 15, 0, 3), t = floor(s) + vloei(.0, .28, s - floor(s)); h = t * 26 * vloei(40, 190, q) + fb(x * .03, y * .03) * 3 * dicht; }
    else if (v === 'krater') { h = (fb(x * .014 + z, y * .014) - .45) * 13 * dicht + fb(x * .13, y * .13, 3) * .5; for (const [cx, cy, s] of kr) { const e = hypot(x - cx, y - cy) / s; if (e < 1.9) h += s * (e < 1 ? .3 * e * e - .2 : .1 * exp(-(e - 1) * 4.5)); } }
    else if (v === 'schots') { const k = kam(x * .018 + z, y * .018, 4); h = pow(max(0, k - .5), 1.4) * 34 * dicht + fb(x * .06, y * .06, 3) * .7 * dicht; }
    else if (v === 'zout') h = fb(x * .02, y * .02, 3) * .25;
    else if (v === 'lava') h = (fb(x * .02 + z, y * .02) - .45) * 7 * dicht;
    else if (v === 'kust') { const u = -y * .055 - 1.0 + (fb(x * .017 + z, y * .017) - .5) * 5.4; h = -u * .9 - .55 + kam(x * .02, y * .02 + z, 4) * 7 * vloei(5, -22, u) * dicht; h = y > -9 ? h : min(h, .0 + (fb(x * .0035 + 9, y * .0035 + z) - .585) * 260 * vloei(130, 420, q)); }
    else h = (fb(x * .009 + z, y * .009) - .42) * 26 * dicht + fb(x * .08, y * .08, 3) * .8 * dicht;
    // de verte: een keten bergen, met een dal waar je doorheen kijkt
    const ver = vloei(380, 1300, q) * (v === 'kust' ? vloei(-.35, .45, -sin(az + PI) * -1 + .0) * .0 + vloei(900, 1900, q) : 1), dal = .3 + .7 * vloei(.32, .62, fb(cos(az) * 1.7 + z, sin(az) * 1.7 + 4, 3)); h += kam(x * .00135 + z, y * .00135 + 7, 6) * 430 * berg * ver * dal - ver * 25 * (v === 'kust' ? 3.2 : 1); return h;
  };
}
// de bouwdoos hp komt van Stelsel: {T, punten, achterkant}
function toneel(d, hp) {
  const {T} = hp, sc = new T.Scene, cam = new T.PerspectiveCamera(62, 1, .1, 6000), H = hoogte(d), y0 = H(0, 0), U = {}, zet = (k, v) => { U[k] = {value: v}; }, S = d.sterren, V3 = (a) => new T.Vector3(...a), r = reeks(hash(d.id + 's'));
  zet('zr', [new T.Vector3, new T.Vector3]); zet('zk', [0, 1].map(i => V3(S[i]?.k || [0, 0, 0]))); zet('zd', [0, 1].map(i => S[i]?.deel || 0)); zet('zh', [0, 1].map(i => (S[i]?.hoek || .01) / 2)); zet('ray', V3(RAY.map(v => v * d.lucht.ray))); zet('alb', V3(d.lucht.alb)); zet('gg', V3(d.lucht.g)); zet('slik', V3(d.lucht.slik)); zet('stof', d.lucht.stof); zet('dik', d.lucht.dik || 0); zet('licht', d.licht); zet('tijd', 0); zet('hemel', d.l === 'geen' ? 0 : 1);
  zet('F', new T.Matrix3); zet('asp', new T.Vector2); const m = d.maan, bol = (az, el) => new T.Vector3(sin(az) * cos(el), sin(el), -cos(az) * cos(el)); zet('maan', m ? new T.Vector4(...bol(m.az, m.el).toArray(), m.r) : new T.Vector4(0, 1, 0, 0)); zet('mk', new T.Vector4(...(m?.k || [0, 0, 0]), 1)); zet('mz', new T.Vector3(m?.z || 0, m?.soort || 0, m?.ring ? 1 : 0)); zet('pool', 0); zet('dagl', 0); zet('mist', d.dicht ? 1 : 0);
  // hoeveel licht de nacht geeft, en waarvandaan
  const nh = {kern: .8, bol: .6, kraam: .6, schijf: .5, buur: .5, halo: .42, staart: .38, leeg: .34}[d.q.soort], warm = {kern: [1, .82, .58], bol: [1, .83, .6], kraam: [.95, .5, .66]}[d.q.soort] || [.66, .74, .95]; zet('gal', V3(warm.map(v => v * nh * (d.dicht ? .25 : 1) * klem(.34 / ((d.kl[0][0] + d.kl[0][1] + d.kl[0][2]) / 3 + .05), .5, 2.2)))); zet('galr', bol(0, d.hart)); zet('A', V3(d.kl[0])); zet('B', V3(d.kl[1])); zet('soort', VSOORT[d.grond]); zet('waas', d.l === 'geen' ? 0 : (d.lucht.ray * .00006 + d.lucht.stof * .0007 + .00004) * (d.lucht.dik ? .9 : 1)); zet('Z', d.zaad % 40); zet('gl', 1);
  // stenen, een stuk of wat groot genoeg voor een schaduw
  const st = [], glad = ['zout', 'kust', 'lava'].includes(d.vorm), n = d.vorm === 'duin' ? 18 : glad ? 60 : 230; for (let i = 0; i < n; i++) { const a = r() * 6.28, q = 3.4 + 85 * pow(r(), 1.7), s = i < 14 ? mix(.18, .62, r()) * (1 + q * .02) : mix(.05, .3, r() * r()) * (1 + q * .05), x = cos(a) * q, z = sin(a) * q, h = H(x, z) - y0; if (d.vorm === 'kust' && h + y0 < .15) continue; st.push([x, h + s * .22, z, s]); }
  const water = d.vorm === 'kust', voet = water ? max(.35, y0) : 0, basis = water ? y0 : y0; zet('st', Array.from({length: 14}, (_, i) => new T.Vector4(...(st[i] || [0, -99, 0, 0]))));
  // het land: ringen om je heen, dichtbij fijn en ver weg grof
  const NR = 128, NA = 256, P = new Float32Array((NR + 1) * NA * 3), I = []; for (let i = 0; i <= NR; i++) { const q = i ? 1.1 * pow(4200 / 1.1, i / NR) : 0; for (let j = 0; j < NA; j++) { const a = j / NA * 2 * PI, x = cos(a) * q, z = sin(a) * q; let h = H(x, z); if (water) h = max(h, 0) === 0 ? -.03 : h; P.set([x, water ? h : h - basis, z], (i * NA + j) * 3); if (i < NR) { const k = (j + 1) % NA, o = i * NA; I.push(o + j, o + k, o + j + NA, o + k, o + k + NA, o + j + NA); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const oog = (water ? voet : 0) + 1.7, GF = GROND.replaceAll('vec3(0.,1.7,0.)', `vec3(0.,${oog.toFixed(3)},0.)`), mg = new T.ShaderMaterial({uniforms: U, side: T.DoubleSide, vertexShader: 'varying vec3 w,n;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: GF.replace('varying float dk;', '')}); const land = new T.Mesh(g, mg); land.frustumCulled = false; land.renderOrder = 2; sc.add(land);
  if (water) for (const q of st) q[1] += y0; U.st.value.forEach((v, i) => st[i] && v.set(...st[i]));
  // stenen en naalden
  const instans = (geo, l) => { const gi = new T.InstancedMesh(geo, new T.ShaderMaterial({uniforms: U, vertexShader: 'varying vec3 w,n;void main(){mat4 q=modelMatrix*instanceMatrix;w=(q*vec4(position,1.)).xyz;n=normalize(mat3(q)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: GF.replace('varying float dk;', '').replace('water=smoothstep(.02,-.02,P.y);', '').replace('float s=schaduw(P,l);', 'float s=1.;')}), l.length), o = new T.Object3D; l.forEach((f, i) => { f(o); o.updateMatrix(); gi.setMatrixAt(i, o.matrix); }); gi.frustumCulled = false; gi.renderOrder = 2; sc.add(gi); return gi; };
  const kei = new T.IcosahedronGeometry(1, 3), kp = kei.attributes.position, R = ruis2(d.zaad + 3); { const u = new T.Vector3; for (let i = 0; i < kp.count; i++) { u.fromBufferAttribute(kp, i); const f = .74 + .5 * R.fb(u.x * 1.3 + u.z + 5, u.y * 1.3 - u.z * .7 + 5, 4); kp.setXYZ(i, u.x * f, u.y * f * .78, u.z * f); } kei.computeVertexNormals(); } if (st.length) instans(kei, st.map(q => o => { o.position.set(q[0], q[1], q[2]); o.scale.set(q[3] * mix(.8, 1.35, r()), q[3], q[3] * mix(.8, 1.2, r())); o.rotation.set(r() * .5, r() * 6, r() * .5); }));
  if (d.vorm === 'naald') { const ng = new T.CylinderGeometry(.03, 1, 1, 9, 14).translate(0, .5, 0), np = ng.attributes.position; for (let i = 0; i < np.count; i++) { const y = np.getY(i), a = Math.atan2(np.getZ(i), np.getX(i)), f = .75 + .5 * R.fb(cos(a) * 1.5 + 9, sin(a) * 1.5 + y * 7, 4); np.setX(i, np.getX(i) * f + sin(y * 3) * .06); np.setZ(i, np.getZ(i) * f); } ng.computeVertexNormals(); const l = []; for (let i = 0; i < 130; i++) { const c = floor(r() * 9), a = c * .7 + d.zaad + (r() - .5) * .5, q = 26 + 330 * pow(r(), 1.3), s = mix(3, 26, pow(r(), 2)) * (.4 + q / 190), x = cos(a) * q, z = sin(a) * q; l.push(o => { o.position.set(x, H(x, z) - y0 - 1, z); o.scale.set(s * .16, s, s * .16); o.rotation.set((r() - .5) * .12, r() * 6, (r() - .5) * .12); }); } instans(ng, l); }
  // de hemel: een vlak achter alles, dat de sterren van het stelsel laat doorschijnen
  const mh = new T.ShaderMaterial({uniforms: U, depthTest: false, depthWrite: false, transparent: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: HEMEL}), hv = new T.Mesh(new T.PlaneGeometry(2, 2), mh); hv.frustumCulled = false; hv.renderOrder = 0; sc.add(hv);
  // wat er in de lucht zweeft
  let zw = null; const zs = {ijs: [.9, .95, 1, -.25], lava: [1, .45, .12, .5], duin: [d.kl[0][0] * 1.2, d.kl[0][1] * 1.2, d.kl[0][2] * 1.2, -.04]}[d.w]; if (zs && (d.l !== 'geen' || d.w === 'lava')) { const k = 260, p = new Float32Array(k * 3), c = new Float32Array(k * 4); for (let i = 0; i < k; i++) { p.set([(r() - .5) * 40, r() * 14, (r() - .5) * 40], i * 3); const f = mix(.25, .8, r()); c.set([zs[0] * f, zs[1] * f, zs[2] * f, mix(.012, .035, r())], i * 4); } zw = hp.punten(p, c, {orde: 5, dichtbij: 1.2}); sc.add(zw); }
  cam.position.set(0, oog, 0);
  // stand van de planeet in het stelsel: het hart staat op zijn plek boven de horizon, de band ligt schuin zoals het uitkomt
  const c = new T.Vector3(...d.q.p).multiplyScalar(-1); if (c.length() < 1.2) c.set(1, .15, .3); c.normalize(); const w = new T.Vector3(0, 1, 0); if (abs(c.y) > .9) w.set(1, 0, 0); w.addScaledVector(c, -w.dot(c)).normalize().applyAxisAngle(c, d.rol); const up = c.clone().multiplyScalar(sin(d.hart)).addScaledVector(w, cos(d.hart)), f0 = c.clone().multiplyScalar(cos(d.hart)).addScaledVector(w, -sin(d.hart)), re = new T.Vector3().crossVectors(f0, up), draai = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(re, up, f0.clone().negate()));
  // komt de ster wel boven de bergen uit?
  for (const s of S) { let hm = 0; for (let q = 30; q < 4200; q *= 1.12) hm = max(hm, (H(sin(s.az) * q, -cos(s.az) * q) - (water ? 0 : y0) - oog) / q); s.op = max(s.el, Math.atan(hm) + .035 + s.hoek * .55); }
  { const a = (d.kl[0][0] + d.kl[0][1] + d.kl[0][2]) / 3; U.gl.value = klem(.62 / ((a + .04) * (sin(S[0].op) + .14) * 2.1), 1, 7); }
  const o = {sc, cam, d, U, draai, ya: d.kijk[0], pi: d.kijk[1], vy: 0, vp: 0, dag: 1, op: 0, dpr: 1.5, t: 0, fov: 62, wacht: 0,
    stap(dt, t, a) { // a: vinger
      o.t += dt; U.tijd.value = o.t % 900; if (o.wacht > 0) o.wacht -= dt; else { const doel = o.dag; o.op += klem(doel - o.op, -dt / 5, dt / 5); } const e = vloei(0, 1, o.op); S.forEach((s, i) => { const el = mix(-.3, s.op, e); U.zr.value[i].copy(bol(s.az, el)); }); U.dagl.value = d.l === 'geen' ? e : 0; U.pool.value = d.l === 'gas' && (S[0].s === 'M' || hash(d.id) % 5 === 0) ? .8 * (1 - e) : 0;
      if (a.neer) { const k = 1.15 * Math.tan(o.fov * PI / 360); o.vy = a.dx * k * cam.aspect / max(dt, .008); o.vp = -a.dy * k / max(dt, .008); o.ya += -a.dx * k * cam.aspect * -1 * -1; o.pi -= a.dy * k; } else { const w = exp(-dt * 5); o.ya -= o.vy * dt * .5; o.pi += o.vp * dt * .5; o.vy *= w; o.vp *= w; if (abs(o.vy) + abs(o.vp) < .002) o.vy = o.vp = 0; }
      if (a.neer) o.naar = null; if (o.naar) { const u = o.naar, w = 1 - exp(-dt * .9); o.ya += (u[0] - o.ya) * w; o.pi += (u[1] - o.pi) * w; if (abs(u[0] - o.ya) + abs(u[1] - o.pi) < .004) o.naar = null; } o.pi = klem(o.pi, -1.1, 1.35); cam.fov = o.fov; cam.updateProjectionMatrix(); cam.rotation.set(o.pi, -o.ya, 0, 'YXZ'); if (o.tel) cam.quaternion.copy(o.tel); cam.updateMatrixWorld(); U.F.value.setFromMatrix4(cam.matrixWorld); const th = Math.tan(o.fov * PI / 360); U.asp.value.set(th * cam.aspect, th);
      if (zw) { const p = zw.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + zs[3] * dt * (.6 + (i % 7) / 7), x = p.getX(i) + dt * (.12 + .1 * sin(o.t * .4 + i)); if (y < 0) y += 14; if (y > 14) y -= 14; if (x > 20) x -= 40; p.setXYZ(i, x, y, p.getZ(i)); } p.needsUpdate = true; zw.material.uniforms.L.value = d.w === 'lava' ? 1 : .12 + .5 * e; }
    }}; return o;
}
return {maak, toneel, zinnen, rijen, tekening, luchtkleur, beeldkleur, naamKleur, STER, WERELD_, LUCHT, GRONDKL, rond, css, gloei};
})();
window.Sterzicht = Sterzicht;
