// Gruwels: de monsters van de zwaarste werelden. Geen tekenfilmogen, geen lichtbollen: iets wat op een mens lijkt en het niet is.
// Het lege pak (sid scherfzwerm): van ver een ruimtepak dat met zijn rug naar je toe staat, met een zwak lampje, net als jij. Kom je dichtbij, dan draait eerst alleen zijn hoofd.
// Daarna valt hij op vier handen en komt hij, veel te snel. Gebruikt de zintuigen en regels van jagers.js; hier staat alleen hoe hij eruitziet en beweegt.
const Gruwels = (() => {
const {sin, cos, PI, min, max, abs, hypot, atan2, floor, exp, sqrt, acos} = Math; let T = null;
const naar = (a, b, dt, tau) => a + (b - a) * (1 - exp(-dt / tau)), meng = (a, b, u) => a + (b - a) * u, zacht = u => (u = max(0, min(1, u)), u * u * (3 - 2 * u)), hoek = a => atan2(sin(a), cos(a));
const ms = (g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = true; return q; };
const V = (...a) => new T.Vector3(...a), buis = (p, r, n = 10, s = 6) => new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a => V(...a))), n, r, s);
// loft langs z (naar voren) in plaats van omhoog. Vijfde getal: hoger is hier echt hoger
const lz = (P, s = 14, r = 3) => Jagers.loft(P.map(([y, a, b, x = 0, h = 0]) => [y, a, b, x, -h]), s, r).rotateX(PI / 2);
// een rij tanden langs een boog: scheef, ongelijk, en te veel
function tanden(p, m, n, bw, bz, l, op, zaad = 1) { for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * 2.5, r = abs(sin((i + 1) * 12.9898 * zaad)), h = l * (.55 + .75 * r), q = ms(new T.ConeGeometry(l * .17, h, 5), m, sin(a) * bw, op * h * .38, cos(a) * bz); q.rotation.set(op > 0 ? .12 * r : PI - .12 * r, 0, (r - .5) * .5); q.castShadow = false; p.add(q); } }

