# Klantronde, 23 december 2026 (versie 49, commit 9a2d2e2)

Gespeeld als strenge klant, met echte tikken en vegen in Chrome op 393x700 en 844x390. Toestand uitlezen ging via code, spelen niet. Tijdens lopen stond het tekenen soms uit, omdat de testcomputer maar 2 beelden per seconde haalt; de spelklok liep gewoon door. Gasreuzen overgeslagen. Er is niets in `sterren/` gewijzigd.

**Niet getest:** een echte iPhone, Safari zelf, camera en kompas die werken, geluid, soepelheid. 844x340 is mijn *schatting* van een liggende iPhone in Safari met balken. Wat alleen daar speelt, staat erbij.

Schermbeelden staan in `/tmp/klant2/`. Kolom "2x" = twee keer herhaald.

## Echte fouten, ergste eerst

| # | Wat ik deed | Wat ik zag | Wat ik verwachtte | Waarom erg | Beeld | 2x |
|---|---|---|---|---|---|---|
| 1 | Dubbel getikt op **Op pad** (50 en 120 ms ertussen) | De tweede tik raakt **Vertrekken** op dezelfde plek. Ik vlieg direct naar de laatst gekozen wereld: Mars (15% brandstof), later Betelgeuze (100% naar 54%) | Planscherm open, en even geen tikken aannemen | Onbedoelde vlucht zonder uitrusting, brandstof weg | `a/c_pad_pad.png`, `b/q1.png` | ja |
| 2 | Landing bezig, twee keer terug in de browser | De eerste keer komt "Stoppen met verkennen?". De tweede keer beantwoordt die vraag met ja: meteen thuis, rugzak blijft achter, geen eindscherm. De beloofde 45 tellen wachten vallen weg | Tweede keer terug = kaart dicht, verder lopen | Je verliest je buit zonder keuze. Het is ook een noodluik: zo ontsnap je gratis aan elke jager. De stuurknop zit links, waar iPhones ook hun terugveeg hebben (dat laatste niet getest) | `c/8.png`, `c/9.png`, `a/82.png` | ja, 3x |
| 3 | Allereerste maanlanding, pagina herladen (zoals wanneer de telefoon de app uit het geheugen gooit) | Tocht weg, brandstof weg, en de uitleg telt als afgerond. De vinger is weg, Op pad opent nu het volle planscherm met Mars | De eerste landing opnieuw kunnen doen | Eén telefoontje en een nieuwe speler mist zijn hele begin | `a/61.png`, `a/63.png`, `c/2.png` | ja |
| 4 | Nieuw niveau met de telefoon plat | De knop **Verder** valt onder het beeld: half zichtbaar op 844x390, helemaal weg op 844x340. Je moet eerst de lijst en dan de kaart vegen. Ernaast tikken of terug doet niets | Knop altijd in beeld | Na de eerste landing houd je de telefoon plat. Dit is dus het eerste wat elke nieuwe speler thuis ziet, en het lijkt vastgelopen | `a/82.png`, `a/90.png`, `d/5.png` | ja |
| 5 | Dubbel getikt op andere knoppen | Zelfde oorzaak als 1. **Versieren** gaat open en meteen dicht. **Neerzetten** zet neer en sluit het versieren. **Naar de hemel** opent ook het menu van de kijker | Eén tik, één gevolg | Voelt als een kapotte app | `a/c_sier_sier.png`, `b/s8.png`, `a/c_uit_uit.png` | zelfde soort op 4 knoppen, elk 1x |
| 6 | Missie op Mars gehaald, daarna doodgegaan op Betelgeuze (niveau 17) | Missie gelukt: **+8 ervaring**, nog 2417 nodig. Dood met alles kwijt: **+72 ervaring** | Slagen loont meer dan sterven | De beloning klopt niet. Ervaring komt bijna alleen uit nieuwe vondsten, ook als je ze verliest | `b/mb5.png`, `b/j9.png`, `b/d4.png` | nee, elk 1x |
| 7 | Bestelbord gelezen om 14:20 | "Hun wereld staat boven jouw huis" bij Jupiter en Mars. Het planscherm zegt: Mars pas vanaf 23:40. De infopagina zegt: Jupiter onder de horizon | "Vanavond boven jouw huis" | Dit is het unieke punt van de app, en het is overdag onwaar | `a/46.png`, `a/63.png`, `a/13.png` | ja |
| 8 | Planscherm: "Vanaf 23:40 boven jouw huis: dubbele buit" | De dubbele buit geldt nu al. Mijn maanlanding rond 14:30 telde dubbel, terwijl de maan pas vanaf 18:20 meetelt | "Vandaag dubbele buit, want vanavond boven jouw huis" | Een klant wacht tot 23:40 of haakt af | `b/p1.png`, `a/89.png` | ja |
| 9 | Op Mars geland en de missie gehaald, daarna het sterrenboek geopend | "0 bezocht", en bij Mars is de stempel Bezocht leeg. Het boek telt een landing pas mee na een diepe kern of onderzoek | Mars bezocht | De verzameling negeert wat je net deed | `b/r3.png`, `b/r5.png` | ja, op 2 plekken |
| 10 | Bestellingen gelezen | Tekst en vraag horen niet bij elkaar. "Er zat weer stof in de soep. Mag ik het van jou?" vraagt om zuurstof. Ook "Ik wil iets groens" en "Mijn lamp is gevallen" vragen om zuurstof | Tekst past bij het product | De klanten met een gezicht worden zo willekeurige tekst | `a/46.png`, `c/10.png` | ja, 3 teksten |
| 11 | Mars en de maan geopend vanuit het sterrenboek in het spel | De knoppen Mars / Zoals nu zijn stuk: de eerste is uitgerekt over de hele breedte met kleine tekst linksboven, de tweede valt van het scherm. Vanuit de kijker is dezelfde pagina goed | Zelfde pagina, zelfde knoppen | Zo'n overgangsfout die een test per scherm mist | `b/t2.png`, `b/t3.png`, goed: `b/t1.png` | ja |
| 12 | Temperatuur vergeleken | Betelgeuze: de kaart zegt 50°, een tel later staat er 215°. Mars: Gevaren zegt −175°, de kaart zegt 5°. Kouder dan −153° is het op Mars naar mijn weten nooit (niet opgezocht) | Eén getal dat klopt | Je pakt verkeerd in, en in een leerzame app is dit een fout feit | `b/n5.png`, `b/n7.png`, `b/p2.png`, `b/v12.png` | ja, 2 werelden |
| 13 | Nieuwe versiering gekozen | Hij verschijnt achter de koepel. Je ziet alleen een vage ring, en de tekst zegt "Sleep hem naar zijn plek" | In het midden, zichtbaar | Je weet niet wat je moet slepen | `b/s2.png`, `b/s4.png` | ja |
| 14 | Kaart voor de landing gelezen | "**lang** houdt je pak het vol". Daarna begint een klok op 3:09. Op Betelgeuze stond in de kaart nog de zuurstof van de vorige tocht (3:31) | "3 minuten lucht" | Het belangrijkste getal ontbreekt of is oud | `a/54.png`, `a/55.png`, `b/n5.png` | ja, de oude tijd 1x |
| 15 | Met de sonde bij de lander op **Vertrekken** getikt | De tik laadt alleen de sonde in. De tweede tik zegt "Je ruim is nog leeg", en het eindscherm "Een lege rugzak". Na doodgaan met 33 kg staat er "Je rugzak was leeg" | Knop "Sonde inladen", en een compliment | Een geslaagde missie leest als een mislukking | `b/mb1.png`, `b/mb4.png`, `b/mb5.png`, `b/j9.png` | nee |
| 16 | In Zoeken "jupitr" en bij de plekkiezer "Wierden" getypt, dan Enter | Er gebeurt niets, ook met maar één resultaat | Het enige resultaat opent | De toets op het toetsenbord lijkt stuk | `a/12zoek.png`, `a/10stad.png` | ja, 2 plekken |
| 17 | Spel geopend vanuit een open menu, tour of plekkiezer, daarna terug naar de hemel | Het oude venster staat er nog, ook als je er via Speel vandaan ging | Schone hemel | Lijkt op wat de eigenaar vond, wel milder: het venster ligt nu niet over het spel | `a/22.png`, `a/104.png` | ja |
| 18 | De basis verschoven, met de vinger beginnend op een belletje boven een gebouw | Er schuift niets. Wie buiten de basis belandt, ziet leeg maanzand en geen knop terug | Schuiven werkt overal, plus een knop naar het midden | Met tien belletjes in beeld gebeurt dit vaak | `b/g_silo.png`, `b/g_schip.png` | ja |

