import {describe,it,expect} from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import {compareTests,conditionTests,singleTest} from "./codeVerification";
import {stockCases} from "./conditions";
import {AutonomousExercise} from "./ExerciseBriefs";
import {getMissionVariant} from "./missionVariants";
import CaseResults from "./CaseResults";

describe("diagnostic case feedback",()=>{
 it("shows failed cases independently, with the original input, expected and actual output",()=>{
  const tests=conditionTests("if 4 < 4: print('RIORDINA')",stockCases(0),{soglia:4});
  const report=compareTests(tests,tests.map(()=>({ok:true,output:"OK\n"})));
  expect(report.map(c=>c.passed)).toEqual([false,true,true,false]);
  expect(report[0]).toMatchObject({data:"quantita = 3\nsoglia (regola) = 4",expected:"RIORDINA",actual:"OK",passed:false});
  expect(renderToStaticMarkup(<CaseResults reports={report}/>)).toContain("Test eseguiti: 2/4 superati");
  expect(compareTests(tests,tests.map(t=>({ok:true,output:t.expected+"\n"}))).every(x=>x.passed)).toBe(true);
 });
 it("does not mistake extra lines or missing output for success",()=>{
  const tests=singleTest("","quantita = 3","OK");
  expect(compareTests(tests,[{ok:true,output:"OK\nOK"}])[0].passed).toBe(false);
  expect(compareTests(tests,[{ok:false,error:"NameError"}])[0].error).toBe("NameError");
  expect(compareTests(tests,[])[0].passed).toBe(false);
 });
 it("clearly separates system variables from the fixed threshold",()=>{
  const html=renderToStaticMarkup(<AutonomousExercise topic="conditions" run={0} variant={getMissionVariant(0)}/>);
  expect(html).toContain("GIÀ FORNITA");expect(html).toContain("VALORE DELLA REGOLA");
  expect(html).toContain("quantita");expect(html).toContain("soglia");
 });
});
