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
// wacht tot alle plaatjes binnen zijn die three.js nog ophaalt, maar nooit langer dan het geduld van een speler
let bezig = 0, haak = 0; const volg = T => { if (haak) return; haak = 1; const m = T.DefaultLoadingManager, a = m.itemStart, b = m.itemEnd; m.itemStart = u => { bezig++; a(u); }; m.itemEnd = u => { bezig--; b(u); }; };
async function plaatjes(max = 6000) { const t = performance.now(); while (bezig > 0 && performance.now() - t < max) await new Promise(r => setTimeout(r, 40)); }
// alles één keer tekenen achter het laadscherm, zodat de eerste stappen niet haperen
async function verf(ren, sc, cam) { try { if (ren.getContext().getExtension('KHR_parallel_shader_compile')) await Promise.race([ren.compileAsync(sc, cam), new Promise(r => setTimeout(r, 5000))]); else ren.compile(sc, cam); ren.render(sc, cam); } catch (e) { console.warn('verf', e); } }
async function klaar(ik) { if (ik !== nr) return; await stap(1); const w = 900 - (performance.now() - t0); if (w > 0) await new Promise(r => setTimeout(r, w)); if (ik !== nr) return; const e = $('laad'); e.classList.add('weg'); setTimeout(() => { if (ik === nr) e.hidden = true; }, 380); }
const stop = () => { nr++; $('laad').hidden = true; };
return {open, stap, volg, plaatjes, verf, klaar, stop, get nr() { return nr; }};
})();
