// Uitzicht: wat er vanaf deze plek aan de hemel staat, met de schijngrootte die daarbij hoort.
// Zonnestelsel: middellijn gedeeld door afstand. Kleine schijven staan iets groter (maximaal 1,6 keer), anders zie je ze op een telefoon niet.
// Andere sterren: de ster zelf is gerekend uit gemeten licht en temperatuur. De manen en buurwerelden daar zijn ingevuld.
const Uitzicht = (() => {
const {sin, cos, PI, min, max, sqrt, asin, atan2, round, hypot} = Math, t_ = BT.t, G = PI / 180; let T = null, tex = null;
const nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d}), MAAN = .52, ZON = .533;
// breed = graden aan de hemel. a = links (+) of rechts (-) van waar je na de landing kijkt, h = hoogte, beide in graden
const B = {
  Moon: [{n: 'Aarde', id: 'm:Earth', tex: 'earth2', fel: 1.5, breed: 1.9, a: -26, h: 8.5, rand: [.35, .6, 1]}],
  Mars: [{n: 'Phobos', id: null, kaal: [.34, .29, .26], breed: .2, a: -31, h: 12.5, plat: [1.25, .95, 1], keer: 3}],
  Io: [{n: 'Jupiter', id: 'p:Jupiter', tex: 'jupiter', breed: 19.5, a: -31, h: 8.5}, {n: 'Europa', id: 'm:Europa', tex: 'europa', breed: .6, a: 25, h: 10.5}],
  Europa: [{n: 'Jupiter', id: 'p:Jupiter', tex: 'jupiter', breed: 12.2, a: -32, h: 8.5}, {n: 'Io', id: 'm:Io', tex: 'io', breed: .7, a: -17, h: 12.5}],
  Ganymede: [{n: 'Jupiter', id: 'p:Jupiter', tex: 'jupiter', breed: 7.7, a: -30, h: 8.5}, {n: 'Europa', id: 'm:Europa', tex: 'europa', breed: .4, a: -15, h: 11.5}],
  Callisto: [{n: 'Jupiter', id: 'p:Jupiter', tex: 'jupiter', breed: 4.3, a: -28, h: 8.5}, {n: 'Ganymedes', id: 'm:Ganymede', tex: 'ganymede', breed: .35, a: -16, h: 10.5}],
  Titan: [{n: 'Saturnus', id: 'p:Saturn', tex: 'saturn', breed: 5.6, a: -28, h: 9.5, vaag: .13, ring: .03}],
  enceladus: [{n: 'Saturnus', id: 'p:Saturn', tex: 'saturn', breed: 28, a: -33, h: 10.5, ring: .012, fel: .64}],
  miranda: [{n: 'Uranus', id: 'p:Uranus', tex: 'uranus', breed: 22.6, a: -24, h: 13}],
  Pluto: [{n: 'Charon', id: null, soort: 2, kl: [[.36, .35, .34], [.2, .19, .19], [.4, .2, .13]], breed: 3.7, a: -27, h: 8.5}]};
