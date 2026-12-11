/* Exact-mask animated water beneath the Annuminas bridge. */
(function (root) {
  "use strict";

  const BOUNDS = { x: 1270, y: 670, w: 402, h: 271 };

  function createStreetRiverRenderer(background, exactMask) {
    const layer = document.createElement("canvas");
    layer.width = BOUNDS.w;
    layer.height = BOUNDS.h;
    const water = layer.getContext("2d");
    const mask = document.createElement("canvas");
    mask.width = BOUNDS.w;
    mask.height = BOUNDS.h;
    const maskContext = mask.getContext("2d");

    function refreshMask() {
      if (!exactMask?.complete || exactMask.naturalWidth <= 0) return false;
      maskContext.clearRect(0, 0, BOUNDS.w, BOUNDS.h);
      maskContext.drawImage(
        exactMask,
        BOUNDS.x, BOUNDS.y, BOUNDS.w, BOUNDS.h,
        0, 0, BOUNDS.w, BOUNDS.h,
      );
      return true;
    }

    function draw(ctx, time) {
      if (!background?.complete || background.naturalWidth <= 0 || !refreshMask()) return;
      const phase = time * Math.PI * 0.42;
      water.clearRect(0, 0, BOUNDS.w, BOUNDS.h);
      water.imageSmoothingEnabled = true;
      for (let localY = 0; localY < BOUNDS.h; localY += 3) {
        const worldY = BOUNDS.y + localY;
        const drift = Math.sin(localY * 0.085 - phase * 2.4) * 1.05
          + Math.sin(localY * 0.031 - phase * 1.15) * 0.55;
        water.drawImage(
          background,
          BOUNDS.x,
          worldY,
          BOUNDS.w,
          3,
          drift,
          localY,
          BOUNDS.w,
          3,
        );
      }
      for (let index = 0; index < 8; index += 1) {
        const progress = ((time * 0.16 + index / 8) % 1 + 1) % 1;
        const x = 24 + (index % 5) * 86 + Math.sin(time * 0.7 + index) * 7;
        const y = -18 + progress * (BOUNDS.h + 42);
        water.beginPath();
        water.moveTo(x - 20, y + 2);
        water.quadraticCurveTo(x, y - 3, x + 24, y + 2);
        water.strokeStyle = `rgba(128, 208, 220, ${0.08 + 0.05 * Math.sin(progress * Math.PI)})`;
        water.lineWidth = 1.2;
        water.stroke();
      }
      water.globalCompositeOperation = "destination-in";
      water.drawImage(mask, 0, 0);
      water.globalCompositeOperation = "source-over";
      ctx.drawImage(layer, BOUNDS.x, BOUNDS.y);
    }

    return { draw, bounds: { ...BOUNDS } };
  }

  root.createStreetRiverRenderer = createStreetRiverRenderer;
})(globalThis);
