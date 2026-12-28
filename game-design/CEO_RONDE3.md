# Ronde 3: niets hapert, elke ster is een plek, en er blijft iets te doen (28 december 2026)

Gespeeld op versie 71 (2b228b2) op 844x390 en 390x844, met tikken en vegen, op een laptop met grafische kaart die met andere tests werd gedeeld. **Niet op een echte telefoon.** Aantallen en stilstanden die herhaald optraden zijn betrouwbaar; losse milliseconden zijn een aanwijzing.

## 1. Oordeel
Het fundament is goed. Ronde 2 heeft gedaan wat Thijmen vroeg: er zijn echt twee manieren van spelen, en Mars, Io, Mirfak en Alfa Centauri zijn mooi om in rond te lopen. Wat het nu tegenhoudt zijn stilstanden op precies de grote knoppen, en een middenstuk waarin je vooral hogere getallen krijgt.

### Leuk
- **Opening en basis.** Het licht uit het gat trekt je mee zonder een woord. De basis oogt af, en in de bestaande starttest stond het derde gebouw er na 369 tellen, zonder dood moment van meer dan 20 tellen.
- **Sta op de grond.** Drie tikken vanaf het begin, binnen 1 tot 4,6 seconden op Mars, Maan, Venus, Titan, Pluto en Io. De blauwe schemer op Mars en Jupiter aan de nachthemel van Io zijn de beste momenten van de ontdekkant. Tijd schuiven gaf op Titan, Pluto, Io, Maan en Venus geen beeld boven 34 ms; op Mars een keer 273 ms.
- **Mars als tweede wereld.** Spannend en eerlijk: een blind lopende bot overleefde 5 van 5, met in elke tocht een jacht.

### Niet leuk
| Wat | Wat ik zag of mat |
|---|---|
| **Tikken op een ster zet de app stil** | Sirius: 82 tot 138 seconden dood beeld op Windows (D3D11), twee keer brak de bladzijde af. Los gemeten: het oude landschap (`landschap.js`) vertalen kost 110 s met D3D11, 5,5 s met OpenGL op dezelfde snelle kaart en 4,4 s zonder kaart. Telefoon: niet gemeten, reken op seconden |
| **"Duik in de wolken" op Jupiter doet hetzelfde** | 117 s stil na de tik, zelfde oorzaak |
| **Io staat midden in de tocht 8,5 tot 10,7 s stil** | 3 van 3 tochten, bij "Inslag! Haal hem": er komt een zevende lamp bij (`klussen.js:56`), dus alles wordt opnieuw vertaald |
| **Io is te zwaar voor een beginner** | Dezelfde bot: 1 van 5 overleefd (straling en een kapot pak). Mercurius 5 van 5, Europa 5 van 5. Dit zijn vijf tochten per wereld, dus een aanwijzing |
| **Elke eerste vondst stopt het spel** | Een kaart over het halve scherm, op Io drie in de eerste halve minuut. Op 844x390 zit de opbrengst half achter "Verder" |
| **De eerste Marstocht verbiedt het leukste** | Je draagt een baken; zolang je draagt staat er alleen "Neerleggen", dus je kunt niets oprapen van wat er ligt |
| **Kaart "Het lied" op een liggende telefoon** | De kaart is 450 hoog op een scherm van 390. "Speel het lied" en "Ga erheen" staan op 412 en zijn niet te bereiken. Naast de kaart tikken sluit hem wel |
| **Sterren en zon blijven achter bij de planeten** | Geen "Sta op de grond", andere volgorde, geen zes getallen, "Wijs aan" als grootste knop, alleen Nederlands |
| **Procyon heet kloof, maar is een vlakte** | Lijkt op Mars met giraffen. Geen diepte te zien in de eerste halve minuut |
| **Ceres is grijs** | Berg en zout zijn er, maar na tien stappen is alles dezelfde tint |
| **Dag 12 tot 20: vooral getallen** | Bot, zaad 1 en 2: gaten van meer dan een dag zonder nieuwe handeling of plek op dag 7, 16, 20 en op 13, 16, 17, 18. Sommige openingen komen pas op dag 20 of 28 |
| **Capella: planten en dieren bij 268 graden** | Tegen besluit B1. In beeld staat het getal naast een grazer |
| **Eerste start op traag net** | 1,6 Mbps en processor 4 keer vertraagd: knoppen na 10,2 s, na tik op Speel nog 24,9 s tot je loopt. Server zonder inpakken, dus live waarschijnlijk sneller |

