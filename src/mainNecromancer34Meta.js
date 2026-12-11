const mainNecromancer34Frame = (name, width, height, anchorX, anchorY) => ({
  src: `./assets/main_necromancer_34/frames/${name}.webp`,
  width,
  height,
  anchorX,
  anchorY,
});

window.mainNecromancer34Meta = {
  walkDown: [
    mainNecromancer34Frame("walk-down-0", 236, 312, 117, 301),
    mainNecromancer34Frame("walk-down-1", 217, 312, 116, 301),
    mainNecromancer34Frame("walk-down-2", 212, 310, 105, 299),
  ],
  walkRight: [
    mainNecromancer34Frame("walk-right-0", 202, 288, 99, 277),
    mainNecromancer34Frame("walk-right-1", 230, 289, 115, 277),
    mainNecromancer34Frame("walk-right-2", 193, 288, 96, 277),
  ],
  walkUp: [
    mainNecromancer34Frame("walk-up-0", 210, 295, 107, 283),
    mainNecromancer34Frame("walk-up-1", 223, 294, 125, 283),
    mainNecromancer34Frame("walk-up-2", 225, 298, 115, 286),
  ],
  attackDown: [
    mainNecromancer34Frame("lance-down-windup", 210, 305, 108, 294),
    mainNecromancer34Frame("lance-down-release", 217, 322, 110, 310),
  ],
  attackRight: [
    mainNecromancer34Frame("lance-right-windup", 322, 286, 104, 275),
    mainNecromancer34Frame("lance-right-release", 361, 318, 123, 307),
  ],
  attackUp: [
    mainNecromancer34Frame("ritual-cast", 339, 307, 133, 296),
    mainNecromancer34Frame("ritual-cast", 339, 307, 133, 296),
  ],
  ritual: [
    mainNecromancer34Frame("ritual-cast", 339, 307, 133, 296),
  ],
  death: [
    mainNecromancer34Frame("death-dissolve", 240, 307, 102, 296),
    mainNecromancer34Frame("death-dissolve", 240, 307, 102, 296),
  ],
};

window.mainNecromancer34Meta.attack = window.mainNecromancer34Meta.attackRight;
