const deathKnight34Frame = (name, width, height, anchorX, anchorY) => ({
  src: `./assets/death_knight_34/frames/${name}.webp`,
  width,
  height,
  anchorX,
  anchorY,
});

window.deathKnight34Meta = {
  walkDown: [
    deathKnight34Frame("walk-down-0", 283, 313, 171, 302),
    deathKnight34Frame("walk-down-1", 209, 310, 112, 299),
    deathKnight34Frame("walk-down-2", 235, 310, 137, 299),
  ],
  walkRight: [
    deathKnight34Frame("walk-right-0", 217, 313, 177, 302),
    deathKnight34Frame("walk-right-1", 192, 303, 141, 292),
    deathKnight34Frame("walk-right-2", 231, 311, 187, 300),
  ],
  walkUp: [
    deathKnight34Frame("walk-up-0", 260, 338, 80, 327),
    deathKnight34Frame("walk-up-1", 245, 321, 86, 310),
    deathKnight34Frame("walk-up-2", 269, 332, 65, 320),
  ],
  attackDown: [
    deathKnight34Frame("cleave-down-windup", 303, 290, 165, 279),
    deathKnight34Frame("cleave-down-strike", 369, 285, 31, 274),
  ],
  attackRight: [
    deathKnight34Frame("cleave-right-windup", 247, 320, 49, 309),
    deathKnight34Frame("cleave-right-strike", 374, 287, 32, 276),
  ],
  attackUp: [
    deathKnight34Frame("slam-up", 254, 392, 211, 381),
    deathKnight34Frame("slam-up", 254, 392, 211, 381),
  ],
  slam: [
    deathKnight34Frame("slam-up", 254, 392, 211, 381),
  ],
  death: [
    deathKnight34Frame("death-fall", 351, 197, 113, 186),
    deathKnight34Frame("death-fall", 351, 197, 113, 186),
  ],
};

window.deathKnight34Meta.attack = window.deathKnight34Meta.attackRight;
