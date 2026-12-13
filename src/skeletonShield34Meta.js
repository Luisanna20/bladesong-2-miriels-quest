window.skeletonShield34Meta = (() => {
  // Ground pivots and scale compensate for overhead poses and collapse.
  const strip = (name, poses) => poses.map(([anchorX, poseScale = 1, anchorY = 262], i) => ({
    src: `./assets/skeleton_shield_34/${name}/frame-${i}.webp`,
    width: 352, height: 272, anchorX, anchorY, poseScale,
  }));
  return {
    walkDown: strip("walkDown", [[177],[177],[177],[177]]),
    walkRight: strip("walkRight", [[172],[152],[173],[149]]),
    walkUp: strip("walkUp", [[170],[170],[170],[170]]),
    attackDown: strip("attackDown", [[180],[173,1.15],[183],[187]]),
    attackRight: strip("attackRight", [[158],[180,1.17],[120],[160]]),
    attackUp: strip("attackUp", [[170],[171,1.15],[148],[156]]),
    blockDown: strip("blockDown", [[180],[193],[202,0.91],[190]]),
    blockRight: strip("blockRight", [[159],[139],[146,0.89],[158]]),
    blockUp: strip("blockUp", [[170],[165],[155,0.91],[166]]),
    death: strip("death", [[180],[178,0.96],[174,0.75],[177,0.79,232]]),
  };
})();
