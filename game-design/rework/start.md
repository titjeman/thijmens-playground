# Start: het eerste uur (versie 55)

## Bestanden
- `begin.js` (`Begin`): alleen rekenregels. `kort(d)` kort tijden in (tabel `KORT`, per niveau van de speler, volle tijd vanaf niveau 10), `schep()` hoe snel het robotje vult (`SCHEP`), `mensen()`, `doel()` waar je naartoe bouwt, `stap()` de volgende stap die nu kan, `klopt(stap)` voor tests.
- `productie.js`: `haal()` één emmer (tank plus hooguit 4 erbij), `haalMax()` tot hoeveel je met de hand kunt vullen (putMax + 4), `haalKan()`, `pomp()` (vanaf putniveau 2, loopt mee in `schuif`). `putLeeg()` bestaat nog.
- `werf.js`: `ijsput` is een vast gebouw met niveaus (`VER.ijsput`). `EIGEN` = gebouwen die een spelersniveau vragen in plaats van een koepelniveau.
- `gebouwen.js`: `ijsput(n)` heeft `haal(boven)`, `trek(f)` (emmer aan je vinger, 0 tot 1) en `vul(f)`.
- `basis.js`: `put()`, `trek()`, `DOK.ijsput`. `ruimte()` = het vrije stuk beeld, `naarGebouw` zet een gebouw er midden in, `zicht(k)` = welk deel zichtbaar is. Paneel dicht = terug naar overzicht.
- `signaalbasis.js`: `stapDoel` maakt van `Begin.stap()` de tekst op de balk. Geldt vanaf de tweede vlucht tot niveau 8; daarvoor wijst de balk naar Mars.

## Opslag (Smid.s, optioneel)
`nv.ijsput` niveau van de put (standaard 1). `pv` = [verkocht water, tijd]: verkocht water kun je pas later weer putten (1 per minuut), zodat de put geen krediet maakt.

## Meten
`node sterren-dev/startbot.js [app] [json] [zaad]` (drie spelers, dode momenten) en `node sterren-dev/bot30.js` (de lange lijn). Draai na elke wijziging aan `KORT` of `SCHEP` allebei met minstens vier zaden: `SCHEP` boven niveau 7 verschuift het krediet op dag 30 flink.
`starttest.py` speelt het echte scherm. Zonder tekenen (zonderbeeld.py) duurt hij ongeveer tien minuten.
