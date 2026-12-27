// Al het water van de jungle: de rivier in de kloof, de ketel met de waterval en de poel. Eén vlak voor al het liggende water, één voor al het vallende.
// Het vlak is geknipt uit de driehoeken van de grond zelf. Zo klopt de oever overal precies, zijn er geen gaten of naden, en weet elk hoekpunt hoe diep het daar is.
// Niets wordt gespiegeld of twee keer getekend: lucht en bos in het water zijn twee kleuren met gaten ertussen. Licht en mist komen uit het toneel (rijkwakker.js zet ze), dus avond en nacht gaan vanzelf mee.
const BosWater = (() => {
const {sin, cos, PI, min, max, hypot, abs, exp, floor, round, random, sqrt} = Math, klem = (x, a = 0, b = 1) => max(a, min(b, x)), zacht = u => { u = klem(u); return u * u * (3 - 2 * u); };
// STIL: hoeveel lager het water staat zolang de bron dicht zit. TRAP: waar de rivier versnelt (deel van de lengte)
const STIL = .46, TRAP = [.2, .47, .76], POEL = -.55; let T = null, tex = null;
const trap = u => .2 * u + .8 * TRAP.reduce((a, t) => a + zacht((u - t) / .045 + .5), 0) / 3, wild = u => max(...TRAP.map(t => 1 - klem(abs(u - t - .012) / .042)));
// ---------------- één klein plaatje dat zich herhaalt: rood en groen = helling van golfjes, blauw = vlekken, alfa = schuim met cellen
function plaatje() { if (tex) return tex; const N = 128, h = (x, y, k) => { const q = sin((x % k + k) % k * 127.1 + (y % k + k) % k * 311.7 + k * 7.3) * 43758.5453; return q - floor(q); }, v = (x, y, k) => { const X = x * k, Y = y * k, i = floor(X), j = floor(Y), f = zacht(X - i), g = zacht(Y - j), m = (a, b, u) => a + (b - a) * u; return m(m(h(i, j, k), h(i + 1, j, k), f), m(h(i, j + 1, k), h(i + 1, j + 1, k), f), g); };
  const G = (x, y) => .5 * v(x, y, 6) + .3 * v(x, y, 13) + .2 * v(x, y, 27), D = new Uint8Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / N, y = j / N, e = 1 / N, o = (j * N + i) * 4, a = G(x, y); let c1 = 9, c2 = 9; const K = 12; for (let q = -1; q < 2; q++) for (let r = -1; r < 2; r++) { const X = floor(x * K) + q, Y = floor(y * K) + r, d = hypot(X + .02 + .96 * h(X, Y, K) - x * K, Y + .02 + .96 * h(Y + 3, X, K) - y * K); if (d < c1) { c2 = c1; c1 = d; } else c2 = min(c2, d); }
    D[o] = 255 * klem(.5 + (G(x + e, y) - a) * 5); D[o + 1] = 255 * klem(.5 + (G(x, y + e) - a) * 5); D[o + 2] = 255 * klem((.55 * v(x, y, 5) + .3 * v(x, y, 11) + .15 * v(x, y, 23) - .5) * 1.7 + .5); D[o + 3] = 255 * klem(.34 * (1 - klem((c2 - c1) * 1.7)) + .5 * v(x, y, 29) * .7 + .55 * v(x, y, 12) * .7 - .06); }
  tex = new T.DataTexture(D, N, N); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.magFilter = T.LinearFilter; tex.minFilter = T.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.anisotropy = 2; tex.needsUpdate = true; return tex; }
// ---------------- wat beide tekeningen delen
const KOP = `precision highp float;uniform sampler2D tx;uniform vec2 fa;uniform float t,peil,mist,regen;uniform vec3 mk,licht,lucht,bos,zon,zd;uniform vec4 ik;uniform vec3 val;`;
const SLOT = `
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(gl_FragColor.rgb,mk,1.-exp(-mist*mist*af*af));`;
const VLAK_V = `attribute vec2 vloed;attribute vec4 d4;varying highp vec3 P;varying highp vec2 F;varying vec4 D;varying float af;uniform float peil;
 void main(){vec3 q=position;q.y-=${STIL.toFixed(2)}*(1.-peil)*d4.z;D=d4;D.x-=${STIL.toFixed(2)}*(1.-peil)*d4.z;F=vloed*(.35+.65*peil);P=q;vec4 m=viewMatrix*vec4(q,1.);af=-m.z;gl_Position=projectionMatrix*m;}`;
// d4: diepte, wildheid, doet het mee met het peil, ring om een steen (1 bij de steen, 0 aan de buitenkant; -1 = gewoon water)
const VLAK_F = `varying highp vec3 P;varying highp vec2 F;varying vec4 D;varying float af;
 void main(){float d=D.x;if(d<=0.)discard;highp vec2 p=P.xz;float ring=D.w;
 // stroming: twee lagen die om de beurt meedrijven en onzichtbaar terugspringen
 vec2 pa=p-F*(fa.x-.5)*2.4,pb=p-F*(fa.y-.5)*2.4;float w=abs(fa.x*2.-1.);
 vec4 A=mix(texture2D(tx,pa*.085),texture2D(tx,pb*.085+.43),w),B=mix(texture2D(tx,pa*.27+.2),texture2D(tx,pb*.27+.71),w);
 float snel=length(F),wild=D.y*(.35+.65*peil);
 if(ring>=0.){float s=smoothstep(.0,.55,ring)*smoothstep(.75,.2,B.a*.7+.5*A.b-ring*.62);float a=s*(.12+.5*clamp(snel,0.,1.))*smoothstep(0.,.05,d);gl_FragColor=vec4(licht*vec3(.92,.97,.95),a);${SLOT}return;}
 vec3 e=cameraPosition-P;float af2=length(e);e/=af2;
 vec2 n=(A.xy-.5)*(.5+.5*snel)+(B.xy-.5)*(.28+.5*snel+1.1*wild);
 // de val: kringen die weglopen van waar hij inslaat
 vec2 vq=p-val.xy;float vr=length(vq);vq/=vr+.01;float vk=val.z*exp(-vr*.16);n+=vq*sin(vr*2.3-t*5.2+A.b*3.)*vk*.34;
 // jij in het water
 vec2 iq=p-ik.xy;float ir=length(iq);iq/=ir+.01;float ig=ik.z*exp(-ir*.5);n+=iq*sin(ir*4.4-t*8.)*ig*.9;
 // regen
 if(regen>.01){vec2 c=floor(p*1.3),g=fract(p*1.3)-.5;vec4 h=texture2D(tx,c*.137+.31);float a=fract(t*.9+h.b*7.+h.r*3.),r=length(g+(h.rg-.5)*.4);n+=normalize(g+.001)*smoothstep(.09,0.,abs(r-a*.45))*(1.-a)*regen*.9;}
 n*=1./(1.+af2*.028);vec3 N=normalize(vec3(-n.x,1.,-n.y));float ev=max(dot(e,N),0.);
 // diep en ondiep: schuin kijk je door meer water heen
 float dk=1.-exp(-d*1.25/max(e.y,.32)),bodem=exp(-d*2.6);vec3 lijf=mix(vec3(.11,.115,.05),vec3(.008,.034,.021),smoothstep(.1,.92,dk))*licht*1.35;lijf+=vec3(.022,.05,.026)*licht*max(0.,n.x+n.y)*1.6;
 // het net van licht op de bodem van ondiep water
 float vlek=smoothstep(.5,.78,texture2D(tx,p*.021+.1).b);lijf+=zon*vlek*smoothstep(.1,.0,abs(A.b-B.b))*bodem*.16;
 // bos en lucht: donkere kronen met lichte gaten, uitgerekt zoals een spiegeling dat doet
 vec3 r=reflect(-e,N);r.y=abs(r.y)+.04;vec2 rq=r.xz/(r.y+.42);float gat=texture2D(tx,rq*.19+p*.004+.6).b,kr=texture2D(tx,rq*vec2(.52,.52)+.15).b;float open=smoothstep(.42,.72,gat*.72+kr*.3)*smoothstep(.02,.5,r.y);
 vec3 sp=mix(bos,lucht,open*.85);sp=mix(sp,lucht*.8+bos*.2,.7*pow(1.-min(1.,r.y),5.));
 // stammen aan de overkant: donkere banen naar je toe
 vec2 az=normalize(r.xz);float stam=texture2D(tx,az*1.15+p*.0045).b*.75+texture2D(tx,az*2.9+.3).b*.35;sp=mix(sp,bos,.72*smoothstep(.5,.66,stam)*smoothstep(.85,.12,r.y));float fr=.035+.8*pow(1.-ev,3.6);
 float ster=pow(max(dot(r,zd),0.),70.);sp+=zon*ster*(.25+2.2*vlek)*2.;
 vec3 k=mix(lijf,sp,fr);float al=1.-(1.-dk*.97)*(1.-fr);
 // schuim: een rafelige rand langs de oever, strepen in de versnellingen, een krans om de val
 float cel=B.a*.62+A.a*.38,rand=smoothstep(.26,.0,d+(A.b-.5)*.2)*(.1+.4*D.z+.35*snel),kolk=val.z*(smoothstep(5.2,.6,vr+2.2*(A.b-.5))+.42*exp(-pow((vr-5.6-1.2*A.r)*.75,2.)));
 float sc=max(max(rand,wild*(.16+.74*smoothstep(.34,.7,A.b*.6+B.b*.4))),max(kolk*1.12,ig*.5));float s=smoothstep(.0,.26,sc-(1.-cel)*.78+.06)*min(1.,sc*1.7);
 k=mix(k,licht*vec3(.84,.93,.9)*(.72+.4*B.b),s*.9);al=max(al,s*.92)*smoothstep(0.,.045,d);
 gl_FragColor=vec4(k,al);${SLOT}}`;
// ---------------- vallend water. v4: x in meters, hoe ver gevallen (0 tot 1), dikte, soort (0 plaat, 1 draad, 2 nevel)
const VAL_V = `attribute vec4 v4;attribute vec2 hoek;varying vec4 V;varying highp vec3 P;varying vec2 H;varying float af;uniform float t;
 void main(){V=v4;H=hoek;vec3 q=position;if(v4.w>1.5){float a=fract(t*.07+v4.x);H=hoek;V.y=a;vec3 re=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);float m=v4.z*(.55+a);q+=re*hoek.x*m+vec3(0.,hoek.y*m*.8+a*3.2,0.);}P=q;vec4 m=viewMatrix*vec4(q,1.);af=-m.z;gl_Position=projectionMatrix*m;}`;
const VAL_F = `varying vec4 V;varying highp vec3 P;varying vec2 H;varying float af;uniform float stort;
 void main(){if(V.w>1.5){float r=length(H);float n=texture2D(tx,H*.16+vec2(V.x*3.,-t*.02)).b;float a=smoothstep(1.,.1,r)*smoothstep(.28,.72,n+.18*(1.-r))*sin(V.y*3.14)*.3*val.z;if(a<.004)discard;gl_FragColor=vec4(licht*vec3(.8,.88,.84)+zon*.05,a);${SLOT}return;}
 float u=V.y;if(u>stort)discard;float val_=sqrt(u+.02);float y=val_*2.4,x=V.x;
 // hoe verder het valt, hoe langer de slierten; drie lagen met eigen snelheid
 float dik=texture2D(tx,vec2(x*.045+.13,y*.05-t*.045)).b;vec4 a=texture2D(tx,vec2(x*.17,y*.22-t*.52)),b=texture2D(tx,vec2(x*.41+.3,y*.31-t*.83)),c=texture2D(tx,vec2(x*.9+.7,y*.5-t*1.27));
 float sl=a.b*.5+b.b*.32+c.b*.24;float rand=smoothstep(0.,.2,H.x+(b.b-.5)*.22)*smoothstep(1.,.8,H.x+(a.b-.5)*.22);
 float vol=smoothstep(.36,.66,dik+V.z*.3);float dek=smoothstep(.62-.34*vol,.86-.26*vol,sl+.12*u)*(.5+.5*vol);dek=max(dek,vol*.42*V.z);
 float wit=smoothstep(.42,.72,sl+.2*u+.16*smoothstep(.12,.0,u)-.1);
 vec3 k=mix(vec3(.1,.2,.18),vec3(.8,.9,.88),wit)*licht+lucht*.12*(1.-wit)+zon*wit*.1*smoothstep(.45,.8,a.b);
 float voet=smoothstep(.86,1.,u);k=mix(k,licht*vec3(.88,.95,.93),voet*.6);float al=dek*rand*(1.-.55*voet)*smoothstep(0.,.03,u+.02)*(V.w>.5?.3+.55*V.z+.35*smoothstep(.45,.7,b.b):.96)*smoothstep(stort+.001,stort-.06,u);
 gl_FragColor=vec4(k,al);${SLOT}}`;

// ================================================================ neerzetten
// o: {T, J, JG, JR, bed, hs, punten, brok, meng, WEER, VAR}
function maak(s, b, R, M, Y, o) {
  T = o.T; const {J, JG, JR, bed, hs, brok, meng} = o, [kx, kz] = J.KT, [px, pz] = J.PO, [vx, vz] = J.VAL, va = Math.atan2(kx - vx, kz - vz), GL = J.GL, inslag = [vx + sin(va) * 2.4, vz + cos(va) * 2.4];
  // het peil op een plek: de ketel is vlak, de rivier zakt in trapjes naar beneden
  const plas = (x, z) => hypot(x - px, z - pz) < 13.5, peil = (x, z) => plas(x, z) ? POEL : -9.05 - 1.6 * trap(JG(x, z)[1]);
  // richting: langs de kloof, met de bochten rond gemaakt; in de ketel van de val af
  const richt = (x, z) => { let X = 0, Z = 0; for (let i = 1; i < GL.length; i++) { const [ax, az] = GL[i - 1], dx = GL[i][0] - ax, dz = GL[i][1] - az, L = hypot(dx, dz), t = klem(((x - ax) * dx + (z - az) * dz) / L / L), d = hypot(x - ax - dx * t, z - az - dz * t), w = 1 / (4 + d * d) ** 2 / L; X += dx * w; Z += dz * w; } const L = hypot(X, Z) || 1; return [X / L, Z / L]; };
  const stroom = (x, z, d) => { if (plas(x, z)) return [.07 * sin(z * .3), .07 * cos(x * .3)]; const [g, u] = JG(x, z), dk = hypot(x - kx, z - kz), k = 1 - zacht((dk - 9) / 8), [rx, rz] = richt(x, z), v = (.55 + 1.15 * wild(u)) * (.35 + .65 * klem(1.15 - g / 7)) * klem(.3 + d); const a = x - inslag[0], c = z - inslag[1], q = hypot(a, c) || 1, kv = .75 * exp(-q * .09) + .1; return [rx * v * (1 - k) + (a / q * .75 + rx * .35) * kv * k, rz * v * (1 - k) + (c / q * .75 + rz * .35) * kv * k]; };
  const P = [], F = [], D = [], I = [], zet = (x, y, z, d, w, mee, ring) => { const [a, c] = stroom(x, z, max(0, d)); P.push(x, y, z); F.push(a, c); D.push(d, w, mee, ring); return P.length / 3 - 1; };
  // ---- het vlak: elke driehoek van de grond die (deels) onder water ligt
  const G = M.grond.geometry.attributes.position, n = 221, nr = new Map, diep = new Float32Array(n * n).fill(-9); for (let i = 0; i < n * n; i++) { const x = G.getX(i), z = G.getZ(i), dk = hypot(x - kx, z - kz); if (hypot(x, z) > 141 || !plas(x, z) && dk > 24 && JG(x, z)[0] > 13) continue; diep[i] = peil(x, z) - G.getY(i); }
  // diep water heeft minder punten nodig: vier vakjes worden er een. Het punt halverwege een rand komt precies op de lijn van zijn buren, dus er ontstaat geen kier
  const lijnop = new Map, groot = new Uint8Array(n * n), midden = (m, a, c, as) => lijnop.set(m, [a, c, (G['get' + as](m) - G['get' + as](a)) / (G['get' + as](c) - G['get' + as](a))]);
  for (let j = 0; j < n - 2; j += 2) for (let i = 0; i < n - 2; i += 2) { const e = j * n + i, q = [0, 1, 2, n, n + 1, n + 2, 2 * n, 2 * n + 1, 2 * n + 2].map(k => diep[e + k]); if (min(...q) < .4 || G.getX(e + 2) - G.getX(e) > 3.4 || G.getZ(e + 2 * n) - G.getZ(e) > 3.4) continue; groot[e] = 1; midden(e + 1, e, e + 2, 'X'); midden(e + 2 * n + 1, e + 2 * n, e + 2 * n + 2, 'X'); midden(e + n, e, e + 2 * n, 'Z'); midden(e + n + 2, e + 2, e + 2 * n + 2, 'Z'); }
  const punt = i => { let q = nr.get(i); if (q == null && lijnop.has(i)) { const [a, c, u] = lijnop.get(i), A = punt(a), C = punt(c), L = (l, k, o) => l[A * k + o] * (1 - u) + l[C * k + o] * u; q = P.length / 3; P.push(G.getX(i), L(P, 3, 1), G.getZ(i)); F.push(L(F, 2, 0), L(F, 2, 1)); D.push(L(D, 4, 0), L(D, 4, 1), D[A * 4 + 2], -1); nr.set(i, q); } if (q == null) { const x = G.getX(i), z = G.getZ(i), p = plas(x, z); nr.set(i, q = zet(x, G.getY(i) + diep[i], z, diep[i], p || hypot(x - kx, z - kz) < 15 ? 0 : wild(JG(x, z)[1]) * klem(1.3 - JG(x, z)[0] / 7), p ? 0 : 1, -1)); } return q; }, drie = (a, c, e) => { const A = diep[a], C = diep[c], E = diep[e]; if (max(A, C, E) <= 0 || min(A, C, E) < -8.9) return; I.push(punt(a), punt(c), punt(e)); };
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const e = j * n + i, f = e + n, h_ = (j - j % 2) * n + i - i % 2; if (groot[h_]) { if (h_ === e) { drie(e, e + 2 * n, e + 2); drie(e + 2, e + 2 * n, e + 2 * n + 2); } continue; } drie(e, f, e + 1); drie(e + 1, f, f + 1); }
  M.wtel = {vlak: I.length / 3};
  // ---- stenen in de ketel, langs de rivier en in de versnellingen. Om elke steen die boven water komt ligt een kraag van schuim
  const c = new T.CatmullRomCurve3(GL.map(q => new T.Vector3(q[0], 0, q[1]))), v = new T.Vector3, t = new T.Vector3, ro = [], ringen = []; for (let i = 0; i < 290; i++) { let x, z, e = .4 + 1.7 * hs(i, 3) ** 2.2; if (i < 90) { const w = i * 2.4, r = 11 + 5 * hs(i); x = kx + sin(w) * r; z = kz + cos(w) * r; if (JR(x, z)[0] < 2.6) continue; } else { const w = i >= 260, u = w ? TRAP[i % 3] + .05 * (hs(i, 1) - .5) : hs(i, 1); c.getPointAt(klem(u), v); c.getTangentAt(klem(u), t); const k = w ? (i % 2 ? 1 : -1) * (2.3 + 3.4 * hs(i, 2)) : (hs(i, 2) - .5) * 13; if (w) e = .55 + .75 * hs(i, 3); x = v.x - t.z * k; z = v.z + t.x * k; }
    const y = Y(x, z), wp = peil(x, z); if (y > wp + .55) continue; /* geen stenen die tegen de wand plakken */ if (hypot(x - inslag[0], z - inslag[1]) < 2.4) continue; ro.push({x, z, y: y + e * .1, s: e, ry: i, rx: i * .3, kl: meng(0x5a6054, 0x98a088, hs(i, 4))}); if (e > .9) s.blok.push([x, z, e * .8, 1, y + e * .7]); const h = (wp - y - e * .1) / (e * .78); if (e > .5 && wp - y > .12 && h < .93) ringen.push([x, z, e * sqrt(1 - max(0, h) ** 2), wp, e]); }
  { const rm = new T.MeshStandardMaterial({color: 0xffffff, vertexColors: true, roughness: .46, envMapIntensity: .8}); for (const d of [1, 2]) R.strooi(brok(1, 5, {det: d, diep: .8, ruw: .3, kl: (x, y) => y > .15 ? 0x8aa060 : 0xb0b0a4}), rm, ro.filter(q => (q.s > 1.15) === (d === 2)), {vak: 34, ver: d === 1 ? 46 : 66}); }
  ringen.sort((a, c) => c[4] - a[4]); for (const [x, z, r, wp] of ringen.slice(0, klem(floor((5540 - M.wtel.vlak) / 20), 12, 44))) { const N = 10, [fx, fz] = stroom(x, z, 1), fl = hypot(fx, fz) || 1, b0 = P.length / 3; for (let i = 0; i < N; i++) { const w = i / N * 2 * PI, a = sin(w), q = cos(w), mee = max(0, (a * fx + q * fz) / fl), r1 = r + .38 + .16 * hs(i, floor(x * 9)) + mee * min(1.5, fl * 1.9); for (const [e, k] of [[r * .72, 1], [r1, 0]]) { const X = x + a * e, Z = z + q * e; zet(X, wp + .012, Z, wp - Y(X, Z), 0, 1, k); } const j = b0 + i * 2, l = b0 + (i + 1) % N * 2; I.push(j, j + 1, l, l, j + 1, l + 1); } }
  M.wtel.ring = I.length / 3 - M.wtel.vlak;
  const U = {tx: {value: plaatje()}, fa: {value: new T.Vector2}, t: {value: 0}, peil: {value: 1}, mist: {value: .02}, regen: {value: 0}, mk: {value: new T.Color}, licht: {value: new T.Color}, lucht: {value: new T.Color}, bos: {value: new T.Color}, zon: {value: new T.Color}, zd: {value: new T.Vector3(0, 1, 0)}, ik: {value: new T.Vector4}, val: {value: new T.Vector3(inslag[0], inslag[1], 1)}, stort: {value: 1}};
  const mat = (vs, fs, side) => new T.ShaderMaterial({uniforms: U, transparent: true, depthWrite: false, side, vertexShader: 'precision highp float;\n' + vs, fragmentShader: KOP + fs}), tot = (P, I, extra, m, orde) => { const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); for (const [k, a, z] of extra) g.setAttribute(k, new T.Float32BufferAttribute(a, z)); g.setIndex(I); const q = new T.Mesh(g, m); q.frustumCulled = false; q.renderOrder = orde; q.matrixAutoUpdate = false; s.S.add(q); return q; };
  M.watervlak = tot(P, I, [['vloed', F, 2], ['d4', D, 4]], mat(VLAK_V, VLAK_F, 0), 1);
  // ---- de val: een brede plaat over de rand, een losse sluier ervoor, dunne draden ernaast, en nevel aan de voet
  { const P = [], A = [], H = [], I = [], sa = sin(va), ca = cos(va), top = 6.2, voet = -9.05, plaat = (d0, br, z0, uit, dik, soort, nx, ny, y0 = top) => { const b0 = P.length / 3, rij = []; // per rij: ver genoeg van de rots af, en nooit terug naar binnen
      for (let j = 0; j <= ny; j++) { const u = (j / ny) ** 1.25, y = y0 + (voet - y0) * u; let m = 0; for (const e of soort ? [-.5, 0, .5] : [0]) { let q = 0; const x = d0 + e * br, z = z0 + uit * sqrt(u); while (j && q < 3 && Y(vx + ca * x + sa * (z + q - .3), vz - sa * x + ca * (z + q - .3)) > y) q += .15; m = max(m, q); } rij.push(m); } for (let k = 0; k < 2; k++) for (let j = 1; j < ny; j++) rij[j] = max(rij[j], (rij[j - 1] + rij[j + 1]) / 2);
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = (j / ny) ** 1.25, e = i / nx, br_ = br * (1 + .16 * u), x = d0 + (e - .5) * br_, golf = .22 * sin(x * 2.3 + d0) + .12 * sin(x * 5.1), z = j ? z0 + uit * sqrt(u) + golf * (.4 + .6 * u) : z0 - 1.5, y = j ? y0 + (voet - y0) * u - .06 * abs(e - .5) : y0 + .28; P.push(vx + ca * x + sa * (z + rij[j]), y, vz - sa * x + ca * (z + rij[j])); A.push(x + d0 * 3.7, u, dik * (1 - .5 * abs(e * 2 - 1)), soort); H.push(e, u); if (j < ny && i < nx) { const a = b0 + j * (nx + 1) + i; I.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); } } };
    plaat(0, 6.6, -1, 2.9, 1, 0, 9, 9); plaat(.5, 4.4, -.75, 3.5, .35, 1, 6, 8); plaat(-5.2, 1.5, -.9, 2.6, .5, 1, 3, 8, top - .25); plaat(-7.1, .55, -.6, 1.9, .1, 1, 2, 7, top - .6); plaat(5.3, 2.1, -.9, 2.7, .7, 1, 3, 8, top - .15); plaat(7.6, .6, -.6, 2, .1, 1, 2, 7, top - .5);
    for (let i = 0; i < 9; i++) { const d = (i - 4) * 1.25, z = 1.6 + 1.5 * hs(i, 7), b0 = P.length / 3; for (const [hx, hy] of [[-1, -.6], [1, -.6], [1, 1], [-1, 1]]) { P.push(vx + ca * d + sa * z, voet + .5, vz - sa * d + ca * z); A.push(hs(i, 8), 0, 1.7 + 1.6 * hs(i, 9), 2); H.push(hx, hy); } I.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3); }
    M.wtel.val = I.length / 3; M.waterval = tot(P, I, [['v4', A, 4], ['hoek', H, 2]], mat(VAL_V, VAL_F, 2), 2); }
  M.nev = o.punten(s, 46, 8, 0xe0ece0, .1); M.nevP = [vx + sin(va) * 4, -9, vz + cos(va) * 4];
  // rijkwakker.js zet het peil met deze drie: hoogte van de ketel en de rivier, en hoe ver de val al gevallen is
  M.pl = new T.Object3D; M.riv = new T.Object3D; M.vallen = [new T.Object3D]; M.w = [{tik: n => tik(s, b, M, U, n, o)}]; M.wU = U; }

