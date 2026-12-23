# Wolkenvaart (de gasreuzen): technische notities (23 december 2026)

## Bestanden
| Bestand | Wat |
|---|---|
| `reusvlucht.js` | De rekenkant, zonder beeld: vliegen, torens, gas, diamant, wind, onweer, ringen, druk, het dier, het moederschip. Draait ook in node |
| `reuswereld.js` | Alles wat je ziet. `bouw`, `beeld`, `ruim`. Kleuren per reus en per diepte in `KL` |
| `reusmodel.js` | Toestel, moederschip, oogstballon en het dier (`DIER`: kleur, vleugelbreedte en vlekken per reus) |
| `reus.js`, `reus.css` | Het scherm: duim, stoot, meters, tips, geluid, thuiskomst, pauze |
| `reuzen.js` | Wat het oplevert: ballonnen, gastank, brandstof, romp, planscherm, logboek |
| `reustekst.js` | Alle tekst, Nederlands en Engels |
| `tex/wolk.webp`, `tex/dek.webp` | Hellingen en dichtheid van wolken (samen 194 kB). Berekend met `sterren-dev/wolkplaat.py`, geen foto's |
| `sterren-dev/iconen/modellen3.mjs` | De vijf nieuwe symbolen |

## Hoe het vliegt
y = 0 is de bovenkant van het eerste dek, y = -1000 is `DIEP`. Hoogte en vaart zijn één pot: klimmen kost vaart, duiken geeft vaart. De motor alleen haalt ongeveer 7 per tel omhoog, een toren 21 tot 27 erbij. Lading maakt klimmen zwaarder (`last`). De romp is de enige klok: hij slijt overal een beetje en voorbij `grens(s)` snel.
Moeilijker of makkelijker: `slijt` per reus, `.044` in `stap` (hoe hard het gaat voorbij de grens), `til` en `toren` (hoe makkelijk je omhoog komt). Draai daarna `reusbot.js`.
x loopt naar links als je vooruit kijkt. `reus.js` draait de duim om; in de rekenkant is `jx > 0` dus links.

## Hoe het eruitziet en licht blijft
- Een wolkentoren is een stapel platen die naar je toe draaien, van achter naar voren gesorteerd, in één opdracht (hooguit 270, `NW`). Elke plaat is een tienhoek om de wolk (`RAND`), zodat we geen lege hoeken tekenen. Nieuwe platen gemaakt? Dan ook `RAND` opnieuw uitrekenen.
- Het licht wordt per punt uitgerekend uit helling, holte en dikte. De randen lossen op in de nevelkleur. Grover of fijner: het derde getal in `texture2D(uW, vU, 2.4)`.
- Het dek is één rond net dat meereist; alleen het dichtste dek onder je en boven je wordt getekend.
- Gemeten: 42.000 tot 72.000 driehoeken in de wolken, 155.000 in de ringen, 9 tot 14 opdrachten. Gemiddeld ongeveer 5 doorzichtige lagen over elkaar. Scherpte hooguit 1,6 en `Kwaliteit` zet hem lager als het hapert.

## Opslag
`Smid.s.rz[reus] = {n, g, d, b: {d, t, td}}` (vluchten, geslaagd, diepste, ballon) en `Smid.s.rzr` (romp 0 t/m 3). Alles heeft een veilige standaard, `van()` repareert kapotte waarden. Tips: `Smid.s.uitl.rz_*`. Logboek: `Avond.zie('r:...')`.

## Economie
Ballon: 2 tot 6 waterstof per dag (trede = elke 200 meter dieper), vol na drie dagen, niets bederft. Uranus en Neptunus vanaf trede 4 ook een halve diamant per dag. Waterstof is 6 procent tank per stuk, zit in de brandstofcel, en bemanningen vragen erom zodra je één keer thuiskwam. Diamant zit in de diamantboor en de romp.
`REUZEN=vlucht` of `REUZEN=ballon` voor `node sterren-dev/bot30.js` speelt mee. Cijfers in `reuzen.json`.

## Feiten, nagezocht
Grote Rode Vlek 300 tot 500 km diep (JPL, Juno). Zeshoek 30.000 km breed, ongeveer 500 km/u, en 22 laatste rondjes van Cassini (NASA). Uranus geeft ongeveer 15 procent meer warmte af dan hij krijgt, Neptunus meer dan twee keer zoveel (NASA). Neptunus: meer dan 2.000 km/u, en bleker dan oude foto's (NASA). Diamantregen: theorie, duizenden kilometers diep, nagedaan in het lab (SLAC). Leven in de wolken: rekenwerk van Sagan en Salpeter uit 1976 (NTRS).
Bewust niet echt: diamant valt in het spel veel hoger dan de theorie zegt, Neptunus is donkerder, en het dier is verzonnen. Dat staat ook in het logboek. Aan de noordpool van Saturnus zie je geen ringen, want die liggen daar onder de horizon.

## Tests
- `reustest.py [app] [uitmap] [maten] [kort]`: echte tikken, vier reuzen, oude en kapotte save, tien vluchten geheugen.
- `reusbot.js [app] [json] [vluchten]`: drie spelers zonder browser, in een paar tellen.
