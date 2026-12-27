# Briefing voor alle bouwers van de rework (22 december 2026)

Thijmen (eigenaar, productontwerper, geen programmeur) wil een volledige rework van de Sterrenscanner en het spel Sterrensmid: ga voluit, maak nieuwe modellen waar het beter kan, maar **maak de game niet zwaar**. Hij heeft overal toestemming voor gegeven en wil geen vragen. Kies zelf en schrijf op wat je koos.

## Lees eerst
`game-design/OPDRACHT_APPSTORE.md` (§1 t/m 4 en jouw blok), `game-design/README.md`, `game-design/DECISIONS.md`, het eind van `sterren-dev/OVERDRACHT.md`. Daarna de code van jouw bestanden, helemaal. De code wint van documenten.

## Regels
1. Werk alleen in jouw eigen map (git worktree) en jouw eigen branch. **Nooit pushen.** Commit na elk werkend onderdeel; de machine kan herstarten.
2. Raak bestanden van een ander alleen aan als het echt moet, met zo klein mogelijke wijzigingen, en meld dat in je eindverslag. Zet nieuwe code in nieuwe bestanden.
3. Nieuw script: tag in `index.html` met dezelfde `?v=` als de rest, plus een regel in lijst `B` van `sw.js`. Verhoog zelf **niet** `?v=` of de cachenaam, dat doet de hoofdsessie.
4. Oude opslag blijft altijd werken. Nieuwe velden krijgen een veilige standaard, en je schrijft een test met een oude save.
5. Nieuwe tekst altijd in het Nederlands én Engels via `BT.t` (tabellen in basistekst.js, bezigtekst.js, overtekst.js, of een eigen teksttabel die zich bij BT.N voegt). Gewone mensentaal, kort, geen vaktaal, geen uitroeptekens.
6. Feiten over de hemel moeten kloppen. Weet je het niet zeker, zoek het op of laat het weg. Wat verzonnen is, heet ook zo.
7. Geen beelden, namen of figuren uit andere spellen. Geen gedownloade modellen. Alles zelf gemaakt met three.js-geometrie of canvas.
8. Speel wat je maakt met echte tikken op 390x844 en 375x667 (en plat 844x390), maak schermbeelden en **bekijk ze met Read**. Kritisch, als strenge klant. Lelijk, onduidelijk of over elkaar? Opnieuw.
9. Geen vlakken die er half bij hangen: liever één ding af dan drie half.
10. Geen quiz, schieten, betalen om door te gaan, straf voor een dag missen, lootkisten, valse haast.
11. Laat andere agents met rust, start zelf geen agents, en stop alleen processen die je zelf startte.

## Zwaarte (harde grens, meten met `sterren-dev/tri.py`)
Nu gemeten (driehoeken met schaduw / tekenopdrachten): basis 182k/340, Maan 333k/424, Mars 362k/399, Titan 408k/526, Europa 338k/571, ster 21421 431k/788, ster 91262 480k/706.
Doel: basis (alles gebouwd) hooguit 200k/260, elke landing hooguit 350k/420. Hergebruik geometrie en materiaal, InstancedMesh, samenvoegen (`Gebouwen.verdicht`), minder detail op afstand. Geen nieuwe grote plaatjes: hooguit 300 kB erbij per bouwer. Geen nieuwe bibliotheken. Geen nabewerking over het hele scherm. Per beeld geen nieuwe objecten aanmaken in de lus.

## Testen
- Draai **elke** browsertest via `beurt`: `beurt python3 sterren-dev/basistest.py sterren /tmp/<jouwnaam>/basis`. Dat geeft een eigen netwerk (poorten botsen niet) en regelt dat er hooguit twee tegelijk draaien, want er zijn maar 2 processorkernen. Houd eigen scripts kort en zet uitvoer in `/tmp/<jouwnaam>/`.
- Voor je klaar bent: nul fouten op `eerstelandingtest`, `nieuwtest`, `basistest`, `oudtest`, `fouttest`, `rooktest`, voor zover ze jouw deel raken. Verandert het gewenste gedrag, dan pas je de test mee aan, zonder hem slapper te maken.
- Schrijf minstens één eigen test voor jouw deel in `sterren-dev/`, met argumenten `[app] [uitmap]`.

## Eindverslag (kort, hooguit 40 regels)
Wat af is, wat niet, wat je zelf koos en waarom, gemeten cijfers, welke bestanden van anderen je raakte, waar schermbeelden staan. Eerlijk: wat werkt nog niet goed? Schrijf ook `game-design/rework/<jouwnaam>.md` met de technische notities voor de volgende bouwer.

