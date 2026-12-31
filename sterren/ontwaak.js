// Doodgaan op een planeet: kort zwart, en je wordt wakker op je basis, naast de koepel (wens Thijmen, 25 dec). Nooit meer bij de lander, en geen scherm dat je moet wegtikken.
// Eén kaartje zegt wat er gebeurde en wat er nog ligt. Het houdt niets tegen en gaat vanzelf weg. Wat al in de lander lag, vliegt de basis binnen.
const Ontwaak = (() => {
const $ = i => document.getElementById(i), t_ = BT.t, {min, max, PI} = Math; let bezig = false, vl = null, kaart = null, tk = 0;
Object.assign(BT.N, {owLig: ['Je rugzak ligt nog op {n}.', 'Your backpack is still on {n}.'], owNiets: ['Je rugzak was leeg.', 'Your backpack was empty.'], owVeilig: ['Wat in je lander lag, is thuis.', 'What was in your lander is home.']});
const st = document.createElement('style'); st.textContent = `#owvlak{position:fixed;inset:0;z-index:70;background:#000;opacity:0;pointer-events:none;transition:opacity .55s}#owvlak.aan{opacity:1;pointer-events:auto}#owvlak.uit{transition-duration:1s}
#owk{position:absolute;z-index:30;left:50%;top:calc(var(--t,10px) + 62px);transform:translateX(-50%);width:max-content;max-width:min(88vw,430px);box-sizing:border-box;padding:12px 16px;border-radius:16px;background:#0b1b20f2;color:#eef4ec;text-align:left;font-size:15px;line-height:1.35;pointer-events:none;transition:opacity .6s}#owk.weg{opacity:0}body.liggend #owk{left:calc(var(--l,0px) + 158px);top:calc(var(--t,0px) + 10px);transform:none;max-width:min(430px,calc(100% - 363px))}/* plat: tussen Overzicht en de knoppen rechts */#owk b{display:block;font-size:17px;margin-bottom:2px}#owk p{margin:0;color:#b9c9c4}#owk div{display:flex;gap:8px;margin:8px 0 2px}#owk div span{display:grid;justify-items:center;font-size:13px;color:#b9c9c4;opacity:.8}#owk img{width:38px;height:38px;object-fit:contain;filter:saturate(.6)}`; document.head.append(st);
const zwart = a => { vl ??= (() => { const e = document.createElement('div'); e.id = 'owvlak'; e.setAttribute('aria-hidden', 'true'); document.body.append(e); return e; })(); void vl.offsetWidth; vl.classList.toggle('aan', !!a); vl.classList.toggle('uit', !a); };
// s: de landing die voorbij is, b: de modeldoos, u: wat er in de lander lag, tas: wat er bleef liggen
function naar(s, App, b, {reden, u, tas}) {
  if (bezig) return; bezig = true; const l = Object.entries(tas).filter(q => q[1] > 0).sort((x, y) => Mineralen.raar(y[0]) - Mineralen.raar(x[0])), plaat = l.slice(0, 5).map(([i, n]) => `<span><img src="${Mineralen.plaatje(b, i)}" alt="${Mineralen.L[i].n}">${n}</span>`).join(''), n = s.p.naam.replace(/ \(.*/, ''), veilig = Object.values(u).some(q => q > 0);
  const html = `<b>${reden}</b><p>${l.length ? t_('owLig', {n: s.p.wereld === 'Moon' ? t_('uMaan') : n}) : t_('owNiets')}${veilig ? ' ' + t_('owVeilig') : ''}</p>${plaat ? `<div>${plaat}</div>` : ''}`; zwart(1);
  setTimeout(() => { if (Veld.v === s) App.naarBasis(); const t0 = performance.now(), kijk = () => { const klaar = !$('basis').hidden && Basis.sc && $('laad').hidden; if (!$('laad').hidden && !$('basis').hidden) vl.classList.remove('aan'); // de basis moet nog geladen worden: laat het laadscherm zien
      if (!klaar && performance.now() - t0 < 60000) { if (!$('opening').hidden) return eind(''); return setTimeout(kijk, 80); } wakker(html); }; kijk(); }, 600);
}
const eind = () => { bezig = false; zwart(0); };
function wakker(html) {
  // tijdens de basisles en het rondje na je eerste tocht (les4) blijft het overzicht staan, want daar wijst het handje de weg
  const les = (Smid.s.les2 | 0) <= 4 || Smid.s.les4 > 0; if (!les && !Basis.tab && !window.Plan?.aan) { Basis.stap(true); const s = BasisLoop.s; if (s) s.ligt = 1; } else if (BasisLoop.aan) Basis.stap(false); weg(); kaart = document.createElement('div'); kaart.id = 'owk'; kaart.setAttribute('role', 'status'); kaart.innerHTML = html; $('basis').append(kaart); const k = kaart; clearTimeout(tk); tk = setTimeout(() => k === kaart && weg(), les ? 5000 : 7500); eind(); navigator.vibrate?.([20, 60, 20]);
}
function weg() { const k = kaart; kaart = null; if (!k) return; k.classList.add('weg'); setTimeout(() => k.remove(), 650); }
// opstaan: van liggend naar staand, in anderhalve tel. Loop je al, dan sta je meteen (basisloop.js)
function sta(s, ik, dt) { if (!(s.ligt > 0)) return; s.ligt = max(0, s.ligt - dt / (Math.hypot(s.jx, s.jy) > .2 ? .35 : 1.5)); const k = s.ligt * s.ligt * (3 - 2 * s.ligt); ik.rotation.order = 'YXZ'; ik.rotation.x = -PI / 2 * k; ik.position.y += .3 * k; ik.been[0].rotation.x -= .7 * Math.sin(k * PI); ik.arm[1].rotation.x -= .9 * Math.sin(k * PI); }
return {naar, sta, weg, get bezig() { return bezig; }};
})();
