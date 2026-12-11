(function initDiceAi(root) {
  "use strict";

  const BUST_PROBABILITY = Object.freeze({
    1: 4 / 6,
    2: 16 / 36,
    3: 60 / 216,
    4: 204 / 1296,
    5: 600 / 7776,
    6: 1440 / 46656,
  });

  function scoringSelections(values) {
    const results = [];
    const limit = 1 << values.length;
    for (let mask = 1; mask < limit; mask += 1) {
      const indices = [];
      const selectedValues = [];
      for (let index = 0; index < values.length; index += 1) {
        if (!(mask & (1 << index))) continue;
        indices.push(index);
        selectedValues.push(values[index]);
      }
      const score = root.diceRules.scoreExact(selectedValues);
      if (Number.isFinite(score) && score > 0) results.push({ indices, values: selectedValues, score });
    }
    return results;
  }

  function chooseSelection(values, options = {}) {
    const riskBias = Number.isFinite(options.riskBias) ? options.riskBias : 0.56;
    const random = typeof options.rng === "function" ? options.rng : Math.random;
    const candidates = scoringSelections(values);
    if (candidates.length === 0) return null;

    let best = null;
    let bestUtility = Number.NEGATIVE_INFINITY;
    for (const candidate of candidates) {
      const remaining = values.length - candidate.indices.length;
      const diceToRoll = remaining === 0 ? 6 : remaining;
      const survival = 1 - BUST_PROBABILITY[diceToRoll];
      const futureOpportunity = diceToRoll * 38 + survival * 90;
      const hotDiceBonus = remaining === 0 ? 170 : 0;
      const utility = candidate.score
        + futureOpportunity * riskBias
        + hotDiceBonus
        + random() * 0.01;
      if (utility > bestUtility) {
        bestUtility = utility;
        best = { ...candidate, diceToRoll, hotDice: remaining === 0 };
      }
    }
    return best;
  }

  function shouldBank(context, options = {}) {
    const {
      turnTotal,
      aiScore,
      opponentScore,
      targetScore,
      diceToRoll,
    } = context;
    const random = typeof options.rng === "function" ? options.rng : Math.random;

    if (aiScore + turnTotal >= targetScore) return true;
    if (turnTotal >= 1100) return true;
    if (turnTotal < 200) return false;

    const thresholds = { 1: 220, 2: 330, 3: 460, 4: 600, 5: 760, 6: 920 };
    let threshold = thresholds[diceToRoll] || 500;
    const lead = aiScore - opponentScore;
    if (lead >= 900) threshold -= 130;
    else if (lead >= 400) threshold -= 60;
    if (lead <= -900) threshold += 150;
    else if (lead <= -400) threshold += 70;
    if (opponentScore >= targetScore - 550) threshold += 130;
    if (aiScore >= targetScore - 800) threshold -= 80;
    threshold += (random() - 0.5) * 130;

    if (BUST_PROBABILITY[diceToRoll] >= 0.60 && turnTotal >= 250) return true;
    return turnTotal >= Math.max(200, threshold);
  }

  const api = {
    BUST_PROBABILITY,
    scoringSelections,
    chooseSelection,
    shouldBank,
  };
  root.diceAi = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
