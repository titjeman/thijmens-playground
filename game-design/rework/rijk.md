# Rijke werelden: zo gebruik je monster.js en rijk.js

Bestanden: `monster.js` (potjes, plank, onderzoek), `rijk.js` (gereedschap per wereld), `rijktitan.js` (kern), `rijkijs.js` (ijs), `rijkrots.js` (rots). Alles staat al in `index.html` en `sw.js`; vul alleen je eigen bestand.

## Klein voorbeeld
```js
Object.assign(Monster.STOF, {zeezout: {n: ['Zeezout', 'Sea salt'], kl: 0x9fe8ff}});
Object.assign(Monster.L, {ijs_blauw: {w: 'spuit', n: ['Blauw water', 'Blue water'], s: 'water', kl: 0x3aa8ff, z: 1, lv: 1, d: 20,
  geeft: {stof: 'zeezout', n: 2}, f: ['Een feit in één zin.', 'One fact in one sentence.']}});
Rijk.L.spuit = {
  begin(s, b, R) {
    R.strooi(new R.T.ConeGeometry(.3, 1, 5), R.mt(0xaaddff), [{x: 10, z: 20, s: 1.2, ry: 1, kl: 0x88ccff}], {vak: 40, ver: 140});
    const y = s.H(30, 40); R.bron('ijs_blauw', 30, y, 40, {hoe: 'schep', r: 8});
    R.plek({id: 'poel', x: 30, z: 40, r: 12, doe(s, q, nieuw) {}}); R.lok(30, y, 40, 0x3aa8ff);
  },
  tik(s, b, R, dt, n) { if (hypot(s.x - 5, s.z - 5) < 3) R.knop('raak', s => {}); }
};
```

## Monster
- `L[id] = {w, n, s: 'water|plant|gas|ijs|kristal|stof', kl, z: 1|2|3, lv, d, geeft, f, v}`. `f`: één feit of zin voor bij het onderzoek (mag weg). `v`: vorm van het plaatje, bij een plant 0 bloem, 1 varen, 2 paddenstoel, 3 bol; bij water 0 tot 3 (hoe vol).
- `geeft`: `{stof, n}`, `{sier}`, `{sleutel}`, `{gaaf}` (`Gaven.geef`), `{korting: 1}` (volgende uitvinding voor de helft).
- `STOF[id] = {n, kl}` en `MAAK[id] = {in: {stof: 2}, uit: {sier|gaaf|korting}}`: wat je op de tafel van stoffen maakt.
- `sier(id, {n, r, kl, bouw(V, a)})`: een nieuwe versiering, `V` is `vorm.js`, voorbeelden in `mooimodel.js`.
- `pak(s, id, x, y, z)`, `heeft(id)`, `weet(id)`, `sleutel(k)`, `teken(id, px, dicht)`. Eén keer per tocht hetzelfde monster.

## Rijk
- `Rijk.L[w]`: `begin(s, b, R)`, `tik(s, b, R, dt, n)`, `plekken` (lijst of functie), en als het moet `fys` (eigen beweging: iets teruggeven neemt het over), `cam` (true teruggeven neemt het over), `druk` (true = afgehandeld), `grond(H, M)` (eigen hoogte van het land, geeft een nieuwe H), `licht` (extra op `Blij.LICHT`), `wijs: true` (de pijl naar de hoofdactiviteit blijft; anders verdwijnt hij na drie stappen).
- `R.strooi(geo, mat, lijst, {vak, ver, sch, op})`: `lijst` met `{x, z, y, s, sy, ry, rx, rz, kl}`; zonder `y` staat het op de grond.
- `R.wieg(mat, kracht)`: wiegt in de wind. `R.klont()` en `R.gloei(f)`: losse vormen met kleur tot één geheel (zie `blijdier.js`).
- `R.los(mesh, {ver, r})`: los ding met afstandsgrens. `R.blok(x, z, r)`: hier loop je niet doorheen.
- `R.bron(id, x, y, z, {hoe, r, t, kan(s), ding, wat(s, q), kn, licht})`. `hoe`: `raak`, `schep` (laag erboven), `stil` (stilstaan), `tik` (knop, `kn` is `pluk|schep|kijk|raak|vang`), `zelf` (dan roep je `R.pluk(id)`). `ding` krimpt weg als je hem hebt.
- `R.plek({id, x, z, r, y, hoog, doe(s, q, nieuw)})`, `R.gezien(id)` (bewaart en zegt of het al bekend was), `R.isGezien(id)`.
- `R.licht(x, y, z, kleur, sterkte)` zachte lichtvlek (hooguit 96), `R.lichtNaar(i, x, y, z)`, `R.lok(x, y, z, kleur, {h})` lokt van ver.
- `R.reeks(id, [{x, y, z, r, kl}], {r, kl, op(i, p), klaar(s)})`: punten om allemaal aan te raken, elk een toon hoger.
- `R.water(x, y, z, hoek => straal, kleur, {diep, glans, gloed})`: een meer of poel met rimpels. `R.waterM()` alleen het materiaal.
- `R.knop(k, doe)`: elke tel opnieuw zeggen zolang de knop iets anders moet doen. Tekst is `BT.N['blk_' + k]`.
- `R.dicht(sleutel)`: is het geheim nog dicht. `R.zegt(x, y, z, kleur, n)`: vonken met een paar tonen.

