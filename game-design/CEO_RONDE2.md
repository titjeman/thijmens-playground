# Ronde 2: ontdekken en spelen (28 december 2026)

Wens van Thijmen: "let ook op 2 manieren van spelen, 1 is de informatieve kant waar iemand alle info kan zien over een bepaalde planeet en eventuele simulaties van hoe de grond eruit ziet en als je naar boven kijkt, en de game kant waar de werelden en progressie zelf gewoon interessant zijn en er mooi uit zien".

Dit plan bouwt voort op ronde 1 (`CEO_ANALYSE.md`, `CEO_WERKPLAN.md`). Landingen zijn bekeken op versie 69. Kaarten, rondlopen en vlucht zijn bekeken op 28 december rond de overgang naar versie 70 (ronde 1 zonder pakket D), en de belangrijkste vondst is in de code van versie 70 nagelezen.

## De kern
1. **De ontdekkant bestaat al voor de helft, maar is onbereikbaar.** Er is een veilige stand om rond te lopen. De knop "Loop hier rond" op de planeetkaart start tegenwoordig echter het echte spel, met zuurstofklok en schrikwaarschuwing.
2. **Bouw één nieuwe stand: "Sta op de grond".** De mooie werelden uit het spel, zonder zuurstof, buit, jagers of doodgaan, met een hemel die echt is uitgerekend.
3. **De spelkant heeft geen nieuwe werelden nodig, maar een beter eerste beeld en beloningen waar je iets nieuws mee kunt.** Na dag 5 heeft de speler elke wereld gezien, en het gereedschap geeft vooral procenten.

---
## 1. Wat er al is
Gespeeld met een lege opslag op 390x844, met de knoppen van de app zelf.

**De belangrijkste fout:** ik opende de kaart van Mars en tikte op "Loop hier rond". Ik kwam op de **maan** terecht, in het spel, met 3:10 minuten lucht en de tekst "in dit spel kun je schrikken". Oorzaak in `app.js:172`: de knop roept `App.landen` aan zodra een wereld een landingsplek heeft, en `App.landen` stuurt nieuwe spelers eerst naar de maan. Voor alle tien vaste werelden (Maan, Mercurius, Venus, Mars, Io, Europa, Ganymedes, Callisto, Titan, Pluto) is het veilige rondlopen zo niet meer te bereiken. Na "Vlieg erheen" staat er ook "Landen, kost 15 brandstof" in plaats van "Stap uit".

- **De kaart is rijk maar lang.** Mars is 6.309 beeldpunten hoog, ruim zeven schermen. "Daar staan" begint pas op 1.503. Drie knoppen betekenen alle drie ongeveer "erheen": "Vlieg erheen", "Land op Mars" en "Loop hier rond".
- **De vlucht naar Mars** duurde in mijn meting ongeveer twee minuten op een drukke computer. Hij is mooi, maar mag nooit de enige weg zijn.
- **Het veilige rondlopen** heb ik rechtstreeks geopend. De Maan en Pluto zijn sfeervol, Titan is een egaal geel vlak. Op de Maan staat de aarde als smal sikkeltje in de hemel, zonder naam. Op Titan ligt de knop Geluid over de uitleg.
- **Jupiter** werkt wel vanaf de kaart: "Duik de wolken in", met druk, temperatuur en diepte.
- **"Zonder camera rondkijken"** opent eerst een heel scherm "Waar kijk je?", voordat je iets hebt gezien.

### Goed, maar verstopt
| Wat | Waar het zit |
|---|---|
| Rondlopen, springen en vallen zonder gevaar op 13 werelden, duiken in 4 gasreuzen | `loop.js`. Voor de werelden is er geen knop meer die erheen leidt, voor gasreuzen wel |
| Sterren boven je hoofd tijdens een landing, met naam en uitleg | `hemelkijk.js`, alleen in het spel, sterknop rechtsboven |
| Grootte van planeten en manen aan de hemel, goed berekend | `uitzicht.js`, alleen in het spel |
| Valproef met hamer en veer, met luchtweerstand | `metingen.js`, alleen in het spel |
| Geluid van een wereld | `geluid.js`, knop op kaart en in het rondlopen |
| Alles over een plek, met verhaal en bezoeken | `weet.js`, alleen via het planscherm van het spel |
| De rekenbibliotheek kan de echte stand van zon, planeten, manen en draaiing geven | `astronomy.js`, wordt op andere werelden niet gebruikt |

