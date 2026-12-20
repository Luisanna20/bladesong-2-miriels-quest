"use strict";

// Game feel ("juice"): decaying-trauma screen shake, hit-stop and a short hurt flash.
// Self-contained and optional: the game only talks to it through window.gameFeel,
// and every call site is guarded, so deleting this file (or setting
// enabled:false) turns the whole thing off without touching anything else.
window.gameFeel = (() => {
  const STORAGE_KEY = "bladesong2_game_feel";

  // enabled      master switch
  // shake        0..1 strength of screen shake
  // reduceFlash  replaces the quick hurt flash with a calm static tint
  // reduceMotion no screen shake at all (also follows the OS "reduce motion" setting)
  const settings = { enabled: true, shake: 0.7, reduceFlash: false, reduceMotion: false };

  try {
    const osReduced = typeof window.matchMedia === "function"
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (osReduced) {
      settings.reduceMotion = true;
      settings.reduceFlash = true;
    }
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") {
      if (typeof saved.enabled === "boolean") settings.enabled = saved.enabled;
      if (Number.isFinite(saved.shake)) settings.shake = Math.min(1, Math.max(0, saved.shake));
      if (typeof saved.reduceFlash === "boolean") settings.reduceFlash = saved.reduceFlash;
      if (typeof saved.reduceMotion === "boolean") settings.reduceMotion = saved.reduceMotion;
    }
  } catch {}

  // trauma: shake strength added (0..1). stop: hit-stop seconds. flash: hurt-flash strength.
  const TIERS = {
    small: { trauma: 0.10, stop: 0, flash: 0 },
    medium: { trauma: 0.34, stop: 0.05, flash: 0 },
    large: { trauma: 0.80, stop: 0.14, flash: 0 },
    hurt: { trauma: 0.45, stop: 0.05, flash: 0.30 },
    death: { trauma: 0.90, stop: 0.12, flash: 0.42 },
  };

  const MAX_OFFSET = 9;     // px, keeps the shake from exposing map edges
  const DECAY = 1.4;        // trauma per real second
  const STOP_SCALE = 0.04;  // game speed during hit-stop (never exactly 0)
  const STOP_COOLDOWN = 0.2; // minimum gap between hit-stops so volleys never stutter

  let trauma = 0;
  let clock = 0;
  let stopLeft = 0;
  let sinceStop = 99;
  let flash = 0;
  let flashFull = 0;

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }

  function set(patch) {
    Object.assign(settings, patch);
    settings.shake = Math.min(1, Math.max(0, Number(settings.shake) || 0));
    if (!settings.enabled) reset();
    persist();
    return { ...settings };
  }

  function reset() {
    trauma = 0;
    stopLeft = 0;
    flash = 0;
    flashFull = 0;
  }

  function trigger(tierName) {
    const tier = TIERS[tierName];
    if (!tier || !settings.enabled) return;
    trauma = Math.min(1, trauma + tier.trauma);
    if (tier.stop > 0 && sinceStop >= STOP_COOLDOWN) {
      stopLeft = Math.max(stopLeft, tier.stop);
      sinceStop = 0;
    }
    if (tier.flash > 0) {
      flashFull = tier.flash;
      flash = 1;
    }
  }

  // Call once per real frame. realDt is real seconds, active is true while the
  // game is in real combat (not paused, not on a menu).
  function tick(realDt, active) {
    if (!active || !settings.enabled) {
      if (trauma > 0 || stopLeft > 0 || flash > 0) reset();
      return;
    }
    clock += realDt;
    sinceStop += realDt;
    trauma = Math.max(0, trauma - DECAY * realDt);
    stopLeft = Math.max(0, stopLeft - realDt);
    flash = Math.max(0, flash - realDt / 0.28);
  }

  function timeScale() {
    return settings.enabled && stopLeft > 0 ? STOP_SCALE : 1;
  }

  function shakeOffset() {
    if (!settings.enabled || settings.reduceMotion || trauma <= 0) return null;
    const power = trauma * trauma * settings.shake * MAX_OFFSET;
    if (power < 0.05) return null;
    return {
      x: power * (0.6 * Math.sin(clock * 53 + 1.3) + 0.4 * Math.sin(clock * 97 + 4.1)),
      y: power * (0.6 * Math.sin(clock * 61 + 2.7) + 0.4 * Math.sin(clock * 89 + 0.4)),
    };
  }

  function drawOverlay(ctx, width, height) {
    if (!settings.enabled || flash <= 0) return;
    // Reduced flash: one calm, low-alpha tint instead of a sharp pulse.
    const alpha = settings.reduceFlash ? flashFull * 0.35 * flash : flashFull * flash * flash;
    if (alpha <= 0.003) return;
    ctx.save();
    const edge = ctx.createRadialGradient(
      width / 2, height / 2, Math.min(width, height) * 0.30,
      width / 2, height / 2, Math.max(width, height) * 0.70
    );
    edge.addColorStop(0, "rgba(160, 20, 20, 0)");
    edge.addColorStop(1, `rgba(160, 20, 20, ${alpha.toFixed(3)})`);
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  return { settings, set, reset, trigger, tick, timeScale, shakeOffset, drawOverlay, TIERS };
})();
