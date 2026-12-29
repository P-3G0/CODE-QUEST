import {describe,it,expect} from "vitest";
import {SQL_MISSIONS,sqlQuestions,sqlExamQuestions} from "./sqlCurriculum";
import {newSqlProgress,restartSqlMission,sqlPractice,sqlXp} from "../game/sqlProgress";
describe("SQL varied quizzes and mission restart",()=>{
 it("selects 20 distinct questions with valid different choices per attempt",()=>{
  for(let n=0;n<16;n++){const q=sqlQuestions(SQL_MISSIONS[0],n);expect(q).toHaveLength(20);expect(new Set(q.map(x=>x.question)).size).toBe(20);expect(q.every(x=>new Set(x.options).size===3&&x.correctIndex>=0&&x.correctIndex<3&&!!x.explanation)).toBe(true);}
  const initial=sqlQuestions(SQL_MISSIONS[0],0),next=sqlQuestions(SQL_MISSIONS[0],1);
  expect(initial.map(x=>x.question)).not.toEqual(next.map(x=>x.question));
  expect(initial.filter(x=>!next.some(y=>y.question===x.question)).length).toBeGreaterThanOrEqual(10);
  expect(sqlQuestions(SQL_MISSIONS[0],0,true)).not.toEqual(initial);
  expect(sqlExamQuestions(0,true)).toHaveLength(30);
 });
 it("restarts only the current unfinished mission and retains previous XP",()=>{
  const p={...newSqlProgress(),started:true,completed:3,stage:4,answers:[0,1],draft:"SELECT *",attempt:1};
  const reset=restartSqlMission(p)!;
  expect(reset).toMatchObject({completed:3,stage:0,attempt:2,answers:[],draft:"",passed:false});
  expect(sqlXp(reset)).toBe(sqlXp(p));expect(p.draft).toBe("SELECT *");
  expect(restartSqlMission({...p,stage:5,passed:true})).toBeNull();
 });
 it("allows completed missions to be rehearsed but not locked missions",()=>{
  const p={...newSqlProgress(),started:true,completed:2,stage:4,draft:"checkpoint"};
  const practice=sqlPractice(p,0,3)!;
  expect(practice).toMatchObject({completed:0,stage:0,attempt:3,draft:""});
  expect(sqlPractice(p,2,3)).toBeNull();expect(p.draft).toBe("checkpoint");expect(sqlXp(p)).toBe(200);
 });
});
