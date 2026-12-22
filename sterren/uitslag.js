// Het scherm na een landing: gehaald of niet. Laat zien wat je meenam en wat er bleef liggen.
const Uitslag = (() => {
const t_ = BT.t, {floor, round} = Math, nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d});
const tijd = t => t < 60 ? t_('uSec', {n: round(t)}) : t_('uMin', {n: floor(t / 60), s: String(round(t % 60)).padStart(2, '0')});
const ding = (b, id, n, weg) => { const M = Mineralen.L[id]; return `<div class="ud ${weg ? 'weg' : ''}"><img src="${Mineralen.plaatje(b, id)}" alt=""><b>${n}×</b><span>${M.n}</span></div>`; };
const stof = (k, n) => `<div class="ud"><img src="ic/${k}.webp" alt=""><b>${n}</b><span>${BT.t(k)}</span></div>`;
// waar het aan lag, en wat je eraan kunt doen
const les = s => { const o = s.ov, k = s.o2 <= 0 && o.cond > 0 ? 'lucht' : o.cond <= 0 ? o.oorzaak : ''; return k ? t_('uLesT_' + k) : ''; };
// hoe spannend het was, zonder te zeggen wat het was (B7)
const dichtbij = s => { const e = s.ex; if (!e?.jager) return ''; if (e.pak) return t_('tuGreep'); const m = e.dichtst; if (!e.ontk && !(e.gejaagd > 0) || m == null) return t_('tuRust'); return t_(m < 8 ? 'tuDicht1' : 'tuDicht0', {m: nl(Math.max(1, round(m)))}); };
const reeks = s => { const n = +Smid.s.rij || 0, r = +Smid.s.rijR || 0; if (!s.ex?.jager || n < 1) return ''; const m = Math.max(5, Math.min(10, r)); return `<div class="rij_"><b>${n}</b><span>${t_('tuRij')}${s.recN ? `, ${t_('tuRec')}` : r > n ? `, ${t_('tuBeste', {n: r})}` : ''}</span><div style="flex:1 0 100%;display:flex;gap:7px;height:16px">${Array.from({length: m}, (_, i) => `<i class="${i < n ? '' : 'leeg_'}"></i>`).join('')}</div></div>`; };
// goed: opgestegen. Anders: dood (reden) of je rugzak achtergelaten (op)
function html(s, b, {goed, op, reden, r, tas}) {
  const e = s.ex, K = e?.K, kr = Proef.aan ? s.krv || 0 : (+Smid.s.kr || 0) - (s.kr0 || 0), weg = goed ? [] : Object.entries(tas).filter(q => q[1] > 0), kg = weg.reduce((a, [i, n]) => a + n * Mineralen.kg(i), 0), buit = Object.entries(r.u), nieuw = Object.keys(Smid.s.min || {}).filter(i => !s.ken0.has(i));
  const gedaan = []; if (goed && Tocht.gedaan(s)) gedaan.push(Tocht.gedaan(s)); if (e) { const n = e.fase === 5 ? e.Z.kr.length : e.nr || 0; if (n) gedaan.push(t_('uKern', {n})); if (K?.aan) gedaan.push(t_('uPost')); if (K?.A.paal && K.palen === K.A.paal) gedaan.push(t_('uPaal')); if (K?.kris) gedaan.push(t_('uKris', {n: K.kris, m: K.A.kristal})); if (s.W?.klaar) gedaan.push(t_('ue_' + s.W.w)); if (s.gerNw) gedaan.push(t_('gerHeb', {n: t_('ger_' + s.gerNw)})); if (s.relik && goed) gedaan.push(t_('relHeb', {n: t_('rel_' + s.relik)})); }
  // thuis zijn de cijfers bijzaak: hooguit drie
  const rij = [[t_('uTijd'), tijd(s.duurt || 0)], ...(kr > 0 ? [[t_('krediet'), '+' + nl(kr)]] : []), ...(s.wist ? [[t_('uKennis'), '+' + s.wist]] : []), ...(!goed && s.ov && s.ov.heel < .97 ? [[t_('uPakS'), round((op ? s.ov.heel : .6) * 100) + '%']] : [])].slice(0, 3), vak = (kop, l, leeg, k = '') => `<section class="${k}"><h4>${kop}</h4>${l ? `<div class="ul">${l}</div>` : `<p>${leeg}</p>`}</section>`; let nr = 0; const om = h => h.replace('class="ud', () => `style="--i:${nr++}" class="ud`), db = goed ? dichtbij(s) : '';
  return `<div class="uk"><h3>${t_(goed ? 'tuThuis' : op ? 'uOp' : 'uDood')}</h3><p class="${goed ? 'uz' : ''}">${goed ? [db, t_('tuLicht')].filter(Boolean).join(' ') : reden}</p>${goed ? reeks(s) : ''}<dl>${rij.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join('')}</dl>${gedaan.length ? `<ul>${gedaan.map(q => `<li>${q}</li>`).join('')}</ul>` : ''}${!goed && !op && s.ov && les(s) ? `<p class="les"><b>${t_('uLes')}.</b> ${les(s)}</p>` : ''}</div>
  <div class="ur">${goed ? vak(t_('uMee') + (r.x2 ? ` <em>${t_('uDubbel')}</em>` : ''), buit.map(([k, n]) => om(stof(k, n))).join(''), t_('uNiets')) + (nieuw.length ? vak(t_('uNieuw'), nieuw.map(i => om(ding(b, i, Smid.s.min[i]))).join(''), '') : '')
    : vak(`${t_('uLiggen')}${kg ? ` <em>${nl(kg, 1)} kg</em>` : ''}`, weg.map(([i, n]) => ding(b, i, n, 1)).join(''), t_('uNietsW'), 'kwijt') + (weg.length ? `<p>${t_('uTerug')}</p>` : '') + vak(t_('uVeilig'), buit.map(([k, n]) => stof(k, n)).join(''), t_('uVeilig0'))}</div>
  <div class="vk">${s.heen && goed ? `<button class="vol" data-u="heen">${t_('hkVlieg', {n: s.heen.naam.replace(/ \(.*/, '')})}</button>` : ''}<button class="${s.heen && goed ? 'leeg' : 'vol'}" data-u="basis">${t_(goed ? 'uBasis' : 'uBasisD')}</button>${goed ? `<button class="leeg" data-u="verder">${t_(s.opt.reis ? 'uReis' : 'dicht')}</button>` : ''}</div>`;
}
// warme muziek, en je hoort alles één voor één uit de lander komen
function begin(s, goed) { if (!goed) return; setTimeout(() => { if (Veld.v !== s) return; Klank.muziek(1); }, 900); const l = document.querySelectorAll('#vuit .ud').length; for (let i = 0; i < Math.min(14, l); i++) setTimeout(() => Veld.v === s && !document.getElementById('vuit').hidden && Klank.stap(.8), 560 + i * 160); }
return {html, begin};
})();
