// EchtePlek: Apollo 17 staat echt op de maan en Perseverance rijdt echt op Mars. Hier krijgen ze hun echte vorm (staan.js) en iets waar je op je tocht verder mee komt.
// Het feit erachter is echt; dat jij er nu iets aan hebt, is verzonnen, en dat staat erbij.
const EchtePlek = (() => {
const {hypot} = Math, t_ = (...a) => BT.t(...a);
Object.assign(BT.N, {
  epPersy: ['Het kastje MOXIE maakte hier in het echt zestien keer zuurstof uit de lucht van Mars. In het spel vult het ook jouw tank, en je krijgt een fles mee.', 'The MOXIE box here really made oxygen from Martian air, sixteen times. In the game it also fills your tank, and you take a bottle with you.'],
  epApollo: ['De astronauten brachten 110 kilo stenen mee naar huis. In het spel zie je hun voetsporen nog lopen naar {n} vondsten in de buurt.', 'The astronauts brought home 110 kilos of rock. In the game their footprints still lead to {n} finds nearby.'],
  epIngen: ['Hij verkende van boven de weg voor de rover. In het spel wijst hij jou {n} vondsten die ver weg liggen.', 'It scouted the way ahead for the rover from above. In the game it points you to {n} finds far away.']});
const VORM = {'Apollo 17': 'apollo', 'Een witte vlag': 'vlag', Perseverance: 'persy', Ingenuity: 'ingenuity', Huygens: 'huygens', 'Venera 13': 'venera'};
// het model van een echt ding, of false als we dat niet hebben
function bouw(q, g, T) { const k = VORM[q.n]; if (!k || typeof Staan === 'undefined' || !Staan.model) return false; try { g.add(...Staan.model(k, T)); return true; } catch (e) { console.warn('echteplek', k, e?.message); return false; } }
const wijs = (s, l, n) => { let i = 0; for (const q of l) { if (i >= n) break; q.zicht = true; Veld.baken(q); i++; } return i; }, open = s => s.dk.filter(q => q.s === 'stof' && !q.weg && !q.zicht && !q.hoog);
// je bekijkt de plek: wat levert dat op? Geeft een zin voor op de kaart, of niets
function geef(s, q) {
  const n = q.q.n, r = o => hypot(o.x - q.x, o.z - q.z); let t = '';
  if (n === 'Perseverance') { s.o2 = 1; s.flessen++; Klank.adem(); t = t_('epPersy'); }
  if (n === 'Apollo 17') { const i = wijs(s, open(s).sort((a, b) => r(a) - r(b)), 3); if (i) t = t_('epApollo', {n: i}); }
  if (n === 'Ingenuity') { const i = wijs(s, open(s).sort((a, b) => Mineralen.raar(b.m) - Mineralen.raar(a.m) || r(b) - r(a)), 2); if (i) t = t_('epIngen', {n: i}); }
  return t ? `<p class="ep">${t}</p>` : '';
}
return {bouw, geef, VORM};
})();
