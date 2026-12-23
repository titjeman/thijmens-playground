// Wolkenvaart, wat je ziet van reusdiep.js: hindernissen, elementen, de kooi van een inslag, wolkenkwallen, meevliegers en het schild.
// Vaste beeldtaal: buit is klein, straalt en heeft een kring van licht. Gevaar is groot en donker, en de rand gloeit rood zodra je er recht op afvliegt.
// Alles is dicht (geen stapels doorzichtig), behalve een windmuur en de kooi. Eén opdracht per soort.
const ReusGevaar = (() => {
const {sin, cos, PI, min, max, abs, hypot, floor, random} = Math, D = ReusDiep, klem = (x, a, b) => x < a ? a : x > b ? b : x; let T = null;
// het blok dat bij deze reus hoort: vorm, kleur van boven, kleur van onder, vonken (0 tot 1)
const BLOK = {Jupiter: {k: 'cel', a: '#5a4a66', b: '#17101f', v: 1}, Saturn: {k: 'ijs', a: '#8fb4d6', b: '#1d3a5c', v: 0}, Uranus: {k: 'kristal', a: '#5a5fc0', b: '#141a4a', v: 0}, Neptune: {k: 'dbrok', a: '#4a5f94', b: '#0a1230', v: 0}};
const KL = {ammoniakijs: ['#ffffff', '#b9cdff'], methaanijs: ['#5dffd8', '#0c9c86'], zwavelijs: ['#e8ff2e', '#8fae00'], helium3: ['#ff66bf', '#c01070'], diamant: ['#eafcff', '#4a90b0'], kernvonk: ['#d8b8ff', '#7a2aff']};

// losse vormen aan elkaar plakken tot één, met platte vlakken. c = helderheid per deel
function plak(L) { const P = [], C = []; for (const [g, m, c = 1] of L) { const q = g.index ? g.toNonIndexed() : g; if (m) q.applyMatrix4(m); P.push(...q.attributes.position.array); for (let i = 0; i < q.attributes.position.count; i++) C.push(c); } const u = new T.BufferGeometry(); u.setAttribute('position', new T.Float32BufferAttribute(P, 3)); u.setAttribute('aC', new T.Float32BufferAttribute(C, 1)); u.computeVertexNormals(); return u; }
const M4 = (x, y, z, rx = 0, ry = 0, rz = 0, a = 1, b = a, c = a) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(a, b, c));
const ruis = (x, y, z, s) => sin(x * 2.3 + s) * sin(y * 2.9 + s * 2) * .5 + sin(z * 3.7 + x * 1.9 + s * 3) * .3 + sin(y * 6.1 + z * 4.7) * .16;
function deuk(g, f, vlak = 1) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + f * ruis(x, y, z, 1.7); p.setXYZ(i, x * n, y * n * vlak, z * n); } return g; }
const zuil = (r, h, t) => { const a = new T.CylinderGeometry(r, r * .82, h, 6), b = new T.ConeGeometry(r, t, 6); b.translate(0, h / 2 + t / 2, 0); return [a, b]; };
function blokvorm(k) {
  if (k === 'cel') return plak([[deuk(new T.IcosahedronGeometry(.86, 3), .3, .82)], [deuk(new T.IcosahedronGeometry(.5, 2), .3), M4(.55, .22, .2)], [deuk(new T.IcosahedronGeometry(.46, 2), .3), M4(-.5, .25, -.25)]]);
  if (k === 'ijs') { const g = new T.IcosahedronGeometry(1, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + .22 * ruis(x, y, z, 4); p.setXYZ(i, x * n, (y > 0 ? .34 + y * .34 + .16 * max(0, sin(x * 5) * cos(z * 4)) : y * 1.02) * n, z * n); } return plak([[g], [new T.OctahedronGeometry(.42, 0), M4(.35, .62, -.1, .2, .4, .1, 1, 1.5, 1)], [new T.OctahedronGeometry(.3, 0), M4(-.4, .52, .25, 0, .9, -.2, 1, 1.5, 1)]]); }
  if (k === 'kristal') { const L = []; for (const [x, y, z, rx, rz, r, h] of [[0, 0, 0, 0, 0, .42, 2.3], [.42, -.35, .1, .1, -.42, .3, 1.7], [-.45, -.3, -.05, 0, .46, .31, 1.75], [.08, -.4, .45, .5, 0, .26, 1.4], [-.05, -.45, -.42, -.5, .1, .25, 1.3]]) for (const q of zuil(r, h, r * 1.7)) L.push([q, M4(x, y, z, rx, 0, rz), 1]); return plak(L); }
  return plak([[new T.OctahedronGeometry(1, 1), M4(0, 0, 0, .3, .2, 0, 1, 1.15, .9)], [new T.OctahedronGeometry(.6, 0), M4(.5, .35, .2, .5, .3, .7)], [new T.OctahedronGeometry(.55, 0), M4(-.5, -.3, -.25, .1, .9, .3)]]);
}
function ertsvorm(k) {
  if (k === 'ammoniakijs') { const L = []; for (let i = 0; i < 3; i++) L.push([new T.OctahedronGeometry(1), M4(0, 0, 0, 0, 0, i * PI / 3, .3, 1.15, .3)]); return plak(L); }
  if (k === 'methaanijs') return plak([...zuil(.42, 1.2, .5).map(g => [g, M4(0, -.1, 0)]), ...zuil(.3, .8, .4).map(g => [g, M4(.45, -.3, .1, 0, 0, -.6), .8]), ...zuil(.28, .75, .4).map(g => [g, M4(-.42, -.32, 0, .1, 0, .6), .8])]);
  if (k === 'zwavelijs') return plak([[new T.BoxGeometry(1.05, 1.05, 1.05)], [new T.BoxGeometry(.62, .62, .62), M4(.55, .5, .2, .5, .4, .2), 1.15], [new T.BoxGeometry(.55, .55, .55), M4(-.5, -.45, .35, .2, .8, .6), .85]]);
  if (k === 'helium3') return plak([[new T.IcosahedronGeometry(.62, 2)], [new T.TorusGeometry(1.15, .085, 5, 22), M4(0, 0, 0, 1.2, .4, 0), 1.5], [new T.TorusGeometry(1.15, .085, 5, 22), M4(0, 0, 0, 1.2, -1, 0), 1.5]]);
  const L = [[new T.IcosahedronGeometry(.6, 0), null, 1.7]], p = new T.IcosahedronGeometry(1, 0).attributes.position, y = new T.Vector3(0, 1, 0); for (let i = 0; i < p.count; i += 3) { const v = new T.Vector3(p.getX(i) + p.getX(i + 1) + p.getX(i + 2), p.getY(i) + p.getY(i + 1) + p.getY(i + 2), p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)).normalize(); L.push([new T.ConeGeometry(.24, 1, 3), new T.Matrix4().compose(v.clone().multiplyScalar(.95), new T.Quaternion().setFromUnitVectors(y, v), new T.Vector3(1, 1, 1))]); } return plak(L);
}
function kwalvorm() { // een klok met zes linten eraan
  const L = [[new T.SphereGeometry(1, 14, 6, 0, 2 * PI, 0, PI * .55).scale(1, .85, 1), null, 1], [new T.SphereGeometry(.42, 8, 6), M4(0, .2, 0), 2.2]]; for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI, g = new T.PlaneGeometry(.2, 2.4, 1, 6); L.push([g, M4(cos(a) * .62, -1.25, sin(a) * .62, 0, a, 0), .7]); } return plak(L);
}
function visje() { const g = new T.BufferGeometry(), P = [], v = (...a) => P.push(...a); for (const k of [-1, 1]) { v(0, .16, 1.5, k * 1.9, 0, -.5, 0, .22, -.5); v(0, .22, -.5, k * 1.9, 0, -.5, 0, .02, -1.1); v(0, -.12, 1.4, 0, -.12, -.6, k * 1.9, 0, -.5); } v(0, .1, -.9, .12, .04, -2.6, -.12, .04, -2.6); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('aC', new T.Float32BufferAttribute(new Array(P.length / 3).fill(1), 1)); g.computeVertexNormals(); return g; }

