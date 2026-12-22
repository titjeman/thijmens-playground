# Opdracht: Sterrenscanner klaarmaken voor de App Store

Opgesteld op 22 december 2026, na een klantcontrole van de live app op telefoonformaat (390×844, 375×667, plat 844×390 en iPad 820×1180).
Dit bestand is een prompt. Een nieuwe chat leest het en voert er **één blok** van uit.

**Zo start Thijmen een sessie (kopieer dit):**

> Lees in de repo titjeman/thijmens-playground het bestand game-design/OPDRACHT_APPSTORE.md. Doe het eerste blok dat nog niet af is, helemaal, met test. Zet het live, vink het af in het bestand en zeg wat ik op mijn telefoon moet controleren.

---

## 1. Jouw rol
Je bent bouwer én strenge klant tegelijk. De klant heeft een gewone telefoon, kent de app niet, leest geen lange uitleg en gooit een app na één minuut weg als hij hem niet snapt.
Thijmen is productontwerper, geen programmeur. Antwoord in gewoon Nederlands, zeg wat hij moet zien, en eindig met de volgende stap.

## 2. Wat het product moet zijn
Eén app met twee deuren die elkaar versterken:

1. **De kijker.** Richt je telefoon op de hemel en zie wat daar staat, met echte en leerzame uitleg. Werkt volledig zonder het spel.
2. **Het spel, Sterrensmid.** Een ruimtebasis die van jou is en die je elke dag even wilt bijwerken, zoals Hay Day. Je vliegt naar echte werelden om te halen wat je basis nodig heeft.

De verbinding is het unieke punt: **wat vanavond echt aan jouw hemel staat, telt in het spel.** Geen concurrent heeft die combinatie bij onze controle laten zien (alleen Star Walk 2 en Stellarium bekeken).

### Richting van het spel
**De spanning blijft, voor iedereen, vanaf het begin (besluit B24, Thijmen, 22 december 2026).** Een eerder voorstel om standaard zonder jagers te spelen is vervallen. Zonder jager blijft er te weinig over: elke landing is dan scannen, lopen, tikken en teruglopen (zie `EXPEDITIONS.md` §2).

- **De basis is je kamp.** Veilig, warm, van jou. Hier zit het Hay Day-deel.
- **De planeten zijn het bos in het donker.** Je gaat erheen omdat je iets nodig hebt, en je wilt er weer weg.
- De twee maken elkaar sterker: hoe mooier je basis, hoe meer je te verliezen hebt, en hoe enger de tocht, hoe fijner het thuiskomen.
- Voorbeeld dat dit werkt: 99 Nights in the Forest op Roblox, met een kamp dat groeit, grondstoffen halen in gevaarlijk gebied, en een wezen dat je opjaagt. Let op het verschil: dat spel speel je samen, dit is alleen. De spanning moet dus helemaal uit geluid, licht en gedrag komen.
- Voor wie slecht tegen schrikken kan, blijft de bestaande instelling "Rustiger beeld en minder schrik". De jager blijft dan wel.
- De kijker blijft volledig vrij van schrikmomenten.

### Wat verslavend hier wel en niet betekent
Wel: iets dat klaarstaat, een doel dat bijna af is, iets nieuws om te ontdekken, een plek waar je trots op bent.
Niet: betalen om te wachten, straf als je een dag mist, een teller die je kwijtraakt, loterijkisten, valse haast. Dat past niet bij een leerzame app en geeft slechte recensies.

## 3. Werkregels
1. Lees eerst `game-design/README.md`, `DECISIONS.md` en het eind van `sterren-dev/OVERDRACHT.md`. De code wint van elk document.
2. Doe één blok per sessie, in de volgorde die boven de blokken staat. Een half blok live zetten mag niet.
3. Speel wat je maakt zelf op 390×844 én 375×667, met echte tikken, en bekijk de schermbeelden. Code die bestaat is geen bewijs.
4. Oude opslag blijft altijd werken. Verandert er iets aan de opslag, dan komt er een omzetting plus een test met een oude save.
5. Draai vóór elke push: `eerstelandingtest.py`, `nieuwtest.py`, `rooktest.py`, `basistest.py`, `oudtest.py`. Nul fouten, anders niet pushen.
6. Verhoog bij elke wijziging `?v=` in `index.html` en de cachenaam in `sw.js`, allebei naar hetzelfde nummer. `versietest.py` controleert dit.
7. Push **alleen naar `sterrensmid`**, nooit zelf naar `main`. De GitHub Action `Sterrenscanner` draait de tests en zet de versie pas op `main` (live) als alles groen is. Controleer na de push of de Action groen is en of `main` is bijgewerkt.
8. Markeer getallen als *gemeten* of *geschat*. Zeg eerlijk wat je niet kon testen. Een echte telefoon kun jij niet testen.
9. Feiten over de sterrenhemel krijgen een bron. Weet je het niet, dan staat er "onbekend".
10. Kopieer geen beelden, namen of figuren uit Hay Day of andere spellen.
11. Nieuwe tekst schrijf je meteen in het Nederlands én Engels, via `BT.t`.
12. Is een blok af: vink het hier af met datum en bewijs, en werk `DECISIONS.md` en `OVERDRACHT.md` bij.

