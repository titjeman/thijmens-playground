// Zeldzaamheid tegenover kans. node sterren-dev/zeldzaam.js  (stap 1.1, game-design/MATERIALS.md §4)
// Grens per label: zeldzaam ≤ 30%, episch ≤ 15%, legendarisch ≤ 8% op elke wereld. Elke wereld telt op tot 100%.
const fs = require('fs'), src = fs.readFileSync(__dirname + '/../sterren/mineralen.js', 'utf8');
const L = eval('(' + src.match(/const L = (\{[\s\S]*?\n\});/)[1] + ')');
const i = src.indexOf('const W = {'), W = eval('(' + src.slice(i + 10, src.indexOf('\n};', i) + 2) + ')'); delete W.Callisto.vuil;
const R = eval('(' + src.match(/const RAAR = (\{[\s\S]*?\});/)[1] + ')');
const N = ['gewoon', 'ongewoon', 'zeldzaam', 'episch', 'legendarisch'], MAX = [1, 1, .30, .15, .08]; let fout = 0;
for (const [w, l] of Object.entries(W)) {
  const som = Object.values(l).reduce((a, b) => a + b, 0);
  if (Math.abs(som - 1) > .011) { console.log('MIS', w, 'telt op tot', som.toFixed(2)); fout++; }
  for (const [k, p] of Object.entries(l)) { if (!L[k]) { console.log('MIS onbekend mineraal', k); fout++; continue; } const r = R[k] || 0; if (p > MAX[r] + 1e-9) { console.log('MIS', w.padEnd(9), k.padEnd(13), N[r].padEnd(12), Math.round(p * 100) + '%', '> ' + MAX[r] * 100 + '%'); fout++; } }
}
console.log('\nlabel        hoogste kans  waar');
for (let r = 4; r >= 2; r--) for (const k in L) if ((R[k] || 0) === r) { let b = 0, w = '-'; for (const x in W) if ((W[x][k] || 0) > b) b = W[x][k], w = x; console.log(N[r].padEnd(12), (Math.round(b * 100) + '%').padStart(5), '       ', k.padEnd(13), w); }
console.log('\nKLAAR, fouten:', fout); process.exit(fout ? 1 : 0);
