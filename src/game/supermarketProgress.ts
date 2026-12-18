export type SupermarketProgressFlags = {
  briefingDone: boolean;
  lessonDone: boolean;
  exercisePassed: boolean;
  guidedLabDone: boolean;
  autonomousCodePassed: boolean;
};

// Only a contiguous sequence of proven prerequisites unlocks the next scene.
export function getUnlockedRouteIndex(progress: SupermarketProgressFlags): number {
  if (!progress.briefingDone) return 0;
  if (!progress.lessonDone) return 1;
  if (!progress.exercisePassed) return 2;
  if (!progress.guidedLabDone) return 3;
  if (!progress.autonomousCodePassed) return 4;
  return 5;
}

export function getSupermarketLevel(routeIndex: number): number {
  return Math.min(5, Math.max(0, Math.floor(routeIndex)));
}

export function canNavigateToScene(current: number, target: number, unlocked: number): boolean {
  return Number.isInteger(current) && Number.isInteger(target) &&
    current >= 0 && current < 6 && target >= 0 && target < 6 &&
    Math.abs(target - current) === 1 && target <= unlocked;
}

export const SCENE_STORAGE_KEY = "code-quest:supermarket:active-scene:v3";

export function restoreSceneIndex(saved: string | null, unlocked: number): number {
  const index = saved === null ? unlocked : Number(saved);
  return Number.isInteger(index) && index >= 0 && index <= unlocked && index < 6
    ? index : 0;
}