### Wat echt ontbreekt
- **Een echte hemel.** Planeten en manen staan op een vaste, bedachte plek vlak naast de lander. De sterrenhemel is willekeurig gedraaid (`hemelkijk.js`, functie `maak`). De zon staat waar het mooi uitkomt en nooit lager dan 11 graden.
- **Tijd van de dag.** Er zijn vier dagdelen per landing, geen schuif, geen nacht, geen zonsondergang.
- **Recht omhoog kijken in het rondlopen.** Dat stopt bij ongeveer 34 graden (`landschap.js`, `pit` hoogstens .6).
- **Eerlijkheid per onderdeel.** Nergens staat wat gemeten is en wat verzonnen.
- **Engels.** De kaarten en het rondlopen zijn vrijwel alleen Nederlands.

### Fouten die ik onderweg vond
| Fout | Waar |
|---|---|
| "0 lichtjaar van de aarde, ? keer zo breed als de zon" bij κ Cassiopeiae | `hemelkijk.js:32`, functie `kort`: geen afstand bekend, toch een zin |
| Omhoogkijken toont vooral namen als "HIP 47654", zelfs vlak bij bekende sterren | `hemelkijk.js`, functie `camera`: helderheid telt nauwelijks mee |
| Titan: de sonde Huygens en Saturnus staan samen in beeld. Huygens landde op 192° west, de kant die van Saturnus af ligt. Bovendien is de nevel bijna ondoorzichtig | `uitzicht.js`, `loop.js` |
| Maan: de aarde staat op 8,5° hoogte bij Apollo 17. Op die plek hoort dat rond 45 tot 60° te zijn | `uitzicht.js` |
| Pluto: de drijvende ijsbergen horen bij Sputnik Planitia, tegenover Charon. Charon kan daar niet boven staan | `uitzicht.js`, `loop.js` |
| **"Loop hier rond" start het echte spel, en bij een nieuwe speler op de verkeerde wereld** | `app.js:172` en `App.landen` |
| Springen in het rondlopen telt mee voor spelopdrachten, en bezoeken komen in het logboek | `loop.js`: `Smid.telt('spring')`, `Avond.bezoek` |

In het spel mogen deze vrijheden blijven staan als ze "verbeelding" heten. In de ontdekstand niet.

---
## 2. Ontwerp van de ontdekkant

### Eén kaart per plek, in vaste volgorde
De planeetkaart wordt zo opgebouwd, voor alle werelden gelijk:
1. **Groot beeld** met de naam en twee knoppen: **Sta op de grond** en **Vlieg erheen**. Bij een gasreus: **Duik in de wolken**.
2. **Zes getallen**: temperatuur, zwaartekracht met hoe hoog je springt, lucht, dag, jaar, afstand nu.
3. **Kijk zelf**: waar hij vanavond aan jouw hemel staat.
4. **Daarna uitklapbare delen**: de grond, de hemel, binnenin, missies, weetjes, bronnen.
Niets verdwijnt, het krijgt een vaste plaats. `infotekst.js`, `werelden.js` en `weettekst.js` blijven de bron. Staat een getal op meer plekken, dan wint `werelden.js`.

### Sta op de grond
- **Binnen drie seconden iets te zien:** eerst het bestaande beeld uit `plan/`, dan de wereld.
- **Lopen, springen, rondkijken en recht omhoog kijken.** Geen meters voor lucht of stroom, geen buit, dieren, jagers, missies of pijlen.
- **Geen verklapper (B7):** geen nesten, sporen, geluiden of schaduwen van jagers. De module laadt `jagers.js`, `nest.js` en `expeditie.js` niet eens aan.
- **Tijdschuif** onderin over één lokale dag, met de lokale tijd en "Nu". De zon, schaduw, luchtkleur, sterren en manen lopen mee. Op de Maan duurt die dag 29,5 aardse dagen, en dat staat erbij.
- **Tik op iets aan de hemel:** naam, hoe breed het hier is ("40 keer zo breed als onze maan thuis") en "Meer hierover".
- **Drie dingen om te voelen:** springen met jouw sprong op aarde ernaast, de valproef met hamer en veer, en de temperatuur in zon en schaduw als je er loopt.
- **De plek is echt.** Elke wereld heeft een vaste breedte en lengte:

