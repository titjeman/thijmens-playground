// Dierboek: kom dicht bij een dier, houd de oogknop vast, en het staat in je boek op de basis. Namen, eten en feiten: dierboektekst.js.
// Een wereld meldt zijn dieren aan met één regel, op een van deze twee manieren:
//   mesh.userData.dier = 'zeiler';                                          een Mesh, Group of InstancedMesh (elk exemplaar telt; onzichtbaar, heel klein of diep onder de grond telt niet)
//   (s.soorten ??= []).push(() => [['zeiler', x, yOnder, z, straal, hoogte]]);   als het dier geen eigen mesh heeft of een groot lijf
// Een nieuwe soort heeft ook een rij in dierboektekst.js nodig en een vakje in plan/dieren.webp (sterren-dev/dierplaat.py maakt dat).
// Opslag: Smid.s.dbk = {soort: 1}, Smid.s.dbv = {groep: 1} voor een beloning die al gegeven is.
const Dierboek = (() => {
const $ = i => document.getElementById(i), {min, max, hypot, abs, ceil, sin, cos, atan2} = Math, t_ = BT.t, KOL = 8, LOON = 6, D = DierTekst;
const klem = (x, a, b) => min(b, max(a, x)), ob = k => Smid.s[k] && typeof Smid.s[k] === 'object' && !Array.isArray(Smid.s[k]) ? Smid.s[k] : (Smid.s[k] = {});
const ken = k => !!ob('dbk')[k], jager = k => k in D.J, maat = k => jager(k) ? D.J[k][0] : D.L[k][1], waar = k => t_('dbw_' + D.L[k][0]);
const naam = k => jager(k) ? Jagers.LIJST[k].n[BT.en ? 1 : 0] : BT.N['dbn_' + k] ? t_('dbn_' + k) : t_('d_' + k);
// hoe dichtbij: kleine dieren vier meter van hun lijf, grote acht. Wie vliegt of aan het dak hangt, mag iets verder weg zijn
const VER = {vlinder: 5, wapper: 8, reuzenwapper: 14, zeilvlies: 8, reuzenkwal: 13, lichtzwerm: 9, zeiler: 14, oorvlerk: 40, gloeiworm: 40 /* die twee zitten hoog in de grote zaal */, lichtvis: 6, vuurvlieg: 5}, DUUR = k => jager(k) ? 3.2 : maat(k) > 2.9 ? 2.5 : 2;

// een jager scan je van veraf: 18 meter buiten zijn greep. Dat is verder dan waarop hij wakker wordt van iemand die stilstaat (jagers.js nabij, jagerverloop.js wacht), want gegrepen is meteen voorbij
const VERJ = 18, ver = k => { if (!jager(k)) return VER[k] || (maat(k) > 2.9 ? 8 : 4); const e = Veld.v?.ex, q = e?.sid === k && e.soort || Jagers.LIJST[k]; return VERJ + (q.r1 || 2.1) - .55 * (q.sc || 1); };

// ---------------------------------------------------------------- wie loopt hier rond? Een lijst van [soort, x, yOnder, z, straal, hoogte]
let T3 = null; const BEKEND = new Set(D.soorten), KUD = {neusje: 'neusje', slakje: 'slakje', glijbuik: 'glijbuik', stuiter: 'stuiter'};
function tags(s) { const B = s.dbT ??= {t: 0, l: []}; if ((B.t -= 1) < 0) { B.t = 40; B.l = []; s.S.traverse(o => { if (o.userData.dier) B.l.push(o); }); } return B.l; }
function zie(s, ik = 60) {
  const u = [], bij = (k, x, y, z, r, h) => { if (BEKEND.has(k) && abs(x - s.x) + abs(z - s.z) < ik && y > -400) u.push([k, x, y, z, r, h]); }, H = (x, z) => s.H(x, z), b = s.bl || {};
  if (s.ex?.J && !s.schrik) for (const j of s.ex.J) { if (!j.g?.visible || j.weg || j.diep > .35) continue; const q = s.ex.soort || {}, sc = q.sc || 1, y = H(j.x, j.z); bij(s.ex.sid, j.x, min(y, j.g.position.y), j.z, q.onder ? sc * .55 : .55 * sc, q.gang === 'zweef' ? max(2, j.g.position.y - y + sc) : 1.6 * sc); }
  if (s.tun) return u;
  const A = s.dieren; if (A) { for (const a of A.l || []) bij(a.k === 'jong' || a.vorm === 'jong' ? 'sneeuwneus' : a.vorm || a.k, a.x, (a.y_ ?? H(a.x, a.z)) + (a.hop || 0), a.z, .5 * (a.sch || 1), 1.3 * (a.sch || 1)); const W = A.W; if (W && s.decor.meer) { bij('wolkhals', W.x, s.decor.meerH - 1, W.z, 7, 4); if (W.hy != null) bij('wolkhals', W.hx, W.hy - 1.4, W.hz, 1.5, 2.8); } }
  for (const q of s.steltG?.L || []) bij('steltloper', q.x, H(q.x, q.z), q.z, 6 * q.m, 40 * q.m);
  for (const q of s.dk || []) if (q.s === 'wezen' && q.g) { if (q.id === 'schildloper') bij(q.id, q.x, H(q.x, q.z), q.z, .9, 1.6); else if (q.id === 'zeilvlies') bij(q.id, q.g.position.x, q.g.position.y - .5, q.g.position.z, 2.3, 1); }
  if (s.zeld?.pos && s.zeld.I?.visible) for (const p of s.zeld.pos) bij('trekker', p[0], p[2], p[1], .7 * p[3], 3.4 * p[3]);
  for (const k of s.S.userData.kuddes || []) if (k.zie) for (const p of k.plek) if (p.s > .15) bij(k.soort === 'wapper' ? p.s > 3 ? 'reuzenwapper' : 'wapper' : KUD[k.soort], p.x, p.y - .5 * p.s, p.z, .45 * p.s, p.s);
  // de rijke werelden
  for (const q of b.E?.vis || []) if (!q.st) bij('lichtvis', q.x, H(q.x, q.z) - .6, q.z, .6, .5); const kw = b.E?.zwv?.g, zw = b.C?.zwv?.g; if (kw) bij('reuzenkwal', kw.position.x, kw.position.y - 5, kw.position.z, 4, 8); if (zw) bij('lichtzwerm', zw.position.x, zw.position.y - 2, zw.position.z, 5, 5);
  const J = b.J, K = b.KW; for (const a of J?.kud?.L || []) bij('slurfgrazer', a.x, H(a.x, a.z) + (a.hy || 0), a.z, .75 * a.m, 1.75 * a.m); if (J?.kik) rij(J.kik, (x, y, z) => bij('kikker', x, y, z, .15, .2));
  if (K) { const w = K.plek?.[1]?.W; if (w?.I?.visible) rij(w.I, (x, y, z) => bij('wroeter', x, y, z, .3, .4)); if (K.n > .3) { for (const a of K.rs || []) if (abs(a.x) + abs(a.z)) bij('reiger', a.x, H(a.x, a.z), a.z, .5, 3.1); const v = K.vuur?.a; if (v) for (let i = 0; i < v.length; i += 3) bij('vuurvlieg', v[i], v[i + 1], v[i + 2], .1, .1); } if (K.reus?.aan) bij('tuindrager', K.reus.x, K.reus.y, K.reus.z, 3.4, 10); }
  const G = b.D; if (G) { for (const a of G.vl?.d || []) bij('oorvlerk', a.x, a.y - .3, a.z, .4, .6); for (const a of G.olm?.d || []) bij('bleekzwemmer', a.x, s.H(a.x, a.z), a.z, .7, 2.6); for (const a of G.krek?.d || []) bij('grotkrekel', a.x, a.y, a.z, .35, .6); const w = G.worm?.geometry?.attributes.position; if (w) for (let i = 0; i < w.count; i += 7) bij('gloeiworm', w.getX(i), w.getY(i), w.getZ(i), .2, .2); }
  const N = b.N; if (N?.nek) { for (const a of N.nek.d) bij('lichtnek', a.x, H(a.x, a.z), a.z, .8 * a.s, 2.9 * a.s); for (const a of N.vl?.d || []) bij('nachtvlinder', a.x, a.y, a.z, .25, .2); for (const p of N.stelt?.p || []) bij('nachtstelt', p[0], H(p[0], p[1]), p[1], 2 * p[3], 12 * p[3]); const r = window.NACHT?.N.reus; if (r) bij('slaper', r[0], H(r[0], r[1]), r[1], 8, 4); }
  for (const f of s.soorten || []) for (const q of f() || []) bij(...q);
  for (const o of tags(s)) { if (!o.visible) continue; const k = o.userData.dier, r = min(1.2, maat(k) * .4); if (o.isInstancedMesh) rij(o, (x, y, z) => bij(k, x, y - r * .5, z, r, r)); else bij(k, o.position.x, o.position.y, o.position.z, r, maat(k) * .6); }
  return u;
}
const rij = (I, f) => { const a = I.instanceMatrix.array; for (let i = 0; i < I.count; i++) { const j = i * 16; if (a[j + 13] > -400 && abs(a[j]) + abs(a[j + 1]) + abs(a[j + 2]) > .02) f(a[j + 12], a[j + 13], a[j + 14], i); } };
const af = (s, q) => hypot(max(0, hypot(q[1] - s.x, q[3] - s.z) - q[4]), max(0, q[2] - s.y - 1.7, s.y - q[2] - q[5]));
// in beeld? Van heel dichtbij past een groot dier niet op het scherm, dan is ervoor staan genoeg
function inBeeld(s, q, d) { const v = T3 ??= s.cam.position.clone(); v.set(q[1], klem(s.y + 1.6, q[2] + q[5] * .3, q[2] + q[5] * .7), q[3]).project(s.cam); if (v.z < 1 && abs(v.x) < 1.02 && abs(v.y) < 1.1) return hypot(v.x, v.y * .6); if (q[4] < .8) return -1; const a = atan2(q[1] - s.x, q[3] - s.z) - s.yaw; return abs(atan2(sin(a), cos(a))) < 1.1 ? 1.2 : -1; }

// vrij zicht op een jager in de verte: geen heuvel en geen grote rots ertussen
function zicht(s, q) { if (s.tun) return Jagers.vrij(s, s.x, s.z, q[1], q[3]); const y0 = s.y + 1.7, dx = q[1] - s.x, dz = q[3] - s.z, dy = max(q[2], s.H(q[1], q[3])) /* zijn model staat soms op 0 terwijl de grond hoger is */ + q[5] * .7 - y0, l2 = dx * dx + dz * dz || 1; for (let u = .1; u < .95; u += .1) if (s.H(s.x + dx * u, s.z + dz * u) > y0 + dy * u) return false;
  for (const [x, z, r] of s.blok) { if (r < 1.2) continue; const u = ((x - s.x) * dx + (z - s.z) * dz) / l2; if (u <= .02 || u >= .98) continue; if (hypot(s.x + dx * u - x, s.z + dz * u - z) < r * .85 && s.H(x, z) + r > y0 + dy * u) return false; } return true; }

// ---------------------------------------------------------------- scannen
const Z = {k: '', q: null, d: 0, houd: 0, na: 0, u: {}, t: 0, s: null}; let knopEl = null, kaartT = 0;
const WENK = 28; // een jager die je ziet maar waar je te ver voor staat: de knop is er al, grijs, met hoeveel meter nog. Ken je hem al, dan staat er een vinkje

function knop() {
  if (knopEl?.isConnected) return knopEl; const e = knopEl = document.createElement('button'); e.id = 'dbk'; e.hidden = true; e.setAttribute('aria-label', t_('dbScan')); e.innerHTML = '<svg viewBox="0 0 72 72" aria-hidden="true"><circle class="r0" cx="36" cy="36" r="32"/><circle class="r1" cx="36" cy="36" r="32" pathLength="100" transform="rotate(-90 36 36)"/><path d="M15 36c6-9 13-13 21-13s15 4 21 13c-6 9-13 13-21 13S21 45 15 36z"/><circle class="p" cx="36" cy="36" r="6.5"/></svg><em></em>';
  const uit = () => { Z.houd = 0; e.classList.remove('houd'); }; e.onpointerdown = x => { x.preventDefault(); if (Z.w && !Z.q) { Z.w.ken ? land(Z.w.k) : Veld.v?.meldw(t_('dbTeVer', {n: Z.w.n}), 2400); return; } Z.houd = 1; e.classList.add('houd'); try { e.setPointerCapture(x.pointerId); } catch {} try { Klank.speel('tik', {v: .5}); } catch {} }; e.onpointerup = e.onpointercancel = e.onlostpointercapture = uit; e.oncontextmenu = x => x.preventDefault(); $('veld').append(e); const n = document.createElement('div'); n.id = 'dbn'; n.setAttribute('role', 'status'); n.onclick = () => { if (n.classList.contains('aan')) land(n.dataset.k); }; $('veld').append(n); return e;
}
const toon = a => { const e = knop(); if (e.hidden === !!a) { e.hidden = !a; if (!a) { Z.houd = 0; e.classList.remove('houd'); } } };
// het dier dat het dichtst bij het midden van je beeld is en waar je dicht genoeg bij bent
function kies(s) { s.cam.updateMatrixWorld(); let m = 9, b = null; Z.w = null; for (const q of zie(s, 60)) { const k_ = ken(q[0]); if (k_ && !jager(q[0])) continue; const d = af(s, q), te = d - ver(q[0]) * (q[0] === Z.k ? 1.12 : 1); if (k_ || te > 0) { if (jager(q[0]) && d < (k_ ? ver(q[0]) : WENK) && !(k_ && s.ex?.J?.some(j => j.st === 'jaagt')) && inBeeld(s, q, d) >= 0 && zicht(s, q)) Z.w = {k: q[0], ken: k_, n: ceil(max(1, te))}; continue; } const h = inBeeld(s, q, d); if (h < 0 || jager(q[0]) && !zicht(s, q)) continue; const f = h + d * .06 - (q[0] === Z.k ? .5 : 0); if (f < m) { m = f; b = q; Z.d = d; } } return b; }
function tik(s, dt) {
  if (Z.s !== s) { Z.s = s; Z.k = ''; Z.q = null; Z.u = {}; Z.houd = Z.na = 0; kaartWeg(); } if (!(dt > 0) || s.af) { if (s.af) toon(0); return; }
  Z.t -= dt; if (Z.t <= 0) { Z.t = Z.q ? .06 : .16; const q = s.schrik || s.dood || s.rijdt ? (Z.w = null) : kies(s); if (q) { Z.q = q; Z.k = q[0]; Z.na = .9; } else Z.q = null; }
  if (!Z.q) Z.na -= dt; const k = Z.k; if (!k || !Z.q && Z.na <= 0) { const w = Z.w; if (k) { Z.k = ''; Z.houd = 0; } toon(w ? 1 : 0); if (w) { const e = knop(), t = w.ken ? '✓' : w.n + ' m'; e.classList.remove('houd', 'kwijt'); e.classList.add('wenk'); e.style.setProperty('--u', 0); if (e.lastChild.textContent !== t) e.lastChild.textContent = t; } zak(dt); return; } toon(1); if (knop().classList.contains('wenk')) { knop().classList.remove('wenk'); knop().lastChild.textContent = ''; }
  const bezig = Z.houd && Z.q; if (bezig) { const v = Z.u[k] ??= {u: 0, top: 0}, was = v.u; v.u = min(1, v.u + dt / DUUR(k)); v.top = max(v.top, v.u); if (Math.floor(was * 5) !== Math.floor(v.u * 5)) { try { Klank.speel('klik', {v: .25, r: 1 + v.u}); navigator.vibrate?.(6); } catch {} } if (v.u >= 1) { delete Z.u[k]; gescand(s, k); return; } }
  zak(dt, bezig ? k : ''); const e = knop(), u = Z.u[k]?.u || 0; e.style.setProperty('--u', (100 * u).toFixed(1)); e.classList.toggle('kwijt', !Z.q);
}
// losgelaten of het dier is weg: de ring loopt leeg, op een klein beetje na
function zak(dt, niet) { for (const k in Z.u) if (k !== niet) { const v = Z.u[k], r = v.top * .3; v.u = max(min(v.u, r), v.u - dt * .5); } }
function gescand(s, k) {
  ob('dbk')[k] = 1; toon(0); Z.k = ''; Z.q = null; const g = D.G.find(q => q[1].includes(k)); let vol = 0; if (g && !ob('dbv')[g[0]] && g[1].every(ken)) { ob('dbv')[g[0]] = 1; vol = 1; Niveau.geef('vondst', LOON * 5); } try { window.Niveau?.geef('scan'); } catch {} Smid.bewaar();
  try { Klank.speel('vind', {v: .8}); navigator.vibrate?.([14, 40, 24]); } catch {} const n = $('dbn'); n.dataset.k = k; n.innerHTML = `${prent(k, 60)}<span><small>${t_('dbNieuw')}</small><b>${naam(k)}</b><p>${t_('dbf_' + k)}</p>${vol ? `<small class="vol">${t_('dbVol')}</small>` : ''}<small class="meer">${t_('dbMeer')} ›</small></span>`; n.classList.add('aan'); clearTimeout(kaartT); kaartT = setTimeout(kaartWeg, vol ? 8500 : LEES);
}
const LEES = 7000, kaartWeg = () => { clearTimeout(kaartT); $('dbn')?.classList.remove('aan'); };
// het hele blad tijdens een landing, in de gewone kaart: zolang die open ligt staat het spel stil
function land(k) { const s = Veld.v; if (!s || s.af || s.schrik || s.dood || !ken(k) || !$('vkaart').hidden || !$('vuit').hidden) return false; kaartWeg(); Veld.kaart(naam(k), `<div class="dbb">${prent(k, 96)}${inhoud(k)}</div>`, [[t_('inVerder'), () => 0]], 'dbland'); $('vkaart').scrollTop = 0; return true; }

// ---------------------------------------------------------------- het boek
const RIJEN = ceil(D.soorten.length / KOL), prent = (k, px, zwart) => { const i = D.soorten.indexOf(k); return `<i class="dbp${zwart ? ' zw' : ''}" role="img" aria-label="${zwart ? t_('dbOnb') : naam(k)}" style="width:${px}px;height:${px}px;background-size:${KOL * px}px ${RIJEN * px}px;background-position:${-(i % KOL) * px}px ${-Math.floor(i / KOL) * px}px"></i>`; };
const IC = {eet: '<path d="M5 13c0-6 5-9 14-9 0 9-3 14-9 14-3 0-5-2-5-5zM5 20c1-5 4-8 8-10"/>', maat: '<path d="M4 20V4M4 4h4M4 9h3M4 14h4M4 20h16M20 20v-3M15 20v-2"/>', aarde: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c5 5 5 11 0 16M12 4c-5 5-5 11 0 16"/>', let: '<path d="M3 12c3-5 6-7 9-7s6 2 9 7c-3 5-6 7-9 7s-6-2-9-7z"/><circle cx="12" cy="12" r="2.6"/>'}, ic = k => `<svg class="dbi" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
let open = '';
const nl = x => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: x < 10 ? 1 : 0});
function schaal(k) { const m = maat(k), h = max(m, 1.8), px = 104, mens = max(5, 1.8 / h * px); return `<span class="dbs" style="height:${px}px"><svg viewBox="0 0 20 60" style="height:${mens}px;width:${mens / 3}px" aria-hidden="true"><circle cx="10" cy="7" r="6.4"/><path d="M3 18q7-5 14 0l-1 19h-2.400v23h-3V39h-1.200v21h-3V37H4z"/></svg>${prent(k, max(4, m / h * px))}</span>`; }
// wat er op elk blad staat: eerst hoe hij zich gedraagt
const inhoud = k => `<ul><li class="doet">${ic('let')}<span><b>${t_('dbGedrag')}</b>${t_(Onderzoek.ken('dier:' + k) ? 'dbd_' + k : 'dbTafel')}</span></li><li>${ic('eet')}<span><b>${t_('dbEet')}</b>${t_('dbe_' + k)}</span></li><li>${ic('maat')}<span><b>${t_('dbMaat')}</b>${t_('dbHoog', {n: nl(maat(k))})}</span>${schaal(k)}</li><li>${ic('aarde')}<span><b>${t_('dbFeit')}</b>${t_('dbf_' + k)}</span></li></ul>`;
function blad(k) { return `<button class="leeg" data-db="">‹ ${t_('dbTab')}</button><article class="kiezen dbb"><div class="dbkop">${prent(k, 148)}<div><h3>${naam(k)}</h3><p class="fijn">${t_('dbVerz')}</p></div></div>${inhoud(k)}</article>`; }
function vak(k) { return ken(k) ? `<button class="dbv" data-db="${k}">${prent(k, 92)}<b>${naam(k)}</b></button>` : jager(k) ? `<div class="dbv op"><i class="dbq" role="img" aria-label="${t_('dbOnb')}">?</i></div>` : `<div class="dbv op">${prent(k, 92, 1)}<span>${waar(k)}</span></div>`; }
function boek() { if (open && ken(open)) return blad(open); open = ''; const n = D.soorten.filter(ken).length; return `<div class="dbt"><b>${t_('dbTel', {n, m: D.soorten.length})}</b><span>${t_(n ? 'dbVerz2' : 'dbHoe')}</span></div>${D.G.map(([g, l]) => { const a = l.filter(ken).length; return `<section class="dbg"><h3>${t_('dbg_' + g)}<span>${t_('dbTel', {n: a, m: l.length})}</span></h3><p class="fijn">${t_(ob('dbv')[g] ? 'dbVol' : 'dbLoon')}</p><div class="dbr">${l.map(vak).join('')}</div></section>`; }).join('')}`; }
document.addEventListener('click', e => { const b = e.target.closest?.('[data-db]'); if (!b) return; const i = $('binh'); if (!i?.contains(b)) return; const y = open ? boek.y || 0 : (boek.y = i.scrollTop, 0); open = b.dataset.db; i.innerHTML = boek(); i.scrollTop = open ? 0 : y; });
return {tik, zie, af, ver, ken, naam, maat, jager, boek, prent, gescand, land, zicht, Z, DUUR, dicht: () => { open = ''; }, LOON};
})();
window.Dierboek = Dierboek;
