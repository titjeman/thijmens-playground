// Mineralen: wat er op elke wereld echt ligt of waarschijnlijk ligt, met een eigen model per soort.
// s = de grondstof die het oplevert (null: alleen voor je verzameling), v = vorm, k = kleuren, t = uitleg.
const Mineralen = (() => {
const L = {
  klokijs:     {n: 'Klokijs', s: 'kristal', v: 'kristal', k: [0xd8f4ff, 0x8a7ae0], r: .04, g: .5, t: 'IJs dat zo zuiver bevroor dat het klinkt als je ertegen tikt. Het ligt alleen onder de torens van Callisto, en alleen voor wie ze laat zingen. Verzonnen, maar ijs dat bij wrijving en barsten geluid maakt, bestaat echt.'},
  grotkristal: {n: 'Grotkristal', s: 'kristal', v: 'kristal', k: [0xffd98a, 0xc9781a], r: .08, g: .35, t: 'Kristallen worden reusachtig als er heel lang niets verandert. In een grot bij Naica in Mexico zijn ze 12 meter lang en honderdduizenden jaren oud. Jij slijpt er vizieren en isolatie van voor een beter ruimtepak.'},
  // maan
  maanbasalt:  {n: 'Maanbasalt', s: 'ijzer', v: 'bel', k: [0x2d2c2e, 0x4b4a4c], t: 'Gestolde lava van ruim drie miljard jaar oud. De donkere vlekken die je vanaf de aarde op de maan ziet, zijn hiervan gemaakt.'},
  ilmeniet:    {n: 'Ilmeniet', s: 'titaan', v: 'platen', k: [0x2c3038, 0x5a6674], m: .8, r: .28, t: 'Zwart en zwaar, met titanium en ijzer erin. Sommige maanvlakten zitten er vol mee. Verhit je het met waterstof, dan komt er ook water vrij.'},
  anorthosiet: {n: 'Anorthosiet', s: 'zuurstof', v: 'blokken', k: [0xc4c2ba, 0x98968f], r: .55, t: 'De lichte delen van de maan. Dit gesteente kwam bovendrijven toen de jonge maan nog een bol vloeibaar gesteente was. Bijna de helft van het gewicht is zuurstof.'},
  oranjeglas:  {n: 'Oranje maanglas', s: 'silicium', v: 'kogels', k: [0xd8701c, 0x8a3608], r: .12, g: .1, t: 'Glaskraaltjes uit een lavafontein van 3,6 miljard jaar geleden. De bemanning van Apollo 17 vond er in 1972 een oranje streep van en riep verbaasd dat er oranje grond lag.'},
  maanijs:     {n: 'Maanijs', s: 'ijs', v: 'vuilijs', k: [0x9fc4d4, 0x5f6a70], r: .18, t: 'Vies ijs uit een krater waar de zon nooit komt. In 2009 liet NASA er een raket inslaan en zag water in de stofwolk.'},
  // mars
  hematiet:    {n: 'Hematietkogels', s: 'ijzer', v: 'kogels', k: [0x4c4548, 0x8a4a34], m: .55, r: .35, t: 'De bijnaam is bosbessen. De rover Opportunity vond ze in 2004 overal. Zulke bolletjes groeien in gesteente waar water doorheen sijpelt.'},
  opaal:       {n: 'Marsopaal', s: 'silicium', v: 'knol', k: [0xe8d9cc, 0xbfa8d8], r: .16, g: .05, t: 'Silicium met water erin opgesloten. Het betekent dat hier ooit natte grond was. Op Mars is het op meerdere plekken gevonden.'},
  gips:        {n: 'Gipsader', s: 'ijs', v: 'ader', k: [0xf0e9e0, 0x9a5238], r: .35, t: 'Witte aders in rode rots. Gips ontstaat als water verdampt, en een vijfde van het gewicht is nog steeds water. Opportunity vond zo’n ader in 2011.'},
  olivijn:     {n: 'Olivijn', s: 'silicium', v: 'korrels', k: [0x66783a, 0x39481f], r: .22, t: 'Groen en glazig. Olivijn valt in water snel uit elkaar. Dat het hier nog ligt, betekent dat het al heel lang droog is.'},
  marsilmeniet:{n: 'Titanomagnetiet', s: 'titaan', v: 'octa', k: [0x33353b, 0x6a6e78], m: .75, r: .3, t: 'Magnetisch mineraal met titanium. Het Marsstof plakte er zo goed mee aan de magneten van de rovers dat je het van ver kon zien.'},
  // diep onder mars (dieper.js), niet aan de oppervlakte te vinden
  sideriet:    {n: 'Sideriet', s: 'koolstof', v: 'blokken', k: [0xb98a5a, 0x6a4326], r: .4, t: 'IJzer met koolstof uit de lucht van heel lang geleden. De rover Curiosity boorde het in 2025 aan. Zo weten we waar een deel van de oude, dikke Marslucht gebleven is: in de steen.'},
  marszwavel:  {n: 'Zuivere Marszwavel', s: 'zwavel', v: 'kristal', k: [0xf6e04a, 0xb8921a], r: .25, g: .1, t: 'De rover Curiosity reed in 2024 per ongeluk een steen kapot en er zaten gele kristallen van pure zwavel in. Hoe die daar kwamen, weet nog niemand.'},
  // mercurius
  grafiet:     {n: 'Grafiet', s: 'koolstof', v: 'platen', k: [0x2a2c31, 0x63676e], m: .45, r: .38, t: 'Mercurius is donkerder dan hij hoort te zijn. De sonde MESSENGER vond de reden: koolstof, waarschijnlijk van een oeroude korst van grafiet.'},
  enstatiet:   {n: 'Enstatiet', s: 'silicium', v: 'naald', k: [0xcfd0c0, 0x8d9078], r: .35, t: 'Een bleek mineraal met veel magnesium. De korst van Mercurius zit er vol mee en bevat juist opvallend weinig ijzer.'},
  meteorijzer: {n: 'Meteorietijzer', s: 'ijzer', v: 'metaal', k: [0x9a9ea3, 0x4a3a30], m: .95, r: .3, t: 'IJzer dat van ver kwam. Snijd je het door en ets je het, dan zie je kruisende lijnen. Die groeien alleen als metaal miljoenen jaren lang afkoelt.'},
  // venus
  venusbasalt: {n: 'Venusbasalt', s: 'ijzer', v: 'plaatsteen', k: [0x4a3524, 0x6d4c2e], t: 'Platte stenen, gebakken op 465 graden. De Russische Venera-landers fotografeerden ze voordat ze bezweken. De taaiste, Venera 13, hield het in 1982 ruim twee uur vol.'},
  anhydriet:   {n: 'Anhydriet', s: 'zuurstof', v: 'blokken', k: [0xc9b79a, 0x9a8260], r: .4, t: 'Gips zonder water. Onderzoekers denken dat het hier ontstaat als zwavelgas uit de lucht reageert met het gesteente.'},
  ventitaan:   {n: 'Titaniet', s: 'titaan', v: 'octa', k: [0x7a5a18, 0x3f2d0e], r: .25, t: 'De Venera-landers maten titanium in het gesteente. In welk mineraal het precies zit, weten we nog niet.'},
  // io
  zwavel:      {n: 'Zwavel', s: 'zwavel', v: 'naald', k: [0xf2d21b, 0xb87a10], r: .3, g: .08, t: 'Felgeel, uit de vulkanen. Afhankelijk van hoe heet het was, wordt zwavel geel, oranje, rood of bijna zwart. Daarom ziet Io eruit als een pizza.'},
  so2rijp:     {n: 'Zwaveldioxiderijp', s: 'zuurstof', v: 'rijp', k: [0xf4f2ea, 0xd8d4b0], r: .4, t: 'Wit als sneeuw, maar gemaakt van vulkaangas dat bevroor zodra het de ruimte raakte. De witte vlekken op Io zijn hiervan.'},
  lavaglas:    {n: 'Vers lavaglas', s: 'silicium', v: 'scherf', k: [0x0d0c10, 0x33203a], r: .06, t: 'Lava die zo snel afkoelde dat er geen kristallen konden groeien. De lava van Io is heter dan bijna alles wat op aarde uit een vulkaan komt.'},
  iobasalt:    {n: 'Iolava', s: 'ijzer', v: 'bel', k: [0x1d1a19, 0x55402a], t: 'Gestolde lava vol belletjes. Io vernieuwt zijn oppervlak zo snel dat er geen enkele inslagkrater te vinden is.'},
  // europa en ijsmanen
  oceaanijs:   {n: 'Oceaanijs', s: 'ijs', v: 'kristal', k: [0xa9dcf2, 0x3f8fb8], r: .05, g: .05, t: 'Helder ijs dat ooit zeewater was. Onder de korst van Europa zit waarschijnlijk meer water dan in alle oceanen van de aarde.'},
  zeezout:     {n: 'Zeezout van Europa', s: '', v: 'kubus', k: [0xf0dfa8, 0xd0a850], r: .18, t: 'Gewoon keukenzout, geel geworden door de straling van Jupiter. De Hubble-telescoop herkende het in 2019.'},
  peroxide:    {n: 'Peroxide-ijs', s: 'zuurstof', v: 'rijp', k: [0xdcecff, 0x8fb4e8], r: .2, t: 'Straling maakt uit gewoon ijs waterstofperoxide. Hetzelfde spul waarmee je een wondje schoonmaakt. Zakt het in de oceaan, dan zou leven er energie uit kunnen halen.'},
  co2ijs:      {n: 'Koolzuurijs', s: 'koolstof', v: 'vuilijs', k: [0xe6ecec, 0x9aa4a6], r: .3, t: 'Bevroren CO₂. De Webb-telescoop zag in 2023 dat het op Europa uit de oceaan eronder komt. Koolstof is een bouwsteen van leven.'},
  zuurstofijs: {n: 'Bevroren zuurstof', s: 'zuurstof', v: 'kristal', k: [0xc4d6ff, 0x5f7fd8], r: .08, t: 'Zuurstof opgesloten in ijs. Telescopen zagen het in 1995 op Ganymedes. Straling slaat het los uit water.'},
  donkerstof:  {n: 'Donker maanstof', s: 'koolstof', v: 'teer', k: [0x2a2420, 0x463a30], r: .75, t: 'Het ijs van Callisto zit onder een donkere deken. Waarschijnlijk stof van inslagen dat bleef liggen toen het ijs eronder verdampte.'},
  silica:      {n: 'Silicakorrels', s: 'silicium', v: 'kogels', k: [0xe9eef2, 0xa9c4d4], r: .1, t: 'Piepkleine glaskorrels uit een oceaan. Ze ontstaan alleen waar water heter is dan 90 graden. Op de bodem van Enceladus zijn dus waarschijnlijk warme bronnen.'},
  // titan, pluto
  tholine:     {n: 'Tholine', s: 'koolstof', v: 'teer', k: [0x7a3410, 0x2f1206], r: .22, t: 'Kleverig oranjebruin spul dat uit de lucht valt. Zonlicht maakt het van methaan en stikstof. Zoiets kan ook op de jonge aarde zijn gebeurd.'},
  ijskiezel:   {n: 'IJskiezels', s: 'ijs', v: 'kiezels', k: [0xc9a878, 0x8a6a48], r: .35, t: 'Ronde kiezels, maar van ijs zo hard als steen. De sonde Huygens landde er in 2005 tussen. Ze zijn rondgerold door rivieren van vloeibaar methaan.'},
  stikstofijs: {n: 'Stikstofijs', s: 'vluchtig', v: 'blokken', k: [0xd8dcdc, 0xa4b0b8], r: .14, t: 'Het gas waar onze lucht voor driekwart uit bestaat, hier bevroren tot een gletsjer. Het is zacht en stroomt langzaam, als tandpasta.'},
  methaanijs:  {n: 'Methaanijs', s: 'vluchtig', v: 'naald', k: [0xe4c8b4, 0xa87860], r: .22, t: 'Bevroren aardgas. Op Pluto staan er messcherpe richels van, zo hoog als een flatgebouw en hoger.'},
  // planetoiden en kometen
  kamaciet:    {n: 'IJzernikkel', s: 'ijzer', v: 'metaal', k: [0xb4b8bb, 0x3a3430], m: 1, r: .22, t: 'IJzer met wat nikkel, uit het hart van een mislukte planeet. Lang voordat mensen ijzer konden smelten, maakten ze er al messen en kralen van.'},
  pallasiet:   {n: 'Pallasiet', s: 'silicium', v: 'pallas', k: [0xb0b4b8, 0x9ab02a], m: .95, r: .22, t: 'Groene olivijn in een raster van metaal. Waarschijnlijk van de grens tussen de kern en de mantel van een uit elkaar geslagen wereldje.'},
  natteklei:   {n: 'Natte klei', s: 'ijs', v: 'plaatsteen', k: [0x22252a, 0x3c4248], r: .85, t: 'Zwarte klei met water in de kristallen. De sonde OSIRIS-REx bracht in 2023 een potje mee van Bennu. Er zaten ook bouwstenen van eiwitten in.'},
  // kometen en ceres
  kometenijs:  {n: 'Kometenijs', s: 'ijs', v: 'vuilijs', k: [0x8fa8b0, 0x2a2624], r: .25, t: 'IJs en stof van vóór de planeten. De sonde Rosetta rook er rotte eieren, amandelen en alcohol in. En glycine, een bouwsteen van leven.'},
  soda:        {n: 'Soda van Ceres', s: 'koolstof', v: 'rijp', k: [0xfafaf6, 0xd4d8d8], r: .5, t: 'De witte vlekken in de krater Occator. Het is zout dat achterbleef toen pekel uit de diepte verdampte.'},
  // bij sterren: de mineralen bestaan echt, de planeten zijn verzonnen
  sic:         {n: 'Moissaniet', s: 'koolstof', v: 'scherf', k: [0x123a34, 0x2fae8c], r: .05, t: 'Koolstof en silicium, bijna zo hard als diamant. Het ontstaat in de wind van oude reuzensterren. In meteorieten zitten korrels die ouder zijn dan de zon.'},
  korund:      {n: 'Saffier', s: 'zuurstof', v: 'kristal', k: [0x2f58c8, 0x10256a], r: .05, g: .06, t: 'Aluminium en zuurstof, met een spoortje ijzer en titanium voor het blauw. Een van de eerste vaste stoffen die rond een ster ontstaan.'},
  amethist:    {n: 'Amethist', s: 'silicium', v: 'kristal', k: [0x8a4fd0, 0x3a1a6a], r: .05, g: .06, t: 'Gewoon kwarts met een vleugje ijzer. Straling kleurt het paars. Verhit je het, dan verdwijnt het paars weer.'},
  rutiel:      {n: 'Rutiel', s: 'titaan', v: 'naald', k: [0x7a1f12, 0xc85a2a], m: .5, r: .18, t: 'Bijna puur titaniumdioxide. Op aarde maken we er witte verf en zonnebrand van.'},
  diamant:     {n: 'Diamant', s: 'koolstof', v: 'octa', k: [0xb9d4e6, 0x6f94b0], r: .02, t: 'Koolstof die flink onder druk heeft gestaan. Er is een verre planeet die misschien voor een groot deel uit diamant en grafiet bestaat.'},
  magnetiet:   {n: 'Magnetiet', s: 'ijzer', v: 'octa', k: [0x34383e, 0x7a828c], m: .85, r: .25, t: 'Het sterkst magnetische mineraal uit de natuur. Sommige bacteriën maken er een rijtje korreltjes van in hun cel en zwemmen ermee als met een kompas.'},
  kwarts:      {n: 'Kwarts', s: 'zuurstof', v: 'kristal', k: [0xe6eef2, 0xa8c0cc], r: .04, t: 'Silicium en zuurstof. Knijp erin en er ontstaat een beetje stroom. In een horloge trilt er een stukje 32.768 keer per seconde.'},
  goudader:    {n: 'Goud', s: 'goud', v: 'goud', k: [0xffc02e, 0xe8e4dc], m: 1, r: .18, t: 'Goud ontstaat alleen bij de heftigste gebeurtenissen in het heelal, zoals botsende neutronensterren. Welke het meeste maakt, weten we nog niet. In metaalrijke planetoïden zit er meer van dan in gewone steen. De ring van je oma is dus ouder dan de aarde.'},
};
// welke soort levert deze wereld voor een grondstof, en hoe vaak
const W = {
  Moon:     {maanbasalt: .34, anorthosiet: .26, oranjeglas: .16, maanijs: .14, ilmeniet: .10},
  Mercury:  {grafiet: .34, enstatiet: .34, meteorijzer: .32},
  Venus:    {venusbasalt: .55, anhydriet: .33, ventitaan: .12},
  Mars:     {hematiet: .38, gips: .22, olivijn: .18, opaal: .14, marsilmeniet: .08},
  Io:       {iobasalt: .34, so2rijp: .26, zwavel: .18, lavaglas: .22},
  Europa:   {oceaanijs: .5, peroxide: .2, zeezout: .14, co2ijs: .16},
  Ganymede: {oceaanijs: .5, zuurstofijs: .28, co2ijs: .22},
  Callisto: {vuil: 0, oceaanijs: .42, donkerstof: .34, co2ijs: .24},
  Titan:    {ijskiezel: .45, tholine: .4, methaanijs: .15},
  Pluto:    {oceaanijs: .34, methaanijs: .3, tholine: .18, stikstofijs: .18},
  enceladus:{oceaanijs: .55, silica: .3, co2ijs: .15},
  ceres:    {natteklei: .4, soda: .35, kometenijs: .25},
  komeet:   {kometenijs: .7, donkerstof: .3},
  psyche:   {kamaciet: .48, pallasiet: .24, magnetiet: .18, goudader: .10},
  puin:     {kamaciet: .44, pallasiet: .18, natteklei: .22, meteorijzer: .13, goudader: .03},
  ster:     {diamant: .06, grafiet: .34, kwarts: .28, magnetiet: .32},
  rood:     {sic: .28, grafiet: .40, olivijn: .20, korund: .12},
  blauw:    {kwarts: .32, olivijn: .30, korund: .14, amethist: .14, rutiel: .10},
  rest:     {magnetiet: .40, meteorijzer: .34, rutiel: .14, amethist: .12},
  wit:      {magnetiet: .45, grafiet: .42, rutiel: .13},
  kilo:     {kamaciet: .44, meteorijzer: .28, goudader: .15, rutiel: .13},
  nevel:    {kwarts: .45, oceaanijs: .27, sic: .28},
};
delete W.Callisto.vuil;
const KOMEET = ['staart', 'halley', 'arrokoth', 'oort', 'chariklo', 'eris'];
const lijst = p => W[p.wereld] || W[p.bron] || (KOMEET.includes(p.bron) && W.komeet) || W[p.k] || W.puin;
// een mineraal voor een grondstof, ook als deze wereld die eigenlijk niet heeft
const GEWOON = {ijzer: 'meteorijzer', ijs: 'oceaanijs', koolstof: 'grafiet', zuurstof: 'kwarts', silicium: 'olivijn', titaan: 'ilmeniet', goud: 'goudader'};
const voor = (p, stof) => { const l = lijst(p), kan = Object.keys(l).filter(i => L[i].s === stof); return kan.length ? kan[Math.floor(Math.random() * kan.length)] : GEWOON[stof]; };
const trek = l => { let r = Math.random(); for (const k in l) if ((r -= l[k]) <= 0) return k; return Object.keys(l)[0]; };
// de grote vondst: op elke wereld iets wat bij die wereld hoort, niet vier keer hetzelfde koolzuurijs
const GROOT = {Mercury: 'grafiet', Europa: 'co2ijs', Ganymede: 'zuurstofijs', Callisto: 'donkerstof', Titan: 'tholine', Pluto: 'methaanijs', enceladus: 'silica', ceres: 'soda'};
const zeldzaam = p => { const g = GROOT[p.wereld] || GROOT[p.bron]; if (g) return g; const l = lijst(p), m = Object.keys(l).filter(i => L[i].s); return m.sort((a, b) => l[a] - l[b])[0]; };
// zeldzaamheid: 0 gewoon, 1 ongewoon, 2 zeldzaam, 3 episch, 4 legendarisch. Dezelfde schaal in labels, rugzak, boek en kennis
const RAAR = {oranjeglas: 1, maanijs: 1, gips: 1, olivijn: 1, meteorijzer: 1, anhydriet: 1, so2rijp: 1, co2ijs: 1, peroxide: 1, soda: 1, magnetiet: 1, methaanijs: 1, kwarts: 1,
  ilmeniet: 2, opaal: 2, zwavel: 2, lavaglas: 2, zeezout: 2, silica: 2, zuurstofijs: 2, stikstofijs: 2, pallasiet: 2, sic: 2, marsilmeniet: 3, sideriet: 2, marszwavel: 2, ventitaan: 3, korund: 3, amethist: 3, rutiel: 3, grotkristal: 3, goudader: 3, diamant: 4, klokijs: 4};
const raar = id => RAAR[id] || 0, RKL = ['#c4d0cc', '#7fd98a', '#6fb6ff', '#c98aff', '#ffb52e'], AANTAL = [1, .9, .75, .55, .4];
// in plaats van het woord: een kristal in de kleur van de soort. Voorlezen doet hij wel
const kris = id => { const n = raar(id); return `<svg class="kris" viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="${BT.t('r_' + n)}" style="vertical-align:-3px"><path d="M7 3h10l5 6.500L12 22 2 9.500z" fill="${RKL[n]}"/><path d="M7 3l5 6.500L17 3zM2 9.500h10V22z" fill="#fff" opacity=".45"/></svg>`; };
const KG = {kristal: .5, ijzer: 1.4, goud: 1.4, titaan: 1.1};
const kg = id => KG[L[id]?.s] || .9;
const stoffen = p => { const u = {}; for (const i in lijst(p)) if (L[i].s) u[L[i].s] = (u[L[i].s] || 0) + lijst(p)[i]; return u; };
const naarStof = tas => { const u = {}; for (const i in tas) if (L[i]?.s && tas[i]) u[L[i].s] = (u[L[i].s] || 0) + tas[i]; return u; };

// ---- de modellen
const {sin, cos, PI, floor, hypot, max, min, abs} = Math;
let T = null; const tex = {};
const rnd = z => { let s = (floor(z * 7919) % 2147483646) + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
function ruisTex(naam, f) { return tex[naam] ??= (() => { const c = document.createElement('canvas'); c.width = c.height = 256; f(c.getContext('2d'), 256); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })(); }
const korrel = () => ruisTex('korrel', (x, n) => { x.fillStyle = '#808080'; x.fillRect(0, 0, n, n); const r = rnd(3); for (let i = 0; i < 5000; i++) { x.fillStyle = r() < .5 ? '#4a4a4a66' : '#c4c4c466'; x.beginPath(); x.arc(r() * n, r() * n, r() ** 3 * 6 + .5, 0, 7); x.fill(); } });
const bellen = () => ruisTex('bellen', (x, n) => { x.fillStyle = '#b0b0b0'; x.fillRect(0, 0, n, n); const r = rnd(9); for (let i = 0; i < 420; i++) { const s = r() ** 2 * 11 + 1.5, a = r() * n, b = r() * n, g = x.createRadialGradient(a, b, 0, a, b, s); g.addColorStop(0, '#000'); g.addColorStop(.75, '#303030'); g.addColorStop(1, '#b0b0b000'); x.fillStyle = g; x.beginPath(); x.arc(a, b, s, 0, 7); x.fill(); } });
const lagen = () => ruisTex('lagen', (x, n) => { const r = rnd(5); for (let y = 0; y < n; y += 2) { const v = 90 + floor(r() * 120); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(0, y, n, 2); } });
// de kruisende lijnen van langzaam afgekoeld metaal
const widman = () => ruisTex('widman', (x, n) => { x.fillStyle = '#9a9a9a'; x.fillRect(0, 0, n, n); const r = rnd(11); for (const a of [.3, 1.35, 2.4]) for (let i = 0; i < 46; i++) { x.save(); x.translate(r() * n, r() * n); x.rotate(a); x.fillStyle = r() < .5 ? '#ffffffb0' : '#4a4a4ab0'; x.fillRect(-70, 0, 140, 1.5 + r() * 4); x.restore(); } });
const C = k => new T.Color(k);
function mat(q, o = {}) { return new T.MeshStandardMaterial({color: q.k[0], metalness: q.m || 0, roughness: q.r ?? .9, emissive: q.g ? q.k[0] : 0, emissiveIntensity: q.g || 0, ...o}); }
// verloop van donkere voet naar lichte punt
function verloop(g, a, b, as = 'y') { const p = g.attributes.position, c = []; g.computeBoundingBox(); const lo = g.boundingBox.min[as], d = g.boundingBox.max[as] - lo || 1, A = C(a), B = C(b); for (let i = 0; i < p.count; i++) { const k = A.clone().lerp(B, min(1, max(0, (p['get' + as.toUpperCase()](i) - lo) / d))); c.push(k.r, k.g, k.b); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g; }
// ruis in 3D, zodat steen er op elke schaal ruw uitziet
const h3 = (x, y, z) => { const q = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return q - floor(q); };
const gl = t => t * t * (3 - 2 * t);
function ruis(x, y, z) { const a = floor(x), b = floor(y), c = floor(z), u = gl(x - a), v = gl(y - b), w = gl(z - c); let s = 0; for (let i = 0; i < 8; i++) { const p = i & 1, q = i >> 1 & 1, r = i >> 2; s += h3(a + p, b + q, c + r) * (p ? u : 1 - u) * (q ? v : 1 - v) * (r ? w : 1 - w); } return s; }
const fbm = (x, y, z) => ruis(x, y, z) * .55 + ruis(x * 2.1 + 5, y * 2.1, z * 2.1) * .28 + ruis(x * 4.3, y * 4.3 + 3, z * 4.3) * .17;
// normalen over gedeelde punten middelen, anders zie je losse driehoekjes
function glad(g) { const p = g.attributes.position; g.computeVertexNormals(); const n = g.attributes.normal, M = new Map(), k = i => ((Math.round(p.getX(i) * 900) + 4096) * 8192 + Math.round(p.getY(i) * 900) + 4096) * 8192 + Math.round(p.getZ(i) * 900), ks = []; for (let i = 0; i < p.count; i++) { const q = ks[i] = k(i), e = M.get(q) || [0, 0, 0]; e[0] += n.getX(i); e[1] += n.getY(i); e[2] += n.getZ(i); M.set(q, e); } for (let i = 0; i < p.count; i++) { const e = M.get(ks[i]), l = hypot(...e) || 1; n.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); } return g; }
function ruw(g, amp, f, z) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), w = p.getZ(i), k = 1 + amp * (fbm(x * f + z, y * f, w * f + z) - .5) * 2; p.setXYZ(i, x * k, y * k, w * k); } return glad(g); }
// gebroken steen: grote vlakken, dan ruwheid eroverheen
function kei(r, z, plat = .75, det = 4, grof = .13) { const g = new T.IcosahedronGeometry(1, det), p = g.attributes.position, R = rnd(z + 2), vl = []; for (let i = 0; i < 11; i++) vl.push([new T.Vector3(R() - .5, R() - .5, R() - .5).normalize(), .6 + R() * .3]); const v = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let l = 1; for (const [n, d] of vl) { const q = v.dot(n); if (q > .05) l = min(l, d / q); } l *= 1 + grof * (fbm(v.x * 3.1 + z, v.y * 3.1, v.z * 3.1) - .5) * 2; p.setXYZ(i, v.x * l * r, v.y * l * r * plat, v.z * l * r); } return glad(g); }
// donkere en lichte vlekken in de steen
function vlekkig(g, k, sp = .5) { const p = g.attributes.position, c = [], A = C(k); for (let i = 0; i < p.count; i++) { const f = 1 + sp * (fbm(p.getX(i) * 5 + 9, p.getY(i) * 5, p.getZ(i) * 5) - .5) * 2 + sp * (ruis(p.getX(i) * 22, p.getY(i) * 22, p.getZ(i) * 22) - .5) * .7; c.push(A.r * f, A.g * f, A.b * f); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g; }
const ms = (g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; return q; };
function prisma(r, h, z, top = .32) { // zeskantig kristal met een scheve punt
  const R = rnd(z + 5), pts = [], ix = [], n = 6, af = []; for (let i = 0; i < n; i++) af.push(.8 + R() * .4);
  for (const [y, s] of [[0, .86], [h * (1 - top), 1]]) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; pts.push(cos(a) * r * s * af[i], y + (s === 1 ? (R() - .5) * h * .08 : 0), sin(a) * r * s * af[i]); }
  const t = pts.length / 3; pts.push((R() - .5) * r * .5, h, (R() - .5) * r * .5);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; ix.push(i, n + i, j, j, n + i, n + j, n + i, t, n + j); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts, 3)); g.setIndex(ix); const u = g.toNonIndexed(); u.computeVertexNormals(); return u; }
