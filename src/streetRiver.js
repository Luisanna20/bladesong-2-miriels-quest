/* Water-only outline in native street coordinates. The two banks share
   the same current, including the section hidden beneath the bridge. */
(function (root) {
  "use strict";
  const bounds = { x: 1248, y: 660, w: 424, h: 281 };

  function channel(x, y) {
    const u = x - 1232, v = y - 601;
    if (u < 241) {
      // Opening under the arch, bounded by the abutment on the left.
      const arch = 261 + .0052 * (u - 144) ** 2 + .000039 * Math.max(0,u-145)**3;
      const bank = u < 121 ? 356 - .46*u : 281 - .72*(u-121);
      return u < 234 && v >= Math.max(arch,bank);
    }
    return v > 300 - .505*u && v < 186 + .64*(u-242) &&
      (u < 314 || u > 344 || v < 203 + .65*Math.abs(u-329));
  }

  root.createStreetRiverRenderer = function (background) {
    let source = background;
    // Use a readable lossless crop for browsers that isolate file:// images.
    if (root.location?.protocol === "file:") {
      source = new Image();
      const script = document.createElement("script");
      script.src = "./assets/locations/overlays/canal-source.js";
      script.onload = () => {
        source.src = root.canalSource;
        delete root.canalSource;
      };
      document.head.appendChild(script);
    }
    return { bounds, draw: root.createSceneWater(source, false, { ...bounds, channel }) };
  };
})(globalThis);
