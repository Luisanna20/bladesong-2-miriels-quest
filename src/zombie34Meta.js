window.zombie34Meta = {
  walkDown: shambleFrames("down", [152,151,151,150], [
    [140,63,166,63], [138,64,164,64], [138,63,165,63], [136,64,163,64],
  ]),
  walkRight: shambleFrames("right", [128,129,124,134,129,124],
    [162,163,157,168,163,157].map(x => [x,53])),
  walkUp: shambleFrames("up", [153,154,155,155]),
  attack: shambleFrames("down", [152,152,153,154], [
    [139,62,165,62], [140,47,164,47], [138,67,165,67], [139,64,166,64],
  ], [1,1.05,0.96,0.98], "reach"),
  attackRight: shambleFrames("right", [147,155,110,143],
    [[186,53], [160,41], [183,55], [206,56]], [1,1.04,0.96,0.96], "reach"),
  attackUp: shambleFrames("up", [153,152,151,155], [], [1,1.02,1,0.93], "reach"),
  death: [
    { src: "./assets/zombie_34/frames/death-fall.webp", width: 202, height: 199, anchorX: 101, anchorY: 193 },
    { src: "./assets/zombie_34/frames/death-lie.webp", width: 290, height: 126, anchorX: 145, anchorY: 120 },
  ],
  spawn: {
    rise: shambleFrames("rise", [152,156,144,152], [
      [122,158,183,157], [131,110,181,109], [125,85,164,83], [135,73,169,72],
    ], [0.43,0.57,0.74,0.86]),
    head: { src: "./assets/zombie_34/frames/spawn-head.webp", width: 207, height: 158, anchorX: 104, anchorY: 152 },
    hole: { src: "./assets/zombie_34/frames/spawn-hole.webp", width: 290, height: 121, anchorX: 145, anchorY: 92 },
  },
};

function shambleFrames(dir, anchors, eyes = [], sizes = [], folder = "steps") {
  return anchors.map((anchorX, i) => ({
    src: "./assets/zombie_34/" + folder + "-" + dir + "/frame-" + i + ".webp",
    width: 304, height: 242, anchorX, anchorY: 232,
    eyes: eyes[i], poseScale: sizes[i] || 1,
  }));
}
