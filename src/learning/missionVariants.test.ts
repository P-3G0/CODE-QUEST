import { describe, expect, it } from "vitest";
import {getMissionVariant, productTotal, bossTotal, matchesMoneyOutput, questionsForRun} from "./missionVariants";
import {passedVariablesQuiz} from "./missionLogic";
import {readProgress,restartProgress} from "./VariablesMission";
describe("mission replay",()=>{
  it("preserves first run and changes every stage on restart",()=>{
    expect(productTotal(getMissionVariant(0).guided)).toBe(5);
    expect(bossTotal(getMissionVariant(0))).toBe(11);
    for(let i=1;i<12;i++){
      const before=getMissionVariant(i-1),after=getMissionVariant(i);
      expect(after.guided).not.toEqual(before.guided);
      expect(after.bakery).not.toEqual(before.bakery);
      expect(after.boss).not.toEqual(before.boss);
      expect(questionsForRun(i,0)).not.toEqual(questionsForRun(i-1,0));
      expect(questionsForRun(i,1)).not.toEqual(questionsForRun(i,0));
      const q=questionsForRun(i,0);expect(q).toHaveLength(10);
      expect(q.every(x=>new Set(x.options).size===4)).toBe(true);
      expect(passedVariablesQuiz(q.map(x=>x.correctIndex),q)).toBe(true);
    }
  });
  it("resets mission flags and advances variation, not unrelated data",()=>{
    const reset=restartProgress({...readProgress(),run:1,briefingDone:true,lessonLabDone:true,bossDone:true,xp:100});
    expect(reset.run).toBe(2); expect(reset.xp).toBe(0);expect(reset.briefingDone).toBe(false);expect(reset.bossDone).toBe(false);
  });
  it("accepts accurate decimal results and rejects extra output",()=>{
    expect(matchesMoneyOutput("7.199999999999999\n",7.2)).toBe(true);
    expect(matchesMoneyOutput("7.2\nextra",7.2)).toBe(false);
    expect(matchesMoneyOutput("6.2",7.2)).toBe(false);
  });
});
