// Hoe de telefoon ligt. Landingen speel je horizontaal: houdt iemand de telefoon rechtop, dan draait het spel zelf een kwartslag.
// De basis ligt net zo: je draait je telefoon dus niet meer om tussen thuis en een landing.
const Scherm = (() => {
const vinger = matchMedia('(pointer:coarse)'); let spel = false, op = false;
const kantel_ = () => spel && !op && vinger.matches && innerHeight > innerWidth;
// Op het beginscherm van een iPhone meldt Safari het scherm soms te kort (precies de statusbalk mist), terwijl het web wel tot de onderrand loopt: dan bleef daar een zwarte strook.
// Alleen daar rekenen we met het echte scherm. Android en Safari met balken kennen navigator.standalone niet of zeggen false
// Soms klopt innerHeight wel, maar tekent Safari toch maar tot de hoogte van het document (clientHeight): op Thijmens foto 812 van de 874 punten. Daarom telt de kleinste van de twee
const laag = () => Math.min(innerHeight, document.documentElement.clientHeight || innerHeight);
const hoog = () => { const h = innerHeight; if (navigator.standalone !== true || innerWidth > h) return h; const s = Math.max(screen.width, screen.height), k = s - laag(); return k > 0 && k <= 70 ? s : h; };
// Bekende fout in iOS 26 (WebKit 301108): een app op het beginscherm krijgt te weinig hoogte zolang de pagina niet hoger is dan het zichtbare deel. Daarom blijft de pagina
// staand altijd zo hoog als het scherm. Niet uitzetten zodra de hoogte klopt: dan valt hij meteen weer terug
const langer = () => { if (navigator.standalone !== true || innerWidth > innerHeight) return false; const k = Math.max(screen.width, screen.height) - laag(); return k >= 0 && k <= 70; };
// De maat opvragen dwingt de telefoon om de hele pagina opnieuw uit te rekenen, en het spel vraagt hem tientallen keren per beeld (gemeten: 12% van alle rekentijd tijdens lopen).
// Daarom onthouden we hem. Hij vervalt bij draaien, een andere maat, volledig scherm en een wissel van stand; en voor de zekerheid elke tel, want iOS meldt niet elke wijziging
let maat = null, mt = 0; const vers = () => { maat = null; }, meet = () => { const n = performance.now(); if (maat && n - mt < 1000) return maat; mt = n; const k = kantel_(), h = hoog(), b = innerWidth; return maat = {k, W: k ? h : b, H: k ? b : h, b}; };
const kantel = () => meet().k, W = () => meet().W, H = () => meet().H;
for (const e of ['resize', 'orientationchange', 'pageshow', 'fullscreenchange', 'visibilitychange']) addEventListener(e, vers, true); self.visualViewport?.addEventListener('resize', vers); vinger.addEventListener?.('change', vers);
// de rand waar het cameragat en de thuisbalk zitten, zoals het spel hem ziet (dus al gedraaid): [links, rechts, boven, onder]
let zone = null; const vz = () => { if (zone) return zone; const v = document.getElementById('veld'); if (!v) return [0, 0, 0, 0]; let e = document.getElementById('vzone'); if (!e) { e = document.createElement('i'); e.id = 'vzone'; e.hidden = true; e.style.cssText = 'padding:var(--t) var(--r) var(--b) var(--l)'; v.append(e); } const c = getComputedStyle(e), n = k => parseFloat(c[k]) || 0; return zone = [n('paddingLeft'), n('paddingRight'), n('paddingTop'), n('paddingBottom')]; };
// vingerpositie omrekenen naar het gedraaide beeld
const xy = e => kantel() ? [e.clientY, meet().b - e.clientX] : [e.clientX, e.clientY];
// waar een onderdeel staat, zoals het spel het ziet: draait het spel zelf een kwartslag, dan geeft de browser nog de plek op het echte scherm
const vak = e => { const r = e.getBoundingClientRect(); if (!kantel()) return r; const b = meet().b; return {left: r.top, right: r.bottom, top: b - r.right, bottom: b - r.left, width: r.height, height: r.width, x: r.top, y: b - r.right}; };
// Opmaakregels voor 'liggend' kijken naar het echte scherm. Draait het spel zelf, dan zetten we ze op wat je ziet, en daarna weer terug
const REGELS = new Map();
function regels() {
  const k = kantel(), w = W(), h = H(); if (!k && !REGELS.size) return;
  const na = (l, d) => { for (const r of l) if (r.media && r.cssRules) { const m = REGELS.get(r) ?? r.media.mediaText; if (/orientation/.test(m)) { if (k) { REGELS.set(r, m); const ja = m.split(',').some(q => (!/portrait/.test(q)) && [...q.matchAll(/(min|max)-(width|height):\s*([\d.]+)px/g)].every(([, a, b, n]) => a === 'min' ? (b === 'width' ? w : h) >= +n : (b === 'width' ? w : h) <= +n)); const t = ja ? 'all' : 'not all'; if (r.media.mediaText !== t) r.media.mediaText = t; } else if (r.media.mediaText !== m) r.media.mediaText = m; } else if (d < 2) na(r.cssRules, d + 1); } };
  for (const b of document.styleSheets) { let l; try { l = b.cssRules; } catch { continue; } if (l) na(l, 0); } if (!k) REGELS.clear();
}
// een korte aanwijzing om de telefoon te draaien. Er wordt niets mee tegengehouden en hij gaat vanzelf weg, ook zodra je echt draait
let vorig = false, dt = 0;
function draai(plat) {
  let e = document.getElementById('draai'); if (!e) { e = document.createElement('div'); e.id = 'draai'; e.setAttribute('role', 'status'); document.body.append(e); }
  e.className = plat ? 'plat' : 'recht'; e.innerHTML = `<div><svg viewBox="0 0 80 80" width="112" height="112" aria-hidden="true"><path class="dp" d="M13 40a27 27 0 0127-27M40 13l-8-6M40 13l-7 8" /><g><rect x="27" y="17" width="26" height="46" rx="5"/><path d="M37 57h6"/></g></svg><b>${BT.t(plat ? 'drPlat' : 'drRecht')}</b></div>`; e.hidden = false;
  clearTimeout(dt); dt = setTimeout(weg, plat ? 3000 : 2200);
}
const weg = () => { const e = document.getElementById('draai'); clearTimeout(dt); if (e) e.hidden = true; };
// even wachten: bij het openen van de basis wisselt de stand twee keer in hetzelfde moment, en op Android draait het scherm vaak zelf al
let kt = 0; const kijk = () => { clearTimeout(kt); kt = setTimeout(() => { vers(); const nu = kantel(); if (nu === vorig) return; vorig = nu; if (nu) draai(true); else if (op && innerHeight > innerWidth) draai(false); else weg(); }, spel && !op ? 350 : 40); };
function zet() { zone = null; vers(); setTimeout(() => { zone = null; vers(); }, 400); kijk(); document.documentElement.classList.toggle('langer', langer()); vers(); /* 'langer' verandert de hoogte */ const b = document.body.classList, s = document.documentElement.style; b.toggle('kantel', kantel()); b.toggle('liggend', spel && W() > H() && H() < 620); s.setProperty('--sw', W() + 'px'); s.setProperty('--sh', H() + 'px'); s.setProperty('--kort', hoog() - laag() + 'px'); regels(); }
addEventListener('resize', zet, true); addEventListener('pageshow', () => setTimeout(zet, 300)); addEventListener('scroll', () => { if (document.documentElement.classList.contains('langer') && (scrollY || scrollX)) scrollTo(0, 0); }); vinger.addEventListener?.('change', zet);
// op Android kan het scherm echt draaien; lukt dat niet, dan doet de kanteling hierboven het werk
async function aan() { spel = true; op = false; zet(); if (!vinger.matches) return; try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({navigationUI: 'hide'}); await slot(); } catch {} }
const slot = async () => { try { if (op) screen.orientation.unlock(); else if (spel) await screen.orientation.lock('landscape'); } catch {} };
// de basis riep dit aan om rechtop te mogen staan. Alles is nu liggend, dus er valt niets meer om te zetten
function recht() { if (!op) { regels(); return; } /* opmaak die pas na het begin geladen is, ligt dan ook goed */ op = false; zet(); slot(); dispatchEvent(new Event('resize')); }
function uit() { if (!spel) return; spel = false; op = false; zet(); try { screen.orientation.unlock(); } catch {} try { if (document.fullscreenElement) document.exitFullscreen(); } catch {} dispatchEvent(new Event('resize')); }
return {aan, uit, recht, draai, weg, W, H, vz, xy, vak, kantel, get spel() { return spel; }, get op() { return op; }};
})();
