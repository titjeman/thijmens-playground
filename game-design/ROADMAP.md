# Roadmap

Eén stap per sessie. Elke stap heeft een test en een "klaar als". Een stap is pas **af** als hij technisch getest is. Is hij ook gespeeld, dan schrijf je dat erbij.
Status: ☐ open · ◐ bezig · ☑ technisch getest · ★ gespeeld

## Fase 0: analyse en ontwerp ☑ (20 dec 2026)
- ☑ Bestaande systemen geïnventariseerd (zie elk document §1)
- ☑ Ontwerpmap `game-design/` met acht documenten
- ☑ Afhankelijkheden: LONG_TERM §8
- ◐ Thijmen beantwoordt V1 tot en met V3 (V1 beantwoord op 21 dec: B20)

## Speeltest-poort (vóór fase 2)
Er is nog vrijwel niets gespeeld. Voordat we aan wezens bouwen: **Thijmen speelt vijf landingen** (Maan, Mars, Europa, Ganymedes, één ster) en noteert per landing:
1. Wist je waarop de jager reageerde?
2. Wat deed je het vaakst?
3. Wanneer verveelde het?
Dat bepaalt welke drie wezens in fase 2 eerst gaan. Kost hem ongeveer een uur.

## Fase 1: fundament
Doel: grondstoffen en jagers klaar maken voor wat erna komt, zonder dat het spel zich anders speelt (behalve 1.1 en 1.2).
| Stap | Wat | Hangt af van | Klaar als | Status |
|---|---|---|---|---|
| 1.1 | **Zeldzaamheid klopt met de kans.** Script dat per mineraal de kans per wereld tegen het label zet. Daarna de kansen of labels aanpassen | — | `node sterren-dev/zeldzaam.js` geeft 0 fouten (zeldzaam ≤ 30%, episch ≤ 15%, legendarisch ≤ 8%, elke wereld telt op tot 100%). Bestaande tests groen | ☑ 21 dec |
| 1.2 | **Grondstoffen samenvoegen** (zout weg, vluchtig ijs), met een migratie voor oude saves. Zwavel krijgt zijn rol als flare-brandstof pas in 2.1 | V2 | `oudtest.py`: een oude save met zout en stikstof laadt zonder verlies. `basistest`, `werftest`, `nieuwtest`, `rooktest` groen | ☑ 21 dec |
| 1.2b | **Begin in je basis** (B23): welkomkaartje bij de eerste keer | — | `nieuwtest.py`: eerst de basis met welkom, 'Naar buiten' landt op de maan | ☑ 21 dec |
| 1.3 | **Rugzak per grondstof gegroepeerd**, mineralen eronder | 1.2 | Op 844×390 past een volle rugzak zonder scrollen. Bekeken op een screenshot | ☐ |
| 1.4 | **Prikkelsysteem** (MONSTERS §6 stap 1). Zintuigen lezen uit `s.prik`. Gedrag blijft gelijk | — | Een nieuwe `prikkeltest.py` laat met dezelfde seed voor en na de verbouwing dezelfde jachtmomenten zien (±1 s) op Maan, Mars en Ganymedes | ☐ |
| 1.5 | **Logboek van herhaling:** een bot telt per landing welke handelingen hij deed | — | Een tabel in EXPEDITIONS §2 met gemeten aantallen | ☐ |

## Fase 2: wezens om mee om te gaan
| Stap | Wat | Hangt af van | Klaar als |
|---|---|---|---|
| 2.1 | Lokmiddelen als prikkel: flare en lokfluit | 1.4 | Een bot gooit een flare: de poollichtkwal gaat ernaartoe in ≥ 8 van 10 runs |
| 2.2 | `aard: territoriaal`, met een waarschuwing vóór de aanval | 1.4 | Een bot die de grens oversteekt, hoort eerst een waarschuwing. Pas na 3 s doorlopen volgt de aanval |
| 2.3 | Een nieuwe schuiljager op een sterplaneet | 1.4 | Op een screenshot op telefoonformaat is hij te zien voor wie weet waar hij moet kijken, en niet voor wie het niet weet. Thijmen beoordeelt |
| 2.4 | Veldboek: waarnemingen worden vanzelf vastgelegd | V3 | Na een ontsnapping door stil te staan, staat bij de drukkrab "stopte toen je stilstond" |
| 2.5 | Tegenzetten in de basis, vrij na twee waarnemingen | 2.1, 2.4 | `werftest` uitgebreid |
| ★ | **Speeltest:** drie wezens voelen anders | 2.1 t/m 2.3 | Een nieuwe speler zegt binnen drie landingen zonder hulp waarop elk reageert |

## Fase 3: expeditietypes
| Stap | Wat | Hangt af van | Klaar als |
|---|---|---|---|
| 3.1 | Type kiezen in het planscherm: Kernboring of Berging | — | Een bot maakt beide af op de Maan en op Mars |
| 3.2 | Verschijnsel op Enceladus (pluim) en Ganymedes (poollicht) | 3.1 | De meetwaarde komt in de atlas |
| 3.3 | Gebeurtenissen: één per landing, met een keuze | 3.1 | Over 20 bot-landingen nooit twee tegelijk |
| 3.4 | Veldonderzoek | 2.4, 3.1 | Een waarneming zonder opgemerkt te worden levert een veldboekregel op |
| 3.5 | Maan als achtertuin (luchtsluis) | V4 | Van de basis naar het maanveld zonder lander. De basis blijft zonder jager |
| ★ | **Speeltest:** drie types voelen anders | 3.1 t/m 3.3 | Thijmen zegt het na drie landingen |

## Fase 4: onderzoek en mysterie
| Stap | Wat | Hangt af van |
|---|---|---|
| 4.1 | Lab: monsters onderzoeken (gezien → begrepen → onderzocht) | 2.4 |
| 4.2 | Sterrenatlas met plekken binnen werelden | 3.2 |
| 4.3 | Signaal laag 1 en 2 (ruis, patroon) via de antenne, zonder stem (B20) | 4.2 |
| 4.4 | Eerste ruïne-expeditie | 4.3 |

## Fase 5: lange termijn
Schipmodules die soorten plekken openen (hitteschild, duiklichaam, diepteboor), grote ontdekkingen, signaal laag 3 tot 5, eindspel. Wordt pas gedetailleerd gepland na fase 4.

## Risico's
- **Telefoonprestaties.** Elk nieuw object kost driehoeken. Meet met `sterren-dev/tri.py <appmap> "<werelden>"`. Grens: onder 650k driehoeken per beeld op een ster.
- **Oude saves.** Elke stap die grondstoffen of opslag verandert, krijgt een migratie en een test met een oude save.
- **Bots zeggen niets over plezier.** Elke fase eindigt met een speeltest (★). Zonder die test is de fase niet af.
