// Stemmen als geluidsbestand: werkt op elke telefoon, ook zonder Nederlandse stem en met de stilteknop aan.
const Stem = (() => {
const D = {"noor": [19.99, 18.89, 19.34, 19.18, 18.31, 16.37, 19.56, 17.3, 15.19, 15.29, 20.06, 20.4], "onderweg": {"iss": 11.52, "hubble": 11.21, "poollicht": 10.61, "schroot": 8.93, "vanguard": 11.95, "lageos": 9.72, "gordel": 9.07, "gps": 12.05, "tv": 8.26, "tas": 13.99, "webb": 13.39, "wachter": 7.32, "stip": 6.91, "apophis": 13.97, "bennu": 8.3, "dimorphos": 11.54, "zeil": 9.58, "auto": 11.54, "staart": 9.48, "parker": 14.23, "vesta": 9.82, "ceres": 11.06, "psyche": 11.81, "clipper": 16.87, "trojaan": 9.22, "enceladus": 11.33, "chariklo": 11.76, "halley": 11.45, "arrokoth": 12.79, "oumuamua": 12.6, "eris": 12.05, "heliopauze": 11.33, "pioneer": 13.2, "voyager": 10.63, "oort": 9.91, "proxima": 9.84, "barnard": 10.94, "luhman": 9.86, "wise": 12.74, "siriusb": 10.13, "cancri": 13.15, "trappist": 11.21, "pegasus": 12.98, "glas": 14.59, "kepler16": 8.09, "pulsar": 13.58, "bh1": 12.74, "krab": 12.14, "zwerver": 11.4, "lmc": 12.24}};
let el = null, aan = true, nr = 0; const blob = {}; try { aan = localStorage.getItem('sterren.stem') !== '0'; } catch {}
const STIL = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
// een telefoon laat pas geluid toe na een tik: maak de speler bij de eerste tik wakker
addEventListener('pointerdown', () => { if (el) return; el = new Audio(); el.src = STIL; el.play?.().catch(() => 0); }, {capture: true});
async function speel(n) { const ik = ++nr; if (!aan) return; try { el ??= new Audio(); blob[n] ??= URL.createObjectURL(await (await fetch('stem/' + n + '.mp3')).blob()); if (ik !== nr) return; el.src = blob[n]; el.volume = 1; await el.play(); } catch (e) { console.info('stem', e?.name); } }
function stil() { nr++; try { el?.pause(); } catch {} }
return {noor(i) { speel('noor-' + (i + 1)); return D.noor[i] || 0; }, reis(id) { if (!D.onderweg[id]) return 0; speel('o-' + id); return D.onderweg[id]; }, stil, bezig: () => !!el && !el.paused && !el.ended && el.src !== STIL,
  zet(a) { aan = a; try { localStorage.setItem('sterren.stem', a ? '1' : '0'); } catch {} if (!a) stil(); }, get aan() { return aan; }};
})();