## Stand na ronde 1 (22 december, 23:00)
Kijker, basis, tocht en beeld zijn samengevoegd. Lees ook `kijker.md`, `basis.md`, `tocht.md` en `beeld.md` in deze map. De landingen zitten nu op hooguit 330k/284. De basis staat rechtop, landingen liggen plat.
Schermcontrole: `beurt python3 sterren-dev/schermtest.py sterren /tmp/<naam>/scherm 375x667,844x390` moet nul meldingen geven op wat je maakt.
Wees zuinig: lees gericht, houd uitvoer klein, geen onnodige herhaling van zware tests.

## Stand na versie 52 (23 december 2026, 22:50)
Thijmen speelt nu op zijn iPhone (Safari met balken, ongeveer 393x700) en geeft korte, scherpe meldingen. Zijn woorden staan in jouw opdracht: los op wat hij bedoelt, niet alleen wat er letterlijk staat.
- Tests zonder tekenen zijn vijf keer zo snel: `cp -r sterren /tmp/<naam>/blind; python3 sterren-dev/zonderbeeld.py /tmp/<naam>/blind` en draai gedragstests daarop. Beelden maken doe je met de echte app.
- `meldingtest.py` bewaakt eerdere meldingen, `BT.mist` verzamelt teksten die niet bestaan. Laat tests niet van de datum van vandaag afhangen (`Hemel.gebeurtenis=()=>null`).
- Er is een limiet op ons tegoed: lees gericht, houd uitvoer klein, commit vaak. Wat niet gecommit is, kan verloren gaan.

## Ronde versie 54 (24 december 2026, 19:20)
Woorden van Thijmen: "Kritische analyse over hoe we het spel nog interessanter kunnen maken. Het spel moet wat meer beginnen met een hook en duidelijkheid, ook moeten alle repetitive dingen eruit bij planeten zoals dezelfde character, en ik weet niet of het eerdere systeem over nieuwe geluiden is toegepast, anders die ook toepassen. Doe eerst een analyse en fix dan de opmerkingen."
- **Twee stappen.** Eerst alleen analyse: meten en spelen, niets bouwen. Lever je verslag. De hoofdsessie kiest en stuurt je daarna terug om te bouwen.
- Analyse = bewijs. Noem getallen, bestand en regel, of een beeld. Zet erbij wat gemeten is en wat jouw oordeel is. Hooguit 10 punten, gesorteerd op hoeveel de speler ervan merkt, elk met een voorstel en geschatte omvang (klein, middel, groot).
- Eerdere wensen blijven gelden: feedback op puzzels zichtbaar en zonder tekst, geen irritante schrikgeluidjes, extreme verschillen in grootte, B7 (het spel vertelt niets over jagers).
- Processen stoppen: alleen op eigen proces-id, nooit met `pkill -f` op een patroon.

## Ronde versie 55 (25 december 2026, 10:20)
Woorden van Thijmen: "Zijn specifiek de bang-maak manieren anders? En met hook bedoelde ik ook dat het in het begin fatsoenlijk speelbaar is, ik hoorde dat het te lang duurde om water uit de put te halen voor een fatsoenlijke start. Wees kritisch of we blije en minder horror achtige planeten toe willen voegen met andere bijzonderheden en hun eigen functie."
Gemeten door de hoofdsessie: het grijpmoment (`begSchrik`/`schrik` in jagers.js) is voor alle 20 jagers hetzelfde; de put geeft 1 water per 5 minuten; 4 van de 33 vaste werelden zijn lief, 23 spannend, 6 meester (van 72 sterren 8 lief).
Drie bouwers: **start** (wt/start: eerste uur, water, basis), **schrik** (wt/schrik: jagers, greep, aanloop), **blij** (wt/blij: vrolijke werelden met functie). Eerst kort meten, dan meteen bouwen. Elk houdt wijzigingen in bestanden van een ander klein.
Nooit meer dan één browser tegelijk per bouwer, via `beurt`. Processen stoppen alleen op eigen proces-id. Geen brede testrondes: de hoofdsessie draait alles op het geheel. Lever een verslag van hooguit 50 regels: voor/na-cijfers, tests met uitslag, niet af of niet getest.
Aanvulling 25 december 10:21, woorden van Thijmen (met schermfoto van de Steltlopers): "Dit zijn wel gave creatures maar ik wil het liefst wel dat ze er inhoudelijk gewoon wat beter uit zien, low poly mag best maar iets van een gezicht ofzo? En wel dat je ze ook echt kan bereiken, nu lopen ze achter een border, voeg ook collision toe met de beesten, voorbeeld is bij de gasreuzen, dan vlieg ik vaak door het beest heen." En: "Ook als je dood gaat wil ik niet dat je spawnt bij je schip, maar helemaal terug naar je basis."
Vierde bouwer: **beest** (wt/beest). Doodgaan is van bouwer schrik.

