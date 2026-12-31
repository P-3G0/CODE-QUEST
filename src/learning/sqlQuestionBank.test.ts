import {describe,it,expect} from "vitest";
import {SQL_MISSIONS,SQL_QUIZ_VERSION,sqlQuestions,sqlExamQuestions} from "./sqlCurriculum";
import {activeSqlQuizVersion,newSqlProgress,restartSqlMission} from "../game/sqlProgress";

describe("SQL diverse verification bank",()=>{
 it("provides 20 distinct exercises and 4 of each skill and 4 puzzles for every lesson, interleaved",()=>{
  for(const mission of SQL_MISSIONS)for(let attempt=0;attempt<12;attempt++){
   const questions=sqlQuestions(mission,attempt);
   expect(questions).toHaveLength(20);
   expect(new Set(questions.map(q=>q.question+"|"+(q.code??""))).size).toBe(20);
   for(const kind of ["concept","complete","read","debug","puzzle"])expect(questions.filter(q=>q.kind===kind)).toHaveLength(4);
   for(let i=0;i<questions.length;i++){
    const q=questions[i];expect(new Set(q.options).size).toBe(3);
    expect(q.correctIndex).toBeGreaterThanOrEqual(0);expect(q.correctIndex).toBeLessThan(3);
    expect(q.explanation.length).toBeGreaterThan(10);
    if(i>0)expect(q.kind).not.toBe(questions[i-1].kind);
   }
   expect(sqlQuestions(mission,attempt)).toEqual(questions);
  }
 });
 it("changes actual exercise prompts on retry, not only option positions",()=>{
  for(const mission of SQL_MISSIONS){
   const initial=new Set(sqlQuestions(mission,0).map(q=>q.question));
   expect(sqlQuestions(mission,1).filter(q=>!initial.has(q.question)).length).toBeGreaterThanOrEqual(3);
  }
 });
 it("keeps a legacy attempt's exact questions and switches new attempts to version 5",()=>{
  const mission=SQL_MISSIONS[1];
  expect(sqlQuestions(mission,0,2)[9].question).toContain("Quante righe soddisfano la condizione?");
  expect(sqlQuestions(mission,0,2)).not.toEqual(sqlQuestions(mission,0,3));
  const p={...newSqlProgress(),completed:1,stage:2,quizVersion:2 as const,answers:[0,1,2]};
  expect(activeSqlQuizVersion(p)).toBe(2);
  expect(activeSqlQuizVersion({...p,quizVersion:4})).toBe(4);
  expect(activeSqlQuizVersion({...p,quizVersion:5})).toBe(5);
  expect(activeSqlQuizVersion({...p,quizVersion:undefined})).toBe(1);
  expect(activeSqlQuizVersion({...p,answers:[],selected:null})).toBe(SQL_QUIZ_VERSION);
  expect(restartSqlMission(p)).toMatchObject({completed:1,quizVersion:SQL_QUIZ_VERSION,answers:[],stage:0});
 });
 it("has a 30-question diverse final exam without exact duplicated prompts",()=>{
  for(let attempt=0;attempt<12;attempt++){
   const q=sqlExamQuestions(attempt);expect(q).toHaveLength(30);
   expect(new Set(q.map(x=>x.question+"|"+(x.code??""))).size).toBe(30);
  }
 });
});
