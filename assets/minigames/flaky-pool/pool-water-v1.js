(function (root) {
  "use strict";
  // file:// blocks pixel reads from local images. Use the same 640x192
  // water crop as the shared renderer, embedded only for local play.
  let crop;
  if (root.location.protocol === "file:") {
    const script = document.createElement("script");
    script.src = new URL("pool-source.js", document.currentScript.src).href;
    script.onload = () => {
      crop = new Image();
      crop.src = root.volleyPoolSource;
      delete root.volleyPoolSource;
    };
    document.head.appendChild(script);
  }
  root.createFlakyPoolWater = function (image) {
    let renderer;
    return {
      width: 1672, height: 941,
      draw(ctx, time, width = 1672, height = 941) {
        ctx.save();
        ctx.scale(width / 1280, height / 720);
        ctx.drawImage(image, 0, 0, 1280, 720);
        if (!renderer && (root.location.protocol !== "file:" || crop?.naturalWidth || time > 2)) {
          renderer = root.createGardenWater(crop?.naturalWidth ? crop : image, true);
        }
        renderer?.draw(ctx, time);
        ctx.restore();
      },
    };
  };
})(globalThis);
