// Per gasreus één eigen handeling. Elke handeling levert iets op wat je nergens anders krijgt, en je leert hem door te kijken: goud betekent hier moet je zijn.
// Jupiter: vang een bliksem. Wees bij de inslag in de gouden ring om de kooi: tien tellen lang houdt je geladen romp de druk van de volgende laag tegen.
// Saturnus: surf op de straalstroom van de zeshoek. Blijf je erin, dan gaan er vlak voor je mineralen open.
// Uranus: een kougolf legt ijs op je toestel. Schud het eraf door heen en weer te sturen, dan vang je de splinters als methaanijs. Wacht je te lang, dan kost het romp.
// Neptunus: ga op de rug van het reuzendier zitten. Hij duikt met je naar een laag die je zelf niet haalt en brengt je weer terug. Zolang je bij hem bent, houdt hij de druk weg.
// Alleen rekenwerk, zonder beeld: de bots gebruiken dit ook.
const ReusDaad = (() => {
const {min, max, abs, sin, cos, sign} = Math, meld = (s, k, x) => { if (s.gebeurt.length < 28) s.gebeurt.push(k, x); }, RING = 38;
// ---- bliksem: hoe ver naast de kooi je nog wordt opgeladen
function bliksem(s, d, R) { if (s.b !== 'Jupiter' || d < R || d > R + RING) return false; s.lading = 10; s.st = 1; s.v = min(112, s.v + 14); meld(s, 'lading', 1); return true; }
function kou(s, dt, d) {
  s.kt -= dt; if (!s.kou) { if (d > .03 && s.kt <= 0) { s.kou = {t: 0, n: 0, r: 0}; meld(s, 'kou', 0); } return; }
  const q = s.kou, taai = 1 - .28 * s.dl.schild; q.t += dt; if (!q.klaar) s.ijs = min(1, s.ijs + dt * .3 * taai);
  const r = abs(s.jx) > .55 ? sign(s.jx) : 0; if (r && r !== q.r) { if (q.r) { q.n++; s.ijs = max(0, s.ijs - .3); meld(s, 'schud', q.n); } q.r = r; }
  if (!q.klaar && q.n >= 3 && s.ijs < .35) { q.klaar = 1; for (let i = 0; i < 2; i++) ReusDiep.buit(s, 'methaanijs'); s.st = 1; meld(s, 'los', 0); }
  if (!q.klaar && q.t > 9) { q.klaar = 1; s.romp -= .16 * taai; s.schok = 1; meld(s, 'bevroren', 0); }
  if (q.klaar) { s.ijs = max(0, s.ijs - dt * .5); if (!s.ijs) { s.kou = null; s.kt = 20 + 6 * sin(s.t); } } }
function surf(s, dt, d) { const f = s.wnd.f; if (f > .35 && d > .02) { s.surf += dt; s.v = min(104, s.v + 9 * f * dt); if (s.surf > 4.5) { s.surf = 0; s.surfs++; s.st = min(1, s.st + .3); const i = ReusLagen.laag(s.b, d), hx = sin(s.psi), hz = cos(s.psi); ReusDiep.strook(s, i, s.x + hx * 210, s.y + s.vy * 2.4, s.z + hz * 210, s.psi, i > 2 ? 1 : 2, false); meld(s, 'surf', min(5, s.surfs)); } } else s.surf = max(0, s.surf - dt * 1.5); }
function tik(s, dt, d) { if (s.lading > 0 && (s.lading -= dt) <= 0) { s.lading = 0; meld(s, 'ontladen', 0); } s.mee = max(0, s.mee - dt); if (s.b === 'Uranus') kou(s, dt, d); else if (s.b === 'Saturn') surf(s, dt, d); }
// de druk telt niet als je geladen bent of bij het dier hangt
const veilig = s => s.lading > 0 || s.mee > 0;
// ---- meeliften: naar welke diepte het dier duikt. De eerste laag die jouw romp zelf niet aankan
function liftDoel(s) { const Q = ReusLagen.L[s.b], g = Q.g[s.romp0]; let i = Q.top.findIndex((t, i) => t + Q.dik(i) * .5 > g); if (i < 0) i = Q.n - 1; return -(Q.top[i] + Q.dik(i) * .55) * 1000; }
return {tik, bliksem, veilig, liftDoel, RING};
})();
