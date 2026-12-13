window.mainNecromancer34Meta = (() => {
  // Register the torso instead of centering the trailing smoke or raised hands.
  const strip = (group, anchors) => anchors.map(([anchorX, poseScale = .91, anchorY = 316], i) => ({
    src: `./assets/main_necromancer_34/${group}/frame-${i}.webp`,
    width: 400, height: 336, anchorX, anchorY, poseScale,
  }));
  return {
    rise: strip("rise", [[200,.73],[200,.73],[200,.81],[200,.91]]),
    hoverDown: strip("hoverDown", [[204],[204],[200],[196]]),
    hoverRight: strip("hoverRight", [[231],[232],[230],[224]]),
    hoverUp: strip("hoverUp", [[206],[207],[207],[202]]),
    spearDown: strip("spearDown", [[195],[198],[204],[197]]),
    spearRight: strip("spearRight", [[211],[219],[199],[222]]),
    spearUp: strip("spearUp", [[198],[193],[183],[198]]),
    grave: strip("grave", [[199],[199],[200,1],[200]]),
    burst: strip("burst", [[199],[199],[200],[199]]),
    drain: strip("drain", [[200],[202],[201],[200]]),
    stun: strip("stun", [[200],[201],[204,.88],[201]]),
    death: strip("death", [[199],[201,.91],[201,.83],[200,.73,299]]),
  };
})();