## Onduidelijk en smaak

| # | Wat | Waarom | Beeld |
|---|---|---|---|
| 19 | Prijzen zijn alleen plaatjes: staal, legering en draad zonder naam. Ook de vakken van Inpakken en de vijf chipjes tijdens een landing (27°, 38%, 1×, 65%, 83%) hebben geen woord | Ik kan niet sparen voor iets waarvan ik de naam niet weet | `b/5.png`, `b/p3.png`, `b/j1.png` |
| 20 | Vage woorden: "Doe de bezigheid van een wereld", "Dat doe je bij Sonde", "sterrenlicht", "34% brandstof, dubbel", "Nog 4 op je terrein", tank op 150% | Nergens uitgelegd op het moment zelf | `b/b1.png`, `a/24aan.png`, `a/51.png` |
| 21 | Op niveau 17, met 49 water in de silo, zijn de dagdoelen 4 water, 5 ijzer en 4 zuurstof waard | Beloning die niets doet | `b/b1.png` |
| 22 | Saffier heet "Episch". Ik raapte er vier op in anderhalve minuut | Zeldzaam betekent dan niets | `b/n8.png` |
| 23 | Garage en Antenne openen een paneel met één zin en geen knop. De werkende knop "Naar je sonde" is grijs en lijkt uitgeschakeld | Dood gebouw, verkeerd signaal | `b/g_garage.png`, `b/g_antenne.png`, `b/d1.png` |
| 24 | De Ursiden komen drie keer met dezelfde twee alinea's, en beloven vallende sterren op de avond voor een extra grote volle maan | Te veel tekst, en buiten zie je bijna niets. Noem de maan erbij | `a/61.png`, `b/r1.png`, `a/18m_kal.png` |
| 25 | Vanuit "Reis van vanavond" land je met drie tikken als allereerste keer op Callisto, met de opdracht een diepe kern te boren. De begeleide start wordt overgeslagen | Een nieuwe gebruiker verdwaalt via de voordeur van de kijker | `a/28metreis.png`, `a/30l7.png` |

