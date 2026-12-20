# Wezens en jagers

Status per onderdeel staat in de tabellen. Code: `sterren/jagers.js` (jagers), `sterren/wezens.js` (vreedzaam leven en planten), `sterren/nest.js` (nesten).

## 1. Wat er nu is (gecontroleerd in de code, 20 dec 2026)
Elke wereld heeft precies één soort jager (`WAAR` in jagers.js). Op dode werelden is het een achtergebleven machine (`m: 1`), elders een verzonnen wezen.
Elke jager heeft **één zintuig** (`zin`) en **één manier van bewegen** (`gang`). Daardoor heeft elk een andere zwakte. Je kunt niet vechten.

| Soort | Wereld | Zintuig | Gang | Zo ontloop je hem nu |
|---|---|---|---|---|
| Dwaalwagen | Maan | zicht (kegel, lamp in het donker) | rijden | uit zijn kijkrichting blijven, lamp uit |
| Roesthond | Mars | trilling | lopen | sluipen, niet rennen |
| Zonnerad | Mercurius | zon (jij in het licht) | rollen, snel | in de schaduw van rotsen blijven |
| Drukkrab | Venus | beweging | lopen | stilstaan |
| Klemspin | Bennu, puin | trilling | springen | sluipen |
| Zwavelgloeier | Io | warmte | lopen | stilstaan tot je pak afkoelt |
| IJsduiker | Europa | beweging | graven | stilstaan, bij grote rotsen kan hij niet |
| Poollichtkwal | Ganymedes | lamp | zweven | lamp uit in het donker |
| Kraterwachter | Callisto | kijk: beweegt alleen als je niet kijkt | lopen | naar hem blijven kijken |
| Nevelrog | Titan | trilling | zweven | sluipen |
| Pluimslang | Enceladus | warmte | graven | afkoelen, rotsen |
| Pekelworm | Ceres | trilling | graven | sluipen, rotsen |
| Scherfzwerm | Psyche, puin | radio (je scanner) | zweven | niet scannen in de buurt |
| Vorstganger | Pluto | warmte | lopen | afkoelen |
| Trilloper | ster 91262 | trilling | lopen, snel | sluipen |
| Roodmantel | ster 21421 | zicht | lopen | kijkrichting |
| Schemerroedel (3) | ster 27989 | trilling | lopen, valt van drie kanten aan | sluipen |
| Stille wachter | ster 65474 | kijk | lopen, heel snel | kijken |
| Stormrog | ster 24436 | lamp | zweven | lamp uit |
| Haakspringer | ster 32349 | beweging | springen | stilstaan |

Gedrag dat al gebouwd en **technisch getest** is:
- Toestanden: `ver` (patrouille), `zoekt` (heeft iets gemerkt), `jaagt`, `rust` (bij zijn nest).
- Een nest met sporen ernaartoe. Op sommige werelden blijft hij in zijn gebied (`GEBIED`: maan, Mercurius, Venus, Mars, Ganymedes, Callisto, Ceres, Bennu, Psyche). Daar is de omgeving het echte gevaar.
- Rustritme: om de paar minuten terug naar het nest. In een storm kruipt hij weg.
- Boren trekt hem aan (`fase 2`). Met de techniek `stilleboor` minder ver, met `zolen` voelt hij trillingen minder ver.
- Geluid: een tik of piep links of rechts als hij je opmerkt, een brul als hij dichtbij komt. Trillen op de telefoon.
- Bij je lander, je post (met stroom) en in smalle grotspleten ben je veilig.

Vreedzaam leven (`wezens.js`): de schildloper (grazer, voelt voetstappen), het zeilvlies (Titan) en planten bij sterren. Het is **gebouwd**, maar komt weinig voor en levert niets op.

**Gespeeld:** alleen kort door Thijmen. Of je de zintuigen echt leert herkennen, weten we niet.

