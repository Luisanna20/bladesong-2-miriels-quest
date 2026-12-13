(() => {
  const base = "./assets/generated/sprites/old_townsman_game_ready";
  // Lock the head to the same world position despite the changing arm span.
  function walk(dir, anchors, order) {
    return order.map(i => ({
      src: base + "/walk-" + dir + "/frame-" + i + ".webp",
      width: 172, height: 218, anchorX: anchors[i], anchorY: 210,
    }));
  }
  window.oldTownsmanTest34Meta = {
    down: walk("down", [86, 87, 85, 85, 87, 85], [0, 1, 2, 3, 5, 4]),
    right: walk("right", [80, 84, 88, 90, 84, 82], [0, 1, 2, 3, 4, 5]),
    up: walk("up", [90, 90, 83, 82, 88, 82], [0, 1, 2, 3, 4, 5]),
    idle: [112, 109, 111, 111].map((width, i) => ({
      src: base + "/frames/idle-" + i + ".webp",
      width, height: 212, anchorX: Math.round(width / 2), anchorY: 206,
    })),
  };
})();
