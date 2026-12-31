// Laadt de rekenregels van de basis zonder browser, met een eigen klok en vast toeval. Gebruikt door bot30.js en regeltest.js.
const fs = require('fs'), vm = require('vm'), path = require('path');
module.exports = (APP, ZAAD = 1, save = null) => {
// ---- een nagemaakte browser: genoeg om de rekenregels te laden, zonder scherm
const niets = new Proxy(function () {}, {get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k === 'hidden' ? true : niets, set: () => true, apply: () => niets, construct: () => niets});
const opslag = {}, ls = {getItem: k => opslag[k] ?? null, setItem: (k, v) => { opslag[k] = String(v); }, removeItem: k => { delete opslag[k]; }};
let a = ZAAD * 7919; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let klok = Date.UTC(2027, 0, 4, 7, 0); if (save) opslag['sterren.smid'] = JSON.stringify(save); class D extends Date { constructor(...x) { x.length ? super(...x) : super(klok); } static now() { return klok; } }
const M = Object.create(Math); for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k]; M.random = rnd;
const g = {document: niets, localStorage: ls, navigator: {}, location: {hostname: 'x.github.io', search: '', protocol: 'https:'}, matchMedia: () => niets, addEventListener() {}, dispatchEvent() {}, CustomEvent: class {}, URLSearchParams, performance: {now: () => klok}, requestAnimationFrame() {}, setTimeout() {}, clearTimeout() {}, setInterval() {}, speechSynthesis: niets, Image: niets, fetch: () => new Promise(() => {}), console, Date: D, Math: M, history: niets, structuredClone};
g.Klank = niets; g.window = g.self = g; vm.createContext(g);
const laad = f => vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), g, {filename: f});
for (const f of ['begin.js', 'proef.js', 'basistekst.js', 'basiswoord.js', 'bezigtekst.js', 'overtekst.js', 'onderweg.js', 'avond.js', 'mineralen.js', 'smid.js', 'niveau.js', 'mooi.js', 'gaven.js', 'productie.js', 'klanten.js', 'werf.js', 'uitrusting.js', 'onderzoek.js', 'maken.js', 'plekopen.js', 'plekopen2.js', 'jagersoort.js', 'nest.js', 'reustekst.js', 'reuslagen.js', 'reusdiep.js', 'reusdaad.js', 'reusbots.js', 'reusvlucht.js', 'reuzen.js']) if (!/^(begin|plekopen2?)\.js$/.test(f) || fs.existsSync(path.join(APP, f))) laad(f);
// de werelden die de bot kent: naam, soort plek, zwaarte. De rest van de app is hier niet nodig
vm.runInContext(`const WERELD = {}, WIE_ = {Moon: 'schaduw', Mercury: 'spiegel', Mars: 'hoos', Io: 'lava', Europa: 'luister', enceladus: 'pluim', Callisto: 'toon', Pluto: 'keten', psyche: 'magneet'}, Bezig = {GER: [], /* zelfde tabel als bezig.js */ soort: p => WIE_[p.wereld || p.bron] || {puin: 'zweef', rood: 'vlamvang', blauw: 'gloei', ster: 'bloem'}[p.k], heeft: k => !!Smid.s.ger?.[k]}, Expeditie = {zwaarte: p => p.z}, Overleven = {gevaren: () => [], schat: () => ({t: 600})}, Eigen = {TECH: {}}; Smid.begin({obj: {}, meld() {}});
 globalThis.B = {Smid, Niveau, Mooi, Productie, Klanten, Werf, Mineralen, Uitrusting, Onderzoek, Maken, Reuzen, ReusVlucht, Soorten, Plekopen: typeof Plekopen === 'undefined' ? null : Plekopen, Gaven: typeof Gaven === "undefined" ? null : Gaven, Begin: typeof Begin === 'undefined' ? null : Begin};`, g);
return {...g.B, rnd, opslag, get klok() { return klok; }, set klok(v) { klok = v; }};
};