## Dieren die hun eigen leven leiden: R.groep
```js
R.groep({dier: 'neusje', n: 3, x: 40, z: 10, r: 6, bezigheid: 'baden', kleuren: [0xffffff, 0xffc9dc], maat: 1,
  grond: (x, z) => hoogte, schuw: 4.5, ver: 95, stof: 0xbfe6ff, laat: 'ijs_veertje', kijktijd: 6});
```
- `dier`: `wapper` (vliegt), `glijbuik`, `stuiter`, `neusje`, `slakje`, `toeter`. Eigen dieren: voeg een vorm toe aan `VORM` in `blijdier.js`, plus `VOET` (hoogte van het midden) en zo nodig `LUCHT` (vliegt).
- `bezigheid`: `eten`, `slapen`, `graven`, `baden`, `spelen` (achter elkaar aan), `trekken` (geef `route: [[x, z], ...]`), `zorgen` (de eerste is de ouder, de rest jongen), `cirkelen` (vliegers, `hoog` is de hoogte). `tempo`: hoe snel een trekkend groepje gaat.
- Vanzelf geregeld: op 13 m kijken ze even op en gaan verder, binnen `schuw` meter lopen ze weg en komen ze terug, en hooguit één tegelijk komt kort kijken als je stil blijft staan. Voorbij `ver` meter tekent het niets.
- Stil kijken (binnen `r + 14` m, `kijktijd` tellen): `laat` legt een monster neer, `beloning(s, G)` doet iets eigens.
- Kost 3 opdrachten per groepje in beeld. Houd het bij 3 of 4 groepjes van 2 tot 5, en zet er niet meer dan 2 of 3 dieren in zicht van de landing.
- Haal je oude `b.K` weg uit het spel en uit het feest: geen stoet, geen kring, geen dansende menigte.

## Verstopte gebeurtenissen en spelletjes
```js
Rijk.L.spuit = {kansen: {geiserspel: {p: .5, na: 3, eerst: 1}, walvis: {p: .3}, grotlicht: {p: .3}, vallende_ster: {p: .3}},
  begin(s, b, R) {
    if (R.kans('geiserspel')) { const [x, z] = PLEKKEN[R.lot('geiserspel', PLEKKEN.length)];
      R.spel('geiserspel', {x, y: s.H(x, z), z, r: 4, kn: 'spring', kl: 0x7fe8ff, monster: 'ijs_ster', deun: [0, 2, 4, 2],
        max: niv => 4 + niv * 2, begin(S) {}, tik(S, dt, n) { /* S.stap(x, y, z, kleur) bij elk goed ding, S.mis() als het misgaat */ }, stop(S) {}, doel: S => [x, y, z]}); }
  }};
```
- Zodra `Rijk.L[w]` bestaat, begint de wereld in `b.fase === 'vrij'`: geen teller, geen gele pijl, gewoon lopen (of vliegen op Titan). `W.fys` en `W.druk` van de oude hoofdactiviteit werken pas als `b.fase === 'spel'`, en dat zet `R.spel` als het begint.
- `kansen` op de wereld beslist in een keer: per landing 1 of 2, na `na` landingen zonder zeker, `eerst: 1` komt de eerste keer op deze wereld altijd. Zelfde landing, zelfde uitkomst. `R.kans(id, p, {na})` werkt ook los, `R.kans(id)` leest de uitkomst. `R.lot(id, n)` kiest een vaste plek voor deze landing.
- `R.spel(id, o)`: wacht op zijn plek met een zacht deuntje (hoorbaar binnen 75 m) en vonkjes. Met `kn` begint het op de knop, zonder `kn` vanzelf binnen `r`. `S.niv` is 1, 2 of 3 en gaat omhoog als je het haalt (bewaard in `Smid.s.rk.nv`). `S.stap` telt en haalt vanzelf bij `max` (zet `vanzelf: false` om zelf `S.haal()` te roepen). `S.mis()`: het houdt op, en na vier tellen mag je opnieuw.
- `S.haal()` geeft de gave, het monster uit `monster`, wat je in `beloon(S)` doet, en het korte feest. `doel(S)` geeft de gele pijl een plek zolang het spel loopt (mag weg).
- Een oude hoofdactiviteit hergebruiken: roep in `begin(S)` je eigen klaarzetten aan (niet `W.opnieuw` als die de speler verplaatst) en laat `Blij.stap` tellen; bij de laatste stap roept die zelf `S.haal()`.

