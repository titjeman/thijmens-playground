# Sterrensmid: de visie

Status: **ontworpen** (dit is een richting, geen beschrijving van wat er al is). Wat er al is, staat per onderdeel in de andere documenten.

## 1. Waar het spel over gaat
Je bent een eenling in een ruimtepak, met één basis op de maan. Vanaf daar vlieg je naar echte werelden: Mars, Europa, Io, planetoïden, sterren met planeten.
Elke wereld is gevaarlijk op zijn eigen manier, door de kou, de straling, de grond of wat er rondloopt.
Je komt terug met grondstoffen, monsters en wat je hebt gezien. Daarmee bouw je de basis uit, verbeter je je pak en je schip, en kom je verder.
Op de achtergrond zit een vraag: wat is dat signaal dat je scanner steeds vaker oppikt?

**Gevoel dat we zoeken:** de spanning van Subnautica (de omgeving is groot, mooi en onbekend), de rust van een eigen basis, en het plezier van iets snappen wat je eerst niet snapte.

## 2. De kernlus
```
 Basis (veilig)                   Expeditie (gevaarlijk)                 Terug
 ─────────────                    ──────────────────────                 ─────
 kiezen waarheen ──► inpakken ──► landen ─► verkennen ─► doel van ─► wegkomen ─► verwerken, onderzoeken,
 (plan, atlas)      (pak, voorraad)         (gevaren,    deze tocht   (lander)    bouwen, verbeteren
        ▲                                    wezens)                                    │
        └──────────── nieuwe locaties, nieuwe uitrusting, nieuwe aanwijzingen ◄─────────┘
```
Elke ronde moet iets opleveren wat de volgende ronde anders maakt: een nieuwe plek op de atlas, een tegenzet tegen een wezen, een pakonderdeel dat een wereld bereikbaar maakt, of een stukje van het signaal.

## 3. Eén thuisbasis
- Er is één basis (nu op de maan). Andere werelden zijn bestemmingen, geen tweede basis om te onderhouden.
- De basis laat zien hoe ver je bent: nieuwe gebouwen, een groter lab, een schip dat zichtbaar groeit.
- Taken van de basis: opslag, verwerken (smelterij, kas), onderzoek (lab, xenobiologie), uitrusting (pakwerkbank, schipwerf), handel.
- **De basis blijft veilig.** Daar lopen geen jagers. (Besluit B12 in DECISIONS.md.)
- Tijdelijke voorzieningen op een expeditie mogen, als ze iets toevoegen: de bestaande post met accu's, een veldkist, een lamp of een lokmiddel.
- Open idee: vanuit de luchtsluis te voet de maan op, zonder lander. Dan is de maan je achtertuin (ROADMAP, fase 3).

## 4. De systemen en hoe ze samenhangen
```
              ┌──────────── Signaal (LONG_TERM) ───────────┐
              │   aanwijzingen sturen waar je heen gaat    │
              ▼                                            │
   Sterrenatlas ──► Expeditie (type, wereld) ──► vondsten ─┤
        ▲                │         │                       │
        │                ▼         ▼                       │
        │            Wezens     Gevaren                    │
        │       (gedrag, tegenzet) (overleven)             │
        │                │         │                       │
        │                ▼         ▼                       │
        │       Xenobiologie    Grondstoffen ──► Basis ──► Pak en schip
        │      (veldboek, lab)   (MATERIALS)    (bouwen)   (bereik, mogelijkheden)
        │                │                                    │
        └────────────────┴──── nieuwe locaties en tegenzetten ┘
```
Regels die dit bij elkaar houden:
1. **Wezens leveren kennis, geen buit.** Wat je over een wezen leert, maakt een tegenzet mogelijk (een lokmiddel, een val, een pakaanpassing). Zo telt ontwijken mee.
2. **Grondstoffen maken uitrusting, uitrusting maakt plekken bereikbaar.** Een pakonderdeel dient om een wereld te overleven, niet om +5% te geven.
3. **Expedities hebben een type.** Het type bepaalt wat je doet, de wereld bepaalt hoe moeilijk het is.
4. **Het signaal gebruikt wat er al is.** Antenne, telescoop en de echte sterrenhemel van de Sterrenscanner zijn de ingang. Er komt geen verteller.

## 5. Wat we niet doen
- Geen wapens om wezens dood te maken. Afleiden, verjagen en vangen mag wel.
- Geen tientallen missies die alleen in naam verschillen.
- Geen grondstoffen die hetzelfde doen als een andere.
- Geen netwerk van basissen.
- Geen betalen, geen wachten om door te mogen, geen werelden op slot.
- Geen quiz en geen tekst die vertelt hoe een wezen werkt.

## 6. Waar het spel nu zwak is (eerlijke analyse, 20 dec 2026)
**Sterk**
- De werelden zijn mooi en echt: zwaartekracht, springhoogte, licht, gesteenten.
- Overleven hangt goed in elkaar (kou → energie → warmte → conditie).
- De jagers hebben al een eigen zintuig en loopwijze. Het fundament van "elk wezen is anders" ligt er.

**Gedeeltelijk**
- De jagers verschillen in zintuig, maar de speler kan maar één ding doen: ontwijken. Afleiden, verjagen, vangen en onderzoeken bestaan niet. Stenen gooien is in ronde 14 verwijderd omdat het onduidelijk was.
- Vreedzame wezens zijn er bijna niet (twee of drie). Elke wereld voelt dus als "één jager plus omgeving".
- De basis werkt, maar trekt je niet terug met iets nieuws om te onderzoeken. Het lab is een lijst.

**Zwak**
- **Elke landing is dezelfde lus**: kern peilen, boren, wegkomen, met klussen eromheen. Ook na ronde 20 zijn de klussen vooral "loop naar een baken en druk op de knop".
- **Er zijn 45 mineraalnamen voor 12 grondstoffen**, en zout, stikstof en zwavel worden haast nergens gebruikt. Zeldzaamheid en echte kans lopen uiteen (MATERIALS.md §4).
- **Er is geen langetermijndoel** behalve het pak verbeteren en een einde in `doelen.js`. Na een paar uur is er geen reden om verder te gaan.
- **Er is nog vrijwel niets gespeeld.** Alles is met bots getest. We weten niet of het leuk is.

## 7. Spanning met eerdere besluiten
Deze visie wijkt op twee punten af van besluiten van 19 en 20 december. Thijmen kiest; zie DECISIONS.md, open vragen V1 en V3.
- **Signaal en verhaallijn.** Eerder: "geen verhaallijn en geen signalen om naartoe te lopen". Nu: een mysterieus signaal als langetermijndoel. Voorstel: een mysterie zonder verteller, dat je alleen via scanner, atlas en plekken ontdekt.
- **Info over wezens.** Eerder: "het spel vertelt niets over jagers". Nu: xenobiologie. Voorstel: het spel vertelt nog steeds niets vooraf. Wat jij zelf waarneemt, komt in je veldboek, en het lab bevestigt het pas als je een monster terugbrengt.
