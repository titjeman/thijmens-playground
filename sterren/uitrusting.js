// Uitrusting: wat je meeneemt op expeditie, welk pak je aantrekt, en wat je met kennis uit het veld kunt ontwikkelen.
// Opslag in Smid.s: vk (gekozen voorraad per soort), pakset (aan), sets (gemaakt), kn (kennis), ut (ontwikkeld), heel (hoe heel je pak is), graf (je rugzak op de plek waar je doodging)
const Uitrusting = (() => {
const {min, max, floor, round, random, hypot, sin, cos, PI} = Math, t_ = BT.t, ob = k => Smid.s[k] && typeof Smid.s[k] === 'object' ? Smid.s[k] : (Smid.s[k] = {});
// ---- voorraad: elk stuk neemt een vak in. Je betaalt bij vertrek, en wat je niet gebruikt komt terug
// Elke soort maak je eerst één keer in de werkplaats (m: wat dat kost, d: hoe lang). Daarna is een exemplaar goedkoop (k). Smid.s.mv: wat je al kunt maken.
// De volgorde volgt je reis: lucht van de maan, dan koelte voor Mercurius en Venus, warmte voor de ijsmanen, tegen straling voor Io, en wat Io en Pluto zelf geven
const VOORRAAD = {
  fles:   {k: {zuurstof: 1}, m: {zuurstof: 12, ijzer: 10}, d: 600, ic: 'M9 8h6v11a2 2 0 01-2 2h-2a2 2 0 01-2-2zM10 8V5h4v3M8 4h8', c: '#8fd3ff'},
  kit:    {k: {ijzer: 2}, m: {ijzer: 16, silicium: 10}, d: 1800, ic: 'M14 7l3-3 3 3-3 3M17 7L7 17M4 20l3-3 2 2-3 3z', c: '#ffb35a'},
  cel:    {k: {silicium: 2}, m: {silicium: 26, zwavel: 6}, d: 14400, ic: 'M6 7h12v13H6zM9 7V4h6v3M12.500 10l-2.500 4h4l-2.500 4', c: '#ffe08a'},
  warmte: {k: {ijzer: 2}, m: {koolstof: 22, zuurstof: 10}, d: 7200, ic: 'M12 3c1 4 5 5 5 11a5 5 0 01-10 0c0-4 3-5 5-11z', c: '#ff8a5a'},
  koelte: {k: {ijs: 2}, m: {ijs: 18, titaan: 8}, d: 3600, ic: 'M12 3v18M5 7l14 10M19 7L5 17', c: '#a8e4ff'},
  pil:    {k: {koolstof: 2}, m: {koolstof: 20, silicium: 14}, d: 10800, ic: 'M7 17a4.200 4.200 0 01-.5-6l5-5a4.200 4.200 0 016 6l-5 5a4.200 4.200 0 01-5.500 0zM9 9l6 6', c: '#c8f08a'},
  kist:   {k: {ijzer: 2, koolstof: 1}, m: {titaan: 20, vluchtig: 8}, d: 28800, ic: 'M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9', c: '#e0c8ff'}};
const teken = k => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" style="color:${VOORRAAD[k].c}"><path d="${VOORRAAD[k].ic}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ORDE = ['fles', 'kit', 'koelte', 'warmte', 'pil', 'cel', 'kist'], vrij = k => !!Smid.s.mv?.[k], volgende = () => ORDE.find(k => !vrij(k)) || null, speelVrij = k => { ob('mv')[k] = 1; };
const vakken = () => 3 + floor(Smid.lvl('ruim') / 2) + (heeft('drone') ? 1 : 0) + (Bezig.heeft('schaduw') ? 1 : 0), keus = () => { const v = ob('vk'), c = {}, u = {}; let n = 0; for (const k in VOORRAAD) if (vrij(k)) for (let i = 0; i < (+v[k] || 0) && n < vakken(); i++) { const K = VOORRAAD[k].k; if (Object.keys(K).some(s => Smid.heb(s) < (c[s] || 0) + K[s])) break; for (const s in K) c[s] = (c[s] || 0) + K[s]; u[k] = (u[k] || 0) + 1; n++; } return u; }; // alleen wat je nu kunt betalen
const vol = () => Object.values(keus()).reduce((a, b) => a + b, 0), kosten = (v = keus()) => { const u = {}; for (const k in v) for (const s in VOORRAAD[k].k) u[s] = (u[s] || 0) + VOORRAAD[k].k[s] * v[k]; return u; };
// kan dit stuk erbij? Het water dat je als brandstof nodig hebt, telt mee
const kanErbij = (k, p) => { if (!vrij(k)) return 'slot'; if (vol() >= vakken()) return 'vol'; const c = kosten(); for (const s in VOORRAAD[k].k) if (Smid.heb(s) < (c[s] || 0) + VOORRAAD[k].k[s] + (s === 'ijs' && p ? Smid.water(p) : 0)) return 'duur'; return ''; };
const erbij = (k, p) => { if (kanErbij(k, p)) return false; ob('vk')[k] = (keus()[k] || 0) + 1; Smid.bewaar(); return true; }, eraf = k => { const v = keus(); if (!v[k]) return false; ob('vk')[k] = v[k] - 1; Smid.bewaar(); return true; };
let reis = null;
// bij vertrek: haal van de voorraad af wat je nog kunt betalen
function pakIn(p) { const v = keus(), u = {}; for (const k in v) for (let i = 0; i < v[k]; i++) { const c = VOORRAAD[k].k; if (!Smid.kan(c) || c.ijs && Smid.heb('ijs') - c.ijs < Smid.water(p)) break; for (const s in c) Smid.geef(s, -c[s]); u[k] = (u[k] || 0) + 1; } reis = {...u}; Smid.bewaar(); return u; }
// wat je bij je hebt
const mee = () => { const v = {kit: 0, fles: 0, cel: 0, warmte: 0, koelte: 0, pil: 0, kist: 0}; for (const k in reis || {}) v[k] += reis[k]; reis = null; return v; };
const terug = v => { for (const k in v) { for (let i = 0; i < v[k]; i++) for (const s in VOORRAAD[k].k) Smid.geef(s, VOORRAAD[k].k[s]); } };

// ---- paksets: één tegelijk, elk met een nadeel
const SETS = {vorst: {k: {koolstof: 12, plaat: 4}, c: '#a8dcff'}, hitte: {k: {silicium: 10, glas: 4}, c: '#ffa05a'}, lood: {k: {ijzer: 20, plaat: 6}, c: '#c8d0a0'}, licht: {k: {titaan: 6, koolstof: 8}, c: '#8fe8d0'}};
const set = () => ob('sets')[Smid.s.pakset] ? Smid.s.pakset : '', heeftSet = k => !!ob('sets')[k];
function maakSet(k) { if (heeftSet(k) || !Productie.kan(SETS[k].k)) return false; Productie.betaal(SETS[k].k); ob('sets')[k] = 1; Smid.s.pakset = k; Smid.bewaar(); Smid.telt('smeed'); return true; }
const draag = k => { Smid.s.pakset = heeftSet(k) && Smid.s.pakset !== k ? k : ''; Smid.bewaar(); };

// ---- kennis: verdiend door te ontdekken, uitgegeven aan nieuwe mogelijkheden
const ONTWIKKEL = {seismo: {n: 6, k: {silicium: 6}}, weer: {n: 10, k: {silicium: 6, ijzer: 8}}, drone: {n: 18, k: {titaan: 5, plaat: 4}}, cabine: {n: 24, k: {plaat: 10, glas: 6}, eis: 'garage'}, autofix: {n: 32, k: {titaan: 8, goud: 2}}, kijker: {n: 14, k: {glas: 4, koolstof: 8}}};
const heeft = k => !!Smid.s.ut?.[k], kennis = () => +Smid.s.kn || 0, geefKennis = n => { if (n > 0) { Smid.s.kn = kennis() + n; Smid.bewaar(); } };
const kostO = k => Math.ceil(ONTWIKKEL[k].n * (window.Monster ? Monster.korting() : 1)); // een monster kan de volgende goedkoper maken
const kanO = k => !heeft(k) && kennis() >= kostO(k) && Productie.kan(ONTWIKKEL[k].k) && (!ONTWIKKEL[k].eis || Smid.geb(ONTWIKKEL[k].eis)), open = () => Object.keys(ONTWIKKEL).some(kanO);
function ontwikkel(k) { if (!kanO(k)) return false; Smid.s.kn = kennis() - kostO(k); window.Monster?.kortingOp(); Productie.betaal(ONTWIKKEL[k].k); ob('ut')[k] = 1; Smid.bewaar(); return true; }
const WAARDE = [1, 2, 4, 7, 12];
// hoeveel kennis deze landing opleverde: nieuwe soorten, bijzondere stukken, plekken en kernen
function oogst(s, tas) { let n = s.ov?.kennis || 0; for (const id of Object.keys(Smid.s.min || {})) if (!s.ken0.has(id)) n += WAARDE[Mineralen.raar(id)]; for (const id in tas) if (s.ken0.has(id) && Mineralen.raar(id) > 1) n += Mineralen.raar(id) - 1; const e = s.ex; if (e) n += 3 * (e.fase === 5 ? e.Z.kr.length : e.nr || 0); return n * (Doelen.zwaar() ? 2 : 1); }

// ---- je pak slijt, ook tussen expedities. Onder de 60% plakt de basis het zelf op
const heel = () => max(.6, min(1, Smid.s.heel ?? 1)), zetHeel = x => { Smid.s.heel = round(x * 100) / 100; Smid.bewaar(); }, herstelK = () => ({ijzer: max(1, Math.ceil((1 - heel()) * 12))});
function herstel() { if (heel() >= 1 || !Smid.kan(herstelK())) return false; const k = herstelK(); for (const s in k) Smid.geef(s, -k[s]); zetHeel(1); return true; }

// ---- doodgegaan: je rugzak ligt er nog, tot je daar nog een keer doodgaat
const sleutel = p => p.wereld || p.bron || (p.hip ? 'h' + p.hip : p.id || p.naam);
function laatLiggen(s, tas, op) { const g = ob('graf'), k = sleutel(s.p), l = Object.entries(tas).filter(e => e[1] > 0); if (!l.length) { if (!op && g[k]) { delete g[k]; Smid.bewaar(); } return; } const q = s.tun || s, t = Object.fromEntries(l); if (op) for (const i in g[k]?.tas || {}) t[i] = (t[i] || 0) + g[k].tas[i]; const o = s.vast?.off || [0, 0]; g[k] = {x: round(q.x + o[0]), z: round(q.z + o[1]), w: 1, tas: t, n: s.p.naam}; Smid.bewaar(); }
const grafVan = p => Smid.s.graf?.[sleutel(p)];
function graf(s, T) { const q = grafVan(s.p); if (!q?.tas) return; const g = new T.Group(), m = (c, o = {}) => new T.MeshStandardMaterial({color: c, roughness: .6, ...o}), b = new T.Mesh(new T.BoxGeometry(.62, .78, .36), m(0xd8d4c8)), o = new T.Mesh(new T.BoxGeometry(.5, .2, .42), m(0xe9582c)), l = new T.Mesh(new T.SphereGeometry(.07, 12, 8), new T.MeshBasicMaterial({color: 0xff9a5a})); b.position.y = .3; b.rotation.set(.5, .4, .2); o.position.set(0, .45, .1); o.rotation.copy(b.rotation); l.position.set(0, .95, 0); for (const x of [b, o]) x.castShadow = true; g.add(b, o, l); let {x, z} = q; if (q.w && s.vast) { x -= s.vast.off[0]; z -= s.vast.off[1]; } const r = hypot(x, z) || 1, R = min(s.rand - 8, max(16, r)); x *= R / r; z *= R / r; for (const a of s.blok) { const d = hypot(a[0] - x, a[1] - z); if (a[2] > .8 && d < a[2] + 1) { x = a[0] + (x - a[0]) / (d || 1) * (a[2] + 1.4); z = a[1] + (z - a[1]) / (d || 1) * (a[2] + 1.4); } } g.position.set(x, s.H(x, z), z); s.S.add(g); const d = {s: 'exp', ov: 1, id: 'graf', x, z, g, ver: 1.6, zicht: true}; s.dk.push(d); s.grafq = d; }
// ---- veldkist: wat erin ligt, haalt je lander bij vertrek op. Ook als jij het niet haalt
function zetKist(s, T) { const g = new T.Group(), w = new T.MeshStandardMaterial({color: 0xe6e3dc, roughness: .5}), o = new T.MeshStandardMaterial({color: 0x8a6ad0, roughness: .5}), b = new T.Mesh(new T.BoxGeometry(1.1, .6, .75), w), d = new T.Mesh(new T.BoxGeometry(1.14, .1, .79), o), p = new T.Mesh(new T.CylinderGeometry(.02, .03, 1.7, 8), w), l = new T.Mesh(new T.SphereGeometry(.08, 12, 8), new T.MeshBasicMaterial({color: 0xc9a6ff})); b.position.y = .32; d.position.y = .66; p.position.set(.45, 1.3, -.25); l.position.set(.45, 2.2, -.25); b.castShadow = true; g.add(b, d, p, l); const x = s.x + sin(s.draai) * 1.8, z = s.z + cos(s.draai) * 1.8; g.position.set(x, s.H(x, z), z); g.rotation.y = s.draai; s.S.add(g); s.dk.push({s: 'exp', ov: 1, id: 'kist', x, z, g, ver: 1.7, zicht: true, vrij: 25}); Klank.bouw(); s.meldw(t_('kistStaat'), 4200); }
// ---- het ruim: wat erin ligt is veilig, maar er past niet meer in dan in één volle rugzak. s.veilig: wat meegaat, s.over: wat ernaast ligt
const kgVan = tas => round(Object.entries(tas || {}).reduce((a, [i, n]) => a + n * Mineralen.kg(i), 0) * 10) / 10;
// wat een stuk waard is per kilo: zeldzaam gaat voor, en wat je nu ergens voor nodig hebt
const waard = i => (1 + Mineralen.raar(i) * 1.5 + (Mineralen.L[i].s && Rugzak.nodig(Mineralen.L[i].s).length ? 1 : 0)) / Mineralen.kg(i);
function zetVeilig(s, v) { const oud = Mineralen.naarStof(s.veilig || {}), nw = Mineralen.naarStof(v); for (const k in {...oud, ...nw}) { s.ruim[k] = (s.ruim[k] || 0) - (oud[k] || 0) + (nw[k] || 0); if (!(s.ruim[k] > 0)) delete s.ruim[k]; } s.veilig = v; Veld.borg(); }
// een soort van de ene kant naar de andere, zoveel als er past. Geeft terug hoeveel het er waren
function schuif(s, i, erin) { const v = {...s.veilig}, o = s.over ??= {}, van = erin ? o : v, naar = erin ? v : o, n = min(van[i] || 0, erin ? floor((s.max - kgVan(v)) / Mineralen.kg(i) + .01) : 1e9); if (n < 1) return 0; van[i] -= n; if (!van[i]) delete van[i]; naar[i] = (naar[i] || 0) + n; zetVeilig(s, v); return n; }
// mineralen uit een tas naar het ruim. Past het niet, dan ligt de rest naast de lander en kies jij (rugzak.js). zelf: opstijgen zonder te kiezen, dan gaat het beste mee
function inLander(s, tas, zelf) {
  const o = s.over ??= {}, nw = Object.keys(tas || {}).filter(i => tas[i] > 0); if (!nw.length) return true; const past = kgVan(s.veilig) + kgVan(tas) <= s.max; for (const i of nw) o[i] = (o[i] || 0) + tas[i];
  const opnieuw = zelf && !past ? Object.keys({...s.veilig}) : []; for (const i of opnieuw) schuif(s, i, 0); for (const i of [...new Set([...opnieuw, ...nw])].sort((a, b) => waard(b) - waard(a))) schuif(s, i, 1); if (!past && !zelf) s.kiesNu = 1; return past;
}
const naam = q => t_(q.lief ? 'dt_vondst' : 'uq_' + q.id), knop = q => t_('uk_' + q.id);
function doe(s, q) {
  if (q.id === 'graf') { const g = grafVan(s.p), tas = g?.tas || {}, mee = {}; let vrij = s.max - s.kg, over = 0; for (const i of Object.keys(tas).sort((a, b) => Mineralen.raar(b) - Mineralen.raar(a))) { const w = Mineralen.kg(i), n = min(tas[i], floor(vrij / w + .01)); if (n > 0) { mee[i] = n; vrij -= n * w; tas[i] -= n; } if (tas[i] > 0) over += tas[i]; else delete tas[i]; } if (over && !Object.keys(mee).length) return s.meldw(t_('tasVol'), 4200); Veld.pak(mee, 1); s.bij = null; if (over) { Smid.bewaar(); Klank.binnen(1); return s.meldw(t_('grafOver', {n: over}), 4600); } q.weg = true; s.S.remove(q.g); if (q.straal) q.straal.visible = false; delete ob('graf')[sleutel(s.p)]; Smid.bewaar(); Klank.klaar('vondst'); navigator.vibrate?.([30, 50, 90]); s.meldw(t_('grafOp'), 4600); }
  else if (q.id === 'kist') { if (!s.kg) return s.meldw(t_('kistLeeg'), 2600); const mee = {}; let kg = 0; for (const id of Object.keys(s.tas).sort((a, b) => Mineralen.raar(b) - Mineralen.raar(a))) { const w = Mineralen.kg(id), n = min(s.tas[id], floor((q.vrij - kg) / w + .01)); if (n > 0) { mee[id] = n; kg += n * w; s.tas[id] -= n; if (!s.tas[id]) delete s.tas[id]; } } if (!kg) return s.meldw(t_('kistVol'), 2600); q.vrij -= kg; s.kg = max(0, s.kg - kg); inLander(s, mee); Klank.binnen(2); s.buk = 1; s.meldw(t_('kistIn', {n: round(kg), m: round(q.vrij)}), 3600); s.bij = null; }
  else if (q.id === 'spoor') { q.weg = true; if (q.ding) q.g.remove(q.ding); if (q.straal) q.straal.visible = false; s.buk = 1; s.bij = null; Klank.klaar('vondst'); Nest.pak(s); Wereldplek.laat(s, 'nest', q.x, q.z); Jagers.nestGepakt(s, s.ex); }
}
const meeT = s => { const l = Object.entries(s.ov?.v || {}).filter(e => e[1] > 0); return !l.length ? '' : `<p class="uitz">${t_('meeT')}: ${l.map(([k, n]) => `${n}× ${t_('vr_' + k).toLowerCase()}`).join(', ')}.</p>`; };
return {sleutel, meeT, VOORRAAD, ORDE, vrij, volgende, speelVrij, SETS, ONTWIKKEL, teken, vakken, keus, vol, kosten, kanErbij, erbij, eraf, pakIn, mee, terug, set, heeftSet, maakSet, draag, heeft, kennis, geefKennis, kostO, kanO, open, ontwikkel, oogst, heel, zetHeel, herstelK, herstel, laatLiggen, grafVan, graf, zetKist, inLander, schuif, kgVan, naam, knop, doe};
})();
