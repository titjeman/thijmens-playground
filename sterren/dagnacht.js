// Dagnacht: de zon zakt terwijl je bezig bent, en de hemel boven je landing is de echte (staanhemel.js).
// Je landt altijd in het licht, op een echte plek en een echt uur waarop de planeet of maan boven je mooi in beeld staat. Daarna loopt de tijd versneld door: de nacht valt één keer.
// Werelden die echt snel draaien, draaien hier ook snel. Bij andere sterren is alleen het verloop verzonnen: daar kent niemand de lengte van een dag.
// Lampen komen er nooit bij en gaan nooit weg. Vlak voor het tekenen krijgen zon, hemellicht en mist hun sterkte van dit moment, en meteen erna staat alles terug.
// Zo merkt geen enkel ander deel van het spel dat het nacht is, tenzij het ernaar vraagt: s.dn.nacht (0 dag, 1 nacht), s.dn.h (hoogte van de zon in graden) en s.dn.kou (0 tot 1).
const Dagnacht = (() => {
const {sin, cos, PI, min, max, hypot, atan2, asin, abs, log10, floor, round, sqrt} = Math, G = PI / 180, S_ = Staanhemel; let T = null;
const zacht = (a, b, x) => { const f = max(0, min(1, (x - a) / (b - a))); return f * f * (3 - 2 * f); }, meng = (a, b, f) => a + (b - a) * f;
Object.assign(BT.N, {
  dnOnder: ['De zon gaat onder. Het wordt nu snel kouder.', 'The Sun is setting. It gets colder fast now.'], dnOnderW: ['De zon gaat onder.', 'The Sun is setting.'], dnNacht: ['nacht', 'night']});
// waar je landt: [breedte, lengte, plaatselijk uur]. Gezocht (niet verzonnen) op plekken waar de planeet laag boven de horizon hangt, voor meer dan de helft verlicht is, en de zon van opzij komt en daarna echt ondergaat.
// Zonder planeet boven je: [breedte, lengte] en hoe hoog de zon staat als je landt
const ZIJ = u => [[-64, 288, u], [64, 288, u], [-64, 296, u + .5], [64, 296, u + .5]];
const PLEK = {Moon: [[-64, 312, 15], [64, 288, 13.4], [-60, 308, 15], [72, 288, 13.4]], Io: ZIJ(14.3), Europa: ZIJ(14.3), Ganymede: ZIJ(13.8), Callisto: ZIJ(14.2), Titan: [[56, 288, 14.2], [-72, 312, 15.8]], enceladus: [[56, 288, 14.1], [-72, 312, 15.7]], miranda: [[8, 80, 16.4]], Pluto: [[-8, 280, 13.8], [0, 280, 14.8]],
  Mars: [[18.4, 77.5]], Mercury: [[-56.3, 321.7]], Venus: [[-7.5, 303]], ceres: [[20, 239.3]], bennu: [[56, 43.5]]};
// lengte van een dag in uren voor werelden waar staanhemel.js geen plek voor heeft (gemeten draaiingen)
const ZONDAG = {vesta: 5.342, psyche: 4.196, arrokoth: 15.92, halley: 52.8, apophis: 30.6, dimorphos: 11.4, eris: 379, chariklo: 7.004, oumuamua: 8.1};
// altijd dezelfde kant naar hun ster (of zonder ster): daar gaat de zon nooit onder
const VAST = ['proxima', 'trappist', 'barnard', 'zwerver', 'pulsar', 'krab', 'schroot'];
const LUCHT = {Mars: 1, Titan: 2, Venus: 2};
// het licht van wat er 's nachts boven je hangt: kleur en sterkte. Zonder planeet blijft er sterlicht over
const SCHIJN = {Earth: [[.72, .84, 1], .3], Jupiter: [[1, .88, .74], .36], Saturn: [[1, .9, .68], .34], Uranus: [[.68, .95, 1], .34], Charon: [[.86, .86, .9], .24]}, STER = [[.62, .74, 1], .2];

const met = (k, q, f) => { const oud = S_.PLEK[k]; if (q) S_.PLEK[k] = {...oud, b: q[0], l: q[1]}; try { return f(); } finally { S_.PLEK[k] = oud; } };
const stand = (d, ms) => met(d.k, d.plek, () => S_.stand(d.k, ms));
// Hoeveel tellen je hebt tot de zon weg is, hangt af van hoelang jij het hier volhoudt (lucht en pak), zodat je de avond ook echt haalt: gemeten met tochtduur.py.
// Hoe snel de zon zakt, hangt alleen af van de wereld: hoe langer de echte dag, hoe trager. Op een trage wereld land je dus later op de middag.
// tel = het moment dat de zon de grond raakt en je de melding krijgt (LAAG graden). Vlak bij een pool zakt hij schuin en dus traag: het laatste stuk duurt dan hooguit SCHEMER tellen
const LAAG = 2.5, SCHEMER = 18;
const SNEL = 12, rond = u => 80 + (u - 4.2) * 3, traag = u => max(0, log10(max(1, u)) - 1.392), graad = u => .135 - .02 * traag(u);
const lucht = p => (190 + 36 * Smid.lvl('zuurstof')) / (1 + max(0, (p.h || .08) - .08) * 1.2), urenVan = p => { const k = p.wereld || p.bron; return S_.PLEK[k]?.zondag || ZONDAG[k] || 0; };
function tellen(p, u) { let t = .9 * lucht(p) * [1, 1.15, 1.35][Expeditie.zwaarte(p)]; try { const q = Overleven.schat(p, 1); t = min(t, (q.wie === 'kou' ? .33 : .4) * q.t); } catch {} if (Soorten.lief(p)) t = min(t * .62, 101); /* daar ligt minder en jaagt niets: een tocht is er korter */ return max(p.wereld === 'Venus' ? 30 : Soorten.lief(p) ? 101 : 106, min(420, t)) * (1 + .04 * traag(u || 24)); }
// voor het pakadvies: hoe ver de zon op tel t weg is, dus hoeveel van de nachtkou er dan is (0 tot 1). null: hier valt geen nacht
function plan(p) { const k = p.wereld || p.bron; if (p.alarm || p.gas || VAST.includes(k)) return null; const u = urenVan(p); if (u > 0 && u < SNEL) { const r = rond(u); return {tel: round(r / 2), kou: t => zacht(8, -14, 60 * sin(2 * PI * t / r + .37))}; } const tel = round(tellen(p, u)); return {tel, kou: t => zacht(8, -14, 20 * (1 - t / tel))}; }

// ---------------------------------------------------------------- bij het neerzetten (veld.js), voordat het licht er is
// geeft null als hier niets verandert. sc.zon krijgt de richting van de echte zon, gedraaid zodat de planeet staat waar het kader hem wil
function voor(p, vast, kd, sc, o = {}) {
  try { if (o.eerste || o.bl && !['vlieg', 'spuit', 'tuin', 'klif', 'bak', 'lied'].includes(o.bl) || p.alarm || VAST.includes(p.bron)) return null; const k = p.wereld || p.bron, d = {k, t: 0, nacht: 0, donker: 0, kou: 0, h: 20, dag: 1, uit: 0, lucht: LUCHT[k] || ((sc.mist || 0) > .002 && p.scene ? 3 : 0), uren: urenVan(p), bl: o.bl, zw: Expeditie.zwaarte(p)};
    d.snel = d.uren > 0 && d.uren < SNEL; if (PLEK[k] && S_.kan(k)) echt(d, vast, kd, sc, p); else nep(d, p, sc); return d;
  } catch (e) { console.warn('dagnacht', e?.message); return null; }
}
function echt(d, vast, kd, sc, p) {
  const {k} = d, q = d.plek = PLEK[k][(vast.nr || 0) % PLEK[k].length], nu = Date.now(), dag = S_.dagms(k), om = d.om = S_.PLEK[k].om, uur = u => met(k, q, () => +S_.opUur(k, nu, u)); let t0;
  if (om) t0 = uur(q[2]); else { // na de middag, als de zon laag genoeg staat. Op een wereld die snel draait juist in de ochtend: dan zie je hem over je heen trekken
    const doel = k === 'Mercury' || k === 'Mars' ? 17 : 22; let u = d.snel ? 6 : 12; for (let i = 0; i < 240; i++, u += .05) { const h = stand(d, uur(u)).zon.hoogte; if (d.snel ? h > doel || u > 11.9 : h < doel) break; } t0 = uur(u);
  }
  const wegOp = x => stand(d, t0 + x * dag / 24).zon.hoogte < (d.snel ? 0 : LAAG); let u = .1; for (; u < 13; u += .1) if (wegOp(u)) break; if (!d.snel) { u = max(0, u - .1); while (u < 13 && !wegOp(u)) u += .01; }
  d.tel = 0; if (!d.snel) { d.tel = tellen(p, d.uren); const w = d.tel * graad(d.uren) / 15; if (w < u || !om) { t0 += (u - w) * dag / 24; u = w; } } // land zoveel later op de middag dat de zon op tijd onder is
  if (k === 'Mars') { let bs = -1; const t = t0; for (let i = 0; i < 24; i++) { const l = stand(d, t + i * dag), f = l.l.find(o => o.b === 'Phobos'), s = f.hoogte < 8 || f.schaduw ? 0 : 40 - abs(f.hoogte - 34); if (s > bs) { bs = s; t0 = t + i * dag; } } } // een dag waarop Phobos boven je staat
  d.echt = 1; d.t0 = t0; d.tempo = d.snel ? dag / 1000 / rond(d.uren) : u * dag / 24 / 1000 / d.tel; d.stap = d.snel ? .4 : 2; if (!d.snel) { let k2 = u; while (k2 < u + 4 && stand(d, t0 + k2 * dag / 24).zon.hoogte > -1) k2 += .05; d.na = max(1, (k2 - u) * dag / 24 / 1000 / d.tempo / SCHEMER); } // echte seconden per tel in het spel, en om de hoeveel tellen we rekenen
  const A = stand(d, t0), hero = om && A.l.find(o => o.b === om); let a;
  if (hero) { d.heldaz = atan2(hero.v[0], hero.v[2]); a = vast.yaw + kd.a * G - d.heldaz; } else { const z = sc.zon || [-.7, .35, .6]; a = atan2(z[0], z[2]) - atan2(A.zon.v[0], A.zon.v[2]); d.zonaz = atan2(A.zon.v[0], A.zon.v[2]) + a - vast.yaw; }
  d.psi = a; const v = draai(A.zon.v, a); sc.zon = [v[0], max(.16, v[1]), v[2]];
}
// bij een andere ster of een kei zonder berekende hemel: de zon loopt een schuine boog, zoals overal waar je niet op de evenaar staat
function nep(d, p, sc) {
  const z = sc.zon || [-.7, .35, .6], l = hypot(...z), a = atan2(z[0], z[2]), e = min(.5, asin(z[1] / l)); if (p.k === 'puin' || !p.hip) d.uren ||= 30; d.snel = d.uren > 0 && d.uren < SNEL; d.tel = d.snel ? 0 : tellen(p, d.uren); const y = d.snel || !d.uren ? max(.26, e) : max(.12, min(.6, d.tel * graad(d.uren) * G * .85)), S = [sin(a) * cos(y), sin(y), cos(a) * cos(y)], f = .55; d.S0 = S; d.as = [cos(a) * cos(f), sin(f), -sin(a) * cos(f)]; sc.zon = [...S];
  if (boog(d, .02)[1] > S[1]) d.as = d.as.map(x => -x);
  if (d.snel) d.w = 2 * PI / rond(d.uren); else { let h = 0; while (h < 3 && boog(d, h)[1] > LAAG * G) h += .01; d.w = h / d.tel; let k2 = h; while (k2 < h + 1 && boog(d, k2)[1] > -G) k2 += .01; d.na = max(1, (k2 - h) / d.w / SCHEMER); }
}
const boog = (d, h) => { const [x, y, z] = d.S0, [a, b, c] = d.as, C = cos(h), S = sin(h), i = (a * x + b * y + c * z) * (1 - C); return [x * C + (b * z - c * y) * S + a * i, y * C + (c * x - a * z) * S + b * i, z * C + (a * y - b * x) * S + c * i]; };
const draai = (v, a) => { const c = cos(a), s = sin(a); return [v[0] * c + v[2] * s, v[1], v[2] * c - v[0] * s]; };

// ---------------------------------------------------------------- als alles staat (einde van het laden)
const SOM = a => a.reduce((x, y) => x + y, 0);
function begin(s, T_) {
  T = T_; const d = s.dn; if (!d) return; d.zv = new T.Vector3(...s.zd.toArray()); d.basis = {lo: s.sc.lo || [0, 0, 0], hi: s.sc.hi || [0, 0, 0]}; d.kl = new T.Color; d.kleurig = SOM(d.basis.lo) > .01; d.qa = new T.Quaternion; d.qb = new T.Quaternion; d.qp = new T.Quaternion; d.m4 = new T.Matrix4; d.y = new T.Vector3(0, 1, 0);
  d.q0 = s.st?.g.quaternion.clone(); if (d.echt) for (const o of s.hemel.children) if (o.isPoints) o.visible = false; // verzonnen sterren weg: hier staan de echte
  koepel(s, d); hoed(s, d); vondsten(s, d); zet(s, d); licht(s, d); if (s.st) s.st.g.visible = true; /* alvast vertalen; het eerste beeld zet hem goed */
}
// na de landing kan de kijkrichting nog een beetje verschuiven (uitzicht.js): dan schuift de hele hemel mee
function kader(s) { const d = s.dn; if (!d?.echt) return; d.psi = d.heldaz != null ? s.yaw + Wereldplek.kader(s.p, s.vast.nr).a * G - d.heldaz : d.zonaz + s.yaw - atan2(d.A?.zon.v[0] ?? 0, d.A?.zon.v[2] ?? 1); if (d.heldaz == null) { const v = stand(d, d.t0).zon.v; d.psi = d.zonaz + s.yaw - atan2(v[0], v[2]); } if (d.zv) { zet(s, d); licht(s, d); } }

// de koepel: dezelfde bol en dezelfde kleuren, maar met een sterkte, een gloed om de lage zon en 's nachts de Melkweg op zijn echte plek
const rd = (r, e) => [cos(e * G) * cos(r * G), cos(e * G) * sin(r * G), sin(e * G)], MWP = rd(192.859, 27.128), MWC = rd(266.405, -28.936), n3 = v => [v[0], v[2], -v[1]];
function koepel(s, d) {
  const m = s.hemel.material; if (!m?.isMeshBasicMaterial || !m.vertexColors) return; const u = d.u = {dnDag: {value: 1}, dnZon: {value: new T.Vector3(0, 1, 0)}, dnGloed: {value: new T.Vector3}, dnNacht: {value: new T.Vector3}, dnMelk: {value: 0}, dnP: {value: new T.Vector3(0, 1, 0)}, dnC: {value: new T.Vector3(1, 0, 0)}};
  m.onBeforeCompile = h => { Object.assign(h.uniforms, u); h.vertexShader = 'varying vec3 dnV;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n dnV=position;');
    h.fragmentShader = `varying vec3 dnV;uniform vec3 dnZon,dnGloed,dnNacht,dnP,dnC;uniform float dnDag,dnMelk;
float dnH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float dnR(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(dnH(i),dnH(i+vec3(1,0,0)),f.x),mix(dnH(i+vec3(0,1,0)),dnH(i+vec3(1,1,0)),f.x),f.y),mix(mix(dnH(i+vec3(0,0,1)),dnH(i+vec3(1,0,1)),f.x),mix(dnH(i+vec3(0,1,1)),dnH(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 dnW(vec3 d){float b=dot(d,dnP);if(abs(b)>.5)return vec3(0.);vec3 q=vec3(b*2.2,dot(d,dnC),dot(d,cross(dnP,dnC)))*5.+9.;float m=.5+.5*dot(normalize(d-dnP*b),dnC),n=.55*dnR(q)+.3*dnR(q*2.3)+.15*dnR(q*5.1),B=.1+.07*m,w=exp(-b*b/(B*B))*(.3+.7*m*m)*(.45+1.1*n),k=(b-.012+.09*(n-.5))/.032;return vec3(.8,.86,1.)*w*(1.-.62*exp(-k*k)*smoothstep(.35,.9,m));}
` + h.fragmentShader.replace('#include <opaque_fragment>', `{vec3 d=normalize(dnV);float a=max(0.,dot(d,dnZon)),y=max(0.,d.y);outgoingLight=outgoingLight*dnDag+dnGloed*(pow(a,26.)*.8+pow(a,4.)*.4*exp(-y*3.5))+dnNacht*(1.-.55*min(1.,y*1.6));if(dnMelk>.001&&d.y>-.12)outgoingLight+=dnW(d)*dnMelk;}
#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'dagnacht'; m.needsUpdate = true;
}

// ---------------------------------------------------------------- waar alles staat op dit moment
const v3 = (o, a, b, f, psi) => { const x = meng(a[0], b[0], f), y = meng(a[1], b[1], f), z = meng(a[2], b[2], f), c = cos(psi), s = sin(psi), l = hypot(x, y, z) || 1; return o.set((x * c + z * s) / l, y / l, (z * c - x * s) / l); };
const quat = (d, S, q) => { const M = S_.draai(S.f); /* sterren staan als (v0, v2, -v1): zie naar3 in hemelkijk.js */ d.m4.set(M[0], M[2], -M[1], 0, M[3], M[5], -M[4], 0, M[6], M[8], -M[7], 0, 0, 0, 0, 1); q.setFromRotationMatrix(d.m4); };
function zet(s, d) {
  if (d.echt) { const i = floor(d.t / d.stap), f = d.t / d.stap - i; if (i !== d.i) { d.A = d.i === i - 1 && d.B ? d.B : stand(d, d.t0 + i * d.stap * d.tempo * 1000); d.B = stand(d, d.t0 + (i + 1) * d.stap * d.tempo * 1000); d.i = i; quat(d, d.A, d.qa); quat(d, d.B, d.qb); }
    v3(d.zv, d.A.zon.v, d.B.zon.v, f, d.psi); d.deel = meng(d.A.zon.deel, d.B.zon.deel, f); if (s.st) s.st.g.quaternion.copy(d.qa).slerp(d.qb, f).premultiply(d.qp.setFromAxisAngle(d.y, d.psi));
    for (const o of s.zicht || []) { const b = o.q.id ? o.q.id.slice(2) : o.q.n, j = d.A.l.findIndex(q => q.b === b); if (j < 0) continue; const a = d.A.l[j], c = d.B.l[j]; v3(o.v, a.v, c.v, f, d.psi); o.g.position.copy(o.v).multiplyScalar(560); if (o.zon) v3(o.zon, a.zon, c.zon, f, d.psi); o.nu = a; o.g.visible = o.v.y > -.3; if (o.g.kr) o.g.kr.quaternion.setFromUnitVectors(d.zz ??= new T.Vector3(0, 0, 1), (d.tm ??= new T.Vector3).copy(o.v).negate()); }
  } else { const h = d.t * d.w, v = boog(d, h); d.zv.set(...v).normalize(); d.deel = 1; if (s.st && d.q0) s.st.g.quaternion.setFromAxisAngle((d.tm ??= new T.Vector3).set(...d.as), h).multiply(d.q0); for (const o of s.zicht || []) if (o.zon) o.zon.copy(d.zv); }
  d.h = asin(max(-1, min(1, d.zv.y))) / G; for (const [o, r, plat] of s.zonb || []) { o.position.copy(d.zv).multiplyScalar(r); o.visible = d.h > -5; if (plat) o.quaternion.setFromUnitVectors(d.zz ??= new T.Vector3(0, 0, 1), (d.tm ??= new T.Vector3).copy(d.zv).negate()); }
  const q = s.st?.g.quaternion; if (d.u) { d.u.dnZon.value.copy(d.zv); if (q) { d.u.dnP.value.set(...n3(MWP)).applyQuaternion(q); d.u.dnC.value.set(...n3(MWC)).applyQuaternion(q); } }
}
// hoeveel licht er is. Wat onder de horizon zakt, wordt overgenomen door de planeet boven je, of door de sterren
function licht(s, d) {
  const h = d.h, lu = d.lucht, breed = d.snel ? 1.7 : 1; d.dag = (lu ? zacht(-10 * breed, 9 * breed, h) : zacht(-3 * breed, d.snel ? 9 * breed : 5.5, h)) * (d.deel ?? 1); d.nacht = 1 - zacht(-6 * breed, 3, h); d.op = d.nacht > (lu === 1 ? .7 : lu ? .5 : .4); /* nu komt tevoorschijn wat er alleen 's nachts is: zonder lucht is het meteen donker, met lucht schemert het nog even */ d.donker = zacht(3, -7, h); d.kou = zacht(8, -14, h); d.laag = lu ? 1 - zacht(2, 20, h) : 0;
  const z = zacht(-1.5, lu ? 13 : d.snel ? 7 : 4.5, h) * (d.deel ?? 1), b = (s.zicht || []).filter(o => o.nu && SCHIJN[o.nu.b] && !o.q.vaag && o.v.y > .03).sort((a, c) => c.q.breed - a.q.breed)[0], [k, st] = b ? SCHIJN[b.nu.b] : STER, m = st * zacht(-1, -7, h); d.schijn = b ? b.nu.b : null;
  if (z > .001) { s.zd.copy(d.zv); s.zd.y = max(.075, s.zd.y); d.zf = z; d.zm = 0; } else { if (b) s.zd.copy(b.v); else s.zd.set(-d.zv.x, .9, -d.zv.z); s.zd.y = max(.34, s.zd.y); d.zf = m; d.zm = 1; } s.zd.normalize(); d.schk = k;
  if (d.u) { const n = d.nacht, {lo, hi} = d.basis, u = d.u, L = max(...lo, .001), g = lu === 1 ? [.34, .46, .62] : lu ? [lo[0] * .9 + .1, lo[1] * .6 + .03, lo[2] * .45] : [0, 0, 0], k_ = d.laag * zacht(-12, 1, h) * (lu === 2 ? .35 : 1); u.dnDag.value = d.dag; u.dnGloed.value.set(...g).multiplyScalar(k_); if (d.kleurig) u.dnNacht.value.set(.035 + .05 * lo[0] / L, .042 + .045 * lo[1] / L, .085 + .03 * lo[2] / L).multiplyScalar(n * (lu ? .55 : .4)); u.dnMelk.value = lu === 2 ? 0 : .06 * n; }
  /* bergen in de verte hebben geen mist en zouden 's nachts blijven gloeien; een stofhoos licht zelf ook niet op */ if (!s.bl) { for (const m of d.berg ??= bergen(s)) m.color.setRGB(meng(.2, 1, d.dag), meng(.25, 1, d.dag), meng(.42, 1, d.dag)); if (s.e?.t === 'hoos') for (const q of s.e.l) q.pt.material.opacity = .6 * meng(.22, 1, d.dag); }
  if (s.st) { const al = s.st.punten.material.uniforms.al; al.value = s.st.dag && !s.hk ? zacht(.25, 1, d.nacht) * (lu === 2 ? 0 : 1) : 1; } // door de nevel van Titan en Venus zie je geen ster
}
// vlak voor en vlak na elk beeld. Ook voor foto's, want dit hangt aan de scène zelf
const bergen = s => { const l = new Set; s.S.traverse(o => { const m = o.material; if (m?.vertexColors && !m.isMeshBasicMaterial && m.color && m.customProgramCacheKey?.() === 'berg') l.add(m); }); return [...l]; };
function hoed(s, d) {
  const S = s.S, oud = [], K = new T.Color, F = new T.Color; d.lamp = S.children.filter(o => o.isHemisphereLight || o === s.zon); const L = d.lamp.map(o => ({o, i: 0, c: new T.Color}));
  S.onBeforeRender = ren => { if (d.uit || s.tun || !d.zv || oud.length) return; const n = d.nacht, x = s.ex?.donker && s.ex.li ? s.ex.donker : 0, un = 1 - .93 * x, uh = 1 - .88 * x, ue = 1 - .9 * x, bl = !!s.bl, nh = s.ex?.lief || !s.ex?.li ? .58 : d.snel ? .5 : .42, dag = d.dag; // wat 'het donker' (expeditie.js) al wegneemt, nemen wij niet nog eens weg
    oud.push(S.environmentIntensity, ren.toneMappingExposure); for (const q of L) { q.i = q.o.intensity; q.c.copy(q.o.color); }
    if (bl) ren.toneMappingExposure *= meng(.5, 1, dag);
    for (const o of d.lamp) { if (o === s.zon) { o.intensity *= min(1, d.zf / un) * (bl ? 1.5 - .5 * dag : 1); if (d.zm) o.color.setRGB(...d.schk); else if (d.laag) o.color.lerp(K.setRGB(...(d.lucht === 1 ? [.86, .9, 1] : [1, .62, .36])), d.laag * .7); } else { if (!bl) o.intensity *= min(1, meng(nh, 1, dag) / uh); o.color.lerp(K.setRGB(.45, .6, .98), .7 * n); } }
    if (!bl) S.environmentIntensity *= min(1, meng(.3, 1, dag) / ue);
    if (S.fog) { F.copy(S.fog.color); const u = d.u; S.fog.color.multiplyScalar(dag); if (u) { S.fog.color.r += u.dnNacht.value.x * .8; S.fog.color.g += u.dnNacht.value.y * .8; S.fog.color.b += u.dnNacht.value.z * .8; } } };
  S.onAfterRender = ren => { if (!oud.length) return; [S.environmentIntensity, ren.toneMappingExposure] = oud; for (const q of L) { q.o.intensity = q.i; q.o.color.copy(q.c); } if (S.fog) S.fog.color.copy(F); oud.length = 0; };
}

// ---------------------------------------------------------------- elke tel (veld.js)
function tik(s, dt) {
  const d = s.dn; if (!d || d.uit || !d.zv) return; d.t += dt * (d.na > 1 && d.h < LAAG && d.h > -1 ? d.na : 1); zet(s, d); licht(s, d); vondstTik(s, d);
  if (!d.zei && d.h < LAAG && !s.tun && !s.bl && !s.schrik) { d.zei = 1; if (!d.snel) s.meldw(BT.t(d.k === 'Venus' || d.k === 'Titan' ? 'dnOnderW' : 'dnOnder'), 3000); }
}
// hoe koud het wordt: van de temperatuur van nu naar de echte nachttemperatuur (gemeten uitersten uit staanhemel.js), bij een andere ster een schatting
const temp = (s, nu, schaduw) => { const d = s.dn; if (d.uit) return nu; const q = !s.p.hip && Metingen.van(s.p)[3], n = Number.isFinite(q) ? min(schaduw, q) : schaduw - 14; return nu + (n - nu) * d.kou; };
// ---------------------------------------------------------------- wat je alleen 's nachts vindt
// Spannende werelden: twee stenen die 's nachts gaan gloeien, van het zeldzaamste dat hier ligt, met iets meer erin dan een gewone steen (meer maakt het zeldzaamste gewoon). Ze komen op waar jij op dat moment loopt. Lieve werelden: alleen lichtjes boven de grond, om naar te kijken. Alles staat al klaar vanaf het laden
function vondsten(s, d) {
  if (s.bl || !(+Smid.s.vl > 1) || s.tocht === 'eerste') return; if (!s.ex?.lief) { d.glim = []; for (let i = 0, n = min(2, Vondsten.MEEST - Vondsten.stof(s).length - (s.pr?.l.length || 0)); i < n; i++) { const [x, z] = s.plek(s.rand * (.14 + .07 * i), s.rand * (.24 + .08 * i)), q = s.erts(Mineralen.zeldzaam(s.p), 4, x, z, {glim2: 1, groot: 1.1, vast: 1}), g = s.b.gloed(0x5fd4f0, 5.6), h = s.b.gloed(0x5fd4f0, 1); g.position.y = .9; h.scale.set(1.5, 15, 1); h.position.y = 5; q.g.add(g, h); q.gz = h; q.gl = g; q.weg = true; q.g.visible = false; d.glim.push(q); } return; }
  const n = 240, a = new Float32Array(n * 3), P = d.stipP = []; for (let i = 0; i < n; i++) { const x = s.x + 84 * (Math.random() - .5), z = s.z + 84 * (Math.random() - .5); P.push([x, z, .3 + 2.2 * Math.random() ** 2, Math.random() * 9]); a.set([x, s.H(x, z) + .5, z], i * 3); }
  const g = new T.BufferGeometry; g.setAttribute('position', new T.BufferAttribute(a, 3)); const p = d.stip = new T.Points(g, new T.PointsMaterial({size: .78, map: s.b.gloedT(), color: 0xb8fff0, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending})); p.frustumCulled = false; s.S.add(p);
}
function dichtbij(s, q, i) { // schuin voor je, vrij van stenen en van de lander
  for (let k = 0; k < 40; k++) { const a = s.yaw + (i ? -1 : 1) * (.18 + .03 * k * Math.random()), r = 22 + 12 * i + Math.random() * 8, x = s.x + sin(a) * r, z = s.z + cos(a) * r; if (hypot(x, z) > s.rand - 8 || hypot(x, z) < 12 || s.blok.some(b => hypot(b[0] - x, b[1] - z) < b[2] + 2.5) || s.dk.some(o => o !== q && !o.weg && hypot(o.x - x, o.z - z) < 5)) continue; q.x = x; q.z = z; q.g.position.set(x, s.H(x, z) - .06, z); return; }
}
function vondstTik(s, d) {
  const aan = d.op; if (d.glim) for (const q of d.glim) { if (aan && !q.op) { q.op = 1; if (!s.tun && d.glim.indexOf(q) < 2) dichtbij(s, q, d.glim.indexOf(q)); q.weg = false; q.g.visible = true; } else if (!aan && q.op && !q.weg) { q.op = 0; q.weg = true; q.g.visible = false; } if (q.op && !q.weg) { q.gl.material.opacity = .8 + .2 * sin(d.t * 1.7 + q.x); q.gz.material.opacity = .34 + .1 * sin(d.t * 1.7 + q.x); } }
  if (d.stip) { d.stip.material.opacity = zacht(.15, .42, d.nacht); if (d.nacht > .15) { const a = d.stip.geometry.attributes.position; for (let i = 0; i < d.stipP.length; i++) { const q = d.stipP[i]; let om = 0; /* het veld van lichtjes loopt met je mee */ for (const [k, m] of [[0, s.x], [1, s.z]]) if (abs(q[k] - m) > 42) { q[k] += 84 * round((m - q[k]) / 84); om = 1; } const [x, z, h, f] = q; if (om) a.setY(i, s.H(x, z) + h); a.setXYZ(i, x + .8 * sin(d.t * .5 + f), a.getY(i), z + .8 * cos(d.t * .4 + f * 2)); if (i % 6 === d.stapje) a.setY(i, s.H(x, z) + h + .25 * sin(d.t * .9 + f)); } d.stapje = ((d.stapje || 0) + 1) % 6; a.needsUpdate = true; } }
}
// alleen voor tests en beelden: meteen naar tel t
const spring = (s, t) => { const d = s.dn; if (!d) return; d.t = t; d.i = null; d.B = null; zet(s, d); licht(s, d); };
return {voor, begin, kader, tik, temp, spring, PLEK, ZONDAG, VAST, tellen, rond, lucht, plan, traag};
})();