// ---------------------------------------------------------------- het lege pak
function pak(k) {
  const {huid} = Jagers, g = new T.Group(), stof = huid(0x8f8a80, {k2: 0x2b2622, ruw: .92, sch: 3.2, rib: .7, rand: 0x8fa0b8, rk: .1}), hard = huid(0xa39c8e, {k2: 0x3a2f26, ruw: .5, metaal: .25, sch: 2.1, rib: .25, rand: 0x9fb0c8, rk: .12}), vlees = huid(0xb5a89a, {k2: 0x3a2420, ruw: .36, sch: 5.5, rib: .9, rand: 0xc8b8b0, rk: .16}), bleek = huid(0xe2dacb, {k2: 0x4a302a, ruw: .46, sch: 8, rib: .6, rand: 0xc8d0d8, rk: .12}), zwart = new T.MeshStandardMaterial({color: 0x050404, roughness: 1}), been = new T.MeshStandardMaterial({color: 0xcbbf9f, roughness: .38}), ijzer = huid(0x4a4540, {k2: 0x1c1612, metaal: .8, ruw: .45, sch: 6, rk: .1});
  // romp in eigen ruimte: heup in de oorsprong, borst naar +y. romp kantelt van rechtop naar plat
  const romp = new T.Group(); g.add(romp);
  romp.add(ms(Jagers.loft([[-.14, .05, .05], [-.1, .2, .15], [.04, .23, .17], [.2, .13, .1], [.44, .09, .08, 0, .02], [.62, .15, .12, 0, .02], [.72, .27, .2], [.95, .33, .24], [1.16, .31, .22], [1.28, .16, .15], [1.32, .05, .05]], 18, 3), stof));
  romp.add(ms(Jagers.loft([[.72, .29, .22], [.8, .345, .265], [1.08, .35, .26], [1.2, .27, .21], [1.24, .2, .17]], 18, 3), hard));
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) romp.add(ms(buis([[0, .24 + i * .085, -.12], [s * (.12 + .02 * i), .23 + i * .085, -.03], [s * .1, .2 + i * .085, .1], [s * .025, .18 + i * .085, .13]], .013, 8, 5), vlees)); // waar zijn buik hoort, hangt het pak om ribben heen
  for (let i = 0; i < 9; i++) { const q = ms(new T.ConeGeometry(.03, .13, 5), vlees, 0, .05 + i * .08, -.13 - .02 * sin(i)); q.rotation.x = -1.9; romp.add(q); }
  romp.add(ms(new T.BoxGeometry(.5, .66, .22, 2, 3, 1), hard, 0, .98, -.34), ms(new T.BoxGeometry(.36, .1, .1), ijzer, 0, 1.3, -.33), ms(buis([[.2, .7, -.36], [.36, .45, -.42], [.3, .1, -.4], [.42, -.3, -.34]], .024), ijzer), ms(buis([[-.16, .7, -.34], [-.3, .5, -.2], [-.22, .3, .02]], .02), ijzer), ms(new T.BoxGeometry(.24, .17, .06), ijzer, 0, .93, .26));
  const lampM = new T.MeshBasicMaterial({color: k[1]}), lamp = ms(new T.SphereGeometry(.026, 8, 6), lampM, .16, 1.1, -.46); lamp.castShadow = false; romp.add(lamp);
  // nek: te lang en te dun
  const nek = new T.Group(); nek.position.set(0, 1.26, .02); romp.add(nek); nek.add(ms(Jagers.loft([[-.06, .1, .1], [.05, .062, .066], [.26, .05, .055], [.44, .07, .08], [.48, .03, .03]], 10, 3), vlees)); for (const s of [-1, 1]) nek.add(ms(buis([[s * .06, -.03, .05], [s * .045, .2, .055], [s * .06, .42, .03]], .013, 8, 5), vlees));
  // helm: open aan de voorkant, met een rand van gebroken glas. Erin zit iets
  const kop = g.kop = new T.Group(); kop.position.set(0, .6, .03); nek.add(kop); const hm = huid(0xa39c8e, {k2: 0x3a2f26, ruw: .42, metaal: .25, sch: 2.6, rib: .2, rand: 0x9fb0c8, rk: .14, side: 2});
  kop.add(ms(new T.SphereGeometry(.27, 26, 14, 0, 2 * PI, .98, PI - .98).rotateX(PI / 2), hm), ms(new T.TorusGeometry(.225, .022, 7, 30), ijzer, 0, 0, .15), ms(new T.SphereGeometry(.245, 18, 10, 0, 2 * PI, 1.05, PI - 1.05).rotateX(PI / 2), new T.MeshBasicMaterial({color: 0x020202, side: 1})));
  const gl = new T.MeshStandardMaterial({color: 0x9a7a40, roughness: .06, metalness: .9, side: 2}); for (let i = 0; i < 13; i++) { const a = i / 13 * 2 * PI + .2 * sin(i * 5), r = .06 + .1 * abs(sin(i * 7.3)), v = new T.BufferGeometry(); v.setAttribute('position', new T.Float32BufferAttribute([sin(a - .2) * .222, cos(a - .2) * .222, .155, sin(a + .2) * .222, cos(a + .2) * .222, .155, sin(a + .1) * (.222 - r), cos(a + .1) * (.222 - r), .185], 3)); v.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2)); v.computeVertexNormals(); kop.add(ms(v, gl)); }
  const gez = new T.Group(); gez.position.set(0, .0, .075); gez.scale.setScalar(1.12); kop.add(gez);
  gez.add(ms(lz([[-.12, .13, .15, 0, .02], [.02, .16, .175, 0, .03], [.1, .15, .15, 0, .05], [.155, .125, .1, 0, .075], [.19, .075, .055, 0, .085], [.2, .01, .01, 0, .085]], 34, 6), bleek)); // schedel zonder neus
  for (const s of [-1, 1]) { const o = ms(new T.SphereGeometry(1, 22, 16), zwart, s * .064, .09, .148); o.scale.set(.05, .058, .05); gez.add(o); const p = ms(new T.SphereGeometry(.0065, 8, 6), new T.MeshBasicMaterial({color: 0xf4efe0}), s * .06, .086, .198); p.castShadow = false; gez.add(p); gez.add(ms(buis([[s * .13, .05, .1], [s * .115, -.02, .13], [s * .1, -.09, .11]], .012, 6, 5), vlees)); }
  const bk = ms(new T.SphereGeometry(1, 14, 10), zwart, 0, -.02, .105); bk.scale.set(.098, .05, .08); gez.add(bk); tanden(gez, been, 15, .096, .092, .075, -1, 1.3); gez.children.slice(-13).forEach(q => { q.position.y -= .005; q.position.z += .085; });
  // onderkaak: gaat veel verder open dan kan
  const kaak = new T.Group(); kaak.position.set(0, -.01, .03); gez.add(kaak); kaak.add(ms(lz([[-.02, .115, .03, 0, -.05], [.06, .118, .032, 0, -.055], [.13, .085, .03, 0, -.05], [.165, .03, .018, 0, -.045], [.17, .005, .005, 0, -.045]], 14, 2), bleek)); tanden(kaak, been, 13, .09, .092, .075, 1, 2.1); kaak.children.slice(-11).forEach(q => { q.position.y -= .035; q.position.z += .06; }); const keel = ms(new T.SphereGeometry(1, 12, 9), zwart, 0, -.02, .045); keel.scale.set(.09, .035, .085); kaak.add(keel);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) kaak.add(ms(buis([[s * (.1 - i * .012), .06, .02 + i * .03], [s * (.108 - i * .01), .01, .035 + i * .03], [s * (.1 - i * .01), -.04, .03 + i * .03]], .006, 5, 4), vlees)); // wangen die zijn uitgescheurd tot draden
  // vier ledematen, elk met een hand. Bovenstuk en onderstuk wijzen naar hun doel (twee botten)
  const L = []; for (const [achter, s] of [[0, -1], [0, 1], [1, -1], [1, 1]]) { const a = achter ? .98 : .92, b = achter ? 1.05 : 1.12, m1 = new T.Group(), m2 = new T.Group(), h = new T.Group(), dik = achter ? 1.2 : 1;
    m1.add(ms(Jagers.loft([[0, .05, .05], [.03, .105 * dik, .1 * dik], [.3, .092 * dik, .088 * dik], [.36, .1 * dik, .096 * dik], [.6, .075 * dik, .072 * dik], [.66, .084 * dik, .08 * dik], [a - .04, .06, .06], [a, .03, .03]], 11, 2), stof), ms(new T.TorusGeometry(.098 * dik, .016, 6, 16).rotateX(PI / 2), ijzer, 0, .08, 0));
    m2.add(ms(Jagers.loft([[-.03, .03, .03], [.0, .066, .066], [.12, .07, .066], [.34, .062, .058], [.42, .085, .08], [.45, .03, .03]], 10, 2), stof), ms(Jagers.loft([[.3, .035, .035], [.6, .03, .032], [b - .06, .024, .026], [b, .034, .03]], 8, 2), vlees)); for (let i = 0; i < 5; i++) { const u = i / 5 * 2 * PI, q = ms(new T.ConeGeometry(.03, .16, 4), stof, sin(u) * .062, .5, cos(u) * .058); q.castShadow = false; m2.add(q); } // de mouw houdt op, de arm niet
    for (let i = 0; i < 5; i++) { const u = i === 4 ? s * -1.35 : (i - 1.5) * .3, l = i === 4 ? .24 : .4 - .04 * abs(i - 1.4), f = ms(buis([[0, .0, 0], [0, .075, l * .34], [0, .06, l * .66], [0, -.015, l]], .0135, 7, 5), vlees); f.rotation.y = u; h.add(f); const n = ms(new T.ConeGeometry(.013, .075, 5).rotateX(PI / 2 + .35), zwart, sin(u) * (l + .02), -.02, cos(u) * (l + .02)); n.rotation.y = u; h.add(n); } h.add(ms(new T.SphereGeometry(.052, 9, 6), vlees));
    g.add(m1, m2, h); L.push({achter, s, a, b, m1, m2, h, f: achter ? (s > 0 ? 0 : .5) : (s > 0 ? .5 : 0)}); }
  g.traverse(o => { o.frustumCulled = false; });
  const OP = V(0, 1, 0), A = V(), D = V(), E = V(), P = V(), X = V(), q0 = new T.Quaternion;
  const bot = (m, van, tot) => { m.position.copy(van); X.copy(tot).sub(van).normalize(); m.quaternion.copy(q0.setFromUnitVectors(OP, X)); };
  g.zet = () => { };
  g.tik = (s, j, dt, n, d) => { const y = s.H(j.x, j.z); j.y = naar(j.y ?? y, y, dt, .12); g.position.set(j.x, j.y, j.z); const jg = j.st === 'jaagt', stil = !!j.slp || j.stil, greep = !!j.grijp;
    // hoe diep hij zit: 0 staat hij als een mens, 1 kruipt hij. Uit zijn slaap valt hij in één klap neer
    j.kr_ = naar(j.kr_ ?? (stil ? 0 : 1), greep ? .3 : stil ? 0 : 1, dt, jg ? .1 : .5); const kr = zacht(j.kr_); j.wr = stil ? 0 : (j.wr || 0) + dt; const sp = stil ? 0 : min(1, j.v / 3), hz = sp * (.9 + j.v * .17); j.f = ((j.f || 0) + dt * hz) % 1000;
    // slapend staat hij altijd met zijn rug naar je toe
    if (stil && j.st === 'rust' && d > 5) j.rug ??= atan2(j.x - s.x, j.z - s.z); else if (!stil) j.rug = null; g.rotation.y = j.rug ?? j.h; const h_ = g.rotation.y;
    // schokken: buiten de jacht beweegt hij alsof er beelden missen
    const tel = floor(n / (jg ? 45 : 140)), schok = u => sin(tel * 12.9898 + u * 78.2) * (1 - abs(sin(tel * 3.1 + u))), wieg = sin(j.f * 2 * PI * 2) * .05 * sp;
    const heup = meng(1.72, 1.02, kr) + wieg, kant_ = meng(.1 + .015 * sin(n / 1900), 1.42 + .1 * sin(j.f * 4 * PI) * sp, kr); romp.position.set(0, heup, meng(0, -.55, kr)); romp.rotation.set(kant_, 0, .09 * sin(j.f * 2 * PI) * sp * kr + .03 * schok(1) * kr); romp.updateMatrix();
    // hoofd: slapend hangt het. Wakker draait het eerst een halve slag om, daarna knikt het naar achteren zodat het gezicht vooruit kijkt
    const wil = hoek(atan2(s.x - j.x, s.z - j.z) - h_), om = stil && d < 17 ? 1 : 0; if (om && !j.omz && s.ex?.J?.includes(j)) { j.omz = 1; Jagers.stem(s, s.ex, 'luister', j, true); } if (d > 40) j.omz = 0; j.om = naar(j.om || 0, om, dt, om ? .9 : .2); j.kijk_ = naar(j.kijk_ || 0, stil ? 0 : max(-1.1, min(1.1, wil)), dt, jg ? .08 : .3); const open = greep ? 1 : jg ? (d < 9 ? .75 : .32 + .1 * sin(n / 60)) : j.st === 'zoekt' ? .12 : 0; j.op__ = naar(j.op__ || 0, open, dt, greep ? .07 : .12);
    nek.rotation.set(meng(.32, -.72, kr), 0, .12 * schok(2) * (stil ? .15 : 1)); kop.rotation.set(meng(.3 - .25 * j.om, -.62, kr), 0, 0); kop.rotation.order = 'YXZ'; kop.rotation.y = stil ? wil * j.om : j.kijk_ * (1 - kr); kop.rotation.z = (jg ? .5 * schok(3) : .28 * schok(4)) * (stil ? j.om * .5 : 1) + (kr > .5 ? -j.kijk_ * .7 : 0) + (j.om > .1 && stil ? .45 * j.om : 0); kaak.rotation.x = .04 + 1.05 * j.op__ + (jg ? .06 * sin(n / 38) : 0); kaak.position.y = -.01 - .07 * j.op__; bk.scale.y = .05 + .05 * j.op__;
    lampM.color.setHex(k[1]).multiplyScalar(!stil && jg ? 0 : sin(n / 230) + sin(n / 91) > -1.1 ? 1 : .08);
    for (const l of L) { const {achter, s: z, a, b} = l; A.set(z * (achter ? .16 : .3), achter ? -.02 : 1.12, 0).applyMatrix4(romp.matrix); const p = (j.f + l.f) % 1, st = min(1.3, j.v / max(.5, hz) * .62) * sp, grond = p < .62, u = grond ? p / .62 : (p - .62) / .38, zz = grond ? st * (.5 - u) : st * (u - .5), op = grond ? 0 : sin(u * PI) * .42 * sp;
      // waar de hand staat: kruipend wijd om hem heen, staand hangt hij langs het lijf
      let kx = z * (achter ? .78 : .7), kz = (achter ? -.95 : .98) + zz, ky = .06 + op; const wx = j.x + sin(h_) * kz + cos(h_) * kx, wz = j.z + cos(h_) * kz - sin(h_) * kx; ky += max(-.6, min(.6, s.H(wx, wz) - j.y)); let sx = z * (achter ? .17 : .4), sz = achter ? .03 : .1, sy = achter ? .06 : .92 + .02 * schok(z + 6); if (greep && !achter) { sx = z * .38; sz = 1.15; sy = 1.75 + .05 * schok(z); } D.set(meng(sx, kx, kr), meng(sy, ky, kr), meng(sz, kz, kr));
      E.copy(D).sub(A); let R = E.length(); const M = (a + b) * .995; if (R > M) { D.copy(A).addScaledVector(E, M / R); R = M; E.copy(D).sub(A); } E.multiplyScalar(1 / R); const c = (R * R + a * a - b * b) / (2 * R), hh = sqrt(max(0, a * a - c * c)); P.set(z * meng(.25, .35, kr), meng(0, 1.6, kr), meng(achter ? 1 : -1, achter ? -.35 : .1, kr)); P.addScaledVector(E, -P.dot(E)).normalize(); P.multiplyScalar(hh).addScaledVector(E, c).add(A); bot(l.m1, A, P); bot(l.m2, P, D); l.h.position.copy(D); l.h.rotation.set(meng(achter ? 0 : 1.35, 0, kr) - op * 1.5 + (greep && !achter ? -1.7 : 0), z * meng(0, .35, kr), 0); }
  };
  return g;
}
const LIJF = {scherfzwerm: pak};
for (const sid in LIJF) Jagermodel.NIEUW[sid] = k => { T = Gezichten.T; return LIJF[sid](k); };
return {LIJF, lz, tanden, buis, naar, hoek};
})();
