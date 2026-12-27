// Dierboek: wie er te vinden is en wat er op zijn blad staat, Nederlands en Engels. De dieren zijn verzonnen, het feit over het echte dier klopt (bronnen: game-design/rework/dierboek.md).
// Een rij: soort: [waar, lengte of hoogte in meters, eet, feit, naam]. Naam mag weg als het spel hem al kent. Jagers hebben ook 'let': waar hij op let. Dat staat alleen op zijn blad als je hem zelf gescand hebt (B7).
const DierTekst = (() => {
Object.assign(BT.N, {
  dbTab: ['dieren', 'animals'], dbScan: ['Dier scannen, houd vast', 'Scan animal, hold'], dbTel: ['{n} van {m}', '{n} of {m}'], dbNieuw: ['Nieuw in je dierenboek', 'New in your animal book'], dbHoe: ['Kom dichtbij en houd de oogknop vast.', 'Get close and hold the eye button.'], dbVerz: ['Verzonnen. Het echte dier staat eronder.', 'Made up. The real animal is named below.'], dbVerz2: ['De dieren zijn verzonnen. Bij elk staat een echt dier of ding van de aarde, en dat feit klopt.', 'The animals are made up. Each one names something real from Earth, and that fact is true.'],
  dbEet: ['Eet', 'Eats'], dbMaat: ['Grootte', 'Size'], dbFeit: ['Op aarde', 'On Earth'], dbLet: ['Let op', 'Reacts to'], dbHoog: ['{n} m', '{n} m'], dbVol: ['Compleet: 1 sterrenlicht en {n} krediet', 'Complete: 1 starlight and {n} credits'], dbLoon: ['Compleet geeft 1 sterrenlicht en {n} krediet', 'Completing this gives 1 starlight and {n} credits'], dbOnb: ['Nog niet gescand', 'Not scanned yet'], dbDicht: ['Sluiten', 'Close'], dbWeg: ['Gewist', 'Lost'],
  dbg_klein: ['Kleine werelden', 'Small worlds'], dbg_titan: ['Titan', 'Titan'], dbg_encel: ['Enceladus', 'Enceladus'], dbg_ceres: ['Ceres', 'Ceres'], dbg_ster: ['Bij andere sterren', 'Around other stars'], dbg_bos: ['Jungle en kloof', 'Jungle and canyon'], dbg_diep: ['Ondergronds', 'Underground'], dbg_nacht: ['Nachtwereld', 'Night world'], dbg_jager: ['Onbekend', 'Unknown'],
  dbw_maan: ['Maan', 'Moon'], dbw_bennu: ['Bennu', 'Bennu'], dbw_miranda: ['Miranda', 'Miranda'], dbw_titan: ['Titan', 'Titan'], dbw_encel: ['Enceladus', 'Enceladus'], dbw_ceres: ['Ceres', 'Ceres'], dbw_ster: ['Bij een ster', 'Near a star'], dbw_bos: ['Jungle', 'Jungle'], dbw_avond: ['Jungle, donker', 'Jungle, dark'], dbw_kloof: ['Kloof', 'Canyon'], dbw_diep: ['Ondergronds', 'Underground'], dbw_nacht: ['Nachtwereld', 'Night world'],
});
const L = {
  // ---- kleine werelden
  stofpluis: ['maan', 1, ['Zonlicht en fijn maanstof', 'Sunlight and fine moon dust'], ['Een chinchilla heeft ongeveer 50 haren uit één haarzakje.', 'A chinchilla grows about 50 hairs from a single follicle.']],
  stuiter: ['bennu', 1, ['Korrels die van de planetoïde loskomen', 'Grains that drift off the asteroid'], ['Een kangoeroerat springt ruim twee meter ver en hoeft nooit te drinken.', 'A kangaroo rat jumps over two metres and never needs to drink.'], ['Stuiterbol', 'Bouncer']],
  glijbuik: ['miranda', 1.1, ['IJskruimels onder aan de klif', 'Ice crumbs at the foot of the cliff'], ['Pinguïns glijden op hun buik over de sneeuw, want dat kost minder kracht dan lopen.', 'Penguins slide on their bellies over snow, because it takes less energy than walking.'], ['Glijbuik', 'Bellyslider']],
  // ---- titan
  dobber: ['titan', 1.1, ['Wat er in het methaanmeer drijft', 'Whatever floats in the methane lake'], ['Een zeeotter wikkelt zich in zeewier, zodat hij niet wegdrijft als hij rust.', 'A sea otter wraps itself in kelp so it does not drift away while resting.']],
  wolkhals: ['titan', 24, ['Slierten van de bodem van het meer', 'Strands from the lake bed'], ['De blauwe vinvis is het grootste dier dat we kennen, met bijna 30 meter.', 'The blue whale is the largest animal we know of, at almost 30 metres.']],
  zeilvlies: ['titan', 5, ['Nevel boven het meer', 'Mist above the lake'], ['De bezaantjeskwal heeft een zeiltje en gaat waar de wind hem brengt.', 'The by-the-wind sailor has a small sail and goes where the wind takes it.'], ['Zeilvlies', 'Sailskin']],
  wapper: ['titan', 1.3, ['Nectar van de zwevende tuin', 'Nectar from the floating garden'], ['Een kolibrie kan als een helikopter alle kanten op vliegen, ook achteruit.', 'A hummingbird can fly in any direction like a helicopter, even backwards.'], ['Wapper', 'Flutterer']],
  reuzenwapper: ['titan', 7, ['Zaden die hoog in de lucht zweven', 'Seeds that float high in the air'], ['Een grote albatros heeft vleugels van 3,7 meter breed, meer dan elke andere vogel.', 'A wandering albatross has a 3.7 metre wingspan, wider than any other bird.'], ['Reuzenwapper', 'Giant flutterer']],
  // ---- enceladus
  sneeuwneus: ['encel', 1.6, ['Warm slib bij de scheuren in het ijs', 'Warm silt from cracks in the ice'], ['Een stermol voelt met 22 slurfjes op zijn neus en eet een hapje in een kwart tel.', 'A star-nosed mole feels with 22 tentacles on its nose and eats a bite in a quarter of a second.']],
  neusje: ['encel', 1.3, ['Kiezelkorrels uit het warme bad', 'Silica grains from the warm pool'], ['In de slurf van een olifant zit geen enkel bot, alleen spieren.', 'There is not a single bone in an elephant’s trunk, only muscle.'], ['Badneusje', 'Bathnose']],
  lichtvis: ['encel', 1.2, ['Kleine lichtjes onder het ijs', 'Tiny lights under the ice'], ['Lantaarnvissen komen elke avond uit de diepzee omhoog en zijn voor de ochtend weer beneden.', 'Lanternfish rise from the deep every evening and are back down before morning.'], ['Spiegelvis', 'Mirrorfish']],
  reuzenkwal: ['encel', 8, ['Damp uit de geisers', 'Vapour from the geysers'], ['De tentakels van een gele haarkwal kunnen tientallen meters lang worden.', 'The tentacles of a lion’s mane jellyfish can grow tens of metres long.'], ['Dampkwal', 'Vapour jelly']],
  // ---- ceres
  krukel: ['ceres', 1.1, ['Zout, dat hij van de stenen likt', 'Salt, licked off the rocks'], ['De schubvoetslak bij hete bronnen in de diepzee heeft ijzer in zijn huisje.', 'The scaly-foot snail by hot deep-sea vents has iron in its shell.']],
  slakje: ['ceres', 1.1, ['Jonge zoutkristallen', 'Young salt crystals'], ['Een wijngaardslak sluit zijn huisje in de winter af met een deurtje van kalk.', 'A Roman snail seals its shell in winter with a little door of chalk.'], ['Zoutslakje', 'Salt snail']],
  lichtzwerm: ['ceres', .2, ['Het licht van bloemen', 'The light of flowers'], ['In een spreeuwenzwerm let elke vogel alleen op zijn dichtste buren.', 'In a flock of starlings each bird only watches its closest neighbours.'], ['Lichtzwerm', 'Light swarm']],
  // ---- bij andere sterren
  gapper: ['ster', 1.6, ['Kevers, en liever nog iets dat glimt', 'Beetles, or better still something shiny'], ['Een satijnprieelvogel versiert zijn prieel het liefst met blauwe spullen.', 'A satin bowerbird likes to decorate its bower with blue things.']],
  steltloper: ['ster', 12, ['Bladeren die hoog hangen', 'Leaves that hang high'], ['Een giraffe heeft een tong van ongeveer 45 centimeter.', 'A giraffe has a tongue about 45 centimetres long.']],
  schildloper: ['ster', 1.6, ['Planten, en licht via de algen op zijn schild', 'Plants, and light through the algae on its shield'], ['De zeeslak Elysia leeft maandenlang op licht, met groene korrels uit algen die hij at.', 'The sea slug Elysia lives on light for months, using green grains from algae it ate.'], ['Schildloper', 'Shield walker']],
  trekker: ['ster', 4.5, ['Gras, elke dag ergens anders', 'Grass, somewhere new each day'], ['In de Serengeti trekken elk jaar ongeveer 1,7 miljoen gnoes rond.', 'In the Serengeti about 1.7 million wildebeest migrate every year.'], ['Trekker', 'Wayfarer']],
  // ---- jungle en kloof
  slurfgrazer: ['bos', 1.8, ['Jong blad langs de rivier', 'Young leaves by the river'], ['Een tapir pakt blaadjes met zijn korte slurf, die alle kanten op kan.', 'A tapir grabs leaves with its short trunk, which can bend in every direction.'], ['Slurfgrazer', 'Trunk grazer']],
  vlinder: ['bos', .4, ['Zoet sap', 'Sweet sap'], ['Een morpho heeft geen blauwe kleurstof: piepkleine laagjes op zijn vleugel maken het blauw.', 'A morpho has no blue pigment: tiny layers on its wings make the blue.'], ['Blauwvleugel', 'Bluewing']],
  schieter: ['bos', .7, ['Mieren op het pad', 'Ants on the path'], ['Een basilisk is een hagedis die over water kan rennen.', 'A basilisk is a lizard that can run on water.'], ['Schieter', 'Darter']],
  kikker: ['bos', .3, ['Vliegjes', 'Small flies'], ['Eitjes van de roodoogmakikikker komen eerder uit als ze een slang voelen trillen.', 'Eggs of the red-eyed tree frog hatch early when they feel a snake shaking them.'], ['Roepkikker', 'Calling frog']],
  wroeter: ['bos', .6, ['Woekerzwam', 'Creeping fungus'], ['Een naakte molrat overleeft 18 minuten zonder zuurstof.', 'A naked mole-rat survives 18 minutes without oxygen.'], ['Wroeter', 'Rooter']],
  bosvogel: ['bos', 2, ['Zaden uit de boomkruin', 'Seeds from the treetops'], ['Een reuzentoekan koelt af met zijn snavel: daar gaat de warmte uit.', 'A toco toucan cools down through its bill: that is where the heat escapes.'], ['Kroonvogel', 'Crown bird']],
  reiger: ['avond', 3.2, ['Visjes die op licht afkomen', 'Small fish drawn to light'], ['Een groene reiger lokt vissen met aas, zoals een broodkorst of een veer.', 'A green heron lures fish with bait, such as a crust of bread or a feather.'], ['Nachtreiger', 'Night heron']],
  vuurvlieg: ['avond', .1, ['Dauw', 'Dew'], ['Vuurvliegjes knipperen om een partner te vinden.', 'Fireflies flash to find a mate.'], ['Vuurvliegje', 'Firefly']],
  tuindrager: ['avond', 17, ['Lokbloemen en hoge takken', 'Lure flowers and high branches'], ['In de vacht van een luiaard groeien algen, en die geven hem een schutkleur.', 'Algae grow in a sloth’s fur and give it camouflage.'], ['Tuindrager', 'Garden bearer']],
  zeiler: ['kloof', 4, ['Insecten in de warme lucht', 'Insects in the warm air'], ['Quetzalcoatlus, uit de tijd van de dino’s, had vleugels van ongeveer 10 meter breed.', 'Quetzalcoatlus, from the age of the dinosaurs, had a wingspan of about 10 metres.'], ['Zeiler', 'Soarer']],
  // ---- ondergronds
  oorvlerk: ['diep', 1, ['Motten in het donker', 'Moths in the dark'], ['Bij de grootoorvleermuis zijn de oren bijna zo lang als zijn lijf.', 'The ears of a long-eared bat are nearly as long as its body.'], ['Oorvlerk', 'Earwing']],
  bleekzwemmer: ['diep', 1.6, ['Kleine beestjes in het zwarte water', 'Small creatures in the black water'], ['Een axolotl kan een verloren poot weer laten aangroeien.', 'An axolotl can regrow a lost leg.'], ['Bleekzwemmer', 'Pale swimmer']],
  grotkrekel: ['diep', .8, ['Zwammen', 'Mushrooms'], ['Grotkrekels hebben lange, dunne sprieten om hun weg te voelen, en springen weg bij gevaar.', 'Cave crickets have long, thin feelers and jump away from danger.'], ['Grotkrekel', 'Cave cricket']],
  gloeiworm: ['diep', .3, ['Vliegjes die op zijn licht afkomen', 'Flies drawn to its light'], ['Gloeiwormen in grotten van Nieuw-Zeeland vangen vliegjes met plakkerige draden.', 'Glow-worms in New Zealand caves catch flies with sticky threads.'], ['Gloeiworm', 'Glow-worm']],
  // ---- nachtwereld
  lichtnek: ['nacht', 3.4, ['Lichtend riet', 'Glowing reeds'], ['Een okapi maakt zijn eigen oren schoon met zijn tong.', 'An okapi cleans its own ears with its tongue.'], ['Lichtnek', 'Glowneck']],
  nachtvlinder: ['nacht', .6, ['Niets, hij leeft kort', 'Nothing, it lives briefly'], ['Een volwassen atlasvlinder eet nooit en leeft een à twee weken.', 'An adult atlas moth never eats and lives for one to two weeks.'], ['Nachtvlinder', 'Night moth']],
  nachtstelt: ['nacht', 13, ['Zaden die opstijgen', 'Rising seeds'], ['Een Japanse reuzenkrab is van poot tot poot ongeveer 3,7 meter breed.', 'A Japanese spider crab measures about 3.7 metres from claw to claw.'], ['Nachtstelt', 'Night strider']],
  slaper: ['nacht', 20, ['Eens per winter, en dan heel veel', 'Once a winter, and then a lot'], ['Een relmuis slaapt ongeveer zeven maanden per jaar.', 'An edible dormouse sleeps for about seven months a year.'], ['De slaper', 'The sleeper']],
};
// de jagers. Hun naam komt uit jagers.js. let: hoort bij WIE in jagerjacht.js
const J = {
  maaiwagen: [2, ['Zonlicht, via oude panelen', 'Sunlight, through old panels'], ['Een machine. Marswagen Opportunity was gebouwd voor 90 dagen en reed ruim 14 jaar.', 'A machine. The Mars rover Opportunity was built for 90 days and drove for over 14 years.']],
  snuffel: [1.6, ['Gevallen spullen', 'Dropped things'], ['Een bloedhond kan een spoor van meerdere dagen oud volgen.', 'A bloodhound can follow a trail that is several days old.']],
  zonnerad: [3.4, ['De felste zon', 'The brightest sun'], ['Een spin in de Namibwoestijn rolt als een wiel van een duin, tot 44 rondjes per seconde.', 'A spider in the Namib desert rolls down dunes like a wheel, up to 44 turns per second.']],
  drukkrab: [4, ['Kalk en steen', 'Chalk and rock'], ['Een kokoskrab klimt in bomen en maakt kokosnoten open met zijn scharen.', 'A coconut crab climbs trees and opens coconuts with its claws.']],
  klemspin: [2, ['Metaal', 'Metal'], ['Een valdeurspin wacht achter een luikje met een scharnier van spinrag.', 'A trapdoor spider waits behind a hatch with a hinge of silk.']],
  zwavelgloeier: [16, ['Hete zwavel', 'Hot sulphur'], ['Een vuurkever voelt de warmte van een bosbrand met sensoren bij zijn poten.', 'A fire beetle feels the heat of a forest fire with sensors near its legs.']],
  ijsduiker: [6, ['IJs met zout erin', 'Salty ice'], ['IJswormen leven in gletsjers en vallen uit elkaar als het warmer wordt dan 5 graden.', 'Ice worms live in glaciers and fall apart if it stays warmer than 5 degrees.']],
  lichtkwal: [6, ['Poollicht', 'Aurora'], ['De diepzeekwal Atolla geeft blauwe flitsen als iets hem aanvalt.', 'The deep-sea jellyfish Atolla gives off blue flashes when it is attacked.']],
  wachter: [7, ['Niemand heeft het gezien', 'Nobody has seen it eat'], ['Een schoenbekooievaar staat heel lang stil, als een standbeeld, en slaat dan toe.', 'A shoebill stands still for a very long time, like a statue, and then strikes.']],
  nevelrog: [5, ['Druppels uit de mist', 'Droplets from the mist'], ['Een mantarog heeft het grootste brein van alle vissen.', 'A manta ray has the largest brain of any fish.']],
  pluimslang: [5, ['Warme stenen', 'Warm stones'], ['Een groefkopadder voelt met twee kuiltjes in zijn kop waar iets warms is.', 'A pit viper senses anything warm with two pits in its head.']],
  pekelworm: [6, ['Zout slib', 'Salty silt'], ['De bobbitworm wacht in het zand, voelt je langskomen en kan 3 meter lang worden.', 'The bobbit worm waits in the sand, feels you pass, and can grow 3 metres long.']],
  scherfzwerm: [2.5, ['Losse radiostraling', 'Stray radio waves'], ['Trekmieren maken samen een nest van hun eigen lijven.', 'Army ants build a nest out of their own bodies.']],
  vorstganger: [6, ['Warmte', 'Warmth'], ['Onder zijn witte vacht is de huid van een ijsbeer zwart.', 'Under its white fur, a polar bear’s skin is black.']],
  trilloper: [11, ['Trillingen in de bodem', 'Vibrations in the ground'], ['Een schorpioen geeft blauwgroen licht onder een uv-lamp.', 'A scorpion glows blue-green under a UV lamp.']],
  roodmantel: [2.6, ['Stof uit de lucht', 'Dust from the air'], ['De vampierinktvis slaat zijn mantel om als iets hem bedreigt, en eet alleen restjes.', 'The vampire squid wraps itself in its cloak when threatened, and eats only scraps.']],
  roedel: [1.1, ['Alles wat valt', 'Anything that falls'], ['Hoe vaker Afrikaanse wilde honden niezen, hoe eerder de groep op jacht gaat.', 'The more African wild dogs sneeze, the sooner the pack sets off to hunt.']],
  spiegelman: [2.4, ['Niemand heeft het gezien', 'Nobody has seen it eat'], ['Sommige bidsprinkhanen draaien hun kop bijna helemaal naar achteren.', 'Some mantises can turn their heads almost all the way round.']],
  stormrog: [9, ['Bliksem', 'Lightning'], ['Een sidderrog geeft schokken tot 220 volt.', 'An electric ray gives shocks of up to 220 volts.']],
  sprinkhaak: [2.4, ['Wat beweegt', 'Whatever moves'], ['Een springspin springt door zijn poten vol vocht te pompen, niet met grote spieren.', 'A jumping spider jumps by pumping fluid into its legs, not with big muscles.']],
};
const LET = {
  stil: ['Beweging. Sta je stil, dan ziet hij je niet.', 'Movement. If you stand still, it cannot see you.'], warm: ['Warmte. Sta stil tot je bent afgekoeld.', 'Heat. Stand still until you have cooled down.'], licht: ['Je lamp. Doe hem uit.', 'Your lamp. Turn it off.'], kijk: ['Je blik. Kijk je hem aan, dan verstijft hij.', 'Your gaze. Look at it and it freezes.'],
  zicht: ['Wat hij ziet. Ga ergens achter staan.', 'What it can see. Get behind something.'], rots: ['Je stappen. Door steen kan hij niet graven.', 'Your footsteps. It cannot dig through rock.'], stier: ['Eerst mikken, dan rechtdoor. Stap opzij.', 'It aims, then charges straight. Step aside.'], draai: ['Snel vooruit, traag in de bocht. Blijf achter hem.', 'Fast ahead, slow to turn. Stay behind it.'],
  buit: ['Spullen op de grond. Laat iets vallen.', 'Things on the ground. Drop something.'], lawaai: ['De hardste klap. Gooi iets weg.', 'The loudest bang. Throw something away.'], radio: ['Radio. Gebruik je scanner niet.', 'Radio. Do not use your scanner.'],
};
const G = [['klein', ['stofpluis', 'stuiter', 'glijbuik']], ['titan', ['dobber', 'wolkhals', 'zeilvlies', 'wapper', 'reuzenwapper']], ['encel', ['sneeuwneus', 'neusje', 'lichtvis', 'reuzenkwal']], ['ceres', ['krukel', 'slakje', 'lichtzwerm']], ['ster', ['gapper', 'steltloper', 'schildloper', 'trekker']],
  ['bos', ['slurfgrazer', 'vlinder', 'schieter', 'kikker', 'wroeter', 'bosvogel', 'reiger', 'vuurvlieg', 'tuindrager', 'zeiler']], ['diep', ['oorvlerk', 'bleekzwemmer', 'grotkrekel', 'gloeiworm']], ['nacht', ['lichtnek', 'nachtvlinder', 'nachtstelt', 'slaper']], ['jager', Object.keys(J)]];
for (const k in L) { const q = L[k]; BT.N['dbe_' + k] = q[2]; BT.N['dbf_' + k] = q[3]; if (q[4]) BT.N['dbn_' + k] = q[4]; }
for (const k in J) { BT.N['dbe_' + k] = J[k][1]; BT.N['dbf_' + k] = J[k][2]; } for (const k in LET) BT.N['dbl_' + k] = LET[k];
return {L, J, G, soorten: [...Object.keys(L), ...Object.keys(J)]};
})();
window.DierTekst = DierTekst;