## Ronde versie 56 (25 december 2026, 14:15)
Woorden van Thijmen, getest op versie 54:
- (foto van het scherm Uitvindingen) "Analyseer waar nog echt te veel onnodige tekst is en fix dat naar wat visuelers." En bij een foto van de infopagina over de zon ("Wie ging er al heen? 1995 SOHO vertrekt om de zon dag en nacht te volgen", "Vertel dit door"): "Dit soort zinnen zijn mega onduidelijk."
- "Kijk ook goed of het wel zin heeft om nu nog licht te verzamelen als je toch al mineralen kunt verzamelen, misschien mag dat licht dan wel volledig weg, zodat de mineralen nu van wat verder inspawnen. Je romp mag een lagere stage echt totaal niet makkelijk aankunnen: met een lvl 1 vliegtuig kan ik al bijna layer 3 aanraken. Misschien moeten die layers ook verschillen per planeet: sommige hebben meer layers, sommige kun je bij layer 1 al amper vliegen in het begin, gewoon meer variatie."
- "Ik merk op dat het altijd eerst teasen is, daarna kan ik basically in de buurt lopen van de jager, vervolgens als ik dichtbij ben geweest kan ik gewoon wegrennen alsof er niks aan de hand is, en dit in moeilijkheid 5. Het lijkt ook alsof de jumpscares nog inladen zodra je wordt gepakt waardoor het niet meer echt een jumpscare wordt."
- (foto van Dobber op Titan met een onherkenbaar donker ding in zijn denkwolkje, knop Voeren) "Ik heb geen idee wat dit materiaal is en vind het mega onduidelijk. Ook was op deze wereld een hele lange worm die precies niks deed. Ook vind ik dat als je dekking moet zoeken, je zelf echt de dekking moet zoeken, niet dat er bordjes staan met hier is dekking. Het spel is nog veel te simpel en niet interessant."
- "Doe vooral het bouwwerk, ik kan zelf wel testen." Dus: bouwen gaat voor, test alleen wat je raakt.
Foto's: /tmp/foto/{uitvindingen,zon,dobber}.png

## Ronde "rijke werelden" (26 december 2026, 10:25)
Woorden van Thijmen, bij een foto van Titan (`/tmp/foto/titan26.png`): "Dit is wel heel saai, ik kan hier 30 sec vliegen en dan mag ik alweer naar huis, de hele planeet is ook leeg, het hele eiland mag wel wat meer versierd zijn en meerdere dingen te doen zijn, wees efficiënt met wat je bouwt op basis van driehoeken maar maak het wel de moeite waard om naartoe te gaan, ook echt mooi en wow factor en elk wereldje moet je minstens 10 minuten kunnen vermaken met dingen doen, en dan heb ik het niet alleen over mineralen verkrijgen maar wie weet nieuwe plantensoorten of juist geisers, of verschillend kleuren water en dat je daarvan monsters meeneemt terug en dat dat telt als nieuw materiaal, maar wel zodra je dan level x bent ofzo zodat je dat kan onderzoeken. De diertjes zijn leuk maar wellicht te veel op dit eiland."

**Eisen per vrolijke wereld**
1. Een blikvanger die je vanaf de landing ziet en waar je naartoe wilt.
2. Minstens vijf plekken, verspreid over het land, zelf te vinden. Vanaf elke plek zie je er minstens een volgende lokken (licht, damp, kleur, silhouet). Geen bordjes, geen zinnen.
3. Minstens drie verschillende handelingen (niet drie keer "loop erheen en pak"). De bestaande hoofdactiviteit is er daar een van.
4. Acht monsters: 4 gewoon, 3 zeldzaam, 1 heel bijzonder. Planten, gekleurd water, gas, ijs, kristal. Elk monster heeft een eigen vorm en kleur en een eigen manier om erbij te komen.
5. Een geheim dat dicht zit tot je thuis een monster van deze wereld hebt onderzocht. Zichtbaar van buiten, zodat je wilt terugkomen.
6. Een aangekleed land: begroeiing, kleurverloop, waterkanten, rotsvormen, lucht. Nergens in beeld een lege vlakte van meer dan ongeveer 40 m.
7. Tien minuten echt te doen voor wie er voor het eerst is. Meet met een bot die loopt/vliegt zoals een speler en noteer de tijd per plek. Geen kunstmatig wachten, geen lange lege wandelingen: hooguit 20 tellen tussen twee dingen.
8. Hooguit een derde van de huidige dieren tegelijk dicht om je heen; de rest slaapt of leeft verspreid.
Grenzen: 260k driehoeken, 240 tekenopdrachten, 60 beelden per tel is het doel. Alles instanced of samengevoegd, wat achter je of ver weg ligt niet tekenen (in vakken knippen). Feiten kloppen; verzonnen dieren en planten mogen, maar noem ze niet echt. Geen jagers, geen verliezen, geen klok. Weinig tekst.

