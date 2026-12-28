import { describe, expect, it } from "vitest";
import { conditionsQuestions } from "./conditions";
import { cyclesQuestions } from "./cycles";
import { questionsForRun } from "./missionVariants";
import { questionsForTopic } from "./questionBank";

describe("clear quiz prompts",()=>{
  it("asks whether a customer qualifies for a discount, not the discount amount",()=>{
    const q=conditionsQuestions(0,0)[13];
    expect(q.question).toContain("tessera = True");
    expect(q.question).toContain("totale = 3");
    expect(q.question).toContain("almeno 5");
    expect(q.question.split("\n\n")).toHaveLength(3);
    expect(q.question.endsWith("Il cliente ha diritto allo sconto?")).toBe(true);
    expect(q.options[q.correctIndex]).toBe("No");
  });
  it("states both possible outcomes for a stock threshold",()=>{
    const q=conditionsQuestions(0,0)[11];
    expect(q.question).toContain("RIORDINA");
    expect(q.question).toContain("altrimenti OK");
    expect(q.options[q.correctIndex]).toBe("OK");
  });
  it("uses separate lines for initial data and the requested result",()=>{
    expect(questionsForRun(0,0)[10].question).toContain("\n\nQual è il costo totale in euro?");
    expect(cyclesQuestions(0,0)[8].question).toContain("\n\nQual è il valore finale di total?");
  });
  it("retains reproducible selection and answers across both bank versions",()=>{
    for(const version of [1,2]){
      const questions=questionsForTopic("conditions",2,3,version);
      expect(questions).toHaveLength(20);
      expect(questions).toEqual(questionsForTopic("conditions",2,3,version));
      expect(questions.every(q=>q.options[q.correctIndex]!==undefined)).toBe(true);
    }
  });
});
