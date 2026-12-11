const pitchforkZombie34Frames = {
  walkDown: [
    { src: "./assets/pitchfork_zombie_34/frames/walk-down-0.webp", width: 230, height: 224, anchorX: 115, anchorY: 218 },
    { src: "./assets/pitchfork_zombie_34/frames/walk-down-1.webp", width: 232, height: 224, anchorX: 116, anchorY: 218 },
    { src: "./assets/pitchfork_zombie_34/frames/walk-down-2.webp", width: 232, height: 217, anchorX: 116, anchorY: 211 },
  ],
  walkRight: [
    { src: "./assets/pitchfork_zombie_34/frames/walk-right-0.webp", width: 223, height: 218, anchorX: 111, anchorY: 212 },
    { src: "./assets/pitchfork_zombie_34/frames/walk-right-1.webp", width: 230, height: 221, anchorX: 115, anchorY: 215 },
    { src: "./assets/pitchfork_zombie_34/frames/walk-right-2.webp", width: 244, height: 220, anchorX: 122, anchorY: 214 },
  ],
  walkUp: [
    { src: "./assets/pitchfork_zombie_34/frames/walk-up-0.webp", width: 224, height: 234, anchorX: 112, anchorY: 228 },
    { src: "./assets/pitchfork_zombie_34/frames/walk-up-1.webp", width: 223, height: 233, anchorX: 111, anchorY: 227 },
    { src: "./assets/pitchfork_zombie_34/frames/walk-up-2.webp", width: 212, height: 233, anchorX: 106, anchorY: 227 },
  ],
  attackDown: [
    { src: "./assets/pitchfork_zombie_34/frames/attack-down-0.webp", width: 218, height: 225, anchorX: 109, anchorY: 219 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-down-1.webp", width: 255, height: 211, anchorX: 127, anchorY: 205 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-down-2.webp", width: 247, height: 215, anchorX: 123, anchorY: 209 },
  ],
  attackRight: [
    { src: "./assets/pitchfork_zombie_34/frames/attack-right-0.webp", width: 158, height: 214, anchorX: 79, anchorY: 208 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-right-1.webp", width: 297, height: 202, anchorX: 148, anchorY: 196 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-right-2.webp", width: 232, height: 201, anchorX: 116, anchorY: 195 },
  ],
  attackUp: [
    { src: "./assets/pitchfork_zombie_34/frames/attack-up-0.webp", width: 183, height: 203, anchorX: 91, anchorY: 197 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-up-1.webp", width: 280, height: 203, anchorX: 140, anchorY: 197 },
    { src: "./assets/pitchfork_zombie_34/frames/attack-up-2.webp", width: 216, height: 203, anchorX: 108, anchorY: 197 },
  ],
  death: [
    { src: "./assets/pitchfork_zombie_34/frames/death-fall.webp", width: 533, height: 744, anchorX: 266, anchorY: 738 },
    { src: "./assets/pitchfork_zombie_34/frames/death-lie.webp", width: 696, height: 300, anchorX: 348, anchorY: 294 },
  ],
};

pitchforkZombie34Frames.attack = pitchforkZombie34Frames.attackRight;
window.pitchforkZombie34Meta = pitchforkZombie34Frames;
