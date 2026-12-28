# Werkplan: vijf pakketten die tegelijk kunnen

Onderbouwing staat in `CEO_ANALYSE.md`. Liever deze lijst echt goed dan meer erbij: geen nieuwe werelden, geen herbouw.

## Regels voor iedereen
- Wijzig alleen bestanden uit je eigen lijst. Heb je iets nodig in een bestand van een ander, gebruik dan de afgesproken haak hieronder.
- **`veld.js` is van pakket A, `index.html` en `sw.js` van pakket B.** Maak je een nieuw script, meld dan de naam en de plaats. De hoofdsessie zet de tag en de regel in lijst `B` erbij en verhoogt versie en cachenaam bij het samenvoegen.
- Besluiten blijven gelden: geen tekst of hint over jagers (B7), niets op slot (B2), basis veilig (B12), jagers standaard aan (B24), geen takenlijst (B8), oude opslag blijft werken, teksten in Nederlands en Engels.
- Doe werk van boven naar beneden. Niet af is niet erg, half wel.
- Meten: `python sterren-dev/prestatiemeet.py <map> <uit.json> werelden p:Mars,s:24608 4`. Draai snelheidsmetingen alleen. Het veld `ijk` is een vast rekensommetje: vergelijk voor en na alleen als dat getal ongeveer gelijk is. Aantallen zijn altijd te vergelijken.
- De bestaande tests hebben Linux-paden (`/usr/bin/google-chrome`, `/tmp`) en draaien niet zo op Windows. Pas in je eigen kopie het pad aan of laat ze in GitHub Actions lopen.

## Haken tussen pakketten
| Haak | Wie maakt | Wie gebruikt | Afspraak |
|---|---|---|---|
| `window.Vertrek?.speel(s, klaar)` | E, nieuw bestand `vertrek.js` | A roept hem aan in `einde` bij `goed` of `op`, voor de uitslag | Bestaat hij niet, dan direct de uitslag. `klaar` wordt altijd binnen 6 s aangeroepen. |
| `s.camVrij = true` | C, tijdens boren | A | Camera kiest een kant zonder boorpoot en volgt niet vanzelf. |
| `Scherm.W()/H()` | A | allen | Zelfde naam, nu een onthouden waarde. |
| `Grond.blokvorm(T, z, detail)` | bestaat | C, D | Derde waarde is het detail, standaard 8 (1.620 driehoeken). Detail 3 geeft 320, detail 4 geeft 500. A verandert de standaard niet. |

---
## Pakket A: Vloeiend
**Bestanden:** `veld.js`, `kwaliteit.js`, `scherm.js`, `laden.js`, `grond.js`, `rotsen.js`, `mineralen.js`, `klank.js`, `stappen.js`, `bundel.js`

1. **Schaduw nooit meer omzetten tijdens een landing.** `castShadow` ligt vast vanaf het laden. Bij zakken: `shadow.autoUpdate=false` of een lagere verversing. Aantal lampen en schaduwen blijft gelijk. Let op de plekken `veld.js:137` en `:141`.
2. **Schermmaat onthouden**, bijwerken bij `resize`, draaien en wissel van `spel`/`op`. Let op de iPhone-uitzondering in `scherm.js`.
3. **Scherpte alleen omlaag als de videochip traag is.** Is de eigen rekentijd per beeld het grootste deel, laat de scherpte dan staan. Nooit onder 1,0 op automatisch.
4. **Bodem in tegels op kleine werelden** (nu 96.800 altijd). Doel onder 45.000 getekend. Geen kieren, voeten blijven op de grond.
5. **Laden in stukken** met een beeld ertussen, `checkShaderErrors=false`, alles vertalen voor het gordijn opengaat, ook dingen die later verschijnen.
6. **Camera komt vanzelf zacht achter je** na ongeveer een seconde lopen zonder kijkduim. Niet bij achteruit weglopen van een jager, en uit te zetten door zelf te kijken.
7. **Lichtzuil vervaagt** binnen 8 meter en is weg binnen 3 meter.
8. Oppakken: stukjes vliegen naar je toe. Haak naar `Vertrek`.
9. **Engels** voor de keuzemomenten die in `veld.js:29-44` nog alleen Nederlands zijn (volgens de overdracht 13).

