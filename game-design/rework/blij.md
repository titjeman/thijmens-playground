# Blije werelden (25 december 2026)

**26 december 2026:** de rijke werelden vervangen een deel hiervan. Het spel is verstopt, na het feest blijf je buiten, geen stoet dieren meer. Zie `rijk.md`.

**Oordeel:** ja, maar alleen als je er iets doet wat nergens anders kan en je basis iets krijgt wat nergens anders vandaan komt. Vier werelden heetten al lief, maar je liep er rond en pakte iets op, net als op de enge. Meer kleur alleen lost dat niet op.

| Wereld | Echt | Wat je doet | Wat je basis krijgt | Dier (verzonnen) | Licht en geluid | Beter worden |
|---|---|---|---|---|---|---|
| **Titan** | Lucht ruim vier keer zo dicht als thuis, een zevende van de zwaartekracht: met vleugels aan je armen kun je er vliegen | Vliegen. Knop vast is klimmen, los is zweven. Vang luchtbellen methaan | Drie vluchten voor half geld: methaan is echte raketbrandstof | Wappers: slapen in de bel, vliegen daarna in een V achter je aan | Goud en perzik, zachte bellen | Verste vlucht zonder landen |
| **Enceladus** | Geisers blazen zeewater de ruimte in, een zwembad vol in een paar uur | Van geiser naar geiser springen zonder het ijs te raken | IJsput meteen vol, zes uur lang drie keer zo snel | Sneeuwneusjes dansen op elke geiser die je aanzet | Turquoise ijs, Saturnus, regenboogkring | Langste reeks |
| **Ceres** | Zout uit pekel van onder de grond, ook ammoniumzout. Dat zit thuis in kunstmest | Strooi pekel en waar jij loopt groeit een tuin van zoutbloemen. Hij blijft staan | Kas een dag dubbel zo snel | Krukels, met bloemen op hun huisje | Zwarte hemel, tuin die zelf licht geeft | Grootste tuin |
| **Miranda** (nieuw) | Verona Rupes: een klif van 5 tot 20 km. Vallen duurt een minuut of twaalf | Van de klif glijden op het deksel van je lander, en springen | Smelterij en werkplaats een dag dubbel zo snel: een lens van helder ijs bundelt zonlicht (verzonnen) | Glijbuiken, elke afdaling meer | Lichtblauw, Uranus groot aan de hemel | Verste sprong |
| **Bennu** | Zo los als een ballenbak, en een rots van duizend ton weegt er een paar kilo | Rotsen zo groot als een huis optillen en gooien. De Stuiters stapelen ze | Je volgende twee gebouwen in de helft van de tijd: bouwsteen | Stuiters, ronde pluizenballen onder elke rots | Warm, elke rots krijgt een kleur | Hoogste toren, blijft staan |
| **Alfa Centauri** (nieuw) en elke rustige ster | Twee zonnen als die van ons: dus twee schaduwen. De planeet is verzonnen | Muziek lopen: elke bloem is een toon, het veld speelt jouw lied terug | Zaad voor een zingbloem op je plein, en een dag een vijfde meer krediet per bestelling | Gappers als band | Twee zonnen, alle kleuren | Langste melodie |

Regels voor alle zes: geen jager, geen storm, geen gevaarlijke grond, zuurstof loopt niet terug, geen klok, je kunt niet verliezen. Halverwege stoppen mag.

## Hoe het in elkaar zit
| Bestand | Wat |
|---|---|
| `gaven.js` (`Gaven`) | De zes gaven, hoe lang ze werken en het rijtje op je basis. `Gaven.geef('water')` deelt uit; `kas()`, `oven(w)`, `bouw()`, `plein()`, `brandstof(p)` geven een getal om mee te vermenigvuldigen. `Gaven.water()` schuift het begin van de put naar achteren en werkt dus met elke vulsnelheid |
| `blij.js` (`Blij`) | Welke wereld blij is (`VAST`, en elke rustige ster), licht en kleur (`LICHT`), teller, wegwijzer, vonken, muziek, feest, en wat het planscherm laat zien |
| `blijwereld.js` | De zes werelden (`L`) en het eigen land van Miranda (`H.klif`) |
| `blijdier.js` | Kudden: drie tekeningen voor een hele groep. `bots()` zorgt dat je er niet doorheen loopt |
| `sterren-dev/blijtest.py`, `blijbot.js`, `blijkijk.py` | De test met twee echte vingers, hoe de bot speelt, en beelden midden in het spel |

