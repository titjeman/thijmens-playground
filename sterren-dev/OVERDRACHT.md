# Sterrensmid: overdracht (lees dit eerst)

**Branch:** `sterrensmid`. De live app staat op `main`, map `sterren/` (GitHub Pages). Pas naar `main` als alles getest is.
**Opdracht van Thijmen (19 dec 2026):** bouw concept 1 t/m 5 in de Sterrenscanner, zeer speels, maar feiten blijven kloppen. Hij wil verder kunnen waar het gebleven is.

## Ontwerp
Reizen → buit pakken → smeden → schip beter → verder/heter. Maanbasis is thuis.
- `sterren/smid.js` (`Smid`): voorraad, buit per plek, mijnen met hitte, verbeteringen, gebouwen, sonde, supernova-alarm. Opslag: localStorage `sterren.smid`.
- `sterren/basis.js` (`Basis`): 3D-maanbasis (three.js) met tabs Bouwen, Schip, Sonde.
- Buit: planetoïde/rotsplaneet = ijzer, ijsmaan = water, rode reus = koolstof, blauwe reus = zuurstof en silicium, supernovarest = titanium, botsende neutronensterren = goud, zelf gevonden met camera = sterrenlicht.
- Hitte: vasthouden = laden, hitte loopt op, uitbarsting met waarschuwing. 100% = alleen de buit van deze ster kwijt.
- Ster staat vanavond boven de horizon = dubbele buit. 3 ladingen per avond (motor geeft meer). Niets te koop, geen straf voor een gemiste avond.
- Bewust niet: quiz, deelkaart, wachttijd afkopen, vee/planten op verzonnen planeten.

## Werkwijze
- Testscripts in `sterren-dev/` (paden wijzen naar /home/claude/app; zet daar een kopie van `sterren/` neer). `r10.py` = hele avond, `r12.py` = nieuwigheid, `alles.py` = alle objecten.
- Na elke wijziging: cache-naam in `sw.js` ophogen en `?v=` in `index.html`.
- Artifact: slug 23feadb1-df83-4e67-8049-cddd8200b7bc (laatste versie 1797675547-dd34).

## Voortgang
- [x] 1 smid.js: regels en opslag
- [x] 2 buit pakken in de reis (nog niet getest; basis.js moet nog gemaakt worden, zonder dat bestand start de app niet)
- [x] 3 maanbasis (basis.js, nog niet getest)
- [x] 4 koppeling met menu, Vanavond en camera
- [x] 5 (economie gemeten: alles af na ~40 avonden; daarna main en artifact) testen (economie 30 avonden, schermen), feiten, live zetten, artifact