**Afspraak tussen de bouwers** (kern maakt dit binnen een kwartier als werkend geraamte op `v58-kern`, de anderen voegen dat samen)
- `monster.js`: `Monster.L[id] = {w: 'vlieg', n: ['Goudwater','Gold water'], s: 'water|plant|gas|ijs|kristal|stof', kl: 0xffc24a, z: 1|2|3, lv: niveau om te onderzoeken, d: seconden, geeft: {...}}`. `Monster.pak(s, id, x, y, z)` stopt het in een potje, speelt het moment en slaat meteen op (ook als je daarna stopt). `Monster.heeft(id)`, `Monster.weet(id)` (onderzocht). `Monster.teken(id, px)` geeft een plaatje.
- `geeft`: `{stof: 'x', n}` (nieuw materiaal dat ergens voor nodig is), `{sier: 'x'}` (plant of versiering op de basis), `{sleutel: 'x'}` (opent het geheim op die wereld), `{gaaf: 'x'}`.
- `rijk.js`: `Rijk.L[w] = {begin(s, b, R), tik(s, b, R, dt, n), plekken: [{id, x, z, r, doe(s), klaar}]}`. `R.strooi(geo, mat, lijst, {vak: 40, ver: 140})` zet veel dezelfde dingen neer in vakken met afstandsgrens. `R.bron(id, x, y, z, {hoe})` maakt een monsterplek, `R.gezien(id)` bewaart wat gevonden is. `R.dicht(sleutel)` zegt of het geheim dicht zit.
- De bestaande hoofdactiviteit eindigt niet meer met een kaart "Naar huis": je krijgt je gave, een kort feestje, en je blijft gewoon buiten. Naar huis ga je met het huisje, wanneer jij wilt.
- Rijk-werelden staan per bouwer in een eigen bestand: `rijktitan.js`, `rijkijs.js` (Enceladus, Ceres), `rijkrots.js` (Miranda, Bennu, Alfa Centauri en rustige sterren).

**Verdeling:** kern (wt/kern): afspraak hierboven, de lab-tafel op de basis met niveaus, wat de stoffen doen, en Titan. ijs (wt/ijs): Enceladus en Ceres. rots (wt/rots): Miranda, Bennu, Alfa Centauri en rustige sterren.
Processen stoppen alleen op eigen proces-id. Een browser tegelijk, via `beurt`. Commit elk kwartier. Zelf je beelden bekijken en streng zijn: is dit een plek waar je een foto van maakt? Niet pushen, versienummer niet ophogen. Verslag hooguit 40 regels: gemeten minuten per wereld, zwaarte, wat niet af of niet getest is, beelden.

**Aanvulling 26 december 10:29**, Thijmen bij een foto van Enceladus (`/tmp/foto/enceladus26.png`): "Ook hier zijn er al veel te veel en te veel op mij gefocust, ook hier wil je gewoon dieren zien die hun ding doen in hun natuurlijke habitat." Geldt voor alle werelden en vervangt eis 7 over dieren:
- Geen stoet meer achter je aan, geen kring om je heen, niet allemaal naar je kijken. Vanaf de landing zie je hooguit 2 of 3 dieren, op afstand.
- Dieren wonen ergens en doen iets: eten, graven, slapen, jongen verzorgen, baden bij een bron, glijden, spelen, trekken in een groepje van de ene plek naar de andere. Kleine groepjes van 2 tot 5 op 3 of 4 plekken, elk met een eigen bezigheid.
- Jij bent bezoek. Ze kijken hooguit even op, een schuwe loopt weg, een nieuwsgierige komt heel soms kort dichterbij en gaat dan verder. Stil zitten kijken wordt beloond (iets bijzonders dat je anders niet ziet, of een monster dat ze achterlaten).
- Ook bij het feestje geen dansende menigte.

**Aanvulling 26 december 10:32**, Thijmen over het springen van geiser naar geiser: "Die geisers in dat spel kan er mee door, niet heel lijp maar vooruit, je hebt gewoon te veel tijd en het is niet moeilijk om het te halen, verder moet dit soort dingen juist verstopt zijn en een kans van inspawnen bijvoorbeeld." Geldt voor alle vrolijke werelden:
- **Het spelletje is niet meer het begin.** Je landt in een levende wereld. Het spel (geisers, rotsen gooien, glijden, bloemen, muziek) ligt verstopt en is er niet elke keer. Op Titan blijft vliegen gewoon je manier van reizen; de bellenvangst daar is het verstopte spel.
- **Kans per landing** (`R.kans(id, p, {na: 3})`): elke wereld heeft minstens vier verstopte gebeurtenissen, per landing zijn er 1 of 2, op een wisselende plek. Na drie landingen zonder komt hij zeker. Dezelfde landing blijft hetzelfde na opnieuw laden. De eerste keer op een wereld is er altijd minstens een.
- **Zelf merken, geen bordje, geen gele pijl, geen teller vooraf:** een geluid, een gloed achter een heuvel, een dier dat ernaartoe kijkt. De teller verschijnt pas als je begint.
- **Echt te halen, niet cadeau.** Tijdsdruk zit in de wereld: geisers doven na elkaar uit, het pad brokkelt af, de wind draait. Drie niveaus die oplopen elke keer dat je het haalt. Richtlijn voor een eerste poging: ongeveer 1 op 3 haalt het, met oefening 3 op 4. Meet met een onhandige en een goede bot. Mislukt is niet erg: je loopt gewoon verder, opnieuw proberen mag.
- **Beloning past erbij:** het bijzondere monster of de gave krijg je hier, niet voor niks.
- Dit is geen valse haast: geen aftelklok op het scherm en niets dat verloopt buiten het spel.
De tien minuten moeten dus uit het verkennen zelf komen, ook als er die keer geen spel is.

