window.arcaneKnight34Meta = (() => {
  const strip = (name, poses) => poses.map(([anchorX, poseScale = 1, anchorY = 326], i) => ({
    src: `./assets/arcane_knight_34/${name}/frame-${i}.webp`,
    width: 448, height: 336, anchorX, anchorY, poseScale,
  }));
  return {
    walkDown: strip("walkDown", [[229],[229],[229],[229]]),
    walkRight: strip("walkRight", [[254,0.96],[254,0.96],[254,0.96],[254,0.96]]),
    walkUp: strip("walkUp", [[237],[237],[237],[237]]),
    attackDown: strip("attackDown", [[230],[226,1.09],[213,1.03],[230]]),
    attackRight: strip("attackRight", [[254,0.96],[229,1.15],[174,0.98],[254,0.96]]),
    attackUp: strip("attackUp", [[237],[221,1.16],[180,1.04],[237]]),
    ritual: strip("ritual", [[230],[223,1.11],[232,1.13],[222,1.11]]),
    web: strip("web", [[229],[235],[236],[235]]),
    fall: strip("fall", [[230],[229,0.88],[212,0.66],[223,0.73,300]]),
  };
})();
