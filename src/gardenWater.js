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
    const bend = 4 * Math.sin(beat);
    const scale = fish.size * (1 - .16 * depth) * (close ? 1.26 : 1);
    ctx.save();
    ctx.translate((close ? 296 : 247) + x * (close ? 260 : 240),
      (close ? 92 : 196) + y * (close ? 86 : 109) + .7 * Math.sin(beat*.6));
    ctx.scale(scale, scale * (close ? .59 : .72));
    ctx.rotate(Math.atan2(dy, dx));
    const opacity = (.84 - depth * .36) * (close ? 1 : .88);
    ctx.globalAlpha = opacity * .36;
    ctx.fillStyle = "#07353c";
    ctx.beginPath();
    ctx.ellipse(-2, 3, 14, 5, 0, 0, TAU);
    ctx.fill();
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
    ctx.restore();
  }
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
    const fields = new Float32Array(width * height * 9);
    const shore = new Uint8Array(width * height);
    if (source) {
      for (let i = 0; i < shore.length; i++) {
        if (source[4*i+2] - source[4*i] < 8) shore[i] = 1;
      }
    }
    let count = 0;
    for (let y = close ? 102 : 118; y < (close ? 280 : 338); y++) {
      for (let x = close ? 32 : 955; x < (close ? 560 : 1440); x++) {
        const dx = x - (close ? 393 : 1290), dy = (y - (close ? 115 : 143)) * (close ? 2.95 : 2.24);
        const r = Math.hypot(dx, dy);
        const edge = close ? Math.hypot((x - 296) / 260, (y - 188) / 86) : Math.hypot((x - 1197) / 240, (y - 228) / 109);
        const i = (y - oy) * width + x - ox;
        const k = 4 * i;
        // Leave the bank and the yellow-green lily pads in the base painting.
        let clearance = 1;
        if (source) {
          for (let j = -6; j <= 6; j++) {
            for (let l = -6; l <= 6; l++) {
              if (shore[i + j * width + l]) clearance = Math.min(clearance, (j*j + l*l) / 36);
            }
          }
        }
        const mask = saturate((1 - edge) * 16) * clearance * saturate((y - (close ? 102 : 119)) / 13);
        if (!mask) continue;
        out[k + 3] = Math.round(255 * mask);
        fields[count++] = i;
        fields[count++] = phase(r * 0.174 + 0.7 * Math.sin(x * 0.061) + r * 0.005 * Math.sin(x * 0.042 + y * 0.09));
        fields[count++] = phase(x * 0.054 + y * 0.303 + 1.1 * Math.sin(x * 0.09));
        fields[count++] = phase(x * 0.123 - y * 0.196 + 0.8 * Math.cos(y * 0.15));
        fields[count++] = phase(x * 0.032 + y * 0.081);
        fields[count++] = dx / (r + 1);
        fields[count++] = dy / (r + 1);
        fields[count++] = 1 / (1 + r * 0.005);
        fields[count++] = saturate((y - (close ? 108 : 130)) / 32) * saturate((1 - edge) * 10) * clearance;
      }
    }

    function surface(time) {
      const t = phase(time * 4.5), a = phase(time * 2.9);
      const b = phase(time * 2.1), drift = phase(time * 1.18);
      for (let n = 0; n < count; n += 9) {
        const i = fields[n], k = 4 * i;
        const swell = sin[(fields[n + 4] - drift) & 2047];
        const wave = sin[(fields[n + 1] - t + swell * 220) & 2047];
        const first = sin[(fields[n + 2] - a + 260 * wave) & 2047];
        const cross = sin[(fields[n + 3] + b + 290 * swell) & 2047];
        const force = fields[n + 7], fade = fields[n + 8];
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
        const light = (wave * 9 * force + first * 3 + cross * 2 +
          crest * crest * 103 * force + glint * glint * 239) * (0.5 + fade * 0.5);
        if (!source) {
          out[k] = light > 0 ? 193 : 0;
          out[k+1] = light > 0 ? 248 : 32;
          out[k+2] = light > 0 ? 255 : 47;
          out[k+3] = Math.abs(light) * fade * 2;
          continue;
        }
        for (let ch = 0; ch < 3; ch++) {
          const top = source[p+ch] + fx * (source[p+ch+4] - source[p+ch]);
          const bottom = source[q+ch] + fx * (source[q+ch+4] - source[q+ch]);
          out[k+ch] = top + fy * (bottom - top) + light * (ch === 0 ? 0.8 : 1);
        }
      }
      c.putImageData(frame, 0, 0);
      // Reuse the water alpha mask, including the cutouts for lily pads.
      c.save();
      if (source) c.globalCompositeOperation = "source-atop";
      for (const fish of koi) swim(c, fish, time, close);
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