## Sterrenstelsels (26 december 2026, 11:39)
Woorden van Thijmen bij een foto (`/tmp/foto/stelsel26.jpg`, reis "Naar Driehoekstelsel" met een kaart over planetoide Apophis): "Ik wou naar een sterrenstelsel maar ik kreeg weer deze rondvlucht die ik niet lijp vind, verzin evt iets voor sterrenstelsels wat wel interessant kan zijn, let op, maak het vooral echt heel mooi."
Richting: geen rondvlucht met kaarten. Kies je een sterrenstelsel, dan ga je er echt heen. Eerst kort (hooguit 15 tellen, altijd over te slaan) de Melkweg uit en achterom kijken, dan de leegte, dan ligt het stelsel voor je. Daarna vlieg je zelf met je vinger door de armen, het stof en langs de kern, en vind je wat daar echt is.

## Volwassener en echt verschillend (26 december 2026, 16:47)
Woorden van Thijmen bij een foto van Alfa Centauri (`/tmp/foto/wei26.jpg`: groene wei, stengelbloemen, regenboog, pastel): "Mag wel iets minder kinderachtig, wellicht wat meer jungle achtig thema ofzo, of juist een ondergrondse wereld, wordt wat creatiever met diverse invulling, niet dezelfde bloem een andere kleur overal."
**Toon:** mooi en geheimzinnig, geen speelgoed. Denk aan een natuurfilm over een andere planeet. Diepe, natuurlijke kleuren met een of twee sterke accenten, geen regenboog van alles tegelijk. Geen pastelbloemen op stokjes, geen gezichtjes op alles, geen regenboogglijbaan. Licht doet het werk: stralen door bladeren, mist, gloed in het donker, natte steen. Dieren zijn dieren, met een bouw die bij hun leven past.
**Verschil zit in de bouw van de wereld, niet in de kleur.** Twee werelden zijn pas verschillend als je ze in zwart-wit uit elkaar houdt: andere vorm van het land (dicht bos, diep dal, gangen, eilanden, terrassen), ander zicht (dicht of ver), ander licht, andere manier van bewegen, andere planten met een eigen silhouet, andere plekken en andere dingen om te doen. Geen gedeelde stengelbloem.
**Werelden:** 1 jungle, 2 ondergronds, 3 moeras met wortelbogen en laag licht, 4 kloof met bladerdak en touwbruggen van lianen, 5 oude ruines van een verdwenen volk, half opgeslokt, 6 nachtwereld waar alleen leven licht geeft. Liever vier uitstekende dan zes halve. Alle rustige sterren worden over deze werelden verdeeld, vast per ster. Alfa Centauri wordt de jungle. De bestaande tien gezichten vervallen, behalve wat in deze toon past.
**Verdeling:** rots (wt/rots, tak v61-bos): jungle, kloof, en de verdeling over de sterren. ijs (wt/ijs, tak v61-diep): ondergronds en nachtwereld, in `rijkdiep.js`. Daarna, als er tijd is: rots moeras, ijs ruines. Zelfde eisen per wereld als hierboven (blikvanger, vijf plekken, drie handelingen, acht monsters, geheim, verstopt spel met een kans, tien minuten, 260k driehoeken en 240 opdrachten, dieren met een eigen leven).

## De jungle van Alfa Centauri dieper maken (26 december 2026, 23:29)
Woorden van Thijmen bij `/tmp/foto/jungle61.png` (astronaut half in een dier): "Als tip dus de dieren wel collision of iets geven om dit soort dingen te voorkomen, verder is mij niet duidelijk of ik alle 10 de planten meteen hoor te kunnen vinden op dit eiland, ik denk bijna dat je dit helemaal niet hoort te zien, verder de map ziet er wel goed uit maar het verveelt weer binnen 5 minuten, analyseer specifiek alfa centauri en kijk hoe je het nog beter kan maken, het haperde niet eens een beetje" (iPhone 17).

