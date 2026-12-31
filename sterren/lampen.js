// Vaste lampen: tijdens een landing blijft het aantal lampen altijd gelijk.
// Waarom: three.js bakt het aantal lampen in elk tekenprogramma. Eén lamp erbij of eraf en de telefoon vertaalt alles opnieuw: dat was 8 tot 10 seconden stilstand bij een inslag op Io.
// Hoe: bij het laden tellen we hoeveel puntlampen er branden en houden we twee plekken extra vrij. Daarna krijgen bij elk beeld precies zoveel lampen een plek: de lampen die bij jou
// het meest doen, en is er te weinig, dan een lamp op sterkte 0. Zo mag elk bestand gewoon lampen toevoegen, weghalen en verstoppen (grot, jager, inslag) zonder dat het beeld stilstaat.
// Lampen.leen(s, kleur, sterkte, bereik) geeft een lamp uit een voorraad van twee, of null als ze allebei uit zijn. Lampen.terug(l) geeft hem weer terug.
const Lampen = (() => {
const {hypot} = Math, EXTRA = 2, W = new WeakMap; let T = null, net = null;
// elke lamp meldt zich als de wereld zijn plaatsen uitrekent, wat toch elk beeld gebeurt. Zo hoeven we nooit zelf te zoeken
function zetT(t) { if (T || !t?.Light) return; T = t; const P = T.Light.prototype, oud = P.updateMatrixWorld; P.updateMatrixWorld = function (f) { if (net) net.push(this); oud.call(this, f); }; }
const inBeeld = (o, S) => { for (; o; o = o.parent) { if (!o.visible) return false; if (o === S) return true; } return false; };
const lamp = S => { const l = new T.PointLight(0xffffff, 0, 1, 2); l.name = 'reserve'; S.add(l); return l; };
// zodra de grond er ligt. Mag vaker, telt één keer
function begin(s) {
  if (typeof Veld !== 'undefined') zetT(Veld.T); const S = s?.S; if (!S || !T || W.has(S)) return; const w = {s, S, n: null, vul: [], st: 0, stvul: [], vrij: [lamp(S), lamp(S)], leen: new Set, aan: new Set}; W.set(S, w);
  const oud = S.updateMatrixWorld; S.updateMatrixWorld = function (f) { const buiten = net; net = []; try { oud.call(this, f); } finally { const l = net; net = buiten; if (w.n != null) { mist(S); kies(w, l); } } };
}
// ook de soort mist zit in elk programma. Een wereld zonder mist krijgt er een die je niet ziet, en een tunnel met rechte mist dezelfde soort als buiten: dan kost naar binnen en naar buiten gaan niets
function mist(S) { const m = S.fog; if (!m) S.fog = new T.FogExp2(0, 1e-6); /* niet 0: vertrek.js deelt erdoor */ else if (m.isFog) S.fog = new T.FogExp2(m.color, 1.7 / m.far); }
// alles staat er: vanaf nu ligt het aantal vast. laden.js roept dit aan vlak voor het vertalen
function vast(S) { const w = W.get(S); if (!w || w.n != null) return; let n = 0; S.traverse(o => { if (o.isPointLight && o.intensity > 0 && inBeeld(o, S)) n++; }); mist(S); w.n = n + EXTRA;
  // Schijnwerpers net zo. De wagen verdwijnt uit beeld als je ver genoeg wegloopt, en zijn koplamp dus ook: dat was één lamp minder, en alles werd midden in het spel opnieuw vertaald.
  // Een grot brengt een eigen schijnwerper mee als je er nog geen op je helm hebt. Ook daarvoor houden we dan een plek vrij
  let st = 0, er = 0; S.traverse(o => { if (o.isSpotLight && !o.castShadow) { er++; if (inBeeld(o, S)) st++; } }); w.st = st || (er || (w.s.ex?.K?.in_ || w.s.dp?.l.some(o => o.K)) && !w.s.ex.lamp ? 1 : 0);
  for (let i = 0; i < w.st; i++) { const l = new T.SpotLight(0xffffff, 0, 1); l.name = 'reserve'; S.add(l); w.stvul.push(l); }
  for (let i = 0; i < w.n; i++) w.vul.push(lamp(S)); }
function kies(w, l) {
  const c = w.s.cam?.position, L = []; let n = 0;
  for (const o of l) { if (!o.isPointLight || w.vul.includes(o)) continue; let k = -1; if (o.intensity > 0 && inBeeld(o, w.S)) { const e = o.matrixWorld.elements, x = c ? e[12] - c.x : 0, y = c ? e[13] - c.y : 0, z = c ? e[14] - c.z : 0; k = o.intensity / (9 + x * x + y * y + z * z) * (w.aan.has(o) ? 1.3 : 1); } if (k > 0) L.push([k, o]); else o.layers.mask = 0; }
  // nooit meer schijnwerpers dan er een plek is: de dichtstbijzijnde gaan voor (onder de grond dus niet die van je wagen, ver boven je). Zijn het er minder, dan vult een lamp op sterkte 0 de plek
  if (w.st) { const v = o => { const e = o.matrixWorld.elements; return hypot(e[12] - (c?.x || 0), e[13] - (c?.y || 0), e[14] - (c?.z || 0)); }, t = l.filter(o => o.isSpotLight && !o.castShadow && !w.stvul.includes(o) && inBeeld(o, w.S)).map(o => [v(o), o]).sort((a, b) => a[0] - b[0]);
    t.forEach(([, o], i) => { o.layers.mask = i < w.st ? 1 : 0; }); w.stvul.forEach((o, i) => { o.layers.mask = i < w.st - t.length ? 1 : 0; }); }
  // via de lagen, niet via visible: dat veld is van het spel zelf
  L.sort((a, b) => b[0] - a[0]); w.aan.clear(); for (const [, o] of L) { const ja = n < w.n; o.layers.mask = ja ? 1 : 0; if (ja) { n++; w.aan.add(o); } } w.vul.forEach((o, i) => { o.layers.mask = i < w.n - n ? 1 : 0; });
}
function leen(s, kleur = 0xffffff, sterkte = 10, bereik = 14) { const w = W.get(s?.S), l = w?.vrij.pop(); if (!l) return null; w.leen.add(l); l.color.set(kleur); l.intensity = sterkte; l.distance = bereik; l.decay = 1.5; l.userData.van = w; return l; }
function terug(l) { const w = l?.userData.van; if (!w || !w.leen.delete(l)) return; l.intensity = 0; l.position.set(0, 0, 0); if (l.parent !== w.S) w.S.add(l); w.vrij.push(l); }
return {zetT, begin, vast, leen, terug, aantal: s => W.get(s?.S)?.n ?? null};
})();
