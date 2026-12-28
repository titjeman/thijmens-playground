// Kwaliteit: past scherpte, schaduw en dichtheid aan op wat dit toestel echt haalt, en ruimt alles op na een landing.
// De scherpte gaat alleen omlaag als de videochip het niet haalt. Is het eigen rekenwerk (v.rek, in ms per beeld) het grootste deel, dan wordt het van minder scherpte alleen wazig: dan verversen we de schaduw minder vaak, dat scheelt tekenopdrachten.
// zet(px, false) betekent: schaduw minder vaak verversen (veld.js). Hij gaat nooit uit, want dan moeten alle oppervlakken opnieuw vertaald worden en staat het beeld seconden stil.
// Rustig: pas na twee slechte metingen een stap omlaag, hooguit één keer voorzichtig terug omhoog. Lukt dat niet, dan blijft hij waar hij is.
const Kwaliteit = (() => {
const TRAP = [2.2, 1.75, 1.45, 1.2, 1, .8]; let buf = [], t0 = 0, slecht = 0, goed = 0, proef = 0, dicht = false, ding = null, toets = null, chip = false;
// dt in seconden. zet(px, schaduw) voert de keuze uit. v onthoudt alleen kwal (scherpte) voor deze landing
function tik(v, dt, n, nu, zet) { if (v !== ding) { ding = v; buf = []; slecht = goed = proef = 0; t0 = n + 1500; toets = null; chip = false; } if (dt <= 0 || dt > .4 || n < t0 && !buf.length) return; if (n < t0 - 1500) return; buf.push(dt * 1000); if (n - t0 < 1400 || buf.length < 14) return; t0 = n; const a = buf.sort((x, y) => x - y), md = a[a.length >> 1], p9 = a[floor(a.length * .9)]; buf = []; tik.md = md;
  const S = Instel.S.kwal, px = v.kwal || nu; if (S === 'scherp') return; if (proef) proef--; const bodem = S === 'auto' ? 1 : .8, reken = !chip && v.rek > md * .55;
  // Sommige telefoons wachten midden in het rekenwerk op de videochip; dan lijkt het rekenwerk, maar is het de chip. Daarom één proef per landing: een stap minder scherp. Scheelt dat geen tiende, dan meteen weer terug
  if (toets?.n) { if (--toets.n) return; if (md < toets.md * .9) chip = true; else zet(toets.px, false); slecht = goed = 0; return; }
  if (md > 31 || md > 24 && p9 > 45) { goed = 0; slecht += md > 55 ? 2 : 1; if (slecht >= 2) { slecht = 0; if (proef) dicht = true; const L = TRAP.filter(q => q >= bodem), i = L.findIndex(q => q < px - .02), j = md > 70 ? Math.min(L.length - 1, i + 1) : i; if (reken || i < 0) { if (v.schW !== false) zet(Math.max(px, bodem), false); else if (reken && i >= 0 && !toets) { toets = {px, md, n: 2}; zet(L[i], false); } } else zet(L[j], S !== 'zuinig' && v.schW !== false && L[j] > 1.05); } }
  else { slecht = 0; if (md < 18.5 && p9 < 23 && !dicht && S === 'auto' && px < 1.7) { if (++goed >= 14) { goed = 0; proef = 8; const i = TRAP.findLastIndex(q => q > px + .02); if (i > 0) zet(TRAP[i], true); } } else goed = max(0, goed - 1); } }
const {floor, max} = Math;
// alles wat deze landing in het beeldgeheugen zette, er weer uit
function ruim(S, T) { const G = new Set, M = new Set, X = new Set, tex = m => { for (const k in m) { const q = m[k]; if (q?.isTexture) X.add(q); } if (m.uniforms) for (const k in m.uniforms) { const q = m.uniforms[k]?.value; if (q?.isTexture) X.add(q); } }; S.traverse(o => { if (o.geometry) G.add(o.geometry); if (o.material) for (const m of [].concat(o.material)) { M.add(m); tex(m); } if (o.isInstancedMesh) o.dispose(); if (o.isLight) o.dispose?.(); if (o.customDepthMaterial) M.add(o.customDepthMaterial); }); for (const g of G) g.dispose(); for (const m of M) m.dispose(); for (const t of X) if (!t.isRenderTargetTexture) t.dispose(); if (S.environment) { S.environment.rt?.dispose(); S.environment = null; } S.clear(); }
return {tik, ruim, TRAP};
})();