**Analyse, waarom het na vijf minuten op is**
1. Verzamelen zonder nut: een plant gaat in een potje en doet hier niets. Er is geen reden om de volgende te willen.
2. Niets verandert: het bos is na tien minuten hetzelfde bos. Wat je doet laat geen spoor na.
3. Geen richting: je weet niet waar je naartoe werkt en niet of je vooruitgaat.
4. Geen spanning en geen ritme: alles is overal even rustig en meteen open.
5. Je kunt te weinig: lopen, springen, slingeren. Geen handeling waar je zelf iets mee verzint.

**Ontwerp**
A. **Planten zijn gereedschap (de kern).** Vier planten die je vindt, kun je meteen en daar gebruiken, telkens opnieuw, op de plek die jij kiest: *veerzwam* (gooi hem neer: je stuitert hoog, dieren ook), *klimrank* (groeit in een paar tellen langs een stam of wand omhoog of over een gat heen), *lokbloem* (dieren komen erop af en eten, dus ze gaan ergens weg of naartoe), *gloeimos* (licht in het donker, en slapende planten gaan ervan open). Een knop met de gekozen plant, wisselen met een tik op het plaatje. Ze werken op elkaar in en op de dieren, en elk doel is op minstens twee manieren te halen. Dit is het speelgoed van het bos: proberen moet leuk zijn, ook zonder doel.
B. **Het bos leeft op door jou.** De moederboom slaapt. Er zijn vier plekken waar het leven stokt (dichte bron in de ketel, verstikte wortel onder de grond, verlaten nest in het bladerdak, donkere grot achter de val). Elke plek los je op met wat je in A kunt. Daarna verandert dat deel van het bos zichtbaar en blijvend (bewaard per wereld): water stroomt, planten gaan open, dieren trekken erheen, een nieuwe weg gaat open. Je ziet de voortgang aan de moederboom zelf, die van overal te zien is: per plek licht een van zijn vier wortels op. Geen balk, geen lijst.
C. **Het bos in lagen:** grond, bladerdak, kroon, en onder de wortels. Onder de wortels en de kroon zijn nu niet meteen bereikbaar, maar wel te zien.
D. **Het wordt avond.** Na ongeveer zes minuten zakt het licht, na negen is het nacht: andere dieren, andere planten open, andere geluiden, eigen licht. Dingen die overdag niet kunnen, kunnen nu wel, en andersom.
E. **Een groot dier met gevolgen.** In de schemer trekt iets reusachtigs door het bos. Het is geen jager en maakt je niet dood, maar bomen wijken, alles wordt stil, en je kunt je verstoppen, het volgen of op zijn rug meeliften naar een plek waar je anders niet komt.
F. **Slot van een eerste bezoek** (12 tot 20 minuten): alle vier de wortels wakker, de moederboom bloeit, een moment om stil van te worden, de weg naar de kroon gaat open. Terugkomen: een vijfde laag met zeldzame planten, een ander seizoen (vast per dag gekozen uit vier) en wat je eerder hebt veranderd staat er nog.
G. **Potjes:** nooit alle lege potjes laten zien. Je ziet alleen wat je hebt gevonden, even, op het moment dat je iets vindt. Hoeveel er zijn is een verrassing. Niet alles hoeft bij het eerste bezoek te vinden te zijn.
**Meten:** een bot die per minuut noteert wat er nieuw is. Doel: in de eerste 15 minuten elke 60 tellen iets nieuws dat je kunt, ziet of verandert, en in minuut 10 een ander bos dan in minuut 1. Bekijk beelden van minuut 1, 5, 10 en 15 naast elkaar: lijken ze op elkaar, dan is het niet goed.
Grenzen blijven: 260k driehoeken, 240 opdrachten, weinig tekst, geen bordjes, NL en EN, geen klok of valse haast, opslag van spelers blijft werken, volwassen toon.
Andere junglesterren gebruiken hetzelfde gereedschap, maar met een andere combinatie en volgorde van de vier plekken.

