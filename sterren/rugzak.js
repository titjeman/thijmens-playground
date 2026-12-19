// De rugzak: bekijken wat je draagt, lezen wat het is, en weggooien wat je niet mee wilt.
const Rugzak = (() => {
const $ = i => document.getElementById(i), nl = (x, d = 1) => x.toLocaleString('nl-NL', {maximumFractionDigits: d}); let kies = null, st = null, b = null, gooi = null;
// waar heb je deze grondstof nog voor nodig?
function nodig(stof) { const u = []; for (const [k, q] of Object.entries(Smid.SCHIP)) { const l = Smid.lvl(k); if (l < 5 && q.k[l][stof]) u.push(q.n); } for (const [k, q] of Object.entries(Smid.BOUW)) if (!Smid.geb(k) && (!q.op || Smid.marsOpen()) && q.k[stof]) u.push(q.n); return u.slice(0, 3); }
const los = () => Object.entries(st.tas).filter(e => e[1] > 0);
function teken() { const l = los(), vol = Math.min(100, st.kg / st.max * 100); if (!l.some(e => e[0] === kies)) kies = l[0]?.[0] || null; const q = kies && Mineralen.L[kies], n = kies && st.tas[kies];
  const w = Object.entries(st.ruim).filter(e => e[1] > 0);
  $('vzak').innerHTML = `<div class="zk"><h3>Rugzak</h3><span>${nl(st.kg)} van ${st.max} kg</span><button class="dichtk" data-z="dicht" aria-label="Rugzak sluiten"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button><i><u style="width:${vol}%"></u></i></div>
  <div class="zi"><div class="zl">${l.length ? l.map(([i, a]) => `<button data-z="k" data-i="${i}" aria-pressed="${i === kies}"><img src="${Mineralen.plaatje(b, i)}" alt=""><b>${a}</b><span>${Mineralen.L[i].n}</span></button>`).join('') : '<p>Je rugzak is leeg. Scan de omgeving en raap iets op.</p>'}</div>
  ${q ? `<div class="zd"><h4>${q.n}</h4><p>${q.t}</p><p class="lev">${q.s ? `${n} keer <span class="stof" style="--k:${Smid.STOF[q.s].k}"><i></i>${Smid.STOF[q.s].n.toLowerCase()}</span>, samen ${nl(n * Mineralen.kg(kies))} kg.${nodig(q.s).length ? ` Nodig voor: ${nodig(q.s).join(', ').toLowerCase()}.` : ''}` : `Geen bouwstof, wel een mooi stuk voor je verzameling. ${nl(n * Mineralen.kg(kies))} kg.`}</p><div class="zb"><button class="leeg" data-z="een">Leg 1 neer</button>${n > 1 ? `<button class="leeg" data-z="al">Leg alles neer</button>` : ''}</div></div>` : ''}</div>
  ${w.length ? `<p class="zr">Al veilig in de lander: ${w.map(([k, a]) => `${a} ${Smid.STOF[k].n.toLowerCase()}`).join(', ')}.</p>` : ''}`; }
function open(s, doos, gooien) { st = s; b = doos; gooi = gooien; $('vzak').hidden = false; teken(); }
const dicht = () => { $('vzak').hidden = true; };
addEventListener('DOMContentLoaded', () => 0); $('vzak').onclick = e => { const q = e.target.closest('button')?.dataset; if (!q) return; if (q.z === 'dicht') return dicht(); if (q.z === 'k') kies = q.i; if (q.z === 'een') gooi(kies, 1); if (q.z === 'al') gooi(kies, st.tas[kies]); teken(); };
return {open, dicht, nodig};
})();