---

## 4. Wat de klantcontrole opleverde

### Al opgelost op 22 december
| Wat | Hoe erg |
|---|---|
| De allereerste landing crashte op 15 van de 20 werelden ("Deze landing lukte niet") en kostte ook nog brandstof | Kritiek |
| De knop "Testmodus" zou in een App Store-versie voor iedereen zichtbaar zijn, met oneindig alles | Kritiek voor de winkel |
| Beginscherm viel van het beeld als je telefoon plat lag | Hoog |
| Tekst over elkaar in het planscherm (kleine telefoon) en het koepelpaneel (kleine telefoon en iPad) | Hoog |
| Op een telefoon zag je niet waarom een verbetering op slot zat | Middel |
| Rood licht ging bij elke start weer uit | Middel |

### Wat goed is en moet blijven
- De infopagina's: mooie 3D-planeten, korte uitleg eerst, daarna diepte.
- Hemelkalender, avondtour en "zoals nu" bij de maan. Dit is echt nuttig.
- De werelden zelf zien er goed uit, met echte zwaartekracht en temperatuur.
- De basis is leesbaar, warm en heeft een eigen stijl.
- De start is licht: 1,6 MB tot het beginscherm, 2,8 MB tot en met de eerste maanlanding (gemeten).

### Kernproblemen
| # | Probleem | Bewijs |
|---|---|---|
| K1 | Zonder camera kijk je altijd naar de hemel boven Utrecht. Dat staat alleen klein in Instellingen | Gemeten met een bezoeker in Sydney. De app vraagt de locatie alleen via de cameraknop |
| K2 | De app is alleen Nederlands. Zet je Engels aan, dan loopt het door elkaar | Er is geen taalknop. Kijker, uitleg, taken en gebouwen hebben geen Engelse tekst |
| K3 | De basis is te snel uitgespeeld | Bot, 3 × 20 minuten per dag: alle 14 gebouwen staan op dag 5 |
| K4 | Krediet is waardeloos | Bot: 1.669 na dag 2 en ruim 33.000 na dag 30. Alle versieringen samen kosten 1.530 |
| K5 | Daarna is er alleen wachten | De verbeteringen duren samen 170 uur voor gebouwen en 392 uur voor pak en schip, één tegelijk |
| K6 | Geen niveau, geen ervaring, niets dat vrijkomt | Niet aanwezig in de code |
| K7 | Een nieuwe speler heeft op de maan na anderhalve minuut alles in de buurt opgeraapt | Bot zonder kennis: 11 vondsten in 88 tot 111 seconden, drie van de vier keer |
| K8 | Kiest hij daarna een mooie wereld, dan is hij binnen één tot drie minuten dood | Bot zonder kennis: Venus 49 tot 50 s, Europa 55 tot 136 s, Titan 96 s, Ganymedes 169 s |
| K8b | De jager is nu een plotselinge dood, geen achtervolging | Bot die niet reageert, vanaf de derde vlucht, 18 landingen: 9 keer gegrepen, 3 keer doodgevroren, 6 keer thuis. Tussen het begin van de jacht en het einde zat op Mars, Europa en Ganymedes maar 1 tot 6 seconden |
| K8c | Op de maan werkt het wel | Bot: 4 van de 4 keer opgejaagd tot op 1 tot 4 meter, en 4 van de 4 keer thuis. Dit is het gevoel dat elke wereld nodig heeft |
| K9 | Niets haalt je terug naar de app | Geen meldingen als iets klaar is of als er iets aan de hemel gebeurt |
| K10 | Geen vangnet tegen kapotte versies | Alles gaat direct live. De crash hierboven stond live en geen test zag hem |
| K11 | Voortgang staat alleen in de browseropslag | Weg bij opschonen of een nieuwe telefoon. Er is alleen een code om over te typen |
| K12 | Niemand heeft het op een echte telefoon goed doorgespeeld | Staat zo in `game-design/README.md` |

---

## 5. De blokken

**Volgorde: 1, 2, 3, 4, 7, 5, 6, 8, 9, 10.** Eerst betrouwbaar, dan een goede eerste minuut, dan spanning, dan het Hay Day-deel, dan de winkel. Alle blokken horen bij de eerste versie.

