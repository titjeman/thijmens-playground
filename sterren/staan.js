// Sta op de grond: vrij rondlopen op een echte plek, met een hemel die is uitgerekend (staanhemel.js). Hoort bij de ontdekkant, niet bij het spel.
// Hier valt niets te verdienen en niets te verliezen: geen zuurstof, buit, opdrachten of gevaar. Dit bestand leest en schrijft nooit in de opslag van het spel (Smid).
// Het leent grond.js, decor.js, vulling.js, reiziger.js en stappen.js van het spel. Het tekenvenster komt van Veld.leen(); ontbreekt die haak, dan maakt het er zelf een.
// Openen gaat via Loop.open (zelfde laag, dus de terugknop werkt vanzelf). Van buiten: Staan.kan(sleutel) en Staan.open(sleutel, {terug}).
const Staan = (() => {
const {sin, cos, PI, min, max, abs, hypot, sqrt, atan2, asin, acos, round, floor, exp} = Math, G = PI / 180, t_ = BT.t, SS = typeof Staanster !== 'undefined' ? Staanster : null;
let H_ = Staanhemel, W_ = null; // de hemel en de wereld van nu. Bij een ster ('s:32349') komt de hemel uit staanster.js, met dezelfde functies
const nl = (x, d = 0) => x.toLocaleString(BT.en ? 'en-GB' : 'nl-NL', {maximumFractionDigits: d}).replace('-', '−'), zacht = (a, b, x) => { const f = max(0, min(1, (x - a) / (b - a))); return f * f * (3 - 2 * f); };
let App = null, T = null, b = null, L = null, ren = null, el = null, s = null, raf = 0, nr = 0, E = {};

// ---------------------------------------------------------------- de werelden: grond en licht. lucht: 0 geen, 1 dun (Mars), 2 dicht (geen zon en sterren te zien), 3 ijl (Pluto), 4 zoals thuis (denkbeeldige planeet bij een ster, zie staanster.js)
// kijk = kompasrichting bij aankomst. ga en gb: donkere en lichte grond. weg = vormen uit vulling.js die hier niet horen
const NIETS = {lo: [0, 0, 0], hi: [0, 0, 0], mk: [0, 0, 0], mist: 0, sterren: 1};
const K = {
  Moon: {g: 1.62, kijk: 262, ding: 'apollo', ga: [.2, .195, .185], gb: [.47, .46, .44], weg: ['wrak', 'zoutberg']},
  Mars: {g: 3.71, kijk: 285, ding: 'persy', lucht: 1, weg: ['wrak', 'boog', 'hoodoo']},
  Mercury: {g: 3.7, kijk: 60, ga: [.15, .125, .11], gb: [.43, .37, .31], weg: ['wrak', 'zoutberg']},
  Venus: {g: 8.87, kijk: 40, ding: 'venera', lucht: 2, mist: .0085, weg: ['boog', 'schoorsteen']},
  Io: {g: 1.8, kijk: 262, weg: ['kristal']},
  Europa: {g: 1.31, kijk: 300, ga: [.4, .46, .52], gb: [.86, .91, .96], lijn: [.42, .19, .1], weg: ['kristal']},
  Ganymede: {g: 1.43, kijk: 110, ga: [.17, .135, .11], gb: [.6, .56, .5]},
  Callisto: {g: 1.24, kijk: 100, ga: [.075, .06, .048], gb: [.27, .225, .18]},
  Titan: {g: 1.35, kijk: 90, ding: 'huygens', lucht: 2, weg: ['hoodoo', 'schoorsteen', 'kristal', 'zoutberg']},
  Pluto: {g: .62, kijk: 262, lucht: 3, ga: [.42, .24, .15], gb: [.9, .85, .76]},
  enceladus: {g: .113, kijk: 340, bron: 1, k: 'ijs', ga: [.52, .66, .78], gb: [.94, .98, 1], lijn: [.25, .55, .72], weg: ['schoorsteen', 'kristal'], sc: {ruw: .7, krater: .15, barst: 1.4, golf: .3}},
  miranda: {g: .079, kijk: 35, bron: 1, k: 'ijs', ga: [.26, .27, .29], gb: [.62, .64, .67], weg: ['kristal'], sc: {ruw: 1.15, krater: .7, zaad: 11}},
  ceres: {g: .28, kijk: 160, bron: 1, k: 'ijs', ga: [.07, .072, .08], gb: [.2, .2, .21], weg: ['kristal'], sc: {ruw: .6, krater: 1}},
  bennu: {g: .00006, kijk: 230, bron: 1, k: 'puin', ga: [.045, .046, .05], gb: [.14, .138, .14], weg: ['wrak', 'kristal'], sc: {ruw: 1.15, krater: .35, bolw: .0034}}};
const TEX = {Earth: 'earth2', Moon: 'moon', Jupiter: 'jupiter', Saturn: 'saturn', Uranus: 'uranus', Io: 'io', Europa: 'europa', Ganymede: 'ganymede', Callisto: 'callisto', Titan: 'titan'}, RAND = {Earth: [.35, .6, 1], Titan: [.5, .32, .12]};
const KAAL = {Charon: [[.36, .35, .34], [.2, .19, .19], [.4, .2, .13]], Phobos: [[.34, .29, .26], [.19, .16, .14], [.42, .36, .32]], Deimos: [[.4, .35, .3], [.24, .2, .17], [.5, .43, .37]]};
const NAAM = {Sun: ['Zon', 'Sun'], Mercury: ['Mercurius', 'Mercury'], Venus: ['Venus', 'Venus'], Earth: ['Aarde', 'Earth'], Moon: ['Onze maan', 'Our Moon'], Mars: ['Mars', 'Mars'], Jupiter: ['Jupiter', 'Jupiter'], Saturn: ['Saturnus', 'Saturn'], Uranus: ['Uranus', 'Uranus'], Neptune: ['Neptunus', 'Neptune'], Charon: ['Charon', 'Charon'], Phobos: ['Phobos', 'Phobos'], Deimos: ['Deimos', 'Deimos'], Io: ['Io', 'Io'], Europa: ['Europa', 'Europa'], Ganymede: ['Ganymedes', 'Ganymede'], Callisto: ['Callisto', 'Callisto'], Titan: ['Titan', 'Titan']}, naam = b_ => W_?.ster ? b_ === 'Sun' ? SS.naam(W_.ster) : b_ === 'Thuis' ? t_('zsThuis') : H_.mee[+b_.slice(3)]?.n || '' : Staantekst.k(NAAM[b_] || ['', '']);
const KLEUR = {Mercury: 0xd8ccc0, Venus: 0xfff6dc, Earth: 0xa8c4ff, Moon: 0xe8e4dc, Mars: 0xffa878, Jupiter: 0xffeccc, Saturn: 0xffe6b0, Uranus: 0xb8f0f0, Neptune: 0x90b0ff, Phobos: 0xe8d8cc, Deimos: 0xe8d8cc, Thuis: 0xfff0cc};
const obj = q => W_?.ster ? q === 'Sun' ? W_.ster : App?.obj[q === 'Thuis' ? 'p:Sun' : 's:' + H_.mee[+q.slice(3)]?.hip] : App?.obj[(['Earth', 'Io', 'Europa', 'Ganymede', 'Callisto', 'Titan'].includes(q) ? 'm:' : 'p:') + q];
const over = k => K[k] ? Staantekst.van(k) : SS.tekst(k);
const plekVan = k => { const w = W_, n = over(k).naam; if (w.ster) return {id: 'staan', naam: n, n, g: w.g, k: w.k}; return {id: 'staan', naam: n, n, g: w.g, k: w.k || (['Moon', 'Mercury', 'Venus', 'Mars', 'Io'].includes(k) ? 'rots' : 'ijs'), wereld: w.bron ? undefined : k, bron: w.bron ? k : undefined}; };
const scene = k => { const w = W_, u = {...NIETS, ruw: .7, zk: [1, .98, .94], ...(w.bron ? {} : Landschap.W[k]), ...(w.sc || {})}; if (w.ga) { u.ga = w.ga; u.gb = w.gb; } if (w.mist) u.mist = w.mist; delete u.bol; u.zon = [-.5, .7, .5]; return u; };

// ---------------------------------------------------------------- scherm
const HTML = () => `<div id="stcv"></div><div id="stvlak"></div><div id="stnamen" aria-hidden="true"></div>
<div id="stkop"><b></b><span></span></div><div id="sthud"></div>
<div id="strij"><button id="stweg" aria-label="${t_('sogTerug')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button><button id="stop_" aria-pressed="false" aria-label="${t_('sogOmhoog')}" title="${t_('sogOmhoog')}"><svg viewBox="0 0 24 24"><path d="M12 20V5M5 11l7-7 7 7"/></svg></button><button id="stecht" aria-label="${t_('sogEcht')}" title="${t_('sogEcht')}"><svg viewBox="0 0 24 24"><path d="M9 9a3 3 0 116 0c0 2-3 2.500-3 5M12 18v.5"/></svg></button><button id="stgel" aria-pressed="false" aria-label="${t_('sogGeluid')}" title="${t_('sogGeluid')}"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/></svg></button></div>
<div id="stbord" hidden><svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span></span></div><div id="stkaart" role="status" hidden></div>
<div id="ststok" role="slider" aria-label="${t_('sogLoop')}" aria-valuenow="0"><i></i></div><div id="stdoe"><button id="stval">${t_('sogVal')}</button><button id="stspring">${t_('sogSpring')}</button></div>
<div id="sttijd"><div class="r"><button id="stspeel" aria-label="${t_('sogSpeel')}" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></button><p><b></b><span></span></p><button id="stnu">${t_('sogNu')}</button></div><input type="range" min="0" max="24" step="0.02" aria-label="${t_('sogSchuif')}"></div>
<div id="stwat" hidden></div><div id="stlaad"><div><b></b><span></span><i><u></u></i></div></div>`;
function scherm() {
  if (!document.getElementById('stcss')) { const l = document.createElement('link'), v = document.querySelector('script[src^="staan.js"]')?.src.split('?')[1]; l.id = 'stcss'; l.rel = 'stylesheet'; l.href = 'staan.css' + (v ? '?' + v : ''); document.head.append(l); }
  if (el) el.remove(); el = document.createElement('div'); el.id = 'staan'; el.className = 'scherm'; el.innerHTML = HTML(); document.body.append(el); E = {}; for (const e of el.querySelectorAll('[id]')) E[e.id] = e; E.kopb = E.stkop.firstChild; E.schuif = E.sttijd.querySelector('input'); E.uur = E.sttijd.querySelector('p b'); E.wan = E.sttijd.querySelector('p span'); knoppen();
}
let kt = 0; function kaart(kop, html, ms = 0, knop = '', boven = 0) { clearTimeout(kt); E.stkaart.classList.toggle('sttop', !!boven); E.stkaart.innerHTML = boven ? `<button class="kr" data-weg="1" aria-label="${t_('sogSluit')}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${kop ? `<b>${kop}</b>` : ''}${html}${knop ? `<div class="kn">${knop}</div>` : ''}` : `${kop ? `<b>${kop}</b>` : ''}${html}<div class="kn">${knop}<button data-weg="1">${t_('sogSluit')}</button></div>`; E.stkaart.scrollTop = 0; E.stkaart.hidden = false; if (ms) kt = setTimeout(kaartWeg, ms); }
const kaartWeg = () => { clearTimeout(kt); if (E.stkaart) E.stkaart.hidden = true; };
// de uitleg bovenin klapt weg zodra je loopt of de tijd schuift
const opzij = () => { if (E.stkaart && !E.stkaart.hidden && E.stkaart.classList.contains('sttop')) kaartWeg(); };

// ---------------------------------------------------------------- openen en sluiten
const rust = () => new Promise(r => { let k = 0; const ok = () => k++ || r(); requestAnimationFrame(() => requestAnimationFrame(ok)); setTimeout(ok, 120); });
async function leen() {
  if (Veld.leen) return await Veld.leen(); if (Veld.v) return null;
  const doos = await Reis.doos(), cv = document.createElement('canvas'), r = new doos.T.WebGLRenderer({canvas: cv, antialias: true, powerPreference: 'high-performance'}); r.shadowMap.enabled = true; r.shadowMap.type = doos.T.PCFSoftShadowMap; r.toneMapping = doos.T.ACESFilmicToneMapping; return {T: doos.T, b: doos, ren: r, cv, terug() { r.dispose(); r.forceContextLoss(); cv.remove(); }};
}
const AF = {};
async function begin(k, app) {
  App = app; const ik = ++nr, w = over(k), o = K[k] ? null : SS.ster(k); W_ = K[k] || SS.wereld(k); H_ = o ? SS.hemel(o, W_.d) : Staanhemel; scherm(); el.hidden = false; el.classList.add('laadt'); E.stlaad.style.backgroundImage = o ? `radial-gradient(circle at 68% 34%,#fff 0,rgb(${o.c}) 3.5%,rgba(${o.c},.32) 9%,rgba(${o.c},.08) 26%,#05090c 62%)` : `url(plan/${k}.webp)`; E.stlaad.querySelector('b').textContent = o ? w.plek : `${w.naam}: ${w.plek}`; E.stnu.hidden = !!o; E.stgel.hidden = !Geluid.S[k]; const zeg = (f, x) => { E.stlaad.querySelector('u').style.transform = `scaleX(${f})`; if (x) E.stlaad.querySelector('span').textContent = t_(x); }; zeg(.05, 'sogLaadt'); await rust();
  const even = async f => { zeg(f); await Laden.adem(); if (ik !== nr) throw AF; };
  try {
    L = await leen(); if (ik !== nr) { L?.terug(); L = null; return; } if (!L && !Veld.v && (o || Landschap.W[k])) { dicht(); return Loop.open(o ? Diepte.sterLand(o) : k, App, {oud: 1}); } /* dit toestel kan het grote venster niet maken */ if (!L) { App.terug(); App.meld(t_('sogBezet')); return; }
    ({T, b, ren} = L); L.weg = () => dicht(); ren.shadowMap.enabled = true; ren.shadowMap.autoUpdate = true; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1; ren.info.autoReset = true; L.cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none'; E.stcv.append(L.cv);
    await bouw(k, even, zeg); const dit = s; maat(); zeg(.8, 'sogLicht'); zetTijd(true); camera(0); const warm = [s.sterp, s.lijnen, s.schijf, s.gloed, s.lat]; if (s.w.lucht !== 2) for (const o of warm) o.visible = true; /* alles wat later pas verschijnt nu al klaarzetten, anders hapert het schuiven */ await Laden.verf(ren, s.S, s.cam, 7000); if (ik !== nr || s !== dit) return; await Laden.plaatjes(4000); if (ik !== nr) return; ren.render(s.S, s.cam); s.lat.visible = false; zetTijd(true); zeg(1);
    el.classList.remove('laadt'); hud(true); s.t = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(lus); welkom();
  } catch (e) { if (e === AF || ik !== nr) return; console.error('staan', e?.stack || e); App.terug(); App.meld(t_('sogFout')); }
}
// eerst een paar tellen vrij zicht, dan pas de kaart. De plaatsnaam staat al linksboven, en hoe je loopt hoef je maar één keer te lezen
// Loop of schuif je al, dan wacht de kaart tot je stilstaat. Past de tweede alinea niet, dan komt die een volgende keer
let geleerd = false, wt = 0; function welkom() {
  const w = over(s.k), q = s, toon = () => { if (s !== q || q.welkomWeg) return; if (q.jx || q.jy || q.sleept || q.loopt || q.sprong || q.proef || !E.stwat.hidden || !E.stkaart.hidden) { wt = setTimeout(toon, 1200); return; } const uit = q.wasNacht ? t_(q.wasNacht === 'nacht' ? 'sogWasNacht' : 'sogWasDonker', {n: naam(q.st.om)}) : geleerd || q.w.ster ? '' : t_('sogUitleg'); kaart('', `<p>${w.t}</p>${uit ? `<p class="uit">${uit}</p>` : ''}`, 16000, q.w.ster ? `<button class="vol" data-zon="1">${t_('zsZoek')}</button>` : '', 1); const p = E.stkaart.querySelector('.uit'); if (p && E.stkaart.scrollHeight > E.stkaart.clientHeight + 1) p.remove(); else if (p && !q.wasNacht) geleerd = true; };
  clearTimeout(wt); wt = setTimeout(toon, 2600);
}
function dicht() {
  nr++; cancelAnimationFrame(raf); clearTimeout(kt); clearTimeout(wt); Geluid.stop(); const q = s; s = null; if (q?.S && T) Kwaliteit.ruim(q.S, T); else if (bezig && T) Kwaliteit.ruim(bezig, T); bezig = null; const l = L; L = null; if (l) { l.weg = null; l.terug(); } if (el) { el.remove(); el = null; }
}

// ---------------------------------------------------------------- bouwen
let bezig = null; // de scene in aanbouw, zodat weggaan tijdens het laden alles opruimt
async function bouw(k, even, zeg) {
  const w = W_, p = plekVan(k), pg = w.ster ? {...p, hip: w.ster.hip} : p, sc = scene(k), S = bezig = new T.Scene(), cam = new T.PerspectiveCamera(66, 1, .1, 900), H = Veld.maakH(sc, Grond.vorm(pg), 122, [0, 0]), C = a => new T.Color().setRGB(...a.map(x => max(0, min(1, x)))), vast = {vast: 1, k: 'staan:' + k, nr: 0, off: [0, 0]};
  const q = {k, w, p, sc, S, cam, H, vast, M: 1, rand: 136, g: w.g, dk: [], blok: [], x: 0, z: 0, y: 0, vy: 0, cy: null, yaw: 0, p_: 0, af: 5.2, draai: 0, stap: 0, spoor: 0, op: true, jx: 0, jy: 0, kg: 0, max: 30, wx: 0, wz: 0, sa: 0, nu0: Date.now(), tijd: Date.now(), echt: true, dirty: true, loopt: false};
  // aankomst: het herkenningspunt schuin voor je, de rest van het beeld vrij
  if (w.ster) { q.echt = false; q.tijd = +H_.opUur(k, q.nu0, w.uur); } q.yaw = q.draai = -(w.ster ? H_.stand(k, q.tijd).zon.kompas + 11 : w.kijk) * G; const a = q.yaw - .2, af = {apollo: 11, persy: 7, venera: 7, huygens: 4.6}[w.ding] || 10; q.x = -sin(a) * af; q.z = -cos(a) * af;
  // ---- hemel
  const hemel = q.hemel = new T.Group, uni = q.uni = {zon: {value: new T.Vector3(0, 1, 0)}, lo: {value: C(sc.lo)}, hi: {value: C(sc.hi)}, gk: {value: new T.Vector3(1, .8, .6)}, dag: {value: 1}, gl: {value: 0}, gs: {value: 40}, mp: {value: new T.Vector3(0, 1, 0)}, mc: {value: new T.Vector3(1, 0, 0)}, mw: {value: 0}}; S.add(hemel);
  { const d = new T.Mesh(new T.SphereGeometry(700, 40, 28), new T.ShaderMaterial({uniforms: uni, side: T.BackSide, depthWrite: false, vertexShader: 'varying vec3 P;void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 P;uniform vec3 zon,lo,hi,gk,mp,mc;uniform float dag,gl,gs,mw;
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
// de Melkweg als zachte band: mp = pool van het vlak, mc = richting van het midden
vec3 melk(vec3 d){float b=dot(d,mp);if(abs(b)>.5)return vec3(0.);vec3 q=vec3(b*2.2,dot(d,mc),dot(d,cross(mp,mc)))*5.+9.;float m=.5+.5*dot(normalize(d-mp*b),mc),n=.55*ru(q)+.3*ru(q*2.3)+.15*ru(q*5.1),B=.1+.07*m,w=exp(-b*b/(B*B))*(.3+.7*m*m)*(.45+1.1*n),k=(b-.012+.09*(n-.5))/.032;return vec3(.8,.86,1.)*w*(1.-.62*exp(-k*k)*smoothstep(.35,.9,m));}
void main(){vec3 d=normalize(P);float h=max(0.,d.y),a=max(0.,dot(d,zon));vec3 c=mix(mix(lo,hi,pow(min(1.,h*2.2),.6))*dag,gk,min(1.,gl*(pow(a,gs)*.75+.45*pow(a,gs*.16))));if(mw>.001&&d.y>-.12)c+=melk(d)*mw;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})); d.renderOrder = -5; d.frustumCulled = false; hemel.add(d); }
  q.dome = sc.lo.reduce((x, y) => x + y, 0) > .01; if ((sc.mist || 0) > .002) S.fog = new T.FogExp2(C(sc.mk || sc.lo).getHex(), min(.028, sc.mist * 1.1)); q.mk = C(sc.mk || sc.lo); q.lo = C(sc.lo);
  // ---- licht: altijd precies deze drie lampen, alleen hun sterkte en richting veranderen. Een lamp meer of minder kost seconden stilstand
  const zon = q.zon = new T.DirectionalLight(C(sc.zk.map(x => x / max(...sc.zk))), 3), schijn = q.schijn = new T.DirectionalLight(0xffffff, 0), hemi = q.hemi = new T.HemisphereLight(q.dome ? C(sc.lo.map(x => .35 + x * .65)).getHex() : 0x8fa4c8, C(sc.ga).getHex(), 1);
  zon.castShadow = true; zon.shadow.mapSize.set(1024, 1024); Object.assign(zon.shadow.camera, {left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 90}); zon.shadow.bias = -.0015; zon.shadow.normalBias = .09; S.add(zon, zon.target, schijn, schijn.target, hemi); q.zd = new T.Vector3(0, 1, 0); q.zkl = zon.color.clone();
  sterren(q); lichamen(q); await even(.14);
  S.environment = Mineralen.omgeving(T, ren, sc.hi.map((x, i) => min(1.2, x * .6 + sc.lo[i] * .5) + .012), sc.ga.map(x => x * .7), [-.4, .8, .4], sc.zk.map(x => x * .5)); zeg(.18, 'sogGrond'); await even(.18);
  // ---- grond
  const hoog = await Grond.klaarzet(T, pg, sc, () => even(.3), H, 1), grond = C(sc.ga.map((x, i) => x * .5 + sc.gb[i] * .5)).getHex(); await even(.4);
  const V = Vulling.W, id = k === 'bennu' ? 'puin' : k, oudV = V[id]; let fout = null;
  try {
    Wereldplek.zaai(q, 'grond'); const land = q.land = Grond.maak(T, {M: 1, S, H, hoog, p: pg, sc, grond, lijn: w.lijn ? C(w.lijn) : null}); Wereldplek.klaar(); q.blok = land.blok; land.vrij(q.x, q.z, 5); land.vrij(0, 0, 5); q.vul = 1 + (land.vul || 0) * .9; await even(.5);
    q.ik = Reiziger.maak(T, {schild: 0, ruim: 0, motor: 0}, grond); S.add(q.ik); dingen(q); await even(.55);
    q.y = H(q.x, q.z); Wereldplek.zaai(q, 'decor', 1); const nh = q.hemel.children.length; q.decor = Decor.maak(T, b, q, p, sc); if (k === 'Pluto') for (const o of q.hemel.children.slice(nh)) if (o.material?.transparent) o.material.opacity *= .3; /* de nevellagen zijn echt, maar heel ijl */ Wereldplek.klaar(); await even(.6);
    if (oudV && w.weg) V[id] = oudV.filter(r => !w.weg.includes(r[0])); Wereldplek.zaai(q, 'vulling'); q.vulling = Vulling.maak(T, q, p, sc);
  } catch (e) { fout = e; } finally { Wereldplek.klaar(); if (oudV) V[id] = oudV; } if (fout) throw fout; await even(.7);
  // ---- voetsporen en de meetlat naast je sprong
  const vs = q.vs = new T.InstancedMesh(new T.CircleGeometry(.13, 10), new T.MeshBasicMaterial({color: 0, transparent: true, opacity: .28, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2}), 160); vs.count = 0; vs.frustumCulled = false; S.add(vs); q.vsn = 0;
  const lat = q.lat = new T.Group, m = x => new T.MeshBasicMaterial({color: x, fog: false}); lat.stok = new T.Mesh(new T.CylinderGeometry(.018, .018, 1, 6).translate(0, .5, 0), m(0xeef4ec)); lat.thuis = new T.Mesh(new T.TorusGeometry(.16, .02, 6, 24).rotateX(PI / 2), m(0xffb070)); lat.hier = new T.Mesh(new T.TorusGeometry(.16, .02, 6, 24).rotateX(PI / 2), m(0x7fe0c4)); lat.add(lat.stok, lat.thuis, lat.hier); lat.visible = false; S.add(lat);
  // botsen: stappen.js ziet dit als een grot met een eigen wand. Zo is er geen lander op het nulpunt nodig en kun je vlak bij een kleine sonde staan
  q.tun = {grot: {duw: botsen}}; bezig = null; s = q;
  if (w.ster) { schuifkleur(); return; }
  // is het nu nacht, of is de planeet boven je nu bijna donker, begin dan op een beter moment. Dat staat er meteen bij
  const nu_ = H_.stand(k, q.tijd), h0 = nu_.zon, P_ = nu_.om !== 'Earth' && nu_.l.find(o => o.b === nu_.om); if (P_ && w.lucht !== 2 && (h0.hoogte < 3 || h0.deel < .5 || P_.vol < .3)) { let bs = .2, best = null; for (let u = 0; u < 24; u += .5) { const S1 = H_.stand(k, H_.opUur(k, q.nu0, u)), sc_ = min(1, max(0, S1.zon.hoogte / 25)) * S1.zon.deel * S1.l.find(o => o.b === nu_.om).vol; if (sc_ > bs) { bs = sc_; best = u; } } if (best != null) { q.wasNacht = h0.hoogte < 3 || h0.deel < .5 ? 'nacht' : 'donker'; q.echt = false; q.tijd = +H_.opUur(k, q.nu0, best); } }
  else if (!P_ && h0.hoogte < 3 && w.lucht !== 2) { let best = null; for (let i = 0; i < 288; i++) { const u = i / 12, h = H_.stand(k, H_.opUur(k, q.nu0, u)).zon; if (h.deel > .5 && h.hoogte > 12 && u < 12) { best = u; break; } if (!best && h.hoogte > 4 && h.deel > .5) best = u; } if (best != null) { q.wasNacht = 'nacht'; q.echt = false; q.tijd = +H_.opUur(k, q.nu0, best); } }
  schuifkleur();
}
function botsen(q) {
  const {blok} = q, R = 118; for (let i = 0; i < blok.length; i++) { const o = blok[i], r = o[2]; if (r < 1 && !o[3] || o[4] && q.y > o[4]) continue; const dx = q.x - o[0], dz = q.z - o[1]; if (abs(dx) > r + 1 || abs(dz) > r + 1) continue; const d = hypot(dx, dz), D = r + .32; if (d >= D || q.y > q.H(o[0], o[1]) + r * 1.6 + 1) continue; const nx = d > .001 ? dx / d : 1, nz = d > .001 ? dz / d : 0, u = min(D - d, .35), in_ = q.wx * nx + q.wz * nz; q.x += nx * u; q.z += nz * u; if (in_ < 0) { q.wx -= in_ * nx; q.wz -= in_ * nz; } }
  const r = hypot(q.x, q.z); if (r > R) { q.x *= R / r; q.z *= R / r; } const m = q.decor?.meer; if (m) { const d = hypot(q.x - m[0], q.z - m[1]); if (d < m[2] + .4) { q.x = m[0] + (q.x - m[0]) / d * (m[2] + .4); q.z = m[1] + (q.z - m[1]) / d * (m[2] + .4); } }
}

// ---- sterren: de echte plaatsen, gedraaid naar deze plek en dit moment. Bij een andere ster staan ze waar je ze vandaar ziet (staanster.js)
const SR = 590, rd = (r, d) => [cos(d * G) * cos(r * G), cos(d * G) * sin(r * G), sin(d * G)], MWP = rd(192.859, 27.128), MWC = rd(266.405, -28.936), MW = .055, STERLICHT = [.42, .34, .3, .3, .34], NACHT = [.3, .26, .26, .3, .26]; // pool en midden van de Melkweg
const sterNaam = o => SS ? SS.naam(o) : o.naam.replace(/ \(.*/, '');
// overdag, of onder dichte wolken, is er boven je niets te zien. Een bordje zegt dan waar de zon staat
const WIND_ = [['noorden', 'north'], ['noordoosten', 'north-east'], ['oosten', 'east'], ['zuidoosten', 'south-east'], ['zuiden', 'south'], ['zuidwesten', 'south-west'], ['westen', 'west'], ['noordwesten', 'north-west']];
function bord(n) {
  const q = s, z = q.st.zon, B = E.stbord, v = z.v, leeg = q.p_ > .3 && q.sa < .12 && !!q.w.lucht && !q.glij && E.stwat.hidden, sy = sin(q.yaw), cy = cos(q.yaw), cp = cos(q.p_), sp = sin(q.p_), x = -v[0] * cy + v[2] * sy, op = v[1] * cp - sp * (v[0] * sy + v[2] * cy), diep = v[0] * sy * cp + v[1] * sp + v[2] * cy * cp, hf = q.cam.fov / 2 * G, bij = diep > 0 && abs(op / diep) < Math.tan(hf) && abs(x / diep) < Math.tan(hf) * q.cam.aspect;
  if (!leeg || bij && q.schijf.visible) { if (!B.hidden) B.hidden = true; return; } B.hidden = false; const dicht_ = q.w.lucht === 2, h = round(z.hoogte), tx = bij && h > 0 ? t_('sogBordHier') : t_(h > 0 ? dicht_ ? 'sogBordWolk' : 'sogBord' : 'sogBordOnder', {n: naam('Sun'), w: WIND_[round(z.kompas / 45) % 8][BT.en ? 1 : 0], h});
  if (B.lastChild.textContent !== tx) B.lastChild.textContent = tx; B.firstChild.style.transform = `rotate(${(-atan2(op, x) / G).toFixed(0)}deg)`; B.firstChild.style.display = bij && h > 0 ? 'none' : '';
}
function sterren(q) {
  const ver = q.w.ster, alle = q.lijst = ver ? SS.lijst(ver, App.sterren) : App.sterren.map(o => ({o, v: o.v, m: o.m, c: o.c})), l = alle.filter(o => o.m < 6), P = [], C = [], Z = []; for (const o of l) { P.push(...o.v.map(x => x * SR)); const f = min(1, .5 + (5 - o.m) * .14); C.push(...o.c.map(x => x / 255 * f)); Z.push(max(1.5, min(8, (5.6 - o.m) * 1.15))); }
  const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('kl', new T.Float32BufferAttribute(C, 3)); g.setAttribute('gr', new T.Float32BufferAttribute(Z, 1));
  const px = {value: 1}, al = {value: 1}, m = new T.ShaderMaterial({uniforms: {px, al}, vertexShader: 'attribute vec3 kl;attribute float gr;varying vec3 c;uniform float px;void main(){c=kl;gl_PointSize=gr*px*1.9;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 c;uniform float al;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float k=smoothstep(1.,.0,d);gl_FragColor=vec4(c*(k*k*1.1+smoothstep(.45,.0,d)),al*k);}', transparent: true, depthWrite: false, blending: T.AdditiveBlending});
  const G_ = q.sterg = new T.Group; G_.matrixAutoUpdate = false; const pt = q.sterp = new T.Points(g, m); pt.frustumCulled = false; G_.add(pt);
  q.figuur = ver ? SS.figuren(App.beelden, alle) : App.beelden.map(b_ => ({b: b_, lijnen: b_.lijnen, v: b_.v})); const ln = []; for (const b_ of q.figuur) for (const r of b_.lijnen) for (let i = 0; i < r.length - 1; i++) ln.push(...r[i].map(x => x * SR), ...r[i + 1].map(x => x * SR)); const lg = new T.BufferGeometry; lg.setAttribute('position', new T.Float32BufferAttribute(ln, 3)); q.lijnen = new T.LineSegments(lg, new T.LineBasicMaterial({color: 0x8fc0b8, transparent: true, opacity: 0, depthWrite: false, fog: false})); q.lijnen.frustumCulled = false; G_.add(q.lijnen);
  q.hemel.add(G_); q.sterpx = px; q.steral = al; q.bekend = l.filter(o => o.o.eigen && o.m < 3.6).sort((x, y) => x.m - y.m); q.alles = l.filter(o => !o.o.cat && o.m < 5);
}
// ---- zon, planeten en manen
function lichamen(q) {
  const S0 = H_.stand(q.k, q.nu0), dicht_ = q.w.lucht === 2; q.bol = {}; q.st = S0;
  const r = 620 * Math.tan(S0.zon.breed / 2 * G), schijf = q.schijf = new T.Mesh(new T.CircleGeometry(max(.35, r), 48), new T.MeshBasicMaterial({color: 0xffffff, fog: false})), gloed = q.gloed = b.gloed(0xffffff, 1); gloed.material.fog = false; schijf.visible = gloed.visible = !dicht_; q.hemel.add(schijf, gloed);
  if (Uitzicht.bol && !dicht_) for (const o of S0.l) { if (!o.dicht) continue; const uit = q.bol[o.b] = {zon: new T.Vector3(1, 0, 0)}, R = 560 * sin(o.breed / 2 * G), g = Uitzicht.bol({breed: o.breed, tex: TEX[o.b], soort: 2, kl: KAAL[o.b], n: o.b, rand: RAND[o.b], plat: o.b === 'Phobos' ? [1.2, .85, 1] : o.b === 'Deimos' ? [1.15, .85, 1] : o.b === 'Saturn' ? [1, .902, 1] : o.b === 'Jupiter' ? [1, .935, 1] : null, ring: 0}, R, uit.zon, q.w.lucht === 1 ? .55 : 1, q.w.lucht === 1); if (!g) { delete q.bol[o.b]; continue; }
    // de ringen zie je vanaf Enceladus precies van opzij: een dunne streep licht
    if (o.b === 'Saturn') { const lg = new T.BufferGeometry; lg.setAttribute('position', new T.Float32BufferAttribute([-2.27, -1.24, -1, 1, 1.24, 2.27].flatMap(x => [0, 0, x * R * .7]), 3)); const l = uit.ring = new T.LineSegments(lg, new T.LineBasicMaterial({color: 0xe8d8b0, transparent: true, opacity: .75, fog: false})); q.hemel.add(l); }
    uit.g = g; uit.R = R; uit.breed = o.breed; q.hemel.add(g); }
  // alles wat te klein is voor een bol: een stip met de berekende helderheid
  const n = S0.l.length, g = new T.BufferGeometry; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('kl', new T.BufferAttribute(new Float32Array(n * 4), 4)); g.setAttribute('gr', new T.BufferAttribute(new Float32Array(n), 1)); q.stip = new T.Points(g, new T.ShaderMaterial({uniforms: {px: q.sterpx}, vertexShader: 'attribute vec4 kl;attribute float gr;varying vec4 c;uniform float px;void main(){c=kl;gl_PointSize=gr*px*1.9;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||c.a<=0.)discard;float k=smoothstep(1.,.0,d);gl_FragColor=vec4(c.rgb*(k*k*1.1+smoothstep(.45,.0,d)),c.a*k);}', transparent: true, depthWrite: false, blending: T.AdditiveBlending})); q.stip.frustumCulled = false; q.hemel.add(q.stip);
}

// ---------------------------------------------------------------- een moment neerzetten: alles wat van de tijd afhangt
const _c = {}; function zetTijd(alles) {
  const q = s, S0 = q.st = H_.stand(q.k, q.tijd), z = S0.zon, lu = q.w.lucht || 0, v = z.v, h = z.hoogte, m = _c.m ??= new T.Matrix4, D = _c.d ??= new T.Vector3; q.dirty = false;
  q.zd.set(v[0], max(v[1], .015), v[2]).normalize(); q.uni.zon.value.set(...v);
  const M = H_.draai(S0.f); q.uni.mp.value.set(...H_.ster(M, MWP)); q.uni.mc.value.set(...H_.ster(M, MWC)); q.sterg.matrix.set(M[0], M[1], M[2], 0, M[3], M[4], M[5], 0, M[6], M[7], M[8], 0, 0, 0, 0, 1); q.sterg.matrixWorldNeedsUpdate = true; q.M9 = M;
  // hoeveel licht: boven de horizon, en als er niets voor de zon schuift
  const vol = zacht(-.6, 1.6, h) * z.deel, dag = q.dag = lu === 1 ? zacht(-13, 13, h) : lu === 2 ? zacht(-14, 10, h) : lu === 4 ? zacht(-13, 11, h) : zacht(-1, 14, h) * z.deel, laag = lu === 1 || lu === 4 ? 1 - zacht(1, 22, h) : 0;
  q.zon.intensity = (lu === 0 || lu === 3 ? 3.4 : lu === 1 ? 2.9 * (1 - .6 * laag) : lu === 4 ? 3 * (1 - .5 * laag) : .35) * vol; q.zon.color.copy(q.zkl); _c.bl ??= new T.Color(.78, .88, 1); _c.wa ??= new T.Color(); _c.wa.copy(q.zkl).multiply(_c.wb ??= new T.Color(1, .66, .4)); /* lage zon: blauw op Mars, warm in lucht zoals thuis */ const lk = lu === 4 ? _c.wa : _c.bl; if (laag) q.zon.color.lerp(lk, laag * .8);
  q.zon.shadow.autoUpdate = q.zon.intensity > .02; if (!q.zon.shadow.autoUpdate) q.zon.shadow.needsUpdate = !!alles;
  // schijnsel van de planeet of maan die hier groot aan de hemel staat
  let best = null; for (const o of S0.l) if (o.dicht && o.hoogte > 0 && (!best || o.breed * o.vol > best.breed * best.vol)) best = o; const sch = best && lu !== 2 ? min(.9, .34 * (best.breed / 2) ** .35 * best.vol * (best.b === 'Charon' ? .5 : 1) * (best.schaduw ? .1 : 1)) * zacht(0, 8, best.hoogte) : 0; const sn = STERLICHT[lu] * (1 - zacht(0, .5, dag)), p = q.schijn.position.set(-.45, .62, .5).multiplyScalar(sn + .001); /* 's nachts strijkt er zwak sterlicht over de grond, zodat je de vorm ziet. Iets sterker dan echt; dat staat in 'Wat is echt?' */ q.schijn.color.set(lu === 2 ? 0xe8b070 : 0xa9bdf0); if (best) { p.add((_c.p ??= new T.Vector3).set(...best.v).multiplyScalar(sch * 2)); q.schijn.color.lerp((_c.sk ??= new T.Color).set(best.b === 'Earth' ? 0xa8c8ff : best.b === 'Uranus' ? 0xb8f0f0 : 0xffe0b8), sch / (sch + sn + .001)); } p.normalize().multiplyScalar(50); q.schijn.intensity = max(sn, sch * (1 - .55 * vol));
  const nacht = NACHT[lu]; q.hemi.intensity = (q.dome ? 1.15 : .42) * q.vul * (nacht + (1 - nacht) * dag); q.S.environmentIntensity = (q.dome ? .75 : .55) * (nacht * .7 + (1 - nacht * .7) * dag);
  // lucht
  q.uni.dag.value = max(lu === 2 ? .05 : .012, dag) * (lu === 3 ? .4 : 1); if (lu === 1) { { const f = .1 + .9 * zacht(-11, 5, h); q.uni.gk.value.set((.3 + .55 * (1 - laag)) * f, (.5 + .22 * (1 - laag)) * f, (.8 - .2 * (1 - laag)) * f); } q.uni.gl.value = (.3 + .7 * laag) * zacht(-12, 0, h); q.uni.gs.value = 60 - 34 * laag; } else if (lu === 4) { const f = (.12 + .88 * zacht(-12, 4, h)) * (.55 + .35 * laag); q.uni.gk.value.set(q.zkl.r * f, q.zkl.g * f * (1 - .36 * laag), q.zkl.b * f * (1 - .6 * laag)); q.uni.gl.value = (.35 + .55 * laag) * zacht(-13, -1, h); q.uni.gs.value = 70 - 46 * laag; } else if (lu === 2) { q.uni.gk.value.set(.5, .3, .1); q.uni.gl.value = q.k === 'Titan' ? .12 * dag : 0; q.uni.gs.value = 5; } else q.uni.gl.value = 0;
  if (q.S.fog) { q.S.fog.color.copy(q.mk).multiplyScalar(max(lu === 2 ? .05 : .02, dag)); if (laag) q.S.fog.color.lerp(lu === 4 ? (_c.f ??= new T.Color).copy(_c.wa).multiplyScalar(.55 * dag) : (_c.f ??= new T.Color).setRGB(.3, .3, .34).multiplyScalar(dag), laag * .35); }
  // zon
  if (q.schijf.visible || lu !== 2) { const op = z.deel > .02 && h > -1; q.schijf.visible = q.gloed.visible = op; if (op) { q.schijf.position.set(...v).multiplyScalar(620); q.schijf.lookAt(q.hemel.position); q.gloed.position.set(...v).multiplyScalar(618); q.gloed.scale.setScalar((lu === 4 ? 60 + 70 * z.breed : lu === 1 ? 70 : 34 + 170 * z.breed ** .6) * (.35 + .65 * z.deel)); q.schijf.material.color.copy(q.zkl).lerp(_c.wit ??= new T.Color(1, 1, 1), lu === 4 ? .3 : .5).multiplyScalar(lu === 1 || lu === 4 ? 1 + 2 * (1 - laag) : 3); q.gloed.material.color.copy(q.zkl); q.gloed.material.opacity = lu === 1 || lu === 4 ? .35 + .3 * (1 - laag) : .9; if (laag) q.gloed.material.color.lerp(lk, laag); } }
  // bollen: plaats, stand van de kaart en de kant die verlicht is
  for (const o of S0.l) { const B = q.bol[o.b]; if (!B) continue; const a = H_.stand3(o.b, S0.t, S0.f); m.set(a.X[0], a.N[0], -a.Y[0], 0, a.X[1], a.N[1], -a.Y[1], 0, a.X[2], a.N[2], -a.Y[2], 0, 0, 0, 0, 1); B.g.quaternion.setFromRotationMatrix(m); B.g.position.set(...o.v).multiplyScalar(560); B.g.scale.setScalar(sin(o.breed / 2 * G) / sin(B.breed / 2 * G)); if (o.schaduw) B.zon.set(...o.v); else B.zon.set(...o.zon); B.g.visible = o.hoogte > -o.breed; if (B.ring) { const N = D.set(...a.N), x = (_c.x ??= new T.Vector3).set(...o.v).cross(N).normalize(); B.ring.quaternion.setFromUnitVectors(_c.zz ??= new T.Vector3(0, 0, 1), x); B.ring.position.copy(B.g.position).multiplyScalar(.7); } }
  sterlicht(); hud(true); tijdtekst();
}
// hoe goed je sterren ziet: 's nachts gewoon, overdag alleen zwak als je omhoogkijkt
function sterlicht() {
  const q = s, lu = q.w.lucht || 0, h = q.st.zon.hoogte, omhoog = zacht(.35, .8, q.p_); let a = lu === 2 ? 0 : lu === 1 ? zacht(-4, -13, h) : lu === 4 ? zacht(-5, -14, h) : lu === 3 ? .85 : max(1 - zacht(-3, 2, h) * q.st.zon.deel, .55 * omhoog); q.sa = a; q.steral.value = a; q.uni.mw.value = lu === 2 ? 0 : MW * (lu === 1 || lu === 4 ? a : lu === 3 ? .6 : 1 - zacht(-3, 2, h) * q.st.zon.deel); q.sterp.visible = a > .01; q.lijnen.material.opacity = .2 * omhoog * zacht(.25, .7, a) + (a > .3 && a < .7 ? .12 * omhoog : 0); q.lijnen.visible = q.lijnen.material.opacity > .01;
  const P = q.stip.geometry.attributes, c = _c.c ??= new T.Color; q.st.l.forEach((o, i) => { P.position.setXYZ(i, ...o.v.map(x => x * 575)); const zie = o.mag < -6 ? 1 : lu === 1 || lu === 4 ? max(a, o.mag < -3 ? .35 : 0) : max(a, a > 0 && o.mag < -2 ? .5 : 0), al = lu === 2 || o.hoogte < -1 || o.achter || o.schaduw || o.mag > 6.2 || q.bol[o.b] && o.breed > .22 ? 0 : zie; c.set(o.mee?.kl || KLEUR[o.b] || 0xffffff); P.kl.setXYZW(i, c.r, c.g, c.b, al); P.gr.setX(i, max(1.6, min(10, (5.6 - o.mag) * 1.1))); o.zie = o.hoogte > -.3 && !o.achter && lu !== 2 && (al > .2 || q.bol[o.b] && o.breed > .1); if (o.b === 'Thuis') o.zie = a > .3 && o.hoogte > 0; }); for (const k in P) P[k].needsUpdate = true;
}
const nl2 = x => String(x).padStart(2, '0'), duur = u => u < 1.5 ? t_('sogMin', {n: nl(u * 60)}) : u < 48 ? t_('sogUur', {n: nl(u, u < 30 ? 1 : 0)}) : t_('sogDag', {n: nl(u / 24, u < 960 ? 1 : 0)});
function tijdtekst() { const q = s, u = q.st.uur, d = (q.tijd - Date.now()) / 36e5, a = q.echt || abs(d) < .05 ? t_('sogIsNu') : t_(d > 0 ? 'sogOver' : 'sogGeleden', {n: duur(abs(d))}), tx = t_('sogTijd', {u: `${nl2(floor(u))}:${nl2(floor(u % 1 * 60))}`}); if (E.uur.textContent !== tx) E.uur.textContent = tx; const w = q.w.ster ? t_('zsDag') : `${a}. ${t_('sogDuur', {n: duur(H_.dagms(q.k) / 36e5)})}`; if (E.wan.textContent !== w) E.wan.textContent = w; if (!q.sleept) E.schuif.value = u; E.stnu.classList.toggle('aan', q.echt); }
// de balk laat zien wanneer het dag en nacht is
function schuifkleur() { const l = H_.dagloop(s.k, s.nu0, 48), sc = s.sc, lu = s.w.lucht || 0, dag = lu === 1 ? [214, 150, 104] : lu === 2 ? [196, 124, 52] : lu === 4 ? s.w.ster.c.map(x => x * .93) : [238, 232, 214], n = [16, 26, 40], sch = lu === 1 ? [110, 140, 178] : lu === 4 ? [214, 120, 74] : dag; E.schuif.style.setProperty('--baan', `linear-gradient(90deg,${l.map((h, i) => { const a = lu ? zacht(-8, 3, h) : zacht(-1, 2, h), b_ = zacht(0, 14, h), k = n.map((x, j) => round(x + ((sch[j] + (dag[j] - sch[j]) * b_) - x) * a)); return `rgb(${k}) ${(i / 48 * 100).toFixed(1)}%`; }).join()})`); }

// ---------------------------------------------------------------- elk beeld
function maat() { if (!s) return; const W = Scherm.W(), H = Scherm.H(), px = min(devicePixelRatio || 1, s.kwal || {zuinig: 1, scherp: 2.2}[Instel.S.kwal] || min(1.75, max(1, (Instel.S.px || 1.75) * 1.1))); ren.setPixelRatio(px); ren.setSize(W, H, false); s.cam.aspect = W / H; s.fov0 = W < H ? 66 : 50; s.cam.fov = s.fov0; s.cam.updateProjectionMatrix(); s.sterpx.value = px; }
addEventListener('resize', () => s && maat());
const naar = (a, b_, dt, tau) => a + (b_ - a) * (1 - exp(-dt / tau)), hoek = a => atan2(sin(a), cos(a));
function lus(n) {
  if (!s) return; cancelAnimationFrame(raf); raf = requestAnimationFrame(lus); const q = s, ruw = (n - q.t) / 1000, dt = max(0, min(.05, ruw)); q.t = n; if (document.hidden || document.body.classList.contains('over')) return; const klok = performance.now(); q.mt = max(q.mt || 0, 0);
  Kwaliteit.tik(q, ruw, n, min(devicePixelRatio || 1, 1.75), px => { q.kwal = px; maat(); });
  // tijd
  if (q.glij) { const j = q.glij, f = min(1, (j.t += dt) / 2.6); q.tijd = j.a + (j.b - j.a) * f * f * (3 - 2 * f); q.dirty = true; if (f === 1) { q.glij = null; daar(); } }
  if (q.loopt) { const u = (q.speelU += dt * 24 / 48) % 24; q.speelU = u; q.tijd = +H_.opUur(q.k, q.nu0, u); q.dirty = true; } else if (q.echt && n - (q.nt || 0) > 1000) { q.nt = n; q.tijd = Date.now(); q.dirty = true; } if (q.dirty) zetTijd();
  // lopen. Vliegt er een knopkijk, dan draait het hoofd rustig mee
  const vrij = !E.stwat.hidden, jx = vrij ? 0 : q.jx, jy = vrij ? 0 : q.jy, y0 = q.y, was = q.op; q.houd = !!q.vinger || q.p_ > .3 || !!q.wijs; const {sn, gr, klap} = Stappen.tik(q, dt, {jx, jy, motor: 0, bocht: () => 0});
  if (q.wijs) { const w = q.wijs, d = hoek(w.yaw - q.yaw); q.yaw += d * (1 - exp(-dt * 4)); q.p_ += (w.p - q.p_) * (1 - exp(-dt * 4)); if (abs(d) < .01 && abs(w.p - q.p_) < .01) q.wijs = null; }
  if (q.sprong) { const j = q.sprong; j.t += dt; j.max = max(j.max, q.y - j.y0); if (q.op && j.t > .1) { q.sprong = null; geland(j); } } if (klap > 0) { Klank.stap(1); navigator.vibrate?.(12); }
  Reiziger.houding(q.ik, dt, {fase: q.stap * 1.9, sn, op: q.op || q.hop, hoog: q.y - gr, vy: q.vy, g: q.g, buk: 0, sprint: q.sprint || 0, dr: 0, n}); q.ik.position.set(q.x, q.y, q.z); q.ik.rotation.y = q.draai; if (q.ik.vl) q.ik.vl.visible = false;
  if (q.op && hypot(jx, jy) > .08 && q.stap - q.spoor > 1.65) { q.spoor = q.stap; const k = q.kant = -(q.kant || 1), o = _c.o ??= new T.Object3D, a = q.draai, x = q.x + cos(a) * .13 * k, z = q.z - sin(a) * .13 * k; o.position.set(x, q.H(x, z) + .035, z); o.rotation.set(-PI / 2, 0, a); o.scale.set(.85, 1.35, 1); o.updateMatrix(); q.vs.setMatrixAt(q.vsn++ % 160, o.matrix); q.vs.count = min(160, q.vsn); q.vs.instanceMatrix.needsUpdate = true; Klank.stap(.4); }
  if (q.proef) Metingen.val(q, dt); if (q.lat.visible && !q.sprong && n > q.latT) q.lat.visible = false;
  camera(dt); bord(n); const sa = zacht(.35, .8, q.p_); if (abs(sa - (q.sa0 ?? -1)) > .02) { q.sa0 = sa; sterlicht(); }
  const kw = min(1, max(.6, (q.kwal || 1.75) / 1.25)); q.land.volg(q.x, q.z, q.cam, kw, false); q.decor.tik(dt, n); q.vulling.tik(dt, n); if (n - (q.ht || 0) > 250) { q.ht = n; hud(); }
  ren.render(q.S, q.cam); namen(n); q.rek = (q.rek || 0) * .92 + (performance.now() - klok) * .08; q.werk = max(q.werk || 0, performance.now() - klok);
}
// de camera hangt achter je. Kijk je omhoog, dan schuift hij door je helm naar voren en zie je alleen nog de hemel
function camera(dt) {
  const q = s, c = q.cam, p = q.p_, in_ = zacht(.16, .5, p), d0 = 5.2 * (1 - in_), sy = sin(q.yaw), cy = cos(q.yaw), cp = cos(p), sp = sin(p); q.cy ??= q.y; let d = d0; for (const f of [1.6, 2.4, 3.4, 4.6, 5.6]) { if (f > d + .6) break; const X = q.x - sy * f, Z = q.z - cy * f; if (q.blok.some(o => o[2] > .8 && hypot(o[0] - X, o[1] - Z) < o[2] + .3)) { d = max(.2, f - 1); break; } } q.af = dt ? naar(q.af, d, dt, d < q.af ? .08 : .3) : d;
  const y = q.cy + 1.72, r = .75 * min(1, q.af / 3), x = q.x - sy * cp * q.af - cy * r, z = q.z - cy * cp * q.af + sy * r; let hy = y - sp * q.af + .35 * min(1, q.af / 3); hy = max(hy, q.H(x, z) + .55); const m = q.decor?.meer; if (m && hypot(x - m[0], z - m[1]) < m[2] + 1) hy = max(hy, q.decor.meerH + .5); c.position.set(x, hy, z);
  c.up.set(0, 1, 0); c.lookAt(x + sy * cp, hy + sp, z + cy * cp); q.ik.visible = q.af > 1.1; const f = q.fov0 + (62 - q.fov0) * in_ * (q.fov0 > 60 ? 0 : 1); if (abs(c.fov - f) > .05) { c.fov = f; c.updateProjectionMatrix(); }
  q.hemel.position.set(x, hy - 1.7, z); q.zon.target.position.set(q.x, q.y, q.z); q.zon.position.set(q.x, q.y, q.z).addScaledVector(q.zd, 42); c.updateMatrixWorld();
}
function hud(vers) {
  const q = s; if (!q || !E.sthud) return; const S0 = q.st, h = S0.zon.hoogte; q.sch = h > 0 && (q.w.lucht || 0) !== 2 && Metingen.schaduw(q); const t = H_.temp(q.k, h, S0.uur, S0.zon.deel), doel = q.sch ? t.schaduw : t.zon; q.temp = q.temp == null || vers && !q.op_ ? doel : q.temp + (doel - q.temp) * .35; q.op_ = 1;
  const wat = q.w.ster ? 'zsLucht' : q.w.lucht === 2 ? 'sogOveral' : q.k === 'Mars' ? 'sogLucht' : S0.zon.achter ? null : t.nacht ? 'sogNacht' : q.sch ? 'sogSchaduw' : 'sogZon', gw = 100 * q.g / 9.81, tx = `<div><b>${nl(round(q.temp))} °C</b><span>${wat ? t_(wat) : t_('sogVerduisterd', {n: naam(S0.zon.achter)})}</span></div><div><b>${gw < .01 ? '0,0006'.replace(',', BT.en ? '.' : ',') : nl(gw, gw < 10 ? 1 : 0)}%</b><span>${t_('sogGewicht')}</span></div>`; if (q.hudt !== tx) { q.hudt = tx; E.sthud.innerHTML = tx; const w = over(q.k); E.kopb.textContent = w.plek; E.stkop.lastChild.textContent = w.waar ? `${w.naam}, ${w.waar}` : w.naam; }
}

// ---------------------------------------------------------------- namen en aantikken
const _v = () => _c.v ??= new T.Vector3; const beeld = (x, y, z, richting) => { const q = s, v = _v().set(x, y, z); if (richting) v.multiplyScalar(500).add(q.cam.position); v.project(q.cam); return v.z > 1 || v.z < -1 ? null : [(v.x * .5 + .5) * Scherm.W(), (-v.y * .5 + .5) * Scherm.H()]; };
const achterBol = v => s.st.l.some(o => s.bol[o.b] && v[0] * o.v[0] + v[1] * o.v[1] + v[2] * o.v[2] > cos(o.breed / 2 * G));
const label = []; function namen(n) {
  const q = s, op = q.p_ > .3; if (n - (q.nmt || 0) > 260) { q.nmt = n; const l = [], W = Scherm.W(), H = Scherm.H(), vol = [], dek = ['stkop', 'sthud', 'strij', 'ststok', 'stdoe', 'sttijd'].map(i => E[i].getBoundingClientRect()); const bij = (v, tx, kl, r, prio) => { if (v[1] < -.01 || l.length > 11) return; const p = beeld(...v, true); if (!p || p[0] < 8 || p[0] > W - 8 || p[1] < 8 || p[1] > H - 30) return; const w = tx.length * 7 + 16; let dy = 0; if (!prio && achterBol(v)) return; let ly = p[1] + (kl === 'be' ? 8 : min(r / q.cam.fov * H, 240) + 16); const vrij = y => !dek.some(d => p[0] + w / 2 > d.left && p[0] - w / 2 < d.right && y + 10 > d.top && y - 10 < d.bottom); if (!vrij(ly)) { /* een grote bol krijgt zijn naam dan in het midden */ if (!prio || ly - p[1] < 30 || !vrij(p[1])) return; dy = p[1] - ly; } if (!prio && vol.some(o => abs(o[0] - p[0]) < (o[2] + w) / 2 && abs(o[1] - ly) < 20)) return; if (prio) for (let i = 0; i < 4 && vol.some(o => abs(o[0] - p[0]) < (o[2] + w) / 2 && abs(o[1] - ly - dy) < 17); i++) dy += dy < 0 ? -17 : 17; vol.push([p[0], ly + dy, w]); l.push({v, tx, kl, r, dy}); };
      q.dek = dek; const ik = q.ik.visible && beeld(q.x, q.y + 1.95, q.z), br = H / q.af * .32; if (!op) for (const o of q.ding) { const d = hypot(o.x - q.x, o.z - q.z), y = q.H(o.x, o.z) + o.h * 1.5 + .5, p = d < 34 && beeld(o.x, y, o.z); if (p && p[0] > 8 && p[0] < W - 8 && p[1] > 8) { const tx = Staantekst.k(o.t[0]), w = tx.length * 7 + 16; if (ik && abs(p[0] - ik[0]) < br + w / 2 && p[1] > ik[1] - 14) continue; if (dek.some(e => p[0] + w / 2 > e.left && p[0] - w / 2 < e.right && p[1] + 20 > e.top && p[1] < e.bottom)) continue; vol.push([p[0], p[1] + 8, w]); l.push({v: [o.x, y, o.z], tx, kl: 'di', r: 0, ding: 1}); } }
      const z = q.st.zon; const th = q.w.ster && q.st.l[0]; if (th?.zie) bij(th.v, t_(th.mag > 6.3 ? 'zsThuisZ' : 'zsThuis'), 'th', .1, 1); if (q.schijf.visible && z.hoogte > 0) bij(z.v, naam('Sun'), 'pl', z.breed / 2, 1); for (const o of q.st.l) if (o.zie && o !== th) bij(o.v, naam(o.b), 'pl', o.breed / 2, 1); if (op && q.sa > .25) { let k = 0; for (const o of q.bekend) { if (k > 6) break; const a = l.length; bij(H_.ster(q.M9, o.v), sterNaam(o.o), 'st', .15); if (l.length > a) k++; } if (q.lijnen.visible) { k = 0; for (const o of q.figuur) { if (k > 3 || o.b.rang > 2) continue; const a = l.length; bij(H_.ster(q.M9, o.v), BT.en ? o.b.la : o.b.naam, 'be', 0); if (l.length > a) k++; } } } q.nm = l; }
  const l = q.nm || []; for (let i = 0; i < 14; i++) { let e = label[i]; if (!e || !e.isConnected) { e = label[i] = document.createElement('span'); E.stnamen.append(e); } const o = l[i], p = o && beeld(...o.v, !o.ding); if (!p) { if (!e.hidden) e.hidden = true; continue; } if (e.hidden) e.hidden = false; if (e.textContent !== o.tx) e.textContent = o.tx; if (e.className !== o.kl) e.className = o.kl; const R = o.r * G / (q.cam.fov * G) * Scherm.H(); e.style.transform = `translate(${p[0].toFixed(1)}px,${(p[1] + (o.kl === 'be' ? 0 : o.kl === 'th' ? 20 : min(R, 240) + 8) + (o.dy || 0)).toFixed(1)}px) translateX(-50%)`; }
  // meetlat naast je sprong
  if (q.lat.visible) for (const [i, y, tx] of [[12, .45, t_('sogThuis')], [13, q.lat.h, t_('sogHier', {n: meters(q.lat.h)})]]) { const P = q.lat.position, p = beeld(P.x, P.y + y, P.z), e = label[i]; if (!p || i === 13 && q.sprong || q.dek?.some(d => p[0] + 14 < d.right && p[0] + 110 > d.left && p[1] + 12 > d.top && p[1] - 12 < d.bottom)) { e.hidden = true; continue; } e.hidden = false; e.textContent = tx; e.className = 'lat'; e.style.transform = `translate(${p[0] + 14}px,${p[1] - 10}px)`; }
}
const meters = m => m < 1 ? nl(m * 100) + ' cm' : nl(m, m < 10 ? 1 : 0) + ' m', afst = km => km < 1e6 ? t_('sogKm', {n: nl(+km.toPrecision(3))}) : km < 1e9 ? t_('sogMkm', {n: nl(+(km / 1e6).toPrecision(3), 1)}) : t_('sogMdkm', {n: nl(+(km / 1e9).toPrecision(3), 2)});
const breedte = b_ => { const x = b_ / .52; return x < .03 ? t_('sogStip') : x > .87 && x < 1.15 ? t_('sogMaanG') : x >= 1 ? t_('sogMaan', {n: nl(x, x < 10 ? 1 : 0)}) : t_('sogMaanK', {n: nl(1 / x, 1 / x < 10 ? 1 : 0)}); };
function tik(px, py) {
  const q = s, W = Scherm.W(), H = Scherm.H(); let best = null, bs = 1e9; const kan = (v, w, uit) => { if (v[1] < -.02) return; const p = beeld(...v, true); if (!p) return; const d = hypot(p[0] - px, p[1] - py) - w; if (d < bs) { bs = d; best = uit; } }, pg = H / q.cam.fov;
  for (const o of q.ding) { const p = beeld(o.x, q.H(o.x, o.z) + o.h, o.z); if (p) { const d = hypot(p[0] - px, p[1] - py), D = hypot(o.x - q.x, o.z - q.z); if (d < max(34, o.r / D * H * .8)) return ding(o); } }
  const z = q.st.zon; if (q.schijf.visible && z.hoogte > -.5) kan(z.v, z.breed / 2 * pg + 22, {soort: 'zon'}); for (const o of q.st.l) if (o.zie) kan(o.v, o.breed / 2 * pg + 20, {soort: 'pl', o}); if (q.sa > .12) for (const o of q.alles) if (!achterBol(H_.ster(q.M9, o.v))) kan(H_.ster(q.M9, o.v), 10 - o.m * 2, {soort: 'ster', o}); if (!best || bs > 26) { if (!E.stkaart.hidden) kaartWeg(); return; } navigator.vibrate?.(8); hemelding(best);
}
const ding = o => { const [n, t] = o.t; kaart(Staantekst.k(n), `<p>${Staantekst.k(t)}</p>`); };
function hemelding({soort, o}) {
  const q = s, z = q.st.zon, meer = x => x ? `<button class="vol" data-meer="1">${t_('sogMeer')}</button>` : '', r = []; let kop, ob = null;
  if (q.w.ster && soort !== 'ster') { const w = q.w.ster, P = H_.planeet; ob = obj(soort === 'zon' ? 'Sun' : o.b); kop = naam(soort === 'zon' ? 'Sun' : o.b); r.push(...(soort === 'zon' ? [t_('zsZon', {n: kop, b: SS.breed(P)}), t_('zsZonF'), t_('zsAf', {n: nl(+(P.au * 149.6).toPrecision(2))})] : [o.b === 'Thuis' ? SS.overThuis(w) : SS.overMee(o, w)])); }
  else if (q.w.ster) { kop = sterNaam(o.o); ob = o.o; r.push(SS.overSter(o, q.w.ster)); }
  else if (soort === 'zon') { const x = z.breed / .533; kop = naam('Sun'); ob = obj('Sun'); r.push(x > .93 && x < 1.07 ? t_('sogZonG') : x > 1 ? t_('sogZonB', {n: nl(x, 1)}) : t_('sogZonK', {n: nl(1 / x, 1 / x < 10 ? 1 : 0)}), t_('sogZonStil')); r.push(t_('sogAf', {n: afst(z.afst)})); }
  else if (soort === 'pl') { kop = naam(o.b); ob = obj(o.b); r.push(breedte(o.breed)); if (o.b === 'Earth') r.push(t_('sogAarde')); if (o.b === q.st.om) r.push(t_(q.k === 'Pluto' ? 'sogStilP' : 'sogStil')); if (o.b === 'Phobos') r.push(t_('sogPhobos')); if (o.b === 'Deimos') r.push(t_('sogDeimos')); r.push(o.schaduw ? t_('sogIn', {n: naam(q.k === 'Mars' ? 'Mars' : q.st.om)}) : t_('sogVol', {n: nl(o.vol * 100)}), t_('sogAf', {n: afst(o.afst)})); if (o.benaderd) r.push(t_('sogBenaderd')); }
  else { o = o.o; kop = sterNaam(o); ob = o; r.push(o.lj ? t_('sogSter', {n: nl(o.lj, o.lj < 100 ? 1 : 0)}) : t_('sogSter0')); }
  q.meer = ob; kaart(kop, `<p>${r.map(x => /[.!]$/.test(x) ? x : x + '.').join(' ')}</p>`, 0, meer(ob));
}

// ---------------------------------------------------------------- voelen: springen en laten vallen
function spring() {
  const q = s; if (!q || !q.op || q.sprong || !E.stwat.hidden) return; const los = q.g < .02, h = los ? 8 : Metingen.sprong(q.g); Stappen.spring(q); q.gs = los ? 1.5 : q.g; q.vy = sqrt(2 * q.gs * h); q.sprong = {t: 0, max: 0, y0: q.y, los, h}; kaartWeg(); q.wijs = null; if (q.p_ > .3) q.p_ = .1; Klank.stap(1);
  const a = q.yaw, x = q.x - cos(a) * 1.05 + sin(a) * 1.3, z = q.z + sin(a) * 1.05 + cos(a) * 1.3, l = q.lat; l.position.set(x, q.H(x, z), z); l.stok.scale.y = max(.6, h); l.thuis.position.y = .45; l.hier.position.y = h; l.h = h; l.visible = true; q.latT = Infinity;
}
function geland(j) { const q = s; q.latT = q.t + 4200; const h = j.los ? j.max : j.h, t = j.los ? j.t : 2 * sqrt(2 * h / q.g); q.laatste = {h: j.max, t: j.t, rh: h, rt: t}; kaart(t_('sogSprong', {h: meters(h), t: sec(t)}), `<p>${j.los ? t_('sogSprongB') : t_('sogSprongT')}</p>`, 9000, '', 1); }
const sec = x => x >= 90 ? t_('sogMinuut', {n: nl(x / 60, 1)}) : t_('sogSec', {n: nl(x, x < 10 ? 1 : 0)});
function valproef() {
  const q = s; if (!q || q.proef) return; if (q.p_ > .1 || q.p_ < -.35) q.wijs = {yaw: q.yaw, p: -.12}; kaartWeg(); Metingen.proef(q, T, (_, d) => { if (s !== q) return; const los = q.g < .02 ? sqrt(3 / q.g) : 0, a = los || d.a, b_ = los || d.b, uit = d.r === 0 ? 'sogVal0' : d.r < .1 ? 'sogVal1' : q.w.ster ? 'zsVal' : d.r < 10 ? 'sogVal2' : 'sogVal3'; q.valuit = {a, b: b_, ta: d.ta, tb: d.tb}; kaart(t_('sogValK'), `<table><tr><td></td><th>${t_('sogHierK')}</th><th>${t_('sogThuisK')}</th></tr><tr><th>${t_('sogHamer')}</th><td>${sec(a)}</td><td>${sec(d.ta)}</td></tr><tr><th>${t_('sogVeer')}</th><td>${sec(b_)}</td><td>${sec(d.tb)}</td></tr></table><p>${t_(uit)}</p>`, 14000, '', 1); });
}
// bij een ster: de tijd glijdt naar de avond, je hoofd draait naar onze zon, en dan staat er wat je ziet
function zoekThuis() { const q = s; if (!q?.w.ster) return; stopSpeel(); kaartWeg(); const u = q.st.uur, h = q.st.l[0].hoogte > 15 && q.st.zon.hoogte < -16, b_ = h ? q.tijd : +H_.opUur(q.k, q.nu0, u < 6 ? 2 : 22), v = H_.stand(q.k, b_).l[0].v; q.wijs = {yaw: atan2(v[0], v[2]) - (Scherm.W() > Scherm.H() ? .3 : 0), p: asin(v[1])}; /* liggend staat de kaart rechts, dus de zon links van het midden */ if (h) return void daar(); q.glij = {a: q.tijd, b: b_, t: 0}; }
function daar() { const q = s; if (q?.w.ster) kaart(t_('zsDaar'), `<p>${SS.overThuis(q.w.ster)}</p>`, 14000, '', 1); }
function omhoog() {
  const q = s; if (q.dirty) zetTijd(); if (q.p_ > .3) { q.wijs = {yaw: q.yaw, p: 0}; return; } if (q.w.ster) return zoekThuis(); let d = q.st.l.filter(o => o.zie && o.dicht && o.hoogte > 6).sort((a, b_) => b_.breed - a.breed)[0], p = .95, y = q.yaw; if (d) { p = max(.45, min(1.35, asin(d.v[1]) - .06)); y = atan2(d.v[0], d.v[2]); } q.wijs = {yaw: y, p}; kaartWeg(); if (q.sa < .1 && !d && q.w.lucht) kaart('', `<p>${t_(q.w.lucht === 2 ? 'sogDicht' : 'sogDaglicht')}</p>`, 7000);
}

// ---------------------------------------------------------------- wat is echt?
function echt() {
  const q = s, k = q.k, w = over(k), [a, c] = H_.TEMP[k], li = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`, gw = 100 * q.g / 9.81, dicht_ = q.w.lucht === 2, ca = !!H_.PLEK[k].ca || k === 'Mars'; kaartWeg();
  if (q.w.ster) { const [g, b_, v] = SS.echt(q.w.ster, q.lijst); return wat(`<h3 class="g">${t_('sogGemeten')}</h3>${li(g)}<h3 class="b">${t_('sogBerekend')}</h3>${li(b_)}<h3 class="v">${t_('sogVerbeeld')}</h3>${li(v)}<p class="br">${t_('zsBron')}</p>`); }
  const G_ = [t_('sogE_g', {n: gw < .01 ? (BT.en ? '0.0006' : '0,0006') : nl(gw, gw < 10 ? 1 : 0)}), t_('sogE_dag', {n: duur(H_.dagms(k) / 36e5)}), t_('sogE_druk', {n: w.druk}), t_('sogE_temp', {a: nl(a) + ' °C', b: nl(c) + ' °C'})];
  const B = [t_('sogE_zon'), ...(dicht_ ? [] : [t_('sogE_pl'), t_('sogE_ster')]), ...(a === c ? [] : [t_('sogE_nu')]), t_('sogE_val'), ...(ca ? [t_('sogE_ca')] : [])], V = [t_('sogE_vorm'), t_(w.foto ? 'sogE_foto' : 'sogE_kleur'), t_('sogE_nachtlicht'), ...(dicht_ ? [] : [t_('sogE_melk')]), ...(k === 'Pluto' ? [t_('sogE_nevel')] : []), ...(q.w.lucht ? [] : [t_('sogE_dagster')]), t_('sogE_lander'), ...(Geluid.S[k] ? [t_('sogE_geluid')] : [])];
  wat(`<h3 class="g">${t_('sogGemeten')}</h3>${li(G_)}<h3 class="b">${t_('sogBerekend')}</h3>${li(B)}<h3 class="v">${t_('sogVerbeeld')}</h3>${li(V)}<h3>${t_('sogPlek')}</h3><p><strong>${w.plek}, ${w.waar}.</strong> ${w.t}</p><p class="br">${t_('sogBron')}</p>`);
}
const wat = h => { E.stwat.innerHTML = `<div><button class="x" data-dicht="1" aria-label="${t_('sogSluit')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button><h2>${t_('sogEcht')}</h2>${h}<button class="spel" data-spel="1">${t_('sogSpel')}</button></div>`; E.stwat.hidden = false; E.stwat.scrollTop = 0; };
function naarSpel() { const k = s.k, A = App, o = s.w.ster || obj(k); A.terug(() => setTimeout(() => { const p = o.soort === 'ster' ? Smid.plek({n: o.naam.replace(/ \(.*/, ''), ster: o, o}) : K[k].bron ? Smid.plek({bron: k, n: Staantekst.van(k).naam}) : Smid.plek({n: o.naam, w: k, o}); if (p) A.landen(p, {}); }, 200)); }

// ---------------------------------------------------------------- bediening
function knoppen() {
  const V = E.stvlak, J = E.ststok, kn = J.firstChild; let id = null, p = null, begin_ = null;
  const zet = e => { const r = J.getBoundingClientRect(), h = r.width / 2; let x = (e.clientX - r.left - h) / (h * .75), y = -(e.clientY - r.top - h) / (h * .75); const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } if (s) { s.jx = x; s.jy = y; if (s.p_ > .6 && !s.wijs) s.wijs = {yaw: s.yaw, p: .1}; } kn.style.transform = `translate(${x * h * .6}px,${-y * h * .6}px)`; }, los = () => { id = null; if (s) s.jx = s.jy = 0; kn.style.transform = ''; };
  J.onpointerdown = e => { opzij(); id = e.pointerId; try { J.setPointerCapture(id); } catch {} zet(e); }; J.onpointermove = e => { if (e.pointerId === id) zet(e); }; J.onpointerup = J.onpointercancel = J.onlostpointercapture = los;
  V.onpointerdown = e => { p = [e.clientX, e.clientY, e.pointerId]; begin_ = [e.clientX, e.clientY, performance.now()]; try { V.setPointerCapture(e.pointerId); } catch {} if (s) { s.vinger = 1; s.wijs = null; } };
  V.onpointermove = e => { if (!p || e.pointerId !== p[2] || !s) return; const f = .0046 * (s.cam.fov / 62) * Instel.S.gev; s.yaw -= (e.clientX - p[0]) * f; s.p_ = max(-.7, min(1.52, s.p_ - (e.clientY - p[1]) * f)); p = [e.clientX, e.clientY, p[2]]; };
  const af = e => { if (!p || e.pointerId !== p[2]) return; const t = begin_, kort = t && hypot(e.clientX - t[0], e.clientY - t[1]) < 9 && performance.now() - t[2] < 500; p = null; if (s) { s.vinger = 0; if (kort && e.type === 'pointerup') tik(...Scherm.xy(e)); } }; V.onpointerup = V.onpointercancel = af;
  E.stweg.onclick = () => App.terug(); E.stop_.onclick = () => s && omhoog(); E.stecht.onclick = () => s && echt(); E.stspring.onclick = spring; E.stval.onclick = valproef;
  E.stgel.onclick = () => { if (!s) return; const b_ = E.stgel, aan = b_.getAttribute('aria-pressed') !== 'true'; aan ? Geluid.start(s.k) : Geluid.stop(); b_.setAttribute('aria-pressed', aan); b_.setAttribute('aria-label', t_(aan ? 'sogGeluidU' : 'sogGeluid')); };
  E.stkaart.onclick = e => { const k = e.target.closest('button')?.dataset; if (k?.meer && s?.meer) return App.over(s.meer); if (k?.zon) return zoekThuis(); if (k?.weg) kaartWeg(); };
  E.stwat.onclick = e => { const k = e.target.closest('button')?.dataset; if (k?.dicht || e.target === E.stwat) E.stwat.hidden = true; if (k?.spel) naarSpel(); };
  const S_ = E.schuif; S_.oninput = () => { if (!s) return; opzij(); s.glij = null; stopSpeel(); s.sleept = true; s.echt = false; s.tijd = +H_.opUur(s.k, s.nu0, +S_.value); s.dirty = true; clearTimeout(S_.t); S_.t = setTimeout(() => { if (s) s.sleept = false; }, 700); };
  E.stnu.onclick = () => { if (!s) return; stopSpeel(); s.echt = true; s.sleept = false; s.nu0 = s.tijd = Date.now(); s.dirty = true; };
  E.stspeel.onclick = () => { if (!s) return; if (s.loopt) return stopSpeel(); opzij(); s.glij = null; s.loopt = true; s.echt = false; s.speelU = s.st.uur; E.stspeel.setAttribute('aria-pressed', true); E.stspeel.setAttribute('aria-label', t_('sogStop')); };
}
function stopSpeel() { if (!s) return; s.loopt = false; E.stspeel.setAttribute('aria-pressed', false); E.stspeel.setAttribute('aria-label', t_('sogSpeel')); }
const TOETS = {w: [0, 1], s: [0, -1], a: [-1, 0], d: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]};
addEventListener('keydown', e => { if (!s || e.target === E.schuif) return; if (TOETS[e.key]) { opzij(); [s.jx, s.jy] = TOETS[e.key]; } else if (e.key === ' ') { e.preventDefault(); spring(); } }); addEventListener('keyup', e => { if (s && TOETS[e.key]) s.jx = s.jy = 0; }); addEventListener('blur', () => { if (s) s.jx = s.jy = 0; });

// ---------------------------------------------------------------- wat er echt staat
const FOL = [.3, .82, -.55], WIT = [.45, .08, 0], STAAL = [.34, .75, 0], DOF = [.75, .1, 0], ZW = [.9, .05, 0];
const cil = (a, b_, h, n = 14) => new T.CylinderGeometry(a, b_, h, n), doos = (x, y, z) => new T.BoxGeometry(x, y, z);
const MODEL = {
  apollo(B) { const g = B.stapel(T), GO = 0xd0a040, GR = 0x8d9296, D = 0x2c3034; g.bij(cil(2.1, 2.1, 1.55, 8), GO, FOL, {p: [0, 2.05, 0], r: [0, PI / 8, 0]}); g.bij(cil(2.13, 2.13, .12, 8), D, DOF, {p: [0, 2.86, 0], r: [0, PI / 8, 0]}); g.bij(cil(1.1, 1.2, .16, 8), 0x3a3d40, DOF, {p: [0, 2.98, 0]}); g.bij(cil(.35, .75, .8, 18), 0x4a4a4a, STAAL, {p: [0, 1, 0]});
    for (let i = 0; i < 4; i++) { const a = i * PI / 2, c = cos(a), z = sin(a); g.bij(B.buis(T, [[c * 2, 2.6, z * 2], [c * 3, 1.5, z * 3], [c * 4, .16, z * 4]], .1, .08, 6, 8), GO, FOL); for (const k of [-1, 1]) g.bij(B.buis(T, [[c * 1.9 - z * k * .9, 1.4, z * 1.9 + c * k * .9], [c * 3.1, 1.35, z * 3.1]], .05, .05, 3, 6), GO, FOL); g.bij(cil(.46, .4, .1, 20), GO, FOL, {p: [c * 4, .08, z * 4]}); }
    for (const k of [-1, 1]) g.bij(B.buis(T, [[2.3, 2.75, k * .22], [3.7, .75, k * .22]], .025, .025, 3, 5), GR, STAAL); for (let i = 0; i < 8; i++) g.bij(cil(.02, .02, .44, 6).rotateX(PI / 2), GR, STAAL, {p: [2.4 + i * .17, 2.6 - i * .243, 0]}); return [g.klaar()]; },
  vlag(B) { const g = B.stapel(T); g.bij(cil(.02, .025, 2.3, 8), 0xd5d8da, STAAL, {p: [0, 1.15, 0]}); g.bij(cil(.012, .012, 1.25, 6).rotateZ(PI / 2), 0xd5d8da, STAAL, {p: [.62, 2.28, 0]}); const v = new T.PlaneGeometry(1.2, .78, 10, 1), q = v.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, .05 * sin(q.getX(i) * 9) * (.5 - q.getY(i))); v.computeVertexNormals(); g.bij(v, 0xf0eee8, DOF, {p: [.62, 1.88, 0]}); return [g.klaar(2)]; },
  wagen(B) { const g = B.stapel(T), GR = 0x9aa0a4, D = 0x3a3e42; g.bij(doos(1.5, .1, 2.6), GR, STAAL, {p: [0, .55, 0]}); for (const x of [-.95, .95]) for (const z of [-1.1, 1.1]) { g.bij(new T.TorusGeometry(.36, .08, 8, 22).rotateY(PI / 2), 0x8a8d90, STAAL, {p: [x, .42, z]}); g.bij(cil(.2, .2, .12, 14).rotateZ(PI / 2), D, DOF, {p: [x, .42, z]}); g.bij(doos(.34, .05, .85), 0xc87a3a, DOF, {p: [x, .9, z]}); }
    for (const x of [-.4, .4]) { g.bij(doos(.55, .06, .5), 0xd8d4c8, DOF, {p: [x, .85, -.15]}); g.bij(doos(.55, .6, .06), 0xd8d4c8, DOF, {p: [x, 1.15, -.42], r: [-.15, 0, 0]}); } g.bij(cil(.02, .02, 1.4, 6), GR, STAAL, {p: [.5, 1.2, 1.15]}); g.bij(new T.SphereGeometry(.5, 20, 8, 0, 2 * PI, 0, .95), 0xd8b050, [.4, .7, 0], {p: [.5, 1.5, 1.15], r: [.5, 0, .3]}); g.bij(doos(.35, .3, .3), 0xe8e6e0, WIT, {p: [-.35, .8, 1.2]}); g.bij(doos(1, .4, .4), 0xd8d4c8, DOF, {p: [0, .85, -1.05]}); return [g.klaar(2)]; },
  persy(B) { const g = B.stapel(T), W = 0xe4e4e0, D = 0x26292c, GR = 0x8f969b; g.bij(doos(1.6, .5, 1.9), W, WIT, {p: [0, 1.05, 0]}); g.bij(doos(1.5, .06, 1.8), 0xc8c8c4, WIT, {p: [0, 1.33, 0]});
    for (const x of [-1.15, 1.15]) { for (const z of [-1.1, .05, 1.2]) { g.bij(cil(.27, .27, .4, 22).rotateZ(PI / 2), 0x4a4c4e, STAAL, {p: [x, .27, z]}); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; g.bij(doos(.4, .03, .02), D, DOF, {p: [x, .27 + cos(a) * .275, z + sin(a) * .275], r: [a, 0, 0]}); } } g.bij(B.buis(T, [[x, .35, -1.1], [x * .95, .85, -.55], [x, .35, .05]], .04, .04, 8, 6), D, DOF); g.bij(B.buis(T, [[x * .95, .8, -.5], [x * .85, 1, .3], [x, .35, 1.2]], .04, .04, 8, 6), D, DOF); }
    g.bij(cil(.06, .07, 1, 10), W, WIT, {p: [.55, 1.8, .75]}); g.bij(doos(.42, .28, .26), W, WIT, {p: [.55, 2.36, .8]}); g.bij(cil(.09, .09, .05, 18).rotateX(PI / 2), D, [.15, .3, 0], {p: [.5, 2.38, .95]}); for (const x of [.4, .7]) g.bij(cil(.025, .025, .05, 10).rotateX(PI / 2), D, [.15, .3, 0], {p: [x, 2.28, .95]});
    g.bij(cil(.3, .3, .6, 16).rotateX(PI / 2 - .5), D, DOF, {p: [0, 1.25, -1.2]}); for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; g.bij(doos(.02, .16, .56), 0x55595d, DOF, {p: [cos(a) * .36, 1.25 + sin(a) * .36, -1.2], r: [-.5, 0, a - PI / 2]}); } g.bij(B.buis(T, [[-.5, 1, .95], [-.75, 1.35, 1.45], [-.3, 1.2, 2.05], [-.1, .85, 2.1]], .06, .05, 10, 7), GR, STAAL); g.bij(cil(.16, .19, .34, 14), GR, STAAL, {p: [-.1, .75, 2.1]}); g.bij(cil(.22, .22, .04, 6), 0xd8d8d4, WIT, {p: [-.5, 1.42, -.5]}); g.bij(cil(.015, .015, .7, 6), GR, STAAL, {p: [.6, 1.6, -.7]}); return [g.klaar()]; },
  ingenuity(B) { const g = B.stapel(T), D = 0x2a2d30; g.bij(doos(.2, .16, .2), 0xc8b078, FOL, {p: [0, .3, 0]}); g.bij(cil(.012, .012, .4, 6), D, DOF, {p: [0, .55, 0]}); g.bij(doos(.32, .02, .2), 0x22355a, [.3, .3, 0], {p: [0, .77, 0]}); for (const [y, r] of [[.55, .4], [.65, 1.7]]) g.bij(doos(1.2, .012, .07), D, DOF, {p: [0, y, 0], r: [0, r, 0]}); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; g.bij(B.buis(T, [[cos(a) * .08, .34, sin(a) * .08], [cos(a) * .32, .01, sin(a) * .32]], .008, .008, 2, 5), D, DOF); } return [g.klaar()]; },
  huygens(B) { const g = B.stapel(T); g.bij(B.loft(T, [[.05, .5, .5], [.2, .66, .66], [.34, .68, .68], [.42, .6, .6]], 30), 0xb08038, [.4, .5, 0]); g.bij(cil(.55, .6, .05, 30), 0x8d8f90, STAAL, {p: [0, .45, 0]}); g.bij(cil(.1, .1, .14, 12), 0xd8d8d4, WIT, {p: [.25, .54, .1]}); g.bij(doos(.24, .1, .2), 0x9a7a40, DOF, {p: [-.2, .52, -.15]}); g.bij(cil(.012, .012, .5, 6), 0xd5d8da, STAAL, {p: [.4, .65, -.2]}); g.bij(cil(.012, .012, .5, 6), 0xd5d8da, STAAL, {p: [-.35, .65, .3]}); for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI; g.bij(doos(.12, .02, .05), 0x8d8f90, STAAL, {p: [cos(a) * .72, .27, sin(a) * .72], r: [.5, -a, 0]}); } return [g.klaar()]; },
  venera(B) { const g = B.stapel(T), GR = 0x9a9284, W = 0xcfc8b8; g.bij(new T.TorusGeometry(1.05, .15, 12, 40).rotateX(PI / 2), GR, STAAL, {p: [0, .17, 0]}); for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI; g.bij(new T.ConeGeometry(.06, .16, 3), GR, STAAL, {p: [cos(a) * 1.22, .2, sin(a) * 1.22], r: [0, -a, -PI / 2]}); } for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; g.bij(B.buis(T, [[cos(a) * 1, .28, sin(a) * 1], [cos(a) * .72, .75, sin(a) * .72]], .035, .035, 2, 6), GR, STAAL); } g.bij(new T.SphereGeometry(.8, 30, 20), W, [.6, .3, 0], {p: [0, 1.15, 0]}); g.bij(cil(1.05, 1.05, .06, 40), GR, STAAL, {p: [0, 2.05, 0]}); g.bij(cil(.4, .5, .8, 20), W, [.6, .3, 0], {p: [0, 1.95, 0]}); g.bij(cil(.42, .42, .55, 20), GR, STAAL, {p: [0, 2.5, 0]}); g.bij(B.buis(T, Array.from({length: 40}, (_, i) => [cos(i * .55) * .46, 2.15 + i * .018, sin(i * .55) * .46]), .02, .02, 90, 5), 0xe0d8c0, STAAL); g.bij(cil(.1, .1, .12, 12).rotateX(PI / 2), 0x22262a, [.2, .3, 0], {p: [0, 1.25, .8]}); return [g.klaar()]; }};
