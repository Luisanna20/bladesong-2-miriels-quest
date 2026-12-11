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

  function drawGardenFlakySwimmer(ctx, image, flaky, camera, time) {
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
    const bob = diving ? 2 : Math.sin(time * 2.25) * 2;
    const drawW = diving ? 68 : 88;
    const drawH = diving ? 68 : 88;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(POOL_CLIP.x - camera.x, POOL_CLIP.y - camera.y, POOL_CLIP.rx, POOL_CLIP.ry, 0, 0, Math.PI * 2);
    ctx.clip();

    if (!diving) {
      for (let index = 0; index < 3; index += 1) {
        const distance = 28 + index * 17;
        const wakeX = x - flaky.dirX * distance;
        const wakeY = y - flaky.dirY * distance + 8;
        ctx.save();
        ctx.translate(wakeX, wakeY);
        ctx.rotate(routeAngle);
        ctx.globalAlpha = 0.25 - index * 0.055;
        ctx.strokeStyle = "#b8eee5";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, 0, 17 + index * 7, 5 + index * 2, 0, Math.PI * 0.25, Math.PI * 1.75);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      for (let index = 0; index < 5; index += 1) {
        const bubblePhase = (time * 0.55 + index * 0.19) % 1;
        ctx.globalAlpha = (1 - bubblePhase) * 0.42;
        ctx.strokeStyle = "#c9f3e9";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x + Math.sin(index * 2.1) * 22, y - bubblePhase * 32, 2 + index % 3, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.save();
    ctx.globalAlpha = flaky.opacity;
    ctx.translate(x, y + bob);
    if (mirror) ctx.scale(-1, 1);
    if (!diving) {
      ctx.beginPath();
      ctx.rect(-drawW / 2, -drawH / 2, drawW, drawH * 0.69);
      ctx.clip();
    }
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(image, sourceX, sourceY, cellW, cellH, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();

    if (!diving) {
      ctx.globalAlpha = 0.42;
      ctx.strokeStyle = "#aee7dd";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(x, y + 12 + bob, 31, 8, routeAngle, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  root.createGardenFlakySwimmer = createGardenFlakySwimmer;
  root.drawGardenFlakySwimmer = drawGardenFlakySwimmer;
})(globalThis);