// gespleten steen: alleen rechte breukvlakken, scherpe randen
function splijt(r, z, plat = 1) { const g = new T.IcosahedronGeometry(1, 4), p = g.attributes.position, R = rnd(z + 31), vl = []; for (let i = 0; i < 15; i++) vl.push([new T.Vector3(R() - .5, (R() - .5) * .8, R() - .5).normalize(), .42 + R() * .3]); const v = new T.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let l = .86; for (const [n, d] of vl) { const q = v.dot(n); if (q > .05) l = min(l, d / q); } p.setXYZ(i, v.x * l * r, v.y * l * r * plat, v.z * l * r); } g.computeVertexNormals(); return g; }
const V = {
  korrels(g, q, n, R, z) { // nest van glazige korrels in donkere rots
    g.add(ms(vlekkig(kei(.6, z, .62, 6, .22), 0x35312e, .6), new T.MeshStandardMaterial({vertexColors: true, roughness: .95, bumpMap: korrel(), bumpScale: 2.4}), 0, .16, 0));
    const N = 190 + n * 30, m = mat(q, {color: 0xffffff, flatShading: true, envMapIntensity: 2.4, emissive: 0}), im = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0).scale(1, .9, 1), m, N), o = new T.Object3D(); for (let i = 0; i < N; i++) { const a = R() * 2 * PI, h = .25 + R() * .75, w = Math.sqrt(1 - h * h); o.position.set(cos(a) * w * .52 + (R() - .5) * .08, .14 + h * .36, sin(a) * w * .52); o.rotation.set(R() * 6, R() * 6, 0); o.scale.setScalar(.03 + R() ** 2 * .075); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, C(q.k[0]).lerp(C(q.k[1]), R())); } im.castShadow = im.receiveShadow = true; g.add(im); },
  kristal(g, q, n, R, z) { // bos kristallen dat uit de rots groeit
    const m = mat(q, {color: 0xffffff, vertexColors: true, metalness: .05, flatShading: true, transparent: true, opacity: .9, envMapIntensity: 2.1, bumpMap: lagen(), bumpScale: .25});
    for (let i = 0; i < 7 + n * 3; i++) { const a = R() * 2 * PI, w = i ? R() ** .7 : 0, h = (1.05 - w * .62) * (.7 + R() * .6), p = ms(verloop(prisma(.085 + (1 - w) * .12, h, z + i), q.k[1], q.k[0]), m, cos(a) * w * .42, .12, sin(a) * w * .42); p.rotation.set(sin(a) * w * .95, R() * 6, -cos(a) * w * .95); g.add(p); } },
  platen(g, q, n, R) { // stapel glanzende platen, schuin door elkaar
    const m = mat(q, {flatShading: true, bumpMap: korrel(), bumpScale: .4, envMapIntensity: 3, color: C(q.k[0]).lerp(C(q.k[1]), .5)}), m2 = mat({...q, k: [q.k[1]]}, {flatShading: true, envMapIntensity: 3});
    for (let i = 0; i < 13 + n * 3; i++) { const a = R() * 2 * PI, w = i ? .08 + R() * .44 : 0, s = .16 + R() * .3, p = ms(new T.CylinderGeometry(s, s * .93, .025 + R() * .05, 6), i % 3 ? m : m2, cos(a) * w, .16 + R() * .42, sin(a) * w); p.rotation.set((R() - .5) * 2.3, R() * 6, (R() - .5) * 2.3); p.scale.z = .6 + R() * .4; g.add(p); } },
  blokken(g, q, n, R, z) { // gespleten brokken met rechte breukvlakken
    for (let i = 0; i < 9 + n * 2; i++) { const a = R() * 2 * PI, w = i ? .16 + R() * .5 : 0, s = (i < 3 ? .42 : .2) + R() * .16, o = ms(vlekkig(splijt(s, z + i * 7, .8 + R() * .7), C(q.k[0]).lerp(C(q.k[1]), R() * .8).getHex(), .3), mat(q, {color: 0xffffff, vertexColors: true, emissive: 0, bumpMap: korrel(), bumpScale: 1.4, envMapIntensity: 1.1}), cos(a) * w, s * .55 + (i < 3 ? .04 : 0), sin(a) * w); o.rotation.set((R() - .5) * .9, R() * 6, (R() - .5) * .9); g.add(o); } },
  kogels(g, q, n, R) { // losse bolletjes, half in de steen en eromheen
    const N = 60 + n * 22, A = mat(q, {color: 0xffffff}), im = new T.InstancedMesh(kogel ??= new T.SphereGeometry(1, 8, 6), A, N), o = new T.Object3D(); for (let i = 0; i < N; i++) { const a = R() * 2 * PI, w = R() ** .6 * .82, s = .03 + R() ** 2 * .075; o.position.set(cos(a) * w, max(.03, .34 * (1 - (w / .62) ** 2)) + R() * .05, sin(a) * w); o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, C(q.k[0]).lerp(C(q.k[1]), R() * .8)); } im.castShadow = im.receiveShadow = true; g.add(im); },
  knol(g, q, n, R) { // druiventros van gladde bollen
    for (let i = 0; i < 16 + n * 4; i++) { const a = R() * 2 * PI, w = R() ** .6 * .5, s = .11 + R() * .13, b = ms(ruw(new T.IcosahedronGeometry(s, 2), .12, 6, i), mat(q, {color: C(q.k[0]).lerp(C(q.k[1]), R() * .7), envMapIntensity: 1.5, emissive: 0}), cos(a) * w, .2 + (.5 - w) * .55 + R() * .06, sin(a) * w); g.add(b); } },
  ader(g, q, n, R, z) { // lichte ader dwars door de rots
    for (const k of [-1, 1]) { const r = ms(vlekkig(kei(.52, z + k, .8, 6, .22), q.k[1], .6), mat({k: [0xffffff], r: .95}, {vertexColors: true, bumpMap: korrel(), bumpScale: 2}), k * .3, .26, 0); g.add(r); }
    for (let i = 0; i < 3; i++) { const s = ms(new T.BoxGeometry(.06 + R() * .07, .8 - i * .16, 1.05 - i * .2, 1, 5, 5), mat(q, {bumpMap: lagen(), bumpScale: 1.4}), (i - 1) * .13, .34, (R() - .5) * .2); s.rotation.set(0, (R() - .5) * .2, (R() - .5) * .22); g.add(s); } },
  octa(g, q, n, R) { // achtvlakken op een bed
    for (let i = 0; i < 5 + n * 2; i++) { const a = R() * 2 * PI, w = i ? .16 + R() * .42 : 0, s = (i ? .1 + R() * .16 : .32), o = ms(new T.OctahedronGeometry(s, 0), mat(q, {flatShading: true, envMapIntensity: 3.2, color: C(q.k[0]).lerp(C(q.k[1]), R() * .5)}), cos(a) * w, .2 + s * .6 + (i ? R() * .1 : .06), sin(a) * w); o.rotation.set(R(), R() * 6, R()); g.add(o); } },
  kubus(g, q, n, R) { for (let i = 0; i < 10 + n * 2; i++) { const a = R() * 2 * PI, w = i ? R() * .46 : 0, s = .12 + R() ** 2 * .26, o = ms(new T.BoxGeometry(s, s, s), mat(q, {envMapIntensity: 1.6, color: C(q.k[0]).lerp(C(q.k[1]), R())}), cos(a) * w, .14 + s * .5 + R() * .16, sin(a) * w); o.rotation.set((R() - .5) * .7, R() * 6, (R() - .5) * .7); g.add(o); } },
  naald(g, q, n, R, z) { const m = mat(q, {color: 0xffffff, vertexColors: true, flatShading: true, envMapIntensity: 1.5}); for (let i = 0; i < 34 + n * 8; i++) { const a = R() * 2 * PI, w = R() ** .7, h = .5 + R() * .55, p = ms(verloop(new T.CylinderGeometry(.004, .028 + R() * .022, h, 5).translate(0, h / 2, 0), q.k[1], q.k[0]), m, cos(a) * w * .22, .14, sin(a) * w * .22); p.rotation.set(sin(a) * w * 1.15, 0, -cos(a) * w * 1.15); g.add(p); } },
  rijp(g, q, n, R) { // een laag fijne kristalletjes over de steen
    const N = 420, im = new T.InstancedMesh(new T.ConeGeometry(.02, .17, 4).translate(0, .06, 0), mat(q, {color: 0xffffff, flatShading: true, envMapIntensity: 1.4}), N), o = new T.Object3D(), y = new T.Vector3(0, 1, 0); for (let i = 0; i < N; i++) { const a = R() * 2 * PI, h = R() ** .6, d = new T.Vector3(cos(a) * Math.sqrt(1 - h * h), h, sin(a) * Math.sqrt(1 - h * h)); o.position.set(d.x * .55, d.y * .42 + .08, d.z * .55); o.quaternion.setFromUnitVectors(y, d); o.scale.setScalar(.6 + R() * 1.5); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, C(q.k[1]).lerp(C(q.k[0]), R())); } im.castShadow = true; g.add(im); },
  scherf(g, q, n, R, z) { // glasscherven met gebogen breukvlak
    const m = mat(q, {flatShading: true, envMapIntensity: 2.2}); for (let i = 0; i < 6 + n; i++) { const a = R() * 2 * PI, w = i ? .18 + R() * .36 : 0, o = ms(kei(.34 - w * .25, z + i * 3, 1.7, 0), i % 2 ? m : mat({...q, k: [q.k[1]]}, {flatShading: true, envMapIntensity: 2}), cos(a) * w, .32 - w * .2, sin(a) * w); o.rotation.set((R() - .5) * .8, R() * 6, (R() - .5) * .8); g.add(o); } },
  metaal(g, q, n, R, z) { // gesmolten klomp met kuiltjes, één kant gepolijst
    const b = new T.IcosahedronGeometry(.56, 10), p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), w = p.getZ(i), d = ruis(x * 5.5 + z, y * 5.5, w * 5.5), k = .82 + .42 * fbm(x * 1.9 + z, y * 1.9, w * 1.9) - .17 * max(0, d - .5) * 2; p.setXYZ(i, x * k * 1.25, y * k * .85, w * k); } g.add(ms(vlekkig(glad(b), C(q.k[0]).lerp(C(q.k[1]), .45).getHex(), .55), mat(q, {color: 0xffffff, vertexColors: true, metalness: .8, roughness: .46, envMapIntensity: 1.6}), 0, .36, 0)); const s = ms(new T.CylinderGeometry(.42, .46, .06, 13), mat(q, {roughnessMap: widman(), bumpMap: widman(), bumpScale: .5, map: widman(), roughness: .5, envMapIntensity: 1.8}), .05, .5, .36); s.rotation.x = 1.05; g.add(s); },
  goud(g, q, n, R, z) { const k = ms(vlekkig(kei(.5, z, .75, 6, .16), q.k[1], .3), mat({k: [0xffffff], r: .3}, {vertexColors: true, envMapIntensity: 1.4}), 0, .28, 0); g.add(k); for (let i = 0; i < 26; i++) { const a = R() * 2 * PI, h = R() * .9 + .05, w = Math.sqrt(1 - h * h), b = ms(kei(.06 + R() ** 2 * .17, z + i, .8, 3, .3), mat(q, {envMapIntensity: 2.4, roughness: .28}), cos(a) * w * .5, .24 + h * .36, sin(a) * w * .5); g.add(b); } },
  pallas(g, q, n, R, z) { // doorgezaagde plak met groene edelstenen
    g.add(ms(kei(.46, z, .7, 6, .2), mat({k: [0x3c342e], r: .9}, {bumpMap: korrel(), bumpScale: 2}), 0, .22, -.14)); const pl = new T.Group(); pl.add(ms(new T.CylinderGeometry(.56, .56, .1, 44).rotateX(PI / 2), mat(q, {map: widman(), envMapIntensity: 1.6}))); for (let i = 0; i < 44; i++) { const a = R() * 2 * PI, w = Math.sqrt(R()) * .49, e = ms(kei(.05 + R() * .06, z + i, 1, 1), new T.MeshStandardMaterial({color: C(q.k[1]).lerp(C(0x4a6a10), R()), roughness: .06, emissive: q.k[1], emissiveIntensity: .14, envMapIntensity: 1.8}), cos(a) * w, sin(a) * w, .045); e.scale.z = .5; pl.add(e); } pl.position.set(0, .56, .1); pl.rotation.x = -.35; g.add(pl); },
  teer(g, q, n, R, z) { const b = new T.IcosahedronGeometry(.66, 9), p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), w = p.getZ(i), k = .55 + .95 * fbm(x * 2.6 + z, y * 1.2, w * 2.6) ** 1.1, d = max(0, y); p.setXYZ(i, x * k * (1.15 - d * .35), y * k * .72, w * k * (1.15 - d * .35)); } g.add(ms(vlekkig(glad(b), q.k[0], .8), mat(q, {color: 0xffffff, vertexColors: true, envMapIntensity: 1.5, bumpMap: q.r > .5 ? korrel() : null, bumpScale: 2}), 0, .1, 0)); },
  kiezels(g, q, n, R, z) { for (let i = 0; i < 15 + n * 3; i++) { const a = R() * 2 * PI, w = R() ** .5 * .72, s = .09 + R() * .15, b = ms(vlekkig(ruw(new T.IcosahedronGeometry(s, 4), .2, 4 / s * .25, z + i), C(q.k[0]).lerp(C(q.k[1]), R()).getHex(), .5), mat(q, {color: 0xffffff, vertexColors: true, roughness: .5, bumpMap: korrel(), bumpScale: 1}), cos(a) * w, s * .55 + (w < .3 ? .16 : 0), sin(a) * w); b.scale.set(1.25, .72, 1); b.rotation.y = R() * 6; g.add(b); } },
  vuilijs(g, q, n, R, z) { for (let i = 0; i < 5 + n; i++) { const a = R() * 2 * PI, w = i ? .22 + R() * .36 : 0, b = ms(vlekkig(kei(.42 - w * .3, z + i, .9, 6, .16), C(q.k[0]).lerp(C(q.k[1]), R() * .5).getHex(), .5), mat(q, {color: 0xffffff, vertexColors: true, bumpMap: korrel(), bumpScale: .7, envMapIntensity: 1.8}), cos(a) * w, .22 - w * .1, sin(a) * w); b.rotation.y = R() * 6; g.add(b); } },
  bel(g, q, n, R, z) { for (let i = 0; i < 4 + n; i++) { const a = R() * 2 * PI, w = i ? .28 + R() * .34 : 0, k = kei(.46 - w * .35, z + i, .8, 6, .25), b = ms(k, mat({...q, r: .95}, {map: bellen(), bumpMap: bellen(), bumpScale: 4, color: C(q.k[0]).lerp(C(q.k[1]), .3 + R() * .7)}), cos(a) * w, .26 - w * .16, sin(a) * w); b.rotation.y = R() * 6; g.add(b); } },
  plaatsteen(g, q, n, R, z) { for (let i = 0; i < 6 + n; i++) { const s = .7 - i * .06, b = ms(vlekkig(kei(s, z + i, .2, 6, .16), C(q.k[0]).lerp(C(q.k[1]), R()).getHex(), .5), mat({...q, r: q.r ?? .85}, {color: 0xffffff, vertexColors: true, bumpMap: korrel(), bumpScale: 1.6}), (R() - .5) * .2, .07 + i * .095, (R() - .5) * .2); b.rotation.set((R() - .5) * .18, R() * 6, (R() - .5) * .18); g.add(b); } },
};
const ZONDERVOET = ['ader', 'metaal', 'goud', 'pallas', 'teer', 'kiezels', 'vuilijs', 'bel', 'plaatsteen', 'blokken', 'korrels'];
// groot: 1 (klein) tot 4 (grote ader). grond: kleur van de rots waar het uit groeit.
function maak(T_, id, groot = 1, zaad = 1, grond = 0x5a5550) { T = T_; const q = L[id], g = new T.Group(), R = rnd(zaad + id.length);
  if (!ZONDERVOET.includes(q.v)) { const r = ms(vlekkig(kei(.64, zaad, .5, 6, .2), grond), new T.MeshStandardMaterial({vertexColors: true, roughness: .96, bumpMap: korrel(), bumpScale: 2.4}), 0, .06, 0); r.rotation.y = R() * 6; g.add(r); }
  V[q.v](g, q, groot, R, zaad); g.rotation.y = R() * 6; return g; }