**Engels door Nederlands:** niet gezien. **Vastlopers of foutmeldingen in de code:** geen, alleen ontbrekend internet in de testomgeving.

## Wat goed is (niet slopen)
De eerste minuut in de basis met de vinger, Apollo 17 en de keuze bij het gat, de sonde op je schouder, de infopagina's vanuit de kijker, het planscherm, en pauze als de app naar de achtergrond gaat.

## De drie saaiste momenten
1. **Teruglopen naar de lander.** Op Mars 78 meter over leeg zand, met een storm die niets deed en een jager op 34 tot 77 meter die ik nooit zag. De "6 minuten" duurden 1:10.
2. **Doelen en ervaring op niveau 17.** Een balk die niet beweegt en vier water als prijs.
3. **De vijfde vondst op een rij.** Naar een lichtzuil lopen, tikken, tekstkaart, Verder. Er zit geen verschil in hoe je iets pakt.

## Vijf sterren?
Nee, drie: het ziet er beter uit dan ik verwachtte, maar een app die bij een dubbele tik wegvliegt en mij bij doodgaan meer geeft dan bij winnen, krijgt van mij nu geen vijf.

---

# Wat er met de 25 punten gebeurde (bouwer "herstel", 23 december 2026)

Alles hieronder zit in branch `rework-herstel`. Test: `beurt python3 sterren-dev/klanttest.py sterren /tmp/klanttest` (echte tikken, vegen en de echte terugknop; derde argument `1,5` doet alleen die punten).