**Wanneer ik zou stoppen:** bij de eerste ster die ik aantik in Ontdek, bij de stilstand op Io, en rond dag 13 als er weer een ster op een product bijkomt.

---
## 2. Eerst, voor versie 71 live gaat
Klein en los van de pakketten, door de hoofdsessie. De stilstanden zitten ook al in versie 70 die nu live is. Ze zijn dus niet nieuw, maar Ontdek is nu de eerste knop en stuurt mensen er recht op af.
1. `diepte.js:138`: het landschap op een sterpagina niet meer vanzelf starten. Laat het vak weg of toon een beeld. "Loop hier rond" en "Duik in de wolken" (`loop.js`) blijven traag tot pakket K; toon in elk geval eerst een laadbeeld.
2. `render.js`: `uniform int K` wordt een vaste waarde per soort, met een eigen programma per soort. Gemeten met alleen die ene regel: 30,5 s naar 2,6 s (D3D11), 1.170 naar 267 ms (OpenGL).
3. `klussen.js:56`: geen nieuwe `PointLight` bij een inslag. Gloeiend materiaal is genoeg, of een lamp die er vanaf het laden staat op sterkte 0. Hetzelfde in `zelden.js:29` (gevallen sonde).
4. Kaart "Het lied" past op 844x390 en 667x375, met beide knoppen in beeld.

---
## 3. Pakketten
Regels van ronde 1 en 2 blijven gelden (`BOUWER.md`). Nieuw bestand: meld naam en plaats, **alleen K wijzigt `index.html` en `sw.js`**. Tekst zet je in je eigen bestand met `Object.assign(BT.N, ...)`, zodat niemand een gedeeld tekstbestand nodig heeft. Kun je iets niet zonder andermans bestand, meld het dan.

**Tijd:** bouwen tot woensdag 30 december 22:00. Donderdag 31 december samenvoegen en testen, na 15:00 alleen nog fouten. Laatste versie live voor 22:00, zodat er vijf uur over is om terug te draaien.
**Samenvoegen:** K, N, O, L, M. **Bij tijdnood:** K 1 tot 3, L 1 en 2, M 1, N 1 tot 3.

### Haken
| Haak | Wie maakt | Wie gebruikt |
|---|---|---|
| `Lampen.leen(s, kleur, sterkte, bereik)` geeft een lamp uit een vaste voorraad van twee, of `null`; `Lampen.terug(l)` | K (nieuw `lampen.js`) | M en O, voor alles wat na het laden gaat gloeien |
| `Lampen.begin(s)` zodra de grond er ligt | K | N roept hem op één plek aan in `veld.js` |
| `Staan.open('s:32349')` en `Staan.kan(...)` ook voor sterren | L | L zelf |
| `Plekopen2.voor(s)`, `.tik(s, dt)` | M | M, via `plekopen.js` |
| `Soorten.temp(p)`: temperatuur die past bij wat er leeft | O | N toont hem |

Ontbreekt een haak nog, dan werkt alles zonder.

### K: Het staat nooit meer stil (het belangrijkste)
**Doel voor de speler:** elke tik geeft meteen iets, op elke wereld en elke pagina.
**Bestanden:** nieuw `lampen.js`, `hapertest.py`; bestaand `index.html`, `sw.js`, `render.js`, `landschap.js`, `loop.js`, `kwaliteit.js`, `laden.js`, `bundel.js`, `lander.js`, `klussen.js`, `zelden.js`, `eigen.js`, `pronk.js`, `opening.js`, `reis.js`
1. **Wolkenduik zonder monsterprogramma.** `landschap.js` splitsen: gasreuzen krijgen alleen het wolkendeel. Lukt dat niet onder 1 s, dan een laadbeeld en vertalen op de achtergrond (`KHR_parallel_shader_compile`), zodat het scherm blijft leven.
2. **Vaste lampen.** `lampen.js`, en alle plekken nalopen die tijdens een landing een lamp toevoegen of weghalen (`klussen.js`, `zelden.js`, `eigen.js`; meld wat je elders vindt). Ook grot in en uit, een jager die verschijnt en opstijgen.
3. **`hapertest.py`**: telt lampen en tekenprogramma's elke halve seconde tijdens een landing van twee minuten met een inslag, en opent Sirius, Jupiter, de zon en de Orionnevel. Dit is de test die deze fouten had moeten vinden.
4. **Eerste start.** Alleen ophalen wat het beginscherm en de opening nodig hebben; de rest als je op de basis staat.
5. **Lichter.** Lander plus rover van ruim 30k naar hoogstens 18k driehoeken. Pronk van 14-16 naar hoogstens 5 opdrachten.

