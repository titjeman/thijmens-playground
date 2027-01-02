# Sterrensmid: overdracht (lees dit eerst)

**Status:** staat live op `main`, map `sterren/` (GitHub Pages). Nieuw werk eerst op branch `sterrensmid`, pas na testen naar `main`.
**Opdracht van Thijmen (19 dec 2026):** bouw concept 1 t/m 5 in de Sterrenscanner, zeer speels, maar feiten blijven kloppen. Hij wil verder kunnen waar het gebleven is.

## Ontwerp
Reizen → buit pakken → smeden → schip beter → verder/heter. Maanbasis is thuis.
- `sterren/smid.js` (`Smid`): voorraad, buit per plek, mijnen met hitte, verbeteringen, gebouwen, sonde, supernova-alarm. Opslag: localStorage `sterren.smid`.
- `sterren/basis.js` (`Basis`): 3D-maanbasis (three.js) met tabs Bouwen, Schip, Sonde.
- Buit: planetoïde/rotsplaneet = ijzer, ijsmaan = water, rode reus = koolstof, blauwe reus = zuurstof en silicium, supernovarest = titanium, botsende neutronensterren = goud, zelf gevonden met camera = sterrenlicht.
- Hitte: vasthouden = laden, hitte loopt op, uitbarsting met waarschuwing. 100% = alleen de buit van deze ster kwijt.
- Ster staat vanavond boven de horizon = dubbele buit. 3 ladingen per avond (motor geeft meer). Niets te koop, geen straf voor een gemiste avond.
- Bewust niet: quiz, deelkaart, wachttijd afkopen, vee/planten op verzonnen planeten.

## Werkwijze
- Testscripts in `sterren-dev/` (de vaste tests nemen een map als argument, zonder argument de app uit de repo; oudere scripts wijzen soms nog naar /home/claude/app). `alles.py` = alle objecten. Verouderde scripts staan in `oud/`.
- Na elke wijziging: cache-naam in `sw.js` ophogen en `?v=` in `index.html`.
- Artifact: slug 23feadb1-df83-4e67-8049-cddd8200b7bc (laatste versie 1797677204-06de).

## Voortgang
- [x] 1 smid.js: regels en opslag
- [x] 2 buit pakken in de reis, getest
- [x] 3 maanbasis (basis.js), getest
- [x] 4 koppeling met menu, Vanavond en camera
- [x] 5 (economie gemeten: alles af na ~40 avonden; daarna main en artifact) testen (economie 30 avonden, schermen), feiten, live zetten, artifact

## Volgende ideeën
- Testen op een echte telefoon: voelt de hitte eerlijk, loopt de 3D-basis soepel?
- Wie alles af heeft (na ~40 avonden, gemeten met `econ.py`) heeft niets meer te bouwen: tweede basis op Mars?
- Geluid bij laden, uitbarsting en bouwen. Engels. Daarna pas app-winkels.
- Geschatte getallen in econ.py: kans dat een lading mislukt en hoeveel iemand laadt. Na een test met echte spelers bijstellen.

## Ronde 2 (19 dec, bezig)
- [x] a (gebouwd, nog testen) geluid: laden, uitbarsting, binnen, bouwen, lancering
- [x] b (gebouwd, nog testen) schip en straal in beeld bij buit pakken
- [x] c (gebouwd, nog testen) opdrachten: drie per avond, met beloning
- [x] d (gebouwd, nog testen) leven op de basis: astronauten, karretje, lancering sonde
- [x] e (gebouwd, nog testen) Marsbasis, opent na de maanbasis

## RICHTING GEWIJZIGD door Thijmen (19 dec 11:53) — dit geldt boven het ontwerp hierboven
"Verzamelen met een knop vasthouden is bizar saai. Ik dacht aan rondlopen op de planeet om dingen te verzamelen. Het moet een spel worden dat volwassenen ook leuk vinden, geen niche vlieg- en schietspel. Ik kom ook moeilijk bij mijn thuisbasis." Ook: "Wees kritisch met een agent die blijft checken of het daadwerkelijk leuk is en blijf uitbreiden."
- Nieuw: `sterren/veld.js` (`Veld`): landen en lopen in three.js, astronaut van achteren, scanner, zuurstof, rugzak, keuzemomenten met echte wetenschap. Vervangt het vasthoud-laden in smid.js.
- Vaste Basis-knop op het beginscherm + snelle sprong naar plekken waar je al was.
- Daarna: kritische agent die speelt en op plezier beoordeelt, steeds herhalen.

## Ronde 3 (19 dec middag)
- veld.js (lopen, scannen, keuzes) en spoor.js (verhaal van Noor) getest, geen fouten.
- Elke wereld speelt anders: Titan vliegen, Europa geisers, Mars stofhozen, Io vallende brokken, bij sterren schuilen voor vlammen. Garage geeft een maanwagen bij elke landing. Test: `werk.py`.
- [x] Spelrecensent gaf 5/10 (verhaal 8). Verwerkt: kruisje kost ver van de lander de helft, flessen zelf kiezen, rennen kost meer, 8 zwaardere vondsten plus een grote ader ver weg, minder labels, Noor als ondertitel terwijl je loopt, slot met de aarde, 8 nieuwe keuzekaarten, planetoïde bol met buit boven op rotsen, buit bewaard als de app sluit, knop 'Land op de maan' op het beginscherm.
- Nog open uit het verslag: tunnel van 40 m echt in lopen, dampbron timen, recorders op een plank in de koepel, Noors spulletjes op elke plek, Aldebaran minder op Mars laten lijken.
- Test: `ronde3.py`. Live op main.

## Ronde 4 (19 dec 15:00)
- Tweede beoordeling: 6,5/10 (was 5), gemeten over 72 botlandingen. Daarna verwerkt: 5 in plaats van 8 vondsten per landing, accu voor de maanwagen, wandelen zuiniger, veilige keuze toont de grote ader, 13 s waarschuwing en pijl naar dekking, stofhoos en inslagen beter zichtbaar, verlichte aarde bij het slot.
- Lavatunnel van 60 m om echt in te lopen (maan en Mars, `tunnelIn` in veld.js). Recorders van Noor staan bij de koepel.
- Nog NIET opnieuw beoordeeld na deze laatste wijzigingen. Nooit op een echte telefoon getest.
- Ideeen: tunnels op meer plekken, Noors spulletjes op elke wereld, dampbron timen, tweede verhaal na opname 12, Engels.

## Ronde 5 (19 dec 2026, avond): nieuw fundament
Besluiten van Thijmen: filmisch realistisch, wezens verzonnen maar denkbaar, altijd horizontaal, team mag zelf live zetten.
**Lees SPELPLAN.md (hele spel) en autonomous-city/apps/TEAM.md (werkwijze, rooster).**

Nieuwe bestanden in `sterren/` (leesbaar geschreven, houd dat zo):
- `scherm.js` horizontaal: rechtop gehouden telefoon = `body.kantel`, spel een kwartslag gedraaid; `Scherm.W/H/xy(e)` gebruiken in plaats van innerWidth/clientX. `body.liggend` = lage, brede opmaak.
- `mineralen.js` 44 soorten: `L` (naam, grondstof `s`, vorm `v`, kleuren, uitleg), `W` (kans per wereld), `V` (vormen), `maak()`, `plaatje()` (beeld voor rugzak en verzameling), `omgeving()` (spiegelende hemel).
- `metingen.js` temperatuur in zon en schaduw, tegels op de landingskaart, valproef met echte luchtweerstand, `last()` = extra zuurstofverbruik door hitte of kou.
- `rugzak.js` inhoud bekijken en neerleggen. `v.tas` is per MINERAAL; `Mineralen.naarStof(tas)` maakt er grondstoffen van. `v.ruim` en `Smid.s.m` zijn per grondstof.
- `decor.js` horizon per wereld (`STIJL`), lava, meer, regen, onweer, noorderlicht, ijstorens. `wezens.js` planten, schildloper, zeilvlies. `reiziger.js` het pak met buigende gewrichten.
- `heelal.js` 59 verre objecten, waarvan 16 soorten sterren, plus `GLSL_GAT` (zwart gat met gebogen licht), gebruikt in render.js en reis.js.
- `stem.js` + `stem/*.mp3` opnames (Piper). Nieuwe teksten: `stemmen.py` opnieuw draaien en de duur in stem.js bijwerken.
- `smid.js`: avondlimiet weg. `tank()`, `vlucht(p)`, `water(p)`, `haalt(p)`, `tanken(n)`, `start(p)`. De maan haal je altijd. IJs dat je op een ijswereld naar de lander brengt vult de tank (8% per stuk). `RING` ordent alleen de lijst: niets zit op slot (besluit Thijmen). Gasreuzen staan in Op pad en openen loop.js (duik).

Testen (Playwright met /usr/bin/google-chrome; geen gpu, dus traag):
- `python3 rooktest.py <map sterren> <uitvoermap> [werelden, met komma]` alle schermen, oude opslag, geen fouten. Bekijk de beelden!
- `python3 galerij.py <map>` alle mineralen op een plaat. `python3 econ2.py <map>` bot die vier uur speelt: "keer vast" moet 0 zijn.
- Let op in tests: `history.back()` van de browser slaat stappen zonder echte tik over; gebruik `__sterren.App.terug()`.
Verouderd: veldtest, werk, ronde3, tunnel, econ en smidtest (oude opmaak en avondlimiet).
- `python3 nieuwtest.py <map> <uitvoermap>` nieuwe speler met echte tikken. `kijk.py` zet de camera op een plek naar keuze.

