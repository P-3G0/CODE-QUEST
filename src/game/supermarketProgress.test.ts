import { describe, expect, it } from "vitest";
import { getSupermarketLevel, getUnlockedRouteIndex } from "./supermarketProgress";

describe("supermarket stage progression", () => {
  it("unlocks only the first station before the guided lab is complete", () => {
    expect(getUnlockedRouteIndex({
      lessonLabDone: false, exercisePassed: false,
      writingLessonDone: false, autonomousCodePassed: false
    })).toBe(0);
  });

  it("unlocks stations in strict learning order", () => {
    expect(getUnlockedRouteIndex({
      lessonLabDone: true, exercisePassed: false,
      writingLessonDone: false, autonomousCodePassed: false
    })).toBe(1);
    expect(getUnlockedRouteIndex({
      lessonLabDone: true, exercisePassed: true,
      writingLessonDone: false, autonomousCodePassed: false
    })).toBe(2);
    expect(getUnlockedRouteIndex({
      lessonLabDone: true, exercisePassed: true,
      writingLessonDone: true, autonomousCodePassed: false
    })).toBe(3);
    expect(getUnlockedRouteIndex({
      lessonLabDone: true, exercisePassed: true,
      writingLessonDone: true, autonomousCodePassed: true
    })).toBe(4);
  });

  it("maps unlocked stations to the five visible levels", () => {
    expect([0, 1, 2, 3, 4].map(getSupermarketLevel)).toEqual([1, 2, 3, 4, 5]);
    expect(getSupermarketLevel(99)).toBe(5);
    expect(getSupermarketLevel(-10)).toBe(1);
  });
});
