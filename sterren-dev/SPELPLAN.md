> **Sinds 20 dec 2026 is `game-design/` de bron van waarheid voor het ontwerp.** Dit bestand is achtergrond. Bij tegenspraak wint `game-design/`.

# Spelplan Sterrensmid (het hele spel in kaart)

**Centrale stand: `sterren-dev/dashboard/` (index.html toont, `stand.js` bevat functies, status, route en besluiten).**
**Besluiten van Thijmen op 20 dec 2026, gaan boven alles hieronder:**
- Geen verhaallijn en geen signalen of opnames om naartoe te lopen. Het verhaal van Noor is verwijderd.
- De thuisbasis wordt het hart, met de bediening van een gemoedelijk bouwspel: schermvullend, tikken en slepen in het beeld,
  korte productieketens en een bestelbord. Geen namen, figuren of beelden van een bestaand spel overnemen.
- Alle planeten zo realistisch mogelijk, elk met iets leuks om te doen. Schuilen voor straling vindt hij gaaf: uitbreiden.
- Simpele werelden mogen kort zijn. Plekken met iets zeldzaams duren langer en zijn moeilijker. Alles blijft wel vanaf het begin bereikbaar.
- Besluit van Thijmen (20 dec 2026): altijd naar `main` pushen, zodat het meteen live staat. `sterrensmid` loopt gelijk mee.
- Plan voor vier weken staat in het dashboard en wacht op zijn akkoord voordat de basis wordt verbouwd.

**Richting sinds 20 dec 2026, avond (gaat boven "een rustig verkenningsspel" hieronder):** Sterrensmid is een hardcore space-survivalgame. Voorbereiden, omgevingsgevaar, verkennen, risico beheren en techniek horen bij elkaar. De omgeving is de belangrijkste vijand. Meedogenloos mag, oneerlijk niet: elk gevaar is vooraf te zien en onderweg op te lossen. Lus: voorbereiden, landen, verkennen, risico beheren, ontdekken, terugkeren, onderzoeken, verbeteren.

Besluiten van Thijmen op 19 dec 2026. Dit plan gaat boven oudere ontwerpen in OVERDRACHT.md.

## Wat het moet worden
Een rustig verkenningsspel voor volwassenen in een heelal dat klopt. Je landt, loopt rond, vindt dingen die
daar echt kunnen liggen, en bouwt daarmee je basis en schip. Je kunt er twee uur achter elkaar in verdwijnen.

**Vaste keuzes**
| Onderwerp | Keuze |
|---|---|
| Stijl | Filmisch realistisch: echte materialen, stof, slijtage, natuurlijk licht. Geen speelgoedvormen. |
| Scherm | Altijd horizontaal, ook met schermvergrendeling aan. Duimen links en rechts, midden vrij. |
| Wezens | Verzonnen, maar wetenschappelijk denkbaar. Altijd met uitleg waarom het daar zou kunnen, en met het label "Verzonnen". |
| Feiten | Kloppen. Wat we niet weten, staat er als onbekend. |
| Nooit | Quiz, deelkaart, schieten, vasthouden om te verzamelen, wachten tot morgen, werelden ontgrendelen, betalen om door te gaan. |
| Bewaren | Voortgang van de speler gaat nooit verloren. Oude opslag moet blijven werken. |

## De lus (wat je steeds doet)
1. **Kiezen** waar je heen gaat. Elke plek zegt vooraf wat er bijzonder is en wat je er kunt vinden.
2. **Reizen**: direct landen, of de lange route meevliegen als je onderweg dingen wilt zien.
3. **Landen en verkennen**: lopen, scannen, mineralen pakken, meten, plekken en wezens ontdekken.
4. **Kiezen wat mee mag**: de rugzak is klein. Bekijken, weggooien, terugbrengen naar de lander.
5. **Thuis**: tanken, bouwen, verzameling aanvullen, nieuwe plekken openen.

### Waarom je soms niet verder kunt: brandstof
Geen avondlimiet meer. Een raket vliegt op waterstof en zuurstof, en die maak je uit water. Dat is ook het
echte plan voor de maan.
- Elke vlucht kost brandstof: dichtbij weinig, ver veel.
- Tank leeg? **Water splitsen** op je basis: 1 water is 4 procent tank. Direct weer verder.
- IJs dat je op een ijswereld naar je lander brengt, gaat meteen de tank in (8% per stuk). Niets doen levert niets op.
- **Niets zit op slot** (besluit Thijmen, 19 dec 21:18): elke planeet, maan en ster is vanaf de eerste minuut te kiezen. Ver kost meer brandstof, en een betere motor maakt elke vlucht goedkoper. In de gasreuzen duik je.
- Geen water en een lege tank? **De maan is altijd bereikbaar**, en daar ligt ijs in de schaduw. Je zit dus nooit vast.
- Niets doen mag ook: zonnepanelen vullen de tank langzaam, ook als de app dicht is.

