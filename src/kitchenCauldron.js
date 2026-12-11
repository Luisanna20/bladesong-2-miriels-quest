/* Canvas boiling-water animation for the kitchen cauldron. */
(function (root) {
  "use strict";

  const POT = { x: 648, y: 294, rx: 27, ry: 10 };

  function createKitchenCauldronRenderer(waterOverlay) {
    function draw(ctx, time) {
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

      for (let index = 0; index < 8; index += 1) {
        const duration = 0.72 + (index % 4) * 0.17;
        const progress = ((time + index * 0.263) % duration) / duration;
        const angle = index * 2.37 + Math.sin(index * 5.1) * 0.4;
        const distance = 4 + (index % 3) * 6;
        const x = POT.x + Math.cos(angle) * distance;
        const y = POT.y + Math.sin(angle) * distance * 0.36;
        const radius = 0.7 + progress * 2.7;
        ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.72;
        ctx.strokeStyle = index % 2 ? "#d7fbff" : "#8ee4f1";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(x, y, radius, radius * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (progress < 0.68) {
          ctx.globalAlpha *= 0.38;
          ctx.fillStyle = "#e6fdff";
          ctx.fill();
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
        const rise = 13 + phase * 22;
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.20;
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
        ctx.stroke();
      }
      ctx.restore();
    }

    return { draw, pot: { ...POT } };
  }

  root.createKitchenCauldronRenderer = createKitchenCauldronRenderer;
})(globalThis);
