// Lopen, springen en rijden: alles wat bepaalt hoe je beweegt. veld.js roept elke tel Stappen.tik aan.
// Vier regels: je komt op gang en remt af, je glijdt langs rotsen in plaats van vast te lopen,
// je houdt je vaart in een sprong, en een tik op Spring telt ook als je net nog in de lucht bent.
const Stappen = (() => {
const {min, max, sin, cos, hypot, atan2, exp, abs, sqrt} = Math;
const STRAAL = .45, RAND = 136, STEIL = 1.5;
const naar = (a, b, dt, tau) => a + (b - a) * (1 - exp(-dt / tau));
const hoek = a => atan2(sin(a), cos(a));
// van slenteren naar rennen zonder sprong ertussen (meter per seconde)
const tempo = j => j < .08 ? 0 : 1.2 + 5.2 * ((j - .08) / .92) ** 1.35;
const MENS = .8; // Thijmen, 27 december: rennen moet menselijk ogen. Alles in dit spel is afgesteld op het oude tempo; wie buiten dit bestand naar je snelheid kijkt, krijgt hem daarom omgerekend
const VOL = 7; // zoveel tellen kun je sprinten

// alles waar je niet doorheen kunt: [x, z, straal]
function hindernissen(s) {
  // kleine stenen zijn geen muur: daar stap je overheen (zie stenen). Planten en gebouwen staan vast (vierde waarde)
  const l = s.tun ? [] : [[0, 0, 2.9]]; if (!s.tun) for (const q of s.blok) if ((q[2] >= 1 || q[3]) && !(q[4] && s.y > q[4])) { const dx = q[0] - s.x, dz = q[1] - s.z; if (dx * dx + dz * dz < (q[2] + 2) ** 2) l.push(q); }
  for (const q of s.dk) if (!q.weg && (q.s === 'plaats' && !q.q.open || q.s === 'keus' && q.q.v === 'kei')) l.push([q.x, q.z, q.straal_ || 2.1]);
  return l;
}

// hoe hoog de steen onder je voeten is
function stenen(s) { if (s.tun) return 0; let h = 0; for (const q of s.blok) if (q[2] < 1 && !q[3]) { const dx = s.x - q[0], dz = s.z - q[1], d = dx * dx + dz * dz, r = q[2] * 1.15; if (d < r * r) h = max(h, sqrt(1 - d / (r * r)) * q[2] * .72); } return h; }

// duw de speler naar de rand en haal alleen de vaart tegen de rots in weg: zo glijd je erlangs
function duw(s, l) {
  for (const [bx, bz, r] of l) {
    const dx = s.x - bx, dz = s.z - bz, d = hypot(dx, dz), R = r + (r < 2.9 ? STRAAL * .5 : 0);
    if (d >= R) continue;
    const nx = d > .001 ? dx / d : 1, nz = d > .001 ? dz / d : 0, in_ = s.wx * nx + s.wz * nz;
    const uit = min(R - d, .35); s.x += nx * uit; s.z += nz * uit;
    if (in_ < 0) { s.wx -= in_ * nx; s.wz -= in_ * nz; }
  }
}

// te steil? dan schuif je langs de helling
function helling(s) {
  const e = .35, gx = (s.H(s.x + e, s.z) - s.H(s.x - e, s.z)) / (2 * e), gz = (s.H(s.x, s.z + e) - s.H(s.x, s.z - e)) / (2 * e), g = hypot(gx, gz);
  if (g < .01) return 1;
  const op = (s.wx * gx + s.wz * gz) / g;
  if (g > STEIL && op > 0 && s.op) { s.wx -= op * gx / g; s.wz -= op * gz / g; }
  const v = hypot(s.wx, s.wz) || 1;
  return 1 - min(.2, max(0, op / v * g * .2)); // bergop gaat langzamer
}

// Een sprong is kort en strak: je raketrugzak helpt omhoog en drukt je ook weer naar beneden. Hoe lager de zwaartekracht, hoe hoger en langer.
// Laat je de knop snel los, dan wordt het een klein sprongetje.
// Echte sprong: de afzet van thuis (45 cm hoog) onder de zwaartekracht van hier. Twee uitzonderingen, omdat het niet anders kan:
// boven 6 meter remmen je stuurraketjes (op een planetoïde zou je anders wegvliegen), en in een grot stoot je je hoofd.
function spring(s) { const h = min(s.tun ? 1.4 : 6, Metingen.sprong(s.g)) * (s.kg > s.max ? .55 : 1); s.op = false; s.hop = false; s.wil = 0; s.gs = s.g; s.vy = Math.sqrt(2 * s.g * h); s.sp = true; s.knop = 0; }
// true als je nu mag springen; anders onthoudt het spel je tik even
function wil(s) { if (s.op || s.hop) return true; s.wil = .3; return false; }

// ---------------------------------------------------------------- de camera komt vanzelf achter je, zodat je met één duim kunt spelen
// Loop je schuin vooruit, dan stuurt de duim zelf al (zie 'mee' in tik). Loop je opzij of naar de camera toe, dan zag je niet waar je heen ging: na een tel draait de camera daarom zacht achter je.
// Je blijft ondertussen gewoon dezelfde kant op lopen: s.kr is het verschil tussen waar de camera kijkt en waar je duim voor gold. Beweeg je de duim duidelijk een andere kant op, dan geldt weer het beeld dat je ziet.
// Niet als je zelf kijkt, en niet als je voor een jager wegloopt: dan wil je hem juist blijven zien.
function volg(s, dt, j, jx, jy, vaart) {
  const st = atan2(jx, jy), kijkt = s.houd || s.hk || s.kijkop;
  if (j < .08 || s.kr != null && abs(hoek(st - s.kst)) > .7) { s.kr = null; s.kt = 0; }
  if (s.camVrij) { s.kr = null; s.kt = 0; vrij(s, dt, kijkt); return; } s.camD = null;
  if (kijkt) { s.kt = -.6; s.kv = 0; return; } if (j < .3 || vaart < .7) { s.kt = min(s.kt || 0, 0); s.kv = 0; return; } s.kt = (s.kt || 0) + dt;
  const vlucht = s.ex?.j?.st === 'jaagt' && jy < .2; if (s.kt < .9 || vlucht) { s.kv = 0; return; }
  if (s.kr == null) { if (abs(st) < 1.05) return; s.kr = 0; s.kst = st; s.kv = 0; }
  const d = hoek(s.draai - s.yaw); s.kv = naar(s.kv || 0, max(-1.9, min(1.9, d * 1.8)), dt, .28); const dy = s.kv * dt; s.yaw += dy; s.kr -= dy;
}
// tijdens het boren (s.camVrij): één keer een kant kiezen waar niets tussen de camera en jou staat, met de boor in beeld, en daarna met rust laten
function vrij(s, dt, kijkt) {
  if (s.camD == null) { const e = s.ex, bx = e?.x ?? s.x, bz = e?.y ?? s.z, nb = hypot(bx - s.x, bz - s.z) < 9 ? atan2(bx - s.x, bz - s.z) : null; let bs = 1e9;
    for (let i = 0; i < 24; i++) { const a = s.yaw + i * Math.PI / 12, X = sin(a), Z = cos(a); let f = abs(hoek(a - s.yaw)) * .5; if (nb != null) f += abs(abs(hoek(nb - a)) - .55) * 1.2;
      for (const q of [...s.blok, [bx, bz, 1.6]]) { const dx = s.x - q[0], dz = s.z - q[1], l = dx * X + dz * Z, z = abs(dx * Z - dz * X); if (q[2] > .6 && l > 0 && l < 6.4 + q[2] && z < q[2] + .7) f += 4; }
      f += max(0, s.H(s.x - X * 5, s.z - Z * 5) - s.y - 1) * 2; if (f < bs) { bs = f; s.camD = a; } } s.camT = 0; }
  if (kijkt) s.camT = 9; if ((s.camT += dt) < 2.5) s.yaw += hoek(s.camD - s.yaw) * (1 - exp(-dt * 2.6));
}

function tik(s, dt, o) {
  if (s.bl) { const q = Blij.fys(s, dt, o); if (q) return q; } // blije werelden bewegen op hun eigen manier
  const {jx, jy, motor, bocht} = o, j = min(1, hypot(jx, jy)), vliegt = s.e?.t === 'vlieg' && !s.op;
  s.wx ??= 0; s.wz ??= 0; s.yv ??= 0; s.hop ??= false; s.wil = max(0, (s.wil || 0) - max(0, dt)); // het eerste beeld kan een fractie terug in de tijd liggen: dat telde als een tik op Spring
  const m = s.decor.meer, inMeer = m && hypot(s.x - m[0], s.z - m[1]) < m[2];
  const nat = !!inMeer && s.op && s.decor.meerH - s.H(s.x, s.z) > .15;

  // de camera draait rustig mee als je opzij loopt, niet als je zelf kijkt
  const v0 = hypot(s.wx, s.wz), mee = s.houd || s.kr != null || s.camVrij || abs(jx) < .2 ? 0 : jx * min(1, v0 / 3) * (jy < -.3 ? .45 : .95);
  s.yv = naar(s.yv, mee * 1.35, dt, .14); s.yaw -= s.yv * dt; volg(s, dt, j, jx, jy, v0);

  const wens = s.yaw + (s.kr || 0) - atan2(jx, jy);
  if (s.rijdt) {
    const da = j > .08 ? hoek(wens - s.draai) : 0, doel = j > .08 ? (s.accu > 0 ? 14 : 2.6) * (s.rem ?? 1) * j * max(.25, cos(da)) : 0;
    s.vaart = naar(s.vaart || 0, doel, dt, j > .08 ? .8 : .45);
    const stuur = (.5 + 1.5 * min(1, s.vaart / 5)) * dt; s.draai += max(-stuur, min(stuur, da));
    s.wx = sin(s.draai) * s.vaart; s.wz = cos(s.draai) * s.vaart;
  } else {
    // volle duim vooruit: na een tel ga je sprinten, tot je adem op is
    s.lucht_ ??= 1; s.vol = j > .95 && jy > .2 ? (s.vol || 0) + dt : 0; const sprint = s.vol > .3 && !s.moe && !s.zwaar && !nat && !s.krachtrem && !(s.kg > s.max); s.sprint = naar(s.sprint || 0, sprint ? 1 : 0, dt, .18); s.lucht_ = max(0, min(1, s.lucht_ + dt * (sprint ? -1 / VOL : j < .5 ? .22 : .1))); if (s.lucht_ <= 0) s.moe = true; if (s.lucht_ > .35) s.moe = false;
    const t = MENS * (tempo(j) + 2 * s.sprint) * (s.stijf ?? 1) * (s.rem ?? 1) * (s.ballonrem ?? 1) * (s.last_ ?? 1) * (1 + .07 * motor) * (vliegt ? 1.7 : 1) * (nat ? .45 : 1) * (s.zwaar ? .72 : 1) * helling(s), licht = 1 - min(1, s.g / 9.81);
    const tau = vliegt ? .35 : s.op ? (j > .08 ? .1 : .07) * (1 + licht * .25) : j > .08 ? .28 : .9;
    s.wx = naar(s.wx, j > .08 ? sin(wens) * t : 0, dt, tau); s.wz = naar(s.wz, j > .08 ? cos(wens) * t : 0, dt, tau);
  }

  const x0 = s.x, z0 = s.z; s.x += s.wx * dt; s.z += s.wz * dt;
  duw(s, hindernissen(s)); Botsen.duw(s, dt, () => hindernissen(s)); s.grens?.(x0, z0); if (s.rijdt) helling(s);
  if (s.tun) { const c = 2000 + bocht(s.z); s.x = max(c - 1.5, min(c + 1.5, s.x)); s.z = max(1.5, min(57, s.z)); if (s.tun.grot) { s.x = x0 + s.wx * dt; s.z = z0 + s.wz * dt; s.tun.grot.duw(s, .5); } }
  else { const r = hypot(s.x, s.z); const R = s.rand || RAND; if (r > R) { s.x *= R / r; s.z *= R / r; } }
  if (s.rijdt) s.vaart = min(s.vaart, hypot(s.wx, s.wz) + .01);

  const weg = hypot(s.x - x0, s.z - z0), sn = dt > 0 ? weg / dt : 0;
  if (!s.rijdt && j > .08) s.draai += hoek(wens - s.draai) * (1 - exp(-dt * 10));
  s.stap += weg * (1.9 - .5 * min(1, (9.81 - s.g) / 9)) / (s.rijdt ? 1 : 1 + .2 * sn); // hoe harder je gaat, hoe langer je pas: hooguit drie stappen per tel

  // omhoog en omlaag
  const g0 = s.H(s.x, s.z) + stenen(s), gr = nat || inMeer && !s.op ? max(g0, s.decor.meerH - .75) : g0; let klap = 0;
  if (s.op) {
    s.y = naar(s.y, gr, dt, gr > s.y ? .045 : .07);
    if (s.wil > 0 && !s.rijdt) { spring(s); klap = -1; }
  } else {
    if (s.sp && s.vy > 0 && s.knop === 1) { s.vy *= .5; s.knop = 2; } // knop losgelaten
    s.vy -= (s.sp ? s.gs : s.g) * dt; if (s.e?.t === 'vlieg') s.vy = max(s.vy, -1.1); s.y += s.vy * dt;
    if (s.y <= gr) { if (s.vy < -1.6) klap = -s.vy; s.y = gr; s.vy = 0; s.op = true; s.hop = s.sp = false; }
  }
  // het beeld veert minder dan je benen
  s.cy = s.cy == null || abs(s.y - s.cy) > 6 ? s.y : naar(s.cy, s.y, dt, s.op ? .11 : .06);
  return {sn: s.rijdt ? sn : sn / MENS, gr, nat, klap};
}
return {tik, spring, wil, tempo, MENS};
})();