**Klaar als:** `schaduw`-meting geeft 0 nieuwe programma's op Mars, Io, 71683 en Pluto; `kantel` onder 1% van de rekentijd; Mars en Maan onder 170k driehoeken midden; geen beeld boven 1 s bij laden met 4x en rustige laptop; beelden voor en na van dichtbij gelijkwaardig.
**Tests:** `rooktest`, `eerstelandingtest`, `tiktest`, `vasttest.py diep`, `beeldtest`, `woordentest`, `klanktest`, `geluidlooptest`.
**Risico:** schaduw die stilstaat naast een lopende astronaut valt op. Ververs dan om de paar beelden in plaats van nooit. Tegels kunnen kieren geven.

## Pakket B: Snel spelen
**Bestanden:** `index.html`, `sw.js`, `app.js`, `opening.js`, `opening.css`, `fouten.js`, nieuwe bouwhulp in `sterren-dev/`

1. **Service worker haalt niets dubbel op.** Vul de opslag uit wat de pagina al laadde, en haal de rest pas op als er niet gespeeld wordt.
2. **Bestanden met `?v=` eerst uit de opslag**, `index.html` eerst van het netwerk. Bewijs dat een nieuwe versie bij de eerstvolgende start binnenkomt.
3. **Spelscripts later laden.** Eerst wat hemel en knop nodig hebben, de rest op de achtergrond en uiterlijk bij "Speel". Volgorde blijft gelijk. Alleen een samengevoegd bestand maken als dat zonder bouwstap voor Thijmen kan.
4. **Laadbalk telt het echte aantal** en loopt door tot het klaar is.
5. Opening rechtop: astronaut helemaal in beeld.
6. Zoek de ene 404 uit.

**Klaar als:** knoppen binnen 5 s op traag 4G (nu 11,1); eerste bezoek onder 220 verzoeken in totaal (nu 456); tweede bezoek onder 10 (nu 174); zonder bereik start het nog; oude opslag blijft.
**Tests:** `versietest`, `starttest`, `openingtest`, `nieuwtest`, `oudtest`, `fouttest`, `hemeltest`. Versietest moet misschien mee.
**Risico:** het grootste van alle pakketten. Een fout in `sw.js` houdt spelers op een oude versie vast. Test van v69 naar nieuw in dezelfde browser. Punt 3 alleen als 1, 2 en 4 af zijn.

## Pakket C: Tocht en jager
**Bestanden:** `expeditie.js`, `klussen.js`, `tocht.js`, `terugweg.js`, `overleven.js`, `jagers.js`, `jageraanloop.js`, `jagerjacht.js`, `jagerverloop.js`, `jagergeluid.js`, `jagerlijven.js`, `jagermodel.js`, `dekking.js`, `steltloper.js`, `signaal.js`, `signaaltekst.js`, `dierboek.js`, `dierboek.css`, `tochttekst.js`, `overtekst.js`

1. **Grotingang en rotskring lichter:** nu 35.670 en waarschijnlijk 27.540, samen onder 12.000. Kleine stenen werpen geen schaduw.
2. **Boren wordt iets doen:** korter (richting 25, 35, 45 s), met hitte die je zelf laat zakken door even te stoppen. Alleen boor, geluid en licht vertellen dit. `s.camVrij` zetten.
3. **De jager kondigt zich aan:** eerst ver geluid, dan een spoor of schaduw, dan hij. Geen tekst.
4. **Eén aanwijzing tegelijk** op de terugweg.
5. **Oogknop vrij** van kompas, label en kaarten, op alle maten en ook gespiegeld.
6. `steltloper.js` bouwt elke tel nieuwe buizen: hergebruik de vorm.

**Klaar als:** aantallen gehaald op Pluto en 24608; tien tochten met een voorzichtige bot en tien met een rennende laten zien dat jagen eerlijk blijft (vergelijk met `game-design/rework/zwaarte.json`); in elke jacht klinkt minstens 5 s ervoor iets; geen overlap op 667x375, 844x390 en 844x340.
**Tests:** `jagersoorttest`, `greeptest-*`, `dierboektest.py` (deel jagers), `holtetest`, `eerstelandingtest`, `woordentest`.
**Risico:** korter boren maakt het makkelijker, dus meet mee. `dierboektest` was al rood op wroeter en oorvlerk.

## Pakket D: Rijke werelden licht, en ondergronds eng
**Bestanden:** `rijk.js`, `rijkbos.js`, `rijkdiep.js`, `rijkijs.js`, `rijklava.js`, `rijkrots.js`, `rijktitan.js`, `rijkwakker.js`, `boshol.js`, `boswater.js`, `gereedbos.js`, `grot.js`, `vast.js`, `vulling.js`, `wezens.js`, `dieren.js`, `blij.js`, `blijdier.js`, `blijwereld.js`, `jagersoort.js`, nieuw `rijkgevaar.js`