Oordeel criticus op 19 dec, voor de verbeteringen: wil ik verder 6, uiterlijk 6,5, duidelijkheid 6, reden om door te gaan 4.
Daarna verwerkt: eerlijke brandstof (ringen zijn op verzoek van Thijmen weer weg), echte zwaartekracht per wereld, eigen waarden en een eigen herkenningspunt per ster
(decor.js, `p.hip % 5`), aansluitende horizon, tunnel altijd op de maan, aanwijzingen tijdens de eerste landingen, camera over de schouder.
Nog niet opnieuw beoordeeld en nog nooit getest op een echte telefoon door Claude.


## Actuele overdracht voor Claude
Lees ook `sterren-dev/CHATGPT_CLAUDE_HANDOFF.md`. Dat bestand bevat de laatste commits van ChatGPT, wat nog niet getest is en de eerstvolgende concrete taken. Houd de wijzigingen op `sterrensmid` totdat Thijmen akkoord geeft.

## Ronde 6 (20 dec 2026)
Eerst lezen: `dashboard/stand.js` (stand, route, besluiten) en het antwoord van Claude in CHATGPT_CLAUDE_HANDOFF.md.
`stappen.js` doet alle beweging; `veld.js` roept `Stappen.tik` aan. Open plekken (k>=8) hebben geen botsing en mogen een `g.bult` hebben: hoogte waar je op loopt.
Alles over Noor en spoor.js hierboven is vervallen.

## Ronde 7 (20 dec 2026, ochtend): de basis is het speelveld
Akkoord van Thijmen op het plan. Week 1 en het grootste deel van week 2 staan op `sterrensmid`, niet op main.
- `basis.js` is opnieuw geschreven en leesbaar: schermvullend, schuiven en knijpen (`C`, `kijk`), tekens boven gebouwen (`merken`), dok onderin (`dok`), paneel rechts (`paneel('pad'|'silo'|'verz'|'taak'|'schip'|'sonde')`).
- `gebouwen.js` alle modellen (`Gebouwen.G`). `productie.js` recepten, niveaus, bestellingen, krediet, versieringen. Nieuwe velden in `sterren.smid`: pr, sp, kr, nv, be, lv, de, bh.
- `basistekst.js` nieuwe teksten in nl en en. **Nieuwe tekst altijd hier, in twee talen.** Bestaande teksten vertalen we in week 4. Testen in het Engels: `localStorage['sterren.taal']='en'`.
- Elke basis begint met een kas en een eerste oogst. Een landing met buit maakt alle productie af (`Productie.ronde`).
- Tests: `basistest.py` (echte tikken), `prodtest.py` (bot twee uur), naast rooktest, nieuwtest, gastest, econ2, looptest.
- Nog zwak: langste tijd zonder levering 22 minuten in de bot; Mars heeft nog geen productie; ijzer, zuurstof en titanium stapelen op.
- Symbolen: `sterren/ic/*.webp`, gemaakt uit 3D-modellen in `sterren-dev/iconen/`. Nieuw symbool: model toevoegen in modellen.mjs, `three.module.min.js` ernaast zetten, `maak.py` draaien, naam toevoegen in sw.js. Nooit meer platte tekeningetjes (Thijmen vond die goedkoop).
- Rondlopen op de basis (`stap`, `volg` in basis.js) zit bewust achter de koepel en niet op het hoofdscherm. Niet uitbreiden tot spelers het uit zichzelf gebruiken. Test: `loopbasis.py`.

## Criticus (zondag 20 dec 2026)
Cijfers per wereld en de volgorde staan in SPELPLAN.md. `GROOT` in mineralen.js bepaalt de grote vondst per wereld; test: `groottest.py`.
Let op bij beelden uit `rooktest.py`: die test maakt alle vondsten zichtbaar, dus ook de labels "Grote vondst". In het spel verschijnen die pas na Scan.

## Ronde 8 (20 dec 2026): landschappen en materialen
`grond.js` maakt alle grond, landvormen, rotsen en blikvangers. `WERELD_` = materiaal per wereld, `LAND` = landvormen (telt op bij H), `BLIK` = groot landschap voor de landing, `SOORT` = texturen (berekend, geen bestanden).
`kei()` in veld.js gebruikt nu `Grond.steen`. Het licht komt van opzij via `ZIJLICHT` in veld.js. Vergelijken: `landschap.py <app> <uitmap>` geeft van elke wereld vaste beelden.
Let op: een andere rots- of grondvariant met eigen shadercode heeft een eigen `customProgramCacheKey` nodig, anders deelt three.js de verkeerde shader.
Nog zwak: modellen zoals Venera 13 zijn grof, de horizonbergen zijn nog glad, en snelheid op een telefoon is niet gemeten.

## Ronde 9 (20 dec 2026): diepe kernen, stormen en de jager
`expeditie.js` (leesbaar) doet alles: `begin` kiest de plek, `scan` geeft een afstand en een cirkel op het kaartje, `doe` bedient de boor, `tik` loopt elke tel. Haakjes in veld.js: zoek op `Expeditie.`.
- `ZWAAR` = afstand, boortijd, vastlopers en krediet per zwaarte. `kr` heeft een bedrag per kern: 1 dichtbij, 2 verder weg, 3 bij Pluto en andere sterren. Voortgang in `Smid.s.kern` (per wereld) en `Smid.s.kernen`. Pas vanaf de tweede landing.
- Storm: straling op kale werelden (dekking = `dekking()`), stof op Mars en Titan. Donker alleen bij zwaarte 2. Jager alleen bij gewone, rode en blauwe sterren, dus niet op Pluto. Uit te zetten op de landingskaart, dan halve opbrengst.
- Jager "trilloper": toestanden ver, zoekt, jaagt, rust, weg. Hoort rennen op 30 m, rustig lopen op 13, sluipen op 5. Pakt je pas als hij je eerst gehoord heeft.
- Meten: `expeditietest.py <app> <aantal>` (bot). Bekijken: `expeditiekijk.py`. Na een wijziging in ZWAAR of jager() altijd opnieuw meten.
- Nog zwak: een mens is nooit gemeten, slechts een soort jager, Titan heeft geen jager, en sneller dan 30 beelden per seconde op een telefoon is niet bewezen.

## Testmodus (20 dec 2026, wens van Thijmen)
`proef.js`: onbeperkt brandstof, grondstoffen, spullen en krediet. Knop "Testmodus aan/uit" linksboven op de basis. Staat in het artifact vanzelf aan, lokaal uit, en bestaat niet op github.io.
Eigen opslag: `sterren.smid.proef` en `sterren.log.proef`; `Proef.key()` en `Proef.lees()` kiezen de sleutel. `vul()` in smid.js zet bij elke `bewaar()` alles vol. Komt er een ander webadres voor de echte app, controleer dan `mag` in proef.js. Test: `proeftest.py`.

## Ronde 10 (20 dec 2026): twintig jagers, groot land, gevulde werelden
- `jagers.js`: `LIJST` (naam, lijf, zin, gang, v, r), `WAAR` (welke wereld), `LIJF` (modellen met `tik`), `voelt` (zintuigen), `een` (gedrag). Zintuigen: trilling, zicht, beweging, warmte, lamp, radio, zon, kijk. Gangen: lopen, graaf, spring, zweef, rol. Na een jacht heeft een jager even geen zin meer (`j.moe`). `huid()` is het materiaal met vlekken, ribbels, rand en barsten.
- Thijmen: er is geen keuze om zonder jager te spelen. Alleen de allereerste landing is rustig.
- Landmaat: `MAAT` in veld.js (1, 1,7 of 2,4), `s.rand`, `s.M`. Grote werelden gebruiken `tegels` in grond.js: hooguit een tegel per beeld. Losse planetoiden blijven klein.
- `vulling.js`: `W` per wereld, `LEVEN` zes soorten bos, `VORM` de vormen, `tapijt` (zet) voor alles om je voeten. Vakken van 80 meter, zichtbaar op afstand, minder ver als de telefoon het niet trekt (`s.kwal`).
- Zeldzame stukken: `e.nest` in expeditie.js. Pakken maakt lawaai. Voorraadkisten met zuurstof: id `post`.
- Nieuwe lampen halverwege een landing laten het beeld haperen. Maak ze vooraf op sterkte 0 (`voorbereid`, `e.bl`, `e.fl`).
- Tests: `expeditietest.py <app> <aantal> <werelden> [dom]`, `jagerkijk.py [ids]` (portret plus landschap), `jagerfilm.py` (filmstrook). Altijd de beelden bekijken na een wijziging aan een lijf of vorm.
- Nog zwak: kijk-jagers (Callisto, Spica) liet de bot 3 van 6 keer vastlopen; bossen halen 400.000 tot 600.000 driehoeken; nooit op een telefoon gemeten; gasreuzen en de tunnel hebben geen jager.

