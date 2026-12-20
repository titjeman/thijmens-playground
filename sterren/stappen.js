// Lopen, springen en rijden: alles wat bepaalt hoe je beweegt. veld.js roept elke tel Stappen.tik aan.
// Vier regels: je komt op gang en remt af, je glijdt langs rotsen in plaats van vast te lopen,
// je houdt je vaart in een sprong, en een tik op Spring telt ook als je net nog in de lucht bent.
const Stappen = (() => {
const {min, max, sin, cos, hypot, atan2, exp, abs, sqrt} = Math;
const STRAAL = .45, RAND = 136, STEIL = 1.5;
const naar = (a, b, dt, tau) => a + (b - a) * (1 - exp(-dt / tau));
const hoek = a => atan2(sin(a), cos(a));
// van slenteren naar rennen zonder sprong ertussen (meter per seconde)
const tempo = j => j < .08 ? 0 : 1.1 + 5.3 * ((j - .08) / .92) ** 1.3;

// alles waar je niet doorheen kunt: [x, z, straal]
function hindernissen(s) {
  const l = s.tun ? [] : [[0, 0, 2.9], ...s.blok];
  for (const q of s.dk) if (!q.weg && (q.s === 'plaats' && !q.q.open || q.s === 'keus' && q.q.v === 'kei')) l.push([q.x, q.z, q.straal_ || 2.1]);
  return l;
}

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
  return 1 - min(.4, max(0, op / v * g * .35)); // bergop gaat langzamer
}

function spring(s) { s.op = false; s.hop = false; s.wil = 0; s.vy = sqrt(2 * s.g * min(s.g < .5 ? 5 : 7.5, Metingen.sprong(s.g))); }
// true als je nu mag springen; anders onthoudt het spel je tik even
function wil(s) { if (s.op || s.hop) return true; s.wil = .3; return false; }

function tik(s, dt, o) {
  const {jx, jy, motor, bocht} = o, j = min(1, hypot(jx, jy)), vliegt = s.e?.t === 'vlieg' && !s.op;
  s.wx ??= 0; s.wz ??= 0; s.yv ??= 0; s.hop ??= false; s.wil = max(0, (s.wil || 0) - dt);
  const m = s.decor.meer, inMeer = m && hypot(s.x - m[0], s.z - m[1]) < m[2];
  const nat = !!inMeer && s.op && s.decor.meerH - s.H(s.x, s.z) > .15;

  // de camera draait rustig mee als je opzij loopt, niet als je zelf kijkt
  const v0 = hypot(s.wx, s.wz), mee = s.houd || abs(jx) < .2 ? 0 : jx * min(1, v0 / 3) * (jy < -.3 ? .45 : .95);
  s.yv = naar(s.yv, mee, dt, .22); s.yaw -= s.yv * dt;

  const wens = s.yaw - atan2(jx, jy);
  if (s.rijdt) {
    const da = j > .08 ? hoek(wens - s.draai) : 0, doel = j > .08 ? (s.accu > 0 ? 14 : 2.6) * j * max(.25, cos(da)) : 0;
    s.vaart = naar(s.vaart || 0, doel, dt, j > .08 ? .8 : .45);
    const stuur = (.5 + 1.5 * min(1, s.vaart / 5)) * dt; s.draai += max(-stuur, min(stuur, da));
    s.wx = sin(s.draai) * s.vaart; s.wz = cos(s.draai) * s.vaart;
  } else {
    const t = tempo(j) * (1 + .07 * motor) * (vliegt ? 1.7 : 1) * (nat ? .45 : 1) * (s.zwaar ? .72 : 1) * helling(s), licht = 1 - min(1, s.g / 9.81);
    const tau = vliegt ? .35 : s.op || s.hop ? (j > .08 ? .12 : .09) * (1 + licht * .7) : j > .08 ? .7 : 9;
    s.wx = naar(s.wx, j > .08 ? sin(wens) * t : 0, dt, tau); s.wz = naar(s.wz, j > .08 ? cos(wens) * t : 0, dt, tau);
  }

  const x0 = s.x, z0 = s.z; s.x += s.wx * dt; s.z += s.wz * dt;
  duw(s, hindernissen(s)); if (s.rijdt) helling(s);
  if (s.tun) { const c = 2000 + bocht(s.z); s.x = max(c - 1.5, min(c + 1.5, s.x)); s.z = max(1.5, min(57, s.z)); }
  else { const r = hypot(s.x, s.z); const R = s.rand || RAND; if (r > R) { s.x *= R / r; s.z *= R / r; } }
  if (s.rijdt) s.vaart = min(s.vaart, hypot(s.wx, s.wz) + .01);

  const weg = hypot(s.x - x0, s.z - z0), sn = dt > 0 ? weg / dt : 0;
  if (!s.rijdt && j > .08) s.draai += hoek(wens - s.draai) * (1 - exp(-dt * 10));
  s.stap += weg * (1.9 - .5 * min(1, (9.81 - s.g) / 9));

  // omhoog en omlaag
  const g0 = s.H(s.x, s.z), gr = nat || inMeer && !s.op ? max(g0, s.decor.meerH - .75) : g0; let klap = 0;
  if (s.op) {
    s.y = naar(s.y, gr, dt, .05);
    if (s.wil > 0 && !s.rijdt) { spring(s); klap = -1; }
    // in weinig zwaartekracht ren je in lage, verende passen van hooguit een seconde
    else if (!s.rijdt && j > .08 && sn > 3.8 && s.g < 4) { s.op = false; s.hop = true; s.vy = min(.85, s.g * .5); }
  } else {
    s.vy -= s.g * dt; if (s.e?.t === 'vlieg') s.vy = max(s.vy, -1.1); s.y += s.vy * dt;
    if (s.y <= gr) { if (s.vy < -1.6) klap = -s.vy; s.y = gr; s.vy = 0; s.op = true; s.hop = false; }
  }
  // het beeld veert minder dan je benen
  s.cy = s.cy == null || abs(s.y - s.cy) > 6 ? s.y : naar(s.cy, s.y, dt, s.op || s.hop ? .18 : .07);
  return {sn, gr, nat, klap};
}
return {tik, spring, wil, tempo};
})();
