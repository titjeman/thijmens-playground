# Spelplan Sterrensmid (het hele spel in kaart)

**Centrale stand: `sterren-dev/dashboard/` (index.html toont, `stand.js` bevat functies, status, route en besluiten).**
**Besluiten van Thijmen op 20 dec 2026, gaan boven alles hieronder:**
- Geen verhaallijn en geen signalen of opnames om naartoe te lopen. Het verhaal van Noor is verwijderd.
- De thuisbasis wordt het hart, met de bediening van een gemoedelijk bouwspel: schermvullend, tikken en slepen in het beeld,
  korte productieketens en een bestelbord. Geen namen, figuren of beelden van een bestaand spel overnemen.
- Alle planeten zo realistisch mogelijk, elk met iets leuks om te doen. Schuilen voor straling vindt hij gaaf: uitbreiden.
- Niets live (main) zonder zijn akkoord. Werk op `sterrensmid`.
- Plan voor vier weken staat in het dashboard en wacht op zijn akkoord voordat de basis wordt verbouwd.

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

## Spullen
- **8 grondstoffen** voor bouwen (ijzer, water, koolstof, zuurstof, silicium, titanium, goud, sterrenlicht).
- **Mineralen**: elke wereld heeft eigen echte mineralen die een grondstof leveren. Elk mineraal heeft een eigen model,
  naam en uitleg en komt in de **verzameling**. Zie `mineralen.js`.
- Doel: 60 mineralen en voorwerpen. Elk herkenbaar op een paar meter afstand, zonder label.

## Wezens
Alleen bij verre sterren, op Titan en in verborgen oceanen. Niet op de maan of Mars (daar hooguit sporen of vragen).
Elk wezen heeft: waar het van leeft, hoe het beweegt, hoe het op jou reageert, één gedrag dat je pas ziet als je rustig bent.

## Verhaal
Vervallen (besluit 20 dec). Geen nieuw verhaal maken.

## Basis en gebouwen
Elk gebouw krijgt 3 niveaus die je ziet, een binnenkant waar je in kunt, en één bewoner met een naam en een verzoek.

## Wat "af" betekent (kwaliteitslat)
Een onderdeel is pas klaar als het op een schermafbeelding van 844 x 390 pixels:
1. herkenbaar is zonder label; 2. vorm heeft op drie schalen (silhouet, vlakken, fijn detail);
3. licht vangt (reflectie of doorschijnen waar het materiaal dat doet); 4. past bij de plek;
5. een feit heeft dat klopt, met bron in `BRONNEN.md`; 6. de telefoon boven 30 beelden per seconde houdt.

## Mijlpalen
1. **Fundament** (19 dec): horizontaal, rugzak, brandstof, snel reizen, echte mineralen, metingen, stem, zoeken.
2. **Elke wereld zijn eigen reden** (jan): alle rijen hierboven op "speelbaar", met eigen gezicht.
3. **Leven**: zes wezens, elk met gedrag.
4. **Basis van binnen**: gebouwen met niveaus, bewoners, verzoeken.
5. **Twee uur**: bot speelt 2 uur zonder muur of herhaling; tien nieuwe dingen per uur.
6. **Klaar voor anderen**: Engels, uitleg in het spel zelf, testen met vijf mensen, eventueel app-winkel.