## Sterrenstelsels: kijken en begrijpen (26 december 2026, 23:45)
Woorden van Thijmen: "Het driehoekstelsel is wel echt gaaf gemaakt, alleen kost die draai bij het zwarte gat wel heel veel tijd, het vliegen naar hotspots kan wel leuk zijn maar hier moet misschien meer het informatieve aspect terug komen dan het game concept, al is een combinatie van beide ook goed, het is moeilijk om gewoon even stil te staan als je dat graag zou willen, je gaat automatisch door, wees kritisch wat je hier evt anders kan doen, evt landen op een willekeurige ster met 'dit is het uitzicht, het is paars vanwege bla bla' als dat mogelijk is met zoveel variatie trouwens, ik wil dit namelijk terug zien komen in elk sterrenstelsel van onze database, maar focus eerst op deze."
**Ontwerp**
1. **Stilstaan is de basis.** Laat je los, dan rem je binnen een tel af en hang je stil. Geen automatisch doordrijven, geen automatisch vertrek na een schouwspel. Slepen is rondkijken, een knop of twee vingers is vooruit; een tik op iets vliegt erheen en stopt daar. Knijpen is dichterbij en verder weg.
2. **Zwart gat:** de draai kost hooguit vier tellen, en je bestuurt hem zelf door te slepen. Daarna blijf je hangen zolang je wilt.
3. **Weten is de beloning.** Bij elk ding dat je bezoekt: een korte, ware uitleg in lagen. Eerst een zin (wat zie je), een tik geeft meer (waarom ziet het er zo uit, hoe groot, hoe ver, hoe weten we dat), met tekeningen of getallen naast iets bekends (zoveel keer de zon). Het handelen blijft, maar kort en als manier om het te snappen: je zet een ster aan en ziet waarom hij blauw is.
4. **Landen op een ster, of eigenlijk op een wereld erbij** (op een ster zelf kun je niet staan, dat zeggen we eerlijk). Tik op een willekeurige ster, waar dan ook in het stelsel: je landt op een verzonnen planeet bij die ster en kijkt om je heen. De hemel volgt uit echte gegevens van die plek en wordt uitgelegd: kleur en grootte van de ster (temperatuur naar kleur), hoeveel sterren je ziet (dicht bij de kern of aan de rand), of de band van het stelsel boven je staat, een roze nevel dichtbij (waterstof), een blauwe reus, een rode dwerg, een dubbelster met twee schaduwen, bij de kern een nacht die nooit donker wordt. Een zin zegt waarom: "De lucht is paars, want ..." en die uitleg klopt met hoe licht werkt; wat verzonnen is staat er eerlijk bij (de planeet, de dampkring). De variatie komt uit de combinatie van plek in het stelsel, soort ster, dampkring en ondergrond, dus nooit twee keer hetzelfde, en dezelfde ster geeft altijd hetzelfde uitzicht. Rondkijken met slepen of met de telefoon, stil, zolang je wilt. Een knop bewaart het uitzicht als ansichtkaart.
5. **Eerst het Driehoekstelsel tot het klopt**, maar zo gebouwd dat elk stelsel het krijgt met alleen eigen gegevens (soorten sterren, stof, kern, bijzondere plekken). Zet het daarna aan voor alle elf.
Alle feiten nagezocht, bronnen in stelsel.md. Mooi blijft het belangrijkst. Teksten NL en EN, geen uitroeptekens.

## Titan: grotere verbouwing (27 december)
Woorden van Thijmen: "Titan mag een iets grotere rework, het vliegen is wel leuk maar de lichtbolletjes verzamelen heeft bijna geen functie nu, ook is dat het enige wat er te doen is." Bij het gestreepte parachutedoek met een lichtbol ervoor: "verder op titan kom ik dit soort dingen tegen met een lichtbolletje maar toch ook geen functie, kies voor een van de 2".
**Wat er mis is.** Bijna alles op Titan is hetzelfde: vlieg door een lichtbol, hoor een toon, zoek de volgende. Vliegen is nergens voor nodig behalve om bij de volgende bol te komen.
**Regel vanaf nu.** Geen zwevende lichtbollen meer als opdracht. Een lamp of gloed staat alleen bij iets wat je kunt gebruiken, en dan zie je aan het ding zelf wat je ermee doet. Wat alleen decor is, heeft geen lamp.
**Kern: scheppen, dragen, laten vallen.** Vliegen krijgt gewicht en gevolgen.
- A. *Scheppen:* scheer laag over een meer en je pak vult zich zichtbaar met vloeistof (goud, jade, roze doen elk iets anders). Je wordt zwaarder. Boven iets loslaten met de knop: goud laat uitgedroogde parasolbomen in een paar tellen openklappen tot landingsplek met warme lucht erboven; jade bevriest wat het raakt (een brug, een trap, een val die stilvalt zodat je erachter kunt); roze lokt de dieren.
- B. *Dragen:* pak met je voeten een steen, een zaadbol, een slapend jong of een onderdeel van Huygens, en breng het ergens heen. Zware dingen laten je zakken, dus gebruik je warme lucht, snelheid en hoogte. Stenen breken een korst, een jong hoort bij zijn kudde, drie onderdelen en de parachute maken Huygens weer heel (echte sonde, echt weetje) en dan wijst zijn schotel de grot aan.
- C. *Vaart:* duiken geeft snelheid, optrekken geeft hoogte. Windstromen als zichtbare linten door de kloof en rond de bogen; met genoeg vaart breek je door een ijsgordijn.
- D. *Weer als gebeurtenis:* na een paar minuten trekt een echte methaanbui over: het wordt donker, de wind duwt, bliksem slaat in op de hoogste toppen (gevaarlijk, dus laag blijven of schuilen), en daarna stroomt er een rivier door de kloof, gaan planten open en zijn er plekken bereikbaar die dat eerst niet waren.
- E. *Gevaar:* iets dat in de kloof woont en omhoog hapt als je laag en langzaam vliegt; geen uitleg vooraf, wel tekenen (schaduw, rimpels, stilte). Geraakt worden kost je lading en hoogte.
- F. *Einddoel:* vier dingen (de tuin water geven, Huygens heel, het jong thuis, door de bui) laten de reuzenknop opengaan; daaruit stijgt de reuzenwapper op en je vliegt op zijn rug een ronde over het hele land. Bij een volgend bezoek is Titan blijvend anders: wat je liet groeien staat er nog.
**Maat:** minstens 12 minuten steeds iets nieuws voor een speler die de weg niet kent, zonder dat iets alleen wachten is. Alles in beeld uitgelegd, geen teksten. Botsing op alles, geen zwevende of afgesneden modellen, watervallen niet aankomen (die maakt de waterbouwer). Hooguit 260k driehoeken en 240 opdrachten.

