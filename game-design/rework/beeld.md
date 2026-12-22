# Beeld: technische notities (22 december 2026)

## Nieuwe bestanden
| Bestand | Wat |
|---|---|
| `bundel.js` | `Bundel.stapel(T)` bouwt een model uit stukjes met eigen kleur en afwerking `[ruwheid, metaal, stof]` als één vorm. `Bundel.pas(T, groep, los)` voegt een bestaand model samen; wat beweegt of van kleur wisselt, geef je op in `los`. `Bundel.veilig(T, groep, q)` doet dat voor modellen van een ander: alles waar `groep` of `q` zelf naar verwijst (`g.kop`, `g.la`, `g.lampen`) blijft los. Ook `loft` en `buis`. |
| `rotsen.js` | `Rotsen.brok` maakt stenen met breukvlakken en afgesleten randen. `Rotsen.Stuks` tekent honderden losse dingen in één opdracht: fijn dichtbij, grof ver weg, alleen wat voor de camera staat, en krimpend aan de rand zodat niets ineens verschijnt. |
| `lander.js`, `reiziger.js` | De lander en het ruimtepak. `Reiziger.houding(ik, dt, {...})` regelt lopen, rennen, springen en landen per zwaartekracht. `Reiziger.buig` bestaat nog voor de basis. |
| `jagermodel.js` | Bouwt elke jager. Een proefexemplaar doet eerst alle bewegingen na; wat niet beweegt, wordt samengevoegd. Nieuwe lijven zet je in `NIEUW` (nu: `hond`). Voegt ook de verre oogpuntjes toe. |
| `kwaliteit.js` | Past scherpte en schaduw aan de gemeten beeldtijd aan, en ruimt na een landing alles op. |
| `meet.js` | De meetstand `?meet`. Doet niets zonder `?meet`. |

## Regels die het licht houden
- Nieuwe losse spullen op een landing: altijd via `Rotsen.Stuks` en zet hem in `s.land.stuks`, dan loopt hij vanzelf mee.
- Een vorm in `Vulling.VORM` is `(kleuren, zaad, d)`: `d = 0` fijn, `d = 1` grof.
- Een nieuw model met losse onderdelen: eerst bouwen, dan `Bundel.pas`. Verwijst je code naar een onderdeel zonder dat het op `g` staat, geef het dan op in `los`, anders beweegt het niet meer.
- Verre grond (derde laag tegels) zit per 3 x 3 tegels in één vorm.
- Een materiaal dat je kloont, verliest zijn eigen schaduwcode (three.js kopieert `onBeforeCompile` niet).

## Horizon
`Decor.STIJL` heeft per wereld een silhouet: ronde massieven op de maan, tafelbergen met puinhelling op Mars, een brede schildvulkaan op Venus, gekantelde losse bergen op Io, dubbele richels op Europa, knobbels op Callisto, duinen op Titan, bergen van waterijs op Pluto. Bij andere sterren kiest het nummer van de ster uit vijf verzonnen landschappen.

## Meten
- `zwaarte.py <app> <uit> [werelden] [zaden]`: driehoeken en opdrachten op 9 standpunten, met schaduw en volle scherpte. Faalt boven 350k / 420.
- `geheugentest.py`: tien landingen achter elkaar.
- `beeldtest.py`: modellen, regeling en meetstand.
- `modelkijk.py`: losse modellen op een plaat. `landschap.py` meldt nu ook kapotte punten.
