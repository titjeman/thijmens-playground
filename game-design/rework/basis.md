# Basis: technische notities voor de volgende bouwer (22 december 2026)

## Bestanden
| Bestand | Wat |
|---|---|
| `niveau.js` | Niveau 1 t/m 30. `window.Niveau.geef(bron, aantal)`, bronnen in `BRON`. Trap in `STAP`, extra's per niveau in `EXTRA`, `schat()` geeft oude spelers een beginniveau |
| `productie.js` | 22 recepten in 5 gebouwen, bedden in de kas, silo met grens, ijsput, bak van het robotje, eten, sterren per product, verkopen en bijkopen |
| `klanten.js` | 7 bemanningen, bestellingen, vriendschap, vrachtraket per dag, bezoek |
| `werf.js` | Bouwtijden (langst 12 uur), kosten per niveau (`VER`), tweede robot (`bw2`), pak |
| `mooi.js`, `mooimodel.js` | 53 versieringen: gegevens en regels, en de vormen. `DRAAIT` = wat beweegt |
| `vorm.js` | Bouwdoos: elk model wordt meteen één geometrie per materiaal met kleur in de punten |
| `gebouwen.js` | Alle gebouwen, met `n` = niveau. `g.tik(t, dt, st)` beweegt, `g.rook` is waar rook uitkomt, `g.vul(f)` is een peil |
| `basiswereld.js` | Scène: grond, licht, aarde, planten, versieringen samenvoegen, bemanning, robot, rook, opstijgen en landen, `raak()` voor tikken, `plaatje()` voor afbeeldingen in de winkel |
| `basis.js` | Camera, vingers, knoppen, het vel onderin, kaarten, versierstand, eerste keer (`lesTik`, `vinger`), openen en sluiten |
| `basispaneel.js` | Inhoud van de panelen. `basisloop.js`: zelf rondlopen. `basis.css`: alle opmaak. `basiswoord.js`: alle nieuwe tekst, NL en EN |

## Ervaring geven vanuit andere code
`window.Niveau?.geef('land' | 'vondst' | 'scan', aantal)`: aantal = hoeveel keer (22, 9 en 8 punten per keer). `'oogst'`, `'lever'`, `'bouw'`, `'bezoek'`: aantal = punten.
Wordt al aangeroepen in `smid.js`: `thuis()` (landing, zwaarder is meer), `vond()` (nieuw mineraal) en `licht()` (ster gevonden met de camera). **Niet nog een keer aanroepen op die plekken**, anders telt het dubbel.
Er gaat dan een event `ervaring` af op `window`. Niveaus die je onderweg haalt, wachten in `Smid.s.nvq` en worden gevierd zodra je op de basis bent.

## Opslag (alles in `sterren.smid`)
Nieuw: `bas` (2 = omgezet), `erv nvl nvq ervb`, `bed` (kas), `pr` (andere gebouwen), `wacht` (paste niet in de silo), `sx` (extra silo voor oude spelers), `put bak` (klokken), `fit`, `gm` (hoe vaak gemaakt), `nws` (sterren en vriendschap om te tonen), `vrd` (leveringen per bemanning), `vr vrv` (vrachtraket), `gast gt`, `mo mb tr mk` (versieringen, berging, terrein, ooit gekocht), `robotn robotk`, `les2` (eerste keer: 0 t/m 4, 9 = klaar), `lz` (laatste gewas).
Omzetting staat in `Productie.begin()`: één keer, oude `de` wordt `mo`, `pr.kas` wordt `bed`, groente wordt krediet, chips komen nu uit het lab (dat krijg je erbij als je ze al had).
`Smid.geef` loopt via `Productie.bij`, dus ook buit van een landing houdt zich aan de silo. Wat niet past, wacht en schuift vanzelf door.

## Scherm
`Scherm.recht(true)` zet de basis rechtop, `Scherm.aan()` (elke nieuwe spellaag) zet het weer uit. Landingen kantelen dus zoals eerst.
Het planscherm hangt in `#basis` en staat nu dus ook rechtop. `plan.js` moet rechtop goed ogen.

## Tekenen en zwaarte
- De schaduw wordt alleen opnieuw getekend als er iets verandert (`schaduwAan()`). Bewegende dingen hebben een donkere vlek als schaduw. Voeg je iets toe dat stilstaat en later verandert: roep `schaduwAan()` aan.
- Raakt niemand het scherm aan, dan tekent hij hooguit 30 beelden per tel.
- Stilstaande versieringen zijn samen één geometrie, opnieuw gemaakt na elke wijziging (`versier()`).
- Nieuwe versiering: regel in `Mooi.L`, vorm in `MooiModel.G` (of `DRAAIT`), kleur in `KL`, naam `m_<sleutel>` in `basiswoord.js`. De afbeelding in de winkel maakt hij zelf.
- Nieuwe symbolen in `ic/` komen uit `sterren-dev/iconen/modellen2.mjs`.

## Economie bijstellen
`node sterren-dev/bot30.js sterren uit.json <zaad>` speelt 30 dagen in ongeveer een seconde, zonder browser. `node sterren-dev/regeltest.js` controleert de regels.
De bot landt één keer per sessie (twee keer in de eerste) en houdt vanaf niveau 14 een spaarpot van 500 krediet. Hij koopt per dag hooguit drie kleine versieringen dubbel. Knoppen om aan te draaien: `STAP` (niveau.js), `WAARDE` en `RECEPT` (productie.js), de factoren .8 en 1.25 (klanten.js), `VER` (werf.js).

## Marsbasis
Eruit voor de eerste versie: geen knop, niet te bouwen, `Smid.marsOpen()` is altijd onwaar. De gegevens staan nog in `BOUW` (met `op: 'mars'`). Wie er iets had staan, houdt het voordeel (grotere tank, halve vluchtkosten, extra stoffen per vlucht).
Nieuwe spelers krijgen de grote tank bij koepel niveau 4.
