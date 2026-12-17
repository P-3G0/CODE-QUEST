import { describe, expect, it } from "vitest";
import {
  hasRequiredCodeStructure,
  isExpectedOutput,
  passedVariablesQuiz,
  scoreQuiz,
  VARIABLES_QUIZ,
  VARIABLES_QUIZ_VARIANT_B
} from "./missionLogic";

describe("variables mission assessment", () => {
  it("contains two ten-question variants", () => {
    expect(VARIABLES_QUIZ).toHaveLength(10);
    expect(VARIABLES_QUIZ_VARIANT_B).toHaveLength(10);
  });

  it("requires at least nine correct answers for either variant", () => {
    for (const questions of [VARIABLES_QUIZ, VARIABLES_QUIZ_VARIANT_B]) {
      const allCorrect = questions.map((question) => question.correctIndex);
      expect(scoreQuiz(allCorrect, questions)).toBe(10);
      expect(passedVariablesQuiz(allCorrect, questions)).toBe(true);
      const oneWrong = [...allCorrect];
      oneWrong[0] = (oneWrong[0] + 1) % 4;
      expect(passedVariablesQuiz(oneWrong, questions)).toBe(true);
      const twoWrong = [...allCorrect];
      twoWrong[0] = (twoWrong[0] + 1) % 4;
      twoWrong[1] = (twoWrong[1] + 1) % 4;
      expect(passedVariablesQuiz(twoWrong, questions)).toBe(false);
    }
  });

  it("compares Python output without surrounding whitespace", () => {
    expect(isExpectedOutput(" 5.0\n", "5.0")).toBe(true);
    expect(isExpectedOutput("5", "5.0")).toBe(false);
  });

  it("requires assignments, calculation operators and print for coding checks", () => {
    expect(hasRequiredCodeStructure("prezzo = 1.8\nquantita = 4\ntotale = prezzo * quantita\nprint(totale)", 3, ["*"])).toBe(true);
    expect(hasRequiredCodeStructure("print(7.2)", 3, ["*"])).toBe(false);
    expect(hasRequiredCodeStructure("a = 1\nb = 2\nt = a * b\nprint(t)", 3, ["*", "+"])).toBe(false);
  });
});
