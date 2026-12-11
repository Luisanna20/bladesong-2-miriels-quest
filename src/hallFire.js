/* Canvas animation of the hall's original pixel-art fire texture. */
(function (root) {
  "use strict";

  const FIRE_X = 400;
  const FIRE_Y = 224;
  const FIRE_W = 72;
  const FIRE_H = 88;

  function fract(value) {
    return value - Math.floor(value);
  }

  function imageReady(image) {
    return image?.complete && image.naturalWidth > 0;
  }

  function createHallFireRenderer(frames) {
    const source = document.createElement("canvas");
    source.width = FIRE_W;
    source.height = FIRE_H;
    const sourceCtx = source.getContext("2d");

    const warped = document.createElement("canvas");
    warped.width = FIRE_W;
    warped.height = FIRE_H;
    const fire = warped.getContext("2d");

    function drawSparks(time) {
      for (let index = 0; index < 7; index += 1) {
        const life = fract(time * (0.38 + index * 0.027) + index * 0.193);
        if (life < 0.34 || life > 0.9) continue;
        const fade = Math.sin((life - 0.34) / 0.56 * Math.PI);
        const x = 34 + Math.sin(time * 2.8 + index * 2.1) * (2 + life * 4);
        const y = 72 - life * 48;
        fire.globalAlpha = Math.max(0, fade) * 0.72;
        fire.fillStyle = index % 3 === 0 ? "#ffd86b" : "#ef7621";
        fire.fillRect(Math.round(x), Math.round(y), 1, 1);
      }
    }

    function draw(ctx, time) {
      const available = frames?.filter(imageReady) || [];
      if (available.length === 0) return;

      sourceCtx.clearRect(0, 0, FIRE_W, FIRE_H);
      sourceCtx.imageSmoothingEnabled = false;
      const frame = available[Math.floor(time * 4.5) % available.length];
      sourceCtx.drawImage(frame, 0, 0, FIRE_W, FIRE_H);

      fire.clearRect(0, 0, FIRE_W, FIRE_H);
      fire.imageSmoothingEnabled = false;
      // Bend the original pixels in narrow strips. Movement increases toward the tips.
      for (let y = 4; y < FIRE_H; y += 2) {
        const heightFactor = 1 - y / FIRE_H;
        const dx = Math.sin(time * 5.2 + y * 0.19) * heightFactor * 2.2
          + Math.sin(time * 8.1 - y * 0.11) * heightFactor * 0.8;
        const dy = Math.sin(time * 4.1 + y * 0.07) * heightFactor * 0.65;
        fire.drawImage(source, 0, y, FIRE_W, 2, Math.round(dx), Math.round(y + dy), FIRE_W, 2);
      }
      drawSparks(time);
      fire.globalAlpha = 1;

      ctx.save();
      const pulse = 0.82 + Math.sin(time * 3.6) * 0.1 + Math.sin(time * 7.3) * 0.04;
      const glow = ctx.createRadialGradient(435, 275, 9, 435, 275, 79);
      glow.addColorStop(0, `rgba(255, 133, 37, ${0.085 * pulse})`);
      glow.addColorStop(0.5, `rgba(255, 96, 23, ${0.035 * pulse})`);
      glow.addColorStop(1, "rgba(255, 86, 20, 0)");
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = glow;
      ctx.fillRect(356, 196, 158, 158);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(warped, FIRE_X, FIRE_Y);
      ctx.restore();
    }

    return { draw, bounds: { x: FIRE_X, y: FIRE_Y, w: FIRE_W, h: FIRE_H } };
  }

  root.createHallFireRenderer = createHallFireRenderer;
})(globalThis);
