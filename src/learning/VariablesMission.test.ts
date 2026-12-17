import { describe, expect, it } from "vitest";
import { isExpectedOutput, passedVariablesQuiz, scoreQuiz, VARIABLES_QUIZ } from "./missionLogic";

describe("variables mission assessment", () => {
  it("contains ten questions", () => {
    expect(VARIABLES_QUIZ).toHaveLength(10);
  });

  it("requires at least nine correct answers", () => {
    const allCorrect = VARIABLES_QUIZ.map((question) => question.correctIndex);
    expect(scoreQuiz(allCorrect)).toBe(10);
    expect(passedVariablesQuiz(allCorrect)).toBe(true);
    expect(passedVariablesQuiz(allCorrect.slice(0, 9))).toBe(false);
    const oneWrong = [...allCorrect];
    oneWrong[0] = (oneWrong[0] + 1) % 4;
    expect(passedVariablesQuiz(oneWrong)).toBe(true);
    const twoWrong = [...allCorrect];
    twoWrong[0] = (twoWrong[0] + 1) % 4;
    twoWrong[1] = (twoWrong[1] + 1) % 4;
    expect(passedVariablesQuiz(twoWrong)).toBe(false);
  });

  it("compares Python output without surrounding whitespace", () => {
    expect(isExpectedOutput(" 5.0\\n", "5.0")).toBe(true);
    expect(isExpectedOutput("5", "5.0")).toBe(false);
  });
});