| Wereld | Plek | Wat je dan eerlijk ziet |
|---|---|---|
| Maan | Taurus-Littrow, Apollo 17: 20,2 N, 30,8 O | Aarde rond 45 tot 60° hoog, altijd op bijna dezelfde plek |
| Mars | Jezero, Perseverance: 18,4 N, 77,5 O | Zon overdag tot 61° (december 2026), blauwe gloed bij zonsondergang |
| Titan | Huygens: 10,6 Z, 192,3 W | Geen Saturnus en geen scherpe zon. De kaart zegt waarom |
| Pluto | Kant van Charon | Charon blijft altijd op dezelfde plek. Zonder de ijsbergen |
| Io, Europa, Ganymedes, Callisto | Kant van Jupiter | Jupiter hangt stil en krijgt schijngestalten |
| Enceladus | Zuidpoolgebied | Saturnus laag aan de horizon, precies rekenen vanaf de gekozen plek |
| Mercurius, Venus, Ceres, Miranda, Bennu | Vaste plek, door de bouwer te kiezen en te noemen | Venus: geen zon en geen sterren door de wolken |

### Eerlijk per onderdeel
Een knop "Wat is echt?" opent een korte lijst met drie woorden: **gemeten**, **berekend**, **verbeeld**.

| Onderdeel | Label |
|---|---|
| Zwaartekracht, lengte van de dag, luchtdruk, gemiddelde temperatuur | Gemeten. Bron: [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) |
| Plaats en grootte van zon, planeten en manen | Berekend met `astronomy.js` |
| Sterrenbeelden bij de Maan en de planeten | Berekend uit gemeten sterposities |
| Temperatuur op dit moment en in de schaduw | Berekend tussen gemeten uitersten |
| Kleur van grond en lucht | Naar foto's waar een lander stond: Maan, Mars, Venus, Titan. Verder verbeeld |
| Vorm van heuvels, stenen en kraters | Verbeeld, in de stijl van de echte plek |
| Uitzicht vanaf een planeet bij een andere ster | Licht en grootte van de ster berekend, al het andere verbeeld |

### Haalbaar, want al nagerekend
Met de `astronomy.js` die nu in de app zit rekende ik uit:
- Apollo 17 bij de landing in december 1972: zon 13,4° hoog, aarde 45,5°. In december 2026 staat de aarde er op 60,3°.
- Jupiter is vanaf Io 19,0° breed, vanaf Europa 12,0°, Ganymedes 7,5° en Callisto 4,3°.
- De zon is op Mars 0,32° breed, op Mercurius 1,15° en op Pluto 0,015° (28 december 2026).
- De draaiing werkt voor de Maan, de planeten en Pluto. Voor manen die altijd dezelfde kant tonen volgt de draaiing uit de richting van hun planeet. Voor Titan, Enceladus en Miranda ontbreekt de baan: neem een cirkelbaan met de bekende omlooptijd en label die "benaderd".

### Los van het spel
- **Opslag:** de ontdekstand schrijft nooit in `sterren.smid`. Bewijs is een test die de opslag voor en na letter voor letter vergelijkt.
- **Techniek:** `grond.js`, `decor.js`, `vulling.js` en `stappen.js` verwijzen nergens naar `Smid`. Een eigen kleine module kan ze dus gebruiken zonder `veld.js` vol uitzonderingen te zetten. `Wereldplek.begin` mag niet worden aangeroepen, want die telt landingen en slaat op.
- **Geen beloning en geen opdracht** voor ontdekken. Wel mag er één knop "Land hier in het spel" staan.

---
## 3. Ontwerp van de spelkant

### Het beeld bij de landing, per wereld
Bekeken op 844x390 bij 22 landingen, met één landing per wereld.

**Wat overal misgaat:**
- **Elke landing heeft hetzelfde beeld:** astronaut links van het midden, lander er recht achter, 11 meter ver. De lander staat precies waar de blikvanger hoort.
- **De mooiste dingen vallen achter knoppen.** Jupiter op Europa en Saturnus op Enceladus zitten half achter foto, ster en pauze.
- **Bij sterren is de maan of gasreus een witte vlek.** Alle zes bekeken sterren hebben overbelichte hemellichamen.
- **Vijf sterwerelden openen met dezelfde langnekdieren op dezelfde plek.** Dat maakt vijf werelden tot één.