## Na de hoofdactiviteit
`b.rijk` is R van deze landing (`b.R` was al van Bennu). Het feest duurt ruim vier tellen, daarna is het weer `b.fase = 'vrij'`. Werelden zonder `Rijk.L[w]` werken nog zoals vroeger: het spel begint meteen en daarna staat linksboven een knop om het nog eens te doen.
Testen: `python3 sterren-dev/rijktest.py`.

## Een wereld bij rustige sterren: Rijk.sterwereld
```js
Rijk.sterwereld('diep', {n: ['Ondergronds', 'Underground'], doet: ['Afdalen in het donker', 'Climb down into the dark'], score: ['{n} m diep', '{n} m deep'],
  gave: 'plein', buit: {ijs: 4}, kl: [0x7fe0ff], start: [x, z, kijkrichting], sterren: [hip die altijd deze wereld heeft], W: {fys, druk, tik, cam, pose, vrij}});
Rijk.L.diep = {licht: (p, sc) => ({lo, hi, ga, gb, mk, mist, zk, bodem, geenhorizon: 1}), grond: (H, M) => (x, z) => hoogte, kansen, begin(s, b, R) {}, tik(...) {}, plekken: []};
```
- `b.w` is de naam van de wereld, dus monsters krijgen `w: 'diep'`. Een nieuwe wereld meldt zichzelf; `Rijk.sterVan(p)` verdeelt de sterren vast per ster (`hip`). Alfa Centauri is de jungle.
- `licht` mag een functie zijn: `(p, sc)`. Nieuw daarin: `bodem` (de grondsoort, zelfde velden als `WERELD_` in grond.js: `{a, b, sa, sb, n, kb, waar, st: [], kr, vul}`; `st: []` = geen losse rotsen) en `geenhorizon: 1`.
- `W` komt boven op een kale wereld waarin je gewoon loopt en springt. Naam op de onderzoekstafel: `n`.
- Oude `lied`-monsters blijven bestaan voor wie ze al heeft.
- De haak in blij.js is `window.STERWERELD(p)`; die telt elke wereld mee waarvan `Rijk.L[id]` en `BlijWereld.L[id]` bestaan, dus `diep` en `nacht` doen vanzelf mee, ook zonder `Rijk.sterwereld`.

### Elke jungle- en kloofster anders (rijkbos.js)
`zaai(p)` kiest uit `p.hip` (vast per ster): landingsplek (`PLEK`, 4x jungle; `kx`, 3x kloof), spiegeling (`SP`), weer (`WEER`: mist, middag, regen, schemer, nevel), planten (`MIX`: gemengd, varens, bamboe, lianen, reuzenblad), bladkleur, stand van de zon, rotskleur (`KROTS`) en het zaadje `ZD` in `hs()` waarmee elke boom ergens anders staat. Vaste punten staan op een kaart; `wp(x, z)` zet ze om naar de wereld, `lp` terug. Nieuwe vaste coördinaten dus altijd door `wp`/`mp` (jungle) of `Z_(z)` en `SP * k` (kloof). Testen: `STER=s:<hip> python3 sterren-dev/rotstest.py sterren jungle`. Een variant afdwingen: `window.__var = {plek: 3, weer: 3}`.

### Planten als gereedschap en een bos dat opleeft (gereedbos.js, rijkwakker.js)
- `Gereed.begin(s, b, R, o)` geeft een wereld de vier planten (veer, rank, gloei, lok), de knop, het mikken en het samenspel; zie de kop van `gereedbos.js`. Een andere wereld heeft nodig: `heb`/`kreeg` (opslag), `donker()`, eventueel `dak`, `straal` en `raakt`. Een ding dat op een plant reageert: `G.doel({id, x, y, z, r, wat, doe})`.
- `rijkwakker.js`: vier slapende plekken, avond, het grote dier, de bloei en de kroon. Opslag: `Smid.s.bos[hip]`. Voor proeven: `window.__uur = 700` (nacht), `window.__dag` (ander seizoen).
- Hout is vast: `hout(M, punten, straal)` meldt een schuine stam of wortel aan. Meten: `sterren-dev/houtmeet.js` (afstand tot de echte driehoeken). Een heel bezoek: `PAUZE=25 python3 sterren-dev/bostest.py sterren /tmp/uit`.
