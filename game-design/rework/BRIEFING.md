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
