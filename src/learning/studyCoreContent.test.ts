import {describe,it,expect} from "vitest";
import {coreTheory,coreQuestions,sqlCoreQuestions} from "./studyCoreContent";
import traceData from "./pythonLessonTraces.json";
import {SQL_MISSIONS} from "./sqlCurriculum";
import {sqlDemos} from "./sqlLessonData";
import type {StudyQuestion} from "./StudyCheckpoint";
const validate=(questions:[StudyQuestion,StudyQuestion]|undefined,title:string)=>{
 expect(questions,title).toBeDefined();
 for(const q of questions!){expect(q.options,title).toHaveLength(3);expect(new Set(q.options).size,title).toBe(3);expect(q.options,title).toContain(q.answer);expect(q.why,title).not.toBe("");}
 expect(questions![0].prompt,title).not.toBe(questions![1].prompt);
};
describe("formative checkpoint coverage",()=>{
 it("provides complete theory and two fresh questions for each introductory Python demo",()=>{
  for(const topic of ["variables","conditions","cycles"] as const)for(const d of traceData[topic]){expect(coreTheory(d.title)?.length,d.title).toBeGreaterThanOrEqual(2);validate(coreQuestions(d.title),d.title);}
  const q=coreQuestions("Decisione con if ed else")![0];expect(q.code).toContain("temperatura = 3");expect(q.answer).toBe("Temperatura OK");
 });
 it("provides two distinct transfer questions for every SQL micro-lesson",()=>{
  for(const mission of SQL_MISSIONS)for(const d of sqlDemos(mission))validate(sqlCoreQuestions(d.title),d.title);
 });
});
