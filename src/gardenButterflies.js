/* Non-interactive butterflies for the home garden. */
(function (root) {
  "use strict";

  const LANDING_SPOTS = [
    [185, 300], [285, 455], [390, 775], [505, 365], [625, 325], [745, 420], [920, 360], [1040, 470],
    [1195, 520], [1350, 390], [480, 600], [775, 690], [1080, 690], [1370, 735],
    [975, 335], [1115, 372], [1305, 365], [1450, 315], [1510, 525], [1480, 790], [900, 825],
  ];
  const FLIGHT_BOUNDS = { x1: 105, y1: 105, x2: 1565, y2: 845 };

  function makeRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function createGardenButterflies(options = {}) {
    const random = makeRandom(options.seed || 0x42555454);
    const count = options.count || 6;
    const butterflies = Array.from({ length: count }, (_, index) => {
      const start = LANDING_SPOTS[(index * 2 + 1) % LANDING_SPOTS.length];
      return {
        id: `garden-butterfly-${index}`,
        species: index % 4,
        x: start[0] + (random() - 0.5) * 70,
        y: start[1] + (random() - 0.5) * 50,
        altitude: 12 + random() * 18,
        targetX: start[0],
        targetY: start[1],
        targetAltitude: 18,
        speed: 34 + random() * 20,
        direction: random() < 0.5 ? -1 : 1,
        state: "flying",
        restTime: 0,
        wingClock: random() * 0.4,
        driftPhase: random() * Math.PI * 2,
        willLand: false,
        landings: 0,
        takeoffs: 0,
      };
    });

    function chooseTarget(butterfly, forceFlight = false) {
      butterfly.willLand = !forceFlight && random() < 0.38;
      let candidate = null;
      for (let attempt = 0; attempt < 16; attempt += 1) {
        if (butterfly.willLand) {
          const spot = LANDING_SPOTS[Math.floor(random() * LANDING_SPOTS.length)];
          const poolEdgeSpot = spot[0] >= 950 && spot[1] <= 380;
          candidate = {
            x: spot[0] + (random() - 0.5) * (poolEdgeSpot ? 24 : 70),
            y: spot[1] + (poolEdgeSpot ? random() * 16 : (random() - 0.5) * 46),
          };
        } else {
          candidate = {
            x: FLIGHT_BOUNDS.x1 + random() * (FLIGHT_BOUNDS.x2 - FLIGHT_BOUNDS.x1),
            y: FLIGHT_BOUNDS.y1 + random() * (FLIGHT_BOUNDS.y2 - FLIGHT_BOUNDS.y1),
          };
        }
        const crowded = butterflies.some((other) => other !== butterfly
          && Math.hypot(other.targetX - candidate.x, other.targetY - candidate.y) < 155);
        if (!crowded) break;
      }
      butterfly.targetX = candidate.x;
      butterfly.targetY = candidate.y;
      butterfly.targetAltitude = butterfly.willLand ? 0 : 12 + random() * 24;
      butterfly.direction = butterfly.targetX >= butterfly.x ? 1 : -1;
    }

    for (const butterfly of butterflies) chooseTarget(butterfly, true);

    function update(dt) {
      for (const butterfly of butterflies) {
        butterfly.wingClock += dt;
        butterfly.driftPhase += dt * (1.4 + butterfly.species * 0.08);

        if (butterfly.state === "landed") {
          butterfly.restTime -= dt;
          if (butterfly.restTime <= 0) {
            butterfly.state = "flying";
            butterfly.takeoffs += 1;
            butterfly.altitude = 1;
            chooseTarget(butterfly, true);
          }
          continue;
        }

        const dx = butterfly.targetX - butterfly.x;
        const dy = butterfly.targetY - butterfly.y;
        const distance = Math.hypot(dx, dy);
        const step = Math.min(distance, butterfly.speed * dt);
        if (distance > 0.001) {
          butterfly.x += dx / distance * step;
          butterfly.y += dy / distance * step;
          butterfly.direction = dx >= 0 ? 1 : -1;
        }
        const altitudeStep = Math.min(Math.abs(butterfly.targetAltitude - butterfly.altitude), 28 * dt);
        butterfly.altitude += Math.sign(butterfly.targetAltitude - butterfly.altitude) * altitudeStep;

        if (distance <= 4 && Math.abs(butterfly.targetAltitude - butterfly.altitude) <= 1) {
          if (butterfly.willLand) {
            butterfly.state = "landed";
            butterfly.altitude = 0;
            butterfly.restTime = 1.4 + random() * 3.2;
            butterfly.landings += 1;
          } else {
            chooseTarget(butterfly);
          }
        }
      }
    }

    return { butterflies, update, landingSpots: LANDING_SPOTS.map((spot) => [...spot]) };
  }

  function drawGardenButterfly(ctx, image, butterfly, camera) {
    if (!image?.complete || image.naturalWidth <= 0) return;
    const cellW = image.naturalWidth / 4;
    const cellH = image.naturalHeight / 2;
    const landed = butterfly.state === "landed";
    const closedWing = landed || Math.floor(butterfly.wingClock * 10) % 2 === 1;
    const sourceX = butterfly.species * cellW;
    const sourceY = closedWing ? cellH : 0;
    const x = Math.round(butterfly.x - camera.x);
    const groundY = Math.round(butterfly.y - camera.y);
    const bob = landed ? 0 : Math.sin(butterfly.driftPhase * 2.1) * 2.2;
    const y = Math.round(groundY - butterfly.altitude + bob);
    const drawSize = landed ? 17 : 24;

    ctx.save();
    ctx.globalAlpha = landed ? 0.16 : Math.max(0.06, 0.20 - butterfly.altitude * 0.004);
    ctx.fillStyle = "#172414";
    ctx.beginPath();
    ctx.ellipse(x, groundY + 2, landed ? 6 : 8, landed ? 2 : 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    if (butterfly.direction < 0) ctx.scale(-1, 1);
    if (!landed) ctx.rotate(Math.sin(butterfly.driftPhase) * 0.12);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(image, sourceX, sourceY, cellW, cellH, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    ctx.restore();
  }

  root.createGardenButterflies = createGardenButterflies;
  root.drawGardenButterfly = drawGardenButterfly;
})(globalThis);
