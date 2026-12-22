// Het scherm na een landing: gehaald of niet. Laat zien wat je meenam en wat er bleef liggen.
const Uitslag = (() => {
const t_ = BT.t, {floor, round} = Math, nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d});
const tijd = t => t < 60 ? t_('uSec', {n: round(t)}) : t_('uMin', {n: floor(t / 60), s: String(round(t % 60)).padStart(2, '0')});
const ding = (b, id, n, weg) => { const M = Mineralen.L[id]; return `<div class="ud ${weg ? 'weg' : ''}"><img src="${Mineralen.plaatje(b, id)}" alt=""><b>${n}×</b><span>${M.n}</span></div>`; };
const stof = (k, n) => `<div class="ud"><img src="ic/${k}.webp" alt=""><b>${n}</b><span>${BT.t(k)}</span></div>`;
// waar het aan lag, en wat je eraan kunt doen
const les = s => { const o = s.ov, k = s.o2 <= 0 && o.cond > 0 ? 'lucht' : o.cond <= 0 ? o.oorzaak : ''; return k ? t_('uLesT_' + k) : ''; };
// goed: opgestegen. Anders: dood (reden) of je rugzak achtergelaten (op)
function html(s, b, {goed, op, reden, r, tas}) {
  const e = s.ex, K = e?.K, kr = Proef.aan ? s.krv || 0 : (+Smid.s.kr || 0) - (s.kr0 || 0), weg = goed ? [] : Object.entries(tas).filter(q => q[1] > 0), kg = weg.reduce((a, [i, n]) => a + n * Mineralen.kg(i), 0), buit = Object.entries(r.u), nieuw = Object.keys(Smid.s.min || {}).filter(i => !s.ken0.has(i));
  const gedaan = []; if (e) { const n = e.fase === 5 ? e.Z.kr.length : e.nr || 0; if (n) gedaan.push(t_('uKern', {n})); if (K?.aan) gedaan.push(t_('uPost')); if (K?.A.paal && K.palen === K.A.paal) gedaan.push(t_('uPaal')); if (K?.kris) gedaan.push(t_('uKris', {n: K.kris, m: K.A.kristal})); if (s.W?.klaar) gedaan.push(t_('ue_' + s.W.w)); if (s.gerNw) gedaan.push(t_('gerHeb', {n: t_('ger_' + s.gerNw)})); if (s.relik && goed) gedaan.push(t_('relHeb', {n: t_('rel_' + s.relik)})); }
  const rij = [[t_('uTijd'), tijd(s.duurt || 0)], ...(e?.ontk ? [[t_('uOntk'), t_('uOntkN', {n: e.ontk, m: nl(Math.max(1, round(e.dichtst)))})]] : []), ...(goed && Smid.s.rij > 1 ? [[t_('uRij'), Smid.s.rij + (s.recN ? ` · ${t_('uRec')}` : ` (${t_('uRec').toLowerCase()} ${Smid.s.rijR})`)]] : []), ...(kr > 0 ? [[t_('krediet'), '+' + nl(kr)]] : []), ...(s.wist ? [[t_('uKennis'), '+' + s.wist]] : []), ...(s.ov && s.ov.heel < .97 ? [[t_('uPakS'), round((goed || op ? s.ov.heel : .6) * 100) + '%']] : []), ...(r.vol >= 1 ? [[t_('brandstof'), `+${round(r.vol)}%`]] : [])], vak = (kop, l, leeg, k = '') => `<section class="${k}"><h4>${kop}</h4>${l ? `<div class="ul">${l}</div>` : `<p>${leeg}</p>`}</section>`;
  return `<div class="uk"><h3>${t_(goed ? 'uGoed' : op ? 'uOp' : 'uDood')}</h3><p>${goed ? t_('uGoedT', {n: s.p.naam === 'Maan' ? t_('uMaan') : s.p.naam}) : reden}</p><dl>${rij.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join('')}</dl>${gedaan.length ? `<ul>${gedaan.map(q => `<li>${q}</li>`).join('')}</ul>` : ''}${!goed && !op && s.ov && les(s) ? `<p class="les"><b>${t_('uLes')}.</b> ${les(s)}</p>` : ''}</div>
  <div class="ur">${goed ? vak(t_('uMee') + (r.x2 ? ` <em>${t_('uDubbel')}</em>` : ''), buit.map(([k, n]) => stof(k, n)).join(''), t_('uNiets')) + (nieuw.length ? vak(t_('uNieuw'), nieuw.map(i => ding(b, i, Smid.s.min[i])).join(''), '') : '')
    : vak(`${t_('uLiggen')}${kg ? ` <em>${nl(kg, 1)} kg</em>` : ''}`, weg.map(([i, n]) => ding(b, i, n, 1)).join(''), t_('uNietsW'), 'kwijt') + (weg.length ? `<p>${t_('uTerug')}</p>` : '') + vak(t_('uVeilig'), buit.map(([k, n]) => stof(k, n)).join(''), t_('uVeilig0'))}</div>
  <div class="vk">${s.heen && goed ? `<button class="vol" data-u="heen">${t_('hkVlieg', {n: s.heen.naam.replace(/ \(.*/, '')})}</button>` : ''}<button class="${s.heen && goed ? 'leeg' : 'vol'}" data-u="basis">${t_(goed ? 'uBasis' : 'uBasisD')}</button>${goed ? `<button class="leeg" data-u="verder">${t_(s.opt.reis ? 'uReis' : 'dicht')}</button>` : ''}</div>`;
}
return {html};
})();