const VS = `attribute float aC;attribute vec4 iG;varying vec3 vP,vN,vO;varying float vC;varying vec4 vG;uniform float uT,uWe;void main(){vec3 p=position;vO=p;vC=aC;vG=iG;
if(uWe>1.5)p.y+=sin(uT*9.+iG.y*20.)*abs(p.x)*.5;else if(uWe>.5){float f=max(0.,-p.y);p.xz+=vec2(sin(uT*2.+p.y*2.+iG.y*9.),cos(uT*1.7+p.y*2.3+iG.y*5.))*f*.16;float k=1.+.09*sin(uT*2.6+iG.y*9.);if(p.y>-.1)p.xz*=k;}
vec4 q=modelMatrix*instanceMatrix*vec4(p,1.);vP=q.xyz;vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}`;
// uZi: 1 = zelf licht (buit, beesten), 0 = donker blok. iG: x gevaar, y begingetal, z hoe vast het al is, w net geraakt
const FS = lucht => lucht + `varying vec3 vP,vN,vO;varying float vC;varying vec4 vG;uniform vec3 uKa,uKb;uniform float uZi,uVo;void main(){vec3 q=vP-cameraPosition;float d=length(q);vec3 v=q/d,n=normalize(vN);if(dot(n,v)>0.)n=-n;float w=clamp(dot(n,uZd)*.6+.4,0.,1.),r=1.-abs(dot(n,v));
vec3 c=mix(uKb,uKa,clamp(n.y*.5+.5,0.,1.)*.55+w*.45)*vC;c=mix(c*(uAt*.55+.55)+uZk*uKa*w*w*.35,c*1.15+uKa*r*r*.5,uZi);
float g=pow(max(0.,dot(reflect(v,n),uZd)),18.);c+=uZk*g*mix(.75,.4,uZi);
if(uVo>.5){float e=sin(vO.x*7.+uT*3.+vG.y*30.)*sin(vO.y*8.-uT*2.2)*sin(vO.z*6.+uT*1.6);float f=smoothstep(.05,.0,abs(e-.12))*step(.35,fract(sin(floor(uT*9.)+vG.y*77.)*43.7));c+=vec3(.6,.7,1.6)*f*1.3;}
float k=d*uFd*mix(.8,.62,uZi);vec3 l=lucht(v);c=mix(l,c,exp(-k*sqrt(k)));
c+=vec3(1.5,.16,.03)*vG.x*(pow(r,1.6)*1.7+.12)*(.72+.28*sin(uT*17.));c=mix(l,c,vG.z);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
function maak(w, sm, LUCHT, geo, n, k, o = {}) { const a = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(T.DynamicDrawUsage); geo.setAttribute('iG', a); const m = new T.InstancedMesh(geo, sm({side: o.zij || 0, vertexShader: VS, fragmentShader: FS(LUCHT)}, {u: {uKa: {value: new T.Color(k[0])}, uKb: {value: new T.Color(k[1])}, uZi: {value: o.zi || 0}, uVo: {value: o.vo || 0}, uWe: {value: o.we || 0}}}), n); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.count = 0; m.frustumCulled = false; m.g_ = a; w.wolken.add(m); return m; }

function bouw(T_, w, sm, LUCHT) {
  T = T_; const s = w.s, b = s.b, q = w.gv = {}, B = BLOK[b], li = new T.Color(ReusModel.DIER[b].l), do_ = new T.Color(ReusModel.DIER[b].b);
  q.blok = maak(w, sm, LUCHT, blokvorm(B.k), D.NH, [B.a, B.b], {vo: B.v}); q.kwal = maak(w, sm, LUCHT, kwalvorm(), D.NH, [li, do_], {zi: 1, we: 1, zij: 2}); q.school = maak(w, sm, LUCHT, visje(), 7, [li, do_], {zi: 1, we: 2, zij: 2});
  q.erts = {}; for (const k of D.E[b]) if (k !== 'diamant') q.erts[k] = maak(w, sm, LUCHT, ertsvorm(k), D.NE, KL[k], {zi: 1});
  // wervels: een smalle, dichte slurf met een wijde losse krans eromheen
  if (b === 'Jupiter') { const g = [], I = [], U = [], nr = 26, nh = 18; for (let l = 0; l < 2; l++) for (let i = 0; i <= nh; i++) for (let j = 0; j <= nr; j++) { const a = j / nr * 2 * PI, h = i / nh * 2 - 1, r = l ? 2.6 + 1.7 * (h * .5 + .5) : Math.exp(h * .95); g.push(cos(a) * r, h, sin(a) * r); U.push(j / nr, h, l); } for (let l = 0; l < 2; l++) for (let i = 0; i < nh; i++) for (let j = 0; j < nr; j++) { const p = l * (nh + 1) * (nr + 1) + i * (nr + 1) + j, c = p + nr + 1; I.push(p, c, p + 1, c, c + 1, p + 1); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(g, 3)); G.setAttribute('aU', new T.Float32BufferAttribute(U, 3)); G.setIndex(I);
    q.wervel = [0, 1].map(() => { const m = new T.Mesh(G, sm({transparent: true, depthWrite: false, side: 2, vertexShader: 'attribute vec3 aU;varying vec3 vU,vP;uniform float uT;void main(){vU=aU;vec3 p=position;p.xz+=vec2(sin(uT*1.3+p.y*3.),cos(uT*1.1+p.y*2.6))*(1.-p.y)*.35;vec4 q=modelMatrix*vec4(p,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: LUCHT + `varying vec3 vU,vP;uniform float uG,uA;void main(){vec3 q=vP-cameraPosition;float d=length(q);vec3 v=q/d;float s=fract(vU.x*3.-vU.y*1.6+uT*(vU.z>.5?.55:1.5)),e=fract(vU.x*5.-vU.y*3.1+uT*2.1);float a,b=smoothstep(0.,.5,s)*smoothstep(1.,.6,s);vec3 c;if(vU.z<.5){a=.62+.36*b;c=mix(vec3(.07,.035,.03),vec3(.62,.36,.22),b*.7+smoothstep(.8,1.,e)*.35);c+=vec3(1.5,.16,.03)*uG*(.25+.6*b);}else{a=smoothstep(.72,1.,s)*.55+smoothstep(.86,1.,e)*.3;c=vec3(.95,.72,.5)+vec3(.9,-.3,-.4)*uG;}
a*=smoothstep(1.,.55,abs(vU.y))*uA*smoothstep(3.,26.,d);float k=d*uFd*.75;c=mix(lucht(v),c,exp(-k*sqrt(k)));gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`}, {u: {uG: {value: 0}, uA: {value: 1}}})); m.visible = false; m.frustumCulled = false; m.renderOrder = 7; w.wolken.add(m); return m; });
    // de kooi van een inslag: zolang je hierbinnen bent, word je geraakt
    q.kooi = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 40, 1, true), sm({transparent: true, depthWrite: false, side: 2, blending: T.AdditiveBlending, vertexShader: 'varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec4 q=modelMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: `varying vec2 vU;varying vec3 vP;uniform float uT,uF,uIn;float h(float x){return fract(sin(x*127.1)*43758.5);}void main(){float n=22.,x=vU.x*n,i=floor(x),t=floor(uT*14.);float y=vU.y*9.,j=floor(y),f=fract(y);float o=mix(h(i*7.+j+t*3.),h(i*7.+j+1.+t*3.),f)*.7+.15;float b=smoothstep(.13,.0,abs(fract(x)-o))*step(1.-.35-.6*uF,h(i+t));float r=smoothstep(.09,0.,abs(vU.y-.5))*(.25+.75*uF)*.8;float a=(b*1.3+r)*smoothstep(0.,.25,vU.y)*smoothstep(1.,.75,vU.y)*uF;vec3 c=mix(vec3(.55,.7,1.3),vec3(1.6,.35,.12),uIn*(.55+.45*sin(uT*26.)));gl_FragColor=vec4(c*a,1.);
#include <colorspace_fragment>
}`}, {u: {uF: {value: 0}, uIn: {value: 0}}})); q.kooi.visible = false; q.kooi.frustumCulled = false; q.kooi.renderOrder = 8; w.wolken.add(q.kooi); }
  // een gordijn van wind (Neptunus) of hagel (Saturnus) met een gat erin. De rand van het gat is goud: daar moet je heen
  if (b === 'Saturn' || b === 'Neptune') { q.muur = new T.Mesh(new T.PlaneGeometry(2 * D.MW, 2 * D.MH), sm({transparent: true, depthWrite: false, side: 2, vertexShader: 'varying vec3 vP;varying vec2 vQ;void main(){vQ=position.xy;vec4 q=modelMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: LUCHT + `varying vec3 vP;varying vec2 vQ;uniform vec3 uGa;uniform float uGv,uA,uHa;float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 q=vP-cameraPosition;float d=length(q);vec3 v=q/d;vec2 g=vQ-uGa.xy;float e=length(g)/uGa.z;vec2 z=normalize(g+.001)*max(0.,1.6-e)*-9.;vec2 p=vQ+z;float s;if(uHa>.5){s=vn(vec2(p.x*.16+p.y*.03,p.y*.012+uT*2.2))*.62+smoothstep(.74,.9,vn(vec2(p.x*.7,p.y*.34+uT*26.)))*.75;}else{s=vn(vec2(p.x*.014-uT*2.6,p.y*.13))*.7+vn(vec2(p.x*.03-uT*4.4,p.y*.42))*.42;}
s=smoothstep(.3,.95,s);float a=(.5+.45*s)*smoothstep(${D.MW}.,${D.MW - 42}.,abs(vQ.x))*smoothstep(${D.MH}.,${D.MH - 34}.,abs(vQ.y))*smoothstep(.93,1.12,e);vec3 c=mix(uHa>.5?vec3(.10,.13,.19):vec3(.03,.06,.2),uHa>.5?vec3(.86,.93,1.):vec3(.55,.74,1.),s*s*.8);c=mix(c,vec3(1.1,.2,.06)*(.5+.8*s),uGv*(.45+.2*sin(uT*17.)));float k=d*uFd*.7;c=mix(lucht(v),c,exp(-k*sqrt(k)));
float rg=smoothstep(.13,.0,abs(e-1.04))+.35*smoothstep(.4,.0,abs(e-1.04));c=mix(c,vec3(1.35,.98,.38),min(1.,rg*(.85+.15*sin(uT*6.))));a=max(a,rg*.95);gl_FragColor=vec4(c,a*uA*smoothstep(2.,26.,d));
#include <colorspace_fragment>
}`}, {u: {uGa: {value: new T.Vector3()}, uGv: {value: 0}, uA: {value: 0}, uHa: {value: b === 'Saturn' ? 1 : 0}}})); q.muur.visible = false; q.muur.frustumCulled = false; q.muur.renderOrder = 7; w.wolken.add(q.muur); }
  if (s.dl.schild) { q.bel = new T.Mesh(new T.IcosahedronGeometry(1, 3).scale(7.8, 3.3, 5.8), new T.ShaderMaterial({transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: {uA: {value: 0}, uT: w.U.uT}, vertexShader: 'varying vec3 vN,vP,vO;void main(){vO=position;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vP=normalize(p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 vN,vP,vO;uniform float uA,uT;void main(){float r=1.-abs(dot(normalize(vN),vP));float g=.6+.4*sin(vO.x*3.+uT*8.)*sin(vO.z*3.-uT*6.);gl_FragColor=vec4(vec3(.35,.7,1.5)*r*r*g*uA,1.);}'})); q.bel.renderOrder = 9; w.ik.add(q.bel); }
  q.o = new T.Object3D; q.licht = 0;
}
const zet = (m, i, o, g, zd, vast, r) => { o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.g_.setXYZW(i, g, zd, vast, r); };
const af = (m, n) => { m.count = n; m.visible = n > 0; if (n) { m.instanceMatrix.needsUpdate = true; m.g_.needsUpdate = true; } };
// gloed van een element voor de bollenlaag van reuswereld.js: [r, g, b]
const GL = {ammoniakijs: [.75, .85, 1.1], methaanijs: [.1, .9, .7], zwavelijs: [.75, .9, .02], helium3: [1.1, .12, .6], kernvonk: [.75, .35, 1.3]};
function beeld(w, dt) {
  const s = w.s, q = w.gv, o = q.o; let nb = 0, nk = 0, nw = 0, mu = null; o.rotation.order = 'XYZ';
  for (const h of s.hin) { if (!h.k) continue; const vast = klem(h.t * 1.1, 0, 1);
    if (h.k === 'wervel') { if (nw < 2) { const m = q.wervel[nw++], g = max(.01, h.g); m.visible = true; m.position.set(h.x, h.y, h.z); m.scale.set(h.r * g, 175, h.r * g); m.material.uniforms.uG.value = h.gv; m.material.uniforms.uA.value = g; } continue; }
    if (h.k === 'muur') { mu = h; continue; } o.position.set(h.x, h.y, h.z);
    if (h.k === 'kwal') { o.rotation.set(sin(s.t * .7 + h.zd * 9) * .25, h.zd * 6, cos(s.t * .6 + h.zd * 7) * .25); o.scale.setScalar(h.r * (.3 + .7 * h.g)); zet(q.kwal, nk++, o, h.gv * .8, h.zd, vast, 0); continue; }
    if (h.k === 'dbrok') o.rotation.set(s.t * .8 + h.zd * 9, s.t * .5 + h.zd * 5, 0); else o.rotation.set(sin(s.t * .4 + h.zd * 9) * .08, h.zd * 6.3 + s.t * (h.k === 'cel' ? .25 : .06), sin(s.t * .33 + h.zd * 4) * .08);
    const r = h.r * max(.02, h.g), kr = h.k === 'kristal' ? .92 : 1; o.scale.set(r * kr, r, r * kr); zet(q.blok, nb++, o, h.gv, h.zd, h.k === 'kristal' ? min(vast, .25 + h.g) : vast, 0); }
  af(q.blok, nb); af(q.kwal, nk); if (q.wervel) for (let i = nw; i < 2; i++) q.wervel[i].visible = false;
  if (q.muur) { q.muur.visible = !!mu; if (mu) { const u = q.muur.material.uniforms; q.muur.position.set(mu.x, mu.y, mu.z); q.muur.rotation.y = Math.atan2(-mu.nx, -mu.nz) + PI; u.uGa.value.set(mu.gx, mu.gy, mu.gr); u.uGv.value += (mu.gv - u.uGv.value) * min(1, dt * 8); u.uA.value = mu.g; } }
  if (q.kooi) { const l = s.laad; q.kooi.visible = !!l; if (l) { const u = q.kooi.material.uniforms, f = 1 - l.t / ReusVlucht.LAAD; q.kooi.position.set(l.x, s.y, l.z); q.kooi.scale.set(l.R, 260, l.R); u.uF.value = .3 + .7 * f; u.uIn.value = hypot(s.x - l.x, s.z - l.z) < l.R ? 1 : 0; } }
  // elementen: draaien en knipogen. Vlak bij je met een magneet komen ze vanzelf
  const n = {}; for (const k in q.erts) n[k] = 0; for (const e of s.erts) { if (!e.aan || !q.erts[e.k]) continue; o.position.set(e.x, e.y + sin(s.t * 2 + e.zd * 9) * 1.1, e.z); o.rotation.set(e.k === 'ammoniakijs' ? .3 : s.t * .9 + e.zd * 6, s.t * 1.5 + e.zd * 6, 0); o.scale.setScalar(min(1, e.t * 2) * (3.5 + .35 * e.i)); zet(q.erts[e.k], n[e.k]++, o, 0, e.zd, 1, 0); } for (const k in q.erts) af(q.erts[k], n[k]);
  // meevliegers: naast je vleugel, en ze trekken naar de kant waar de volgende ader hangt
  const c = s.school; let m = 0; if (c) { const komt = klem(c.t / 1.6, 0, 1), weg = klem((c.d - c.t) / 1.4, 0, 1), f = komt * weg, hx = sin(s.psi), hz = cos(s.psi); let gx = 0, gy = 0; if (c.doel) { const dx = c.x - s.x, dz = c.z - s.z, a = dx * hz - dz * hx, v = dx * hx + dz * hz; if (v > 10) { gx = klem(a / 6, -11, 11); gy = klem((c.y - s.y) / 8, -7, 7); } else c.doel = 0; } q.sx = (q.sx || 0) + (c.k * 11 + gx - (q.sx || 0)) * min(1, dt * 2); q.sy = (q.sy || 0) + (2.5 + gy - (q.sy || 0)) * min(1, dt * 2); for (let i = 0; i < 7; i++) { const rij = (i + 1) >> 1, zij = (i & 1 ? 1 : -1) * rij * 3.4, a = q.sx + zij + sin(s.t * 1.3 + i * 2) * .8, v = 20 - rij * 3.6 + (1 - f) * (weg < 1 ? 90 : -60) + sin(s.t * 1.7 + i) * .8; o.position.set(s.x + hz * a + hx * v, s.y + q.sy + sin(s.t * 1.9 + i * 1.3) * .9 + sin(s.th) * v, s.z - hx * a + hz * v); o.rotation.order = 'YXZ'; o.rotation.set(-s.th * .8 - gy * .03, s.psi + gx * .035, -s.rol * .5); o.scale.setScalar(.95); zet(q.school, m++, o, 0, i / 7, 1, 0); } } af(q.school, m);
  if (q.bel) { q.licht = max(0, q.licht - dt * 1.4); q.bel.material.uniforms.uA.value = .16 * min(1, s.sch) + 2.4 * q.licht; q.bel.visible = s.sch >= 1 || q.licht > .01; }
}
const blokkleur = b => new T.Color(BLOK[b].a);
return {bouw, beeld, KL, GL, blokkleur};
})();