// hoe breed de zon er is, vergeleken met thuis
const ZONB = {Moon: 1, Mercury: 2.6, Venus: 1.4, Mars: .66, Io: .19, Europa: .19, Ganymede: .19, Callisto: .19, Titan: .1, enceladus: .1, ceres: .36, miranda: .05, Pluto: .025};
// echte begeleiders: de ster staat in werkelijkheid niet alleen
const DUBBEL = {71683: ['Alpha Centauri B', 0xffc98a], 71681: ['Alpha Centauri A', 0xfff0d0], 32349: ['Sirius B', 0xdfe8ff], 36850: ['Castor B', 0xe8eeff], 24608: ['Capella B', 0xffedc0], 14576: ['Algol B', 0xffc890], 65378: ['Mizar B', 0xeef2ff], 95947: ['Albireo B', 0x9fc0ff], 65474: ['Spica B', 0xb8d0ff], 60718: ['Acrux B', 0xb8d0ff], 80763: ['Antares B', 0xc8dcff], 24436: ['Rigel B', 0xc8dcff], 37279: ['Procyon B', 0xe8eeff]};
const GAS = [[[.72, .55, .36], [.9, .8, .62], [.5, .27, .16]], [[.22, .42, .62], [.55, .74, .86], [.12, .25, .46]], [[.62, .5, .66], [.85, .76, .82], [.36, .25, .42]], [[.5, .6, .42], [.82, .84, .62], [.28, .38, .27]], [[.75, .38, .26], [.93, .66, .44], [.4, .14, .12]]];
const KAAL = [[[.5, .47, .44], [.24, .22, .21], [.6, .56, .5]], [[.62, .68, .72], [.32, .42, .5], [.85, .88, .9]], [[.52, .33, .22], [.25, .15, .11], [.7, .5, .34]]];
// rijke werelden met een eigen palet krijgen een bol die daarbij past: terracotta met roomkleurige banden, en een mosgroene maan
const EIGENKL = {24608: [[.8, .44, .21], [.96, .76, .48], [.42, .2, .1]], 71683: [[.5, .58, .42], [.19, .27, .21], [.74, .74, .55]]};
// licht, omvang en jaar bij een ster. De planeet staat waar het zo warm is als de meter zegt
function ster(p) {
  const o = p.o || p.ster, d = o && Diepte.ster(o); if (!d?.T || !d.L) return null; const [w, s] = Soorten.temp(p) || Metingen.van(p), Tp = 273 + (w + s) / 2, a = sqrt(d.L) * (288 / Tp) ** 2, M = d.M || max(.3, min(40, d.T > 9000 || d.R < 4 ? d.L ** .29 : 1.8)); return {o, d, a, jaar: sqrt(a ** 3 / M), breed: d.R / a};
}
function omgeving(p) {
  const k = p.wereld || p.bron; if (B[k]) return B[k]; if (!p.hip) return []; const h = p.hip, g = EIGENKL[h] || GAS[h % 5], m = EIGENKL[h] || KAAL[h % 3], m2 = KAAL[(h + 1) % 3], l = [];
  if (DUBBEL[h]) l.push({n: DUBBEL[h][0], punt: DUBBEL[h][1], breed: .5, a: -23, h: 12.5, dubbel: 1});
  switch (h % 4) {
    case 0: l.push({n: t_('zGas'), soort: 1, kl: g, breed: 17, a: -32, h: 9.5, ring: .34, gas: 1}); break;
    case 1: l.push({n: t_('zMaan'), soort: 2, kl: m, breed: 3.4, a: -29, h: 9.5, maan: 1}, {n: t_('zMaan'), soort: 2, kl: m2, breed: 1.5, a: 20, h: 12.5, maan: 1}); break;
    case 2: l.push({n: t_('zGas'), soort: 1, kl: g, breed: 11, a: -31, h: 9.5, gas: 1}, {n: t_('zMaan'), soort: 2, kl: m, breed: 1.1, a: -16, h: 13.5}); break;
    default: l.push({n: t_('zMaan'), soort: 2, kl: m, breed: 6.5, a: -30, h: 9.5, maan: 1});
  } return l;
}
const laad = n => { tex ??= {}; if (!tex[n]) { tex[n] = new T.TextureLoader().load(`tex/${n}`); tex[n].colorSpace = T.SRGBColorSpace; tex[n].anisotropy = 4; } return tex[n]; };
const RUIS = `float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}
float krat(vec3 p){vec3 i=floor(p),f=fract(p)-.5;float r=.2+.22*h3(i+3.),d=length(f-(vec3(h3(i),h3(i+5.),h3(i+9.))-.5)*.3)/r;return h3(i+1.)<.45?0.:d<1.?mix(-.5,.5,d*d):.5*exp(-(d-1.)*5.);}`;
// een bol aan de hemel met zijn eigen licht: dezelfde zon als op de grond, dus ook dezelfde schijngestalte
function bol(q, r, zd, sterkte, lucht) {
  const soort = q.tex ? 0 : q.soort || 2, kl = q.kl || (q.kaal ? [q.kaal, q.kaal.map(x => x * .55), q.kaal.map(x => x * 1.25)] : [[1, 1, 1], [1, 1, 1], [1, 1, 1]]), g = new T.Group();
  const u = {m: {value: q.tex ? laad(q.tex + '.jpg') : null}, zon: {value: zd}, soort: {value: soort}, a: {value: new T.Vector3(...kl[0])}, b: {value: new T.Vector3(...kl[1])}, c: {value: new T.Vector3(...kl[2])}, rand: {value: new T.Vector3(...(q.rand || [0, 0, 0]))}, st: {value: sterkte * (q.fel || 1)}, z: {value: (q.breed * 7.3) % 5}, kaart: {value: q.n === 'Charon' ? 1 : 0}, lucht: {value: lucht ? 1 : 0}};
  const m = new T.ShaderMaterial({uniforms: u, vertexShader: 'varying vec3 N,P,W;varying vec2 u2;void main(){u2=uv;P=position;N=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec3 N,P,W;varying vec2 u2;uniform sampler2D m;uniform vec3 zon,a,b,c,rand;uniform float soort,st,z,kaart,lucht;${RUIS}
    void main(){vec3 n=normalize(N),p=normalize(P),k;float l=dot(n,zon),v=max(0.,-dot(n,normalize(W)));
     if(soort<.5)k=texture2D(m,u2).rgb;
     else if(soort<1.5){float w=fb(p*vec3(3.,5.,3.)+z)*.5,y=p.y*7.+w*1.5+z;float s=.5+.5*sin(y*2.1),t=.5+.5*sin(y*5.3+2.*fb(p*vec3(4.,14.,4.)));k=mix(mix(a,b,s),c,t*.42);k*=.86+.28*fb(p*vec3(6.,26.,6.)+z);float vl=length((p-normalize(vec3(.45,-.3,.85)))*vec3(1.,2.1,1.));k=mix(k,c*1.25,.75*smoothstep(.22,.1,vl));}
     else{float f=fb(p*3.1+z);k=mix(b,a,smoothstep(.3,.62,f));float q=krat(p*4.+z)+.6*krat(p*9.+z)+.35*krat(p*19.);k*=1.+.55*q;k=mix(k,c,.45*smoothstep(.6,.75,fb(p*7.+z)));if(kaart>.5)k=mix(k,c,smoothstep(.62,.9,p.y+.12*f));}
     float d=soort<1.5?smoothstep(-.12,.75,l)*.95:smoothstep(-.03,.3,l)*(.55+.5*max(l,0.));d*=soort<1.5?.45+.55*pow(v,.45):1.;
     float g=dot(k,vec3(.3,.59,.11));k=max(vec3(0.),mix(vec3(g),k,1.3));k*=mix(.62,1.,smoothstep(.12,.62,g));
     vec3 o=k*d*.92+rand*pow(1.-v,2.6)*smoothstep(-.2,.5,l)*.8;gl_FragColor=lucht>.5?vec4(o*1.02,st*smoothstep(.0,.3,d)):vec4(o*st,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`, transparent: lucht, depthWrite: !lucht});
  const s = new T.Mesh(new T.SphereGeometry(r, 56, 36), m); if (q.plat) s.scale.set(...q.plat); s.renderOrder = -3; g.add(s);
  if (q.ring) { const ri = new T.Mesh(new T.RingGeometry(r * 1.236, r * 2.27, 150, 1), new T.ShaderMaterial({uniforms: {m: {value: laad('ringen.png')}, r: {value: r}, zon: {value: zd}, st: {value: sterkte}}, vertexShader: 'varying vec3 P,W;uniform float r;void main(){P=position/r;W=mat3(modelMatrix)*position/r;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 P,W;uniform sampler2D m;uniform vec3 zon;uniform float st;void main(){vec4 k=texture2D(m,vec2((length(P)-1.236)/1.034,.5));float t=dot(W,zon)/dot(W,W);float L=length(W),c=dot(W,zon);float s=c<0.?smoothstep(.96,1.04,length(W-zon*c)):1.;gl_FragColor=vec4(k.rgb*vec3(1.,.94,.82)*.85*s,k.a*min(1.,st*1.1));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', transparent: true, depthWrite: false, side: T.DoubleSide})); ri.renderOrder = -2; ri.userData.kantel = q.ring; g.add(ri); g.ri = ri; }
  return g;
}
// altijd minstens een halve schijf in het licht, ook als de zon er toevallig achter staat
const licht = (zd, v) => { const z = zd.clone(); for (let i = 0; i < 12 && z.clone().normalize().dot(v) > -.45; i++) z.addScaledVector(v, -.3); return z.normalize(); };
const richting = (a, h, yaw) => { const y = yaw + a * G, e = h * G; return new T.Vector3(sin(y) * cos(e), sin(e), cos(y) * cos(e)); };
// de grootste is de blikvanger: die staat waar het kader hem wil. De rest houdt zijn afstand tot de blikvanger, maar gespiegeld: die stond vroeger rechts
const plaats = (l, q, k) => { const m = l.reduce((a, c) => c.breed > a.breed && !c.punt ? c : a, l[0]); return q === m ? [k.a, k.h] : [k.a - (q.a - m.a) * (q.a - m.a > 40 ? 1 : 1.15), max(5, k.h + q.h - m.h)]; };
function zet(o, s, yaw, k) { const {q, v, g} = o; v.copy(richting(...plaats(s.zicht.map(o => o.q), q, k), yaw)); g.position.copy(v).multiplyScalar(560); o.zon?.copy(licht(s.zd, v)); g.kr?.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), v.clone().negate()); }
// een rijke wereld zet je pas aan het eind neer, met zijn eigen kijkrichting: dan schuift de hemel mee
const kader = (s, p) => { const k = Wereldplek.kader(p); for (const o of s.zicht || []) zet(o, s, s.yaw, k); if (s.dn) Dagnacht.kader(s); };
function maak(T_, b, s, p, sc, don) {
  T = T_; const dag = !don, l = s.zicht = [], k = Wereldplek.kader(p), L = omgeving(p);
  for (const q of L) {
    const v = richting(...plaats(L, q, k), s.vast?.yaw ?? .12), zl = licht(s.zd, v), w = s.dn?.echt && q.breed >= 3.5 ? q.breed : q.breed < 8 ? min(q.breed * (q.keer || 1.6), max(8, q.breed)) : q.breed; let g;
    if (q.punt) { g = new T.Group(); for (const [k, r] of [[q.punt, 70], [0xffffff, 15]]) { const c = b.gloed(k, r); c.material.fog = false; g.add(c); } }
    else { g = bol(q, 560 * sin(w / 2 * G), zl, q.vaag || (dag ? .86 : 1), dag); if (!q.vaag) g.children[0].rotation.set(.1, q.n === 'Aarde' ? 2.2 : p.hip % 6 || 1.4, .06); if (g.ri) { g.ri.rotation.set(-PI / 2 + q.ring, 0, 0); const z = new T.Group(); z.rotation.z = q.ring > .1 ? .32 : .05; z.add(g.ri); const k = g.kr = new T.Group(); k.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), v.clone().negate()); k.add(z); g.add(k); } }
    g.position.copy(v).multiplyScalar(560); s.hemel.add(g); l.push({q, v, g, zon: zl});
  }
  return l;
}
// straal van de zonneschijf (op afstand 620) en van de gloed eromheen
function zon(p) { const x = p.hip ? ster(p)?.breed ?? 1 : ZONB[p.wereld || p.bron] ?? .35, w = max(.35, min(14, x * ZON * 1.6)); return {r: 620 * Math.tan(w / 2 * G), x}; }
const keer = x => x >= 10 ? nl(round(x)) : nl(x, 1);
// een paar zinnen over deze plek, voor de kaart na de landing
function tekst(p) {
  const k = p.wereld || p.bron, l = omgeving(p), r = []; if (!p.hip) return t_('z_' + k) === 'z_' + k ? '' : t_('z_' + k); const s = ster(p); if (s) { const K = s.d.T < 4000 ? 'kRood' : s.d.T < 5300 ? 'kOranje' : s.d.T < 6200 ? 'kGeel' : s.d.T < 8500 ? 'kWit' : 'kBlauw'; r.push(t_(s.o.lj ? 'zSter' : 'zSter0', {n: p.naam, k: t_(K), t: nl(round(s.d.T / 100) * 100), lj: nl(s.o.lj || 0, s.o.lj < 100 ? 1 : 0)}), s.jaar < 1.5 ? t_('zJaarK', {d: nl(round(s.jaar * 365))}) : t_('zJaar', {j: nl(round(s.jaar))})); if (s.breed > 1.4) r.push(t_('zBreedS', {b: keer(s.breed)})); }
  const d = l.find(q => q.dubbel), gr = l.find(q => q.gas), m = l.filter(q => q.maan); if (d) r.push(t_('zDubbel', {n: d.n})); if (gr) r.push(t_(gr.ring ? 'zRing' : 'zReus', {b: keer(gr.breed / MAAN)})); else if (m.length) r.push(t_(m.length > 1 ? 'zManen' : 'zEen', {b: keer(m[0].breed / MAAN)})); return r.join(' ');
}
// wat je aanwijst als je omhoogkijkt
const kijk = (s, App) => (s.zicht || []).filter(o => !o.q.vaag).map(({q, v}) => ({o: q.id && App.obj[q.id] || {naam: q.n, type: '', soort: 'beeld', geen: 1}, w: v.clone(), zv: v, m: -6, pl: 1, kt: t_('zBreed', {b: keer(q.breed / MAAN)}), punt: q.punt}));
// Voor andere schermen (staan.js). q: {tex} voor een plaatje uit tex/, of {soort: 1 gas, 2 kaal, kl: [3 kleuren]}; verder breed (graden, bepaalt het patroon), rand (gloed van de lucht), ring en plat, zoals in B hierboven.
// straal in meters, zonrichting een genormaliseerde Vector3: die wordt niet gekopieerd, dus verander je hem dan loopt de schijngestalte mee. sterkte 0 tot 1, lucht true = de bol staat in een heldere lucht: de donkere kant laat de lucht zien, en sterkte is hoe goed je hem erdoorheen ziet.
// Geeft een Group: children[0] is de bol, g.ri de ring (nog zelf kantelen)
const bolUit = (q, straal, zonrichting, sterkte = 1, lucht = false) => { T ??= Veld.T; return T ? bol({breed: 1, ...q}, straal, zonrichting, sterkte, lucht) : null; };
return {maak, kader, zon, tekst, kijk, ster, omgeving, bol: bolUit, PLEK: B};
})();
