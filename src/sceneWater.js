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

    function prepare() {
      if (!source?.complete || !source.naturalWidth) return false;
      if (local) c.drawImage(source, 0, 0);
      else c.drawImage(source, -ox, -oy, 1672, 941);
      pixels = c.getImageData(0, 0, w, h).data;
      frame = c.createImageData(w, h);
      fields = new Float32Array(w * h * 8);
      // A short distance transform fades refraction near stone, reeds and lilies.
      const dist = new Uint8Array(w * h);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x, k = 4 * i;
          const X = x + ox, Y = y + oy;
          if (canal) {
            if (!canal.channel(X,Y) || pixels[k+2] < pixels[k]+10 || pixels[k+1] < pixels[k]+5) continue;
          } else if (fountain) {
            const upper = Math.hypot((X - 170) / 32, (Y - 642) / 12) < 1 && Math.abs(X - 169) > 16;
            const basin = Math.hypot((X - 181) / 135, (Y - 746) / 58) < 1 &&
              (Math.abs(X - 173) > 50 || Y > 761 || (Y > 731 && Math.hypot(X - 173, (Y - 731) * 1.75) > 53));
            if (!(upper || basin) || pixels[k+2] + 7 < pixels[k]) continue;
          } else if (pixels[k+3] < 200 || pixels[k+2] < pixels[k] + 5) continue;
          dist[i] = Math.min(6, 1 + Math.min(dist[i-1], dist[i-w]));
        }
      }
      for (let i = dist.length - w - 2; i > w; i--) {
        if (!dist[i]) continue;
        const d = Math.min(dist[i], 1 + Math.min(dist[i+1], dist[i+w]));
        dist[i] = d;
        const x = i % w + ox, y = Math.floor(i / w) + oy;
        const dx = x - 173, dy = (y - (y < 670 ? 642 : 737)) * 2.2;
        const r = Math.hypot(dx, dy) || 1;
        const fade = d / 6;
        frame.data[i*4+3] = 255 * fade;
        fields[count++] = i;
        if (canal) {
          // Project onto the diagonal flow, correcting for the foreshortened bank.
          const along = (y-800) - .52*(x-1510);
          const across = (y-800) + .57*(x-1510);
          fields[count++] = phase(.124*along + 1.1*Math.sin(.081*across));
          fields[count++] = phase(.176*along + .16*across + .7*Math.sin(.12*across));
          fields[count++] = phase(-.23*along - .32*across + Math.sin(.1*x));
          fields[count++] = phase(.049*along + .65*Math.sin(.055*across));
          fields[count++] = -.93;
          fields[count++] = .84;
          fields[count++] = fade;
          continue;
        }
        fields[count++] = phase(fountain ? r * 0.31 + Math.sin(x * 0.11) * 0.55 : x * 0.038 + y * 0.27 + Math.sin(x * 0.07));
        fields[count++] = phase(x * 0.105 - y * 0.24 + Math.sin(y * 0.09));
        fields[count++] = phase(x * 0.16 + y * 0.41 + Math.sin(x * 0.15));
        fields[count++] = phase(x * 0.044 + y * 0.093);
        fields[count++] = fountain ? dx / r : 0.7;
        fields[count++] = fountain ? dy / r : 0.9;
        fields[count++] = fade;
      }
      return true;
    }

    function update(time) {
      const a = phase(time * (canal ? 3.3 : fountain ? 6.6 : 2.65));
      const b = phase(time * (canal ? 4.1 : fountain ? 3.9 : 1.85));
      const t = phase(time * (canal ? 5.2 : fountain ? 4.7 : 2.24));
      const drift = phase(time * 1.17);
      const out = frame.data, stride = w * 4;
      for (let n = 0; n < count; n += 8) {
        const i = fields[n], fade = fields[n+7];
        const swell = sine[(fields[n+4] - drift) & 2047];
        const wave = sine[(fields[n+1] - a + 185 * swell) & 2047];
        const cross = sine[(fields[n+2] - b + 220 * wave) & 2047];
        const ripple = sine[(fields[n+3] + t + 245 * cross) & 2047];
        const u = (2.45 * wave * fields[n+5] + 1.45 * cross + 0.82 * swell) * fade;
        const v = (1.6 * wave * fields[n+6] + 0.84 * ripple + 0.55 * cross) * fade;
        const ix = Math.floor(u), iy = Math.floor(v);
        const fx = u - ix, fy = v - iy;
        const p = (i + ix + iy * w) * 4, q = p + stride;
        const crest = Math.max(0, wave + cross * 0.58 + ripple * 0.47 - 1.28);
        const sparkle = Math.max(0, cross + ripple + 0.45 * swell - 2.02);
        const exposure = canal ? .32 + .94 * clamp((pixels[i*4+2]-14)/52) : fountain ? 1.25 : .82;
        const light = (wave * 6 + cross * 3 + ripple * 1.8 + crest * crest * 86 +
          sparkle * sparkle * 260) * exposure;
        for (let ch = 0; ch < 3; ch++) {
          const top = pixels[p+ch] + fx * (pixels[p+ch+4] - pixels[p+ch]);
          const bottom = pixels[q+ch] + fx * (pixels[q+ch+4] - pixels[q+ch]);
          out[i*4+ch] = top + fy * (bottom - top) + light * (ch === 0 ? 0.82 : 1);
        }
      }
      c.putImageData(frame, 0, 0);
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
