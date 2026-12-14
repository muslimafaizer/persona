import { PERSONALITIES } from '../data/personalities.js';

const RESULT_STORAGE_KEY = 'persona_latest_result_v1';
const QUIZ_PROGRESS_KEY = 'persona_quiz_progress_v1';

function getStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function isValidSavedResult(data) {
  if (!data || typeof data !== 'object') return false;
  if (typeof data.archetypeCode !== 'string' || !PERSONALITIES[data.archetypeCode]) {
    return false;
  }
  if (!Array.isArray(data.dimensions) || data.dimensions.length !== 4) {
    return false;
  }
  return true;
}

export function saveLatestResult(result) {
  const storage = getStorage();
  if (!storage || !isValidSavedResult(result)) return false;

  try {
    const payload = {
      archetypeCode: result.archetypeCode,
      dimensions: result.dimensions,
      answeredCount: result.answeredCount,
      totalQuestions: result.totalQuestions,
      completedAt: result.completedAt || new Date().toISOString(),
    };
    storage.setItem(RESULT_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadLatestResult() {
  const storage = getStorage();
  if (!storage) return null;

  try {
    const raw = storage.getItem(RESULT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!isValidSavedResult(parsed)) {
      storage.removeItem(RESULT_STORAGE_KEY);
      return null;
    }
    return {
      ...parsed,
      archetype: PERSONALITIES[parsed.archetypeCode],
    };
  } catch {
    try {
      storage.removeItem(RESULT_STORAGE_KEY);
    } catch {
      // Ignore cleanup errors in restricted storage environments
    }
    return null;
  }
}

export function clearLatestResult() {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.removeItem(RESULT_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function saveQuizProgress(progress) {
  const storage = getStorage();
  if (!storage || !progress || typeof progress !== 'object') return false;

  try {
    storage.setItem(QUIZ_PROGRESS_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function loadQuizProgress() {
  const storage = getStorage();
  if (!storage) return null;

  try {
    const raw = storage.getItem(QUIZ_PROGRESS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      typeof parsed.answers !== 'object' ||
      parsed.answers === null
    ) {
      storage.removeItem(QUIZ_PROGRESS_KEY);
      return null;
    }
    return {
      started: Boolean(parsed.started),
      currentIndex:
        typeof parsed.currentIndex === 'number' && parsed.currentIndex >= 0
          ? parsed.currentIndex
          : 0,
      answers: parsed.answers,
    };
  } catch {
    try {
      storage.removeItem(QUIZ_PROGRESS_KEY);
    } catch {
      // Ignore cleanup errors
    }
    return null;
  }
}

export function clearQuizProgress() {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.removeItem(QUIZ_PROGRESS_KEY);
    return true;
  } catch {
    return false;
  }
}
