# Naar een sterrenstelsel (26 december 2026)
Code: `sterren/stelsel.js` (alles in één bestand: teksten, stijl, vormen, tonelen). Test: `sterren-dev/stelseltest.py`.

## Wat de speler krijgt
1. **Vertrek, 14,6 tellen, een tik slaat over.** De zon vult het beeld en wordt een stip, de Melkweg ontvouwt zich, je draait je om naar het donker, een vlekje groeit tot het doel.
2. **Aankomst.** Elf stelsels met een eigen vorm (tabel `L`). Rechtop komt de lange kant schuin in beeld.
3. **Vliegen.** Slepen is sturen: hoe verder je vinger van de plek waar hij neerkwam, hoe harder je draait. De horizon trekt vanzelf recht. Laat je los, dan drijft hij naar iets wat je nog niet kent. Tik op iets en hij vliegt erheen.
4. **Vinden.** Bakens zijn alleen licht: roze gloed (kraamkamer), flits om de 7 tellen (supernova), ademende gele ster (cefeïde), gouden bolletje (bolhoop), oranje kern met stralen (zwart gat), roze gloed bij een buurstelsel (botsing). Wat je al hebt gevonden, trekt je niet meer naar binnen; tik erop om terug te gaan.
5. **Tonelen** (`TOON`): kraam = knopen aanraken; sn = vinger op de ster houden; gat = gas vegen; bol en web = sterren wakker vegen; puls = elke ster aanraken; bots = het kleine stelsel erlangs slepen (echte zwaartekracht op ongeveer 11.000 punten). Niets kan mislukken, er is geen klok. Kruisje in een toneel = terug naar het stelsel.
6. **Beloning.** Eerste keer 1 sterrenlicht (`Smid.licht`) en een rond beeld uit jouw eigen moment. Bewaard in `sterren.stelsel`, zichtbaar in de rij onderin en op het blad van het stelsel.

## Hoe het werkt
- Reis.open geeft door aan Stelsel.open als het doel in `L` staat. Zelfde canvas en renderer, dus nooit twee tekenvensters.
- De schijf wordt één keer door de tekenkaart uitgerekend (`SCHIJF`, 1024 punten breed: oud licht, jong licht, roze gas, stof). Een kleine versie wordt teruggelezen; daaruit krijgen sterren, wolken en stof hun plek.
- Mengen gaat met `ZACHT` (hoe lichter, hoe minder erbij), daarom brandt niets uit zonder nabewerking.
- Hooguit 23 tekenopdrachten en ongeveer 89.000 punten. Wordt het beeld trager dan 24 ms, dan gaat de resolutie stap voor stap omlaag.
- `Stelsel.proef(tellen)` zet de klok vooruit voor tests.

## Getekend, niet gemeten
Plek van de dingen in het stelsel, hun grootte (veel groter dan echt, anders vind je ze nooit), kleuren (feller dan je oog zou zien), de vorm van JADES-GS-z14-0 (op foto's maar een vlekje) en de twee stelsels in de Leegte. In het echt duren al deze gebeurtenissen veel langer.

## Bronnen
Nagezocht op 26 december 2026:
- NGC 604, 1.300 lichtjaar, ruim 200 hete sterren: https://www.jpl.nasa.gov/news/peering-into-the-tendrils-of-ngc-604-with-nasas-webb/
- M33 X-7, 15,65 zonnen, 3,45 dagen: https://en.wikipedia.org/wiki/M33_X-7
- Wagenwiel, golf, supernova 2021afdx, zwarte gaten in de rand: https://en.wikipedia.org/wiki/Cartwheel_Galaxy
- JADES-GS-z14-0, zuurstof (ALMA 2025): https://en.wikipedia.org/wiki/JADES-GS-z14-0
- Stelsels in leegtes: blauwer, sporen van samensmelten: https://arxiv.org/pdf/2107.01774
- SN 2007sr in de Antennes: https://arxiv.org/pdf/0802.2239
- Oude hopen in de Grote Magelhaense Wolk: https://arxiv.org/pdf/1904.01434
Uit eigen kennis, niet opnieuw nagezocht: de zinnen over M31, M51, M82, M104, de SMC, SN 1987A, de brug tussen de Wolken, Leavitt, de Tarantulanevel en de sterrenhopen in de Antennes.
