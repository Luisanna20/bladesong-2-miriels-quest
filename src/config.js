(function initGameConfig(root) {
  "use strict";

  const config = {
    version: "1.13",
    developerModeEnabled: false,
  };

  root.GAME_CONFIG = config;
  if (typeof module !== "undefined" && module.exports) module.exports = config;
})(typeof window !== "undefined" ? window : globalThis);
