# Sterrensmid: ontwerpmap

Dit is de centrale plek voor de verdere ontwikkeling van Sterrensmid, het spel in de Sterrenscanner.
**Een nieuwe sessie leest eerst dit bestand**, daarna de documenten die bij de taak horen. Pas dan kijk je in de code.

## Werkwijze per sessie
1. Lees dit bestand, `ROADMAP.md` (waar staan we?) en `DECISIONS.md` (wat ligt vast?).
2. Lees het ontwerpdocument van het onderdeel waar je aan werkt.
3. Controleer in de code of de status hieronder nog klopt. De code wint van dit document. Klopt iets niet, pas dan het document aan.
4. Bouw de eerstvolgende stap uit de roadmap. Eén stap per keer, met een test.
5. Na afloop werk je bij: de status in dit bestand, de roadmap, de beslissingen, en de technische notities in `sterren-dev/OVERDRACHT.md`.

Thijmen speelt op zijn telefoon. Antwoord in het Nederlands, eindig met de volgende stap, en zeg concreet wat hij moet testen.
Elke ronde gaat naar `sterrensmid`. De GitHub Action test hem en zet hem alleen bij groen op `main` (live op https://titjeman.github.io/thijmens-playground/sterren/).

## Statuslabels (overal in deze map)
| Label | Betekent |
|---|---|
| **ontworpen** | Staat op papier. Er is geen code. |
| **gebouwd** | De code bestaat en draait. |
| **technisch getest** | Een script (Playwright of een bot) heeft het nagelopen. Het bewijs staat erbij. |
| **gespeeld** | Thijmen of een andere speler heeft het echt gespeeld en gezegd hoe het voelde. |

Iets is nooit "goed" alleen omdat de code bestaat. Tot nu toe is bijna alles **technisch getest** en vrijwel niets **gespeeld**.

## De visie in vier zinnen
Sterrensmid is een survival- en verkenningsspel op echte werelden uit ons zonnestelsel en daarbuiten.
Je hebt één thuisbasis die meegroeit met wat je ontdekt, en elke landing is een expeditie met een eigen reden.
Elk wezen werkt op een andere manier, en je leert door te kijken hoe je ermee omgaat.
Op de lange termijn trekt een onverklaard verschijnsel je steeds verder het heelal in.

## Ontwerpprincipes
1. **Diepte boven omvang.** Liever drie systemen die elkaar versterken dan tien naast elkaar.
2. **Leren door kijken.** Het spel legt wezens en gevaren niet uit. Wat je ontdekt, schrijf je zelf op (zie MONSTERS.md, veldboek).
3. **Elke grondstof en elke landing heeft een reden.** Geen tweede naam voor iets wat al bestaat.
4. **Verhaal zonder stem.** Een verhaallijn mag, maar moet zonder gesproken stemmen te volgen zijn (B20).
5. **De echte wetenschap is het decor.** Werelden, mineralen en afstanden kloppen. Wat verzonnen is, heet ook zo.
6. **Eerlijk.** Je verliest door eigen keuzes, niet door iets wat je niet kon zien of horen.
7. **Niets voor geld en niets op slot.** Geen betalen om te versnellen, geen werelden die dicht zitten.
8. **Kort en speelbaar op een telefoon.** Een landing duurt 5 tot 20 minuten, en alles moet met de duim kunnen.

## De documenten
| Bestand | Inhoud |
|---|---|
| [GAME_VISION.md](GAME_VISION.md) | De hele visie, de kernlus en hoe de systemen samenhangen |
| [MONSTERS.md](MONSTERS.md) | Wezens: archetypes, zintuigen, tegenzetten, veldboek, architectuur |
| [MATERIALS.md](MATERIALS.md) | Inventaris van alle grondstoffen, wat dubbel is, voorstel van 17 naar 15 |
| [EXPEDITIONS.md](EXPEDITIONS.md) | Expeditietypes in plaats van één vaste checklist |
| [LONG_TERM_PROGRESSION.md](LONG_TERM_PROGRESSION.md) | Het signaal, xenobiologie, sterrenatlas, schip, eindspel |
| [OPDRACHT_APPSTORE.md](OPDRACHT_APPSTORE.md) | **Lees dit eerst.** Klantcontrole en tien blokken naar de App Store |
| [ROADMAP.md](ROADMAP.md) | Fases, volgorde, afhankelijkheden en wanneer iets af is |
| [DECISIONS.md](DECISIONS.md) | Logboek van besluiten, ook wat is uitgesteld of geschrapt |

Technische overdracht (bestanden, testscripts, valkuilen): `sterren-dev/OVERDRACHT.md`. Oudere plannen staan in `sterren-dev/SPELPLAN.md`. Bij tegenspraak gaat deze map vóór SPELPLAN.

## Huidige fase
**Fase 1, het fundament** (sinds 21 dec 2026). Fase 0 is afgerond op 20 dec.

## Wat er al is (stand 20 dec 2026, ronde 20)
| Onderdeel | Status | Waar |
|---|---|---|
| 3D-landingen op ±20 werelden plus sterplaneten, met echte zwaartekracht en springhoogte | technisch getest, deels gespeeld | `veld.js`, `stappen.js`, `landschap.js` |
| Overleven: zuurstof, energie, lichaamswarmte, straling, pakschade, lekken | technisch getest | `overleven.js` |
| Kernboring per landing: peilen, boren, wegkomen | technisch getest | `expeditie.js` |
| Jagers: 20 soorten, elk met één zintuig en één manier van bewegen, nest en rustritme | technisch getest, kort gespeeld | `jagers.js` |
| Vreedzame wezens en planten (enkele) | gebouwd | `wezens.js` |
| Klussen per landing: post, palen, boor, inslag, wrak, plus de grot | technisch getest | `klussen.js`, `grot.js` |
| Bezigheid per wereld met een gereedschap als beloning (13) | technisch getest | `bezig.js`, `eigen.js` |
| Nestvondsten (19 plekken) en meesterstukken | technisch getest | `nest.js` |
| Thuisbasis: koepel, kas, smelterij, zonnepanelen, handel, bouwtijden tot een dag | technisch getest | `basis.js`, `werf.js`, `productie.js` |
| Pak met 7 onderdelen en 5 niveaus | technisch getest | `smid.js`, `werf.js` |
| Mijlpalen, een einde en een zware stand | gebouwd | `doelen.js` |
| Echte sterrenhemel met camera (de Sterrenscanner zelf) | gebouwd | `sterren.js`, `hemelkijk.js` |

## Eerstvolgende stappen
**Sinds 22 dec 2026 gaat `OPDRACHT_APPSTORE.md` voor op de volgorde hieronder.** Daar staan tien blokken naar de App Store. Pak het eerste blok dat niet af is.

Oude volgorde, zie `ROADMAP.md`:
1. ~~Stap 1.1: zeldzaamheid klopt met de kans~~ technisch getest op 21 dec (`node sterren-dev/zeldzaam.js`).
2. ~~Stap 1.2: grondstoffen samenvoegen~~ en beginnen in je basis: technisch getest op 21 dec.
3. **Stap 1.3: rugzak per grondstof gegroepeerd.** Daarna 1.4: zintuigen van jagers naar één prikkelsysteem, zonder dat het gedrag verandert (MONSTERS.md §6).
