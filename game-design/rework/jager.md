# Jager: soorten werelden, dieren, reuzen, aanloop, geluid en afloop (24 december 2026)

## Bestanden
- `jagersoort.js` (`Soorten`): welke wereld lief, spannend of meester is, welke jager of welk dier er hoort, waar planten kunnen groeien (`groen`), en het meebewegen (`nu`, `stand`, `klaar`). Het planscherm gebruikt alleen `Jagers.soort(p)` -> `{k, sterren, buit, naam, tekst}`. Over de jager zelf zegt dat niets (B7).
- `jageraanloop.js` (`Aanloop`): vijftien manieren waarop je merkt dat er iets is. `WIE` geeft elke jager een eigen stijl en een reserve; `Smid.s.aanl` onthoudt de vorige, dus nooit twee keer hetzelfde achter elkaar.
- `schaal.js` (`Schaal`): `om()` maakt van een gewoon model een reus zonder extra driehoeken. Ook de Wolkhals en de Steltlopers.
- `dieren.js` (`Dieren`): vijf lieve dieren en de zwerm pluisjes. Wat ze willen zie je in een denkwolkje, zonder tekst.
- `afloop.js` (`Afloop`): alles wat je ziet na een goede stap, een foute stap en een opgeloste puzzel.
- `jagergeluid.js` (`Roep`): alle stemmen. `klank.js`: schrikpiepjes en zoemers zijn leeg of zacht gemaakt.

## Meesterwerelden
`puls()` in jagers.js. Een kring loopt naar je toe, het lichte stuk wijst naar hem. Is de kring bij je, doe dan niets waar zijn zintuig op let. `RITME` is per jager anders en ligt vast, dus te leren. Eerste fout is een waarschuwing, de tweede een jacht. Moeilijker of makkelijker: `RITME`, `o.fo > .3`, `gv` in `Soorten.nu`.

## Meebewegen
`Smid.s.jg[wereld] = {m, g, d}`. Levend terug na minstens 45 tellen: m + 0,3. Dood: m - 0,7. Grenzen: spannend -1,5 tot 3, meester -0,5 tot 3. `gv` (gevaar) en `buit` komen allebei uit m en je pak.

## Reuzen
`sc` (schaal), `r1` (zo ver reikt zijn greep) en `onder` (onder zijn buik ziet hij je niet) staan in `LIJST`. Reuzen komen uit de grond omhoog (`j.diep`), ze verschijnen nooit zomaar. Je botst tegen poten, niet tegen de lucht ertussen.
| Wereld | Wezen | Hoog |
|---|---|---|
| Io | Zwavelgloeier, ligt er als berg tot hij opstaat | 21 m |
| Vega | Trilloper, je rent tussen zijn poten door | 18 m |
| Rigel | Stormrog, 29 m breed | zweeft op 8 tot 20 m |
| Ganymedes | Poollichtkwal | 15 m |
| Pluto | Vorstganger | 14 m |
| Callisto | Kraterwachter | 12 m |
| Titan | Wolkhals (lief), tilt je over het meer | 24 m |
| werelden met lucht bij een ster | Steltlopers aan de horizon | 22 tot 43 m |
| Maan | zwerm Stofpluizen | 10 tot 15 cm |

## Wat je doet, wat er dan gebeurt, wat je krijgt
Elke goede stap: het lichtje op de plek blijft staan, een draad van licht loopt naar de volgende, een stuk vliegt naar je rugzak en de toon gaat een trede omhoog. Elke foute stap: de draden rollen op en het licht dooft. Blijven staan vult een ring om je heen.
| Wereld | Wat je doet | Wat er dan gebeurt | Wat je krijgt |
|---|---|---|---|
| Maan | drie keer ijs hakken in de koude krater | rijp groeit over 30 meter | 2 aders, Koeltas |
| Mercurius | drie spiegels richten | drie bundels, zuil van licht | 2 aders, Zonnespiegel |
| Venus | met de ballon naar drie toppen | de top schiet vol kristal | 2 aders, monster voor het lab |
| Mars | in een stofhoos staan | hoos stort in, fontein van zand | 2 aders, Stoffilter |
| Io | drie keer verse lava pakken | grond stolt tot glas | 2 aders, Gloeikern |
| Europa | stil luisteren op drie plekken | zuil van licht uit het ijs | 2 aders, Dieptemicrofoon |
| Ganymedes | meelopen met het poollicht | poollicht slaat in als zuil | 2 aders, monster voor het lab |
| Callisto | torens van laag naar hoog | torens zingen, de grond opent, een kristalbloem van 6 meter | Klokijs (alleen hier), 3 aders, Stemvork |
| Titan | Dobber voeren, dan opstappen | Wolkhals tilt je over het meer | 2 tot 4 aders aan de overkant |
| Enceladus | drie keer door een pluim; jong terugbrengen | alle geisers tegelijk; moeder glijdt voor je uit | 2 aders, Pluimfles; vondst |
| Ceres | vers zout herkennen; meelopen met de Krukels | zout groeit; ze delen hun plek | 2 aders, monster; vondst |
| Pluto | vijf lampen op tijd | zuil van licht, vondsten in de buurt zichtbaar | 2 aders, Eeuwige lamp |
| Psyche | drie metalen kernen zoeken | alle splinters draaien naar je toe | 2 aders, Metaaldetector |
| Planetoïden | vier zwevende brokken pakken | kristallen schieten op | 2 aders, Grijphaak |
| Rustige ster | bloemen plukken; Gapper volgen | overal bloemen; zijn nest | 2 aders, Ademplant; vondst terug en meer |
| Rode reus | twee vlammen vangen | zuil van vuur | 2 aders, Vlamdoek |
| Blauwe reus | kristallen zoeken met lamp uit | het veld licht op | 2 aders, Kristallens |
| Overal | meten, baken, foto, halen, redden, verzamelen, kern, post, palen, boor, inslag, wrak, grot | zuil, vonken of kristal op de plek zelf | krediet als munten, bij meten en baken ook 2 aders |
| Overal | bijzondere plek of keuze | ring en vonken | een losse vondst |

## Testen
- `jagersoorttest.py [app] [uitmap] [delen]`: soorten, elk dier, elke aanloop, de luistergolf, elke puzzel, meebewegen, oude opslag, tekstblokken.
- `klanktest.py`: rekent elke klank uit, bewaart wav en spectrogram, meet piek, hoog, aanzet, luidheid en onderling verschil.
- `soortkijk.py`: beelden (dieren, aanloop, toon, puls, groot). `schaal.py`: alles op ware grootte naast de astronaut.
- `nieuweling.py ... vaardig snel n=10`: de vaardige speler. Cijfers in `jager.json`: een kleine steekproef, de volle 10 per wereld moet nog. Mars is voor de kale bot te makkelijk (nog nooit dood), Europa met 2 van 5 iets te zwaar. Regelaar: het vijfde getal in `L` van jagersoort.js.
- Niemand heeft de klanken nog gehoord. Ze zijn alleen gemeten.
