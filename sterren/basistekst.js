// Alle nieuwe teksten van de basis, in twee talen. Nieuwe tekst komt hier, nooit los in de code.
// De rest van de app wordt pas in week 4 vertaald; tot die tijd kiest de speler nog geen taal (localStorage 'sterren.taal').
const BT = (() => {
const N = {
  pad: ['Op pad', 'Explore'], boek: ['Boek', 'Logbook'], mars: ['Naar Mars', 'Go to Mars'], maan: ['Naar de maan', 'Go to the Moon'], krediet: ['krediet', 'credits'], brandstof: ['Brandstof', 'Fuel'],
  rondlopen: ['Rondlopen', 'Walk around'], overzicht: ['Overzicht', 'Overview'], spring: ['Spring', 'Jump'],
  // expeditie: peilen, boren, wegkomen
  kort: ['korte tocht', 'short trip'], lang: ['lange tocht', 'long trip'], zwaar: ['gevaarlijke tocht', 'dangerous trip'],
  exIntro: ['Diep in de grond zit een zeldzame kern. Scan vanaf drie plekken om hem te vinden.', 'A rare core lies deep in the ground. Scan from three places to find it.'],
  exMeer: ['Er zijn er {m}, elke volgende is meer waard. Opstijgen mag altijd.', 'There are {m}, each worth more than the last. You can leave at any time.'], kernNr: ['Kern {n} van {m}.', 'Core {n} of {m}.'], kernNog: ['Er zit nog een kern, goed voor {n} krediet. Doorgaan, of opstijgen met wat je hebt?', 'There is another core, worth {n} credits. Go on, or leave with what you have?'],
  rustig: ['Zonder jager', 'Without the hunter'], rustig2: ['halve opbrengst', 'half the reward'],
  peil0: ['Scan om de diepe kern te peilen', 'Scan to locate the deep core'], peil1: ['Loop verder en scan opnieuw', 'Walk on and scan again'], peil2: ['De kern ligt waar de cirkels elkaar raken', 'The core is where the circles meet'],
  peilD: ['Diep signaal op {n} meter. Op je kaartje zie je een cirkel.', 'Deep signal at {n} metres. Your map shows a circle.'], peilDicht: ['Te dicht bij je vorige peiling. Loop minstens 18 meter verder.', 'Too close to your last reading. Walk at least 18 metres.'],
  gevonden: ['Hier zit het. Zet je boor neer.', 'This is it. Set up your drill.'], plek: ['Boorplek', 'Drill site'], boorNeer: ['Boor neerzetten', 'Set up drill'], boorAan: ['Boor aanzetten', 'Start drill'], boorUit: ['Boor stilzetten', 'Stop drill'], boorLos: ['Losmaken', 'Free the drill'], boor: ['Boor', 'Drill'], boorVast: ['De boor zit vast', 'Drill is stuck'],
  taakBoor: ['Boren: {n} van {m} meter', 'Drilling: {n} of {m} metres'], taakStil: ['De boor staat stil op {n} meter', 'Drill stopped at {n} metres'], taakVast: ['De boor zit vast. Maak hem los', 'The drill is stuck. Free it'],
  kern: ['Boorkern', 'Drill core'], kernPak: ['Kern pakken', 'Take core'], kernKlaar: ['De kern is boven. Breng hem naar de lander.', 'The core is up. Bring it to the lander.'], taakKern: ['Pak de kern uit de boor', 'Take the core from the drill'], taakDraag: ['Breng de kern naar de lander', 'Bring the core to the lander'], taakLigt: ['Je kern ligt er nog. Haal hem op', 'Your core is still out there. Get it'],
  kernVeilig: ['De kern is veilig: {n} krediet en {x}.', 'The core is safe: {n} credits and {x}.'], taakAf: ['Kern binnen', 'Core secured'], flesBoor: ['Zuurstof bijgevuld uit de fles bij de boor.', 'Oxygen refilled from the bottle at the drill.'],
  stormKomt: ['Stralingsstorm over {n} tellen. Zoek dekking!', 'Radiation storm in {n} seconds. Take cover!'], stormGoed: ['Je zit goed. Nog {n}', 'You are covered. {n}'], stormIn: ['Dekking! Nog {n}', 'Take cover! {n}'], stormUit: ['Voorbij. Je meter ving de storm: 10 krediet.', 'It passed. Your meter recorded the storm: 10 credits.'], stormRaak: ['Je ving veel straling op. Je pak draait op volle kracht en dat kostte zuurstof.', 'You took a lot of radiation. Your suit ran at full power, and that cost oxygen.'], dekking: ['Dekking', 'Cover'],
  stofKomt: ['Er komt een zware storm aan. Blijf bij de boor, straks zie je niets meer.', 'A heavy storm is coming. Stay near the drill, soon you will see nothing.'],
  donker: ['Het licht gaat weg. Je helmlamp springt aan.', 'The light is fading. Your helmet lamp switches on.'], kraak: ['Het ijs kraakt. De kou kruipt in je pak. Blijf dicht bij de boor of de lander.', 'The ice cracks. The cold creeps into your suit. Stay close to the drill or the lander.'],
  jKomt: ['De grond trilt. Er komt iets op de boor af.', 'The ground trembles. Something is coming for the drill.'], jTip1: ['Het is blind en voelt je voetstappen. Loop rustig, ren niet.', 'It is blind and feels your footsteps. Walk softly, do not run.'], jTip2: ['Gooi een steen om het weg te lokken. Tussen grote rotsen past het niet.', 'Throw a stone to lure it away. It cannot fit between large rocks.'],
  jJaagt: ['Het heeft je gehoord!', 'It heard you!'], jKwijt: ['Het is je kwijt. Blijf stil.', 'It lost you. Stay quiet.'], jBoor: ['Het heeft je boor stilgelegd.', 'It stopped your drill.'],
  jPak: ['Je werd meegesleurd en laat alles vallen. Je wordt wakker bij de lander.', 'You were dragged off and dropped everything. You wake up at the lander.'], gooi: ['Gooi steen', 'Throw stone'], lampUit: ['Lamp uit', 'Lamp off'], lampAan: ['Lamp aan', 'Lamp on'],
  kernen: ['{n} boorkernen binnengehaald', '{n} drill cores secured'],
  proefAan: ['Testmodus aan', 'Test mode on'], proefUit: ['Testmodus uit', 'Test mode off'],
  proefJa: ['Testmodus: brandstof, grondstoffen en krediet zijn onbeperkt. Je normale spel blijft apart bewaard.', 'Test mode: unlimited fuel, resources and credits. Your normal game is kept separately.'], proefNee: ['Normale modus: je speelt verder met je eigen voorraad.', 'Normal mode: you continue with your own stock.'],
  hierJaagt: ['Verzonnen, maar pas op. Hier jaagt:', 'Made up, but beware. Hunting here:'], geenJager: ['Je eerste landing is rustig. Vanaf de volgende loopt er overal een jager rond.', 'Your first landing is calm. From the next one on, a hunter roams every world.'],
  jDichtbij: ['{n} in de buurt.', '{n} nearby.'], jGevonden: ['{n} heeft je gevonden!', '{n} has found you!'], jVeilig: ['Hier kan hij niet komen.', 'It cannot come here.'], jOntkomen: [', en ontkomen', ', and escaped'], jVerstijft: ['Je keek het lang genoeg aan. Het blijft even stil staan.', 'You stared long enough. It stays frozen for a while.'],
  nest: ['Zeldzaam', 'Rare'], nestLawaai: ['Dat maakte lawaai. Wegwezen!', 'That was loud. Get out of here!'], post: ['Voorraadkist', 'Supply crate'], postPak: ['Zuurstof pakken', 'Take oxygen'], postOp: ['Zuurstof vol, en een extra fles voor in de lander.', 'Oxygen full, plus a spare bottle for the lander.'],
  gooi_steen: ['Gooi steen', 'Throw stone'], gooi_fakkel: ['Gooi fakkel', 'Throw flare'], gooi_baken: ['Gooi baken', 'Throw beacon'],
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
