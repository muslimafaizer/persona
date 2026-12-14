import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { DIMENSIONS, QUESTIONS } from '../src/data/questions.js';
import { PERSONALITIES, PERSONALITY_LIST } from '../src/data/personalities.js';
import { calculatePersonality, getAllPossibleCodes } from '../src/utils/personalityCalculator.js';
import {
  clearLatestResult,
  clearQuizProgress,
  isValidSavedResult,
  loadLatestResult,
  loadQuizProgress,
  saveLatestResult,
  saveQuizProgress,
} from '../src/utils/storage.js';

describe('Question Bank Integrity', () => {
  it('contains exactly 16 questions with 4 questions per dimension', () => {
    assert.equal(QUESTIONS.length, 16);

    const counts = {};
    const seenIds = new Set();
    const seenOptionIds = new Set();

    for (const q of QUESTIONS) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);

      counts[q.dimension] = (counts[q.dimension] || 0) + 1;
      assert.equal(q.options.length, 2, `Question ${q.id} must have 2 options`);

      const dim = DIMENSIONS.find((d) => d.id === q.dimension);
      assert.ok(dim, `Unknown dimension on ${q.id}`);

      const expectedTraits = dim.poles.map((p) => p.key).sort();
      const optionTraits = q.options.map((o) => o.trait).sort();
      assert.deepEqual(optionTraits, expectedTraits, `Balanced traits expected on ${q.id}`);

      for (const opt of q.options) {
        assert.ok(!seenOptionIds.has(opt.id), `Duplicate option id: ${opt.id}`);
        seenOptionIds.add(opt.id);
      }
    }

    for (const dim of DIMENSIONS) {
      assert.equal(counts[dim.id], 4, `Dimension ${dim.id} should have 4 questions`);
    }
  });
});

describe('Personality Archetypes Integrity', () => {
  it('defines all 16 distinct archetypes with complete content', () => {
    const expectedCodes = getAllPossibleCodes();
    assert.equal(expectedCodes.length, 16);
    assert.equal(PERSONALITY_LIST.length, 16);

    const names = new Set();
    for (const code of expectedCodes) {
      const profile = PERSONALITIES[code];
      assert.ok(profile, `Missing personality profile for ${code}`);
      assert.equal(profile.code, code);
      assert.ok(!names.has(profile.name), `Duplicate archetype name: ${profile.name}`);
      names.add(profile.name);

      assert.ok(profile.tagline.length > 5);
      assert.ok(profile.summary.length > 20);
      assert.ok(profile.whoYouAre.length > 50);
      assert.ok(profile.characteristics.length >= 3);
      assert.ok(profile.strengths.length >= 3);
      assert.ok(profile.communicationStyle.length > 30);
      assert.ok(profile.decisionMaking.length > 30);
      assert.ok(profile.growthOpportunities.length >= 3);
      assert.ok(profile.developmentTips.length >= 3);
    }
  });
});

