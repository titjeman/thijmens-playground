# Diepgang: wat je doet en beslist op een landing (versie 56)

## Oordeel over versie 55 (bot die bordjes volgt, zes landingen, `diepgangmeet.py`)
- Gemiddeld **2,9 bordjes en stippen tegelijk**, hoogstens 7. De speler liep van naam naar naam.
- Op drie van de zes landingen zat de rugzak vol na **37 tot 49 tellen**. Daarna was teruglopen het enige dat overbleef.
- 5 tot 20 tikken op dezelfde knop. **Geen enkele keuze** met gevolgen, behalve hooguit twee kaartjes met een kans in procenten.
- Alles ligt even ver en is ongeveer evenveel waard. Verder lopen loont nauwelijks. Oordeel: ophaallijst, geen tocht.

## Wat er nu is
1. **Lezen zonder bordjes** (`pronk.js`, `veld.js` vlag `s.lees`). Alleen de lander heeft een naam. Elke grondstof heeft op elke wereld dezelfde kleur (`KL`). Gruis op de grond wordt dikker naar een ader toe. De scan stuurt hooguit drie bogen licht uit: ligt het dichtbij, dan stopt de boog erop, ligt het ver, dan zie je alleen de kant. Sta je stil, dan hoor je de dichtstbijzijnde vondst links of rechts.
2. **Twee van de vijf** (`gerei.js`): lading, lier, lamp, ballon, schuim. Kiezen op het planscherm. Een knop klopt als hij hier iets kan. Samen: lading opent en lokt jagers weg, ballon vliegt de vondst naar huis; lamp laat hem eerst groeien; schuim is een rots voor alle bestaande regels (`s.blok`), dus ook dekking.
3. **Vier grote vondsten** op 30 tot 150 meter, elk rijker dan de vorige. Een tegelijk, en hij maakt je traag. Volle rugzak: de knop ruilt het gewoonste voor iets zeldzamers. Wat je laat staan, staat er de volgende keer nog (`Smid.s.prk`) en thuis zie je het als schim.
4. **De wending** (`wend`): knal geeft naschokken met nieuwe aders, groei trekt een pad van kristal naar de volgende vondst, hand of lier laat het licht zakken terwijl de vondsten feller gloeien.
Weg: keuzekaartjes met een kans (behalve de tunnel), lichtzuilen boven stenen, bordjes bij dekking en slechte grond.

## Regels
- Begint bij `vl` boven 2; niet op de eerste landing en niet op een vrolijke tocht (`s.bl`).
- Opslag, allemaal optioneel: `prk` {wereld: {g, w}}, `grk` (gekozen twee), `grg` (gebruikt).
- Nieuw gereedschap: regel in `SET`, functie in `DOE`, zo nodig `LOOP` en `KAN`.
- Testen: `diepgangtest.py`, `diepgangbeeld.py` (fotostrook), `diepgangmeet.py` (bordjes en tijd).
