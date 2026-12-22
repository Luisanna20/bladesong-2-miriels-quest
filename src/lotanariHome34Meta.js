// Built by exports/lotanari-ik (front v4, back v5, side v6); drawn 1:1 in the garden.
window.lotanariHome34Meta = (() => {
  const frame = (name) => ({
    src: "./assets/lotanari_home_34/walk-ik/" + name + ".webp?v=3",
    width: 100, height: 144, anchorX: 50, anchorY: 131, scale: 1
  });
  // Seated on the garden bench (exports/lotanari-ik/bench); the tossed dagger is a separate sprite.
  const seated = (name) => ({ src: "./assets/lotanari_home_34/bench/" + name + ".webp?v=1", width: 100, height: 130, anchorX: 50, anchorY: 126, scale: 1 });
  // Beach ball with Flaky (exports/lotanari-ik/volley). Width and height match the walking frames, so her shadow keeps its size.
  const volley = (name) => ({ src: "./assets/lotanari_home_34/volley/" + name + ".webp?v=1", width: 100, height: 144, anchorX: 62, anchorY: 137, scale: 1 });
  const dagger = (i) => ({ src: "./assets/lotanari_home_34/bench/knife-" + i + ".webp?v=1", width: 48, height: 48, anchorX: 24, anchorY: 24, scale: 1 });
  return Object.assign(Object.fromEntries(["down", "up", "left", "right"].flatMap((dir) => [
    [dir, [frame("idle-" + dir)]],
    ["walk_" + dir, Array.from({ length: 8 }, (_, i) => frame(dir + "-" + i))]
  ])), Object.fromEntries(["hold", "blink", "throw", "catch", "inspect"].map((name) => ["bench_" + name, [seated(name)]])),
  Object.fromEntries(["ready", "hold", "serve", "bump", "set", "lunge", "cheer", "oops"].map((name) => ["volley_" + name, [volley(name)]])),
  { bench_dagger: Array.from({ length: 24 }, (_, i) => dagger(i)) });
})();
