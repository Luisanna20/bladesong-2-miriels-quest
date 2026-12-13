(function () {
  // The offset tracks the planted boots, even when an arm extends outside the stance.
  function row(name, anchors, scales, eyes = [], floors = []) {
    return anchors.map((anchorX, i) => ({
      src: "./assets/boss_armored_zombie_34/" + name + "/frame-" + i + ".webp",
      width: 384, height: 284, anchorX, anchorY: floors[i] ?? 273,
      poseScale: scales[i], eyes: eyes[i],
    }));
  }
  const walkDown = row("walkDown", [197,196,195,195], [.91,.92,.91,.92], [
    [184,76,209,76],[183,77,209,77],[183,76,208,76],[182,77,208,77],
  ]);
  const walkUp = row("walkUp", [192,192,192,192], [.91,.92,.91,.92]);
  const walkRight = row("profile", [213,222,222,215,222,221], [.91,.92,.91,.91,.92,.91],
    [172,182,182,175,182,180].map(x => [x,74]));
  const attack = row("attackDown", [194,191,170,181], [.90,1.16,.9,.89], [
    [181,74,207,74],[179,115,200,115],[153,78,181,78],[179,81,207,81],
  ]);
  const attackRight = row("attackRight", [175,189,120,125], [.9,1.13,.91,.89], [
    [221,79],[229,110],[200,78],[247,87],
  ]);
  const attackUp = row("attackUp", [174,186,156,161], [.91,1.15,.9,.88]);
  const block = row("guardDown", [197,192,194,201], [.85,.91,.9,.82], [
    [188,80,214,80],[181,69,204,69],[186,46,206,39],[189,91,215,91],
  ]);
  const blockRight = row("guardRight", [184,188,189,176], [.88,.9,.9,.85], [
    [246,78],[224,76],[172,37],[249,81],
  ]);
  const blockUp = row("guardUp", [170,183,187,183], [.87,.94,.89,.84]);
  const summon = row("summon", [191,194,194,192], [.91,.96,.99,1.12], [
    [177,70,203,70],[181,67,205,67],[182,76,205,76],[180,96,201,96],
  ], [273,259,259,258]);
  const death = row("fall", [192,192,190,192], [.92,.79,.65,.72], [
    [177,75,204,75],[184,83,215,83],[169,100,207,100],
  ]);
  window.bossZombie34Meta = { walkDown, walkRight, walkUp, attack, attackRight, attackUp,
    block, blockRight, blockUp, summon, death };
})();
