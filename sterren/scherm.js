// Horizontaal spelen. Houdt iemand de telefoon rechtop (of staat de schermvergrendeling aan), dan draait het spel zelf een kwartslag.
const Scherm = (() => {
const vinger = matchMedia('(pointer:coarse)'); let spel = false;
const kantel = () => spel && vinger.matches && innerHeight > innerWidth;
const W = () => kantel() ? innerHeight : innerWidth, H = () => kantel() ? innerWidth : innerHeight;
// vingerpositie omrekenen naar het gedraaide beeld
const xy = e => kantel() ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY];
function zet() { const b = document.body.classList, s = document.documentElement.style; b.toggle('kantel', kantel()); b.toggle('liggend', spel && W() > H() && H() < 620); s.setProperty('--sw', W() + 'px'); s.setProperty('--sh', H() + 'px'); }
addEventListener('resize', zet, true); vinger.addEventListener?.('change', zet);
// op Android kan het scherm echt draaien; lukt dat niet, dan doet de kanteling hierboven het werk
async function aan() { spel = true; zet(); if (!vinger.matches) return; try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({navigationUI: 'hide'}); await screen.orientation.lock('landscape'); } catch {} }
function uit() { if (!spel) return; spel = false; zet(); try { screen.orientation.unlock(); } catch {} try { if (document.fullscreenElement) document.exitFullscreen(); } catch {} dispatchEvent(new Event('resize')); }
return {aan, uit, W, H, xy, kantel, get spel() { return spel; }};
})();
