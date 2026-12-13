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
    let surface;
    function drawWater(ctx, time) {
      if (!exactPondLayer?.complete || !exactPondLayer.naturalWidth) return;
      surface ??= root.createSceneWater(exactPondLayer, false);
      surface(ctx, time);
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

      // Each ripple stays where the duck made it and spreads as the bird moves.
      for (let index = 0; index < 5; index++) {
        const age = (time + index * 0.36) % 1.8;
        const origin = duckPose(time - age);
        const p = age / 1.8;
        const moving = origin.direction !== 0;
        const angle = origin.direction > 0 ? Math.PI : 0;
        const arc = moving ? 1.32 : Math.PI;
        ctx.beginPath();
        ctx.ellipse(origin.x - origin.direction * 9, origin.y + 5,
          6 + 25 * p, 2 + 10 * p, 0, angle - arc, angle + arc);
        ctx.strokeStyle = "#b7ebde";
        ctx.globalAlpha = (moving ? 0.33 : 0.19) * Math.sin(p * Math.PI);
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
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
      usesExactMask: () => Boolean(surface),
    };
  }

  root.createForestPondRenderer = createForestPondRenderer;
})(globalThis);
