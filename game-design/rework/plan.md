# Planscherm, draaien en thuiskomen: technische notities (22 december 2026)

## Bestanden
| Bestand | Wat |
|---|---|
| `plan.js` | Het planscherm. `recht()` (hoger dan breed) kiest de indeling, `teken()` zet alleen neer wat veranderd is (`zet`), zodat de rij werelden blijft staan waar je hem liet |
| `plan.css` | Alle opmaak van `#bplan`, `#vuit` en `#draai`. Stond eerst verspreid in `index.html`. Laadt als laatste. `.recht` en `.plat` zijn de twee indelingen |
| `uitslag.js` | Eindscherm: buit telt op, ervaringsbalk. `Uitslag.mee()` geeft de buit één keer door aan de basis |
| `scherm.js` | `draai(plat)`: de aanwijzing "Draai je telefoon". Komt alleen als het spel zelf gekanteld is (`kantel()` wisselt), houdt geen tikken tegen en gaat na 3 tellen weg, of eerder als je echt draait |
| `basis.js` | Alleen: `Plan.terug()` voor de terugknop, en `buitIn()` (buit vliegt van de lander naar de silo) |

## Hoe het planscherm werkt
- Rechtop: beeld, rij werelden, tochten, en onderaan brandstof en Vertrekken. `data-t` op `.pin`: 0 tocht, 1 inpakken, 2 meer. De terugknop gaat eerst naar 0. Over het beeld vegen kiest de volgende wereld.
- De grote knop is nooit dood: is de tank te leeg, dan wordt hij "Eerst naar de maan" (`data-naar`). Dan is er dus geen `[data-ga]`.
- Eerste vlucht: de maan staat vooraan en er zijn geen drie keuzes. Daarna Mars onder "Goed begin", na tien vluchten "Aanrader".
- Gasreuzen, alarm en route hebben geen opname maar een beeld in CSS (`.gbol`, `.pgloed`). Hun hero is hoger (`:has(.pf>div)`).
- `TINT`: de achtergrondkleur onder elke opname. Nieuwe opname erbij: kleur erbij.
- `--held` (hoogte van het beeld) moet op `#bplan.recht>*` staan, niet op `#bplan` zelf: een vak kan zijn eigen `@container`-regels niet volgen.

## Beelden
`planbeeld.py <app> zoek [werelden]` maakt per wereld een vel met 12 standpunten. Zet het beste in `planbeeld.json` als `[x, z, kijkrichting, omhoog, afstand, lens, hoofd draaien, belichting]` en draai `maak`. Kijkrichting groter: het landschap schuift naar rechts. De astronaut staat altijd op 46% van de breedte. Let op dat er geen dier in beeld staat (B7).
`planbeeld.py <app> basis` maakt het beeld van de basis.

## Test
`plantest.py [app] [uitmap] [maten] [kort]`: elke variant met echte tikken tot en met vertrekken, vol en leeg thuiskomen en doodgaan.
