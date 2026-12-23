// Pauze, instellingen en wat er gebeurt als het misgaat
const Instel = (() => {
const $ = i => document.getElementById(i), t_ = BT.t, KEY = 'sterren.instel', S = {vol: .8, tril: 1, gev: 1, kwal: 'auto', rust: 0, px: 0, links: 0, plat: 0}; let open = false, na = null, terug_ = null;
try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); for (const k in S) if (typeof o[k] === typeof S[k]) S[k] = o[k]; } catch {}
const tril0 = navigator.vibrate?.bind(navigator); if (tril0) try { Object.defineProperty(navigator, 'vibrate', {configurable: true, value: p => S.tril ? tril0(p) : false}); } catch {}
function zet() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} Klank.vol(S.vol); Geluid.vol(S.vol); document.body.classList.toggle('rust', !!S.rust); document.body.classList.toggle('links', !!S.links); }
const rij = (n, x) => `<label><span>${t_(n)}</span>${x}</label>`, aan = (k, v) => `<input type="checkbox" data-i="${k}" ${v ? 'checked' : ''}>`;
const html = veld => `<div class="inp"><h2>${t_(veld ? 'inPauze' : 'inKop')}</h2><div class="inl">${rij('inVol', `<input type="range" data-i="vol" min="0" max="1" step=".05" value="${Klank.aan ? S.vol : 0}">`)}${rij('inGev', `<input type="range" data-i="gev" min=".4" max="2" step=".1" value="${S.gev}">`)}${tril0 ? rij('inTril', aan('tril', S.tril)) : ''}${rij('inRust', aan('rust', S.rust))}${rij('inLinks', aan('links', S.links))}${rij('inPlat', aan('plat', S.plat))}<div class="inq"><span>${t_('inKwal')}</span><div>${['zuinig', 'auto', 'scherp'].map(k => `<button data-k="${k}" aria-pressed="${S.kwal === k}">${t_('inK_' + k)}</button>`).join('')}</div></div>${Proef.mag && !veld ? rij('proefK', aan('proef', Proef.aan)) : ''}</div><p>${t_('inPriv')} <a href="LICENTIES.txt" target="_blank" rel="noopener">${t_('inBron')}</a></p>${Fouten.html()}</div><div class="inn"><button class="vol" data-d="verder">${t_(veld ? 'inVerder' : 'dicht')}</button>${veld ? `<button class="leeg" data-d="stop">${t_('inStop')}</button>` : ''}</div>`;
function toon(veld, klaar, stop) { if (open) return; open = true; na = klaar; terug_ = stop; const e = $('pauze'); e.innerHTML = html(veld); e.hidden = false; Klank.stilte(true); Geluid.stilte(true); e.querySelector('[data-d=verder]').focus({preventScroll: true}); }
function dicht(stop) { if (!open) return false; open = false; $('pauze').hidden = true; Klank.stilte(false); Geluid.stilte(false); na?.(); if (stop) terug_?.(); return true; }
$('pauze').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.d) return dicht(b.dataset.d === 'stop'); if (b.dataset.k) { S.kwal = b.dataset.k; zet(); for (const q of $('pauze').querySelectorAll('[data-k]')) q.setAttribute('aria-pressed', q === b); Veld.scherpte?.(); } };
$('pauze').oninput = e => { const k = e.target.dataset.i; if (!k) return; if (k === 'proef') { Smid.wisselProef(); dispatchEvent(new Event('proefwissel')); return; } S[k] = e.target.type === 'checkbox' ? +e.target.checked : +e.target.value; if (k === 'vol') { if (S.vol > 0 !== Klank.aan) { Klank.zet(S.vol > 0); const o = $('oKlank'); if (o) o.checked = Klank.aan; } } zet(); if (k === 'plat' && !$('basis').hidden) Scherm.recht(true); };
$('pauze').onchange = e => { if (e.target.dataset.i === 'vol') { Klank.stilte(false); Klank.binnen(0); } };
// ga je even uit het spel, dan staat het stil tot je zelf verdergaat
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (Veld.v && !Veld.v.af && $('laad').hidden) Veld.pauze(); else if (Reus.bezig) Reus.pauze(); else { Klank.stilte(true); Geluid.stilte(true); } } else if (!open) { Klank.stilte(false); Geluid.stilte(false); } });
addEventListener('pagehide', () => { try { Veld.borg(); } catch {} });

// ---- het misgaat: nooit een bevroren scherm zonder uitleg
let fouten = [], gemeld = false;
function mis(tekst, kop = 'misK') { if (gemeld) return; gemeld = true; Fouten.zet(tekst, 'foutscherm'); try { Veld.borg(); Smid.bewaar(); } catch {} $('mis').innerHTML = `<div><h2>${t_(kop)}</h2><p>${t_('misT')}</p><button class="vol">${t_('misDoe')}</button><small></small>${Fouten.html()}</div>`; $('mis').querySelector('small').textContent = String(tekst || '').slice(0, 160); $('mis').hidden = false; $('mis').querySelector('button').onclick = () => location.reload(); }
addEventListener('error', e => { if (!e.message || !/^Script error/.test(e.message) && e.filename && !e.filename.startsWith(location.origin)) return; const n = performance.now(); fouten = fouten.filter(q => n - q < 3000); fouten.push(n); if (fouten.length > 25) mis(e.message); });
// de telefoon kan het beeld afpakken (te weinig geheugen, lang in een andere app). Meestal komt het terug
for (const c of ['vcv', 'bcv', 'rcv', 'wcv']) { let w = 0; const e = $(c); e.addEventListener('webglcontextlost', q => { q.preventDefault(); if (e.closest('.scherm').hidden) return; clearTimeout(w); w = setTimeout(() => mis('beeld ' + c, 'misB'), 5000); }); e.addEventListener('webglcontextrestored', () => { clearTimeout(w); setTimeout(() => { try { (c === 'vcv' ? Veld : c === 'bcv' ? Basis : c === 'wcv' ? Reus : null)?.herstel?.(); } catch (x) { mis(x.message, 'misB'); } }, 0); }); }
zet();
const leer = x => { S.px = x; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
return {S, leer, toon, dicht, mis, get open() { return open; }};
})();
