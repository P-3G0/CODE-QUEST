import { describe, expect, it } from "vitest";
import { canNavigateToScene, getSupermarketLevel, getUnlockedRouteIndex, restoreSceneIndex } from "./supermarketProgress";

describe("supermarket stage progression", () => {
  it("unlocks only the first station before the guided lab is complete", () => {
    expect(getUnlockedRouteIndex({
      briefingDone: false, lessonLabDone: false, exercisePassed: false,
      writingLessonDone: false, autonomousCodePassed: false
    })).toBe(0);
  });

  it("unlocks stations in strict learning order", () => {
    expect(getUnlockedRouteIndex({
      briefingDone: true, lessonLabDone: true, exercisePassed: false,
      writingLessonDone: false, autonomousCodePassed: false
    })).toBe(1);
    expect(getUnlockedRouteIndex({
      briefingDone: true, lessonLabDone: true, exercisePassed: true,
      writingLessonDone: false, autonomousCodePassed: false
    })).toBe(2);
    expect(getUnlockedRouteIndex({
      briefingDone: true, lessonLabDone: true, exercisePassed: true,
      writingLessonDone: true, autonomousCodePassed: false
    })).toBe(3);
    expect(getUnlockedRouteIndex({
      briefingDone: true, lessonLabDone: true, exercisePassed: true,
      writingLessonDone: true, autonomousCodePassed: true
    })).toBe(4);
  });

  it("maps unlocked stations to the five visible levels", () => {
    expect([0, 1, 2, 3, 4].map(getSupermarketLevel)).toEqual([1, 2, 3, 4, 5]);
    expect(getSupermarketLevel(99)).toBe(5);
    expect(getSupermarketLevel(-10)).toBe(1);
  });
  it("does not unlock later scenes if an earlier prerequisite is missing", () => {
    const complete = { briefingDone: true, lessonLabDone: true, exercisePassed: true, writingLessonDone: true, autonomousCodePassed: true };
    expect(getUnlockedRouteIndex({ ...complete, briefingDone: false })).toBe(0);
    expect(getUnlockedRouteIndex({ ...complete, lessonLabDone: false })).toBe(0);
    expect(getUnlockedRouteIndex({ ...complete, exercisePassed: false })).toBe(1);
    expect(getUnlockedRouteIndex({ ...complete, writingLessonDone: false })).toBe(2);
  });

  it("only enters adjacent unlocked scenes and permits return to previous scenes", () => {
    expect(canNavigateToScene(0, 1, 0)).toBe(false);
    expect(canNavigateToScene(0, 1, 1)).toBe(true);
    expect(canNavigateToScene(0, 2, 4)).toBe(false);
    expect(canNavigateToScene(3, 4, 3)).toBe(false);
    expect(canNavigateToScene(3, 4, 4)).toBe(true);
    expect(canNavigateToScene(4, 3, 4)).toBe(true);
    expect(canNavigateToScene(4, 5, 4)).toBe(false);
  });

  it("restores the saved room without skipping a locked scene", () => {
    expect(restoreSceneIndex("2", 3)).toBe(2);
    expect(restoreSceneIndex("4", 2)).toBe(0);
    expect(restoreSceneIndex(null, 3)).toBe(3);
    expect(restoreSceneIndex("invalid", 4)).toBe(0);
  });
});
