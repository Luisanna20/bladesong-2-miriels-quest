"use strict";
// After the ending Grimgold sits at the kitchen table and Katarina joins him for a game of dice.
// Art: exports/kitchen-dice. Coordinates are kitchen map pixels.
(() => {
  const POSES = ["rest", "blink", "shakeHigh", "shakeHigh2", "shakeLow", "shakeLow2", "throw", "watch", "win", "lose", "relax"];
  const SEATS = { grimgold: { x: 697, y: 598 }, katarina: { x: 1003, y: 594 } };
  const CUPS = { grimgold: { x: 730, y: 577 }, katarina: { x: 968, y: 574 } };
  const HANDS = { grimgold: { x: 750, y: 565 }, katarina: { x: 944, y: 567 } };
  const SLOTS = [[796, 577], [817, 591], [838, 577], [859, 591], [880, 577], [900, 591]];
  // One round, in seconds. Grimgold throws first, then Katarina, then somebody gloats.
  const T = {
    grimgold: { shake: 0.5, low: 1.4, throw: 2.2, watch: 3, gather: 6.2 },
    katarina: { shake: 6.9, low: 7.8, throw: 8.6, watch: 9.4, gather: 15.6 },
    result: 12.2, relax: 15.4, round: 23,
  };
  const ROUNDS = 3; // rounds before Katarina goes back to cooking
  const LAPS = 2; // kitchen laps before she comes back
  const SOLO = 13;
  const FLIGHT = 0.62;
  const GATHER = 0.45;

  const meta = () => {
    const frame = (name, w, h, ax, ay) => [{ src: `./assets/minigames/kitchen-dice/${name}.webp?v=1`, width: w, height: h, anchorX: ax, anchorY: ay, scale: 1 }];
    const groups = {};
    for (const who of ["grimgold", "katarina"]) for (const pose of POSES) groups[`${who}_${pose}`] = frame(`${who}-${pose}`, 120, 140, 60, 110);
    for (let i = 1; i <= 8; i += 1) groups[`die_${i}`] = frame(`die-${i}`, 13, 13, 6, 6);
    return groups;
  };

  const blinking = (t) => t % 3.7 > 3.55;
  const calm = (t) => (blinking(t) ? "blink" : "rest");

  function throwerPose(who, t) {
    const s = T[who];
    if (t < s.shake || t >= s.gather) return null;
    const flick = Math.floor(t * 18) % 2 ? "2" : "";
    if (t < s.low) return "shakeHigh" + flick;
    if (t < s.throw) return "shakeLow" + flick;
    return t < s.watch ? "throw" : "watch";
  }

  // Grimgold alone at the table while Katarina cooks.
  function soloPose(clock) {
    const t = clock % SOLO;
    return (t >= 3 && t < 5.4) || (t >= 9.2 && t < 10.8) ? "relax" : calm(t);
  }

  function posesAt(t, winner) {
    if (t >= T.result && t < T.relax) {
      return { grimgold: winner === "grimgold" ? "win" : "lose", katarina: winner === "katarina" ? "win" : "lose" };
    }
    if (t >= T.relax) {
      const drink = (t >= 16.6 && t < 18.8) || (t >= 20.2 && t < 21.7);
      const sulk = winner !== "katarina" && t < 17.4;
      return { grimgold: drink ? "relax" : calm(t), katarina: sulk ? "lose" : t < 22.3 ? "relax" : "rest" };
    }
    const watchFirst = t >= T.grimgold.throw && t < T.grimgold.gather;
    const watchSecond = t >= T.katarina.throw;
    return {
      grimgold: throwerPose("grimgold", t) || (watchSecond ? "watch" : calm(t)),
      katarina: throwerPose("katarina", t) || (watchFirst ? "watch" : t < T.grimgold.throw ? "relax" : calm(t + 1.3)),
    };
  }

  function hop(u) {
    const arc = (from, to, height) => (u >= from && u < to ? 4 * height * ((u - from) / (to - from)) * (1 - (u - from) / (to - from)) : 0);
    return arc(0, 0.55, 20) + arc(0.55, 0.83, 7) + arc(0.83, 1, 2.5);
  }

  function diceAt(t, round) {
    const who = t < T.katarina.throw ? "grimgold" : "katarina";
    const next = who === "grimgold" ? "katarina" : "grimgold";
    const s = T[who];
    if (t < s.throw || t >= s.gather + GATHER) return [];
    const dice = [];
    round[who].forEach((die, i) => {
      const u = (t - s.throw - 0.04 - i * 0.05) / FLIGHT;
      if (u < 0) return;
      const k = Math.min(1, u);
      const from = HANDS[who];
      let x = from.x + (die.x - from.x) * k;
      let y = from.y + (die.y - from.y) * k + Math.sin(Math.PI * k) * ((i * 2) % 3 - 1) * 7;
      if (t >= s.gather) {
        const g = (t - s.gather) / GATHER;
        x += (CUPS[next].x - x) * g * g;
        y += (CUPS[next].y - y) * g * g;
      }
      const spin = Math.floor(t * 20) + i;
      const face = k < 1 ? [7, 1 + (spin * 5) % 6, 8, 1 + (spin * 3 + 1) % 6][spin % 4] : die.value;
      dice.push({ x, y, lift: k < 1 ? hop(k) : 0, face });
    });
    return dice.sort((a, b) => a.y - b.y);
  }

  function create({ random = Math.random, onThrow = () => {} } = {}) {
    const roll = () => SLOTS.map(([x, y]) => ({ x: x + Math.round(random() * 6 - 3), y: y + Math.round(random() * 4 - 2), value: 1 + Math.floor(random() * 6) }));
    const total = (dice) => dice.reduce((sum, die) => sum + die.value, 0);
    const game = { seated: true, clock: 0, laps: 0, round: null, winner: null };

    function newRound() {
      do game.round = { grimgold: roll(), katarina: roll() };
      while (total(game.round.grimgold) === total(game.round.katarina));
      game.winner = total(game.round.grimgold) > total(game.round.katarina) ? "grimgold" : "katarina";
    }

    function sit() {
      game.seated = true;
      game.clock = 0;
      game.laps = 0;
      newRound();
    }

    // Returns "leave" on the frame Katarina gets up.
    function update(dt) {
      const before = game.clock;
      game.clock += dt;
      if (!game.seated) return null;
      const a = before % T.round;
      const b = a + dt;
      for (const who of ["grimgold", "katarina"]) if (a < T[who].throw && b >= T[who].throw) onThrow(who);
      if (b < T.round) return null;
      if (Math.floor(game.clock / T.round) >= ROUNDS) {
        game.seated = false;
        game.clock = 0;
        return "leave";
      }
      newRound();
      return null;
    }

    // Katarina finished a lap around the kitchen; true when it is time to sit down again.
    function finishLap() {
      game.laps += 1;
      if (game.laps < LAPS) return false;
      sit();
      return true;
    }

    function scene() {
      if (!game.seated) return { grimgold: soloPose(game.clock), katarina: null, dice: [] };
      const t = game.clock % T.round;
      return { ...posesAt(t, game.winner), dice: diceAt(t, game.round) };
    }

    function draw(ctx, frames, camera, drawFrame) {
      if (!frames) return;
      const at = (value, offset) => Math.round(value - offset);
      const now = scene();
      for (const who of ["grimgold", "katarina"]) {
        if (now[who]) drawFrame(frames[`${who}_${now[who]}`][0], at(SEATS[who].x, camera.x), at(SEATS[who].y, camera.y), 1);
      }
      for (const die of now.dice) {
        const x = at(die.x, camera.x);
        const y = at(die.y, camera.y);
        ctx.save();
        ctx.globalAlpha *= 0.38;
        ctx.fillStyle = "#0a0502";
        ctx.fillRect(x - 4, y + 3, 10, 3);
        ctx.restore();
        drawFrame(frames[`die_${die.face}`][0], x, y - Math.round(die.lift), 1);
      }
    }

    sit();
    return { game, sit, update, finishLap, scene, draw };
  }

  const api = { create, meta, posesAt, POSES, TIMES: T, ROUNDS, LAPS, DEPTH_Y: 653, STAND: { x: 1080, y: 570 } };
  if (typeof window !== "undefined") window.kitchenDice = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
