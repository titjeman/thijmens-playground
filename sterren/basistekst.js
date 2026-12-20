// Alle nieuwe teksten van de basis, in twee talen. Nieuwe tekst komt hier, nooit los in de code.
// De rest van de app wordt pas in week 4 vertaald; tot die tijd kiest de speler nog geen taal (localStorage 'sterren.taal').
const BT = (() => {
const N = {
  pad: ['Op pad', 'Explore'], boek: ['Boek', 'Logbook'], mars: ['Naar Mars', 'Go to Mars'], maan: ['Naar de maan', 'Go to the Moon'], krediet: ['krediet', 'credits'], brandstof: ['Brandstof', 'Fuel'],
  rondlopen: ['Rondlopen', 'Walk around'], overzicht: ['Overzicht', 'Overview'], spring: ['Spring', 'Jump'],
  vondsten: ['Vondsten', 'Finds'], doelen: ['Doelen', 'Goals'], dicht: ['Sluiten', 'Close'],
  kas: ['Kas', 'Greenhouse'], smelter: ['Smelterij', 'Smelter'], bord: ['Bestelbord', 'Order board'], silo: ['Silo', 'Silo'], schip: ['Je schip en pak', 'Your ship and suit'], sonde: ['Sonde', 'Probe'], koepel: ['Je koepel', 'Your dome'],
  kasT: ['Water en licht worden eten. In 2022 groeiden er op aarde voor het eerst plantjes in echte maangrond.', 'Water and light become food. In 2022, plants grew in real lunar soil for the first time, back on Earth.'],
  smelterT: ['Hier smelt je erts. Maangrond bestaat voor ongeveer een vijfde uit silicium, en daar maak je glas van.', 'This is where ore melts. About a fifth of lunar soil is silicon, which you can turn into glass.'],
  koepelT: ['Hier woont je team. Kleed de basis aan met wat je verdient.', 'Your crew lives here. Decorate the base with what you earn.'],
  groente: ['Groente', 'Vegetables'], maaltijd: ['Maaltijd', 'Meal'], plaat: ['Platen', 'Plates'], glas: ['Glas', 'Glass'],
  ijzer: ['ijzer', 'iron'], ijs: ['water', 'water'], koolstof: ['koolstof', 'carbon'], zuurstof: ['zuurstof', 'oxygen'], silicium: ['silicium', 'silicon'], titaan: ['titanium', 'titanium'], goud: ['goud', 'gold'], licht: ['sterrenlicht', 'starlight'],
  min: ['min', 'min'], sec: ['sec', 'sec'], bezig: ['Bezig', 'Busy'], klaar: ['Klaar', 'Ready'], leeg: ['Vrij', 'Free'], oogst: ['Oogsten', 'Collect'],
  beter: ['Verbeteren', 'Upgrade'], niveau: ['Niveau {n}', 'Level {n}'], beterT: ['Eén plek erbij en een vijfde sneller', 'One more slot and a fifth faster'], bovenste: ['Hoogste niveau', 'Top level'],
  bouw: ['Bouwen', 'Build'], mist: ['Nog niet genoeg', 'Not enough yet'], vol: ['Alle plekken zijn bezet. Een landing maakt alles meteen af.', 'All slots are taken. A landing finishes everything at once.'],
  lever: ['Leveren', 'Deliver'], weiger: ['Andere vraag', 'Swap order'], vraagt: ['{w} vraagt', '{w} needs'], geleverd: ['Geleverd aan {w}. {n} krediet erbij.', 'Delivered to {w}. {n} credits earned.'], extra: ['Plus {x}', 'Plus {x}'],
  voorraad: ['Grondstoffen', 'Raw materials'], spullen: ['Gemaakt op je basis', 'Made at your base'], ruil: ['Koop 5 water voor 15 krediet', 'Buy 5 water for 15 credits'],
  tik: ['Tik op de kas. Je eerste oogst is klaar.', 'Tap the greenhouse. Your first harvest is ready.'], tik2: ['Zet iets nieuws aan. Het groeit door terwijl jij op pad bent.', 'Start something new. It keeps growing while you are out exploring.'], tik3: ['Europa wil groente. Tik op het bestelbord.', 'Europa wants vegetables. Tap the order board.'],
  werkplaats: ['Werkt door terwijl je weg bent', 'Keeps working while you are away'], opgehaald: ['+{n} {x}', '+{n} {x}'], marsDicht: ['Bouwen kan hier als de maanbasis af is.', 'You can build here once your Moon base is complete.'],
  slinger: ['Lichtslingers', 'String lights'], kei: ['Maankei op sokkel', 'Moon rock statue'], boom: ['Boom onder glas', 'Tree under glass'], bank: ['Uitkijkbank', 'Lookout bench'], veld: ['Basketbalveld', 'Basketball court'], staat: ['Staat buiten', 'Placed'],
  Europa: ['Europa', 'Europa'], Mars: ['Mars', 'Mars'], Titan: ['Titan', 'Titan'], Io: ['Io', 'Io'], Ceres: ['Ceres', 'Ceres'], Pluto: ['Pluto', 'Pluto'], Ganymedes: ['Ganymedes', 'Ganymede'],
};
let taal = 0; try { taal = localStorage.getItem('sterren.taal') === 'en' ? 1 : 0; } catch {}
const t = (k, o = {}) => (N[k]?.[taal] ?? k).replace(/\{(\w+)\}/g, (_, q) => o[q] ?? '');
return {t, N, zet(e) { taal = e ? 1 : 0; }, get en() { return !!taal; }};
})();
