// Kwaliteit: past scherpte, schaduw en dichtheid aan op wat dit toestel echt haalt, en ruimt alles op na een landing.
// Rustig: pas na twee slechte metingen een stap omlaag, hooguit één keer voorzichtig terug omhoog. Lukt dat niet, dan blijft hij waar hij is.
const Kwaliteit = (() => {
const TRAP = [2.2, 1.75, 1.45, 1.2, 1, .8]; let buf = [], t0 = 0, slecht = 0, goed = 0, proef = 0, dicht = false, ding = null;
// dt in seconden. zet(px, schaduw) voert de keuze uit. v onthoudt alleen kwal (scherpte) voor deze landing
function tik(v, dt, n, nu, zet) { if (v !== ding) { ding = v; buf = []; slecht = goed = proef = 0; t0 = n + 1500; } if (dt <= 0 || dt > .4 || n < t0 && !buf.length) return; if (n < t0 - 1500) return; buf.push(dt * 1000); if (n - t0 < 1400 || buf.length < 14) return; t0 = n; const a = buf.sort((x, y) => x - y), md = a[a.length >> 1], p9 = a[floor(a.length * .9)]; buf = []; tik.md = md;
  const S = Instel.S.kwal, px = v.kwal || nu; if (S === 'scherp') return; if (proef) proef--;
  if (md > 31 || md > 24 && p9 > 45) { goed = 0; slecht += md > 55 ? 2 : 1; if (slecht >= 2) { slecht = 0; if (proef) dicht = true; const i = TRAP.findIndex(q => q < px - .02), j = md > 70 ? Math.min(TRAP.length - 1, i + 1) : i; if (i >= 0) zet(TRAP[j], S !== 'zuinig' && TRAP[j] > .9); else zet(TRAP[TRAP.length - 1], false); } }
  else { slecht = 0; if (md < 18.5 && p9 < 23 && !dicht && S === 'auto' && px < 1.7) { if (++goed >= 14) { goed = 0; proef = 8; const i = TRAP.findLastIndex(q => q > px + .02); if (i > 0) zet(TRAP[i], true); } } else goed = max(0, goed - 1); } }
const {floor, max} = Math;
// alles wat deze landing in het beeldgeheugen zette, er weer uit
function ruim(S, T) { const G = new Set, M = new Set, X = new Set, tex = m => { for (const k in m) { const q = m[k]; if (q?.isTexture) X.add(q); } if (m.uniforms) for (const k in m.uniforms) { const q = m.uniforms[k]?.value; if (q?.isTexture) X.add(q); } }; S.traverse(o => { if (o.geometry) G.add(o.geometry); if (o.material) for (const m of [].concat(o.material)) { M.add(m); tex(m); } if (o.isInstancedMesh) o.dispose(); if (o.isLight) o.dispose?.(); if (o.customDepthMaterial) M.add(o.customDepthMaterial); }); for (const g of G) g.dispose(); for (const m of M) m.dispose(); for (const t of X) if (!t.isRenderTargetTexture) t.dispose(); if (S.environment) { S.environment.rt?.dispose(); S.environment = null; } S.clear(); }
return {tik, ruim, TRAP};
})();
