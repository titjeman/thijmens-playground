// Wat je hoort als je stilstaat: elke soort wereld, de vier gasreuzen en de basis hebben een eigen achtergrond (klanken.js, 'a_...').
// Speelt door het ene kanaal van klank.js: dempen, pauze en volume gelden dus vanzelf ook hier.
const Geluid = (() => {
// voor de knop 'Luister hier' en de rondleiding: alleen werelden waar echt iets te horen valt
const S = {
 Venus: {tx: 'Zware, trage lucht en dof gerommel'}, Mars: {tx: 'IJle wind, zacht en dof'}, Jupiter: {tx: 'Storm met donder in de diepte'}, Saturn: {tx: 'Een straalstroom die nooit stopt'},
 Uranus: {tx: 'IJskoude, ijle wind'}, Neptune: {tx: 'De hardste wind van het zonnestelsel'}, Titan: {tx: 'Dikke lucht met trage druppels methaan'}, Io: {tx: 'Het trillen van de grond, hoorbaar gemaakt'}};
let nu = null, uit = null, dm = 1, nr = 0;
function weg(u) { if (!u) return; const t = u.ac.currentTime; u.g.gain.setTargetAtTime(0, t, .35); clearInterval(u.klok); setTimeout(() => { try { u.s.stop(); u.l.stop(); } catch {} u.g.disconnect(); }, 2200); }
function stop() { nr++; nu = null; weg(uit); uit = null; }
function start(k) {
  if (!Klanken.A[k]) { stop(); return false; } if (nu === k && uit) return true; stop(); nu = k; dm = 1; const ik = nr;
  Klank.haal('a_' + k).then(b => { if (ik !== nr) return; const q = Klank.kanaal(); if (!q) return; const {ac} = q, s = ac.createBufferSource(), g = ac.createGain(), z = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
    s.buffer = b; s.loop = true; s.playbackRate.value = .97 + Math.random() * .06; l.frequency.value = .031 + Math.random() * .017; lg.gain.value = .22; z.gain.value = .85; l.connect(lg).connect(z.gain); g.gain.value = 0; g.gain.setTargetAtTime(dm, ac.currentTime, 1.4); s.connect(z).connect(g).connect(q.hoofd); s.start(0, Math.random() * b.duration); l.start();
    // zonder lucht hoor je af en toe je eigen adem
    let na = 4 + Math.random() * 5; const klok = setInterval(() => { if (Klank.toestand !== 'running' || !Klank.W || Klank.W.lucht > 0 || (na -= 1) > 0) return; na = 11 + Math.random() * 14; if (dm > .5) Klank.speel('adem', {v: .45}); }, 1000);
    uit = {ac, s, g, l, klok}; }, () => 0); return true;
}
function demp(x) { dm = x; if (uit) uit.g.gain.setTargetAtTime(x, uit.ac.currentTime, x < 1 ? .9 : 1.6); }
return {S, start, stop, demp, vol() {}, stilte() {}, get aan() { return !!nu; }, get nu() { return nu; }, get loopt() { return !!uit && Klank.toestand === 'running' && Klank.aan; }};
})();
