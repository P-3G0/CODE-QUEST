import { expect, test } from "@playwright/test";
import {
  completeMission,
  getLevelState,
  normalizeProgress,
  type LearningProgress,
} from "../src/features/progress/model";

test.describe("progress domain model", () => {
  test("normalizes persisted data and removes invalid or duplicate mission ids", () => {
    expect(normalizeProgress({
      xp: -20,
      completedMissions: [3, 1, 3, 99, "2", 2.5],
    })).toEqual({
      xp: 100,
      completedMissions: [1, 3],
    });
  });

  test("awards mission XP exactly once", () => {
    const initial: LearningProgress = { xp: 0, completedMissions: [] };
    const afterFirst = completeMission(initial, 2);
    const afterDuplicate = completeMission(afterFirst, 2);

    expect(afterFirst).toEqual({ xp: 50, completedMissions: [2] });
    expect(afterDuplicate).toBe(afterFirst);
  });

  test("does not award XP for mission ids outside the registered Python range", () => {
    const initial: LearningProgress = { xp: 100, completedMissions: [1, 2] };
    expect(completeMission(initial, 6)).toBe(initial);
  });

  test("calculates level boundaries and progress consistently", () => {
    expect(getLevelState(99)).toMatchObject({
      levelIndex: 0,
      currentLevel: { name: "Apprendista" },
      nextLevel: { name: "Esploratore" },
      progressPercent: 99,
    });
    expect(getLevelState(100)).toMatchObject({
      levelIndex: 1,
      currentLevel: { name: "Esploratore" },
      nextLevel: { name: "Costruttore" },
      progressPercent: 0,
    });
    expect(getLevelState(850)).toMatchObject({
      levelIndex: 4,
      currentLevel: { name: "Code Master" },
      nextLevel: undefined,
      progressPercent: 100,
    });
  });
});
