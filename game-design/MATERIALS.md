# Grondstoffen en materialen

Code: `sterren/smid.js` (`STOF`: grondstoffen), `sterren/mineralen.js` (`L`: mineralen, `W`: kans per wereld, `RAAR`: zeldzaamheid), `sterren/productie.js` (`RECEPT`, `SPUL`, `KOOP`).

## 1. Hoe het nu werkt (gecontroleerd 20 dec 2026)
Er zijn drie lagen:
1. **45 mineralen** met een echte naam en uitleg (maanbasalt, hematietkogels, ilmeniet...). Die raap je op.
2. Elk mineraal levert precies **één grondstof** (`s`). Er zijn er 12.
3. In de basis maak je van grondstoffen **5 bewerkte materialen**.

Daarnaast zijn er bijzondere dingen die geen grondstof zijn: nestvondsten (19, één per plek), meesterstukken, monsters van wezens (`mon`: pekel, plasma, rijp, schub), kernen en krediet.

### Grondstoffen (12)
Hoe vaak ze voorkomen in kosten en recepten, geteld in smid, werf, productie, eigen, uitrusting, rugzak, basis en doelen:
| Grondstof | Uit hoeveel mineralen | Keer gebruikt | Waarvoor |
|---|---|---|---|
| IJzer | 7 | 39 | plaat, staal, gebouwen, pak |
| Water (ijs) | 6 | 28 | zuurstof en koolstof in de kas, gebouwen |
| Koolstof | 8 | 30 | staal, pak, gebouwen |
| Silicium | 8 | 30 | glas, gebouwen, techniek |
| Titaan | 4 | 33 | legering, pak, gebouwen |
| Zuurstof | 7 | 19 | ademen, bestellingen |
| Goud | 1 | 17 | chip, pak hoog niveau |
| Grotkristal | 1 (alleen in grotten) | 17 | pak (vizier, isolatie) |
| Sterrenlicht | 0 (van sterren) | 7 | pak hoog niveau, mijlpalen |
| **Zwavel** | 1 | **2** | pak verwarming 3 en 4 |
| **Zeezout** | 1 | **3** | pak, één klus |
| **Stikstofijs** | 1 | **2** | pak |

### Bewerkt (5)
| Materiaal | Recept | Niveau smelterij |
|---|---|---|
| Plaat | 4 ijzer → 2 | 1 |
| Glas | 3 silicium → 2 | 1 |
| Staal | 3 ijzer + 2 koolstof → 2 | 2 |
| Legering | 2 titaan + 1 staal → 1 | 3 |
| Chip | 1 glas + 1 goud → 2 | 4 |
Kas: 2 water → 3 zuurstof, 3 water → 2 koolstof (niveau 2).

## 2. Wat er mis is
1. **Zout, stikstof en zwavel doen bijna niets.** Ze komen op één wereld voor en zijn in totaal 7 keer nodig. Je moet er speciaal voor heen, en daarna nooit meer.
2. **45 namen voor 12 grondstoffen.** Dat is mooi voor de verzameling, maar in de rugzak zie je 45 regels voor iets wat 12 dingen zijn.
3. **Zeldzaamheid klopt niet met de kans** (§4). Sommige "epische" mineralen liggen overal. Sommige "gewone" komen maar op één wereld voor.
4. **Zuurstof is drie dingen**: om te ademen, als grondstof voor bestellingen, en de uitkomst van een kasrecept. Dat is verwarrend maar logisch. Behouden, wel duidelijker tonen.
5. **Water heet `ijs` in de code** en "Water" in beeld. Alleen een probleem voor de code, niet voor de speler.

## 3. Voorstel: 10 grondstoffen en 5 bewerkte
Doel uit de visie: 10 tot 15 die elk iets anders doen.

| Groep | Grondstof | Reden om te bestaan |
|---|---|---|
| **Basis** (overal, veel nodig) | IJzer | bouwen, platen |
| | Water | leven: zuurstof en voedsel in de kas |
| | Koolstof | staal, filters |
| | Silicium | glas, elektronica |
| | Zuurstof | ademen en bestellingen. Komt uit gesteente en uit de kas |
| **Specialistisch** (op bepaalde werelden) | Titaan | lichte sterke delen, legering. Maakt verre werelden mogelijk |
| | Zwavel | **nieuwe rol**: brandstof voor flares en warmtepatronen (MONSTERS §5). Voorkomen: Io, Venus |
| | Vluchtig ijs | **samengevoegd** uit stikstofijs, methaanijs en CO₂-ijs: koude brandstof voor het schip (motor). Voorkomen: Pluto, Titan, Europa |
| | Grotkristal | alleen in grotten. Isolatie en vizier. Reden om de grot in te gaan |
| | Goud | elektronica, chips. Zeldzaam |
| **Bewerkt** (in de basis) | Plaat, Glas, Staal, Legering, Chip | elk een stap op de bouwladder |
| **Uniek** (geen grondstof) | Sterrenlicht, nestvondsten, wezenmonsters, kernen, artefacten (later) | onderzoek en het signaal |

