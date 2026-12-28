// Wat misging op dit toestel: de laatste 20 fouten met versienummer. Er gaat niets vanzelf weg; alleen als de speler zelf een mail verstuurt.
// Dit bestand laadt als eerste, zodat het ook fouten in de andere bestanden ziet. BT bestaat dan nog niet, dus teksten pas opvragen als er iets getoond wordt.
const Fouten = (() => {
// THIJMEN: zet tussen de aanhalingstekens het mailadres waar meldingen heen moeten. Leeg = de speler moet zelf een ontvanger invullen.
const MAIL = '';
const K = 'sterren.fouten', MAX = 20, V = /[?&]v=(\w+)/.exec(document.currentScript?.src || '')?.[1] || '?';
// Een oude index.html met nieuwe scripts? Dat kon de service worker van versie 69 en ouder doen bij traag bereik. Eén keer opruimen en opnieuw beginnen.
try { if (!window.BOUW && navigator.serviceWorker?.controller && !sessionStorage.getItem('sterren.meng')) { sessionStorage.setItem('sterren.meng', '1'); caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('sterren-')).map(k => caches.delete(k)))).finally(() => location.reload()); } } catch {}
let bezig = false;
const lijst = () => { try { const l = JSON.parse(localStorage.getItem(K)); return Array.isArray(l) ? l.filter(q => q && typeof q.m === 'string') : []; } catch { return []; } };
// plekken in de code zonder webadres en zonder alles achter het vraagteken
const kort = s => String(s || '').replace(/(?:https?|capacitor|blob):[^\s)]*/g, u => u.replace(/\?[^:]*/, '').replace(/^.*\//, ''));
function zet(x, bij = '') {
  if (bezig) return; bezig = true;
  try {
    const m = kort((bij ? bij + ': ' : '') + (x?.message ?? x)).slice(0, 200), w = kort(x?.stack).split('\n').filter(r => /\.js|:\d+/.test(r) && !r.includes(m)).slice(0, 4).map(r => r.trim()).join(' < ').slice(0, 320);
    // dezelfde fout nog eens? Dan tellen, anders verdringt één fout per beeld alle andere
    const l = lijst(), i = l.findIndex(q => q.m === m && q.v === V), oud = i < 0 ? null : l.splice(i, 1)[0];
    l.push({t: new Date().toISOString().slice(0, 16), v: V, m, w: w || oud?.w || '', n: (oud?.n || 0) + 1}); localStorage.setItem(K, JSON.stringify(l.slice(-MAX)));
  } catch {} bezig = false;
}
addEventListener('error', e => { if (e.message) zet(e.error || e.message, e.error ? '' : kort(e.filename) + ':' + e.lineno); });
addEventListener('unhandledrejection', e => zet(e.reason, 'belofte'));
// opgevangen fouten (zoals een landing die niet lukte) gaan via console.warn of console.error met de fout erbij
for (const k of ['warn', 'error']) { const o = console[k].bind(console); console[k] = (...a) => { o(...a); const f = a.find(q => q instanceof Error); if (f) zet(f, a.filter(q => typeof q === 'string').join(' ').slice(0, 40)); }; }
const versie = () => BT.t('fmVersie', {v: V});
// nieuwste bovenaan. Een maillink mag niet te lang worden, dus wat niet past valt af
function tekst(max = 1e5) {
  const l = lijst().reverse(); let u = `${BT.t('fmVraag')}\n\n\n---\n${versie()}\n${navigator.userAgent}\n${innerWidth}x${innerHeight} @${devicePixelRatio}, ${navigator.language}\n` + (l.length ? '' : BT.t('fmGeen'));
  for (const q of l) { const r = `\n${q.t} v${q.v}${q.n > 1 ? ` ${q.n}x` : ''} ${q.m}${q.w ? '\n  ' + q.w : ''}\n`; if (encodeURIComponent(u + r).length > max) break; u += r; }
  return u;
}
const link = () => `mailto:${MAIL}?subject=${encodeURIComponent('Sterrenscanner ' + versie())}&body=${encodeURIComponent(tekst(1700))}`;
const html = () => `<div class="fm"><a class="leeg" href="mailto:" data-fm="mail">${BT.t('fmKnop')}</a><button class="leeg" data-fm="kopie">${BT.t('fmKopie')}</button><p>${BT.t('fmUitleg')}</p><p class="fmv">${versie()}</p></div>`;
document.addEventListener('click', async e => {
  const b = e.target.closest?.('[data-fm]'); if (!b) return;
  if (b.dataset.fm === 'mail') { b.href = link(); return; }
  let ok = false; try { await navigator.clipboard.writeText(tekst()); ok = true; } catch {} b.textContent = BT.t(ok ? 'fmOk' : 'fmNiet');
}, true);
return {zet, lijst, tekst, link, html, V};
})();
