/* Canvas boiling-water animation for the kitchen cauldron. */
(function (root) {
  "use strict";

  const POT = { x: 648, y: 294, rx: 27, ry: 10 };

  function drawHearth(ctx, time) {
    ctx.save();
    ctx.translate(648, 349);
    ctx.globalCompositeOperation = "lighter";
    ctx.save();
    ctx.scale(1, .42);
    const heat = ctx.createRadialGradient(0, -6, 1, 0, -6, 52);
    heat.addColorStop(0, "#ff7400");
    heat.addColorStop(.52, "#d44903");
    heat.addColorStop(1, "rgba(130,32,0,0)");
    ctx.globalAlpha = .43 + .025 * Math.sin(time * 5);
    ctx.fillStyle = heat;
    ctx.fillRect(-54, -60, 108, 112);
    ctx.restore();

    // Only the gaps between logs and the two sides of the bowl are exposed.
    ctx.beginPath();
    ctx.moveTo(-45, -5);
    ctx.lineTo(-37, -32);
    ctx.quadraticCurveTo(-32, -6, 0, -6);
    ctx.quadraticCurveTo(31, -6, 37, -32);
    ctx.lineTo(44, -5);
    ctx.lineTo(33, -5);
    ctx.lineTo(27, -11);
    ctx.lineTo(29, 0);
    ctx.quadraticCurveTo(0, -2, -30, 0);
    ctx.lineTo(-26, -11);
    ctx.lineTo(-34, -5);
    ctx.clip();
    for (let i = -8; i <= 8; i++) {
      const edge = Math.abs(i);
      const phase = time * (5.1 + edge * .21) + i * 2.4;
      const x = i * 4.85, y = edge > 6 ? -5 : -1 + Math.sin(i * 3.7);
      const height = (edge > 6 ? 13 : 7 + edge * .65) + 1.7 * Math.sin(phase) + Math.sin(phase * 1.71);
      const bend = Math.sin(phase * .83) * 2.1;
      for (const core of [false, true]) {
        const h = height * (core ? .55 : 1);
        const w = core ? 2.4 : 4.2;
        ctx.globalAlpha = core ? .52 : .40;
        ctx.fillStyle = core ? "#ffb42c" : "#ff5205";
        ctx.beginPath();
        ctx.moveTo(x-w, y);
        ctx.quadraticCurveTo(x-w, y-h*.44, x+bend, y-h);
        ctx.quadraticCurveTo(x+w*.6-bend, y-h*.6, x+w, y);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function createKitchenCauldronRenderer(waterOverlay) {
    function draw(ctx, time) {
      drawHearth(ctx, time);
      if (!waterOverlay?.complete || waterOverlay.naturalWidth <= 0) return;

      // Keep the painted rim and its highlights stable.
      ctx.save();
      ctx.globalAlpha = 0.88 + Math.sin(time * 2.4) * 0.05;
      ctx.drawImage(waterOverlay, 0, 0, 1672, 941);
      ctx.restore();

      // Refract only the liquid inside the rim in thin moving bands.
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(POT.x, POT.y, POT.rx, POT.ry, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.globalAlpha = 0.74;
      for (let row = -POT.ry; row <= POT.ry; row += 2) {
        const sourceY = POT.y + row;
        const shiftX = Math.sin(time * 8.2 + row * 0.74) * (1.2 + Math.cos(time * 3.1) * 0.35);
        const shiftY = Math.sin(time * 6.4 + row * 0.43) * 0.65;
        ctx.drawImage(
          waterOverlay,
          POT.x - POT.rx,
          sourceY,
          POT.rx * 2,
          2,
          POT.x - POT.rx + shiftX,
          sourceY + shiftY,
          POT.rx * 2,
          2,
        );
      }

      const sheen = ctx.createRadialGradient(POT.x - 7, POT.y - 3, 1, POT.x, POT.y, POT.rx);
      sheen.addColorStop(0, `rgba(211, 253, 255, ${0.22 + Math.sin(time * 4.7) * 0.06})`);
      sheen.addColorStop(0.55, "rgba(92, 206, 225, 0.08)");
      sheen.addColorStop(1, "rgba(22, 104, 139, 0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(POT.x - POT.rx, POT.y - POT.ry, POT.rx * 2, POT.ry * 2);

      // Let each dome break into a widening ring at a slightly different spot.
      for (let i = 0; i < 15; i++) {
        const cycle = time * (.86 + (i % 5) * .17) + i * .618;
        const p = cycle % 1;
        const angle = i * 2.4 + Math.floor(cycle) * .79;
        const distance = 4 + (i * 7 % 17);
        const x = POT.x + Math.cos(angle) * distance;
        const y = POT.y + Math.sin(angle) * distance * .36;
        const size = 1.45 + (i % 4) * .56;
        if (p < .6) {
          const r = size * Math.sqrt(p / .6);
          ctx.globalAlpha = .85 * Math.min(1, p * 6);
          ctx.beginPath();
          ctx.ellipse(x, y - r*.32, r, r*.79, 0, 0, Math.PI*2);
          ctx.fillStyle = "#287fa5";
          ctx.fill();
          ctx.strokeStyle = "#a5edff";
          ctx.lineWidth = .85;
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(x-r*.22, y-r*.68, r*.52, r*.25, -.35, 0, Math.PI*2);
          ctx.fillStyle = "#f3ffff";
          ctx.fill();
        } else {
          const spread = (p - .6) / .4;
          ctx.globalAlpha = (1 - spread) * .8;
          ctx.strokeStyle = "#ccfaff";
          ctx.lineWidth = 1.2 - spread * .7;
          ctx.beginPath();
          ctx.ellipse(x, y, size + spread*5, (size + spread*5)*.4, 0, 0, Math.PI*2);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Thin steam curls, deliberately faint at the room scale.
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineWidth = 1.5;
      for (let index = 0; index < 3; index += 1) {
        const phase = ((time * 0.46 + index * 0.31) % 1 + 1) % 1;
        const baseX = POT.x - 12 + index * 12;
        const rise = 18 + phase * 36;
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.32;
        ctx.strokeStyle = "#e8f4e7";
        ctx.beginPath();
        ctx.moveTo(baseX, POT.y - 8);
        ctx.bezierCurveTo(
          baseX + Math.sin(time * 1.5 + index) * 5,
          POT.y - rise * 0.42,
          baseX - Math.cos(time * 1.2 + index) * 6,
          POT.y - rise * 0.72,
          baseX + Math.sin(time * 1.8 + index) * 4,
          POT.y - rise,
        );
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalAlpha *= .32;
        ctx.lineWidth = 5;
        ctx.stroke();
      }
      ctx.restore();
    }

    return { draw, pot: { ...POT } };
  }

  root.createKitchenCauldronRenderer = createKitchenCauldronRenderer;
})(globalThis);
