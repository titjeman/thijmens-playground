// Onderzoeken op je werktafel: de steen, het monster of het dier dat je zelf vond. Alleen rekenregels; wat je ziet staat in werktafel.js.
// Drie dingen lopen los van elkaar: een steen, monster of dier (hier), je bodemproef (bodem.js) en een potje (monster.js).
//   steen:<mineraal>  geeft het bouwplan van een uitvinding (Uitrusting.ONTWIKKEL[..].st)      tech:<onderzoek>  gebruikt een monster (Eigen.TECH) en werkt meteen
//   dier:<soort>      een dier dat je scande: je leert hoe het zich gedraagt
// Opslag in Smid.s: oz = {id, b, e} wat er loopt, ozk = {id: 1} wat je weet, plan = {uitvinding: 1}
const Onderzoek = (() => {
const {max, min, ceil} = Math, S = () => Smid.s, ob = k => S()[k] && typeof S()[k] === 'object' && !Array.isArray(S()[k]) ? S()[k] : (S()[k] = {}), nu = () => Date.now(), UUR = 3600;
const deelT = id => id.split(':'), ken = id => !!ob('ozk')[id], loopt = () => S().oz || null, rest = () => S().oz ? max(0, ceil((S().oz.e - nu()) / 1000)) : 0, deel = () => S().oz ? min(1, max(0, (nu() - S().oz.b) / (S().oz.e - S().oz.b))) : 0, klaar = () => !!S().oz && rest() <= 0;
const steen = k => Uitrusting.ONTWIKKEL[k].st, wat = st => Object.keys(Uitrusting.ONTWIKKEL).find(k => steen(k) === st);
// wat je nu op tafel kunt leggen, het nuttigste eerst
function lijst() {
  const l = []; for (const k in Uitrusting.ONTWIKKEL) if (steen(k) && !Uitrusting.plan(k) && !Uitrusting.heeft(k) && Smid.ken(steen(k))) l.push('steen:' + steen(k)); for (const k in Eigen.TECH || {}) if (Eigen.kan(k)) l.push('tech:' + k);
  for (const k in ob('dbk')) if (!ken('dier:' + k)) l.push('dier:' + k); return l.filter(id => S().oz?.id !== id);
}
const duur = id => { const [s, k] = deelT(id), jager = s === 'dier' && typeof DierTekst !== 'undefined' && k in DierTekst.J, u = s === 'steen' ? 1 + Mineralen.raar(k) : s === 'tech' ? 3 : jager ? 2 : .5; return Productie.mooi(Begin.kort(u * UUR) * (Proef.aan ? 1 / 60 : 1)); };
function start(id) { if (S().oz || !lijst().includes(id)) return false; const [s, k] = deelT(id); if (s === 'tech') ob('mon')[Eigen.TECH[k].mon]--; const t = nu(); S().oz = {id, b: t, e: t + duur(id) * 1000}; Smid.bewaar(); return true; }
// klaar: geeft terug wat je nu weet of kunt
function haal() {
  if (!klaar()) return null; const id = S().oz.id, [s, k] = deelT(id), u = {id, s, k}; S().oz = null; ob('ozk')[id] = 1; if (s === 'steen') { u.ut = wat(k); if (u.ut) ob('plan')[u.ut] = 1; } else if (s === 'tech') { ob('tech')[k] = 1; u.tech = k; }
  Niveau.geef('vondst', s === 'dier' ? 15 : 40); Smid.bewaar(); return u;
}
return {ken, lijst, loopt, rest, deel, klaar, duur, start, haal, wat, steen, soort: id => deelT(id)[0], van: id => deelT(id)[1]};
})();
