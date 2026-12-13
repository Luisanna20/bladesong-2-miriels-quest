window.deathKnight34Meta = (() => {
  const strip = (name, poses) => poses.map(([anchorX, poseScale = 1, anchorY = 326], i) => ({
    src: `./assets/death_knight_34/${name}/frame-${i}.webp`,
    width: 448, height: 336, anchorX, anchorY, poseScale,
  }));
  return {
    walkDown: strip("walkDown", [[260,0.93],[260,0.93],[260,0.93],[260,0.93]]),
    walkRight: strip("walkRight", [[193,0.94],[202,0.94],[208,0.94],[203,0.94]]),
    walkUp: strip("walkUp", [[195,0.98],[195,0.98],[195,0.98],[195,0.98]]),
    attackDown: strip("attackDown", [[260,0.93],[202,1.16],[225,0.89],[185,0.91]]),
    attackRight: strip("attackRight", [[215,0.94],[235,1.16],[156,1.05],[146,1.05]]),
    attackUp: strip("attackUp", [[190,0.97],[193,1.15],[187,0.99],[170,1.01]]),
    rush: strip("rush", [[178,0.87],[163,0.84],[178,0.87],[170,0.84]]),
    brace: strip("brace", [[260,0.93],[253,0.88],[245,0.83],[222,0.77]]),
    fall: strip("fall", [[265,0.93],[248,0.74],[244,0.72],[224,0.71,296]]),
  };
})();
