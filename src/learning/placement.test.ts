import { describe, expect, it } from "vitest";
import { PLACEMENT_QUESTIONS, placementResult, placementScore } from "./placement";
describe("adaptive entry assessment", () => {
  it("uses ten valid questions per tier and scores correct answers", () => {
    for (const tier of ["medium", "basic"] as const) {
      const questions = PLACEMENT_QUESTIONS[tier];
      expect(questions).toHaveLength(10);
      expect(questions.every(q => q.correct >= 0 && q.correct < q.options.length && q.explanation.length > 0)).toBe(true);
      expect(placementScore(tier, questions.map(q => q.correct))).toBe(10);
      expect(placementScore(tier, questions.map(q => (q.correct + 1) % q.options.length))).toBe(0);
    }
  });
  it("recommends medium at 9/10, otherwise requires a basic assessment", () => {
    expect(placementResult(9, null)?.recommended).toBe("medium");
    expect(placementResult(8, null)).toBeNull();
    expect(placementResult(8, 10)?.recommended).toBe("basic");
    expect(placementResult(2, 3)?.recommended).toBe("basic");
    expect(placementResult(11, null)).toBeNull();
    expect(placementResult(4, -1)).toBeNull();
  });
});
