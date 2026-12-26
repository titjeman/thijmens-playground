// Naar een sterrenstelsel. Kort de Melkweg uit en achterom kijken, dan de leegte, dan ligt het stelsel voor je en vlieg je zelf.
// In elk stelsel zitten drie tot vijf echte dingen. Je herkent ze aan licht en kleur. Kom je dichtbij, dan verandert de schaal en doe je er iets mee.
// Tekent in het venster van Reis (nooit een tweede). Alles wat hier gemaakt wordt, gaat bij het sluiten weer weg.
// Feiten en bronnen: game-design/rework/stelsel.md
Object.assign(BT.N, {
  stTik: ['Tik om door te gaan', 'Tap to skip'], stStuur: ['Sleep om te sturen', 'Drag to steer'], stZoek: ['Vlieg naar wat opvalt', 'Fly to what stands out'], stLicht: ['+1 sterrenlicht', '+1 starlight'], stTerug: ['Tik om verder te vliegen', 'Tap to fly on'], stVond: ['Zelf gevonden', 'Found by you'], stLeeg: ['Nog niet gevonden', 'Not found yet'], stDicht: ['Sluiten', 'Close'], stLand: ['Sterrenstelsel om doorheen te vliegen', 'Galaxy to fly through'],
  st_kraam: ['Kraamkamer', 'Star nursery'], st_sn: ['Supernova', 'Supernova'], st_gat: ['Zwart gat', 'Black hole'], st_bol: ['Bolhoop', 'Globular cluster'], st_bots: ['Botsing', 'Collision'], st_puls: ['Kloppende sterren', 'Pulsing stars'], st_web: ['Het web', 'The web'],
  stD_kraam: ['Raak de donkere knopen aan', 'Touch the dark knots'], stD_sn: ['Houd je vinger op de ster', 'Hold your finger on the star'], stD_gat: ['Veeg gas naar het gat', 'Sweep gas into the hole'], stD_bol: ['Veeg de sterren wakker', 'Sweep the stars awake'], stD_bots: ['Sleep het kleine stelsel langs het grote', 'Drag the small galaxy past the big one'], stD_door: ['Sleep het kleine stelsel er dwars doorheen', 'Drag the small galaxy straight through'], stD_puls: ['Raak elke ster aan', 'Touch each star'], stD_web: ['Veeg langs de draden', 'Sweep along the threads'],
  stN_M31: ['Andromedastelsel', 'Andromeda Galaxy'], stN_M33: ['Driehoekstelsel', 'Triangulum Galaxy'], stN_LMC: ['Grote Magelhaense Wolk', 'Large Magellanic Cloud'], stN_SMC: ['Kleine Magelhaense Wolk', 'Small Magellanic Cloud'], stN_M51: ['Draaikolkstelsel', 'Whirlpool Galaxy'], stN_M104: ['Sombrerostelsel', 'Sombrero Galaxy'], stN_M82: ['Sigaarstelsel', 'Cigar Galaxy'], stN_Antenne: ['Antennestelsels', 'Antennae Galaxies'], stN_Wiel: ['Wagenwielstelsel', 'Cartwheel Galaxy'], stN_JADES: ['JADES-GS-z14-0', 'JADES-GS-z14-0'], stN_Leegte: ['Grote Leegte van Boötes', 'Boötes Void'],
  stA_M31: ['2,5 miljoen lichtjaar van huis', '2.5 million light-years from home'], stA_M33: ['2,7 miljoen lichtjaar van huis', '2.7 million light-years from home'], stA_LMC: ['160.000 lichtjaar van huis', '160,000 light-years from home'], stA_SMC: ['200.000 lichtjaar van huis', '200,000 light-years from home'], stA_M51: ['28 miljoen lichtjaar van huis', '28 million light-years from home'], stA_M104: ['30 miljoen lichtjaar van huis', '30 million light-years from home'], stA_M82: ['12 miljoen lichtjaar van huis', '12 million light-years from home'], stA_Antenne: ['65 miljoen lichtjaar van huis', '65 million light-years from home'], stA_Wiel: ['500 miljoen lichtjaar van huis', '500 million light-years from home'], stA_JADES: ['Zijn licht was 13,5 miljard jaar onderweg', 'Its light travelled for 13.5 billion years'], stA_Leegte: ['700 miljoen lichtjaar van huis', '700 million light-years from home'],
  sf_M33_kraam: ['NGC 604 is 1.300 lichtjaar breed en telt meer dan 200 zware, hete sterren.', 'NGC 604 is 1,300 light-years wide, with more than 200 heavy, hot stars.'],
  sf_M33_gat: ['Dit zwarte gat weegt bijna 16 zonnen en draait in drieënhalve dag rond met een reuzenster.', 'This black hole weighs nearly 16 suns and circles with a giant star every three and a half days.'],
  sf_M33_bol: ['Een bolhoop: oude sterren die al miljarden jaren dicht bij elkaar blijven.', 'A globular cluster: old stars that have stayed close together for billions of years.'],
  sf_M33_puls: ['Met zulke sterren liet Edwin Hubble in 1926 zien dat dit stelsel ver buiten de Melkweg ligt.', 'With stars like these, Edwin Hubble showed in 1926 that this galaxy lies far outside the Milky Way.'],
  sf_M31_gat: ['Het zwarte gat in het hart van Andromeda weegt ruim 100 miljoen zonnen.', 'The black hole in the heart of Andromeda weighs over 100 million suns.'],
  sf_M31_sn: ['Deze ontploffing uit 1885 is de enige supernova die we ooit in Andromeda zagen.', 'This explosion from 1885 is the only supernova we have ever seen in Andromeda.'],
  sf_M31_bol: ['Mayall II telt minstens 300.000 oude sterren en is een van de felste bolhopen in onze buurt.', 'Mayall II holds at least 300,000 old stars and is one of the brightest globular clusters near us.'],
  sf_M31_puls: ['Door één zo’n ster wist Hubble in 1923 dat Andromeda een eigen sterrenstelsel is.', 'One star like this told Hubble in 1923 that Andromeda is a galaxy of its own.'],
  sf_M31_kraam: ['NGC 206 is de helderste wolk van jonge sterren in Andromeda.', 'NGC 206 is the brightest cloud of young stars in Andromeda.'],
  sf_LMC_kraam: ['De Tarantulanevel is het felste stervormingsgebied in onze hele buurt.', 'The Tarantula Nebula is the brightest star-forming region in our whole neighbourhood.'],
  sf_LMC_sn: ['Deze ster ontplofte in 1987, en de ring van gas eromheen gloeit nog steeds.', 'This star exploded in 1987, and the ring of gas around it still glows.'],
  sf_LMC_bol: ['De oudste hopen in de Grote Wolk zijn ruim 12 miljard jaar oud.', 'The oldest clusters in the Large Cloud are over 12 billion years old.'],
  sf_LMC_bots: ['De twee Magelhaense Wolken trekken aan elkaar, en tussen hen hangt een brug van gas.', 'The two Magellanic Clouds pull on each other, with a bridge of gas between them.'],
  sf_SMC_puls: ['Henrietta Leavitt zag het hier: hoe trager zo’n ster klopt, hoe meer licht hij geeft.', 'Henrietta Leavitt saw it here: the slower such a star pulses, the more light it gives.'],
  sf_SMC_kraam: ['NGC 346 is de felste kraamkamer van de Kleine Wolk.', 'NGC 346 is the brightest nursery in the Small Cloud.'],
  sf_SMC_bol: ['NGC 121 is de oudste sterrenhoop van de Kleine Wolk, ongeveer 11 miljard jaar.', 'NGC 121 is the oldest cluster in the Small Cloud, about 11 billion years.'],
  sf_SMC_bots: ['De Grote Wolk trekt gas uit de Kleine, en dat hangt nu als een brug tussen die twee.', 'The Large Cloud pulls gas from the Small one, and it now hangs between them like a bridge.'],
  sf_M51_bots: ['Het kleine NGC 5195 kwam langs en trekt nog steeds aan de armen van de Draaikolk.', 'Little NGC 5195 came past and still pulls on the arms of the Whirlpool.'],
  sf_M51_sn: ['Hier zagen we drie sterren ontploffen in zeventien jaar: in 1994, 2005 en 2011.', 'We saw three stars explode here in seventeen years: in 1994, 2005 and 2011.'],
  sf_M51_kraam: ['In de armen wordt gas samengedrukt, en daar gaan de nieuwe sterren aan.', 'In the arms gas is squeezed together, and that is where new stars switch on.'],
  sf_M51_gat: ['Dit zwarte gat slokt gas op en blaast een deel ervan weer weg.', 'This black hole swallows gas and blows part of it away again.'],
  sf_M104_gat: ['Dit zwarte gat weegt ongeveer een miljard zonnen.', 'This black hole weighs about a billion suns.'],
  sf_M104_bol: ['Om de Sombrero draaien bijna 2.000 bolhopen, om de Melkweg ruim 150.', 'Nearly 2,000 globular clusters circle the Sombrero, and just over 150 circle the Milky Way.'],
  sf_M104_kraam: ['In de donkere stofring ontstaan de nieuwe sterren, al zijn het er weinig.', 'New stars form in the dark ring of dust, though only a few.'],
  sf_M82_kraam: ['Hier ontstaan sterren ongeveer tien keer zo snel als in de Melkweg.', 'Stars form here about ten times as fast as in the Milky Way.'],
  sf_M82_sn: ['In 2014 ontplofte hier een witte dwerg, dichterbij dan we dat in veertig jaar hadden gezien.', 'In 2014 a white dwarf exploded here, closer than any we had seen in forty years.'],
  sf_M82_bots: ['Buurstelsel M81 kwam langs, en sindsdien worden hier zo veel sterren geboren.', 'Neighbour galaxy M81 came past, and stars have been born here in great numbers since.'],
  sf_Antenne_bots: ['Twee stelsels vliegen door elkaar, maar de sterren zelf raken elkaar bijna nooit.', 'Two galaxies fly through each other, yet the stars themselves almost never touch.'],
  sf_Antenne_kraam: ['Waar het gas op elkaar klapt, ontstonden meer dan duizend heldere sterrenhopen.', 'Where the gas slams together, more than a thousand bright star clusters have formed.'],
  sf_Antenne_sn: ['In 2007 zagen we bij een van de staarten een witte dwerg ontploffen.', 'In 2007 we saw a white dwarf explode near one of the tails.'],
  sf_Wiel_bots: ['Een kleiner stelsel vloog er dwars doorheen, en die golf loopt nog steeds naar buiten.', 'A smaller galaxy flew straight through, and that wave is still moving outward.'],
  sf_Wiel_kraam: ['Op de rand van de golf wordt gas samengedrukt tot nieuwe sterren.', 'At the edge of the wave, gas is squeezed into new stars.'],
  sf_Wiel_sn: ['In 2021 zagen we hier een zware ster ontploffen, 500 miljoen jaar nadat het gebeurde.', 'In 2021 we saw a heavy star explode here, 500 million years after it happened.'],
  sf_Wiel_gat: ['In de rand zitten opvallend veel zwarte gaten die van een buurster eten.', 'The rim holds remarkably many black holes that feed on a companion star.'],
  sf_JADES_kraam: ['Van dichtbij is het blauw; onderweg naar ons is het licht uitgerekt tot rood.', 'Up close it is blue; on its way to us the light was stretched to red.'],
  sf_JADES_sn: ['Er zit hier al zuurstof, dus waren er toen al sterren ontploft.', 'There is already oxygen here, so stars had already exploded by then.'],
  sf_JADES_bots: ['Grote stelsels groeien doordat kleine samensmelten, en dat was toen net begonnen.', 'Big galaxies grow as small ones merge, and that had only just begun.'],
  sf_Leegte_kraam: ['Ook in de leegte worden sterren geboren, en stelsels zijn hier vaak blauwer dan elders.', 'Stars are born in the void too, and galaxies here are often bluer than elsewhere.'],
  sf_Leegte_bots: ['Zelfs in zulke leegtes vinden stelsels elkaar soms.', 'Even in voids like this, galaxies sometimes find each other.'],
  sf_Leegte_web: ['Stelsels zitten in draden en wanden, met leegtes ertussen, net als schuim.', 'Galaxies sit in threads and walls with voids in between, just like foam.'],
});
const Stelsel = (() => {
const $ = i => document.getElementById(i), t_ = BT.t, {PI, sin, cos, min, max, abs, exp, sqrt, random, hypot, pow, log, floor} = Math, KEY = 'sterren.stelsel';
const klem = (x, a, b) => min(b, max(a, x)), vloei = (a, b, x) => { x = klem((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, rd = (a, b) => a + random() * (b - a), ga = () => sqrt(-2 * log(1 - random() * .9999)) * cos(6.2832 * random());
let T = null, ren = null, App = null, st = null, raf = 0, nr = 0;

// ---------------------------------------------------------------- welke stelsels, en hoe ze er echt uitzien
// n armen, p hoe strak ze gewonden zijn (graden), s hoe scherp, v hoe vlokkig, b balk, k kern, kk hoe fel, hy en ho hoe ver jong en oud licht reikt, st stof, r ring, g roze gas
// oud, jong: kleuren. kijk: hoe je aankomt [hoogte in graden, draaiing in graden, afstand]. d: wat er te vinden is: soort, plek [straal, hoek, hoogte]
const L = {
  M33: {n: 2, p: 33, s: 1.3, v: .95, k: .05, kk: .75, hy: .42, ho: .3, st: .75, g: 1.5, jl: 1.35, dik: .03, oud: [1, .82, .62], jong: [.5, .72, 1], kijk: [48, 62, 1], z: 3.1, d: [['kraam', .6, 2.35, 0, 1.75], ['gat', .3, .5, .02], ['bol', .78, 4.3, .2], ['puls', .42, 5.4, .01]]},
  M31: {n: 2, p: 9.5, s: 1.5, v: .42, k: .17, kk: 1.25, hy: .5, ho: .36, st: 1.35, r: [.6, .1, .55], g: .55, jl: .85, dik: .022, oud: [1, .83, .6], jong: [.55, .72, 1], kijk: [21, 68, 1.05], z: 8.4, d: [['gat', 0, 0, 0], ['kraam', .56, 3.8, 0], ['sn', .12, 1.2, .03], ['bol', .8, 1.75, .26], ['puls', .72, 5.2, .01]], buur: [[-62, 14, 34, 7, [1, .86, .66]], [52, -17, -46, 9, [1, .86, .68]]]},
  M51: {n: 2, p: 19, s: 2.6, v: .2, k: .085, kk: 1.1, hy: .5, ho: .32, st: 1.25, g: 1.5, jl: 1.3, dik: .022, oud: [1, .84, .6], jong: [.45, .67, 1], kijk: [63, 30, 1.12], z: 5.7, d: [['gat', 0, 0, 0], ['bots', .95, 3.5, -.03], ['kraam', .5, 4.45, 0], ['sn', .62, 2.9, .01]], buur: [[-89, -3, -33, 18, [1, .8, .55]]]},
  M104: {n: 0, p: 80, s: 1, v: .1, k: .3, kk: 1.1, hy: .8, ho: .5, st: .9, r: [.84, .1, .35], sr: 1, g: .25, jl: .3, dik: .014, oud: [1, .87, .68], jong: [.85, .85, .9], halo: 2.1, kijk: [5.5, 70, 1.05], z: 1.7, d: [['gat', 0, 0, 0], ['bol', .55, 1.1, .34], ['kraam', .84, 5.2, 0]]},
  M82: {n: 0, p: 80, s: 1, v: .9, k: .13, kk: .9, hy: .34, ho: .4, st: 1.7, g: 1.3, jl: 1, dik: .055, oud: [1, .8, .62], jong: [.72, .82, 1], el: .62, wind: 1, kijk: [9, 60, .95], z: 4.2, d: [['kraam', .16, 1.3, .02], ['sn', .5, 5.9, .02], ['bots', 1.5, 2.2, .1]]},
  LMC: {n: 1, p: 26, s: 1.1, v: 1.3, b: .4, bh: .35, k: .06, kk: .2, hy: .5, ho: .42, st: .5, g: 1.6, jl: .95, dik: .04, oud: [1, .88, .74], jong: [.55, .74, 1], mid: [.12, .05], kijk: [54, 34, 1], z: 6.6, d: [['kraam', .46, .55, 0, 1.6], ['sn', .4, .95, .01], ['bol', .8, 3.6, .1], ['bots', 1.3, 4.6, -.2]]},
  SMC: {n: 0, p: 60, s: 1, v: 1.7, b: .52, bh: .1, k: .1, kk: .15, hy: .42, ho: .36, st: .35, g: 1.25, jl: 1.2, dik: .09, oud: [1, .9, .8], jong: [.58, .77, 1], el: .55, mid: [-.1, .06], kijk: [58, 56, .92], z: 2.2, d: [['puls', .2, 3.3, .02], ['kraam', .42, .3, .01], ['bol', .72, 2.1, .16], ['bots', 1.25, 5.6, .1]]},
  Antenne: {n: 2, p: 24, s: 1.6, v: 1.1, k: .12, kk: 1, hy: .5, ho: .36, st: 1.3, g: 1.7, jl: 1.25, dik: .05, oud: [1, .78, .52], jong: [.5, .7, 1], twee: 1, kijk: [58, 40, 1.05], z: 9.3, d: [['bots', .02, 0, .02], ['kraam', .3, 4.9, 0], ['sn', 1.02, 4.05, .1]]},
  Wiel: {n: 9, p: 72, s: 1.6, v: .5, k: .055, kk: 1, hy: .3, ho: .16, st: .35, r: [.84, .085, 1.7], r2: [.2, .05, .8], g: 1.9, jl: .4, dik: .02, oud: [1, .8, .55], jong: [.45, .68, 1], kijk: [46, 58, 1.05], z: 7.7, d: [['bots', 1.32, .9, .06], ['kraam', .84, 3.6, 0], ['sn', .84, 5.7, 0], ['gat', .84, 1.9, 0]], buur: [[82, 8, 104, 8, [1, .82, .6]], [118, 4, 84, 7, [.62, .76, 1]]]},
  JADES: {n: 0, p: 60, s: 1, v: 2, b: .5, bh: .5, k: .1, kk: .45, hy: .42, ho: .26, st: .15, g: 1.1, jl: 1.35, dik: .16, oud: [.86, .9, 1], jong: [.5, .7, 1], el: .6, kijk: [40, 50, 1], z: 12.4, d: [['kraam', .32, .5, .02], ['sn', .4, 3.5, .06], ['bots', 1.05, 5, .1]]},
  Leegte: {leeg: 1, kijk: [14, 0, 1], z: 1.3, d: [['kraam', .42, 1.9, .14, .4], ['bots', .5, 5.2, -.2], ['web', 1.75, 2.6, .25]]},
};
const MELK = {n: 4, p: 13, s: 1.7, v: .5, b: .26, bh: .5, k: .1, kk: 1, hy: .5, ho: .36, st: 1, g: 1, jl: 1, dik: .02, oud: [1, .84, .6], jong: [.52, .7, 1], z: 2.6};
const id = o => o?.id?.startsWith('d:') ? o.id.slice(2) : '', kan = o => !!L[id(o)] && !!BT.N;

// ---------------------------------------------------------------- bewaren
let bew = null; const lees = () => { if (!bew) try { bew = JSON.parse(Proef.lees(KEY) || '{}') || {}; } catch { bew = {}; } return bew; };
const schrijf = () => { try { localStorage.setItem(Proef.key(KEY), JSON.stringify(bew)); } catch { /* vol: dan zonder beelden bewaren */ try { const k = {}; for (const a in bew) { k[a] = {}; for (const b in bew[a]) k[a][b] = 1; } localStorage.setItem(Proef.key(KEY), JSON.stringify(k)); } catch {} } };
const heeft = (g, s) => lees()[g]?.[s];
const beeld = (g, s) => { const h = heeft(g, s); return `<i class="${h ? 'ja' : ''}"${typeof h === 'string' ? ` style="background-image:url(${h})"` : ''} role="img" aria-label="${h ? t_('st_' + s) : t_('stLeeg')}"></i>`; };
// het rijtje op het blad van dit stelsel
function rij(o) { const g = id(o); if (!L[g] || !L[g].d.some(q => heeft(g, q[0]))) return ''; stijl(); return `<div class="stalbum">${L[g].d.map(q => beeld(g, q[0])).join('')}</div>`; }

function stijl() {
  if ($('stcss')) return; const e = document.createElement('style'); e.id = 'stcss'; e.textContent = `
#reis.instelsel>:not(#rcv):not(#stl):not(#rterug){display:none!important}#reis.instelsel #rterug{background:#05090c66;right:calc(env(safe-area-inset-right) + 12px)}
#stl{position:absolute;inset:0;pointer-events:none;color:#fff;text-shadow:0 0 14px #000a,0 1px 3px #000}#stl>*{transition:opacity .9s}#stl .weg_{opacity:0}
#stnaam{position:absolute;left:calc(env(safe-area-inset-left) + 20px);right:76px;top:calc(var(--t) + 2px)}#stnaam b{display:block;font:800 clamp(32px,10vw,46px)/.98 var(--kop)}#stnaam span{display:block;margin-top:6px;font-size:15px;color:#d5e2ec}
#stonder{position:absolute;left:24px;right:24px;bottom:max(66px,calc(var(--b) + 32px));display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
#stzin{margin:0;max-width:34ch;font-size:17px;line-height:1.42;text-wrap:balance}#stzin{padding:12px 26px;margin:-12px 0;background:radial-gradient(closest-side,#0009,#0005 60%,#0000);text-shadow:0 0 10px #000,0 1px 3px #000}#stzin em{display:block;font-style:normal;font-size:14px;color:#ffe2a0;margin-top:8px}#sttip{font-size:15px;color:#dbe6ee}
#strij{display:flex;gap:2px;pointer-events:none}#strij button{pointer-events:auto;width:44px;height:44px;min-height:0;padding:0;background:none;box-shadow:none;display:grid;place-items:center}
#strij i,.stalbum i{display:block;width:34px;height:34px;border-radius:50%;border:1px solid #ffffff3d;background:#ffffff0a center/cover;box-sizing:border-box}#strij i.ja,.stalbum i.ja{border:1.5px solid #ffffffb0}
.stalbum{display:flex;gap:10px;margin:14px 0 4px}.stalbum i{width:52px;height:52px}
@media(orientation:landscape){#stonder{left:auto;right:calc(env(safe-area-inset-right) + 24px);max-width:44%;align-items:flex-end;text-align:right;bottom:max(62px,calc(env(safe-area-inset-bottom) + 41px));gap:8px}#stzin{max-width:36ch;font-size:16px;margin-right:-26px}#stnaam b{font-size:34px}}`; document.head.append(e);
}

// ---------------------------------------------------------------- schaduwcode die iedereen gebruikt
const RU = `precision highp float;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64)*p*2.03+7.1;a*=.5;}return s*1.03;}
`, VV = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
// zacht optellen: hoe lichter het al is, hoe minder erbij. Zo brandt een kern nooit uit tot een witte vlek
const ZACHT = () => ({transparent: true, depthWrite: false, depthTest: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneMinusDstColorFactor, blendDst: T.OneFactor});
const OVER = () => ({transparent: true, depthWrite: false, depthTest: false, blending: T.NormalBlending});

// één keer een plaatje laten uitrekenen door de tekenkaart
function bak(frag, u, w, h = w, mip = true) {
  const rt = new T.WebGLRenderTarget(w, h, {depthBuffer: false, generateMipmaps: mip, minFilter: mip ? T.LinearMipmapLinearFilter : T.LinearFilter, magFilter: T.LinearFilter}), m = new T.ShaderMaterial({uniforms: u, vertexShader: VV, fragmentShader: RU + frag, depthTest: false, depthWrite: false, blending: T.NoBlending}), q = new T.Mesh(new T.PlaneGeometry(2, 2), m), s = new T.Scene(); q.frustumCulled = false; s.add(q);
  const o = ren.getRenderTarget(); ren.setRenderTarget(rt); ren.render(s, new T.Camera); ren.setRenderTarget(o); q.geometry.dispose(); m.dispose(); return rt;
}
const SCHIJF = `varying vec2 v;uniform float N,P,S,V,B,H,K,KK,Y,O,D,G,Z,E,J,Q;uniform vec3 R,R2;uniform vec2 M;
void main(){vec2 q=(v*2.-1.)*1.12;q.y/=E;float r0=length(q);vec2 w=vec2(fb(vec3(q*2.3,Z)),fb(vec3(q*2.3+9.,Z+4.)))-.5;vec2 k=q+w*V*.42;float r=length(k),lr=log(max(r,.02)),f=atan(k.y,k.x)-lr*P;
float fil=fb(vec3(cos(f)*5.,sin(f)*5.,lr*4.+Z)),fijn=fb(vec3(q*8.,Z+3.)),korr=fb(vec3(q*31.,Z+7.));
float arm=N>.5?pow(.5+.5*cos(N*f+(fijn-.5)*1.6),S):.55,rand=smoothstep(1.02,.7,r+(fijn-.5)*.3),env=rand*exp(-r/Y);
float j=env*(arm*(.12+2.1*smoothstep(.36,.74,mix(fijn,fil,.45)))+V*.75*smoothstep(.5,.74,fijn))*smoothstep(K*.5,K*1.9,r)*1.5;
float ri=R.z*exp(-pow((r-R.x)/R.y,2.))*(.12+1.7*smoothstep(.35,.72,fijn))+R2.z*exp(-pow((r-R2.x)/R2.y,2.))*(.3+fijn);j+=ri*.75;
vec2 b=mat2(cos(H),sin(H),-sin(H),cos(H))*(q-M+w*.1);float balk=B>0.?exp(-pow(abs(b.x)/B,3.)-pow(abs(b.y)/(B*.3),2.)):0.;
float o=exp(-r0/O)*.62*smoothstep(1.05,.6,r0)+KK*exp(-r0/K*1.9)*.9+balk*mix(.5,.3,min(1.,V));
float laan=N>.5?pow(.5+.5*cos(N*f+.95+(fil-.5)*2.),S*1.8+1.):.35,dr=smoothstep(.47,.66,fil)*.75+smoothstep(.55,.64,fb(vec3(cos(f)*11.,sin(f)*11.,lr*8.+Z+2.)))*.55;
float d=D*(laan*(.35+1.3*smoothstep(.34,.62,fil))+dr*.55*(1.-.9*min(1.,balk*2.)))*smoothstep(.02,.15,r)*smoothstep(1.05,.55,r);d*=1.-.93*min(1.,balk*2.2)*min(1.,V*V);d+=Q*3.2*exp(-pow((r0-R.x)/(R.y*.8),2.))*(.45+fil);
float ro=G*(env*1.5+ri*.5)*smoothstep(K*.7,K*2.,r)*(.25+arm)*(smoothstep(.56,.8,korr)*1.25+.12*smoothstep(.5,.75,fijn))*smoothstep(.42,.68,fijn);
gl_FragColor=vec4(min(o,1.),min(j*J*.62,1.),min(ro*1.5,1.),exp(-d*1.15));}`;
// vlekken, stralen en ringen: acht vakjes in één plaatje
const VLEK = `varying vec2 v;void main(){vec2 g=v*vec2(4.,2.),c=floor(g),p=(fract(g)-.5)*2.;float i=c.x+c.y*4.,r=length(p),a=0.;
if(i<.5)a=exp(-r*r*5.5)*smoothstep(1.,.7,r);
else if(i<4.5){vec2 w=vec2(fb(vec3(p*1.7,i*7.)),fb(vec3(p*1.7+5.,i*7.)))-.5;float f=fb(vec3(p*2.1+w*2.4,i*3.));a=smoothstep(.28,.85,f*1.25-r*.1)*smoothstep(1.,.15,r+(f-.5)*.5)*1.2;}
else if(i<5.5){float s=0.;for(int k=0;k<3;k++){float h=float(k)*1.0472+.5236;vec2 d=vec2(cos(h),sin(h));float l=abs(dot(p,d)),q=abs(dot(p,vec2(-d.y,d.x)));s+=exp(-q*130.)*exp(-l*5.2);}a=(s*.5*smoothstep(.0,.2,r)+exp(-r*r*130.)*1.15+exp(-r*8.)*.36)*smoothstep(1.,.75,r);}
else if(i<6.5)a=exp(-pow((r-.82)*16.,2.))+smoothstep(.2,.8,r)*smoothstep(.84,.8,r)*.16;
else a=smoothstep(1.,.93,r);
gl_FragColor=vec4(vec3(a),1.);}`;

// ---------------------------------------------------------------- bouwstenen
// losse sterren in één keer: plek, kleur, grootte en helderheid
function punten(P, K, o = {}) {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('kl', new T.BufferAttribute(K, 4));
  const m = new T.ShaderMaterial({...ZACHT(), uniforms: {u: st.u, L: {value: o.licht ?? 1}, S: {value: o.maat ?? 1}, nb: {value: o.dichtbij ?? 1}}, vertexShader: `attribute vec4 kl;varying vec3 c;varying float w;uniform vec4 u;uniform float L,S,nb;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;float d=max(.01,-p.z),r=kl.a*S*u.y/d,h=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);w=clamp(r,1.5*u.z,46.*u.z);float t=.82+.18*sin(u.x*(1.+h*3.)+h*40.);c=kl.rgb*L*t*pow(min(1.,r/w),1.15)*smoothstep(nb*.15,nb,d);gl_PointSize=w;}`,
    fragmentShader: `precision mediump float;varying vec3 c;varying float w;void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p)*4.;if(r>1.)discard;float a=exp(-r*3.6)*.85+exp(-r*26.)*.9;a=mix(1.,a,smoothstep(1.,3.,w));gl_FragColor=vec4(min(c*a+vec3(max(0.,max(c.r,max(c.g,c.b))-.6))*exp(-r*30.)*.9,1.),1.);}`});
  const q = new T.Points(g, m); q.frustumCulled = false; q.renderOrder = o.orde ?? 3; return q;
}
// wolken en gloed: alle vlekken van een soort in één tekenopdracht. l: [x,y,z, r,g,b,a, grootte, vakje, draai]
function wolken(l, o = {}) {
  const n = l.length, g = new T.InstancedBufferGeometry(), a = new Float32Array(n * 3), b = new Float32Array(n * 4), c = new Float32Array(n * 3); l.forEach((q, i) => { a.set(q.slice(0, 3), i * 3); b.set(q.slice(3, 7), i * 4); c.set([q[7], q[8] ?? 0, q[9] ?? rd(0, 6.28)], i * 3); });
  g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n;
  g.setAttribute('ip', new T.InstancedBufferAttribute(a, 3)); g.setAttribute('ik', new T.InstancedBufferAttribute(b, 4)); g.setAttribute('im', new T.InstancedBufferAttribute(c, 3));
  const m = new T.ShaderMaterial({...(o.donker ? OVER() : ZACHT()), uniforms: {tx: {value: st.vlek.texture}, L: {value: o.licht ?? 1}, ver: {value: new T.Vector3(...(o.ver || [1e6, 2e6, 1]))}, nb: {value: o.nabij ?? 1.3}, voor: {value: o.voor ?? 0}, groei: {value: 1}}, vertexShader: `attribute vec3 ip,im;attribute vec4 ik;varying vec2 w;varying vec4 k;uniform float L,nb,voor,groei;uniform vec3 ver;void main(){vec4 p=modelViewMatrix*vec4(ip*groei,1.);float d=-p.z,l=length(p.xyz);k=ik;k.a*=L*smoothstep(im.x*min(.12,nb*.5),im.x*nb,d)*mix(1.,ver.z,smoothstep(ver.x,ver.y,l));if(voor>0.){float m=-(modelViewMatrix*vec4(0.,0.,0.,1.)).z;k.a*=smoothstep(-.12*voor,.2*voor,m-d);}
if(k.a<.003){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 q=position.xy;float s=sin(im.z),c=cos(im.z);p.xy+=mat2(c,s,-s,c)*q*im.x*mix(1.,groei,.65);gl_Position=projectionMatrix*p;float i=im.y;w=(vec2(mod(i,4.),floor(i/4.))+q*.485+.5)/vec2(4.,2.);}`,
    fragmentShader: `precision mediump float;varying vec2 w;varying vec4 k;uniform sampler2D tx;void main(){float a=texture2D(tx,w).r;${o.donker ? 'gl_FragColor=vec4(k.rgb,min(1.,a*k.a));' : 'vec3 c=k.rgb*a*k.a;gl_FragColor=vec4(min(c+max(0.,max(c.r,max(c.g,c.b))-.75)*.8,1.),1.);'}}`});
  const q = new T.Mesh(g, m); q.frustumCulled = false; q.renderOrder = o.orde ?? 2; q.zet = (i, x, y, z, al, gr) => { a[i * 3] = x; a[i * 3 + 1] = y; a[i * 3 + 2] = z; if (al != null) b[i * 4 + 3] = al; if (gr != null) c[i * 3] = gr; g.attributes.ip.needsUpdate = g.attributes.ik.needsUpdate = g.attributes.im.needsUpdate = true; }; q.L = m.uniforms.L; return q;
}
const vlak = (tex, w, h, o = {}) => { const m = new T.ShaderMaterial({...(o.zacht ? ZACHT() : OVER()), uniforms: {tx: {value: tex}, L: {value: 1}}, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'precision mediump float;varying vec2 v;uniform sampler2D tx;uniform float L;void main(){vec4 c=texture2D(tx,v);gl_FragColor=vec4(c.rgb*L,c.a);}'}), q = new T.Mesh(new T.PlaneGeometry(w, h), m); q.frustumCulled = false; q.renderOrder = o.orde ?? 0; q.L = m.uniforms.L; return q; };
// verre stelsels: scheve vlekjes op een grote bol om je heen
function verte(n = 1100, licht = 1) {
  const P = new Float32Array(n * 3), K = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const v = new T.Vector3().randomDirection(), h = pow(random(), 4); P.set([v.x * 3000, v.y * 3000, v.z * 3000], i * 3); const f = (.42 + .6 * h) * licht, k = random(); K.set([...(k < .55 ? [f, f * .8, f * .6] : k < .85 ? [f * .75, f * .85, f] : [f, f * .62, f * .45]), 3.5 + 26 * h * random() + random() * 3], i * 4); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('kl', new T.BufferAttribute(K, 4));
  const m = new T.ShaderMaterial({...ZACHT(), uniforms: {u: st.u}, vertexShader: 'attribute vec4 kl;varying vec3 c;varying vec3 e;uniform vec4 u;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_Position.z=gl_Position.w*.999;c=kl.rgb;float h=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);e=vec3(cos(h*6.28),sin(h*6.28),1.+3.5*fract(h*91.));gl_PointSize=kl.a*u.z*1.5;}', fragmentShader: 'precision mediump float;varying vec3 c,e;void main(){vec2 p=(gl_PointCoord-.5)*2.;p=vec2(dot(p,e.xy),dot(p,vec2(-e.y,e.x))*e.z);float r=dot(p,p);gl_FragColor=vec4(c*(exp(-r*5.)*.55+exp(-r*40.)*.6)*step(r,1.),1.);}'});
  const q = new T.Points(g, m); q.frustumCulled = false; q.renderOrder = -2; return q;
}
// een heel stelsel. R straal, n sterren
function model(d, R, n, o = {}) {
  const G = new T.Group(), rad = d.p * PI / 180, U = {}, zet = (k, v) => { U[k] = {value: v}; };
  zet('N', d.n); zet('P', 1 / Math.tan(rad)); zet('S', d.s); zet('V', d.v); zet('B', d.b || 0); zet('H', d.bh || 0); zet('K', d.k); zet('KK', d.kk); zet('Y', d.hy); zet('O', d.ho); zet('D', d.st); zet('G', d.g); zet('Z', d.z); zet('E', d.el || 1); zet('J', d.jl); zet('Q', d.sr || 0); zet('R', new T.Vector3(...(d.r || [9, 1, 0]))); zet('R2', new T.Vector3(...(d.r2 || [9, 1, 0]))); zet('M', new T.Vector2(...(d.mid || [0, 0])));
  const rt = bak(SCHIJF, U, o.fijn || 1024), kl = bak(SCHIJF, U, 192, 192, false), px = new Uint8Array(192 * 192 * 4); ren.readRenderTargetPixels(kl, 0, 0, 192, 192, px); kl.dispose(); st.rts.push(rt);
  // waar is licht? Daar komen de sterren
  const som = new Float32Array(192 * 192), sj = new Float32Array(192 * 192), sr = new Float32Array(192 * 192), sd = new Float32Array(192 * 192); let a = 0, b = 0, c = 0, e = 0;
  for (let i = 0; i < som.length; i++) { const u = px[i * 4], j = px[i * 4 + 1], r = px[i * 4 + 2], tr = px[i * 4 + 3] / 255; a += (u * .55 + j * 1.25 + r * .5) * (.25 + .75 * tr); som[i] = a; b += j * j * .01 + r * .3; sj[i] = b; c += r * r; sr[i] = c; e += (1 - tr) * (1 - tr) * (u + j + 30); sd[i] = e; }
  const pak = t => { const x = random() * t[t.length - 1]; let l = 0, h = t.length - 1; while (l < h) { const m = (l + h) >> 1; if (t[m] < x) l = m + 1; else h = m; } return l; }, pl = i => [((i % 192 + random()) / 96 - 1) * 1.12 * R, -(((i / 192 | 0) + random()) / 96 - 1) * 1.12 * R];
  const P = new Float32Array(n * 3), K = new Float32Array(n * 4), kern = n * klem(d.k * d.kk * (d.halo ? 1.5 : .8), .02, .42) | 0, halo = n * .035 | 0, H = d.halo || 1;
  for (let i = 0; i < n; i++) {
    let x, y, z, k, s, f;
    if (i < kern) { const r = -log(1 - random() * .985) * d.k * R * .55 * H, q = new T.Vector3().randomDirection(); x = q.x * r; y = q.y * r * (d.halo ? .8 : .62); z = q.z * r; f = rd(.35, .9); k = random(); k = [f, f * (d.oud[1] - .12 * k), f * (d.oud[2] - .22 * k)]; s = rd(.12, .26); }
    else if (d.wind && i % 9 === 0) { const h = pow(random(), 1.3) * .85, w = .04 + h * .36, q = floor(random() * 26) * .2417 + ga() * .11; x = cos(q) * w * R + ga() * h * 5; z = sin(q) * w * R; y = (random() < .5 ? 1 : -1) * h * R; f = rd(.3, .9) * (1 - h * .8); k = [f, f * .3, f * .22]; s = rd(.12, .3); }
    else if (i < kern + halo) { const r = R * pow(random(), 1.6) * 1.35, q = new T.Vector3().randomDirection(); x = q.x * r; y = q.y * r * .7; z = q.z * r; f = rd(.15, .5); k = [f, f * .82, f * .62]; s = rd(.14, .3); }
    else {
      const p = pak(som); [x, z] = pl(p); const r = hypot(x, z) / R, u = px[p * 4] + 1, j = px[p * 4 + 1], g = px[p * 4 + 2], w = random() * (u + j * 1.2 + g * .6); y = ga() * d.dik * R * (w < u ? 1 : .5) * (1 + r * .5);
      if (w < u) { f = rd(.25, .75); const q = random(); k = [f * d.oud[0], f * (d.oud[1] - .1 * q), f * (d.oud[2] - .22 * q)]; s = rd(.12, .3); } else if (w < u + j * 1.2) { f = rd(.4, 1); const q = random() * .5; k = [f * (d.jong[0] + q * .5), f * (d.jong[1] + q * .35), f]; s = rd(.13, .34) + (random() < .025 ? rd(.3, .8) : 0); } else { f = rd(.5, 1); k = [f, f * .36, f * .52]; s = rd(.2, .45); }
    }
    P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; K.set([...k, s * R / 100 * (o.ster || 1)], i * 4);
  }
  // het gladde licht, met het stof erin. Van opzij en van dichtbij neemt de rest het over
  const sm = new T.ShaderMaterial({...ZACHT(), side: T.DoubleSide, uniforms: {tx: {value: rt.texture}, A: {value: new T.Color(...d.oud)}, B: {value: new T.Color(...d.jong)}, L: {value: o.licht ?? 1}, R: {value: R}, C: {value: new T.Vector3}, dk: {value: d.halo ? .55 : 1}}, vertexShader: 'varying vec2 v;varying vec3 w;void main(){v=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `precision highp float;varying vec2 v;varying vec3 w;uniform sampler2D tx;uniform vec3 A,B,C;uniform float L,R,dk;void main(){vec4 b=texture2D(tx,v);vec3 e=C-w;float l=length(e),g=abs(e.z)/l;vec3 c=A*b.r*b.r*1.05*mix(vec3(1.),vec3(1.,.93,.82),1.-b.r)+B*b.g*.95+vec3(1.,.2,.42)*b.b*1.05;c*=pow(vec3(b.a),vec3(.8,1.05,1.45));c*=smoothstep(.02,.3,g)*mix(.35,1.,smoothstep(.12*R,.7*R,l))*smoothstep(.03*R,.22*R,l)*dk*L;c+=max(0.,max(c.r,c.g)-.7)*.35;gl_FragColor=vec4(min(c,1.),1.);}`});
  const sv = new T.Mesh(new T.PlaneGeometry(2.24 * R, 2.24 * R), sm); sv.rotation.x = -PI / 2; sv.renderOrder = 0; sv.frustumCulled = false; const inv = new T.Matrix4; sv.onBeforeRender = (a, b, c) => { sm.uniforms.C.value.setFromMatrixPosition(c.matrixWorld).applyMatrix4(inv.copy(sv.matrixWorld).invert()); sm.uniformsNeedUpdate = true; }; G.add(sv);
  // wolken licht: blauw in de armen, roze waar sterren ontstaan, warm in het midden
  const W = [], nw = o.wolk ?? 210; for (let i = 0; i < nw; i++) { const roze = i % 3 === 2 && c > 0, p = pak(roze ? sr : sj), [x, z] = pl(p), h = ga() * d.dik * R * .5; W.push([x, h, z, ...(roze ? [1, .2, .4, .3] : [d.jong[0] * .75, d.jong[1] * .82, d.jong[2], .17]), (roze ? rd(1.6, 5) : rd(5, 12)) * R / 100, 1 + (i % 4)]); }
  for (let i = 0; i < 18; i++) { const r = d.k * R * random() * 1.5, h = rd(0, 6.28); W.push([cos(h) * r, ga() * d.k * R * .22, sin(h) * r, ...d.oud, .1 * d.kk, d.k * R * rd(.6, 1.3), 1 + i % 4]); }
  if (d.wind) for (let i = 0; i < 230; i++) { const b = i % 2 ? 1 : -1, h = pow(random(), 1.15) * .8, w = .05 + h * .34, a = rd(0, 6.28), r = w * (.55 + .45 * random()); W.push([cos(a) * r * R, b * h * R, sin(a) * r * R, 1, .2, .13, .24 * pow(1 - h, 1.3), rd(3, 7) * R / 100 * (.7 + h), 1 + i % 4]); }
  G.add(wolken(W, {ver: [R * .35, R * 1.7, d.wind ? .85 : .3], licht: o.licht ?? 1}));
  // de gloed: hart, buitenkant en halo
  const hk = d.oud, B = d.kk; G.add(wolken([[0, 0, 0, ...hk, .5 * B, d.k * R * 1.7, 0], [0, 0, 0, 1, .95, .86, .85 * B, d.k * R * .55, 0], [0, 0, 0, ...hk, d.halo ? .5 : .13, d.halo ? R * .75 : R * .8, 0], [0, 0, 0, .7, .8, 1, .07, R * 1.5, 0], ...(d.halo ? [[0, 0, 0, ...hk, .24, R * 1.25, 0], [0, 0, 0, ...hk, .35, R * .4, 0]] : [])], {orde: 1, nabij: .9, licht: o.licht ?? 1}));
  G.add(punten(P, K, {maat: 1, licht: o.licht ?? 1}));
  // stof: donkere slierten waar je langs vliegt
  if (d.st > .3 && !o.kaal) { const D = [], nd = d.sr ? 380 : d.wind ? 80 : 110; for (let i = 0; i < nd; i++) { let x, z, h = ga() * d.dik * R * .3; if (d.sr) { const a = (i + random()) / nd * 6.283, r = R * (d.r[0] + ga() * .04); x = cos(a) * r; z = sin(a) * r; h = ga() * R * .0055; } else if (d.wind) { const a = rd(0, 6.28), r = R * pow(random(), .7) * .75; x = cos(a) * r; z = sin(a) * r * .5; h = ga() * .05 * R; } else { let q = 0; do [x, z] = pl(pak(sd)); while (hypot(x, z) < R * d.k * 1.7 && q++ < 20); } D.push([x, h, z, .05, .026, .018, d.sr ? .5 : d.wind ? .5 : .34, (d.sr ? rd(2.6, 5) : rd(3, 8)) * R / 100, 1 + i % 4]); }
    G.add(wolken(D, {donker: 1, orde: 4, ver: d.sr || d.wind ? undefined : [R * .5, R * 1.5, d.kijk?.[0] < 30 ? .8 : 0], voor: d.sr || d.wind ? R : 0})); }
  G.d = d; G.R = R; return G;
}
// een klein rond stelsel of een bolhoop: alleen warme sterren, dicht op elkaar
function bolletje(p, R, k, n = 1500, f = 1) { const G = new T.Group(), P = new Float32Array(n * 3), K = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const r = R * min(3, .12 * pow(random(), -.75) * pow(random(), .5)), v = new T.Vector3().randomDirection().multiplyScalar(r); P.set([v.x, v.y * .85, v.z], i * 3); const l = rd(.4, 1) * f; K.set([l * k[0], l * k[1], l * k[2], rd(.02, .05) * R * (1 + (random() < .04))], i * 4); } G.add(punten(P, K, {dichtbij: R * .3}), wolken([[0, 0, 0, ...k, .6 * f, R * 1.3, 0], [0, 0, 0, 1, .95, .85, .8 * f, R * .4, 0]], {orde: 1})); G.position.set(...p); return G; }
function weg(s) { s?.traverse(o => { o.geometry?.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); }); s?.clear?.(); }

// ---------------------------------------------------------------- het stelsel met alles erin
const DR = 100;
function wereld(g) {
  const d = L[g], sc = new T.Scene, G = new T.Group; sc.add(verte(d.leeg ? 220 : 1100)); sc.add(G);
  if (d.twee) { // de Antennes: twee schijven in elkaar, met lange staarten
    const a = model(d, 46, 32000, {ster: 1.9}), b = model({...d, z: 21.7, p: 30, oud: [1, .74, .46]}, 42, 28000, {ster: 1.9}); a.position.set(-21, 3, 4); a.rotation.set(.35, .4, .22); b.position.set(22, -3, -5); b.rotation.set(-.3, 2.2, -.25); G.add(a, b);
    const n = 15000, P = new Float32Array(n * 3), K = new Float32Array(n * 4), W = []; for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, u = pow(random(), .75), h = u * 2.25, r = 30 + 88 * u + (2 + 4.5 * u) * ga(), x = s * (cos(h + .5) * r + 12), z = s * (-sin(h + .5) * r) * .95, y = s * u * u * 22 + ga() * 1.8; P.set([x, y, z], i * 3); const f = rd(.3, .85) * (1 - u * .5), j = random() < .45; K.set(j ? [f * .6, f * .77, f, rd(.16, .42)] : [f, f * .84, f * .66, rd(.16, .36)], i * 4); if (i % 190 < 2) W.push([x, y, z, .55, .68, 1, .15 * (1 - u * .5), rd(6, 12), 1 + i % 4]); }
    for (let i = 0; i < 34; i++) W.push([ga() * 13, ga() * 4, ga() * 15, 1, .24, .34, .4, rd(2, 6.5), 1 + i % 4]); G.add(punten(P, K), wolken(W));
  } else if (d.leeg) { // een handvol eenzame stelsels, en heel ver weg de wand
    d.d.forEach(([s], i) => { if (s === 'web') return; const m = model({...L.M33, z: 5 + i * 3.7, v: .7, n: 2, p: 22 + i * 6}, 27, 14000, {fijn: 512, wolk: 50, ster: 1.4, kaal: 1}); m.position.copy(plek(d.d[i])); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), (i ? new T.Vector3(.95, .5, -.1) : new T.Vector3(.35, .75, .8)).normalize()); G.add(m); });
    for (const [x, y, z, r, k] of [[-120, 40, -190, 6, [.6, .76, 1]], [150, -60, -90, 5, [1, .84, .62]], [40, 95, 160, 6, [.65, .78, 1]], [-170, -50, 80, 5, [1, .8, .6]]]) G.add(bolletje([x, y, z], r, k, 500, .8));
    const n = 24000, P = new Float32Array(n * 3), K = new Float32Array(n * 4), kn = Array.from({length: 60}, () => new T.Vector3().randomDirection().multiplyScalar(rd(330, 520))); for (let i = 0; i < n; i++) { const a = kn[random() * 60 | 0]; let b = null, m = 1e9; for (let j = 0; j < 7; j++) { const q = kn[random() * 60 | 0], e = q.distanceTo(a); if (q !== a && e < m) { m = e; b = q; } } const u = random(), v = a.clone().lerp(b, u * u * .5 + (random() < .5 ? 0 : u * .5)); v.normalize().multiplyScalar(a.length() * (1 - u) + b.length() * u); P.set([v.x + ga() * 9, v.y + ga() * 9, v.z + ga() * 9], i * 3); const f = rd(.25, .8), w = random(); K.set([f * (w < .6 ? 1 : .7), f * .82, f * (w < .6 ? .66 : 1), rd(1.3, 3.4)], i * 4); } { const w = punten(P, K, {orde: -1}); G.add(w, nevelig(w, 9, .04)); }
  } else G.add(model(d, DR, 78000));
  for (const [x, y, z, r, k] of d.buur || []) G.add(bolletje([x, y, z], r, k, 4200, .9));
  // de dingen om te vinden: licht en kleur, geen bordjes
  const D = d.d.map(q => { const [s, , , , gr = 1] = q, p = plek(q), o = {s, p, g: null, f: rd(0, 9)}; let h = null;
    if (s === 'kraam') { const l = [], n = 260, P = new Float32Array(n * 3), K = new Float32Array(n * 4); for (let i = 0; i < 16; i++) l.push([ga() * 1.7 * gr, ga() * .8 * gr, ga() * 1.7 * gr, 1, i % 4 ? .16 : .5, i % 4 ? .4 : .75, .5, rd(1.4, 3.1) * gr, 1 + i % 4]); l.push([0, 0, 0, 1, .35, .55, .6, 5.5 * gr, 0], [0, 0, 0, .75, .88, 1, .9, 1.3 * gr, 0]); for (let i = 0; i < n; i++) { const r = 1.5 * gr * pow(random(), 1.4), v = new T.Vector3().randomDirection().multiplyScalar(r); P.set([v.x, v.y * .6, v.z], i * 3); const f = rd(.6, 1); K.set([f * .72, f * .86, f, rd(.05, .16) * gr], i * 4); } h = wolken(l, {orde: 5}); o.g = new T.Group; o.g.add(h, punten(P, K, {orde: 5, dichtbij: .5})); }
    else if (s === 'bol') { o.g = bolletje([0, 0, 0], 3.1, [1, .82, .5], 1100, 1); h = o.g.children[1]; }
    else if (s === 'gat') { o.klein = !!q[1]; h = wolken(o.klein ? [[0, 0, 0, .55, .75, 1, .9, 2.1, 5, 0], [.9, 0, 0, 1, .55, .22, .9, .9, 0]] : [[0, 0, 0, 1, .6, .24, .8, 3.2, 0], [0, 0, 0, 1, .9, .7, 1, 4.4, 5, .3]], {orde: 5}); o.g = new T.Group; o.g.add(h); if (!o.klein) for (const k of [1, -1]) { const j = []; for (let i = 0; i < 14; i++) j.push([0, k * (1 + i * .75), 0, .5, .66, 1, .34 * (1 - i / 15), .5 + i * .1, 0]); o.g.add(wolken(j, {orde: 5})); } }
    else if (s === 'sn') { h = wolken([[0, 0, 0, 1, .96, .9, 1, 9, 5, .1], [0, 0, 0, .7, .82, 1, .8, 5, 0]], {orde: 6}); o.g = new T.Group; o.g.add(h); }
    else if (s === 'puls') { h = wolken([[0, 0, 0, 1, .86, .45, 1, 5, 5, .5], [0, 0, 0, 1, .74, .3, .7, 2.6, 0]], {orde: 6}); o.g = new T.Group; o.g.add(h); }
    else if (s === 'bots') { o.g = new T.Group; if (!d.leeg && !d.twee && g !== 'M51' && g !== 'Wiel') o.g.add(bolletje([0, 0, 0], 8, [1, .84, .64], 2600, 1)); h = wolken([[0, 0, 0, 1, .7, .5, .35, 9, 0], ...Array.from({length: 9}, (_, i) => [ga() * 4, ga() * 2, ga() * 4, 1, .28, .45, .4, rd(1.5, 3), 1 + i % 4])], {orde: 5}); o.g.add(h); }
    else { h = wolken([[0, 0, 0, .8, .72, 1, .5, 60, 0], [0, 0, 0, 1, .9, .8, .8, 16, 0]], {orde: 5}); o.g = new T.Group; o.g.add(h); }
    o.h = h; o.g.position.copy(p); G.add(o.g); return o; });
  const cam = new T.PerspectiveCamera(58, 1, .05, 6000); return {sc, G, D, cam, d};
}
function plek([, r, h, y]) { return new T.Vector3(cos(h) * r * DR, y * DR, sin(h) * r * DR); }

// ---------------------------------------------------------------- de tonelen: kom je dichtbij, dan verandert de schaal
// elk toneel: {sc, cam, stap(dt, t), k: hoe ver je bent (0 tot 1), na: tellen sinds klaar}
const camera = (z, f = 52) => { const c = new T.PerspectiveCamera(f, 1, .05, 2000); c.position.set(0, 0, z); return c; };
function achtergrond(n, k, r = 400) { const P = new Float32Array(n * 3), K = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const v = new T.Vector3().randomDirection().multiplyScalar(r * rd(.6, 1)); P.set([v.x, v.y, v.z], i * 3); const f = .12 + .75 * pow(random(), 4), w = random(); K.set([f * mix(k[0], 1, w), f * mix(k[1], 1, w * .6), f * mix(k[2], 1, w * .8), rd(.8, 1.9)], i * 4); } return punten(P, K, {orde: -1}); }
const mix = (a, b, x) => a + (b - a) * x;
const inBeeld = (v, cam) => { const q = v.clone().project(cam); return [q.x * cam.aspect, q.y, q.z]; }, opVinger = (v, cam, r) => { const q = inBeeld(v, cam), a = st.vg; return q[2] < 1 && hypot(q[0] - a.x * cam.aspect, q[1] - a.y) < r; };
const NEVEL = `varying vec2 v;uniform float Z,L;uniform vec3 A,B;float rg(vec3 p){float a=.55,s=0.;for(int i=0;i<5;i++){float n=1.-abs(n3(p)*2.-1.);s+=a*n*n;p=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64)*p*2.1+3.7;a*=.5;}return s;}
void main(){vec2 p=(v*2.-1.);float r=length(p);vec2 q=vec2(fb(vec3(p*1.9,Z)),fb(vec3(p*1.9+4.,Z)))-.5,w=vec2(fb(vec3(p*4.+q*3.,Z+1.)),fb(vec3(p*4.+q*3.+8.,Z+1.)))-.5;vec2 k=p+q*.24+w*.07;float f=fb(vec3(k*2.6,Z+2.)),g=fb(vec3(k*9.,Z+5.)),h=fb(vec3(k*26.,Z+6.)),ri=rg(vec3(k*3.4,Z+9.));
if(L<.5){vec2 m=k-vec2(.03,.02);float ho=exp(-dot(m,m)*15.),wd=exp(-dot(m,m)*4.);vec3 c=A*(.05+.95*smoothstep(.34,.72,f*.72+g*.28))*(.35+wd);c=mix(c,B*(.45+.9*g),clamp(ho*1.1*smoothstep(.28,.6,g)+wd*.3*smoothstep(.5,.66,fb(vec3(k*4.,Z+20.))),0.,.8));c+=mix(vec3(1.,.5,.34),A,.35)*pow(ri,2.6)*.42*(.25+wd);c+=vec3(1.,.86,.72)*ho*ho*.2*(.5+g);
float dk=smoothstep(.44,.72,fb(vec3(k*4.6+q*.8,Z+13.))+(g-.5)*.25)*smoothstep(.0,.25,r),fd=smoothstep(.5,.85,rg(vec3(k*7.,Z+17.)))*.5;c*=(1.-.9*dk)*(1.-fd)*(.62+.85*h);c+=vec3(.5,.16,.1)*dk*(1.-dk)*2.*wd*g;c=1.-exp(-c*1.5);gl_FragColor=vec4(c*.95,1.);}
else{float hoek=L<1.5?p.y*-.62+abs(p.x)*.4:r*1.02-.12;float de=f*.8+g*.34+h*.12+hoek-(L<1.5?.7:1.05);float a=smoothstep(0.,.1,de),z=smoothstep(.0,.03,de)*smoothstep(.15,.03,de);vec3 c=vec3(.03,.012,.018)*(.6+g+h)+mix(A,vec3(1.,.6,.35),.6)*z*(.15+1.1*g*h*2.)*exp(-r*1.1)*.9;gl_FragColor=vec4(c,a);}}`;
const TOON = {
  // een wolk waarin het nog donker is. Raak je een knoop aan, dan springt daar een ster aan en blaast hij zijn omgeving schoon
  kraam(g) {
    const sc = new T.Scene, cam = camera(44), blauw = g === 'JADES' || g === 'Leegte', A = new T.Vector3(...(blauw ? [.35, .3, .85] : g === 'M104' ? [.6, .3, .2] : [.82, .16, .34])), B = new T.Vector3(...(blauw ? [.45, .75, 1] : [.12, .54, .66])), Z = L[g].z, lg = [];
    [[230, -70, 0], [120, -16, 1], [70, 14, 2]].forEach(([w, z, l], i) => { const rt = bak(NEVEL, {Z: {value: Z + i * 3}, L: {value: l}, A: {value: A}, B: {value: B}}, i ? 1024 : 1400); const q = vlak(rt.texture, w, w, {orde: i * 3}); q.position.z = z; q.rt = rt; sc.add(q); lg.push(q); });
    const n = 1500, P = new Float32Array(n * 3), K = new Float32Array(n * 4); for (let i = 0; i < n; i++) { P.set([ga() * 22, ga() * 24, rd(-60, 6)], i * 3); const f = .2 + .8 * pow(random(), 3); K.set([f * .78, f * .88, f, rd(.06, .22)], i * 4); } sc.add(punten(P, K, {orde: 4}));
    const kn = [], l = [], plekken = [[-3.4, 6.2], [2.8, 9.8], [4.6, 1.6], [-4.8, -1.6], [.3, -4.4], [4.1, -8.2], [-3.2, -9.6], [.6, 2.6], [-.9, 13]];
    for (const [x, y] of plekken) { const p = new T.Vector3(x + rd(-.6, .6), y + rd(-.7, .7), rd(-9, 2)); kn.push({p, a: 0, aan: 0}); l.push([p.x, p.y, p.z, .75, .88, 1, 0, 9, 5, 0], [p.x, p.y, p.z, .55, .75, 1, 0, 6, 0], [p.x, p.y, p.z, .8, .5, .62, 0, 1, 6, 0], [p.x, p.y, p.z, 1, .3, .12, .5, 1.1, 0]); }
    const D = kn.map(q => [q.p.x, q.p.y, q.p.z, .02, .008, .012, .85, 1.9, 1 + random() * 4 | 0]), don = wolken(D, {donker: 1, orde: 4.5}), w = wolken(l, {orde: 5}); sc.add(don, w); let sx = 0, sy = 0;
    const o = {sc, cam, k: 0, dpr: 1.6, kn, rem: () => lg.forEach(q => q.rt.dispose()), stap(dt, t) {
      const a = st.vg; sx = mix(sx, klem(sx - a.dx * 9, -7, 7), 1); sy = klem(sy - a.dy * 9, -8, 8); cam.position.x += (sx - cam.position.x) * min(1, dt * 1.6); cam.position.y += (sy - cam.position.y) * min(1, dt * 1.6); cam.position.z = max(24, cam.position.z - dt * (o.k >= 1 ? 1.2 : .55)); cam.lookAt(cam.position.x * .35, cam.position.y * .35 + 1, -20);
      kn.forEach((q, i) => { if (!q.aan && a.neer && opVinger(q.p, cam, .17)) { q.aan = 1; geluid('vind', .5, .8 + i * .07); try { navigator.vibrate?.(12); } catch {} } if (q.aan) q.a += dt; const e = q.a, f = q.aan ? min(1, e / .35) * (1 + 1.5 * exp(-e * 1.8)) : 0, v = .82 + .18 * sin(t * 2.4 + i * 2); w.zet(i * 4, q.p.x, q.p.y, q.p.z, f * .9 * v, 5.5 + 3.5 * exp(-e * 2)); w.zet(i * 4 + 1, q.p.x, q.p.y, q.p.z, f * .42, 4.5 + 3 * exp(-e)); w.zet(i * 4 + 2, q.p.x, q.p.y, q.p.z, q.aan ? .55 * exp(-e * .75) : 0, .5 + 8 * (1 - exp(-e * .55))); w.zet(i * 4 + 3, q.p.x, q.p.y, q.p.z, q.aan ? .5 * exp(-e * 4) : .45 + .4 * sin(t * 1.6 + i * 1.7), 1.25); don.zet(i, q.p.x, q.p.y, q.p.z, .85 * exp(-e * 2), 1.9 + e * 1.4); });
      const u = kn.reduce((s, q) => s + min(1, q.a / 1.5), 0) / kn.length; o.k = kn.filter(q => q.aan).length / kn.length; lg.forEach((q, i) => { q.L.value += (.5 + .62 * u - q.L.value) * min(1, dt * 2); q.rotation.z = sin(t * .03 + i) * .02; });
    }}; return o;
  },
  // een ster die op is. Met je vinger help je hem over de rand
  sn(g) {
    const sc = new T.Scene, cam = camera(30), wit = ['M31', 'M82', 'Antenne'].includes(g), ringen = g === 'LMC', Gr = new T.Group; sc.add(achtergrond(2600, L[g].oud), Gr); const R0 = wit ? 1.5 : ringen ? 4.6 : 6.8, kl = wit ? [.82, .92, 1] : ringen ? [.5, .7, 1] : [1, .36, .1];
    const zm = new T.ShaderMaterial({...OVER(), uniforms: {t: {value: 0}, k: {value: 0}, C: {value: new T.Vector3(...kl)}}, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;v*=1.7;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}', fragmentShader: RU + `varying vec2 v;uniform float t,k;uniform vec3 C;void main(){float r=length(v),on=.03*(fb(vec3(normalize(v+1e-4)*1.6,t*.25))-.5);float R=1.+on;if(r<R){float z=sqrt(max(0.,1.-r*r/(R*R)));vec3 p=vec3(v,z);float s=fb(p*2.1+vec3(0.,t*.05,t*.03)+fb(p*3.+t*.04)*1.2),h=fb(p*8.+t*.12);vec3 c=C*(.42+1.05*smoothstep(.3,.72,s))*(.32+.78*pow(z,.55));c+=mix(vec3(1.,.75,.45),vec3(.8,.9,1.),k)*(smoothstep(.55,.8,s)*.55+smoothstep(.6,.8,h)*.2)*(.4+z);c=mix(c,vec3(.93,.97,1.)*(.75+.5*z),k*k*.92);c=mix(c,max(c,mix(C,vec3(.85,.93,1.),k)*.8),smoothstep(R-.07,R,r));gl_FragColor=vec4(min(c,1.),1.);}else{float a=exp(-(r-R)*6.)*mix(1.,.45+.9*fb(vec3(normalize(v)*3.,t*.2-r)),smoothstep(0.,.2,r-R));a*=smoothstep(1.7,1.2,r);gl_FragColor=vec4(mix(C,vec3(.85,.93,1.),k),a*.8);}}`}), ster = new T.Mesh(new T.PlaneGeometry(3.4, 3.4), zm); ster.frustumCulled = false; ster.renderOrder = 3; Gr.add(ster);
    // het omhulsel: alles vliegt recht naar buiten, met draden waar het dikker is
    const n = 26000, P = new Float32Array(n * 3), K = new Float32Array(n * 4), W = []; const as = Array.from({length: 60}, () => new T.Vector3().randomDirection()); for (let i = 0; i < n; i++) { const v = new T.Vector3().randomDirection(), a = as[random() * 60 | 0]; v.lerp(a, pow(random(), .8) * .8).normalize(); const u = .5 + .5 * pow(random(), .45), r = u * (1 + .13 * sin(v.x * 7 + v.y * 5) + .08 * sin(v.z * 13)); P.set([v.x * r, v.y * r, v.z * r], i * 3); const f = rd(.35, 1), w = u + rd(-.12, .12); K.set([...(w > .9 ? [f, f * .28, f * .2] : w > .74 ? [f, f * .66, f * .3] : wit ? [f, f * .85, f * .6] : [f * .3, f * .75, f]), rd(.045, .13)], i * 4); }
    const sch = punten(P, K, {orde: 4, maat: 1, dichtbij: 2}); sch.visible = false; Gr.add(sch); sch.add(nevelig(sch, 12, .03)); for (let i = 0; i < 120; i++) { const v = as[i % 60].clone().addScaledVector(new T.Vector3().randomDirection(), .3).normalize().multiplyScalar(rd(.5, 1)), b = v.length() > .8; W.push([v.x, v.y, v.z, ...(b ? [1, .26, .16] : wit ? [1, .72, .4] : [.2, .55, .8]), .3, rd(.16, .4), 1 + i % 4]); } const wo = wolken(W, {orde: 2}); wo.visible = false; Gr.add(wo);
    const fl = wolken([[0, 0, 0, 1, .98, .94, 0, 1, 5, .2], [0, 0, 0, .8, .9, 1, 0, 1, 0], [0, 0, 0, .7, .85, 1, 0, 1, 6, 0], [0, 0, 0, .7, .88, 1, 0, 1, 0]], {orde: 6, nabij: .1}); sc.add(fl); let rg = null;
    if (ringen) { const m = 4200, p = new Float32Array(m * 3), k = new Float32Array(m * 4); for (let i = 0; i < m; i++) { const q = i % 4, a = rd(0, 6.283), r = q < 2 ? 7.4 : 11.5, y = q < 2 ? 0 : q === 2 ? 7 : -7, d = q < 2 ? .16 : .11, b = q < 2 ? .35 + .65 * pow(.5 + .5 * sin(a * 21), 3) : .28; p.set([cos(a) * r + ga() * d, y + ga() * d, sin(a) * r + ga() * d], i * 3); k.set([b, b * .55, b * .42, q < 2 ? .22 : .16], i * 4); } rg = punten(p, k, {orde: 5, licht: .12}); rg.rotation.x = .72; Gr.add(rg); }
    let k = 0, na = -1, dr = 0;
    const o = {sc, cam, k: 0, dpr: 1.7, stap(dt, t) {
      const a = st.vg; zm.uniforms.t.value = t; const smal = min(1, cam.aspect * 1.5); if (na < 0) {
        const op = a.neer && opVinger(new T.Vector3, cam, .55); k = klem(k + (op ? dt / 6.5 : -dt / 16), 0, 1); const e = k * k * (3 - 2 * k), kl_ = 1 + .025 * sin(t * (1.6 + k * 9)) * (1 + k) - e * .82; ster.scale.setScalar(R0 * smal * kl_); zm.uniforms.k.value = e; cam.position.x = k * k * .18 * sin(t * 47); cam.position.y = k * k * .16 * sin(t * 53); fl.zet(1, 0, 0, 0, e * .8, 9 * smal); if (k > .98) { na = 0; geluid('dreun', .9, .7); try { navigator.vibrate?.([30, 40, 120]); } catch {} sch.visible = wo.visible = true; ster.visible = false; st.flits = 1; } o.k = k * .3;
      } else { na += dt; const s = 13.5 * (1 - exp(-na * .3)) * (.8 + .2 * smal) + .4; sch.scale.setScalar(s); sch.material.uniforms.L.value = 1 + 1.3 * exp(-na * .5); sch.children[0].material.uniforms.L.value = .03 + .03 * exp(-na * .5); wo.material.uniforms.groei.value = s; wo.L.value = min(1, na) * (.55 + .8 * exp(-na * .35)); fl.zet(0, 0, 0, 0, 1.3 * exp(-na * .42), 26 * exp(-na * .1)); fl.zet(1, 0, 0, 0, exp(-na * .55), 24); fl.zet(2, 0, 0, 0, exp(-na * .7), 2 + na * 13); fl.zet(3, 0, 0, 0, wit ? 0 : .75 * min(1, na / 5) * (.75 + .25 * sin(t * 9)), .7); dr += a.dx * 1.6; Gr.rotation.y = dr + na * .045; Gr.rotation.x = klem(Gr.rotation.x - a.dy, -1.2, 1.2); if (rg) rg.material.uniforms.L.value = .12 + 1.5 * vloei(3, 7, na); o.k = min(1, .3 + na / 9 * .7); cam.position.set(0, 0, 30 + 6 * vloei(0, 9, na)); }
    }}; return o;
  },
  // licht volgt hier geen rechte lijn. Je ziet de achterkant van de schijf boven en onder het gat
  gat(g) {
    const klein = L[g].d.find(q => q[0] === 'gat')[1] > 0, sc = new T.Scene, cam = camera(1), m = new T.ShaderMaterial({depthTest: false, depthWrite: false, uniforms: {t: {value: 0}, a: {value: 1}, V: {value: 0}, C: {value: new T.Vector3}, F: {value: new T.Matrix3}, S: {value: klein ? 1 : 0}, f: {value: 1}}, vertexShader: VV, fragmentShader: RU + `varying vec2 v;uniform float t,a,V,S,f;uniform vec3 C;uniform mat3 F;
vec3 lucht(vec3 d){vec3 c=vec3(0.);for(int i=0;i<2;i++){float s=i<1?38.:75.;vec3 p=d*s,q=floor(p);float h=h3(q);if(h>.86){vec3 o=fract(p)-.5-(vec3(h3(q+3.),h3(q+7.),h3(q+11.))-.5)*.6;float b=exp(-dot(o,o)*(i<1?70.:40.));c+=b*mix(vec3(1.,.72,.42),vec3(.75,.86,1.),h3(q+5.))*(h-.86)*(i<1?9.:4.);}}
c+=vec3(.16,.085,.05)*(1.-S)*(.35+fb(d*2.6)*.9)*exp(-abs(d.y)*2.2);c+=vec3(.05,.03,.08)*fb(d*3.+4.)*S;
if(S>.5){float q=acos(clamp(dot(d,normalize(vec3(-.8,.12,-.62))),-1.,1.));c+=q<.17?mix(vec3(.62,.8,1.),vec3(1.),1.-q/.17)*(.75+.35*fb(d*26.+t*.05)):vec3(.35,.6,1.)*exp(-(q-.17)*11.)*.9;}return c;}
vec4 schijf(vec3 p,vec3 d){float r=length(p.xz);float bu=6.6+1.6*V;if(r<2.15||r>bu)return vec4(0.);float h=atan(p.z,p.x)+t*2.6/pow(r,1.5),n=fb(vec3(cos(h)*2.2,sin(h)*2.2,r*2.6))*.6+fb(vec3(cos(h)*5.,sin(h)*5.,r*7.))*.55;float e=smoothstep(2.15,2.7,r)*smoothstep(bu,bu*.45,r);float x=pow(2.6/r,1.35);vec3 c=mix(vec3(1.,.3,.07),mix(vec3(1.,.72,.38),vec3(.82,.92,1.),V*.75),smoothstep(.25,1.05,x));vec3 om=normalize(vec3(-p.z,0.,p.x));float D=pow(1.+.52*dot(om,-d)*-1./sqrt(r*.5),3.);float i=e*smoothstep(.22,.95,n)*x*(.7+2.2*V)*D;return vec4(c*i*1.6,clamp(e*smoothstep(.15,.6,n)*1.2,0.,.96));}
void main(){vec2 q=(v*2.-1.)*vec2(a,1.)*f;vec3 d=normalize(F*vec3(q,-1.)),p=C;vec3 c=vec3(0.);float tr=1.;vec3 hv=cross(p,d);float h2=dot(hv,hv);bool in_=false;
for(int i=0;i<72;i++){float r2=dot(p,p),r=sqrt(r2),s=clamp(r*.13,.05,1.3);if(r>17.&&dot(p,d)>0.)break;d+=-1.5*h2*p/(r2*r2*r)*s;vec3 o=p+d*s;if(o.y*p.y<0.){vec3 x=mix(p,o,p.y/(p.y-o.y));vec4 k=schijf(x,normalize(d));c+=k.rgb*tr;tr*=1.-k.a;}p=o;if(dot(p,p)<1.02){in_=true;break;}if(tr<.03)break;}
if(!in_)c+=lucht(normalize(d))*tr;c+=vec3(1.,.55,.25)*V*.02;c=1.-exp(-c*1.5);gl_FragColor=vec4(c,1.);}`}), q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; sc.add(q);
    let az = .6, el = .16, V = 0, tel = 0; const o = {sc, cam, k: 0, dpr: 1.05, stap(dt, t) {
      const a = st.vg, veeg = a.neer ? hypot(a.dx * cam.aspect, a.dy) : 0; tel = min(1, tel + min(veeg, .2) * .115); V += (tel - V) * min(1, dt * 1.4); az -= a.dx * .5 - dt * .025; el = klem(el + a.dy * .35, .04, .62); const D = (cam.aspect < 1 ? 17.5 : 11.5) - 2 * V, U = m.uniforms; const c = new T.Vector3(sin(az) * cos(el), sin(el), cos(az) * cos(el)).multiplyScalar(D), M = new T.Matrix4().lookAt(c, new T.Vector3, new T.Vector3(sin(.22), cos(.22), 0)); U.C.value.copy(c); U.F.value.setFromMatrix4(M); U.a.value = cam.aspect; U.t.value = t + 20; U.V.value = V; U.f.value = .56; o.k = tel;
    }}; return o;
  },
  // duizenden sterren die onder je vinger aangaan
  bol(g) { return veeg(g, false); }, web(g) { return veeg(g, true); },
  // sterren die ademen. Hoe trager, hoe feller. Raak er een aan en zijn licht loopt als een kring door het stof
  puls(g) {
    const sc = new T.Scene, cam = camera(34), l = [], S = [[-3.6, 8.6, 0, 3.1], [3.8, 4.4, -4, 4.6], [-2.6, -.6, 3, 7.2], [3.5, -5.4, 0, 5.6], [-3.4, -10, -3, 3.8]].map(([x, y, z, p]) => ({p: new T.Vector3(x, y, z), T: p, aan: 0, a: 0})); sc.add(achtergrond(5200, [1, .85, .65], 260)); const W = []; for (let i = 0; i < 46; i++) W.push([ga() * 11, ga() * 13, rd(-26, -6), ...(i % 3 ? [.5, .28, .18] : [.2, .3, .55]), .3, rd(5, 12), 1 + i % 4]); const wo = wolken(W, {orde: 1}); sc.add(wo);
    for (const q of S) { l.push([...q.p.toArray(), 1, .85, .5, 0, 5, 5, .52], [...q.p.toArray(), 1, .72, .34, 0, 3, 0]); for (let i = 0; i < 3; i++) l.push([...q.p.toArray(), 1, .8, .5, 0, 1, 6, 0]); } const w = wolken(l, {orde: 4}); sc.add(w); let dx = 0, dy = 0;
    const o = {sc, cam, k: 0, S, dpr: 1.8, stap(dt, t) {
      const a = st.vg; dx = klem(dx - a.dx * 5, -5, 5); dy = klem(dy - a.dy * 5, -5, 5); cam.position.x += (dx - cam.position.x) * min(1, dt * 1.5); cam.position.y += (dy - cam.position.y) * min(1, dt * 1.5); cam.position.z = 34 - min(6, t * .16); cam.lookAt(0, 0, -4); let li = 0;
      S.forEach((q, i) => { if (!q.aan && a.neer && opVinger(q.p, cam, .2)) { q.aan = 1; q.f = 0; geluid('ster', .5, 1.35 - q.T * .1); } q.a = min(1, q.a + (q.aan ? dt * 1.2 : 0)); const f = ((t + i * 1.7) / q.T) % 1, h = f < .22 ? vloei(0, .22, f) : 1 - vloei(.22, 1, f), gr = .55 + q.T * .11, b = (.24 + .42 * h) * (1 + q.a * .75) * gr; li += b * q.a; w.zet(i * 5, q.p.x, q.p.y, q.p.z, b, (3.6 + 3.4 * h) * gr * (1 + q.a * .45)); w.zet(i * 5 + 1, q.p.x, q.p.y, q.p.z, b * .8, (2 + 1.8 * h) * gr * (1 + q.a * .5)); for (let j = 0; j < 3; j++) { const e = (((t + i * 1.7) / q.T + 3 - j - .22) % 3) / 3; w.zet(i * 5 + 2 + j, q.p.x, q.p.y, q.p.z, q.a * .4 * gr * pow(1 - e, 1.8), .4 + e * 11 * gr); } }); wo.L.value = .5 + li * .35; o.k = S.reduce((s, q) => s + q.a, 0) / 5;
    }}; return o;
  },
  // zwaartekracht in het klein: vierduizend sterren om het grote stelsel, en jij trekt het kleine erlangs
  bots(g) {
    const door = g === 'Wiel', sc = new T.Scene, cam = camera(40, 50), n1 = door ? 9500 : 8500, n = n1 + (door ? 900 : 2300), P = new Float32Array(n * 3), K = new Float32Array(n * 4), Q = new Float32Array(n * 3), v0 = new Float32Array(n), k0 = new Float32Array(n * 3), aan = new Float32Array(n), G1 = 60, m2 = door ? .85 : .5, B = new T.Vector3(door ? 0 : 5.5, door ? 13.5 : 13, 0), doel = B.clone(), kant = new T.Quaternion().setFromEuler(new T.Euler(door ? .62 : .95, 0, door ? 0 : .35)), vb = new T.Vector3; sc.add(verte(420)); let los = 0, dicht = 0;
    const v = new T.Vector3, w = new T.Vector3; for (let i = 0; i < n; i++) { const b = i >= n1, r = b ? .5 + 2.6 * sqrt(random()) : 1 + 9.5 * pow(random(), .62), a = random() * 6.283 + (b ? 0 : log(r) * 2.6 * 0), arm = !b && random() < .62 ? (floor(random() * 2) * PI + log(r) * 2.1 + ga() * .28) : a, M = G1 * (b ? m2 : 1), s = sqrt(M * r * r / pow(r * r + .8, 1.5)); v.set(cos(arm) * r, ga() * .12, sin(arm) * r).applyQuaternion(kant); w.set(-sin(arm) * s, 0, cos(arm) * s).applyQuaternion(kant); if (b) v.add(B); P.set(v.toArray(), i * 3); Q.set(w.toArray(), i * 3); v0[i] = s; const f = rd(.35, .8), j = r > 3 && random() < .5; const k = b ? [f, f * .82, f * .56] : j ? [f * .5, f * .7, f] : [f, f * .85, f * .64]; k0.set(k, i * 3); K.set([...k, rd(.08, .19)], i * 4); }
    const ps = punten(P, K, {orde: 3, maat: 1.15}), gas = nevelig(ps, 11, .04), gl = wolken([[0, 0, 0, 1, .84, .6, .9, 3.4, 0], [0, 0, 0, .5, .66, 1, .22, 11, 0], [B.x, B.y, B.z, 1, .8, .52, .8, 2, 0], [B.x, B.y, B.z, 1, .8, .55, .2, 5, 0]], {orde: 2}); sc.add(gl, gas, ps); const aP = ps.geometry.attributes.position, aK = ps.geometry.attributes.kl, as = new T.Vector3(0, 1, 0).applyQuaternion(kant); let acc = 0, over = 0, geraakt = 0, gek = 0, stil = 0;
    const zet = dt => { vb.copy(doel).sub(B).multiplyScalar(min(1, dt * 3.2)); const mv = 13 * dt; if (vb.length() > mv) vb.setLength(mv); B.add(vb); const bx = B.x, by = B.y, bz = B.z; for (let i = 0, j = 0; i < n; i++, j += 3) { const x = P[j], y = P[j + 1], z = P[j + 2], a = x * x + y * y + z * z + .8, f = -G1 / (a * sqrt(a)), X = x - bx, Y = y - by, Z = z - bz, b = X * X + Y * Y + Z * Z + .8, h = -G1 * m2 / (b * sqrt(b)); Q[j] += (x * f + X * h) * dt; Q[j + 1] += (y * f + Y * h) * dt; Q[j + 2] += (z * f + Z * h) * dt; P[j] += Q[j] * dt; P[j + 1] += Q[j + 1] * dt; P[j + 2] += Q[j + 2] * dt; } };
    const o = {sc, cam, k: 0, dpr: 1.8, B, stap(dt, t) {
      const a = st.vg, sch = tan29(cam) * cam.position.z; if (a.neer && o.k < 1) { geraakt = 1; stil = 0; if (door) doel.copy(as).multiplyScalar(klem(a.y * sch * 1.3, -16, 16)); else doel.set(a.x * cam.aspect * sch, a.y * sch, 1.5); } else { stil += dt; if (stil > (geraakt ? 7 : 9) && o.k < 1) { const h = t * .32; if (door) doel.copy(as).multiplyScalar(cos(h) * 14); else doel.set(cos(h) * 7.5, sin(h) * 9, 1.5); } }
      acc = min(.05, acc + dt); while (acc >= .0125) { zet(.0125); acc -= .0125; } aP.needsUpdate = true;
      let m = 0; for (let i = over; i < n; i += 4) { const j = i * 3; if (i < n1) { const s = hypot(Q[j], Q[j + 1], Q[j + 2]), e = abs(s - v0[i]) / v0[i]; if (e > .3) aan[i] = min(1, aan[i] + .06); else aan[i] *= .997; } const e = aan[i], h = i % 9 === 0; m += e; K[i * 4] = mix(k0[j], h ? 1 : .55, e * .75); K[i * 4 + 1] = mix(k0[j + 1], h ? .35 : .78, e * .75); K[i * 4 + 2] = mix(k0[j + 2], h ? .55 : 1, e * .85); } over = (over + 1) % 4; aK.needsUpdate = true; gek = mix(gek, m / (n1 / 4), .08); los = max(los, gek); o.k = klem(los / (door ? .42 : .4), 0, 1);
      for (const [i, x, y, z] of [[0, 0, 0, 0], [1, 0, 0, 0], [2, B.x, B.y, B.z], [3, B.x, B.y, B.z]]) gl.zet(i, x, y, z); cam.position.set(sin(t * .02) * 3, 0, (cam.aspect < 1 ? 44 : 34)); cam.lookAt(0, 0, 0);
    }}; return o;
  },
};
// dezelfde punten nog eens, groot en heel zacht: dan wordt het gas
function nevelig(ps, maat, licht) { const m = ps.material.clone(); m.uniforms.u = st.u; m.uniforms.S.value = maat; m.uniforms.L.value = licht; m.fragmentShader = 'precision mediump float;varying vec3 c;varying float w;void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p)*4.;gl_FragColor=vec4(c*exp(-r*3.2)*max(0.,1.-r),1.);}'; m.vertexShader = m.vertexShader.replace('46.*u.z', '74.*u.z').replace('t=.82+.18*sin(u.x*(1.+h*3.)+h*40.)', 't=1.'); const q = new T.Points(ps.geometry, m); q.frustumCulled = false; q.renderOrder = 2; return q; }
const tan29 = c => Math.tan(c.fov * PI / 360);
function veeg(g, web) {
  const sc = new T.Scene, cam = camera(web ? 40 : 34, 50), n = web ? 9000 : 11000, P = new Float32Array(n * 3), K = new Float32Array(n * 4), k0 = new Float32Array(n * 3), a_ = new Float32Array(n), Gr = new T.Group; sc.add(web ? verte(300) : achtergrond(1600, [1, .8, .55]), Gr); let kn = null; if (web) kn = Array.from({length: 40}, () => { const v = new T.Vector3().randomDirection(); return v.multiplyScalar(rd(9, 15)); });
  for (let i = 0; i < n; i++) { const v = new T.Vector3; let k; if (web) { const a = kn[random() * 40 | 0]; let b = null, m = 1e9; for (let j = 0; j < 9; j++) { const q = kn[random() * 40 | 0], e = q.distanceTo(a); if (q !== a && e < m) { m = e; b = q; } } const u = random() < .18 ? pow(random(), 2) * .3 : random(); v.copy(a).lerp(b, u); v.x += ga() * .28; v.y += ga() * .28; v.z += ga() * .28; k = random() < .5 ? [1, .8, .58] : [.62, .75, 1]; } else { const r = min(17, 2.1 * pow(random(), .62) / pow(1.03 - random(), .62)); v.randomDirection().multiplyScalar(r); const w = random(); k = w < .1 ? [1, .5, .22] : w < .6 ? [1, .8, .5] : w < .94 ? [1, .93, .8] : [.55, .75, 1]; } const f = rd(.5, 1); P.set([v.x, v.y, v.z], i * 3); k0.set(k.map(x => x * f), i * 3); K.set([0, 0, 0, web ? rd(.09, .22) : rd(.07, .17) + (random() < .03 ? .22 : 0)], i * 4); }
  const ps = punten(P, K, {orde: 3, dichtbij: 3}), gl = wolken([[0, 0, 0, ...(web ? [.4, .42, 1] : [1, .74, .42]), web ? .16 : .7, web ? 16 : 7, 0], [0, 0, 0, 1, .92, .78, web ? 0 : .7, 2.4, 0]], {orde: 1, licht: 0}); Gr.add(ps, gl); if (web) Gr.add(nevelig(ps, 9, .034)); const ak = ps.geometry.attributes.kl; for (let i = 0; i < n; i++) a_[i] = 0; let dr = 0, dk = .25; const M = new T.Matrix4, v = new T.Vector3; let gem = 0, klank = 0;
  const o = {sc, cam, k: 0, dpr: 1.8, stap(dt, t) {
    const a = st.vg; dr += dt * (o.k >= 1 ? .1 : .055); Gr.rotation.set(dk, dr, 0); Gr.updateMatrixWorld(); cam.position.z = (cam.aspect < 1 ? 38 : 30) - (o.k >= 1 ? 9 * vloei(0, 8, o.na || 0) : 0); cam.updateMatrixWorld(); M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(Gr.matrixWorld); const e = M.elements, as = cam.aspect, x0 = a.x * as, y0 = a.y; let s = 0, nw = 0; const vol = o.k >= 1;
    for (let i = 0, j = 0; i < n; i++, j += 3) { let q = a_[i]; if (q < 1 && (a.neer || vol)) { if (vol) q = min(1, q + dt * .8); else { const x = P[j], y = P[j + 1], z = P[j + 2], w = e[3] * x + e[7] * y + e[11] * z + e[15], X = (e[0] * x + e[4] * y + e[8] * z + e[12]) / w * as - x0, Y = (e[1] * x + e[5] * y + e[9] * z + e[13]) / w - y0, d = X * X + Y * Y; if (d < .032) { q = min(1, q + dt * 5 * (1 - d / .034)); nw++; } } a_[i] = q; } s += q; const f = .13 + 1.0 * q + (q > 0 && q < 1 ? .7 * q * (1 - q) * 4 : 0); K[i * 4] = k0[j] * f; K[i * 4 + 1] = k0[j + 1] * f; K[i * 4 + 2] = k0[j + 2] * f; } ak.needsUpdate = true; gem = s / n; if (nw > 40 && t - klank > .55) { klank = t; geluid('ster', .22, rd(.9, 1.5)); } gl.L.value = .12 + gem * .9; if (o.k < 1) o.k = klem(gem / .72, 0, 1);
  }}; return o;
}
const geluid = (i, v = 1, r = 1) => { try { Klank.speel(i, {v, r}); } catch {} };

// ---------------------------------------------------------------- openen, vliegen, sluiten
async function open(o, app, opt, deel) {
  App = app; T = deel.T; ren = deel.ren; stijl(); const ik = ++nr, g = id(o), e = $('reis'); e.classList.add('instelsel'); $('stl')?.remove(); const u = document.createElement('div'); u.id = 'stl'; u.innerHTML = `<div id="stnaam" class="weg_"><b>${t_('stN_' + g)}</b><span>${t_('stA_' + g)}</span></div><div id="stonder"><p id="stzin" class="weg_" aria-live="polite"></p><span id="sttip" class="weg_"></span><div id="strij" class="weg_"></div></div>`; e.append(u); $('rcv').setAttribute('aria-label', t_('stLand'));
  st = {g, o, opt, ren, u: {value: new T.Vector4(0, 700, 1, 0)}, vg: {x: 0, y: 0, dx: 0, dy: 0, neer: false}, rts: [], fase: 'weg', ft: 0, t0: performance.now(), t: 0, flits: 0, sluier: 0, dpr: min(devicePixelRatio || 1, 2), traag: 0, d: L[g], q: new T.Quaternion, ks: 0, stuur: [0, 0], beelden: 0, vondsten: 0};
  st.vlek = bak(VLEK, {}, 1024, 512); st.rts.push(st.vlek); await Laden.stap(.55); if (ik !== nr || !st) return;
  st.w = wereld(g); await Laden.stap(.8); if (ik !== nr || !st) return;
  // de Melkweg, met de zon op zijn echte plek: ruim halverwege het hart
  const mw = new T.Scene, m = model(MELK, DR, 26000, {ster: 1.35, wolk: 130, kaal: 1}); st.zon = new T.Vector3(cos(.95) * 52, .15, sin(.95) * 52); const zg = wolken([[0, 0, 0, 1, .93, .74, 1, .34, 5, .3], [0, 0, 0, 1, .82, .5, .9, .16, 0]], {orde: 7, nabij: .01}); zg.position.copy(st.zon); mw.add(verte(), m, zg); 
  const nb = 500, np = new Float32Array(nb * 3), nk = new Float32Array(nb * 4); for (let i = 0; i < nb; i++) { const v = new T.Vector3().randomDirection().multiplyScalar(.12 + 2.6 * pow(random(), .8)); np.set([st.zon.x + v.x, st.zon.y + v.y * .7, st.zon.z + v.z], i * 3); const f = rd(.4, 1); nk.set(random() < .5 ? [f * .75, f * .86, f, rd(.004, .013)] : [f, f * .84, f * .6, rd(.004, .012)], i * 4); } mw.add(punten(np, nk, {dichtbij: .05, orde: 6}));
  st.mw = {sc: mw, cam: new T.PerspectiveCamera(58, 1, .004, 6000), zg}; st.sl = sluier();
  maat(); try { mw.children.length && ren.compile(mw, st.mw.cam); ren.compile(st.w.sc, st.w.cam); } catch {} rijtje();
  await Laden.klaar(ik_(deel)); if (ik !== nr || !st) return; st.t0 = performance.now(); if (matchMedia('(prefers-reduced-motion:reduce)').matches) sla(); else tip('stTik'); try { Geluid.start('ster'); } catch {} raf = requestAnimationFrame(lus);
}
const ik_ = d => d.ik;
function sluier() { const m = new T.ShaderMaterial({...OVER(), uniforms: {k: {value: new T.Vector4(0, 0, 0, 0)}}, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'precision mediump float;uniform vec4 k;void main(){gl_FragColor=k;}'}), q = new T.Mesh(new T.PlaneGeometry(2, 2), m), s = new T.Scene; q.frustumCulled = false; s.add(q); s.k = m.uniforms.k.value; return s; }
function maat() { const c = $('rcv'), w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight, d = min(st.dpr, st.to?.dpr || 9); if (st.maat !== w + 'x' + h + d) { st.maat = w + 'x' + h + d; ren.setPixelRatio(d); ren.setSize(w, h, false); } for (const k of [st.w?.cam, st.mw?.cam, st.to?.cam]) if (k && k.aspect !== w / h) { k.aspect = w / h; k.updateProjectionMatrix(); } st.B = w; st.H = h; st.pr = d; }
const tip = k => { const e = $('sttip'); if (!e) return; if (k) e.textContent = t_(k); e.classList.toggle('weg_', !k); };
const zin = (k, extra) => { const e = $('stzin'); if (!e) return; if (k) e.innerHTML = t_(k) + (extra ? `<em>${extra}</em>` : ''); e.classList.toggle('weg_', !k); };
function rijtje() { const e = $('strij'); e.innerHTML = st.d.d.map(q => { const h = heeft(st.g, q[0]); return h ? `<button data-s="${q[0]}" aria-label="${t_('st_' + q[0])}">${beeld(st.g, q[0])}</button>` : `<button disabled aria-label="${t_('stLeeg')}">${beeld(st.g, q[0])}</button>`; }).join(''); e.onclick = x => { const s = x.target.closest('button')?.dataset.s; if (s && st?.fase === 'vlieg') duik(st.w.D.find(d => d.s === s)); }; }
// de reis overslaan
function sla() { if (st.fase === 'weg') { st.fase = 'komt'; st.ft = matchMedia('(prefers-reduced-motion:reduce)').matches ? 9 : 3; opruimMelk(); tip(); } else if (st.fase === 'komt') st.ft = 9; }
function opruimMelk() { if (st.mw) { const o = st.mw; st.mw = null; weg(o.sc); } }
const WEG = 9.6, KOM = 5;
function stapWeg(dt) {
  const s = st, m = s.mw, t = s.ft, c = m.cam, Z = s.zon; const u = klem(t / 7, 0, 1), e = pow(u, .82), D = .045 * exp(log(265 / .045) * (e * e * (3 - 2 * e) * .55 + e * .45)), k = vloei(.35, .95, u);
  const van = new T.Vector3(.75, .22 + 1.2 * k, .62).normalize(), kijk = Z.clone().multiplyScalar(1 - vloei(.62, 1, u)); c.position.copy(kijk).addScaledVector(van, D); c.up.set(sin(.55 * k), cos(.55 * k), 0); c.lookAt(kijk);
  if (t > 7) { const w = t - 7; c.position.addScaledVector(van, w * w * 9); const h = vloei(.9, 2.6, w) * PI * .96; c.rotateY(h); } m.zg.scale.setScalar(max(1, D * .11)); m.zg.material.uniforms.L.value = 1 - vloei(.75, 1, u) * .35;
  if (t > 7.4) { m.doel ??= (() => { const q = wolken([[0, 0, 0, .8, .85, 1, .5, 46, 0], [0, 0, 0, 1, .9, .75, .9, 13, 0]], {orde: 7}); m.sc.add(q); return q; })(); const v = new T.Vector3(0, 0, -1500).applyQuaternion(c.quaternion).add(c.position); m.doel.position.copy(v); m.doel.L.value = vloei(7.8, 9, t); }
  if (t > WEG) { s.fase = 'komt'; s.ft = 0; opruimMelk(); }
}
function aankomst() { const s = st, [h, r, f] = s.d.kijk, a = s.w.cam.aspect, D = (a < 1 ? 236 : s.d.leeg ? 170 : 142) * f, e = h * PI / 180, az = .9; return {p: new T.Vector3(cos(e) * sin(az), sin(e), cos(e) * cos(az)).multiplyScalar(D), rol: a < 1 ? r * PI / 180 : r * .28 * PI / 180}; }
function kijkNaar(q, p, naar, rol) { const M = new T.Matrix4().lookAt(p, naar, new T.Vector3(0, 1, 0)); q.setFromRotationMatrix(M).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), rol)); }
function stapKomt() {
  const s = st, u = klem(s.ft / KOM, 0, 1), a = s.aan ??= aankomst(), e = 1 - pow(1 - u, 3.2), c = s.w.cam, D = a.p.length(), ver = D * exp(log(26) * pow(1 - e, 1.35)); c.position.copy(a.p).setLength(ver).applyAxisAngle(new T.Vector3(0, 1, 0), (1 - e) * -.5); kijkNaar(c.quaternion, c.position, new T.Vector3, a.rol * (.6 + .4 * e));
  if (s.ft > 2.4) $('stnaam')?.classList.remove('weg_'); if (u >= 1) { s.fase = 'vlieg'; s.ft = 0; s.sluier = 0; s.rol = a.rol; s.v = 2; try { Avond.zie('w:' + s.o.id); Avond.aangekomen(s.o, s.opt || {}); } catch {} $('strij').classList.remove('weg_'); tip('stStuur'); }
}
const _v = {};
function stapVlieg(dt) {
  const s = st, c = s.w.cam, a = s.vg, p = c.position, R = s.d.leeg ? 210 : DR; const V = _v.a ??= new T.Vector3, W = _v.b ??= new T.Vector3, Q = _v.q ??= new T.Quaternion, X = _v.x ??= new T.Vector3(1, 0, 0), Y = _v.y ??= new T.Vector3(0, 1, 0), Zz = _v.z ??= new T.Vector3(0, 0, 1);
  // hoe verder je vinger van waar hij neerkwam, hoe harder je draait
  let gx = 0, gy = 0; if (a.neer && a.sleep) { gx = klem((a.px - a.sx) / 120, -1, 1); gy = klem((a.py - a.sy) / 120, -1, 1); s.los = 0; s.gestuurd = 1; } else s.los = (s.los || 0) + dt; const w = min(1, dt * 2.1); s.stuur[0] += (gx - s.stuur[0]) * w; s.stuur[1] += (gy - s.stuur[1]) * w;
  c.quaternion.multiply(Q.setFromAxisAngle(Y, -s.stuur[0] * .62 * dt)).multiply(Q.setFromAxisAngle(X, -s.stuur[1] * .55 * dt));
  // zacht meetrekken: naar iets bijzonders vlak voor je, en terug naar het stelsel als je te ver gaat
  V.set(0, 0, -1).applyQuaternion(c.quaternion); let naar = null, sterk = 0; const buiten = p.length();
  let bij = null, bd = 1e9; for (const q of s.w.D) { const d = q.g.getWorldPosition(W).distanceTo(p); q.af = d; const h = W.sub(p).normalize().angleTo(V); if (d < bd && (h < 1.2 || d < 9)) { bd = d; bij = q; } if (!heeft(s.g, q.s) && d < 60 && h < .42 && sterk < .3) { naar = q.g.getWorldPosition(new T.Vector3); sterk = .3 * (1 - d / 75); } }
  if (s.naar) { naar = s.naar.g.getWorldPosition(new T.Vector3); sterk = 1.5; if (a.sleep) s.naar = null; }
  else if (buiten > R * 2.7) { naar = new T.Vector3; sterk = .7; } else if (!naar && s.los > 2.2) { // laat je los, dan glijdt hij rustig verder langs het mooiste
    const q = s.w.D.filter(q => !heeft(s.g, q.s)).sort((x, y) => x.af - y.af)[0]; naar = q ? q.g.getWorldPosition(new T.Vector3) : new T.Vector3(cos(s.t * .03) * 40, 6, sin(s.t * .03) * 40); sterk = .16; }
  if (naar) { W.copy(naar).sub(p).normalize(); const h = W.angleTo(V); if (h > .003) { W.crossVectors(V, W).normalize(); c.quaternion.premultiply(Q.setFromAxisAngle(W, min(h, sterk * dt * min(1, h * 3)))); } }
  // de horizon komt vanzelf recht zodra je in de schijf bent, met een lichte helling in de bocht
  const nabij = vloei(R * 1.5, R * .5, buiten); V.set(0, 0, -1).applyQuaternion(c.quaternion); W.copy(Y).addScaledVector(V, -Y.dot(V)); const pl = W.length(); if (pl > .15) { W.normalize(); const op = new T.Vector3(0, 1, 0).applyQuaternion(c.quaternion); let r = Math.atan2(new T.Vector3().crossVectors(op, W).dot(V), op.dot(W)); r = -r - s.stuur[0] * .35; c.quaternion.multiply(Q.setFromAxisAngle(Zz, r * min(1, dt * (.08 + .75 * nabij)) * pl)); } c.quaternion.normalize();
  const hoog = max(0, abs(p.y) - 5) + max(0, hypot(p.x, p.z) - R * .9), vd = klem((s.d.leeg ? 9 : 3.6) + hoog * .1 + (s.naar ? s.naar.af * .28 : 0), 3, 34) * (bd < 26 && !s.naar ? .55 + .45 * bd / 26 : 1); s.v = (s.v || 0) + (vd - (s.v || 0)) * min(1, dt * .9); V.set(0, 0, -1).applyQuaternion(c.quaternion); p.addScaledVector(V, s.v * dt);
  s.dd = max(0, (s.dd || 0) - dt); if (s.naar) { bij = s.naar; bd = bij.af; } else if (bij && heeft(s.g, bij.s)) bij = null; // wat je al kent, trekt je niet vanzelf weer naar binnen: daar tik je op
  if (bij && bd < (bij.s === 'web' ? 60 : bij.s === 'bots' ? 15 : 8.5) && !s.dd) duik(bij);
  if (s.ft > 5) $('stnaam')?.classList.add('weg_'); if (s.gestuurd && !s.tip2 && s.ft > 3) { s.tip2 = s.ft; tip('stZoek'); } if (s.tip2 && s.ft - s.tip2 > 5 || s.ft > 14 && !s.tip2) tip();
}
// de bakens ademen, elk op hun eigen manier
function bakens(t) { const s = st, meer = s.fase === 'vlieg' && s.ft > 40 && !s.vondsten ? 1.6 : 1; for (const q of s.w.D) { const L = q.h.L, h = heeft(s.g, q.s) ? .7 : 1; if (q.s === 'sn') { const f = ((t + q.f) % 7) / 7; L.value = h * meer * (f < .05 ? f * 20 : exp(-(f - .05) * 4) + .1) * 1.1; } else if (q.s === 'puls') { const f = ((t + q.f) % 4.4) / 4.4; L.value = h * meer * (.25 + .85 * (f < .25 ? vloei(0, .25, f) : 1 - vloei(.25, 1, f))); } else L.value = h * meer * (.82 + .2 * sin(t * 1.3 + q.f)); } }
function duik(q) { const s = st; if (!q || s.fase !== 'vlieg') return; s.fase = 'duik'; s.ft = 0; s.ding = q; s.naar = null; tip(); zin(); $('strij').classList.add('weg_'); $('stnaam').classList.add('weg_'); s.van = s.w.cam.position.clone(); s.vq = s.w.cam.quaternion.clone(); s.duikaf = max(1, q.g.getWorldPosition(new T.Vector3).distanceTo(s.van)); geluid('sein', .5); }
const KLEUR = {kraam: [.5, .08, .2], sn: [.9, .92, 1], gat: [0, 0, 0], bol: [.35, .24, .1], bots: [.12, .08, .16], puls: [.4, .28, .1], web: [.1, .08, .2]};
function stapDuik(dt) {
  const s = st, u = klem(s.ft / (s.duikaf > 30 ? 2.6 : 1.7), 0, 1), e = u * u * (3 - 2 * u), c = s.w.cam, p = s.ding.g.getWorldPosition(new T.Vector3), M = new T.Matrix4().lookAt(s.van, p, new T.Vector3(0, 1, 0).applyQuaternion(s.vq)); c.position.copy(s.van).lerp(p, e * .985); c.quaternion.copy(s.vq).slerp(new T.Quaternion().setFromRotationMatrix(M), min(1, u * 1.8)); s.sluier = vloei(.6, 1, u);
  if (u >= 1) { s.to = TOON[s.ding.s](s.g); s.to.t = 0; s.to.na = -1; s.fase = 'toon'; s.ft = 0; c.fov = 58; maat(); tip(s.ding.s === 'bots' && s.g === 'Wiel' ? 'stD_door' : 'stD_' + s.ding.s); }
}
function stapToon(dt) {
  const s = st, o = s.to; o.t += dt; s.sluier = max(s.uit ? 0 : 1 - s.ft / 1.1, 0); o.cam.updateMatrixWorld(); if (o.na >= 0) o.na += dt; o.stap(dt, o.t); if (o.k > .12 && o.na < 0) tip();
  if (o.k >= 1 && o.na < 0) { o.na = 0; vondst(); } if (o.na > 1.2 && !s.gezegd) { s.gezegd = 1; zin(`sf_${s.g}_${s.ding.s}`, s.nieuw ? t_('stLicht') : ''); geluid('vondst', .7); } if (o.na > 4 && !s.tt) { s.tt = 1; tip('stTerug'); } if (o.na > 1.6 && !s.kiek) { s.kiek = 1; s.knip = 1; }
  if (o.na > 16) s.uit ||= .001; if (s.uit) { s.uit += dt; s.sluier = vloei(0, .8, s.uit); if (s.uit > .85) uitToon(); }
}
function vondst() { const s = st; s.nieuw = !heeft(s.g, s.ding.s); s.gezegd = s.tt = s.kiek = 0; if (s.nieuw) { (lees()[s.g] ??= {})[s.ding.s] = 1; schrijf(); s.vondsten++; try { Smid.licht(true); } catch (e) { console.warn('licht', e); } } }
function uitToon() { const s = st; if (!s.to) return; s.to.rem?.(); weg(s.to.sc); s.to = null; s.fase = 'vlieg'; s.uit = 0; s.ft = 20; s.dd = 5; s.gezegd = s.tt = s.kiek = 0; s.nieuw = false; const c = s.w.cam, p = s.ding.g.getWorldPosition(new T.Vector3); // je komt er aan de andere kant uit, met het stelsel weer voor je
  const uit = p.length() < 8 ? new T.Vector3(.6, .42, .7).normalize() : p.clone().setY(0).normalize().multiplyScalar(p.length() > DR ? -1 : .5).add(new T.Vector3(0, .55, 0)).normalize(); c.position.copy(p).addScaledVector(uit, s.ding.s === 'bots' ? 26 : 17); kijkNaar(c.quaternion, c.position, p.length() < 8 ? c.position.clone().multiplyScalar(2.2).setY(c.position.y * .6) : new T.Vector3(p.z * .35, 0, -p.x * .35), 0); s.v = 3; s.los = 0; s.stuur = [0, 0]; s.sluier = 1; s.open_ = 1; zin(); tip(); $('strij').classList.remove('weg_'); maat(); }
