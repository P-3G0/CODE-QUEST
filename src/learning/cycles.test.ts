import {describe,it,expect} from "vitest";
import {cyclesQuestions,cycleSumCases,cycleDefectCases,cyclesGuidedCode,usesLoop} from "./cycles";
import {levelBossCases,levelBossStructure} from "./levelBossLogic";
import {matchesCaseOutput,conditionCaseProgram} from "./conditions";
describe("new factory and supermarket boss content",()=>{
 it("has 20 progressive, varied questions with four distinct answers",()=>{
  for(let run=0;run<30;run++)for(let attempt=0;attempt<5;attempt++){
   const questions=cyclesQuestions(run,attempt);
   expect(questions).toHaveLength(20);expect(questions.map(q=>q.difficulty)).toEqual(["Base","Intermedio","Applicazione","Avanzato"].flatMap(x=>Array(5).fill(x)));
   for(const q of questions){expect(new Set(q.options).size).toBe(4);expect(q.correctIndex).toBeGreaterThanOrEqual(0);expect(q.correctIndex).toBeLessThan(4);}
  }
  expect(cyclesQuestions(0,0)).not.toEqual(cyclesQuestions(0,1));
 });
 it("requires real looping constructs and validates four and six cases",()=>{
  expect(usesLoop(cyclesGuidedCode(0))).toBe(true);expect(usesLoop("print(4)")).toBe(false);
  expect(cycleSumCases(0).map(c=>c.expected)).toEqual(["0","1","10","28"]);
  expect(cycleDefectCases(0).map(c=>c.expected)).toEqual(["0","0","3","2","2","3"]);
  expect(matchesCaseOutput("0\n1\n10\n28",cycleSumCases(0))).toBe(true);
  expect(matchesCaseOutput("0\n1\n10\n27",cycleSumCases(0))).toBe(false);
 });
 it("uses eight distinct final boss cases covering invalid and boundary inputs",()=>{
  expect(levelBossCases.map(c=>c.expected)).toEqual(["6","17","20","21","ERRORE","ERRORE","ERRORE","0"]);
  expect(levelBossStructure("if prezzo < 0:\n    print('ERRORE')\nelse:\n    totale=prezzo*quantita\n    if totale>=20 and tessera:\n        totale=totale-3\n    print(totale)")).toBe(true);
  expect(levelBossStructure("print(17)")).toBe(false);
  expect(conditionCaseProgram("print(prezzo)",levelBossCases).split("\n")).toHaveLength(8);
 });
});