## Ronde 11 (20 dec 2026): moeilijke werelden, taken, lab, omhoogkijken
Besluiten van Thijmen: jagers waren veel te makkelijk; moeilijke werelden zijn horror; **nergens tekst, melding of hint over de jagers**, ook niet in boek of eindscherm; alles blijft vrij te bezoeken maar met een te zwak pak ga je snel dood; tussenwerelden rond 15 minuten, moeilijke rond 30.
- `stappen.js`: sprint met volle duim en adem (`s.lucht_`, `s.moe`), korte strakke sprong, los laten is een klein sprongetje, stenen tot 1 m zijn beloopbaar.
- `hemelkijk.js`: ster-knop tijdens elke landing. Echte sterren, ook berekend vanaf andere sterren. Kaart met "Alles erover" en "Erheen" (`s.best`).
- `klussen.js`: buitenpost met accu's, meetpalen, kristallen in de grot, en `regie` (geluiden, flikkeren, gedaantes). `grot.js`: doolhof.
- `eigen.js`: eigen bezigheid `WIE` (Ceres zout vergelijken, Ganymedes poollicht volgen, Venus ballon) en lab `TECH`. De ballon: wind draait .3 rad per meter hoogte, zodat elke richting boven de toppen bestaat.
- `expeditie.js`: `nodig(p)` en `pakTijd` (te zwak pak: 2 niveaus tekort 60 s, 1 tekort 120 s), drie levens op moeilijke werelden, 38 s motoren opwarmen voor vertrek.
- `jagers.js`: `sluip` (stalken), `begSchrik`/`schrik`, leert van gooien, `e.reeks` geeft na elke jacht langer rust, `e.gaat`: wie 11 s stil is, verveelt hem.
- Zuurstof: 5 flessen op tussenwerelden, 6 op moeilijke, en een reservefles bij je (`s.reserve`).
- Tests: `tochttest.py <app> <n> <werelden> [dom] [pak=n]` speelt een hele tocht, `ballontest.py`, `eigenbeeld.py`, `klusbeeld.py`. Spelers: `SPELERTEST.md`.
- Nog zwak: de bot haalt op moeilijke werelden zelden de hele tocht; tijden van mensen zijn onbekend; niets is op een telefoon gemeten; gasreuzen en tunnel hebben geen jager; alleen drie werelden hebben een eigen bezigheid.

## Ronde 12 (20 dec 2026): uitzicht, dood en winst, grotkristal
- **Live sinds 20 dec 2026, met akkoord van Thijmen.** De stand daarvoor is commit `22d318a`. Nieuw werk blijft op `sterrensmid` tot hij akkoord geeft.
- `uitzicht.js`: `B` (hemellichamen per wereld, breedte in graden), `omgeving` (bij sterren, per `p.hip % 4`), `DUBBEL` (echte begeleiders), `zon` (grootte zonneschijf), `tekst` (kaart), `kijk` (aanwijsbaar bij omhoogkijken). Kleine schijven staan 1,6 keer groter dan echt. Kijkhoogte na landing is nu `pit: .1`, anders zie je geen lucht.
- `uitslag.js` en `einde()` in veld.js: dood = hele rugzak weg, lander veilig. `Veld.dood(reden)`. Gegrepen is meteen dood, behalve met het reservepak uit het lab. Ophalen laat ook de hele rugzak achter. De schub telt pas bij opstijgen (`s.mons`).
- Grotkristal (`kristal` in STOF, `grotkristal` in Mineralen): alleen in grotten, nodig voor ruimtepak 3, 4 en 5. Luchtbel `bron` in elke grot vult je tank een keer.
- Testmodus op GitHub: `?test` achter het adres zet hem aan op dat toestel, `?test=0` weer uit.
- `app.webmanifest` en app-iconen: op het beginscherm opent hij zonder adresbalk.
- Nog zwak: balans van grotkristal niet gemeten met een speler; op moeilijke werelden kost een greep nu de hele tocht.

## Ronde 13 (20 dec 2026, avond): hardcore survival
Richting van Thijmen: de omgeving is de vijand, voorbereiden moet ertoe doen. Staat op `sterrensmid`, **niet live**. De live-versie is `ef572a6`.
- `overleven.js`: de kern. `PROFIEL` (risico per wereld), `GROND` (gevaarlijke ondergrond), `kan` (wat je pak aankan), `tik` (energie, lichaamswarmte, straling, pakschade, conditie), `nood` (een knop met het dringendste probleem), `schat` (dezelfde regels vooraf, voor het planscherm), `gevaren`. Je gaat dood aan zuurstof op of conditie op; de rest werkt daarop door. De oude pakbalk (`pakTijd`, `nodig`) is weg.
- Pas je `tik` aan, pas dan ook `schat` aan. `overleeftest.py <app> tijden` vergelijkt ze per wereld.
- `uitrusting.js`: voorraad (vakken), paksets, kennis en ontwikkelingen, pak heel houden, graf (rugzak op de plek van je dood), veldkist. Velden in `Smid.s`: vk, pakset, sets, kn, ut, heel, graf, lw, openG.
- `Smid.PAK`: zeven losse pakonderdelen. `lvl(k)` valt terug op het oude `schild`, dus oude opslag houdt zijn niveau. Nieuwe grondstoffen zwavel (Io), zout (Europa) en stikstof (Pluto).
- `plan.js`: planeetkeuze en inpakken, vervangt de oude lijst bij Op pad. Beelden in `plan/` komen uit het spel: `planbeeld.py <app> [werelden]`. Landschap veranderd? Opnieuw draaien.
- Jagers: nest met sporen, `GEBIED` (op dichtbije en kale werelden blijven ze bij hun nest), rusten en schuilen bij storm (`ritme`), machines slopen een verlaten wagen. Nog steeds nergens tekst over ze.
- `RAAR` in mineralen.js: zeldzaamheid 0 tot 4, een schaal voor labels, rugzak, boek en kennis.
- Besluiten die hiermee vervallen: de rugzak is na je dood niet meer voorgoed weg; hij ligt er tot je hem haalt of daar nog eens doodgaat.
- Teksten: `overtekst.js`, nl en en.
- Nog zwak: niets gemeten met mensen of op een telefoon. De bot redt Titan met pak 3 zelden door de jager. Camouflage van jagers en een automatische rover zijn niet gemaakt.

## Ronde 14 (20 dec 2026, avond): elke plek een eigen reden, nesten, doelen, schoner scherm
Verzoek: een reden om bij het nest te komen, elke locatie iets te bieden (ook maan en planetoïden, Titan mag blijven), geen info over de wezens, en zelf bepalen wat het spel compleet maakt. Daarna: scherm schoner tijdens een bezoek, geen tellers of lijst van wat er te doen is, en het gooien van een steen weg.
- `bezig.js` (`Bezig`): 13 nieuwe bezigheden, elk met eigen gereedschap dat voorgoed werkt (`Bezig.heeft(k)`). De werking zit waar die vraag gesteld wordt: overleven.js, veld.js, expeditie.js, uitrusting.js.
- `nest.js` (`Nest`): op 19 plekken één vreemde vondst in het nest plus buit; 6 meesterstukken uit 3 of 4 vondsten (`Nest.meester(k)`). Pas van jou als je levend thuiskomt. Na je eerste scan staat er 'Onbekend signaal'. Nergens staat van wie het nest is.
- `doelen.js` (`Doelen`): 16 mijlpalen, slotscherm (`Basis` → `eind`), zware stand (`Doelen.factor()` = 1.35) en voortgang als code naar een ander toestel.
- Scherm tijdens een landing: `#vklus` (tellers) en `#vgooi` zijn weg, met alle code erachter. Grot en buitenpost krijgen pas een pijl binnen 46 m of na een scan. De uitleg van een bezigheid komt één keer, als je erbij staat (`Bezig.uitleg`). De taakregel verdwijnt na 8 s, behalve bij boren, dragen, vertrekken of als je ergens mee bezig bent (dan een balkje). Rugzak leeg = alleen een pictogram, stroom in procenten pas onder 50%.
- Plan toont geen aantallen kernen, grotten of plekken meer.
- Tests: `bezigtest.py` speelt alles uit en controleert dat er geen tellers in beeld staan.
- Niet gemeten: hoe lang het hele spel duurt, of de jagers zonder gooien nog eerlijk zijn, en alles op een echte telefoon.
- Gemeten met een bot zonder gooien, pak 3: Europa klaar in 14,4 minuten en nooit gepakt. Io na 27 minuten gestopt door zuurstof, ook daar niet gepakt. Van elk één tocht, dus een indicatie.

## Ronde 15 (20 dec 2026, avond): klaarmaken voor launch
- `laden.js` (`Laden`): laadscherm voor landing, basis (eerste keer) en reis. Elke stap is echt werk: motor, wereld bouwen, shaders (`compileAsync` plus één beeld), plaatjes. Tip gaat over het ergste gevaar daar. De eerste landing toont een waarschuwing voor schrik en flitsen.
- Opstartscherm in index.html telt geladen scripts en geeft een knop als er iets niet laadt. `N` is het aantal `<script src>`.
- `instel.js` (`Instel`): pauze (knop rechtsboven, Escape, P, of een andere app openen) en instellingen: volume, kijksnelheid, trillen, rustig beeld, beeldkwaliteit. Automatisch onthoudt de scherpte die de telefoon aankon (`px`). Zuinig tekent zonder schaduw.
- Beeld kwijt (webglcontextlost): herstelt vanzelf (`Veld.herstel`, `Basis.herstel`), na 5 s zonder herstel een uitleg met herstart. Meer dan 25 fouten in 3 s geeft hetzelfde scherm.
- Opslag: elke minuut een reservekopie in `sterren.smid.kopie`, die geladen wordt als het gewone bestand kapot is. `navigator.storage.persist()` wordt gevraagd.
- Letters staan in `letter/`, niets komt meer van Google. `deel.jpg` is het plaatje bij een gedeelde link.
- Camera ging door de lander heen als je er vlak voor stond, opgelost. Pijlen schuiven onder het kaartje.
- Testversie op de telefoon (privé artifact 23feadb1) is bijgewerkt. De testmodus staat daar vanzelf aan.
- Test: `laadtest.py`. Dashboard opent nu met een gewone launchlijst.
- Open: echte telefoons, echte spelers, volledig Engels, foutmeldingen die bij ons aankomen, licentie van enkele planeetkaarten (GPL en CC BY-SA) voor je geld vraagt of naar een app-winkel gaat.

