# Herstel na de klantronde: notities voor de volgende bouwer (23 december 2026)

Per bevinding staat achteraan in `klant.md` wat er gebeurde. Hier alleen wat je moet weten om verder te bouwen.

- **`tik.js`** laadt vóór alles. Hij let op `hidden` (alles) en op de klasse `open` (`.vel`, `#menu`), en op nieuw neergezette knoppen. Maak je een scherm dat op een andere manier verschijnt (bijvoorbeeld met `display` of een klasse), dan ziet hij het niet: gebruik `hidden`. Luistert jouw vlak zelf op `pointerup` of `pointerdown`, vraag dan `Tik.mag()`. Knoppen zonder id en zonder data-attribuut gelden na elke wijziging als nieuw.
- **Een landing verlaten** gaat alleen via `Veld.einde(goed, op)`. `Veld.dicht()` roept die zelf aan. Kaarten met één knop sluiten met terug, vragen gaan dicht zonder antwoord. Moet er gekozen worden, geef dan `Object.assign([...knoppen], {dwing: 1})` mee aan `Veld.kaart`.
- **Vlucht terug**: `Smid.start` bewaart de hele stand onder `sterren.smid.vlucht`, `Smid.thuis` ruimt hem op. Staat hij er nog bij het opstarten, dan wordt hij teruggezet en komt er één bericht (`vtr`). Alles wat je tijdens een landing in `Smid.s` schrijft, verdwijnt dus als de app wegvalt.
- **Ervaring voor een tocht**: alleen via `Niveau.tocht({z, goed, op, opdracht, nieuw, leeg})`, aangeroepen in `Smid.thuis`. `Smid.vond` geeft zelf niets meer. De oude trap staat als `STAP0` in `niveau.js` voor het omzetten (`ervt: 2`).
- **Zeldzaam**: `gun()` in `veld.js` bewaakt het maximum. Iets wat altijd zeldzaam mag zijn, geef je `vast: 1`.
- **Oprapen** staat in `neem_()` in `veld.js`: `hakken(q)` zegt hoeveel tikken iets kost (`q.hak` zet je zelf), `q.glim` wordt altijd in het voorbijgaan opgeraapt.
- **Teksten** staan in `hersteltekst.js`, dat na de andere tabellen laadt.
- Bot: `bot30.js` haalt nu ook één dagdoel per sessie op, telt opdrachten mee en vindt hooguit één episch stuk per tocht.