describe('Deterministic Scoring Engine', () => {
  it('maps all 16 possible combinations to their exact archetypes', () => {
    const allCodes = getAllPossibleCodes();

    for (const code of allCodes) {
      const [c1, c2, c3, c4] = code.split('-');
      const targetTraits = {
        socialEnergy: DIMENSIONS[0].poles.find((p) => p.code === c1).key,
        decisionStyle: DIMENSIONS[1].poles.find((p) => p.code === c2).key,
        approachToLife: DIMENSIONS[2].poles.find((p) => p.code === c3).key,
        attentionStyle: DIMENSIONS[3].poles.find((p) => p.code === c4).key,
      };

      const answers = {};
      for (const q of QUESTIONS) {
        const chosen = q.options.find((opt) => opt.trait === targetTraits[q.dimension]);
        answers[q.id] = chosen.id;
      }

      const resultA = calculatePersonality(answers);
      const resultB = calculatePersonality(answers);

      assert.equal(resultA.archetypeCode, code);
      assert.equal(resultA.archetype.name, PERSONALITIES[code].name);
      assert.equal(resultA.answeredCount, 16);
      assert.equal(resultB.archetypeCode, resultA.archetypeCode);

      for (const dimResult of resultA.dimensions) {
        assert.equal(dimResult.winner.percentage, 100);
        assert.equal(dimResult.isTie, false);
      }
    }
  });

  it('computes 75/25 dimension percentages accurately on 3-to-1 splits', () => {
    const answers = {};
    const perDimCounts = {
      socialEnergy: 0,
      decisionStyle: 0,
      approachToLife: 0,
      attentionStyle: 0,
    };

    for (const q of QUESTIONS) {
      const idx = perDimCounts[q.dimension];
      perDimCounts[q.dimension] += 1;
      // Pick pole 1 three times and pole 0 once -> pole 1 wins 75% to 25%
      answers[q.id] = idx === 0 ? q.options[0].id : q.options[1].id;
    }

    const result = calculatePersonality(answers);
    assert.equal(result.archetypeCode, 'SL-LG-PL-DT');

    for (const dimResult of result.dimensions) {
      assert.equal(dimResult.winner.percentage, 75);
      assert.equal(dimResult.runnerUp.percentage, 25);
      assert.equal(dimResult.isTie, false);
    }
  });

  it('applies consistent deterministic tie-breaking on 2-to-2 splits', () => {
    const answers = {};
    const perDimCounts = {
      socialEnergy: 0,
      decisionStyle: 0,
      approachToLife: 0,
      attentionStyle: 0,
    };

    for (const q of QUESTIONS) {
      const idx = perDimCounts[q.dimension];
      perDimCounts[q.dimension] += 1;
      // Alternate options -> 2 vs 2 tie on every dimension
      answers[q.id] = idx % 2 === 0 ? q.options[0].id : q.options[1].id;
    }

    const run1 = calculatePersonality(answers);
    const run2 = calculatePersonality(answers);

    assert.equal(run1.archetypeCode, 'SK-HT-EX-VN');
    assert.equal(run2.archetypeCode, run1.archetypeCode);

    for (const dimResult of run1.dimensions) {
      assert.equal(dimResult.isTie, true);
      assert.equal(dimResult.winner.percentage, 50);
      assert.equal(dimResult.runnerUp.percentage, 50);
    }
  });

  it('handles empty or malformed answers gracefully without throwing', () => {
    const emptyResult = calculatePersonality({});
    assert.ok(PERSONALITIES[emptyResult.archetypeCode]);
    assert.equal(emptyResult.answeredCount, 0);

    const weirdResult = calculatePersonality({ q1: 'nonexistent', q99: 'bad' });
    assert.ok(PERSONALITIES[weirdResult.archetypeCode]);
  });
});

describe('Local Storage Safety & Validation', () => {
  it('validates saved results and gracefully handles corrupted localStorage', () => {
    const store = new Map();
    globalThis.window = {
      localStorage: {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
        removeItem: (k) => store.delete(k),
      },
    };

    try {
      const answers = Object.fromEntries(QUESTIONS.map((q) => [q.id, q.options[0].id]));
      const calculated = calculatePersonality(answers);

      assert.equal(isValidSavedResult(calculated), true);
      assert.equal(isValidSavedResult({ archetypeCode: 'INVALID' }), false);
      assert.equal(isValidSavedResult(null), false);

      assert.equal(saveLatestResult(calculated), true);
      const loaded = loadLatestResult();
      assert.equal(loaded.archetypeCode, calculated.archetypeCode);
      assert.equal(loaded.archetype.name, calculated.archetype.name);

      // Simulate corrupted JSON in storage
      store.set('persona_latest_result_v1', '{broken-json');
      assert.equal(loadLatestResult(), null);

      // Quiz progress persistence
      assert.equal(saveQuizProgress({ started: true, currentIndex: 5, answers: { q1: 'q1_a' } }), true);
      const progress = loadQuizProgress();
      assert.equal(progress.started, true);
      assert.equal(progress.currentIndex, 5);
      assert.equal(progress.answers.q1, 'q1_a');

      assert.equal(clearQuizProgress(), true);
      assert.equal(loadQuizProgress(), null);

      assert.equal(clearLatestResult(), true);
      assert.equal(loadLatestResult(), null);
    } finally {
      delete globalThis.window;
    }
  });
});
