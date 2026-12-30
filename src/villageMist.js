/* Drifting mist. A soft mask marks where the painting already has fog, and two
   seamless noise layers slide through it at different speeds. */
(function (root) {
  "use strict";
  const CELL = 4, TILE_W = 256, TILE_H = 128, TAU = Math.PI * 2;

  function noiseTile(seed, low, high, rgb) {
    const values = new Float32Array(TILE_W * TILE_H);
    let state = seed >>> 0;
    const random = () => (state = Math.imul(state, 1664525) + 1013904223 >>> 0) / 4294967296;
    const smooth = v => v * v * (3 - 2 * v);
    let total = 0;
    for (const [cols, rows, weight] of [[4, 4, .8], [8, 8, .7], [16, 16, .5], [32, 32, .24]]) {
      const lattice = Float32Array.from({ length: cols * rows }, random);
      total += weight;
      for (let y = 0; y < TILE_H; y++) {
        const v = y * rows / TILE_H, row = Math.floor(v), fy = smooth(v - row);
        const top = row * cols, bottom = (row + 1) % rows * cols;
        for (let x = 0; x < TILE_W; x++) {
          const u = x * cols / TILE_W, col = Math.floor(u), fx = smooth(u - col), next = (col + 1) % cols;
          const a = lattice[top + col] + (lattice[top + next] - lattice[top + col]) * fx;
          const b = lattice[bottom + col] + (lattice[bottom + next] - lattice[bottom + col]) * fx;
          values[y * TILE_W + x] += (a + (b - a) * fy) * weight;
        }
      }
    }
    const tile = document.createElement("canvas");
    tile.width = TILE_W;
    tile.height = TILE_H;
    const c = tile.getContext("2d");
    const pixels = c.createImageData(TILE_W, TILE_H);
    values.forEach((value, i) => {
      const n = smooth(Math.max(0, Math.min(1, (value / total - low) / (high - low))));
      pixels.data.set([...rgb, Math.round(255 * n)], i * 4);
    });
    c.putImageData(pixels, 0, 0);
    return tile;
  }

  root.createVillageMist = function (mask, width, height) {
    let layer, tiles;
    function cover(c, tile, x, y) {
      x = ((x % TILE_W) + TILE_W) % TILE_W;
      y = ((y % TILE_H) + TILE_H) % TILE_H;
      for (let top = -y; top < layer.height; top += TILE_H) {
        for (let left = -x; left < layer.width; left += TILE_W) c.drawImage(tile, left, top);
      }
    }
    return function draw(ctx, camera, viewW, viewH, time) {
      if ("complete" in mask && (!mask.complete || !mask.naturalWidth)) return;
      if (!layer) {
        layer = document.createElement("canvas");
        layer.width = Math.ceil(viewW / CELL) + 2;
        layer.height = Math.ceil(viewH / CELL) + 2;
        tiles = [noiseTile(71, .38, .66, [46, 92, 124]), noiseTile(1907, .43, .68, [78, 128, 158])];
      }
      const left = Math.floor(camera.x / CELL), top = Math.floor(camera.y / CELL);
      const c = layer.getContext("2d");
      c.globalCompositeOperation = "source-over";
      c.clearRect(0, 0, layer.width, layer.height);
      c.globalAlpha = .62 + .1 * Math.sin(time * .31);
      cover(c, tiles[0], left - time * 4.6, top + 3 * Math.sin(time * .17));
      c.globalAlpha = .4 + .1 * Math.sin(time * .23 + 2);
      cover(c, tiles[1], left + time * 2.7 + 90, top + 40 - 4 * Math.sin(time * .13 * TAU / 6));
      c.globalAlpha = 1;
      c.globalCompositeOperation = "destination-in";
      c.drawImage(mask, -left, -top, width / CELL, height / CELL);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(layer, left * CELL - Math.round(camera.x), top * CELL - Math.round(camera.y),
        layer.width * CELL, layer.height * CELL);
      ctx.restore();
    };
  };
})(globalThis);