| Wereld | Oordeel | Gerichte verbetering |
|---|---|---|
| Io | Sterk | Alleen Jupiter vrij van lander en knoppen |
| Europa | Sterk | Jupiter naar links van het midden |
| Enceladus | Sterk | Saturnus vrij, fonteinen in tegenlicht |
| Ganymedes | Goed | Poollicht laag boven de horizon en weerkaatst op de grond |
| Pluto | Goed, erg donker | Rand van licht op het ijs, Charon naast de blikvanger |
| Callisto | Goed | IJstorens in tegenlicht, een paar vooraan |
| Miranda | Goed | De klif zelf in beeld, nu zie je vooral Uranus |
| Titan | Mooi maar vlak | Donkere duinen vooraan, oever of regen als blikvanger |
| Mars | Vlak | Lagere zon, lange schaduwen, één hoge kraterrand |
| Venus | Vlak | Donkere lavastroom vooraan, zware lucht bovenin, geen scherpe zon |
| Mercurius | Grijs | Klif in strijklicht, zon groter en harder, warme rand op de grond |
| Maan | Grijs maar echt | Aarde hoger en vrij, diepe schaduw tegenover fel licht |
| Ceres | Grijs | Heldere zoutvlek als lichtpunt, berg niet achter de lander |
| Bennu, Vesta, Psyche | **Zwakst.** Bijna niet uit elkaar te houden | Bennu: kleine bol en losse brokken in de lucht. Vesta: lichte en donkere strepen op een enorme klif. Psyche: metaal dat glanst |
| Sterren overdag (15863, 37279, 71683) | Uitgebleekt | Belichting omlaag, eigen kleur grond en lucht, geen witte maan |
| Sterren in schemer (21421, 32349) | Sfeervol, te donker | Meer verschil tussen voorgrond en verte |

**Regel voor elke landing:** in de eerste seconde één blikvanger op een derde van het beeld, lander aan de andere kant, niets belangrijks achter een knop, en een donkere voorgrond met een lichte verte of andersom. Dat is vooral draaien, belichten en verplaatsen, en kost bijna geen driehoeken.

### De voortgang
Uit de bestaande botmeting van 30 dagen (`rework/bot30.json`, één zaad, dus een aanwijzing):

| Dag | Niveau | Nieuwe dingen | Wat |
|---|---|---|---|
| 1 | 7 | 66 | Werelden, gebouwen, mensen, alles |
| 5 | 11 | 18 | Laatste nieuwe wereld |
| 10 | 15 | 9 | Laatste nieuwe gebouw (museum) |
| 12 | 16 | 6 | Daarna alleen hogere niveaus, sterren op producten en versiering |
| 20-30 | 21-26 | 3 tot 5 per dag | Hetzelfde, duurder |

- **Begin:** te veel tegelijk. Dag 1 geeft zeven niveaus.
- **Midden:** de 13 stukken gereedschap zijn leuk te verdienen, maar de meeste geven een getal: 12% minder zuurstof, een derde meer bereik. Je gaat er niet anders door spelen.
- **Einde:** het lied van 19 tonen is de mooiste rode draad. Het heeft drie momenten op de basis, maar opent niets op de grond.

**Drie ingrepen, geen nieuwe systemen:**
1. **Zes stukken gereedschap openen een plek op een wereld die je al kent.** Er staat vanaf het begin iets zichtbaars dat je nog niet kunt gebruiken. Geen tekst dat je iets mist, geen slot op de wereld (B2).

| Gereedschap | Verdiend op | Wat het opent |
|---|---|---|
| Stemvork | Callisto | Zingende kristalwand op Europa gaat open |
| Grijphaak | Kleine planetoïden | Richel in de klif van Mercurius |
| Eeuwige lamp | Pluto | Diepe zaal onder de lavatunnel op de Maan |
| Dieptemicrofoon | Europa | Holte onder het ijs van Ganymedes |
| Zonnespiegel | Mercurius | Licht in de donkere krater op Ceres |
| Gloeikern | Io | Dichtgevroren ingang op Pluto |

2. **Het lied krijgt drie plekken op de grond:** bij 3, 9 en 19 tonen. De laatste is een nachtelijke landing op de Maan, vlak bij je basis, als echt einde. Zonder stem (B20).
3. **Van elke soort beloning komt er per niveau hoogstens één.** Dag 1 zakt naar vier of vijf niveaus, en wat vrijkomt schuift naar dag 6 tot 20.

