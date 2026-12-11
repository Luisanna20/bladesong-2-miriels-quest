const arcaneKnight34Frame = (name, width, height, anchorX, anchorY) => ({
  src: `./assets/arcane_knight_34/frames/${name}.webp`,
  width,
  height,
  anchorX,
  anchorY,
});

window.arcaneKnight34Meta = {
  walkDown: [
    arcaneKnight34Frame("walk-down-0", 226, 340, 114, 328),
    arcaneKnight34Frame("walk-down-1", 220, 334, 112, 323),
    arcaneKnight34Frame("walk-down-2", 210, 340, 105, 323),
  ],
  walkRight: [
    arcaneKnight34Frame("walk-right-0", 238, 322, 119, 311),
    arcaneKnight34Frame("walk-right-1", 234, 308, 134, 297),
    arcaneKnight34Frame("walk-right-2", 210, 330, 125, 318),
  ],
  walkUp: [
    arcaneKnight34Frame("walk-up-0", 243, 330, 129, 319),
    arcaneKnight34Frame("walk-up-1", 249, 338, 120, 327),
    arcaneKnight34Frame("walk-up-2", 232, 327, 122, 316),
  ],
  attackDown: [
    arcaneKnight34Frame("cast-down-windup", 215, 298, 92, 287),
    arcaneKnight34Frame("cast-down-release", 396, 240, 117, 229),
  ],
  attackRight: [
    arcaneKnight34Frame("cast-right-windup", 253, 295, 91, 284),
    arcaneKnight34Frame("cast-right-release", 418, 236, 137, 225),
  ],
  attackUp: [
    arcaneKnight34Frame("barrier", 257, 308, 115, 297),
    arcaneKnight34Frame("barrier", 257, 308, 115, 297),
  ],
  barrier: [
    arcaneKnight34Frame("barrier", 257, 308, 115, 297),
  ],
  death: [
    arcaneKnight34Frame("death-dissolve", 298, 340, 194, 329),
    arcaneKnight34Frame("death-dissolve", 298, 340, 194, 329),
  ],
};

window.arcaneKnight34Meta.attack = window.arcaneKnight34Meta.attackRight;
