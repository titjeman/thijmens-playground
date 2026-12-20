# Expedities

Code: `sterren/expeditie.js` (kern), `sterren/klussen.js` (klussen), `sterren/bezig.js` en `sterren/eigen.js` (bezigheid per wereld), `sterren/grot.js`, `sterren/nest.js`, `sterren/overleven.js` (gevaren en noodsituaties), `sterren/plan.js` (planscherm).

## 1. Wat een landing nu is (gecontroleerd 20 dec 2026, ronde 20)
Op **elke** landing gebeurt dit, in deze volgorde. Alles is **technisch getest**.
1. **Kern zoeken.** Elke scan geeft een afstand en dus een cirkel op je kaartje. Je loopt tot je hem vindt.
2. **Boren.** Het boren trekt de jager aan. Er kan een tweede, diepere kern zitten.
3. **Wegkomen** met de kern naar je lander.

Daaromheen, afhankelijk van de wereld en het toeval:
- **Klussen** (sinds ronde 20 per landing anders): de grot altijd, daarnaast 2 of 3 uit: post met accu's, meetpalen, boortoren, verse inslag, wrak met zwarte doos.
- **Bezigheid per wereld** (13 soorten), bijvoorbeeld schaduwkrater op de maan, lavastroom op Io, pluim op Enceladus. Beloning: een gereedschap dat je houdt.
- **Nest** met een vondst die je alleen daar krijgt.
- **Mineralen** oprapen, **gevaren** (dun ijs, zwavelkorst, stormen), **noodsituaties** (lek, lege accu, vastgelopen wagen).

## 2. Waarom het repetitief voelt
- **De kern is altijd het hoofddoel.** Waar je ook landt, je doet hetzelfde: scannen, lopen, boren, rennen. De wereld verandert, de opdracht niet.
- **Bijna elke klus is "loop naar een baken en tik".** Post, palen, wrak en inslag zijn verschillende verhalen voor dezelfde handeling. Alleen de boortoren (blijven staan) en de inslag (tijdsdruk) vragen iets anders.
- **Klussen en bezigheden staan los van elkaar.** Ze leveren krediet en grondstoffen, maar vertellen je niets nieuws.
- **Het planscherm laat geen keuze zien** over wat je gaat doen, alleen waar.

## 3. Ontwerp: expeditietypes
Een landing krijgt **één type**. Het type bepaalt de opdracht, de wereld bepaalt de omstandigheden. Je kiest het type in het planscherm (de wereld biedt er 2 of 3 aan).
Elk type heeft een eigen **werkwoord**: wat je met je duim doet en waar je op let.

| Type | Werkwoord | Wat je doet | Wat het oplevert | Bestaande code |
|---|---|---|---|---|
| **Kernboring** | zoeken, boren, vluchten | Wat er nu is | grondstoffen, kern | `expeditie.js`, volledig |
| **Berging** | dragen | Verloren apparatuur terughalen: een gestrande rover, een sonde, een zwarte doos. Zwaar, dus traag, en je moet het af en toe neerleggen | onderdelen, techniek | wrak en accu uit `klussen.js` |
| **Veldonderzoek** | kijken, volgen | Een wezen vinden en zijn gedrag waarnemen zonder dat hij je opmerkt. Lokmiddel neerzetten en kijken wat hij doet | veldboek, tegenzetten | nieuw. Hangt af van MONSTERS §3 en §7 |
| **Verschijnsel** | wachten, timen | Op het juiste moment op de juiste plek zijn: een geiser die uitbarst, het poollicht, een zonsverduistering, een stofduivel | metingen voor de atlas, sterrenlicht | `eigen.js` (Ganymedes poollicht), `bezig.js` (pluim) |
| **Afdaling** | navigeren | Diep een grot of kloof in, meerdere lagen. Licht, lucht en de weg terug zijn het probleem | grotkristal, oude structuren (later) | `grot.js`, uitbreiden met lagen |
| **Doortocht** | overleven | Van A naar B over gevaarlijk land: een storm, de nachtkant, een ijsvlakte. Geen kern, wel een eindpunt | toegang tot een nieuwe plek op de atlas | `overleven.js`, gevaren en storm |
| **Ruïne** (fase 4) | ontcijferen | Een oude structuur met een meerstappenpuzzel: stroom aansluiten, volgorde vinden, afsluiten wat je achtervolgt | het signaal | nieuw |

Regels:
1. **Eén hoofddoel, één kleine verrassing.** Een expeditie heeft één type. Daarnaast hooguit één onverwachte gebeurtenis (§4). Zo niet de checklist van nu.
2. **Kernboring blijft**, maar is één keuze van de zes. Op de maan blijft hij de eerste les.
3. **Het type staat in het planscherm. Het wezen niet** (besluit B7).
4. **De grot blijft beschikbaar** op elk type, als zijweg.

## 4. Onverwachte gebeurtenissen
Er gebeurt per landing hoogstens één ding, in een willekeurige minuut. Bestaand: verse inslag (ronde 20), storm, zonnestorm. Nieuw (ontwerp):
- Je scanner pikt kort een vreemd patroon op (begin van het signaal, fase 4).
- Een vreedzaam wezen vlucht langs je heen: er komt iets aan.
- Een stuk grond zakt in en opent een grot.
- Er gaat een geiser of gasbel af die je kunt gebruiken (lanceren, dekking).
Een gebeurtenis moet altijd een keuze opleveren: erheen of niet.

## 5. Wat er met de bestaande klussen gebeurt
| Klus nu | Wordt |
|---|---|
| Post met accu's | Blijft in Kernboring als veilige plek die je zelf aanzet |
| Meetpalen | Gaan op in **Verschijnsel**: palen neerzetten om een geiser of beving te meten |
| Boortoren | Gaat op in **Kernboring** als tweede boorpunt |
| Verse inslag | Blijft een **gebeurtenis** (§4) |
| Wrak met zwarte doos | Kern van **Berging** |
| Grot | Zijweg overal, hoofdzaak in **Afdaling** |
| Bezigheden per wereld | De meeste worden de opdracht van een **Verschijnsel**-expeditie op die wereld |

## 6. Beloningen
- Grondstoffen komen vooral uit Kernboring en uit oprapen.
- Kennis (veldboek, atlas, techniek) komt uit de andere types.
- Zo heeft elk type een eigen reden: wie grondstoffen nodig heeft voor een bouwwerk, boort. Wie een wezen niet snapt, gaat op veldonderzoek. Wie een nieuwe plek wil, kiest een doortocht.

## 7. Eerst bouwen (fase 3)
1. **Type kiezen in het planscherm.** Eerst alleen Kernboring en Berging. Berging gebruikt wrak en accu, die er al zijn.
2. Daarna **Verschijnsel**, op een wereld waar de bezigheid al bestaat (Enceladus, pluim).
3. Daarna **Veldonderzoek**, pas als MONSTERS fase 2 werkt.
Klaar als: Thijmen speelt drie landingen van verschillende types en zegt dat ze anders voelen. Een bot meet alleen of elk type af te maken is.
