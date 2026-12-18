export type SupermarketProgressFlags = {
  briefingDone: boolean;
  lessonLabDone: boolean;
  exercisePassed: boolean;
  writingLessonDone: boolean;
  autonomousCodePassed: boolean;
};

// Only a contiguous sequence of proven prerequisites unlocks the next scene.
export function getUnlockedRouteIndex(progress: SupermarketProgressFlags): number {
  if (!progress.briefingDone || !progress.lessonLabDone) return 0;
  if (!progress.exercisePassed) return 1;
  if (!progress.writingLessonDone) return 2;
  if (!progress.autonomousCodePassed) return 3;
  return 4;
}

export function getSupermarketLevel(routeIndex: number): number {
  return Math.min(5, Math.max(1, Math.floor(routeIndex) + 1));
}

export function canNavigateToScene(current: number, target: number, unlocked: number): boolean {
  return Number.isInteger(current) && Number.isInteger(target) &&
    current >= 0 && current < 5 && target >= 0 && target < 5 &&
    Math.abs(target - current) === 1 && target <= unlocked;
}

export const SCENE_STORAGE_KEY = "code-quest:supermarket:active-scene";

export function restoreSceneIndex(saved: string | null, unlocked: number): number {
  const index = saved === null ? unlocked : Number(saved);
  return Number.isInteger(index) && index >= 0 && index <= unlocked && index < 5
    ? index : 0;
}
