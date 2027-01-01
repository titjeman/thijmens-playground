# Klank: één kanaal, gelaagde klanken, eigen achtergrond per wereld (24 en 25 december 2026)

- `klanken.js` (`Klanken`): alle recepten. `KL` = losse klanken (`db` hoe hard, `n` uitvoeringen, `j` schommeling van de hoogte, `b` pak of buiten), `A` = achtergronden, `plek(p)` = bodem, achtergrond en lucht van een landing, `stof(m)` = hoe een steen klinkt bij hakken.
- `klank.js` (`Klank`): het kanaal met begrenzer. Een klank wordt één keer uitgerekend (OfflineAudioContext), even hard gemaakt en daarna alleen afgespeeld. `klaarzet(p)` doet dat tijdens het laadscherm.
- `geluid.js` (`Geluid`): speelt de achtergrond door hetzelfde kanaal. `S` is alleen nog de tekst bij de knop Luister hier.
- `jagergeluid.js`: stemmen, ongewijzigd op `stapje` na. `kist` is de gedeelde gereedschapskist.

## Gebruik
`Klank.klaar(k)`: vondst, opdracht (standaard), bestelling, niveau, dier, ster. `Klank.binnen(n)`: opbergen. `Klank.stap(v)`: voetstap in een landing, elders een zachte knop. `Klank.loop(v)`: lopen in de basis. `Klank.hak(steen, los)`. `Klank.bodem(k)`: andere bodem midden in een landing (poeder, zand, ijs, sneeuw, metaal, glas, slik, korst, zout, mos). `Klank.motief()` en `Klank.signaal(n)`: a c d e g, n = 0 tot 12. `Klank.straling(x)` en `Klank.zoeker(x)` elk beeld aanroepen: ze klinken alleen als de trap verandert.
Plaats doorgeven: `Klank.wereld(p)`, `Klank.reus(b)`, `Klank.basis(1)`; met null of 0 weer uit.

## Testen
`klanktest.py [app] [uitmap] alles`, `geluidlooptest.py [app] [uitmap]`, `klankvoorbeeld.py [app] [oude app] [uit.wav]`.
Niemand heeft deze klanken beoordeeld op gehoor. Ze zijn gemeten.

## Opnames (1 januari 2027, versie 85)
- Thijmen vergeleek 23 klanken oud en nieuw op gehoor. 18 zijn nu echte opnames van Kenney (CC0): stap_sneeuw, metaal, glas, slik, korst, zout, mos en vloer, alle vier hak_*, bouw, zak, klik, landen, barst en dreun. Bewust uitgerekend gebleven: stap_poeder, stap_zand, stap_ijs, neer en start.
- `klank/opnames.mp3` is een bestand met alle uitvoeringen achter elkaar, `opname.js` (`Opname`) knipt ze eruit. Lukt laden niet binnen vier tellen, dan rekent `klank.js` de oude klank uit.
- Opnieuw maken of veranderen: recepten in `sterren-dev/opnames.py`. Alles onder 190 Hz gaat eruit, want dat haalt een telefoon niet.
- Alleen pakketten met CC0 in deze openbare repo. Sonniss (GDC-bundel) mag hier niet in: losse bestanden verspreiden is daar verboden.
- Nog te doen: opnames onder de stemmen van de jagers.
