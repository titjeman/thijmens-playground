# Sterrensmid: analyse van de CEO (28 december 2026, versie 69)

Het werk dat hieruit volgt staat in `CEO_WERKPLAN.md`. Meten kan opnieuw met `sterren-dev/prestatiemeet.py`.

## Oordeel in het kort
Er zit een mooi en opvallend rijk spel in, maar het voelt half omdat het op slechte momenten vastloopt, wazig wordt, en omdat grote momenten (opstijgen, de kern thuisbrengen) geen beloning krijgen. Er hoeft geen wereld bij. Er moet vloeiendheid, richting en afwerking bij.

| Onderdeel | Oordeel |
|---|---|
| Opening | Sterk en mooi, ongeveer 35 seconden. Rechtop staat de astronaut half buiten beeld in de grot. |
| Basis | Af. Snel genoeg. Het eerste doel wijst naar het bord terwijl je eerst zuurstof moet oogsten. |
| Eerste landing | Duidelijk, maar lang laden, lichtzuilen als harde platen in beeld, en twee aanwijzingen die elkaar tegenspreken. |
| Kerntocht met jager | Spannend, het beste deel. Het boren zelf is 45 tot 75 seconden stilstaan. |
| Opstijgen en uitslag | Zwak. Je springt van knop naar uitslag, en de kern krijgt weinig aandacht. |
| Titan en Alfa Centauri | Lief en eigen, dieren zijn leuk. Haperen door de schaduwwissel. |
| Ondergronds, nacht, kloof | Mooi, maar het zwaarst van alles. |
| Gasreus | Vloeiend en mooi. Alleen kort gespeeld. |
| Draaien, pauze, zonder bereik | Goed. |

## Wat een telefoon ervan merkt
Er is **niet op een echte telefoon gemeten**. Dit is een laptop met Intel UHD, scherm 844x390 met dichtheid 3, en de processor 4 keer vertraagd. Die vertraging remt alleen JavaScript, niet de videochip.
Bovendien was de laptop soms druk met andere programma's: tijdens een deel van de metingen stond de processor op 100%. **Aantallen (driehoeken, opdrachten, programma's) zijn betrouwbaar; beelden per seconde en milliseconden zijn een aanwijzing.** Rijen met * liepen zeker of waarschijnlijk op een drukke laptop.

Driehoeken en opdrachten tellen alle tekenrondes mee, ook schaduw. "Midden" is de mediaan tijdens lopen.

| Wereld | Laden s | Beelden/s | Langste beeld lopend ms | Driehoeken midden / piek | Opdrachten midden / piek | Programma's |
|---|---|---|---|---|---|---|
| Maan | 8,3 | 44 | 188 | 226k / 245k | 93 / 144 | 48 |
| Mars | 8,6 | 52 | 90 | 218k / 262k | 81 / 110 | 49 |
| Io | 7,9 | 38 | 188 | 204k / 231k | 136 / 165 | 63 |
| Europa | 7,8 | 44 | 118 | 145k / 170k | 109 / 143 | 57 |
| Titan | 7,7 | 20 | **3348** | 161k / 220k | 183 / 241 | 77 |
| Venus | 9,7 | 33 | **2792** | 180k / 243k | 107 / 167 | 73 |
| Pluto | 14,2 | 14 | **6000** | 141k / 204k | 220 / 307 | 92 |
| Ganymedes | 7,6 | 43 | 139 | 174k / 190k | 109 / 129 | 71 |
| Enceladus | 4,7 | 25 | **3410** | 106k / 195k | 96 / 247 | 82 |
| Ceres | 10,8 | 24 | **3021** | 190k / 292k | 147 / 339 | 81 |
| Miranda | 7,7 | 29 | **3209** | 147k / 204k | 162 / 224 | 89 |
| Bennu | 6,1 | 31 | **2653** | 248k / 284k | 117 / 162 | 94 |
| Ster 21421 | 7,7 | 30 | 229 | 170k / 222k | 144 / 202 | 126 |
| Ster 91262 | 7,2 | 25 | 229 | 165k / 200k | 152 / 194 | 128 |
| Alfa Centauri (bos) | 5,7 | 22 | **2625** | 136k / 258k | 117 / 294 | 120 |
| Ondergronds 24608 * | 11,5 / 12,1 | 8 / 14 | **5681** / 924 | 176k / 352k | 141 / 303 | 82-95 |
| Kloof 37279 * | 10,3 | 17 | 208 | 172k / 212k | 112 / 188 | 94 |
| Nacht 15863 * | 7,8 / 13,2 | 8 / 2 | 1514 / **7320** | 145k-243k / 321k | 99-207 / 309 | 80-91 |
| Callisto * | 15,0 / 11,3 | 9 / 14 | 417 / 556 (stilstaand **10188**) | 113k / 137k | 111 / 157 | 80-85 |
| Mercurius * | 13,0 / 6,1 | 5 / 33 | 826 / 194 | 192k-228k / 237k | 107 / 132 | 53-86 |
| Basis | 3,2 | tekent om en om | 76 | 91k | 71 | - |
| Gasreus Jupiter | niet gemeten | 28-48 | 153 | 164k | 103 | - |

