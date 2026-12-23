// Teksten bij de klantronde van 23 december 2026, in twee talen. Voegt zich bij BT.N, net als de andere tabellen.
Object.assign(BT.N, {
  // stoppen, terug en herladen
  stopK: ['Stoppen met verkennen?', 'Stop exploring?'], stopBij: ['Alles wat je vond, gaat mee.', 'Everything you found comes along.'],
  stopVer: ['De lander is {m} meter ver. Ophalen duurt 45 tellen. Je rugzak blijft hier liggen tot je hem komt halen, en je voorraad ben je kwijt. Wat al in de lander ligt, is veilig.', 'The lander is {m} metres away. A pick-up takes 45 seconds. Your pack stays here until you come back for it, and you lose your supplies. What is already in the lander is safe.'],
  stopVerL: ['De lander is {m} meter ver. Ophalen duurt 45 tellen, en zo lang moet je het hier nog volhouden.', 'The lander is {m} metres away. A pick-up takes 45 seconds, and you have to hold out until then.'],
  vluchtTerug: ['De app sloot terwijl je onderweg was. Die tocht telt niet, en je brandstof en voorraad zijn terug.', 'The app closed while you were out. That trip does not count, and your fuel and supplies are back.'],
  eerstMaan: ['Je eerste landing is op de maan. Daar leer je lopen en scannen. Daarna kun je overal heen.', 'Your first landing is on the Moon. That is where you learn to walk and scan. After that you can go anywhere.'],
  // bij de lander
  inladen: ['Inladen', 'Load it'], vertrekken: ['Vertrekken', 'Launch'], vertrekkenK: ['Vertrekken?', 'Launch?'], inLander: ['In de lander ligt:', 'In the lander:'], ruimLeeg: ['Je ruim is nog leeg.', 'Your hold is still empty.'],
  tuLeegOk: ['Geen stenen bij je, maar je opdracht is gehaald.', 'No rocks this time, but you did what you came for.'],
  kLucht: ['lucht per tank', 'of air per tank'], totT: ['tot {t}', 'down to {t}'],
  // brandstof zonder procenten: één getal van hoeveel er in je tank past
  plKost: ['vlucht kost {n}', 'flight costs {n}'], tankVan: ['{n} van {m}', '{n} of {m}'],
  // naar het midden van je basis
  bdMid: ['Terug naar je basis', 'Back to your base'],
  bdPlat: ['Je basis is opnieuw ingedeeld. Al je versieringen staan er nog.', 'Your base has a new layout. All your decorations are still here.'],
  // garage en antenne
  gaT: ['Je wagen staat bij elke landing klaar. Hij rijdt ruim 50 km per uur en rijdt een minuut op een volle accu. Bij de lander laadt hij op.', 'Your rover is waiting at every landing. It does over 50 km an hour and runs for a minute on a full battery. It recharges at the lander.'],
  gaCab: ['Met een cabine schuil je erin tegen kou, hitte en straling.', 'With a cabin you can shelter inside from cold, heat and radiation.'], gaCabJa: ['Je wagen heeft een cabine. Daarin ben je veilig voor kou, hitte en straling.', 'Your rover has a cabin. Inside you are safe from cold, heat and radiation.'], gaCabK: ['Cabine maken', 'Build a cabin'],
  anT: ['Je sonde kan nu ook naar sterren.', 'Your probe can now reach stars too.'], anNu: ['Vanavond sterrenalarm: {n}.', 'Star alert tonight: {n}.'], anMorgen: ['Morgen sterrenalarm: {n}.', 'Star alert tomorrow: {n}.'], anNiet: ['Vandaag en morgen is er geen sterrenalarm.', 'No star alert today or tomorrow.'], anSonde: ['Naar je sonde', 'To your probe'],
  // dagdoelen
  tkBuit: ['Verken een wereld en breng iets mee naar je lander.', 'Explore a world and bring something back to your lander.'],
  mp_bezig: ['Doe het onderzoek dat bij een wereld hoort, zoals stofhozen vangen op Mars', 'Do the research that belongs to a world, like catching dust devils on Mars'],
  // sterrenlicht
  heLichtW: ['Sterrenlicht gebruik je voor de beste onderdelen van je pak en voor sterrenkaarten.', 'You use starlight for the best parts of your suit and for star maps.'],
  // woorden bij de tekens tijdens een landing
  ch_lijf: ['lijf', 'body'], ch_dosis: ['straling', 'radiation'], ch_lek: ['lek', 'leak'], ch_pak: ['pak', 'suit'], ch_cond: ['conditie', 'health'],
  // vondsten
  vnNieuw: ['nieuw in je boek', 'new in your book'], adTik: ['{n} hakken. Nog {k}', 'Chip {n}. {k} to go'], adEerst: ['Een ader. Die moet je loshakken, en dat hoor je ver weg.', 'A vein. You have to chip it loose, and that carries far.'],
  ligtNog: ['Er ligt nog {n}, maar je rugzak zit vol', '{n} left here, but your pack is full'],
  // de terugweg
  twInslag: ['Er slaat iets in, {m} meter verderop. Even omlopen?', 'Something hits the ground, {m} metres away. Worth a detour?'], twSpoor: ['Opzij glinstert een spoor. Dat is ook een weg terug.', 'A trail glints off to the side. That is a way back too.'],
  twHeet: ['Nog warm. Dit viel net uit de ruimte.', 'Still warm. This just fell from space.'],
  tmOngeveer: ['± {n} min', '± {n} min'],
  // kortere namen voor in de vakken bij Inpakken
  vk_kit: ['repareren', 'repair'], vk_fles: ['lucht', 'air'], vk_cel: ['accu', 'battery'], vk_warmte: ['warmte', 'heat'], vk_koelte: ['koelte', 'cold'], vk_pil: ['straling', 'radiation'], vk_kist: ['kist', 'crate'],
  // bestellingen: één zin per product, voor als iemand geen eigen zin heeft bij wat hij vraagt
  op_zuurstof: ['Mijn luchtfles is bijna op. Even bijvullen, graag.', 'My air bottle is nearly empty. A refill, please.'], op_koolstof: ['Ik bouw een filter, maar de koolstof is op.', 'I am building a filter, but I am out of carbon.'], op_sla: ['Ik droom van iets knapperigs. Sla, bijvoorbeeld.', 'I dream of something crunchy. Lettuce, for one.'], op_aardappel: ['Een aardappel. Meer vraag ik niet van het leven.', 'A potato. I ask nothing more of life.'], op_katoen: ['Mijn sokken zijn op. Met katoen maak ik nieuwe.', 'My socks are done for. With cotton I can make new ones.'], op_aardbei: ['Weet je nog hoe een aardbei ruikt? Ik niet meer.', 'Remember what a strawberry smells like? I no longer do.'],
  op_plaat: ['Er zit een deuk in de muur. Met een plaat erop zie je niets.', 'There is a dent in the wall. A plate will hide it.'], op_glas: ['Er zit een barst in mijn raam. Van binnen, gelukkig.', 'There is a crack in my window. On the inside, luckily.'], op_staal: ['Dit moet blijven staan. Dus van staal.', 'This has to stay up. So: steel.'], op_legering: ['Gewoon staal houdt het hier niet. Legering wel.', 'Plain steel does not last here. Alloy does.'],
  op_soep: ['Koude handen. Soep lost dat op.', 'Cold hands. Soup fixes that.'], op_brood: ['Vers brood op een andere wereld. Stel je voor.', 'Fresh bread on another world. Imagine.'], op_maaltijd: ['Al een week hetzelfde pakje gegeten. Red me.', 'Same ration pack for a week now. Save me.'], op_taart: ['Er is iemand jarig. Met taart weten we het zeker.', 'Someone has a birthday. Cake makes it official.'],
  op_lamp: ['Het is hier donker. Ik stoot steeds mijn knie.', 'It is dark here. I keep bumping my knee.'], op_kabel: ['Ik kom net een stuk kabel tekort. Altijd.', 'I am always just one cable short.'], op_filter: ['Mijn lucht ruikt naar oude sokken. Een filter, snel.', 'My air smells of old socks. A filter, quickly.'], op_zonnecel: ['Elk beetje licht telt hier. Met een zonnecel dan.', 'Every bit of light counts here. If I had a solar cell.'],
  op_monster: ['Ik wil jouw maangrond naast de mijne leggen.', 'I want to put your Moon soil next to mine.'], op_lens: ['Ik zie iets in de verte. Met een betere lens weet ik wat.', 'I see something far off. A better lens will tell me what.'], op_chip: ['Mijn computer denkt nu hardop. Hij heeft chips nodig.', 'My computer is thinking out loud. It needs chips.'], op_gegevens: ['Jij hebt gemeten, ik wil het uitrekenen.', 'You did the measuring, I want to do the maths.'], op_sterkaart: ['Ik wil weten waar ik ben. Heb jij een sterrenkaart?', 'I want to know where I am. Do you have a star map?']
});
