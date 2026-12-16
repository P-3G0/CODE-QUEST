import { expect, test } from "@playwright/test";
import { buildAssessmentResult, recordAnswer } from "../src/assessment/engine";
import { pythonAssessment } from "../src/assessment/python";
import type { LevelScore } from "../src/assessment/types";

test.describe("assessment domain rules", () => {
  test("records answers immutably and accumulates the active level score", () => {
    const initial: LevelScore[] = [];
    const first = recordAnswer(initial, pythonAssessment.levels[0], 0, true);
    const second = recordAnswer(first, pythonAssessment.levels[0], 0, false);

    expect(initial).toEqual([]);
    expect(first[0]).toEqual({ levelId: "fondamenta", label: "Fondamenta", correct: 1, attempted: 1 });
    expect(second[0]).toEqual({ levelId: "fondamenta", label: "Fondamenta", correct: 1, attempted: 2 });
  });

  test("builds a result with aggregate score and the current recommended level", () => {
    const scores: LevelScore[] = [
      { levelId: "fondamenta", label: "Fondamenta", correct: 5, attempted: 5 },
      { levelId: "intermedio", label: "Intermedio", correct: 3, attempted: 5 },
    ];
    const result = buildAssessmentResult(pythonAssessment, scores, 1, "2026-12-12T20:00:00.000Z");

    expect(result).toMatchObject({
      courseId: "python",
      correct: 8,
      attempted: 10,
      percentage: 80,
      recommendedLevelId: "intermedio",
      recommendedLevel: "Intermedio",
      completedAt: "2026-12-12T20:00:00.000Z",
      version: 1,
    });
    expect(result.note).toContain("alcune basi solide");
    expect(result.scores).not.toBe(scores);
  });

  test("uses the established guidance for strong, partial and weak results", () => {
    const strong = buildAssessmentResult(pythonAssessment, [
      { levelId: "fondamenta", label: "Fondamenta", correct: 5, attempted: 5 },
      { levelId: "intermedio", label: "Intermedio", correct: 5, attempted: 5 },
      { levelId: "avanzato", label: "Avanzato", correct: 5, attempted: 5 },
    ], 2, "2026-12-12T20:00:00.000Z");
    const partial = buildAssessmentResult(pythonAssessment, [
      { levelId: "fondamenta", label: "Fondamenta", correct: 5, attempted: 5 },
      { levelId: "intermedio", label: "Intermedio", correct: 3, attempted: 5 },
    ], 1, "2026-12-12T20:00:00.000Z");
    const weak = buildAssessmentResult(pythonAssessment, [
      { levelId: "fondamenta", label: "Fondamenta", correct: 1, attempted: 5 },
    ], 0, "2026-12-12T20:00:00.000Z");

    expect(strong.note).toContain("Hai completato la valutazione avanzata");
    expect(partial.note).toContain("alcune basi solide");
    expect(weak.note).toContain("costruire con calma");
  });
});
