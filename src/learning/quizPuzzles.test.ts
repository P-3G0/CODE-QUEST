import {describe,it,expect} from "vitest";
import {questionsForTopic} from "./questionBank";
import {EXTRA_TOPIC_IDS} from "./pythonModules";
import {ADVANCED_TOPIC_IDS} from "./advancedModules";
import {SQL_MISSIONS,sqlQuestions,sqlExamQuestions} from "./sqlCurriculum";
import {puzzleBlocks,solutionBlocks,assembledCode} from "./codePuzzleLogic";
import {matchesQuizPuzzle,type QuizPuzzle} from "./quizPuzzles";
import type {Topic} from "./conditions";
function check(p:QuizPuzzle){
 const blocks=puzzleBlocks(p.solution,p.language,p.seed,true);
 const count=solutionBlocks(p.solution,p.language,true).length;
 expect(count).toBeGreaterThanOrEqual(2);
 expect(blocks).toHaveLength(count+1);
 const ids=Array.from({length:count},(_,i)=>i);
 expect(matchesQuizPuzzle(p,assembledCode(blocks,ids))).toBe(true);
 expect(matchesQuizPuzzle(p,assembledCode(blocks,[...ids.slice(0,-1),count]))).toBe(false);
 expect(matchesQuizPuzzle(p,assembledCode(blocks,[...ids].reverse()))).toBe(false);
}
describe("verification code reconstruction",()=>{
 it("provides four puzzles, one per five questions, for every Python topic",()=>{
  const topics:Topic[]=["variables","conditions","cycles",...EXTRA_TOPIC_IDS,...ADVANCED_TOPIC_IDS];
  for(const t of topics)for(let attempt=0;attempt<4;attempt++){
   const q=questionsForTopic(t,0,attempt);
   expect(q).toHaveLength(20);expect(q.flatMap((x,i)=>x.puzzle?[i]:[])).toEqual([4,9,14,19]);
   for(const x of q)if(x.puzzle)check(x.puzzle);
   expect(questionsForTopic(t,0,attempt,2).some(x=>x.puzzle)).toBe(false);
  }
 });
 it("provides four SQL puzzles per mission and preserves the 30-item exam",()=>{
  for(const m of SQL_MISSIONS)for(let attempt=0;attempt<4;attempt++){
   const q=sqlQuestions(m,attempt);
   expect(q).toHaveLength(20);expect(q.flatMap((x,i)=>x.puzzle?[i]:[])).toEqual([4,9,14,19]);
   for(const x of q)if(x.puzzle)check(x.puzzle);
   expect(sqlQuestions(m,attempt,3).some(x=>x.puzzle)).toBe(false);
  }
  expect(sqlExamQuestions().some(x=>x.puzzle)).toBe(false);
 });
});
