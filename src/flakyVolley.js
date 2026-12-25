/* Deterministic pool volleyball: x/lane and depth in [0,1], height separate. */
(function (root) {
  "use strict";

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const GRAVITY = 2.8;
  const WIN_SCORE = 7;
  const WIN_LEAD = 2;

  function courtBounds(y) {
    const depth = clamp(y, 0, 1);
    return { min: 0.10 - depth * 0.025, max: 0.90 + depth * 0.025 };
  }

  function courtX(x, y) {
    const bounds = courtBounds(y);
    return clamp(x, bounds.min, bounds.max);
  }

  function create(random = Math.random, onContact = () => {}) {
    const s = {
      mode: "practice", difficulty: "beginner", phase: "ready", ball: null,
      playerX: 0.5, flakyX: 0.5, rally: 0, best: 0, misses: 0,
      playerScore: 0, flakyScore: 0, winner: null, pointWinner: null,
      time: 0, cooldown: 0, timer: 0, message: "ready", paused: false, ai: null,
    };

    function launch(from, to, duration, phase) {
      const safeFrom = { ...from, x: courtX(from.x, from.y) };
      const safeTo = { ...to, x: courtX(to.x, to.y) };
      s.phase = phase;
      s.ball = {
        x: safeFrom.x, y: safeFrom.y, z: safeFrom.z,
        vx: (safeTo.x - safeFrom.x) / duration,
        vy: (safeTo.y - safeFrom.y) / duration,
        vz: (safeTo.z - safeFrom.z + 0.5 * GRAVITY * duration * duration) / duration,
        t: 0, duration, target: safeTo,
      };
      onContact(phase === "incoming" ? "flaky" : "player");
    }

    function competitionTarget() {
      const pro = s.difficulty === "pro";
      const edgeTarget = s.playerX <= 0.5
        ? (pro ? 0.70 + random() * 0.20 : 0.60 + random() * 0.18)
        : (pro ? 0.10 + random() * 0.20 : 0.22 + random() * 0.18);
      const occasionalCenter = 0.31 + random() * 0.38;
      return random() < 0.18 ? occasionalCenter : edgeTarget;
    }

    function launchIncoming(firstServe = false) {
      const targetX = s.mode === "competition" ? competitionTarget() : 0.18 + random() * 0.64;
      const duration = s.mode === "competition"
        ? (s.difficulty === "pro" ? 1.52 + random() * 0.30 : 1.70 + random() * 0.35)
        : Math.max(1.45, 2.05 - s.rally * 0.025);
      s.message = firstServe ? "incoming" : "flakyReturn";
      launch({ x: s.flakyX, y: 0.18, z: 0.08 }, { x: targetX, y: 1, z: 0 }, duration, "incoming");
    }

    function hasWon(score, otherScore) {
      return score >= WIN_SCORE && score - otherScore >= WIN_LEAD;
    }

    function awardPoint(winner) {
      s.best = Math.max(s.best, s.rally);
      s.rally = 0;
      s.misses += 1;
      s.pointWinner = winner;
      if (winner === "player") s.playerScore += 1;
      else s.flakyScore += 1;
      if (hasWon(s.playerScore, s.flakyScore) || hasWon(s.flakyScore, s.playerScore)) {
        s.winner = s.playerScore > s.flakyScore ? "player" : "flaky";
        s.phase = "gameOver";
        s.message = s.winner === "player" ? "playerWin" : "flakyWin";
        s.ball = null;
        return;
      }
      s.phase = "point";
      s.message = winner === "player" ? "playerPoint" : "flakyPoint";
      s.ball = null;
      s.timer = 1.45;
    }

    function miss(who) {
      onContact(who === "flakyMiss" ? "farSplash" : "nearSplash");
      if (s.mode === "competition") {
        awardPoint(who === "flakyMiss" ? "player" : "flaky");
        return;
      }
      s.phase = "miss";
      s.message = who;
      s.best = Math.max(s.best, s.rally);
      s.rally = 0;
      s.misses += 1;
      s.timer = 1.6;
    }

    function prepareFlaky(targetX, sharpness) {
      const competition = s.mode === "competition";
      const pro = competition && s.difficulty === "pro";
      const playerNeedsHelp = competition && !pro && s.flakyScore - s.playerScore >= 2;
      const flakyNeedsFocus = competition && !pro && s.playerScore - s.flakyScore >= 2;
      const pressure = playerNeedsHelp ? 1.22 : (flakyNeedsFocus ? 0.88 : 1);
      const error = (random() - 0.5) * (competition ? (pro ? 0.30 : 0.40) : 0.06)
        * (0.65 + sharpness * 0.35) * pressure;
      s.ai = {
        reaction: competition
          ? (pro
            ? 0.18 + random() * 0.42
            : 0.28 + random() * 0.45 + (playerNeedsHelp ? 0.10 : (flakyNeedsFocus ? -0.04 : 0)))
          : 0.04 + random() * 0.14,
        speed: competition
          ? (pro
            ? 0.28 + random() * 0.23
            : 0.22 + random() * 0.18 + (playerNeedsHelp ? -0.035 : (flakyNeedsFocus ? 0.03 : 0)))
          : 0.56 + random() * 0.14,
        predictedX: clamp(targetX + error, 0.10, 0.90),
        catchRadius: competition ? (pro ? 0.060 + random() * 0.030 : 0.045 + random() * 0.025) : 0.105,
      };
    }

    function reset(mode = s.mode, difficulty = s.difficulty) {
      s.mode = mode === "competition" ? "competition" : "practice";
      s.difficulty = difficulty === "pro" ? "pro" : "beginner";
      s.phase = "ready";
      s.ball = null;
      s.playerX = 0.5;
      s.flakyX = 0.5;
      s.rally = 0;
      s.best = 0;
      s.misses = 0;
      s.playerScore = 0;
      s.flakyScore = 0;
      s.winner = null;
      s.pointWinner = null;
      s.cooldown = 0;
      s.timer = 0;
      s.message = "ready";
      s.paused = false;
      s.ai = null;
    }

    function setMode(mode, difficulty = s.difficulty) {
      reset(mode, difficulty);
      return s.mode;
    }

    function canHit() {
      const ball = s.ball;
      return s.phase === "incoming" && ball.y >= 0.78 && ball.y <= 1.01
        && ball.z >= 0 && ball.z <= 0.5 && Math.abs(ball.x - s.playerX) <= 0.115;
    }

    function hit() {
      if (s.paused) return false;
      if (s.phase === "gameOver") {
        reset(s.mode, s.difficulty);
        launchIncoming(true);
        return true;
      }
      if (s.phase === "ready") {
        launchIncoming(true);
        return true;
      }
      if (s.cooldown > 0 || s.phase !== "incoming") return false;
      s.cooldown = 0.24;
      if (!canHit()) {
        s.message = "early";
        return false;
      }
      const ball = s.ball;
      const contact = clamp((ball.x - s.playerX) / 0.115, -1, 1);
      const timing = clamp((ball.y - 0.89) / 0.11, -1, 1);
      const sharpness = Math.abs(contact);
      const targetX = clamp(0.5 + contact * 0.46 + timing * 0.06, 0.075, 0.925);
      const duration = 1.68 - sharpness * 0.18;
      prepareFlaky(targetX, sharpness);
      launch({ x: ball.x, y: ball.y, z: ball.z }, { x: targetX, y: 0.18, z: 0.08 }, duration, "outgoing");
      s.rally += 1;
      s.best = Math.max(s.best, s.rally);
      s.message = sharpness > 0.62 ? "angledReturn" : "returned";
      return true;
    }

    function step(dt) {
      s.time += dt;
      s.cooldown = Math.max(0, s.cooldown - dt);
      if (s.phase === "ready" || s.phase === "gameOver") return;
      if (s.phase === "point" || s.phase === "miss") {
        s.timer -= dt;
        if (s.timer <= 0) launchIncoming(true);
        return;
      }
      const ball = s.ball;
      if (s.phase === "outgoing" && s.ai && ball.t >= s.ai.reaction) {
        s.flakyX += clamp(s.ai.predictedX - s.flakyX, -s.ai.speed * dt, s.ai.speed * dt);
      }
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.x = courtX(ball.x, ball.y);
      ball.z += ball.vz * dt - 0.5 * GRAVITY * dt * dt;
      ball.vz -= GRAVITY * dt;
      ball.t += dt;
      if (s.phase === "outgoing" && ball.t >= ball.duration) {
        const caught = s.ai && Math.abs(s.flakyX - ball.target.x) <= s.ai.catchRadius;
        if (caught) launchIncoming(false);
        else miss("flakyMiss");
      } else if (s.phase === "incoming" && (ball.y >= 1 || ball.z < 0)) {
        miss("miss");
      }
    }

    function update(dt) {
      if (s.paused || !Number.isFinite(dt) || dt <= 0) return;
      let left = Math.min(dt, 0.25);
      while (left > 1e-8) {
        const slice = Math.min(left, 1 / 120);
        step(slice);
        left -= slice;
      }
    }

    return {
      state: s, update, hit, canHit, setMode, reset,
      move(x) {
        if (!s.paused && Number.isFinite(x)) s.playerX = clamp(x, 0.12, 0.88);
      },
    };
  }

  const api = { create, gravity: GRAVITY, winScore: WIN_SCORE, winLead: WIN_LEAD, courtBounds };
  root.FlakyVolley = api;
  if (typeof module !== "undefined") module.exports = api;
})(globalThis);
