"use strict";
// After the ending Lotanari plays beach ball with Flaky: she stands on the path, he swims in the pond.
// Art: exports/lotanari-ik/volley. x/y are garden map pixels on the ground, z is height above it.
(() => {
  const SPOT = { x: 900, y: 250 };
  const FLAKY = { x: 1068, y: 240 };
  const NOSE = { x: -34, z: 20 };
  const REST = { x: 922, y: 264, z: 9 };
  const RADIUS = 10;
  const GRAVITY = 520;
  const RALLIES = 3;
  // Ball centre at the moment of contact, relative to her feet.
  const HANDS = { hold: { x: 13, z: 79 }, serve: { x: 26, z: 122 }, bump: { x: 27, z: 73 }, set: { x: 17, z: 135 } };
  const HER_MISS = { x: 988, y: 254 };
  const HIS_MISS = { x: 1010, y: 250 };
  const HOP = { before: 0.16, after: 0.3, height: 9 };
  const near = (a, b, distance) => Math.hypot(a.x - b.x, a.y - b.y) < distance;

  function create({ random = Math.random, onHit = () => {}, onSplash = () => {}, onRipple = () => {} } = {}) {
    const game = {
      active: false, phase: "idle", t: 0, rally: 0, hits: 0, goal: 0, loser: null, contact: "serve",
      ball: { ...REST, turn: 0, floating: false }, flight: null, pose: "ready", hop: 0, ripple: 0,
    };
    const hands = (name) => ({ x: SPOT.x + HANDS[name].x, y: SPOT.y + 1, z: HANDS[name].z });
    const nose = (at = FLAKY) => ({ x: at.x + NOSE.x, y: at.y + 4, z: NOSE.z });

    function go(phase) {
      game.phase = phase;
      game.t = 0;
    }

    function fly(to, time, phase) {
      const { x, y, z } = game.ball;
      game.flight = { from: { x, y, z }, to: { z: 0, ...to }, time };
      game.ball.floating = false;
      go(phase);
    }

    function start() {
      game.active = true;
      game.rally = 0;
      game.loser = null;
      Object.assign(game.ball, REST, { floating: false });
      fly(hands("hold"), 0.45, "pickup");
    }

    function stop() {
      game.active = false;
      game.flight = null;
      game.hop = 0;
      Object.assign(game.ball, REST, { floating: false });
      go("idle");
    }

    function lotanariHits() {
      game.hits += 1;
      onHit(game.contact === "set" ? 0.85 : 1);
      const miss = game.hits > game.goal && game.loser === "flaky";
      fly(miss ? HIS_MISS : nose(), 1 + random() * 0.22, "toFlaky");
    }

    function flakyHits() {
      game.hits += 1;
      onHit(0.7);
      const miss = game.hits > game.goal && game.loser === "lotanari";
      game.contact = random() < 0.5 ? "bump" : "set";
      fly(miss ? HER_MISS : hands(game.contact), 1.05 + random() * 0.25, "toLotanari");
    }

    function splash() {
      game.ball.floating = true;
      onSplash(game.ball.x, game.ball.y);
      go("lost");
    }

    function land() {
      if (game.phase === "pickup" || game.phase === "return") {
        if (game.phase === "return") game.rally += 1;
        go("hold");
      } else if (game.phase === "toss") {
        game.contact = "serve";
        lotanariHits();
      } else if (game.phase === "toFlaky") {
        if (game.flight.to.x === HIS_MISS.x) splash();
        else flakyHits();
      } else if (game.phase === "toLotanari") {
        if (game.flight.to.x === HER_MISS.x) splash();
        else lotanariHits();
      } else if (game.phase === "putDown") {
        stop();
        return "done";
      }
      return null;
    }

    // Where Flaky should be swimming now.
    function flakyTarget() {
      if (!game.active) return null;
      const fetching = (game.phase === "lost" && game.t > 1.25) || (game.phase === "return" && game.t < 0.35);
      return fetching ? { x: game.ball.floating ? game.ball.x - NOSE.x : HER_MISS.x - NOSE.x, y: game.ball.y - 4 } : FLAKY;
    }

    function poseNow() {
      const left = game.flight ? game.flight.time - game.t : 0;
      switch (game.phase) {
        case "pickup": return left > 0.2 ? "bump" : "hold";
        case "hold": return "hold";
        case "toss": return game.t < 0.16 ? "hold" : left < 0.14 ? "serve" : "ready";
        case "toFlaky": return game.t < 0.26 ? game.contact : "ready";
        case "toLotanari":
          if (game.flight.to.x === HER_MISS.x) return left < 0.42 ? "lunge" : "ready";
          return left < 0.2 ? game.contact : "ready";
        case "lost":
          if (game.loser === "flaky") return game.t > 0.15 && game.t < 1.7 ? "cheer" : "ready";
          return game.t < 0.45 ? "lunge" : game.t < 2.1 ? "oops" : "ready";
        case "return": return left < 0.22 ? "hold" : "ready";
        case "putDown": return game.t < 0.12 ? "hold" : "bump";
        default: return "ready";
      }
    }

    function hopNow() {
      const wave = (u) => (u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0);
      const span = HOP.before + HOP.after;
      if (game.phase === "toFlaky") {
        // He jumps too early when he is about to miss.
        const early = game.flight.to.x === HIS_MISS.x ? 0.3 : 0;
        const left = game.flight.time - game.t - early;
        return wave((HOP.before - left) / span) * HOP.height;
      }
      if (game.phase === "toLotanari" || game.phase === "return") return wave((HOP.before + game.t) / span) * HOP.height;
      // Two happy bounces when Lotanari misses.
      if (game.phase === "lost" && game.loser === "lotanari" && game.t < 1.2) return Math.abs(Math.sin(game.t / 0.6 * Math.PI)) * 7;
      return 0;
    }

    // Returns "done" on the frame the ball is put back on the ground.
    function update(dt, flakySpot = FLAKY) {
      if (!game.active) return null;
      game.t += dt;
      let result = null;
      const ball = game.ball;
      if (game.flight) {
        const { from, to, time } = game.flight;
        const u = Math.min(1, game.t / time);
        const lift = GRAVITY * time * time / 2 * u * (1 - u);
        ball.x = from.x + (to.x - from.x) * u;
        ball.y = from.y + (to.y - from.y) * u;
        ball.z = from.z + (to.z - from.z) * u + lift;
        ball.turn += dt * (to.x > from.x ? 5 : -5);
        if (u >= 1) {
          const landed = game.flight;
          result = land();
          if (game.flight === landed) game.flight = null;
        }
      } else if (game.phase === "hold") {
        if (game.rally >= RALLIES && game.t > 0.7) fly(REST, 0.5, "putDown");
        else if (game.rally < RALLIES && game.t > 0.9 && near(flakySpot, FLAKY, 9)) {
          game.hits = 0;
          game.goal = 4 + Math.floor(random() * 5);
          game.loser = random() < 0.5 ? "flaky" : "lotanari";
          fly(hands("serve"), 0.62, "toss");
        }
      } else if (game.phase === "lost") {
        ball.turn += dt * 0.35;
        ball.z = Math.sin(game.t * 3.1) * 1.1;
        game.ripple += dt;
        if (game.ripple > 1.1) {
          game.ripple = 0;
          onRipple(ball.x, ball.y);
        }
        if (game.t > 2.2 && near(flakySpot, flakyTarget(), 9)) {
          onHit(0.6);
          fly(hands("hold"), 1.15, "return");
        }
      }
      game.pose = poseNow();
      game.hop = hopNow();
      return result;
    }

    function drawBall(ctx, image, camera) {
      if (!image?.complete || !image.naturalWidth) return;
      const { x, y, z, turn, floating } = game.ball;
      const px = Math.round(x - camera.x);
      const ground = Math.round(y - camera.y);
      const py = Math.round(ground - z) - (floating ? 3 : 0);
      ctx.save();
      const high = Math.max(0, Math.min(1, z / 150));
      ctx.globalAlpha = floating ? 0.16 : 0.3 - high * 0.16;
      ctx.fillStyle = "#04110f";
      ctx.beginPath();
      ctx.ellipse(px, ground + (floating ? 5 : z <= REST.z ? 8 : 2), RADIUS * (1 - high * 0.3), 3.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.imageSmoothingEnabled = true;
      const paint = (top, height, alpha) => {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.rect(px - RADIUS - 2, py + top, RADIUS * 2 + 4, height);
        ctx.clip();
        ctx.translate(px, py);
        ctx.rotate(turn);
        ctx.drawImage(image, 265, 45, 372, 377, -RADIUS, -RADIUS, RADIUS * 2, RADIUS * 2);
        ctx.restore();
      };
      if (floating) {
        paint(-RADIUS - 2, RADIUS + 7, 1);
        paint(5, RADIUS, 0.35);
        ctx.globalAlpha = 0.55;
        ctx.strokeStyle = "#d9fcf7";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(px, py + 5, RADIUS + 1, 3.4, 0, 0.05 * Math.PI, 0.95 * Math.PI);
        ctx.stroke();
      } else paint(-RADIUS - 2, RADIUS * 2 + 4, 1);
      ctx.restore();
    }

    return { game, start, stop, update, flakyTarget, drawBall };
  }

  // Soft ball thump and a small splash, made in code like the bathroom water.
  function createSounds(volume) {
    let audio = null;
    function context() {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio || !volume()) return null;
      audio ??= new Audio();
      if (audio.state === "suspended") audio.resume();
      return audio;
    }
    function envelope(sound, level, length) {
      const gain = sound.createGain();
      gain.gain.setValueAtTime(level * volume(), sound.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, sound.currentTime + length);
      gain.connect(sound.destination);
      return gain;
    }
    return {
      hit(pitch = 1) {
        const sound = context();
        if (!sound) return;
        const osc = sound.createOscillator();
        osc.frequency.setValueAtTime(250 * pitch, sound.currentTime);
        osc.frequency.exponentialRampToValueAtTime(105 * pitch, sound.currentTime + 0.09);
        osc.connect(envelope(sound, 0.1, 0.13));
        osc.start();
        osc.stop(sound.currentTime + 0.15);
      },
      splash() {
        const sound = context();
        if (!sound) return;
        const length = 0.42;
        const buffer = sound.createBuffer(1, Math.ceil(sound.sampleRate * length), sound.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
        const source = sound.createBufferSource();
        const filter = sound.createBiquadFilter();
        source.buffer = buffer;
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1300, sound.currentTime);
        filter.frequency.exponentialRampToValueAtTime(420, sound.currentTime + length);
        source.connect(filter).connect(envelope(sound, 0.16, length));
        source.start();
      },
    };
  }

  const api = { create, createSounds, SPOT, FLAKY, REST, RALLIES, POSES: ["ready", "hold", "serve", "bump", "set", "lunge", "cheer", "oops"] };
  if (typeof window !== "undefined") window.gardenVolley = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
