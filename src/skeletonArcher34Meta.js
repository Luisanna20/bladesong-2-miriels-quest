const skeletonArcher34Frames = {
  walkDown: [
    { src: "./assets/skeleton_archer_34/frames/walk-down-0.webp", width: 218, height: 265, anchorX: 109, anchorY: 258 },
    { src: "./assets/skeleton_archer_34/frames/walk-down-1.webp", width: 208, height: 259, anchorX: 104, anchorY: 252 },
    { src: "./assets/skeleton_archer_34/frames/walk-down-2.webp", width: 191, height: 260, anchorX: 95, anchorY: 253 },
  ],
  walkRight: [
    { src: "./assets/skeleton_archer_34/frames/walk-right-0.webp", width: 201, height: 243, anchorX: 100, anchorY: 236 },
    { src: "./assets/skeleton_archer_34/frames/walk-right-1.webp", width: 183, height: 238, anchorX: 91, anchorY: 231 },
    { src: "./assets/skeleton_archer_34/frames/walk-right-2.webp", width: 188, height: 243, anchorX: 94, anchorY: 236 },
  ],
  walkUp: [
    { src: "./assets/skeleton_archer_34/frames/walk-up-0.webp", width: 231, height: 250, anchorX: 115, anchorY: 243 },
    { src: "./assets/skeleton_archer_34/frames/walk-up-1.webp", width: 186, height: 249, anchorX: 93, anchorY: 242 },
    { src: "./assets/skeleton_archer_34/frames/walk-up-2.webp", width: 187, height: 250, anchorX: 93, anchorY: 243 },
  ],
  attackDown: [
    { src: "./assets/skeleton_archer_34/frames/attack-down-0.webp", width: 199, height: 290, anchorX: 99, anchorY: 283 },
    { src: "./assets/skeleton_archer_34/frames/attack-down-1.webp", width: 197, height: 281, anchorX: 98, anchorY: 274 },
  ],
  attackRight: [
    { src: "./assets/skeleton_archer_34/frames/attack-right-0.webp", width: 213, height: 272, anchorX: 106, anchorY: 265 },
    { src: "./assets/skeleton_archer_34/frames/attack-right-1.webp", width: 187, height: 239, anchorX: 93, anchorY: 232 },
  ],
  attackUp: [
    { src: "./assets/skeleton_archer_34/frames/attack-up-0.webp", width: 201, height: 256, anchorX: 100, anchorY: 249 },
    { src: "./assets/skeleton_archer_34/frames/attack-up-0.webp", width: 201, height: 256, anchorX: 100, anchorY: 249 },
  ],
  block: [
    { src: "./assets/skeleton_archer_34/frames/walk-down-0.webp", width: 218, height: 265, anchorX: 109, anchorY: 258 },
  ],
  blockDown: [
    { src: "./assets/skeleton_archer_34/frames/walk-down-0.webp", width: 218, height: 265, anchorX: 109, anchorY: 258 },
  ],
  blockRight: [
    { src: "./assets/skeleton_archer_34/frames/walk-right-0.webp", width: 201, height: 243, anchorX: 100, anchorY: 236 },
  ],
  blockUp: [
    { src: "./assets/skeleton_archer_34/frames/attack-up-0.webp", width: 201, height: 256, anchorX: 100, anchorY: 249 },
  ],
  death: [
    { src: "./assets/skeleton_archer_34/frames/death-fall.webp", width: 235, height: 182, anchorX: 117, anchorY: 175 },
    { src: "./assets/skeleton_archer_34/frames/death-fall.webp", width: 235, height: 182, anchorX: 117, anchorY: 175 },
  ],
};

skeletonArcher34Frames.attack = skeletonArcher34Frames.attackRight;
window.skeletonArcher34Meta = skeletonArcher34Frames;
