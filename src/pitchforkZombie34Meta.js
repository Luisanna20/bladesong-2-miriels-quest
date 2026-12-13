const pitchforkZombie34Frames = {
  walkDown: farmerSteps("down", [164, 164, 164, 164]),
  walkRight: farmerSteps("right", [142, 146, 146, 136]),
  walkUp: farmerSteps("up", [185, 185, 185, 182]),
  attackDown: [
    { src: "./assets/pitchfork_zombie_34/frames/attack-down-0.webp", width: 218, height: 225, anchorX: 133, anchorY: 219 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-down-1.webp", width: 255, height: 211, anchorX: 82, anchorY: 205 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-down-2.webp", width: 247, height: 215, anchorX: 80, anchorY: 209 },
  ],
  attackRight: [
    { src: "./assets/pitchfork_zombie_34/frames/attack-right-0.webp", width: 158, height: 214, anchorX: 60, anchorY: 208 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-right-1.webp", width: 297, height: 202, anchorX: 73, anchorY: 196 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-right-2.webp", width: 232, height: 201, anchorX: 72, anchorY: 195 },
  ],
  attackUp: [
    { src: "./assets/pitchfork_zombie_34/frames/attack-up-0.webp", width: 183, height: 203, anchorX: 84, anchorY: 197 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-up-1.webp", width: 280, height: 203, anchorX: 76, anchorY: 197 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-up-2.webp", width: 216, height: 203, anchorX: 77, anchorY: 197 },
  ],
  death: [
    { src: "./assets/pitchfork_zombie_34/frames/death-fall.webp", width: 533, height: 744, anchorX: 266, anchorY: 738 },
    { src: "./assets/pitchfork_zombie_34/frames/death-lie.webp", width: 696, height: 300, anchorX: 348, anchorY: 294 },
  ],
};

pitchforkZombie34Frames.attack = pitchforkZombie34Frames.attackRight;
window.pitchforkZombie34Meta = pitchforkZombie34Frames;

function farmerSteps(dir, anchors) {
  return anchors.map((anchorX, i) => ({
    src: "./assets/pitchfork_zombie_34/steps-" + dir + "/frame-" + i + ".webp",
    width: 336, height: 232, anchorX, anchorY: dir === "up" && i % 2 === 0 ? 217 : 222,
  }));
}