**Klaar als:** geen beeld boven 1 s bij het openen van vijf sterren, vier gasreuzen, de zon en twee nevels, met OpenGL en zonder grafische kaart, en geen boven 5 s met D3D11; aantal lampen gelijk van begin tot eind van een landing op tien werelden; geen beeld boven 400 ms op Io in drie tochten met inslag; zelfde trage net als hierboven: tik op Speel tot lopen onder 15 s (was 24,9).
**Tests:** `hapertest` (nieuw), `rooktest`, `looptest`, `openingtest`, `swtest`, `versietest`, `prestatiemeet`.
**Risico:** een gespaarde lamp maakt elk beeld iets duurder. Twee is de grens; meet Mars en Titan voor en na.

### L: Elke ster is een plek (Ontdek af)
**Doel voor de speler:** je tikt een ster aan die je vanavond ziet, staat er een paar seconden later naast, kijkt omhoog en vindt onze eigen zon als een stip tussen de andere sterren.
**Bestanden:** nieuw `staanster.js`; bestaand `app.js`, `diepte.js`, `staan.js`, `staanhemel.js`, `staantekst.js`, `staan.css`, `hemelkijk.js`, `metingen.js`, `infotekst.js`, `kijktekst.js`, `teksten.js`, `werelden.js`, `zoeken.js`
1. **Sta op de grond bij een ster.** Een denkbeeldige rotsplaneet op de afstand waar het even warm is als op aarde. Kleur, breedte en licht van de ster berekend; de grond heet overal "verbeeld". Vervangt "Loop hier rond".
2. **De sterrenhemel vanaf die ster.** De app kent richting en afstand van de sterren, dus de verschoven hemel is uit te rekenen: nabije sterren verspringen, verre blijven staan. Onze zon krijgt een naam en een helderheid. Sterren zonder bekende afstand blijven staan, en dat staat in "Wat is echt?".
3. **Eén kaartvolgorde.** Sterren, zon en nevels krijgen dezelfde opbouw als planeten: beeld, twee grote knoppen, zes getallen, kijk zelf, uitklapdelen. "Wijs aan" wordt een kleine knop. Zon: geen "Sta op de grond", wel eerlijk waarom.
4. **Nacht die je ziet.** Op Maan, Mars en Titan is het nu bijna helemaal zwart, ook de grond. Sterlicht en aardlicht laten de vorm van de grond net zien, en de Melkweg staat als zachte band aan de hemel. Overdag omhoog op Mars, Venus en Titan toont een leeg vlak: zet daar een klein teken met de richting van de zon.
5. **Uitlegkaart** past liggend zonder afgesneden regel, en klapt dicht zodra je loopt of schuift.
6. **Engels** voor zon, sterren en nevels, te beginnen met de tekst op de kaart zelf.

**Klaar als:** vanaf het zoekscherm in twee tikken op de grond bij Sirius, Wega, Betelgeuze, Proxima en Procyon, elk binnen 5 s; onze zon staat vanaf Alfa Centauri in Cassiopeia met helderheid 0,4 tot 0,5 (toets in node); spelopslag letterlijk gelijk ervoor en erna; onder 150k driehoeken en 120 opdrachten; geen beeld boven 100 ms bij tijd schuiven, vijf keer herhaald; geen Nederlands woord op de Engelse pagina van tien sterren.
**Tests:** `staantest`, `staanhemel.test.js`, `ontdektest`, `kijkertest`, `infotest`, `hemeltest`, `woordentest`.

