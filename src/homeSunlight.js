(function initHomeSunlight(root) {
  "use strict";

  const ROOM_SUNBEAMS = {
    bedroom: [
      {
        id: "bedroom-main-window",
        // Arched window glass -> painted floor sun rectangle
        topLeft: { x: 774, y: 112 },
        topRight: { x: 882, y: 112 },
        bottomLeft: { x: 786, y: 472 },
        bottomRight: { x: 966, y: 472 },
        // Floor patch center & extents for soft bloom and character exposure
        zone: { cx: 866, cy: 404, rx: 112, ry: 92, topY: 280, bottomY: 492 },
        shadowOffset: { x: 24, y: 11 },
        intensity: 1.0,
        tint: [255, 232, 166],
        shafts: [
          { t0: 0.04, t1: 0.34, weight: 0.95, phase: 0.2 },
          { t0: 0.36, t1: 0.66, weight: 1.0, phase: 1.9 },
          { t0: 0.68, t1: 0.96, weight: 0.88, phase: 3.7 },
        ],
        moteCount: 18,
      },
      {
        id: "bedroom-side-window",
        // Small arched side window over the writing desk
        topLeft: { x: 1432, y: 326 },
        topRight: { x: 1446, y: 396 },
        bottomLeft: { x: 1292, y: 468 },
        bottomRight: { x: 1368, y: 522 },
        zone: { cx: 1345, cy: 472, rx: 70, ry: 55, topY: 390, bottomY: 530 },
        shadowOffset: { x: -20, y: 10 },
        intensity: 0.42,
        tint: [255, 224, 154],
        shafts: [
          { t0: 0.1, t1: 0.88, weight: 0.85, phase: 2.5 },
        ],
        moteCount: 6,
      },
    ],
    hall: [
      {
        id: "hall-main-window",
        topLeft: { x: 794, y: 116 },
        topRight: { x: 874, y: 116 },
        bottomLeft: { x: 774, y: 438 },
        bottomRight: { x: 936, y: 438 },
        zone: { cx: 848, cy: 368, rx: 104, ry: 86, topY: 255, bottomY: 455 },
        shadowOffset: { x: 18, y: 12 },
        intensity: 0.88,
        tint: [255, 228, 162],
        shafts: [
          { t0: 0.06, t1: 0.46, weight: 0.95, phase: 0.8 },
          { t0: 0.52, t1: 0.94, weight: 0.92, phase: 2.8 },
        ],
        moteCount: 14,
      },
    ],
    kitchen: [
      {
        id: "kitchen-window",
        topLeft: { x: 1052, y: 108 },
        topRight: { x: 1152, y: 108 },
        bottomLeft: { x: 1054, y: 422 },
        bottomRight: { x: 1192, y: 422 },
        zone: { cx: 1118, cy: 368, rx: 94, ry: 78, topY: 265, bottomY: 446 },
        shadowOffset: { x: 18, y: 10 },
        intensity: 0.94,
        tint: [255, 232, 164],
        shafts: [
          { t0: 0.05, t1: 0.44, weight: 0.96, phase: 0.5 },
          { t0: 0.50, t1: 0.95, weight: 0.92, phase: 2.3 },
        ],
        moteCount: 14,
      },
    ],
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function seededRandom(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function beamPoint(beam, u, v) {
    const topX = lerp(beam.topLeft.x, beam.topRight.x, u);
    const topY = lerp(beam.topLeft.y, beam.topRight.y, u);
    const botX = lerp(beam.bottomLeft.x, beam.bottomRight.x, u);
    const botY = lerp(beam.bottomLeft.y, beam.bottomRight.y, u);
    return { x: lerp(topX, botX, v), y: lerp(topY, botY, v) };
  }

  function createHomeSunlight() {
    const motesByBeam = new Map();
    const actorPrev = new WeakMap();
    let tintCanvas = null;
    let tintCtx = null;

    function ensureTintBuffer(w, h) {
      if (typeof document === "undefined") return null;
      if (!tintCanvas) {
        tintCanvas = document.createElement("canvas");
        tintCtx = tintCanvas.getContext("2d");
      }
      const needW = Math.max(64, Math.ceil(w));
      const needH = Math.max(64, Math.ceil(h));
      if (tintCanvas.width < needW) tintCanvas.width = needW;
      if (tintCanvas.height < needH) tintCanvas.height = needH;
      return { canvas: tintCanvas, ctx: tintCtx };
    }

    function initMotes(beam) {
      const rand = seededRandom(beam.id.split("").reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 17));
      const list = [];
      for (let i = 0; i < beam.moteCount; i++) {
        list.push({
          u: 0.08 + rand() * 0.84,
          v: 0.08 + rand() * 0.84,
          du: (rand() - 0.5) * 0.032,
          dv: 0.022 + rand() * 0.028,
          swirlX: 0,
          swirlY: 0,
          radius: 1.2 + rand() * 1.5,
          phase: rand() * Math.PI * 2,
          twinkleSpeed: 1.1 + rand() * 1.4,
        });
      }
      motesByBeam.set(beam.id, list);
      return list;
    }

    function getBeams(roomKey) {
      return ROOM_SUNBEAMS[roomKey] || null;
    }

    function sampleBeamExposure(beam, x, y, time) {
      const z = beam.zone;
      if (!z) return 0;
      const dx = (x - z.cx) / z.rx;
      const dy = (y - z.cy) / z.ry;
      const dist = Math.hypot(dx, dy);
      if (dist >= 1.28) return 0;
      const radial = 1 - smoothstep(0.42, 1.22, dist);
      const vBand = smoothstep(z.topY - 25, z.topY + 25, y) * (1 - smoothstep(z.bottomY - 28, z.bottomY + 28, y));
      const sway = 0.92 + 0.08 * Math.sin(time * 0.65 + beam.shafts[0].phase);
      return clamp(radial * vBand * beam.intensity * sway, 0, 1);
    }

    function getActorExposure(roomKey, x, y, time) {
      const beams = getBeams(roomKey);
      if (!beams) return { factor: 0, shadowX: 0, shadowY: 0, tint: [255, 232, 166] };
      let bestFactor = 0;
      let bestBeam = beams[0];
      for (const beam of beams) {
        const f = sampleBeamExposure(beam, x, y, time);
        if (f > bestFactor) {
          bestFactor = f;
          bestBeam = beam;
        }
      }
      return {
        factor: bestFactor,
        shadowX: bestBeam.shadowOffset.x,
        shadowY: bestBeam.shadowOffset.y,
        tint: bestBeam.tint,
      };
    }

    function update(roomKey, dt, actors) {
      const beams = getBeams(roomKey);
      if (!beams) return;
      const stepDt = clamp(dt || 0.016, 0.001, 0.05);

      const movers = [];
      for (const actor of actors || []) {
        if (!actor || typeof actor.x !== "number") continue;
        const prev = actorPrev.get(actor);
        let vx = 0;
        let vy = 0;
        if (prev && prev.roomKey === roomKey) {
          vx = (actor.x - prev.x) / stepDt;
          vy = (actor.y - prev.y) / stepDt;
        }
        actorPrev.set(actor, { x: actor.x, y: actor.y, roomKey });
        const speed = Math.hypot(vx, vy);
        if (speed > 18) {
          movers.push({ x: actor.x, y: actor.y - 54, vx, vy, speed: Math.min(speed, 240) });
        }
      }

      for (const beam of beams) {
        const motes = motesByBeam.get(beam.id) || initMotes(beam);
        const beamW = Math.max(40, ((beam.topRight.x - beam.topLeft.x) + (beam.bottomRight.x - beam.bottomLeft.x)) * 0.5);
        const beamH = Math.max(80, beam.bottomLeft.y - beam.topLeft.y);

        for (const m of motes) {
          m.u += m.du * stepDt + (m.swirlX / beamW) * stepDt;
          m.v += m.dv * stepDt + (m.swirlY / beamH) * stepDt;
          m.swirlX *= Math.exp(-2.6 * stepDt);
          m.swirlY *= Math.exp(-2.6 * stepDt);

          const pos = beamPoint(beam, m.u, m.v);
          for (const mover of movers) {
            const dx = pos.x - mover.x;
            const dy = pos.y - mover.y;
            const d = Math.hypot(dx, dy);
            if (d < 84 && d > 1) {
              const push = (1 - d / 84) * (mover.speed / 160);
              // Gentle wake swirl: slight outward + upward draft as character walks through
              m.swirlX += (mover.vx * 0.22 + (dx / d) * 28) * push * stepDt * 6;
              m.swirlY += (mover.vy * 0.14 - 34 + (dy / d) * 14) * push * stepDt * 6;
            }
          }

          if (m.v > 0.97) {
            m.v = 0.04;
            m.u = 0.1 + ((m.u * 1.37 + 0.19) % 0.8);
            m.swirlX = 0;
            m.swirlY = 0;
          } else if (m.v < 0.02) {
            m.v = 0.04;
            m.swirlY = Math.abs(m.swirlY) * 0.3;
          }
          if (m.u < 0.04) {
            m.u = 0.04;
            m.du = Math.abs(m.du);
          } else if (m.u > 0.96) {
            m.u = 0.96;
            m.du = -Math.abs(m.du);
          }
        }
      }
    }

    function drawFloorGlow(ctx, roomKey, camera, time) {
      const beams = getBeams(roomKey);
      if (!beams) return;
      ctx.save();
      ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
      ctx.globalCompositeOperation = "screen";

      for (const beam of beams) {
        const z = beam.zone;
        const [r, g, b] = beam.tint;
        const pulse = 0.88 + 0.12 * Math.sin(time * 0.65 + beam.shafts[0].phase);
        const alpha = 0.15 * beam.intensity * pulse;
        const grad = ctx.createRadialGradient(z.cx, z.cy, 8, z.cx, z.cy, Math.max(z.rx, z.ry));
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.58, `rgba(${r}, ${Math.round(g * 0.94)}, ${Math.round(b * 0.84)}, ${(alpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(z.cx, z.cy, z.rx * 1.04, z.ry * 0.86, 0.12, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function drawCharacterSunShadow(ctx, roomKey, actor, x, y, shadowW, shadowH, time) {
      const exp = getActorExposure(roomKey, actor.x, actor.y, time);
      if (exp.factor <= 0.03) return exp;
      ctx.save();
      ctx.globalAlpha = 0.16 * exp.factor;
      ctx.fillStyle = "#080c09";
      ctx.beginPath();
      const angle = Math.atan2(exp.shadowY, exp.shadowX);
      const stretchW = shadowW * (0.50 + 0.14 * exp.factor);
      const stretchH = shadowH * 0.78;
      ctx.ellipse(
        x + exp.shadowX * 0.52 * exp.factor,
        y + exp.shadowY * 0.36 * exp.factor,
        stretchW,
        stretchH,
        angle * 0.32,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();
      return exp;
    }

    function drawCharacterSunHighlight(ctx, frame, x, y, scale, flip, exposure) {
      if (!exposure || exposure.factor <= 0.03 || !frame?.image) return;
      const drawW = Math.ceil(frame.image.width * scale);
      const drawH = Math.ceil(frame.image.height * scale);
      const buf = ensureTintBuffer(drawW + 4, drawH + 4);
      if (!buf) return;

      const { canvas: off, ctx: octx } = buf;
      octx.save();
      octx.clearRect(0, 0, drawW + 4, drawH + 4);
      octx.globalCompositeOperation = "source-over";
      octx.translate(2 + (flip ? drawW : 0), 2);
      if (flip) octx.scale(-1, 1);
      octx.drawImage(frame.image, 0, 0, drawW, drawH);

      // Mask rich warm golden sunlight strictly inside the character silhouette, strongest on hair & shoulders
      octx.globalCompositeOperation = "source-atop";
      octx.setTransform(1, 0, 0, 1, 0, 0);
      const [r, g, b] = exposure.tint;
      const grad = octx.createLinearGradient(0, 2, drawW * 0.22, drawH * 0.88);
      grad.addColorStop(0.0, `rgba(${r}, ${Math.min(255, g - 6)}, ${Math.max(85, b - 46)}, 0.78)`);
      grad.addColorStop(0.28, `rgba(${r}, ${Math.max(175, g - 16)}, ${Math.max(75, b - 56)}, 0.42)`);
      grad.addColorStop(0.62, `rgba(${r}, ${Math.max(165, g - 24)}, ${Math.max(68, b - 64)}, 0.14)`);
      grad.addColorStop(1.0, `rgba(${r}, ${Math.max(155, g - 30)}, ${Math.max(60, b - 70)}, 0.0)`);
      octx.fillStyle = grad;
      octx.fillRect(0, 0, drawW + 4, drawH + 4);
      octx.restore();

      const dx = flip
        ? x - (frame.image.width - frame.anchorX) * scale - 2
        : x - frame.anchorX * scale - 2;
      const dy = y - frame.anchorY * scale - 2;

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = 0.36 * exposure.factor;
      ctx.drawImage(off, 0, 0, drawW + 4, drawH + 4, dx, dy, drawW + 4, drawH + 4);
      ctx.restore();
    }

    function drawForegroundRays(ctx, roomKey, camera, time) {
      const beams = getBeams(roomKey);
      if (!beams) return;

      ctx.save();
      ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
      ctx.globalCompositeOperation = "screen";

      for (const beam of beams) {
        const [r, g, b] = beam.tint;
        const baseSway = 0.90 + 0.10 * Math.sin(time * 0.55 + beam.shafts[0].phase);

        // 1. Soft feathered atmospheric haze cone (zero hard top/side edges)
        const hazeLayers = [
          { pad: 0.14, weight: 0.32 },
          { pad: 0.04, weight: 0.48 },
          { pad: -0.06, weight: 0.36 },
        ];
        for (const hl of hazeLayers) {
          const tl = beamPoint(beam, -hl.pad, -0.04);
          const tr = beamPoint(beam, 1 + hl.pad, -0.04);
          const bl = beamPoint(beam, -hl.pad * 1.25, 1.06);
          const br = beamPoint(beam, 1 + hl.pad * 1.25, 1.06);
          const grad = ctx.createLinearGradient(
            (tl.x + tr.x) * 0.5,
            tl.y,
            (bl.x + br.x) * 0.5,
            bl.y
          );
          const a = 0.095 * beam.intensity * baseSway * hl.weight;
          grad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0)`);
          grad.addColorStop(0.16, `rgba(${r}, ${Math.min(255, g + 12)}, ${Math.min(255, b + 24)}, ${(a * 1.15).toFixed(3)})`);
          grad.addColorStop(0.52, `rgba(${r}, ${g}, ${b}, ${(a * 0.78).toFixed(3)})`);
          grad.addColorStop(0.84, `rgba(${r}, ${Math.round(g * 0.94)}, ${Math.round(b * 0.85)}, ${(a * 0.28).toFixed(3)})`);
          grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(tl.x, tl.y);
          ctx.lineTo(tr.x, tr.y);
          ctx.lineTo(br.x, br.y);
          ctx.lineTo(bl.x, bl.y);
          ctx.closePath();
          ctx.fill();
        }

        // 2. Individual feathered window-pane shafts (5 soft nested passes for zero hard edges)
        for (const shaft of beam.shafts) {
          const shimmer = 0.82 + 0.18 * Math.sin(time * 0.72 + shaft.phase);
          const drift = Math.sin(time * 0.35 + shaft.phase) * 0.015;
          const uCenter = (shaft.t0 + shaft.t1) * 0.5 + drift;
          const halfW = (shaft.t1 - shaft.t0) * 0.5;

          const layers = [
            { expand: 1.65, alphaScale: 0.16 },
            { expand: 1.28, alphaScale: 0.26 },
            { expand: 0.96, alphaScale: 0.34 },
            { expand: 0.64, alphaScale: 0.32 },
            { expand: 0.34, alphaScale: 0.22 },
          ];

          for (const layer of layers) {
            const u0 = uCenter - halfW * layer.expand;
            const u1 = uCenter + halfW * layer.expand;
            const tl = beamPoint(beam, u0, -0.02);
            const tr = beamPoint(beam, u1, -0.02);
            const bl = beamPoint(beam, u0, 1.03);
            const br = beamPoint(beam, u1, 1.03);

            const grad = ctx.createLinearGradient(
              (tl.x + tr.x) * 0.5,
              tl.y,
              (bl.x + br.x) * 0.5,
              bl.y
            );
            const peak = 0.14 * beam.intensity * shaft.weight * shimmer * layer.alphaScale;
            grad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0)`);
            grad.addColorStop(0.14, `rgba(${r}, ${Math.min(255, g + 14)}, ${Math.min(255, b + 28)}, ${(peak * 1.18).toFixed(3)})`);
            grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, ${peak.toFixed(3)})`);
            grad.addColorStop(0.78, `rgba(${r}, ${Math.round(g * 0.94)}, ${Math.round(b * 0.82)}, ${(peak * 0.42).toFixed(3)})`);
            grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0)`);

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(tl.x, tl.y);
            ctx.lineTo(tr.x, tr.y);
            ctx.lineTo(br.x, br.y);
            ctx.lineTo(bl.x, bl.y);
            ctx.closePath();
            ctx.fill();
          }
        }

        // 3. Soft glowing dust motes drifting inside the sunbeam
        const motes = motesByBeam.get(beam.id) || initMotes(beam);
        for (const m of motes) {
          const edgeFadeU = smoothstep(0.03, 0.22, m.u) * (1 - smoothstep(0.78, 0.97, m.u));
          const edgeFadeV = smoothstep(0.03, 0.18, m.v) * (1 - smoothstep(0.78, 0.97, m.v));
          const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * m.twinkleSpeed + m.phase));
          const alpha = 0.72 * beam.intensity * edgeFadeU * edgeFadeV * twinkle;
          if (alpha < 0.03) continue;

          const pos = beamPoint(beam, m.u, m.v);
          const x = pos.x + Math.sin(time * 0.8 + m.phase) * 2.5;
          const y = pos.y + Math.cos(time * 0.65 + m.phase) * 1.8;

          // Soft halo
          ctx.fillStyle = `rgba(${r}, ${Math.min(255, g + 14)}, ${Math.min(255, b + 30)}, ${(alpha * 0.32).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, m.radius * 2.1, 0, Math.PI * 2);
          ctx.fill();

          // Bright core
          ctx.fillStyle = `rgba(255, 250, 224, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, m.radius * 0.78, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    return {
      update,
      getActorExposure,
      drawFloorGlow,
      drawCharacterSunShadow,
      drawCharacterSunHighlight,
      drawForegroundRays,
    };
  }

  root.createHomeSunlight = createHomeSunlight;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { createHomeSunlight, ROOM_SUNBEAMS };
  }
})(typeof window !== "undefined" ? window : globalThis);
