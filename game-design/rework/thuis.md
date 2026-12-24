# Thuisbasis: plattegrond en symbolen (24 december 2026)

## Bestanden
| Bestand | Wat |
|---|---|
| `plattegrond.js` | `PLAATS` (alle plekken), wijken, lanen (`PUNT`, `LIJN`, `DEUR`), de tegels op de grond (`tegels`, één tekenopdracht) en `schik()` voor oude opslag |
| `basismerk.js` | Plaatsing van de symbolen en de pijlen aan de rand |
| `basiswereld.js` | Bouwt de scène. Nieuw: `waar()` (groene stippen bij versieren), `smelt()` (platforms samen), `plet()` (sonde als één vorm) |
| `basis.js` | `THUIS()` (beginstand), `vrijStuk()` (waar symbolen mogen), `duw()` (beeld schuift mee bij slepen), het huisje `#bmid` |

## Plattegrond
Plein met koepel en bestelbord in het midden. Links voor eten, rechts voor maken, linksachter wetenschap, achter ruimtevaart. Twee lanen op x = -4,9 en 4,9.
Een gebouw verplaatsen: pas `PLAATS` aan en zo nodig `DEUR` en `stoep`, verhoog de waarde van `pg` in `schik()` zodat versieringen opnieuw schuiven, en draai `thuistest.py`.
Vuistregel: afstand tussen twee rijen is ongeveer straal voor + straal achter + hoogte van het voorste.

## Oude opslag
`Smid.s.pg = 1` betekent: verhuisd. `schik()` verplaatst alleen versieringen die in een gebouw of op een laan staan. Voorkeur: een plek waar je hem ziet en waar hij niets bedekt, anders de eerste vrije. Past er niets, dan gaat hij naar de berging.

## Symbolen
Eén per gebouw, op rang: gezicht, klaar, bouwen, robot, vrij, bezig. Hooguit vijf grote; uitgezoomd drie, daarna kleine en stippen. Raakvlak altijd minstens 44. Eerst uitwijken, dan kleiner, dan een stip, dan weg.
Van alle lege plekken die je kunt betalen krijgt alleen de eerste een hamer. Pijl aan de rand: hooguit één per kant, alleen voor wat belangrijk is.
Een nieuwe knop op de basis? Zet hem in `vrijStuk()`, anders weten de symbolen niet dat hij er is.

## Gemeten (niveau 20, alles gebouwd, 25 versieringen, driehoeken met schaduw / opdrachten)
Rechtop: was 251k/212, nu 229k/190. Plat: was 246k/198, nu 229k/190. Met 40 versieringen plat: was 286k/252, nu 271k/253.

## Testen
`thuistest.py [app] [uitmap] [kort]` heeft de echte app nodig (hij telt beeldpunten), ongeveer tien minuten, `kort` ongeveer vijf. `thuisbeeld.py` maakt vaste beelden, `thuisstand.py` en `thuissier.json` zijn de standen.
