import { describe, expect, it } from "vitest";
import { hasRequiredCodeStructure, isExpectedOutput, passedVariablesQuiz, scoreQuiz } from "./missionLogic";
import { questionsForRun } from "./missionVariants";
describe("variables mission assessment",()=> {
  it("uses twenty questions with four ascending difficulty bands",()=>{
    for (let run=0;run<10;run++) for(let attempt=0;attempt<3;attempt++){
      const q=questionsForRun(run,attempt);
      expect(q).toHaveLength(20);
      expect(q.map(x=>x.difficulty)).toEqual(["Base","Intermedio","Applicazione","Avanzato"].flatMap(x=>Array(5).fill(x)));
      expect(q.every(x=>new Set(x.options).size===4)).toBe(true);
    }
  });
  it("requires 18/20 and all twenty answers",()=>{
    for(const questions of [questionsForRun(0,0),questionsForRun(0,1)]){
      const answers=questions.map(q=>q.correctIndex);
      expect(scoreQuiz(answers,questions)).toBe(20);
      expect(passedVariablesQuiz(answers.slice(0,19),questions)).toBe(false);
      for(let i=0;i<3;i++){answers[i]=(answers[i]+1)%4;expect(passedVariablesQuiz(answers,questions)).toBe(i<2);}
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