// Alle losse stukken van een model in zo min mogelijk tekenopdrachten: de kleur van elk stuk gaat naar zijn punten, daarna past alles met dezelfde afwerking in één vorm (was tot 46 opdrachten per brok)
const KENM = m => [m.map, m.bumpMap, m.roughnessMap].map(t => t?.uuid || 0).join() + [m.bumpScale, m.metalness, m.roughness, m.flatShading, m.transparent, m.opacity, m.side, m.envMapIntensity, m.emissive.getHex(), m.emissiveIntensity].join();
function samen(g) { const B = new Map, v = new T.Vector3, n3 = new T.Matrix3; g.rotation.y = 0; g.updateMatrixWorld(true); g.traverse(o => { if (!o.isMesh || o.isInstancedMesh) return; const k = KENM(o.material); if (!B.has(k)) B.set(k, []); B.get(k).push(o); });
  for (const l of B.values()) { if (l.length < 2) continue; const uv = l.every(o => o.geometry.attributes.uv), P = [], N = [], K = [], U = []; for (const o of l) { const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, p = q.attributes.position, n = q.attributes.normal, c = o.material.vertexColors && q.attributes.color, u = q.attributes.uv, k = o.material.color; n3.getNormalMatrix(o.matrixWorld); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(n3).normalize(); N.push(v.x, v.y, v.z); c ? K.push(k.r * c.getX(i), k.g * c.getY(i), k.b * c.getZ(i)) : K.push(k.r, k.g, k.b); if (uv) U.push(u.getX(i), u.getY(i)); } o.removeFromParent(); }
    const G = new T.BufferGeometry; G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); G.setAttribute('color', new T.Float32BufferAttribute(K, 3)); if (uv) G.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); const m = l[0].material.clone(); m.color.set(0xffffff); m.vertexColors = true; g.add(ms(G, m)); }
  for (const o of [...g.children]) if (o.isGroup && !o.children.length) g.remove(o); return g; }
