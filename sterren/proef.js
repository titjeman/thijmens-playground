// Testmodus: onbeperkt brandstof, grondstoffen, spullen en krediet. Alleen in de testversie (artifact) en op je eigen computer.
// Op de echte site bestaat deze modus niet. Hij heeft een eigen opslag, dus je normale voortgang verandert er niet door.
const Proef = (() => {
  const h = location.hostname, K = 'sterren.proef', lees = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const lokaal = h === 'localhost' || h === '127.0.0.1', mag = !/github\.io$/.test(h) && (lokaal || /(claudeusercontent\.com|claude\.(ai|com|site))$/.test(h) || window.parent !== window);
  let aan = mag && (lees(K) ?? (lokaal ? '0' : '1')) === '1';
  // leest de opslag van de modus waarin je zit. De eerste keer begint de testmodus met een kopie van je normale spel
  return {mag, VEEL: 9999, get aan() { return aan; }, key: k => aan ? k + '.proef' : k, lees: k => aan ? lees(k + '.proef') ?? lees(k) : lees(k),
    zet(a) { aan = mag && a; try { localStorage.setItem(K, aan ? '1' : '0'); } catch {} }};
})();
