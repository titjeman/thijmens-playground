# Tocht: notities voor de volgende bouwer (rework, 22 december 2026)

## Nieuwe bestanden
- `sterren/tocht.js`: `Tocht` (soort tocht, opdracht, bijzondere plek, uitleg op het moment zelf) en `Aankomst` (kaart na de landing: drie getallen, één doel).
- `sterren/foto.js`: `Foto`, de fotostand. De lus in veld.js roept alleen `Foto.beeld` aan, dus de wereld staat stil.
- `sterren/tochttekst.js`: alle teksten, Nederlands en Engels.

## Hoe een tocht werkt
- `Tocht.kies(soort)` zet de keuze van het planscherm klaar, `Tocht.voor(s, p, opt)` pakt hem op in `Veld.bouw`. Zonder keuze: `expeditie`, zoals het altijd was. `s.tocht` is `eerste`, `verzamel`, `ontdek` of `expeditie`.
- `s.toeval()` is de bron met vast begingetal (`s.zaad`, uit wereld en vluchtnummer; `opt.zaad` overschrijft hem). Oude onderdelen gebruiken nog `Math.random`.
- Alleen `expeditie` heeft kern, klussen en grot. Bij de rest staat `e.fase` op 9.
- `s.site` is de bijzondere plek. Hij ligt altijd schuin voor je na de landing. Werelden zonder echte plek krijgen een stenen boog of een stapel rotsen (`boog`, 1 InstancedMesh).
- Opdrachten (`ontdek`): foto, meten, halen, redden, zetten. Ze wisselen per vlucht op volgorde (`Tocht.opdracht`), zodat plan en landing hetzelfde zeggen.
- Zware dingen lopen via `e.accu` met `doos: 1, tc: 1`, dus neerleggen en gegrepen worden werken vanzelf.
- Opslag, allemaal optioneel: `Smid.s.plk` (plek bekeken), `Smid.s.uitl` (uitleg gezien), `Smid.s.tcht` (hoe vaak elke opdracht). `sterren.instel.links` voor linkshandig.

## De jacht in vier stappen (`jagers.js`)
`e.fz`: 0 rust, 1 er klopt iets niet (geluid valt weg, licht hapert, sporen verschijnen vanzelf, schaduw of golvende grond), 2 je ziet hem even (`zichtplek` kiest een plek in beeld, liefst naast een rots), 3 hij komt. Voor fase 3 merkt hij niets, is hij onzichtbaar en kan hij je niet pakken. Iets uit zijn nest pakken of een grot in gaan slaat de opbouw over (`vrijlaten`), de aankondiging (`WACHT`, 8 tellen) blijft dan staan.
`drift`: na de aankondiging gaat hij langzaam harder. Alleen wegrennen is dus niet genoeg. `Klank.kwijt` hoor je als hij je kwijt is.
Moeilijker of makkelijker: `drift`, `EERST` (wanneer het begint) en `moe` in `vrijlaten`. `WACHT` niet onder 8.

## Omgeving
`TRAAG` in `overleven.js`: kou en hitte werken langzamer op je lichaam (Venus en Pluto niet). Dun ijs koelt de eerste keer nooit tot in het gevaar.

## Tests
- `tochtspeel.py [app] [uitmap] [375x667]`: alles met echte tikken, en een controle op overlap, kleine knoppen en kleine letters.
- `jachttest.py [app] [json]`: per jager, wat gebeurt er als je het fout of goed doet.
- `nieuweling.py`: nu ook `n=10`, `soort=` en `json=`. Cijfers staan in `tocht.json`.
