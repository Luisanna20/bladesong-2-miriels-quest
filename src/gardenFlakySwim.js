/* Free-swimming Flaky for the home garden pool. */
(function (root) {
  "use strict";

  const POOL_CLIP = { x: 1185, y: 220, rx: 244, ry: 132 };
  const SWIM_AREA = { x: 1185, y: 220, rx: 172, ry: 76 };

  function makeRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function createGardenFlakySwimmer(options = {}) {
    const random = makeRandom(options.seed || 0x464c414b);
    const flaky = {
      x: 1120,
      y: 220,
      dirX: 1,
      dirY: 0,
      elapsed: options.elapsed ?? 0,
      state: "swim",
      opacity: 1,
      diveCount: 0,
      vx: 24,
      vy: 0,
      targetX: 1320,
      targetY: 245,
      targetSpeed: 26,
      pauseTime: 0,
      courseChanges: 0,
      stroke: 0,
      view: "side",
      facing: 1,
    };

    function chooseTarget() {
      let point = null;
      for (let attempt = 0; attempt < 20; attempt += 1) {
        const angle = random() * Math.PI * 2;
        const radius = 0.22 + Math.sqrt(random()) * 0.72;
        point = {
          x: SWIM_AREA.x + Math.cos(angle) * SWIM_AREA.rx * radius,
          y: SWIM_AREA.y + Math.sin(angle) * SWIM_AREA.ry * radius,
        };
        if (Math.hypot(point.x - flaky.x, point.y - flaky.y) >= 105) break;
      }
      flaky.targetX = point.x;
      flaky.targetY = point.y;
      flaky.targetSpeed = 18 + random() * 15;
      flaky.courseChanges += 1;
    }

    function update(dt) {
      flaky.elapsed += dt;
      if (flaky.pauseTime > 0) {
        flaky.pauseTime = Math.max(0, flaky.pauseTime - dt);
        const coast = Math.exp(-dt * 3.4);
        flaky.vx *= coast;
        flaky.vy *= coast;
        if (flaky.pauseTime === 0) chooseTarget();
      } else {
        const dx = flaky.targetX - flaky.x;
        const dy = flaky.targetY - flaky.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 16) {
          if (random() < 0.34) flaky.pauseTime = 0.35 + random() * 0.85;
          else chooseTarget();
        } else {
          const desiredX = dx / distance * flaky.targetSpeed;
          const desiredY = dy / distance * flaky.targetSpeed;
          const turn = 1 - Math.exp(-dt * (1.15 + random() * 0.22));
          flaky.vx += (desiredX - flaky.vx) * turn;
          flaky.vy += (desiredY - flaky.vy) * turn;
        }
      }

      flaky.x += flaky.vx * dt;
      flaky.y += flaky.vy * dt;
      const normalizedX = (flaky.x - SWIM_AREA.x) / SWIM_AREA.rx;
      const normalizedY = (flaky.y - SWIM_AREA.y) / SWIM_AREA.ry;
      const edgeDistance = Math.hypot(normalizedX, normalizedY);
      if (edgeDistance > 0.96) {
        flaky.x = SWIM_AREA.x + normalizedX / edgeDistance * SWIM_AREA.rx * 0.95;
        flaky.y = SWIM_AREA.y + normalizedY / edgeDistance * SWIM_AREA.ry * 0.95;
        chooseTarget();
      }

      const speed = Math.hypot(flaky.vx, flaky.vy);
      if (speed > 0.8) {
        flaky.dirX = flaky.vx / speed;
        flaky.dirY = flaky.vy / speed;
      }
      // Keep the last heading while coasting. Separate thresholds prevent
      // alternating between profile and head-on poses on shallow turns.
      if (speed > 3) {
        const horizontal = Math.abs(flaky.dirX);
        if (horizontal > (flaky.view === "side" ? 0.58 : 0.72)) {
          flaky.view = "side";
          flaky.facing = Math.sign(flaky.dirX);
        } else {
          flaky.view = flaky.dirY < 0 ? "back" : "front";
        }
      }
      flaky.stroke = (flaky.stroke + dt * Math.min(1.2, speed / 30)) % 1;

      const divePhase = flaky.elapsed % 18;
      const diving = divePhase >= 12.2 && divePhase < 14.8;
      if (diving && flaky.state !== "dive") flaky.diveCount += 1;
      flaky.state = diving ? "dive" : "swim";
      if (diving) {
        const progress = (divePhase - 12.2) / 2.6;
        flaky.opacity = 0.22 + Math.abs(progress - 0.5) * 1.56;
      } else {
        flaky.opacity = 1;
      }
    }

    chooseTarget();
    return { flaky, update, poolClip: { ...POOL_CLIP }, route: { ...SWIM_AREA }, chooseTarget };
  }

  // Per-pose [draw size, horizontal anchor, crown height in the 256px cell].
  // The atlas packs outstretched and tucked flippers at different scales.
  const strokes = {
    side:  { row: 0, top: -18, poses: [[78,128,68],[80,128,60],[78,128,69],[80,128,72]] },
    front: { row: 1, top: -21, poses: [[42,127,6],[71,128,55],[62,128,39],[42,126,6]] },
    back:  { row: 2, top: -27, poses: [[66,128,6],[64,128,6],[66,128,6],[65,128,6]] },
  };

  function drawStroke(ctx, atlas, flaky, depth) {
    const { row, top, poses } = strokes[flaky.view];
    const index = Math.floor(flaky.stroke * 4);
    const [size, anchor, crown] = poses[index];
    const left = -anchor * size / 256;
    const upper = top - crown * size / 256;
    const waterline = 8 - depth * 38;
    const cut = Math.max(0, Math.min(size, waterline - upper));
    const split = cut * 256 / size;
    ctx.save();
    if (flaky.view === "side" && flaky.facing < 0) ctx.scale(-1, 1);
    if (cut > 0) ctx.drawImage(atlas, index * 256, row * 256, 256, split, left, upper, size, cut);
    ctx.globalAlpha *= 0.46 + depth * 0.54;
    if (cut < size) ctx.drawImage(atlas, index * 256, row * 256 + split, 256, 256 - split,
      left, upper + cut, size, size - cut);
    ctx.restore();
  }

  function drawGardenFlakySwimmer(ctx, image, flaky, camera, time, atlas) {
    if (!image?.complete || image.naturalWidth <= 0) return;
    const cellW = image.naturalWidth / 3;
    const cellH = image.naturalHeight / 2;
    const diving = flaky.state === "dive";
    let cell = 0;
    let mirror = false;
    if (diving) cell = 4;
    else if (Math.abs(flaky.dirX) >= Math.abs(flaky.dirY) * 0.55) {
      cell = 2;
      mirror = flaky.dirX < 0;
    }
    else cell = flaky.dirY < 0 ? 3 : 0;

    const sourceX = cell % 3 * cellW;
    const sourceY = Math.floor(cell / 3) * cellH;
    const x = flaky.x - camera.x;
    const y = flaky.y - camera.y;
    const routeAngle = Math.atan2(flaky.dirY, flaky.dirX);
    const animated = atlas?.complete && atlas.naturalWidth === 1024;
    const depth = diving ? Math.min(1, (1 - flaky.opacity) / 0.32) : 0;
    const effort = Math.min(1, Math.hypot(flaky.vx, flaky.vy) / 24);
    const bob = Math.sin(flaky.elapsed * 2.25) + effort * Math.sin(flaky.stroke * Math.PI * 2) * 1.3;
    const drawW = diving ? 68 : 88;
    const drawH = diving ? 68 : 88;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(POOL_CLIP.x - camera.x, POOL_CLIP.y - camera.y, POOL_CLIP.rx, POOL_CLIP.ry, 0, 0, Math.PI * 2);
    ctx.clip();

    if (depth < 1) {
      for (let index = 0; index < 3; index += 1) {
        const phase = (flaky.stroke + index / 3) % 1;
        const distance = 20 + phase * 52;
        const wakeX = x - flaky.dirX * distance;
        const wakeY = y - flaky.dirY * distance + 8;
        ctx.save();
        ctx.translate(wakeX, wakeY);
        ctx.rotate(routeAngle);
        ctx.globalAlpha = (1 - depth) * effort * 0.26 * Math.sin(phase * Math.PI);
        ctx.strokeStyle = "#b8eee5";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, 0, 7 + phase * 6, 10 + phase * 10, 0, Math.PI * 0.6, Math.PI * 1.4);
        ctx.stroke();
        ctx.restore();
      }
    }
    if (diving) {
      for (let index = 0; index < 5; index += 1) {
        const bubblePhase = (time * 0.55 + index * 0.19) % 1;
        ctx.globalAlpha = (1 - bubblePhase) * 0.42 * depth;
        ctx.strokeStyle = "#c9f3e9";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x + Math.sin(index * 2.1) * 22, y - bubblePhase * 32, 2 + index % 3, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.save();
    ctx.globalAlpha = flaky.opacity;
    ctx.translate(x, y + bob + depth * 6);
    ctx.imageSmoothingEnabled = true;
    if (animated) {
      ctx.globalAlpha = flaky.opacity * (1 - depth);
      drawStroke(ctx, atlas, flaky, depth);
      ctx.globalAlpha = flaky.opacity * depth;
    }
    if (mirror) ctx.scale(-1, 1);
    if (!diving) {
      ctx.beginPath();
      ctx.rect(-drawW / 2, -drawH / 2, drawW, drawH * 0.69);
      ctx.clip();
    }
    if (!animated || diving) ctx.drawImage(image, sourceX, sourceY, cellW, cellH, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();

    if (depth < 1) {
      ctx.globalAlpha = 0.32 * (1 - depth);
      ctx.strokeStyle = "#aee7dd";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(x, y + 8 + bob, (flaky.view === "side" ? 34 : 22) + 2 * effort, 5, 0, 0, Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }

  root.drawFlakyStroke = drawStroke;
  root.createGardenFlakySwimmer = createGardenFlakySwimmer;
  root.drawGardenFlakySwimmer = drawGardenFlakySwimmer;
})(globalThis);
