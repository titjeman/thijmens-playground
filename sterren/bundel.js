// Bundel: voegt vaste onderdelen van een model samen tot één vorm. Kleur, ruwheid en metaalglans gaan mee per punt,
// zodat een heel model van honderd stukjes in één tekenopdracht past. Wat beweegt, geef je op als 'los'.
const Bundel = (() => {
let T = null, M1 = {}, KL = null;
const stil = m => m.onBeforeCompile === T.Material.prototype.onBeforeCompile;
// materiaal met per punt [ruwheid, metaal, stof]. stof > 0: plooien zoals in dik textiel. stof < 0: gekreukelde folie
function mat(T_, side = 0) { T = T_; return M1[side] ??= (() => { const m = new T.MeshStandardMaterial({vertexColors: true, side}); m.onBeforeCompile = s => {
  s.vertexShader = 'attribute vec3 rm;varying vec3 vRm,vOp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRm=rm;vOp=position;');
  s.fragmentShader = `varying vec3 vRm,vOp;float bh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+1.),f.x),f.y),f.z);}
` + s.fragmentShader.replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vRm.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vRm.y;')
    .replace('#include <normal_fragment_maps>', `if(abs(vRm.z)>.01){vec3 q=vRm.z>0.?vOp*vec3(9.,26.,9.):vOp*15.;float af=smoothstep(26.,6.,length(vViewPosition));if(af>0.){float a=bn(q),e=.35;vec3 g=vec3(bn(q+vec3(e,0.,0.)),bn(q+vec3(0.,e,0.)),bn(q+vec3(0.,0.,e)))-a;if(vRm.z<0.)g+=.6*(vec3(bn(q*2.7+vec3(e,0.,0.)),bn(q*2.7+vec3(0.,e,0.)),bn(q*2.7+vec3(0.,0.,e)))-bn(q*2.7));normal=normalize(normal-(normalMatrix*g)*abs(vRm.z)*af*1.5);diffuseColor.rgb*=1.-.22*af*abs(vRm.z)*(1.-a);}}`)
    .replace('void main() {', 'uniform mat3 normalMatrix;\nvoid main() {'); };
  m.customProgramCacheKey = () => 'bundel'; m.vast = 1; return m; })(); }
const licht = T_ => { T = T_; return KL ??= (() => { const m = new T.MeshBasicMaterial({vertexColors: true}); m.vast = 1; return m; })(); };

// ---- vormen opstapelen met een eigen kleur en afwerking
function stapel(T_) { T = T_; const P = [], N = [], C = [], R = [], I = [], m4 = new T.Matrix4, n3 = new T.Matrix3, q = new T.Quaternion, e = new T.Euler, v = new T.Vector3, kl = new T.Color; const u = {
  // k: kleur of (x,y,z,uit) => kleur invullen. af: [ruwheid, metaal, stof]. o: {p, r, s} of een Matrix4
  bij(g, k, af = [.6, 0, 0], o = {}) { if (o.isMatrix4) m4.copy(o); else m4.compose(new T.Vector3(...(o.p || [0, 0, 0])), q.setFromEuler(e.set(...(o.r || [0, 0, 0]))), new T.Vector3(...(typeof o.s === 'number' ? [o.s, o.s, o.s] : o.s || [1, 1, 1]))); n3.getNormalMatrix(m4); if (!g.attributes.normal) g.computeVertexNormals(); const a = g.attributes.position, b = g.attributes.normal, c = g.attributes.color, z = P.length / 3, om = m4.determinant() < 0; if (typeof k !== 'function') kl.set(k);
    for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m4); P.push(v.x, v.y, v.z); if (typeof k === 'function') k(v.x, v.y, v.z, kl); const f = c ? [c.getX(i), c.getY(i), c.getZ(i)] : [1, 1, 1]; C.push(kl.r * f[0], kl.g * f[1], kl.b * f[2]); v.fromBufferAttribute(b, i).applyMatrix3(n3).normalize(); N.push(v.x, v.y, v.z); R.push(af[0], af[1], af[2] || 0); }
    const n = g.index ? g.index.count : a.count, ix = i => z + (g.index ? g.index.getX(i) : i); for (let i = 0; i < n; i += 3) om ? I.push(ix(i), ix(i + 2), ix(i + 1)) : I.push(ix(i), ix(i + 1), ix(i + 2)); return u; },
  get n() { return I.length / 3; },
  vorm() { const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('rm', new T.Float32BufferAttribute(R, 3)); g.setIndex(I); return g; },
  klaar(side = 0) { const m = new T.Mesh(u.vorm(), mat(T, side)); m.castShadow = m.receiveShadow = true; return m; },
  lamp() { const m = new T.Mesh(u.vorm(), licht(T)); return m; }}; return u; }

