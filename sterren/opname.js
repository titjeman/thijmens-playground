// Klanken uit echte opnames (Kenney, CC0). Alles zit in klank/opnames.mp3; L zegt waar elke uitvoering begint en hoe lang hij duurt: [soort][uitvoering] = [begin, duur].
// Dit bestand en de mp3 komen uit sterren-dev/opnames.py. Lukt laden niet, dan geeft stuk() null en rekent klank.js de oude klank uit klanken.js uit.
const Opname = (() => {
const L = {"stap_sneeuw":[[[0.2,0.22],[0.62,0.22],[1.04,0.421],[1.66,0.421]]],"stap_metaal":[[[2.281,0.198],[2.679,0.213],[3.092,0.196],[3.489,0.205]]],"stap_glas":[[[3.893,0.136],[4.23,0.13],[4.56,0.137],[4.896,0.134]]],"stap_slik":[[[5.23,0.294],[5.724,0.318],[6.242,0.294],[6.736,0.318]]],"stap_korst":[[[7.254,0.247],[7.701,0.256],[8.157,0.256],[8.613,0.257]]],"stap_zout":[[[9.069,0.177],[9.446,0.172],[9.819,0.327],[10.346,0.327]]],"stap_mos":[[[10.873,0.245],[11.318,0.232],[11.751,0.232],[12.183,0.218]]],"stap_vloer":[[[12.601,0.142],[12.943,0.144],[13.287,0.149],[13.636,0.147]]],"hak_steen":[[[13.983,0.813],[14.997,0.744],[15.941,0.55],[16.691,0.839]],[[17.73,0.943],[18.872,0.867],[19.939,0.977],[21.116,0.969]]],"hak_ijs":[[[22.285,0.674],[23.159,0.622],[23.981,0.701],[24.882,0.697]],[[25.778,0.795],[26.773,0.736],[27.709,0.544],[28.453,0.668]]],"hak_metaal":[[[29.321,0.54],[30.061,0.501],[30.762,0.461],[31.423,0.557]],[[32.179,0.623],[33.002,0.59],[33.792,0.473],[34.465,0.584]]],"hak_glas":[[[35.249,0.473],[35.922,0.445],[36.567,0.426],[37.193,0.467]],[[37.86,0.671],[38.731,0.671],[39.601,0.671],[40.472,0.671]]],"bouw":[[[41.343,1.233],[42.776,1.082],[44.057,1.239],[45.497,1.073]]],"zak":[[[46.77,0.592],[47.562,0.575],[48.337,0.592],[49.129,0.575]]],"klik":[[[49.904,0.313],[50.418,0.313],[50.931,0.313],[51.444,0.313]]],"landen":[[[51.957,3.6]]],"barst":[[[55.757,2.007],[57.964,1.728],[59.892,2.007]]],"dreun":[[[62.099,0.883],[63.182,0.98],[64.362,0.983],[65.545,0.934]]]}; // LIJST
const SR = 32000, GAT = .06; let alles = null, mis = 0;
// de mp3 één keer ophalen en uitpakken. Ging het mis, dan pas na een halve minuut opnieuw proberen
function laad() {
  if (alles) return alles; if (mis && Date.now() - mis < 30000) return Promise.resolve(null);
  return alles = (async () => { const r = await fetch('klank/opnames.mp3'); if (!r.ok) throw Error('opnames ' + r.status); const d = await r.arrayBuffer(), O = self.OfflineAudioContext || self.webkitOfflineAudioContext; return await new Promise((ja, nee) => { const p = new O(1, 1, SR).decodeAudioData(d, ja, nee); p?.catch?.(nee); }); })().catch(e => { alles = null; mis = Date.now(); console.warn('opnames', e?.message); return null; });
}
// wacht hooguit vier tellen: het geluid mag het spel nooit ophouden
async function stuk(id, p, z) {
  const q = L[id]; if (!q) return null; const r = q[p] || q[0], [t, l] = r[z % r.length], a = await Promise.race([laad(), new Promise(j => setTimeout(j, 4000, null))]); if (!a) return null;
  // browsers schuiven een mp3 elk iets anders op: zoek het echte begin in de stilte ervoor
  const s = a.getChannelData(0), h = a.sampleRate, van = Math.max(0, (t - GAT) * h | 0), tot = Math.min(s.length, (t + l + GAT) * h | 0); let i = van; while (i < tot && Math.abs(s[i]) < .012) i++; if (i >= tot) return null;
  i = Math.max(van, i - (.003 * h | 0)); const n = Math.min(tot, i + (l * h | 0)) - i, O = self.OfflineAudioContext || self.webkitOfflineAudioContext, b = new O(1, 1, h).createBuffer(1, n, h); b.getChannelData(0).set(s.subarray(i, i + n)); return b;
}
return {stuk, laad, heeft: id => !!L[id], L};
})();
