# Weten waar je heen gaat: technische notities (24 december 2026)

## Bestanden
| Bestand | Wat |
|---|---|
| `weettekst.js` | Alle teksten en getallen, NL en EN. `WEET_W` werelden, planetoïden, plekken en gasreuzen, `WEET_S` sterren met een eigen zin, `WEET_A` sterrenalarm, `WEET_M` Engelse namen van mineralen. Uitleg van de velden staat bovenin |
| `weet.js` | `Weet.van(p)` geeft van elke bestemming soort, zin, weetjes, uitzicht en geschiedenis. Een ster zonder eigen tekst wordt uit zijn metingen opgebouwd. Ook de kaarten, het insigne en het laadscherm |
| `weet.css` | Opmaak daarvan |
| `plan/b-*.webp` | Acht beelden van bijzondere plekken, gemaakt met `sterren-dev/bronbeeld.py` uit de modellen van onderweg.js |
| `sterren-dev/planinfotest.py` | De test |

## Hoe het werkt
- Rechtop onder 760 hoog zijn de weetjes een veegrij, daarboven en plat een blok van drie breed. Reden: de drie tochten moeten altijd zonder vegen te zien zijn. De test bewaakt dat.
- Waarschuwingen (te gevaarlijk, tank leeg) staan daarom onder de tochten. De grote knop zegt het ook.
- Tab 2 (`data-t="2"`) is een rij kaarten met scroll-snap. De bol is een platte kaart die in CSS schuift, geen 3D. Hij laadt pas als je hem ziet.
- "Dubbele buit vandaag" is een kort label (`.hplan`). De reden staat bovenaan de kaart Buit (`HemelScherm.dubReden`).
- Lief, spannend, meester: `Weet.soort(p)` leest `Jagers.soort?.(p)`. Ontbreekt die, dan staat er niets.
- Wat jij deed: `Smid.s.wr[plek] = {n, l, d}` (tochten, langste levend, dichtst bij), geschreven door `Weet.bij` vanuit `Uitslag.begin`. Oude opslag: aantal tochten komt uit het logboek, de rest begint leeg.
- Klassenamen: `.wk` was al bezet. Nieuwe klassen in dit scherm: eerst zoeken.

## De lange route is weg
- Weg: de groep in het planscherm, `route` en `alarm` in ACTIES (basis.js), de opdrachten "ontdek onderweg" en "kies een splitsing", de `spel`-stand van reis.js. Oude opgeslagen opdrachten worden een sprong of een landing; wat al klaar was, blijft klaar (`oudeTaak`).
- Bijzondere plekken: `BIJZ` in smid.js, met het niveau waarop ze vrijkomen: Vesta 3, Halley 5, Eris 7, Arrokoth 8, Proxima 10, Trappist-1 12, Sirius B 14, pulsar 16. Wie er al een vond in de kijker mag er meteen heen, ook naar plekken buiten deze acht. Psyche, Ceres, Bennu en Enceladus waren al kiesbaar.
- `Smid.bekend()` geeft alleen wat open is. Wat nog dicht zit staat in `Smid.bijzonder()`, met `slot`.
- Sterrenalarm is een gewone bestemming (`Smid.alarmPlek()`): je landt er rechtstreeks.
- In de kijker blijven "Vlieg erheen" en "Reis van vanavond". `Reis.doos()` is nog nodig voor modellen in het hele spel.
