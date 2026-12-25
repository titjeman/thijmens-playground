# Schrik: grepen, jacht, verloop, dood en dekking (25 december 2026)
- `grepen.js` (`Grepen`): twaalf manieren waarop het misgaat. `WIE` zegt welke jager welke heeft. Een manier is `{begin, tik}`; `tik` geeft 'los' of 'dood'. Nooit langer dan 14 tellen. `MAAK`/`ding` bouwt voorwerpen vooraf, `klaarzet` en `warm` draaien tijdens het laadscherm (veld.js).
- `jagerjacht.js` (`Jacht`): spelregel per jager, `goed()` = doe je nu wat bij hem werkt. Gooien vanuit de rugzak lokt roedel, snuffel, trilloper, nevelrog en klemspin.
- `jagerverloop.js` (`Verloop`): aanloop, direct, lang, schijn, slaap, buit, terug. Kansen in `KANS`, vorige in `Smid.s.vrl`. Let op: `e.vl` is al van `sluip()`, het verloop heet `e.vloop`.
- `jagers.js`: `nabij` (dichtbij = gevolg), `snijdt` (afsnijden, 4 en 5 sterren), `WACHT` = [4, 2.4] tellen tussen jacht en greep.
- `ontwaak.js`: dood is altijd de basis. De eerste dodelijke greep per landing ruk je je los waar je staat (`kansen` in expeditie.js); in de zwaarste stand niet.
- `dekking.js`: stralen, zand, schaduwplek en vizierrand. `Expeditie.dekking` is de regel (rots van 1,2 m of groter, schaduwkant).
## Waarom de greep haperde
1. Elke klank maakte een eigen galm (40 ms) en elke stem werd live opgebouwd (100 ms). Nu één galm en stemmen vooraf (`Roep.bak`).
2. Lampen in een onzichtbare jager of in je eigen pak veranderden het aantal lampen: dan rekent de telefoon alle oppervlakken opnieuw uit. Zet daarom nooit een groep met een lamp erin op `visible = false`. Jagers: `lampLos`. Je eigen pak: `zicht` (lagen).
## Tests
`greeptest.py [app] [map] regels|dood|beeld|snel [namen]`, `jachtmeting.py`, `dekkingbeeld.py`, `jachttest.py [app] [json] [werelden]`, `red.js` (de goede handeling voor testspelers).
