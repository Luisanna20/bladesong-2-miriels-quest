/* Rare non-interactive birds crossing the Annuminas street background. */
(function (root) {
  "use strict";

  const MAP_W = 1672;
  const MAP_H = 941;
  const BIRD_ROWS = 3;
  const BIRD_FRAMES = 8;
  // Beats per second, then a rest in the tucked or fully extended pose.
  const SPECIES = [
    { speedMin: 116, speedMax: 154, beats: 3.15, burst: 4, glide: 0.22, rest: 6, arc: 10, frequency: 4.1, scaleMin: 0.76, scaleMax: 0.98 },
    { speedMin: 78, speedMax: 106, beats: 1.85, burst: 5, glide: 0.56, rest: 2, arc: 6, frequency: 1.8, scaleMin: 0.92, scaleMax: 1.14 },
    { speedMin: 150, speedMax: 206, beats: 3.6, burst: 3, glide: 0.86, rest: 2, arc: 23, frequency: 2.35, scaleMin: 0.70, scaleMax: 0.92 },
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

    function spawn(preview) {
      const species = preview?.species ?? Math.floor(random() * BIRD_ROWS);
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

      if (preview) {
        flights.length = 0;
        startX = preview.x;
        startY = preview.y;
        endX = preview.endX;
        endY = startY - 120;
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
        duration: distance / (preview?.speed ?? speed),
        age: 0,
        wingClock: random() * 0.25,
        beats: profile.beats * (0.94 + random() * 0.12),
        frame: 0,
        bank: 0,
        bobPhase: random() * Math.PI * 2,
        scale: (profile.scaleMin + random() * (profile.scaleMax - profile.scaleMin)) * (preview ? 1.6 : 1),
        alpha: 1,
      });
    }

    function update(dt, autoSpawn = true) {
      spawnTimer -= dt;
      if (autoSpawn && spawnTimer <= 0 && flights.length < 1) {
        spawn();
        scheduleNext();
      }

      for (let index = flights.length - 1; index >= 0; index -= 1) {
        const bird = flights[index];
        bird.age += dt;
        bird.wingClock += dt;
        const progress = Math.min(1, bird.age / bird.duration);
        bird.x = bird.startX + (bird.endX - bird.startX) * progress;
        const profile = SPECIES[bird.species];
        const arcPhase = bird.age * profile.frequency + bird.bobPhase;
        const arc = profile.arc * Math.sin(Math.PI * progress);
        bird.y = bird.startY + (bird.endY - bird.startY) * progress + arc * Math.sin(arcPhase);
        const forwardSpeed = Math.abs(bird.endX - bird.startX) / bird.duration;
        const climb = (bird.endY - bird.startY) / bird.duration + arc * profile.frequency * Math.cos(arcPhase)
          + profile.arc * Math.PI / bird.duration * Math.cos(Math.PI * progress) * Math.sin(arcPhase);
        bird.bank = Math.atan2(climb, forwardSpeed) * 0.32;
        // Start the loop just after the glide pose so both transitions are adjacent frames.
        const flapping = profile.burst / bird.beats;
        const phase = bird.wingClock % (flapping + profile.glide);
        bird.frame = phase < flapping
          ? (profile.rest + 1 + Math.floor(phase * bird.beats * BIRD_FRAMES)) % BIRD_FRAMES
          : profile.rest;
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
      const x = bird.x - camera.x;
      const y = bird.y - camera.y;
      const size = 48 * bird.scale;

      ctx.save();
      ctx.globalAlpha = bird.alpha;
      ctx.translate(x, y);
      if (bird.direction < 0) ctx.scale(-1, 1);
      ctx.rotate(bird.bank);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(image, bird.frame * cellW, bird.species * cellH, cellW, cellH,
        -size / 2, -size / 2, size, size);
      ctx.restore();
    }
  }

  root.createStreetBirds = createStreetBirds;
  root.drawStreetBirds = drawStreetBirds;
})(globalThis);
