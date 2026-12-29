/* Garden coordinates are in the original 1672 x 941 painting. */
(function (root) {
  "use strict";

  const TAU = 2 * Math.PI;
  const sin = Float32Array.from({ length: 2048 }, (_, i) => Math.sin(i * TAU / 2048));
  const phase = radians => Math.round(radians * 2048 / TAU);
  const saturate = x => Math.max(0, Math.min(1, x));
  // Normalized paths in the plane of the pond. Different depths and tempos
  // let the koi pass one another without moving as a single school.
  const koi = [
    { x: -.12, y: .06, rx: .61, ry: .57, speed: .24, start: 2.6, size: 1, body: "#ff922d", patch: "#ffe291" },
    { x: .17, y: -.04, rx: .54, ry: .48, speed: -.29, start: .35, size: .91, body: "#fff1cf", patch: "#df4d22" },
    { x: -.06, y: .12, rx: .44, ry: .61, speed: .32, start: 4.6, size: .78, body: "#ffcc53", patch: "#ad4928" },
  ];

  function swim(ctx, fish, time, close) {
    const t = time * fish.speed + fish.start;
    const a = t + .14 * Math.sin(3*t);
    const x = fish.x + fish.rx * Math.cos(a);
    const y = fish.y + fish.ry * Math.sin(a) + .08 * Math.sin(2*a);
    const dx = -fish.rx * Math.sin(a) * fish.speed;
    const dy = (fish.ry * Math.cos(a) + .16 * Math.cos(2*a)) * fish.speed;
    const depth = .5 + .5 * Math.sin(1.7*t + fish.start);
    const beat = time * (6 + fish.size) + 2 * Math.sin(3*t);
    const scale = fish.size * (1 - .16 * depth) * (close ? 1.26 : 1);
    ctx.save();
    ctx.translate((close ? 296 : 247) + x * (close ? 260 : 240),
      (close ? 92 : 196) + y * (close ? 86 : 109) + .7 * Math.sin(beat*.6));
    ctx.scale(scale, scale * (close ? .59 : .72));
    ctx.rotate(Math.atan2(dy, dx));
    const opacity = (.84 - depth * .36) * (close ? 1 : .88);
    drawKoi(ctx, fish, beat, opacity);
    ctx.restore();
  }

  function drawKoi(ctx, fish, beat, opacity, airborne = false) {
    const bend = 4 * Math.sin(beat);
    if (!airborne) {
      ctx.globalAlpha = opacity * .36;
      ctx.fillStyle = "#07353c";
      ctx.beginPath();
      ctx.ellipse(-2, 3, 14, 5, 0, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = opacity * .8;
    ctx.fillStyle = fish.body;
    ctx.beginPath();
    ctx.moveTo(-10, bend * .45);
    ctx.quadraticCurveTo(-17, bend - 5, -23, bend*1.8 - 5);
    ctx.lineTo(-20, bend*1.8);
    ctx.lineTo(-23, bend*1.8 + 5);
    ctx.quadraticCurveTo(-16, bend + 4, -10, bend * .45);
    ctx.fill();
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(2, side * 5, 4.4, 1.8, -side * (.8 + .24*Math.sin(beat)), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = opacity;
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.bezierCurveTo(13,-8, 0,-7, -15,bend-1);
    ctx.lineTo(-15,bend+1);
    ctx.bezierCurveTo(0,7, 13,8, 14,0);
    ctx.fill();
    ctx.fillStyle = fish.patch;
    ctx.beginPath();
    ctx.ellipse(6,0,3.6,4.5,.3,0,TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-4,bend*.23,2.5,3.1,-.3,0,TAU);
    ctx.fill();
    ctx.fillStyle = "#392922";
    ctx.fillRect(10,-3,1.6,1.6);
    ctx.fillRect(10,1.4,1.6,1.6);
    ctx.globalAlpha = opacity * (.48 + .25*Math.sin(beat*.55));
    ctx.fillStyle = "#fffcdc";
    ctx.beginPath();
    ctx.ellipse(3,-1,7,.95,-bend*.028,0,TAU);
    ctx.fill();
  }
  root.gardenKoi = { fish: koi, draw: drawKoi };
  let localPool;
  if (root.location?.protocol === "file:") {
    const script = document.createElement("script");
    script.src = new URL("../assets/locations/overlays/garden-water-source.js", document.currentScript.src).href;
    script.onload = () => {
      localPool = new Image();
      localPool.src = root.gardenWaterSource;
      delete root.gardenWaterSource;
    };
    document.head.appendChild(script);
  }

  function create(image, close = false) {
    const [ox, oy, width, height] = close ? [0, 96, 640, 192] : [950, 32, 502, 316];
    const layer = document.createElement("canvas");
    layer.width = width;
    layer.height = height;
    const c = layer.getContext("2d", { willReadFrequently: true });
    const usingCrop = localPool?.naturalWidth === width;
    if (close && image.naturalWidth === width) c.drawImage(image, 0, 0);
    else if (close) c.drawImage(image, 0, -oy, 640, 360);
    else if (usingCrop) c.drawImage(localPool, 0, 0);
    else c.drawImage(image, -ox, -oy);
    let source;
    try {
      source = c.getImageData(0, 0, width, height).data;
    } catch (error) {
      // Some browsers isolate file:// images. Keep the original pool visible
      // and draw only the generated light pattern without reading those pixels.
      if (error.name !== "SecurityError") throw error;
    }
    const frame = c.createImageData(width, height);
    const out = frame.data;
    // Static spatial phases. Compress the vertical axis for the garden perspective.
    // 11 floats per water pixel: idx, 4 wave phases, dirX, dirY, waterfallForce, fade, shoreDist, baseAlpha.
    const fields = new Float32Array(width * height * 11);
    const shore = new Uint8Array(width * height);
    const shoreDistMap = new Float32Array(width * height);
    const INF_DIST = 64;
    if (source) {
      const rawShore = new Uint8Array(width * height);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = y * width + x;
          const wx = x + ox, wy = y + oy;
          const edge = close
            ? Math.hypot((wx - 296) / 260, (wy - 188) / 86)
            : Math.hypot((wx - 1197) / 240, (wy - 228) / 109);
          const isRim = edge >= 0.995 || wy <= (close ? 102 : 119);
          rawShore[i] = isRim || source[4 * i + 2] - source[4 * i] < 8 ? 1 : 0;
        }
      }
      // Drop tiny 1-3px underwater flecks so foam rings hug only the real stone rim & lily pads.
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = y * width + x;
          let keep = rawShore[i];
          if (keep && x >= 2 && x < width - 2 && y >= 2 && y < height - 2) {
            let neighbors = 0;
            for (let dy = -2; dy <= 2; dy++) {
              const row = (y + dy) * width + x;
              for (let dx = -2; dx <= 2; dx++) neighbors += rawShore[row + dx];
            }
            if (neighbors < 11) keep = 0;
          }
          shore[i] = keep;
          shoreDistMap[i] = keep ? 0 : INF_DIST;
        }
      }
      // Two-pass Chamfer distance transform (exact pixel distance to nearest stone rim or lily pad).
      const DIAG = 1.41421356;
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const i = y * width + x;
          let d = shoreDistMap[i];
          if (d === 0) continue;
          d = Math.min(d, shoreDistMap[i - 1] + 1, shoreDistMap[i - width] + 1,
            shoreDistMap[i - width - 1] + DIAG, shoreDistMap[i - width + 1] + DIAG);
          shoreDistMap[i] = d;
        }
      }
      for (let y = height - 2; y >= 1; y--) {
        for (let x = width - 2; x >= 1; x--) {
          const i = y * width + x;
          let d = shoreDistMap[i];
          if (d === 0) continue;
          d = Math.min(d, shoreDistMap[i + 1] + 1, shoreDistMap[i + width] + 1,
            shoreDistMap[i + width - 1] + DIAG, shoreDistMap[i + width + 1] + DIAG);
          shoreDistMap[i] = d;
        }
      }
    }
    const sunGlints = [];
    let glintSeed = 0x51a7c3;
    const nextRand = () => {
      glintSeed = (Math.imul(glintSeed, 1664525) + 1013904223) >>> 0;
      return glintSeed / 4294967296;
    };
    const bell = (v) => Math.exp(-v * v);
    const sstep = (a, b, v) => {
      const t = saturate((v - a) / (b - a));
      return t * t * (3 - 2 * t);
    };
    let count = 0;
    for (let y = close ? 102 : 118; y < (close ? 280 : 338); y++) {
      for (let x = close ? 32 : 955; x < (close ? 560 : 1440); x++) {
        const dx = x - (close ? 393 : 1290), dy = (y - (close ? 115 : 143)) * (close ? 2.95 : 2.24);
        const r = Math.hypot(dx, dy);
        const edge = close ? Math.hypot((x - 296) / 260, (y - 188) / 86) : Math.hypot((x - 1197) / 240, (y - 228) / 109);
        const i = (y - oy) * width + x - ox;
        const k = 4 * i;
        const rimDist = Math.max(0, (1 - edge) * (close ? 140 : 125));
        const shoreDist = source ? Math.min(rimDist, shoreDistMap[i]) : rimDist;
        // Crisp 1.5px water edge right up to stones & lily pads so lapping foam rings aren't erased by alpha fade!
        const clearance = source ? saturate((shoreDistMap[i] - 0.5) / 2.2) : 1;
        const refractClearance = source ? saturate(shoreDistMap[i] / 6.0) : 1;
        const mask = saturate((1 - edge) * 32) * clearance * saturate((y - (close ? 102 : 119)) / 10);
        if (!mask) continue;
        const baseAlpha = Math.round(255 * mask);
        out[k + 3] = baseAlpha;
        fields[count++] = i;
        fields[count++] = phase(r * 0.174 + 0.7 * Math.sin(x * 0.061) + r * 0.005 * Math.sin(x * 0.042 + y * 0.09));
        fields[count++] = phase(x * 0.054 + y * 0.303 + 1.1 * Math.sin(x * 0.09));
        fields[count++] = phase(x * 0.123 - y * 0.196 + 0.8 * Math.cos(y * 0.15));
        fields[count++] = phase(x * 0.032 + y * 0.081);
        fields[count++] = dx / (r + 1);
        fields[count++] = dy / (r + 1);
        fields[count++] = 1 / (1 + r * 0.005);
        fields[count++] = saturate((y - (close ? 108 : 130)) / 32) * saturate((1 - edge) * 10) * refractClearance;
        fields[count++] = shoreDist;
        fields[count++] = baseAlpha;

        // Deterministic sunlit pixel sparkles on open water (pixel-summer-harbor layer 02).
        if (mask > 0.85 && shoreDist > 8 && (x % 11 === 0) && (y % 9 === 0) && nextRand() < (close ? 0.055 : 0.065)) {
          sunGlints.push({
            x: x - ox + (nextRand() - 0.5) * 4,
            y: y - oy + (nextRand() - 0.5) * 3,
            speed: 1.15 + nextRand() * 1.45,
            phase: nextRand() * TAU,
            warm: nextRand() < 0.55,
            size: nextRand() < 0.35 ? 2 : 1,
          });
        }
      }
    }

    function surface(time) {
      const t = phase(time * 4.5), a = phase(time * 2.9);
      const b = phase(time * 2.1), drift = phase(time * 1.18);
      for (let n = 0; n < count; n += 11) {
        const i = fields[n], k = 4 * i;
        const swell = sin[(fields[n + 4] - drift) & 2047];
        const wave = sin[(fields[n + 1] - t + swell * 220) & 2047];
        const first = sin[(fields[n + 2] - a + 260 * wave) & 2047];
        const cross = sin[(fields[n + 3] + b + 290 * swell) & 2047];
        const force = fields[n + 7], fade = fields[n + 8], shoreDist = fields[n + 9], baseAlpha = fields[n + 10];
        const push = wave * force * 2.9;
        const u = (fields[n + 5] * push + 1.9 * cross + 1.4 * swell) * fade;
        const v = (fields[n + 6] * push + 1.25 * first + 0.6 * cross) * fade;
        const ix = Math.floor(u), iy = Math.floor(v);
        const fx = u - ix, fy = v - iy;
        const p = (i + ix + iy * width) * 4;
        const q = p + width * 4;
        // Narrow sunlit crests appear only where two ripples meet.
        const crest = Math.max(0, wave + 0.48 * first + 0.4 * cross - 1.17);
        const glint = Math.max(0, first + cross + 0.38 * swell - 1.99);
        let light = (wave * 9 * force + first * 3 + cross * 2 +
          crest * crest * 103 * force + glint * glint * 239) * (0.5 + fade * 0.5);

        // Soft pixel-stepped quantization (blended 42% so pixel art stays crisp without harsh banding).
        const stepped = Math.round(light / 9) * 9;
        light = light * 0.58 + stepped * 0.42;

        // Gentle shallow sunlit caustic shimmer near the stone rim & lily pads.
        let caustic = 0;
        if (shoreDist < 28) {
          const shallow = 1 - shoreDist / 28;
          const ridge = Math.max(0, 1 - Math.abs(first - cross) * 3.6);
          const ridge2 = Math.max(0, 1 - Math.abs(wave + swell * 0.7) * 3.0);
          caustic = ridge * ridge * (0.55 + 0.45 * ridge2) * shallow * 16;
        }

        // Calm garden-pool lapping rim: soft breathing edge + one subtle concentric ripple (no river surf).
        let foamMix = 0;
        if (shoreDist < 18) {
          const h1 = 0.5 + 0.5 * swell;
          const h2 = 0.5 + 0.5 * first;
          const h3 = 0.5 + 0.5 * cross;
          const m = sstep(18, 0, shoreDist);
          // 1) Soft breathing contact edge hugging stones & lily pads.
          const breathe = 1.4 + (1.0 + 0.9 * Math.sin(time * 1.75 + h1 * 3.6 + (i % width) * 0.035)) * sstep(0.2, 0.8, h2);
          const front = shoreDist - breathe - (h3 - 0.5) * 1.6;
          foamMix += bell(front / 1.55) * (0.30 + 0.45 * h3) * (0.55 + 0.45 * h2) * 0.42;
          // 2) Subtle slow lapping ripple along the rim.
          const period = 11.5;
          const lapPhase = ((shoreDist - time * 2.6 + h1 * 2.0) % period + period) % period - period * 0.5;
          foamMix += bell(lapPhase / 1.15) * m * 0.24 * sstep(0.28, 0.82, h2);
          foamMix = saturate(foamMix);
          const qFoam = Math.floor(foamMix * 5 + 0.5) / 5;
          foamMix = foamMix * 0.55 + qFoam * 0.45;
        }

        if (!source) {
          const totalLight = light + caustic + foamMix * 160;
          out[k] = totalLight > 0 ? 215 : 0;
          out[k+1] = totalLight > 0 ? 252 : 32;
          out[k+2] = totalLight > 0 ? 255 : 47;
          out[k+3] = Math.min(255, Math.max(Math.abs(light + caustic) * fade * 2, foamMix * 215));
          continue;
        }
        // Foam tint: warm-mint pixel foam (matches our garden's sunlit turquoise palette).
        const foamRgb = [228, 255, 248];
        for (let ch = 0; ch < 3; ch++) {
          const top = source[p+ch] + fx * (source[p+ch+4] - source[p+ch]);
          const bottom = source[q+ch] + fx * (source[q+ch+4] - source[q+ch]);
          const causticTint = ch === 0 ? caustic * 0.95 : ch === 1 ? caustic * 1.05 : caustic * 0.84;
          const waterCol = Math.max(0, Math.min(255,
            top + fy * (bottom - top) + light * (ch === 0 ? 0.8 : 1) + causticTint
          ));
          out[k+ch] = waterCol + (foamRgb[ch] - waterCol) * foamMix;
        }
        out[k + 3] = Math.max(baseAlpha, Math.round(255 * Math.min(1, foamMix * 1.25)));
      }
      c.putImageData(frame, 0, 0);
      // Reuse the water alpha mask, including the cutouts for lily pads.
      c.save();
      if (source) c.globalCompositeOperation = "source-atop";
      for (const fish of koi) swim(c, fish, time, close);
      // Discrete pixel sun glints with individual sine lifecycles.
      for (let g = 0; g < sunGlints.length; g += 1) {
        const pt = sunGlints[g];
        const s = Math.sin(time * pt.speed + pt.phase);
        if (s <= 0.58) continue;
        const alpha = Math.pow((s - 0.58) / 0.42, 2.0) * (close ? 0.62 : 0.74);
        c.globalAlpha = alpha;
        c.fillStyle = pt.warm ? "#fff9d6" : "#dffeff";
        const gx = Math.round(pt.x);
        const gy = Math.round(pt.y);
        c.fillRect(gx, gy, pt.size, pt.size);
        if (pt.size > 1 && alpha > 0.42) {
          c.globalAlpha = alpha * 0.45;
          c.fillRect(gx - 1, gy, 1, 1);
          c.fillRect(gx + pt.size, gy, 1, 1);
        }
      }
      c.restore();
    }

    function waterfall(ctx, time) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "#e2fcff";
      for (let i = 0; i < 36; i++) {
        const p = (time * (1.32 + i % 5 * 0.11) + i * 0.618) % 1;
        const x = 1270 + (i * 19 % 51) - 9 * Math.sin(p * 1.57);
        const y = 69 + p * p * 69;
        ctx.globalAlpha = 0.47 * Math.sin(p * Math.PI);
        ctx.lineWidth = 0.8 + i % 3 * 0.45;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 3 * (1 - p), y + 4 + 9 * p);
        ctx.stroke();
      }
      for (let i = 0; i < 38; i++) {
        const p = (time * 1.65 + i * 0.618) % 1;
        const x = 1288 + ((i * 23 % 55) - 27) * (1 + 0.45 * p);
        const y = 143 + 8 * p - (6 + i % 9) * Math.sin(p * Math.PI);
        ctx.globalAlpha = 0.62 * Math.sin(p * Math.PI);
        ctx.fillStyle = "#d5faff";
        ctx.beginPath();
        ctx.arc(x, y, 0.65 + (i % 4) * 0.3, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    let last = -Infinity;
    let localRenderer;
    function draw(ctx, time) {
      if (!close && !source && !usingCrop && localPool?.naturalWidth === width) {
        localRenderer ??= create(image);
        return localRenderer.draw(ctx, time);
      }
      if (time - last >= 1 / 32 || time < last) {
        surface(time);
        last = time;
      }
      if (close) {
        ctx.save();
        ctx.globalAlpha *= .72;
        ctx.drawImage(layer, 0, 192, 1280, 384);
        ctx.restore();
        ctx.save();
        ctx.translate(785, 230);
        ctx.scale(1.5, 1.48);
        ctx.transform(1, 0, -0.07, 1, 0, 0);
        ctx.translate(-1288, -143);
        waterfall(ctx, time);
        ctx.restore();
        return;
      }
      ctx.drawImage(layer, ox, oy);
      waterfall(ctx, time);
    }
    return { draw };
  }
  root.createGardenWater = create;
})(globalThis);
