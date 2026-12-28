// Laadschermen: het beeld van waar je heen gaat, hoe ver het echt is, en één tip die daar van pas komt.
// Elke stap hieronder is echt werk. Er wordt niets nagespeeld.
const Laden = (() => {
const $ = i => document.getElementById(i), t_ = BT.t; let nr = 0, t0 = 0, f = 0;
const tel = () => new Promise(r => { let k = 0; const ok = () => k++ || r(); requestAnimationFrame(() => requestAnimationFrame(ok)); setTimeout(ok, 120); });
const tips = [1, 2, 3, 4, 5, 6, 7, 8].map(i => 'ldt' + i);
// de tip gaat over het ergste gevaar daar. Is je pak er tegen bestand, dan een algemene
function tip(p) {
  if (p && !(+Smid.s.vl > (Smid.s.op1 ? 2 : 1))) return t_('ldSchrik');
  if (p) try { const g = Overleven.gevaren(p).sort((a, b) => b.o - a.o)[0]; if (g?.o > 0 && BT.N['ldg_' + g.h]) return t_('ldg_' + g.h); } catch {}
  const i = (+Smid.s.tipnr || 0) % tips.length; Smid.s.tipnr = i + 1; return t_(tips[i]);
}
async function open(naam, beeld, p, w = p) {
  const ik = ++nr, e = $('laad'); t0 = performance.now(); f = 0; e.classList.remove('weg'); e.classList.toggle('stil_', !p && Smid.s.op1 === 1); e.style.backgroundImage = `url(${beeld})`;
  $('ldnaam').textContent = p ? Weet.naam(p) : naam; $('ldtip').textContent = tip(p); $('ldweet').innerHTML = w ? Weet.laad(w) : ''; $('ldbalk').style.transform = 'scaleX(0)'; $('ldstap').textContent = ''; e.hidden = false; await tel(); return ik;
}
async function stap(x, k) { f = Math.max(f, x); $('ldbalk').style.transform = `scaleX(${f})`; if (k) $('ldstap').textContent = t_(k); await tel(); }
// de balk alvast verder, zonder te wachten
const balk = x => { f = Math.max(f, x); $('ldbalk').style.transform = `scaleX(${f})`; };
// wacht tot alle plaatjes binnen zijn die three.js nog ophaalt, maar nooit langer dan het geduld van een speler
let bezig = 0, haak = 0; const volg = T => { if (haak) return; haak = 1; const m = T.DefaultLoadingManager, a = m.itemStart, b = m.itemEnd; m.itemStart = u => { bezig++; a(u); }; m.itemEnd = u => { bezig--; b(u); }; };
async function plaatjes(max = 6000) { const t = performance.now(); while (bezig > 0 && performance.now() - t < max) await new Promise(r => setTimeout(r, 40)); }
// even ademen: het laadscherm mag een beeld tekenen voordat het zware werk verdergaat. Ook als de app op de achtergrond staat
const adem = () => new Promise(r => { let k = 0; const ok = () => k++ || r(); requestAnimationFrame(() => setTimeout(ok, 0)); setTimeout(ok, 90); });
// zwaar werk in stukken: wacht pas als er langer dan 'ms' achter elkaar gerekend is
const pauzes = (ms = 60) => { let t = performance.now(); return async () => { if (performance.now() - t > ms) { await adem(); t = performance.now(); } }; };
const tekent = o => o.isMesh || o.isPoints || o.isLine || o.isSprite;
// Tekenprogramma's laten vertalen zonder dat het beeld stilstaat, met een eigen wachtlus. ren.compileAsync van three.js gooit een fout in een timer als een materiaal ondertussen
// wordt opgeruimd, en is dan nooit klaar. Hier kijken we naar de programma's die er nu echt zijn: wat is opgeruimd, staat niet meer in de lijst.
// Geeft true als alles klaar is, false als de tijd op was (dan vertaalt de telefoon de rest bij het tekenen).
const gezien = new WeakSet;
async function vertaal(ren, sc, cam, maxMs = 5000) {
  const ik = nr, t0 = performance.now(), rust = pauzes(), gl = ren.getContext(), L = []; ren.debug.checkShaderErrors = false; // die controle zet de telefoon stil; hieronder kijken we zelf, als hij klaar is
  try {
    sc.updateMatrixWorld(); sc.traverse(o => { if (tekent(o) && o.material) L.push(o); });
    // in porties: alleen de lampen van de hele wereld tellen, dus de portie zelf meldt er geen
    for (let i = 0; i < L.length; i += 24) { const deel = L.slice(i, i + 24).filter(o => o.material); if (gl.isContextLost()) return false; ren.compile({traverse: f => deel.forEach(f), traverseVisible() {}}, cam, sc); await rust(); if (nr !== ik) return false; /* weggegaan: alles is al opgeruimd */ }
    const klaar = () => (ren.info.programs || []).every(p => { try { return !p.program || p.isReady(); } catch { return true; } });
    while (!klaar()) { if (performance.now() - t0 > maxMs || gl.isContextLost() || nr !== ik) return false; await new Promise(r => setTimeout(r, 12)); }
    for (const p of ren.info.programs || []) if (p.program && !gezien.has(p)) { gezien.add(p); if (!gl.getProgramParameter(p.program, gl.LINK_STATUS) && !gl.isContextLost()) console.error('tekenprogramma', p.name, (gl.getProgramInfoLog(p.program) || '').slice(0, 300)); }
    return true;
  } catch (e) { console.warn('vertaal', e?.message); return false; }
}
// Alles één keer tekenen achter het laadscherm, ook wat nu nog onzichtbaar is of achter je ligt: dan hoeft er tijdens het lopen niets meer naar de videochip.
// In porties, met elke keer een beeld ertussen. Wat een lamp bij zich heeft blijft staan zoals het staat, want een ander aantal lampen vraagt andere programma's
async function verf(ren, sc, cam, maxMs = 5000) {
  try {
    if (typeof Lampen !== 'undefined') { if (Veld.v?.S === sc) Lampen.begin(Veld.v); Lampen.vast(sc); } /* het aantal lampen ligt vast voordat er iets vertaald wordt */
    const ik = nr; await vertaal(ren, sc, cam, maxMs); await plaatjes(3000); if (nr !== ik) return; const rust = pauzes(50), lamp = o => { let l = false; o.traverse(q => { if (q.isLight) l = true; }); return l; }, K = sc.children.filter(o => !o.isLight), vast = K.filter(lamp), los = K.filter(o => !vast.includes(o)), kader = ren.getViewport(new Vier);
    const deel = l => { const terug = []; for (const o of K) { terug.push([o, 'visible', o.visible]); if (!vast.includes(o)) o.visible = l.includes(o); }
      for (const o of l) o.traverse(q => { if (q !== o) terug.push([q, 'visible', q.visible]); terug.push([q, 'frustumCulled', q.frustumCulled]); if (!vast.includes(o)) q.visible = true; q.frustumCulled = false; });
      try { ren.setViewport(0, 0, 8, 8); ren.render(sc, cam); } finally { for (let i = terug.length; i--;) { const [o, k, v] = terug[i]; o[k] = v; } ren.setViewport(kader); } };
    let l = [], n = 0; const weeg = o => { let k = 0; o.traverse(q => { if (tekent(q)) k += 1 + (q.geometry?.attributes.position?.count || 0) / 4000; }); return k; };
    for (const o of vast) { deel([o]); await rust(); if (nr !== ik) return; } for (const o of los) { l.push(o); n += weeg(o); if (n > 24) { deel(l); l = []; n = 0; await rust(); if (ren.getContext().isContextLost() || nr !== ik) return; } } if (l.length) deel(l); await rust(); if (nr !== ik) return;
    ren.shadowMap.needsUpdate = true; sc.traverseVisible(o => { if (o.isLight && o.castShadow && o.shadow) o.shadow.needsUpdate = true; }); ren.render(sc, cam); await gpuKlaar(ren.getContext(), () => nr !== ik);
  } catch (e) { console.warn('verf', e); try { ren.render(sc, cam); } catch {} }
}
// de videochip loopt achter op het script. Pas als hij het eerste volle beeld echt af heeft, mag het laadscherm weg: anders staat het beeld meteen na het laden nog bijna een tel stil
async function gpuKlaar(gl, weg, max = 2500) { if (!gl.fenceSync) return; const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0), t = performance.now(); if (!f) return; gl.flush(); while (performance.now() - t < max && !weg() && !gl.isContextLost()) { await new Promise(r => setTimeout(r, 16)); const r = gl.clientWaitSync(f, 0, 0); if (r !== gl.TIMEOUT_EXPIRED) break; } gl.deleteSync(f); }
// precies genoeg van een Vector4 om het beeldvenster te bewaren, want dit bestand kent three.js niet
class Vier { constructor() { this.isVector4 = true; } copy(q) { this.x = q.x; this.y = q.y; this.z = q.z; this.w = q.w; return this; } }
async function klaar(ik) { if (ik !== nr) return; await stap(1); const w = 900 - (performance.now() - t0); if (w > 0) await new Promise(r => setTimeout(r, w)); if (ik !== nr) return; const e = $('laad'); e.classList.add('weg'); setTimeout(() => { if (ik === nr) e.hidden = true; }, 380); }
const stop = () => { nr++; $('laad').hidden = true; };
return {open, stap, balk, volg, plaatjes, vertaal, verf, adem, pauzes, klaar, stop, get nr() { return nr; }};
})();