## Ronde 16 (20 dec 2026, avond): basis logisch gemaakt
Kritiek van Thijmen: waarvoor is groente, het lab is onduidelijk en lelijk, half gebouwde kavels overal.
- Groente en maaltijden zijn weg. De kas maakt zuurstof (`lucht`) en koolstof (`kool`), allebei grondstoffen die je pak en flessen nodig hebben. `RECEPT[r].s` zegt wat eruit komt, `Productie.uitVan(r)`. Oude groente en maaltijden worden één keer krediet (`Productie.oud`).
- Bestellingen vragen zuurstof, koolstof, ijs, platen en glas. Krediet koop je terug in grondstoffen bij de silo (`koopStof`, vijf per keer, per dag steeds de helft duurder).
- Geen lege kavels meer. Knop "Bouwen" opent `tekst.winkel` met alle gebouwen van maan en Mars en het versieren. Een gebouw verschijnt pas als het gebouwd is.
- Lab: één lijst uitvindingen (kennis + monsteronderzoek), wat je nu kunt maken staat bovenaan, bij de rest staat wat er mist en waar je het haalt (`WAAR`). Gereedschap staat nu bij Vondsten.
- Bot (prodtest, 2 uur, gemeten): 23 tot 35 bestellingen, 1.200 tot 1.850 krediet.

## Ronde 17 (20 dec 2026, avond): bouwtijd, koepel als hoofdgebouw, pakwerkbank, legeringen
- `werf.js` (`Werf`): één bouwrobot (`Smid.s.bw`) en één werkbank voor het pak (`Smid.s.pw`). Tijden in `TB`/`TP` (2 min tot 4 uur, koepel dubbel, pak 1 min tot 3 uur). Testmodus 60x sneller.
- Niveaus 1 t/m 5 voor koepel, kas, smelterij en zonnepanelen (`Werf.VER`). Geen gebouw boven de koepel, het pak hooguit één erboven. Bestaande spelers krijgen een koepelniveau dat past bij hun pak.
- Een gebouw dat verbeterd wordt, werkt niet: recepten dicht, wat liep schuift de bouwtijd op. Het pak in de werkplaats: je landt met het oude niveau.
- Smelterij maakt nu ook staal (niveau 2), legering (3) en chips (4). Pakniveau 2 tot 5 vraagt platen, staal en glas, legering, chips (`BEWERKT` in smid.js). Nieuwe iconen uit `iconen/modellen.mjs`.
- Pakscherm toont op hoeveel werelden je pak het aankan, en per onderdeel welke werelden erbij komen (`Werf.haalbaar`, `Werf.erbij`).
- Test: `werftest.py`.

## Ronde 18 (20 dec 2026, nacht): minder driehoeken, nieuwe raket
Gemeten met vaste toevalsgetallen (tri.py, driehoeken per beeld inclusief schaduw):
- Maan 440k naar 340k, Mars 479k naar 373k: grondraster 270 naar 220 (midden 0,73 m per punt), bolletjes in mineralen 14x10 naar 9x7 (die stonden er 104 keer, met schaduw), gruis werpt geen schaduw meer.
- Ster 21421 gemiddeld 786k naar 634k (3 zaden): kleine planten verder dan 85 m en middelgrote verder dan 135 m worden niet getekend, tapijt rond je voeten 33 naar 28 m.
- Ster 91262 blijft rond 700k: het koraal is groot (tot 4,6 m) en blijft tot 190 m zichtbaar. Volgende stap daar: een eenvoudiger koraal op afstand.
- Basis 174k, niet aangepast.
- Raket op de basis opnieuw: één draaiprofiel voor romp en neus, gepijlde vinnen met ronde randen, klokvormige straalpijpen, banden en een patrijspoort.


## Ronde 19 (20 dec 2026, nacht): echte sprong, botsing, water, sterren
- Springhoogte per wereld uit de echte zwaartekracht (`Metingen.sprong`, max 6 m, in tunnels 1,4 m); val met dezelfde g. Maan 2,7 m, Mars 1,2 m. Rennend springen 10/10 (looptest).
- Stenen wijken voor bezienswaardigheden en klusobjecten (`grond.vrij`, `veld.opruim`); Apollo-lander staat vrij en blokkeert.
- Meren op Titan en glasvlakte liggen op de laagste oeverhoogte (`decor.oever`): geen zwevend water meer.
- Sterren kijken via het sterretje: slepen niet meer omgekeerd.

## Ronde 20 (20 dec 2026, nacht): meer soorten klussen, accu neerleggen, lange bouwtijden
- Klussen per landing willekeurig: grot altijd, daarnaast 2 (z1) of 3 (z2) uit post, palen, boor, inslag, wrak (`K.V`). Post is dus niet meer altijd daar; `K.st` kan ontbreken (veilig/expeditie/jagers/klaar bewaakt).
- Boor: 21 s in de buurt blijven, maakt lawaai; weglopen zet hem stil. Inslag: na 70-190 s slaat 55-90 m verderop een brok in, baken, 150 s om het hete monster te pakken. Wrak: zware zwarte doos naar je eigen lander (krediet, titaan, chip).
- Gedragen accu of doos neerleggen: knop "Neerleggen" zodra je iets draagt en niet bij de post of lander staat (`Klussen.laatvallen`).
- Wachttijden: nieuw gebouw 5 min, daarna 30 min, 3 u, 10 u, 24 u (koepel ×1,5). Pak: 10 min, 1 u, 4 u, 10 u, 24 u. Testmodus 60× sneller.
- Test: `klustest.py`.
- Besproken, niet gebouwd: de basis als verkenbaar gebied met robot. Advies: basis blijft veilig; de maan wordt het verkenbare gebied vanuit de luchtsluis.

## Fase 0 (20 dec 2026, avond): ontwerpmap
- Nieuwe map `game-design/` (README, GAME_VISION, MONSTERS, MATERIALS, EXPEDITIONS, LONG_TERM_PROGRESSION, ROADMAP, DECISIONS). Die is voortaan leidend voor het ontwerp; deze overdracht blijft voor techniek.
- `sterren-dev/tri.py` (driehoeken meten) staat nu in de repo.
- Eerstvolgende stap: roadmap 1.1, zeldzaamheid tegenover kans.

## Stap 1.1 (21 dec 2026): zeldzaamheid tegenover kans
- `mineralen.js` W: sterplaneten en Psyche krijgen gewone mineralen erbij, zeldzame kansen omlaag. Goudader episch (was legendarisch). Controle: `node sterren-dev/zeldzaam.js` (0 fouten).
- Besluit B20: verhaallijn mag, zo min mogelijk gesproken stemmen.
- Let op: `veldtest.py` faalt al vóór deze stap (klikt op een knop die niet meer bestaat). Is verouderd; repareren of schrappen.

## Stap 1.2 en begin in je basis (21 dec 2026)
- `smid.js`: nieuwe stof `vluchtig` (Vluchtig ijs). `zout` en `stikstof` blijven in STOF zodat oude verwijzingen niet breken, maar `oud()` zet ze bij het laden om (zout → silicium, stikstof → vluchtig). Pakkosten koel/energie aangepast.
- `mineralen.js`: zeezout `s: ''` (verzamelobject), stikstofijs en methaanijs `s: 'vluchtig'`, methaanijs op Titan. `ic/vluchtig.webp` (kopie van stikstof).
- `app.js`: #metbasis gaat altijd naar `App.basis()`. `basis.js welkom()`: kaartje #bwelkom bij `vl == 0` en geen `Smid.s.welkom`. Tests die een verse save in de basis openen moeten `Smid.s.welkom=1` zetten (zie basistest).
- Tests: `oudtest.py` (nieuw), `nieuwtest.py` aangepast. sw `sterren-42`, `?v=41`.

## Informatiepagina's (21 dec 2026)
- Alle 2.557 sterren hebben nu een pagina (was 625). Sterren zonder naam of letter heten `HIP <nummer>` (`s.cat`), zijn aan te tikken tot magnitude 6,6 (iets lager gewogen dan benoemde sterren), en te vinden door "hip 123" te zoeken. Ze krijgen geen naam aan de hemel.
- Het soort (bijv. "Oranje superreus") komt nu uit `Diepte.ster()`, dus uit dezelfde waarden als de uitleg eronder. Eerst stond Canopus als "Witte ster" terwijl de pagina 57× de zon zei.
- `STERDIEP` (werelden.js): 33 heldere sterren erbij met echte waarden; Polaris bijgewerkt naar 37,5 R☉, 5,4 M☉. Nagekeken op het web: Polaris, Canopus, Achernar, Hadar, Enif. De rest uit literatuurwaarden, afgerond.
- Vier sterrenbeelden kregen een langere intro (Ram, Waterman, Steenbok, Cepheus).
- Test: `infotest.py` opent alle 2.730 pagina's.
- Open: 10 benoemde sterren zonder afstand (ρ Leonis e.a., slechte parallax); 56 van 88 sterrenbeelden zonder "zo herken je hem"; ~1.900 sterren zonder echte gemeten waarden (alleen schatting uit kleur en helderheid).

