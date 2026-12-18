export type SupermarketProgressFlags = {
  lessonLabDone: boolean;
  exercisePassed: boolean;
  writingLessonDone: boolean;
  autonomousCodePassed: boolean;
};

export function getUnlockedRouteIndex(progress: SupermarketProgressFlags): number {
  if (progress.autonomousCodePassed) return 4;
  if (progress.writingLessonDone) return 3;
  if (progress.exercisePassed) return 2;
  if (progress.lessonLabDone) return 1;
  return 0;
}

export function getSupermarketLevel(unlockedRouteIndex: number): number {
  return Math.min(5, Math.max(1, Math.floor(unlockedRouteIndex) + 1));
}
