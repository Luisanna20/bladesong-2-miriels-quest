(function initDiceRules(root) {
  "use strict";

  const INVALID_SCORE = Number.NEGATIVE_INFINITY;

  function countValues(values) {
    const counts = Array(7).fill(0);
    for (const value of values) {
      if (Number.isInteger(value) && value >= 1 && value <= 6) counts[value] += 1;
    }
    return counts;
  }

  function scoreExact(values) {
    if (!Array.isArray(values) || values.length === 0) return 0;
    const memo = new Map();

    function solve(counts) {
      const key = counts.slice(1).join("");
      if (memo.has(key)) return memo.get(key);
      if (counts.slice(1).every((count) => count === 0)) return 0;

      let best = INVALID_SCORE;
      const tryPattern = (requirements, points) => {
        for (let face = 1; face <= 6; face += 1) {
          if ((requirements[face] || 0) > counts[face]) return;
        }
        const next = counts.slice();
        for (let face = 1; face <= 6; face += 1) next[face] -= requirements[face] || 0;
        const remainder = solve(next);
        if (remainder !== INVALID_SCORE) best = Math.max(best, points + remainder);
      };

      tryPattern([0, 1, 1, 1, 1, 1, 1], 1500);
      tryPattern([0, 1, 1, 1, 1, 1, 0], 500);
      tryPattern([0, 0, 1, 1, 1, 1, 1], 750);

      for (let face = 1; face <= 6; face += 1) {
        const maxKind = Math.min(6, counts[face]);
        for (let amount = 3; amount <= maxKind; amount += 1) {
          const requirements = Array(7).fill(0);
          requirements[face] = amount;
          const base = face === 1 ? 1000 : face * 100;
          tryPattern(requirements, base * (2 ** (amount - 3)));
        }
      }

      if (counts[1] > 0) tryPattern([0, 1, 0, 0, 0, 0, 0], 100);
      if (counts[5] > 0) tryPattern([0, 0, 0, 0, 0, 1, 0], 50);

      memo.set(key, best);
      return best;
    }

    const result = solve(countValues(values));
    return result === INVALID_SCORE ? null : result;
  }

  function hasScoringMove(values) {
    if (!Array.isArray(values) || values.length === 0) return false;
    const limit = 1 << values.length;
    for (let mask = 1; mask < limit; mask += 1) {
      const subset = [];
      for (let index = 0; index < values.length; index += 1) {
        if (mask & (1 << index)) subset.push(values[index]);
      }
      const score = scoreExact(subset);
      if (score !== null && score > 0) return true;
    }
    return false;
  }

  const api = { scoreExact, hasScoringMove };
  root.diceRules = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
