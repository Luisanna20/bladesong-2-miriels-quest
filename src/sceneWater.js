/* Native-map water surfaces for the street and the forest. */
(function (root) {
  "use strict";
  const tau = Math.PI * 2;
  const sine = Float32Array.from({ length: 2048 }, (_, i) => Math.sin(i * tau / 2048));
  const phase = angle => Math.round(angle * 2048 / tau);
  const clamp = n => Math.min(1, Math.max(0, n));
  const local = root.location?.protocol === "file:";
  let crops;
  function localCrop(index) {
    if (!crops) {
      crops = [new Image(), new Image()];
      const script = document.createElement("script");
      script.src = "./assets/locations/overlays/scene-water-sources.js";
      script.onload = () => {
        crops.forEach((image, i) => { image.src = root.sceneWaterSources[i]; });
        delete root.sceneWaterSources;
      };
      document.head.appendChild(script);
    }
    return crops[index];
  }

  function create(image, fountain, canal = null) {
    const [ox, oy, w, h] = canal ? [canal.x, canal.y, canal.w, canal.h] : fountain ? [30, 578, 300, 240] : [168, 590, 548, 300];
    const layer = document.createElement("canvas");
    layer.width = w;
    layer.height = h;
    const c = layer.getContext("2d", { willReadFrequently: true });
    const source = local && !canal ? localCrop(fountain ? 0 : 1) : image;
    let pixels, frame, fields, count = 0, last = -Infinity;
    let sunGlints = [];
    const bell = v => Math.exp(-v * v);
    const sstep = (a, b, v) => {
      const t = clamp((v - a) / (b - a));
      return t * t * (3 - 2 * t);
    };

    function prepare() {
      if (!source?.complete || !source.naturalWidth) return false;
      if (local) c.drawImage(source, 0, 0);
      else c.drawImage(source, -ox, -oy, 1672, 941);
      pixels = c.getImageData(0, 0, w, h).data;
      frame = c.createImageData(w, h);
      // 9 floats per water pixel: idx, 4 wave phases, dirX, dirY, fade, shoreDist.
      fields = new Float32Array(w * h * 9);
      const rawWater = new Uint8Array(w * h);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x, k = 4 * i;
          const X = x + ox, Y = y + oy;
          if (canal) {
            if (!canal.channel(X, Y) || pixels[k + 2] < pixels[k] + 10 || pixels[k + 1] < pixels[k] + 5) continue;
          } else if (fountain) {
            const upper = Math.hypot((X - 170) / 32, (Y - 642) / 12) < 1 && Math.abs(X - 169) > 16;
            const basin = Math.hypot((X - 181) / 135, (Y - 746) / 58) < 1 &&
              (Math.abs(X - 173) > 50 || Y > 761 || (Y > 731 && Math.hypot(X - 173, (Y - 731) * 1.75) > 53));
            if (!(upper || basin) || pixels[k + 2] + 7 < pixels[k]) continue;
          } else if (pixels[k + 3] < 200 || pixels[k + 2] < pixels[k] + 5) continue;
          rawWater[i] = 1;
        }
      }
      // Two-pass Chamfer distance transform up to 22px (for both refraction edge fade & calm shore lapping).
      const dist = new Float32Array(w * h);
      const INF = 24;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          if (!rawWater[i]) { dist[i] = 0; continue; }
          // Ignore 1-2px isolated non-water flecks inside open water so rings hug real banks/lilies only.
          dist[i] = INF;
        }
      }
      // Fill tiny 1-2px holes inside open water when computing foam shore distance.
      const foamDist = new Float32Array(w * h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          // Railings, leaves and the map edge only cover the canal, so no foam gathers there.
          let isBank = !rawWater[i] && (!canal?.shore || canal.shore(x + ox, y + oy));
          if (isBank && x >= 2 && x < w - 2 && y >= 2 && y < h - 2) {
            let bankNeighbors = 0;
            for (let dy = -2; dy <= 2; dy++) {
              const row = (y + dy) * w + x;
              for (let dx = -2; dx <= 2; dx++) if (!rawWater[row + dx]) bankNeighbors++;
            }
            if (bankNeighbors < 10) isBank = false;
          }
          foamDist[i] = isBank ? 0 : INF;
        }
      }
      const DIAG = 1.41421356;
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          if (dist[i] > 0) {
            dist[i] = Math.min(dist[i], dist[i - 1] + 1, dist[i - w] + 1,
              dist[i - w - 1] + DIAG, dist[i - w + 1] + DIAG);
          }
          if (foamDist[i] > 0) {
            foamDist[i] = Math.min(foamDist[i], foamDist[i - 1] + 1, foamDist[i - w] + 1,
              foamDist[i - w - 1] + DIAG, foamDist[i - w + 1] + DIAG);
          }
        }
      }
      for (let y = h - 2; y >= 1; y--) {
        for (let x = w - 2; x >= 1; x--) {
          const i = y * w + x;
          if (dist[i] > 0) {
            dist[i] = Math.min(dist[i], dist[i + 1] + 1, dist[i + w] + 1,
              dist[i + w - 1] + DIAG, dist[i + w + 1] + DIAG);
          }
          if (foamDist[i] > 0) {
            foamDist[i] = Math.min(foamDist[i], foamDist[i + 1] + 1, foamDist[i + w] + 1,
              foamDist[i + w - 1] + DIAG, foamDist[i + w + 1] + DIAG);
          }
        }
      }

      sunGlints = [];
      let seed = canal ? 0x31c4a9 : fountain ? 0x77b21f : 0x458e2b;
      const rand = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      count = 0;
      for (let i = w + 1; i < dist.length - w - 1; i++) {
        const d = dist[i];
        if (!d) continue;
        const x = i % w + ox, y = Math.floor(i / w) + oy;
        const dx = x - 173, dy = (y - (y < 670 ? 642 : 737)) * 2.2;
        const r = Math.hypot(dx, dy) || 1;
        const fade = Math.min(1, d / 6);
        const edgeAlpha = Math.min(1, d / 2.2);
        frame.data[i * 4 + 3] = Math.round(255 * edgeAlpha);
        fields[count++] = i;
        if (canal) {
          // Project onto the diagonal flow, correcting for the foreshortened bank.
          const along = (y - 800) - .52 * (x - 1510);
          const across = (y - 800) + .57 * (x - 1510);
          fields[count++] = phase(.124 * along + 1.1 * Math.sin(.081 * across));
          fields[count++] = phase(.176 * along + .16 * across + .7 * Math.sin(.12 * across));
          fields[count++] = phase(-.23 * along - .32 * across + Math.sin(.1 * x));
          fields[count++] = phase(.049 * along + .65 * Math.sin(.055 * across));
          fields[count++] = -.93;
          fields[count++] = .84;
          fields[count++] = fade;
          fields[count++] = foamDist[i];
        } else {
          fields[count++] = phase(fountain ? r * 0.31 + Math.sin(x * 0.11) * 0.55 : x * 0.038 + y * 0.27 + Math.sin(x * 0.07));
          fields[count++] = phase(x * 0.105 - y * 0.24 + Math.sin(y * 0.09));
          fields[count++] = phase(x * 0.16 + y * 0.41 + Math.sin(x * 0.15));
          fields[count++] = phase(x * 0.044 + y * 0.093);
          fields[count++] = fountain ? dx / r : 0.7;
          fields[count++] = fountain ? dy / r : 0.9;
          fields[count++] = fade;
          fields[count++] = foamDist[i];
        }
        const lx = i % w, ly = Math.floor(i / w);
        const glintChance = canal ? 0.075 : fountain ? 0.09 : 0.045;
        if (d > 5 && (lx % 12 === 0) && (ly % 10 === 0) && rand() < glintChance) {
          sunGlints.push({
            x: lx + (rand() - 0.5) * 4,
            y: ly + (rand() - 0.5) * 3,
            speed: 1.05 + rand() * 1.4,
            phase: rand() * tau,
            warm: rand() < (canal ? 0.55 : 0.65),
            size: rand() < 0.3 ? 2 : 1,
          });
        }
      }
      return true;
    }

    function update(time) {
      const a = phase(time * (canal ? 3.3 : fountain ? 6.6 : 2.65));
      const b = phase(time * (canal ? 4.1 : fountain ? 3.9 : 1.85));
      const t = phase(time * (canal ? 5.2 : fountain ? 4.7 : 2.24));
      const drift = phase(time * 1.17);
      const out = frame.data, stride = w * 4;
      const foamRange = canal ? 18 : fountain ? 11 : 15;
      const foamSpeed = canal ? 3.8 : fountain ? 3.2 : 2.1;
      const foamStrength = canal ? 0.44 : fountain ? 0.36 : 0.32;
      const foamRgb = canal ? [226, 250, 248] : fountain ? [232, 253, 255] : [206, 236, 224];

      for (let n = 0; n < count; n += 9) {
        const i = fields[n], fade = fields[n + 7], shoreDist = fields[n + 8];
        const swell = sine[(fields[n + 4] - drift) & 2047];
        const wave = sine[(fields[n + 1] - a + 185 * swell) & 2047];
        const cross = sine[(fields[n + 2] - b + 220 * wave) & 2047];
        const ripple = sine[(fields[n + 3] + t + 245 * cross) & 2047];
        const u = (2.45 * wave * fields[n + 5] + 1.45 * cross + 0.82 * swell) * fade;
        const v = (1.6 * wave * fields[n + 6] + 0.84 * ripple + 0.55 * cross) * fade;
        const ix = Math.floor(u), iy = Math.floor(v);
        const fx = u - ix, fy = v - iy;
        const p = (i + ix + iy * w) * 4, q = p + stride;
        const crest = Math.max(0, wave + cross * 0.58 + ripple * 0.47 - 1.28);
        const sparkle = Math.max(0, cross + ripple + 0.45 * swell - 2.02);
        const exposure = canal ? .32 + .94 * clamp((pixels[i * 4 + 2] - 14) / 52) : fountain ? 1.25 : .82;
        let light = (wave * 6 + cross * 3 + ripple * 1.8 + crest * crest * 86 +
          sparkle * sparkle * 260) * exposure;
        // Subtle pixel-art crest stepping (35% blend).
        const stepped = Math.round(light / 9) * 9;
        light = light * 0.65 + stepped * 0.35;

        // Calm breathing contact rim + one subtle lapping ripple along stone banks & reeds.
        let foamMix = 0;
        if (shoreDist < foamRange) {
          const h1 = 0.5 + 0.5 * swell;
          const h2 = 0.5 + 0.5 * cross;
          const h3 = 0.5 + 0.5 * ripple;
          const m = sstep(foamRange, 0, shoreDist);
          const breathe = 1.3 + (0.9 + 0.85 * Math.sin(time * (canal ? 2.2 : 1.65) + h1 * 3.5 + (i % w) * 0.04)) * sstep(0.2, 0.8, h2);
          const front = shoreDist - breathe - (h3 - 0.5) * 1.4;
          foamMix += bell(front / 1.45) * (0.30 + 0.45 * h3) * (0.55 + 0.45 * h2) * foamStrength;
          const period = canal ? 10.5 : 11.5;
          const lap = ((shoreDist - time * foamSpeed + h1 * 2.0) % period + period) % period - period * 0.5;
          foamMix += bell(lap / 1.15) * m * (foamStrength * 0.56) * sstep(0.28, 0.82, h2);
          foamMix = clamp(foamMix);
          const qFoam = Math.floor(foamMix * 5 + 0.5) / 5;
          foamMix = foamMix * 0.55 + qFoam * 0.45;
        }

        for (let ch = 0; ch < 3; ch++) {
          const top = pixels[p + ch] + fx * (pixels[p + ch + 4] - pixels[p + ch]);
          const bottom = pixels[q + ch] + fx * (pixels[q + ch + 4] - pixels[q + ch]);
          const waterCol = Math.max(0, Math.min(255, top + fy * (bottom - top) + light * (ch === 0 ? 0.82 : 1)));
          out[i * 4 + ch] = waterCol + (foamRgb[ch] - waterCol) * foamMix;
        }
      }
      c.putImageData(frame, 0, 0);

      // Reuse the exact water alpha so fins and ripples disappear behind masonry.
      if (canal?.drawSurface) {
        c.save();
        c.globalCompositeOperation = "source-atop";
        c.translate(-ox, -oy);
        canal.drawSurface(c);
        c.restore();
      }

      // Subtle discrete sunlit pixel glints.
      if (sunGlints.length > 0) {
        c.save();
        c.globalCompositeOperation = "source-atop";
        for (let g = 0; g < sunGlints.length; g += 1) {
          const pt = sunGlints[g];
          const s = Math.sin(time * pt.speed + pt.phase);
          if (s <= 0.62) continue;
          const alpha = Math.pow((s - 0.62) / 0.38, 2.0) * (canal ? 0.65 : fountain ? 0.72 : 0.54);
          c.globalAlpha = alpha;
          c.fillStyle = pt.warm ? "#fff7d2" : "#dcfcff";
          c.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
        }
        c.restore();
      }
    }

    return function draw(ctx, time) {
      if (!pixels && !prepare()) return;
      if (time < last || time - last >= 1 / 32) {
        update(time);
        last = time;
      }
      ctx.drawImage(layer, ox, oy);
    };
  }

  function streams(ctx, time) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#e4faff";
    ctx.fillStyle = "#e4faff";
    // A short crown jet, then narrow overflows from the lip to the lower pool.
    for (const [sx, sy, ex, ey, spread] of [
      [167,596,151,644,-7], [169,594,188,643,6],
      [124,653,110,741,-5], [146,661,139,763,-3],
      [187,661,193,765,3], [217,651,234,738,6],
    ]) {
      const high = sy < 620;
      const x = p => sx + (ex - sx) * p + spread * p * (1 - p);
      const y = p => sy + (ey - sy) * p * p - (high ? 28 : 0) * p * (1 - p);
      ctx.globalAlpha = 0.24;
      ctx.lineWidth = high ? 1.6 : 2.3;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo((sx + ex + spread) / 2, sy - (high ? 14 : 0), ex, ey);
      ctx.stroke();
      for (let j = 0; j < 13; j++) {
        const p = (time * (high ? 1.7 : 1.15) + j * 0.618 + sx) % 1;
        const dx = Math.sin(j * 72 + sx) * 1.65;
        const end = clamp(p + 0.06);
        ctx.globalAlpha = (0.35 + 0.34 * Math.sin(p * Math.PI)) * (1 - j / 19);
        ctx.lineWidth = 0.7 + j % 3 * 0.35;
        ctx.beginPath();
        ctx.moveTo(x(p) + dx, y(p));
        ctx.lineTo(x(end) + dx, y(end));
        ctx.stroke();
        const s = (time * 2.4 + j * 0.39 + ex) % 1;
        ctx.globalAlpha = 0.74 * Math.sin(s * Math.PI);
        ctx.beginPath();
        ctx.arc(ex + dx * 5 * s, ey - (3 + j % 6) * 4 * s * (1-s), 0.6 + j % 3 * 0.25, 0, tau);
        ctx.fill();
      }
      for (let j = 0; j < 2; j++) {
        const p = (time * 0.92 + j * 0.5 + ex * 0.13) % 1;
        ctx.globalAlpha = 0.46 * Math.sin(p * Math.PI);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(ex, ey, 2 + p * (high ? 8 : 17), 1 + p * (high ? 3 : 6), 0, 0, tau);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  root.createSceneWater = create;
  root.drawFountainStreams = streams;
})(globalThis);
