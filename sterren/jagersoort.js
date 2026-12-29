// Soorten werelden: lief (dieren, geen jager), spannend (één jager, eerlijk en te leren) en meester (veel buit, alleen te overleven met vaardigheid).
// Ook hier: welke jager waar hoort, waar planten kunnen groeien, en hoe een wereld langzaam meebeweegt met hoe het jou daar vergaat.
// Het planscherm vraagt alleen Jagers.soort(p). Over de jager zelf zegt het niets (besluit B7).
const Soorten = (() => {
const {min, max, round, floor} = Math, t_ = BT.t;
Object.assign(BT.N, {
  js_lief: ['Vriendelijk', 'Friendly'], js_spannend: ['Spannend', 'Tense'], js_meester: ['Meester', 'Master'],
  jst_lief: ['Hier jaagt niets op je. Er leeft iets dat je graag leert kennen.', 'Nothing hunts you here. Something lives here that would like to meet you.'],
  jst_spannend: ['Je bent hier niet alleen. Let op, en je komt goed terug.', 'You are not alone here. Pay attention and you will make it back.'],
  jst_meester: ['Hier ligt heel veel, en veel zeldzaams. Alleen een goed pak is niet genoeg: kijk, luister en kies je moment.', 'There is a lot here, much of it rare. A good suit alone is not enough: watch, listen and pick your moment.']});
// [soort, sterren, buit, jager of dier, eigen gevaar (gemeten met nieuweling.py)]. Gekozen op wat we van de echte plek weten: leven is het best denkbaar waar warm water of dikke lucht is,
// en de zwaarste plekken zijn ook echt de zwaarste: Io (straling), Psyche (metaal), Pluto (kou), pulsars en jonge reuzensterren
const L = {
  Moon: ['lief', 1, 1, 'stofpluis'], Titan: ['lief', 1, 2, 'dobber'], ceres: ['lief', 1, 2, 'krukel'], enceladus: ['lief', 1, 2, 'sneeuwneus'], bennu: ['lief', 1, 2, 'stofpluis'], miranda: ['lief', 1, 2, 'sneeuwneus'], 71683: ['lief', 1, 3, 'gapper'],
  // sinds 25 december 2026 lief: een derde van alle bestemmingen. Hier ligt gewoon minder dan op een enge wereld
  vesta: ['lief', 1, 2, 'stofpluis'], halley: ['lief', 1, 2, 'sneeuwneus'], arrokoth: ['lief', 1, 2, 'krukel'], trappist: ['lief', 2, 3, 'gapper'],
  Mars: ['spannend', 2, 2, 'snuffel', .8], Mercury: ['spannend', 2, 2, 'zonnerad'], Ganymede: ['spannend', 2, 3, 'lichtkwal'], Venus: ['spannend', 3, 3, 'drukkrab'], Europa: ['spannend', 3, 3, 'ijsduiker', .8], Callisto: ['spannend', 3, 3, 'wachter'],
  Io: ['meester', 4, 4, 'zwavelgloeier'], psyche: ['meester', 4, 5, 'scherfzwerm'], Pluto: ['meester', 5, 5, 'vorstganger'],
  91262: ['spannend', 3, 3, 'trilloper'], 32349: ['spannend', 3, 3, 'sprinkhaak'], 21421: ['spannend', 3, 3, 'roodmantel'], 27989: ['meester', 5, 5, 'roedel'], 65474: ['meester', 5, 5, 'spiegelman'], 24436: ['meester', 4, 5, 'stormrog'],
  siriusb: ['spannend', 3, 3, 'maaiwagen'], proxima: ['spannend', 3, 3, 'maaiwagen'], barnard: ['spannend', 3, 3, 'zonnerad'], zwerver: ['meester', 4, 4, 'vorstganger'], pulsar: ['meester', 5, 5, 'scherfzwerm'], krab: ['meester', 5, 5, 'scherfzwerm']};
const BUITEN = {ster: ['trilloper', 'nevelrog', 'sprinkhaak'], rood: ['roodmantel', 'nevelrog', 'trilloper'], blauw: ['stormrog', 'spiegelman'], ijs: ['pekelworm', 'pluimslang'], puin: ['klemspin', 'scherfzwerm'], rest: ['maaiwagen', 'scherfzwerm']};
const nr = p => p.hip || p.nr || ((typeof Smid !== 'undefined' && Smid.vnaam ? Smid.vnaam(p) : p.naam) || '').length; // in elke taal dezelfde jager
// een gele of oranje ster die al miljarden jaren rustig brandt: daar had leven de tijd. Hete sterren zijn te jong en te fel
// en een oranje reus tot twintig keer de zon: die is ook miljarden jaren oud en brandt heel gelijkmatig, zoals Arcturus en Pollux
function rustig(p) { if (!['ster', 'rood'].includes(p.k) || !p.scene) return false; try { if (!p.o?.lj) return false; const q = Diepte.ster(p.o); return p.k === 'ster' ? q.T < 7000 : q.T > 4300 && q.R < 20; } catch { return false; } }
const onthoud = new Map;
// een rustige ster met een grot eronder: boven is alles vriendelijk, onder de grond luistert er iets (rijkgevaar.js). Op het planscherm heet zo'n ster dus spannend; rij en lief gaan over de bovengrond, en die blijft lief
const diep = p => !!p.hip && !!window.RijkGevaar?.L.diep?.aan && window.Rijk?.sterVan(p) === 'diep';
function rij(p) { const s = p.wereld || p.bron || p.hip; if (!p.alarm && L[s]) return L[s]; if (p.alarm) return ['meester', 5, 5, BUITEN.rest[1]]; const sl = p.k + ':' + (s || p.naam); if (onthoud.has(sl)) return onthoud.get(sl);
  const b = BUITEN[p.k] || BUITEN.puin, wie = b[nr(p) % b.length], r = rustig(p) ? ['lief', 2, 3, 'gapper'] : p.k === 'blauw' ? ['meester', 5, 5, wie] : p.k === 'rest' ? ['meester', 5, 5, wie] : p.k === 'puin' ? ['spannend', 2, 2, wie] : ['spannend', 3, 3, wie]; onthoud.set(sl, r); return r; }
// De vijf die lief blijven (besluit 27 december). De andere lieve plekken worden pas spannend als hun eigen gevaar werkt en getest is (rijkgevaar.js)
const LIEF5 = ['Moon', 'Titan', 'enceladus', 'ceres', 71683];
// rijk: een wereld vol plekken en geheimen (rijk*.js). Dat staat los van lief: een rijke wereld mag gevaarlijk zijn
const RIJK = new Set(['Titan', 'enceladus', 'ceres', 'miranda', 'bennu', 71683]), rijk = p => { if (p.alarm) return false; const s = p.wereld || p.bron || p.hip; return RIJK.has(s) || !L[s] && rustig(p); };
const onder = p => { const s = p.wereld || p.bron || p.hip; return !p.alarm && !L[s] && rustig(p) && diep(p); }, lief = p => rij(p)[0] === 'lief', meester = p => rij(p)[0] === 'meester', wie = p => p.bew?.wie || rij(p)[3]; // p.bew: wie er deze landing is (bewoner.js)
// planten en grazers alleen waar lucht en licht is
// en nooit waar het warmer is dan kokend water: geen enkel leven dat we kennen houdt het daar uit (de grens ligt bij 122 graden, voor een microbe in de diepzee)
const groen = p => !!p.scene && (p.scene.mist || 0) > .002 && ['ster', 'rood', 'blauw'].includes(p.k) && !heet(p), heet = p => { try { return Overleven.temp(p)[0] > 100; } catch { return false; } };
// hoe warm het is waar iets leeft: [in de zon, in de schaduw] in graden, vast per ster. Verbeeld, want geen telescoop heeft deze grond gezien, maar zo dat planten en dieren er kunnen bestaan.
// Niets terug: dan geldt de gewone meting (metingen.js)
// Op de andere sterren blijft het zoals het was, maar nooit boven de 96 graden: ook daar groeit en loopt iets
function temp(p) { if (!p?.hip || p.alarm || !p.scene) return null; const h = p.hip % 9973, z = 15 + h * 7 % 16; if (rijk(p)) return [z, z - 6 - h % 5]; let a; try { const e = Overleven.profiel(p).heet || 0; a = Metingen.van(p).slice(0, 2).map(q => q + e); } catch { return null; } const top = 82 + z % 15; return a[0] <= top ? null : [top, min(a[1], top - 18)]; }

// ---- meebewegen. Per wereld onthouden hoe het ging: m loopt langzaam op als je levend terugkomt en sneller af als je doodgaat.
// Nooit onder een ondergrens, en een meesterwereld blijft een meesterwereld. Opslag: Smid.s.jg[sleutel] = {m, g: goed, d: dood}
const GRENS = {lief: [0, 3], spannend: [-1.5, 3], meester: [-.5, 3]};
const boek = () => Smid.s.jg && typeof Smid.s.jg === 'object' && !Array.isArray(Smid.s.jg) ? Smid.s.jg : (Smid.s.jg = {}), sl = p => Uitrusting.sleutel(p);
const stand = p => { const q = boek()[sl(p)], [a, b] = GRENS[rij(p)[0]]; return max(a, min(b, +q?.m || 0)); };
const pak = () => min(1, ((+Smid.lvl('schild') || 0) + ['warm', 'koel', 'zuurstof', 'pantser', 'straling'].reduce((s, k) => s + (+Smid.lvl(k) || 0), 0) / 3) / 7);
// hoe een landing afliep: 'goed' zelf opgestegen, 'dood', of 'op' opgehaald (telt niet mee)
function klaar(p, hoe, buiten = 99) { if (hoe === 'op' || hoe === 'goed' && buiten < 45) return; const B = boek(), k = sl(p), q = B[k] = {m: +B[k]?.m || 0, g: +B[k]?.g || 0, d: +B[k]?.d || 0}, [a, b] = GRENS[rij(p)[0]]; if (hoe === 'goed') { q.g++; q.m = min(b, q.m + .3); } else { q.d++; q.m = max(a, q.m - .7); } q.m = round(q.m * 100) / 100; }
// gevaar en buit voor deze landing. gv 1 is gewoon spannend. De buit groeit altijd mee met het gevaar
function nu(p) { const [k, st, , , eig] = rij(p), m = stand(p), v = pak(); if (k === 'lief') return {k, gv: 0, buit: 1 + .12 * m + .2 * v, m};
  const basis = k === 'meester' ? 1.15 + .1 * (st - 3) : eig ?? [.8, .8, .88, .94][st], gv = basis + .07 * m + .12 * v; return k === 'meester' ? {k, gv: max(1.2, min(1.65, gv)), buit: 2 + .3 * (st - 3) + .25 * m + .5 * v, m} : {k, gv: max(.65, min(1.15, gv)), buit: 1 + .12 * (st - 2) + .16 * m + .3 * v, m}; }
// wat het planscherm mag laten zien. Zakt een wereld omdat het tegenzat, dan staat dat hier niet
function soort(p) { const [k_, st, b] = rij(p), k = onder(p) ? 'spannend' : k_, m = max(0, stand(p)), hoog = k === 'spannend' ? 3 : k === 'lief' ? 2 : 5; return {k, sterren: min(hoog, st + (m >= 2 ? 1 : 0)), buit: min(5, b + (m >= 1.5 ? 1 : 0)), naam: t_('js_' + k), tekst: t_('jst_' + k)}; }
return {soort, rij, lief, rijk, LIEF5, meester, wie, groen, temp, onder, stand, nu, klaar, L};
})();