Doel: 2 uur achter elkaar spelen zonder muur. Meten met `econ.py` (bot die plant, vliegt, tankt en bouwt).

## De werelden: elk één zin waarom je erheen wilt
| Wereld | Wat je alleen hier doet | Eigen gezicht | Bijzondere vondst | Stand |
|---|---|---|---|---|
| Maan | Zes keer zo hoog springen, lavatunnel in | Aarde boven de horizon, scherpe schaduw | IJs in eeuwige schaduw, ilmeniet | speelbaar |
| Mercurius | Wegblijven uit de zon: schaduw is je adem | Enorme zon, steile kliffen | Grafiet | basis |
| Venus | Kort en heet: alles binnen enkele minuten | Oranje mist, platte platen, onweer | Pyriet-achtige glans op hoogte | basis |
| Mars | Stofhozen volgen | Tafelbergen, roze lucht | Hematietkogels, opaal | speelbaar |
| Io | Vallende brokken ontwijken | Lavameren, zwavelgeel, pluim aan de horizon | Zwavel, verse lava | speelbaar |
| Europa | Meeliften op een geiser | Ruggen, Jupiter groot in de lucht | Zout uit de oceaan | speelbaar |
| Ganymedes | (open) noorderlicht volgen: enige maan met eigen magneetveld | Groeven | | open |
| Callisto | (open) ijstorens beklimmen | IJstorens, oud kraterveld | | open |
| Enceladus | Meegaan met de pluim, zakje vullen | Tijgerstrepen | Silicakorrels uit warme bronnen | deels |
| Titan | Vliegen met eigen vleugels, langs een methaanmeer | Meer, duinen, oranje mist, trage regen | Tholine | speelbaar |
| Pluto | (open) over stikstofijs glijden | Blauwe nevel, ijsbergen | Stikstofijs, methaanijs | basis |
| Planetoïden | Springen van rots naar rots | Zwart, stil, bijna zwevend | Kamaciet, pallasiet | speelbaar |
| Planeet bij een ster | Vlammen van de ster overleven, leven vinden | Zwarte planten, twee zonnen | Verzonnen wezens | deels |
| Zwart gat (op afstand) | (open) tijd loopt er langzamer: kom terug en thuis is er meer tijd verstreken | Vervormd licht | Meetwaarden | open |

### Oordeel van de Criticus, zondag 20 dec 2026
Nagespeeld met de testbots op 16 plekken en beoordeeld door een aparte agent op stilstaande beelden. Geen meting bij spelers;
tempo, geluid en gevoel zijn niet beoordeeld. Cijfers: wil ik hierheen / leer ik iets.
| Wereld | Cijfers | Reden |
|---|---|---|
| Io | 8/7 | Lava, vulkaan en Jupiter: de beste wereld en de lat voor de rest |
| Titan | 7/6 | Vliegen met vleugels |
| Ster 21421 | 7/4 | Rotsboog en kever, duidelijk fantasie |
| Maan | 6/7 | Valproef en basalt |
| Callisto | 6/5 | IJstorens geven een eigen silhouet |
| Pluto | 6/5 | Blauwe nevellagen, roodbruin ijs |
| Ster 65474 | 6/4 | Mooie planten, kale grond |
| Mars | 5/5 | Tafelbergen, verder leeg |
| Europa | 5/5 | Mooi ijs, geen blikvanger |
| Enceladus | 5/5 | De pluim is van ver maar een vlekje |
| Mercurius | 4/6 | Schaduw zoeken is goed, het beeld is een maan |
| Bennu | 4/4 | Je voelt niet hoe klein hij is |
| Ster 91262 | 4/4 | Valere herhaling |
| Venus | 3/4 | Titan zonder vleugels |
| Ceres | 3/4 | Grijs en maanachtig |
| Ganymedes | 3/3 | Niets eigens zichtbaar |

**Wat niet bij Thijmens idee past**
1. Te veel werelden zijn dezelfde golvende grond met losse stenen in een andere kleur. Elke wereld krijgt één groot, echt landschap dat je vanaf de landing ziet. Zwakste eerst.
2. Meer soorten om op te rapen lost dat niet op. Het lab komt daarom na de blikvangers.
3. Rondlopen op de basis is nu een omweg naar dezelfde knoppen. Houden als uitje met je eigen vondsten op sokkels, anders schrappen aan het eind van week 4.

**Eruit:** binnenkant van gebouwen en bewoners met een verzoek. Een verzoek is al het bestelbord, en een bewoner met een naam trekt terug naar een verhaal.