function kiekje() { const s = st, c = ren.domElement, d = document.createElement('canvas'); d.width = d.height = 104; const m = min(c.width, c.height) * .86; try { d.getContext('2d').drawImage(c, (c.width - m) / 2, (c.height - m) / 2, m, m, 0, 0, 104, 104); lees()[s.g][s.ding.s] = d.toDataURL('image/jpeg', .72); schrijf(); rijtje(); $('strij').classList.remove('weg_'); } catch (e) { console.warn('kiekje', e); } }
function lus(nu) {
  if (!st) return; raf = requestAnimationFrame(lus); const s = st, echt = (nu - s.t0) / 1000; s.t0 = nu; const dt = klem(echt, 0, .05);
  // te traag? Dan iets grover tekenen, nooit haperen
  if (echt > 0 && echt < .4) { s.gm = mix(s.gm || .016, echt, .05); if (s.gm > .024 && s.t - s.ks > 2.5) { if (s.to) s.to.dpr = max(.75, min(s.to.dpr, s.dpr) * .82); else s.dpr = max(1, s.dpr - .25); s.ks = s.t; } }
  doe(dt); if (st === s) teken();
}
function doe(dt) {
  const s = st; s.t += dt; s.ft += dt; maat(); try {
    if (s.fase === 'weg') stapWeg(dt); else if (s.fase === 'komt') stapKomt(); else if (s.fase === 'vlieg') { stapVlieg(dt); if (s.open_) { s.sluier -= dt / 1.1; if (s.sluier <= 0) { s.sluier = 0; s.open_ = 0; } } } else if (s.fase === 'duik') stapDuik(dt); else if (s.fase === 'toon') stapToon(dt);
  } catch (e) { console.error('stelsel', e); }
  s.vg.dx = s.vg.dy = 0;
}
// voor de tests: zelf de klok vooruit zetten
function proef(sec, stap = .033) { cancelAnimationFrame(raf); for (let i = 0; i < sec && st; i += stap) { doe(stap); if (st?.flits) st.flits = max(0, st.flits - .012); } if (st) teken(); }
function teken() {
  const s = st, sc = s.fase === 'weg' ? s.mw.sc : s.fase === 'toon' ? s.to.sc : s.w.sc, cam = s.fase === 'weg' ? s.mw.cam : s.fase === 'toon' ? s.to.cam : s.w.cam; if (s.fase !== 'toon' && s.fase !== 'weg') bakens(s.t);
  s.u.value.set(s.t, s.H * s.pr / 2 / Math.tan(cam.fov * PI / 360), s.pr, 0); for (const q of sc.children) if (q.renderOrder === -2) q.position.copy(cam.position);
  ren.autoClear = true; ren.setClearColor(0x010204, 1); ren.render(sc, cam); s.dc = ren.info.render.calls; s.np = ren.info.render.points;
  if (s.fase === 'weg') s.sluier = max(vloei(WEG - .5, WEG, s.ft), 1 - s.ft / .8); else if (s.fase === 'komt') s.sluier = max(0, 1 - s.ft / .8); s.flits = max(0, s.flits - .012); if (s.knip) { s.knip = 0; kiekje(); }
  const a = max(s.sluier, s.flits * s.flits); if (a > .002) { const k = s.flits > .01 ? [1, 1, 1] : s.ding && s.fase !== 'weg' && s.fase !== 'komt' ? KLEUR[s.ding.s] : [.004, .008, .016]; s.sl.k.set(...k, min(1, a)); ren.autoClear = false; ren.render(s.sl, s.w.cam); ren.autoClear = true; }
}
// ---- de vinger
let hoort = false; function luister() { if (hoort) return; hoort = true; const c = $('rcv'), ben = () => st && $('reis').classList.contains('instelsel');
  c.addEventListener('pointerdown', e => { if (!ben() || st.vg.neer) return; const a = st.vg; a.id = e.pointerId; a.neer = true; a.sleep = false; a.px = a.sx = e.clientX; a.py = a.sy = e.clientY; a.x = e.clientX / st.B * 2 - 1; a.y = 1 - e.clientY / st.H * 2; a.t = performance.now(); try { c.setPointerCapture(e.pointerId); } catch {} });
  c.addEventListener('pointermove', e => { if (!ben() || !st.vg.neer || e.pointerId !== st.vg.id) return; const a = st.vg; a.dx += (e.clientX - a.px) / st.B * 2; a.dy -= (e.clientY - a.py) / st.H * 2; a.px = e.clientX; a.py = e.clientY; a.x = e.clientX / st.B * 2 - 1; a.y = 1 - e.clientY / st.H * 2; if (hypot(a.px - a.sx, a.py - a.sy) > 9) a.sleep = true; });
  const op = e => { if (!ben() || e.pointerId !== st.vg.id) return; const a = st.vg, tik = a.neer && !a.sleep && performance.now() - a.t < 450; a.neer = a.sleep = false; if (tik && e.type === 'pointerup') getikt(); }; c.addEventListener('pointerup', op); c.addEventListener('pointercancel', op); }
