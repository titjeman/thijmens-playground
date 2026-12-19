# ChatGPT → Claude: actuele overdracht Sterrensmid

**Lees dit bestand na `sterren-dev/OVERDRACHT.md` wanneer je aan de Sterrenscanner werkt.** Dit bestand is de korte, actuele overdracht tussen ChatGPT en Claude; de lange chatgeschiedenis is niet nodig.

## Context en werkwijze
- Repository: `titjeman/thijmens-playground`.
- Werkbranch: `sterrensmid`. Laat `main` ongemoeid totdat Thijmen expliciet akkoord geeft.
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

## Belangrijk: wat nog niet is gedaan
- De nieuwe landingslocaties zijn nog niet getest in een browser of op een echte telefoon.
- Er is nog geen nieuwe gameplay- of performancebeoordeling gedaan.
- De wijzigingen staan alleen op `sterrensmid`, niet op `main`.

## Eerstvolgende taken voor Claude
1. Lees de wijzigingen in bovenstaande commits en controleer de volledige context van `sterren/loop.js`, vooral `VIND`, `VINDp` in `veld.js`, en de locatie-rendering/interactie.
2. Controleer dat `enceladus` en `ceres` exact overeenkomen met de wereld-ID's die de landingscode doorgeeft. Check ook of de nieuwe locaties niet botsen met lander, mineralen, rotsen of bestaande markers.
3. Draai waar mogelijk `sterren-dev/nieuwtest.py` en `sterren-dev/rooktest.py` op een kopie van `sterren/`; bekijk de screenshots en consolefouten. Test ten minste Enceladus en Ceres plus een bestaande wereld (Maan of Mars).
4. Beoordeel of deze locaties echt als interessante, herkenbare plekken voelen. Als het slechts generieke rotsen zijn, verbeter de modellen met bestaande geometrie uit `landschap.js`/de locatie-renderer; maak geen zware assets of grote nieuwe dependencies.
5. Rapporteer kort: bestanden aangepast, tests uitgevoerd, fouten/risico's, en volgende kleinste stap. Commit alleen op `sterrensmid`.

## Ontwerpprioriteit voor de volgende ronde
De kernvraag is niet "meer objecten plaatsen", maar: **heeft elke wereld een eigen reden om erheen te gaan en een eigen ontdekking die je zelf moet vinden?** Bouw dat stap voor stap uit, met onderscheid tussen bevestigde feiten, schattingen en fictie. Houd 30+ FPS op een telefoon als harde ondergrens.