1. **Onder de grens:** 24608 (nu 458k en 379 na de landing), nacht 15863 (321k en 309), Ceres (292k en 339), Alfa Centauri (294 opdrachten), Bennu (284k), Pluto en Enceladus. Eerst schaduw van kleine en verre dingen uit, dan samenvoegen, dan pas minder detail.
2. **Niets springt in beeld:** vakken in `rijk.js` krijgen een marge tussen aan en uit, en vervagen of groeien aan de rand.
3. **Grot vanbinnen** onder 200k (nu 316k, waarvan 126.780 de wand).
4. **`PLAN_SPANNING.md` stap 1 en 2**, daarna 3 en 4 (ondergronds). Alleen beginnen als 1 en 2 hierboven af zijn. Een wereld wisselt pas van lief naar spannend als zijn gevaar werkt en getest is. Bennu blijft dus tot die tijd "vrolijk".

**Klaar als:** geen enkele wereld boven 260k of 240, en de zeven hierboven midden onder 170k en 160; beelden voor en na naast elkaar; niets verdwijnt binnen beeld in een rondje lopen; bij stap 1 dezelfde indeling op 200 bestemmingen.
**Tests:** `beesttest`, `blijtest-*`, `diertest`, `holtetest`, `vasttest.py diep`, `varietest`, `diepgangtest`.
**Risico:** kaler ogen. Haal weg wat niemand ziet, niet wat de wereld eigen maakt. In andere gesprekken met Thijmen werd ook aan deze bestanden gewerkt: haal eerst op. Titan scheppen, dragen en neerleggen blijft open voor een volgende ronde.

## Pakket E: Thuiskomen en doelen
**Bestanden:** nieuw `vertrek.js`, `uitslag.js`, `ontwaak.js`, `basis.js`, `basisloop.js`, `basispaneel.js`, `basiswoord.js`, `basistekst.js`, `klanten.js`, `doelen.js`, `signaalbasis.js`, `niveau.js`, `begin.js`, `plan.js`, `lander.js`, `smid.js`, `keuzes.js`

1. **Opstijgen:** drie tot vijf seconden stof, vlam, wereld die kleiner wordt. Tik is overslaan. Gebruikt de lander die er al staat, geen nieuwe lampen of schaduw.
2. **Uitslag met de kern als ster:** groot in beeld, met een beloning die past bij het gevaar. Nu +22 voor een gevaarlijke kerntocht tegen +81 voor de eerste tocht.
3. **"Hij had je bijna"** alleen als hij echt joeg en jij hem kon merken.
4. **Doel wijst de eerste stap aan die nu kan:** heb je geen zuurstof, dan naar de kas en niet naar het bord. In `signaalbasis.js`, functie `doel`, geven `les2` 2 en 3 altijd "Lever je bestelling" zonder naar de voorraad te kijken.
5. **Eén niveaukaart** ook bij twee niveaus, en geen wenk erachter.

**Klaar als:** opstijgen speelt op Maan, Mars, Io, Titan en een ster zonder nieuw programma en zonder beeld boven 100 ms; een nieuwe speler heeft in elke stap een doel dat meteen kan; een kerntocht geeft altijd meer dan een gewone tocht van dezelfde duur.
**Tests:** `basistest`, `thuistest`, `klanttest`, `standtest`, `plantest`, `planinfotest`, `meldingtest`, `woordentest`, `prenttest`, `oudtest`.
**Risico:** meer beloning maakt later spel sneller leeg. Verhoog de kern, niet alles.

---
## Samenvoegen
1. Volgorde: A, D, C, E, B. A bepaalt de meetbasis, B als laatste omdat dan alle bestandsnamen vaststaan.
2. Na elke stap `rooktest`, en `prestatiemeet.py` op Mars, Titan, 24608 en 71683.
3. Dan pas tags, lijst `B` en versienummer, en alle tests in GitHub Actions.
4. Laat Thijmen daarna op de eigen telefoon drie dingen doen: starten, op Titan lopen en ondergronds landen. Dat kan geen van ons meten.

## Aanvulling van de hoofdsessie
Bestaande tests draaien wel op Windows met `python sterren-dev/win.py <test> [vierde argument]`, zie de kop van dat bestand.
