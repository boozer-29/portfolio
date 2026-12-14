// ---------------------------------------------------------------- SCENES (What if your sound system bass doubled every day?)
const S = {};
// ---------------------------------------------------------------- characters: the hero is Kevin (rig v2 defaults); everyone else is new to the series
function makeHero() { return makeRig({}); }
// TODO the side character: a new look every episode (hood, pants, skin, hair colours)
function makePal() { return makeRig({ hood: 0x2a7a4a, hoodD: 0x1d5a35, pants: 0x3a3a44, pantsD: 0x2a2a32, skin: 0x8a5a3c, hair: 0x15100c }); }