## Gruwels: echt enge monsters (27 december, 09:47)
Woorden van Thijmen bij de oude scherfzwerm op Psyche: "Dit beest is niet eng en heeft geen jumpscare, totaal niet moeilijk voor het moeilijkste level, ga voor echt angstaanjagende monsters, niet een rood lichtje die iets sneller kan lopen."

**Maatstaf: het lege pak** in `sterren/gruwels.js` (sid `scherfzwerm`), met greep `gil` in `grepen.js`. Bekijk het eerst: `python3 sterren-dev/monsterstudio.py <app> uit.jpg scherfzwerm` (vier houdingen: jacht, greep, wachtend, dichtbij). Nieuwe lijven komen als functie in een eigen bestand per bouwer (`gruwels2.js`, `gruwels3.js`), aangemeld via `Jagermodel.NIEUW[sid]`.

**Wat eng maakt:** lijkt op iets bekends en klopt net niet. Te lange ledematen, te veel gewrichten, een mond die te ver opengaat, ongelijke tanden, diepe zwarte kassen met één dof puntje. Stil staan en dan ineens te snel. Eerst iets dat gewoon lijkt, dan pas zien wat het is. **Wat niet:** grote ogen, felle kleuren, gloeiende patronen over het hele lijf, hoorntjes, insect-uit-een-tekenfilm, een lichtbol. Geen bloed, geen naakt, geen kinderen.

**Per monster nodig:** (1) lijf op ware grootte dat van ver een herkenbaar silhouet heeft, (2) een wachtende houding (`j.slp`) die je op het verkeerde been zet, (3) een beweging die niemand anders heeft, (4) een eigen schrikgreep: stilte, dan de klap; geen twee gelijk, (5) een eigen stem in `jagergeluid.js` die iets betekent, geen piepjes, (6) een regel waardoor je hem niet verslaat met alleen wegrennen, maar altijd eerlijk en met twee manieren om weg te komen, (7) `greeptest.py <app> <map> regels <sid>` en `jagersoorttest.py` groen, (8) hooguit 25 duizend driehoeken en 60 tekenopdrachten.

**Verdeling.** Bouwer rots: zwavelgloeier (Io, 10 keer mensgroot), stormrog (Spica), roedel (Antares-achtige sterren). Bouwer ijs: vorstganger (Pluto), spiegelman, trilloper. Daarna de spannende werelden: drukkrab, wachter, ijsduiker, sprinkhaak, nevelrog, pekelworm, pluimslang.

## Ronde versie 69 (27 december, 22:39)
Thijmen: "Begin, verdeel het werk onder meerdere agents zo nodig en maak het goed eng".
Verdeling: **kern** Titan-verbouwing (opdracht hierboven). **rots** drukkrab (Venus), wachter (Callisto), ijsduiker (Europa), roodmantel. **ijs** sprinkhaak, nevelrog, pekelworm, pluimslang, lichtkwal. **stelsel** herstel: scannen, lava, kruipgang, en daarna de machines (maaiwagen, snuffel, zonnerad, klemspin).

Lessen uit de controle van versie 68, gelden voor elk nieuw monster:
- Beoordeel het IN HET SPEL op zijn eigen wereld, op 14 tot 22 meter en in de greep, niet alleen in de studio. Zwart op zwart telt niet: zet hem in `ZICHT` (`jagermodel.js`).
- In de greep vult het gezicht minstens de halve beeldhoogte, niets hangt ervoor, en de klap komt binnen 3 tot 4 tellen. Altijd een echte klap dichtbij, nooit alleen uitdoven.
- Je eigen lamp brandt van dichtbij alles wit: zet `e.lampf` laag tijdens de greep en daarna terug.
- Geen twee grepen hetzelfde, geen kopie van een bestaand gezicht. Elk monster een ander soort angst.
- Geluid door `klanktest.py` (niet te schel, geen piepjes).
- Een wachtende houding die je op het verkeerde been zet, en iets kleins dat al op afstand niet klopt.
- Geen bloed, geen kinderen, geen naakt, geen bestaande figuren uit films of spellen.
