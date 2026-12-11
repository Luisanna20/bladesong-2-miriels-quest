/* Rare non-interactive birds crossing the Annuminas street background. */
(function (root) {
  "use strict";

  const MAP_W = 1672;
  const MAP_H = 941;
  const BIRD_ROWS = 3;
  const BIRD_FRAMES = 3;
  const SPECIES = [
    { speedMin: 116, speedMax: 154, wingFps: 8.5, scaleMin: 0.76, scaleMax: 0.98 },
    { speedMin: 78, speedMax: 106, wingFps: 5.2, scaleMin: 0.92, scaleMax: 1.14 },
    { speedMin: 150, speedMax: 206, wingFps: 10.5, scaleMin: 0.70, scaleMax: 0.92 },
  ];

  function makeRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function createStreetBirds(options = {}) {
    const random = makeRandom(options.seed || 0x53545242);
    const flights = [];
    let spawnTimer = 2.5 + random() * 4.5;

    function scheduleNext() {
      spawnTimer = 9 + random() * 16;
    }

    function spawn() {
      const species = Math.floor(random() * BIRD_ROWS);
      const margin = 120;
      const route = Math.floor(random() * 6);
      let startX = -margin;
      let startY = 330 + random() * 320;
      let endX = MAP_W + margin;
      let endY = 330 + random() * 320;

      if (route === 1) {
        startX = MAP_W + margin;
        endX = -margin;
      } else if (route === 2) {
        startX = 120 + random() * 420;
        startY = -margin;
        endX = MAP_W - 360 + random() * 300;
        endY = MAP_H + margin;
      } else if (route === 3) {
        startX = MAP_W - 360 + random() * 300;
        startY = -margin;
        endX = 120 + random() * 420;
        endY = MAP_H + margin;
      } else if (route === 4) {
        startX = 120 + random() * 520;
        startY = MAP_H + margin;
        endX = MAP_W - 420 + random() * 360;
        endY = 170 + random() * 260;
      } else if (route === 5) {
        startX = MAP_W - 420 + random() * 360;
        startY = MAP_H + margin;
        endX = 120 + random() * 520;
        endY = 170 + random() * 260;
      }

      startY = Math.max(-margin, Math.min(MAP_H + margin, startY));
      endY = Math.max(-margin, Math.min(MAP_H + margin, endY));
      const profile = SPECIES[species] || SPECIES[0];
      const distance = Math.hypot(endX - startX, endY - startY);
      const speed = profile.speedMin + random() * (profile.speedMax - profile.speedMin);
      flights.push({
        species,
        x: startX,
        y: startY,
        startX,
        startY,
        endX,
        endY,
        direction: endX >= startX ? 1 : -1,
        duration: distance / speed,
        age: 0,
        wingClock: random() * 0.25,
        wingFps: profile.wingFps + (random() - 0.5) * 0.7,
        bobPhase: random() * Math.PI * 2,
        scale: profile.scaleMin + random() * (profile.scaleMax - profile.scaleMin),
        alpha: 1,
      });
    }

    function update(dt) {
      spawnTimer -= dt;
      if (spawnTimer <= 0 && flights.length < 1) {
        spawn();
        scheduleNext();
      }

      for (let index = flights.length - 1; index >= 0; index -= 1) {
        const bird = flights[index];
        bird.age += dt;
        bird.wingClock += dt;
        const progress = Math.min(1, bird.age / bird.duration);
        bird.x = bird.startX + (bird.endX - bird.startX) * progress;
        bird.y = bird.startY + (bird.endY - bird.startY) * progress;
        if (progress >= 1) flights.splice(index, 1);
      }
    }

    return { flights, update, spawn };
  }

  function drawStreetBirds(ctx, image, birds, camera) {
    if (!image?.complete || image.naturalWidth <= 0 || !birds) return;
    const cellW = image.naturalWidth / BIRD_FRAMES;
    const cellH = image.naturalHeight / BIRD_ROWS;

    for (const bird of birds.flights) {
      const frame = Math.floor(bird.wingClock * bird.wingFps) % BIRD_FRAMES;
      const sourceX = frame * cellW;
      const sourceY = bird.species * cellH;
      const x = Math.round(bird.x - camera.x);
      const y = Math.round(bird.y - camera.y + Math.sin(bird.bobPhase + bird.age * 1.6) * 5);
      const size = 42 * bird.scale;

      ctx.save();
      ctx.globalAlpha = bird.alpha;
      ctx.translate(x, y);
      if (bird.direction < 0) ctx.scale(-1, 1);
      ctx.rotate(Math.sin(bird.age * 0.7 + bird.bobPhase) * 0.05);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(image, sourceX, sourceY, cellW, cellH, -size / 2, -size / 2, size, size);
      ctx.restore();
    }
  }

  root.createStreetBirds = createStreetBirds;
  root.drawStreetBirds = drawStreetBirds;
})(globalThis);
