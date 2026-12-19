import {describe,it,expect} from "vitest";
import {conditionsQuestions,conditionThreshold,discountThreshold,stockCases,checkoutCases,conditionCaseProgram,matchesCaseOutput,expectedCaseOutput,conditionGuidedCode} from "./conditions";
import {passedVariablesQuiz,scoreQuiz} from "./missionLogic";
import {readProgress,restartProgress,missionStorageKey,missionDraftKey,validDraft} from "./VariablesMission";
describe("second Python mission",()=>{
 it("has 20 unique four-option questions, five at each difficulty, and requires 90%",()=>{
  for(let run=0;run<14;run++)for(let attempt=0;attempt<4;attempt++){
   const q=conditionsQuestions(run,attempt);
   expect(q).toHaveLength(20);expect(new Set(q.map(x=>x.question)).size).toBe(20);
   for(const level of ["Base","Intermedio","Applicazione","Avanzato"])expect(q.filter(x=>x.difficulty===level)).toHaveLength(5);
   expect(q.every(x=>new Set(x.options).size===4&&x.correctIndex>=0&&x.correctIndex<4)).toBe(true);
   const answers=q.map(x=>x.correctIndex);expect(passedVariablesQuiz(answers,q)).toBe(true);
   answers[0]=(answers[0]+1)%4;answers[1]=(answers[1]+1)%4;expect(passedVariablesQuiz(answers,q)).toBe(true);
   answers[2]=(answers[2]+1)%4;expect(scoreQuiz(answers,q)).toBe(17);expect(passedVariablesQuiz(answers,q)).toBe(false);
   expect(q).not.toEqual(conditionsQuestions(run,attempt+1));
  }
 });
 it("tests both sides of the thresholds, the exact boundary, negative total and missing card",()=>{
  for(let run=0;run<10;run++){
   const stock=stockCases(run), checkout=checkoutCases(run);
   expect(stock.map(c=>c.expected)).toEqual(["RIORDINA","OK","OK","RIORDINA"]);
   expect(stock[1].inputs.quantita).toBe(conditionThreshold(run));
   expect(checkout.map(c=>c.expected)).toEqual(["ERRORE","NORMALE","NORMALE","SCONTO","NORMALE","SCONTO"]);
   expect(checkout[3].inputs.totale).toBe(discountThreshold(run));
   const program=conditionCaseProgram("print(totale)",checkout);
   expect(program.split("\n")).toHaveLength(6);expect(program).toContain('"tessera": False');
   expect(matchesCaseOutput(expectedCaseOutput(checkout)+"\n",checkout)).toBe(true);
   expect(matchesCaseOutput("SCONTO",checkout)).toBe(false);
   expect(matchesCaseOutput(expectedCaseOutput(checkout)+"\nEXTRA",checkout)).toBe(false);
   expect(conditionGuidedCode(run)).toContain("if scorta < "+conditionThreshold(run));
  }
  expect(conditionThreshold(0)).not.toBe(conditionThreshold(1));
  expect(discountThreshold(0)).not.toBe(discountThreshold(1));
 });
 it("isolates each topic and character, and invalidates drafts after a reset",()=>{
  expect(missionStorageKey("nerd")).toBe("code-quest:variables-mission:v3");
  expect(missionStorageKey("nerd","conditions")).not.toBe(missionStorageKey("nerd"));
  expect(missionDraftKey("nerd","conditions")).not.toBe(missionDraftKey("hacker","conditions"));
  expect(readProgress("nerd","conditions").bossDone).toBe(false);
  const draft={run:0,guidedCode:"print(1)",autonomousCode:"abc",bossCode:"",quizAttempt:0,quizIndex:3,answers:[0,1,2,3],feedback:true,quizScore:null};
  expect(validDraft(draft,0)).toEqual(draft);
  expect(validDraft(draft,restartProgress(readProgress()).run)).toBeNull();
  expect(validDraft({...draft,answers:[0]},0)).toBeNull();
  expect(validDraft({...draft,quizIndex:20},0)).toBeNull();
 });
});
