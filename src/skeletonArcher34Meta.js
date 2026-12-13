window.skeletonArcher34Meta = (() => {
  // Ground pivots and scale compensate for overhead poses and collapse.
  const strip = (name, poses) => poses.map(([anchorX, poseScale = 1, anchorY = 262], i) => ({
    src: `./assets/skeleton_archer_34/${name}/frame-${i}.webp`,
    width: 352, height: 272, anchorX, anchorY, poseScale,
  }));
  return {
    walkDown: strip("walkDown", [[154,1.02],[149,1],[155,1.02],[151,1]]),
    walkRight: strip("walkRight", [[165],[164],[166],[167]]),
    walkUp: strip("walkUp", [[177],[177],[176],[177]]),
    attackDown: strip("attackDown", [[164,1.06],[160,1.06],[162,1.06],[171,1.06]]),
    attackRight: strip("attackRight", [[145],[151,1.05],[151,1.05],[153,1.05]]),
    attackUp: strip("attackUp", [[185],[193,1.06],[198,1.06],[190,1.06]]),
    death: strip("death", [[177],[174,0.97],[158,0.77],[175,0.78,225]]),
  };
})();
