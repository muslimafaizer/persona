import { DIMENSIONS, QUESTIONS } from '../data/questions.js';
import { PERSONALITIES } from '../data/personalities.js';

/**
 * Deterministically calculates the user's personality archetype and dimension
 * scores from their quiz answers.
 *
 * Tie-breaking rule:
 * When both poles in a dimension receive equal points (e.g., 2 vs 2), the
 * calculator deterministically selects the first canonical pole of that
 * dimension (Spark, Heart, Explore, Vision) and marks `isTie: true` so the UI
 * can surface the balanced 50/50 split transparently without randomness.
 *
 * @param {Record<string, string>} answers Map of questionId -> selected optionId or trait key
 * @returns {object} Full calculated result including archetype, code, and 4 dimension breakdowns
 */
export function calculatePersonality(answers = {}) {
  const safeAnswers = answers && typeof answers === 'object' ? answers : {};

  const rawScores = {
    socialEnergy: { spark: 0, still: 0 },
    decisionStyle: { heart: 0, logic: 0 },
    approachToLife: { explore: 0, plan: 0 },
    attentionStyle: { vision: 0, detail: 0 },
  };

  let answeredCount = 0;

  for (const question of QUESTIONS) {
    const answerValue = safeAnswers[question.id];
    if (!answerValue) continue;

    const matchedOption = question.options.find(
      (opt) => opt.id === answerValue || opt.trait === answerValue
    );

    if (matchedOption && rawScores[question.dimension]) {
      rawScores[question.dimension][matchedOption.trait] += 1;
      answeredCount += 1;
    }
  }

  const dimensionResults = DIMENSIONS.map((dimension) => {
    const [poleA, poleB] = dimension.poles;
    const scoreA = rawScores[dimension.id][poleA.key] ?? 0;
    const scoreB = rawScores[dimension.id][poleB.key] ?? 0;
    const total = scoreA + scoreB;

    const percentA = total > 0 ? Math.round((scoreA / total) * 100) : 50;
    const percentB = 100 - percentA;

    const isTie = scoreA === scoreB;
    const winner = scoreB > scoreA ? poleB : poleA;
    const runnerUp = winner.key === poleA.key ? poleB : poleA;
    const winnerPercentage = winner.key === poleA.key ? percentA : percentB;
    const runnerUpPercentage = 100 - winnerPercentage;

    return {
      id: dimension.id,
      name: dimension.name,
      description: dimension.description,
      winner: {
        ...winner,
        score: winner.key === poleA.key ? scoreA : scoreB,
        percentage: winnerPercentage,
      },
      runnerUp: {
        ...runnerUp,
        score: runnerUp.key === poleA.key ? scoreA : scoreB,
        percentage: runnerUpPercentage,
      },
      poles: [
        { ...poleA, score: scoreA, percentage: percentA },
        { ...poleB, score: scoreB, percentage: percentB },
      ],
      totalAnswered: total,
      isTie,
    };
  });

  const code = dimensionResults.map((dim) => dim.winner.code).join('-');
  const archetype = PERSONALITIES[code] || Object.values(PERSONALITIES)[0];

  return {
    archetypeCode: archetype.code,
    archetype,
    dimensions: dimensionResults,
    answeredCount,
    totalQuestions: QUESTIONS.length,
    completedAt: new Date().toISOString(),
  };
}

/**
 * Validates that every combination of the 4 dimension poles resolves cleanly.
 * Useful for diagnostics and testing.
 */
export function getAllPossibleCodes() {
  const [d1, d2, d3, d4] = DIMENSIONS;
  const codes = [];
  for (const p1 of d1.poles) {
    for (const p2 of d2.poles) {
      for (const p3 of d3.poles) {
        for (const p4 of d4.poles) {
          codes.push(`${p1.code}-${p2.code}-${p3.code}-${p4.code}`);
        }
      }
    }
  }
  return codes;
}
