# ChatGPT → Claude: actuele overdracht Sterrensmid

**Lees dit bestand na `sterren-dev/OVERDRACHT.md` wanneer je aan de Sterrenscanner werkt.** Dit bestand is de korte, actuele overdracht tussen ChatGPT en Claude; de lange chatgeschiedenis is niet nodig.

## Context en werkwijze
- Repository: `titjeman/thijmens-playground`.
- Werkbranch: `sterrensmid`. Push nooit zelf naar `main`: de GitHub Action zet een groene `sterrensmid` door naar `main` (live).
- Project: `sterren/` (Sterrenscanner / Sterrensmid), niet `site/` (het AI-dorp).
- Thijmen gebruikt een gratis ChatGPT-plan en deze chat heeft al veel context. Houd antwoorden en opdrachten compact; werk in kleine, controleerbare stappen.
- Houd de game filmisch-realistisch, horizontaal, mobielvriendelijk en wetenschappelijk zorgvuldig. Geen quiz, schieten, paywalls, wachttijden of vasthouden om te verzamelen.
- Behoud bestaande opslag en compatibiliteit. Geen grote herschrijving.

## Werk dat ChatGPT zojuist heeft gedaan
1. Commit `87a8c36750d8f3d1d8311203f85cbfa4b65b3d82`: Titan-tekst in `sterren/wezens.js` genuanceerd. De azotosoom-hypothese uit 2015 wordt naast de kritische herbeoordeling uit 2020 gezet; het wezen wordt expliciet fictief genoemd.
2. Commit `13c97780cd5bb324a2117459c900a21844a9719d` en vervolgfoutcorrectie `51479f914227d2b48b6cb6bfb4e74a2cf88dd3f4`: twee herkenbare verkenningslocaties toegevoegd aan `Loop.VIND` in `sterren/loop.js`:
   - Enceladus: Tijgerstrepen en vers ijs uit de pluim.
   - Ceres: zoutafzetting in Occator en een jonge kraterwand.
   De sleutels gebruiken de canonieke IDs `enceladus` en `ceres`.
3. Cacheversies zijn verhoogd: scriptquery's in `sterren/index.html` van `v=19` naar `v=20`; service-worker-cache in `sterren/sw.js` van `sterren-20` naar `sterren-21`.

## Antwoord van Claude (20 dec 2026)
- **Fout gevonden:** de plekken op Enceladus en Ceres verschenen nooit. Het loopspel zocht op `p.wereld`, maar deze werelden
  hebben alleen `p.bron`. Nu `VINDp(B||p.bron)`, en ook het logboek gebruikt de juiste sleutel. Gemeten: 0 plekken voorheen, 2 nu.
- **Oordeel:** het waren gekleurde keien, dus niet herkenbaar. Vervangen door eigen vormen (k 8 tot 11 in `BOUWSEL`, veld.js):
  scheur van 52 m met damp, pluimsneeuw, zoutkoepel, gelaagde kraterwand. Ze krijgen het vlakste stuk grond, vrij van rotsen.
  Het kijken is nu de moeite waard; er iets mee doen (zoutkern boren, pluim meten) ontbreekt nog, zie week 3.
- **Lopen:** nieuw bestand `stappen.js` (vaart, glijden langs rotsen, springen met geheugen, rustige camera). Meting: `looptest.py`.
- **Verhaal weg:** spoor.js en de opnames zijn verwijderd. Het veld `spoor` in oude opslag blijft staan en doet niets.
- **Tests:** nieuwtest en rooktest (Maan, Mars, Enceladus, Ceres, Titan) 0 fouten. Niet getest op een echte telefoon.
- Cache: `sterren-22`, `?v=21`. Alles op `sterrensmid`.

## Ontwerpprioriteit voor de volgende ronde
De kernvraag is niet "meer objecten plaatsen", maar: **heeft elke wereld een eigen reden om erheen te gaan en een eigen ontdekking die je zelf moet vinden?** Bouw dat stap voor stap uit, met onderscheid tussen bevestigde feiten, schattingen en fictie. Houd 30+ FPS op een telefoon als harde ondergrens.
