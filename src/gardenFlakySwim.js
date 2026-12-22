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
      trail: [],
      rings: [],
      sprays: [],
      bank: 0,
      play: null, // {x, y}: wait for the ball here, facing Lotanari
      hop: 0,
      diveClock: options.elapsed ?? 0,
    };

    const WAKE_MAX_AGE = 3.8;
    const WAKE_MAX_POINTS = 68;
    const WAKE_SPACING = 3.6;
    const wakeRand = makeRandom((options.seed || 0x464c414b) ^ 0x9e3779b9);
    let prevAngle = 0;
    let sprayTimer = 0;

    function spawnSplashRing(x, y, strength = 1) {
      flaky.rings.push({ x, y, age: 0, maxAge: 1.7 + strength * 0.45, strength });
      if (flaky.rings.length > 10) flaky.rings.shift();
    }

    function spawnSpray(x, y, count, boost = 1) {
      for (let i = 0; i < count; i += 1) {
        const a = wakeRand() * Math.PI * 2;
        const spd = (12 + wakeRand() * 20) * boost;
        flaky.sprays.push({
          x: x + (wakeRand() - 0.5) * 14,
          y: y + (wakeRand() - 0.5) * 5,
          vx: Math.cos(a) * spd - flaky.vx * 0.25,
          vy: -(24 + wakeRand() * 26) * boost,
          age: 0,
          maxAge: 0.42 + wakeRand() * 0.26,
          size: wakeRand() < 0.35 ? 2 : 1.4,
        });
      }
      if (flaky.sprays.length > 28) flaky.sprays.splice(0, flaky.sprays.length - 28);
    }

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
      if (flaky.play) {
        const dx = flaky.play.x - flaky.x;
        const dy = flaky.play.y - flaky.y;
        const distance = Math.hypot(dx, dy) || 1;
        const pace = Math.min(52, distance * 1.7);
        const turn = 1 - Math.exp(-dt * 3.2);
        flaky.vx += (dx / distance * pace - flaky.vx) * turn;
        flaky.vy += (dy / distance * pace - flaky.vy) * turn;
      } else if (flaky.pauseTime > 0) {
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
      if (edgeDistance > 0.96 && !flaky.play) {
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
      if (flaky.play && Math.hypot(flaky.play.x - flaky.x, flaky.play.y - flaky.y) < 22) {
        flaky.view = "side";
        flaky.facing = -1;
      }
      flaky.stroke = (flaky.stroke + dt * Math.min(1.2, speed / 30)) % 1;

      // No new dives during the game.
      if (!flaky.play || flaky.state === "dive") flaky.diveClock += dt;
      const divePhase = flaky.diveClock % 18;
      const diving = divePhase >= 12.2 && divePhase < 14.8;
      const prevState = flaky.state;
      if (diving && prevState !== "dive") {
        flaky.diveCount += 1;
        spawnSplashRing(flaky.x, flaky.y + 6, 1.0);
        spawnSpray(flaky.x, flaky.y + 4, 5, 1.05);
      } else if (!diving && prevState === "dive") {
        spawnSplashRing(flaky.x, flaky.y + 6, 1.2);
        spawnSpray(flaky.x, flaky.y + 2, 7, 1.25);
      }
      flaky.state = diving ? "dive" : "swim";
      if (diving) {
        const progress = (divePhase - 12.2) / 2.6;
        flaky.opacity = 0.22 + Math.abs(progress - 0.5) * 1.56;
      } else {
        flaky.opacity = 1;
      }

      // Cozywater-inspired turn banking (subtle roll into turns, settled smoothly).
      const angle = Math.atan2(flaky.dirY, flaky.dirX);
      let dAngle = angle - prevAngle;
      while (dAngle > Math.PI) dAngle -= Math.PI * 2;
      while (dAngle < -Math.PI) dAngle += Math.PI * 2;
      prevAngle = angle;
      const yawRate = dt > 0 ? dAngle / dt : 0;
      const targetBank = Math.max(-0.09, Math.min(0.09, yawRate * 0.055 * Math.min(1, speed / 22)));
      flaky.bank += (targetBank - flaky.bank) * (1 - Math.exp(-dt * 6));

      // Sailed-path historical wake polyline: points stay where Flaky swam and bend around turns.
      const depth = diving ? Math.min(1, (1 - flaky.opacity) / 0.32) : 0;
      const surface = Math.max(0, 1 - depth);
      const speedNorm = Math.min(1, speed / 26);

      for (let i = flaky.trail.length - 1; i >= 0; i -= 1) {
        flaky.trail[i].age += dt;
        if (flaky.trail[i].age >= WAKE_MAX_AGE) flaky.trail.splice(i, 1);
      }
      const wakeX = flaky.x - flaky.dirX * 10;
      const wakeY = flaky.y + 7 - flaky.dirY * 5;
      const last = flaky.trail[flaky.trail.length - 1];
      const movedSinceLast = last ? Math.hypot(wakeX - last.x, wakeY - last.y) : Infinity;
      if (movedSinceLast >= WAKE_SPACING && speed > 2.5 && surface > 0.12) {
        flaky.trail.push({
          x: wakeX,
          y: wakeY,
          nx: -flaky.dirY,
          ny: flaky.dirX,
          age: 0,
          speed: speedNorm,
          surface,
          phase: flaky.elapsed,
        });
        if (flaky.trail.length > WAKE_MAX_POINTS) flaky.trail.shift();
      }

      // Periodic flipper spray droplets when cruising on the surface.
      sprayTimer += dt;
      if (surface > 0.7 && speedNorm > 0.45 && sprayTimer >= 0.24) {
        sprayTimer = 0;
        if (wakeRand() < 0.65) {
          spawnSpray(wakeX, wakeY - 1, 1 + (wakeRand() < 0.35 ? 1 : 0), 0.72);
        }
      }

      for (let i = flaky.rings.length - 1; i >= 0; i -= 1) {
        flaky.rings[i].age += dt;
        if (flaky.rings[i].age >= flaky.rings[i].maxAge) flaky.rings.splice(i, 1);
      }
      for (let i = flaky.sprays.length - 1; i >= 0; i -= 1) {
        const sp = flaky.sprays[i];
        sp.age += dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 105 * dt;
        if (sp.age >= sp.maxAge) flaky.sprays.splice(i, 1);
      }
    }

    chooseTarget();
    function splash(x, y, strength = 1) {
      spawnSplashRing(x, y, strength);
      if (strength >= 0.8) spawnSpray(x, y - 2, 9, 1.3);
    }

    return { flaky, update, splash, poolClip: { ...POOL_CLIP }, route: { ...SWIM_AREA }, chooseTarget };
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
    const waterline = 8 - depth * 38 + (flaky.hop || 0);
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
    // 3-sine water swell bob + flipper stroke heave (inspired by Cozywater Floater).
    const swellBob = 0.9 * Math.sin(flaky.elapsed * 2.15 + flaky.x * 0.025)
      + 0.45 * Math.sin(flaky.elapsed * 3.3 - flaky.y * 0.03)
      + 0.25 * Math.cos(flaky.elapsed * 1.45);
    const bob = swellBob + effort * Math.sin(flaky.stroke * Math.PI * 2) * 1.25;
    const drawW = diving ? 68 : 88;
    const drawH = diving ? 68 : 88;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(POOL_CLIP.x - camera.x, POOL_CLIP.y - camera.y, POOL_CLIP.rx, POOL_CLIP.ry, 0, 0, Math.PI * 2);
    ctx.clip();

    // 1. Curved sailed-path double-arm foam wake (Cozywater WakeState style).
    const trail = flaky.trail || [];
    if (trail.length >= 2) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 0; i < trail.length - 1; i += 1) {
        const p0 = trail[i];
        const p1 = trail[i + 1];
        if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 36) continue;
        const u0 = p0.age / 3.8;
        const u1 = p1.age / 3.8;
        const uMid = (u0 + u1) * 0.5;
        if (uMid >= 1) continue;

        const env = Math.sin(Math.min(1, uMid * 6.0) * Math.PI * 0.5)
          * Math.pow(1 - uMid, 1.15)
          * Math.min(p0.surface, p1.surface)
          * (0.48 + 0.52 * p1.speed);
        if (env < 0.015) continue;

        const x0 = p0.x - camera.x;
        const y0 = p0.y - camera.y;
        const x1 = p1.x - camera.x;
        const y1 = p1.y - camera.y;

        // Soft turbulent center wash.
        ctx.globalAlpha = env * 0.24;
        ctx.strokeStyle = "#8ce8e1";
        ctx.lineWidth = 5 + uMid * 10;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        // Twin curved outer foam arms spreading along each historical point's stored normal.
        const w0 = 8 + Math.pow(u0, 0.76) * (27 + 11 * p0.speed);
        const w1 = 8 + Math.pow(u1, 0.76) * (27 + 11 * p1.speed);
        const ripple0 = Math.sin(p0.phase * 7.5 - time * 3.8) * (0.9 + u0 * 1.4);
        const ripple1 = Math.sin(p1.phase * 7.5 - time * 3.8) * (0.9 + u1 * 1.4);

        for (const side of [-1, 1]) {
          const ax0 = x0 + p0.nx * (side * w0 + ripple0);
          const ay0 = y0 + p0.ny * (side * w0 + ripple0) * 0.56;
          const ax1 = x1 + p1.nx * (side * w1 + ripple1);
          const ay1 = y1 + p1.ny * (side * w1 + ripple1) * 0.56;

          // Subtle broken-foam modulation so the arms read like pixel-art foam, not solid rails.
          const foamBreak = 0.70 + 0.30 * Math.sin(p1.phase * 11 + side * 1.7 + uMid * 8);
          ctx.globalAlpha = env * 0.78 * foamBreak;
          ctx.strokeStyle = uMid < 0.42 ? "#effffd" : "#bdf4ee";
          ctx.lineWidth = Math.max(1.1, 2.7 - uMid * 1.3);
          ctx.beginPath();
          ctx.moveTo(ax0, ay0);
          ctx.lineTo(ax1, ay1);
          ctx.stroke();

          // Inner secondary shimmer arm for crisp double-wave structure.
          if (uMid < 0.78) {
            const iw0 = w0 * 0.50;
            const iw1 = w1 * 0.50;
            ctx.globalAlpha = env * 0.42 * foamBreak;
            ctx.strokeStyle = "#d4fbf6";
            ctx.lineWidth = 1.35;
            ctx.beginPath();
            ctx.moveTo(x0 + p0.nx * side * iw0, y0 + p0.ny * side * iw0 * 0.56);
            ctx.lineTo(x1 + p1.nx * side * iw1, y1 + p1.ny * side * iw1 * 0.56);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // 2. Stationary dive/resurface concentric foam rings.
    for (const ring of flaky.rings || []) {
      const p = ring.age / ring.maxAge;
      const rx = 10 + p * 44 * ring.strength;
      const ry = rx * 0.48;
      ctx.globalAlpha = Math.sin(p * Math.PI) * (1 - p * 0.5) * 0.46;
      ctx.strokeStyle = "#dffdf9";
      ctx.lineWidth = 1.6 - p * 0.7;
      ctx.beginPath();
      ctx.ellipse(ring.x - camera.x, ring.y - camera.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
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
    const hop = diving ? 0 : flaky.hop || 0;
    ctx.translate(x, y + bob + depth * 6 - hop);
    // Nose up while he reaches for the ball.
    if (!diving) ctx.rotate(flaky.bank - flaky.facing * hop * 0.018);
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

    // 3. Hull collar foam & bow ripple hugging Flaky's waterline.
    if (depth < 1) {
      const rx = (flaky.view === "side" ? 33 : 21) + 2.5 * effort;
      ctx.globalAlpha = 0.42 * (1 - depth);
      ctx.strokeStyle = "#d9fcf7";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, y + 8 + bob, rx, 5.2, 0, 0.08 * Math.PI, 0.92 * Math.PI);
      ctx.stroke();
      ctx.globalAlpha = 0.22 * (1 - depth);
      ctx.strokeStyle = "#9ee8e0";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(x, y + 9.5 + bob, rx + 4.5, 6.8, 0, 0.14 * Math.PI, 0.86 * Math.PI);
      ctx.stroke();
    }

    // 4. Ballistic pixel spray droplets from flippers & resurfacing.
    for (const sp of flaky.sprays || []) {
      const p = sp.age / sp.maxAge;
      ctx.globalAlpha = Math.sin(p * Math.PI) * 0.78;
      ctx.fillStyle = "#e8ffff";
      ctx.fillRect(Math.round(sp.x - camera.x), Math.round(sp.y - camera.y), sp.size, sp.size);
    }
    ctx.restore();
  }

  root.drawFlakyStroke = drawStroke;
  root.createGardenFlakySwimmer = createGardenFlakySwimmer;
  root.drawGardenFlakySwimmer = drawGardenFlakySwimmer;
})(globalThis);