### ☑ Blok 1. Vangnet
**Af op 22 december 2026** (technisch getest, nog niet op een echte telefoon bekeken). Bewijs:
- Branch `proef-kapot` met de oude landingscrash erin: `eerstelandingtest` rood, `main` bleef staan ([run 51065073736](https://github.com/titjeman/thijmens-playground/actions/runs/51065073736)).
- De vijf vaste tests, `fouttest.py`, `versietest.py` en `laadtest.py`: nul fouten. `tochttest.py`: 12 van 12 landingen uitgespeeld, waarvan 3 op Europa zonder post.
- Publiceren loopt via `sterrensmid`: alleen groen gaat naar `main`. Een push rechtstreeks naar `main` slaat dit over, dus die doen we niet meer.
- **Open voor Thijmen:** het mailadres voor meldingen invullen in `sterren/fouten.js` (regel `const MAIL`). Tot dan opent de mail zonder ontvanger.

**Waarom:** K10. Zonder dit breekt elke nieuwe ronde weer iets.
- Maak een GitHub Action die bij elke push de vijf tests uit regel 5 draait op een kopie van `sterren/`. Tests gebruiken nu vaste paden zoals `/home/claude/app` (49 bestanden); laat de vijf vaste tests een map als argument aannemen.
- `tochttest.py` struikelt sinds ronde 20 soms op landingen zonder post of palen (`q[0]` bestaat dan niet). Repareer de test.
- Laat GitHub Pages pas publiceren als de tests groen zijn.
- Ruim `sterren-dev/` op: oude `patch*.py`, `test2.py`, `ronde3.py` en dergelijke naar een map `oud/`. Repareer `veldtest.py` of haal hem weg.
- Vang fouten bij spelers op: bewaar de laatste 20 fouten met versienummer op het toestel, en maak in Instellingen een knop "Fout melden" die een mail klaarzet. Er gaat niets vanzelf weg.
- Zet het versienummer onderaan Instellingen.

**Klaar als:** een expres kapotte versie op een testbranch rood wordt en niet live komt.

### ☑ Blok 2. De kijker klopt voor iedereen
**Af op 23 december 2026** (technisch getest). Bewijs: `kijkertest.py` vergelijkt Jupiter, Sirius en Orion boven Sydney, New York en Wierden met PyEphem, onder 1 graad. Stellarium was hier niet te draaien. Notities: `rework/kijker.md`.

**Waarom:** K1. Een sterrenapp die de verkeerde hemel toont, is stuk.
- **Locatie.** Vraag er ook om bij "Zonder camera rondkijken", met één zin uitleg vooraf. Zegt iemand nee: laat een stad kiezen uit een ingebouwde lijst van ongeveer 500 wereldsteden. Breedtegraad en lengtegraad typen gaat naar "Geavanceerd".
- Toon altijd klein in beeld voor welke plek de hemel geldt ("Hemel boven Enschede"). Tik erop om te wijzigen.
- Schat de eerste plek uit de tijdzone van de telefoon, niet standaard Utrecht.
- **Overdag.** Nu staat er "Het is dag", maar je ziet een donkere hemel. Maak er een keuze van: "Zo ziet het er vanavond om 21:00 uit" en "Nu".
- **Kompas.** Laat zien hoe zeker de richting is (goed, matig, onbekend). Bij matig: korte uitleg met een achtje draaien, en daarna uitlijnen op de maan of een heldere ster.
- **Scan-knop.** Een nieuwe gebruiker weet niet dat je ook gewoon kunt tikken. Eén keer een tip: "Tik op een ster of richt de ring".
- **Zoeken.** "noorderlicht", "vallende sterren" en een typefout als "jupitr" geven nu niets. Voeg onderwerpen toe die naar de juiste pagina of kalender leiden, en zoek met kleine typefouten.
- **Sterrenbeelden.** 56 van de 88 hebben nog geen eigen tekst en geen "zo herken je hem". Vul ze, eerst alle die vanuit Nederland te zien zijn. Elk met: vorm in gewone woorden, beste maand, helderste ster, één verhaal.
- **Ruimtestation.** Als de gegevens niet laden, zeg dan wanneer ze voor het laatst zijn opgehaald. Zoek op "ISS" moet altijd het station geven, ook zonder verbinding.
- **Nachtstand.** Rood licht moet over alles heen vallen, ook over infopagina's en kaarten, en ook de helderheid verlagen.
- **Plat houden.** De kijker moet ook goed werken als de telefoon plat ligt.

**Klaar als:** een test met Sydney, New York en Wierden overal de juiste sterren toont, vergeleken met Stellarium voor Jupiter, Sirius en Orion (afwijking onder 1 graad), met en zonder locatietoestemming.

### ◐ Blok 3. De eerste vijf minuten
**Gebouwd op 23 december 2026.** Bot zonder kennis: Mars 10, Europa 10 en Titan 6 van 10 levend thuis (`rework/tocht_voor.json`, `rework/tocht_na.json`). **Open:** drie echte mensen die zonder hulp hun tweede landing starten.

**Waarom:** K7, K8. Hier beslist de klant.
- **Beginscherm.** Twee knoppen blijven. Zet eronder in één regel wat je krijgt als je terugkomt ("Vanavond: Jupiter en Mars, vanaf 20:00").
- **Eerste keer in de basis:** één gerichte vinger, geen leeswerk. Volgorde: oogsten, iets aanzetten, bestelling leveren, eerste beloning. Dit moet binnen 60 seconden drie keer iets opleveren. Pas daarna de eerste landing.
- Berichten mogen nooit de knoppen of teller bovenin bedekken (gebeurt nu: "Tik op de kas" valt over krediet en Hemel).
- **Voor de landing** staat nu een kaart met acht stukken tekst. Maak er drie getallen en één doel van. De rest zit achter "Meer over de maan".
- **Eerste maanlanding als klein avontuur** van 3 tot 5 minuten: iets oprapen, één plek vinden die indruk maakt (Apollo-lander, grot, de aarde boven de horizon), één keuze, en terug. Leg de eerste vondsten verder uit elkaar en laat iets zichtbaars in de verte lokken.
- **Eerste eigen keuze.** De speler mag overal heen, maar het planscherm zegt in gewone taal wat er gebeurt: "Met dit pak ongeveer 50 seconden. Alleen voor durfals." Zet Mars bovenaan als aanrader.
- **De eerste schrik komt op de maan**, op de tweede vlucht, en loopt goed af. Dat werkt nu al, dus niet slopen.
- **Kou mag niet eerder winnen dan de spanning.** Met het beginpak heb je op Europa 100 seconden en op Titan 75. Geef een nieuwe speler op elke wereld minstens 3 minuten voor de omgeving hem doodt, behalve op Venus en Pluto.
- B7 blijft gelden: het spel vertelt niets over jagers.
- Leg zuurstof, stroom en warmte uit op het moment dat ze voor het eerst belangrijk worden, niet vooraf.

**Klaar als:** de bot zonder kennis (`sterren-dev/nieuweling.py`) op Mars, Europa en Titan in minstens 5 van 10 tochten levend terugkomt, nooit binnen 90 seconden dood is, en drie echte mensen zonder hulp hun tweede landing starten.

### ◐ Blok 4. Bediening op een gewone telefoon
**Gebouwd op 23 december 2026.** Basis en planscherm rechtop, landingen plat, keuze "Basis plat" in Instellingen, `schermtest.py` voor alle schermen, meetstand `?meet`. **Open:** `?meet`-cijfers van twee echte telefoons.

**Waarom:** Thijmen wil dat het op een normale telefoon werkt.
- Loop elk scherm na op 375×667, 390×844, 430×932 en iPad, rechtop en plat. Maak een script dat overlappende tekst, afgekapte tekst en knoppen kleiner dan 44 punten meldt.
- Tekst minimaal 14 punten, belangrijke getallen 16. Eenheden als "sievert per dag" zeggen een klant niets: gebruik "veilig", "let op", "gevaarlijk" en zet het getal achter een tik.
- **Rechtop blijven.** Het spel kantelt nu een kwartslag. Voor de landing is dat goed. Zorg dat de basis ook rechtop met één hand werkt, want daar kijk je vijf keer per dag even in. Dit is de belangrijkste aanpassing voor het Hay Day-gevoel.
- Zet Scan en Spring op pictogram plus woord. Maak linkshandig spelen mogelijk (spiegelen).
- iPhones trillen niet via de browser. In de app gaat dat via Haptics (blok 8).
- Respecteer de tekstgrootte van de telefoon, "minder beweging" en genoeg contrast. Elke knop heeft een naam voor VoiceOver, minstens in de kijker.
- **Snelheid.** Bouw een meetstand (`?meet`) die beelden per seconde, geheugen en laadtijd toont en als tekst kopieert. Doel: 30 beelden per seconde of meer op een telefoon van vier jaar oud, laden onder 8 seconden, na 20 minuten niet merkbaar trager. Laat de beeldkwaliteit zich hierop aanpassen. De zwaarste sterplaneet zit rond 700.000 driehoeken per beeld (gemeten, zie OVERDRACHT ronde 18); breng dat onder 450.000.

**Klaar als:** het script nul meldingen geeft en Thijmen `?meet`-cijfers van minstens twee echte telefoons heeft doorgegeven.

### ☑ Blok 5. De basis wordt de reden om terug te komen
**Af op 23 december 2026** (technisch getest). Bewijs: `rework/bot30.json`, elke dag minstens één nieuw ding, niveau 25 op dag 30. Marsbasis is uit de eerste versie gehaald, wie hem had houdt het voordeel. Notities: `rework/basis.md`.

**Waarom:** K3 tot en met K6. Dit is het Hay Day-deel.

**a. Aanraken.** Oogsten en planten door met je vinger over de bedden te vegen. Elk vak groeit zichtbaar in stappen. Alles wat klaar is, beweegt een beetje. Alles in het beeld zelf, zo min mogelijk panelen.

**b. Niveau en ervaring.** Eén ervaringsbalk linksboven. Ervaring krijg je voor oogsten, leveren, landen, een nieuwe vondst en **een ster scannen met de echte camera**. Niveau 1 tot en met 30. Elk niveau geeft iets zichtbaars: gebouw, recept, vak, versiering of verhaaltje. Niveau 5 binnen het eerste uur, niveau 10 na ongeveer 3 dagen, niveau 20 na ongeveer 3 weken (doelen, bijstellen met de bot).

**c. Langere ketens.** Nu zijn er 2 productiegebouwen en 7 recepten. Ga naar 5 gebouwen en ongeveer 20 recepten, waarbij de een de ander voedt. Voorstel:
| Gebouw | Maakt van | Producten |
|---|---|---|
| Kas | water, licht | algen, sla, aardappel, katoen, zuurstof |
| Keuken | oogst | soep, brood, ruimtemaaltijd |
| Smelterij | ijzer, silicium | platen, glas, staal, legering |
| Werkplaats | platen, glas, katoen | filter, lamp, kabel, zonnecel |
| Lab | vondsten | monsters, meetgegevens, lens |

Groente en maaltijden zijn op 20 december geschrapt omdat ze nergens voor dienden. Ze komen alleen terug met een doel: bemanning, bestellingen en proviand voor lange tochten. Lukt dat niet logisch, kies dan andere producten.

**d. Tijden voor elk moment.** Nu is er vooral 2 tot 10 minuten en daarna 10 tot 24 uur. Vul het midden: 1 tot 5 minuten (terwijl je kijkt), 30 minuten tot 2 uur (tussendoor), 4 tot 8 uur (nacht of werkdag). Beperk de langste bouwtijd tot 12 uur. Geef een tweede bouwrobot op niveau 8.

**e. Opslag met grenzen.** De silo heeft een maximum dat je vergroot. Dat geeft keuzes. Er bederft nooit iets.

**f. Klanten met een gezicht.** Bestellingen komen van herkenbare bemanningen op Mars, Europa en Titan, met een eigen karakter en korte berichtjes. Af en toe landt er iemand op je platform. Eén grote vrachtraket per dag met 6 tot 9 kisten en een betere beloning als hij vol vertrekt. Vertrekt hij halfvol, dan krijg je gewoon wat je leverde.

**g. Krediet krijgt waarde.** Maak de basis van jou: verplaatsen, paden, lampen, vlaggen, planten, kleuren, minstens 40 versieringen van 20 tot 5.000 krediet, uitbreiding van het terrein, en een museum waar je vondsten echt staan. Stel lonen en prijzen bij tot een speler op dag 30 tussen 500 en 3.000 krediet over heeft (bot).

**h. Leven.** Bemanning loopt rond, robotje rijdt, raket stijgt op, aarde draait boven de horizon. Geef de robot een naam die de speler kiest.

**i. Afmaken.** De Marsbasis heeft zes gebouwen zonder echte werking. Maak hem af of haal hem uit de eerste versie. Niets halfs in de winkel.

**Klaar als:** de bot 30 dagen speelt en elke dag minstens één nieuw ding krijgt, nooit langer dan 2 sessies niets nieuws ziet, en een grafiek dat laat zien (niveau, krediet en nieuwe dingen per dag).

### ☑ Blok 6. Echte hemel en spel worden één
**Af op 23 december 2026** (technisch getest). Bewijs: `hemeltest.py` met vaste datums in Wierden en Sydney. Notities: `rework/hemel.md`.

**Waarom:** dit maakt de app anders dan alle andere.
- **Vanavond telt.** Staat Jupiter boven je huis, dan geven tochten naar zijn manen dubbele buit. Die regel bestaat al, maar het planscherm laat hem niet zien. Zet hem erin met een sterretje en de uitleg "Staat nu boven jouw huis".
- **Scan met de camera** levert ervaring en sterrenlicht op, één keer per object per avond. Laat na elke echte scan een kleine beloning zien met de knop "Naar je basis".
- **De echte maan.** De zon staat boven je maanbasis zoals hij daar nu echt staat: twee weken licht, twee weken donker. Zonnepanelen leveren daarop, accu's vangen de nacht op. Leerzaam en uniek. Straf de speler niet: de nacht geeft andere voordelen, zoals een betere telescoop.
- **Kalender wordt evenement.** Bij Perseïden, Geminiden, een verduistering of een volle maan dichtbij is er iets bijzonders in het spel, zoals sterrenstof op je terrein. Alles komt uit de bestaande hemelkalender.
- **Sterrenboek.** Eén verzameling voor beide kanten: 88 sterrenbeelden, planeten, manen, nevels. Zelf gezien, bezocht en onderzocht zijn drie stempels.
- **Terugweg.** Elke wereld in het spel heeft een knop naar zijn echte infopagina, en andersom.
- Uitleg over sterren zit nooit op slot achter het spel.

**Klaar als:** je vanuit "scan Jupiter" in drie tikken op Europa kunt landen en ziet waarom vanavond extra loont.

### ◐ Blok 7. Spanning en een reden om te gaan
**Gebouwd op 23 december 2026.** De jacht in vier stappen, drie soorten tochten, reden per wereld, fotostand. Kortste tijd van jacht tot greep bij de bot: 8,9 tellen. Notities: `rework/tocht.md`. **Open:** wat echte spelers navertellen.

Doe dit blok **vóór blok 5**. Een mooie basis heeft geen zin als de tochten saai of oneerlijk zijn.

**Al gebouwd op 22 december 2026 (technisch getest, nog niet gespeeld):**
- Aankondiging: licht hapert, geluid, daarna 8 seconden waarin de jager nadert en dreigt maar niet kan grijpen (`WACHT` in `jagers.js`).
- Eerste greep: je komt los bij de lander, je spullen blijven liggen. Tweede greep is het einde. Schubpantser geeft één kans extra. In de zware stand is de eerste greep meteen het einde.
- Langer blijven: na 75, 145, 220 en 300 tellen breekt er een steeds grotere ader open, en de jager merkt je steeds eerder op (`langer` in `expeditie.js`).
- Eindscherm: hoe vaak je ontkwam, tot op hoeveel meter, en hoeveel tochten je op rij levend thuiskwam, met record.
- Kou en hitte werken op je lichaam 60% langzamer, behalve op Venus en Pluto.
- Gemeten met `nieuweling.py ... 2 kijkt`: 13 van 13 keer levend thuis op Maan, Mars, Europa, Titan en Ganymedes, 9 keer ontkomen aan een jacht en 2 keer één keer gegrepen. Deze bot gaat terug bij kou, maar reageert niet op de jager.

**Nog te doen:** stap 2 hieronder (hem eerst even zien), c, d en e, en bijstellen na echt spelen. Kans is dat het nu te makkelijk is: dan `WACHT` naar 6.

**a. Van plotselinge dood naar achtervolging (K8b).** Elke jacht krijgt vier stappen:
1. *Er klopt iets niet.* Geluid valt weg, je lamp flikkert, stof beweegt, sporen op de grond. 10 tot 30 seconden.
2. *Je ziet hem even.* Ver weg, half achter een rots, en dan weg.
3. *Hij komt.* Minstens 8 seconden tussen het begin van de jacht en de eerste greep, ook als je pas laat reageert.
4. *Net ontsnapt of gegrepen.* De eerste greep is niet het einde: je raakt je rugzak kwijt of je pak scheurt, en je krijgt één kans om weg te komen. De tweede greep is het einde.

Test per jager dat er altijd minstens één manier is om te ontkomen die je met kijken en luisteren kunt ontdekken.

**b. Nog één ding pakken.** Hoe langer je blijft, hoe beter de vondsten en hoe actiever de jager. De speler kiest zelf wanneer hij teruggaat. Maak dit voelbaar met geluid en licht, niet met een teller.

**c. Een reden per wereld.** Elke wereld heeft iets dat je basis echt nodig heeft en dat je nergens anders haalt, plus één plek die je gezien moet hebben. Zet in het planscherm in één zin waarom je zou gaan, zonder de jager te verklappen.

**d. Thuiskomen is een beloning.** Rustige muziek, warm licht, je vondsten worden zichtbaar uitgeladen, bemanning reageert. Laat op het eindscherm zien hoe dichtbij hij was.

**e. Zonder jager moet het ook boeien.** Speel elke wereld een keer met de jager uit (alleen als test). Is hij dan binnen twee minuten saai, dan mist hij een eigen bezigheid. Horror mag een saaie wereld niet verbergen.

**Klaar als:** de bot zonder kennis op geen wereld binnen 8 seconden na het begin van de jacht gegrepen wordt, en 3 van 5 echte spelers uit zichzelf een ontsnapping navertellen.

#### Variatie
**Waarom:** in `GAME_VISION.md` §6 staat al: elke landing is dezelfde lus.
- Een bestelling of bemanning geeft een reden voor een tocht: ophalen, redden, fotograferen, meten, iets neerzetten.
- Bouw drie soorten die echt anders spelen: **verzamelen** (kort, 3 min), **ontdekken** (één bijzondere plek, 6 min), **expeditie** (kern en grot, 15 min, de zwaarste).
- Geef elke wereld één ding waar mensen over praten: vliegen op Titan, geiser op Europa, tijgerstrepen op Enceladus. Veel bestaat al. Zorg dat een speler het in de eerste twee minuten ziet.
- Fotostand: een mooi beeld maken en bewaren of delen. Geen quiz.
- Stap 1.3 uit de oude roadmap hoort hier: rugzak per grondstof gegroepeerd.
- Nieuwe jagers, signaal en verhaal wachten tot na de eerste versie.

**Klaar als:** vijf testers na drie tochten uit zichzelf drie verschillende dingen vertellen.

### ☐ Blok 8. Van website naar echte app
**Waarom:** Apple weigert apps die niet meer zijn dan een website in een jasje (richtlijn 4.2). Alles moet in de app zelf zitten en de telefoon echt gebruiken.
- Gebruik **Capacitor** in een eigen map of repo. Alle bestanden zitten in de app, niets wordt als code van internet geladen.
- Dit gebruikt de telefoon echt: camera, locatie, kompas, trillen, lokale meldingen, delen, schermstand per scherm, opslag met reservekopie.
- **Zeker aanpassen:**
  | Nu | In de app |
  |---|---|
  | Voortgang in localStorage | Bestand via Filesystem of Preferences, dat in de iCloud-reservekopie zit. Oude opslag eenmalig overnemen. Kopie blijft |
  | Service worker `sw.js` | Uit, bestanden zitten al in de app |
  | `navigator.vibrate` | Haptics, werkt nu niet op iPhone |
  | Gekantelde weergave via CSS | Echte schermstand via ScreenOrientation, CSS-kanteling uit |
  | `history.back` als terugknop | Controleren met veegbeweging vanaf de rand en met Android-terugknop |
  | Links naar `titjeman.github.io` en `target=_blank` | Eigen scherm of in-app browser |
  | Testmodus | Alleen in ontwikkelversies. `proef.js` controleert het protocol al: bewijs het in een echte build |
- **Uitzoeken op een echt toestel, niet aannemen:** werkt de camera binnen de app, komt het kompas door (`webkitCompassHeading`), hoe vaak vraagt iOS toestemming, werkt geluid met de stilteknop aan, laden CelesTrak en wheretheiss.at vanuit de app, blijft 3D werken na wisselen van app. Werkt het kompas niet goed, gebruik dan een native plugin voor de kijkrichting.
- **Meldingen (K9), alleen als iemand ja zegt:** oogst klaar, gebouw klaar, ruimtestation komt over, mooie avond. Maximaal één per dag voor het spel. Vraag er pas om na de eerste oogst, nooit bij de start.
- Bouwen kan op Thijmens Mac. Controleer eerst of die Xcode 26 aankan. Zo niet: bouwen via een clouddienst.

**Klaar als:** de app via TestFlight op Thijmens iPhone staat, in vliegtuigstand volledig speelt, en voortgang een herstart en een update overleeft.

### ☐ Blok 9. Rechten, privacy en taal
- **Licenties, blokkerend.** Kaarten van maan, Mercurius, Mars, Venus, aarde, Callisto, Europa en de ringen zijn verspreid onder GPL. Dat past slecht bij de App Store. Vervang ze door kaarten rechtstreeks van NASA of USGS en noteer per bestand bron, link en voorwaarden. Controleer elke bron apart, want niet alles van NASA-missies is vrij voor commercieel gebruik.
- **HYG-sterrendata en foto M13** zijn CC BY-SA. Beslis per stuk: vervangen (bijvoorbeeld door de Hipparcos-catalogus zelf) of naamsvermelding plus het afgeleide databestand onder dezelfde licentie delen.
- Maak een nette bronnenpagina in de app in plaats van een tekstbestand.
- **Privacy.** `PRIVACY.md` gaat over YouTube-uploads, niet over deze app. Schrijf een eigen beleid in Nederlands en Engels op een vaste webpagina: locatie en camera blijven op het toestel, geen account, geen reclame, welke diensten satellietgegevens leveren. Klopt de code daarmee, dan kan het privacylabel "geen gegevens verzameld" zijn. Controleer dat.
- **Toestemmingsteksten** voor camera, locatie en beweging, in beide talen, met wat de gebruiker ervan heeft.
- **Openbare repo.** Er staan taak-id's, mappaden van Thijmens pc en plannen in. Zet de app in een eigen repo en haal dit soort informatie eruit.
- **Engels.** Haal alle vaste zinnen uit `app.js`, `teksten.js`, `werelden.js`, `diepte.js`, `heelal.js`, `avond.js`, `kalender.js`, `tour.js`, `extra.js`, `onderweg.js`, `reis.js`, `loop.js`, `smid.js`, `mineralen.js`, `wezens.js` en `basis.js` naar één systeem. Volg de taal van de telefoon, met een knop in Instellingen. Namen van sterren en sterrenbeelden volgens Engels gebruik. Laat `teksttest.py` in het Engels lopen en Nederlandse woorden melden.
- Ingesproken stemmen zijn alleen Nederlands. In het Engels: stemmen uit, tekst aan.
- **Leeftijd.** Vul de vragenlijst van Apple eerlijk in. Met jagers en schrikmomenten wordt het hoger dan de 4+ van Star Walk 2. Dat is de prijs van de horror. Reken erop dat scholen en ouders van jonge kinderen afvallen. Zet hem niet in de categorie Kinderen, en noem de schrikmomenten in de omschrijving.
- **Naam.** Controleer of "Sterrenscanner" en "Sterrensmid" vrij zijn in de App Store, bij het BOIP en als webadres. Kies ook een Engelse naam.

**Klaar als:** elk bestand in de app een regel heeft in de bronnenlijst zonder open vragen, en een Engelse testronde nul Nederlandse zinnen vindt.

### ☐ Blok 10. Testen en indienen
- **Vijf echte spelers** met `sterren-dev/SPELERTEST.md`, bijgewerkt voor de basis. Kijk mee, help niet.
- Laat ze daarna een week de TestFlight-versie houden. Vraag op dag 1, 3 en 7 of ze hem open hebben gehad en waarom.
- **Grens om in te dienen:** 0 crashes, 4 van 5 snappen de eerste vijf minuten, 3 van 5 openen hem op dag 3 uit zichzelf.
- Los eerst op wat zij noemen. Bouw geen nieuwe dingen.
- **Winkelpagina** in twee talen: icoon, naam, ondertitel, omschrijving, zoekwoorden, 6 schermbeelden (kijker, Jupiter, basis, landing, kalender, verzameling), korte video van echt spel. Beeld 1 toont de camera op de hemel, beeld 3 de basis.
- **Voor de keurder:** uitleg dat de kijker binnen werkt zonder camera, en hoe je in twee tikken in het spel komt.
- Hulppagina met mailadres.
- **Google Play** kan met dezelfde code. Een nieuw persoonlijk account moet eerst 14 dagen testen met minstens 12 mensen. Begin daar vroeg mee.

**Klaar als:** de app is goedgekeurd.

---

## 6. Geld
- **Versie 1.0 is gratis, zonder reclame en zonder aankopen.** Reden: er is nog geen enkel cijfer over of mensen terugkomen, en elke aankoop maakt de keuring zwaarder.
- **Versie 1.1, pas als minstens 3 van de 10 mensen na een week terugkomen (streefgetal, geschat):** één eenmalige aankoop. Richtprijs € 3,99 tot € 4,99 (geschat). Star Walk 2 Pro kost in de VS $ 2,99, met losse onderdelen erbij van $ 0,99 tot $ 2,99 (opgezocht op 22 december 2026). Koper krijgt extra versieringen, een tweede basisstijl en extra sterrenbeeldverhalen.
- Nooit te koop: tijd overslaan, brandstof, krediet of een voorsprong.
- In recensies van Star Walk 2 klagen kopers dat ze na betalen nog eens moesten betalen. Eén eerlijke aankoop is een verkoopargument.

## 7. Wat alleen Thijmen kan doen
| Wanneer | Wat |
|---|---|
| Nu | Vijf landingen op zijn eigen telefoon spelen en opschrijven waar hij vastliep of zich verveelde |
| Voor blok 8 | Nakijken welk model Mac hij heeft en of Xcode 26 erop past |
| Voor blok 8 | Apple-ontwikkelaarsaccount aanvragen ($ 99 per jaar). Dit duurt soms even, dus begin op tijd |
| Voor blok 9 | Beslissen welk adres en telefoonnummer in de winkel mogen. Met een eenmanszaak ben je waarschijnlijk handelaar volgens de Europese regels, en dan toont Apple adres, telefoon en e-mail openbaar. Een postbusadres mag |
| Voor blok 10 | Vijf testers voor iPhone, en twaalf als Android erbij komt |

## 8. Samen spelen (multiplayer)
**Besluit (voorstel): niet in versie 1.0, wel in stappen erna.** Geld is niet het probleem, werk en risico wel.

**Kosten.** Reken met Cloudflare Durable Objects, prijzen opgezocht op 22 december 2026: gratis 100.000 verzoeken en 13.000 GB-seconden per dag, 20 berichten tellen als 1 verzoek. Twee spelers die elk 10 berichten per seconde sturen, kosten ongeveer 3.600 verzoeken per uur. Dat is ongeveer 27 speeluren met z'n tweeën per dag gratis (berekend, niet getest). Daarna het betaalde plan vanaf $ 5 per maand.

**Werk (geschat).**
| Stap | Wat | Omvang | Wanneer |
|---|---|---|---|
| 1 | Elkaars basis bezoeken met een code, een cadeau achterlaten, records van vrienden zien | 2 blokken | Eerste update |
| 2 | Rugzakken van echte andere spelers vinden op een wereld, en die terugsturen | 1 tot 2 blokken | Eerste update |
| 3 | Met z'n tweeën op tocht, via een uitnodigingslink | 8 tot 12 blokken | Alleen als stap 1 en 2 veel gebruikt worden |

**Waarom stap 3 zo groot is:** landschap, klussen en jager gebruiken nu op elk toestel een ander toeval. Alles moet eerst op vaste getallen draaien, één toestel of server moet de jager besturen, en wegvallende verbinding, vals spelen, oude versies en twee keer zo veel testen komen erbij.

**Regels:** geen chat met onbekenden, alleen vrienden via code of link, en vaste gebaren in plaats van tekst. Dat houdt de keuring en de leeftijdsgrens eenvoudig. Het spel blijft altijd alleen en zonder internet te spelen.

**Nu al rekening mee houden, kost bijna niets:** gebruik bij nieuwe onderdelen op een landing één toevalsbron met een vast begingetal (`s.toeval`) in plaats van `Math.random`.

## 9. Niet doen vóór de eerste versie
Nieuwe jagersoorten, het signaal en de verhaallijn, meer werelden, samen spelen, accounts, ranglijsten, een eigen server, reclame. De spullen in `ROADMAP.md` fase 1.4 tot en met 5 schuiven door naar na de lancering, behalve 1.3.

## 10. Eindcontrole als klant
Loop dit na op een echte telefoon met een lege installatie. Elk punt is ja of nee.
1. Ik snap binnen 10 seconden wat de app doet.
2. Ik zie de juiste hemel voor mijn plek, ook zonder camera.
3. Ik richt op een heldere ster en krijg de goede naam.
4. Binnen een minuut in het spel heb ik drie keer iets gekregen.
5. Mijn eerste landing maakte indruk en ik kwam levend terug.
6. Ik weet wat ik morgen ga doen.
7. Geen scherm had tekst die over elkaar viel of te klein was.
8. Na 20 minuten is de telefoon niet heet en het spel niet traag.
9. Alles werkt in vliegtuigstand.
10. Ik sluit de app midden in een landing en raak niets kwijt.
11. Nergens staat testmodus, een foutcode of een halve zin.
12. In het Engels zie ik geen Nederlands woord.

Tien of meer keer ja: indienen. Anders terug naar het blok waar het misging.
