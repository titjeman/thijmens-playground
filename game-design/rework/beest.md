# Beest en gasreuzen, technische notities (25 december 2026)
- `steltloper.js`: familie van drie, huid per beeld om de botten gelegd (één tekening), pad via `pad(s)` ruim binnen de rand. `Schaal.stelt` wordt niet meer gebruikt.
- `botsen.js`: vormen als staande pilaren, elke tel verzameld; `duw`, `cam`, `omheen`, `bijDier`. Nieuw dier: maat in `KLEIN`; jagers meten zichzelf.
- `gezichten.js` hangt koppen aan jagers voordat `jagermodel.js` samenvoegt; `jagerlijven.js` heeft de eigen lijven van roedel en haakspringer.
- Gasreuzen: `reuslagen.js` is de enige tabel (lagen, elementen, rompgrens, mist, handeling). `reusdaad.js` = handelingen, `reusbots.js` = botsing. Vorm van het reuzendier staat dubbel (reusmodel.js en reusbots.js): altijd samen aanpassen.
- Tests: `beesttest.py`, `gasbotstest.js`, `reusdaadtest.js`, `reusbot.js`, `reustest.py`.
- `scherm.js`: `Scherm.vz()` geeft de veilige rand in gedraaide stand. `hoog()` rekent alleen op het beginscherm van een iPhone met het echte scherm.