## Rare tekst (21 dec 2026, melding van een vriend)
- 326 sterren zonder sterrenbeeld in de data gaven "in het sterrenbeeld ." Nu ingevuld met de officiële IAU-grenzen (d3-celestial `constellations.bounds.json`, punt-in-veelhoek; klopt voor 2.213 van 2.231 sterren waarvan het beeld al bekend was). app.js laat de bijzin weg als er toch geen beeld is.
- Boek: onbekende mineralen toonden "Bij undefined" (grotkristal ligt alleen in grotten). Nu "In grotten" of "Nog onbekend".
- `teksttest.py` doorloopt beginscherm, basis (alle gebouwen en tabs), boek, bouwen en landingen en meldt ontbrekende tekstsleutels en rare tekst. `infotest.py` controleert nu ook "sterrenbeeld ." en {x}.

## Klantcontrole en reparaties (22 dec 2026)
- **Crash bij de eerste landing opgelost.** Was je allereerste landing een wereld met zwaarte 1 of 2 (15 van de 20), dan mislukte hij altijd: `klussen.js` leent `Jagers.huid`, maar zonder jager (eerste vlucht) had `jagers.js` three.js nog niet. Nu altijd `Jagers.zetT(T)` in `expeditie.js`. Test: `eerstelandingtest.py` (alle 20 werelden met een lege opslag, plus brandstof terug).
- Mislukt het opbouwen van een landing, dan krijg je je brandstof en water terug (`Smid.terugboeken`).
- De testmodusknop zou in een echte app voor iedereen zichtbaar zijn, want Capacitor draait op `localhost`. `proef.js` kijkt nu ook naar het protocol.
- Rood licht wordt onthouden. Beginscherm past op een telefoon die plat ligt. Planscherm en koepelpaneel overlappen niet meer op een kleine telefoon.
- Staat een verbetering dicht, dan zie je op de telefoon nu waarom (`.rd` in `#bdok .bt`).
- Cache: `sterren-45`, `?v=44`.
- De volledige lijst van wat er nog moet gebeuren staat in `game-design/OPDRACHT_APPSTORE.md`.

## Jacht eerlijker en langer blijven loont (22 dec 2026, middag)
- `jagers.js`: `WACHT` (8), `rest()`, `meldt()`. Een nieuwe jacht begint pas weer met een aankondiging als hij 10 tellen niet jaagde. Uit zijn nest stelen geeft 5 tellen.
- `expeditie.js`: `langer()` en `gepakt()` met een tweede kans. `overleven.js`: `TRAAG`, dun ijs kost 7 graden in plaats van 12.
- `Smid.s.rij` en `rijR`: levend thuis op rij en record, alleen op landingen met een jager.
- Eindscherm meldde "Alle meetpalen gezet" als er geen palen waren: opgelost.
- Cache `sterren-46`, `?v=45`. Test: `nieuweling.py`.

## Vangnet (22 dec 2026, blok 1)
- `.github/workflows/sterren.yml`: bij elke push op elke branch zeven tests naast elkaar op een kopie van `sterren/` (de vijf vaste plus `fouttest.py` en `versietest.py`). Job `live` heeft `needs: test` en zet alleen `sterrensmid` door naar `main`, zonder force. Rood: `main` blijft staan. Schermbeelden van een rode test staan 7 dagen bij de run.
- Loopt `main` voor op `sterrensmid`, dan stopt `live`: eerst main in sterrensmid opnemen.
- Wie rechtstreeks naar `main` pusht, slaat het vangnet over. Dat is een afspraak, geen slot.
- `fouten.js` (`Fouten`) laadt als eerste script. Bewaart de laatste 20 fouten in `sterren.fouten` (tijd, versie, melding, plek, aantal): losse fouten, geweigerde beloften en elke `console.warn`/`console.error` met een Error erbij. Zonder webadressen. Er gaat niets vanzelf weg.
- "Fout melden" (maillink, tekst hooguit 1700 tekens gecodeerd) en "Kopieer melding" (alle 20) staan in Instellingen van de kijker, van het spel en op het foutscherm. De ontvanger staat in `MAIL` bovenaan `fouten.js` en is nog leeg: Thijmen vult hem zelf in.
- Versienummer = `?v=` van `fouten.js`. Cachenaam en `?v=` zijn nu hetzelfde nummer (47).
- `tochttest.py`: landing zonder post of met zwarte doos in de hand loopt niet meer vast. `veldtest.py` is weg (`rooktest` en `nieuwtest` doen hetzelfde), 31 verouderde scripts staan in `oud/`.

## Rework (23 december 2026, versie 48)
Blok 2 t/m 7 gebouwd door zes bouwers naast elkaar. Per deel technische notities in `game-design/rework/` (kijker, basis, tocht, beeld, plan, hemel). Lees het deel dat je aanraakt.
- `beurt <commando>` uit de briefing bestaat alleen in die sessie. Tests gebruiken vaste poorten: draai dezelfde test niet twee keer tegelijk.
- Wat een gebouw klaarmeldt loopt via `Werf.gereed()`, niet `Werf.check()`, anders ziet de basis het soms niet.
- Panelen in de basis worden bijgewerkt met `ververs()`: bestaande knoppen blijven staan, zodat een tik of sleep nooit verloren gaat.
- `Scherm.recht(true)` luistert naar de keuze "Basis plat" (`sterren.instel.plat`).

## Stand 23 december 2026, versie 51
- **Wolkenvaart** vervangt de schuifbalk op de vier gasreuzen. Notities en draaiknoppen: `game-design/rework/reuzen.md`.
- **Klantronde**: 25 bevindingen met wat eraan gedaan is in `game-design/rework/klant.md` en `herstel.md`. `tik.js` vangt dubbele tikken op, `Smid` legt voor elke landing alles vast zodat herladen niets kost.
- **Tests op GitHub hebben geen grafische kaart** (2 tot 6 beelden per tel). Daarom maakt `zonderbeeld.py` voor gedragstests een kopie die niet tekent. Tests die naar het beeld kijken, tekenen wel. Een rode test krijgt daar een herkansing, en in `klanttest.py` elk deel ook.
- Laat tests nooit van de datum van vandaag afhangen: op een echte sterrenregendag komt er een feestkaart over de knoppen.
- Lokaal testen: `python3 sterren-dev/tiktest.py sterren` tikt op alle knoppen van tien schermen.
- **Open:** beeldsnelheid op een echte iPhone (vooral de wolken), hoe het vliegen aanvoelt, het mailadres in `fouten.js`.

## Versie 53 (24 dec 2026)
Verzoeken van Thijmen van 23 dec. Notities per deel: `game-design/rework/{jager,thuis,info}.md`.
- **Soorten werelden** (`jagersoort.js`): lief, spannend, meester. Gevaar en buit bewegen mee met je pak en je tochten. Meesterwereld: hooguit drie epische vondsten, elders één.
- **Reuzen** (`schaal.js`): 12 tot 24 meter, Steltlopers tot 43. Let op: een model in `om()` rekent in kleine maat; de plaats moet terug naar echte meters. `jagersoorttest.py` deel `plek` bewaakt dat.
- **Puzzels** (`afloop.js`): elke stap en elke oplossing is zichtbaar, zonder tekst. **Geluid** (`jagergeluid.js`): alleen gemeten, niemand heeft het gehoord.
- **Gasreuzen** (`reusgevaar.js`, `reusdiep.js`): hindernissen, vier lagen met elementen, onderdelen voor het toestel. `reuzen.md` en `reuzen.json` hebben nog de oude cijfers.
- **Planscherm** (`weet.js`, `weettekst.js`): weetjes, kaarten, soort wereld. Bronnen in `BRONNEN.md`. De lange route is uit het spel.
- **Basis** (`plattegrond.js`, `basismerk.js`): plein met vier wijken, symbolen wijken uit.
- Nieuw in de robot: planinfotest, thuistest, jagersoorttest.
Nog open: Mars is voor de bot te makkelijk en Europa iets te zwaar (kleine steekproef; regelaar is het vijfde getal in `L` van `jagersoort.js`), basis boven het streefgetal van 200k driehoeken, infopagina's alleen Nederlands, niets op een echte iPhone gemeten.

