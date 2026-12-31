// Het eerste uur: korte tijden die met je niveau oplopen. Alleen rekenregels, geen beeld (ook startbot.js en bot30.js gebruiken dit).
const Begin = (() => {
const {max, min, floor} = Math;
// Tijden: in het begin duurt alles tellen, en lange dingen worden sterker ingekort dan korte. Vanaf niveau 7 (dag twee) is het de volle tijd.
// [zoveel tellen duurt iets van normaal 90 tellen, macht waarmee langere dingen langer duren]
const KORT = [0, [12, .3], [12, .35], [13, .37], [19, .5], [32, .64], [70, .93]];
const kort = d => { const q = KORT[Niveau.nu()]; return q ? min(d, q[0] * (d / 90) ** q[1]) : d; };
// hoeveel mensen er rondlopen: de eerste komen snel, daarna zoals het was
const mensen = () => { const n = Niveau.nu(); return max(2 + floor(n / 3), 2 + (n > 1) + (n > 3) + (n > 6)); };
return {kort, mensen};
})();
