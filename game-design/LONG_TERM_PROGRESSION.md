# Langetermijnprogressie

Alles hier is **ontworpen**, tenzij anders vermeld. Eerst een overzicht van wat er al is.

## 1. Wat er nu is (gecontroleerd 20 dec 2026)
| Systeem | Status | Code |
|---|---|---|
| Pak: 7 onderdelen, 5 niveaus, bepaalt welke werelden je overleeft (11 van 20 met een vol pak, gemeten) | technisch getest | `smid.js`, `werf.js` |
| Schip: motor, boor, laadruim, schild. Een betere motor maakt vluchten goedkoper | gebouwd | `smid.js` (`SCHIP`), `gebouwen.js` |
| Basis: koepel als hoofdgebouw, bouwtijden tot een dag | technisch getest | `werf.js`, `basis.js` |
| Mijlpalen, een einde en daarna een zware stand | gebouwd | `doelen.js` |
| Kennis en zes ontwikkelingen (seismo, weer, drone, cabine, autofix, kijker) | technisch getest | `uitrusting.js` |
| Techniek uit wezenmonsters (8, bijvoorbeeld zolen en stilleboor) | technisch getest | `eigen.js` |
| Meesterstukken uit drie nestvondsten | technisch getest | `nest.js` |
| Sonde naar sterren, telescoop, antenne, museum | gebouwd | `smid.js` (`SONDE`, `BOUW`) |
| Reis langs echte objecten op echte afstand | gebouwd | `reis.js`, `onderweg.js` |
| De echte sterrenhemel met camera (Sterrenscanner) | gebouwd | `sterren.js`, `hemelkijk.js` |

**Het gat:** na het pak en de basis is er geen reden om verder te spelen. Het einde in `doelen.js` is een lijst mijlpalen, geen vraag die je wilt beantwoorden.

## 2. Het signaal
**Besluit B20 (21 dec):** een verhaallijn mag, maar met zo min mogelijk gesproken stemmen. Alles hieronder werkt zonder stem: het signaal zelf is geluid (ruis, tikken, een toon), de rest is beeld en korte tekst.

### Vorm: een mysterie zonder verteller
- Geen ingesproken personages. Tekst blijft kort: een opname-etiket, een meetwaarde, een inscriptie die je pas later kunt lezen. Een verhaalstuk mag er zijn, maar moet zonder geluid volledig te begrijpen zijn.
- De antenne op je basis vangt **een herhalend patroon**. Eerst is het ruis. Elke aanwijzing maakt het iets scherper, en dat hoor en zie je op de antenne.
- Het patroon wijst naar **echte sterren** aan je echte hemel. Je ziet ze met de camera in de Sterrenscanner. Dat koppelt het spel aan wat de app al uniek maakt.

### Hoe het zich opbouwt (vijf lagen)
| Laag | Wat je merkt | Waar je het vindt | Wat het ontsluit |
|---|---|---|---|
| 1. Ruis | Je scanner geeft soms een tik die bij niets hoort | Gebeurtenis op elke wereld (EXPEDITIONS §4) | Antenne kan het opnemen |
| 2. Patroon | De tikken komen vaker voor bij bepaalde mineralen en wezens | Veldboek, lab | Een richting aan de hemel |
| 3. Bron | Op drie werelden ligt iets wat niet natuurlijk is | Ruïne-expedities (fase 4) | Het eerste artefact |
| 4. Taal | Artefacten passen in elkaar. Elk stuk opent een plek op de atlas | Lab | Verre sterplaneten met structuren |
| 5. Oorsprong | De bron zelf | Een grote meerfasige expeditie | Het eindspel (§7) |

Wat de bron is, beslissen we later (D-open). Het moet passen bij de toon: wetenschappelijk mogelijk, verwonderend, niet griezelig om het griezelen.

## 3. Xenobiologie
**Waarde: hoog.** Dit maakt de wezens tot meer dan obstakels, en het past bij leren door kijken.
- Het veldboek legt vast wat je waarnam (MONSTERS §7).
- Het lab op de basis maakt van monsters en waarnemingen tegenzetten en pakaanpassingen.
- Per soort zijn er drie stappen: **gezien** → **begrepen** (twee waarnemingen) → **onderzocht** (monster in het lab).
- Hangt af van: MONSTERS fase 2, het prikkelsysteem.

## 4. Sterrenatlas
**Waarde: hoog**, omdat de app al een echte sterrenkaart heeft.
- Een kaart van alles wat je kent: werelden, plekken binnen werelden (een grot, een ruïne, een geiser), en verschijnselen die je hebt gemeten.
- Onbekend is grijs. Een aanwijzing maakt een vlek zichtbaar ("er is iets op Callisto, noordpool").
- De atlas is het **startpunt van elke expeditie**: je kiest een plek, niet alleen een wereld.
- Hangt af van: expeditietypes (EXPEDITIONS fase 3).

## 5. Ruimteschip
**Waarde: middel tot hoog**, mits upgrades iets nieuws mogelijk maken.
Nu maakt de motor vluchten goedkoper. Voorstel: modules die een **soort plek** openen.
| Module | Opent |
|---|---|
| Hitteschild | Landen dicht bij een ster, op de dagkant van Mercurius |
| Duiklichaam | De oceaan onder het ijs van Europa |
| Ballon | Venus' wolken (bestaat al deels als ballonpak) |
| Diepteboor | Afdaling-expedities naar diepere lagen |
| Langeafstandsmotor | Sterplaneten verder weg in de atlas |
| Labmodule | Monsters ter plekke onderzoeken, zonder eerst naar huis |
Het schip groeit zichtbaar op het lanceerplatform van de basis.

## 6. Grote ontdekkingen
**Waarde: hoog, maar duur.** Eén goed gemaakte grote ontdekking per fase, geen tien.
- Bijzondere locaties: een ruïne, een bevroren wrak van een onbekend schip, een grot met een eigen ecosysteem.
- Meerfasige puzzels: stroom, volgorde, tijd.
- Unieke confrontaties: één wezen dat nergens anders voorkomt, met een gedrag dat je alleen met alles wat je weet kunt omzeilen.
- Mijlpalen in het mysterie (§2).

## 7. Eindspel en opnieuw spelen
- **Einde:** de bron van het signaal bereiken. Daarna niet stoppen, maar een nieuwe laag: wat je vond, verandert iets in het heelal (nieuwe plekken, een nieuwe soort wezen).
- **Opnieuw spelen:** klussen en gebeurtenissen zijn per landing anders (ronde 20). Sterplaneten worden willekeurig gemaakt. De zware stand uit `doelen.js` blijft.
- **Geen** dagelijkse beloningen of wachten om door te mogen (besluit B3).

## 8. Volgorde en afhankelijkheden
```
Prikkelsysteem ──► Veldboek ──► Xenobiologie (lab)
      │                              │
      ▼                              ▼
Expeditietypes ──► Atlas met plekken ──► Signaal laag 1-2 ──► Ruïnes ──► Signaal 3-5 ──► Eindspel
                          │
                          └──► Schipmodules (openen soorten plekken)
```
