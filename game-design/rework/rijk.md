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

## Na de hoofdactiviteit
`b.rijk` is R van deze landing (`b.R` was al van Bennu). Het feest duurt ruim vier tellen, daarna is `b.klaar = 1` en ben je gewoon buiten. Heeft je wereld (`BlijWereld.L[w]`) een functie `na(s, b)`, dan blijft `b.fase === 'spel'` en regel jij zelf wat er doorgaat. Zonder `na` wordt het `b.fase = 'vrij'`: gewoon lopen en springen, met linksboven een knop om de hoofdactiviteit nog eens te doen (`opnieuw`).
Testen: `python3 sterren-dev/rijktest.py`.
