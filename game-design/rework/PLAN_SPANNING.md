# Plan: vijf lieve werelden, de rest spannend tot horror

**Woorden van Thijmen (27 december 2026):** "verder wil ik misschien 5 planeten die lief zijn op z'n max, de rest moet allemaal spannend tot horror achtig zijn". En: "Zet dit met uitgewerkt plan neer voor de autonome taak die open staat". Uitvoerder: de App-werkplaats, één stap per ronde, van boven naar beneden.

## Waar het nu staat
`sterren/jagersoort.js` deelt elke bestemming in: lief, spannend of meester. Nu lief: 11 vaste plekken plus **alle rustige sterren** (`rustig()`), dat zijn honderden sterren. Rijke werelden (`rijk*.js`: jungle, kloof, diep, nacht, Titan, Enceladus, Ceres, Miranda, Bennu) werken alleen als de plek lief is, want `Blij.soort` kijkt naar `Soorten.lief`. Daar kun je dus nooit dood. Dat is de kern van het werk.

## De verdeling
**Lief blijven precies deze vijf:** de Maan (iedereen begint daar), Titan, Enceladus, Ceres, Alfa Centauri (71683).

| Plek | Wordt | Waar de angst vandaan komt (elke wereld iets anders) |
|---|---|---|
| Sterren met "diep" (ondergronds) | horror | **Donker en geluid.** Je lamp is alles. Iets blinds luistert: rennen, springen en scannen maken geluid, water dempt het. Je hoort hem eerder dan je hem ziet. |
| Sterren met "nacht" | horror | **Niet kijken.** Iets komt alleen dichterbij als het buiten beeld is en staat stil zolang je het ziet. Je moet dus kiezen waar je kijkt. |
| Sterren met "kloof" | spannend | **Hoogte en jacht van boven.** Een schaduw glijdt over de wand. Onder overhangen ben je veilig, op bruggen niet. |
| Sterren met "jungle", behalve Alfa Centauri | horror | **Het bos zelf.** Dezelfde jungle, maar ziek en stil. Planten die op Alfa Centauri helpen, lokken hier iets. Geen dieren meer: hun afwezigheid is het eerste teken. |
| Miranda | spannend | **De klif.** IJs dat achter je afbreekt, iets dat in de spleten met je mee klimt. |
| Bennu | spannend | **Los zand en geen gewicht.** Te hard springen is wegdrijven. Iets beweegt onder het puin. |
| Vesta, Halley, Arrokoth, Trappist | spannend | Kort en scherp: één eigen gevaar per plek, bestaande jagers uit `BUITEN` mogen, met een eigen manier. |
| Alles wat nu al spannend of meester is | blijft | Alleen nalopen op stap 12. |

## Regels die blijven gelden
- **Eerlijk.** Elke dood is achteraf te snappen, met een teken vooraf dat je had kunnen zien of horen. Nooit een schrikbeeld dat zichtbaar inlaadt, nooit iets op je landingsplek in de eerste 40 tellen.
- **Niet terugvechten.** Wegkomen kan altijd op minstens twee manieren die bij die wereld horen.
- **Het spel vertelt niets** (besluit B7): geen naam, melding of uitleg over de jager, tot je hem zelf hebt gescand (dierregister, `dierboek.js`, komt eraan).
- Doodgaan is terug naar je basis en je rugzak kwijt. Wat in de lander ligt is veilig.
- Geen vaste volgorde: wie, waar en wanneer wisselt per landing. Soms gebeurt er de eerste minuten niets, en dat is ook eng.
- **Geluid:** geen losse irritante bang-maakgeluidjes (eerder afgekeurd). Stilte, adem, en één geluid dat iets betekent.
- Geen bloed of wreedheid. Angst komt van dreiging. De app moet geschikt blijven voor 12 jaar en ouder.
- De speler heeft op zo'n wereld nog steeds minstens 10 minuten te doen: de plekken, monsters en geheimen blijven staan.
- Details (Thijmen, meermaals): botsing op alles, geen gaten in wanden, niets dat verdwijnt terwijl je kijkt, alles wat op buit lijkt is bereikbaar.
- Bestaande opslag blijft werken: monsters, recepten en gaven van deze werelden raakt niemand kwijt.
- Grenzen: 260 duizend driehoeken, 240 tekenopdrachten.

## Werkwijze voor de App-werkplaats
- Werk op `sterrensmid`, haal altijd eerst op. In chats met Thijmen wordt tegelijk gewerkt aan `rijkbos.js`, `rijkwakker.js`, `boswater.js`, `rijkdiep.js`, `rijktitan.js` en `dierboek*.js`: zet nieuwe code in een eigen bestand en raak die bestanden alleen aan met een aanmeldregel.
- Een push naar `sterrensmid` gaat na groene tests **vanzelf live**. Zet daarom `[skip ci]` in elk commitbericht van dit plan. Live gaat het in een chat met Thijmen.
- **Een wereld wisselt pas van lief naar spannend als zijn eigen gevaar werkt en getest is.** Zo staat er nooit een lege wereld.
- Nieuw script: ook in `index.html` en in lijst `B` van `sw.js` (`versietest.py` controleert dat).
- Vink een stap af in `apps/BACKLOG.md` en zet hieronder achter de stap wat er gemeten is.

