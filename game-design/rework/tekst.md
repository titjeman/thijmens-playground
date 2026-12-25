# Minder tekst, meer beeld (25 december 2026)
- `prent.js` + `prent.css`: tegels in de panelen van de basis; vervangt `BasisPaneel.tekst.*`. `DOET` zegt in beeldtaal wat iets doet: `ic:kist`, `!geluid` (streep erdoor), `sneeuw`, `+25%`. Nieuwe uitvinding: regel in `DOET`, tekst `pr_ut_<id>` (hooguit vier woorden) en plaatje `ic/u_<id>.webp`.
- `korttekst.js`: laadt na `hersteltekst.js` en wint dus. `MELD` = meldingen tijdens een landing: [plaatje, nl, en], hooguit drie woorden. `App_tekst` in veld.js begrenst op 3 tellen en zoekt het plaatje op.
- `infotekst.js`: zon, planeten en manen in gewone taal, NL en EN; tijdlijn (`reis`) en getekende weetjes (`weet`). `Info.van(k)` ligt over `WERELD` heen.
- Plaatjes maken: `sterren-dev/iconen/maak5.py <uit> [namen]` met `modellen5.mjs`.
- Bewaken: `woordentest.py` met `woordmax.json` (maximum per scherm), `prenttest.py` (knoppen, werelden, Engels, oude save).