---
## 4. Kiezen tussen ontdekken en spelen
Er is al een begin met twee knoppen: "Kijk naar de hemel" en "Speel Sterrensmid". **Geen extra scherm en geen keuze die je moet onthouden.**
- De knoppen worden **Ontdek** ("Bekijk de hemel en sta op andere werelden") en **Speel** ("Overleef, verzamel en bouw je basis").
- Ontdek opent de hemel, zoals nu. Onderin komt een rij **Werelden**: tik op Mars en je hebt de kaart.
- De eerste keer Ontdek vraagt nu direct om je plek, over het hele scherm. Dat schuift naar het moment dat het nodig is.
- **Van ontdekken naar spelen:** "Land hier in het spel". Nieuwe spelers gaan naar hun basis, en de opening blijft wat hij is.
- **Van spelen naar ontdekken:** "Bekijk deze wereld" in het planscherm. Terug brengt je naar hetzelfde planscherm. Niet tijdens een landing, want dan zou je veilig kunnen verkennen.

**Besluiten die veranderen:**
| Besluit | Wordt |
|---|---|
| B4 en B24 (hardcore, jagers standaard aan) | Blijven voor Speel. Ontdek is geen rustige stand van het spel: er valt niets te verdienen |
| B23 ("Speel Sterrensmid" gaat naar je basis) | Blijft. De knop heet alleen "Speel" |
| B7 (niets over jagers) | Blijft, en geldt nu ook voor Ontdek |
| B1 (wat verzonnen is, heet zo) | Wordt strenger: in Ontdek per onderdeel zichtbaar |

---
## 5. Vijf pakketten
Regels van ronde 1 blijven gelden: alleen eigen bestanden, geen versienummer verhogen, eerst het bovenste af. Nieuw script: volg de werkwijze van pakket B uit ronde 1 (regel onder SPEL in `index.html`), door de hoofdsessie.

### Haken
| Haak | Wie maakt | Wie gebruikt |
|---|---|---|
| `Staan.open(sleutel, {terug})` en `Staan.kan(sleutel)` | F | G (kaart, planscherm) |
| `Veld.leen()` geeft `{T, b, ren, cv}` als er geen landing loopt, anders `null` | H | F, zodat er geen tweede tekenvenster bij komt |
| `Uitzicht.bol(q, straal, zonrichting, sterkte, lucht)` naar buiten | H | F |
| `Wereldplek.kader(p)` geeft kijkrichting en plaats van lander en blikvanger | H | I vult voor sterren de blikvanger in via `Rijk` |
| `Plekopen.voor(s, p)` | J | H roept hem aan op één plek in `bouw` |
Ontbreekt een haak nog, dan werkt alles zonder.

### F: Sta op de grond
**Bestanden:** nieuw `staan.js`, `staanhemel.js`, `staantekst.js`, `staan.css`; bestaand `loop.js`, `landschap.js`, `hemelkijk.js`, `metingen.js`, `reis.js`
1. `staanhemel.js`: zuiver rekenwerk zonder scherm. Eerst dit, met een test in node.
2. Maan en Mars helemaal af: lopen, kijken, schuif, aantikken, proeven, "Wat is echt?".
3. De Jupitermanen, Pluto, Venus, Titan, daarna de rest.
4. Na "Vlieg erheen" komt "Sta op de grond" naast "Landen".
5. Oude rondlopen blijft voor gasreuzen en als noodoplossing. Springen telt niet meer mee voor het spel.
6. Fouten in `hemelkijk.js`: geen zin zonder gegevens, bekende sterren gaan voor.

**Klaar als:** Apollo 17 in 1972 geeft zon 13,4° en aarde 45,5° (marge 0,5°); Jupiter vanaf Io tussen 18,9° en 19,7°; opslag van het spel letterlijk gelijk na tien minuten ontdekken; onder 150k driehoeken en 120 opdrachten; geen beeld boven 100 ms tijdens het schuiven van de tijd; elk zichtbaar onderdeel heeft een label.
**Tests:** nieuw `staantest.py` en `staanhemel.test.js`; `looptest`, `hemeltest`, `tiktest`.
**Risico:** tijdschuif verandert licht. Aantal lampen en schaduwen blijft gelijk, anders komt de haper van ronde 1 terug.