## Spullen
- **8 grondstoffen** voor bouwen (ijzer, water, koolstof, zuurstof, silicium, titanium, goud, sterrenlicht).
- **Mineralen**: elke wereld heeft eigen echte mineralen die een grondstof leveren. Elk mineraal heeft een eigen model,
  naam en uitleg en komt in de **verzameling**. Zie `mineralen.js`.
- Doel: 60 mineralen en voorwerpen. Elk herkenbaar op een paar meter afstand, zonder label.

## Wezens
Alleen bij verre sterren, op Titan en in verborgen oceanen. Niet op de maan of Mars (daar hooguit sporen of vragen).
Elk wezen heeft: waar het van leeft, hoe het beweegt, hoe het op jou reageert, één gedrag dat je pas ziet als je rustig bent.

### Jagers (besluit Thijmen, 20 dec 2026)
Op sommige plekken loopt een gevaarlijk wezen rond. **Je kunt nooit terugvechten.** Je ontkomt door slim weg te rennen, en dat moet echt werken.
Voorstel van Claude voor de uitwerking, mag nog veranderen:
- **Aangepast door Thijmen (20 dec): elke wereld heeft een eigen jager en je kunt hem niet uitzetten.** Op dode werelden is het een verdwaalde machine. De regel hieronder is vervallen.
- Alleen op lange plekken met iets zeldzaams, en alleen waar wezens al mogen. Vooraf staat erbij dat er iets jaagt. Simpele werelden blijven rustig.
- Je merkt hem op tijd: geluid, trilling, sporen. Nooit ineens achter je.
- Ontkomen: zicht breken achter rotsen, door een nauwe spleet waar hij niet past, omlopen om een obstakel, iets omgooien dat hem ophoudt, stil blijven als hij op geluid jaagt, of de lander halen.
- Hij is op open terrein iets sneller, maar draait traag. Elke soort heeft een eigen zintuig en dus een eigen zwakte.
- **Gebouwd (20 dec): de trilloper**, bij andere sterren. Zie OVERDRACHT.md ronde 9. Volgende soorten krijgen een ander zintuig.
- Gepakt: je wordt wakker bij de lander en je rugzak blijft liggen waar het gebeurde. Geen bloed. Basis, schip en verzameling blijven altijd veilig.

## Verhaal
Vervallen (besluit 20 dec). Geen nieuw verhaal maken.

## Basis en gebouwen
Elk gebouw krijgt 3 niveaus die je ziet. Geen binnenkant en geen bewoners met een verzoek (Criticus, 20 dec).

## Wat "af" betekent (kwaliteitslat)
Een onderdeel is pas klaar als het op een schermafbeelding van 844 x 390 pixels:
1. herkenbaar is zonder label; 2. vorm heeft op drie schalen (silhouet, vlakken, fijn detail);
3. licht vangt (reflectie of doorschijnen waar het materiaal dat doet); 4. past bij de plek;
5. een feit heeft dat klopt, met bron in `BRONNEN.md`; 6. de telefoon boven 30 beelden per seconde houdt.

## Mijlpalen
1. **Fundament** (19 dec): horizontaal, rugzak, brandstof, snel reizen, echte mineralen, metingen, stem, zoeken.
2. **Elke wereld zijn eigen reden** (jan): alle rijen hierboven op "speelbaar", met eigen gezicht.
3. **Leven**: zes wezens, elk met gedrag.
4. **Basis als plek**: gebouwen met zichtbare niveaus, je eigen vondsten op sokkels.
5. **Twee uur**: bot speelt 2 uur zonder muur of herhaling; tien nieuwe dingen per uur.
6. **Klaar voor anderen**: Engels, uitleg in het spel zelf, testen met vijf mensen, eventueel app-winkel.

## Ronde 11: besluiten (20 dec 2026)
- Over de jagers staat nergens iets in het spel. Spelers ontdekken zelf wat hij hoort of ziet. Werkt dat niet, dan maken we zijn gedrag duidelijker, nooit de tekst.
- Lus: landen, taken doen, monster meenemen, onderzoeken in het lab, nieuwe mogelijkheid, verder kunnen.
- Volgorde eigen bezigheden: Ceres, Ganymedes en Venus gebouwd. Daarna Io, Enceladus en Titan, pas na de test met spelers.

## Ronde 14: besluiten (20 dec 2026)
- Wat er op een wereld te doen is, staat niet in beeld. Geen tellers, geen lijst. Je ontdekt het door te lopen en te scannen.
- Gooien bestaat niet meer. Ontkomen doe je met afstand, stilte, licht uit en dekking.
- Elke plek heeft iets dat je nergens anders krijgt: gereedschap van de bezigheid en een vreemde vondst bij het nest. Titan blijft voorlopig zoals hij was.
