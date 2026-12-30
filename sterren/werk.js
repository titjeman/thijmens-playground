// Werk: je ziet jezelf hakken en scheppen. Het gebeurt in de wereld, bij je handen, dus nooit onder een duim.
// Sta je bij iets dat je open moet hakken, dan heb je de houweel al geheven: een tik is meteen raak, er zit geen aanloop voor. Los spul gaat met de schep.
const Werk = (() => {
const {min, max, exp, sin, PI} = Math; let T = null, mat = null, vorm = null;
const kan = s => s.op && !s.zwaar && !s.rijdt && !s.tun && !s.schrik && !s.af && !s.dood && !s.bl && !s.ligt;
// beide stukken als één vorm met kleur per punt: samen hooguit een paar honderd driehoeken en één tekenopdracht, want er is er altijd maar één te zien
function maak() {
  const doe = l => { const p = [], n = [], c = [], k = new T.Color(); for (const [g0, kl] of l) { const g = g0.index ? g0.toNonIndexed() : g0; k.set(kl); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(k.r, k.g, k.b); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); G.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return G; };
  // de steel loopt langs -y (van je hand af), de kop zit onderaan
  const steel = l => [new T.CylinderGeometry(.02, .024, l, 8).translate(0, -l / 2 + .16, 0), 0xe4672f], punt = d => new T.ConeGeometry(.045, .34, 6).rotateX(d * (PI / 2 + .22)).translate(0, -.6, d * .2);
  return {houweel: doe([steel(.86), [new T.BoxGeometry(.075, .1, .13).translate(0, -.63, 0), 0x3a4146], [punt(1), 0xc3cbd0], [punt(-1), 0xc3cbd0]]),
    schep: doe([steel(.8), [new T.BoxGeometry(.2, .27, .018).translate(0, -.72, .01), 0xc3cbd0], [new T.ConeGeometry(.142, .12, 4, 1).rotateY(PI / 4).scale(1, 1, .09).rotateX(PI).translate(0, -.91, .01), 0xc3cbd0], [new T.BoxGeometry(.13, .03, .03).translate(0, .16, 0), 0x3a4146]])};
}
function begin(s, T_) {
  T = T_; document.getElementById('vger').hidden = true; vorm ??= maak(); mat ??= new T.MeshStandardMaterial({vertexColors: true, roughness: .45, metalness: .35}); const g = new T.Mesh(vorm.houweel, mat); g.castShadow = false; g.visible = false; g.frustumCulled = false; g.position.set(0, -.3, .03); g.rotation.x = -.26; s.ik.arm[1].on.add(g); s.wrk = {g, r: 0, t: 0, k: 'houweel'};
}
// hoort dit bij de houweel? Een dichte steen of een ader
const hak = q => !!q && (q.pr ? q.st === 'dicht' : q.s === 'stof' && (q.ader && (q.hak ?? 1) > 0));
// k: houweel of schep. De klap zelf (geluid, brokken, opbrengst) is al gebeurd: dit is wat je ervan ziet
function slag(s, k) { const W = s.wrk; if (!W || !kan(s)) return; W.k = k; W.t = 1; W.r = max(W.r, .75); if (k === 'houweel') s.buk = min(s.buk || 0, .3); }
// na Reiziger.houding: die zet elk beeld alle gewrichten, dit komt eroverheen
function tik(s, dt, sn) {
  const W = s.wrk; if (!W) return; const klaar = kan(s) && (W.t > 0 || sn < 2.2 && hak(s.bij)); if (klaar && W.t <= 0) W.k = 'houweel'; W.r += ((klaar ? 1 : 0) - W.r) * (1 - exp(-dt * (klaar ? 11 : 9))); W.t = max(0, W.t - dt / (W.k === 'schep' ? .6 : .42));
  const r = W.r, zie = r > .06; if (W.g.visible !== zie) W.g.visible = zie; if (!zie) return; if (W.g.geometry !== vorm[W.k]) W.g.geometry = vorm[W.k]; W.g.scale.setScalar(min(1, r * 1.3));
  // u: 0 = geheven, 1 = raak. In een paar honderdste raak, dan rustig terug
  const v = 1 - W.t, u = W.t > 0 ? v < .14 ? v / .14 : v < .34 ? 1 : (1 - (v - .34) / .66) ** 2 : 0, sch = W.k === 'schep', A = s.ik.arm, op = sch ? -.75 : -2.15 + .04 * sin(s.t / 400), neer = sch ? -.3 : -.62, a = op + (neer - op) * u, e = (sch ? -.7 : -.62) + (sch ? .5 : .42) * u;
  A[1].rotation.x += (a - A[1].rotation.x) * r; A[1].rotation.z += (.02 - A[1].rotation.z) * r; A[1].on.rotation.x += (e - A[1].on.rotation.x) * r;
  // de andere hand pakt de steel mee
  A[0].rotation.x += (a + .12 - A[0].rotation.x) * r; A[0].rotation.z += (.34 - A[0].rotation.z) * r; A[0].on.rotation.x += (e - .15 - A[0].on.rotation.x) * r;
  s.ik.lf.rotation.x += ((sch ? .3 : -.06) + (sch ? .3 : .5) * u) * r;
}
return {begin, slag, tik, hak};
})();
