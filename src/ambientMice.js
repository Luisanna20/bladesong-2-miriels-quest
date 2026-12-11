/* Non-interactive mice that select short paths along navmesh boundaries. */
(function (root) {
  "use strict";

  function makeRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function nearNavmeshEdge(x, y, walkable, distance = 42) {
    if (!walkable(x, y)) return false;
    for (let index = 0; index < 12; index += 1) {
      const angle = index * Math.PI * 2 / 12;
      if (!walkable(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance)) return true;
    }
    return false;
  }

  function createAmbientMouseGroup(options) {
    const random = makeRandom(options.seed || 1);
    const bounds = options.bounds;
    const mice = Array.from({ length: options.count || 2 }, (_, index) => ({
      id: `${options.id || "mice"}-${index}`,
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      direction: 1,
      speed: 38 + random() * 16,
      moving: false,
      moveClock: random() * 0.2,
      wait: random() * 1.5,
      idlePose: random() < 0.68 ? 2 : 3,
      initialized: false,
      threatCooldown: 0,
    }));

    function randomPoint() {
      return {
        x: bounds.x1 + random() * (bounds.x2 - bounds.x1),
        y: bounds.y1 + random() * (bounds.y2 - bounds.y1),
      };
    }

    function initialize(mouse, walkable) {
      for (let attempt = 0; attempt < 500; attempt += 1) {
        const point = randomPoint();
        if (!nearNavmeshEdge(point.x, point.y, walkable)) continue;
        if (mice.some((other) => other.initialized && Math.hypot(other.x - point.x, other.y - point.y) < 150)) continue;
        mouse.x = point.x;
        mouse.y = point.y;
        mouse.targetX = point.x;
        mouse.targetY = point.y;
        mouse.initialized = true;
        return;
      }
    }

    function edgeRouteIsClear(fromX, fromY, toX, toY, walkable) {
      for (let step = 1; step <= 7; step += 1) {
        const progress = step / 7;
        const x = fromX + (toX - fromX) * progress;
        const y = fromY + (toY - fromY) * progress;
        if (!nearNavmeshEdge(x, y, walkable, 48)) return false;
      }
      return true;
    }

    function chooseTarget(mouse, walkable, threats) {
      let best = null;
      let bestScore = -Infinity;
      const closeThreat = threats
        .map((threat) => ({ ...threat, distance: Math.hypot(mouse.x - threat.x, mouse.y - threat.y) }))
        .sort((a, b) => a.distance - b.distance)[0];

      for (let attempt = 0; attempt < 180; attempt += 1) {
        const angle = random() * Math.PI * 2;
        const length = 42 + random() * 135;
        const x = clamp(mouse.x + Math.cos(angle) * length, bounds.x1, bounds.x2);
        const y = clamp(mouse.y + Math.sin(angle) * length, bounds.y1, bounds.y2);
        if (!edgeRouteIsClear(mouse.x, mouse.y, x, y, walkable)) continue;

        let score = random() * 25 + length * 0.08;
        if (closeThreat && closeThreat.distance < 135) {
          const awayX = mouse.x - closeThreat.x;
          const awayY = mouse.y - closeThreat.y;
          const awayLength = Math.hypot(awayX, awayY) || 1;
          score += ((x - mouse.x) * awayX + (y - mouse.y) * awayY) / awayLength;
        }
        if (score > bestScore) {
          bestScore = score;
          best = { x, y };
        }
      }

      if (!best) {
        mouse.wait = 0.25 + random() * 0.55;
        mouse.moving = false;
        return;
      }
      mouse.targetX = best.x;
      mouse.targetY = best.y;
      mouse.direction = best.x >= mouse.x ? 1 : -1;
      mouse.moving = true;
      mouse.threatCooldown = closeThreat && closeThreat.distance < 135 ? 0.7 : 0;
    }

    function update(dt, walkable, threats = []) {
      for (const mouse of mice) {
        if (!mouse.initialized) initialize(mouse, walkable);
        if (!mouse.initialized) continue;
        mouse.threatCooldown = Math.max(0, mouse.threatCooldown - dt);

        const frightened = threats.some((threat) => Math.hypot(mouse.x - threat.x, mouse.y - threat.y) < 105);
        if (frightened && mouse.threatCooldown <= 0) chooseTarget(mouse, walkable, threats);

        if (!mouse.moving) {
          mouse.wait -= dt;
          if (mouse.wait <= 0) chooseTarget(mouse, walkable, threats);
          continue;
        }

        const dx = mouse.targetX - mouse.x;
        const dy = mouse.targetY - mouse.y;
        const distance = Math.hypot(dx, dy);
        if (distance <= 4) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
          mouse.moving = false;
          mouse.wait = 0.35 + random() * 1.55;
          mouse.idlePose = random() < 0.72 ? 2 : 3;
          continue;
        }

        const speed = mouse.speed * (frightened ? 1.65 : 1);
        const step = Math.min(distance, speed * dt);
        const nextX = mouse.x + dx / distance * step;
        const nextY = mouse.y + dy / distance * step;
        if (!nearNavmeshEdge(nextX, nextY, walkable, 50)) {
          mouse.moving = false;
          mouse.wait = 0.12;
          continue;
        }
        mouse.x = nextX;
        mouse.y = nextY;
        mouse.direction = dx >= 0 ? 1 : -1;
        mouse.moveClock += dt * (frightened ? 1.55 : 1);
      }
    }

    return { mice, update, nearNavmeshEdge };
  }

  function drawAmbientMouse(ctx, image, mouse, camera) {
    if (!mouse.initialized || !image?.complete || image.naturalWidth <= 0) return;
    const cellW = image.naturalWidth / 2;
    const cellH = image.naturalHeight / 2;
    const cell = mouse.moving ? Math.floor(mouse.moveClock * 10) % 2 : mouse.idlePose;
    const sourceX = cell % 2 * cellW;
    const sourceY = Math.floor(cell / 2) * cellH;
    const x = Math.round(mouse.x - camera.x);
    const y = Math.round(mouse.y - camera.y);

    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = "#060907";
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 17, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.translate(x, y);
    if (mouse.direction < 0 && mouse.moving) ctx.scale(-1, 1);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(image, sourceX, sourceY, cellW, cellH, -28, -25, 56, 37);
    ctx.restore();
  }

  root.createAmbientMouseGroup = createAmbientMouseGroup;
  root.drawAmbientMouse = drawAmbientMouse;
})(globalThis);
