# Begin: opening, signaal en volgend doel (versie 54)

## Bestanden
- `opening.js` + `opening.css`: "Het gat". Eigen scène en eigen canvas (`ocv`), na afloop opgeruimd. Schrijft zelf niets op; `Opening.klaar()` doet dat, alleen de eerste keer. `App.basis()` opent hem als `Opening.nodig()`. Tests die meteen de basis willen: `Opening.nodig=()=>false`.
- `signaal.js`: `LIED` (19 werelden, vaste volgorde), `toon(n, {v, pan, na, lang})` is de enige ingang voor geluid, `lied()`, `kaart3()` (de schijf), en de toon op een landing (`s.sg`).
- `signaalbasis.js`: knoop op het plein, schijf (dicht tot je tikt), 19 stenen, de momenten bij 3, 9 en 19, en `doel()` voor de balk `#bdoel`.
- `signaaltekst.js`: alle teksten, Nederlands en Engels.

## Opslag (Smid.s, allemaal optioneel)
`op1` 1 of 2 = opening gehad. `sg` = hoogste moment gezien. `sga` = aantal tonen dat de basis al liet horen. `sgh` = uitleg op een landing gezien. `les3` = bestel-les na Mars gestart. De vondsten zelf staan in het bestaande `rel`.

## Regels
- Na de opening staat `vl` op 1 en is de Maan-vondst binnen. Mars is dan vlucht 2.
- `op1` en `vl` t/m 2: kaal scherm (`#veld.kaal`, `m-tas`, `m-temp`, `m-accu`). T/m 3: geen landingskaart en geen steenkaart, drie werelden op het plan. Robotnaam en hemelnieuws vanaf 3.
- `Tocht.bereikt` / `wek`: de aanloop van de jager begint 3 tellen nadat je je doel haalt. Tijdens `ontdek` wacht hij anders tot 60 tellen.
- `s.huis`: 26 tellen na het pakken van de toon zie je alleen de lander.
