// Each pose has its own ground pivot and scale so raised hands and bent
// knees do not change the apparent size of the body.
function headmanStrip(name, poses) {
  return poses.map(([anchorX, poseScale = 0.96, anchorY = 262], index) => ({
    src: `./assets/headman_boss_34/${name === "hurt" && index === 1 ? "fall" : name}/frame-${index}.webp`,
    width: 352, height: 272, anchorX, anchorY, poseScale,
  }));
}

window.headmanBoss34Meta = {
  walkDown: headmanStrip("walkDown", [[161], [163], [158], [167]]),
  walkRight: headmanStrip("walkRight", [[155], [152,.97], [160], [154,.97]]),
  walkUp: headmanStrip("walkUp", [[178], [180], [173], [181]]),
  idle: headmanStrip("idle", [[161], [157,.93], [163], [161]]),
  knife: headmanStrip("knife", [[158], [161,1.05], [141,.91], [171]]),
  sweep: headmanStrip("sweep", [[211], [166,1.04], [213,.95], [152]]),
  slam: headmanStrip("slam", [[165], [177,1.25], [160,.82,247], [171,.93]]),
  ritual: headmanStrip("ritual", [[161], [177,1.06], [177,1.21], [171,1.21]]),
  hurt: headmanStrip("hurt", [[169,.93], [169,.89], [155,.73], [166,.69]]),
  fall: headmanStrip("fall", [[164], [169,.89], [145,.71], [178,.54,226]]),
};