function dingen(q) {
  const {S, H} = q, D = q.ding = [], zet = (m, x, z, dr, r, h, t) => { const g = new T.Group; if (typeof m === 'string') g.add(...MODEL[m](Bundel)); else g.add(m); g.position.set(x, H(x, z), z); g.rotation.y = dr; S.add(g); q.land.vrij(x, z, r + 1.2); q.blok.push([x, z, max(1, r), 1]); D.push({x, z, r, h, t}); return g; }, d = Staantekst.DING, y = q.yaw, bij = (v, zij) => [sin(y) * v - cos(y) * zij, cos(y) * v + sin(y) * zij]; // plaats ten opzichte van waar je kijkt: vooruit en naar rechts
  if (q.w.ding === 'apollo') { zet('apollo', 0, 0, y + 1.2, 2.6, 2, d.apollo); zet('vlag', ...bij(1, -4.6), y + .5, .2, 1.4, d.vlag); zet('wagen', ...bij(12, -6), y + 2.2, 1.4, .8, d.wagen); }
  else if (q.w.ding === 'persy') { zet('persy', 0, 0, y + 2.3, 1.6, 1.2, d.persy); zet('ingenuity', ...bij(3, -2.6), y, .35, .4, d.ingenuity); }
  else if (q.w.ding) zet(q.w.ding, 0, 0, y, q.w.ding === 'huygens' ? .7 : 1.2, .8, d[q.w.ding]);
  else zet(Lander.maak(T), 0, 0, 0, 2.6, 2, [BT.N.sogLander, BT.N[q.k === 'bennu' ? 'sogLanderB' : q.k === 'Mercury' ? 'sogLanderM' : 'sogLanderT']]);
}

// ---------------------------------------------------------------- naar buiten
const kan = k => !!K[k] && Staanhemel.kan(k) || !!SS?.kan(k);
// opent als laag, zodat de terugknop van de telefoon werkt. terug: wat er daarna moet gebeuren
function open(k, {terug} = {}) { const A = window.__sterren?.App; if (!kan(k) || !A) return false; A.loop(k, terug); return true; }
return {kan, open, model: (n, T_) => { T ??= T_; return MODEL[n](Bundel); }, begin, dicht, kijk(da, db) { if (s && !s.vinger && !s.wijs) { s.yaw -= da; s.p_ = max(-.7, min(1.52, s.p_ + db)); } }, get aan() { return !!el; }, get st() { return s; }, get ren() { return ren; }, tik: (x, y) => tik(x, y), lus: n => lus(n), naam: b_ => naam(b_), beeld: (...a) => beeld(...a), K};
})();
