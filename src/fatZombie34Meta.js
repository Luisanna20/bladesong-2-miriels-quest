// Each pose is registered to the feet. Projecting limbs change the bounding box,
// so the pivot and helmet scale are specified separately for each frame.
(function () {
  function row(name, pivots, scales, eyes = []) {
    return pivots.map((anchorX, i) => ({
      src: "./assets/fat_zombie_34/" + name + "/frame-" + i + ".webp",
      width: 336, height: 240, anchorX, anchorY: 230,
      poseScale: scales[i], eyes: eyes[i],
    }));
  }
  const walkDown = row("walkDown", [168,169,168,168], [.92,.94,.92,.94], [
    [156,68,183,68], [157,66,184,66], [154,68,181,68], [155,66,181,66],
  ]);
  const walkRight = row("walkRight", [146,148,146,148], [.92,.94,.92,.94], [
    [186,54], [182,50], [185,54], [186,50],
  ]);
  const walkUp = row("walkUp", [174,172,172,174], [.92,.94,.92,.94]);
  const attack = row("attackDown", [168,164,149,163], [.77,1.10,.85,.92], [
    [152,82,185,82], [158,91,182,91], [153,75,183,75], [153,66,181,66],
  ]);
  const attackRight = row("attackRight", [147,163,115,139], [.84,1.12,.91,.93], [
    [220,64], [189,91], [195,57], [196,58],
  ]);
  const attackUp = row("attackUp", [176,171,139,174], [.88,1.01,.9,.94]);
  const block = row("guardDown", [163,165,165,166], [.87,.89,.87,.89], [
    [154,76,184,76], [154,76,184,76], [154,76,184,76], [155,76,184,76],
  ]);
  const blockRight = row("guardRight", [143,143,141,143], [.85,.87,.85,.87], [
    [204,61], [200,61], [210,61], [201,60],
  ]);
  const blockUp = row("guardUp", [173,175,175,174], [.86,.88,.86,.88]);
  const rise = row("rise", [166,164,164,165], [.48,.59,.75,.92], [
    [140,145,192,145], [141,105,185,105], [149,84,186,84], [156,70,184,70],
  ]);
  const death = row("fall", [166,164,181,185], [.92,.81,.73,.86], [
    [151,66,180,66], [152,74,183,74], [169,99,199,99],
  ]);
  window.fatZombie34Meta = {
    walkDown, walkRight, walkUp, attack, attackRight, attackUp,
    block, blockRight, blockUp, death,
    spawn: { rise, head: rise[0], hole: {
      src: "./assets/fat_zombie_34/frames/spawn-hole.webp",
      width: 202, height: 109, anchorX: 101, anchorY: 84,
    } },
  };
})();