**Zeezout vervalt als grondstof.** Het wordt een verzamelmineraal met wetenschappelijke waarde: Europa's oceaan zit eronder. De 3 kostenposten krijgen water of silicium.
Telling: 10 grondstoffen plus 5 bewerkte is 15 dingen om bij te houden. Nu zijn het er 17. Het verschil zit niet in het aantal maar in de reden: elke grondstof die overblijft, is vaak nodig of maakt iets bijzonders mogelijk. In de rugzak staan alleen de grondstoffen, gegroepeerd.

### Mineralen blijven
De 45 mineralen blijven bestaan als **verzameling**: elk heeft een echte naam, een echte plek en een uitleg. Je ziet ze in je boek en in het museum. In de rugzak tellen ze op bij hun grondstof ("IJzer 14 — waarvan 3 hematietkogels").

### Oude saves
Bij het laden een migratie in `Smid` (zoals `Productie.oud()` al doet): zout wordt water, stikstof en CO₂-ijs worden vluchtig ijs. Niets gaat verloren.

## 4. Zeldzaamheid tegenover kans (gemeten in de tabel `W`, 20 dec 2026)
Dit is de kans per wereld uit de code, niet gemeten in gespeelde landingen.
| Mineraal | Label nu | Kans in de tabel | Probleem |
|---|---|---|---|
| Rutiel | episch | 45% (rest), 40% (wit), 50% (kilo) | ligt op drie soorten sterren overal |
| Goudader | legendarisch | 50% op kilonova-plekken | daar het meest voorkomende mineraal |
| Korund | episch | 40% (blauwe ster) | |
| Amethist | episch | 42% (blauwe ster) | |
| Siliciumcarbide | zeldzaam | 50% (rode dwerg) | |
| Silica | zeldzaam | 30% (Enceladus) | |
| Zuurstofijs | zeldzaam | 28% (Ganymedes) | |
| Magnetiet | ongewoon | 60% (witte dwerg) | |
| Kwarts | ongewoon | 40% (nevel) | |
| Diamant | legendarisch | 6%, één soort ster | klopt |
| Marstitanomagnetiet | episch | 8% | klopt |
| Grotkristal | episch | alleen in grotten | klopt |

**Voorstel stap 1.1:** het label komt voortaan uit twee dingen samen: de kans op die wereld (laag = zeldzamer) en hoe moeilijk de wereld is (zone 0, 1 of 2). Dan kan rutiel episch zijn op een verre ster, maar ligt het daar niet als gewoon gruis. Hoe het in elkaar zit:
- Een mineraal met minder dan 10% kans op zijn rijkste wereld gaat één stap omhoog. Met meer dan 35% gaat het één stap omlaag.
- Of in plaats daarvan: de kans omlaag waar het label hoog moet blijven (rutiel, goud). Dat is beter voor de spelervaring. Thijmen kiest (V2).
Test: een script telt per wereld de kans per label. Klaar als geen enkel mineraal met label episch of legendarisch boven 15% uitkomt.

### Uitgevoerd op 21 dec (stap 1.1, technisch getest)
Kansen per wereld na de aanpassing (alleen sterplaneten en Psyche zijn veranderd):
| Wereld | Nu |
|---|---|
| Rode dwerg | grafiet 40, siliciumcarbide 28, olivijn 20, korund 12 |
| Blauwe ster | kwarts 32, olivijn 30, korund 14, amethist 14, rutiel 10 |
| Rest | magnetiet 40, meteorietijzer 34, rutiel 14, amethist 12 |
| Witte dwerg | magnetiet 45, grafiet 42, rutiel 13 |
| Kilonova | ijzernikkel 44, meteorietijzer 28, goudader 15, rutiel 13 |
| Nevel | kwarts 45, siliciumcarbide 28, oceaanijs 27 |
| Psyche | ijzernikkel 48, pallasiet 24, magnetiet 18, goudader 10 |
Goudader is nu episch in plaats van legendarisch (B21). Controle: `node sterren-dev/zeldzaam.js`. **Nog niet gespeeld.**

### Uitgevoerd op 21 dec (stap 1.2, technisch getest)
- Zeezout levert geen grondstof meer: bij het oprapen staat "Alleen voor je verzameling". De accu vraagt nu silicium en ijzer in plaats van zout.
- Stikstofijs en methaanijs leveren **vluchtig ijs**. Methaanijs ligt nu ook op Titan (15%). De koeling van je pak vraagt vluchtig ijs in plaats van stikstof.
- **Afwijking van het voorstel:** koolzuurijs blijft koolstof leveren (B22).
- Oude saves: zout wordt silicium, stikstof wordt vluchtig ijs (`Smid.oud()`, test `oudtest.py`).
- Nog open: zwavel als brandstof voor flares (stap 2.1), vluchtig ijs als scheepsbrandstof (fase 5).

## 5. Opslag en rugzak
- Nu: rugzak 30 tot 80 kilo, gewicht per grondstof (`KG`), veldkist en drone. Dat werkt en is **technisch getest**.
- Verbetering: groeperen per grondstof (zie hierboven), "wat heb ik hiervoor nodig" bovenaan, en een knop "laat gewoon spul liggen" bij een volle rugzak.
- Basisopslag heeft geen maximum. Zo laten: één basis, geen logistiek (visie §3).