### M: Elke dag iets dat je nog niet kon (dag 7 tot 20)
**Doel voor de speler:** het gereedschap dat je verdient opent steeds weer een plek die je al had zien liggen, ook in week drie.
**Bestanden:** nieuw `plekopen2.js`; bestaand `plekopen.js`, `bezig.js`, `bezigtekst.js`, `niveau.js`, `begin.js`, `doelen.js`, `nest.js`, `gaven.js`, `signaal.js`, `signaalbasis.js`, `signaaltekst.js`, `smid.js`, `werf.js`, `basis.js`, `basis.css`, `basispaneel.js`
1. **Vijf nieuwe openingen** met gereedschap dat nu alleen een getal geeft, op de bouwstenen van `plekopen.js`. Elke plek vraagt een andere handeling, en elke zaal geeft daarna iets wat je op je basis kunt doen of zien:

| Gereedschap | Plek | Handeling |
|---|---|---|
| Stormzand (hoos, Mars) | Venus: begraven sonde | in de wind staan tot hij blootwaait |
| Magneet (Psyche) | Vesta: ijzeren deur in de klif | twee brokken naar elkaar trekken |
| Vlamvanger | Io: buis achter een vuurgordijn | erdoor op het rustige moment |
| Schaduw (Maan) | Callisto: put waar nooit zon komt | je ogen laten wennen, dan de weg zien |
| Pluim (Enceladus) | Titan: bodem van een meer | met extra lucht naar beneden |

2. **Spreiden.** De bot moet ze vinden tussen dag 7 en 20. Vervroeg ook de bestaande openingen die nu pas op dag 20 of 28 komen, door de speler vaker een wereld voor te stellen waar iets op hem wacht. Geen tekst dat je iets mist, geen slot (B2, B3).
3. **Io niet zo vroeg in het lied.** Io is nu de zesde toon en was in mijn meting veruit de dodelijkste (1 van 5 tegen 5 van 5 op Mars, Mercurius en Europa). Zet hem na Europa en Ganymedes. Behaalde tonen blijven behaald.
4. **De basis laat het zien.** Elke geopende zaal zet één ding op je basis dat beweegt of klinkt en dat je kunt aanraken.
5. Kaart "Het lied" goed op alle maten, als dat nog niet is gebeurd. `bezigtest` loopt niet meer vast bij het nest op de Maan.

**Klaar als:** vier zaden van `bot30.js` zonder gat van meer dan een dag zonder nieuwe handeling of plek tot en met dag 20 (nu mis bij zaad 1 en 2); elke opening los gespeeld en bekeken; per opening hoogstens 15k driehoeken en 10 opdrachten; oude opslag verliest niets.
**Tests:** `bot30.js` met zaad 1 tot 4, `startbot.js`, `bezigtest`, `starttest`, `basistest`, `oudtest`, `holtetest`.
**Risico:** te veel ineens. Liever drie openingen echt af dan vijf half.

### N: De eerste vijf tochten lopen door
**Doel voor de speler:** je blijft in de wereld in plaats van in kaarten, en als je doodgaat snap je waarom.
**Bestanden:** `veld.js`, `expeditie.js`, `overleven.js`, `tocht.js`, `tochttekst.js`, `plan.js`, `plan.css`, `uitslag.js`, `mineralen.js`, `rugzak.js`, `keuzes.js`, `ontwaak.js`, `korttekst.js`, `basistekst.js`
1. **Vondst zonder stilstand.** Een nieuwe vondst krijgt een kleine kaart onderin die vanzelf weggaat terwijl je doorloopt; tikken opent het hele verhaal, en het staat in je boek. Alleen de allereerste vondst ooit mag het spel nog stoppen. Opbrengst altijd leesbaar.
2. **Dragen en rapen tegelijk.** Met iets in je armen kun je gewoon kleine vondsten oprapen. "Neerleggen" wordt een kleine knop naast de grote. "Accu ligt hier" en "Zet het baken in de ring" gebruiken hetzelfde woord.
3. **Io eerlijk voor beginners.** Straling en brokken bouwen in de eerste vijf tochten langzamer op, en een lek is vaker te maken. Je hoort en ziet aan je pak dat je terug moet, ruim voordat het te laat is. Voor ervaren spelers blijft Io meedogenloos (B4).
4. **Een doel dat bij de wereld hoort.** Nu staat op elke expeditie "Zoek de kern. Breng hem naar je lander". Eén zin per wereld over wat die kern daar bijzonder maakt.
5. `schat()` geeft met een beter pak nooit een kortere tijd. Haak `Lampen.begin`.