Los geteld, zonder vertraging: ondergronds net na de landing **458k driehoeken en 379 opdrachten**; in de grot daar 316k en 176. De eigen grens is 260k en 240.

### Budget voor een middenklasse telefoon (mijn voorstel)
| | Midden | Piek |
|---|---|---|
| Driehoeken, alle rondes | 150k | 200k (nooit boven de eigen grens van 260k) |
| Tekenopdrachten | 150 | 200 |
| Nieuwe programma's na het laden | 0 | 0 |
| JavaScript per beeld bij 4x vertraging | 16 ms | 30 ms |
| Langste beeld tijdens lopen | | 100 ms |
| Laden bij 4x | 6 s | geen beeld langer dan 1 s |
| Knoppen zichtbaar op traag 4G | 5 s | |

De 100 tot 200 opdrachten komen uit de [richtlijn van PlayCanvas](https://developer.playcanvas.com/user-manual/optimization/guidelines/). De overige getallen zijn mijn eigen keuze.

**Boven de eigen grens (260k of 240):** ondergronds, nacht, Alfa Centauri, Ceres, Bennu, Pluto, Enceladus, en nipt Mars (262k) en Titan (241).
**Boven mijn budget qua driehoeken:** vrijwel alles met een gewone vlakke bodem.

### Welke onderdelen het zijn
- **Bodem: 96.800 driehoeken** op Maan, Mars, Venus en Bennu, altijd helemaal getekend. `grond.js:183-224` verdeelt alleen grote werelden in tegels.
- **Ingang van een grot: 35.670.** Dat zijn 22 rotsen van 1.620 stuk, `klussen.js:20`, want `Grond.blokvorm` maakt standaard detail 8. Met detail 3 is een rots 320. Ze werpen ook schaduw, dus tellen dubbel.
- Een groep van 27.540 is precies 17 van diezelfde rotsen. Waarschijnlijk de rotskring rond de kern, `expeditie.js:57`; niet bewezen.
- Grot vanbinnen 126.780. Astronaut 14.892 in 14 opdrachten. Schildloper 14.410 per stuk. Lander 12.660.

## De grootste fout: het beeld staat seconden stil
**Bewezen.** Zakt de scherpte naar 0,8, dan zet `kwaliteit.js` de schaduw uit en `veld.js:141` verandert `castShadow` van de zon. Daardoor moeten alle belichte oppervlakken opnieuw worden vertaald, in een enkel beeld.
Los uitgelokt: 20 tot 30 programma's opnieuw, 2 tot 6 seconden stil, en op een drukke laptop 10 tot 17 seconden. Herhaald binnen dezelfde sessie kan het 0,3 seconde zijn, omdat de driver ze dan kent.
Het treft juist trage telefoons, want alleen daar zakt de scherpte. Hoe lang het op een telefoon duurt weet ik niet: Windows vertaalt trager. three.js [waarschuwt zelf](https://raw.githubusercontent.com/mrdoob/three.js/r170/docs/manual/en/introduction/How-to-update-things.html) voor precies deze wissel.

Andere tijdvreters:
- `Scherm.W()/H()` vraagt steeds de schermmaat op (`scherm.js:5`): **12 tot 13% van alle rekentijd tijdens lopen**.
- De scherpte zakt ook als de processor het probleem is. Dan wordt het wazig zonder dat het sneller gaat.
- Laden zit grotendeels in een enkel beeld van 4 tot 10 seconden, dus de laadbalk staat stil. Grootste posten: mineralen, geluid uitrekenen, grondplaatjes, en foutcontrole van shaders (173 tot 263 ms, uit te zetten).

## Opstarten en geheugen
- Traag 4G (1,6 Mbps): **11,1 s** tot de knoppen, **16,4 s** tot je speelt. Gewoon 4G: 3,6 en 8,6 s. Mijn server gebruikte HTTP/1.1; GitHub Pages is waarschijnlijk sneller.
- 158 losse scripts, samen 1,5 MB ingepakt. De laadbalk rekent met 68 (`index.html:27`), dus hij is vol voor de helft binnen is.
- **De service worker haalt bij het eerste bezoek alles nog eens op**: 190 verzoeken voor de start en daarna 266 erbij, terwijl je al speelt. In totaal 10,2 MB in de opslag.
- Tweede bezoek: nog steeds 174 verzoeken naar het netwerk. Zonder bereik start het in 0,3 s, dat is goed.
- Geheugen na 10 landingen: 17 naar 24 MB, vormen en plaatjes worden netjes opgeruimd. Er blijven wel programma's achter: 2 na de eerste, 20 na de tiende. Klein lek.

## Fouten met plek
| # | Fout | Zo zie je het | Waar |
|---|---|---|---|
| 1 | Seconden stilstand door schaduwwissel | Trage telefoon, of `Veld.v.schW=false` | `kwaliteit.js` tik, `veld.js:141` |
| 2 | Boven eigen grens | Land op 24608, nacht 15863, Ceres | `klussen.js:20`, `rijkdiep.js`, `rijkwakker.js`, `grond.js` |
| 3 | Lichtzuil wordt een harde plaat door het halve scherm | Loop naar buit op Mars of Io | `veld.js:162` baken |
| 4 | Oogknop ligt over het kompas en het landerlabel | Liggend 844x390, sta bij een dier op Titan | `dierboek.css:2` |
| 5 | Oogknop ligt ook over de landingskaart | Land op Alfa Centauri met een dier dichtbij | `dierboek.js:45` |
| 6 | "Volg de lichtjes" en "Terug naar de lander" tegelijk, lichtjes niet te zien | Eerste Marslanding, na het baken | `signaaltekst.js:14` en `tochttekst.js:39`, getoond door `signaal.js` en `tocht.js` |
| 7 | "Hij had je bijna. 2 meter" terwijl je niets merkte | Eerste Marslanding, uitslag | `uitslag.js:14` |
| 8 | Opaal half in de rover | Mars bij Perseverance, een keer gezien | plaatsing buit, `veld.js` |
| 9 | Doel wijst naar het bord zonder zuurstof | Nieuwe speler, basis | `signaalbasis.js:62-74` |
| 10 | Wenk even zichtbaar achter niveaukaart; twee kaarten na elkaar | Thuis na eerste tocht | `niveau.js`, `basis.js` |
| 11 | Laadbalk te vroeg vol | Traag netwerk | `index.html:27` |
| 12 | 13 keuzemomenten alleen Nederlands | Zet de taal op Engels (uit `sterren-dev/OVERDRACHT.md:322`, niet nagespeeld) | waarschijnlijk de lijst in `veld.js:29-44` |

Geen fouten in de console tijdens alle meetlandingen. Een plaatje gaf eenmaal een 404; niet uitgezocht welk.

**Wel goed bevonden:** draaien tijdens een landing (zes maten, ook 667x375 en 320x568, geen knop buiten beeld), pauze zodra de app weggaat, en herladen midden in een landing. Dan telt de tocht niet, krijg je brandstof terug en zegt het spel dat ook. Doodgaan: 1,1 seconde vallen en wakker worden op de basis. Dat werkt, al deed ik het met een opdracht en niet door echt zonder lucht te raken.

## Wat andere spellen leren
| Les | Bron | Wat wij ermee doen |
|---|---|---|
| Je hoort het gevaar lang voor je het ziet | [Subnautica](https://feedme.design/designing-with-depth-how-subnautica-turns-the-ocean-into-its-greatest-threat) | Eerst geluid en spoor, dan pas de jager. Zonder tekst (B7). |
| Meer gevaar is zichtbaar meer waard | [Lethal Company](https://pcgamer.com/your-new-co-op-survival-horror-obsession-is-about-being-underpaid-and-overworked-space-scavengers) | De kern wordt de ster van de uitslag, met een beloning die past. |
| Grondstof breekt los en vliegt naar je toe | [Astroneer](https://astroneer.wiki.gg/wiki/Deform_Tool) | Oppakken krijgt beweging en geluid. |
| Camera volgt vanzelf en zacht | [three.js-forum](https://discourse.threejs.org/t/third-person-camera/18624) | Spelen met een duim moet kunnen. |
| Aantal beeldpunten telt het zwaarst | [web.dev](https://web.dev/case-studies/hobbit.md.txt) | Scherpte alleen verlagen als de videochip traag is. |
| Controleer shaders niet terwijl je wacht | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) | Foutcontrole uit, alles vertalen tijdens het laden. |

## Tien dingen voor meer plezier, in volgorde
1. Nooit meer seconden stilstand.
2. Camera die vanzelf achter je komt.
3. Een echt opstijgmoment van drie tot vijf seconden, over te slaan.
4. De kern groot in beeld bij thuiskomst, met een beloning die past bij het gevaar.
5. Boren waarbij je iets doet: om je heen kijken, hitte in de gaten houden, op tijd stoppen.
6. Een jager die je eerst hoort en waarvan je sporen ziet.
7. Oppakken dat goed voelt: losbreken, naar je toe vliegen, klik.
8. Een doel dat altijd de eerstvolgende stap aanwijst.
9. Sneller spelen: balk die klopt, minder laden.
10. Van ondergronds een echte enge wereld maken, maar pas als het vloeiend loopt.

## Niet kunnen controleren
Een echte telefoon (snelheid, warmte, accu, iPhone), geluid op gehoor, een hele gasreus tot de uitslag, een gebouw neerzetten, een grot helemaal uitlopen, sterven door echt zonder lucht te raken, en hoe het na uren spelen voelt.
