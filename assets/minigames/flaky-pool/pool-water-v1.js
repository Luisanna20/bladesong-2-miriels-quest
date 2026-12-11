/* Flaky pool water. Source coordinates: 1672 x 941. No gameplay dependencies. */
(function (root) {
  "use strict";
  const W = 1672, H = 941, LOOP_SECONDS = 12;
  function poolPath(ctx) {
    ctx.beginPath();
    ctx.moveTo(110, 475);
    ctx.bezierCurveTo(170, 355, 530, 279, 819, 277);
    ctx.bezierCurveTo(972, 275, 1155, 300, 1330, 365);
    ctx.bezierCurveTo(1460, 413, 1470, 485, 1413, 555);
    ctx.bezierCurveTo(1310, 660, 1040, 713, 746, 709);
    ctx.bezierCurveTo(448, 711, 227, 651, 133, 569);
    ctx.bezierCurveTo(105, 541, 92, 508, 110, 475);
    ctx.closePath();
  }
  function createPoolWater(image) {
    const layer = document.createElement("canvas"); layer.width = W; layer.height = H;
    const water = layer.getContext("2d");
    const mask = document.createElement("canvas"); mask.width = W; mask.height = H;
    const m = mask.getContext("2d");
    // Feather inward so the moving texture never displaces the stone coping.
    m.filter = "blur(5px)"; m.fillStyle = "white"; poolPath(m); m.fill();
    function draw(ctx, seconds, width = W, height = H) {
      const phase = ((seconds % LOOP_SECONDS) / LOOP_SECONDS) * Math.PI * 2;
      ctx.save(); ctx.scale(width / W, height / H);
      ctx.drawImage(image, 0, 0, W, H);
      water.clearRect(0, 0, W, H);
      // Small periodic refraction of the existing painted ripples.
      for (let y = 265; y < 720; y += 3) {
        const dx = 1.7 * Math.sin(y * 0.053 + phase * 3) + 0.8 * Math.sin(y * 0.097 - phase * 2);
        const dy = 0.85 * Math.sin(y * 0.039 - phase * 2);
        water.drawImage(image, 75, y + dy, 1410, 3, 75 + dx, y, 1410, 3);
      }
      water.globalCompositeOperation = "destination-in"; water.drawImage(mask, 0, 0);
      water.globalCompositeOperation = "source-over"; ctx.drawImage(layer, 0, 0);
      ctx.save(); poolPath(ctx); ctx.clip();
      // Faint broad rings at the waterfall foot, with no abrupt reset.
      for (let i = 0; i < 5; i++) {
        const progress = ((seconds / 2.4 + i / 5) % 1 + 1) % 1;
        ctx.beginPath(); ctx.ellipse(1076, 315, 28 + progress * 115, 8 + progress * 30, 0.12, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(194,240,233,${0.11 * Math.sin(progress * Math.PI)})`;
        ctx.lineWidth = 1.4; ctx.stroke();
      }
      ctx.restore();
      // Only the falling water, excluding the rocks, gets downward light streaks.
      ctx.save(); ctx.beginPath(); ctx.moveTo(1036, 157); ctx.lineTo(1136, 159);
      ctx.lineTo(1100, 285); ctx.lineTo(1080, 301); ctx.lineTo(1003, 275); ctx.closePath(); ctx.clip();
      for (let i = 0; i < 24; i++) {
        const progress = ((seconds / 1.2 + i * 0.173) % 1 + 1) % 1;
        const x = 1042 + (i * 29 % 92) - progress * 30;
        const y = 151 + progress * 157;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 20);
        ctx.strokeStyle = `rgba(219,248,247,${0.15 * Math.sin(progress * Math.PI)})`;
        ctx.lineWidth = 1 + i % 2; ctx.stroke();
      }
      ctx.restore(); ctx.restore();
    }
    return { draw, loopSeconds: LOOP_SECONDS, width: W, height: H };
  }
  root.createFlakyPoolWater = createPoolWater;
})(globalThis);
