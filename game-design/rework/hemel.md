# Technische notities: de echte hemel en het spel aan elkaar (blok 6)

22 december 2026, branch `rework-hemel`.

## Bestanden
| Bestand | Wat |
|---|---|
| `hemel.js` | `Hemel`: regels en rekenwerk, zonder scherm. Opslag in `Smid.s.hm` (velden staan bovenin het bestand) |
| `hemelscherm.js` | `HemelScherm`: kaart en beloning op de infopagina, paneel en sterrenboek, telescoop, de weg heen en terug. Knoppen dragen `data-hm="wat:waarde"`, `doe()` handelt ze af |
| `hemelbasis.js` | `HemelBasis`: borden en versieringen (vormen), licht van de zon, aarde, glinsters |
| `hemelwoord.js`, `hemel.css` | tekst NL en EN, opmaak donker (kijker) en papier (basis) |
| `sterren-dev/hemeltest.py` | test met vaste datums in Wierden en Sydney, vergelijkt met PyEphem |

## Regels
- **Boven jouw huis**: `Hemel.boven(o)` kijkt of iets tussen donker en half een hoger dan 10 graden komt. Eén bron voor dubbele buit, klanten, planscherm en paneel. Bij een maan telt zijn planeet. Wat bij vertrek beloofd is (`p.x2v`), geldt bij thuiskomst.
- **Zelf gezien**: `Hemel.vond(o, 'cam' | 'oog')`. Alleen als `Hemel.echt(o)` zegt dat het nu te zien is (hoogte, zon, helderheid). Eén keer per ding per avond. De eerste vijf geven sterrenlicht via `Smid.licht(1)`, dat ook de ervaring geeft: **niet nog eens aanroepen**.
- **Alleen met kijken te krijgen**: 88 borden (`st_<afkorting>`) en 13 versieringen (`h_...`), met `kijk: 1` in `Mooi.L`. De eerste drie zet het spel zelf neer, daarna komen ze in de berging.
- **Bewolkt of binnen**: één keer per avond hetzelfde ding zoeken in de getekende hemel, ook 1 sterrenlicht, geen stempel. De telescoop geeft elke avond een blik.
- **Klanten**: een kwart extra als hun wereld boven je staat. Staat er niemand, dan iedereen een tiende.
- **Bestemming van vanavond** schuift door naar iets wat boven je staat. De keuze staat in `log.best`.
- **Dag en nacht op de maan**: de basis ligt op 7,08 N, 64,37 W (Luna 9). Zonnepanelen overdag 1,2 keer, 's nachts gewoon. Telescoop 's nachts 2 sterrenlicht, overdag 1.
- **Gebeurtenissen**: sterrenregen en volle maan dichtbij van een avond ervoor tot een avond erna, verduisteringen op de avond zelf.

## Licht
-z in de scène is het oosten. De richting van de zon is echt, maar nooit lager dan 27 graden (anders alleen lange schaduwen). Bij een maansverduistering wordt het licht rood op het echte moment. De aarde heeft een eigen shader met haar echte schijngestalte. Het licht wordt elke vijf minuten bijgewerkt.

## Weet dit
- Infopagina's, kalenderteksten en namen van sterren zijn nog Nederlands (blok 9). In het Engels laat de telescoop de uitleg daarom weg.
- `A.SearchSunLongitude` met een venster langer dan een jaar geeft niets terug vlak voor de piek. Daardoor misten sterrenregens in de kalender in de laatste dagen. Venster is nu 364 dagen.
- "Ik zie hem buiten" is op je woord. Bewust: telefooncamera's zien weinig sterren.
