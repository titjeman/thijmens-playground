// Wat er in een nest ligt. Elke locatie heeft een vondst die je nergens anders krijgt; uit drie vondsten maak je een meesterstuk.
// Daarnaast ligt er altijd buit. Het spel zegt nergens van wie het nest is. Opslag in Smid.s: rel (vondsten), mst (meesterstukken)
const Nest = (() => {
const {min, random, floor, sin, cos, PI} = Math, t_ = BT.t;
const PLEK = ['Moon', 'Mercury', 'Venus', 'Mars', 'bennu', 'psyche', 'ceres', 'Io', 'Europa', 'Ganymede', 'Callisto', 'enceladus', 'Pluto', 'h91262', 'h21421', 'h27989', 'h65474', 'h24436', 'h32349'];
// kleur en vorm van elke vondst, zodat je ze uit elkaar houdt
const ZIEN = {Moon: [0xe8e2d0, 0], Mercury: [0xffc45a, 1], Venus: [0xd86a2a, 2], Mars: [0xc8553a, 3], bennu: [0x8a94a0, 4], psyche: [0xd8dce0, 1], ceres: [0xf4f0e0, 2], Io: [0xffe03a, 4], Europa: [0x7fd0ff, 0], Ganymede: [0x7affc8, 3], Callisto: [0xa8c0d0, 2], enceladus: [0xd0f4ff, 4], Pluto: [0xc08a78, 0], h91262: [0xb08aff, 1], h21421: [0xff7a4a, 3], h27989: [0xff4a5a, 4], h65474: [0x6a8aff, 2], h24436: [0x9ad0ff, 3], h32349: [0xf0f4ff, 1]};
const MEESTER = {oog: ['Moon', 'Mercury', 'Callisto'], hart: ['Venus', 'Io', 'enceladus'], anker: ['bennu', 'psyche', 'ceres'], long: ['Mars', 'Europa', 'Ganymede'], mantel: ['Pluto', 'h21421', 'h27989'], kompas: ['h91262', 'h65474', 'h24436', 'h32349']};
const id = p => { const k = Uitrusting.sleutel(p); return PLEK.includes(k) ? k : null; }, heeft = k => !!Smid.s.rel?.[k], meester = k => !!Smid.s.mst?.[k], aantal = () => PLEK.filter(heeft).length;
const kan = k => !meester(k) && MEESTER[k].every(heeft), open = () => Object.keys(MEESTER).some(kan);
function maak(k) { if (!kan(k)) return false; (Smid.s.mst = Smid.s.mst || {})[k] = 1; Smid.bewaar(); Smid.telt('smeed'); return true; }
// het model in het nest: een glanzend ding dat duidelijk niet bij de grond hoort
function model(T, k) { const [c, v] = ZIEN[k] || [0xe0c8ff, 0], m = new T.MeshStandardMaterial({color: c, metalness: .55, roughness: .18, emissive: c, emissiveIntensity: .45, flatShading: v % 2 === 1}), g = new T.Group(), G = [() => new T.TorusKnotGeometry(.26, .08, 90, 12), () => new T.OctahedronGeometry(.42, 0), () => new T.SphereGeometry(.36, 26, 18), () => new T.DodecahedronGeometry(.38, 0), () => new T.TorusGeometry(.3, .11, 14, 34)][v](), q = new T.Mesh(G, m); q.castShadow = true; q.position.y = 1.05; q.scale.setScalar(1.5); g.add(q); g.q = q; return g; }
// buit rond het nest: meer en zeldzamer naarmate de wereld zwaarder is. Elke landing opnieuw
function buit(s, e, x, z) { const l = Mineralen.lijst(s.p), soorten = Object.keys(l).sort((a, b) => Mineralen.raar(b) - Mineralen.raar(a)), n = [2, 3, 4][e.z]; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + .6; s.erts(soorten[i % min(2, soorten.length)], [4, 5, 7][e.z], x + cos(a) * 3.4, z + sin(a) * 3.4, {nest: 1, groot: 1.1}); } }
// wat je pakt, is pas van jou als je levend thuiskomt
function pak(s) { const k = id(s.p), nw = k && !heeft(k); if (nw) s.relik = k; const v = ['cel', 'fles', 'kit', 'pil'][floor(random() * 4)]; s.ov.v[v]++; s.ov.kennis += nw ? 8 : 4; Smid.s.kr = (+Smid.s.kr || 0) + [40, 90, 160][s.ex.z]; Smid.bewaar(); s.meldw(nw ? t_('nestNw', {n: t_('rel_' + k), v: t_('vr_' + v).toLowerCase()}) : t_('nestOud', {v: t_('vr_' + v).toLowerCase(), n: [40, 90, 160][s.ex.z]}), 5600); }
function thuis(s) { if (!s.relik) return; (Smid.s.rel = Smid.s.rel || {})[s.relik] = 1; Smid.bewaar(); }
return {PLEK, MEESTER, ZIEN, id, heeft, meester, aantal, kan, open, maak, model, buit, pak, thuis};
})();