## Stappen
- [x] **1. Rijk los van lief.** In `jagersoort.js` een lijst `LIEF5` en een functie `Soorten.rijk(p)`; `Blij.soort` in `blij.js` gebruikt `rijk` in plaats van `lief`. Nog niets verandert voor de speler. *Klaar als:* nieuwe test `soorttest.py` op 200 bestemmingen precies dezelfde wereld en soort geeft als ervoor.
- [x] **2. Gevaar in een rijke wereld.** Nieuw bestand `rijkgevaar.js`: één gevaar per landing met de standen ver, dichtbij, jacht, kwijt; een wereld geeft op wat hij hoort of ziet, hoe hij beweegt, waar hij niet kan komen en hoe hij eruitziet. Gepakt worden gebruikt het bestaande einde (terug naar je basis). Bouw het met een grijs blokje op één ster. *Klaar als:* een bot die stil doet overleeft 8 van 10 keer, een bot die rent 3 van 10 of minder, en er is nooit iets binnen 30 meter in de eerste 40 tellen.
- [x] **3. Diep, deel 1:** de blinde luisteraar. Model, beweging langs wand en plafond, geluid als enige aanwijzing. Beelden van dichtbij en in het donker bekijken.
- [x] **4. Diep, deel 2:** twee manieren om weg te komen (onder water wachten, een steen gooien die elders geluid maakt), licht en sfeer donkerder. Dan de sterren met "diep" omzetten.
- [x] **5. Nacht, deel 1:** het ding dat stilstaat als je kijkt. Het verplaatst zich alleen buiten beeld en staat steeds op een plek die klopt (achter een boom, op een rand).
  *1 jan 2027 (App-werkplaats):* stappen 1 t/m 4 afgevinkt op wat in de code staat (`LIEF5`, `rijkgevaar.js`, 'diep' aan sinds 28 dec, `luistertest.py` groen). Stap 5 gebouwd in `nachtgevaar.js`: de stronk, een dode boom die geen boom is. Gemeten met `nachttest.py` (12 landingen): nooit bewogen of verschenen in beeld, na elke sprong naast een boom of steen, niets binnen 30 m in de eerste 40 tellen, pakken pas na drie keer kraken. Wandelaar 5 van 6 gehaald, omkijker 3 van 6 (kleine meting). **Nog niet af:** Criticus eng 4, eerlijk 3, omdat je hem op 17 tot 30 meter nauwelijks ziet en je eigen reiziger het midden afdekt. Volgende ronde eerst dat: beter zichtbaar (silhouet tegen de lucht, houding per keer die je leest), pas dan stap 6. Staat niet aan voor spelers.
  *2 jan 2027 (App-werkplaats, za):* zichtbaarheid verbeterd: oogglans warm goudgroen (niet wit zoals de sterren), groeit mee met de afstand, knippert samen zo nu en dan; stronk 1,2 keer hoger zodat zijn kop tegen de lucht komt. Beelden met `sterren-dev/stronkbeeld.py` op 12, 20 en 30 m: de ogen zijn op alle drie te vinden. `nachttest.py` groen. Stap 5 telt hiermee als af; stap 6 (ontkomen en aanzetten) is de volgende.
- [ ] **6. Nacht, deel 2:** ontkomen (achteruit lopen, licht dat het vasthoudt), dan omzetten.
- [ ] **7. Donkere jungle:** ziek licht, geen dieren, planten met omgekeerde werking, één jager die je spoor van bloeiende planten volgt. Alfa Centauri blijft precies zoals hij is.
- [ ] **8. Kloof:** jager van boven, met schaduw als teken en overhangen als schuilplek.
- [ ] **9. Miranda.** Afbrekend ijs en de klimmer in de spleet.
- [ ] **10. Bennu.** Beweging onder het puin; trillingen verraden jou.
- [ ] **11. Vesta, Halley, Arrokoth, Trappist** elk één eigen gevaar.
- [ ] **12. Alles eerlijk nalopen.** 40 willekeurige bestemmingen: zijn er precies vijf lief? Voelen er geen twee na elkaar hetzelfde? Planscherm en teksten (`js_lief`, `jst_lief`) kloppen? Tabel met per wereld: tijd tot het eerste teken, tijd tot de eerste jacht, overleving van de stille en de rennende bot. Gemeten, niet geschat.

## Risico's
- Nieuwe spelers: de eerste keuzes na de Maan moeten mild zijn. Titan, Enceladus en Ceres blijven daarvoor lief; laat het planscherm die eerst voorstellen.
- Horror op elke ster wordt gewoon. Daarom de afwisseling, en landingen waar het lang stil blijft.
- Dit zijn grote werelden: lees gericht met `grep -o` of `cut`, de regels zijn erg lang.