// ---- een bestaand model samenvoegen
// los: onderdelen (Group of Mesh) die bewegen of van kleur veranderen. Zij blijven zelf bestaan; wat eronder hangt, wordt per onderdeel gebundeld
function pas(T_, root, los = []) { T = T_; const L = new Set(los), bak = new Map; root.updateMatrixWorld(true);
  const loop = (o, anker) => { const eigen = L.has(o) || o === root, a = eigen ? o : anker; for (const k of [...o.children]) loop(k, a); if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || eigen || !o.visible || Array.isArray(o.material) || !o.geometry.attributes.normal || o.onBeforeRender !== T.Object3D.prototype.onBeforeRender) return; if (o.children.some(k => L.has(k) || k.isLight)) return;
    const m = o.material, vl = m.isMeshStandardMaterial && !m.transparent && !m.map && !m.bumpMap && !m.emissive.getHex() && stil(m) && m.envMapIntensity === 1, li = m.isMeshBasicMaterial && !m.transparent && !m.map && m.fog !== false && stil(m); if (m.isShaderMaterial) return;
    const key = a.uuid + '|' + (vl ? 'v' + m.side : li ? 'l' + m.side : m.uuid + (o.geometry.attributes.uv ? 'u' : '') + (o.geometry.attributes.color ? 'c' : '')) + '|' + o.castShadow + '|' + o.receiveShadow + '|' + o.renderOrder; if (!bak.has(key)) bak.set(key, {a, vl, li, m, l: [], cs: o.castShadow, rs: o.receiveShadow, ro: o.renderOrder}); bak.get(key).l.push(o); };
  loop(root, root); const m4 = new T.Matrix4, inv = new T.Matrix4;
  for (const d of bak.values()) { if (d.l.length < 2 && !d.vl) continue; if (d.l.length < 2) continue; inv.copy(d.a.matrixWorld).invert(); let q; if (d.vl || d.li) { const s = stapel(T); for (const o of d.l) { const m = o.material, g = m.flatShading ? plat(o.geometry) : o.geometry; const vc = m.vertexColors ? g : kaal(g); s.bij(vc, m.color, [m.roughness ?? 1, m.metalness ?? 0, 0], m4.multiplyMatrices(inv, o.matrixWorld).clone()); } q = d.vl ? s.klaar(d.m.side) : s.lamp(); if (d.li && d.m.side) { q.material = d.m.clone(); q.material.vertexColors = true; q.material.color.set(0xffffff); } }
    else { const g = voeg(d.l.map(o => [o.geometry, m4.multiplyMatrices(inv, o.matrixWorld).clone()])); q = new T.Mesh(g, d.m); }
    q.castShadow = d.cs; q.receiveShadow = d.rs; q.renderOrder = d.ro; for (const o of d.l) { for (const k of [...o.children]) d.a.attach?.(k); o.parent.remove(o); } d.a.add(q); }
  // lege tussengroepen opruimen
  const leeg = o => { for (const k of [...o.children]) leeg(k); if (o !== root && !L.has(o) && o.isGroup && !o.children.length) o.parent.remove(o); }; leeg(root); return root; }