**Klaar als:** de blinde bot (`nieuweling.py`, stand `kijkt snel`, tien tochten, twee vluchten vooraf) overleeft op Io 5 tot 7 van 10 (nu 1 van 5) en op Mars, Mercurius en Europa minstens 8; zonder `kijkt` blijft Io een gevaar; in de eerste twee minuten op een nieuwe wereld stopt het spel hoogstens één keer; op Mars kun je met het baken in je armen drie vondsten oprapen; alles past op 844x390, 667x375 en 390x844.
**Tests:** `nieuweling`, `overleeftest`, `tochttest`, `plantest`, `uitslagtest`, `eerstelandingtest`, `rooktest`.
**Risico:** `veld.js` moet blijven eindigen op `ren.render(s.S,s.cam)}` in `lus`.

### O: Werelden met een eigen gezicht en een eigen angst
**Doel voor de speler:** Procyon beneemt je de adem, en onder Capella durf je niet meer te rennen.
**Bestanden:** `rijk.js`, `rijkrots.js`, `rijkdiep.js`, `rijkgevaar.js`, `rijkijs.js`, `rijklava.js`, `rijkwakker.js`, `rijkbos.js`, `rijktitan.js`, `blij.js`, `blijdier.js`, `blijwereld.js`, `jagersoort.js`, `wereldplek.js`, `uitzicht.js`, `grond.js`, `decor.js`, `vulling.js`, `boshol.js`, `boswater.js`
1. **Procyon wordt een kloof.** Je landt op de rand: een echte diepte op minder dan 30 meter van de lander, zichtbaar in het eerste beeld, met een pad en een brug. Kleur leisteen, niet oranje.
2. **De eerste enge ster: Capella ondergronds** (`PLAN_SPANNING.md` stap 3 en 4). De blinde luisteraar op `rijkgevaar.js`: je hoort hem voor je hem ziet, rennen verraadt je, water dempt. Boven de grond blijft het veilig. Dit wacht niet op iets anders: de vijf lieve werelden (Maan, Titan, Enceladus, Ceres, Alfa Centauri) bestaan al. Alleen de sterren met "diep" wisselen, de rest blijft zoals hij is. Niet af op 30 december 22:00: dan blijft hij uit.
3. **Ceres krijgt kleur en wordt lichter:** wit zout dat blauw oplicht in de schaduw en een gloed vanuit de krater. Van 250k driehoeken en 284 opdrachten naar hoogstens 200k en 200.
4. **Procyon en Alfa Centauri lichter:** 281k en 194k naar hoogstens 220k en 170k.
5. **Temperatuur die klopt met het leven:** geen planten en dieren boven 100 graden, of een plek die koel is en dat laat zien.

**Klaar als:** iemand die de beelden niet kent haalt Procyon, Capella, Mirfak, Mars en Ceres op kleine plaatjes uit elkaar; stille bot overleeft Capella 8 van 10, rennende hoogstens 3 van 10; niets binnen 30 meter in de eerste 40 tellen; geen gat of val zonder uitweg in 20 tochten door de kloof; `soorttest` verandert alleen voor de sterren met "diep".
**Tests:** `soorttest`, `rijktest`, `beesttest`, `blijtest`, `holtetest`, `gevaartest`, `varietest`, `prestatiemeet`.

---
## 4. Wat ik bewust niet doe
- **Geen nieuwe werelden, geen nieuwe munt, geen samen spelen.** Er is genoeg; het moet af.
- **Andere enge sterren** (nacht, donkere jungle, Miranda, Bennu): pas na Capella, en niet in deze ronde.
- **De maan als achtertuin (V4):** open vraag aan Thijmen, geen besluit van mij.
- **De basis op dag 16 tot 18** ziet er goed uit en heeft geen nieuw systeem nodig, wel nieuwe redenen om eropuit te gaan. Dat is pakket M.

## 5. Niet gecontroleerd
Een echte telefoon (snelheid, warmte, iPhone), geluid op gehoor, een hele kerntocht tot de uitslag, het verslaan van een jager door een mens, grotten en ondergrondse delen, de zes openingen van ronde 2, en de overlevingskans op Venus en Titan (de bot vertrok op Venus na een halve minuut; Titan is niet afgerond). Dag 7 en dag 18 zijn bekeken met een nagemaakte opslag en alleen op de basis en het planscherm. Eén keer brak de bladzijde af tijdens een Marstocht op een volle computer; een herhaling van twee minuten liep goed, met gelijkblijvend geheugen. `BACKLOG.md` staat niet in deze repo.