## 2. Vergelijking met de nieuwe visie
| Archetype uit de visie | Is er al iets? | Wat ontbreekt |
|---|---|---|
| Schuiljager (camouflage) | Nee | Helemaal |
| Lichtzoeker | Ja: poollichtkwal, stormrog | Hij reageert alleen op je lamp, niet op andere lichtbronnen. Je kunt hem dus niet weglokken |
| Graver (trilling, onder de grond) | Ja: ijsduiker, pekelworm, pluimslang | Bijna goed. Hij kijkt nog niet naar trillingen van boor, accu of wagen |
| Stalker (volgt op afstand, leert) | Nee. De kraterwachter lijkt er iets op | Volgen zonder aanvallen, en leren van wat jij steeds doet |
| Territoriaal | Deels (`GEBIED` met nest) | Duidelijke grens die je kunt zien, waarschuwen voordat hij aanvalt |
| Nieuwsgierige of vreedzame fauna | Zwak (schildloper) | Gedrag waar je iets aan hebt, en een reden om het op te zoeken |

| Omgang uit de visie | Is er al iets? |
|---|---|
| Vermijden door signalen te herkennen | **Ja**, de kern van het huidige systeem |
| Afleiden (geluid, licht, warmte) | Nee (stenen gooien is in ronde 14 verwijderd) |
| Verjagen met gereedschap | Nee |
| Vangen met een val | Nee |
| Onderzoeken (observeren, monsters) | Nee. Bewust niet, door besluit B7. Zie V3 |

**Conclusie:** het fundament (één zintuig en één gang per soort) is goed en moet blijven. Wat ontbreekt is **dat jij iets terug kunt doen**. Er hoeven vooral niet meer soorten bij.

## 3. Ontwerp: zintuigen en prikkels
Alles wat je in het veld doet of neerzet, geeft een **prikkel**. Een wezen reageert alleen op prikkels van zijn eigen zintuig.

| Prikkel | Komt van | Zintuigen die erop letten |
|---|---|---|
| trilling | rennen, springen, wagen, boor, vallen | trilling, graven |
| geluid | boor, inslag, lokfluit, je stem bij paniek | trilling (zwak), alle (heel dichtbij) |
| licht | je lamp, flare, de post met stroom, lichtbaken | lamp |
| warmte | je pak na rennen of boren, warmtepatroon, accu | warmte |
| beweging | jij, je wagen, een draaiend lokmiddel | beweging, zicht |
| radio | scanner, drone, sonde | radio |
| zon | jij in het licht (alleen op Mercurius-achtige werelden) | zon |

Elk wezen kiest uit alle prikkels om hem heen de sterkste, rekening houdend met afstand en zicht. Gevolg:
- **Afleiden** wordt gratis: een flare is een lichtprikkel, een lokfluit een geluidsprikkel. De lichtzoeker gaat naar de flare, niet naar jou.
- Het werkt **consequent**. Het zintuig dat bepaalt wanneer hij je opmerkt, bepaalt ook waarmee je hem weglokt. Dat leer je één keer.
- Een **nieuw wezen** is een regel data: zintuig, gang, reacties. Er komt geen nieuwe code bij.

## 4. Ontwerp: reacties per soort
Elke soort krijgt in `LIJST` een paar velden erbij (ontwerp, nog niet gebouwd):

```js
// voorbeeld, ontwerp
lichtkwal: {zin: 'lamp', gang: 'zweef',
  lok: 'licht',          // waarop hij afkomt (afleiden)
  schrik: 'flits',       // wat hem wegjaagt (verjagen)
  vang: null,            // niet te vangen
  aard: 'jager',         // jager | territoriaal | stalker | schuil | vreedzaam | nieuwsgierig
  teken: ['zoem', 'gloed'],  // waaraan je hem herkent voordat hij je ziet
  veld: ['lamp', 'flits', 'rust_donker']}  // wat je in je veldboek kunt vastleggen
```

**Gedragsarchetypes** (`aard`) bepalen wat hij doet als hij iets merkt:
| Aard | Merkt jou op | Merkt een lokmiddel op | Doel voor de speler |
|---|---|---|---|
| jager | jaagt | gaat ernaartoe | ontwijken, afleiden |
| territoriaal | waarschuwt (geluid, houding), valt pas aan als je doorloopt | negeert het | grens herkennen, eromheen |
| stalker | volgt op afstand, komt dichterbij als jij steeds hetzelfde doet | wordt nieuwsgierig | afwisselen, terugkijken |
| schuil | ligt stil en lijkt op een rots. Te dichtbij: uitval | negeert het | sporen en kleine verschillen leren zien |
| vreedzaam | vlucht | negeert het | volgen en bekijken, leidt naar iets |
| nieuwsgierig | komt kijken, raakt niets | komt kijken | levert een vondst of wijst een plek aan |