const kaal = g => { if (!g.attributes.color) return g; const q = new T.BufferGeometry; q.setAttribute('position', g.attributes.position); q.setAttribute('normal', g.attributes.normal); if (g.index) q.setIndex(g.index); return q; };
const plat = g => { const q = g.index ? g.toNonIndexed() : g.clone(); q.computeVertexNormals(); return q; };
function voeg(l) { const nm = Object.keys(l[0][0].attributes), D = {}, I = [], v = new T.Vector3, n3 = new T.Matrix3; for (const k of nm) D[k] = []; let z = 0; for (const [g, m] of l) { n3.getNormalMatrix(m); for (const k of nm) { const a = g.attributes[k]; if (k === 'position' || k === 'normal') for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); if (k === 'position') v.applyMatrix4(m); else v.applyMatrix3(n3).normalize(); D[k].push(v.x, v.y, v.z); } else if (a) for (let i = 0; i < a.array.length; i++) D[k].push(a.array[i]); } const c = g.attributes.position.count, n = g.index ? g.index.count : c, ix = i => z + (g.index ? g.index.getX(i) : i), om = m.determinant() < 0; for (let i = 0; i < n; i += 3) om ? I.push(ix(i), ix(i + 2), ix(i + 1)) : I.push(ix(i), ix(i + 1), ix(i + 2)); z += c; } const g = new T.BufferGeometry; for (const k of nm) g.setAttribute(k, new T.Float32BufferAttribute(D[k], l[0][0].attributes[k].itemSize)); g.setIndex(I); return g; }

// ---- rond lichaam uit doorsneden: [hoogte, breed, diep, z-verschuiving, hoekigheid]. Dicht aan beide kanten
function loft(T_, L, seg = 16, dicht = true) { T = T_; if (L[0][0] > L[L.length - 1][0]) L = [...L].reverse(); const p = [], ix = [], n = L.length, S = Math.sign, A = Math.abs; for (const [y, a, b, z = 0, k = 2.4] of L) for (let i = 0; i < seg; i++) { const h = (i + .5) / seg * 2 * Math.PI, c = Math.cos(h), s = Math.sin(h); p.push(S(c) * A(c) ** (2 / k) * a, y, S(s) * A(s) ** (2 / k) * b + z); } for (let j = 0; j < n - 1; j++) for (let i = 0; i < seg; i++) { const a = j * seg + i, b = j * seg + (i + 1) % seg; ix.push(a, a + seg, b, b, a + seg, b + seg); } if (dicht) for (const [j, om] of [[0, 1], [n - 1, 0]]) { const c = p.length / 3; p.push(0, L[j][0], L[j][3] || 0); const w = c + 1; for (let i = 0; i < seg; i++) p.push(p[(j * seg + i) * 3], p[(j * seg + i) * 3 + 1], p[(j * seg + i) * 3 + 2]); for (let i = 0; i < seg; i++) om ? ix.push(c, w + i, w + (i + 1) % seg) : ix.push(c, w + (i + 1) % seg, w + i); } const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; }
// buis langs punten, dunner of dikker naar het eind
function buis(T_, pt, r0, r1 = r0, n = 8, seg = 6) { T = T_; const c = new T.CatmullRomCurve3(pt.map(q => new T.Vector3(...q))), g = new T.TubeGeometry(c, n, 1, seg), p = g.attributes.position, m = new T.Vector3; for (let j = 0; j <= n; j++) { c.getPointAt(j / n, m); const r = r0 + (r1 - r0) * j / n; for (let i = 0; i <= seg; i++) { const q = j * (seg + 1) + i; p.setXYZ(q, m.x + (p.getX(q) - m.x) * r, m.y + (p.getY(q) - m.y) * r, m.z + (p.getZ(q) - m.z) * r); } } return g; }
return {mat, licht, stapel, pas, loft, buis, voeg};
})();
