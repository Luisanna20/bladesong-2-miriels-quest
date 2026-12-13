window.peasantHome34Meta = {
  down: [
    {
      src: "./assets/peasant_home_34/frames/down-0.webp",
      width: 357,
      height: 785,
      anchorX: 178,
      anchorY: 781,
      scale: 0.3,
    },
  ],
  right: [
    {
      src: "./assets/peasant_home_34/frames/right-0.webp",
      width: 197,
      height: 765,
      anchorX: 98,
      anchorY: 761,
      scale: 0.3,
    },
  ],
  up: [
    {
      src: "./assets/peasant_home_34/frames/up-0.webp",
      width: 358,
      height: 767,
      anchorX: 179,
      anchorY: 763,
      scale: 0.3,
    },
  ],
};

for (const [dir, anchors] of Object.entries({
  right: [134, 115, 125, 123, 122, 131],
  up: [126, 122, 122, 124, 124, 120],
})) {
  window.peasantHome34Meta["walk_" + dir] = anchors.map((anchorX, i) => ({
    src: "./assets/peasant_home_34/walk-" + dir + "/frame-" + i + ".webp",
    width: 242, height: 392, anchorX, anchorY: 383, scaleFactor: 2,
  }));
}
