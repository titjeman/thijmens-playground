// Testmodus: onbeperkt brandstof, grondstoffen, spullen en krediet. Alleen in de testversie (artifact) en op je eigen computer.
// Op de echte site zet je hem aan met ?test achter het adres, en weg met ?test=0. Anders bestaat hij daar niet. Hij heeft een eigen opslag, dus je normale voortgang verandert er niet door.
const Proef = (() => {
  const h = location.hostname, K = 'sterren.proef', lees = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const vr = new URLSearchParams(location.search).get('test'); if (vr !== null) try { if (vr === '0') { localStorage.removeItem('sterren.tester'); localStorage.setItem(K, '0'); } else localStorage.setItem('sterren.tester', '1'); } catch {}
  const tester = lees('sterren.tester') === '1';
  const lokaal = location.protocol === 'http:' && (h === 'localhost' || h === '127.0.0.1') /* niet in een app: Capacitor draait op capacitor://localhost of https://localhost */, mag = tester || !/github\.io$/.test(h) && (lokaal || /(claudeusercontent\.com|claude\.(ai|com|site))$/.test(h) || window.parent !== window);
  let aan = mag && (lees(K) ?? (lokaal ? '0' : '1')) === '1';
  // leest de opslag van de modus waarin je zit. De eerste keer begint de testmodus met een kopie van je normale spel
  return {mag, VEEL: 9999, get aan() { return aan; }, key: k => aan ? k + '.proef' : k, lees: k => aan ? lees(k + '.proef') ?? lees(k) : lees(k),
    zet(a) { aan = mag && a; try { localStorage.setItem(K, aan ? '1' : '0'); } catch {} }};
})();
