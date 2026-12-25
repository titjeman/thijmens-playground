// De lagen van elke gasreus. Eén tabel, want alles leest hieruit: het vliegen, het beeld, de dieptemeter, het planscherm en de bots.
// Eén maat: 1 is 1000 meter onder het bovenste dek. top = waar elke laag begint, e = wat er te halen is, g = tot hoe diep je romp het uithoudt per versterking (0 t/m 4).
// Net over g kraakt het en kun je even iets pakken. Een hele laag te diep is binnen drie tellen voorbij: dat is de bedoeling.
// Jupiter: zes lagen, het diepst, onweer. Saturnus: vijf dunne lagen, je schiet er zo doorheen. Uranus: drie dikke lagen stille mist, met kougolven. Neptunus: vier, en de wind maakt de eerste al zwaar.
const ReusLagen = (() => {
const L = {
  Jupiter: {top: [0, .28, .58, .9, 1.24, 1.58], bodem: 1.92, e: ['ammoniakijs', 'zwavelijs', 'ijs', 'helium3', 'diamant', 'kernvonk'], g: [.35, .65, .97, 1.31, 1.66], mist: [.8, 1, 1.1, 1.15, 1.1, 1], daad: 'bliksem', toren: .45, k: ['#d9a26c', '#a8643a', '#5b5670', '#4c3650', '#4a1f1e', '#6b1d10']},
  Saturn: {top: [0, .17, .35, .54, .74], bodem: .98, e: ['ammoniakijs', 'zwavelijs', 'ijs', 'helium3', 'kernvonk'], g: [.21, .4, .59, .79, 1.02], mist: [.7, .75, .8, .9, 1], daad: 'surf', toren: .42, k: ['#e2c17f', '#b48a4c', '#8a683a', '#5d431f', '#6a3c0c']},
  Uranus: {top: [0, .5, 1], bodem: 1.5, e: ['methaanijs', 'diamant', 'kernvonk'], g: [.54, .62, 1.06, 1.14, 1.56], mist: [1.5, 1.9, 1.7], daad: 'kou', toren: .15, k: ['#93d3d2', '#3a868d', '#0b4a4c']},
  Neptune: {top: [0, .34, .7, 1.04], bodem: 1.42, e: ['methaanijs', 'zwavelijs', 'diamant', 'kernvonk'], g: [.12, .41, .77, 1.11, 1.46], mist: [1, 1.05, 1.1, 1.1], daad: 'lift', toren: .3, k: ['#5c8df0', '#2c58bf', '#173585', '#2b1f86']}};
const {min, max} = Math;
for (const b in L) { const q = L[b]; q.n = q.top.length; q.dek = [...q.top, q.bodem].map(d => -d * 1000); q.tot = i => q.top[i + 1] ?? q.bodem; q.dik = i => q.tot(i) - q.top[i]; q.band = q.top.map((t, i) => [t + q.dik(i) * (i ? .22 : .3), t + q.dik(i) * .84]); q.nodig = q.top.map((t, i) => { let r = q.g.findIndex(g => g > t + q.dik(i) * .5); return r < 0 ? 4 : r; }); }
const laag = (b, d) => { if (d < 0) return -1; const t = L[b].top; let i = t.length - 1; while (d < t[i]) i--; return i; };
// kleuren en gevaar zijn ooit gemaakt voor een diepte van 0 tot 1,42: zo past elke reus op dezelfde schaal
const maat = (b, d) => d <= 0 ? d : d / L[b].bodem * 1.42;
return {L, laag, maat, van: b => L[b]};
})();