// Een model uitrekenen kost op een telefoon een tiende tel, en er liggen er vijftien tot twintig. Van elke soort en grootte rekenen we er twee uit; de rest zijn kopieën die anders gedraaid en geschaald liggen.
// leeg() na elke landing: dan zijn de vormen toch al uit het beeldgeheugen
const bak = new Map, leeg = () => bak.clear();
function brok(T_, id, groot = 1, zaad = 1, grond = 0x5a5550) { const z = (floor(zaad) & 1) + 1, k = [id, groot, z, grond].join('|'); if (!bak.has(k)) bak.set(k, samen(maak(T_, id, groot, z * 37, grond))); const g = bak.get(k).clone(); g.rotation.y = zaad * 2.4; return g; }

// ---- plaatje van een mineraal, voor de rugzak en de verzameling
const plaatjes = {}; let pr = null;
// met een eigen model erbij (dieren.js) komt dat op de foto, passend gemaakt
function plaatje(b, id, n = 200, model) { if (plaatjes[id]) return plaatjes[id]; try { T = b.T; if (!pr) { const c = document.createElement('canvas'); pr = new T.WebGLRenderer({canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true}); pr.setSize(n, n, false); pr.toneMapping = T.ACESFilmicToneMapping; pr.toneMappingExposure = 1.15; pr.env = omgeving(T, pr, [.28, .36, .42], [.05, .07, .08], [.5, .6, .3], [3, 2.7, 2.3]); }
  const S = new T.Scene(); S.environment = pr.env; const l = new T.DirectionalLight(0xfff2e0, 3); l.position.set(2, 3, 2); const l2 = new T.DirectionalLight(0x9fc8ff, 1.2); l2.position.set(-3, 1, -2); S.add(l, l2); const m = model ? model() : maak(T, id, 2, 4, 0x6a655f); if (model) { const B = new T.Box3().setFromObject(m), g = B.getSize(new T.Vector3), c = B.getCenter(new T.Vector3), k = 1.5 / Math.max(g.x, g.y, g.z), w = new T.Group; w.add(m); m.position.set(-c.x, -c.y, -c.z); w.scale.setScalar(k); w.position.y = .32; w.rotation.y = .45; S.add(w); } else { m.rotation.y = .5; S.add(m); } const k = new T.PerspectiveCamera(30, 1, .1, 20); k.position.set(0, 1.5, 3.1); k.lookAt(0, .36, 0); pr.render(S, k); plaatjes[id] = pr.domElement.toDataURL('image/webp', .86); S.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); } catch (e) { console.warn('plaatje', e); return ''; } return plaatjes[id]; }
// hemel als spiegelbeeld, zodat metaal en ijs echt glanzen
function omgeving(T, ren, boven, grond, zd, zk) { const S = new T.Scene(), g = new T.SphereGeometry(10, 32, 24), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const h = p.getY(i) / 10; const k = h > 0 ? boven.map((x, j) => x * (.55 + .45 * h) + .02) : grond.map(x => x * (.5 + .5 * -h)); c.push(...k); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); S.add(new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, side: T.BackSide}))); const z = new T.Mesh(new T.SphereGeometry(1.1, 16, 12), new T.MeshBasicMaterial({color: new T.Color(...zk.map(x => x * 9))})); z.position.set(...zd).normalize().multiplyScalar(8); S.add(z); const pm = new T.PMREMGenerator(ren), r = pm.fromScene(S, .03); pm.dispose(); S.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); r.texture.rt = r; return r.texture; }
let kogel = null;
const meetellen = Object.keys(L);
return {L, W, raar, kris, RKL, AANTAL, lijst, voor, trek, zeldzaam, kg, stoffen, naarStof, maak, brok, leeg, plaatje, omgeving, alle: meetellen};
})();
