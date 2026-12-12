import {
  EMPTY_PROGRESS,
  PROGRESS_STORAGE_KEY,
  normalizeProgress,
  type LearningProgress,
} from "./model";

export function readProgress(): LearningProgress {
  try {
    const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return saved ? normalizeProgress(JSON.parse(saved)) : { ...EMPTY_PROGRESS };
  } catch {
    return { ...EMPTY_PROGRESS };
  }
}

export function writeProgress(progress: LearningProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(normalizeProgress(progress)));
  } catch {
    // The current session remains usable when browser storage is unavailable.
  }
}
