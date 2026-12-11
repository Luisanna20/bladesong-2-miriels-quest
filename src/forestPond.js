/* Animated water and ambient mallard for the forest1 pond. */
(function (root) {
  "use strict";

  const POND = { x: 0, y: 556, w: 720, h: 385 };
  const LOOP_SECONDS = 20;

  function smoothstep(value) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  }

  function pondPath(ctx) {
    ctx.beginPath();
    ctx.moveTo(91, 681);
    ctx.bezierCurveTo(151, 622, 287, 590, 408, 599);
    ctx.bezierCurveTo(523, 607, 601, 669, 628, 752);
    ctx.bezierCurveTo(646, 806, 635, 851, 594, 884);
    ctx.bezierCurveTo(530, 917, 393, 924, 277, 902);
    ctx.bezierCurveTo(174, 883, 107, 827, 78, 755);
    ctx.bezierCurveTo(68, 727, 72, 704, 91, 681);
    ctx.closePath();
  }

  function createForestPondRenderer(background, duckSheet, exactPondLayer) {
    const waterLayer = document.createElement("canvas");
    waterLayer.width = POND.w;
    waterLayer.height = POND.h;
    const water = waterLayer.getContext("2d");

    const mask = document.createElement("canvas");
    mask.width = POND.w;
    mask.height = POND.h;
    const maskCtx = mask.getContext("2d");
    maskCtx.translate(-POND.x, -POND.y);
    maskCtx.filter = "blur(3px)";
    maskCtx.fillStyle = "white";
    pondPath(maskCtx);
    maskCtx.fill();
    let exactMaskApplied = false;

    function applyExactMaskWhenReady() {
      if (exactMaskApplied || !exactPondLayer?.complete || exactPondLayer.naturalWidth <= 0) return;
      maskCtx.setTransform(1, 0, 0, 1, 0, 0);
      maskCtx.filter = "none";
      maskCtx.clearRect(0, 0, POND.w, POND.h);
      maskCtx.drawImage(
        exactPondLayer,
        POND.x,
        POND.y,
        POND.w,
        POND.h,
        0,
        0,
        POND.w,
        POND.h,
      );
      exactMaskApplied = true;
    }

    function drawWater(ctx, time) {
      if (!background?.complete || background.naturalWidth <= 0) return;
      applyExactMaskWhenReady();
      const phase = (time % 11) / 11 * Math.PI * 2;
      water.clearRect(0, 0, POND.w, POND.h);
      water.imageSmoothingEnabled = true;
      for (let worldY = POND.y; worldY < POND.y + POND.h; worldY += 3) {
        const depth = (worldY - POND.y) / POND.h;
        const dx = Math.sin(worldY * 0.057 + phase * 3) * (0.6 + depth * 1.2)
          + Math.sin(worldY * 0.103 - phase * 2) * 0.55;
        const dy = Math.sin(worldY * 0.041 - phase * 2) * 0.65;
        water.drawImage(
          background,
          POND.x,
          worldY + dy,
          POND.w,
          3,
          dx,
          worldY - POND.y,
          POND.w,
          3,
        );
      }
      water.globalCompositeOperation = "destination-in";
      water.drawImage(mask, 0, 0);
      water.globalCompositeOperation = "source-over";
      ctx.drawImage(waterLayer, POND.x, POND.y);

      ctx.save();
      pondPath(ctx);
      ctx.clip();
      const rippleCenters = [[275, 736], [399, 666], [493, 756], [350, 838]];
      for (let index = 0; index < rippleCenters.length; index += 1) {
        const progress = ((time / 3.4 + index / rippleCenters.length) % 1 + 1) % 1;
        const [x, y] = rippleCenters[index];
        ctx.beginPath();
        ctx.ellipse(x, y, 8 + progress * 30, 3 + progress * 10, -0.08, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 226, 213, ${0.075 * Math.sin(progress * Math.PI)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    }

    function duckPose(time) {
      const cycle = ((time % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS;
      if (cycle < 8) {
        const progress = smoothstep(cycle / 8);
        return { x: 218 + progress * 310, y: 754 + Math.sin(cycle * 0.72) * 12, cell: 0, direction: 1 };
      }
      if (cycle < 10) {
        return { x: 528, y: 748, cell: 2, direction: 0 };
      }
      if (cycle < 18) {
        const progress = smoothstep((cycle - 10) / 8);
        return { x: 528 - progress * 310, y: 754 + Math.sin(cycle * 0.72) * 12, cell: 1, direction: -1 };
      }
      return { x: 218, y: 750, cell: 3, direction: 0 };
    }

    function drawDuck(ctx, time) {
      if (!duckSheet?.complete || duckSheet.naturalWidth <= 0) return;
      const duck = duckPose(time);
      const bob = Math.sin(time * 2.6);
      const cellW = duckSheet.naturalWidth / 2;
      const cellH = duckSheet.naturalHeight / 2;
      const sourceX = duck.cell % 2 * cellW;
      const sourceY = Math.floor(duck.cell / 2) * cellH;
      const drawW = 38;
      const drawH = 26;

      ctx.save();
      pondPath(ctx);
      ctx.clip();

      if (duck.direction !== 0) {
        const wakeX = duck.x - duck.direction * 13;
        for (let index = 0; index < 3; index += 1) {
          ctx.beginPath();
          ctx.ellipse(
            wakeX - duck.direction * index * 8,
            duck.y + 5,
            7 + index * 4,
            1.5 + index,
            0,
            duck.direction > 0 ? Math.PI * 0.62 : Math.PI * 1.62,
            duck.direction > 0 ? Math.PI * 1.38 : Math.PI * 0.38,
          );
          ctx.strokeStyle = `rgba(183, 235, 222, ${0.24 - index * 0.055})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(
        duckSheet,
        sourceX,
        sourceY,
        cellW,
        cellH,
        duck.x - drawW / 2,
        duck.y - drawH / 2 + bob,
        drawW,
        drawH,
      );

      // A thin moving waterline settles the sprite into the pond surface.
      ctx.beginPath();
      ctx.ellipse(duck.x, duck.y + 5 + bob, 16, 3, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(160, 224, 211, 0.34)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    function draw(ctx, time) {
      drawWater(ctx, time);
      drawDuck(ctx, time);
    }

    return {
      draw,
      duckPose,
      pondBounds: { ...POND },
      loopSeconds: LOOP_SECONDS,
      usesExactMask: () => exactMaskApplied,
    };
  }

  root.createForestPondRenderer = createForestPondRenderer;
})(globalThis);