// ================================================================ elke tel: licht, stroming, en jij
const _k = {}; function tik(s, b, M, U, n, o) {
  const dt = klem((n - (M.wn ?? n)) / 1000, 0, .1), S = s.S; M.wn = n; U.t.value = n / 1000 % 628.3185; const f = n / 2400 % 1; U.fa.value.set(f, (f + .5) % 1);
  const v = klem(1 + M.riv.position.y / 1.05), q = M.vallen[0]; U.peil.value = v; U.stort.value = q.visible ? q.scale.y * 1.07 : 0; U.val.value.z = q.visible ? zacht((q.scale.y - .85) / .15) * (.4 + .6 * v) : 0; M.waterval.visible = q.visible;
  // het licht van dit moment
  if (!M.wh) S.traverse(e => { if (e.isHemisphereLight) M.wh = e; }); const h = M.wh, z = M.zon, F = S.fog; const a = _k.a ??= new T.Color, c = _k.c ??= new T.Color; a.copy(h.color).multiplyScalar(h.intensity * .5); c.setRGB(0, 0, 0); if (z) c.copy(z.color).multiplyScalar(z.intensity * .5);
  U.licht.value.copy(a).multiplyScalar(.72).add(_k.d ??= new T.Color).lerp(c, .25); U.zon.value.copy(c); if (z) U.zd.value.copy(z.position).sub(z.target.position).normalize();
  if (F) { F.color.getRGB(U.mk.value, 'srgb'); U.mist.value = F.density; U.lucht.value.copy(F.color).multiplyScalar(1.55).lerp(a, .2); U.bos.value.copy(F.color).multiplyScalar(.2); U.bos.value.g *= 1.18; }
  U.regen.value = M.rg ? M.rg.vast ? 1 : M.rg.u || 0 : 0;
  // kringen om je benen: alleen als je in het water staat, sterker als je loopt
  const y = s.H0(s.x, s.z), J = o.J, po = hypot(s.x - J.PO[0], s.z - J.PO[1]) < 13.5, wp = po ? POEL : -9.05 - 1.6 * trap(o.JG(s.x, s.z)[1]) - STIL * (1 - v), nat = (po || o.JG(s.x, s.z)[0] < 13 || hypot(s.x - J.KT[0], s.z - J.KT[1]) < 24) && wp - y > .06 && s.y < wp + .15 && s.y > wp - 3, w = nat ? klem(.3 + .2 * hypot(s.wx || 0, s.wz || 0)) : 0; M.ws = (M.ws || 0) + (w - (M.ws || 0)) * (1 - exp(-dt / .35)); U.ik.value.set(s.x, s.z, M.ws, 0); }
return {maak, tik, STIL, trap};
})();
window.BosWater = BosWater;
