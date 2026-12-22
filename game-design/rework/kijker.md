# Technische notities: de kijker (blok 2) en het beginscherm

22 december 2026, branch `rework-kijker`.

## Nieuwe bestanden
| Bestand | Wat |
|---|---|
| `sterren/steden.js` | 645 steden met plek en tijdzone, plus tabel voor tijdzones zonder stad. **Gemaakt door `sterren-dev/steden.py`**, niet met de hand wijzigen (de nummers in `ZONEPLEK` wijzen naar regels) |
| `sterren/plek.js` | `Plek`: eerste plek uit de tijdzone, stad zoeken, tijd ter plaatse, magnetische afwijking (WMM2025, graad 12), het vel "Waar kijk je?" |
| `sterren/zoeken.js` | `Zoek`: onderwerpen, typefouten, vier korte uitlegpagina's (noorderlicht, Melkweg, bewegend lichtje, kometen) |
| `sterren/kijktekst.js` | alle nieuwe teksten NL/EN voor `BT.N`, 56 sterrenbeelden (`BEELDEN2`), ontbrekende Griekse letters |
| `sterren-dev/kijkertest.py` | test van dit blok, vergelijkt met PyEphem. Staat ook in de GitHub Action |

## Zo werkt het
- **Plek** = `{lat, lon, naam, bron, tz?, bij?}` in `sterren.plek`. `bron`: `zone` (geschat, wordt niet bewaard), `gps`, `stad`, `zelf`. Oude opslag zonder `bron` wordt in `Plek.normaal` omgezet.
- **Tijd**: `plek.tz` staat er alleen als hij afwijkt van de telefoon. Gebruik voor klokken altijd `timeZone:Plek.tz`, en `Plek.om(datum, uur)` / `Plek.wand(datum)` in plaats van `setHours` / `getHours`.
- **Nu of vanavond**: `schuifSoort==='avond'` houdt de verschuiving op `avondT()`: 21:00, of later als de zon dan nog boven -9° staat.
- **Kompas**: `kompasStand()` geeft goed, matig of onbekend. iPhone geeft een foutmarge, Android niet, dus daar is het matig tot je uitlijnt. Uitlijnen blijft een kwartier "goed" (`ijkOm`).
- **Meldingen**: `plaats()` zet ze onder de bovenste rij. Is er een vel open, dan zakt het vel (`body.meldt`, `--mh`) en is de bovenste rij even weg.
- **Rood licht**: `html.rood::after`, vermenigvuldigd over alles. Een klein script in de `<head>` zet het al aan voor het laadscherm.
- **Beginscherm**: `startOpen()` toont de echte hemel van vanavond en laat de ring langs maximaal vier dingen gaan. `Avond.regel()` maakt de regel "Vanavond: ...".
- **Plat**: alles achter `@media(orientation:landscape) and (max-height:560px)` in het blok "kijker en beginscherm" onderaan `index.html`.
- Beste maand = maand waarin het midden van het beeld om 21 uur plaatselijke zonnetijd in het zuiden (of noorden) staat, uit de rechte klimming.

## Weet dit
- Vaste zinnen van voor deze ronde in de kijker zijn nog Nederlands (blok 9).
- Vanuit het zuidelijk halfrond staan beelden ondersteboven. Dat zegt het onderschrift, de tekening draait niet mee. "Links" en "rechts" in de herkenningsteksten gaan uit van noord boven. Ook de 3D-maan bij "Zoals nu" is getekend zoals vanaf het noorden.
- Bij een schatting uit de tijdzone kan de hemel er een paar graden naast zitten, in grote landen met één tijdzone (China, India) veel meer.