## Versie 54 (25 dec 2026)
Verzoek: kritische analyse, sterkere opening, herhaling eruit, nieuwe geluiden overal. Notities: `game-design/rework/{begin,klank}.md`.
- **Opening "Het gat"** (`opening.js`): je staat na één tik op de Maan. Oude spelers zien hem via Instellingen, "Opening opnieuw spelen". `Opening.nodig()` is alleen waar bij een echt lege opslag. Tests die leeg beginnen zetten `Opening.nodig=()=>false`.
- **Het lied** (`signaal.js`, `signaalbasis.js`): 19 vreemde vondsten zijn 19 tonen, met momenten bij 3, 9 en 19. Het planscherm wijst de volgende wereld aan.
- **Bewoners** (`bewoner.js`): drie of vier per wereld, nooit twee keer dezelfde achter elkaar. Een kwart van de spannende landingen heeft een ander gevaar. Testen met `Bewoner.dwing` of `nieuweling.py ... wie=klemspin`.
- **Vast landschap** (`wereldplek.js`): vier landingsplekken en vier dagdelen per wereld; wat je achterliet blijft staan. **Zeldzaam** (`zelden.js`), **keuzes** (`keuzes.js`).
- **Geluid** (`klank.js`, `klanken.js`): één kanaal met begrenzer, 23 achtergronden, tien bodems, vijf families. Achtergrond per wereld stond door een fout altijd uit.
- Nieuw in de robot: openingtest, varietest, geluidlooptest, klanktest.
Botproef per bewoner (3 tochten per keer, dus klein): met kennis bijna overal levend terug op Io, Europa en Mars, op Pluto 1 van 3 bij de IJsduiker. Zonder kennis overleeft op Io en Pluto niemand.
Nog open: 13 nieuwe keuzemomenten alleen Nederlands, dezelfde grondstoffen per wereld elke keer, temperatuur op plan en landingskaart verschilt, geluid door niemand beluisterd, niets op een echte iPhone gemeten.
Nagelopen op 280 landingsplekken van 70 sterren: 12 minder mooi (4 steile starts: s:71681/3, s:25336/3, s:45556/3 en camera bij de grond op s:15863/1; de rest een grote plant tussen camera en astronaut bij de bijzondere plek). Oplossen: planten tussen camera en astronaut verbergen, en in `wereldplek.js` een steile start opschuiven.

## Versie 62 (26 dec 2026, laat)
- **Dieren zijn vast** op alle rijke werelden (`botsen.js`, `rijk`): groepjes via `S.userData.kuddes`, grote dieren melden zich aan met `s.lijven.push(() => [[x, z, straal, yOnder, yBoven]])`. In jungle en kloof doen de grondgraver en de reus dat vanaf de volgende versie.
- **Potjes:** nooit meer lege potjes in beeld of op de plank. Je ziet alleen wat je hebt, even, als je iets vindt.
- **Stoppen met deze landing** brengt je meteen naar je basis, zonder buit. De ophaaldienst van 45 tellen is weg: die werkte niet op rijke werelden, en gaf daar dus niets.
- **Tab Wie** heet nu naar wat er echt gebeurde: Wie was hier al (geland), Ontdekt en bezocht (langs gevlogen), Alleen van ver gezien (nooit een sonde).
- De knop bij een plek op slot legt uit waarom je ergens anders heen moet.
- Test: `diertest.py`. De iPhone 17 van Thijmen: jungle hapert niet, donkere strook is weg.

## Versie 61 (26 dec 2026)
Volwassener en echt verschillend. De 769 rustige sterren zijn vast per ster verdeeld (`STERWERELD` in `rijk.js`): jungle 183 (ook Alfa Centauri), kloof 216, ondergronds 174, nachtwereld 196. De tien weiden van versie 60 zijn weg.
- `rijkbos.js` (jungle en kloof; plek, spiegeling, weer en planten verschillen per ster), `rijkdiep.js` (ondergronds en nacht). Uitleg in `game-design/rework/rijk.md` en `blij.md`.
- Bekend: lianenspel en duikspel zijn voor een beginner zwaarder dan bedoeld; een paar junglesterren zitten op 261k tot 270k driehoeken; tien minuten is in de jungle geschat, niet gemeten; ondergronds en nacht zijn op elke ster dezelfde plattegrond; `teksttest.py` loopt vast, ook op oudere versies.
- Nog niet gebouwd: moeras, ruines.

## Versie 60 (26 dec 2026)
- **Sterrenstelsels** (`stelsel.js`, notities en bronnen in `game-design/rework/stelsel.md`): elf stelsels met een eigen vorm, vertrek van 15 tellen (tik slaat over), zelf vliegen met een vinger, drie tot vijf dingen per stelsel. Vervangt de rondvlucht; andere doelen houden hun reis. Test: `stelseltest.py`.
- **Rustige sterren:** tien gezichten, vast per ster (`rijkrots.js`), met een blikvanger op 25 m bij elke landing.
- Niet op een iPhone gemeten. Het zwaarst zijn het zwarte gat en de wolken van M82.

## Versie 59 (26 dec 2026)
Rijke werelden: Titan, Enceladus, Ceres, Miranda, Bennu en Alfa Centauri plus rustige sterren. Uitleg voor bouwers: `game-design/rework/rijk.md` en `blij.md`.
- `rijk.js` (plekken, strooien in vakken, dieren met een eigen leven via `R.groep`, verstopte spelletjes via `R.kans` en `R.spel`), `monster.js` (potjes, stoffen), `tafel.js` (onderzoekstafel op de basis), `rijktitan.js`, `rijkijs.js`, `rijkrots.js`.
- 52 monsters, 17 nieuwe versieringen. Je landt vrij; het spelletje ligt verstopt en is er niet elke keer.
- Tests: `rijktest.py` (speelt als onbekende speler, duurt lang, niet in de cloud), `ijsbot.py`, `rotstest.py`, `tafeltest.py` (wel in de cloud). `rijktest` op Miranda en Bennu haalt met de zoekende bot niet alle plekken: hij kan niet over eilandjes springen. `rotstest` haalt ze wel.
- Donkere strook: bekende fout in iOS 26 (WebKit 301108). De pagina blijft staand nu altijd zo hoog als het scherm. Helpt dat niet, dan is `status-bar-style` op `black` zetten de zekere weg, maar dan moet de app opnieuw op het beginscherm.
- Bekend: Enceladus is voor wie de weg weet in 4 tot 5 minuten rond; andere rustige sterren dan Alfa Centauri zijn niet bekeken; geluid en iPhone door niemand gecontroleerd.

## Versie 58 (26 dec 2026)
- **Donkere strook op de iPhone:** `innerHeight` meldt 874, maar er wordt tot `clientHeight` (812) getekend. `scherm.js` rekent nu met de kleinste (`laag()`), de klasse `langer` maakt het document even hoog als het scherm en zet de lagen op `absolute`. Knoppen blijven altijd binnen de 812. Alleen nagebootst, nog niet op een echte iPhone bevestigd.
- **Zeldzaamheid** staat nergens meer als woord. Eén rij puntjes voor gevaar met een kristal erachter (buit liep altijd gelijk op); mineralen krijgen `Mineralen.kris(id)` in hun eigen kleur.
- Loopt: ronde "rijke werelden" (BRIEFING.md), takken `v58-kern`, `v58-ijs`, `v58-rots`. Wordt versie 59.

## Versie 56 (25 dec 2026)
Bevat ook alles van versie 55 (die ging niet apart live). Notities per onderdeel: `game-design/rework/{tekst,schrik,diepgang}.md`.
- **Tekst naar beeld** (`prent.js/css`, `korttekst.js`, `infotekst.js`, 73 plaatjes in `ic/`): uitvindingen, doelen, vondsten, bouwen, pak, silo, bord. `woordentest.py` + `woordmax.json` bewaken het aantal woorden per scherm. Maan (497) en Mars (474) in de kijker zijn nog lang.
- **Jagers** (`jagerverloop.js`, `jagerjacht.js`, `dekking.js`): zeven verlopen per landing, nooit twee keer hetzelfde na elkaar; dichtbij komen heeft altijd gevolg; dekking zonder bordjes. Tot en met de derde landing nooit een slapende jager bij aankomst.
- **Diepgang** (`pronk.js`, `gerei.js/css`): 2 van 5 stukken gereedschap, vier grote vondsten die je draagt, scan als richting, ruilen bij een volle rugzak.
- **Gasreuzen** (`reuslagen.js`, `reusdaad.js`, `reusbots.js`): eigen aantal lagen en eigen handeling per planeet, licht verzamelen weg, romp telt.
- Bij het samenvoegen hersteld: jagers stonden zichtbaar op het landingspunt voor ze kwamen (`jagers.js`, `opbouw`); grote vondst kon in het meer op Titan liggen (`pronk.js`).
- Lange tests draaien in de cloud in delen (`greeptest-regels`, `blijtest-tuin,klif`): alles achter het eerste streepje is het derde argument.
- Bekend: `overleeftest.py` verwacht een grot op Europa die er niet altijd is en stopt daar; geluid en iPhone zijn door niemand gecontroleerd.

## Versie 55 (25 dec 2026)
- **Eerste uur** (`begin.js`, notities `rework/start.md`): water haal je zelf op met de emmer, korte begintijden, pomp later.
- **Grepen** (`grepen.js`, `jagerjacht.js`): acht manieren waarop het misgaat, niet altijd dodelijk. Doodgaan brengt je altijd naar de basis (`ontwaak.js`), zonder uitslagscherm. Lander en vondsten blijven.
- **Beesten** (`gezichten.js`, `steltloper.js`, `jagerlijven.js`, `botsen.js`, `reusbots.js`): gezichten, Steltlopers op de wereld zelf, botsing ook in de gasreuzen.
- **Vrolijke werelden** (`blij*.js`, `gaven.js`, notities `rework/blij.md`): Titan, Enceladus, Ceres, Miranda, Bennu en Alfa Centauri, elk met een eigen bezigheid en functie voor de basis.
- **Scherm**: labels vrij van het cameragat, beeld tot de rand als iOS de hoogte te kort meldt.