## 5. Tegenzetten (ontwerp)
Beperkt en elk met een duidelijk doel. Ze worden gemaakt in de basis. Ze komen pas vrij als je het wezen hebt waargenomen (zie §7).
| Middel | Prikkel | Werkt op | Kost |
|---|---|---|---|
| Flare | licht, 20 s | lamp-zoekers | 1 zwavel + 1 koolstof |
| Lokfluit | geluid en trilling, 15 s | trilling, graven | 1 plaat |
| Warmtepatroon | warmte, 30 s | warmte | 1 zwavel |
| Flitser | verjaagt (schrik) | lamp, zicht | herbruikbaar, chip |
| Trilval | vangt een graver die eroverheen gaat | graven | staal + chip, één keer |
| Radiostoorder | verbergt je scanner | radio | glas + chip |
Bijzonder: **kijk**-wezens (kraterwachter, stille wachter) hebben geen middel. Je enige tegenzet is je blik. Zo blijft er afwisseling.

## 6. Architectuur (technisch plan)
Nu zit alles in `voelt()` in jagers.js: een `switch` op `q.zin` die direct naar de speler kijkt.
Stappen, elk los te testen:
1. **Prikkellijst per beeld** (`s.prik = []`). De speler voegt er elk beeld zijn prikkels aan toe (trilling volgens `lawaai`, licht als `e.lampAan`, enzovoort). `voelt()` leest daaruit in plaats van direct uit de speler. **Het gedrag mag hierbij niet veranderen.** Test: dezelfde bot-run met dezelfde seed levert dezelfde jachtmomenten op.
2. Wezens kiezen het sterkste doel uit de lijst. Lokmiddelen zijn dan gewone objecten die een prikkel geven.
3. `aard` toevoegen. Eerst alleen `jager` (wat er nu is) en `territoriaal` (nest plus `GEBIED` bestaat al).
4. Veldboek (§7).
5. Nieuwe archetypes: `schuil`, `stalker`, `nieuwsgierig`.

## 7. Veldboek en onderzoek (xenobiologie)
- Het spel zegt nog steeds niets vooraf (besluit B7 blijft).
- Wat jij waarneemt, wordt vanzelf vastgelegd: "reageerde op je lamp", "stopte toen je stilstond", "kwam af op de flare". Het boek toont alleen wat jij hebt meegemaakt, zonder uitleg.
- Twee waarnemingen van hetzelfde zintuig maken een tegenzet vrij in de basis.
- Een monster van het wezen (achtergelaten schub, slijm, onderdeel bij het nest) in het lab maakt een verbetering vrij: bijvoorbeeld een pakcoating die je minder warm laat lijken.
- Zo wordt leren door kijken beloond, zonder dat tekst het voorzegt.

## 8. Per wereld een ecosysteem (ontwerp)
Eén jager per wereld is te dun. Doel per wereld: **één bedreiging en één vreedzame of nieuwsgierige soort**, die elkaar beïnvloeden.
| Wereld | Bedreiging | Tweede soort (nieuw) | Wisselwerking |
|---|---|---|---|
| Mars | Roesthond (trilling) | Stofkruiper, vreedzaam, vlucht bij trilling | Vluchtende kruipers verraden waar de hond is |
| Europa | IJsduiker (graaf) | Ijsbloem, schuilt, gaat open bij stilte | Waar bloemen dicht zijn, is de duiker net langs geweest |
| Ganymedes | Poollichtkwal (lamp) | Glimmers, nieuwsgierig, geven zelf licht | Glimmers trekken de kwal weg, of juist naar jou |
| Titan | Nevelrog (trilling) | Zeilvlies (bestaat al) | Zeilvliezen drijven weg van de rog |
| Maan, Mercurius | Machines | Geen leven (klopt met de wetenschap) | De omgeving is het gevaar |

## 9. Eerst uitwerken (fase 2)
Drie soorten, gekozen omdat ze elk iets anders laten zien en hun werelden al goed werken:
1. **Poollichtkwal** (Ganymedes): afleiden met licht. Het duidelijkste voorbeeld.
2. **Roesthond** (Mars): sluipen en lokken met geluid. Mars wordt het meest gespeeld.
3. **Een nieuwe schuiljager** op een sterplaneet: test of camouflage op een telefoonscherm te zien is.
Klaar als: een speler die het spel niet kent, binnen drie landingen zonder hulp zegt waarop elk van de drie reageert.
