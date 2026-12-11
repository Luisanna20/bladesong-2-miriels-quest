const skeletonShield34Frames = {
  walkDown: [
    { src: "./assets/skeleton_shield_34/frames/walk-down-0.webp", width: 213, height: 263, anchorX: 106, anchorY: 256 },
    { src: "./assets/skeleton_shield_34/frames/walk-down-1.webp", width: 221, height: 273, anchorX: 110, anchorY: 266 },
    { src: "./assets/skeleton_shield_34/frames/walk-down-2.webp", width: 218, height: 271, anchorX: 109, anchorY: 264 },
  ],
  walkRight: [
    { src: "./assets/skeleton_shield_34/frames/walk-right-0.webp", width: 194, height: 259, anchorX: 97, anchorY: 252 },
    { src: "./assets/skeleton_shield_34/frames/walk-right-1.webp", width: 214, height: 260, anchorX: 107, anchorY: 253 },
    { src: "./assets/skeleton_shield_34/frames/walk-right-2.webp", width: 193, height: 262, anchorX: 96, anchorY: 255 },
  ],
  walkUp: [
    { src: "./assets/skeleton_shield_34/frames/walk-up-0.webp", width: 191, height: 257, anchorX: 95, anchorY: 250 },
    { src: "./assets/skeleton_shield_34/frames/walk-up-1.webp", width: 192, height: 258, anchorX: 96, anchorY: 251 },
    { src: "./assets/skeleton_shield_34/frames/walk-up-2.webp", width: 203, height: 263, anchorX: 101, anchorY: 256 },
  ],
  attackDown: [
    { src: "./assets/skeleton_shield_34/frames/attack-down-0.webp", width: 234, height: 289, anchorX: 117, anchorY: 282 },
    { src: "./assets/skeleton_shield_34/frames/attack-down-1.webp", width: 258, height: 238, anchorX: 129, anchorY: 231 },
  ],
  attackRight: [
    { src: "./assets/skeleton_shield_34/frames/attack-right-0.webp", width: 184, height: 280, anchorX: 92, anchorY: 273 },
    { src: "./assets/skeleton_shield_34/frames/attack-right-1.webp", width: 308, height: 231, anchorX: 154, anchorY: 224 },
  ],
  attackUp: [
    { src: "./assets/skeleton_shield_34/frames/attack-up-0.webp", width: 172, height: 261, anchorX: 86, anchorY: 254 },
    { src: "./assets/skeleton_shield_34/frames/attack-up-0.webp", width: 172, height: 261, anchorX: 86, anchorY: 254 },
  ],
  block: [
    { src: "./assets/skeleton_shield_34/frames/walk-down-0.webp", width: 213, height: 263, anchorX: 106, anchorY: 256 },
  ],
  blockDown: [
    { src: "./assets/skeleton_shield_34/frames/walk-down-0.webp", width: 213, height: 263, anchorX: 106, anchorY: 256 },
  ],
  blockRight: [
    { src: "./assets/skeleton_shield_34/frames/walk-right-0.webp", width: 194, height: 259, anchorX: 97, anchorY: 252 },
  ],
  blockUp: [
    { src: "./assets/skeleton_shield_34/frames/attack-up-0.webp", width: 172, height: 261, anchorX: 86, anchorY: 254 },
  ],
  death: [
    { src: "./assets/skeleton_shield_34/frames/death-fall.webp", width: 252, height: 139, anchorX: 126, anchorY: 132 },
    { src: "./assets/skeleton_shield_34/frames/death-fall.webp", width: 252, height: 139, anchorX: 126, anchorY: 132 },
  ],
};

skeletonShield34Frames.attack = skeletonShield34Frames.attackRight;
window.skeletonShield34Meta = skeletonShield34Frames;