| # | Gedaan |
|---|---|
| 1, 5 | Eén oplossing in `tik.js`, dat vóór alle andere scripts luistert. Gaat er door je tik een scherm open of dicht, dan telt een tik op de knop die daardoor onder je vinger verscheen 0,4 tel niet. Knoppen die er al stonden, reageren meteen, dus oogsten, scannen, springen, vegen en snel op + tikken blijven even snel. Geen lijst van schermen: nieuwe schermen doen vanzelf mee. Vlakken die zelf op vingers letten vragen `Tik.mag()` |
| 2 | Terug sluit hooguit de kaart. Een vraag blijft onbeantwoord, en de ene kaart waar je móet kiezen (Apollo 17) blijft liggen. Weggaan loopt altijd via `einde()`. Nog twee gratis ontsnappingen dichtgemaakt: ver weg met een lege rugzak mocht je meteen opstijgen (nu ook 45 tellen), en via Pauze sloeg je het warmdraaien van de motoren over |
| 3 | Vlak voor vertrek wordt je hele stand bewaard (`sterren.smid.vlucht`). Valt de app weg tijdens een landing, dan sta je weer precies daar: brandstof, voorraad en uitleg terug, niets van die tocht gehouden. Op je basis staat één regel uitleg. Je kunt je dood dus wegherladen, maar je houdt er niets aan over |
| 4 | Kaarten op de basis passen altijd: wat te lang is schuift binnenin, de knop blijft staan. Plat staat de kop naast de ster. Nagekeken op 844x390, 844x340, 667x375 en 393x700 |
| 6 | Ervaring komt pas als de tocht voorbij is (`Niveau.tocht`). Levend: 3,5 tot 6% van je balk (minstens 22), 40% extra met je opdracht, plus nieuwe soorten. Opgehaald: de helft. Dood: 12%, en nieuwe soorten tellen dan niet. De trap vanaf niveau 6 is steiler gemaakt; oude opslag komt op hetzelfde punt van dezelfde balk uit |
| 7 | "Hun wereld staat vanavond boven jouw huis: vandaag een kwart extra", en alleen "nu" als het nu zo is |
| 8 | "Vandaag de hele dag dubbele buit, want Mars staat vanaf 23:30 boven jouw huis" |
| 9 | Elke landing telt meteen als bezocht, in het sterrenboek en in je logboek |
| 10 | `Klanten.zin()`: elke zin die over een product gaat, hoort bij dat product. Voor elk product is er een eigen zin bij |
| 11 | De opmaak van een lijst met overkomsten (`.over`) raakte per ongeluk elke knop zodra een infopagina boven het spel lag. Nu geldt hij alleen voor die lijst |
| 12 | Eén bron (`Overleven.temp`) voor kaart, planscherm en thermometer. Mars koelt nu af tot −125° in plaats van −175° en komt in een storm nooit onder −140°. De grens van −153° is de waarde uit deze lijst, niet opnieuw opgezocht. Gevolg: Mars is iets milder |
| 13 | De versiering verschijnt op een vrije plek, ruim naast en voor gebouwen, en het beeld schuift erheen |
| 14 | "3 minuten lucht per tank", of hoe lang je pak het volhoudt als dat korter is. De meters staan al goed voor je de kaart leest |
| 15 | De knop heet Inladen, de vraag zegt wat je opdracht was, en het eindscherm "Geen stenen bij je, maar je opdracht is gehaald". Verlies je spullen bij een greep en ga je daarna dood, dan liggen ze in je achtergelaten rugzak en staan ze in de lijst |
| 16 | Enter opent het bovenste resultaat, op beide plekken |
| 17 | Ga je naar je basis, dan sluit alles wat in de hemel openstond |
| 18 | Schuiven en zoomen werkt ook als je op een belletje begint. Staat er geen gebouw meer in beeld, dan komt er een knop Terug naar je basis |
| 19 | Namen bij alle prijzen, bij de vakken van Inpakken en bij de tekens tijdens een landing. Op schermen smaller dan 800 punten vallen die laatste woorden weg zodra er meer dan drie tekens staan |
| 20 | Brandstof is een getal van je tank (100 van 150) in plaats van procenten. Sterrenlicht, glinsters, de sonde en het onderzoek van een wereld worden uitgelegd waar ze staan |
| 21 | Dagdoelen groeien mee: meer grondstof, krediet (op niveau 17: 56) en 2% van je balk. Alle drie af geeft vanaf niveau 10 titanium en goud |
| 22 | Hooguit één epische of legendarische plek per landing, en nog een als je heel lang blijft. Alleen bij een sterrenalarm ligt er meer, en op een meesterwereld hooguit drie (v53) |
| 23 | Garage en antenne vertellen iets wat je kunt gebruiken en hebben werkende, oranje knoppen |
| 24 | Het verhaal van een zwerm komt één keer. Daarna staat er alleen nog wat je vanavond buiten ziet, met de maan erbij als die fel schijnt |
| 25 | Wie nog nooit landde, begint altijd op de maan met uitleg, langs welke weg je ook komt |

**De drie saaiste momenten**
- (a) `terugweg.js`: heb je wat je zocht, dan slaat er naast je pad iets in (warm ijzer, maar alles in de buurt hoort het), of er loopt een spoor van kleine vondsten langs een omweg. Eén keer per landing. De tijden bij de tochten zijn een schatting tot je er zelf een deed, daarna je eigen gemiddelde.
- (c) Klein spul dat je al kent, raap je in het voorbijgaan op. De rest pak je met een tik. Een ader hak je los in twee of drie tikken, met lawaai. Een kaart komt alleen bij je allereerste vondst en bij iets nieuws dat zeldzaam of beter is; ander nieuws is één regel met een plaatje.
