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

      // Curved sailed-path double-arm V-wake sampled along the duck's real historical trajectory.
      const WAKE_SECONDS = 2.6;
      const WAKE_SAMPLES = 22;
      const samples = [];
      for (let i = 0; i <= WAKE_SAMPLES; i += 1) {
        const age = (i / WAKE_SAMPLES) * WAKE_SECONDS;
        const p = duckPose(time - age);
        const pPrev = duckPose(time - age - 0.08);
        const vx = (p.x - pPrev.x) / 0.08;
        const vy = (p.y - pPrev.y) / 0.08;
        const spd = Math.hypot(vx, vy);
        const dx = spd > 0.4 ? vx / spd : (p.direction || 1);
        const dy = spd > 0.4 ? vy / spd : 0;
        samples.push({
          x: p.x - dx * 7,
          y: p.y + 6 - dy * 3,
          nx: -dy,
          ny: dx,
          age,
          speed: Math.min(1, spd / 42),
          moving: p.direction !== 0,
        });
      }

      ctx.save();
      ctx.lineCap = "round";
      for (let i = 0; i < samples.length - 1; i += 1) {
        const s0 = samples[i];
        const s1 = samples[i + 1];
        if (!s0.moving && !s1.moving) continue;
        const u0 = s0.age / WAKE_SECONDS;
        const u1 = s1.age / WAKE_SECONDS;
        const uMid = (u0 + u1) * 0.5;
        const env = Math.sin(Math.min(1, uMid * 5.5) * Math.PI * 0.5)
          * Math.pow(1 - uMid, 1.3)
          * Math.max(s0.speed, s1.speed);
        if (env < 0.02) continue;

        // Soft center wash
        ctx.globalAlpha = env * 0.16;
        ctx.strokeStyle = "#88d4c8";
        ctx.lineWidth = 3 + uMid * 5;
        ctx.beginPath();
        ctx.moveTo(s0.x, s0.y);
        ctx.lineTo(s1.x, s1.y);
        ctx.stroke();

        // Twin curved foam V-arms
        const w0 = 4.5 + Math.pow(u0, 0.78) * 18;
        const w1 = 4.5 + Math.pow(u1, 0.78) * 18;
        for (const side of [-1, 1]) {
          const foamBreak = 0.68 + 0.32 * Math.sin(time * 3.5 - uMid * 10 + side * 1.4);
          ctx.globalAlpha = env * 0.55 * foamBreak;
          ctx.strokeStyle = uMid < 0.4 ? "#daf8f0" : "#a8e3d7";
          ctx.lineWidth = Math.max(0.8, 1.65 - uMid * 0.75);
          ctx.beginPath();
          ctx.moveTo(s0.x + s0.nx * side * w0, s0.y + s0.ny * side * w0 * 0.55);
          ctx.lineTo(s1.x + s1.nx * side * w1, s1.y + s1.ny * side * w1 * 0.55);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Gentle resting concentric ripples while the duck pauses to drink or preen.
      if (duck.direction === 0) {
        for (let index = 0; index < 3; index += 1) {
          const p = ((time * 0.55 + index / 3) % 1 + 1) % 1;
          ctx.beginPath();
          ctx.ellipse(duck.x, duck.y + 6, 8 + 20 * p, 3 + 8 * p, 0, 0, Math.PI * 2);
          ctx.strokeStyle = "#bcece1";
          ctx.globalAlpha = 0.28 * Math.sin(p * Math.PI);
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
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

      // A thin moving waterline & soft foam collar settles the sprite into the pond surface.
      ctx.beginPath();
      ctx.ellipse(duck.x, duck.y + 5.5 + bob, 16, 3.2, 0, 0.08 * Math.PI, 0.92 * Math.PI);
      ctx.strokeStyle = "rgba(202, 245, 236, 0.46)";
      ctx.lineWidth = 1.6;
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
