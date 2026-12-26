// Het scherm na een landing: gehaald of niet. Laat zien wat je meenam en wat er bleef liggen.
const Uitslag = (() => {
const t_ = BT.t, {floor, round, max, min} = Math, nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d});
const tijd = t => t < 60 ? t_('uSec', {n: round(t)}) : t_('uMin', {n: floor(t / 60), s: String(round(t % 60)).padStart(2, '0')});
const ding = (b, id, n, weg) => { const M = Mineralen.L[id]; return `<div class="ud ${weg ? 'weg' : ''}"><img src="${Mineralen.plaatje(b, id)}" alt=""><b data-n="${n}">${n}×</b><span>${M.n}</span></div>`; };
const stof = (k, n) => `<div class="ud"><img src="ic/${k}.webp" alt=""><b data-n="${n}">${n}</b><span>${BT.t(k)}</span></div>`;
// de ervaring van deze tocht, bij elkaar geteld terwijl je weg was, en je buit voor het binnenvliegen op de basis
let erv = 0, buit_ = {}; addEventListener('ervaring', e => { if (!document.getElementById('veld').hidden || !document.getElementById('reus').hidden) erv += +e.detail?.p || 0; });
const mee = () => { const u = buit_; buit_ = {}; return u; };
function niveau() { if (!window.Niveau || Proef.aan || !(erv > 0)) return ''; const q = Niveau.balk(), van = q.nodig ? max(0, (q.heb - erv) / q.nodig) : 1; return `<div class="uerv" data-van="${van}" data-tot="${q.f}"><b>${q.n}</b><div><span><em>${t_('tuNiv', {n: q.n})}</em> <strong>${t_('tuErv', {n: erv})}</strong></span><i><u style="width:${q.f * 100}%"></u></i></div></div>`; }
// waar het aan lag, en wat je eraan kunt doen
const les = s => { const o = s.ov, k = s.o2 <= 0 && o.cond > 0 ? 'lucht' : o.cond <= 0 ? o.oorzaak : ''; return k ? t_('uLesT_' + k) : ''; };
// hoe spannend het was, zonder te zeggen wat het was (B7)
const dichtbij = s => { const e = s.ex; if (!e?.jager) return ''; if (e.pak) return t_('tuGreep'); const m = e.dichtst; if (!e.ontk && !(e.gejaagd > 0) || m == null) return t_('tuRust'); return t_(m < 8 ? 'tuDicht1' : 'tuDicht0', {m: nl(Math.max(1, round(m)))}); };
const reeks = s => { const n = +Smid.s.rij || 0, r = +Smid.s.rijR || 0; if (!s.ex?.jager || n < 1) return ''; return `<div class="rij_"><b>${n}</b><span>${t_('tuRij')}${s.recN ? `, ${t_('tuRec')}` : r > n ? `, ${t_('tuBeste', {n: r})}` : ''}</span></div>`; };
// goed: opgestegen. Anders: dood (reden) of je rugzak achtergelaten (op)
function html(s, b, {goed, op, reden, r, tas}) {
  const e = s.ex, K = e?.K, kr = Proef.aan ? s.krv || 0 : (+Smid.s.kr || 0) - (s.kr0 || 0), weg = goed ? [] : Object.entries(tas).filter(q => q[1] > 0), kg = weg.reduce((a, [i, n]) => a + n * Mineralen.kg(i), 0), buit = Object.entries(r.u), nieuw = Object.keys(Smid.s.min || {}).filter(i => !s.ken0.has(i));
  const gedaan = []; if (goed && Tocht.gedaan(s)) gedaan.push(Tocht.gedaan(s)); if (e) { const n = e.fase === 5 ? e.Z.kr.length : e.nr || 0; if (n) gedaan.push(t_('uKern', {n})); if (K?.aan) gedaan.push(t_('uPost')); if (K?.A.paal && K.palen === K.A.paal) gedaan.push(t_('uPaal')); if (K?.kris) gedaan.push(t_('uKris', {n: K.kris, m: K.A.kristal})); if (s.W?.klaar) gedaan.push(t_('ue_' + s.W.w)); if (s.gerNw) gedaan.push(t_('gerHeb', {n: t_('ger_' + s.gerNw)})); if (goed && Wereldkristal.gedaan(s)) gedaan.push(Wereldkristal.gedaan(s)); if (s.relik && goed) gedaan.push(t_('relHeb', {n: t_('rel_' + s.relik)})); }
  // thuis zijn de cijfers bijzaak: hooguit drie
  const rij = [[t_('uTijd'), tijd(s.duurt || 0)], ...(kr > 0 ? [[t_('krediet'), '+' + nl(kr)]] : []), ...(s.wist ? [[t_('uKennis'), '+' + s.wist]] : []), ...(!goed && s.ov && s.ov.heel < .97 ? [[t_('uPakS'), round((op ? s.ov.heel : .6) * 100) + '%']] : [])].slice(0, 3), vak = (kop, l, leeg, k = '') => `<section class="${k}"><h4>${kop}</h4>${l ? `<div class="ul">${l}</div>` : `<p>${leeg}</p>`}</section>`; let nr = 0; const om = h => h.replace('class="ud', () => `style="--i:${nr++}" class="ud`), db = goed ? dichtbij(s) : '';
  const nv = niveau(); erv = 0; buit_ = {...r.u};
  return `<div class="uk"><h3>${t_(goed ? 'tuThuis' : op ? 'uOp' : 'uDood')}</h3><p class="${goed ? 'uz' : ''}">${goed ? db || t_('tuLicht') : reden}</p>${!goed && !op && s.ov && les(s) ? `<p class="les"><b>${t_('uLes')}.</b> ${les(s)}</p>` : ''}${nv}${goed ? reeks(s) : ''}<dl>${rij.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join('')}</dl></div>
  <div class="ur">${goed ? Pronk.strook(s) : ''}${goed ? Blij.uitslag(s) + (buit.length ? vak(t_('uMee') + (r.x2 ? ` <em>${t_('uDubbel')}</em>` : ''), buit.map(([k, n]) => om(stof(k, n))).join(''), '') : `<section class="ulg"><svg viewBox="0 0 24 24" width="54" height="54" aria-hidden="true"><path d="M9 6V5a3 3 0 016 0v1M6 11a5 5 0 015-5h2a5 5 0 015 5v8a2 2 0 01-2 2H8a2 2 0 01-2-2zM9 14h6v4H9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><p>${t_(gedaan.length ? 'tuLeegOk' : 'tuLeeg')}</p></section>`) + (nieuw.length ? vak(t_('uNieuw'), nieuw.map(i => om(ding(b, i, Smid.s.min[i]))).join(''), '', 'nw') : '') + (gedaan.length ? `<section><h4>${t_('tuGedaan')}</h4><ul>${gedaan.map(q => `<li>${q}</li>`).join('')}</ul></section>` : '')
    : (buit.length ? vak(t_('uVeilig'), buit.map(([k, n]) => stof(k, n)).join(''), '') : '') + (weg.length ? vak(`${t_('uLiggen')} <em>${nl(kg, 1)} kg</em>`, weg.map(([i, n]) => ding(b, i, n, 1)).join(''), '', 'kwijt') + `<p>${t_('uTerug')}</p>` : '') + (buit.length ? '' : vak(weg.length ? t_('uVeilig') : t_('uNietsW'), '', t_('uVeilig0'))) + (gedaan.length ? `<section><h4>${t_('tuGedaan')}</h4><ul>${gedaan.map(q => `<li>${q}</li>`).join('')}</ul></section>` : '')}</div>
  <div class="vk">${s.heen && goed ? `<button class="vol" data-u="heen">${t_('hkVlieg', {n: s.heen.naam.replace(/ \(.*/, '')})}</button>` : ''}<button class="${s.heen && goed ? 'leeg' : 'vol'}" data-u="basis">${t_(goed ? 'uBasis' : 'uBasisD')}</button>${goed ? `<button class="leeg" data-u="verder">${t_(s.opt.reis ? 'uReis' : 'dicht')}</button>` : ''}</div>`;
}
// warme muziek, en alles komt één voor één uit de lander en telt op. Daarna schuift je ervaring vol
const rustig = () => Instel.S.rust || matchMedia('(prefers-reduced-motion:reduce)').matches;
function begin(s, goed) {
  Weet.bij(s, goed);
  const V = document.getElementById('vuit'), hier = () => Veld.v === s && !V.hidden, E = V.querySelector('.uerv'), l = [...V.querySelectorAll('.ud:not(.weg)')], rust = rustig(); let na = 500 + min(14, l.length) * 160;
  if (goed) { setTimeout(() => { if (Veld.v === s) Klank.muziek(1); }, 900); l.forEach((e, i) => { const q = e.querySelector('b'), n = +q.dataset.n, x = q.textContent.slice(String(n).length); if (!rust) q.textContent = '0' + x; if (i < 14) setTimeout(() => { if (!hier()) return; Klank.stap(.8); if (!rust) tel(q, n, x, hier); }, 560 + i * 160); else q.textContent = n + x; }); } else na = 700;
  if (E && !rust) { const u = E.querySelector('u'); u.style.transition = 'none'; u.style.width = E.dataset.van * 100 + '%'; setTimeout(() => { if (!hier()) return; u.style.transition = ''; u.style.width = E.dataset.tot * 100 + '%'; E.classList.add('vult'); }, na); }
}
function tel(e, n, x, hier) { const t0 = performance.now(), duur = min(700, 160 + n * 40), f = t => { const k = min(1, max(0, (t - t0) / duur)); e.textContent = round(n * k) + x; if (k < 1 && hier()) requestAnimationFrame(f); else e.textContent = n + x; }; requestAnimationFrame(f); }
// voor Wolkenvaart: dezelfde ervaringsbalk, en de buit die straks op je basis naar de silo vliegt
const reus = u => { const h = niveau(); erv = 0; buit_ = {...u}; return h; };
// dood: geen scherm, je wordt wakker op je basis (ontwaak.js). Je buit uit de lander vliegt daar gewoon binnen
const stil = (s, r) => { Weet.bij(s, false); erv = 0; buit_ = {...r.u}; };
return {html, begin, stil, mee, reus, tel, stof};
})();