- Een blije tocht is `s.tocht === 'blij'`; dan bestaat `s.bl`. `veld.js` slaat dan rotsen van de blikvanger, vondsten, keuzes, wagen en vulling over, `overleven.js` en `expeditie.js` doen niets.
- Nieuwe wereld: regel in `VAST`, `GAVE`, `BUIT`, `LICHT`, een object in `L`, en drie teksten (`bl_`, `blk_`, `blw_`).
- Eigen beweging: `fys` geeft `{sn, gr, nat, klap}` terug, of niets als gewoon lopen goed is.
- `L.x.max` bepaalt hoe lang het duurt: `NB` bellen, `NG` geisers, `VAK` en `NODIG` (tuin), 3 afdalingen, 6 rotsen, `PER` bloemen per bolletje.
- Lief zijn nu ook Bennu, Miranda, Alfa Centauri, Vesta, Halley, Arrokoth en Trappist-1, en oranje reuzen tot 20 keer de zon (`rustig` in jagersoort.js).
- Op blije werelden staat in plaats van de expeditie de blije tocht. Verzamelen en ontdekken blijven, en daarmee ook het verse zout van Ceres en de pluim van Enceladus.

## Denkwolkjes (dieren.js)
`DENK` tekent nu echte plaatjes: de steen die een Dobber of Gapper wil (`wil`), het jong van de Sneeuwneus, de Krukel met jou ernaast, en de springknop. Hetzelfde plaatje staat op de knop en op het label bij de steen (`Dieren.plaatje`). Heb je niets bij je, dan loopt de Dobber er zelf naartoe (`toon`).

## Enceladus en Ceres, rijk (`rijkijs.js`, 26 december 2026)
Plekken staan in `E` en `C` bovenaan elk deel; verplaatsen doe je daar, de rest (hoogte van het land, rotsen weg, kleur per streek) volgt vanzelf.
- **Enceladus:** grote geiser als lift naar de ijsboog, glijbaan naar het spiegelmeer, ijsorgel, gasveld (zweven), blauwe spleet met de zee onder het ijs, warm bad, glijheuvel, slapers en springles van de Sneeuwneusjes, ijshart (dicht tot zingijs onderzocht is).
- **Ceres:** Occator (spiegels duwen), Ahuna Mons (klimmen en glijden), pekeltrap (korst breken), kruisbed (twee ronden), glimspoor naar het nest, zoutgrot (kristallen wekken), nachtknop (dicht tot grotkristal onderzocht is).
- **Soms:** geiserspel, vissen onder het ijs, reuzenkwal, vallende ster; tuinspel, lichtzwerm, weggerold ei, vallende ster. De geisers en bedden liggen in een kom met een hoge rand (`kom`), op een van twee plekken.
- **Klokbloemen:** twaalf per wereld, bewaard over bezoeken heen.
- Twee lagen (grot onder dak, boog boven land): `s.H` kijkt naar hoe hoog je bent (`E.op`, `C.op`). Binnen houdt `cam` de camera in de grot.
- Moeilijkheid: `GH` (geisers), `TS` (tuin), en de drietallen in `zwerver`.
- Testen: `sterren-dev/ijsbot.py` speelt alles uit, `ijsbot.py <app> spel` meet hoe vaak een spelletje lukt. `ijsweg.js` wijst de bot van `rijktest.py` de weg.

## Onder de grond en de nachtvlakte (`rijkdiep.js`, 26 december 2026)
Sleutels `diep` en `nacht`; `STERWERELD(p)` (rots) zegt welke ster welke krijgt.
- **diep:** het land boven is een gewoon veld met een gat. Het stelsel eronder is een eigen huid uit `hol(x, z)`: vloer en plafond per plek, uit `ZAAL` (zalen) en `GANG` (gangen). `wissel` tekent alleen boven of beneden. Kleur, mist (`zw`) en gloed horen bij de zaal. Bewegen: `Q.fys` (touw, drijven), kruipen gaat vanzelf waar het laag is. Lamp: `M.sp`, met schaduw. Tests: `window.DIEP`.
- **nacht:** `M.U` is het licht dat jij maakt: `tr` is je spoor (beeldje van 256 bij 256 over het land), `pu` acht golven. `nachtMat` laat een plant daarop reageren, de grond doet het zelf. `golf(s, b, x, z, kracht)` en `spoor(M, x, z, straal, kracht)`. Tests: `window.NACHT`.
- Bewaard over bezoeken heen: tien tekeningen op de wand (diep) en twaalf zaden die een ster worden (nacht).
- Testen: `python3 sterren-dev/ijsbot.py sterren diep,nacht` speelt alles uit; `... spel:vloed` en `... spel:loper` meten de spelletjes. De bot van `rijktest.py` kent de weg in de grotten niet.
