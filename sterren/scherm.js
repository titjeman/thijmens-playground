// Hoe de telefoon ligt. Landingen speel je horizontaal: houdt iemand de telefoon rechtop, dan draait het spel zelf een kwartslag.
// De basis (recht) blijft zoals je je telefoon vasthoudt, want daar kijk je even in met één hand.
const Scherm = (() => {
const vinger = matchMedia('(pointer:coarse)'); let spel = false, op = false;
const kantel = () => spel && !op && vinger.matches && innerHeight > innerWidth;
const W = () => kantel() ? innerHeight : innerWidth, H = () => kantel() ? innerWidth : innerHeight;
// vingerpositie omrekenen naar het gedraaide beeld
const xy = e => kantel() ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY];
function zet() { const b = document.body.classList, s = document.documentElement.style; b.toggle('kantel', kantel()); b.toggle('liggend', spel && W() > H() && H() < 620); s.setProperty('--sw', W() + 'px'); s.setProperty('--sh', H() + 'px'); }
addEventListener('resize', zet, true); vinger.addEventListener?.('change', zet);
// op Android kan het scherm echt draaien; lukt dat niet, dan doet de kanteling hierboven het werk
async function aan() { spel = true; op = false; zet(); if (!vinger.matches) return; try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({navigationUI: 'hide'}); await slot(); } catch {} }
const slot = async () => { try { if (op) screen.orientation.unlock(); else if (spel) await screen.orientation.lock('landscape'); } catch {} };
// aan: de basis is open. uit: een landing mag weer kantelen
// Wie in Instellingen voor een platte basis koos, hoeft nooit te draaien
const plat = () => { try { return !!JSON.parse(localStorage.getItem('sterren.instel') || '{}').plat; } catch { return false; } };
function recht(a) { a = !!a && !plat(); if (op === a) return; op = a; zet(); slot(); dispatchEvent(new Event('resize')); }
function uit() { if (!spel) return; spel = false; op = false; zet(); try { screen.orientation.unlock(); } catch {} try { if (document.fullscreenElement) document.exitFullscreen(); } catch {} dispatchEvent(new Event('resize')); }
return {aan, uit, recht, W, H, xy, kantel, get spel() { return spel; }, get op() { return op; }};
})();