### G: Alles over deze plek, en de twee deuren
**Bestanden:** `app.js`, `index.html`, `diepte.js`, `infotekst.js`, `werelden.js`, `weet.js`, `weettekst.js`, `weet.css`, `kijktekst.js`, `avond.js`, `plan.js`, `zoeken.js`
1. **Eerst, los uit te brengen:** "Loop hier rond" opent weer het veilige rondlopen (`Loop.open`). De weg naar het spel is "Land op Mars". Die knop stond bij Mars op de kaart, maar bij Titan en de Maan niet, dus voeg hem daar meteen toe.
2. Kaart in vaste volgorde, met "Sta op de grond" zichtbaar zonder vegen.
3. Twee deuren op het begin, rij Werelden, plek vragen op het juiste moment.
4. Heen en weer tussen kaart, planscherm en spel, met terug naar waar je was.
5. Getallen gelijk op alle plekken, bron onderaan de kaart.
6. Engels voor de kaarten van de 13 werelden waar je kunt staan.

**Klaar als:** een nieuwe speler die op Mars "Sta op de grond" tikt, staat op Mars, en de opslag van het spel is niet veranderd; van beginscherm tot staan op Mars in drie tikken; knop zichtbaar op 390x844, 375x667 en 844x390; geen verschil in temperatuur, zwaartekracht of dag tussen kaart, plan en landing; terug werkt vanaf elke stap.
**Tests:** `kijkertest`, `infotest`, `planinfotest`, `plantest`, `nieuwtest`, `openingtest`, `woordentest`, `versietest`.
**Risico:** `index.html` en `app.js` zijn in ronde 1 flink veranderd. Begin vanaf de samengevoegde versie.

### H: Het eerste beeld
**Bestanden:** `veld.js`, `wereldplek.js`, `uitzicht.js`, `grond.js`, `decor.js`, `vulling.js`, `lander.js`, `kwaliteit.js`
1. Haken `Veld.leen` en `Uitzicht.bol` op dag 1.
2. Kader: blikvanger op een derde, lander opzij, niets achter knoppen.
3. Belichting van manen en gasreuzen, zodat je hun oppervlak ziet.
4. Bennu, Vesta, Psyche, Ceres, Mercurius, daarna Mars, Venus, Titan volgens de tabel.
5. Camera zakt na de landing in twee seconden van de blikvanger naar de astronaut, over te slaan.

**Klaar als:** op 22 vaste landingen staat de blikvanger vrij van lander en knoppen; geen hemellichaam met meer dan 5% helemaal witte beeldpunten; Bennu, Vesta en Psyche zijn op kleine plaatjes uit elkaar te houden door iemand die ze niet kent; per wereld hoogstens 10k driehoeken erbij en nooit boven 260k of 240 opdrachten.
**Tests:** `rooktest`, `eerstelandingtest`, `beeldtest`, `vasttest.py diep`, `varietest`, `prestatiemeet.py`.
**Risico:** oude opslag heeft vaste plekken (`Smid.s.wld`). Verschuif de kijkrichting, niet de plek. De beelden in `plan/` moeten daarna opnieuw.

### I: Sterwerelden die verschillen
**Bestanden:** `rijk.js`, `rijkbos.js`, `rijkdiep.js`, `rijkijs.js`, `rijkrots.js`, `rijklava.js`, `rijktitan.js`, `rijkwakker.js`, `boshol.js`, `boswater.js`, `gereedbos.js`, `vast.js`, `blij.js`, `blijdier.js`, `blijwereld.js`, `dieren.js`, `jagersoort.js`, en `rijkgevaar.js` als ronde 1 dat bestand oplevert
1. De langnekdieren niet meer overal vooraan: per soort wereld een andere eerste ontmoeting.
2. Kleur en licht per soort: bos, kloof, ondergronds en nacht elk een eigen palet.
3. Verder met `PLAN_SPANNING.md` waar pakket D van ronde 1 stopte. Een wereld wisselt pas als zijn gevaar werkt.

**Klaar als:** zes sterren naast elkaar tonen zes verschillende eerste beelden; aantallen uit ronde 1 blijven gelden; precies vijf lieve werelden als stap 12 van het spanningsplan af is, eerder niet beloven.
**Tests:** `beesttest`, `blijtest`, `diertest`, `rijktest`, `holtetest`, `jagersoorttest`.
**Risico:** overlapt in tijd met het werk van ronde 1, pakket D. Pas starten als dat is samengevoegd.

