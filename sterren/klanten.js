// De bemanningen die je op andere werelden tegenkomt (zelden.js). Alle namen en bemanningen zijn verzonnen. Bestellingen en vracht zijn er niet meer.
const Klanten = (() => {
const WIE = {Europa: {p: 'otto', lv: 1, c: 0x5fb4e8}, Mars: {p: 'mila', lv: 1, c: 0xf08a4a}, Titan: {p: 'yara', lv: 4, c: 0xf2b84a}, Ceres: {p: 'kofi', lv: 6, c: 0x9ac07a}, Io: {p: 'ines', lv: 9, c: 0xe2604a}, Ganymedes: {p: 'tove', lv: 12, c: 0x8fe3cb}, Pluto: {p: 'lin', lv: 16, c: 0xb79bff}};
return {WIE, ploeg: () => Object.keys(WIE).filter(w => Niveau.vrij(WIE[w]))};
})();
