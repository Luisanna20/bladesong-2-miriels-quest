/* Water-only outline in native street coordinates. The two banks share
   the same current, including the section hidden beneath the bridge. */
(function (root) {
  "use strict";
  const bounds = { x: 1248, y: 660, w: 424, h: 281 };

  function channel(x, y) {
    const u = x - 1232, v = y - 601;
    if (u < 241) {
      // Opening under the arch, bounded by the abutment on the left.
      const arch = 261 + .0052 * (u - 144) ** 2 + .000039 * Math.max(0,u-145)**3;
      const bank = u < 121 ? 356 - .46*u : 281 - .72*(u-121);
      return u < 234 && v >= Math.max(arch,bank);
    }
    return v > 300 - .505*u && v < 186 + .64*(u-242) &&
      (u < 314 || u > 344 || v < 203 + .65*Math.abs(u-329));
  }

  // Stone that really stands in the water: the far wall and the abutment under the arch.
  function shore(x, y) {
    const u = x - 1232, v = y - 601;
    if (u < 241) return u < 146 && v < 8 + (u < 121 ? 356 - .46*u : 281 - .72*(u-121));
    return v < 312 - .505*u;
  }

  const clamp = x => Math.max(0, Math.min(1, x));
  const flight = .76;

  function drawFish(ctx, index, x, y, angle, scale, opacity, beat, air = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale * (air ? 1 : .71));
    root.gardenKoi.draw(ctx, root.gardenKoi.fish[index], beat, opacity, air);
    ctx.restore();
  }

  function splash(ctx, x, y, age, strength) {
    if (age < 0 || age > 1.7) return;
    ctx.save();
    ctx.translate(x - age * 6, y + age * 3);
    for (let i = 0; i < 3; i++) {
      const p = (age - i * .14) / 1.4;
      if (p < 0 || p >= 1) continue;
      const r = (5 + 48 * (1 - (1 - p) ** 2)) * strength;
      ctx.globalAlpha = .85 * (1 - p) ** 1.6 * strength;
      ctx.strokeStyle = i === 1 ? "#83d6df" : "#dbfcff";
      ctx.lineWidth = 1.6 - p;
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * .39, -.11, 0, 2 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }

  function spray(ctx, x, y, age, strength) {
    if (age < 0 || age > .6) return;
    ctx.save();
    for (let i = 0; i < 22; i++) {
      const theta = i * 2.4;
      const p = age / (.24 + .34 * (i % 7) / 6);
      if (p >= 1) continue;
      const r = (4 + p * (17 + i % 5 * 6)) * strength;
      const lift = 4 * p * (1-p) * (8 + i % 6 * 5) * strength;
      ctx.globalAlpha = (1 - p*p) * .92;
      ctx.fillStyle = i % 3 ? "#d4faff" : "#6ccada";
      ctx.fillRect(Math.round(x + r * Math.cos(theta)), Math.round(y + .35*r*Math.sin(theta) - lift), 2, p < .4 ? 4 : 2);
    }
    ctx.restore();
  }

  // The sheet has a common foot pivot and a single throwing arm per row.
  const couple = [
    { row: 0, x: 1380, y: 783, size: 96, palm: [37, -57] },
    { row: 1, x: 1436, y: 809, size: 96, palm: [32, -54] },
  ];
  const poseTimes = [-.59,-.5,-.4,-.29,-.19,-.1,0,.09,.23,.34,.46,.58,.69];
  const smooth = n => clamp(n) ** 2 * (3 - 2 * clamp(n));
  const crumbs = [[0,0,0], [-11,4,.07], [9,-6,.12], [5,5,.17]];

  function breadPiece(c, x, y, size) {
    x = Math.round(x); y = Math.round(y);
    c.fillStyle = "#965327";
    c.fillRect(x-1, y, size+1, size);
    c.fillStyle = "#ffe5a0";
    c.fillRect(x, y-1, size, size-1);
  }

  root.createStreetRiverRenderer = function (background, onLanding, sheet) {
    let source = background;
    // Use a readable lossless crop for browsers that isolate file:// images.
    if (root.location?.protocol === "file:") {
      source = new Image();
      const script = document.createElement("script");
      script.src = "./assets/locations/overlays/canal-source.js";
      script.onload = () => {
        source.src = root.canalSource;
        delete root.canalSource;
      };
      document.head.appendChild(script);
    }
    let clock = 0, still = 0, wait = 3.2, jump = null, last = 0;
    let meal = null, nextFeed = 1, turn = 1;
    const headings = [null, null];
    const ready = () => sheet?.complete && sheet.naturalWidth > 0;
    function drawPerson(c, camera, person) {
      if (!ready() || person.x - camera.x > 1320) return;
      const age = meal?.person === person ? meal.age : -10;
      const pose = age < -.65 || age >= .83 ? 0 : poseTimes.filter(t => age >= t).length;
      const x = person.x - Math.round(camera.x), y = person.y - Math.round(camera.y);
      const breath = Math.sin(clock * 1.96 + person.row * 2.4) > .4 ? 1 : 0;
      c.save();
      c.fillStyle = "rgba(39,25,18,.34)";
      c.beginPath();
      c.ellipse(x, y-2, 19, 5, 0, 0, 2*Math.PI);
      c.fill();
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = "high";
      c.drawImage(sheet, pose * 128, person.row * 128, 128, 128,
        x - 37, y - 92 + breath, person.size, person.size - breath);
      c.restore();
    }

    function drawBread(c, camera) {
      if (!meal || meal.age < 0 || meal.age > meal.duration + .2) return;
      const { person, age, duration, x, y } = meal;
      const handX = person.x + person.palm[0];
      const handY = person.y + person.palm[1];
      c.save();
      c.translate(-Math.round(camera.x), -Math.round(camera.y));
      for (const [dx,dy,delay] of crumbs) {
        const p = (age - delay * .4) / (duration + delay * .6);
        if (p < 0 || p >= 1) continue;
        breadPiece(c, handX + (x + dx - handX) * p,
          handY + (y + dy - handY) * p - (138 + dx * 2) * p * (1-p), delay ? 3 : 4);
      }
      c.restore();
    }

    function updateFeeding(dt) {
      if (!ready()) return;
      if (meal) {
        meal.age += dt;
        if (meal.age > meal.duration + 4.6) meal = null;
      } else if ((nextFeed -= dt) <= 0 && !jump) {
        const person = couple[turn];
        meal = { person, age: -.65, duration: turn ? .7 : .86,
          x: 1552 + 39 * turn + 9 * Math.sin(clock), y: 769 - 12 * turn + 5 * Math.cos(clock) };
        turn = 1 - turn;
        nextFeed = 2 + 1.6 * (1 + Math.cos(clock * .75));
      }
    }

    let seed = 141;
    const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
    function reset() {
      meal = null;
      headings.fill(null);
      nextFeed = 1;
      jump = null;
      still = 0;
      wait = 3.2;
    }

    function update(dt, player, idle) {
      clock += dt;
      updateFeeding(dt);
      // Limit turns as the fish slow down at a crumb and rejoin the current.
      const age = meal ? meal.age - meal.duration : -1;
      for (let i = 0; i < 2; i++) {
        const {x,y} = riverPose(i, clock, age);
        const ahead = riverPose(i, clock + .08, age + .08);
        const goal = age > 1.22 && age < 2.48
          ? Math.atan2(meal.y - y, meal.x - age * 3 - x)
          : Math.atan2(ahead.y - y, ahead.x - x);
        headings[i] ??= goal;
        const delta = goal - headings[i];
        const turnAngle = Math.atan2(Math.sin(delta), Math.cos(delta));
        headings[i] += Math.max(-6 * dt, Math.min(6 * dt, turnAngle));
      }
      const onBridge = player.x >= 1325 && player.x <= 1570 &&
        Math.abs(player.y - (788 + .54 * (player.x - 1350))) < 53;
      still = idle && onBridge ? still + dt : 0;
      if (jump) {
        if (!still && jump.age < 0) {
          // Only the leap is called off; the crumbs and the feeding fish carry on.
          jump = null;
          wait = 3.2;
          return;
        }
        const wasFlying = jump.age < flight;
        jump.age += dt;
        if (wasFlying && jump.age >= flight) onLanding?.(jump.index);
        if (jump.age > flight + 1.7) jump = null;
      } else if (still >= wait) {
        const dir = random() < .5 ? 1 : -1;
        const x = 1580 + random() * 18;
        const y = 761 + random() * 12;
        last = (last + 1 + Math.floor(random() * 2)) % 3;
        jump = { age: -.55, index: last, dir, height: 49 + random() * 26,
          x0: x - dir * 43, y0: y + dir * 16, x1: x + dir * 43, y1: y - dir * 16 };
        still = 0;
        wait = 10 + random() * 12;
      }
    }

    function riverPose(i, t, age) {
      const a = t * (i ? -.29 : .38) + i * 2.5;
      const x = 1584 + 96 * Math.cos(a);
      const y = 775 - .46 * (x - 1584) + 22 * Math.sin(a) + 6 * Math.sin(a * 2);
      if (!meal || age < 0) return {x,y};
      const feed = smooth(age / (1.4 + i * .42)) * (1 - smooth((age - 2.35) / 2.2));
      const side = i ? 1 : -1;
      const tx = meal.x + side * (16 + 4 * Math.cos(age * 8)) - age * 3;
      const ty = meal.y - side * 4 + Math.sin(age * 5 + i) * 3;
      return { x: x + feed*(tx-x), y: y + feed*(ty-y) };
    }

    function drawSurface(c) {
      // Two slow, offset loops along the current, and a smaller one under the arch.
      for (let i = 0; i < 3; i++) {
        const t = clock * .46 + 5;
        const age = meal ? meal.age - meal.duration : -1;
        const {x,y} = i === 2 ? { x:1370 + 74*Math.cos(t), y:907 + 14*Math.sin(t) } : riverPose(i, clock, age);
        const angle = i === 2 ? Math.atan2(14*Math.cos(t), -74*Math.sin(t)) : headings[i] ?? 0;
        const nibble = i === 2 ? 0 : smooth((age-.85)/.47) * (1 - smooth((age-2.4)/.48));
        const depth = .5 + .5 * Math.sin(clock * .83 + i * 2);
        drawFish(c, i, x, y, angle, .93 - .19*depth,
          (.63 - .37*depth) * (i === 2 ? .7 : 1) + nibble * .28, clock * 7 + i);
      }
      if (meal) {
        const age = meal.age - meal.duration;
        splash(c, meal.x, meal.y, age, .43);
        for (const [dx,dy,delay] of crumbs) {
          if (age < delay) continue;
          const bite = 1.42 + delay * 5;
          if (age < bite) breadPiece(c, meal.x + dx - age*3, meal.y + dy, delay ? 2 : 3);
          else splash(c, meal.x + dx - bite*3, meal.y + dy, age - bite, .28);
        }
      }
      if (!jump) return;
      const { age, x0, y0, x1, y1, dir, index } = jump;
      const dive = age - flight;
      if (age < 0 || dive >= 0) {
        const u = age < 0 ? age : dive;
        const visibility = age < 0 ? clamp(1 + age/.55) : clamp(1 - dive/.85);
        // Pitch up before breaking the surface, then tip nose-first into the water.
        const pitch = Math.exp(-Math.abs(u) * 8);
        const x = (age < 0 ? x0 : x1) + dir * 34 * u;
        const y = (age < 0 ? y0 : y1) + u * (age < 0 ? -dir * 14 : 23);
        const slope = age < 0 ? -dir * 14 : 23;
        const tangent = (y1 - y0 + (age < 0 ? -4 : 4) * jump.height) * 34 / 86;
        drawFish(c, index, x, y, Math.atan2(slope + (tangent - slope) * pitch, dir * 34),
          .65 + .5 * visibility, visibility * .8, clock * 15);
      } else {
        c.save();
        c.fillStyle = "rgba(0,22,29,.45)";
        c.beginPath();
        c.ellipse(x0 + (x1-x0)*age/flight, y0 + (y1-y0)*age/flight, 17, 5, -.35, 0, Math.PI*2);
        c.fill();
        c.restore();
      }
      splash(c, x0, y0, age, .63);
      splash(c, x1, y1, dive, 1);
    }

    const water = root.createSceneWater(source, false, { ...bounds, channel, shore, drawSurface });
    function draw(ctx, time) {
      water(ctx, time);
      if (!jump) return;
      const { age, x0, y0, x1, y1, height, index } = jump;
      const p = age / flight;
      if (p >= 0 && p < 1) {
        const x = x0 + (x1 - x0) * p;
        const y = y0 + (y1 - y0) * p - 4 * height * p * (1-p);
        const angle = Math.atan2(y1 - y0 - 4 * height * (1-2*p), x1 - x0);
        drawFish(ctx, index, x, y, angle, 1.18, 1, clock * 15, true);
      }
      spray(ctx, x0, y0, age, .58);
      spray(ctx, x1, y1, age - flight, 1);
    }
    return { bounds, draw, update, reset, couple, drawPerson, drawBread };
  };
})(globalThis);