### J: Beloningen die iets openen
**Bestanden:** nieuw `plekopen.js`; bestaand `bezig.js`, `bezigtekst.js`, `eigen.js`, `nest.js`, `signaal.js`, `signaalbasis.js`, `signaaltekst.js`, `doelen.js`, `niveau.js`, `begin.js`, `klussen.js`, `grot.js`, `uitslag.js`
1. Eén opening helemaal af: Eeuwige lamp op de Maan.
2. De andere vijf, één voor één.
3. Drie plekken van het lied, de laatste als einde.
4. Beloningen spreiden, met de bestaande bots als meting.

**Klaar als:** zes openingen zijn te vinden zonder tekst en geven elk iets wat je daarna kunt doen; de bot geeft op dag 1 hoogstens vijf niveaus en tot dag 20 minstens elke twee dagen een nieuwe handeling of plek, met vier zaden; oude opslag verliest niets.
**Tests:** `bezigtest`, `starttest`, `basistest`, `holtetest`, `oudtest`, `uitslagtest`, `startbot.js`, `bot30.js`.
**Risico:** wie al ver is, heeft het gereedschap al. Die ziet de openingen meteen, en dat is goed.

### Volgorde
0. Vandaag al: G punt 1. Klein, en het haalt de grootste fout weg.
1. H levert de twee kleine haken, F begint met rekenen, G met de kaart. Tegelijk J met de Maan.
2. I start zodra ronde 1 pakket D binnen is.
3. Samenvoegen: H, F, G, I, J. Na elke stap `rooktest` en `prestatiemeet.py` op Mars, Titan en 24608.
4. Kan niet alles: **F en G op Maan en Mars plus H punt 2 en 3** is het kleinste geheel dat de wens van Thijmen al waarmaakt.

## 6. Zelf gezien en aangenomen
**Zelf gezien:** 22 landingen met het omhoogkijken erbij; het beginscherm; de kaart van Mars; de tik op "Loop hier rond" bij Mars en waar die uitkomt; het veilige rondlopen op Maan, Titan en Pluto; de duik in Jupiter; de vlucht naar Mars.

**Zelf gerekend:** alle hoeken en hoogtes in deel 2, met de `astronomy.js` uit de app.

**In code gelezen, niet gespeeld:** dat "Loop hier rond" bij de andere negen werelden hetzelfde doet; dat springen meetelt voor het spel; dat de bouwstenen los van de opslag werken. In het rondlopen zelf bleef `sterren.smid` gelijk (niet gesprongen), wel kwamen de bezoeken in het logboek.

**Aangenomen:**
- De kaarten van Titan, Jupiter, Sirius en de Maan kreeg ik niet goed in beeld, omdat het spel eroverheen lag. Hun lengte en knoppen zijn wel uitgelezen.
- De beoordeling van beeld is mijn smaak, op één landing per wereld, op een computer. Niet op een echte telefoon.
- Het voortgangsbeeld komt van een bot met één zaad, van voor ronde 1. Ronde 1 veranderde beloningen, dus J meet eerst opnieuw.
- Dat Saturnus vanaf de grond van Titan niet te zien is, leid ik af uit de [bijna ondoorzichtige lucht](https://www.mps.mpg.de/phd/theses/investigating-the-surface-of-titan-with-the-descent-imager-spectral-radiometer-onboard-huygens) en de landingsplek van [Huygens](https://www.jpl.nasa.gov/images/pia06437-huygens-landing-site).
- Dat de ijsvlakte op Pluto van Charon af ligt, komt uit [Nature](https://www.nature.com/articles/nature20586.pdf). Plek van [Apollo 17](https://nssdc.gsfc.nasa.gov/planetary//lunar/apollo17info.html), [blauwe zonsondergang op Mars](https://www.jpl.nasa.gov/news/nasas-curiosity-rover-views-serene-sundown-on-mars/).
- De werktijd en het aantal driehoeken van "Sta op de grond" zijn doelen, nog geen metingen.

> Aanvulling hoofdsessie: G punt 1 is klaar in versie 70; `Land op ...` stond bij Mars, Titan en de Maan al op de kaart (getikt op 390x844). Voor F: in het rondlopen valt de knop Geluid over de eerste uitleg.
