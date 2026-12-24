// Hoe de telefoon ligt. Landingen speel je horizontaal: houdt iemand de telefoon rechtop, dan draait het spel zelf een kwartslag.
// De basis (recht) blijft zoals je je telefoon vasthoudt, want daar kijk je even in met één hand.
const Scherm = (() => {
const vinger = matchMedia('(pointer:coarse)'); let spel = false, op = false;
const kantel = () => spel && !op && vinger.matches && innerHeight > innerWidth;
const W = () => kantel() ? innerHeight : innerWidth, H = () => kantel() ? innerWidth : innerHeight;
// vingerpositie omrekenen naar het gedraaide beeld
const xy = e => kantel() ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY];
// een korte aanwijzing om de telefoon te draaien. Er wordt niets mee tegengehouden en hij gaat vanzelf weg, ook zodra je echt draait
let vorig = false, dt = 0;
function draai(plat) {
  let e = document.getElementById('draai'); if (!e) { e = document.createElement('div'); e.id = 'draai'; e.setAttribute('role', 'status'); document.body.append(e); }
  e.className = plat ? 'plat' : 'recht'; e.innerHTML = `<div><svg viewBox="0 0 80 80" width="112" height="112" aria-hidden="true"><path class="dp" d="M13 40a27 27 0 0127-27M40 13l-8-6M40 13l-7 8" /><g><rect x="27" y="17" width="26" height="46" rx="5"/><path d="M37 57h6"/></g></svg><b>${BT.t(plat ? 'drPlat' : 'drRecht')}</b></div>`; e.hidden = false;
  clearTimeout(dt); dt = setTimeout(weg, plat ? 3000 : 2200);
}
const weg = () => { const e = document.getElementById('draai'); clearTimeout(dt); if (e) e.hidden = true; };
// even wachten: bij het openen van de basis wisselt de stand twee keer in hetzelfde moment, en op Android draait het scherm vaak zelf al
let kt = 0; const kijk = () => { clearTimeout(kt); kt = setTimeout(() => { const nu = kantel(); if (nu === vorig) return; vorig = nu; if (nu) draai(true); else if (op && innerHeight > innerWidth) draai(false); else weg(); }, spel && !op ? 350 : 40); };
function zet() { kijk(); const b = document.body.classList, s = document.documentElement.style; b.toggle('kantel', kantel()); b.toggle('liggend', spel && W() > H() && H() < 620); s.setProperty('--sw', W() + 'px'); s.setProperty('--sh', H() + 'px'); }
addEventListener('resize', zet, true); vinger.addEventListener?.('change', zet);
// op Android kan het scherm echt draaien; lukt dat niet, dan doet de kanteling hierboven het werk
async function aan() { spel = true; op = false; zet(); if (!vinger.matches) return; try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({navigationUI: 'hide'}); await slot(); } catch {} }
const slot = async () => { try { if (op) screen.orientation.unlock(); else if (spel) await screen.orientation.lock('landscape'); } catch {} };
// aan: de basis is open. uit: een landing mag weer kantelen
// Wie in Instellingen voor een platte basis koos, hoeft nooit te draaien
const plat = () => { try { return !!JSON.parse(localStorage.getItem('sterren.instel') || '{}').plat; } catch { return false; } };
function recht(a) { a = !!a && !plat(); if (op === a) return; op = a; zet(); slot(); dispatchEvent(new Event('resize')); }
function uit() { if (!spel) return; spel = false; op = false; zet(); try { screen.orientation.unlock(); } catch {} try { if (document.fullscreenElement) document.exitFullscreen(); } catch {} dispatchEvent(new Event('resize')); }
return {aan, uit, recht, draai, weg, W, H, xy, kantel, get spel() { return spel; }, get op() { return op; }};
})();
