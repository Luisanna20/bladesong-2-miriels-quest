const headmanBossFrame = (name, width, height, anchorX, anchorY) => ({
  src: `./assets/headman_boss_34/frames/${name}.webp`,
  width,
  height,
  anchorX,
  anchorY,
});

window.headmanBoss34Meta = {
  walkDown: [
    headmanBossFrame("walk-down-0", 190, 254, 72, 252),
    headmanBossFrame("walk-down-1", 194, 257, 76, 250),
    headmanBossFrame("walk-down-2", 184, 255, 80, 248),
    headmanBossFrame("walk-down-3", 168, 251, 76, 248),
  ],
  walkRight: [
    headmanBossFrame("walk-right-0", 192, 247, 85, 240),
    headmanBossFrame("walk-right-1", 185, 242, 88, 236),
    headmanBossFrame("walk-right-2", 177, 243, 80, 237),
  ],
  walkUp: [
    headmanBossFrame("walk-up-0", 159, 258, 78, 252),
    headmanBossFrame("walk-up-1", 165, 256, 81, 248),
    headmanBossFrame("walk-up-2", 156, 256, 78, 248),
  ],
  melee: [
    headmanBossFrame("knife-draw", 163, 274, 75, 240),
    headmanBossFrame("melee-sweep", 223, 224, 114, 226),
  ],
  knife: [
    headmanBossFrame("knife-draw", 163, 274, 75, 240),
    headmanBossFrame("knife-windup", 167, 337, 87, 283),
    headmanBossFrame("knife-release", 209, 301, 88, 247),
  ],
  aoe: [
    headmanBossFrame("summon-windup", 206, 274, 89, 261),
    headmanBossFrame("aoe-slam", 278, 234, 143, 228),
  ],
  summon: [
    headmanBossFrame("summon-windup", 206, 274, 89, 261),
    headmanBossFrame("summon-cast", 217, 286, 100, 280),
  ],
  hit: [headmanBossFrame("hit", 187, 226, 93, 226)],
  death: [
    headmanBossFrame("death-fall", 211, 224, 116, 226),
    headmanBossFrame("death-lie", 259, 232, 118, 222),
  ],
};