## Versie 63 (27 december, naar aanleiding van Thijmens berichten van die nacht)
- Rondreis weg: `reis.js` vliegt rechtstreeks (vertrek en doel, een paar tellen). Logboek toont alle dingen in de ruimte zonder dat je ze onderweg moet "ontdekken". Infoblad: is er een foto, dan alleen de foto.
- Kijken liep vast als iOS het loslaten van een vinger inslikte. Nu wint de nieuwste vinger, en een eerste vinger zet alles eerst los (`veld.js`, `basisloop.js`, `opening.js`, `reus.js`). Test: `reistest.py`.
- `pronk.js`: grote vondsten zijn geslepen kristallen op een stenen voet; gedragen zitten ze klein en naar achteren op je rug.
- Adem is een ringetje naast je astronaut (`expeditie.js` `geluidje`, nog steeds `#vlawaai`), alleen zichtbaar als hij niet vol is.
- `steltloper.js` `voorop()`: hals en kop blijven voor de borst.
- Tempo: `Stappen.MENS` (.8). `Stappen.tik` geeft `sn` omgerekend terug, zodat alle drempels in andere bestanden gelijk blijven. Jagers rennen even veel langzamer. De pas wordt langer als je harder gaat.
- Stapgeluid: `zacht()` in `klanken.js`.
- Rondlopen op de basis is liggend, de camera kijkt over obstakels heen.
- Testmodus (`?test`, daarna Instellingen): alles op zijn hoogst, ook niveau, pak, gebouwen en uitvindingen (`smid.js` `alles`).

## Versie 64 (27 december)
- Jungle (`gereedbos.js`, `rijkwakker.js`, `rijkbos.js`): planten als gereedschap, vier plekken die je wakker maakt, avond en nacht, groot dier, kroon. Bewaard in `Smid.s.bos`. Test: `bostest.py`. Nog leeg: minuut 11 tot 15.
- Sterrenstelsels (`stelsel.js`, `sterzicht.js`): vrij rondkijken, zwart gat kort, uitleg in lagen, landen bij een willekeurige ster met uitleg over de lucht. Notities: `game-design/rework/stelsel.md`.
- `Botsen.zetT` wordt nu ook op rijke werelden aangeroepen; daarvoor liep je daar door dieren heen als het je eerste landing was.

## Versie 65 (27 december)
- Elke kaart in lab, smelterij, keuken en werkplaats toont "Waarvoor": `basispaneel.js` `nodigVoor()` leest dat uit recepten, bouwkosten, pak, gasreuzenschip, eten en klanten. Verandert een prijs, dan klopt de tekst vanzelf.
- De diamantboor kon je alleen verkopen; nu nodig voor de sterkste romp van het gasreuzenschip.
- De vijf grijze sterren op een kaart zijn weg tot je er een hebt.

## Versie 67 (27 december 2026)
- Scherfzwerm is vervangen door het lege pak (`gruwels.js`, greep `gil`): staat met zijn rug naar je toe, draait zijn hoofd om, valt op vier handen. Hoort je radio en van dichtbij je stappen. Gemeten met `nieuweling.py` op Io: blind doorlopen 0 van 6 overleefd, oplettend 5 van 6.
- Ogen van alle jagers: zwarte kassen met een klein punt in plaats van grote gele ogen.
- `monsterstudio.py` tekent jagers in een donkere studio naast een mens. Maatstaf voor de rest: BRIEFING.md "Gruwels".
- Water en watervallen opnieuw (`boswater.js`), op alle rijke werelden.
- Glijspel loopt door tot het eind met een eigen record; aan de Gapper geef je nu iets met een knop.
- Plan "vijf lieve werelden, de rest spannend": `game-design/rework/PLAN_SPANNING.md`, uitvoerder is de App-werkplaats.
- Grot achter de waterval en Capella dicht: tekening en botsing lezen dezelfde driehoeken (`boshol.js`, `holtetest.py`).

## Versie 68 (27 december 2026, avond)
- Versie 67 is nooit live gegaan: `klanktest` keurde de schreeuw van het lege pak af (te schel). Alles van 67 zit in 68.
- Zes nieuwe monsters: `gruwels2.js` (zwavelgloeier op Io, stormrog, roedel) en `gruwels3.js` (vorstganger op Pluto, spiegelman, trilloper), elk met een wachtende houding, eigen regel, stem en schrikgreep. Hulpjes voor grepen: `Grepen.hulp`.
- Nog in de oude stijl: drukkrab, wachter, ijsduiker, sprinkhaak, nevelrog, pekelworm, pluimslang, roodmantel, lichtkwal en de machines (maaiwagen, snuffel, zonnerad, klemspin).
- Dierregister (`dierboek.js`, `dierboektekst.js`): scannen van dichtbij, te lezen op de basis.
- Ondergronds: botsing uit de echte vormen (`vast.js`), lavapoel die gevaarlijk is (`rijklava.js`), olmen blijven zichtbaar, geode op de grond.
- Nog niet gedaan: Titan-verbouwing (opdracht in BRIEFING.md).
- Na controle door een aparte agent: grepen van zwavelgloeier (tilt je op tot voor zijn gezicht), stormrog (klap is nu het echte gezicht), roedel en vorstganger korter en dichterbij; donkere lijven geven zelf iets licht terug (`ZICHT` in `jagermodel.js`); plaatjes in het register opnieuw gemaakt (na elk nieuw lijf `dierplaat.py` draaien).
- Open uit die controle: `holtetest.py` regel 69 slaat `rammen2` over (staat achter een `#`), kruipgang x -54, z -45 nakijken; je kunt aan drie kanten zonder springen over de lava; de waterval in het bos loopt pas als je de bron wakker maakt.
- Dierregister: in de cloud draait alleen `dierboektest-jagers`. De volledige test is nog rood op wroeter (jungle), oorvlerk (grote zaal) en soms vlinder: de scanknop komt daar niet. Uitzoeken of een speler ze echt niet kan scannen; de gloeiworm had dat probleem en heeft nu een scanafstand van 40.

## Versie 69 (27 december 2026, laat): Capella haperde
- Gemeten: het beeld waarin je onder y -9 kwam laadde 25 tekenprogramma's en 38 vormen tegelijk (4246 ms tegen 550 voor een gewoon beeld, zonder grafische kaart). `DIEP.warm` (rijkdiep.js, aangeroepen in veld.js) doet dat nu tijdens het laadscherm: 0 en 0.
- Zon en helmlamp zijn nooit meer allebei aan (elk met schaduw kost rekenwerk op elk beeldpunt); schaduw om het andere beeld; Capella start op scherpte 1,4 en `kwaliteit.js` gaat vanzelf omhoog of omlaag.
- Niet gemeten op een echte telefoon. Als het nog traag is: eerst boven de grond kijken, dat is ongeveer twee keer zo zwaar als beneden.
- Let op bij meten: controleer dat er geen oude testserver op dezelfde poort draait.

## Versie 70 (28 december 2026): ronde 1, het moet eerst goed lopen
Plan en metingen: `game-design/CEO_ANALYSE.md` en `CEO_WERKPLAN.md`. Alles gemeten op een drukke laptop met een nagebootste telefoon, niet op een echt toestel.
- Stilstand als de scherpte zakt: 4,7 tot 12,3 s werd 0,02 tot 0,17 s. Oorzaak: schaduw aan of uit vertaalde alle tekenprogramma's opnieuw. Dus `castShadow` en het aantal lampen nooit wisselen tijdens een landing.
- Mars 213k naar 124k driehoeken, Maan 175k naar 125k, ondergronds op 24608 222k naar 118k (mediaan).
- Het beginscherm staat er voordat de spelscripts binnen zijn (lijst SPEL in index.html). Tweede bezoek: 2 verzoeken in plaats van 176. Nieuwe versie: `sterren-dev/versie.py`.
- Nieuw: opstijgen (`vertrek.js`) voor de uitslag, de kern groot op de uitslag, de camera draait vanzelf achter je, boren is een handeling, een jager is altijd eerst te horen.
- Een model dat pas bij zijn eerste tik een plek krijgt, stond op de lander achter de landingskaart. Zulke modellen zijn nu tot dan onzichtbaar.
- Testen op Windows: `sterren-dev/win.py`. `ZACHT=1` tekent zonder grafische kaart, zoals GitHub. Een rode test zet zijn foutregels nu openbaar bij de uitslag op GitHub.
- Tests wachten op het spel en niet op de klok. Klik in een test nooit een knop van een verborgen kaart aan: de inhoud van de vorige kaart staat er nog.
- Nog open: laden duurt in totaal soms langer (Maan 10 naar 14,6 s bij viervoudige vertraging), het eerste beeld van de allereerste landing 1,2 tot 2,2 s, eerste bezoek 287 verzoeken (doel 220).
- Terugknop: `history.go` komt pas later aan. Een nieuwe pagina in die tussentijd gooide je bij de volgende 'terug' uit het spel. Gebruik in app.js daarom `duw`, `hap(n)` en `stapTerug`, nooit rechtstreeks `history.go` of `back`.
- Volle silo (150) zette een nieuwe speler stil: oogsten en de robot gaven niets meer en het spel zei alleen 'Silo vol'. Nu zegt het wat je kunt doen en opent `siloVol()` in basis.js de silo bij waar je het meest van hebt.