function getikt() { const s = st; if (s.fase === 'weg' || s.fase === 'komt') return sla(); if (s.fase === 'toon') { if (s.to.na > 1.6) s.uit ||= .001; return; } if (s.fase !== 'vlieg') return; let b = null, m = .16; for (const q of s.w.D) { const v = inBeeld(q.g.getWorldPosition(new T.Vector3), s.w.cam); if (v[2] > 1) continue; const d = hypot(v[0] - s.vg.x * s.w.cam.aspect, v[1] - s.vg.y); if (d < m) { m = d; b = q; } } if (b) s.naar = b; }
// het kruisje: eerst terug naar het stelsel, daarna pas naar buiten
function terug() { if (st?.fase === 'toon') { st.uit ||= .001; return true; } return false; }
function dicht() { nr++; cancelAnimationFrame(raf); const e = $('reis'); e.classList.remove('instelsel'); $('stl')?.remove(); if (!st) return; const s = st; st = null; s.to?.rem?.(); for (const q of [s.to?.sc, s.mw?.sc, s.w?.sc, s.sl]) weg(q); s.rts.forEach(r => r.dispose()); try { Geluid.stop(); } catch {} ren.setRenderTarget(null); ren.renderLists?.dispose(); ren.autoClear = true; ren.setPixelRatio(min(devicePixelRatio || 1, 2)); ren.setClearColor(0, 1); $('rcv').setAttribute('aria-label', 'Ruimtereis'); }
return {kan, open(...a) { luister(); return open(...a); }, dicht, terug, rij, proef, loop: () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(lus); }, heeft, duik, sla, L, get st() { return st; }, bijnaVergeten: () => { bew = null; }};
})();
window.Stelsel = Stelsel;