## Versie 71 (28 december 2026): twee manieren van spelen
- **Ontdek en Speel** zijn de twee deuren op het beginscherm. Ontdek: rij werelden, planeetkaart in vaste volgorde (getallen uit `Feit` in werelden.js), en **Sta op de grond** (`staan.js`, `staanhemel.js`, `staantekst.js`, `staan.css`) op 14 werelden met de berekende hemel, tijdbalk en proefjes. Raakt de spelopslag niet aan.
- **Eerste beeld** van elke landing: blikvanger links, lander rechts (`Wereldplek.kader`). `planbeeld.py` kiest zijn standpunt vanaf de landingsplek; na een verandering aan werelden opnieuw draaien.
- **Voortgang**: zes openingen (`plekopen.js`), drie plekken van het lied, niveaus gespreid. De robot blijft snel tot er drie gebouwen staan (`begin.js`, schep).
- **Stilstanden**: `render.js` heeft per soort hemellichaam een eigen programma. Voeg nooit een lamp toe tijdens een landing: alles wordt dan opnieuw vertaald (Io: 11 tellen stil, nu 0,04). `landschap.js` kost op Windows (D3D11) nog bijna twee minuten vertalen; het start daarom niet meer vanzelf op een sterpagina. "Duik in de wolken" en "Loop hier rond" tonen eerst "Even laden".
- GitHub tekent zonder grafische kaart en ziet zulke stilstanden niet. Meet met `--use-angle=d3d11` en een leeg profiel.

## Ronde 3, pakket K (28 december 2026): geen stilstand meer
- **Lampen** (`lampen.js`): het aantal lampen ligt vast vanaf het laadscherm. Je mag weer gewoon een `PointLight` toevoegen of weghalen: `Lampen` geeft elk beeld precies evenveel lampen een plek (de sterkste bij jou) en vult aan met lampen op nul. Lenen kan ook: `Lampen.leen(s, kleur, sterkte, bereik)` en `Lampen.terug(l)`. `laden.js` start het vanzelf. Ook mist is overal dezelfde soort, zodat een grot of tunnel niets kost.
- **Landschap en ster** (`landschap.js`, `render.js`): per soort een eigen programma, vertaald op de achtergrond. `Landschap.toon` geeft een belofte die klaar is bij het eerste echte beeld; tot dan staat er een verloop in de kleuren van die wereld.
- **Eerste start**: `index.html` heeft drie delen: beginscherm, opening, en een `<template id="later">` met de rest. Wie al speelde krijgt alles meteen, een nieuwe speler de rest pas als hij loopt (`OPSTART`). Gebruikt de opening een nieuw script, zet de tag dan boven de template. Tests met lege opslag wachten op `typeof Meet!=='undefined'`.
- **hapertest.py** meet stilstanden, lampen en nieuwe programma's. Op Windows: `HOEK=d3d11`, zonder grafische kaart: `ZACHT=1`. Echte OpenGL geeft op deze computer geen beeld.

## Netheid en Engels (29 dec 2026)
- Vaste Nederlandse tekst in index.html en de speltabellen (stoffen, plekken, sondes, alarmen) wordt in `kijktekst.js` vertaald. Losse zinnen: `BT.tw('nl','en')`. Schrijf nooit meer een kale Nederlandse zin in de code.
- Namen van plekken zijn in het Engels anders. Voor opslag, zaad en vergelijken altijd `Smid.vnaam(plek)`, nooit `plek.naam`.
- `taaltest.py <deel>` (hemel, info, basis, landing, reis, staan) zoekt Nederlandse resten op elk scherm. Echte valse meldingen staan in `MAG`.
- `App.terug()` sluit één laag. `Veld.terug()` geeft na een afgelopen landing altijd `false`, anders blijf je op die landing hangen.

## Versie 85 (1 januari 2027): vijf nieuwe monsters
- `gruwels5.js`: haakspringer, pluimslang, nevelrog, pekelworm en lichtkwal hebben een nieuw lijf, een eigen stem en een eigen greep (`sprong`, `hals`, `haren`, `put`, `lokaas`). Komt uit tak `v69-gruwels-b`; die tak is daarmee klaar.
- Niet overgenomen: de jachtregels van die tak. Die zetten het monster voor je neer zodra je rende, en sinds versie 74 hoort wegrennen te helpen. Hoe ze jagen is dus niet veranderd. Loskomen uit een greep is er ook uit.
- Een greep: aanloop `AAN` (1,7 tel), dan de klap, zwart na `UIT` (1,5). In een grot pakt elk van de vijf je met `knip`, want daar is geen ruimte.
- `gruwels5.js` moet na `jagerlijven.js` laden, anders krijgt de haakspringer zijn oude lijf terug.
- `dierplaat.py` met een lijst soorten laat de andere vakjes leeg: maak het in een kopie en zet alleen de nieuwe vakjes over.
- Nog in de oude stijl: drukkrab, wachter, ijsduiker, roodmantel (tak `v69-gruwels-a`, nog niet bekeken) en de machines (maaiwagen, snuffel, zonnerad, klemspin).

## Versie 86 (2 januari 2027): elke landing op Mars is een ander gebied
- Aanleiding (Thijmen): "zo min mogelijk rare spelletjes, gewoon avontuurlijk en wellicht actie", niet telkens dezelfde weg, een grotere kaart en een willekeurig getal. De eerdere opzet met zes proeven en drie ringen is weg en nooit live geweest.
- `marsland.js`: één willekeurig getal (het zaad) bepaalt het gebied (heuvels, duinen, kraters, tafels, geulen, keien), kleuren, de wand in de verte, vier plekken uit zes (poort, kloof, wrak, krater, kamp, zuilen), waar ze liggen, waar de missie is en welk gevaar erbij hoort. Hetzelfde zaad geeft hetzelfde gebied: `Marsland.dwing = 5` voor een test. Nooit twee keer achter elkaar hetzelfde gebied of hetzelfde soort doelplek (`Smid.s.drd.v`).
- De kaart is 231 m van lander tot rand (was 136). Mars telt nog steeds als gewone, korte wereld (`Expeditie.zwaarte` is niet veranderd).
- `draad.js`: de plekken, brokstukken van de missie, de radio, en `mis()` voor het gevaar (rots, inslag, storm, jager) zodra je iets pakt. Je ziet altijd eerst een cirkel waar iets valt, en na een klap heb je 4 tellen rust. Bij je lander valt niets.
- Alles wat valt of gloeit wordt achter het laadscherm gemaakt. Niets nieuws maken tijdens de tocht.
- `marsmissie.js` (was marsproef.js): de twaalf verdwenen missies en wat ze je geven. De eerste keer ligt het lied van Mars achter de oude poort; die is dan altijd een van de vier plekken.
- Op Mars blijft niets staan van een vorige landing (`Wereldplek.laat` en `terug` slaan Mars over). Een verloren rugzak ligt hooguit 60 m van je lander.
- Op alle werelden gaat opengehakt materiaal meteen in je rugzak (`pronk.js`); op Mars hoef je niets te sjouwen.
- Een plek erbij: een regel in `PLEK` (marsland.js), een bouwfunctie in `Draad.stenen`, en een plaats voor de vondst in `IN`.
- Test: `marstest.py` (zaad, plek, reis, gevaar, jacht, ronde, eerst, vertaal, beeld). `ZD=10,11` kiest zelf de gebieden. Vervangt draadtest.py en proeftest.py.

## Versie 87 (2 januari 2027): wat Thijmen vroeg na zijn eerste rondes
- Natuur: elk gebied van Mars heeft een eigen lijst (`NATUUR` en `TAPIJT` in marsland.js), die `vulling.js` naast de vaste rotsen zet. `hoop` = zoveel bij elkaar. De planten zijn verzonnen, zout en ijs kan echt.
- Planten met een stam staan minstens 1,3 m uit elkaar en niet op de rand van het gebied. Een hoed of bladerdak hangt boven je hoofd (`zwam`, `parasol`), anders loop je erdoorheen: botstest.py noemt bij `LIJST=1` nu de vorm.
- Zwaarte: `vertaal` in marstest.py (grens 170.000 driehoeken) en `maat` in schuiltest.py (165.000). Gemeten bij acht zaden: steeds onder 165.000 (versie 86 piekte op 177.000). De bergen in de verte waren de grootste post: op een groot land krijgen ze nu de helft (`ver` in `horizon`, decor.js).
- Rennen: een volle duim is in elke richting even snel. Bij een jager die jaagt en bij vallende rotsen blijft de camera staan als je achteruit rent, zodat je kunt zien wat er achter je aan komt.
- Scannen: sta je te ver van een jager, dan komt de oogknop al in beeld, grijs en met hoeveel meter nog. Ken je hem al, dan staat er een vinkje (tik = zijn blad).
- Op Mars staat nergens in beeld wat je zoekt. Na elke tocht, ook na doodgaan, kom je in het overzicht van je basis.
- `tochtspeel.py` geeft lokaal 'warm thuis' fout; dat deed hij in versie 86 ook al.
- Schuilplekken worden na de natuur gekozen. De aanloop wordt daarna vrijgemaakt (`vulling.weg`): kleine dingen en geraamtes voor een ingang gaan weg, met hun botsing. Zonder dat blijf je tijdens het vluchten hangen (`jacht` in schuiltest.py).
